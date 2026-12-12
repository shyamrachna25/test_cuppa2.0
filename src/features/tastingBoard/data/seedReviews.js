import { createRandom } from '../../../utils/random.js';
import { addDays, toISODate } from '../../../utils/format.js';
import { DEMO_ANCHOR_DATE, DEMO_USER } from '../../../data/constants.js';

export const ROAST_LEVELS = ['Light', 'Medium-light', 'Medium', 'Medium-dark', 'Dark'];
export const PROCESSES = ['Washed', 'Natural', 'Honey', 'Anaerobic', 'Wet-hulled'];

/* Fictional community members. */
const AUTHORS = [
  { id: 'user-mara', name: 'mara.k' },
  { id: 'user-theo', name: 'theo_brews' },
  { id: 'user-jun', name: 'jun.pourover' },
  { id: 'user-sam', name: 'sam.espresso' },
  { id: 'user-priya', name: 'priya.roasts' },
  { id: 'user-lena', name: 'lena.v' },
  { id: 'user-omar', name: 'omar.cups' },
  { id: 'user-ines', name: 'ines.filter' },
  { id: 'user-kofi', name: 'kofi.brews' },
  { id: 'user-hana', name: 'hana.drip' },
  { id: 'user-ravi', name: 'ravi.roast' },
  { id: 'user-elle', name: 'elle.aeropress' },
];

const COFFEES = [
  {
    coffee: 'Pink Bourbon',
    roaster: 'Copperline Roasters',
    origin: 'Colombia, Huila',
    process: 'Washed',
    roast: 'Light',
    notes: ['red apple', 'panela', 'hibiscus'],
  },
  {
    coffee: 'Banko Gotiti',
    roaster: 'Hearth & Kiln',
    origin: 'Ethiopia, Gedeb',
    process: 'Natural',
    roast: 'Light',
    notes: ['blueberry', 'jasmine', 'cacao'],
  },
  {
    coffee: 'Gatomboya AA',
    roaster: 'North Pier Coffee',
    origin: 'Kenya, Nyeri',
    process: 'Washed',
    roast: 'Medium-light',
    notes: ['blackcurrant', 'grapefruit', 'cane sugar'],
  },
  {
    coffee: 'Elida Catuai',
    roaster: 'Paper Moon Roasters',
    origin: 'Panama, Boquete',
    process: 'Natural',
    roast: 'Light',
    notes: ['papaya', 'bergamot', 'honey'],
  },
  {
    coffee: 'Fazenda Ambiental',
    roaster: 'Saltbox Roastery',
    origin: 'Brazil, Sul de Minas',
    process: 'Natural',
    roast: 'Medium-dark',
    notes: ['hazelnut', 'milk chocolate', 'malt'],
  },
  {
    coffee: 'Las Lajas Honey',
    roaster: 'Little Ember Coffee',
    origin: 'Costa Rica, Sarchí',
    process: 'Honey',
    roast: 'Medium',
    notes: ['apricot', 'brown sugar', 'vanilla'],
  },
  {
    coffee: 'El Injerto Bourbon',
    roaster: 'Juniper & Oak',
    origin: 'Guatemala, Huehuetenango',
    process: 'Washed',
    roast: 'Medium',
    notes: ['toffee', 'red grape', 'almond'],
  },
  {
    coffee: 'Kanzu Washed',
    roaster: 'Field Notes Coffee Co.',
    origin: 'Rwanda, Nyamasheke',
    process: 'Washed',
    roast: 'Medium-light',
    notes: ['raspberry', 'black tea', 'rose'],
  },
  {
    coffee: 'Gayo Mountain',
    roaster: 'Brightwater Roasting',
    origin: 'Indonesia, Sumatra Aceh',
    process: 'Wet-hulled',
    roast: 'Dark',
    notes: ['cedar', 'dark chocolate', 'molasses'],
  },
  {
    coffee: 'Long Miles Bukeye',
    roaster: 'Common Thread Coffee',
    origin: 'Burundi, Kayanza',
    process: 'Washed',
    roast: 'Light',
    notes: ['red berry', 'cola', 'lemon'],
  },
  {
    coffee: 'Café Femenino',
    roaster: 'Slow Tide Coffee',
    origin: 'Peru, Cajamarca',
    process: 'Washed',
    roast: 'Medium',
    notes: ['plum', 'cocoa', 'walnut'],
  },
  {
    coffee: 'Gesha Lot 12',
    roaster: 'Foxglove Roasting Co.',
    origin: 'Panama, Volcán',
    process: 'Washed',
    roast: 'Light',
    notes: ['jasmine', 'white peach', 'lime'],
  },
  {
    coffee: 'Finca El Puente',
    roaster: 'Copperline Roasters',
    origin: 'Honduras, Marcala',
    process: 'Honey',
    roast: 'Medium',
    notes: ['green apple', 'caramel', 'tangerine'],
  },
  {
    coffee: 'Hambela Anaerobic',
    roaster: 'Paper Moon Roasters',
    origin: 'Ethiopia, Guji',
    process: 'Anaerobic',
    roast: 'Light',
    notes: ['strawberry', 'wine', 'dark chocolate'],
  },
  {
    coffee: 'Monteblanco Lot 7',
    roaster: 'Hearth & Kiln',
    origin: 'Colombia, Huila',
    process: 'Anaerobic',
    roast: 'Medium-light',
    notes: ['passion fruit', 'cherry', 'panela'],
  },
  {
    coffee: 'Daterra Sweet',
    roaster: 'North Pier Coffee',
    origin: 'Brazil, Cerrado',
    process: 'Natural',
    roast: 'Medium',
    notes: ['peanut butter', 'caramel', 'cocoa'],
  },
  {
    coffee: 'Karimikui AB',
    roaster: 'Juniper & Oak',
    origin: 'Kenya, Kirinyaga',
    process: 'Washed',
    roast: 'Light',
    notes: ['tomato leaf', 'red currant', 'grapefruit'],
  },
  {
    coffee: 'House Espresso',
    roaster: 'Saltbox Roastery',
    origin: 'Brazil & Colombia blend',
    process: 'Natural',
    roast: 'Medium-dark',
    notes: ['dark chocolate', 'cherry', 'toffee'],
  },
];

