import { profile } from '../data/site.js';

export default function About() {
  return (
    <section className="section about" id="about">
      <div className="about__image">
        <img src={profile.aboutImage} alt="Portrait of Selena" loading="lazy" />
      </div>
      <div className="about__text">
        <h2 className="about__hello">Hi, I’m {profile.name}</h2>
        <p className="lead">{profile.intro}</p>
        <ul className="checklist">
          {profile.bio.map((line) => <li key={line}>{line}</li>)}
        </ul>
        <div className="languages">
          <p className="languages__label">Tours in</p>
          <p className="languages__list">{profile.languages.join(' · ')}</p>
        </div>
        <a className="insta" href={profile.instagram} target="_blank" rel="noreferrer">
          <svg viewBox="0 0 24 24" width="22" height="22" aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="1.5">
            <rect x="3" y="3" width="18" height="18" rx="5" />
            <circle cx="12" cy="12" r="4.2" />
            <circle cx="17.3" cy="6.7" r="1" fill="currentColor" stroke="none" />
          </svg>
          <span>
            <span className="insta__label">Follow on Instagram</span>
            <span className="insta__handle">{profile.handle}</span>
          </span>
        </a>
      </div>
    </section>
  );
}
