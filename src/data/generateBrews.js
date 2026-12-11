import { createRandom } from '../utils/random.js';
import { DEMO_ANCHOR_DATE } from './constants.js';
import { addDays, toISODate } from '../utils/format.js';

/* Fictional roasters — no real companies are represented. */
const ROASTERS = [
  'Copperline Roasters',
  'Hearth & Kiln',
  'Little Ember Coffee',
  'North Pier Coffee',
  'Saltbox Roastery',
  'Field Notes Coffee Co.',
  'Juniper & Oak',
  'Brightwater Roasting',
  'Common Thread Coffee',
  'Paper Moon Roasters',
  'Slow Tide Coffee',
  'Foxglove Roasting Co.',
];

/* Origin → farm/lot names and characteristic tasting notes. */
const ORIGINS = [
  {
    country: 'Ethiopia',
    regions: ['Yirgacheffe', 'Guji', 'Sidamo', 'Gedeb'],
    lots: ['Washed Heirloom', 'Natural Heirloom', 'Kochere', 'Banko Gotiti', 'Hambela'],
    notes: ['jasmine', 'bergamot', 'lemon zest', 'blueberry', 'peach', 'black tea', 'honeysuckle'],
  },
  {
    country: 'Kenya',
    regions: ['Nyeri', 'Kiambu', 'Kirinyaga'],
    lots: ['Gatomboya AA', 'Karimikui AB', 'Kiambu Peaberry', 'Gichathaini AA'],
    notes: ['blackcurrant', 'grapefruit', 'tomato leaf', 'red currant', 'cane sugar', 'hibiscus'],
  },
  {
    country: 'Colombia',
    regions: ['Huila', 'Nariño', 'Cauca', 'Tolima'],
    lots: ['Pink Bourbon', 'La Esperanza', 'El Paraíso', 'Finca Monteblanco', 'Caturra Lot 7'],
    notes: ['red apple', 'panela', 'milk chocolate', 'orange', 'caramel', 'cherry', 'cocoa nib'],
  },
  {
    country: 'Guatemala',
    regions: ['Antigua', 'Huehuetenango', 'Acatenango'],
    lots: ['El Injerto', 'La Bolsa', 'Finca San Sebastián'],
    notes: ['toffee', 'almond', 'dark chocolate', 'red grape', 'brown sugar', 'baking spice'],
  },
  {
    country: 'Costa Rica',
    regions: ['Tarrazú', 'West Valley', 'Naranjo'],
    lots: ['Las Lajas Honey', 'La Minita', 'Don Mayo'],
    notes: ['honey', 'apricot', 'mandarin', 'vanilla', 'stone fruit', 'clean finish'],
  },
  {
    country: 'Panama',
    regions: ['Boquete', 'Volcán'],
    lots: ['Geisha Washed', 'Elida Catuai', 'Janson Natural'],
    notes: ['jasmine', 'papaya', 'white peach', 'bergamot', 'lime', 'honeydew'],
  },
  {
    country: 'Brazil',
    regions: ['Cerrado', 'Sul de Minas', 'Mogiana'],
    lots: ['Fazenda Ambiental', 'Yellow Bourbon', 'Daterra Sweet'],
    notes: ['peanut butter', 'milk chocolate', 'hazelnut', 'caramel', 'low acidity', 'malt'],
  },
  {
    country: 'Peru',
    regions: ['Cajamarca', 'Cusco'],
    lots: ['Café Femenino', 'San Ignacio', 'Las Damas'],
    notes: ['brown sugar', 'plum', 'cocoa', 'walnut', 'mild citrus'],
  },
  {
    country: 'Rwanda',
    regions: ['Nyamasheke', 'Huye'],
    lots: ['Kanzu Washed', 'Huye Mountain'],
    notes: ['raspberry', 'black tea', 'cranberry', 'rose', 'lemonade'],
  },
  {
    country: 'Burundi',
    regions: ['Kayanza', 'Ngozi'],
    lots: ['Gakenke', 'Long Miles Bukeye'],
    notes: ['red berry', 'plum', 'black tea', 'cola', 'hibiscus'],
  },
  {
    country: 'Indonesia',
    regions: ['Sumatra Aceh', 'Java'],
    lots: ['Gayo Mountain', 'Wet-hulled Lintong'],
    notes: ['cedar', 'dark chocolate', 'earthy', 'molasses', 'tobacco', 'full body'],
  },
  {
    country: 'Honduras',
    regions: ['Marcala', 'Santa Bárbara'],
    lots: ['Finca El Puente', 'Parainema Lot'],
    notes: ['green apple', 'caramel', 'tangerine', 'cocoa', 'syrupy body'],
  },
];