const OPENERS = [
  'Brewed this on a V60 most mornings this week.',
  'Pulled shots all weekend to dial this one in.',
  'Picked this up on a whim and I’m glad I did.',
  'My second bag of this lot — it’s become a staple.',
  'Tried it as both pour-over and AeroPress.',
  'A friend recommended this and it lived up to the hype.',
];

const MIDDLES = {
  5: [
    'The sweetness is incredible and it only gets better as it cools.',
    'Every cup tasted like the bag description, which almost never happens.',
    'Clean, layered and genuinely memorable.',
  ],
  4: [
    'Really balanced, with a long sweet finish.',
    'Great clarity at 1:16 — a touch muddy when I went finer.',
    'Lovely acidity without being sharp.',
  ],
  3: [
    'Pleasant enough, but a bit one-note for me.',
    'Good as espresso, less exciting as filter.',
    'Solid daily drinker, not a showstopper.',
  ],
  2: [
    'Struggled to get it sweet — lots of bitterness at the end.',
    'Tasted a little past its peak.',
    'Flat compared to the last lot.',
  ],
};

const CLOSERS = [
  'Would buy again.',
  'Best around 200°F for me.',
  'Rest it at least a week after roast.',
  'Try it with a slightly coarser grind.',
  'Perfect with a splash of milk.',
  '',
];

/** Deterministic community reviews; a handful belong to the demo user. */
export function generateReviews({ count = 240, seed = 2024 } = {}) {
  const rand = createRandom(seed);
  const reviews = [];
  for (let i = 0; i < count; i += 1) {
    const c = COFFEES[i % COFFEES.length];
    const author =
      i % 24 === 4 ? { id: DEMO_USER.id, name: DEMO_USER.username } : rand.pick(AUTHORS);
    const rating = rand.weighted([
      [5, 30],
      [4, 42],
      [3, 20],
      [2, 8],
    ]);
    const extraNotes = rand.next() > 0.6 ? 1 : 0;
    const body = [rand.pick(OPENERS), rand.pick(MIDDLES[rating]), rand.pick(CLOSERS)]
      .filter(Boolean)
      .join(' ');
    const date = toISODate(
      addDays(DEMO_ANCHOR_DATE, -Math.round((i / count) * 420) - rand.int(0, 3)),
    );
    reviews.push({
      id: `review-${String(i + 1).padStart(3, '0')}`,
      coffee: c.coffee,
      roaster: c.roaster,
      origin: c.origin,
      process: c.process,
      roastLevel: c.roast,
      rating,
      notes: c.notes.slice(0, 2 + extraNotes),
      body,
      authorId: author.id,
      authorName: author.name,
      date,
      createdAt: `${date}T12:00:00.000Z`,
    });
  }
  return reviews;
}
