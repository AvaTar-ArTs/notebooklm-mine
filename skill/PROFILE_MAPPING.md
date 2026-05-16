# Profile Mapping & Multi-Account Setup

## 🎯 Account Mapping

Each profile maintains its own **persistent browser state** (stays logged in):

| Profile | Email | GitHub | CLI Command | Browser State |
|---------|-------|--------|-------------|---------------|
| `avatararts` | me@avatararts.org | AvaTar-ArTs | `nlma` | Cached/Logged In |
| `ichoake` | sjchaplinski@gmail.com | ichoake | `nlmcho` | Cached/Logged In |

## 📂 How It Works

Each profile has its own directory:
```
~/.claude/skills/notebooklm/data/profiles/
├── avatararts/
│   ├── browser_state/          ← Logged in as me@avatararts.org
│   ├── auth_info.json          ← Auth stays cached
│   ├── library.json            ← Separate notebook library
│   └── query_history.json      ← Separate history
│
└── ichoake/
    ├── browser_state/          ← Logged in as sjchaplinski@gmail.com
    ├── auth_info.json          ← Auth stays cached
    ├── library.json            ← Separate notebook library
    └── query_history.json      ← Separate history
```

**Key Point:** Browser states are **separate and persistent** - both accounts stay logged in!

---

## ✅ Usage (Both Accounts Stay Cached)

### Business Account (AvatarArts)
```bash
nlma ask "What's in my Digital Empire notebook?"
# → Uses avatararts profile
# → Browser already logged in as me@avatararts.org
# → No re-authentication needed
```

### Personal Account (ichoake)
```bash
nlmcho ask "What's in my AI Systems notebook?"
# → Uses ichoake profile  
# → Browser already logged in as sjchaplinski@gmail.com
# → No re-authentication needed
```

### Switch Between Them Instantly
```bash
nlma list              # Business notebooks
nlmcho list            # Personal notebooks
nlma ask "question"    # Business account
nlmcho ask "question"  # Personal account
```

**No logout needed!** Each command uses its own browser profile.

---

## 🔧 Manual Profile Switching

If you need to use the base `nlm` command:

```bash
# Switch to business
nlm profile switch avatararts
nlm ask "question"  # Uses avatararts

# Switch to personal  
nlm profile switch ichoake
nlm ask "question"  # Uses ichoake
```

---

## 🆕 Adding More Accounts

Want a third account?

```bash
# Create new profile
nlm profile create --name work --email work@company.com --description "Work account"

# Create CLI wrapper (optional)
cat > ~/bin/nlmwork << 'EOF'
#!/usr/bin/env bash
SCRIPT_DIR="/Users/steven/.claude/skills/notebooklm"
cd "$SCRIPT_DIR" && python scripts/run.py profile_manager.py switch --name work >/dev/null 2>&1
exec ~/bin/nlm "$@"
EOF
chmod +x ~/bin/nlmwork

# Use it
nlmwork ask "question"  # Uses work account
```

---

## 📊 Profile Status

```bash
# List all profiles and auth status
nlm profile list

# Check current profile
nlm profile current

# See profile details
nlm profile info avatararts
nlm profile info ichoake
```

---

## 🎨 Aliases (Quick Reference)

```bash
avatar   → avatararts → me@avatararts.org → AvaTar-ArTs
gmail    → ichoake    → sjchaplinski@gmail.com → ichoake
```

**Both stay logged in permanently** (unless you explicitly logout).

---

## 🔐 When Auth Expires

If Google logs you out (rare), just re-run:

```bash
nlma ask "question"
# → Browser opens for login
# → Login with me@avatararts.org
# → Auth is cached again

nlmcho ask "question"
# → Browser opens for login
# → Login with sjchaplinski@gmail.com  
# → Auth is cached again
```

---

## ⚠️ Logout (Only if Needed)

**Normally you DON'T need this** (auth stays cached).

But if you want to force re-authentication:

```bash
# Logout specific profile
nlm profile logout avatararts
nlm profile logout ichoake

# Or logout current
nlm profile logout
```

---

## 🎯 Summary

✅ **Both accounts stay logged in**
✅ **Switch instantly** with `nlma` / `nlmcho`
✅ **Separate browser contexts** (no conflicts)
✅ **No re-authentication** needed (unless auth expires)
✅ **Clean separation** of notebooks, history, auth

This is how Chrome profiles work - each profile maintains its own logged-in state!
