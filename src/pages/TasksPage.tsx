import { useState } from 'react';
import { TaskForm } from '../components/tasks/TaskForm';
import { TaskList } from '../components/tasks/TaskList';
import { EisenhowerMatrix } from '../components/tasks/EisenhowerMatrix';
import { LayoutList, Grid2X2 } from 'lucide-react';
import clsx from 'clsx';

export function TasksPage() {
    const [view, setView] = useState<'list' | 'matrix'>('list');

    return (
        <div className="max-w-5xl mx-auto">
            <div className="flex items-center justify-between mb-8">
                <h2 className="text-2xl font-bold text-gray-900">Tasks</h2>

                <div className="flex bg-white rounded-lg p-1 border border-gray-200 shadow-sm">
                    <button
                        onClick={() => setView('list')}
                        className={clsx(
                            "p-2 rounded-md transition-all flex items-center gap-2 text-sm font-medium",
                            view === 'list'
                                ? "bg-blue-50 text-blue-600 shadow-sm"
                                : "text-gray-500 hover:text-gray-700 hover:bg-gray-50"
                        )}
                    >
                        <LayoutList size={18} />
                        List
                    </button>
                    <button
                        onClick={() => setView('matrix')}
                        className={clsx(
                            "p-2 rounded-md transition-all flex items-center gap-2 text-sm font-medium",
                            view === 'matrix'
                                ? "bg-blue-50 text-blue-600 shadow-sm"
                                : "text-gray-500 hover:text-gray-700 hover:bg-gray-50"
                        )}
                    >
                        <Grid2X2 size={18} />
                        Matrix
                    </button>
                </div>
            </div>

            <TaskForm />

            {view === 'list' ? (
                <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
                    <h3 className="text-lg font-semibold text-gray-800 mb-4">All Tasks</h3>
                    <TaskList />
                </div>
            ) : (
                <EisenhowerMatrix />
            )}
        </div>
    );
}
