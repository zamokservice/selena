import { cities } from '../data/site.js';
import { nextAvailable } from '../availability.js';

export default function Cities({ onBook }) {
  return (
    <section className="section section--grey" id="cities">
      <div className="section__head">
        <p className="eyebrow">Where we can go</p>
        <h2 className="title">Available cities</h2>
      </div>
      <div className="cards">
        {cities.map((c) => {
          const next = nextAvailable(c.availability);
          return (
            <article className="card" key={c.id}>
              <div
                className="card__image"
                style={c.image ? { backgroundImage: `url(${c.image})` } : { background: c.gradient }}
              >
                {!c.image && <span className="card__placeholder">{c.name}</span>}
              </div>
              <div className="card__body">
                <p className="eyebrow">{c.flag} {c.country}</p>
                <h3 className="card__title">{c.name}</h3>
                <p>{c.description}</p>
                <ul className="tags">
                  {c.highlights.map((h) => <li key={h}>{h}</li>)}
                </ul>
                <p className="card__next">
                  {next
                    ? `Next free date: ${next.toLocaleDateString('en-GB', { day: 'numeric', month: 'short' })}`
                    : 'No dates open right now'}
                </p>
                <button className="btn btn--dark btn--full" onClick={() => onBook(c.id)}>
                  Book in {c.name}
                </button>
              </div>
            </article>
          );
        })}
      </div>
    </section>
  );
}
