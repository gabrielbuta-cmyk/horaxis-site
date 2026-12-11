"""Builds assets/flagged/data/inci.json: the official EU glossary of common ingredient names
(Commission Decision (EU) 2019/701, OJ L 121, 8.5.2019, (c) European Union, CC BY 4.0).

The page uses it to tell ingredient names from other label text read in a photo, and to correct
misread letters to the nearest real name. The glossary text is kept in tools/flagged/
(EUR-Lex refuses automated downloads, so it is not refreshed every week; it changes rarely).

Usage:  python -I tools/flagged/build_inci.py <site_dir>
"""
import json, os, re, sys

site = sys.argv[1]
src = os.path.join(site, "tools", "flagged", "inci_glossary_2019_701.txt")
names = set()
for line in open(src, encoding="utf-8"):
    n = re.sub(r"\s+", " ", line.strip().upper())
    if 2 < len(n) <= 120:
        names.add(n)
if len(names) < 20000:
    raise SystemExit(f"only {len(names)} names - refusing to publish")
out = os.path.join(site, "assets", "flagged", "data", "inci.json")
json.dump({"src": "Commission Decision (EU) 2019/701", "names": sorted(names)}, open(out, "w", encoding="utf-8"), ensure_ascii=False, separators=(",", ":"))
print("done:", len(names), "names,", os.path.getsize(out), "bytes")
