# NotebookLM Multi-Account GitHub Tokens

**Setup Date:** 2026-01-14  
**Status:** ✅ Configured

---

## 📋 Account Overview

| Command | Profile | Email | GitHub Token |
|---------|---------|-------|--------------|
| **`nlma`** | avatararts | me@avatararts.org | ✅ Auto-loaded from `github.env` |
| **`nlmcho`** | ichoake | sjchaplinski@gmail.com | ✅ Auto-loaded from `github-ichoake.env` |

---

## 🔐 Token Storage

### AvatarArts Account (`nlma`)

**File:** `~/.env.d/github.env`

```bash
GITHUB_TOKEN=github_pat_11BIPA2GA0...
GITHUB_PERSONAL_ACCESS_TOKEN=github_pat_11BIPA2GA0...
```

**Properties:**
- Created: 2026-01-14
- Expiration: Never
- Scopes: repo (full control)
- Auto-loads when using `nlma`

---

### ichoake Account (`nlmcho`)

**File:** `~/.env.d/github-ichoake.env`

```bash
GITHUB_TOKEN_ICHOAKE=github_pat_11AK564NA0...
GITHUB_PERSONAL_ACCESS_TOKEN_ICHOAKE=github_pat_11AK564NA0...
```

**Properties:**
- Created: 2026-01-14
- Expiration: Never
- Scopes: repo (full control)
- Auto-loads when using `nlmcho`

---

## 🚀 How It Works

### Automatic Token Loading

Each command automatically loads its profile's GitHub token:

```bash
# Using nlma - automatically loads avatararts token
nlma list
# GITHUB_TOKEN is set to avatararts token

# Using nlmcho - automatically loads ichoake token
nlmcho list
# GITHUB_TOKEN is set to ichoake token
```

### Git Operations

When you use git with these commands, the correct token is automatically available:

```bash
# AvatarArts git operations
cd ~/my-avatararts-repo
nlma <any-command>  # Token is now loaded in this shell
git push            # Uses avatararts token

# ichoake git operations
cd ~/my-personal-repo
nlmcho <any-command>  # Token is now loaded
git push              # Uses ichoake token
```

---

## 🔧 Manual Token Usage

### Load AvatarArts Token

```bash
source ~/.env.d/github.env
export GITHUB_TOKEN
git push
```

### Load ichoake Token

```bash
source ~/.env.d/github-ichoake.env
export GITHUB_TOKEN="$GITHUB_TOKEN_ICHOAKE"
git push
```

---

## ✅ Verification

### Test Token Loading

```bash
# Test avatararts
source ~/.env.d/github.env
echo "AvatarArts token: ${GITHUB_TOKEN:0:20}..."

# Test ichoake
source ~/.env.d/github-ichoake.env
echo "ichoake token: ${GITHUB_TOKEN_ICHOAKE:0:20}..."
```

### Test GitHub Authentication

```bash
# Test avatararts token
source ~/.env.d/github.env
gh auth status

# Test ichoake token
source ~/.env.d/github-ichoake.env
export GITHUB_TOKEN="$GITHUB_TOKEN_ICHOAKE"
gh auth status
```

---

## 🛡️ Security

**File Permissions:**
```bash
ls -la ~/.env.d/*.env
# -rw------- (600) - Owner read/write only
```

**Protected by `.gitignore`:**
- ✅ `~/.env.d/*.env` files are never committed
- ✅ Tokens are stored locally only
- ✅ Each profile has isolated token

**Token Rotation:**
If you need to regenerate tokens:
1. Go to GitHub Settings → Developer Settings → Personal Access Tokens
2. Generate new token
3. Update the respective `.env` file
4. Old token is automatically revoked

---

## 📚 Profile-Specific Git Workflows

### AvatarArts Workflow

```bash
# Start with avatararts profile
nlma profile current
# 📍 Current Profile: avatararts (me@avatararts.org)

# Clone/work with avatararts repos
cd ~/code/avatararts-projects
git clone https://github.com/AvaTar-ArTs/your-repo.git
cd your-repo

# Make changes
git add .
git commit -m "Update"
git push  # Uses avatararts token automatically
```

### ichoake Workflow

```bash
# Start with ichoake profile
nlmcho profile current
# 📍 Current Profile: ichoake (sjchaplinski@gmail.com)

# Clone/work with personal repos
cd ~/code/personal-projects
git clone https://github.com/ichoake/your-repo.git
cd your-repo

# Make changes
git add .
git commit -m "Update"
git push  # Uses ichoake token automatically
```

---

## 🔄 Switching Between Accounts

### Scenario 1: Quick Switch for Git Operations

```bash
# Working on avatararts repo
cd ~/avatararts-project
source ~/.env.d/github.env
git push

# Switch to personal repo
cd ~/personal-project
source ~/.env.d/github-ichoake.env
export GITHUB_TOKEN="$GITHUB_TOKEN_ICHOAKE"
git push
```

### Scenario 2: Using NotebookLM Commands

```bash
# AvatarArts work
nlma list
nlma ask "Business strategy?"

# Personal work  
nlmcho list
nlmcho ask "Personal notes?"
```

---

## 🐛 Troubleshooting

### Issue: Git push fails with authentication error

**Solution:**
```bash
# Check which token is loaded
echo $GITHUB_TOKEN

# For avatararts
source ~/.env.d/github.env
git push

# For ichoake
source ~/.env.d/github-ichoake.env
export GITHUB_TOKEN="$GITHUB_TOKEN_ICHOAKE"
git push
```

### Issue: Wrong account being used

**Solution:**
```bash
# Verify active profile
nlm profile current

# Check token
echo "${GITHUB_TOKEN:0:20}..."

# Load correct token manually
source ~/.env.d/github-<profile>.env
```

### Issue: Token not found

**Solution:**
```bash
# Check file exists
ls -la ~/.env.d/github*.env

# Check permissions
chmod 600 ~/.env.d/github*.env

# Verify content (safely)
grep "GITHUB_TOKEN" ~/.env.d/github.env | cut -d= -f1
```

---

## 📊 Token Status

```bash
# View all GitHub token files
ls -lh ~/.env.d/github*.env
```

Expected output:
```
-rw------- 1 steven staff 234 Jan 14 04:25 /Users/steven/.env.d/github-ichoake.env
-rw------- 1 steven staff 456 Jan 14 01:23 /Users/steven/.env.d/github.env
```

---

## 🎯 Best Practices

1. **Use dedicated commands:**
   - `nlma` for all AvatarArts work
   - `nlmcho` for all personal work

2. **Never share tokens:**
   - Don't commit `.env` files
   - Don't paste in logs or screenshots
   - Use token truncation when displaying: `${TOKEN:0:20}...`

3. **Regenerate if exposed:**
   - Go to GitHub → Settings → Developer Settings
   - Revoke old token
   - Generate new token
   - Update `.env` file

4. **Keep backups:**
   - Store tokens in password manager
   - Document which account each token belongs to

---

## ✅ Setup Summary

**AvatarArts (nlma):**
- ✅ Token: `~/.env.d/github.env`
- ✅ Auto-loads with `nlma` command
- ✅ Never expires
- ✅ Full repo access

**ichoake (nlmcho):**
- ✅ Token: `~/.env.d/github-ichoake.env`
- ✅ Auto-loads with `nlmcho` command
- ✅ Never expires
- ✅ Full repo access

**Security:**
- ✅ File permissions: 600
- ✅ Not in git
- ✅ Profile-isolated

---

*Token configuration completed: 2026-01-14*
