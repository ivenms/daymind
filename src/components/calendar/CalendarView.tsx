import { useCallback, useState } from 'react';
import { Calendar, dateFnsLocalizer, Views } from 'react-big-calendar';
import { format, parse, startOfWeek, getDay } from 'date-fns';
import { enUS } from 'date-fns/locale';
import 'react-big-calendar/lib/css/react-big-calendar.css';
import { useLiveQuery } from 'dexie-react-hooks';
import { db, type Event } from '../../db/db';

const locales = {
    'en-US': enUS,
};

const localizer = dateFnsLocalizer({
    format,
    parse,
    startOfWeek,
    getDay,
    locales,
});

export function CalendarView() {
    const events = useLiveQuery(() => db.events.toArray());
    const [view, setView] = useState(Views.WEEK);
    const [date, setDate] = useState(new Date());

    const handleSelectSlot = useCallback(
        async ({ start, end }: { start: Date; end: Date }) => {
            const title = window.prompt('New Event Name');
            if (title) {
                await db.events.add({
                    title,
                    start,
                    end,
                } as any);
            }
        },
        []
    );

    const handleSelectEvent = useCallback(
        (event: Event) => {
            if (window.confirm(`Delete event '${event.title}'?`)) {
                db.events.delete(event.id);
            }
        },
        []
    );

    const handleOnChangeView = useCallback((newView: any) => {
        setView(newView);
    }, []);

    const handleNavigate = useCallback((newDate: Date) => {
        setDate(newDate);
    }, []);

    if (!events) return <div>Loading calendar...</div>;

    return (
        <div className="h-full bg-white p-4 rounded-xl shadow-sm border border-gray-200">
            <Calendar
                localizer={localizer}
                events={events}
                startAccessor="start"
                endAccessor="end"
                style={{ height: 'calc(100vh - 200px)' }}
                views={[Views.MONTH, Views.WEEK, Views.DAY]}
                view={view}
                date={date}
                onView={handleOnChangeView}
                onNavigate={handleNavigate}
                selectable
                onSelectSlot={handleSelectSlot}
                onSelectEvent={handleSelectEvent}
                scrollToTime={new Date(1970, 1, 1, 8)} // Scroll to 8 AM
            />
        </div>
    );
}
