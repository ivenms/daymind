import { Trash2, CheckCircle, Circle } from 'lucide-react';
import { db, type Task } from '../../db/db';
import clsx from 'clsx';
import { format } from 'date-fns';

interface TaskItemProps {
    task: Task;
}

export function TaskItem({ task }: TaskItemProps) {
    const toggleComplete = () => {
        db.tasks.update(task.id, { completed: !task.completed });
    };

    const deleteTask = () => {
        db.tasks.delete(task.id);
    };

    return (
        <div className={clsx(
            "group flex items-center justify-between p-3 bg-white rounded-lg border transition-all hover:shadow-sm",
            task.completed ? "border-gray-100 bg-gray-50 opacity-100" : "border-gray-200"
        )}>
            <div className="flex items-center gap-3 flex-1">
                <button
                    onClick={toggleComplete}
                    className={clsx(
                        "text-gray-400 hover:text-blue-600 transition-colors",
                        task.completed && "text-green-500 hover:text-green-600"
                    )}
                >
                    {task.completed ? <CheckCircle size={20} /> : <Circle size={20} />}
                </button>

                <div className="flex-1">
                    <h3 className={clsx(
                        "font-medium text-gray-900",
                        task.completed && "line-through text-gray-500"
                    )}>
                        {task.title}
                    </h3>
                    {task.dueDate && (
                        <p className="text-xs text-gray-500 mt-0.5">
                            Due {format(task.dueDate, 'MMM d, h:mm a')}
                        </p>
                    )}
                </div>
            </div>

            <div className="flex items-center gap-2 opacity-0 group-hover:opacity-100 transition-opacity">
                <div className="flex gap-1">
                    {task.urgent && <span className="text-[10px] font-bold px-1.5 py-0.5 bg-red-100 text-red-700 rounded uppercase tracking-wide">Urgent</span>}
                    {task.important && <span className="text-[10px] font-bold px-1.5 py-0.5 bg-amber-100 text-amber-700 rounded uppercase tracking-wide">Important</span>}
                </div>
                <button
                    onClick={deleteTask}
                    className="p-1.5 text-gray-400 hover:text-red-500 rounded hover:bg-red-50 transition-colors"
                >
                    <Trash2 size={16} />
                </button>
            </div>
        </div>
    );
}
