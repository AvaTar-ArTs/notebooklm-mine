# Multi-Account Logout & Clean Switching

## The Problem

When switching between Google accounts (e.g., `me@avatararts.org` ↔ `sjchaplinski@gmail.com`), sometimes you need to **logout** from one account before logging into another, otherwise Google can get confused or keep you logged into the wrong account.

## The Solution

Use `--logout` flag when switching, or explicitly logout a profile.

---

## Quick Commands

### 🔄 Clean Switch (Logout First)
```bash
# Switch from avatararts to ichoake (logout avatararts first)
nlm profile switch ichoake --logout

# Switch from ichoake to avatararts (logout ichoake first)
nlm profile switch avatararts --logout
```

### 🔓 Explicit Logout
```bash
# Logout current profile
nlm profile logout

# Logout specific profile
nlm profile logout avatararts
nlm profile logout ichoake
```

### 📊 Check Status
```bash
# See which profile is active
nlm profile current

# List all profiles and their auth status
nlm profile list
```

---

## What Happens When You Logout?

Logging out a profile:
1. ✅ Deletes `auth_info.json` (authentication state)
2. ✅ Clears `browser_state/` (cookies, session data)
3. ✅ Forces re-authentication on next use

**Next time you use that profile, you'll need to login again.**

---

## Typical Workflow

### Scenario: Switch from Personal to Business

```bash
# 1. Check current profile
nlm profile current
# → Shows: ichoake (sjchaplinski@gmail.com)

# 2. Clean switch to business account (logout first)
nlm profile switch avatararts --logout
# → Logs out ichoake
# → Switches to avatararts
# → Next command will trigger re-authentication

# 3. Use business account
nlma ask "What's in my Digital Empire notebook?"
# → Browser opens for Google login
# → Login with me@avatararts.org
# → Query succeeds
```

### Scenario: Switch from Business to Personal

```bash
# 1. Check current profile
nlm profile current
# → Shows: avatararts (me@avatararts.org)

# 2. Clean switch to personal account (logout first)
nlm profile switch ichoake --logout
# → Logs out avatararts
# → Switches to ichoake
# → Next command will trigger re-authentication

# 3. Use personal account
nlmcho ask "What's in my notebook?"
# → Browser opens for Google login
# → Login with sjchaplinski@gmail.com
# → Query succeeds
```

---

## CLI Wrapper Aliases

Remember, the wrappers auto-switch profiles:

```bash
# These automatically switch to their respective profiles
nlma   # → Auto-switches to avatararts (me@avatararts.org)
nlmcho # → Auto-switches to ichoake (sjchaplinski@gmail.com)
```

**But they DON'T logout first** (to avoid forcing re-auth every time).

If you need a clean switch, use:
```bash
nlm profile switch avatararts --logout
nlma ...  # Now uses freshly logged in avatararts account
```

---

## When to Use `--logout`?

### ✅ Use `--logout` when:
- Switching between Google accounts and getting "wrong account" errors
- NotebookLM shows data from the wrong account
- Google keeps you logged into the previous account
- You want to ensure a fresh authentication

### ⏭️ Skip `--logout` when:
- Just switching profiles but accounts are separate
- You're confident auth is clean
- You want to avoid re-authenticating every time

---

## Troubleshooting

### "I'm seeing the wrong account's notebooks"

```bash
# Clean switch
nlm profile switch <correct-profile> --logout

# Then use that profile
nlm ask "test question"
# → Will force re-authentication with correct account
```

### "Google says I'm already logged in as X"

```bash
# Logout current profile
nlm profile logout

# Then try again
nlm ask "test question"
# → Browser opens for fresh login
```

### "I want to force re-authentication for security"

```bash
# Logout specific profile
nlm profile logout avatararts

# Next use will require login
nlma ask "question"
# → Browser opens for login
```

---

## Summary

| Command | What it does |
|---------|--------------|
| `nlm profile switch <name>` | Switch profiles (keeps auth) |
| `nlm profile switch <name> --logout` | Switch profiles (logout current first) |
| `nlm profile logout` | Logout current profile |
| `nlm profile logout <name>` | Logout specific profile |
| `nlma` | Auto-switch to avatararts |
| `nlmcho` | Auto-switch to ichoake |

---

**Pro Tip:** If you're frequently switching between accounts and Google gets confused, use `--logout` by default to ensure clean switches.
