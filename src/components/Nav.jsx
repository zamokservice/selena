import { useState } from 'react';
import { profile } from '../data/site.js';

const links = [
  ['About', '#about'],
  ['Tours', '#tours'],
  ['Cities', '#cities'],
  ['Guides', '#guides'],
  ['Reviews', '#reviews'],
];

export default function Nav() {
  const [open, setOpen] = useState(false);
  return (
    <header className="nav">
      <a href="#top" className="nav__logo">{profile.name}</a>
      <button className="nav__toggle" aria-label="Menu" aria-expanded={open} onClick={() => setOpen(!open)}>
        <span /><span />
      </button>
      <nav className={`nav__links ${open ? 'is-open' : ''}`} onClick={() => setOpen(false)}>
        {links.map(([label, href]) => (
          <a key={href} href={href}>{label}</a>
        ))}
        <a href="#book" className="btn btn--dark btn--small">Book a tour</a>
      </nav>
    </header>
  );
}
