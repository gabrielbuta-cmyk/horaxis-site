"""Build the data files for horaxis.com/flagged from the EU Safety Gate weekly reports.

Source: "Alerts from the Rapid Alert System for dangerous non-food products, published
free of charge on the Safety Gate website (https://ec.europa.eu/safety-gate-alerts)
(c) European Union, 2005 - <year>". The weekly report files are published for reuse
(list: https://ec.europa.eu/safety-gate-alerts/api/download/weeklyReport/list/xml/en).
Texts in Romanian, German and French are the EU's own machine translations.

Usage:
    python build_index.py <cache_dir> <site_dir> [--download]

<cache_dir> keeps the downloaded weekly XML files (xml_en, xml_ro, xml_de, xml_fr), so a
weekly run only fetches the new reports. Output goes to <site_dir>/assets/flagged/data/.
No photos are copied: the page links to the official alert page instead.
"""
import collections
import html
import json
import os
import re
import sys
import time
import unicodedata
import urllib.request
import xml.etree.ElementTree as ET
from concurrent.futures import ThreadPoolExecutor

LANGS = ["en", "ro", "de", "fr"]
LIST_URL = "https://ec.europa.eu/safety-gate-alerts/api/download/weeklyReport/list/xml/{lang}"
UA = {"User-Agent": "horaxis.com/flagged index build (weekly)"}
SHARD = 500


def fetch(url, tries=4):
    for t in range(tries):
        try:
            return urllib.request.urlopen(urllib.request.Request(url, headers=UA), timeout=120).read()
        except Exception:
            if t == tries - 1:
                raise
            time.sleep(5 * (t + 1))


def download(cache):
    for lang in LANGS:
        d = os.path.join(cache, "xml_" + lang)
        os.makedirs(d, exist_ok=True)
        lst = fetch(LIST_URL.format(lang=lang)).decode("utf-8")
        refs = re.findall(r"<reference>([^<]+)</reference>", lst)
        urls = [html.unescape(u) for u in re.findall(r"<URL>([^<]+)</URL>", lst)]
        if len(refs) != len(urls) or not refs:
            raise SystemExit(f"weekly list for {lang} looks wrong: {len(refs)} refs, {len(urls)} urls")
        newest = set(refs[:3])  # the latest reports can still be corrected: always refetch them

        def one(pair):
            ref, url = pair
            p = os.path.join(d, ref + ".xml")
            if os.path.exists(p) and os.path.getsize(p) > 500 and ref not in newest:
                return 0
            open(p, "wb").write(fetch(url))
            time.sleep(0.3)
            return 1

        with ThreadPoolExecutor(4) as ex:
            n = sum(ex.map(one, zip(refs, urls)))
        print(f"{lang}: {len(refs)} weekly reports, {n} fetched", flush=True)


def gtin_ok(d):
    if len(d) not in (8, 12, 13, 14):
        return False
    s = sum(int(c) * (3 if i % 2 == 0 else 1) for i, c in enumerate(reversed(d[:-1])))
    return (10 - s % 10) % 10 == int(d[-1])


def norm(d):
    """One spelling per code: UPC-A (12) gets a leading 0, GTIN-14 with a leading 0 loses it."""
    if len(d) == 12:
        return "0" + d
    if len(d) == 14 and d.startswith("0"):
        return d[1:]
    return d


def codes(rec):
    out = set()
    for b in rec["barcode"]:
        for c in re.findall(r"\d[\d \-]{6,}\d", b):
            d = re.sub(r"\D", "", c)
            if 8 <= len(d) <= 14:
                out.add(norm(d))
    # Older alerts carry the barcode in the batch or model field: accept only valid GTINs there.
    for b in rec["batch"] + rec["model"]:
        for d in re.findall(r"(?<!\d)(\d{13}|\d{12}|\d{8})(?!\d)", b.replace(" ", "")):
            if gtin_ok(d):
                out.add(norm(d))
    return sorted(out)


