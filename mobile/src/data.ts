import type { IconName } from './icons';
import type { PhotoSlug } from './photos';

export type CityKey = 'mk' | 'cs' | 'ag' | 'tg' | 'es';
export type CatKey = 'bch' | 'med' | 'nat' | 'din' | 'nig' | 'get' | 'adv' | 'wel';
export type Group = 'solo' | 'couple' | 'family' | 'friends';
export type SummerKey = 'beach' | 'cool' | 'road' | 'budget';
export type SortKey = 'rec' | 'pr' | 'rt';

export type City = { name: string; photo: PhotoSlug };

export const CITY: Record<CityKey, City> = {
  mk: { name: 'Marrakech', photo: 'city-marrakech' },
  cs: { name: 'Casablanca', photo: 'city-casablanca' },
  ag: { name: 'Agadir', photo: 'city-agadir' },
  tg: { name: 'Tangier', photo: 'city-tangier' },
  es: { name: 'Essaouira', photo: 'city-essaouira' },
};

export const CITY_KEYS = Object.keys(CITY) as CityKey[];

export const CAT: Record<CatKey, { name: string; icon: IconName }> = {
  bch: { name: 'Beaches', icon: 'beach' },
  med: { name: 'Medinas', icon: 'medina' },
  nat: { name: 'Nature', icon: 'nature' },
  din: { name: 'Dining', icon: 'dining' },
  nig: { name: 'Nightlife', icon: 'night' },
  get: { name: 'Getaways', icon: 'bag' },
  adv: { name: 'Adventure', icon: 'adv' },
  wel: { name: 'Wellness', icon: 'wel' },
};

export const CAT_KEYS = Object.keys(CAT) as CatKey[];

export const SUM: Record<SummerKey, string> = {
  beach: 'Top beaches & watersports',
  cool: 'Cool escapes',
  road: 'Road trips & sunset spots',
  budget: 'Budget-friendly outdoors',
};

export const KW: Record<CatKey, string> = {
  bch: 'beach beaches surf kite swim sea',
  med: 'medina souk mosque palace culture',
  nat: 'nature hike valley waterfall mountain',
  din: 'food eat dinner lunch restaurant tea',
  nig: 'night nightlife party club lounge bar',
  get: 'getaway stay riad hotel resort',
  adv: 'quad adventure desert',
  wel: 'spa hammam relax wellness',
};

export const GROUPS: Group[] = ['solo', 'couple', 'family', 'friends'];
export const SLOTS = ['09:00', '11:30', '13:00', '15:30', '18:30', '20:30'];

export type Activity = {
  id: number;
  n: string;
  c: CityKey;
  k: CatKey;
  d: string;
  s: string;
  r: number;
  img: PhotoSlug;
  g: string;
  f: string;
  m: SummerKey | '';
  x: string;
  o: [string, number][];
  p: number;
};

type Raw = Omit<Activity, 'p' | 'o'> & { o: [string, number][] };

