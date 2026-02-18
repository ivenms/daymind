import { useLiveQuery } from 'dexie-react-hooks';
import { db } from '../../db/db';
import { TaskItem } from './TaskItem';

function MatrixQuadrant({ title, tasks, className }: { title: string, tasks: any[], className?: string }) {
    return (
        <div className={`p-4 rounded-xl border ${className} h-full flex flex-col`}>
            <h3 className="font-bold text-gray-700 mb-3 flex items-center justify-between">
                {title}
                <span className="bg-white/50 px-2 py-0.5 rounded text-sm text-gray-600">{tasks.length}</span>
            </h3>
            <div className="space-y-2 overflow-auto flex-1 pr-1">
                {tasks.map(task => (
                    <TaskItem key={task.id} task={task} />
                ))}
                {tasks.length === 0 && (
                    <p className="text-sm text-gray-400 italic text-center py-4">No tasks</p>
                )}
            </div>
        </div>
    );
}

export function EisenhowerMatrix() {
    const tasks = useLiveQuery(() => db.tasks.toArray());

    if (!tasks) return null;

    const doFirst = tasks.filter(t => t.important && t.urgent && !t.completed);
    const schedule = tasks.filter(t => t.important && !t.urgent && !t.completed);
    const delegate = tasks.filter(t => !t.important && t.urgent && !t.completed);
    const delete_ = tasks.filter(t => !t.important && !t.urgent && !t.completed);

    return (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 h-[600px]">
            <MatrixQuadrant
                title="Do First (Urgent & Important)"
                tasks={doFirst}
                className="bg-red-50 border-red-100"
            />
            <MatrixQuadrant
                title="Schedule (Important, Not Urgent)"
                tasks={schedule}
                className="bg-blue-50 border-blue-100"
            />
            <MatrixQuadrant
                title="Delegate (Urgent, Not Important)"
                tasks={delegate}
                className="bg-amber-50 border-amber-100"
            />
            <MatrixQuadrant
                title="Don't Do (Not Important, Not Urgent)"
                tasks={delete_}
                className="bg-gray-50 border-gray-100"
            />
        </div>
    );
}
