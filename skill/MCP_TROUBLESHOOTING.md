# NotebookLM MCP Server - Troubleshooting

**Issue:** MCP Server showing "error" status in Cursor  
**Date:** January 14, 2026

---

## ✅ What's Working

1. **MCP Server Installed:** `notebooklm-mcp@latest` via npx
2. **Config Correct:** `~/.cursor/mcp.json` has proper configuration
3. **Server Starts:** Successfully initializes when run manually

**Manual Test:**
```bash
npx -y notebooklm-mcp@latest
```

Output:
```
✅ NotebookLM MCP Server v1.0.0
✅ SharedContextManager initialized (PERSISTENT MODE)
✅ Chrome Profile: ~/Library/Application Support/notebooklm-mcp/chrome_profile
✅ SessionManager initialized
✅ NotebookLibrary initialized (0 notebooks)
✅ MCP Server initialized
```

---

## 🔧 Configuration

### Cursor MCP Config

**File:** `~/.cursor/mcp.json`

```json
{
  "mcpServers": {
    "notebooklm": {
      "command": "npx",
      "args": ["-y", "notebooklm-mcp@latest"]
    }
  }
}
```

---

## 🐛 Common Issues & Fixes

### Issue 1: "error" Status in Cursor

**Causes:**
- Cursor hasn't loaded the config yet
- MCP server needs authentication
- Port conflicts
- npm/npx not in PATH

**Fix:**
```bash
# 1. Restart Cursor
# Close and reopen Cursor completely

# 2. Verify npx works
which npx
npx --version

# 3. Test MCP server manually
npx -y notebooklm-mcp@latest

# 4. Check Cursor logs
# Cmd+Shift+P -> "Developer: Show Logs"
```

---

### Issue 2: Authentication Required

**Symptoms:**
- MCP tools available but queries fail
- "Not authenticated" errors

**Fix:**
In Cursor chat:
```
"Open NotebookLM auth setup"
```

Or manually:
```bash
cd ~/.claude/skills/notebooklm
python scripts/run.py auth_manager.py setup
```

---

### Issue 3: Multiple MCP Servers Conflicting

**Check:**
```bash
# See what's running
ps aux | grep notebooklm

# Kill old instances
pkill -f notebooklm-mcp
```

**Then restart Cursor**

---

## ✅ Verification Steps

### Step 1: Restart Cursor

```bash
# Close Cursor completely
# Reopen Cursor
```

### Step 2: Check MCP Status

In Cursor:
- Look at bottom status bar
- Should show: `MCP Servers: notebooklm - ready` (or `requires_authentication`)

### Step 3: Test in Chat

```
"List my NotebookLM notebooks"
```

Expected responses:
- If **ready**: Shows notebooks or empty list
- If **requires_authentication**: "Please authenticate first"
- If **error**: See troubleshooting below

---

## 🔍 Detailed Troubleshooting

### Check MCP Server Logs

Cursor stores MCP logs. To view:

```bash
# Cursor logs location
~/Library/Logs/Cursor/

# Or in Cursor:
# Cmd+Shift+P -> "Developer: Show Logs"
# Look for MCP-related errors
```

### Test MCP Server Independently

```bash
# Run server manually
npx -y notebooklm-mcp@latest

# Should see:
# ✅ NotebookLM MCP Server initialized
# (leave it running)

# In another terminal, test connection
# (MCP uses stdio, so you'd need an MCP client)
```

### Verify PATH

```bash
# Check if npx is accessible
echo $PATH | grep node

# If not found, add to PATH
export PATH="$PATH:$(dirname $(which npx))"
```

### Check Node/NPM Version

```bash
node --version   # Should be v18+
npm --version    # Should be v9+
npx --version    # Should work
```

---

## 🎯 Quick Fix Checklist

- [ ] **Restart Cursor** (most common fix)
- [ ] **Verify npx works:** `which npx && npx --version`
- [ ] **Test MCP manually:** `npx -y notebooklm-mcp@latest`
- [ ] **Kill old instances:** `pkill -f notebooklm-mcp`
- [ ] **Check config syntax:** `cat ~/.cursor/mcp.json | jq`
- [ ] **View Cursor logs:** Cmd+Shift+P -> "Developer: Show Logs"
- [ ] **Authenticate:** Say "Open NotebookLM auth setup" in Cursor

---

## 🔄 Alternative: Use Python Skill Instead

If MCP continues to have issues, you can use the Python skill:

```bash
# Already installed at
~/.claude/skills/notebooklm

# Use via CLI
nlm list
nlm ask "question"

# Use in Claude Code
# (skills auto-load, no MCP needed)
```

**Advantages of Python Skill:**
- ✅ No MCP server needed
- ✅ Multi-account support (nlma/nlmcho)
- ✅ GitHub integration
- ✅ Works immediately in Claude Code

**Disadvantages:**
- ❌ Doesn't work in Cursor/Codex/VS Code
- ❌ Only works in Claude Code

---

## 📊 Status Meanings

| Status | Meaning | Action |
|--------|---------|--------|
| **ready** | ✅ MCP server connected | Can use tools |
| **requires_authentication** | ⚠️ Need Google login | Say "Open NotebookLM auth setup" |
| **error** | ❌ Can't connect | Restart Cursor, check logs |
| **disabled** | 🔕 Manually disabled | Re-enable in settings |

---

## 🛠️ Advanced Debugging

### Enable Verbose Logging

Add to `~/.cursor/mcp.json`:

```json
{
  "mcpServers": {
    "notebooklm": {
      "command": "npx",
      "args": ["-y", "notebooklm-mcp@latest"],
      "env": {
        "DEBUG": "notebooklm:*"
      }
    }
  }
}
```

### Check Server Health

```bash
# Server creates files here:
ls -la ~/Library/Application\ Support/notebooklm-mcp/

# Should see:
# - chrome_profile/
# - library.json
# - settings.json (if configured)
```

### Reinstall MCP Package

```bash
# Clear npm cache
npm cache clean --force

# Reinstall latest
npx -y notebooklm-mcp@latest --help

# Should download fresh version
```

---

## ✅ Expected Working State

After fixes, you should see:

**In Cursor Status Bar:**
```
MCP Servers:
  Notion - requires_authentication
  apify - ready
  notebooklm - ready  ← Should say "ready" or "requires_authentication"
```

**In Cursor Chat:**
```
You: "List my NotebookLM notebooks"
Cursor: [Uses notebooklm MCP tool] → Shows notebooks or "No notebooks found"
```

---

## 🎯 Current Status (Your Setup)

**MCP Server:** ✅ Installed and tested  
**Configuration:** ✅ Correct in `~/.cursor/mcp.json`  
**Manual Test:** ✅ Starts successfully  
**Cursor Status:** ❌ Showing "error"

**Next Step:** **Restart Cursor** to reload MCP configurations

---

## 📞 Still Having Issues?

If after restart it still shows error:

1. **Check Cursor version**
   - Cmd+Shift+P -> "About"
   - Should support MCP protocol

2. **Try in Claude Code instead**
   - Already configured as Python skill
   - Works without MCP server

3. **Report upstream**
   - https://github.com/PleasePrompto/notebooklm-mcp/issues

---

*Troubleshooting guide created: 2026-01-14*
