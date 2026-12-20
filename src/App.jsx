import { useState } from 'react';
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
import { cities } from './data/site.js';

export default function App() {
  const [cityId, setCityId] = useState(cities[0].id);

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
        <Cities onBook={bookCity} />
        <Booking cityId={cityId} onCityChange={setCityId} />
        <Guides />
        <Reviews />
      </main>
      <Footer />
    </>
  );
}
