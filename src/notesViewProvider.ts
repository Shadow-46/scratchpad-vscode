import * as vscode from 'vscode';
import * as path from 'path';
import { ScratchpadManager } from './scratchpadManager';

export class NotesViewProvider implements vscode.WebviewViewProvider {
    private _view?: vscode.WebviewView;

    constructor(
        private readonly _extensionUri: vscode.Uri,
        private readonly scratchpadManager: ScratchpadManager
    ) {}

    public resolveWebviewView(
        webviewView: vscode.WebviewView,
        context: vscode.WebviewViewResolveContext,
        _token: vscode.CancellationToken
    ) {
        this._view = webviewView;

        webviewView.webview.options = {
            enableScripts: true,
            localResourceRoots: [this._extensionUri]
        };

        webviewView.webview.html = this._getHtmlForWebview(webviewView.webview);

        // Handle messages from webview
        webviewView.webview.onDidReceiveMessage(data => {
            switch (data.type) {
                case 'openNote':
                    this.openNoteExternal(data.noteName);
                    break;
            }
        });
    }

    public refresh() {
        if (this._view) {
            this._view.webview.html = this._getHtmlForWebview(this._view.webview);
        }
    }

    private _getHtmlForWebview(webview: vscode.Webview): string {
        const editor = vscode.window.activeTextEditor;
        let notesHtml = '';

        if (editor) {
            const linkedNotes = this.scratchpadManager.getLinkedNotes(editor.document.uri.fsPath);

            if (linkedNotes.length > 0) {
                notesHtml = linkedNotes.map(noteName => {
                    const metadata = this.scratchpadManager.getNoteMetadata(noteName);
                    const notePath = this.scratchpadManager.getNotePath(noteName);
                    const noteUri = webview.asWebviewUri(vscode.Uri.file(notePath));
                    const type = metadata?.type || 'unknown';

                    let preview = '';
                    if (type === 'pdf') {
                        preview = `<iframe src="${noteUri}" width="100%" height="400px" frameborder="0"></iframe>`;
                    } else if (type === 'png') {
                        preview = `<img src="${noteUri}" style="max-width: 100%; height: auto;" />`;
                    }

                    return `
                        <div class="note-item">
                            <div class="note-header">
                                <span class="note-name">${noteName}</span>
                                <button class="open-external" onclick="openNote('${noteName}')">↗</button>
                            </div>
                            <div class="note-preview">
                                ${preview}
                            </div>
                        </div>
                    `;
                }).join('');
            } else {
                notesHtml = '<p class="no-notes">No notes linked to this file</p>';
            }
        } else {
            notesHtml = '<p class="no-notes">Open a file to see linked notes</p>';
        }

        return `<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Scratchpad Notes</title>
    <style>
        body {
            padding: 10px;
            font-family: var(--vscode-font-family);
            color: var(--vscode-foreground);
            background-color: var(--vscode-editor-background);
        }
        .note-item {
            margin-bottom: 20px;
            border: 1px solid var(--vscode-panel-border);
            border-radius: 4px;
            padding: 10px;
            background-color: var(--vscode-editor-background);
        }
        .note-header {
            display: flex;
            justify-content: space-between;
            align-items: center;
            margin-bottom: 10px;
        }
        .note-name {
            font-size: 14px;
            font-weight: bold;
            color: var(--vscode-textLink-foreground);
        }
        .open-external {
            background: var(--vscode-button-background);
            color: var(--vscode-button-foreground);
            border: none;
            padding: 4px 8px;
            cursor: pointer;
            border-radius: 2px;
            font-size: 12px;
        }
        .open-external:hover {
            background: var(--vscode-button-hoverBackground);
        }
        .note-preview {
            margin-top: 10px;
        }
        .no-notes {
            text-align: center;
            color: var(--vscode-descriptionForeground);
            padding: 20px;
            font-style: italic;
        }
        iframe {
            border: 1px solid var(--vscode-panel-border);
            border-radius: 2px;
        }
        img {
            border: 1px solid var(--vscode-panel-border);
            border-radius: 2px;
        }
    </style>
</head>
<body>
    ${notesHtml}
    <script>
        const vscode = acquireVsCodeApi();
        
        function openNote(noteName) {
            vscode.postMessage({
                type: 'openNote',
                noteName: noteName
            });
        }
    </script>
</body>
</html>`;
    }

    private openNoteExternal(noteName: string) {
        const notePath = this.scratchpadManager.getNotePath(noteName);
        vscode.env.openExternal(vscode.Uri.file(notePath));
    }
}
