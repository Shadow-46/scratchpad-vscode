# Scratchpad Extension - Quick Start Guide

## Installation & Setup

### Step 1: Install Google Drive for Desktop
1. Download and install [Google Drive for Desktop](https://www.google.com/drive/download/)
2. Sign in with your Google account
3. Choose a local sync folder (e.g., `C:\Users\YourName\GoogleDrive\ScratchpadInbox\` or `~/GoogleDrive/ScratchpadInbox/`)

### Step 2: Configure Samsung Notes Export
1. Open Samsung Notes on your tablet/phone
2. Go to Settings → Export settings
3. Set auto-export destination to your Google Drive `ScratchpadInbox` folder
4. Enable auto-export for both PDF and PNG formats
5. Set sync interval (recommended: immediate or 1 minute)

### Step 3: Configure Extension in VS Code
1. Install this extension (F5 to run in development mode)
2. Open Settings (Ctrl+, or Cmd+,)
3. Search for "Scratchpad"
4. Set `scratchpad.inboxPath` to your Google Drive inbox folder
   - Example: `C:\Users\YourName\GoogleDrive\ScratchpadInbox\`
   - Example: `~/GoogleDrive/ScratchpadInbox/`
5. Optionally change `scratchpad.repositoryPath` (default: `~/.scratchpad`)

### Step 4: Start Using!
The extension activates automatically on VS Code startup and will:
- Create `~/.scratchpad/` directory structure
- Watch your inbox folder for new notes
- Auto-sync notes within 2 seconds

## Daily Workflow

### Writing and Syncing Notes
1. Write/sketch in Samsung Notes on your tablet
2. Samsung Notes auto-exports to Google Drive
3. Note appears in VS Code within ~2 seconds
4. You'll see a notification: "Scratchpad: New note synced - [filename]"

### Linking Notes to Code
1. Open any file in VS Code
2. Write some notes on your tablet about this code
3. Press `Ctrl+Shift+P` (or `Cmd+Shift+P` on Mac)
4. Type "Scratchpad: Link Latest Note to Current File"
5. Press Enter
6. The note is now linked!

### Viewing Linked Notes
1. Open the Scratchpad sidebar (click the notebook icon in activity bar)
2. All notes linked to your current file appear automatically
3. PDFs and PNGs render inline
4. Click the ↗ button to open the full note externally

### Unlinking Notes
1. Open a file with linked notes
2. Command Palette → "Scratchpad: Unlink Note"
3. Select the note to unlink
4. Done!

## Keyboard Shortcuts (Recommended)

Add these to your `keybindings.json` for faster workflow:

```json
[
  {
    "key": "ctrl+shift+l",
    "command": "scratchpad.linkLatestNote",
    "when": "editorTextFocus"
  },
  {
    "key": "ctrl+shift+u",
    "command": "scratchpad.unlinkNote",
    "when": "editorTextFocus"
  },
  {
    "key": "ctrl+shift+r",
    "command": "scratchpad.refreshNotes"
  }
]
```

## Commands Reference

| Command | Description |
|---------|-------------|
| `Scratchpad: Link Latest Note to Current File` | Links the most recently synced note to active file |
| `Scratchpad: Link Selected Note` | Choose any note from a list to link |
| `Scratchpad: Unlink Note` | Remove a note link from current file |
| `Scratchpad: Refresh Notes` | Manually refresh the notes view |
| `Scratchpad: Open Notes Folder` | Open `~/.scratchpad/notes/` in file explorer |

## Directory Structure

```
~/.scratchpad/
  ├── notes/                          # Central note repository
  │     ├── 2025-01-15T10-42-30.pdf   # Timestamped notes
  │     ├── 2025-01-15T10-55-12.png
  │     └── 2025-01-15T11-20-45.pdf
  ├── metadata.json                   # All note-to-file links
  └── config.json                     # Extension configuration
```

## Metadata Structure

`metadata.json` stores all relationships:

```json
{
  "notes": {
    "2025-01-15T10-42-30.pdf": {
      "type": "pdf",
      "created_at": "2025-01-15T10:42:30.123Z",
      "linked_to": [
        {
          "workspace": "exam-evaluation-system",
          "file": "backend/src/exams/exams.controller.ts"
        },
        {
          "workspace": "DSA",
          "file": "algorithms/dynamic_programming/house_robber.cpp"
        }
      ]
    }
  }
}
```

## Troubleshooting

### Notes not syncing
1. Check that Google Drive for Desktop is running
2. Verify `scratchpad.inboxPath` is set correctly in settings
3. Ensure the inbox folder exists
4. Check Samsung Notes export settings
5. Look for errors in VS Code Output → Scratchpad

### Notes not appearing in sidebar
1. Ensure you've linked notes to the current file
2. Try "Scratchpad: Refresh Notes" command
3. Check that the file is part of a workspace
4. Verify metadata.json contains links

### Central repository not created
1. Check folder permissions for `~/.scratchpad/`
2. Look for errors in VS Code Developer Tools (Help → Toggle Developer Tools)
3. Try setting a custom `scratchpad.repositoryPath`

### Duplicate files
This shouldn't happen with the debounced watcher, but if it does:
1. Manually delete duplicates from `~/.scratchpad/notes/`
2. Edit `metadata.json` to remove duplicate entries
3. Restart VS Code

## Best Practices

### Before Exams
1. Test the full workflow 1-2 days before
2. Create a test note and link it to a test file
3. Verify notes render correctly in sidebar
4. Ensure Google Drive is syncing properly

### During Study Sessions
1. Keep VS Code and Samsung Notes side-by-side
2. Use "Link Latest Note" immediately after writing
3. One note per concept/problem for clarity
4. Use descriptive titles in Samsung Notes (they become filenames)

### File Organization
1. Link notes to specific files, not entire folders
2. One note can be linked to multiple files
3. One file can have multiple notes
4. Use timestamps in note content for version tracking

## Advanced Usage

### Workspace-Wide Notes
To link a note to all files in a workspace:
1. Manually edit `metadata.json`
2. Set `"file": "*"` in the link
3. This is a future feature (not yet implemented)

### Exporting Notes
All notes are stored in `~/.scratchpad/notes/` as regular PDF/PNG files:
- Copy the entire folder to backup
- Share individual notes by copying files
- Import into other tools as needed

### Future Extensions (Post-Exams)
- OCR indexing for searchable notes
- Tags and categories
- Mobile viewer app
- Shared note collections
- Markdown export

## Performance Notes

- Auto-sync typically completes in 1-2 seconds
- File watcher uses minimal CPU (only on new files)
- Metadata file is small (<1 MB even with 1000+ notes)
- WebView rendering is lazy-loaded per note
- No cloud APIs = no network latency

## Support

- Issues: https://github.com/yourusername/scratchpad
- Email: your.email@example.com
- Documentation: See README.md

---

**Remember**: This tool is built for exam prep. Keep it simple, test it early, and focus on your studies! 📚✍️
