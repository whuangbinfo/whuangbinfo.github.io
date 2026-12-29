# whuangbinfo.github.io
My personal webpage

## Changes — 2026-12-28

### Research section (new)
Replaced the old single **Projects** page with a dedicated **Research** section:
- **Hub** — `research.md`, linking to each project.
- **Five project pages** under `research/`:
  - *CAF Heterogeneity* — cancer-associated fibroblast states in bladder cancer and their link to chemoresistance.
  - *Myelopoiesis Shift* — chemotherapy-induced pyroptosis skews systemic myelopoiesis toward neutrophil-dominant inflammation.
  - *In Silico Screening for KMT2A::AFF1* — FusionTarget drug-repurposing framework against fusion proteins.
  - *NHE6 in MM* — NHE6-driven endosome–autophagy axis and proteasome-inhibitor resistance in multiple myeloma.
  - *BladdeR Shiny App* — interactive R/Shiny tool for bladder-cancer gene signatures.
- **Navigation** — custom header with a Research dropdown (`_includes/header.html`); `header_pages` updated in `_config.yml`.

### Figures & source PDFs
- Extracted the figure panels from the source papers into `assets/`.
- Added the three source-paper PDFs (`wong_natcomm_2025.pdf`, `kmt2a_aff1_2026.pdf`, `nhe6_mm.pdf`).

### Pages & metadata
- Updated the About, CV, and Contact pages, the home page, and site metadata.

### Cleanup
- Removed superseded draft pages, a duplicate asset folder (`assets_nhe6/`), the intermediate figure-processing directory (`_figwork/`), and temporary extraction scripts/text dumps.
