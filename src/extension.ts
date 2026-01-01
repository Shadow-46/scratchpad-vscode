import * as vscode from 'vscode';
import * as path from 'path';
import * as fs from 'fs';
import * as os from 'os';
import { ScratchpadManager } from './scratchpadManager';
import { NotesViewProvider } from './notesViewProvider';

export function activate(context: vscode.ExtensionContext) {
    console.log('Scratchpad extension is now active');

    // Initialize scratchpad manager
    const scratchpadManager = new ScratchpadManager(context);
    scratchpadManager.initialize();

    // Initialize notes view provider
    const notesViewProvider = new NotesViewProvider(context.extensionUri, scratchpadManager);
    context.subscriptions.push(
        vscode.window.registerWebviewViewProvider(
            'scratchpad.notesView',
            notesViewProvider
        )
    );

    // Register commands
    context.subscriptions.push(
        vscode.commands.registerCommand('scratchpad.linkLatestNote', async () => {
            await scratchpadManager.linkLatestNote();
            notesViewProvider.refresh();
        })
    );

    context.subscriptions.push(
        vscode.commands.registerCommand('scratchpad.linkSelectedNote', async () => {
            await scratchpadManager.linkSelectedNote();
            notesViewProvider.refresh();
        })
    );

    context.subscriptions.push(
        vscode.commands.registerCommand('scratchpad.unlinkNote', async () => {
            await scratchpadManager.unlinkNote();
            notesViewProvider.refresh();
        })
    );

    context.subscriptions.push(
        vscode.commands.registerCommand('scratchpad.refreshNotes', () => {
            notesViewProvider.refresh();
        })
    );

    context.subscriptions.push(
        vscode.commands.registerCommand('scratchpad.openNotesFolder', () => {
            scratchpadManager.openNotesFolder();
        })
    );

    // Listen to active editor changes to refresh notes view
    context.subscriptions.push(
        vscode.window.onDidChangeActiveTextEditor(() => {
            notesViewProvider.refresh();
        })
    );
}

export function deactivate() {
    console.log('Scratchpad extension is now deactivated');
}
