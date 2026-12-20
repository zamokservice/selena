import { useEffect, useState } from 'react';
import { heroSlides, profile } from '../data/site.js';

const INTERVAL = 5000;

export default function Hero() {
  const [index, setIndex] = useState(0);
  const [paused, setPaused] = useState(false);

  useEffect(() => {
    // Keep still for visitors who prefer reduced motion
    if (paused || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const id = setInterval(() => setIndex((i) => (i + 1) % heroSlides.length), INTERVAL);
    return () => clearInterval(id);
  }, [paused]);

  return (
    <section className="hero" id="top">
      <div className="hero__slides" aria-hidden="true">
        {heroSlides.map((s, i) => (
          <img
            key={s.src}
            src={s.src}
            alt=""
            className={`hero__slide ${i === index ? 'is-active' : ''}`}
            fetchPriority={i === 0 ? 'high' : 'low'}
          />
        ))}
      </div>
      <div className="hero__shade" />

      <div className="hero__text">
        <p className="eyebrow eyebrow--light">{profile.tagline}</p>
        <h1 className="hero__title">Discover Berlin<br />like a local</h1>
        <p className="hero__sub">Private tours with {profile.name} · Berlin · Prague · Budapest</p>
        <div className="hero__actions">
          <a href="#book" className="btn btn--light">Book a private tour</a>
          <a href="#guides" className="btn btn--outline-light">Get the guides</a>
        </div>
      </div>

      <div className="hero__footer">
        <p className="hero__caption">{heroSlides[index].caption}</p>
        <div className="hero__dots">
          {heroSlides.map((s, i) => (
            <button
              key={s.src}
              className={i === index ? 'is-active' : ''}
              aria-label={`Show ${s.caption}`}
              onClick={() => { setIndex(i); setPaused(true); }}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
