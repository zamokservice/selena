import { profile } from '../data/site.js';

export default function Footer() {
  return (
    <footer className="footer">
      <p className="footer__name">{profile.name}</p>
      <p>{profile.tagline}</p>
      <p>
        <a href={`mailto:${profile.email}`}>{profile.email}</a>
        {' · '}
        <a href={profile.instagram} target="_blank" rel="noreferrer">Instagram</a>
      </p>
      <p className="footer__small">© {new Date().getFullYear()} {profile.name}</p>
    </footer>
  );
}
