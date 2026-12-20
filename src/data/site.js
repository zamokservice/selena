// ─────────────────────────────────────────────────────────────
//  All editable content for the site lives in this one file.
//  Change text, dates, links and photos here — no need to touch
//  the components.
// ─────────────────────────────────────────────────────────────

export const profile = {
  name: 'Selena',
  handle: '@selena_explorewithme',
  instagram: 'https://www.instagram.com/selena_explorewithme/',
  email: 'selenainberlin@gmail.com',
  tagline: 'Private Tours & Local Tips',
  // From the Instagram bio
  bio: [
    'Berlin Private Tours & Local Tips',
    'UGC Creator & Model',
    'My 40-page Berlin Guide',
  ],
  intro:
    'Hi, I’m Selena — a Berlin local, content creator and photographer. I show travellers the city the way I live it: the landmarks, yes, but also the cafés, rooftops and hidden corners you would never find on your own.',
  languages: ['English', 'German', 'Ukrainian', 'Russian'],
  aboutImage: '/images/portrait.jpg',
};

// Full-screen city slideshow at the top of the page (changes every few seconds)
export const heroSlides = [
  { src: '/images/city/tv-tower-dusk.jpg', caption: 'Fernsehturm at dusk' },
  { src: '/images/city/brandenburg-night.jpg', caption: 'Brandenburg Gate by night' },
  { src: '/images/city/reichstag.jpg', caption: 'Reichstag' },
  { src: '/images/city/oberbaum-bridge-day.jpg', caption: 'Oberbaum Bridge' },
  { src: '/images/city/charlottenburg-palace.jpg', caption: 'Charlottenburg Palace' },
  { src: '/images/city/spree-sunset.jpg', caption: 'Sunset on the Spree' },
  { src: '/images/city/rooftop-city.jpg', caption: 'Rooftop over City West' },
];

// The row of places right below the top section
export const places = [
  { src: '/images/city/brandenburg-night.jpg', name: 'Brandenburg Gate' },
  { src: '/images/city/charlottenburg-statue.jpg', name: 'Charlottenburg' },
  { src: '/images/city/tv-tower-skyline.jpg', name: 'Alexanderplatz' },
  { src: '/images/city/philharmonie.jpg', name: 'Philharmonie' },
  { src: '/images/city/oberbaum-bridge-day.jpg', name: 'Kreuzberg' },
];

// Photo gallery (files in /public/images)
export const gallery = [
  { src: '/images/city/tv-tower-night.jpg', alt: 'TV Tower at night' },
  { src: '/images/city/palace-ceiling.jpg', alt: 'Painted ceiling in Charlottenburg Palace' },
  { src: '/images/city/rooftop-cocktail.jpg', alt: 'Cocktail on a rooftop bar' },
  { src: '/images/city/spree-sunset.jpg', alt: 'Sunset over the Spree' },
  { src: '/images/city/technik-museum.jpg', alt: 'Vintage plane in the Technikmuseum' },
  { src: '/images/brandenburg-gate.jpg', alt: 'Selena at the Brandenburg Gate' },
  { src: '/images/city/cocktail-bar.jpg', alt: 'Cocktail bar in Berlin' },
  { src: '/images/city/museum-globes.jpg', alt: 'Historic globes in a Berlin museum' },
  { src: '/images/city/rooftop-lounge.jpg', alt: 'Rooftop lounge at sunset' },
  { src: '/images/berliner-dom.jpg', alt: 'Berliner Dom' },
  { src: '/images/city/palace-ceiling-2.jpg', alt: 'Baroque ceiling fresco' },
  { src: '/images/city/schnitzel.jpg', alt: 'Schnitzel in a traditional restaurant' },
];

// What a private tour includes (shown in the "Private tours" section)
export const tourFeatures = [
  { title: 'Just you & your people', text: 'Private, never a crowd. Couples, friends, families or solo travellers.' },
  { title: 'Built around you', text: 'History, food, nightlife, photo spots, shopping — we plan the route together.' },
  { title: 'Photos included', text: 'I’m a photographer, so you go home with beautiful pictures of your trip.' },
  { title: 'Local tips', text: 'Where to eat, what to skip and the places only locals know.' },
];

// Tour formats offered in the booking form
export const tourTypes = [
  { id: 'classic', name: 'Classic city walk', duration: '3 hours', price: 'Price on request' },
  { id: 'photo', name: 'Photo walk', duration: '2 hours', price: 'Price on request' },
  { id: 'food', name: 'Food & café tour', duration: '3 hours', price: 'Price on request' },
  { id: 'custom', name: 'Custom day', duration: 'up to 6 hours', price: 'Price on request' },
];