const RAW: Raw[] = [
  {
    id: 1, n: 'Bahia Palace & Souk Walk', c: 'mk', k: 'med', d: '3h', s: 'Mar–May, Sep–Nov', r: 4.7,
    img: 'bahia', g: 'solo couple family', f: 'wt', m: '',
    x: 'Painted ceilings at Bahia, then a guided wander through the spice souks.',
    o: [['GetYourGuide', 220], ['Viator', 245], ['TripAdvisor', 210]],
  },
  {
    id: 2, n: 'Sunset Quad Biking, Palmeraie', c: 'mk', k: 'adv', d: '2.5h', s: 'Year-round', r: 4.6,
    img: 'quad', g: 'friends couple', f: 't', m: 'road',
    x: 'Dust, dunes and a golden-hour finish among the palms.',
    o: [['GetYourGuide', 420], ['Viator', 450], ['Airbnb Experiences', 399]],
  },
  {
    id: 3, n: 'Riad Yasmine Rooftop Stay', c: 'mk', k: 'get', d: '2 nights', s: 'Year-round', r: 4.8,
    img: 'riad', g: 'couple family', f: 'wh', m: '',
    x: 'A hidden courtyard riad with rooftop breakfast.',
    o: [['Booking.com', 820], ['Airbnb', 760], ['Agoda', 845]],
  },
  {
    id: 4, n: 'Ourika Valley Waterfalls', c: 'mk', k: 'nat', d: '8h', s: 'May–Sep', r: 4.6,
    img: 'ourika', g: 'family friends', f: 'h', m: 'cool',
    x: 'Escape the heat: Atlas villages, cascades and tagine by the river.',
    o: [['GetYourGuide', 300], ['Viator', 320], ['TripAdvisor', 290]],
  },
  {
    id: 5, n: 'Ain Diab Beach Club Day', c: 'cs', k: 'bch', d: '4h', s: 'Jun–Sep', r: 4.4,
    img: 'ain-diab', g: 'friends couple', f: 't', m: 'beach',
    x: 'Sunbeds, sea breeze and DJ sets on the Corniche.',
    o: [['GetYourGuide', 280], ['Viator', 300], ['TripAdvisor', 265]],
  },
  {
    id: 6, n: 'Hassan II Mosque Visit', c: 'cs', k: 'med', d: '1.5h', s: 'Year-round', r: 4.8,
    img: 'hassan', g: 'solo couple family', f: '', m: '',
    x: 'Step inside one of the world’s largest mosques, right on the Atlantic.',
    o: [['GetYourGuide', 140], ['Viator', 150], ['TripAdvisor', 130]],
  },
  {
    id: 7, n: 'Dinner & Jazz, Old Medina', c: 'cs', k: 'din', d: '3h', s: 'Year-round', r: 4.5,
    img: 'dining', g: 'couple friends', f: 't', m: '',
    x: 'Candlelit courtyard dining with live piano and jazz.',
    o: [['TripAdvisor', 480], ['GetYourGuide', 450]],
  },
  {
    id: 8, n: 'Rooftop Sunset Lounge Night', c: 'cs', k: 'nig', d: '4h', s: 'Year-round', r: 4.3,
    img: 'rooftop', g: 'friends couple', f: '', m: 'road',
    x: 'Cocktails with a skyline view, then late sets till midnight.',
    o: [['Viator', 380], ['GetYourGuide', 400]],
  },
  {
    id: 9, n: 'Paradise Valley Hike & Swim', c: 'ag', k: 'nat', d: '6h', s: 'Apr–Oct', r: 4.7,
    img: 'paradise', g: 'family friends', f: 'h', m: 'cool',
    x: 'Natural rock pools and palm groves a short drive from the coast.',
    o: [['GetYourGuide', 260], ['Viator', 290], ['TripAdvisor', 250]],
  },
  {
    id: 10, n: 'Taghazout Surf Lesson', c: 'ag', k: 'bch', d: '3h', s: 'Year-round', r: 4.8,
    img: 'surf', g: 'solo friends couple', f: 't', m: 'beach',
    x: 'Beginner-friendly waves, board and wetsuit included.',
    o: [['GetYourGuide', 350], ['Viator', 380], ['Airbnb Experiences', 330]],
  },
  {
    id: 11, n: 'Beachfront Resort Weekend', c: 'ag', k: 'get', d: '2 nights', s: 'Year-round', r: 4.5,
    img: 'agadir', g: 'family couple', f: 'w', m: 'beach',
    x: 'Pool, promenade and sea views.',
    o: [['Booking.com', 950], ['Agoda', 990], ['Expedia', 1020]],
  },
  {
    id: 12, n: 'Cap Spartel & Kasbah Day', c: 'tg', k: 'med', d: '4h', s: 'Apr–Jun', r: 4.6,
    img: 'cap', g: 'solo couple family', f: 'wh', m: 'road',
    x: 'Where the Atlantic meets the Mediterranean, plus the old kasbah.',
    o: [['GetYourGuide', 200], ['Viator', 230], ['TripAdvisor', 190]],
  },
  {
    id: 13, n: 'Café Hafa Sunset Tea', c: 'tg', k: 'din', d: '1.5h', s: 'Year-round', r: 4.5,
    img: 'hafa', g: 'solo couple friends', f: 'h', m: 'budget',
    x: 'Mint tea on cliffside terraces facing Spain.',
    o: [['Google Maps', 30], ['TripAdvisor', 45]],
  },
  {
    id: 14, n: 'Essaouira Kitesurf Session', c: 'es', k: 'bch', d: '3h', s: 'Apr–Sep', r: 4.7,
    img: 'kite', g: 'solo friends', f: 't', m: 'beach',
    x: 'Steady trade winds make this a world-famous spot.',
    o: [['GetYourGuide', 400], ['Viator', 430], ['Airbnb Experiences', 380]],
  },
  {
    id: 15, n: 'Port Fish Grill & Ramparts', c: 'es', k: 'din', d: '2h', s: 'Year-round', r: 4.8,
    img: 'port', g: 'couple family', f: 'h', m: 'budget',
    x: 'Pick your catch at the harbour, grilled on the spot.',
    o: [['TripAdvisor', 120], ['GetYourGuide', 150]],
  },
  {
    id: 16, n: 'Hammam & Spa Ritual', c: 'mk', k: 'wel', d: '2h', s: 'Year-round', r: 4.7,
    img: 'hammam', g: 'solo couple', f: 'w', m: '',
    x: 'Black soap, steam and argan oil in a tiled traditional hammam.',
    o: [['GetYourGuide', 350], ['Viator', 380], ['Booking.com', 330]],
  },
];

