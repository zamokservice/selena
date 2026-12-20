import { useEffect, useState } from 'react';
import Nav from './components/Nav.jsx';
import Hero from './components/Hero.jsx';
import Places from './components/Places.jsx';
import Reviews from './components/Reviews.jsx';
import About from './components/About.jsx';
import Tours from './components/Tours.jsx';
import Gallery from './components/Gallery.jsx';
import Cities from './components/Cities.jsx';
import Booking from './components/Booking.jsx';
import Guides from './components/Guides.jsx';
import Footer from './components/Footer.jsx';
import { cities as configCities } from './data/site.js';
import { calendarConfigured, loadCalendarSlots } from './googleCalendar.js';

// Cities with availability from Google Calendar when it is set up,
// otherwise (or if it fails to load) from site.js.
function useCities() {
  const [cities, setCities] = useState(configCities);
  const [loading, setLoading] = useState(calendarConfigured);

  useEffect(() => {
    if (!calendarConfigured) return;
    loadCalendarSlots(configCities)
      .then((slots) =>
        setCities(configCities.map((c) => ({ ...c, availability: { ...c.availability, slots: slots[c.id] } })))
      )
      .catch((err) => console.error('Could not load Google Calendar, using site.js dates.', err))
      .finally(() => setLoading(false));
  }, []);

  return { cities, loading };
}

export default function App() {
  const { cities, loading } = useCities();
  const [cityId, setCityId] = useState(configCities[0].id);

  const bookCity = (id) => {
    setCityId(id);
    document.getElementById('book')?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <>
      <Nav />
      <main>
        <Hero />
        <Places />
        <About />
        <Tours />
        <Gallery />
        <Cities cities={cities} onBook={bookCity} />
        <Booking cities={cities} loading={loading} cityId={cityId} onCityChange={setCityId} />
        <Guides />
        <Reviews />
      </main>
      <Footer />
    </>
  );
}
