import { useRef } from 'react';
import { db } from '../../db/db';
import { generateICS, parseICS } from '../../utils/ics';
import { Download, Upload } from 'lucide-react';

export function CalendarImportExport() {
    const fileInputRef = useRef<HTMLInputElement>(null);

    const handleExport = async () => {
        const events = await db.events.toArray();
        const icsContent = generateICS(events);
        const blob = new Blob([icsContent], { type: 'text/calendar' });
        const url = URL.createObjectURL(blob);
        const a = document.createElement('a');
        a.href = url;
        a.download = 'calendar.ics';
        document.body.appendChild(a);
        a.click();
        document.body.removeChild(a);
        URL.revokeObjectURL(url);
    };

    const handleImport = async (e: React.ChangeEvent<HTMLInputElement>) => {
        const file = e.target.files?.[0];
        if (!file) return;

        const text = await file.text();
        const events = parseICS(text);

        if (events.length > 0) {
            await db.events.bulkAdd(events.map(ev => ({
                title: ev.title || 'Untitled',
                start: ev.start || new Date(),
                end: ev.end || new Date(),
                description: ev.description,
            } as any)));
            alert(`Imported ${events.length} events!`);
        } else {
            alert('No valid events found in file.');
        }
    };

    return (
        <div className="flex gap-2">
            <button
                onClick={handleExport}
                className="flex items-center gap-2 px-3 py-2 bg-white border border-gray-300 rounded-md text-sm font-medium text-gray-700 hover:bg-gray-50 transition-colors"
            >
                <Download size={16} />
                Export ICS
            </button>

            <div className="relative">
                <input
                    type="file"
                    accept=".ics"
                    onChange={handleImport}
                    className="hidden"
                    ref={fileInputRef}
                />
                <button
                    onClick={() => fileInputRef.current?.click()}
                    className="flex items-center gap-2 px-3 py-2 bg-blue-600 border border-transparent rounded-md text-sm font-medium text-white hover:bg-blue-700 transition-colors"
                >
                    <Upload size={16} />
                    Import ICS
                </button>
            </div>
        </div>
    );
}
