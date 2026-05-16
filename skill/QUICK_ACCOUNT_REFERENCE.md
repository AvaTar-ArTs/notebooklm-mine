# Quick Account Reference

## 🚀 TL;DR - Just Use These

```bash
nlma ask "question"     # Business (me@avatararts.org / AvaTar-ArTs)
nlmcho ask "question"   # Personal (sjchaplinski@gmail.com / ichoake)
```

**Both stay logged in. No switching needed.**

---

## 📧 Account Map

| Shortcut | Profile | Email | GitHub |
|----------|---------|-------|--------|
| `nlma` | avatararts | me@avatararts.org | AvaTar-ArTs |
| `nlmcho` | ichoake | sjchaplinski@gmail.com | ichoake |

---

## 💡 Key Insight

**You DON'T need to logout/switch** - each command uses its own browser profile:

```bash
# These run simultaneously in separate browser contexts
nlma list              # → avatararts browser (logged in as me@avatararts.org)
nlmcho list            # → ichoake browser (logged in as sjchaplinski@gmail.com)
```

Like having 2 Chrome profiles open at the same time!

---

## 🔧 The Logout Feature

**Normally you WON'T need this.**

Only use `nlm profile logout` if:
- Google gets confused (rare)
- You want to force re-authentication for security
- Switching to a different account entirely

Otherwise, both accounts **stay cached forever**.

---

## ✅ Normal Workflow (No Logout)

```bash
# Monday - Business work
nlma ask "What's in Digital Empire?"
nlma list

# Tuesday - Personal project
nlmcho ask "What's in AI Systems?"
nlmcho list  

# Wednesday - Both
nlma ask "business question"
nlmcho ask "personal question"
```

**Auth stays cached throughout!**
