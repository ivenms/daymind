import { type Event } from '../db/db';
import { format } from 'date-fns';

export function generateICS(events: Event[]): string {
    let icsContent = 'BEGIN:VCALENDAR\nVERSION:2.0\nPRODID:-//Daymind//Daymind 1.0//EN\n';

    events.forEach(event => {
        icsContent += 'BEGIN:VEVENT\n';
        icsContent += `uid:${event.id}@daymind.app\n`;
        icsContent += `DTSTAMP:${format(new Date(), "yyyyMMdd'T'HHmmss'Z'")}\n`;
        icsContent += `DTSTART:${format(event.start, "yyyyMMdd'T'HHmmss")}\n`;
        icsContent += `DTEND:${format(event.end, "yyyyMMdd'T'HHmmss")}\n`;
        icsContent += `SUMMARY:${event.title}\n`;
        if (event.description) {
            icsContent += `DESCRIPTION:${event.description}\n`;
        }
        icsContent += 'END:VEVENT\n';
    });

    icsContent += 'END:VCALENDAR';
    return icsContent;
}

export function parseICS(icsContent: string): Partial<Event>[] {
    const events: Partial<Event>[] = [];
    const lines = icsContent.split(/\r\n|\n|\r/);

    let currentEvent: Partial<Event> | null = null;

    lines.forEach(line => {
        if (line.startsWith('BEGIN:VEVENT')) {
            currentEvent = {};
        } else if (line.startsWith('END:VEVENT')) {
            if (currentEvent && currentEvent.title && currentEvent.start && currentEvent.end) {
                events.push(currentEvent);
            }
            currentEvent = null;
        } else if (currentEvent) {
            if (line.startsWith('SUMMARY:')) {
                currentEvent.title = line.substring(8);
            } else if (line.startsWith('DTSTART:')) {
                const dateStr = line.substring(8);
                currentEvent.start = parseICSDate(dateStr);
            } else if (line.startsWith('DTEND:')) {
                const dateStr = line.substring(6);
                currentEvent.end = parseICSDate(dateStr);
            } else if (line.startsWith('DESCRIPTION:')) {
                currentEvent.description = line.substring(12);
            }
        }
    });

    return events;
}

function parseICSDate(dateStr: string): Date {
    // Simple parser for yyyyMMddTHHmmss or yyyyMMddTHHmmssZ
    // TODO: Add robust parsing for timezones and other formats
    const year = parseInt(dateStr.substring(0, 4));
    const month = parseInt(dateStr.substring(4, 6)) - 1;
    const day = parseInt(dateStr.substring(6, 8));
    const hour = parseInt(dateStr.substring(9, 11));
    const minute = parseInt(dateStr.substring(11, 13));
    const second = parseInt(dateStr.substring(13, 15));

    return new Date(year, month, day, hour, minute, second);
}