// ─── Cities & availability ───────────────────────────────────
//  Each city has its own availability:
//   • weekdays: days that are bookable every week
//               (0 = Sunday, 1 = Monday … 6 = Saturday)
//   • dates:    extra single dates that are bookable ('YYYY-MM-DD')
//   • blocked:  dates that are NOT bookable even if their weekday is
//   • from / until: the booking window ('YYYY-MM-DD'); leave from
//               empty to start today
//   • times:    time slots offered on each bookable day
//  Set weekdays: [] and list only `dates` if you prefer to pick days by hand.
export const cities = [
  {
    id: 'berlin',
    name: 'Berlin',
    country: 'Germany',
    flag: '🇩🇪',
    image: '/images/city/brandenburg-night.jpg',
    description:
      'My home city. Brandenburg Gate, Museum Island and the Wall — plus the Spree-side cafés, rooftops and neighbourhoods tourists miss.',
    highlights: ['Brandenburg Gate', 'Museum Island', 'East Side Gallery', 'Kreuzberg'],
    availability: {
      weekdays: [5, 6, 0], // Fri, Sat, Sun
      dates: [],
      blocked: ['2026-12-24', '2026-12-25', '2026-12-31', '2027-01-01'],
      from: '',
      until: '2027-06-30',
      times: ['10:00', '14:00', '17:00'],
    },
  },
  {
    id: 'prague',
    name: 'Prague',
    country: 'Czech Republic',
    flag: '🇨🇿',
    image: '', // add a photo in /public/images and put its path here
    gradient: 'linear-gradient(160deg, #c9b8a6 0%, #8c7a6b 100%)',
    description:
      'The city of a hundred spires: Old Town Square, Charles Bridge and Prague Castle, with the cosiest cafés in between.',
    highlights: ['Charles Bridge', 'Old Town Square', 'Prague Castle', 'Malá Strana'],
    availability: {
      weekdays: [],
      dates: ['2027-01-16', '2027-01-17', '2027-02-13', '2027-02-14'],
      blocked: [],
      from: '',
      until: '2027-06-30',
      times: ['10:00', '14:00'],
    },
  },
  {
    id: 'budapest',
    name: 'Budapest',
    country: 'Hungary',
    flag: '🇭🇺',
    image: '',
    gradient: 'linear-gradient(160deg, #b9c2c9 0%, #6f7d88 100%)',
    description:
      'Grand cafés, thermal baths and the Danube at sunset — from Buda Castle to the Parliament and the ruin bars.',
    highlights: ['Parliament', 'Buda Castle', 'Thermal baths', 'New York Café'],
    availability: {
      weekdays: [],
      dates: ['2027-03-06', '2027-03-07', '2027-03-08'],
      blocked: [],
      from: '',
      until: '2027-06-30',
      times: ['10:00', '15:00'],
    },
  },
];

// ─── Guides (PDF) ────────────────────────────────────────────
//  `buyUrl` is the external payment / download page (already set up).
//  Set `buyUrl: ''` to show the guide as "Coming soon".
export const guides = [
  {
    id: 'berlin-guide',
    city: 'Berlin',
    title: 'The Berlin Guide',
    pages: 40,
    price: '', // optional, e.g. '€19'
    description:
      'My personal 40-page guide: where to eat, drink, stay and take photos, hidden spots and itineraries for 1–3 days.',
    image: '/images/city/tv-tower-skyline.jpg',
    buyUrl: 'https://web.tribute.tg/p/IgK',
  },
  {
    id: 'prague-guide',
    city: 'Prague',
    title: 'The Prague Guide',
    pages: null,
    price: '',
    description: 'Cafés, viewpoints and a walkable itinerary for a perfect weekend in Prague.',
    image: '',
    gradient: 'linear-gradient(160deg, #c9b8a6 0%, #8c7a6b 100%)',
    buyUrl: '',
  },
  {
    id: 'budapest-guide',
    city: 'Budapest',
    title: 'The Budapest Guide',
    pages: null,
    price: '',
    description: 'Thermal baths, grand cafés, ruin bars and the best sunset spots along the Danube.',
    image: '',
    gradient: 'linear-gradient(160deg, #b9c2c9 0%, #6f7d88 100%)',
    buyUrl: '',
  },
];

// ─── Guest feedback ──────────────────────────────────────────
//  Review screenshots in /public/images/feedback, shown at the end of the page.
export const reviews = [
  'Mukesh', 'Kareem', 'Alexander', 'Tom', 'Cody', 'David', 'Eric', 'James',
  'Geir', 'Aki', 'Tomas', 'Alessio', 'Jerry', 'Sean', 'Bryan', 'Stefan',
].map((name, i) => ({
  src: `/images/feedback/review-${String(i + 1).padStart(2, '0')}.jpg`,
  alt: `5-star review from ${name}`,
}));

// ─── Booking requests ────────────────────────────────────────
//  With no endpoint, "Request booking" opens the visitor's email app
//  with a pre-filled message to profile.email.
//  To receive requests without email, create a free form at
//  formspree.io (or similar) and paste its endpoint here, e.g.
//  'https://formspree.io/f/xxxxxxx'. The form is POSTed as JSON.
export const booking = {
  endpoint: '',
  maxGuests: 10,
};
