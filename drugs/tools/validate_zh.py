#!/usr/bin/env python3
"""Check the Chinese overlays (data/zh/) against the English records. Exit 1 on errors.

  tools/validate_zh.py            everything
  tools/validate_zh.py 03 04      only the records of these roster batches
  tools/validate_zh.py terms      only data/zh/terms.json
"""
import json, pathlib, re, sys
ROOT = pathlib.Path(__file__).resolve().parent.parent
EN = {p.stem: json.loads(p.read_text()) for p in sorted((ROOT/"data/drugs").glob("*.json"))}
CJK = re.compile(r"[一-鿿]")
TERMS = ("name", "drug_class", "originator", "owner", "rx_status", "targets")
args = sys.argv[1:]
err, warn, done = [], [], 0

def nums(x):
    """Digits groups of two or more, the ones a translation must not lose."""
    s = json.dumps(x, ensure_ascii=False)
    return {n.replace(",", "").replace(" ", "") for n in re.findall(r"\d[\d,]*(?:\.\d+)?", s) if len(n.strip(",")) > 1}

if not args or "terms" in args:
    p = ROOT/"data/zh/terms.json"
    T = json.loads(p.read_text()) if p.exists() else {}
    for k in TERMS:
        want = {v for d in EN.values() for v in (d.get(k) or [] if k == "targets" else [d.get(k)]) if v}
        have = T.get(k, {})
        err += [f"terms.{k}: missing {v!r}" for v in sorted(want - set(have))]
        err += [f"terms.{k}: not in any record {v!r}" for v in sorted(set(have) - want)]
        if k in ("name", "drug_class", "rx_status"):
            warn += [f"terms.{k}: no Chinese in {v!r}" for v in sorted(have) if not CJK.search(have[v])]

for slug, d in EN.items():
    if args and d.get("batch") not in args: continue
    e = lambda m: err.append(f"{slug}: {m}")
    p = ROOT/f"data/zh/{slug}.json"
    if not p.exists(): e("no zh overlay"); continue
    try: z = json.loads(p.read_text())
    except Exception as x: e(f"bad JSON {x}"); continue
    done += 1
    for k in ("route_note", "tagline", "summary"):
        if d.get(k) and not z.get(k): e(f"{k} missing")
        elif d.get(k) and not CJK.search(z[k]): e(f"{k} untranslated")
    for k in ("mechanism", "uses", "facts", "brands", "history"):
        if k == "brands" and k not in z: continue
        if len(z.get(k) or []) != len(d.get(k) or []): e(f"{k}: {len(z.get(k) or [])} items, English has {len(d.get(k) or [])}")
        elif k != "brands":
            for i, v in enumerate(z.get(k) or []):
                if not CJK.search(json.dumps(v, ensure_ascii=False)): e(f"{k}[{i}] untranslated")
    for i, h in enumerate(z.get("history") or []):
        if set(h) != {"title", "detail"}: e(f"history[{i}] must have exactly title and detail")
    for k in ("pk", "safety", "discovery"):
        for f, v in (d.get(k) or {}).items():
            if f == "year" or not v: continue
            w = (z.get(k) or {}).get(f)
            if not w: e(f"{k}.{f} missing")
            elif isinstance(v, list) and len(v) != len(w): e(f"{k}.{f}: {len(w)} items, English has {len(v)}")
    extra = set(z) - {"route_note","tagline","summary","mechanism","uses","facts","brands","history","pk","safety","discovery"}
    if extra: e(f"unknown fields {sorted(extra)}")
    for k in ("summary","mechanism","uses","history","pk","safety","facts"):
        src = [{a: b for a, b in h.items() if a != "year"} for h in d.get(k) or []] if k == "history" else d.get(k)
        lost = nums(src) - nums(z.get(k))
        if lost: warn.append(f"{slug}: {k} numbers not found in zh: {sorted(lost)}")
    if re.search(r"[一-鿿][,;:?!]|[,;:?!][一-鿿]", json.dumps(z, ensure_ascii=False).replace('", "', '').replace('": "', '')):
        warn.append(f"{slug}: half-width punctuation next to Chinese")
print("\n".join(err[:150] + ["warn " + w for w in warn[:150]]))
print(f"{done} zh overlays checked, {len(err)} errors, {len(warn)} warnings")
sys.exit(1 if err else 0)
