# Conversation Logging System

**All NotebookLM conversations are now automatically logged!**

---

## 📁 Where Logs Are Saved

```
~/.claude/skills/notebooklm/conversation_logs/
├── avatararts_2026-01-14.md              # Daily markdown log (AvatarArts)
├── avatararts_conversations.csv          # All AvatarArts conversations (CSV)
├── ichoake_2026-01-14.md                 # Daily markdown log (Personal)
├── ichoake_conversations.csv             # All Personal conversations (CSV)
└── all_conversations.csv                 # Master log (all profiles)
```

---

## 📊 Log Formats

### 1. Markdown Logs (`.md`)
- **One file per profile per day**
- Human-readable conversation format
- Includes timestamps, notebook info, questions, and answers
- Great for reviewing your research sessions

**File naming:** `{profile}_{YYYY-MM-DD}.md`

### 2. CSV Logs (`.csv`)
- **One file per profile (all time)**
- Structured data format
- Easy to import into Excel, Google Sheets, or analyze with Python
- Includes metadata: timestamp, profile, notebook ID, question, answer, answer length

**File naming:** `{profile}_conversations.csv`

### 3. Master CSV (`all_conversations.csv`)
- **Combined log of all profiles**
- Use for cross-account analysis
- See all your NotebookLM queries in one place

---

## 🔍 View Your Logs

### View Markdown Log (Daily)
```bash
# Today's AvatarArts conversations
cat ~/.claude/skills/notebooklm/conversation_logs/avatararts_$(date +%Y-%m-%d).md

# Today's Personal conversations
cat ~/.claude/skills/notebooklm/conversation_logs/ichoake_$(date +%Y-%m-%d).md

# Or use less for pagination
less ~/.claude/skills/notebooklm/conversation_logs/avatararts_$(date +%Y-%m-%d).md
```

### View CSV Log
```bash
# All AvatarArts conversations
cat ~/.claude/skills/notebooklm/conversation_logs/avatararts_conversations.csv

# View in columns (formatted)
column -t -s ',' ~/.claude/skills/notebooklm/conversation_logs/avatararts_conversations.csv | less -S

# Open in Excel/Numbers
open ~/.claude/skills/notebooklm/conversation_logs/avatararts_conversations.csv
```

### View Recent Conversations
```bash
# Using the conversation logger tool
cd ~/.claude/skills/notebooklm
python scripts/run.py conversation_logger.py --recent 10

# Show statistics
python scripts/run.py conversation_logger.py --stats
```

---

## 📈 Log Statistics

View conversation stats for your active profile:

```bash
cd ~/.claude/skills/notebooklm
python scripts/run.py conversation_logger.py --stats
```

Output:
```
📊 Conversation Statistics for avatararts:
   Total conversations: 5
   Notebooks queried: 2
   Total answer length: 12,543 chars
   Avg answer length: 2,509 chars
```

---

## 🔎 Search Your Logs

### Search Markdown Files
```bash
# Search for a specific topic
grep -r "AEO" ~/.claude/skills/notebooklm/conversation_logs/*.md

# Search with context (3 lines before and after)
grep -r -C 3 "revenue" ~/.claude/skills/notebooklm/conversation_logs/*.md
```

### Search CSV Files
```bash
# Search questions
grep "automation" ~/.claude/skills/notebooklm/conversation_logs/avatararts_conversations.csv

# Search by notebook
grep "Digital Empire" ~/.claude/skills/notebooklm/conversation_logs/avatararts_conversations.csv
```

---

## 📝 What Gets Logged

Each conversation log includes:
- ✅ **Timestamp** - When the question was asked
- ✅ **Profile** - Which account (avatararts/ichoake)
- ✅ **Notebook ID** - Which notebook was queried
- ✅ **Notebook Name** - Human-readable notebook name
- ✅ **Notebook URL** - Direct link to the notebook
- ✅ **Question** - Your exact question
- ✅ **Answer** - Complete response from NotebookLM
- ✅ **Answer Length** - Character count

---

## 💡 Use Cases

### 1. Research Review
```bash
# Review today's research
cat ~/.claude/skills/notebooklm/conversation_logs/avatararts_$(date +%Y-%m-%d).md

# Review specific date
cat ~/.claude/skills/notebooklm/conversation_logs/avatararts_2026-01-14.md
```

### 2. Export for Analysis
```bash
# Copy CSV to your desktop for analysis
cp ~/.claude/skills/notebooklm/conversation_logs/avatararts_conversations.csv ~/Desktop/

# Import into Python/Pandas for analysis
python
>>> import pandas as pd
>>> df = pd.read_csv('conversation_logs/avatararts_conversations.csv')
>>> df.head()
```

