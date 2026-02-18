import { useLiveQuery } from 'dexie-react-hooks';
import { db } from '../../db/db';
import { TaskItem } from './TaskItem';

export function TaskList() {
    const tasks = useLiveQuery(() =>
        db.tasks.orderBy('createdAt').reverse().toArray()
    );

    if (!tasks) return null;

    if (tasks.length === 0) {
        return (
            <div className="text-center py-12 text-gray-500 bg-gray-50 rounded-lg border border-dashed border-gray-200">
                No tasks yet. Add one above!
            </div>
        );
    }

    return (
        <div className="space-y-2">
            {tasks.map(task => (
                <TaskItem key={task.id} task={task} />
            ))}
        </div>
    );
}
