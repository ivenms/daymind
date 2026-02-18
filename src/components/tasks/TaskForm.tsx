import { useState } from 'react';
import { db } from '../../db/db';
import { Plus } from 'lucide-react';
import clsx from 'clsx';

export function TaskForm() {
    const [title, setTitle] = useState('');
    const [urgent, setUrgent] = useState(false);
    const [important, setImportant] = useState(false);

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        if (!title.trim()) return;

        await db.tasks.add({
            title: title.trim(),
            completed: false,
            urgent,
            important,
            createdAt: new Date(),
            id: 0 // Dexie handles auto-increment, but Typescript needs this for the interface match usually unless Partial
        } as any); // Type assertion to bypass ID requirement for add

        setTitle('');
        setUrgent(false);
        setImportant(false);
    };

    return (
        <form onSubmit={handleSubmit} className="bg-white p-4 rounded-lg border border-gray-200 shadow-sm mb-6">
            <div className="flex gap-3 mb-3">
                <input
                    type="text"
                    value={title}
                    onChange={(e) => setTitle(e.target.value)}
                    placeholder="Add a new task..."
                    className="flex-1 px-3 py-2 bg-gray-50 border border-gray-200 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500"
                />
                <button
                    type="submit"
                    disabled={!title.trim()}
                    className="px-4 py-2 bg-blue-600 text-white rounded-md font-medium hover:bg-blue-700 disabled:opacity-50 disabled:cursor-not-allowed flex items-center gap-2"
                >
                    <Plus size={18} />
                    Add
                </button>
            </div>

            <div className="flex items-center gap-4">
                <label className="flex items-center gap-2 cursor-pointer select-none">
                    <input
                        type="checkbox"
                        checked={urgent}
                        onChange={(e) => setUrgent(e.target.checked)}
                        className="rounded border-gray-300 text-blue-600 focus:ring-blue-500"
                    />
                    <span className={clsx("text-sm font-medium", urgent ? "text-red-600" : "text-gray-600")}>Urgent</span>
                </label>

                <label className="flex items-center gap-2 cursor-pointer select-none">
                    <input
                        type="checkbox"
                        checked={important}
                        onChange={(e) => setImportant(e.target.checked)}
                        className="rounded border-gray-300 text-blue-600 focus:ring-blue-500"
                    />
                    <span className={clsx("text-sm font-medium", important ? "text-amber-600" : "text-gray-600")}>Important</span>
                </label>
            </div>
        </form>
    );
}