export const ACTIVITIES: Activity[] = RAW.map((a) => {
  const o = [...a.o].sort((p, q) => p[1] - q[1]);
  return { ...a, o, p: o[0][1] };
});

export const byId = (id: number | string) =>
  ACTIVITIES.find((a) => a.id === Number(id));

// Photo credits: [slug, author, license, file title]
export const PHOTOS_CREDITS: [PhotoSlug, string, string, string][] = [
  ['bahia', 'Val Traveler', 'CC BY-SA 4.0', 'Bahia Palace large court.jpg'],
  ['quad', 'Miapaterson', 'CC BY-SA 4.0', 'Demi journée Balade Quad à la Palmeraie de Marrakech.jpg'],
  ['riad', 'Khadija31', 'CC BY-SA 4.0', 'Ein Aufenthalt in Riad in Marrakesch.jpg'],
  ['ourika', 'Anton Zelenov', 'CC BY-SA 3.0', 'Ourika river.jpg'],
  ['ain-diab', 'Patrick Nouhailler', 'CC BY-SA 3.0', 'Boulevard de la Corniche, Dar-el-Beida, Morocco - panoramio (18).jpg'],
  ['hassan', "Milamber's portfolio", 'CC BY 2.0', 'Sunshine on mosque Hassan II in Casablanca, Morocco - Flickr - Milamber\'s portfolio.jpg'],
  ['dining', 'Francesc Fort', 'CC BY-SA 4.0', 'Restaurant Balansiya - interior.jpg'],
  ['rooftop', 'Marrakechriads', 'CC BY-SA 3.0', 'Riad Cinnamon roof terrace at night.jpg'],
  ['paradise', 'Younes GOUSSYRA', 'CC BY-SA 4.0', 'Paradise valley Souss Idaoutanane.jpg'],
  ['surf', 'Hassan Ingram', 'CC BY-SA 3.0', 'Taghazout Surf.jpg'],
  ['agadir', 'Ideophagous', 'CC0', "Plage d'Agadir - from Dunes d'Or hotel 1.jpg"],
  ['cap', 'Ahmed.magdy', 'CC BY-SA 4.0', 'Phare Cap Spartel ,Tangier lighthouse.jpg'],
  ['hafa', 'Ideophagous', 'CC BY-SA 4.0', 'Café Hafa, Tangier (48169).jpg'],
  ['kite', 'Nomadz', 'CC BY-SA 3.0', 'Kitesurf-Dakhla-Morocco (3).JPG'],
  ['port', 'DimiTalen', 'CC0', 'Fishing boats in the port of Essaouira, 2008.jpg'],
  ['hammam', 'Sailko', 'CC BY-SA 3.0', 'Turkish Bath, interior 01.JPG'],
  ['hero', 'Merzougaloisirs', 'CC BY-SA 4.0', 'Cavalier de chameaux au passage dans une dune de sable au Maroc.jpg'],
  ['city-marrakech', 'Lionel Leo', 'CC BY-SA 3.0', 'Bahia Palace Marrakech Front Courtyard 2009 LL.JPG'],
  ['city-casablanca', 'Walaadari', 'CC BY-SA 4.0', 'Maroc, Mosquée Hassan 2, Grand Casablanca 2.jpg'],
  ['city-agadir', 'Camping Aourir', 'CC BY 2.0', 'Pictures from and around Agadir (33392674005).png'],
  ['city-tangier', 'Diego Delso', 'CC BY-SA 4.0', 'Faro del cabo Espartel, Marruecos, 2015-12-11, DD 02.JPG'],
  ['city-essaouira', 'Alex Proimos', 'CC BY 2.0', 'At the Beach in Essaouira (4263501838).jpg'],
];

