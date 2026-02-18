import { CalendarView } from '../components/calendar/CalendarView';
import { CalendarImportExport } from '../components/calendar/CalendarImportExport';

export function CalendarPage() {
    return (
        <div className="h-full flex flex-col">
            <div className="flex items-center justify-between mb-6">
                <h2 className="text-2xl font-bold text-gray-900">Calendar</h2>
                <CalendarImportExport />
            </div>
            <div className="flex-1">
                <CalendarView />
            </div>
        </div>
    );
}
