# Changelog

## 2026-05-15 — Consolidated NotebookLM Backup

### Merge Sources → `/Volumes/bakUp/NotebookLM/`

Merged all scattered NotebookLM directories into a single consolidate backup:

| Source | Result |
|--------|--------|
| `~/NotebookLM` → backup root | 1.82 GB merged (3,110 files) |
| `~/my-supremepowers/agents/notebooklm` → backup root | 129 MB merged (2,115 files, including `notebookllm/` + 9 new notebooks) |
| `~/pythons/notebooklm-py` → `notebooklm-py/` | Already fully covered (no-op) |
| AvaTar-ArTs stubs | Just `-tree.txt`/`-files.txt` dumps (no content) |
| `~/my-supremepowers/NotebookLM` | Already fully covered (no-op) |
| iCloud copy | Empty (no-op) |
| iPhone Takeout | "One Big Beautiful Bill Act" notebook merged via SP agents source |

### New notebooks discovered during merge
- Automated Python Script Classification and Organiz
- Dominion_ A Dystopian Regime / Dominion_s Fall_
- DrAdu Deep Compare Agent Analysis
- GoldRoad
- Junkyard Symphony_ Raccoon Alley Album Art
- Outline of the _One Big Beautiful Bill Act_
- Project 2025
- Tapestry of Tyranny_ A Dystopian Forecast
- theBarren, theBarren-story, trashyTales

### Git Setup
- Initialized repo: `AvaTar-ArTs/notebooklm-mine`
- Pushed 3,239 files to `main` branch
- Comprehensive `.gitignore` excludes binaries (.wav, .mp4, .mp3, .png, .pdf), generated scans, site/, config dust, archives, browser cache

### Scans
- Pre-merge: `docs-05-15-20:27.csv` (4,358 files)
- Post-merge: `docs-05-15-21:52.csv` (4,356 files)
- Coverage verified via Python script — all sources confirmed within consolidate

### Backup size
- 3.5 GB total on disk (mostly excluded binaries)
- 3,239 files in git (text-only: .html Sources, .json metadata, .md, .py, .yaml)
