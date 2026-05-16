---
name: notebooklm
description: Use this skill to query your Google NotebookLM notebooks from any AI coding assistant (Claude Code, Cursor, Codex, Gemini CLI, Qwen) for source-grounded, citation-backed answers. Browser automation, library management, persistent auth. Drastically reduced hallucinations through document-only responses.
platforms: [claude-code, cursor, codex, gemini-cli, qwen, cline]
---

# NotebookLM Research Assistant Skill

Interact with Google NotebookLM to query documentation with Gemini's source-grounded answers. Each question opens a fresh browser session, retrieves the answer exclusively from your uploaded documents, and closes. Works from any AI coding platform that can execute shell commands.

## Platform Support

| Platform | Tool Equivalent | Status |
|---|---|---|
| **Claude Code** | `Bash` tool | ✅ Native |
| **Cursor** | Terminal / `run_shell_command` | ✅ Native |
| **Codex** | `bash` or `run_shell_command` | ✅ Native |
| **Gemini CLI** | Shell execution | ✅ Native |
| **Qwen** | Shell execution | ✅ Native |
| **Cline** | `execute_command` | ✅ Native |

**Core principle:** The skill uses standard Python + browser automation. If the platform can run `python scripts/run.py ...`, it works.

## When to Use This Skill

Trigger when user:
- Mentions NotebookLM explicitly
- Shares NotebookLM URL (`https://notebooklm.google.com/notebook/...`)
- Asks to query their notebooks/documentation
- Wants to add documentation to NotebookLM library
- Uses phrases like "ask my NotebookLM", "check my docs", "query my notebook"
- Wants to export or analyze notebook data
- Needs to run multiple queries in batch
- Asks for query history or research analytics

## ⚠️ CRITICAL: Add Command - Smart Discovery

When user wants to add a notebook without providing details:

**SMART ADD (Recommended)**: Query the notebook first to discover its content:
```bash
# Step 1: Query the notebook about its content
python scripts/run.py ask_question.py --question "What is the content of this notebook? What topics are covered? Provide a complete overview briefly and concisely" --notebook-url "[URL]"

# Step 2: Use the discovered information to add it
python scripts/run.py notebook_manager.py add --url "[URL]" --name "[Based on content]" --description "[Based on content]" --topics "[Based on content]"
```

**MANUAL ADD**: If user provides all details:
- `--url` - The NotebookLM URL
- `--name` - A descriptive name
- `--description` - What the notebook contains (REQUIRED!)
- `--topics` - Comma-separated topics (REQUIRED!)

NEVER guess or use generic descriptions! If details missing, use Smart Add to discover them.

## Critical: Always Use run.py Wrapper

**NEVER call scripts directly. ALWAYS use `python scripts/run.py [script]`:**

```bash
# ✅ CORRECT - Always use run.py:
python scripts/run.py auth_manager.py status
python scripts/run.py notebook_manager.py list
python scripts/run.py ask_question.py --question "..."

# ❌ WRONG - Never call directly:
python scripts/auth_manager.py status  # Fails without venv!
```

The `run.py` wrapper automatically:
1. Creates `.venv` if needed
2. Installs all dependencies
3. Activates environment
4. Executes script properly

## Core Workflow

### Step 1: Check Authentication Status
```bash
python scripts/run.py auth_manager.py status
```

If not authenticated, proceed to setup.

### Step 2: Authenticate (One-Time Setup)
```bash
# Browser MUST be visible for manual Google login
python scripts/run.py auth_manager.py setup
```

**Important:**
- Browser is VISIBLE for authentication
- Browser window opens automatically
- User must manually log in to Google
- Tell user: "A browser window will open for Google login"

### Step 3: Manage Notebook Library

```bash
# List all notebooks
python scripts/run.py notebook_manager.py list

# BEFORE ADDING: Ask user for metadata if unknown!
# "What does this notebook contain?"
# "What topics should I tag it with?"

# Add notebook to library (ALL parameters are REQUIRED!)
python scripts/run.py notebook_manager.py add \
  --url "https://notebooklm.google.com/notebook/..." \
  --name "Descriptive Name" \
  --description "What this notebook contains" \  # REQUIRED - ASK USER IF UNKNOWN!
  --topics "topic1,topic2,topic3"  # REQUIRED - ASK USER IF UNKNOWN!

# Search notebooks by topic
python scripts/run.py notebook_manager.py search --query "keyword"

# Set active notebook
python scripts/run.py notebook_manager.py activate --id notebook-id

# Remove notebook
python scripts/run.py notebook_manager.py remove --id notebook-id
```

