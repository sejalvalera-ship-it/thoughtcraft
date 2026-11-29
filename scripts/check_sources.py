#!/usr/bin/env python3
"""Source-integrity check for a ThoughtCraft project.

usage: python3 scripts/check_sources.py <project-dir> [...]

Reads <project>/content.md (the content ledger) and checks that:
  * every row has a claim, a known type and, for `source` / `research` rows, a source;
  * for `source` rows whose Evidence is a "quoted phrase", the phrase appears verbatim
    (ignoring case, whitespace and typographic quotes) in the source file named in the row or the ledger header;
  * `illustration` rows have a matching "illustration" label in scene.html;
  * numbers shown in scene.html's CONTENT block appear somewhere in the ledger (flags unsourced figures).
This is a mechanical check. It does not judge whether a claim is fair to the source: that is a human review.
"""
import re
import sys
import unicodedata
from pathlib import Path

TYPES = {"source", "research", "illustration", "author"}


def norm(s: str) -> str:
    s = unicodedata.normalize("NFKC", s)
    s = s.replace("’", "'").replace("‘", "'").replace("“", '"').replace("”", '"').replace("ﬁ", "fi").replace("ﬀ", "ff")
    return re.sub(r"\s+", " ", s).strip().lower()


def rows(md: str):
    for line in md.splitlines():
        if not line.startswith("|") or re.match(r"^\|\s*-", line) or "Claim as shown" in line:
            continue
        cells = [c.strip() for c in line.strip().strip("|").split("|")]
        if len(cells) >= 5:
            yield cells[:5]


def check(project: Path) -> list[str]:
    issues = []
    ledger = project / "content.md"
    if not ledger.exists():
        return [f"{project}: no content.md"]
    md = ledger.read_text(encoding="utf-8")
    m = re.search(r"^Source:\s*(\S+)", md, re.M)
    default_src = (project / m.group(1)).resolve() if m else None
    n = 0
    for num, claim, typ, src, ev in rows(md):
        if not claim:
            continue
        n += 1
        t = typ.lower()
        if t not in TYPES:
            issues.append(f"row {num}: unknown type '{typ}' (use {', '.join(sorted(TYPES))})")
            continue
        if t in {"source", "research"} and not src:
            issues.append(f"row {num}: '{claim}' is type {t} but has no source")
        if t == "source":
            q = re.findall(r'"([^"]+)"|“([^”]+)”', ev)
            phrases = [a or b for a, b in q]
            path = (project / src).resolve() if src and not src.lower().startswith(("http", "the ")) and (project / src).exists() else default_src
            if not phrases:
                issues.append(f"row {num}: source claim without a quoted phrase in Evidence")
            elif not path or not path.exists():
                issues.append(f"row {num}: source file not found ({src or 'ledger header'})")
            else:
                text = norm(path.read_text(encoding="utf-8"))
                for p in phrases:
                    if norm(p) not in text:
                        issues.append(f"row {num}: quoted phrase not found verbatim in {path.name}: \"{p}\"")
    if n == 0:
        issues.append("content.md has no claims")
    scene = project / "scene.html"
    if scene.exists():
        html = scene.read_text(encoding="utf-8")
        if re.search(r"\|\s*illustration\s*\|", md, re.I) and "illustration" not in html.lower():
            issues.append("ledger has illustration rows but scene.html shows no 'illustration' label")
        block = re.search(r"const CONTENT = \{(.*?)\n\};", html, re.S)
        if block:
            shown = set(re.findall(r"(?<![\w#.-])\d+(?:[.,]\d+)?%?(?![\w-])", re.sub(r"<[^>]+>", " ", block.group(1))))
            ledger_nums = set(re.findall(r"\d+(?:[.,]\d+)?%?", md))
            for x in sorted(shown - ledger_nums):
                issues.append(f"number '{x}' appears in the graphic but not in the ledger")
    return issues


def main(argv):
    if not argv:
        print(__doc__)
        return 2
    bad = 0
    for p in map(Path, argv):
        issues = check(p)
        print(f"{'FAIL' if issues else 'PASS'}  {p}")
        for i in issues:
            print(f"   - {i}")
        bad += bool(issues)
    if not bad:
        print("Source checks passed. A person still needs to confirm the claims are fair to the source.")
    return 1 if bad else 0


if __name__ == "__main__":
    sys.exit(main(sys.argv[1:]))
