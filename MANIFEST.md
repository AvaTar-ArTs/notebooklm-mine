# NotebookLM - Merged Archive Manifest

**Created:** 2026-05-15  
**Target:** `/Volumes/bakUp/NotebookLM`

## Overview

This directory consolidates all NotebookLM-related files from 17 source locations across multiple drives and repositories. Duplicate/symlink copies were intelligently merged (unique content only, existing files preserved with `--ignore-existing`).

## Directory Structure

| Directory | Size | Files | Description |
|-----------|------|-------|-------------|
| `notebooks-data/` | 2.5 GB | 2,300 | NotebookLM notebook exports (notebooks, sources, artifacts, chat histories) |
| `notebooklm/` | 174 MB | 1,765 | Main NotebookLM skill/docs repository (merged from multiple copies) |
| `notebooklm-backup-20260114-064042/` | 174 MB | — | Backup of notebooklm from 2026-01-14 |
| `notebookLms/` | 155 MB | — | Browser-based NotebookLMs version |
| `notebooklm-py/` | 37 MB | 244 | `notebooklm-py` Python library (from `/Users/steven/pythons/notebooklm-py/`) |
| `notebooklm-mcp/` | 1.5 MB | 197 | NotebookLM MCP TypeScript server |
| `notebooklm-skill/` | 536 KB | 44 | Skill git repository and reference copies from all sources |
| `archive/` | 12 KB | — | Tree/file listings from AvaTar-ArTs directories |
| `notebooklm-skill-og/` | — | — | Original skill (pre-existing) |
| `notebooklm-youtube-skill/` | — | — | YouTube skill (pre-existing) |
| `notebooklm-youtube-skill-og/` | — | — | Original YouTube skill (pre-existing) |

### Root-Level Files

- `notebooklm-complete-archive-20260121.tar.gz` (24 MB) - Complete archive tar
- `notebooklm-enhancement-advisor.md` - Enhancement advisor
- `notebooklm-mcpo.txt` (384 KB) - MCP output log

## Source Directories Merged

| # | Source | Merged Into | Content |
|---|--------|-------------|---------|
| 1 | `/Users/steven/NotebookLM/skill/notebooklm-skill/` | `notebooklm-skill/` | Git repo with README.md |
| 2 | `/Users/steven/AvaTar-ArTs/notebooklm-skill/` | `notebooklm-skill/copies/`, `archive/` | Tree/file listings |
| 3 | `/Users/steven/my-supremepowers/NotebookLM/notebooklm-skill/` | `notebooklm-skill/copies/` | README.md stub |
| 4 | `/Users/steven/my-supremepowers/agents/notebooklm/notebookllm/notebooklm-skill/` | `notebooklm-skill/copies/` | README.md stub |
| 5 | `/Users/steven/my-supremepowers/agents/notebooklm/notebooklm/notebooklm-skill/` | `notebooklm-skill/copies/` | README.md stub |
| 6 | `/Users/steven/pythons/notebooklm-py/` | `notebooklm-py/` | Full Python library (src, tests, docs, cassettes) |
| 7 | `/Users/steven/my-supremepowers/agents/notebooklm/notebooklm-mcp/` | `notebooklm-mcp/` | Added REFERENCE.md, dist/ (compiled JS) |
| 8 | `/Users/steven/AvaTar-ArTs/notebooklm-mcp/` | `archive/` | Tree/file listings |
| 9 | iCloud Takeout (`...Takeout/NotebookLM/`) | `notebooks-data/takeout/` | 16 notebook exports |
| 10 | `/Users/steven/NotebookLM/` | `notebooklm/`, `notebooks-data/` | Skill files + 12 notebook directories + root CSVs/index |
| 11 | `/Users/steven/AvaTar-ArTs/NotebookLM/` | `archive/` | Tree listing |
| 12 | iCloud `notebookLM` | (empty) | Empty directory, skipped |
| 13 | `/Users/steven/my-supremepowers/agents/notebooklm/` | `notebooklm/` | Parent dir (contents already merged via subdirs) |
| 14 | `/Users/steven/pythons/notebooklm-py/src/notebooklm/` | `notebooklm-py/` | Source already included in full Python copy |
| 15 | `/Users/steven/my-supremepowers/agents/notebooklm/notebooklm/` | `notebooklm/` | Added `2026-01-14-what-skills-do-i-have.txt`, `REFERENCE.md` |
| 16 | `/Users/steven/my-supremepowers/NotebookLM/` | `notebooklm/` | Added same unique files (already covered) |
| 17 | `/Users/steven/my-supremepowers/agents/notebooklm/notebookllm/` | `notebooklm/` | Added same unique files (already covered) |

## Merge Methodology

- **Tool:** `rsync -av --ignore-existing` — only copies files that don't exist in target
- **Existing content preserved:** No files in the target were overwritten
- **Deduplication:** Multiple identical copies of notebooklm/ skill/docs files were merged into a single `notebooklm/` directory
- **Uniqueness:** Only genuinely unique files were added (e.g., `REFERENCE.md`, `2026-01-14-what-skills-do-i-have.txt`)
- **Browser state preserved:** Chrome browser profiles and auth data in `notebooklm/data/` were kept as-is

## Key Unique Files Added During Merge

- `notebooklm/2026-01-14-what-skills-do-i-have.txt` (46 KB) - Skills inventory
- `notebooklm/REFERENCE.md` - Quick reference doc
- `notebooklm-mcp/REFERENCE.md` - MCP reference
- `notebooklm-mcp/dist/` - Compiled TypeScript output
- Full Python library in `notebooklm-py/`
- All notebook data from 12 notebook directories
- iCloud Takeout data with 16 notebook exports

## Additional Items from `/Users/steven/NotebookLM/`

| Item | Target Location | Notes |
|------|----------------|-------|
| `metadata.json` | `notebooks-data/metadata.json` | Root metadata file |
| `site/` | `site/` | Static site (similar to `notebookLms/`) |
| `skill/` | `notebooklm/` | Content already fully merged into main repo |
| `Steven's Automation Ecosystem/` | `notebooks-data/` | Additional notebook export |
| `docs/plans/` | `notebooks-data/docs/plans/` | Digital empire activation plan |
| `scripts/generate_notebooklm_static_site.py` | `notebooklm/scripts/` | Static site generator script |
| `.git/config` | `notebooks-data/git-config.txt` | Git repo config reference |
| `.qwen/` | `notebooks-data/.qwen/` | Qwen IDE settings |
