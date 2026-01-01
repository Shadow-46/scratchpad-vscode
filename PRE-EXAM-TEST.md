# Pre-Exam Testing Checklist

**Test this 1-2 days BEFORE your exam. DO NOT wait until the last minute!**

## Phase 1: Installation Verification (5 minutes)

- [ ] Google Drive for Desktop is installed and running
- [ ] Google Drive has synced at least once (check for Google Drive icon in system tray)
- [ ] Scratchpad extension is installed in VS Code
- [ ] Extension activates without errors (check Output → Scratchpad)

## Phase 2: Configuration (5 minutes)

- [ ] Created inbox folder in Google Drive (e.g., `~/GoogleDrive/ScratchpadInbox/`)
- [ ] Set `scratchpad.inboxPath` in VS Code settings
- [ ] Verified `~/.scratchpad/` directory was created
- [ ] Checked that `~/.scratchpad/notes/` exists and is empty

## Phase 3: Samsung Notes Integration (10 minutes)

- [ ] Opened Samsung Notes on tablet/phone
- [ ] Configured auto-export to Google Drive inbox folder
- [ ] Set export format to PDF (primary) and PNG (secondary)
- [ ] Set sync interval to immediate or 1 minute
- [ ] Created a TEST note with text "Testing 123"
- [ ] Exported manually or waited for auto-export
- [ ] Verified file appears in Google Drive inbox folder

## Phase 4: Sync Testing (15 minutes)

**Test 1: Manual File Drop**
- [ ] Created a test PDF file
- [ ] Copied it into inbox folder manually
- [ ] Within 2 seconds, saw VS Code notification "Scratchpad: New note synced - ..."
- [ ] Verified file appears in `~/.scratchpad/notes/` with timestamp
- [ ] Checked `metadata.json` contains the note entry

**Test 2: Real Samsung Notes Sync**
- [ ] Wrote a new note in Samsung Notes
- [ ] Waited for auto-export (max 2 minutes)
- [ ] File synced through Google Drive to inbox
- [ ] VS Code picked it up automatically
- [ ] Notification appeared

**Test 3: Rapid Note Creation**
- [ ] Created 3 notes in quick succession
- [ ] All 3 synced without duplicates
- [ ] All 3 appear in metadata.json
- [ ] No duplicate notifications

## Phase 5: Linking Functionality (10 minutes)

**Test 1: Link Latest Note**
- [ ] Opened a code file (e.g., test.cpp)
- [ ] Ran command: "Scratchpad: Link Latest Note to Current File"
- [ ] Saw success notification
- [ ] Opened Scratchpad sidebar
- [ ] Note appeared in sidebar

**Test 2: Link Selected Note**
- [ ] Created 2 more test notes
- [ ] Ran command: "Scratchpad: Link Selected Note"
- [ ] Quick pick appeared with note list
- [ ] Selected a note
- [ ] Note linked successfully

**Test 3: Unlink Note**
- [ ] Ran command: "Scratchpad: Unlink Note"
- [ ] Selected a note to unlink
- [ ] Note disappeared from sidebar

## Phase 6: Sidebar Rendering (10 minutes)

**Test 1: PDF Rendering**
- [ ] Linked a PDF note to current file
- [ ] PDF rendered in iframe in sidebar
- [ ] Can read text clearly
- [ ] No rendering errors

**Test 2: PNG Rendering**
- [ ] Linked a PNG note to current file
- [ ] Image rendered in sidebar
- [ ] Image is clear and not pixelated
- [ ] Proper scaling (not too large/small)

**Test 3: Multiple Notes**
- [ ] Linked 3+ notes to same file
- [ ] All appear in sidebar
- [ ] Ordered by time (newest first)
- [ ] Can scroll through them

**Test 4: External Open**
- [ ] Clicked ↗ button on a note
- [ ] Note opened in external PDF viewer/image viewer
- [ ] Full resolution visible

## Phase 7: Multi-File Workflow (5 minutes)

