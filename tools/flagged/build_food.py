"""Builds assets/flagged/data/food.json for the food-label check on horaxis.com/flagged.

Source: the EU food additives database (Annex II of Regulation (EC) 1333/2008: which additives
may be used in which foods), download
https://api.datalake.sante.service.ec.europa.eu/food-additives/download?format=json&api-version=v2.0
(European Commission, CC BY 4.0 - credited on the page, reshaped by Horaxis).

Added by hand, with the act that decided it (the database lists only what is authorised now):
  - additives taken off the EU list (E171, E128, E216, E217)
  - the six colours that need the warning "may have an adverse effect on activity and attention
    in children" (Annex V of Regulation (EC) 1333/2008)

An E-number that is in neither is NOT called banned: it may be allowed only as a carrier,
in flavourings or enzymes (other annexes), so the page says "not in the list of additives
allowed in foods - check the official page".

Usage:  python -I tools/flagged/build_food.py <cache_dir> <site_dir> [--download]
"""
import json
import os
import re
import sys
import time
import urllib.request

URL = "https://api.datalake.sante.service.ec.europa.eu/food-additives/download?format=json&api-version=v2.0"

WITHDRAWN = {
    "E171": {"n": "Titanium dioxide", "since": "2022-02-07", "act": "Commission Regulation (EU) 2022/63",
             "l": {"ro": "Dioxid de titan", "de": "Titandioxid", "fr": "Dioxyde de titane"},
             "names": ["TITANIUM DIOXIDE", "DIOXID DE TITAN", "TITANDIOXID", "DIOXYDE DE TITANE", "BIOXID DE TITAN"]},
    "E128": {"n": "Red 2G", "since": "2007-07-20", "act": "Commission Regulation (EC) No 884/2007",
             "l": {"ro": "Roșu 2G", "de": "Rot 2G", "fr": "Rouge 2G"},
             "names": ["RED 2G", "ROSU 2G", "ROT 2G", "ROUGE 2G"]},
    "E216": {"n": "Propyl p-hydroxybenzoate (propylparaben)", "since": "2006", "act": "Directive 2006/52/EC",
             "l": {"ro": "P-hidroxibenzoat de propil", "de": "Propyl-p-hydroxybenzoat", "fr": "p-Hydroxybenzoate de propyle"},
             "names": ["PROPYLPARABEN", "PROPYL PARABEN", "PROPYL P-HYDROXYBENZOATE"]},
    "E203": {"n": "Calcium sorbate", "since": "2018", "act": "Commission Regulation (EU) 2018/98",
             "l": {"ro": "Sorbat de calciu", "de": "Calciumsorbat", "fr": "Sorbate de calcium"},
             "names": ["CALCIUM SORBATE", "SORBAT DE CALCIU", "CALCIUMSORBAT", "SORBATE DE CALCIUM"]},
    "E217": {"n": "Sodium propyl p-hydroxybenzoate", "since": "2006", "act": "Directive 2006/52/EC",
             "l": {"ro": "Sarea de sodiu a p-hidroxibenzoatului de propil", "de": "Natriumpropyl-p-hydroxybenzoat", "fr": "p-Hydroxybenzoate de propyle sodique"},
             "names": ["SODIUM PROPYLPARABEN", "SODIUM PROPYL P-HYDROXYBENZOATE"]},
}
# Annex V of Regulation (EC) 1333/2008
CHILD_WARNING = ["E102", "E104", "E110", "E122", "E124", "E129"]


def key(code):
    """'E 160a', 'E160a(ii)', 'e-330' -> 'E160A'; plain numbers like '1210' -> 'E1210'."""
    c = re.sub(r"\(.*?\)", "", code or "").upper().replace(" ", "").replace("-", "")
    m = re.match(r"E?(\d{3,4}[A-Z]?)", c)
    return "E" + m.group(1) if m else ""


def clean_name(name):
    n = re.sub(r"<[^>]+>", "", name or "").replace("&nbsp;", " ").replace(" ", " ")
    return re.sub(r"\s+", " ", n).strip()


def expand(code):
    """'E 211' -> [E211]; 'E 200 - 213' -> E200..E213; 'E 150a-d' / 'E 150a,b,d' / 'E 960a - 960d'
    -> letter ranges; 'E 338 - 341, E 343 and E 450 - 452' -> all of them; '1210' -> [E1210]."""
    s = re.sub(r"\(\s*[ivx]+\s*\)", "", clean_name(code)).replace("–", "-").replace(":", " ")
    if not s or s.lower().startswith("group"):
        return []
    out = []
    m = re.match(r"E?\s?(\d{3,4})([a-z])((?:\s*,\s*[a-z])+)\s*$", s)
    if m:
        return ["E" + m.group(1) + x.upper() for x in [m.group(2)] + re.findall(r"[a-z]", m.group(3))]
    for part in re.split(r";|,|\band\b", s):
        m = re.match(r"\s*E?\s*(\d{3,4})([a-z])?\s*(?:-\s*E?\s*(\d{3,4})?\s*([a-z])?)?\s*$", part)
        if not m:
            continue
        n1, l1, n2, l2 = m.group(1), m.group(2), m.group(3), m.group(4)
        if l1 and l2 and (not n2 or n2 == n1):
            out += ["E" + n1 + chr(c).upper() for c in range(ord(l1), ord(l2) + 1)]
        elif n2 and int(n2) > int(n1) and int(n2) - int(n1) < 40:
            out += ["E" + str(n) for n in range(int(n1), int(n2) + 1)]
        else:
            out.append("E" + n1 + (l1 or "").upper())
    return out


