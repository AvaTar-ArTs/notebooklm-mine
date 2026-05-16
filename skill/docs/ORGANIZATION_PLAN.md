# Documentation Organization Plan

Instead of blindly moving files, let's organize thoughtfully by reading content first.

## 📋 Current State Analysis Needed

Before organizing, we need to:
1. Read each .md file
2. Understand its purpose
3. Categorize by actual content
4. Create logical structure
5. Then organize

## 🎯 Proposed Structure

```
~/notebooklm/
├── docs/
│   ├── INDEX.md                    # Main documentation index
│   ├── README.md                   # About docs folder
│   │
│   ├── getting-started/            # New user onboarding
│   │   ├── README.md
│   │   ├── quick-start.md
│   │   └── setup-guide.md
│   │
│   ├── guides/                     # How-to guides
│   │   ├── accounts/               # Account management
│   │   ├── cli/                    # CLI usage
│   │   ├── features/               # Feature guides
│   │   └── troubleshooting/
│   │
│   ├── sessions/                   # Research sessions & breakthroughs
│   │   ├── 2026-01-14-source-extraction.md
│   │   └── ...
│   │
│   └── technical/                  # Architecture & development
│       ├── architecture/
│       ├── evolution/              # How features evolved
│       └── api/
│
└── ... (scripts, data, etc. stay at root)
```

## ✅ Better Approach

Instead of moving files immediately:
1. Create INDEX.md that LINKS to files where they are
2. Read each file to understand content
3. Categorize properly
4. Then organize thoughtfully

## 🎨 User Experience Goals

- **Easy to browse** - Clear categories
- **Enjoyable to read** - Well-organized sessions
- **Quick access** - `~/notebooklm/docs/` is easy to reach
- **Discoverable** - INDEX guides you to what you need

## 📝 Next Steps

1. Audit all .md files (read content)
2. Create category mapping
3. Build INDEX with proper links
4. Organize incrementally (not all at once)
5. Keep existing structure working during transition
