# NotebookLM GitHub Repositories

**Updated:** January 14, 2026  
**Account:** AvaTar-ArTs  
**Status:** ✅ Both repositories published

---

## 📚 Your Repositories

### 1. NotebookLM Skill (Python) - Multi-Account

**Repository:** https://github.com/AvaTar-ArTs/notebooklm-skill  
**Type:** Python-based Claude Code Skill  
**Version:** Custom v2.0 with multi-account support  
**Status:** ✅ Published (16 files, 5,537 lines)

**Features:**
- ✅ Multi-account profile system
- ✅ Auto-switching commands (`nlma`, `nlmcho`)
- ✅ GitHub integration (tokens + SSH)
- ✅ Query analytics & history
- ✅ Export & reporting
- ✅ Complete documentation suite

**Installation:**
```bash
# Clone to Claude skills directory
git clone https://github.com/AvaTar-ArTs/notebooklm-skill.git ~/.claude/skills/notebooklm

# Setup
cd ~/.claude/skills/notebooklm
python scripts/run.py auth_manager.py setup
```

**Quick Start:**
```bash
# AvatarArts account (me@avatararts.org)
nlma list
nlma ask "What's in my business notebooks?"

# Personal account (sjchaplinski@gmail.com)
nlmcho list
nlmcho ask "What's in my personal notes?"
```

---

### 2. NotebookLM MCP Server (TypeScript)

**Repository:** https://github.com/AvaTar-ArTs/notebooklm-mcp  
**Type:** TypeScript-based MCP Server  
**Version:** 1.2.1 (synced with upstream)  
**Status:** ✅ Published (fork up to date)  
**Upstream:** https://github.com/PleasePrompto/notebooklm-mcp

**Features:**
- ✅ MCP protocol implementation
- ✅ Persistent sessions
- ✅ Tool profiles (minimal/standard/full)
- ✅ LibreChat compatibility
- ✅ Thinking detection
- ✅ Multi-client support

**Installation:**
```bash
# Via npx (recommended)
claude mcp add notebooklm npx notebooklm-mcp@latest

# Or from your fork
npm install -g https://github.com/AvaTar-ArTs/notebooklm-mcp
```

**Quick Start:**
```bash
# In Claude Code/Cursor
"Log me in to NotebookLM"
"Add [notebook-link] to library"
"Research this topic in NotebookLM"
```

---

## 🎯 Which One to Use?

### Use Python Skill If:

✅ You need **multi-account support** (me@avatararts.org + sjchaplinski@gmail.com)  
✅ You want **GitHub integration** (auto-load tokens per account)  
✅ You need **query analytics** and history tracking  
✅ You want **export & reporting** features  
✅ You prefer **Python** ecosystem  
✅ You use **Claude Code only**  
✅ You want **profile-based workflows** (nlma/nlmcho)

**Best for:** Power users with multiple Google accounts doing research + development

---

### Use TypeScript MCP If:

✅ You use **multiple AI clients** (Claude, Cursor, Codex, VS Code, etc.)  
✅ You want **persistent sessions** (faster follow-ups)  
✅ You prefer **TypeScript** ecosystem  
✅ You want **one-command installation**  
✅ You need **tool profile optimization**  
✅ You're okay with **manual account switching**

**Best for:** Cross-client compatibility and interactive research sessions

---

## 📊 Repository Comparison

| Feature | Python Skill | TypeScript MCP | Winner |
|---------|-------------|----------------|--------|
| **Installation** | Manual clone | One command | MCP |
| **Client Support** | Claude Code | 6+ clients | MCP |
| **Multi-Account** | **Profile system** | Manual | **Skill** |
| **GitHub Integration** | **Tokens + SSH** | None | **Skill** |
| **Analytics** | **Full tracking** | None | **Skill** |
| **Export/Reports** | **JSON + Markdown** | None | **Skill** |
| **Sessions** | Stateless | Persistent | MCP |
| **Tool Profiles** | All tools | 3 modes | MCP |

---

## 🔗 Repository Links

### Python Skill (AvaTar-ArTs)

- **Main Repo:** https://github.com/AvaTar-ArTs/notebooklm-skill
- **Clone URL (HTTPS):** `https://github.com/AvaTar-ArTs/notebooklm-skill.git`
- **Clone URL (SSH):** `git@github.com:AvaTar-ArTs/notebooklm-skill.git`
- **Issues:** https://github.com/AvaTar-ArTs/notebooklm-skill/issues
- **Wiki:** https://github.com/AvaTar-ArTs/notebooklm-skill/wiki

### TypeScript MCP (AvaTar-ArTs)

- **Main Repo:** https://github.com/AvaTar-ArTs/notebooklm-mcp
- **Clone URL (HTTPS):** `https://github.com/AvaTar-ArTs/notebooklm-mcp.git`
- **Clone URL (SSH):** `git@github.com:AvaTar-ArTs/notebooklm-mcp.git`
- **Upstream:** https://github.com/PleasePrompto/notebooklm-mcp
- **NPM Package:** https://www.npmjs.com/package/notebooklm-mcp

---

## 🚀 Getting Started

### For Multi-Account Workflows (Python Skill)

