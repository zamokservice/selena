import { guides } from '../data/site.js';

export default function Guides() {
  return (
    <section className="section" id="guides">
      <div className="section__head">
        <p className="eyebrow">Travel on your own</p>
        <h2 className="title">City guides</h2>
        <p className="lead center">
          My favourite places, written down. Buy once, download the PDF and keep it on your phone.
        </p>
      </div>
      <div className="cards">
        {guides.map((g) => (
          <article className="card guide" key={g.id}>
            <div
              className="card__image guide__cover"
              style={g.image ? { backgroundImage: `url(${g.image})` } : { background: g.gradient }}
            >
              <div className="guide__label">
                <span>PDF guide</span>
                <strong>{g.city}</strong>
              </div>
            </div>
            <div className="card__body">
              <h3 className="card__title">{g.title}</h3>
              <p className="guide__meta">
                {[g.pages && `${g.pages} pages`, 'PDF', g.price].filter(Boolean).join(' · ')}
              </p>
              <p>{g.description}</p>
              {g.buyUrl ? (
                <a className="btn btn--dark btn--full" href={g.buyUrl} target="_blank" rel="noreferrer">
                  Buy & download
                </a>
              ) : (
                <span className="btn btn--disabled btn--full">Coming soon</span>
              )}
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