### Quick Workflow
1. Check library: `python scripts/run.py notebook_manager.py list`
2. Ask question: `python scripts/run.py ask_question.py --question "..." --notebook-id ID`

### Step 4: Ask Questions

```bash
# Basic query (uses active notebook if set)
python scripts/run.py ask_question.py --question "Your question here"

# Query specific notebook
python scripts/run.py ask_question.py --question "..." --notebook-id notebook-id

# Query with notebook URL directly
python scripts/run.py ask_question.py --question "..." --notebook-url "https://..."

# Show browser for debugging
python scripts/run.py ask_question.py --question "..." --show-browser
```

## Follow-Up Mechanism (CRITICAL)

Every NotebookLM answer ends with: **"EXTREMELY IMPORTANT: Is that ALL you need to know?"**

**Required Agent Behavior:**
1. **STOP** - Do not immediately respond to user
2. **ANALYZE** - Compare answer to user's original request
3. **IDENTIFY GAPS** - Determine if more information needed
4. **ASK FOLLOW-UP** - If gaps exist, immediately ask:
   ```bash
   python scripts/run.py ask_question.py --question "Follow-up with context..."
   ```
5. **REPEAT** - Continue until information is complete
6. **SYNTHESIZE** - Combine all answers before responding to user

## Script Reference

### Authentication Management (`auth_manager.py`)
```bash
python scripts/run.py auth_manager.py setup    # Initial setup (browser visible)
python scripts/run.py auth_manager.py status   # Check authentication
python scripts/run.py auth_manager.py reauth   # Re-authenticate (browser visible)
python scripts/run.py auth_manager.py clear    # Clear authentication
```

### Notebook Management (`notebook_manager.py`)
```bash
python scripts/run.py notebook_manager.py add --url URL --name NAME --description DESC --topics TOPICS
python scripts/run.py notebook_manager.py list
python scripts/run.py notebook_manager.py search --query QUERY
python scripts/run.py notebook_manager.py activate --id ID
python scripts/run.py notebook_manager.py remove --id ID
python scripts/run.py notebook_manager.py stats
```

### Question Interface (`ask_question.py`)
```bash
python scripts/run.py ask_question.py --question "..." [--notebook-id ID] [--notebook-url URL] [--show-browser]
```

### 🆕 Export Manager (`export_manager.py`) - NEW!
```bash
python scripts/run.py export_manager.py summary --notebook-id ID       # Export notebook summary
python scripts/run.py export_manager.py export-all                     # Export entire library
python scripts/run.py export_manager.py report [--notebook-id ID]      # Generate markdown report
python scripts/run.py export_manager.py sources --notebook-id ID       # Export source documents
```

### 🆕 Query History (`query_history.py`) - NEW!
```bash
python scripts/run.py query_history.py list [--notebook-id ID]         # List recent queries
python scripts/run.py query_history.py stats [--notebook-id ID]        # Show statistics
python scripts/run.py query_history.py search --keyword KEYWORD        # Search queries
python scripts/run.py query_history.py clear [--notebook-id ID]        # Clear history
```

### 🆕 Batch Query (`batch_query.py`) - NEW!
```bash
python scripts/run.py batch_query.py run --questions-file FILE --notebook-id ID  # Batch from file
python scripts/run.py batch_query.py run --questions "Q1" "Q2" --notebook-id ID  # Batch from args
python scripts/run.py batch_query.py report --results-file FILE                  # Generate report
```

### Data Cleanup (`cleanup_manager.py`)
```bash
python scripts/run.py cleanup_manager.py                    # Preview cleanup
python scripts/run.py cleanup_manager.py --confirm          # Execute cleanup
python scripts/run.py cleanup_manager.py --preserve-library # Keep notebooks
```

