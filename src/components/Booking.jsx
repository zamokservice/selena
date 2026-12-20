import { useEffect, useMemo, useState } from 'react';
import { booking, profile, tourTypes } from '../data/site.js';
import { formatDate, fromKey, isAvailable, nextAvailable, timesFor, toKey } from '../availability.js';

const WEEKDAYS = ['Mo', 'Tu', 'We', 'Th', 'Fr', 'Sa', 'Su'];

function Calendar({ availability, selected, onSelect }) {
  const first = nextAvailable(availability) ?? new Date();
  const [month, setMonth] = useState(new Date(first.getFullYear(), first.getMonth(), 1));

  // Jump to the first open month when the city changes
  useEffect(() => {
    const n = nextAvailable(availability) ?? new Date();
    setMonth(new Date(n.getFullYear(), n.getMonth(), 1));
  }, [availability]);

  const days = useMemo(() => {
    const offset = (month.getDay() + 6) % 7; // Monday first
    const count = new Date(month.getFullYear(), month.getMonth() + 1, 0).getDate();
    return [
      ...Array(offset).fill(null),
      ...Array.from({ length: count }, (_, i) => new Date(month.getFullYear(), month.getMonth(), i + 1)),
    ];
  }, [month]);

  const today = new Date();
  const canGoBack = month > new Date(today.getFullYear(), today.getMonth(), 1);
  const shift = (n) => setMonth(new Date(month.getFullYear(), month.getMonth() + n, 1));

  return (
    <div className="calendar">
      <div className="calendar__head">
        <button type="button" onClick={() => shift(-1)} disabled={!canGoBack} aria-label="Previous month">‹</button>
        <span>{month.toLocaleDateString('en-GB', { month: 'long', year: 'numeric' })}</span>
        <button type="button" onClick={() => shift(1)} aria-label="Next month">›</button>
      </div>
      <div className="calendar__grid">
        {WEEKDAYS.map((d) => <span key={d} className="calendar__wd">{d}</span>)}
        {days.map((d, i) => {
          if (!d) return <span key={`e${i}`} />;
          const key = toKey(d);
          const open = isAvailable(availability, d);
          return (
            <button
              type="button"
              key={key}
              disabled={!open}
              className={`calendar__day ${open ? 'is-open' : ''} ${selected === key ? 'is-selected' : ''}`}
              onClick={() => onSelect(key)}
            >
              {d.getDate()}
            </button>
          );
        })}
      </div>
      <p className="calendar__legend"><span className="dot" /> available</p>
    </div>
  );
}

const empty = { date: '', time: '', tour: tourTypes[0].id, guests: 2, name: '', email: '', phone: '', message: '' };

