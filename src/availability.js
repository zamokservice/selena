// Dates are handled as local 'YYYY-MM-DD' strings to avoid time-zone shifts.
export const toKey = (d) =>
  `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;

export const fromKey = (key) => {
  const [y, m, d] = key.split('-').map(Number);
  return new Date(y, m - 1, d);
};

// A day is bookable from tomorrow on and not blocked. Then either:
//  • `slots` (from Google Calendar) has times for it, or
//  • it is inside the from/until window and on a weekly weekday or in `dates`.
export function isAvailable(availability, date) {
  const { weekdays = [], dates = [], blocked = [], from, until, slots } = availability;
  const key = toKey(date);
  const tomorrow = new Date();
  tomorrow.setHours(0, 0, 0, 0);
  tomorrow.setDate(tomorrow.getDate() + 1);

  if (date < tomorrow) return false;
  if (blocked.includes(key)) return false;
  if (slots) return Boolean(slots[key]?.length);
  if (from && key < from) return false;
  if (until && key > until) return false;
  return weekdays.includes(date.getDay()) || dates.includes(key);
}

// Time slots offered on a given day
export const timesFor = (availability, key) => availability.slots?.[key] ?? availability.times;

// First bookable date, searched up to two years ahead.
export function nextAvailable(availability) {
  const d = new Date();
  d.setHours(0, 0, 0, 0);
  for (let i = 0; i < 730; i++) {
    d.setDate(d.getDate() + 1);
    if (isAvailable(availability, d)) return new Date(d);
  }
  return null;
}

export const formatDate = (date) =>
  date.toLocaleDateString('en-GB', { weekday: 'long', day: 'numeric', month: 'long', year: 'numeric' });