def clean_text(s):
    """Some EU texts carry web code: "&amp;", "&amp;micro;", <br>, <i>, <font ...>, <a href=...>.
    Turn line breaks into new lines, drop the other tags, decode the entities (twice: some are doubled)."""
    s = s or ""
    if "#13;" in s:
        s = re.sub(r"(?:&amp;|&)?\s*#\s*#?\s*13;", "\n", s)
    if "<" in s or "&" in s:
        s = html.unescape(html.unescape(s))
        # the machine translation breaks some entities: "& #13;" (line break), "&l;" / "&g;" (< and >)
        s = re.sub(r"(?:&amp;|&)?\s*#\s*#?\s*13;", "\n", s).replace("&l;", "<").replace("&g;", ">")
        s = re.sub(r"(?i)<br\s*/?>|</p>|</li>", "\n", s)
        s = re.sub(r"<[a-zA-Z/!][^>]*>", "", s)
        s = re.sub(r"[ \t]+\n", "\n", s)
        s = re.sub(r"\n{3,}", "\n\n", s)
    return s.strip()


def parse(dirpath):
    recs = {}
    for f in sorted(os.listdir(dirpath)):
        try:
            root = ET.parse(os.path.join(dirpath, f)).getroot()
        except ET.ParseError as e:
            print("unreadable", f, e)
            continue
        for n in root.iter():
            if n.find("caseNumber") is None:
                continue

            def g(tag):
                return [v for v in (clean_text(x.text) for x in n.findall(tag)) if v]

            def one(tag):
                v = g(tag)
                return v[0] if v else ""

            case = one("caseNumber")
            ref = one("reference")
            m = re.search(r"alertDetail/(\d+)", ref)
            recs[case] = {
                "case": case, "id": m.group(1) if m else "", "date": one("publicationDate"),
                "cat": one("category"), "product": fix_cut(one("product")), "brand": g("brand"), "name": fix_name(one("name")),
                "barcode": g("barcode"), "model": [m.strip().rstrip(",").strip() for m in g("type_numberOfModel") if m.strip().rstrip(",").strip()], "batch": g("batchNumber"),
                "risk": g("riskType"), "danger": fix_danger(one("danger")), "measures": fix_measures(split_labels(one("measures"))),
                "notifying": one("notifyingCountry"), "origin": one("countryOfOrigin"), "level": one("level"),
                "online": bool(g("onlineTrader")),
            }
    return recs


def fix_danger(d):
    """About 13,000 older alerts start with the word "null" (an empty field glued in front by the EU export).
    Broken line breaks also leave lone "&" signs at line ends: drop them."""
    d = re.sub(r"^\s*null\b[\s.:]*", "", d or "")
    d = re.sub(r"[ \t]*&[ \t]*(?=\n|$)", "", d)
    d = re.sub(r"(?m)^[ \t]*&[ \t]*", "", d)
    d = re.sub(r"[ \t]+\n", "\n", d)
    # sentences glued at the full stop ("swallowed.The product"): put the space back
    d = re.sub(r"([a-zà-ÿăâîșțşţäöüß%)])\.([A-ZÀ-ÞĂÂÎȘȚŞŢÄÖÜ][a-zà-ÿăâîșțşţäöüß])", r"\1. \2", d)
    return re.sub(r"\n{3,}", "\n\n", d).strip()


def fix_measures(m):
    """Several measures are glued at the date: '...: 23/06/2018Type of economic operator...'."""
    m = re.sub(r"(\d{2}/\d{2}/\d{4})(?=[^\s\d.,;)])", r"\1\n", m or "")
    m = re.sub(r"[ \t]*&[ \t]*(?=\n|$)", "", m)
    m = re.sub(r"(?m)^[ \t]*&[ \t]*", "", m)
    return m.strip()


def fix_cut(p):
    """Some old product texts were cut short by the EU system ('"3D White Whitestrips – Ge').
    An opening quote with no closing one shows the cut: mark it with '…'."""
    p = (p or "").strip()
    if p.count('"') % 2 == 1 or p.count("«") > p.count("»"):
        return p + "…"
    if "„" in p:                                   # German/Romanian: „ … “ or „ … ”
        if p.count("„") > p.count("“") + p.count("”"):
            return p + "…"
    elif p.count("“") > p.count("”"):
        return p + "…"
    return p


