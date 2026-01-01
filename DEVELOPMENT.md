# Scratchpad Extension - Development Guide

## Project Structure

```
Cross-Device-Notes/
├── src/
│   ├── extension.ts           # Entry point, command registration
│   ├── scratchpadManager.ts   # Core logic: sync, linking, metadata
│   ├── notesViewProvider.ts   # WebView UI for sidebar
│   └── types.ts               # TypeScript interfaces
├── .vscode/
│   ├── launch.json            # Debug configuration
│   └── tasks.json             # Build tasks
├── package.json               # Extension manifest
├── tsconfig.json              # TypeScript config
├── README.md                  # User-facing documentation
└── USAGE.md                   # Detailed usage guide
```

## Development Setup

### Prerequisites
- Node.js 20.x or later
- VS Code 1.85.0 or later
- TypeScript 5.3 or later

### Initial Setup
```bash
cd Cross-Device-Notes
npm install
npm run compile
```

### Running in Debug Mode
1. Open this folder in VS Code
2. Press F5 (or Run → Start Debugging)
3. A new Extension Development Host window will open
4. Test the extension in this window

### Making Changes
1. Edit source files in `src/`
2. TypeScript will auto-compile (if watch mode is running)
3. Reload Extension Development Host (Ctrl+R or Cmd+R)
4. Test your changes

### Watch Mode (Recommended)
```bash
npm run watch
```
This keeps TypeScript compiler running and recompiles on save.

## Architecture Overview

### Extension Activation Flow
1. VS Code starts → `extension.ts:activate()` is called
2. `ScratchpadManager` initializes
3. Central repository created at `~/.scratchpad/`
4. File system watcher starts monitoring inbox
5. `NotesViewProvider` registered for sidebar
6. Commands registered in Command Palette

### File Sync Flow
1. User writes in Samsung Notes
2. Samsung Notes exports to Google Drive folder
3. Google Drive syncs to local inbox folder
4. `FileSystemWatcher` detects new file
5. File copied to `~/.scratchpad/notes/` with timestamp
6. Metadata entry created in `metadata.json`
7. User notified via VS Code notification

### Linking Flow
1. User opens a file in editor
2. User triggers "Link Latest Note" command
3. Extension gets workspace name and relative file path
4. Link added to note's `linked_to` array in metadata
5. Sidebar refreshes to show newly linked note

### Sidebar Rendering Flow
1. `NotesViewProvider` checks active editor
2. Queries `ScratchpadManager` for linked notes
3. Generates HTML with embedded note previews
4. WebView renders PDFs (iframe) and PNGs (img)
5. Click handlers send messages back to extension

## Key Classes

### ScratchpadManager
Manages all core functionality:
- Directory structure creation
- Metadata persistence (JSON read/write)
- File system watching and debouncing
- Note-to-file linking logic
- Workspace/file path resolution

**Key Methods:**
- `initialize()` - Setup directories and watchers
- `handleNewFile()` - Process incoming notes from inbox
- `linkLatestNote()` - Link most recent note to active file
- `getLinkedNotes()` - Retrieve notes for a given file

### NotesViewProvider
Implements `WebviewViewProvider` for sidebar UI:
- Dynamic HTML generation
- Note preview rendering (PDF/PNG)
- Message passing between WebView and extension
- Auto-refresh on file changes

**Key Methods:**
- `resolveWebviewView()` - Initialize WebView
- `refresh()` - Update sidebar content
- `_getHtmlForWebview()` - Generate note HTML

## Metadata Schema

### metadata.json
```typescript
{
  notes: {
    [filename: string]: {
      type: 'pdf' | 'png',
      created_at: string,  // ISO 8601 timestamp
      linked_to: Array<{
        workspace: string,  // Workspace folder name
        file: string        // Relative path from workspace root
      }>
    }
  }
}
```

### config.json
```typescript
{
  inboxPath: string,      // Google Drive inbox folder
  repositoryPath: string, // Central repository path
  lastSync?: string       // Last sync timestamp (future use)
}
```

## Testing Strategy

