// GET /api/availability
// Server-side proxy to Google Calendar, so the API key never reaches the browser.
// Runs as a Vercel serverless function in production and as Vite middleware
// locally (see vite.config.js).
//
// Env (server only, no VITE_ prefix): GOOGLE_API_KEY, GOOGLE_CALENDAR_ID

const TIME_ZONE = 'Europe/Berlin'; // Berlin, Prague and Budapest share it

function send(res, status, body, cache = false) {
  res.statusCode = status;
  res.setHeader('Content-Type', 'application/json');
  // Let Vercel's CDN cache the answer for 5 minutes to stay far below Google's quota
  res.setHeader('Cache-Control', cache ? 'public, s-maxage=300, stale-while-revalidate=600' : 'no-store');
  res.end(JSON.stringify(body));
}

export default async function handler(req, res) {
  const { GOOGLE_API_KEY: key, GOOGLE_CALENDAR_ID: calendarId } = process.env;
  if (!key || !calendarId) return send(res, 501, { error: 'Calendar not configured' });

  const now = new Date();
  const until = new Date(now);
  until.setMonth(until.getMonth() + 12);

  const params = new URLSearchParams({
    key,
    timeMin: now.toISOString(),
    timeMax: until.toISOString(),
    singleEvents: 'true', // expands recurring events into single dates
    orderBy: 'startTime',
    maxResults: '2500',
    timeZone: TIME_ZONE,
    fields: 'items(summary,status,start,end)', // only what the site needs
  });

  try {
    const r = await fetch(
      `https://www.googleapis.com/calendar/v3/calendars/${encodeURIComponent(calendarId)}/events?${params}`
    );
    const data = await r.json();
    if (!r.ok) {
      console.error('Google Calendar error', r.status, data.error?.message);
      return send(res, 502, { error: 'Google Calendar request failed', status: r.status, message: data.error?.message });
    }
    return send(res, 200, { events: data.items ?? [] }, true);
  } catch (err) {
    console.error('Google Calendar fetch failed', err);
    return send(res, 502, { error: 'Google Calendar unreachable' });
  }
}