```bash
# 1. Clone your repository
git clone git@github.com:AvaTar-ArTs/notebooklm-skill.git ~/.claude/skills/notebooklm

# 2. Setup profiles
cd ~/.claude/skills/notebooklm
python scripts/run.py profile_manager.py list

# 3. Authenticate both accounts
nlma auth      # AvatarArts (me@avatararts.org)
nlmcho auth    # Personal (sjchaplinski@gmail.com)

# 4. Add notebooks
nlma add       # Business notebooks
nlmcho add     # Personal notebooks

# 5. Start querying
nlma ask "What's the POD strategy?"
nlmcho ask "What's in my notes?"
```

### For MCP Clients (TypeScript)

```bash
# 1. Install MCP server
claude mcp add notebooklm npx notebooklm-mcp@latest

# 2. Authenticate in chat
"Log me in to NotebookLM"

# 3. Add notebook
"Add [notebook-link] to library"

# 4. Query
"Research this in NotebookLM: [topic]"
```

---

## 📝 Documentation

### Python Skill Documentation

Available in repository:
- `README.md` - Main guide
- `MULTI_ACCOUNT.md` - Multi-account setup
- `SSH_SETUP.md` - SSH key configuration
- `ACCOUNT_TOKENS.md` - GitHub token setup
- `QUICK_START_MULTI_ACCOUNT.md` - Quick reference
- `CODEBASE_ANALYSIS.md` - Technical deep dive
- `COMPARISON_MCP_VS_SKILL.md` - Feature comparison

### TypeScript MCP Documentation

- Main README: https://github.com/AvaTar-ArTs/notebooklm-mcp
- Usage Guide: https://github.com/AvaTar-ArTs/notebooklm-mcp/blob/main/docs/usage-guide.md
- Tool Reference: https://github.com/AvaTar-ArTs/notebooklm-mcp/blob/main/docs/tools.md
- Configuration: https://github.com/AvaTar-ArTs/notebooklm-mcp/blob/main/docs/configuration.md

---

## 🔄 Syncing with Upstream

### TypeScript MCP (Fork Maintenance)

Your fork stays synced with upstream:

```bash
# Add upstream remote (one time)
cd ~/repos/notebooklm-mcp
git remote add upstream https://github.com/PleasePrompto/notebooklm-mcp.git

# Sync with upstream
git fetch upstream
git checkout main
git merge upstream/main
git push origin main
```

### Python Skill (Custom Implementation)

Your skill is a custom implementation - no upstream sync needed:

```bash
# Just push your changes
cd ~/.claude/skills/notebooklm
git add .
git commit -m "Update"
git push origin master
```

---

## 🎯 Account Configuration

### GitHub Accounts Indexed

Both repositories reference your accounts:

**AvatarArts (me@avatararts.org):**
- GitHub: **AvaTar-ArTs**
- SSH Key: `~/.ssh/id_ed25519_avatararts`
- Token: `~/.env.d/github.env`
- Profile Command: `nlma`

**Personal (sjchaplinski@gmail.com):**
- GitHub: **ichoake**
- SSH Key: `~/.ssh/id_ed25519`
- Token: `~/.env.d/github-ichoake.env`
- Profile Command: `nlmcho`

---

## 📊 Statistics

### Python Skill

- **Files:** 16
- **Lines of Code:** 5,537
- **Documentation Files:** 16
- **Python Modules:** 13
- **Features:** Multi-account, GitHub integration, analytics, exports

### TypeScript MCP

- **Version:** 1.2.1
- **Stars:** 415 (upstream)
- **Language:** TypeScript
- **Dependencies:** 6 npm packages
- **Features:** MCP protocol, persistent sessions, tool profiles

---

## ✅ Repository Status

**Both repositories are:**
- ✅ Synced with latest code
- ✅ Pushed to your GitHub (AvaTar-ArTs)
- ✅ Documented with your account info
- ✅ Ready for use and contributions

**Python Skill:**
- ✅ Custom multi-account implementation
- ✅ Enhanced with your workflows
- ✅ Documented with AvaTar-ArTs & ichoake accounts

**TypeScript MCP:**
- ✅ Synced with upstream (v1.2.1)
- ✅ Fork is up to date
- ✅ Ready for MCP clients

---

## 🎉 Next Steps

### For Python Skill

1. **Share your work:**
   - Add GitHub topic tags: `notebooklm`, `claude-code`, `multi-account`
   - Add description to repository
   - Create releases/tags
   - Share on Reddit/HN

2. **Enhance features:**
   - Add MCP protocol support
   - Implement persistent sessions
   - Add tool profiles
   - Create npm package

3. **Community:**
   - Enable GitHub Discussions
   - Accept contributions
   - Create issue templates

### For TypeScript MCP

1. **Stay synced:**
   - Watch upstream for updates
   - Merge upstream changes regularly
   - Report bugs/contribute back

2. **Customize:**
   - Add your custom tools
   - Enhance with your features
   - Share improvements

3. **Integrate:**
   - Use with Python Skill
   - Cross-reference documentation
   - Unified workflows

---

**Both repositories are now live and ready!** 🚀

Your GitHub: https://github.com/AvaTar-ArTs

---

*Repository index updated: 2026-01-14*
