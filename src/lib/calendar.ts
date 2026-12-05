import type { EventInfo, Session, Speaker, Venue } from "./types";
import { addMinutes, toEventDate } from "./time";

function gcalStamp(d: Date) {
  return d.toISOString().replace(/[-:]/g, "").replace(/\.\d{3}/, "");
}

interface CalendarInput {
  title: string;
  start: Date;
  end: Date;
  details: string;
  location: string;
}

export function googleCalendarUrl({ title, start, end, details, location }: CalendarInput) {
  const params = new URLSearchParams({
    action: "TEMPLATE",
    text: title,
    dates: `${gcalStamp(start)}/${gcalStamp(end)}`,
    details,
    location,
    ctz: "America/Caracas",
  });
  return `https://calendar.google.com/calendar/render?${params.toString()}`;
}

export function venueLocation(venue: Venue) {
  return `${venue.name}, ${venue.building}, ${venue.institution}, ${venue.address}`;
}

export function eventCalendarUrl(event: EventInfo, venue: Venue) {
  return googleCalendarUrl({
    title: event.name,
    start: new Date(event.startsAt),
    end: new Date(event.endsAt),
    details: `${event.tagline}\n\nRegistro: ${event.registrationUrl}`,
    location: venueLocation(venue),
  });
}

/** Returns null while the session time is pending confirmation. */
export function sessionCalendarUrl(session: Session, speakers: Speaker[], event: EventInfo, venue: Venue) {
  if (!session.start || !session.durationMinutes) return null;
  const names = speakers.map((s) => s.name).join(", ");
  return googleCalendarUrl({
    title: `${session.title} · ${event.name}`,
    start: toEventDate(session.start),
    end: toEventDate(addMinutes(session.start, session.durationMinutes)),
    details: `${names}\n\n${event.registrationUrl}`,
    location: venueLocation(venue),
  });
}