def fold(name):
    """Upper case without accents, so 'Sorbat de potasiu', 'SORBAT DE POTASIU' and 'sorbat de potasiu'
    all meet: the page folds the label text the same way."""
    import unicodedata
    n = name.replace("ș", "s").replace("ş", "s").replace("ț", "t").replace("ţ", "t").replace("Ș", "S").replace("Ş", "S").replace("Ț", "T").replace("Ţ", "T")
    n = unicodedata.normalize("NFD", n.upper())
    n = "".join(c for c in n if unicodedata.category(c) != "Mn")
    n = n.replace("′", "'").replace("–", "-").replace("- ", " ")
    return re.sub(r"\s+", " ", n).strip(" .;,")


# Name parts too common on labels to mean an additive on their own ("sodium", "gold" in a product name).
STOP = {"SODIUM", "C 30", "GOLD", "SILVER", "SILBER", "ARGENT", "ARGINT", "OR", "AUR"}

# Names shops print that the law does not use (checked by hand).
ALIASES = {
    "E621": ["glutamat monosodic", "glutamat de sodiu", "glutamat", "monosodium glutamate", "glutamate monosodique", "Glutamat"],
    "E500": ["bicarbonat de sodiu", "sodium bicarbonate", "bicarbonate de sodium", "Natron", "Natriumbicarbonat", "Natriumhydrogencarbonat"],
    "E503": ["bicarbonat de amoniu", "ammonium bicarbonate", "bicarbonate d'ammonium", "Ammoniumbicarbonat", "Hirschhornsalz"],
    "E450": ["difosfat disodic", "pirofosfat acid de sodiu", "disodium diphosphate", "diphosphate disodique", "Dinatriumdiphosphat"],
    "E415": ["guma xantan", "xantan", "xanthan gum", "gomme xanthane", "Xanthan"],
    "E412": ["guma guar", "guar gum", "gomme de guar", "Guarkernmehl"],
    "E410": ["guma de roscove", "guma din seminte de roscove", "locust bean gum", "carob gum", "gomme de caroube"],
    "E440": ["pectina", "pectin", "pectine", "Pektin"],
}


def head_forms(name, lg):
    """Singular and plural of the first word: lecitine/lecitina, citrati/citrat, Lecithine/Lecithin,
    lecithines/lecithine, carotenes/carotene."""
    f = fold(name)
    parts = f.split(" ", 1)
    w, rest = parts[0], (" " + parts[1] if len(parts) > 1 else "")
    alt = set()
    if lg == "ro":
        if w.endswith("INE"): alt.add(w[:-1] + "A")
        if w.endswith("INA"): alt.add(w[:-1] + "E")
        if w.endswith("ATI"): alt.add(w[:-1])
        if w.endswith("AT") and rest: alt.add(w + "I")
        if w.endswith("I") and not w.endswith("ATI") and len(w) > 5: alt.add(w[:-1])
    elif lg == "de":
        if w.endswith("E") and len(w) > 6 and w[-2] not in "AEIOU": alt.add(w[:-1])
        if not w.endswith("E") and len(w) > 6 and w[-1] in "TN": alt.add(w + "E")
    elif lg in ("fr", "en"):
        if w.endswith("S") and len(w) > 5 and not w.endswith("SS"): alt.add(w[:-1])
        elif len(w) > 5: alt.add(w + "S")
    return {a + rest for a in alt}


def name_variants(name, lg="en"):
    """'Azorubin (Carmoisin)' -> both; 'Coșenilă, acid carminic, carmine' -> each part;
    plus the singular or plural of each part."""
    out = {name}
    for m in re.findall(r"\(([^()]+)\)", name):
        out.add(m)
    base = re.sub(r"\([^()]*\)", "", name).strip()
    out.add(base)
    for part in re.split(r",|/|;", base):
        out.add(part)
    for v in list(out):
        out |= head_forms(v.strip(), lg)
    return {fold(v) for v in out if len(fold(v)) >= 4 and not re.fullmatch(r"[\d\s.,%-]+", v)}


def norm(name):
    n = re.sub(r"<[^>]+>", "", name or "").upper()
    return re.sub(r"\s+", " ", n).strip(" .;,")


