# Changelog

All notable changes to the Scratchpad extension will be documented in this file.

The format is based on [Keep a Changelog](https://keepachangelog.com/en/1.0.0/),
and this project adheres to [Semantic Versioning](https://semver.org/spec/v2.0.0.html).

## [0.0.1] - 2025-01-01

### Added
- Initial release of Scratchpad extension
- Core synchronization engine from Google Drive inbox to central repository
- Automatic file system watcher with debouncing
- Metadata-based linking system (notes to files/workspaces)
- WebView sidebar for displaying linked notes
- PDF rendering via iframe in sidebar
- PNG rendering via img tag in sidebar
- Commands:
  - Link Latest Note to Current File
  - Link Selected Note
  - Unlink Note  
  - Refresh Notes
  - Open Notes Folder
- Configurable inbox path via VS Code settings
- Configurable repository path (defaults to ~/.scratchpad)
- Timestamped filename generation for collision-free storage
- Workspace and relative path resolution
- Automatic directory structure creation on first run
- Extension activates on VS Code startup
- Notification system for sync events and user actions

### Documentation
- Comprehensive README.md with features and quick start
- Detailed USAGE.md with step-by-step workflow guide
- DEVELOPMENT.md with architecture and contribution guidelines
- PRE-EXAM-TEST.md with complete testing checklist
- LICENSE file (MIT)
- This CHANGELOG

### Technical Details
- Built with TypeScript 5.3
- Targets VS Code 1.85.0+
- Uses VS Code FileSystemWatcher API
- Uses VS Code WebviewViewProvider API
- JSON-based metadata storage
- Cross-platform path handling (Windows/macOS/Linux)

## [Unreleased]

### Planned for v0.1.0 (Phase 2 - Post-Exams)
- OCR indexing for full-text search
- Tags and categories system
- Note templates
- Bulk link/unlink operations
- Search across all notes
- Thumbnail generation for PDFs
- Performance optimizations for large note collections

### Planned for v0.2.0 (Phase 3 - Mobile Integration)
- Mobile viewer app (React Native)
- Real-time sync via WebSocket
- Collaborative note editing
- Cloud backup option

### Planned for v0.3.0 (Phase 4 - Export & Sharing)
- Export to Markdown with embedded images
- Share note collections
- Import from Notion, Evernote, etc.
- PDF annotation support

---

## Release Notes Format

Each version should include:
- **[Version]** - YYYY-MM-DD
- **Added** - New features
- **Changed** - Changes to existing functionality
- **Deprecated** - Soon-to-be removed features
- **Removed** - Removed features
- **Fixed** - Bug fixes
- **Security** - Security fixes

---

[0.0.1]: https://github.com/yourusername/Cross-Device-Notes/releases/tag/v0.0.1
