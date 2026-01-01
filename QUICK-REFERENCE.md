# Scratchpad Quick Reference Card

**Print this and keep it next to your desk!**

---

## 🚀 Quick Start (First Time)

1. Install Google Drive for Desktop
2. Create folder: `~/GoogleDrive/ScratchpadInbox/`
3. VS Code Settings → `scratchpad.inboxPath` → Set to inbox folder
4. Samsung Notes → Settings → Export → Set to inbox folder
5. Write a test note → Wait 2 seconds → Should appear in VS Code!

---

## ⌨️ Essential Commands

| Action | Command |
|--------|---------|
| Link latest note | `Ctrl+Shift+P` → "Link Latest Note" |
| Link specific note | `Ctrl+Shift+P` → "Link Selected Note" |
| Unlink note | `Ctrl+Shift+P` → "Unlink Note" |
| Refresh sidebar | `Ctrl+Shift+P` → "Refresh Notes" |
| Open notes folder | `Ctrl+Shift+P` → "Open Notes Folder" |

**💡 Add custom shortcuts in `keybindings.json`:**
```json
{ "key": "ctrl+shift+l", "command": "scratchpad.linkLatestNote" }
```

---

## 📁 File Structure

```
~/.scratchpad/
  ├── notes/              ← All your notes (timestamped)
  ├── metadata.json       ← Links between notes and files
  └── config.json         ← Extension settings
```

---

## 🔄 Workflow (3 Steps)

1. **WRITE** on tablet → Samsung Notes
2. **WAIT** ~2 seconds → Auto-sync through Google Drive
3. **LINK** in VS Code → `Ctrl+Shift+P` → "Link Latest Note"

**Done!** Note appears in sidebar.

---

## 🐛 Troubleshooting (Fast Fixes)

| Problem | Solution |
|---------|----------|
| Notes not syncing | Check Google Drive is running (tray icon) |
| Watcher not working | Verify `scratchpad.inboxPath` is correct |
| Sidebar empty | Make sure you linked a note to current file |
| Extension not active | Check Output → Scratchpad for errors |
| Duplicate notes | Restart VS Code and Google Drive |

**Nuclear Option:** Close VS Code → Restart Google Drive → Reopen VS Code

---

## 📱 Samsung Notes Settings

**Must have:**
- ✅ Auto-export: ON
- ✅ Export format: PDF (or PNG)
- ✅ Destination: Your Google Drive inbox folder
- ✅ Sync interval: Immediate or 1 minute

**Location:** Samsung Notes → ⋮ (menu) → Settings → Sync & Export

---

## 🎯 Exam Day Checklist

**5 minutes before exam:**
- [ ] Google Drive syncing (green checkmark in tray)
- [ ] VS Code extension active (check Output → Scratchpad)
- [ ] Tablet charged, Samsung Notes open
- [ ] Create ONE test note → Verify it appears in VS Code
- [ ] **If test passes, you're ready. Focus on exam!**

---

## 📊 Performance Expectations

| Metric | Expected |
|--------|----------|
| Sync time | 1-2 seconds |
| CPU usage | <1% (idle), <5% (syncing) |
| Memory usage | ~10-20 MB |
| Sidebar load | <1 second for 10 notes |

**If slower:** Check Google Drive sync speed, not the extension.

---

## 🔗 Linking Patterns

**One note, multiple files:**
```
Note A → File 1
      → File 2
      → File 3
```

**Multiple notes, one file:**
```
Note A ┐
Note B ├→ File 1
Note C ┘
```

**Many-to-many:**
```
Note A ─┬→ File 1
Note B ─┼─→ File 2
Note C ─┴─→ File 3
```

All patterns work! Link however you think.

---

## 📚 Full Documentation

- **Setup:** USAGE.md
- **Development:** DEVELOPMENT.md
- **Testing:** PRE-EXAM-TEST.md
- **Changes:** CHANGELOG.md

---

## 💡 Pro Tips

1. **Name your notes in Samsung Notes** - filenames become timestamps, so add titles IN the note
2. **Link immediately after writing** - builds muscle memory
3. **Use PDF for text, PNG for sketches** - better rendering
4. **Test 2 days before exam** - not the night before!
5. **Have a backup plan** - manual PDF viewer if extension fails

---

## 🆘 Emergency Contacts

- GitHub: https://github.com/yourusername/Cross-Device-Notes
- Issues: [Create new issue](https://github.com/yourusername/Cross-Device-Notes/issues)
- Docs: See README.md

---

## 🎓 The Goal

**You should forget this tool exists during the exam.**

If you're thinking about Scratchpad during the exam, something's wrong.

Test thoroughly NOW → Use effortlessly LATER.

---

**Good luck! 🚀📝**

*v0.0.1 - Exam-Ready Edition*
