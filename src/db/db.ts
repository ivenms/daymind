import Dexie, { type EntityTable } from 'dexie';

export interface Task {
    id: number;
    title: string;
    description?: string;
    dueDate?: Date;
    completed: boolean;
    urgent: boolean;
    important: boolean;
    createdAt: Date;
}

export interface Event {
    id: number;
    title: string;
    start: Date;
    end: Date;
    allDay?: boolean;
    description?: string;
}

const db = new Dexie('DaymindDatabase') as Dexie & {
    tasks: EntityTable<Task, 'id'>;
    events: EntityTable<Event, 'id'>;
};

// Schema registration
db.version(1).stores({
    tasks: '++id, title, dueDate, completed, urgent, important, createdAt',
    events: '++id, title, start, end',
});

export { db };