### 3. Share Research
```bash
# Copy a specific day's research to share
cp ~/.claude/skills/notebooklm/conversation_logs/avatararts_2026-01-14.md ~/Desktop/research-notes.md
```

### 4. Search Across All Conversations
```bash
# Find all conversations about a topic
grep -i "quantum" ~/.claude/skills/notebooklm/conversation_logs/all_conversations.csv
```

---

## 🎨 Example: Analyze Your Research Patterns

```python
#!/usr/bin/env python3
import pandas as pd
from pathlib import Path

# Load all conversations
logs_dir = Path.home() / '.claude/skills/notebooklm/conversation_logs'
df = pd.read_csv(logs_dir / 'all_conversations.csv')

# Analysis
print(f"Total conversations: {len(df)}")
print(f"Average answer length: {df['Answer Length'].mean():.0f} chars")
print(f"\nMost queried notebooks:")
print(df['Notebook Name'].value_counts())
print(f"\nConversations by profile:")
print(df['Profile'].value_counts())

# Most common questions
print(f"\nYour questions:")
for i, q in enumerate(df['Question'].head(10), 1):
    print(f"{i}. {q}")
```

---

## 🛠️ Advanced: Custom Analysis

### Count Questions by Topic
```bash
# Count questions about AI
grep -c "AI\|artificial intelligence" ~/.claude/skills/notebooklm/conversation_logs/avatararts_conversations.csv

# Count questions about revenue
grep -c "revenue\|money\|monetization" ~/.claude/skills/notebooklm/conversation_logs/avatararts_conversations.csv
```

### Extract All Questions
```bash
# Get just the questions column
cut -d',' -f6 ~/.claude/skills/notebooklm/conversation_logs/avatararts_conversations.csv | tail -n +2
```

### Generate Weekly Report
```bash
# Get this week's conversations
grep "2026-01-1[0-9]" ~/.claude/skills/notebooklm/conversation_logs/avatararts_conversations.csv > this_week.csv
```

---

## 📊 View Logs in Different Tools

### Excel/Google Sheets
```bash
# Open in default spreadsheet app
open ~/.claude/skills/notebooklm/conversation_logs/avatararts_conversations.csv
```

### VS Code
```bash
# Open in VS Code
code ~/.claude/skills/notebooklm/conversation_logs/avatararts_2026-01-14.md
```

### Less (Terminal Viewer)
```bash
# Paginated view
less ~/.claude/skills/notebooklm/conversation_logs/avatararts_2026-01-14.md
```

---

## 🔄 Automatic Logging

**Logging happens automatically** every time you query NotebookLM with:
- `nlma ask "question"` (AvatarArts)
- `nlmcho ask "question"` (Personal)
- Direct script: `python scripts/run.py ask_question.py --question "..."`

No configuration needed - just use the commands and your conversations are saved!

---

## 📍 Quick Access

Add these aliases to your `~/.zshrc`:

```bash
# View today's logs
alias nlm-logs-today='cat ~/.claude/skills/notebooklm/conversation_logs/avatararts_$(date +%Y-%m-%d).md'
alias nlmcho-logs-today='cat ~/.claude/skills/notebooklm/conversation_logs/ichoake_$(date +%Y-%m-%d).md'

# View all logs
alias nlm-logs='ls -lh ~/.claude/skills/notebooklm/conversation_logs/'

# Open logs directory
alias nlm-logs-open='open ~/.claude/skills/notebooklm/conversation_logs/'

# Show stats
alias nlm-stats='cd ~/.claude/skills/notebooklm && python scripts/run.py conversation_logger.py --stats'
```

Then reload: `source ~/.zshrc`

Use:
```bash
nlm-logs-today   # View today's AvatarArts log
nlm-logs         # List all log files
nlm-stats        # Show statistics
```

---

## ✅ Summary

**Your conversations are now automatically logged to:**
1. 📄 **Markdown** - Human-readable daily logs
2. 📊 **CSV** - Structured data for analysis
3. 📋 **Master CSV** - Combined cross-account log

**View logs:**
```bash
# Today's markdown
cat ~/.claude/skills/notebooklm/conversation_logs/avatararts_$(date +%Y-%m-%d).md

# All conversations (CSV)
cat ~/.claude/skills/notebooklm/conversation_logs/avatararts_conversations.csv

# Statistics
cd ~/.claude/skills/notebooklm && python scripts/run.py conversation_logger.py --stats
```

**Every question and answer is saved automatically!** 🎉

---

*Conversation logging enabled: 2026-01-14*
