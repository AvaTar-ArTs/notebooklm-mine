# Source Extraction Script Versions

**Evolution and learnings from each version**

---

## V1: Initial Test (`source_csv_extractor_test.py`)

### What It Did
- Basic source extraction attempt
- Multiple extraction strategies
- Fast execution

### Results
- ⚠️ Extracted 0 sources
- Too fast - didn't wait for content to load
- Sources panel opened but content didn't load

### Key Learnings
1. **Too fast** - Page needs time to load fully
2. **Lazy loading** - Content loads as you scroll
3. **Panel timing** - After clicking sources, need to wait for content
4. **Need screenshots** - Can't see what we're looking at without debugging

### Status
**PRESERVED** - Kept as learning reference

---

## V2: Improved with Patience (`source_csv_extractor_v2.py`)

### Improvements Over V1
1. **Longer wait times**
   - 10 seconds initial page load (vs 5s in v1)
   - 8 seconds after clicking sources panel (vs 3s in v1)
   
2. **Scrolling for lazy loading**
   - Scrolls page in chunks to trigger content load
   - Waits during scroll to let content appear
   
3. **Screenshots for debugging**
   - Takes screenshots at key points
   - Saved to `extracted_sources/screenshots/`
   
4. **More comprehensive detection**
   - More source types (Dropbox, OneDrive, GitLab, etc.)
   - File extension extraction
   - Confidence levels (high/medium/low)
   
5. **Better context extraction**
   - Tries to get parent container text
   - Looks for file patterns in page text
   - Enhanced CSV with more columns

### New CSV Columns
```
- id
- notebook_name
- notebook_url
- source_title
- source_url
- source_type
- file_extension          [NEW]
- domain
- path
- context
- extracted_at
- extraction_method
- confidence              [NEW]
```

### Source Types Detected
- YouTube/Vimeo Videos
- Google Drive/Docs/Sheets/Slides/Forms
- PDF, Word, Excel, PowerPoint
- Text, Markdown
- GitHub/GitLab (repos, files, dirs)
- arXiv, Google Scholar, ResearchGate
- Wikipedia, Medium, Notion
- Dropbox, OneDrive
- Generic web pages

### Status
**ACTIVE** - Current working version

---

## How to Run

### V1 (Learning Reference)
```bash
cd ~/.claude/skills/notebooklm
python scripts/run.py source_csv_extractor_test.py
```

### V2 (Current)
```bash
cd ~/.claude/skills/notebooklm
python scripts/run.py source_csv_extractor_v2.py
```

---

## Output Files

### V2 Creates
1. **CSV File**
   - `extracted_sources/Digital-Empire-Blueprint-2025_sources_v2_TIMESTAMP.csv`
   - Structured data with all source details
   
2. **Markdown Report**
   - `extracted_sources/Digital-Empire-Blueprint-2025_sources_v2_TIMESTAMP.md`
   - Human-readable report grouped by type
   
3. **Screenshots** (debugging)
   - `extracted_sources/screenshots/01_initial_load_HHMMSS.png`
   - `extracted_sources/screenshots/02_after_scroll_HHMMSS.png`
   - `extracted_sources/screenshots/03_sources_panel_HHMMSS.png`

---

## Future Versions (Ideas)

### V3 Possibilities
- **Download sources** - Actually download PDFs/docs
- **Content extraction** - Extract text from sources
- **OCR** - Extract text from images
- **Summary generation** - AI summary of each source
- **Duplicate detection** - Find similar sources
- **Source validation** - Check if URLs still work
- **Metadata enrichment** - Get title, author, date from sources

### V4 Possibilities
- **Parallel processing** - Extract from multiple notebooks at once
- **Database storage** - SQLite for queryable source library
- **Search interface** - Search across all extracted sources
- **Auto-update** - Re-extract periodically to catch new sources

---

## Version Comparison

| Feature | V1 | V2 | V3 (Future) |
|---------|----|----|-------------|
| Wait time | 5-8s | 18s+ | Dynamic |
| Scrolling | ❌ | ✅ | ✅ Smart |
| Screenshots | ❌ | ✅ | ✅ |
| File extensions | ❌ | ✅ | ✅ |
| Confidence scores | ❌ | ✅ | ✅ Enhanced |
| Source types | 10 | 25+ | 50+ |
| Context extraction | Basic | Enhanced | AI-powered |
| Download capability | ❌ | ❌ | ✅ |
| Content extraction | ❌ | ❌ | ✅ |

---

## Test Results Log

### V1 Test - 2026-01-14 05:XX
- Sources found: 0
- Time: ~20 seconds
- Issue: Too fast, content didn't load

### V2 Test - Pending
- Run command to test:
  ```bash
  cd ~/.claude/skills/notebooklm
  python scripts/run.py source_csv_extractor_v2.py
  ```

---

*Document created: 2026-01-14*
*Last updated: 2026-01-14*
