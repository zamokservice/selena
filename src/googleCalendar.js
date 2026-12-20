// Reads bookable slots from a public Google Calendar.
//
// Rules (see README → "Availability from Google Calendar"):
//   • An event whose title contains a city name ("Berlin", "Available Berlin")
//     is one bookable slot; its start time is the tour start time.
//   • An all-day event with a city name opens that whole day with the
//     default times from site.js.
//   • Titles containing "booked" or "busy" are ignored, so renaming a slot to
//     "BOOKED Berlin" (or deleting it) takes it off the site.
//   • Recurring events work (e.g. "Berlin" every Saturday 10:00).

const API_KEY = import.meta.env.VITE_GOOGLE_API_KEY;
const CALENDAR_ID = import.meta.env.VITE_GOOGLE_CALENDAR_ID;
const TIME_ZONE = 'Europe/Berlin'; // Berlin, Prague and Budapest share it
const IGNORE = /\b(booked|busy)\b/i;

export const calendarConfigured = Boolean(API_KEY && CALENDAR_ID);

async function fetchEvents() {
  const now = new Date();
  const until = new Date(now);
  until.setMonth(until.getMonth() + 12);

  const params = new URLSearchParams({
    key: API_KEY,
    timeMin: now.toISOString(),
    timeMax: until.toISOString(),
    singleEvents: 'true', // expands recurring events into single dates
    orderBy: 'startTime',
    maxResults: '2500',
    timeZone: TIME_ZONE,
  });
  const url = `https://www.googleapis.com/calendar/v3/calendars/${encodeURIComponent(CALENDAR_ID)}/events?${params}`;
  const res = await fetch(url);
  if (!res.ok) throw new Error(`Google Calendar ${res.status}: ${await res.text()}`);
  return (await res.json()).items ?? [];
}

// Returns { [cityId]: { 'YYYY-MM-DD': ['10:00', ...] } }
export async function loadCalendarSlots(cities) {
  const events = await fetchEvents();
  const slots = Object.fromEntries(cities.map((c) => [c.id, {}]));

  for (const ev of events) {
    const title = ev.summary ?? '';
    if (ev.status === 'cancelled' || IGNORE.test(title)) continue;
    const city = cities.find((c) => title.toLowerCase().includes(c.name.toLowerCase()));
    if (!city) continue;

    if (ev.start?.date) {
      // All-day event: open every day it covers with the default times.
      // Google's end date is exclusive.
      const day = new Date(`${ev.start.date}T00:00:00`);
      const end = new Date(`${ev.end.date}T00:00:00`);
      for (; day < end; day.setDate(day.getDate() + 1)) {
        const key = `${day.getFullYear()}-${String(day.getMonth() + 1).padStart(2, '0')}-${String(day.getDate()).padStart(2, '0')}`;
        slots[city.id][key] = [...new Set([...(slots[city.id][key] ?? []), ...city.availability.times])];
      }
    } else if (ev.start?.dateTime) {
      // Returned in TIME_ZONE, e.g. 2027-01-16T10:00:00+01:00
      const key = ev.start.dateTime.slice(0, 10);
      const time = ev.start.dateTime.slice(11, 16);
      slots[city.id][key] = [...new Set([...(slots[city.id][key] ?? []), time])];
    }
  }

  for (const days of Object.values(slots)) {
    for (const key of Object.keys(days)) days[key].sort();
  }
  return slots;
}
