import { useEffect, useState } from 'react';
import { gallery, profile } from '../data/site.js';

export default function Gallery() {
  const [active, setActive] = useState(null);

  useEffect(() => {
    if (active === null) return;
    const onKey = (e) => {
      if (e.key === 'Escape') setActive(null);
      if (e.key === 'ArrowRight') setActive((i) => (i + 1) % gallery.length);
      if (e.key === 'ArrowLeft') setActive((i) => (i - 1 + gallery.length) % gallery.length);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [active]);

  return (
    <section className="section" id="gallery">
      <div className="section__head">
        <p className="eyebrow">Moments from my tours</p>
        <h2 className="title">Berlin through my lens</h2>
      </div>
      <div className="gallery">
        {gallery.map((img, i) => (
          <button className="gallery__item" key={img.src} onClick={() => setActive(i)}>
            <img src={img.src} alt={img.alt} loading="lazy" />
          </button>
        ))}
      </div>
      <p className="center">
        <a className="link" href={profile.instagram} target="_blank" rel="noreferrer">More on Instagram {profile.handle}</a>
      </p>

      {active !== null && (
        <div className="lightbox" onClick={() => setActive(null)} role="dialog" aria-modal="true">
          <img src={gallery[active].src} alt={gallery[active].alt} />
          <button className="lightbox__close" aria-label="Close">×</button>
        </div>
      )}
    </section>
  );
}
