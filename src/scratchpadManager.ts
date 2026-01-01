import * as vscode from 'vscode';
import * as path from 'path';
import * as fs from 'fs';
import * as os from 'os';
import { Metadata, Config, Note, Link } from './types';

export class ScratchpadManager {
    private repositoryPath: string;
    private notesPath: string;
    private metadataPath: string;
    private configPath: string;
    private watcher: vscode.FileSystemWatcher | undefined;
    private metadata: Metadata;
    private config: Config;

    constructor(private context: vscode.ExtensionContext) {
        // Expand ~ to home directory
        const configRepo = vscode.workspace.getConfiguration('scratchpad').get<string>('repositoryPath') || '~/.scratchpad';
        this.repositoryPath = configRepo.replace(/^~/, os.homedir());
        this.notesPath = path.join(this.repositoryPath, 'notes');
        this.metadataPath = path.join(this.repositoryPath, 'metadata.json');
        this.configPath = path.join(this.repositoryPath, 'config.json');
        
        this.metadata = { notes: {} };
        this.config = { inboxPath: '', repositoryPath: this.repositoryPath };
    }

    public initialize(): void {
        // Create directory structure
        this.ensureDirectoryStructure();
        
        // Load or create metadata and config
        this.loadMetadata();
        this.loadConfig();
        
        // Setup file watcher for inbox
        this.setupWatcher();
    }

    private ensureDirectoryStructure(): void {
        if (!fs.existsSync(this.repositoryPath)) {
            fs.mkdirSync(this.repositoryPath, { recursive: true });
            vscode.window.showInformationMessage('Scratchpad: Central repository created at ' + this.repositoryPath);
        }

        if (!fs.existsSync(this.notesPath)) {
            fs.mkdirSync(this.notesPath, { recursive: true });
        }

        if (!fs.existsSync(this.metadataPath)) {
            this.saveMetadata();
        }

        if (!fs.existsSync(this.configPath)) {
            this.saveConfig();
        }
    }

    private loadMetadata(): void {
        try {
            if (fs.existsSync(this.metadataPath)) {
                const data = fs.readFileSync(this.metadataPath, 'utf8');
                this.metadata = JSON.parse(data);
            }
        } catch (error) {
            console.error('Error loading metadata:', error);
            this.metadata = { notes: {} };
        }
    }

    private saveMetadata(): void {
        try {
            fs.writeFileSync(this.metadataPath, JSON.stringify(this.metadata, null, 2));
        } catch (error) {
            console.error('Error saving metadata:', error);
            vscode.window.showErrorMessage('Failed to save metadata: ' + error);
        }
    }

    private loadConfig(): void {
        try {
            if (fs.existsSync(this.configPath)) {
                const data = fs.readFileSync(this.configPath, 'utf8');
                this.config = JSON.parse(data);
            } else {
                // Get inbox path from settings
                const inboxPath = vscode.workspace.getConfiguration('scratchpad').get<string>('inboxPath') || '';
                this.config.inboxPath = inboxPath.replace(/^~/, os.homedir());
                this.saveConfig();
            }
        } catch (error) {
            console.error('Error loading config:', error);
        }
    }

    private saveConfig(): void {
        try {
            fs.writeFileSync(this.configPath, JSON.stringify(this.config, null, 2));
        } catch (error) {
            console.error('Error saving config:', error);
        }
    }

    private setupWatcher(): void {
        const inboxPath = vscode.workspace.getConfiguration('scratchpad').get<string>('inboxPath');
        
        if (!inboxPath) {
            vscode.window.showWarningMessage('Scratchpad: Please set inbox path in settings');
            return;
        }

        const expandedInboxPath = inboxPath.replace(/^~/, os.homedir());
        
        if (!fs.existsSync(expandedInboxPath)) {
            vscode.window.showWarningMessage('Scratchpad: Inbox path does not exist: ' + expandedInboxPath);
            return;
        }

        // Create file system watcher for PDF and PNG files
        const pattern = new vscode.RelativePattern(expandedInboxPath, '**/*.{pdf,png}');
        this.watcher = vscode.workspace.createFileSystemWatcher(pattern);

        // Handle new files
        this.watcher.onDidCreate((uri) => {
            setTimeout(() => this.handleNewFile(uri), 500); // Debounce
        });

        this.context.subscriptions.push(this.watcher);
    }

    private async handleNewFile(uri: vscode.Uri): Promise<void> {
        try {
            const originalFilename = path.basename(uri.fsPath);
            const ext = path.extname(originalFilename);
            
            // Generate timestamped filename
            const timestamp = new Date().toISOString().replace(/[:.]/g, '-').substring(0, 19);
            const newFilename = `${timestamp}${ext}`;
            const targetPath = path.join(this.notesPath, newFilename);

            // Copy file to central repository
            fs.copyFileSync(uri.fsPath, targetPath);

            // Register in metadata
            const note: Note = {
                type: ext === '.pdf' ? 'pdf' : 'png',
                created_at: new Date().toISOString(),
                linked_to: []
            };
            this.metadata.notes[newFilename] = note;
            this.saveMetadata();

            vscode.window.showInformationMessage(`Scratchpad: New note synced - ${newFilename}`);
        } catch (error) {
            console.error('Error handling new file:', error);
            vscode.window.showErrorMessage('Failed to sync note: ' + error);
        }
    }

