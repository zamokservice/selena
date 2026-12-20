import { useEffect, useState } from 'react';
import { reviews } from '../data/site.js';

export default function Reviews() {
  const [active, setActive] = useState(null);

  useEffect(() => {
    if (active === null) return;
    const onKey = (e) => e.key === 'Escape' && setActive(null);
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [active]);

  return (
    <section className="section section--grey" id="reviews">
      <div className="section__head">
        <p className="eyebrow">Guest feedback</p>
        <h2 className="title">What guests say</h2>
        <p className="rating">
          <span className="rating__stars" aria-hidden="true">★★★★★</span>
          5.0 from {reviews.length} reviews
        </p>
      </div>
      <div className="reviews">
        {reviews.map((r, i) => (
          <button className="review" key={r.src} onClick={() => setActive(i)}>
            <img src={r.src} alt={r.alt} loading="lazy" />
          </button>
        ))}
      </div>

      {active !== null && (
        <div className="lightbox lightbox--light" onClick={() => setActive(null)} role="dialog" aria-modal="true">
          <img src={reviews[active].src} alt={reviews[active].alt} />
          <button className="lightbox__close" aria-label="Close">×</button>
        </div>
      )}
    </section>
  );
}