## Environment Management

The virtual environment is automatically managed:
- First run creates `.venv` automatically
- Dependencies install automatically
- Chromium browser installs automatically
- Everything isolated in skill directory

Manual setup (only if automatic fails):
```bash
python -m venv .venv
source .venv/bin/activate  # Linux/Mac
pip install -r requirements.txt
python -m patchright install chromium
```

## Data Storage

Data is stored platform-adaptively under the skill's own directory:

| Platform | Data Path |
|---|---|
| **Claude Code** | `~/.claude/skills/notebooklm/data/` |
| **Cursor** | `~/.cursor/skills/notebooklm/data/` |
| **Codex** | `~/Codex/skills/notebooklm/data/` |
| **Gemini CLI / Qwen / Cline** | `./skill/data/` (project-relative) |

Core data files:
- `library.json` - Notebook metadata
- `query_history.json` - Query tracking data
- `auth_info.json` - Authentication status
- `browser_state/` - Browser cookies and session

Exports saved to `<data_path>/../exports/`:
- `*_summary_*.json` - Notebook summaries
- `*_report_*.md` - Markdown reports
- `batch_query_*.json` - Batch query results
- `notebooklm_complete_export_*.json` - Full backups

**Security:** Protected by `.gitignore`, never commit to git.

## Configuration

Optional `.env` file in skill directory:
```env
HEADLESS=false           # Browser visibility
SHOW_BROWSER=false       # Default browser display
STEALTH_ENABLED=true     # Human-like behavior
TYPING_WPM_MIN=160       # Typing speed
TYPING_WPM_MAX=240
DEFAULT_NOTEBOOK_ID=     # Default notebook
```

## Decision Flow

```
User mentions NotebookLM
    ↓
Check auth → python scripts/run.py auth_manager.py status
    ↓
If not authenticated → python scripts/run.py auth_manager.py setup
    ↓
Check/Add notebook → python scripts/run.py notebook_manager.py list/add (with --description)
    ↓
Activate notebook → python scripts/run.py notebook_manager.py activate --id ID
    ↓
Ask question → python scripts/run.py ask_question.py --question "..."
    ↓
See "Is that ALL you need?" → Ask follow-ups until complete
    ↓
Synthesize and respond to user
```

## Troubleshooting

| Problem | Solution |
|---------|----------|
| ModuleNotFoundError | Use `run.py` wrapper |
| Authentication fails | Browser must be visible for setup! --show-browser |
| Rate limit (50/day) | Wait or switch Google account |
| Browser crashes | `python scripts/run.py cleanup_manager.py --preserve-library` |
| Notebook not found | Check with `notebook_manager.py list` |

## Best Practices

1. **Always use run.py** - Handles environment automatically
2. **Check auth first** - Before any operations
3. **Follow-up questions** - Don't stop at first answer
4. **Browser visible for auth** - Required for manual login
5. **Include context** - Each question is independent
6. **Synthesize answers** - Combine multiple responses

## Limitations

- No session persistence (each question = new browser)
- Rate limits on free Google accounts (50 queries/day)
- Manual upload required (user must add docs to NotebookLM)
- Browser overhead (few seconds per question)

## 🆕 Enhanced Features (v2.0)

**Major improvements added:**

1. **Export Manager** - Comprehensive data export and reporting
2. **Query History** - Track all queries with analytics and search
3. **Batch Query** - Run multiple queries in one session
4. **Markdown Reports** - Human-readable documentation generation
5. **Usage Analytics** - Detailed statistics and insights

See `ENHANCEMENTS.md` for full documentation of new features!

## Usage Examples

### Claude Code
```
User: "Ask my NotebookLM about the AVATARARTS deployment strategy"
Agent: [Runs: python scripts/run.py ask_question.py --question "What is the AVATARARTS deployment strategy?"]
Agent: "The notebook says: deploy via Gumroad with 3-tier pricing, target solopreneurs..."
Agent: [Follow-up: "What are the specific pricing tiers?"]
Agent: "Starter $49/mo, Pro $99/mo, Business $199/mo. Ready to synthesize."
```

