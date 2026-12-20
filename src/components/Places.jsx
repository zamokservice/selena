import { places } from '../data/site.js';

export default function Places() {
  return (
    <section className="places" aria-label="Places we can visit">
      {places.map((p) => (
        <figure className="place" key={p.name}>
          <img src={p.src} alt={p.name} loading="lazy" />
          <figcaption>{p.name}</figcaption>
        </figure>
      ))}
    </section>
  );
}