### Manual Testing Checklist
- [ ] Extension activates without errors
- [ ] `~/.scratchpad/` directory created
- [ ] Inbox watcher starts (check settings)
- [ ] New PDF syncs from inbox to central repo
- [ ] New PNG syncs from inbox to central repo
- [ ] Link latest note to current file
- [ ] Note appears in sidebar
- [ ] PDF renders correctly in sidebar
- [ ] PNG renders correctly in sidebar
- [ ] Unlink note from file
- [ ] Link selected note (quick pick)
- [ ] Open notes folder command works
- [ ] Refresh notes command works
- [ ] Switching files updates sidebar
- [ ] Multiple notes on same file
- [ ] Same note on multiple files

### Edge Cases to Test
- Same filename appears twice (should get unique timestamp)
- Inbox path doesn't exist (should warn user)
- No inbox path configured (should warn user)
- No active editor (commands should handle gracefully)
- File not in workspace (should use filename only)
- Rapid note creation (debouncing should prevent duplicates)
- Very large PDFs (rendering performance)
- Corrupted metadata.json (should reset gracefully)

### Testing with Real Workflow
1. Set up actual Google Drive folder
2. Configure Samsung Notes to export there
3. Write a real note on tablet
4. Wait for sync (should be ~2 seconds)
5. Link to actual code file
6. Verify note appears and renders correctly

## Debugging

### Enable Logging
Add to `extension.ts`:
```typescript
const outputChannel = vscode.window.createOutputChannel('Scratchpad');
outputChannel.appendLine('Debug message here');
outputChannel.show();
```

### Common Issues

**Watcher not detecting files:**
- Check inbox path is absolute and expanded (~)
- Verify permissions on inbox folder
- Look for VS Code FileSystemWatcher limitations (network drives)

**Metadata corruption:**
- Add try-catch around JSON.parse
- Implement metadata validation schema
- Create backup before writes

**WebView not updating:**
- Check if `refresh()` is called
- Verify `_getHtmlForWebview()` returns valid HTML
- Look for console errors in WebView DevTools

### VS Code Developer Tools
1. In Extension Development Host: Help → Toggle Developer Tools
2. Console tab shows errors from extension host
3. WebView DevTools: Right-click WebView → Inspect

## Future Enhancements

### Phase 2 (Post-Exams)
- [ ] OCR indexing with Tesseract.js
- [ ] Full-text search across notes
- [ ] Tags and categories
- [ ] Note templates
- [ ] Bulk operations (link/unlink multiple)

### Phase 3 (Mobile Integration)
- [ ] React Native viewer app
- [ ] Real-time sync via WebSocket
- [ ] Collaborative notes
- [ ] Cloud backup (optional)

### Phase 4 (Sharing & Export)
- [ ] Export to Markdown with embedded images
- [ ] Share note collections
- [ ] Import from other tools (Notion, Evernote)
- [ ] PDF annotation support

## Performance Considerations

### Optimization Opportunities
1. **Lazy loading**: Only render visible notes in sidebar
2. **Thumbnail generation**: Create PNG thumbnails for PDFs
3. **Virtual scrolling**: For large note collections
4. **Caching**: Cache rendered HTML per note
5. **Debouncing**: Already implemented for file watcher

### Scalability Limits
- Metadata file grows with notes (consider SQLite at 10k+ notes)
- WebView memory usage for large PDFs (use external viewer)
- File system watcher performance on network drives

## Building for Distribution

### Package Extension
```bash
npm install -g @vscode/vsce
vsce package
```
This creates a `.vsix` file you can install or distribute.

### Publishing to Marketplace
1. Create Azure DevOps account
2. Get Personal Access Token
3. Run: `vsce publish`
4. See: https://code.visualstudio.com/api/working-with-extensions/publishing-extension

### Local Installation
```bash
code --install-extension scratchpad-0.0.1.vsix
```

## Contributing

### Commit Message Format
Follow conventional commits:
- `feat:` new feature
- `fix:` bug fix
- `docs:` documentation only
- `refactor:` code restructuring
- `test:` adding tests
- `chore:` maintenance

Example:
```
feat: add OCR indexing for PDF notes

- Integrated Tesseract.js for text extraction
- Created search index in metadata
- Added full-text search command
```

### Pull Request Process
1. Create feature branch: `git checkout -b feat/your-feature`
2. Make changes and commit
3. Push and create PR
4. Wait for review
5. Merge when approved

## License

MIT License - See LICENSE file for details

---

**Happy Coding!** 🚀
