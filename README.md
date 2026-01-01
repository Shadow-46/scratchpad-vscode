# Scratchpad - Centralized Handwritten Notes for VS Code

A VS Code extension that syncs handwritten notes from Samsung Notes (via Google Drive) into a centralized repository accessible from your coding environment.

## Features

- **Instant Auto-Sync**: Notes appear in VS Code within 2 seconds
- **Zero Duplication**: Single source of truth for all notes
- **Metadata-Based Linking**: Link notes to specific files or entire workspaces
- **Simple Setup**: Uses Google Drive for Desktop (no cloud APIs needed)

## Requirements

1. Google Drive for Desktop installed
2. Samsung Notes configured to auto-export to Google Drive folder

## Setup

1. Install Google Drive for Desktop
2. Choose a local folder (e.g., `~/GoogleDrive/ScratchpadInbox/`)
3. Configure Samsung Notes to auto-export PDFs/PNGs to this folder
4. In VS Code, set `scratchpad.inboxPath` to your inbox folder
5. Start coding - notes will auto-sync!

## Usage

### Commands

- `Scratchpad: Link Latest Note to Current File` - Link most recent note to active file
- `Scratchpad: Link Selected Note` - Choose a note to link
- `Scratchpad: Unlink Note` - Remove note link
- `Scratchpad: Refresh Notes` - Manually refresh notes view
- `Scratchpad: Open Notes Folder` - Open central repository

### Sidebar

The Scratchpad sidebar shows all notes linked to your currently open file, ordered by time. Click any note to preview it.

## Architecture

```
~/.scratchpad/
  ├── notes/           # Central note repository
  ├── metadata.json    # All links and relationships
  └── config.json      # Extension configuration
```

## License

MIT
