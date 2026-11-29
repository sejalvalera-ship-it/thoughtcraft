---
name: source-integrity-review
description: Check every statistic, quotation, claim and citation in a ThoughtCraft graphic against the source article and cited research. Use before delivering any graphic.
---
# Source integrity review

Every claim must be traceable to the supplied source or a cited external source. Never invent facts, statistics,
credentials or quotations.

## The claims ledger (content.md)
One row per visible claim: `| # | Claim as shown | Type | Source | Evidence |`
- `source`: from the supplied article. Evidence contains an exact quoted phrase from it.
- `research`: a cited external source (author, title, publication, year).
- `illustration`: drawn to explain; the graphic must show an "illustration" label.
- `author`: the author's own opinion or a summary they approve.

## Run
`npm run sources -- <project>` checks quoted phrases verbatim against the source file, missing sources, unlabelled
illustrations, and numbers that appear in the graphic but not in the ledger.

## Then judge (the script cannot)
- Is each claim fair to the source, or has shortening changed its meaning?
- Are paraphrases of research presented as paraphrases?
- Are names, titles and years of citations right?
- List anything the author must confirm. Do not publish or mark approved.
