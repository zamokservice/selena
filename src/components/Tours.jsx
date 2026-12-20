import { tourFeatures, tourTypes } from '../data/site.js';

export default function Tours() {
  return (
    <section className="section section--grey" id="tours">
      <div className="section__head">
        <p className="eyebrow">What I offer</p>
        <h2 className="title">Private tours</h2>
        <p className="lead center">
          Explore the city with a local, at your own pace. Every tour is private and planned around what you love.
        </p>
      </div>
      <div className="features">
        {tourFeatures.map((f, i) => (
          <div className="feature" key={f.title}>
            <span className="feature__num">0{i + 1}</span>
            <h3>{f.title}</h3>
            <p>{f.text}</p>
          </div>
        ))}
      </div>
      <div className="formats">
        {tourTypes.map((t) => (
          <div className="format" key={t.id}>
            <h3>{t.name}</h3>
            <p>{t.duration}</p>
            <p className="format__price">{t.price}</p>
          </div>
        ))}
      </div>
    </section>
  );
}