export default function Booking({ cities, loading, cityId, onCityChange }) {
  const city = cities.find((c) => c.id === cityId) ?? cities[0];
  const [form, setForm] = useState(empty);
  const [status, setStatus] = useState('idle'); // idle | sending | sent | error

  // Reset date & time when switching city
  useEffect(() => {
    setForm((f) => ({ ...f, date: '', time: '' }));
    setStatus('idle');
  }, [cityId]);

  const set = (field) => (e) => setForm({ ...form, [field]: e.target.value });
  const tour = tourTypes.find((t) => t.id === form.tour);
  const ready = form.date && form.time && form.name && form.email;

  const submit = async (e) => {
    e.preventDefault();
    if (!ready) return;

    const summary = {
      city: city.name,
      date: formatDate(fromKey(form.date)),
      time: form.time,
      tour: `${tour.name} (${tour.duration})`,
      guests: form.guests,
      name: form.name,
      email: form.email,
      phone: form.phone,
      message: form.message,
    };

    if (!booking.endpoint) {
      const body = Object.entries(summary)
        .filter(([, v]) => v)
        .map(([k, v]) => `${k[0].toUpperCase() + k.slice(1)}: ${v}`)
        .join('\n');
      const subject = `Tour request: ${city.name}, ${form.date} ${form.time}`;
      window.location.href = `mailto:${profile.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
      setStatus('sent');
      return;
    }

    setStatus('sending');
    try {
      const res = await fetch(booking.endpoint, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
        body: JSON.stringify({ ...summary, _replyto: form.email, _subject: `Tour request: ${city.name}` }),
      });
      setStatus(res.ok ? 'sent' : 'error');
    } catch {
      setStatus('error');
    }
  };

  if (status === 'sent') {
    return (
      <section className="section book" id="book">
        <div className="book__done">
          <p className="eyebrow">Thank you</p>
          <h2 className="title">Request {booking.endpoint ? 'sent' : 'ready'}</h2>
          <p className="lead center">
            {booking.endpoint
              ? `I’ll confirm your ${city.name} tour on ${formatDate(fromKey(form.date))} at ${form.time} by email.`
              : `Your email app should have opened with the details. Just press send and I’ll confirm your tour by email.`}
          </p>
          <button className="btn btn--ghost" onClick={() => { setForm(empty); setStatus('idle'); }}>
            Book another tour
          </button>
        </div>
      </section>
    );
  }

  return (
    <section className="section book" id="book">
      <div className="section__head">
        <p className="eyebrow">Reserve your date</p>
        <h2 className="title">Book a tour</h2>
      </div>

      <form className="book__grid" onSubmit={submit}>
        <div className="book__col">
          <p className="step">1 · Choose a city</p>
          <div className="pills">
            {cities.map((c) => (
              <button
                type="button"
                key={c.id}
                className={`pill ${c.id === city.id ? 'is-active' : ''}`}
                onClick={() => onCityChange(c.id)}
              >
                {c.flag} {c.name}
              </button>
            ))}
          </div>

          <p className="step">2 · Pick a date</p>
          {loading && <p className="note left">Loading available dates…</p>}
          <Calendar
            availability={city.availability}
            selected={form.date}
            onSelect={(date) => setForm({ ...form, date, time: '' })}
          />

          {form.date && (
            <>
              <p className="step">3 · Pick a time</p>
              <div className="pills">
                {timesFor(city.availability, form.date).map((t) => (
                  <button
                    type="button"
                    key={t}
                    className={`pill ${form.time === t ? 'is-active' : ''}`}
                    onClick={() => setForm({ ...form, time: t })}
                  >
                    {t}
                  </button>
                ))}
              </div>
            </>
          )}
        </div>

        <div className="book__col">
          <p className="step">4 · Your details</p>
          <label>
            Tour
            <select value={form.tour} onChange={set('tour')}>
              {tourTypes.map((t) => <option key={t.id} value={t.id}>{t.name} · {t.duration}</option>)}
            </select>
          </label>
          <label>
            Guests
            <select value={form.guests} onChange={set('guests')}>
              {Array.from({ length: booking.maxGuests }, (_, i) => i + 1).map((n) => (
                <option key={n} value={n}>{n} {n === 1 ? 'person' : 'people'}</option>
              ))}
            </select>
          </label>
          <label>
            Name
            <input required value={form.name} onChange={set('name')} autoComplete="name" />
          </label>
          <label>
            Email
            <input required type="email" value={form.email} onChange={set('email')} autoComplete="email" />
          </label>
          <label>
            Phone / WhatsApp <span className="optional">(optional)</span>
            <input type="tel" value={form.phone} onChange={set('phone')} autoComplete="tel" />
          </label>
          <label>
            Anything I should know? <span className="optional">(optional)</span>
            <textarea rows="3" value={form.message} onChange={set('message')} placeholder="Interests, pace, special occasions…" />
          </label>

          <div className="summary">
            <p><strong>{city.name}</strong> · {tour.name}</p>
            <p>{form.date ? formatDate(fromKey(form.date)) : 'Select a date'}{form.time && ` · ${form.time}`}</p>
            <p>{form.guests} {Number(form.guests) === 1 ? 'guest' : 'guests'} · {tour.price}</p>
          </div>

          <button className="btn btn--dark btn--full" disabled={!ready || status === 'sending'}>
            {status === 'sending' ? 'Sending…' : 'Request booking'}
          </button>
          {status === 'error' && <p className="error">Something went wrong. Please email me at {profile.email}.</p>}
          <p className="note">No payment now. I’ll confirm availability and details by email.</p>
        </div>
      </form>
    </section>
  );
}
