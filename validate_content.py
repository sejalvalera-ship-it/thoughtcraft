#!/usr/bin/env python3
from pathlib import Path
import sys
p = Path(sys.argv[1]) if len(sys.argv) > 1 else Path("design-templates/single-insight-infographic/index.html")
if not p.exists():
    print(f"ERROR: missing {p}"); raise SystemExit(1)
s = p.read_text(encoding="utf-8").lower()
checks = {
    "HTML document": "<!doctype html>" in s,
    "viewport meta": 'name="viewport"' in s,
    "headline": 'class="headline"' in s,
    "central visual": 'class="visual-model"' in s,
    "takeaway": 'class="takeaway"' in s,
    "author byline": 'class="byline"' in s,
}
for label, ok in checks.items():
    print(("PASS" if ok else "FAIL") + "  " + label)
if not all(checks.values()): raise SystemExit(1)
print("Structure checks passed. Human visual review is still required.")