def fix_name(n):
    """The EU file sometimes glues several names: 'ProclipperProclipperUnknownUnknown',
    '1) Toy Train2) Speed Top Truck Car3) Unknown'. Drop 'Unknown', space out numbered parts,
    keep one copy of a name written twice."""
    if not n:
        return n
    n = re.sub(r"\s+", " ", n)
    n = re.sub(r"(?<=[^\s\d(])(?=\d{1,2}[).]\s?[^\s\d])", " ", n)
    n = re.sub(r"Unknown|UNKNOWN", " ", n)
    for _ in range(3):
        n = re.sub(r"(?:^|\s)\d{1,2}[).]\s*(?=\d{1,2}[).]|$)", " ", n)
    n = re.sub(r"\s+", " ", n).strip(" ;,-/")
    m = re.fullmatch(r"(.{3,}?)\1+", n)
    return m.group(1) if m else n


def split_labels(s):
    """The EU file glues the parts of a measure together ("RetailerCategory of measure(s): ...").
    Put each "Label:" part on its own line; the words themselves are left unchanged."""
    out = []
    for i, ch in enumerate(s):
        prev = s[i - 1] if i else ""
        if ch.isupper() and (prev.islower() or prev.isdigit() or prev in ").]") and re.match(r"[^:\n]{3,70}:", s[i:]):
            out.append("\n")
        out.append(ch)
    return "".join(out)


def tokens(text):
    """Lower-case words without accents, as the page splits a typed or photographed text."""
    t = unicodedata.normalize("NFKD", text.lower())
    t = "".join(c for c in t if not unicodedata.combining(c))
    return [w for w in re.split(r"[^a-z0-9]+", t) if len(w) >= 2]


def date_key(d):
    m = re.match(r"(\d{2})[-/](\d{2})[-/](\d{4})", d)
    return (m.group(3), m.group(2), m.group(1)) if m else ("0", "0", "0")


# words that say nothing about the product: never let them make a match
NO_SEARCH = {"unknown", "necunoscut", "necunoscuta", "unbekannt", "inconnu", "inconnue", "origin", "brand", "model", "type"}
BRAND_NOT = {"none", "nobrand", "noname", "generic", "unbranded", "notknown", "without", "fara", "ohne", "sans",
             "toys", "toy", "baby", "kids", "home", "fashion", "beauty", "china", "made", "unknownbrand"}
PLACEHOLDERS = {"unknown", "unknown.", "not known", "n/a", "na", "-", "--", "none", "not available", "no", "/"}
BLANKABLE = ("brand", "name", "barcode", "model", "batch")   # "Made in: Unknown" stays: it is real information


def is_placeholder(v):
    return isinstance(v, str) and v.strip().lower() in PLACEHOLDERS


def drop_placeholders(r, en_r):
    """The EU file writes "Unknown" where a detail is missing. Leave such details out (decided on the
    English record, so the translated "Necunoscut"/"Unbekannt"/"Inconnu" go too)."""
    r = dict(r)
    for f in BLANKABLE:
        ev = en_r[f]
        if isinstance(ev, list):
            keep = [not is_placeholder(x) for x in ev]
            tv = r[f] if isinstance(r[f], list) and len(r[f]) == len(ev) else ev
            r[f] = [x for x, k in zip(tv, keep) if k]
        elif is_placeholder(ev):
            r[f] = ""
    return r


