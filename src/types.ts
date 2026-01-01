export interface Note {
    type: 'pdf' | 'png';
    created_at: string;
    linked_to: Link[];
}

export interface Link {
    workspace: string;
    file: string;
}

export interface Metadata {
    notes: {
        [filename: string]: Note;
    };
}

export interface Config {
    inboxPath: string;
    repositoryPath: string;
    lastSync?: string;
}
