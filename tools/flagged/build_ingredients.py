"""Builds assets/flagged/data/ingr.json for the ingredient check on horaxis.com/flagged.

Source: the EU CosIng annexes to the Cosmetics Regulation (EC) 1223/2009, CSV exports from
https://api.tech.ec.europa.eu/cosing20/1.0/api/annexes/{II,III,IV,V,VI}/export-csv
(European Commission, CC BY 4.0 - we credit it on the page and say the data was reshaped).

  II  prohibited substances            -> "ban"
  III restricted substances            -> "lim" (limits / warnings), or "alg" when the only rule is
                                          that the substance must be named on the label (fragrance allergens)
  IV  allowed colours (CI numbers)     -> "col"
  V   allowed preservatives            -> "pre"
  VI  allowed UV filters               -> "uv"

Usage:  python -I tools/flagged/build_ingredients.py <cache_dir> <site_dir> [--download]
The page matches whole ingredient names (INCI) and CI numbers only - never parts of words,
so "Water" does not hit "cherry laurel water".
"""
import csv
import io
import json
import os
import re
import sys
import time
import urllib.request

URL = "https://api.tech.ec.europa.eu/cosing20/1.0/api/annexes/{}/export-csv"
ANNEXES = ["II", "III", "IV", "V", "VI"]
KIND = {"II": "ban", "III": "lim", "IV": "col", "V": "pre", "VI": "uv"}


def download(cache):
    os.makedirs(cache, exist_ok=True)
    for a in ANNEXES:
        req = urllib.request.Request(URL.format(a), headers={"User-Agent": "horaxis-flagged/1.0"})
        data = urllib.request.urlopen(req, timeout=120).read()
        if len(data) < 10000:
            raise SystemExit(f"annex {a}: only {len(data)} bytes - refusing")
        open(os.path.join(cache, f"annex_{a}.csv"), "wb").write(data)


def rows(path):
    text = open(path, encoding="utf-8-sig", errors="replace").read()
    rs = list(csv.reader(io.StringIO(text)))
    hi = next(i for i, r in enumerate(rs) if r and r[0].startswith("Reference"))
    head = rs[hi]
    out = []
    for r in rs[hi + 1:]:
        if len(r) < 4 or not r[0].strip():
            continue
        out.append({h: (r[i] if i < len(r) else "") for i, h in enumerate(head)})
    return out


def norm(name):
    """INCI names are compared in upper case with single spaces."""
    n = name.upper().replace(" ", " ")
    n = re.sub(r"\s+", " ", n).strip(" .;*")
    return n


GENERIC = re.compile(r"(ACETATES?|CHLORIDES?|SULPHATES?|SULFATES?|NITRATES?|SALTS?|ESTERS?|HYDROCHLORIDES?|ETHERS?|OXIDES?|HYDROXIDES?|ACIDS?|BROMIDES?|IODIDES?|PHOSPHATES?|CARBONATES?|DERIVATIVES?|MIXTURES?|ISOMERS?|COMPOUNDS?|SOLUTIONS?|POLYMERS?|MONOHYDRATE|DIHYDRATE|HYDRATE|ANHYDROUS|AND ITS SALTS|ITS SALTS|AND ITS ESTERS)")


def names_of(cell):
    """CosIng puts several names in one cell: 'A / B / C,D,E'."""
    out = []
    # a comma before a digit is part of a chemical name ("toluene-2,6-diamine"), not a separator;
    # a part that is only a generic word ("..., acetate", "..., salts") is no name of its own
    for part in re.split(r",(?!\d)|\s/\s|;", cell or ""):
        n = norm(part)
        if GENERIC.fullmatch(n):
            continue
        if 2 < len(n) <= 80 and not re.fullmatch(r"[\d\-/ ]+", n):
            out.append(n)
    return out


def tidy(s):
    s = (s or "").replace(" ", " ")
    s = re.sub(r"[ \t]+", " ", s)
    # labels glued by the export: "(a) Toothpaste(b) Mouthwash" -> new line before each (b), (c) ...
    s = re.sub(r"(?<=\S)\(([b-z])\)", r"\n(\1)", s)
    s = re.sub(r"(?<=\S)—", "\n—", s)
    return s.strip()