export const CREDITS: Partial<Record<PhotoSlug, { a: string; l: string; t: string }>> =
  Object.fromEntries(PHOTOS_CREDITS.map((p) => [p[0], { a: p[1], l: p[2], t: p[3] }]));

export type Filters = {
  city: CityKey | 'all';
  cat: CatKey | 'all';
  grp: Group | 'all';
  bud: 0 | 1 | 2 | 3;
  f: '' | 'w' | 'h';
  sort: SortKey;
  q: string;
  t: string;
};

export const DEFAULT_FILTERS: Filters = {
  city: 'all',
  cat: 'all',
  grp: 'all',
  bud: 0,
  f: '',
  sort: 'rec',
  q: '',
  t: '',
};

export const cap = (s: string) => s[0].toUpperCase() + s.slice(1);

export const unit = (x: Activity) => (x.k === 'get' ? '/ night' : '/ person');

export function listActivities(f: Filters, summer: boolean): Activity[] {
  const terms = f.t.toLowerCase().split(/\W+/).filter((w) => w.length > 2);
  const r = ACTIVITIES.filter(
    (x) =>
      (f.city === 'all' || x.c === f.city) &&
      (f.cat === 'all' || x.k === f.cat) &&
      (f.grp === 'all' || x.g.includes(f.grp)) &&
      (!f.bud || (f.bud === 1 ? x.p < 200 : f.bud === 2 ? x.p < 500 : x.p >= 500)) &&
      (!summer || !!x.m) &&
      (!f.f || x.f.includes(f.f)) &&
      (!terms.length ||
        terms.some((w) =>
          (x.n + ' ' + x.x + ' ' + CITY[x.c].name).toLowerCase().includes(w),
        )),
  );
  if (f.sort === 'pr') r.sort((a, b) => a.p - b.p);
  else if (f.sort === 'rt') r.sort((a, b) => b.r - a.r || a.p - b.p);
  return r;
}

// Turns a search sentence into filters, like the web version.
export function searchFilters(raw: string): { filters: Filters; summer: boolean } {
  const v = raw.trim();
  const f: Filters = { ...DEFAULT_FILTERS, q: v };
  let summer = false;
  if (!v) return { filters: f, summer };
  const w = v.toLowerCase().split(/\W+/);
  let hit = false;
  for (const c of CITY_KEYS) {
    if (w.includes(CITY[c].name.toLowerCase())) {
      f.city = c;
      hit = true;
    }
  }
  for (const k of CAT_KEYS) {
    if (KW[k].split(' ').some((a) => w.includes(a))) {
      f.cat = k;
      hit = true;
    }
  }
  for (const g of GROUPS) {
    if (w.includes(g) || w.includes(g + 's')) {
      f.grp = g;
      hit = true;
    }
  }
  if (w.some((a) => /^(cheap|budget|affordable)$/.test(a))) {
    f.bud = 1;
    hit = true;
  }
  if (w.includes('summer')) {
    summer = true;
    hit = true;
  }
  if (w.includes('weekend')) {
    f.f = 'w';
    hit = true;
  }
  if (w.some((a) => /^(hidden|gem|gems|secret)$/.test(a))) {
    f.f = 'h';
    hit = true;
  }
  if (!hit) f.t = v;
  return { filters: f, summer };
}