    public async linkLatestNote(): Promise<void> {
        const editor = vscode.window.activeTextEditor;
        if (!editor) {
            vscode.window.showWarningMessage('No active file to link note to');
            return;
        }

        // Get latest note
        const notes = Object.keys(this.metadata.notes);
        if (notes.length === 0) {
            vscode.window.showWarningMessage('No notes available to link');
            return;
        }

        // Sort by created_at descending
        notes.sort((a, b) => {
            const timeA = new Date(this.metadata.notes[a].created_at).getTime();
            const timeB = new Date(this.metadata.notes[b].created_at).getTime();
            return timeB - timeA;
        });

        const latestNote = notes[0];
        await this.linkNoteToFile(latestNote, editor.document.uri.fsPath);
    }

    public async linkSelectedNote(): Promise<void> {
        const editor = vscode.window.activeTextEditor;
        if (!editor) {
            vscode.window.showWarningMessage('No active file to link note to');
            return;
        }

        const notes = Object.keys(this.metadata.notes);
        if (notes.length === 0) {
            vscode.window.showWarningMessage('No notes available to link');
            return;
        }

        // Show quick pick for note selection
        const items = notes.map(note => ({
            label: note,
            description: this.metadata.notes[note].created_at
        }));

        const selected = await vscode.window.showQuickPick(items, {
            placeHolder: 'Select a note to link'
        });

        if (selected) {
            await this.linkNoteToFile(selected.label, editor.document.uri.fsPath);
        }
    }

    private async linkNoteToFile(noteName: string, filePath: string): Promise<void> {
        const workspaceName = this.getWorkspaceName(filePath);
        const relativePath = this.getRelativePath(filePath);

        const note = this.metadata.notes[noteName];
        if (!note) {
            vscode.window.showErrorMessage('Note not found');
            return;
        }

        // Check if already linked
        const existingLink = note.linked_to.find(
            link => link.workspace === workspaceName && link.file === relativePath
        );

        if (existingLink) {
            vscode.window.showInformationMessage('Note already linked to this file');
            return;
        }

        // Add link
        note.linked_to.push({
            workspace: workspaceName,
            file: relativePath
        });

        this.saveMetadata();
        vscode.window.showInformationMessage(`Linked ${noteName} to current file`);
    }

    public async unlinkNote(): Promise<void> {
        const editor = vscode.window.activeTextEditor;
        if (!editor) {
            vscode.window.showWarningMessage('No active file');
            return;
        }

        const linkedNotes = this.getLinkedNotes(editor.document.uri.fsPath);
        if (linkedNotes.length === 0) {
            vscode.window.showWarningMessage('No notes linked to this file');
            return;
        }

        const items = linkedNotes.map(note => ({
            label: note,
            description: this.metadata.notes[note].created_at
        }));

        const selected = await vscode.window.showQuickPick(items, {
            placeHolder: 'Select a note to unlink'
        });

        if (selected) {
            await this.unlinkNoteFromFile(selected.label, editor.document.uri.fsPath);
        }
    }

    private async unlinkNoteFromFile(noteName: string, filePath: string): Promise<void> {
        const workspaceName = this.getWorkspaceName(filePath);
        const relativePath = this.getRelativePath(filePath);

        const note = this.metadata.notes[noteName];
        if (!note) {
            return;
        }

        note.linked_to = note.linked_to.filter(
            link => !(link.workspace === workspaceName && link.file === relativePath)
        );

        this.saveMetadata();
        vscode.window.showInformationMessage(`Unlinked ${noteName} from current file`);
    }

    public getLinkedNotes(filePath: string): string[] {
        const workspaceName = this.getWorkspaceName(filePath);
        const relativePath = this.getRelativePath(filePath);

        return Object.keys(this.metadata.notes).filter(noteName => {
            const note = this.metadata.notes[noteName];
            return note.linked_to.some(
                link => link.workspace === workspaceName && link.file === relativePath
            );
        }).sort((a, b) => {
            const timeA = new Date(this.metadata.notes[a].created_at).getTime();
            const timeB = new Date(this.metadata.notes[b].created_at).getTime();
            return timeB - timeA;
        });
    }

    public getNoteMetadata(noteName: string): Note | undefined {
        return this.metadata.notes[noteName];
    }

    public getNotePath(noteName: string): string {
        return path.join(this.notesPath, noteName);
    }

    private getWorkspaceName(filePath: string): string {
        const workspaceFolder = vscode.workspace.getWorkspaceFolder(vscode.Uri.file(filePath));
        return workspaceFolder ? path.basename(workspaceFolder.uri.fsPath) : 'default';
    }

    private getRelativePath(filePath: string): string {
        const workspaceFolder = vscode.workspace.getWorkspaceFolder(vscode.Uri.file(filePath));
        if (workspaceFolder) {
            return path.relative(workspaceFolder.uri.fsPath, filePath);
        }
        return path.basename(filePath);
    }

    public openNotesFolder(): void {
        vscode.env.openExternal(vscode.Uri.file(this.notesPath));
    }
}