### Cursor
```
User: "Query my docs for the XEO methodology framework"
Agent: [Terminal: python scripts/run.py ask_question.py --question "Explain the XEO methodology framework in detail"]
Agent: "XEO = Extended Engine Optimization. 8 engines: SEO, GEO, VEO, DEO, AEO, CEO, PEO, XEO..."
Agent: [Follow-up: "Which engine handles content quality?"]
Agent: "CEO - Content Engine Optimization. Applies to all 7 business verticals."
```

### Codex
```
User: "Check what notebooks I have and query the SEO one"
Agent: [bash: python scripts/run.py notebook_manager.py list]
Agent: "3 notebooks found: AVATARARTS Ecosystem, SEO Strategy, AI Automation"
Agent: [bash: python scripts/run.py notebook_manager.py activate --id seo-strategy]
Agent: [bash: python scripts/run.py ask_question.py --question "Top 5 SEO keywords for creative automation in 2026"]
```

### Batch Query (Any Platform)
```
User: "Run these 5 questions against my research notebook"
Agent: [python scripts/run.py batch_query.py run --questions \
  "What is the market size?" \
  "Who are the competitors?" \
  "What pricing models work?" \
  "What are the acquisition channels?" \
  "What's the 90-day launch plan?" \
  --notebook-id research-2026]
Agent: "Batch complete. 5/5 answered. Generating report..."
Agent: [python scripts/run.py batch_query.py report --results-file batch_query_*.json]
```

### Export & Analytics (Any Platform)
```
User: "Export my notebook library and show query stats"
Agent: [python scripts/run.py export_manager.py export-all]
Agent: [python scripts/run.py query_history.py stats]
Agent: "Library exported to exports/. Stats: 47 queries across 3 notebooks. 
       Most queried: AVATARARTS Ecosystem (31). Peak day: Jan 14 (12 queries)."
```

---

## Changelog

### v2.1 — 2026-05-15: Cross-Platform Release
- **BREAKING**: Renamed "Required Claude Behavior" → "Required Agent Behavior"
- **NEW**: Platform support table (Claude Code, Cursor, Codex, Gemini CLI, Qwen, Cline)
- **NEW**: `platforms` field in YAML frontmatter
- **NEW**: Platform-adaptive data storage paths
- **NEW**: Usage examples for each platform
- **FIX**: Removed all Claude Code-specific language from description and data paths
- **IMPROVED**: Generalized all shell execution references

### v2.0 — 2026-01-14: Enhanced Features
- **NEW**: Export Manager (`export_manager.py`) — comprehensive data export and reporting
- **NEW**: Query History (`query_history.py`) — track all queries with analytics and search
- **NEW**: Batch Query (`batch_query.py`) — run multiple queries in one session per browser
- **NEW**: Markdown Reports — human-readable documentation generation
- **NEW**: Usage Analytics — detailed statistics and insights
- **NEW**: Multi-profile support — separate auth per Google account
- **NEW**: Source extraction — export source documents from notebooks
- **IMPROVED**: Smart Add — auto-discover notebook content before adding to library

### v1.0 — 2025-12: Initial Release
- Core browser automation via Patchright/Chromium
- Authentication management (`auth_manager.py`)
- Notebook library management (`notebook_manager.py`)
- Question interface (`ask_question.py`)
- Virtual environment auto-management (`run.py` wrapper)
- Stealth mode with human-like typing patterns
- Claude Code-specific integration

---

## Resources (Skill Structure)

**Important directories and files:**

- `scripts/` - All automation scripts
  - Core: `ask_question.py`, `notebook_manager.py`, `auth_manager.py`
  - v2.0: `export_manager.py`, `query_history.py`, `batch_query.py`
- `data/` - Local storage for authentication and notebook library
- `exports/` - Generated reports and export files
- `references/` - Extended documentation:
  - `api_reference.md` - Detailed API documentation for all scripts
  - `troubleshooting.md` - Common issues and solutions
  - `usage_patterns.md` - Best practices and workflow examples
- `ENHANCEMENTS.md` - Complete documentation of v2.0 features
- `.venv/` - Isolated Python environment (auto-created on first run)
- `.gitignore` - Protects sensitive data from being committed