/* Recipe envelopes per method, so generated parameters are realistic. */
const METHOD_PROFILES = {
  'Pour-over': {
    weight: 30,
    grinds: ['Medium-fine', 'Medium'],
    ratio: [15, 17],
    time: [165, 225],
    temp: [196, 205],
  },
  Espresso: {
    weight: 20,
    grinds: ['Extra fine', 'Fine'],
    ratio: [1.8, 2.5],
    time: [24, 34],
    temp: [198, 203],
    decimalRatio: true,
  },
  AeroPress: {
    weight: 14,
    grinds: ['Fine', 'Medium-fine'],
    ratio: [12, 16],
    time: [90, 150],
    temp: [175, 200],
  },
  'French Press': {
    weight: 11,
    grinds: ['Coarse'],
    ratio: [12, 15],
    time: [240, 300],
    temp: [195, 205],
  },
  Chemex: {
    weight: 10,
    grinds: ['Medium-coarse', 'Medium'],
    ratio: [15, 17],
    time: [225, 285],
    temp: [198, 205],
  },
  'Moka Pot': { weight: 8, grinds: ['Fine'], ratio: [7, 10], time: [240, 330], temp: [200, 212] },
  'Cold Brew': {
    weight: 7,
    grinds: ['Coarse', 'Extra coarse'],
    ratio: [5, 8],
    time: [43200, 64800],
    temp: [40, 68],
    coarseTime: true,
  },
};

const NOTE_OPENERS = [
  'Bright and juicy',
  'Sweet and balanced',
  'Clean, delicate cup',
  'Round body',
  'Lively acidity',
  'Syrupy and rich',
  'Soft and mellow',
  'Complex as it cooled',
];

const NOTE_CLOSERS = {
  5: [
    'Best cup this month.',
    'Nailed it — keep this recipe.',
    'Would brew exactly the same again.',
  ],
  4: ['Very close to dialled in.', 'Lovely as it cooled.', 'Next time maybe a touch finer.'],
  3: ['Pleasant but a little flat.', 'Try a hotter brew next time.', 'Fine, not memorable.'],
  2: ['Under-extracted and sour.', 'Bitter finish — grind coarser.', 'Too thin, raise the dose.'],
  1: ['Channelled badly.', 'Stale beans, skip.', 'Over-extracted and harsh.'],
};

function roundToStep(value, step) {
  return Math.round(value / step) * step;
}

/**
 * Build `count` deterministic brew records ending on DEMO_ANCHOR_DATE.
 * @param {{ count?: number, seed?: number, days?: number }} [options]
 */
export function generateBrews({ count = 1200, seed = 5610, days = 1090 } = {}) {
  const rand = createRandom(seed);
  const methodEntries = Object.entries(METHOD_PROFILES).map(([name, p]) => [name, p.weight]);
  const records = [];

  // Each roaster/origin pairing becomes a "bag"; a user buys a bag and brews it several times.
  for (let i = 0; i < count; i += 1) {
    const origin = rand.pick(ORIGINS);
    const region = rand.pick(origin.regions);
    const roaster = rand.pick(ROASTERS);
    const lot = rand.pick(origin.lots);
    const method = rand.weighted(methodEntries);
    const profile = METHOD_PROFILES[method];

    const ratioRaw = profile.ratio[0] + rand.next() * (profile.ratio[1] - profile.ratio[0]);
    const ratio = profile.decimalRatio ? roundToStep(ratioRaw, 0.1) : Math.round(ratioRaw * 2) / 2;
    const timeRaw = rand.int(profile.time[0], profile.time[1]);
    const brewTimeSec = profile.coarseTime ? roundToStep(timeRaw, 1800) : roundToStep(timeRaw, 5);
    const tempF = rand.int(profile.temp[0], profile.temp[1]);

    const rating = rand.weighted([
      [5, 22],
      [4, 38],
      [3, 26],
      [2, 10],
      [1, 4],
    ]);

    const flavours = rand.sample(origin.notes, rand.int(2, 3));
    const notes = `${rand.pick(NOTE_OPENERS)} — ${flavours.join(', ')}. ${rand.pick(NOTE_CLOSERS[rating])}`;

    // Spread evenly across the window with a little jitter, newest last.
    const dayOffset = Math.min(days, Math.round((i / count) * days + rand.int(0, 2)));
    const date = toISODate(addDays(DEMO_ANCHOR_DATE, dayOffset - days));
    const hour = rand.int(6, 15);
    const minute = rand.int(0, 59);

    records.push({
      id: `brew-${String(i + 1).padStart(4, '0')}`,
      bean: `${roaster} · ${lot}`,
      origin: `${origin.country}, ${region}`,
      method,
      grind: rand.pick(profile.grinds),
      ratio,
      brewTimeSec,
      tempF,
      rating,
      notes,
      date,
      createdAt: `${date}T${String(hour).padStart(2, '0')}:${String(minute).padStart(2, '0')}:00.000Z`,
    });
  }

  return records;
}

export const ROASTER_NAMES = ROASTERS;