def main():
    cache, site = sys.argv[1], sys.argv[2]
    os.makedirs(cache, exist_ok=True)
    path = os.path.join(cache, "food_additives.json")
    if "--download" in sys.argv:
        req = urllib.request.Request(URL, headers={"User-Agent": "horaxis-flagged/1.0"})
        data = urllib.request.urlopen(req, timeout=300).read()
        if len(data) < 5_000_000:
            raise SystemExit(f"food additives download only {len(data)} bytes - refusing")
        open(path, "wb").write(data)
    raw = open(path, encoding="utf-8").read().strip()
    rows = json.loads(raw) if raw.startswith("[") else [json.loads(l) for l in raw.splitlines() if l.strip()]
    if len(rows) < 10000:
        raise SystemExit(f"only {len(rows)} rows read - refusing to publish")

    # Official names in Romanian, German, French and English: EUR-Lex, Regulation (EC) No 1333/2008,
    # consolidated text, Annex II Part B. Stored in the repository: EUR-Lex refuses automated
    # downloads, and the names rarely change. Also the list of E-numbers that really exist.
    lang_path = os.path.join(os.path.dirname(os.path.abspath(__file__)), "additive_names.json")
    langs = json.load(open(lang_path, encoding="utf-8"))
    for lg in ("en", "ro", "de", "fr"):
        if len(langs.get(lg, {})) < 330:
            raise SystemExit(f"additive_names.json has too few {lg} names - refusing to publish")
    real = {key(c) for lg in ("en", "ro", "de", "fr") for c in langs[lg]}

    codes, names = {}, {}
    # Single codes first ("E 211"), then groups written as ranges ("E 200 - 213", "E 150a-d"),
    # so an additive keeps its own name and only borrows the group's name when it has none.
    singles = [r for r in rows if len(expand(r.get("additive_e_code"))) == 1]
    groups = sorted((r for r in rows if len(expand(r.get("additive_e_code"))) > 1),
                    key=lambda r: len(expand(r.get("additive_e_code"))))   # the narrowest group names it
    for r in singles + groups:
        ks = expand(r.get("additive_e_code"))
        for k in ks:
            if len(ks) > 1 and (k in WITHDRAWN or k not in real):
                continue   # a range like "E 200 - 213" spans numbers that are no additive (E201, E204...)
            e = codes.setdefault(k, {"n": clean_name(r.get("additive_name")) or k, "u": r.get("fip_url") or "", "cats": set()})
            if r.get("food_category"):
                e["cats"].add(r["food_category_level"] or r["food_category"])
            if len(ks) == 1:
                nm = norm(r.get("additive_name"))
                if nm and len(nm) > 3 and not nm.startswith("GROUP"):
                    names.setdefault(nm, k)
                for syn in (r.get("additive_synonyms") or "").split(";"):
                    syn = norm(syn)
                    if len(syn) > 3 and not syn.isdigit():
                        names.setdefault(syn, k)
    # Additives the law lists that the database file has only inside a group row ("Group IV, Polyols":
    # sorbitol, xylitol...): authorised, named from the law, without a category count.
    for raw_code, nm in langs["en"].items():
        k = key(raw_code)
        if k and k not in codes and k not in WITHDRAWN and "(" not in raw_code:
            codes[k] = {"n": nm, "u": "", "cats": set(), "group": True}
    if len(codes) < 250:
        raise SystemExit(f"only {len(codes)} additives read - refusing to publish")
    added = 0
    for lg in ("en", "ro", "de", "fr"):
        for raw_code, nm in langs[lg].items():
            k = key(raw_code)
            if k not in codes and k not in WITHDRAWN:
                continue
            for v in name_variants(nm, lg):
                if v not in names:
                    names[v] = k; added += 1
    # the official name in the reader's language, for the result cards
    loc = {}
    for lg in ("ro", "de", "fr"):
        for raw_code, nm in langs[lg].items():
            k = key(raw_code)
            if (k in codes or k in WITHDRAWN) and "(" not in raw_code:
                loc.setdefault(k, {})[lg] = nm
    for k, w in WITHDRAWN.items():
        if k in codes:
            raise SystemExit(f"{k} is listed as authorised again - check WITHDRAWN before publishing")
        for nm in w["names"]:
            names[nm] = k
    for k, al in ALIASES.items():
        if k in codes:
            for nm in al:
                names[fold(nm)] = k
    out = {
        "built": time.strftime("%Y-%m-%d"),
        "codes": {k: dict({"n": v["n"], "u": v["u"], "c": None if v.get("group") else len(v["cats"])},
                          **({"l": loc[k]} if loc.get(k) else {})) for k, v in sorted(codes.items())},
        "names": {fold(n): k for n, k in names.items()
                  if len(fold(n)) >= 4 and fold(n) not in STOP and not fold(n)[0].isdigit()},
        "withdrawn": {k: {kk: vv for kk, vv in w.items() if kk != "names"} for k, w in WITHDRAWN.items()},
        "child": CHILD_WARNING,
    }
    d = os.path.join(site, "assets", "flagged", "data")
    os.makedirs(d, exist_ok=True)
    json.dump(out, open(os.path.join(d, "food.json"), "w", encoding="utf-8"), ensure_ascii=False, separators=(",", ":"))
    print(f"done: {len(codes)} authorised additives, {len(out['names'])} names ({added} from RO/DE/FR/EN), {len(WITHDRAWN)} withdrawn")


if __name__ == "__main__":
    main()