def main():
    cache, site = sys.argv[1], sys.argv[2]
    if "--download" in sys.argv:
        download(cache)
    en = parse(os.path.join(cache, "xml_en"))
    if len(en) < 40000:
        raise SystemExit(f"only {len(en)} alerts read - refusing to publish a short index")
    en = {c: drop_placeholders(r, r) for c, r in en.items()}
    prev = os.path.join(site, "assets", "flagged", "data", "meta.json")
    if os.path.exists(prev):
        had = json.load(open(prev, encoding="utf-8")).get("alerts", 0)
        if len(en) < had - 50:   # alerts are almost never withdrawn: a drop means a broken download
            raise SystemExit(f"only {len(en)} alerts read, the published index has {had} - refusing")
    # Oldest first, so the numbering is stable: a weekly run only appends to the last shard
    # instead of rewriting every file (keeps the site repository small).
    order = sorted(en, key=lambda c: (date_key(en[c]["date"]), c))
    out = os.path.join(site, "assets", "flagged", "data")
    os.makedirs(out, exist_ok=True)

    # Barcode index: code -> alert numbers
    bc = collections.defaultdict(list)
    for i, c in enumerate(order):
        for d in codes(en[c]):
            bc[d].append(i)
    json.dump(bc, open(os.path.join(out, "bc.json"), "w"), separators=(",", ":"))

    # Word index for typed or photographed brand/name search: word -> alert numbers.
    # Built here so the phone only loads it (building it on the phone took ~20 s).
    words = collections.defaultdict(set)
    for i, c in enumerate(order):
        r = en[c]
        for w in tokens(" ".join(r["brand"] + [r["name"], r["product"]] + r["model"])):
            if w not in NO_SEARCH:
                words[w].add(i)
    json.dump({w: sorted(ids) for w, ids in words.items()}, open(os.path.join(out, "words.json"), "w"), separators=(",", ":"))

    # Brand index: brand written without spaces or signs ("lucabossi") -> alert numbers. Results for a
    # typed or photographed name are shown only for alerts whose brand is in that text.
    brands = collections.defaultdict(set)
    for i, c in enumerate(order):
        for b in en[c]["brand"]:
            for part in re.split(r"[,;/]|\b\d\)\s*|\(", b):
                toks = [w for w in tokens(part) if w not in NO_SEARCH]
                key = "".join(toks)
                if 4 <= len(key) <= 30 and len(toks) <= 4 and not key.isdigit():
                    brands[key].add(i)
    # a "brand" that is also an everyday word on many other alerts ("baby", "home", "kids") is no brand
    generic = {k for k, ids in brands.items() if k in words and len(words[k]) > max(40, 5 * len(ids))}
    generic |= BRAND_NOT
    json.dump({k: sorted(ids) for k, ids in brands.items() if k not in generic},
              open(os.path.join(out, "brands.json"), "w"), separators=(",", ":"))
    print(f"brands: {len(brands) - len(generic & set(brands))} kept, {len(generic & set(brands))} too common")

    # Alert details per language, in shards of SHARD alerts
    fields = ["case", "id", "date", "cat", "product", "brand", "name", "barcode", "model", "batch", "risk", "danger", "measures", "notifying", "origin", "level", "online"]
    tr_en = parse(os.path.join(cache, "xml_en"))   # untouched English, to find the placeholders
    for lang in LANGS:
        tr = en if lang == "en" else parse(os.path.join(cache, "xml_" + lang))
        ld = os.path.join(out, lang)
        os.makedirs(ld, exist_ok=True)
        missing = 0
        for k in range(0, len(order), SHARD):
            rows = []
            for c in order[k:k + SHARD]:
                r = tr.get(c)
                if r is None:
                    r, missing = en[c], missing + 1
                else:
                    r = drop_placeholders(r, tr_en[c])
                rows.append([r[f] for f in fields])
            json.dump(rows, open(os.path.join(ld, f"{k // SHARD}.json"), "w", encoding="utf-8"), ensure_ascii=False, separators=(",", ":"))
        print(f"{lang}: {len(order)} alerts, {missing} without translation (English shown)")

    # Facts per product category for the "not found" answer (English category names as keys)
    stats = {}
    by = collections.defaultdict(list)
    for c in order:
        by[en[c]["cat"]].append(en[c])
    for cat, rs in by.items():
        if len(rs) < 50:
            continue
        o = collections.Counter(r["origin"] for r in rs if r["origin"])
        rk = collections.Counter(k for r in rs for k in r["risk"])
        stats[cat] = {"n": len(rs), "origin": o.most_common(3), "risk": rk.most_common(4)}
    meta = {"alerts": len(order), "with_barcode": sum(1 for c in order if codes(en[c])),
            "newest": en[order[-1]]["date"], "built": time.strftime("%Y-%m-%d"), "shard": SHARD, "fields": fields,
            "stats": stats}
    json.dump(meta, open(os.path.join(out, "meta.json"), "w", encoding="utf-8"), ensure_ascii=False, separators=(",", ":"))
    print(f"done: {meta['alerts']} alerts, {meta['with_barcode']} with a barcode, {len(bc)} codes, newest {meta['newest']}")


if __name__ == "__main__":
    main()