def main():
    cache, site = sys.argv[1], sys.argv[2]
    if "--download" in sys.argv:
        download(cache)
    entries, index = [], {}
    ci_ok = set()

    def add(name, i):
        index.setdefault(name, [])
        if i not in index[name]:
            index[name].append(i)

    for a in ANNEXES:
        rs = rows(os.path.join(cache, f"annex_{a}.csv"))
        if len(rs) < {"II": 1500, "III": 300, "IV": 120, "V": 40, "VI": 25}[a]:
            raise SystemExit(f"annex {a}: only {len(rs)} rows - refusing to publish")
        for r in rs:
            chem = tidy(r.get("Chemical name / INN") or r.get("Chemical name") or "")
            kind = KIND[a]
            cond = ""
            if a == "II":
                cond = "1" if re.search(r"\bexcept\b|\bwhen used\b|\bunless\b|\bwith the exception\b", chem, re.I) else ""
            other = tidy(r.get("Other", ""))
            warn = tidy(r.get("Wording of conditions of use and warnings", ""))
            mx = tidy(r.get("Maximum concentration in ready for use preparation", ""))
            ptype = tidy(r.get("Product Type, body parts", ""))
            if a == "III" and not mx and re.search(r"Article 19\(1\)\s*,?\s*(point\s*)?\(?g\)?", other) and len(other) < 400:
                kind = "alg"
            e = {"k": kind, "a": a, "ref": r["Reference Number"].strip(), "n": chem[:300]}
            for key, val in (("t", ptype), ("m", mx), ("o", other), ("w", warn)):
                if val:
                    e[key] = val[:700]
            if cond:
                e["c"] = 1
            if r.get("CMR", "").strip():
                e["cmr"] = r["CMR"].strip()
            e["reg"] = (r.get("Regulation") or "").strip()
            i = len(entries)
            entries.append(e)

            names = []
            if a == "IV":
                cell = r.get("Colour index Number / Name of Common Ingredients Glossary", "")
                for ci in re.findall(r"CI\s?(\d{5})", cell):
                    ci_ok.add(ci)
                    names.append("CI " + ci)
                names += names_of(cell)
            else:
                names += names_of(r.get("Name of Common Ingredients Glossary", ""))
            names += names_of(r.get("Identified INGREDIENTS or substances e.g.", ""))
            # the chemical name itself, only when it is a plain name (not a description of a group)
            if len(chem) <= 60 and not re.search(r"[(),\[\]:]|\band\b|\bits\b|\bsalts\b|\bexcept\b", chem, re.I):
                names.append(norm(chem))
            # a mixture entry ("CITRIC ACID (AND) SILVER CITRATE") is about the mixture only: its parts
            # on their own (plain citric acid) must not get the mixture's rules
            parts = set()
            for n in names:
                if "(AND)" in n:
                    parts |= {norm(x) for x in n.split("(AND)")}
            if parts:
                names = [n for n in names if n not in parts]
            for n in set(names):
                n = re.sub(r"^CI\s?(\d{5})$", r"CI \1", n)
                add(n, i)

    # Not in the cosmetics annexes, but limited for cosmetics by REACH: the cyclic siloxanes D4, D5, D6.
    # Text: Regulation (EC) 1907/2006 Annex XVII entry 70 as replaced by Regulation (EU) 2024/1328
    # (OJ L, 17.5.2024), read on EUR-Lex 2026-12-11.
    reach = {"k": "lim", "a": "XVII", "law": "reach", "ref": "70",
             "n": "Octamethylcyclotetrasiloxane (D4), Decamethylcyclopentasiloxane (D5), Dodecamethylcyclohexasiloxane (D6)",
             "t": "(a) Wash-off cosmetic products (washed off with water after use): D4 and D5\n(b) All other cosmetic products (leave-on products; D6 in wash-off products)",
             "m": "(a) Less than 0.1% by weight of each substance, since 31 January 2020\n(b) Less than 0.1% by weight of each substance, after 6 June 2027",
             "o": "Regulation (EC) No 1907/2006 (REACH), Annex XVII, entry 70, as replaced by Commission Regulation (EU) 2024/1328. "
                  "The amount is not on the label, so a list alone cannot show whether a product is within the limit.",
             "reg": "(EU) 2024/1328"}
    i = len(entries); entries.append(reach)
    for n in ("CYCLOTETRASILOXANE", "CYCLOPENTASILOXANE", "CYCLOHEXASILOXANE", "OCTAMETHYLCYCLOTETRASILOXANE",
              "DECAMETHYLCYCLOPENTASILOXANE", "DODECAMETHYLCYCLOHEXASILOXANE", "D4", "D5", "D6"):
        if len(n) > 2:
            add(n, i)
    cyclo = dict(reach, x="Cyclomethicone is a mixture of cyclic siloxanes, usually D4, D5 and/or D6; the limits apply to each of them in it.")
    i = len(entries); entries.append(cyclo)
    add("CYCLOMETHICONE", i)
    # D4 itself is banned in cosmetics (Annex II entry 1388), but CosIng files it under the glossary name
    # CYCLOMETHICONE only. Its own name gets the ban; cyclomethicone (a mixture that may or may not contain
    # D4) gets it as a ban "with exceptions" and a note, not as a plain ban.
    for j, e in enumerate(entries):
        if e.get("a") == "II" and e.get("ref") == "1388":
            for n in ("CYCLOTETRASILOXANE", "OCTAMETHYLCYCLOTETRASILOXANE"):
                index.setdefault(n, [])
                index[n] = [x for x in index[n] if entries[x].get("law") != "reach"] + [j]
            index["CYCLOMETHICONE"] = [x for x in index["CYCLOMETHICONE"] if x != j]
            note = dict(e, c=1, x="Banned is D4 (octamethylcyclotetrasiloxane). Cyclomethicone is a mixture that may contain D4; "
                                 "cyclomethicone without D4 is not banned. The label does not say which.")
            k = len(entries); entries.append(note); index["CYCLOMETHICONE"].insert(0, k)
            break

    out = os.path.join(site, "assets", "flagged", "data")
    os.makedirs(out, exist_ok=True)
    data = {"built": time.strftime("%Y-%m-%d"), "entries": entries, "index": index, "ci": sorted(ci_ok)}
    json.dump(data, open(os.path.join(out, "ingr.json"), "w", encoding="utf-8"), ensure_ascii=False, separators=(",", ":"))
    kinds = {}
    for e in entries:
        kinds[e["k"]] = kinds.get(e["k"], 0) + 1
    print(f"done: {len(entries)} entries {kinds}, {len(index)} names, {len(ci_ok)} allowed CI numbers")


if __name__ == "__main__":
    main()
