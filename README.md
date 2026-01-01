# Scratchpad - Centralized Handwritten Notes for VS Code

> **Pen-first productivity tool that synchronizes handwritten reasoning from tablet to VS Code in real time using a centralized note repository and metadata-based linking.**

A VS Code extension that bridges analog thinking and digital coding. Write on your tablet, see it in VS Code instantly.

[![License: MIT](https://img.shields.io/badge/License-MIT-yellow.svg)](https://opensource.org/licenses/MIT)
[![TypeScript](https://img.shields.io/badge/TypeScript-5.3-blue.svg)](https://www.typescriptlang.org/)
[![VS Code](https://img.shields.io/badge/VS%20Code-1.85%2B-blue.svg)](https://code.visualstudio.com/)

## 🎯 Why This Exists

**Problem:** During exam prep and coding sessions, handwritten notes (diagrams, algorithms, sketches) live separately from code, breaking flow and context.

**Solution:** Scratchpad syncs handwritten notes from Samsung Notes directly into VS Code's sidebar, linked to specific files, with instant auto-sync and zero duplication.

**Result:** Think with pen, code with keyboard, see both together.

## ✨ Features

- **⚡ Instant Auto-Sync**: Notes appear in VS Code within 2 seconds
- **🎯 Zero Duplication**: Single source of truth for all notes  
- **🔗 Metadata-Based Linking**: Link notes to specific files or entire workspaces
- **🚀 Simple Setup**: Uses Google Drive for Desktop (no cloud APIs needed)
- **📱 Tablet-First**: Designed for Samsung Notes, works with any PDF/PNG export
- **🎨 Inline Preview**: PDFs and PNGs render directly in VS Code sidebar
- **⌨️ Keyboard-Driven**: Command Palette integration, no mouse required

## 📋 Requirements

- **Hardware**: Tablet with stylus (Samsung Galaxy Tab recommended)
- **Software**:
  - VS Code 1.85.0+
  - Google Drive for Desktop (free)
  - Samsung Notes (or any app that exports PDF/PNG)

## 🚀 Quick Start

### 1. Install & Configure

```bash
# Clone and install
git clone https://github.com/yourusername/Cross-Device-Notes.git
cd Cross-Device-Notes
npm install
npm run compile

# Open in VS Code and press F5 to run
```

### 2. Set Up Google Drive

1. Install [Google Drive for Desktop](https://www.google.com/drive/download/)
2. Create folder: `~/GoogleDrive/ScratchpadInbox/`
3. In VS Code: Settings → Search "Scratchpad" → Set `scratchpad.inboxPath`

### 3. Configure Samsung Notes

1. Open Samsung Notes → Settings → Export
2. Set destination: Your Google Drive inbox folder
3. Enable auto-export (PDF or PNG)
4. Done! Write a note and watch it appear in VS Code

## 📖 Usage

### Daily Workflow

1. **Write** on tablet in Samsung Notes
2. **Wait** ~2 seconds for auto-sync
3. **Link** note to current file: `Ctrl+Shift+P` → "Link Latest Note"
4. **View** note in Scratchpad sidebar (left panel)

### Commands

| Command | Shortcut | Description |
|---------|----------|-------------|
| Link Latest Note | - | Link most recent note to active file |
| Link Selected Note | - | Choose from all notes |
| Unlink Note | - | Remove note from current file |
| Refresh Notes | - | Reload sidebar |
| Open Notes Folder | - | Browse central repository |

**💡 Tip:** Add keyboard shortcuts in `keybindings.json`:

```json
[
  { "key": "ctrl+shift+l", "command": "scratchpad.linkLatestNote" },
  { "key": "ctrl+shift+u", "command": "scratchpad.unlinkNote" }
]
```

## 🏗️ Architecture

### Simple, Robust Design

```
~/GoogleDrive/ScratchpadInbox/   ← Samsung Notes exports here
            ↓ (auto-sync)
    ~/.scratchpad/
      ├── notes/                 ← Central repository (timestamped)
      │     ├── 2025-01-15T10-42-30.pdf
      │     └── 2025-01-15T11-20-45.png
      ├── metadata.json          ← All note-to-file links
      └── config.json            ← Extension settings
```

### Key Technical Decisions

1. **Local-First**: No cloud APIs, no auth, no network lag
2. **Centralized Repository**: Single source of truth prevents duplicates
3. **Metadata-Based Linking**: One note → many files, one file → many notes
4. **Timestamped Filenames**: Collision-free, chronologically ordered
5. **File System Watcher**: Instant sync with debouncing to prevent duplicates

## 📚 Documentation

- **[USAGE.md](USAGE.md)** - Comprehensive setup and workflow guide
- **[DEVELOPMENT.md](DEVELOPMENT.md)** - Architecture and contribution guide  
- **[PRE-EXAM-TEST.md](PRE-EXAM-TEST.md)** - Complete testing checklist

## 🎓 Interview Story

*"I built a pen-first productivity tool that synchronizes handwritten reasoning from a tablet into VS Code in real time using a centralized note repository and metadata-based linking."*

**What this demonstrates:**
- **Systems Thinking**: Designed end-to-end data flow from tablet to editor
- **UX Empathy**: Solved a real workflow problem (context switching)
- **Practical Engineering**: Used VS Code APIs, file system watchers, WebViews
- **Tooling Expertise**: Built developer tools, not just applications

**Technical Highlights:**
- VS Code Extension API (`FileSystemWatcher`, `WebviewViewProvider`)
- TypeScript with strict mode
- JSON-based metadata for flexibility
- Debounced file watching for performance
- Cross-platform path handling (Windows/macOS/Linux)

## 🧪 Testing

**Before Your Exam (CRITICAL!):**

Run through [PRE-EXAM-TEST.md](PRE-EXAM-TEST.md) checklist 1-2 days before. This ensures:
- ✅ Google Drive syncs correctly
- ✅ Extension activates without errors
- ✅ Notes sync within 2 seconds
- ✅ Sidebar renders PDFs/PNGs correctly
- ✅ Full workflow is muscle memory

**Don't wait until exam day to test!**

## 🗺️ Roadmap

### ✅ Phase 1 (Current - Exam-Ready)
- [x] Core sync engine
- [x] Metadata-based linking
- [x] Sidebar WebView with preview
- [x] All essential commands

### 🚧 Phase 2 (Post-Exams)
- [ ] OCR indexing for searchable notes
- [ ] Tags and categories
- [ ] Full-text search
- [ ] Note templates
- [ ] Bulk operations

### 🔮 Phase 3 (Future)
- [ ] Mobile viewer app
- [ ] Real-time collaboration
- [ ] Cloud sync (optional)
- [ ] Markdown export

## 🤝 Contributing

Contributions welcome! See [DEVELOPMENT.md](DEVELOPMENT.md) for setup.

**Commit Convention:**
- `feat:` new feature
- `fix:` bug fix  
- `docs:` documentation
- `refactor:` code restructuring

## 📄 License

MIT License - See [LICENSE](LICENSE) file

---

**Built with ❤️ for students who think with pen and code with keyboard.**

*Focus on your exams. Let the tool fade into the background.* 📚✍️
