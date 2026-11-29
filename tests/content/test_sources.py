#!/usr/bin/env python3
"""Content tests: the example ledgers pass, and the checker catches bad quotes, missing sources and unsourced numbers."""
import sys
import tempfile
from pathlib import Path

ROOT = Path(__file__).resolve().parents[2]
sys.path.insert(0, str(ROOT / "scripts"))
from check_sources import check  # noqa: E402

failures = 0


def expect(name, ok):
    global failures
    print(("PASS  " if ok else "FAIL  ") + name)
    failures += not ok


for p in sorted((ROOT / "examples/generic-examples").glob("*/projects/*")):
    expect(f"example ledger is clean: {p.relative_to(ROOT)}", check(p) == [])

with tempfile.TemporaryDirectory() as d:
    p = Path(d)
    (p / "article.md").write_text("Teams that ship small batches learn faster.", encoding="utf-8")
    (p / "scene.html").write_text("<script>\nconst CONTENT = {\n  stat: '73% of teams',\n};\n</script>", encoding="utf-8")
    (p / "content.md").write_text(
        "Source: article.md\n\n| # | Claim as shown | Type | Source | Evidence |\n|---|---|---|---|---|\n"
        "| 1 | Small batches help | source | article.md | \"ship big batches\" |\n"
        "| 2 | A study says so | research |  | none |\n"
        "| 3 | Drawn lane | illustration |  | drawn |\n", encoding="utf-8")
    issues = " ".join(check(p))
    expect("catches a quote that is not in the source", "not found verbatim" in issues)
    expect("catches a research claim with no source", "has no source" in issues)
    expect("catches an unlabelled illustration", "no 'illustration' label" in issues)
    expect("catches a number that is not in the ledger", "'73%'" in issues)

sys.exit(1 if failures else 0)