- [ ] Opened file A, linked note X
- [ ] Opened file B, linked note Y
- [ ] Switched back to file A → note X appears
- [ ] Switched to file B → note Y appears
- [ ] Sidebar updates automatically on file switch

## Phase 8: Edge Cases (10 minutes)

**Test 1: No Active File**
- [ ] Closed all editor tabs
- [ ] Sidebar shows "Open a file to see linked notes"
- [ ] Commands handled gracefully (warning messages)

**Test 2: File Not in Workspace**
- [ ] Opened a file outside any workspace
- [ ] Linked a note
- [ ] Note appeared correctly
- [ ] Metadata used filename instead of workspace path

**Test 3: Inbox Path Issues**
- [ ] Set invalid inbox path in settings
- [ ] Extension showed warning message
- [ ] Set valid path back
- [ ] Watcher started working again

**Test 4: Same Note, Multiple Files**
- [ ] Linked same note to 3 different files
- [ ] Note appeared in all 3 files' sidebars
- [ ] Metadata shows all 3 links

## Phase 9: Commands Verification (5 minutes)

- [ ] Command Palette → "Scratchpad: Link Latest Note" works
- [ ] Command Palette → "Scratchpad: Link Selected Note" works
- [ ] Command Palette → "Scratchpad: Unlink Note" works
- [ ] Command Palette → "Scratchpad: Refresh Notes" works
- [ ] Command Palette → "Scratchpad: Open Notes Folder" works

## Phase 10: Performance Check (5 minutes)

- [ ] Created 10+ notes rapidly
- [ ] No lag in VS Code
- [ ] Sidebar loads quickly (<1 second)
- [ ] File watcher doesn't spike CPU
- [ ] Memory usage is reasonable

## Phase 11: End-to-End Exam Simulation (15 minutes)

**Simulate your actual exam workflow:**

1. [ ] Opened VS Code with your study files
2. [ ] Opened a problem/code file (e.g., DSA problem)
3. [ ] Picked up tablet and wrote approach/notes
4. [ ] Within 2 seconds, note appeared in VS Code
5. [ ] Linked note to code file
6. [ ] Note rendered perfectly in sidebar
7. [ ] Could read handwritten notes clearly while coding
8. [ ] Switched to another problem → sidebar updated
9. [ ] Wrote more notes, linked them
10. [ ] Entire workflow felt smooth and fast

## If ANY Test Fails

**DO NOT PANIC. Troubleshoot NOW, not during the exam!**

### Common Fixes:
- Restart VS Code
- Restart Google Drive for Desktop
- Check internet connection (for Google Drive sync)
- Verify folder paths (no typos)
- Check permissions on `~/.scratchpad/`
- Clear and recreate `metadata.json`
- Reinstall extension
- Check VS Code Output → Scratchpad for errors

### If Still Failing:
1. Document the exact error message
2. Check USAGE.md troubleshooting section
3. Test on a different machine (if available)
4. Have a backup plan (manual PDF viewer + split screen)

## Success Criteria

**You're ready for the exam if:**

✅ All 11 phases completed without major issues
✅ End-to-end workflow takes <5 seconds from writing to viewing
✅ No errors or crashes during testing
✅ Comfortable with all commands
✅ Sidebar updates reliably
✅ Notes are readable and render correctly

## Final Pre-Exam Check (5 minutes before exam)

On exam day, right before you start:

- [ ] Google Drive is syncing (green checkmark in tray)
- [ ] VS Code Scratchpad extension is active
- [ ] Tablet is charged and Samsung Notes is open
- [ ] Created one test note to verify full pipeline
- [ ] Test note appeared in VS Code within 2 seconds
- [ ] **You're ready! Focus on the exam, not the tool.**

---

**Remember:** This tool should fade into the background. If you're thinking about the tool during the exam, something is wrong. Test thoroughly NOW so it's invisible LATER.

**Good luck! 🎯📝**
