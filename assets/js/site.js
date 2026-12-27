/* ============================================================
   Hassan Aboelnour — portfolio
   Hierarchy: home → section → client page. One hash route each,
   so every level is linkable and the back button always works.
   ============================================================ */

const params = new URLSearchParams(location.search);
const STILL = params.has('still');
document.documentElement.classList.add('js');
/* reveal variant: a (the crisp one) is the default, ?rv=b still opens variant b */
document.documentElement.dataset.rv = params.get('rv') === 'b' ? 'b' : 'a';
if (STILL) document.documentElement.classList.add('still');

/* ---------------- data ---------------- */

const plate = n => `assets/art/p${String(n).padStart(2, '0')}.jpg`;
const cover = slug => `assets/img/covers2/${slug}.jpg`;

/* a project can ship its designs already carved, one 4:5 file each, keyed by
   the design's own number, so a design keeps its artwork wherever it is placed:
   in the feed or in a campaign section below it. */
const srcOf = (p, n) => (p.art && p.art[String(n)]) ? p.art[String(n)] : plate(n);

/* The client marks are white-on-transparent at very different shapes and
   densities: a hollow round badge carries a fifth of its box as ink, a fat
   wordmark carries half. Setting them all to one pixel width is what made one
   read heavy and the next read small, so each mark is set to the same amount of
   ink and then held inside one height and one width: every badge lands at the
   same optical height and the long wordmarks stop sprawling. Both numbers are
   measured from the files themselves, the aspect of the ink box and the ink as
   a share of it, so a new logo only needs its row here. */
const LOGO_MARK = {
  'al-halawany': [0.573, 0.339],
  'al-pasha': [1.268, 0.411],
  'aladawi': [3.132, 0.218],
  'banino': [1.000, 0.205],
  'classic-bakery': [3.000, 0.256],
  'click-solutions': [0.732, 0.222],
  'crave': [5.448, 0.447],
  'crispo': [1.460, 0.366],
  'cursor': [4.268, 0.318],
  'fish-club': [3.877, 0.327],
  'fo-taste': [0.981, 0.293],
  'food-corner': [4.213, 0.394],
  'g-empire': [4.051, 0.415],
  'half-million': [2.919, 0.158],
  'harrods-pizza': [2.440, 0.282],
  'koffee-rise': [0.746, 0.409],
  'la-rosto': [3.469, 0.499],
  'mediglow': [1.917, 0.215],
  'micro-vision': [0.874, 0.210],
  'oros': [1.975, 0.313],
  'papa-kufta': [1.951, 0.335],
  'pizza-pino': [1.524, 0.337],
  'pura': [4.628, 0.590],
  'qada': [1.586, 0.387],
  'sirina-dental': [3.429, 0.237],
  'smart': [2.107, 0.420],
  'streak': [1.398, 0.296],
  'taco': [2.244, 0.409],
  'tastro': [1.880, 0.201],
  'the-bun': [1.266, 0.229],
  'the-crepe-company': [1.177, 0.225],
  'tokyo-grill': [1.577, 0.420],
  'toskanini': [0.958, 0.509],
  'trago': [4.814, 0.343],
  'ura-sushi': [1.215, 0.300],
  'wood-b': [2.805, 0.548],
};
const markOf = p => LOGO_MARK[(p.logo || '').split('/').pop().replace('.png', '')] || [1, 0.3];
const logoAr = p => markOf(p)[0];
/* the size whose ink box carries `ink` pixels of ink, then scaled down as a
   whole if either cap would be broken, so the shape is never distorted */
const fitMark = (ar, cov, ink, maxW, maxH) => {
  const h = Math.sqrt(ink / (cov * ar)), w = h * ar;
  const s = Math.min(1, maxW / w, maxH / h);
  return [w * s, h * s];
};
const logoSize = (p, ink, maxW, maxH) => {
  const [ar, cov] = markOf(p);
  const [w, h] = fitMark(ar, cov, ink, maxW, maxH);
  return `--w:${w.toFixed(1)}px;--h:${h.toFixed(1)}px`;
};
/* same mark, sized separately for the wide layout and the phone one */
const logoSize2 = (p, ink, maxW, maxH, mInk, mMaxW, mMaxH) => {
  const [ar, cov] = markOf(p);
  const [w, h] = fitMark(ar, cov, ink, maxW, maxH);
  const [mw, mh] = fitMark(ar, cov, mInk, mMaxW, mMaxH);
  return `--w:${w.toFixed(1)}px;--h:${h.toFixed(1)}px;--mw:${mw.toFixed(1)}px;--mh:${mh.toFixed(1)}px`;
};

/* The Crepe Company: the four presentation boards cut apart into the 21
   designs they held, so each tile is one design and nothing is cropped. */
const CREPE_SHOTS = Array.from({ length: 21 }, (_, i) => `assets/art/crepe/d${String(i + 1).padStart(2, '0')}.jpg`);
const CREPE_PAGES = CREPE_SHOTS.map((_, i) => 101 + i);
const CREPE_ART = Object.fromEntries(CREPE_PAGES.map((n, i) => [n, CREPE_SHOTS[i]]));

/* The client intro under the name. Hassan sends each client's own copy later, so the
   space is real: a project's `intro` string is the one place that text drops in, and
   nothing else has to change when it does. The Crepe paragraph belongs to Crepe, so
   only Crepe's own pages carry it; every other project carries a neutral line that
   says what the project is and what was designed, and claims nothing beyond that. */
const INTRO_PLACEHOLDER = "The Crepe Company is a proudly Egyptian brand specializing in fresh, fully-loaded crepes packed with endless sauces and rich fillings. From sweet to savory, and even their unique Pizza Crepe, every bite is crafted to impress. With years of experience in the industry, the brand has consistently maintained top quality and unforgettable flavors, setting a high standard in the market.";

const BRAND_INTRO = {
  'wood-b': "Identity and packaging for Wood-B, a local lifestyle brand: the mark, the type and colours it is set in, and the printed and packaged pieces it appears on.",
  'woodys': "Identity and product artwork for Woody's, a tech and gaming retailer: the mark, the type and colours, and the artwork that carries it onto product.",
  'elghrabawy': "Logo and identity for Elghrabawy, a commercial photography studio: the mark, the type and colours, and the pieces it is applied to.",
  'salint': "Logo and identity for Salint Games, a games studio: the mark, the type and colours, and the pieces it is applied to."
};

/* Per-design copy for the viewer panel. Every design is keyed "<client id>/<plate
   number>"; anything without an entry falls back to the placeholder, so filling
   one in is a single object and no markup changes. The placeholder is here so
   the panel has real shape until Hassan sends each design's own words. */
const DESIGN_NOTE_PLACEHOLDER = {
  what: 'One piece from the social system, shown at its own 4:5 crop.',
  feeling: 'Warm and direct: the food carries the frame and the type stays out of its way.',
  goal: 'Stop the scroll in a fast feed and make the offer readable in the first second.',
  tags: ['Feed', '4:5', 'Social system']
};
const DESIGN_NOTES = {
  /* 'crepe/105': { what: '...', feeling: '...', goal: '...', tags: ['...'] }, */
};
/* A set that is still empty says so, rather than borrowing the social wording:
   the panel keeps its three rows, and what it says is that the slot is a slot. */
/* the note a slot carries until real work and real copy arrive. It is written
   once and takes the event's name, so a second event does not inherit the
   first one's wording. */
const eventSlotNote = name => ({
  what: `A slot in the ${name} set, held at the 4:5 feed crop so the row stays even.`,
  feeling: 'Not written yet; the artwork comes first.',
  goal: 'Not written yet.',
  /* the same three chips a social design carries, read off the same panel: a
     design in an event set is a feed piece at 4:5, made for the event system.
     They sit in the design's own note record, so one slot can carry its own set
     through DESIGN_NOTES without touching the rest. */
  tags: ['Feed', '4:5', 'Event system']
});
const designNote = (proj, n) => DESIGN_NOTES[proj.id + '/' + n] || proj.note || DESIGN_NOTE_PLACEHOLDER;

/* Branding pages are set on a twelve-column board rather than a stack of
   plates. The nine slots below are the layout itself: the same spans, in the
   same order, on every branding client page, so the section reads as one
   system. Each slot carries one plain name and nothing else. A client supplies
   artwork per slot when it exists (one file per block, because a block is one
   asset); until then the slot is a field of that client's own colour, holding
   its exact span and height. --c1/--c2 are the column lines on the twelve-
   column board, --m1/--m2 the same slots halved onto six columns for tablet,
   --ar the height each block asks for, --t which of the client's colours it
   takes. */
const BRAND_SLOTS = [
  { k: 'logo',   label: 'Logo',           c1: 1,  c2: 5,  m1: 1, m2: 4, r: 1, ar: 1.93, t: 0 },
  { k: 'main',   label: 'Mockup',         c1: 5,  c2: 13, m1: 4, m2: 7, r: 1, ar: 1.84, t: 2, rows: 2 },
  { k: 'type',   label: 'Main font',      c1: 1,  c2: 5,  m1: 1, m2: 4, r: 2, ar: 2.33, t: 3 },
  { k: 'mockup', label: 'Secondary font', c1: 1,  c2: 7,  m1: 1, m2: 4, r: 3, ar: 2.21, t: 1 },
  { k: 'stat',   label: 'Colours',        c1: 7,  c2: 13, m1: 4, m2: 7, r: 3, ar: 2.21, t: 4 },
  { k: 'detail', label: 'Pattern',        c1: 1,  c2: 5,  m1: 1, m2: 3, r: 4, ar: 2.0, t: 5 },
  { k: 'graph',  label: 'Stationery',     c1: 5,  c2: 9,  m1: 3, m2: 5, r: 4, ar: 2.0, t: 2 },
  { k: 'pack',   label: 'Packaging',      c1: 9,  c2: 13, m1: 5, m2: 7, r: 4, ar: 2.0, t: 3 },
  { k: 'final',  label: 'Final',          c1: 1,  c2: 13, m1: 1, m2: 7, r: 5, ar: 7.37, t: 1 }
];

const SECTIONS = [
  {
    id: 'branding', num: '01', title: 'Branding', script: 'identities', layout: 'plates',
    blurb: 'Marks, palettes and packaging, built from the ground up.',
    desc: `Complete branding projects featuring creative concepts, distinctive logo designs, and thoughtfully crafted visual identities that build strong and memorable brands.`,
    projects: [
      { id: 'wood-b', name: 'Wood-B : Together', script: 'local brand', slug: 'wood-b', mark: 'wood-b',
        sector: 'Lifestyle',
        intro: BRAND_INTRO['wood-b'],
        scope: 'Identity · Packaging', tools: ['Ai', 'Ps'], pages: [5],
        logo: 'assets/img/clients/wood-b.png',
        /* the project's own colours, read off its identity sheet: cream, beige,
           tan, warm brown. A block without artwork yet takes one of these, so
           the board already looks like this client before a single image lands.
           When a real piece arrives it is added as `brand: { slotKey: {src} }`
           and that block becomes the image instead of the colour field. */
        palette: ['#EFE6D9', '#E3C9B4', '#D2B295', '#B98F6A', '#8C6A4C', '#5C4636'] },
      { id: 'woodys', name: "Woody's", script: 'tech & gaming', slug: 'woodys',
        sector: 'Tech and gaming retail',
        intro: BRAND_INTRO['woodys'],
        scope: 'Identity · Product art', tools: ['Ai', 'Ps'], pages: [6],
        logo: 'assets/img/woody-personal.png',
        palette: ['#17171A', '#2E2E36', '#5A1216', '#8E181D', '#C42027', '#101013'] },
      { id: 'elghrabawy', name: 'Elghrabawy', script: 'photography', slug: 'elghrabawy',
        sector: 'Commercial photography studio',
        intro: BRAND_INTRO['elghrabawy'],
        scope: 'Logo · Identity', tools: ['Ai', 'Ps'], pages: [7],
        palette: ['#F1F1F1', '#D2D2D2', '#A6A6A6', '#6E6E6E', '#3A3A3A', '#232323'] },
      { id: 'salint', name: 'Salint Games', script: 'games', slug: 'salint',
        sector: 'Games studio',
        intro: BRAND_INTRO['salint'],
        scope: 'Logo · Identity', tools: ['Ai', 'Ps'], pages: [8],
        palette: ['#F08020', '#F09A2A', '#B4400F', '#7A1010', '#E3DED6', '#262626'] }
    ]
  },
  {
    /* The section is grouped by event, not by client: one event is one project,
       however many names appear inside it. `unit` is what makes the wording
       follow, so a section of events never calls them clients. */
    id: 'events', num: '02', title: 'Event Visuals', script: 'events', layout: 'event',
    unit: 'event',
    blurb: 'Posters, flyers and visuals made to carry the moment.',
    desc: `Creative visual experiences inspired by major events, special occasions, and cultural moments, combining distinctive concepts, bold visuals, and engaging storytelling to capture the spirit of every event.`,
    projects: [
      { id: 'world-cup', name: 'World Cup', script: 'sports event', slug: 'world-cup',
        sector: 'Sports event', scope: 'Event system · Visuals',
        tools: ['Ai', 'Ps'],
        /* the key visual is design 01 of the set: the wide rectangle on the
           event page is that design, so it hovers and opens like every tile
           under it. `art` maps each design number to its own file, which is
           where the real artwork will land; the slots below are neutral, they
           claim nothing and they are not a mock-up of anyone's work. */
        hero: 901,
        pages: [901, 902, 903, 904, 905, 906, 907, 908, 909],
        art: {
          /* the whole set is still to come, so every slot is the same purple
             placeholder as the band above it: the page reads as one empty set
             rather than a mix of real work and holes. */
          901: 'assets/art/events/world-cup-hero.svg',
          902: 'assets/art/events/world-cup-02.svg',
          903: 'assets/art/events/world-cup-03.svg',
          904: 'assets/art/events/world-cup-04.svg',
          905: 'assets/art/events/world-cup-05.svg',
          906: 'assets/art/events/world-cup-06.svg',
          907: 'assets/art/events/world-cup-07.svg',
          908: 'assets/art/events/world-cup-08.svg',
          909: 'assets/art/events/world-cup-09.svg'
        },
        /* the key visual is a band, not a 4:5 plate, so it carries a second cut
           at 2:1 for phones. The frame there follows the artwork's own ratio;
           one 7:2 file inside a 2:1 frame is what left dark bars above and
           below the band. */
        artM: { 901: 'assets/art/events/world-cup-hero-m.svg' },
        note: eventSlotNote('World Cup') },
      { id: 'gta-iv', name: 'GTA IV', script: 'video game', slug: 'gta-iv',
        sector: 'Video game', scope: 'Event system · Visuals',
        tools: ['Ai', 'Ps'],
        /* the second event, built on the same shape as the first: a 7:2 key
           visual as design 01, eight designs under it in rows of four, and the
           same purple placeholder in every slot until the real work lands. */
        hero: 911,
        pages: [911, 912, 913, 914, 915, 916, 917, 918, 919],
        art: {
          911: 'assets/art/events/gta-iv-hero.svg',
          912: 'assets/art/events/gta-iv-02.svg',
          913: 'assets/art/events/gta-iv-03.svg',
          914: 'assets/art/events/gta-iv-04.svg',
          915: 'assets/art/events/gta-iv-05.svg',
          916: 'assets/art/events/gta-iv-06.svg',
          917: 'assets/art/events/gta-iv-07.svg',
          918: 'assets/art/events/gta-iv-08.svg',
          919: 'assets/art/events/gta-iv-09.svg'
        },
        artM: { 911: 'assets/art/events/gta-iv-hero-m.svg' },
        note: eventSlotNote('GTA IV') }
    ]
  },
  {
    id: 'social', num: '03', title: 'Social Media', script: 'social media', layout: 'grid',
    blurb: 'Feeds, post systems and templates, client by client.',
    desc: `Social media visuals where every design reflects the brand’s personality and communicates its message clearly, creating engaging content that attracts attention and helps brands stand out online.`,
    /* the client list reads as one page but groups by what each client is, the
       same way a project page groups its campaigns: a label row, then the rows.
       The order here is the order on the page; the numbering runs straight
       through every group rather than restarting. */
    groups: [
      { label: 'Restaurants & cafés', ids: ['crepe', 'the-bun', 'banino', 'crave', 'koffee-rise'] },
      { label: 'Local brands', ids: ['half-million', 'wood-b-social'] },
      { label: 'Clinics', ids: ['shiba-dental'] },
      { label: 'Agency', ids: ['g-empire'] }
    ],
    projects: [
      /* The 21 carved designs, split by what the artwork actually is: the
         soft opening, the seven new branches and the Faisal opening are one
         campaign; the three "free wrap" giveaway posts are another; everything
         else runs in the feed. */
      { id: 'crepe', name: 'The Crepe Company', script: 'Restaurant', slug: 'crepe',
        sector: 'Restaurant', scope: 'Social system · Feed',
        intro: INTRO_PLACEHOLDER,
        tools: ['Ai', 'Ps'],
        pages: [101, 102, 103, 104, 105, 106, 107, 108, 109, 110, 113, 114, 116, 117, 118],
        campaigns: [
          { name: 'Opening campaign', pages: [112, 119, 121] },
          { name: 'Giveaway campaign', pages: [111, 115, 120] }
        ],
        art: CREPE_ART,
        logo: 'assets/img/clients/the-crepe-company.png' },
      { id: 'the-bun', name: 'The Bun', script: 'Restaurant', slug: 'the-bun',
        sector: 'Restaurant', scope: 'Social system · Feed',
        intro: INTRO_PLACEHOLDER,
        tools: ['Ai', 'Ps'], pages: [15, 16, 17, 18],
        logo: 'assets/img/clients/the-bun.png' },
      { id: 'banino', name: 'Banino', script: 'Restaurant', slug: 'banino',
        sector: 'Food brand', scope: 'Social system · Feed',
        intro: INTRO_PLACEHOLDER,
        tools: ['Ai', 'Ps'], pages: [19, 20, 21],
        logo: 'assets/img/clients/banino.png' },
      { id: 'crave', name: 'Crave', script: 'Café', slug: 'crave',
        sector: 'Café', scope: 'Social system · Feed',
        intro: INTRO_PLACEHOLDER,
        tools: ['Ai', 'Ps'], pages: [22, 23],
        logo: 'assets/img/clients/crave.png' },
      { id: 'koffee-rise', name: 'Koffee Rise', script: 'café', slug: 'koffee-rise',
        sector: 'Café', scope: 'Social system · Feed',
        intro: INTRO_PLACEHOLDER,
        tools: ['Ai', 'Ps'], pages: [24],
        logo: 'assets/img/clients/koffee-rise.png' },
      { id: 'half-million', name: 'Half Million', script: 'Perfume, local brand', slug: 'half-million',
        sector: 'Perfume', scope: 'Social system · Feed',
        intro: INTRO_PLACEHOLDER,
        tools: ['Ai', 'Ps'], pages: [25, 26, 27],
        logo: 'assets/img/clients/half-million.png' },
      { id: 'shiba-dental', name: 'Sirina Dental', script: 'clinic', slug: 'shiba-dental',
        sector: 'Dental clinic', scope: 'Social system · Feed',
        intro: INTRO_PLACEHOLDER,
        tools: ['Ai', 'Ps'], pages: [28],
        logo: 'assets/img/clients/sirina-dental.png' },
      { id: 'g-empire', name: 'G-Empire Business Solutions', script: 'Marketing agency', slug: 'g-empire',
        sector: 'Agency', scope: 'Social system · Feed',
        intro: INTRO_PLACEHOLDER,
        tools: ['Ai', 'Ps'], pages: [31],
        logo: 'assets/img/clients/g-empire.png' },
      { id: 'wood-b-social', name: 'Wood-B : Together', script: 'Local brand', slug: 'wood-b',
        sector: 'Lifestyle', scope: 'Social system · Feed',
        intro: INTRO_PLACEHOLDER,
        tools: ['Ai', 'Ps'], pages: [29, 30],
        logo: 'assets/img/clients/wood-b.png' }
      /* 2 World sat here; the World Cup set belongs under Event Visuals, so it
         is not part of this section's client list */
    ]
  },
  {
    id: 'outdoors', num: '04', title: 'Outdoors', script: 'on the street', layout: 'plates',
    blurb: 'Work made for the street, the branch and the launch.',
    desc: `Professional outdoor advertising designs created to capture attention instantly, using bold visuals and clear ideas that draw the viewer’s eye and deliver the message effectively in public spaces.`,
    projects: [
      { id: 'chicken-cheese', name: 'Chicken & Cheese', script: 'outdoor', slug: 'ev-chicken',
        sector: 'Restaurant', scope: 'Outdoor · Poster',
        intro: INTRO_PLACEHOLDER,
        tools: ['Ai', 'Ps'], pages: [32] },
      { id: 'crepe-outdoor', name: 'The Crepe Company', script: 'shop front', slug: 'crepe',
        sector: 'Restaurant', scope: 'Outdoor · Signage',
        intro: INTRO_PLACEHOLDER,
        tools: ['Ai', 'Ps'], pages: [34],
        logo: 'assets/img/clients/the-crepe-company.png' }
    ]
  },
  {
    id: 'menus', num: '05', title: 'Menus', script: 'print & digital', layout: 'plates',
    blurb: 'Menus laid out to be read fast, in print and on the phone.',
    desc: `Menu designs where each piece reflects the brand’s identity with its own unique spirit, featuring creative concepts and diverse styles that bring variety and character to every menu.`,
    projects: [
      { id: 'crepe-menus', name: 'The Crepe Company', script: 'menus', slug: 'crepe',
        sector: 'Restaurant', scope: 'Menu · Print',
        intro: INTRO_PLACEHOLDER,
        tools: ['Ai', 'Ps'], pages: [33],
        logo: 'assets/img/clients/the-crepe-company.png' },
      { id: 'harrods', name: 'Harrods Pizza', script: 'menus', slug: 'harrods',
        sector: 'Restaurant', scope: 'Menu · Print',
        intro: INTRO_PLACEHOLDER,
        tools: ['Ai', 'Ps'], pages: [35],
        logo: 'assets/img/clients/harrods-pizza.png' },
      { id: 'la-rosetto', name: 'La Rosto', script: 'menus', slug: 'la-rosto',
        sector: 'Restaurant', scope: 'Menu · Print',
        intro: INTRO_PLACEHOLDER,
        tools: ['Ai', 'Ps'], pages: [36],
        logo: 'assets/img/clients/la-rosto.png' },
      { id: 'pizza-pino', name: 'Pizza Pino', script: 'menus', slug: 'pizza-pino',
        sector: 'Restaurant', scope: 'Menu · Print',
        intro: INTRO_PLACEHOLDER,
        tools: ['Ai', 'Ps'], pages: [37],
        logo: 'assets/img/clients/pizza-pino.png' }
    ]
  }
];

/* the discipline row under the summary: the site's own sections, in the nav's
   order, so it can never drift from them again. Event Visuals is held back
   while that section is empty - drop the filter to add it. */
const DISCIPLINES = SECTIONS;

const ALL = SECTIONS.flatMap(s => s.projects.map(p => ({ ...p, sec: s })));
const findSec = id => SECTIONS.find(s => s.id === id);
const findProj = (secId, pid) => {
  const s = findSec(secId);
  return s ? { sec: s, proj: s.projects.find(p => p.id === pid) } : {};
};

const CLIENT_LOGOS = [
  ['wood-b', 'Wood-B', 230, 82, 0.801],
  ['the-crepe-company', 'The Crepe Company', 186, 158, 1.202],
  ['the-bun', 'The Bun', 200, 158, 1.202],
  ['banino', 'Banino', 158, 158, 1.202],
  ['crave', 'Crave', 158, 51, 0.694],
  ['koffee-rise', 'Koffee Rise', 97, 130, 1.229],
  ['half-million', 'Half Million', 216, 74, 1.015],
  ['g-empire', 'G-Empire Business Solutions', 239, 59, 0.775],
  ['harrods-pizza', 'Harrods Pizza', 183, 76, 1.068],
  ['la-rosto', 'La Rosto', 222, 64, 0.693],
  ['pizza-pino', 'Pizza Pino', 157, 103, 1.202],
  ['al-halawany', 'Al Halawany', 94, 164, 1.202],
  ['al-pasha', 'Al Pasha', 194, 153, 1.202],
  ['aladawi', 'Aladawi', 213, 68, 1.042],
  ['click-solutions', 'Click Solutions', 120, 164, 1.202],
  ['classic-bakery', 'Classic Bakery', 228, 76, 1.015],
  ['crispo', 'Crispo', 181, 124, 1.202],
  ['cursor', 'Cursor', 239, 56, 0.789],
  ['fish-club', 'Fish Club', 222, 57, 0.834],
  ['fo-taste', 'FO Taste', 152, 154, 1.255],
  ['food-corner', 'Food Corner', 198, 47, 0.72],
  ['mediglow', 'MediGlow', 184, 96, 1.202],
  ['micro-vision', 'Micro Vision', 118, 135, 1.202],
  ['oros', 'ORO\'S', 158, 80, 1.202],
  ['papa-kufta', 'Papa Kufta', 158, 81, 1.153],
  ['pura', 'Pura', 199, 43, 0.668],
  ['qada', 'Qada', 138, 87, 1.159],
  ['sirina-dental', 'Sirina Dental', 192, 56, 1.175],
  ['smart', 'Smart', 158, 75, 1.068],
  ['streak', 'Streak', 158, 113, 1.202],
  ['taco', 'Taco', 193, 86, 0.948],
  ['tastro', 'Tastro', 141, 75, 1.095],
  ['tokyo-grill', 'Tokyo Grill', 205, 130, 1.127],
  ['toskanini', 'Toskanini', 114, 119, 1.202],
  ['trago', 'Trago', 207, 43, 0.641],
  ['ura-sushi', 'Ura Sushi', 158, 130, 1.202]
];

/* ---------------- helpers ---------------- */
const $ = (s, r = document) => r.querySelector(s);
const $$ = (s, r = document) => Array.from(r.querySelectorAll(s));
const clamp = (v, a, b) => Math.min(b, Math.max(a, v));
const smooth = (a, b, v) => { const t = clamp((v - a) / (b - a), 0, 1); return t * t * (3 - 2 * t); };
const esc = s => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
const view = $('#view');
const toolName = t => (t === 'Ai' ? 'Illustrator' : 'Photoshop');
const countOf = p => (p.pages || []).length + (p.campaigns || []).reduce((n, c) => n + c.pages.length, 0);

/* ---------------- nav ---------------- */
$('#navlinks').innerHTML = SECTIONS.map(s =>
  `<a href="#/work/${s.id}" data-sec="${s.id}">${s.title}</a>`).join('') +
  `<a href="#/contact" data-sec="contact">Contact</a>`;

/* the six labels need more width than a phone has, so below 560 they fold into
   a menu: the same list in the same order, opened from the mark's line. Shut,
   it is one line and covers nothing; it closes on a link, a tap outside, Esc,
   or the moment the page starts to scroll. */
const navEl = $('#nav'), navToggle = $('#navtoggle');
const navSet = on => {
  navEl.classList.toggle('is-open', on);
  navToggle.setAttribute('aria-expanded', on ? 'true' : 'false');
};
navToggle.addEventListener('click', e => {
  e.stopPropagation();
  navSet(!navEl.classList.contains('is-open'));
});
document.addEventListener('click', e => {
  if (navEl.classList.contains('is-open') && !navEl.contains(e.target)) navSet(false);
});
document.addEventListener('keydown', e => { if (e.key === 'Escape') navSet(false); });
$$('#navlinks a').forEach(a => a.addEventListener('click', () => navSet(false)));
let navY = window.scrollY;
window.addEventListener('scroll', () => {
  if (navEl.classList.contains('is-open') && Math.abs(window.scrollY - navY) > 4) navSet(false);
  navY = window.scrollY;
}, { passive: true });
matchMedia('(min-width:561px)').addEventListener('change', e => { if (e.matches) navSet(false); });

/* ---------------- closing block ---------------- */
const ICON_WA = `<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M12.04 2C6.58 2 2.13 6.45 2.13 11.91c0 1.75.46 3.46 1.32 4.96L2 22l5.25-1.38a9.9 9.9 0 0 0 4.79 1.22h.01c5.46 0 9.9-4.45 9.9-9.91 0-2.65-1.03-5.14-2.9-7.01A9.82 9.82 0 0 0 12.04 2zm0 18.15h-.01a8.2 8.2 0 0 1-4.18-1.15l-.3-.18-3.11.82.83-3.04-.2-.31a8.18 8.18 0 0 1-1.26-4.38c0-4.54 3.7-8.24 8.24-8.24 2.2 0 4.27.86 5.82 2.42a8.18 8.18 0 0 1 2.41 5.83c0 4.54-3.7 8.23-8.24 8.23zm4.52-6.16c-.25-.12-1.47-.72-1.69-.81-.23-.08-.39-.12-.56.13-.16.25-.64.81-.79.97-.14.17-.29.19-.54.06-.25-.12-1.05-.39-2-1.23-.74-.66-1.24-1.47-1.38-1.72-.15-.25-.02-.39.11-.51.11-.11.25-.29.37-.43.13-.15.17-.25.25-.42.08-.16.04-.31-.02-.43-.06-.12-.56-1.35-.77-1.85-.2-.48-.41-.42-.56-.43h-.48c-.16 0-.43.06-.65.31-.23.25-.86.84-.86 2.05 0 1.21.88 2.38 1 2.54.12.17 1.72 2.63 4.17 3.69.58.25 1.04.4 1.39.51.59.19 1.12.16 1.54.1.47-.07 1.47-.6 1.68-1.18.21-.58.21-1.08.15-1.18-.06-.11-.23-.17-.48-.29z"/></svg>`;
const ICON_IG = `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" aria-hidden="true"><rect x="3.2" y="3.2" width="17.6" height="17.6" rx="5"/><circle cx="12" cy="12" r="4.2"/><circle cx="17.1" cy="6.9" r="1.1" fill="currentColor" stroke="none"/></svg>`;

const ICON_PHONE = `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linejoin="round" aria-hidden="true"><path d="M4.5 3.5h3.2l1.6 4-2 1.4a12 12 0 0 0 5.8 5.8l1.4-2 4 1.6v3.2a2 2 0 0 1-2.2 2A16.5 16.5 0 0 1 2.5 5.7 2 2 0 0 1 4.5 3.5z"/></svg>`;
const ICON_MAIL = `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" aria-hidden="true"><rect x="2.5" y="4.5" width="19" height="15" rx="3"/><path d="M3.5 6.5 12 13l8.5-6.5"/></svg>`;
const ICON_PIN = `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" aria-hidden="true"><path d="M12 21s7-5.6 7-11a7 7 0 1 0-14 0c0 5.4 7 11 7 11z"/><circle cx="12" cy="10" r="2.6"/></svg>`;

function closeSection(cls) {
  return `
  <section class="close ${cls || ''}" id="contact">
    <div class="wrap close-inner rv-stagger">
      <p class="close-lead">Design that moves business.</p>
      <div class="close-items">
        <a class="citem" href="tel:+201206988079">${ICON_PHONE}+20 120 698 8079</a>
        <a class="citem" href="mailto:hassan7772300@gmail.com">${ICON_MAIL}hassan7772300@gmail.com</a>
        <span class="citem">${ICON_PIN}Egypt</span>
      </div>
      <div class="close-icons">
        <a class="cicon" href="https://wa.me/201206988079" target="_blank" rel="noopener" aria-label="WhatsApp">${ICON_WA}</a>
        <a class="cicon" href="https://www.instagram.com/itzwo_ody" target="_blank" rel="noopener" aria-label="Instagram">${ICON_IG}</a>
        <a class="cicon" href="https://www.behance.net/itzwo_ody" target="_blank" rel="noopener" aria-label="Behance"><span class="be">Bē</span></a>
      </div>
    </div>
  </section>`;
}

/* ---------------- home ---------------- */
function homeView() {
  // the drawer: Branding is the open folder, the other three are closed above it
  const openSec = SECTIONS[0];
  const backSecs = SECTIONS.slice(1).reverse();
  const tabPos = ['left', 'mid', 'right', 'mid'];
  // every closed folder carries the same row the open panel leads with - its
  // number and its script word - and hovering peeks at exactly that row
  // (see .folder.closed in the stylesheet)
  const closedRows = backSecs.map((s, i) => `
    <a class="folder closed f${SECTIONS.length - i}" href="#/work/${s.id}">
      <span class="ftab ${tabPos[i]}"><b>${s.num}</b>${s.title}</span>
      <span class="fcontents">
        <span class="fmeta"><b>${s.num}</b><em>${esc(s.script)}</em></span>
        <span class="ftitle">${esc(s.blurb)}</span>
        <p class="fdesc">${esc(s.desc)}</p>
      </span>
    </a>`).join('');
  // the panel carries no client names: the row stays but empty, and the corner
  // reads a fixed 99+ CLIENTS, so it reads as scale rather than a tally of what
  // happens to be listed
  const strip = `
    ${closedRows}
    <a class="folder open f1" href="#/work/${openSec.id}">
      <span class="ftab left"><b>${openSec.num}</b>${openSec.title}</span>
      <span class="fcontents">
        <span class="fmeta"><b>${openSec.num}</b><em>${esc(openSec.script)}</em></span>
        <span class="fcount">99+ clients</span>
        <span class="ftitle">${esc(openSec.blurb)}</span>
        <p class="fdesc">${esc(openSec.desc)}</p>
      </span>
    </a>`;

  // the marks are white PNGs used as masks, so their colour is set in CSS:
  // steady white at rest, the site red on hover. Width follows the mark's
  // own proportion, capped, so one optical height holds across the set.
  // the marks are white PNGs used as masks, so their colour is set in CSS:
  // steady white at rest, the site red on hover. Each carries its own optical
  // factor --k, so a badge reads level with a wordmark instead of small.
  const marquee = arr => arr.map(([slug, name, w, h, k]) =>
    `<span class="mq-logo" role="img" aria-label="${esc(name)}" style="--ar:${w}/${h};--k:${k}"><i class="mq-mark" style="-webkit-mask-image:url(assets/img/clients/${slug}.png);mask-image:url(assets/img/clients/${slug}.png)"></i></span>`).join('');

  return `
  <!-- ENTRANCE: image alone → the figure falls → PORTFOLIO arrives -->
  <section class="entrance" id="entrance">
    <div class="pin">
      <picture>
        <source media="(max-width:760px)" type="image/webp" srcset="assets/img/hero-moon-phone.webp">
        <source media="(max-width:760px)" type="image/jpeg" srcset="assets/img/hero-moon-phone.jpg">
        <source type="image/webp" sizes="100vw"
          srcset="assets/img/hero-moon-1200.webp 1200w, assets/img/hero-moon-1600.webp 1600w, assets/img/hero-moon-2800.webp 2800w">
        <img class="art" src="assets/img/hero-moon-1600.jpg" alt="" fetchpriority="high" decoding="async"
          sizes="100vw"
          srcset="assets/img/hero-moon-1200.jpg 1200w, assets/img/hero-moon-1600.jpg 1600w, assets/img/hero-moon-2800.jpg 2800w">
      </picture>
      <div class="veil" aria-hidden="true"></div>
      <div class="hgrid" aria-hidden="true"></div>

      <div class="lockup">
        <a class="mark" href="#/" aria-label="Hassan Aboelnour, back to the top"><img class="white" src="assets/img/monogram.png" alt=""><img class="red" src="assets/img/monogram-red.png" alt=""></a>
        <div class="lockup-name">Hassan Aboelnour</div>
        <div class="lockup-word">
          <h1 class="word">Portfolio</h1>
        </div>
        <div class="lockup-role">Graphic Designer — Branding · Social · Menus</div>
      </div>

      <div class="cue" aria-hidden="true"><span></span></div>
    </div>
  </section>

  <!-- SUMMARY -->
  <section class="summary" id="summary">
    <div class="wrap sum-grid">
      <div class="sum-copy">
        <div class="sum-label reveal">Summary</div>
        <div class="sum-accent reveal" style="--d:60ms">Graphic Designer</div>
        <h2 class="sum-name rv-mask" style="--d:90ms">HASSAN ABOELNOUR</h2>
        <div class="sum-title reveal" style="--d:260ms">AKA : WOODY</div>
        <div class="sum-body">
          <p class="sum-lead reveal" style="--d:360ms">Hi, I’m Hassan Mostafa Aboelnour a <mark class="hl">graphic designer</mark> with nearly <mark class="hl">6 years of experience</mark> in social media design and branding. I specialize in crafting bold, eye-catching visuals with a blend of  vintage charm and modern elegance.</p>
          <p class="sum-lead reveal" style="--d:450ms">I’ve worked with <mark class="hl">local and international clients</mark>, including Wood-B, a brand I proudly <mark class="hl">co-founded</mark>, G-Empire Business Solutions, and two companies based in Germany. I’m passionate about the food industry, <mark class="hl">especially working with restaurants</mark>, and I bring creativity, speed, elegance, and strong organization to every project.</p>
          <p class="sum-lead reveal" style="--d:540ms">Fluent in <mark class="hl">Photoshop and Illustrator</mark>, and recently expanding into UI/UX design, I believe in creating designs that don’t just get noticed — <mark class="hl">they make an impact</mark>.</p>
          <p class="sum-lead reveal" style="--d:630ms">My next chapter? <mark class="hl">Growing my brand and exploring new creative fields</mark>.</p>
        </div>
        <ul class="sum-disc reveal" style="--d:640ms">
          ${DISCIPLINES.map(s => `<li><a href="#/work/${s.id}">${esc(s.title)}</a></li>`).join('')}
        </ul>
      </div>
      <figure class="sum-fig rv-img reveal" style="--d:200ms" aria-hidden="true"><img class="sum-char" src="assets/img/char.webp" alt="" width="1237" height="1298" decoding="async"></figure>
    </div>
  </section>


  <!-- THE REST OF THE CV: experience, education, languages, hobbies, skills -->
  <section class="cv" id="cv" aria-label="Experience, education and skills">
    <div class="wrap cv-grid">
      <div class="cv-col reveal">
        <div class="cv-label">Professional experience</div>
        <ul class="cv-list">
          <li class="cv-job">
            <b>Super Cart, Egypt (Online Store)</b>
            <span>Graphic Designer</span>
            <em>Nov 2022 – Mar 2023</em>
          </li>
          <li class="cv-job">
            <b>Steuerberater Nord, Germany</b>
            <span>Graphic Designer</span>
            <em>Jan 2023 – Mar 2023</em>
          </li>
          <li class="cv-job">
            <b>Brandschutz Ruhrgebiet, Germany</b>
            <span>Graphic Designer</span>
            <em>Jan 2023 – Mar 2023</em>
          </li>
          <li class="cv-job">
            <b>WOOD-B: Together, Egypt</b>
            <span>Founder &amp; Graphic Designer</span>
            <em>Apr 2024 – Present</em>
          </li>
          <li class="cv-job">
            <b>G-Empire Business Solutions, Egypt</b>
            <span>Graphic Designer</span>
            <em>Aug 2024 – Present</em>
          </li>
        </ul>
      </div>

      <div class="cv-col cv-col-mid">
        <div class="cv-block reveal">
          <div class="cv-label">Education</div>
          <ul class="cv-list">
            <li class="cv-job">
              <b>Tanta University – Egypt</b>
              <span>Faculty of Science – Computer Science Department</span>
              <em>Nov 2022 – Graduated June 2026</em>
            </li>
          </ul>
        </div>

        <div class="cv-block reveal">
          <div class="cv-label">Languages</div>
          <ul class="cv-list">
            <li class="cv-job"><b>Arabic</b><span>Native</span></li>
            <li class="cv-job"><b>English</b><span>Intermediate (B1)</span></li>
          </ul>
        </div>

        <div class="cv-block reveal">
          <div class="cv-label">Hobbies</div>
          <ul class="cv-plain">
            <li>Video Games</li><li>Photography</li><li>Running</li><li>Drawing</li>
          </ul>
        </div>
      </div>

      <div class="cv-col reveal">
        <div class="cv-label">Skills and Tools</div>
        <ul class="sk-list">
          <li class="sk">
            <span class="sk-ic"><img src="assets/img/skill-ps.png" alt="" width="40" height="40" decoding="async"></span>
            <span class="sk-body">
              <b>Adobe Photoshop</b>
              <span class="sk-dots"><i class="on"></i><i class="on"></i><i class="on"></i><i class="on"></i><i class="on"></i></span>
            </span>
          </li>
          <li class="sk">
            <span class="sk-ic"><img src="assets/img/skill-aitools.png" alt="" width="40" height="40" decoding="async"></span>
            <span class="sk-body">
              <b>AI Creative Tools</b>
              <span class="sk-dots"><i class="on"></i><i class="on"></i><i class="on"></i><i class="on"></i><i class="on"></i></span>
            </span>
          </li>
          <li class="sk">
            <span class="sk-ic"><img src="assets/img/skill-ai.png" alt="" width="40" height="40" decoding="async"></span>
            <span class="sk-body">
              <b>Adobe Illustrator</b>
              <span class="sk-dots"><i class="on"></i><i class="on"></i><i class="on"></i><i class="on"></i><i class="off"></i></span>
            </span>
          </li>
          <li class="sk">
            <span class="sk-ic"><img src="assets/img/skill-lr.png" alt="" width="40" height="40" decoding="async"></span>
            <span class="sk-body">
              <b>Adobe Lightroom</b>
              <span class="sk-dots"><i class="on"></i><i class="on"></i><i class="on"></i><i class="off"></i><i class="off"></i></span>
            </span>
          </li>
          <li class="sk">
            <span class="sk-ic"><img src="assets/img/skill-figma.png" alt="" width="40" height="40" decoding="async"></span>
            <span class="sk-body">
              <b>Figma</b>
              <span class="sk-dots"><i class="on"></i><i class="on"></i><i class="off"></i><i class="off"></i><i class="off"></i></span>
            </span>
          </li>
        </ul>
      </div>
    </div>
  </section>

  <!-- CLIENTS -->
  <section class="clients" id="clients" aria-label="Clients">
    <div class="clab reveal">Clients &amp; brands</div>
    <div class="marquee reveal" style="--d:80ms">
      <div class="marquee-track">${marquee(CLIENT_LOGOS)}${marquee(CLIENT_LOGOS)}</div>
    </div>
    <div class="marquee marquee-rev reveal" style="--d:160ms">
      <div class="marquee-track">${marquee(CLIENT_LOGOS.slice().reverse())}${marquee(CLIENT_LOGOS.slice().reverse())}</div>
    </div>
  </section>

  <!-- SECTIONS -->
  <section class="sections" id="sections">
    <div class="eyebrow reveal"><b>01</b><i></i>Sections</div>
    <div class="sec-top reveal">
      <h2 class="display h2-lg">Enter a<br>section</h2>
      <p class="sec-lead">Five sections, each its own page: the clients in it, then each client's own work.</p>
    </div>
    <div class="deck reveal">${strip}</div>
  </section>

  <!-- CLOSING -->
  ${closeSection()}`;
}

/* ---------------- section page ---------------- */
function clientRow(sec, p, i) {
  return `
    <a class="prow reveal" style="--d:${(i % 3) * 60}ms" href="#/work/${sec.id}/${p.id}">
      <span class="prow-n">${String(i + 1).padStart(2, '0')}</span>
      <span class="prow-thumb${p.logo ? ' prow-mark' : ''}">${p.logo
        ? `<i class="pmark" role="img" aria-label="${esc(p.name)} logo" style="${logoSize2(p, 4200, 168, 92, 2400, 230, 70)};-webkit-mask-image:url(${p.logo});mask-image:url(${p.logo})"></i>`
        : `<img src="${cover(p.slug)}" alt=""${STILL ? '' : ' loading="lazy"'}>`}</span>
      <span class="prow-t">
        <b>${esc(p.name)}</b>
        <em>${esc(p.script)}</em>
      </span>
      <span class="prow-meta">${esc(p.scope)}<br><span>${countOf(p)} ${sec.layout === 'grid' ? (countOf(p) === 1 ? 'design' : 'designs') : (countOf(p) === 1 ? 'plate' : 'plates')} · ${p.tools.join(' ')}</span></span>
      <span class="prow-go">Open<i></i></span>
    </a>`;
}

/* a label row over a run of client rows: the label on the left, the count on
   the right, one rule under it and nothing above it. It reuses the campaign
   label's own class, so the spacing is the campaign spacing, not a copy of it */
function clientGroup(label, clients, sec, from) {
  return `
      <section class="pgroup">
        <div class="gbar gbar-client reveal"><span>${esc(label)}</span><span>${clients.length} ${clients.length === 1 ? 'client' : 'clients'}</span></div>
        <div class="plist">${clients.map((p, n) => clientRow(sec, p, from + n)).join('')}</div>
      </section>`;
}

function plainSectionView(sec) {
  /* sections with a group list read as labelled runs; the numbering runs on
     across them, and any client the groups forget still renders at the end
     rather than dropping off the page */
  let rows = '';
  if (sec.groups) {
    const seen = new Set();
    let from = 0;
    sec.groups.forEach(g => {
      const clients = g.ids.map(id => sec.projects.find(p => p.id === id)).filter(Boolean);
      clients.forEach(p => seen.add(p.id));
      if (!clients.length) return;
      rows += clientGroup(g.label, clients, sec, from);
      from += clients.length;
    });
    const rest = sec.projects.filter(p => !seen.has(p.id));
    if (rest.length) rows += clientGroup('Other', rest, sec, from);
    rows = `<div class="pgroups">${rows}</div>`;
  } else {
    rows = `<div class="plist">${sec.projects.map((p, i) => clientRow(sec, p, i)).join('')}</div>`;
  }

  const idx = SECTIONS.findIndex(s => s.id === sec.id);
  const next = SECTIONS[(idx + 1) % SECTIONS.length];

  return `
  <section class="page secpage">
    <div class="wrap">
      <nav class="crumb" aria-label="Breadcrumb">
        <a href="#/">Home</a><i>/</i><span>${sec.title}</span>
      </nav>

      <header class="sechead">
        <div class="divider reveal"><span class="div-num">${sec.num}</span></div>
        <h1 class="display h1-lg rv-mask" style="--d:60ms">${sec.title}</h1>
        <div class="secbar reveal">
          <p>${esc(sec.desc)}</p>
          ${sec.projects.length ? `<span class="secbar-count">${sec.projects.length} ${sec.projects.length === 1 ? 'client' : 'clients'}</span>` : ''}
        </div>
      </header>

      ${rows}

      <div class="pagefoot reveal">
        <a class="backlink" href="#/">All sections<i></i></a>
        <a class="nextsec" href="#/work/${next.id}">
          <span>Next section</span>
          <b>${next.num} — ${next.title}</b>
        </a>
      </div>
    </div>
  </section>`;
}

/* ---------------- section page ---------------- */
/* Every section page opens the same way: a header carrying the section's own
   count, the first three of its clients as featured blocks, then the rest as one
   row each. The order is the order the section already uses. A section with no
   clients keeps its plain page rather than showing an empty showcase. */
function sectionShowcase(sec) {
  const idx = SECTIONS.findIndex(s => s.id === sec.id);
  const next = SECTIONS[(idx + 1) % SECTIONS.length];
  const clients = sec.projects;
  /* a section can group by something other than clients: the events section
     groups by event, so its labels say event rather than client */
  const plural = sec.unit ? sec.unit + 's' : 'clients';
  const unitTitle = sec.unit ? sec.unit.charAt(0).toUpperCase() + sec.unit.slice(1) + 's' : 'Clients';
  const feat = clients.slice(0, 3);
  const rest = clients.slice(3);

  const foot = `
      <div class="pagefoot reveal">
        <a class="backlink" href="#/">All sections<i></i></a>
        <a class="nextsec" href="#/work/${next.id}">
          <span>Next section</span>
          <b>${next.num} — ${next.title}</b>
        </a>
      </div>`;

  const crumb = `
      <nav class="crumb" aria-label="Breadcrumb">
        <a href="#/">Home</a><i>/</i><span>${esc(sec.title)}</span>
      </nav>`;

  if (!clients.length) {
    return `
  <section class="page secpage">
    <div class="wrap">
      ${crumb}
      <header class="sechead">
        <div class="divider reveal"><span class="div-num">${sec.num}</span></div>
        <h1 class="display h1-lg rv-mask" style="--d:60ms">${esc(sec.title)}</h1>
        <div class="secbar reveal">
          <p>${esc(sec.desc)}</p>
        </div>
      </header>
      ${foot}
    </div>
  </section>`;
  }

  return `
  <section class="page secpage">
    <div class="wrap">
      ${crumb}

      <header class="chead">
        <div class="chead-top reveal">
          <span class="chead-count"><b>${unitTitle}</b> ${clientNum(clients.length)}</span>
          <span class="chead-year">Our ${plural} / 2026</span>
        </div>
        <h1 class="display h1-lg rv-mask" style="--d:60ms">${esc(sec.title)}</h1>
        <p class="chead-sub reveal">${esc(sec.desc)}</p>
      </header>

      <div class="featbar reveal"><span>Featured projects</span><span>${clientNum(feat.length)}</span></div>
      <div class="featgrid${feat.length === 1 ? ' is-single' : ''}" style="--fg-n:${feat.length}">${feat.map((p, i) => featuredBlock(sec, p, i)).join('')}</div>
      ${rest.length ? `<div class="morebar reveal"><span>More ${plural}</span><span>All ${plural}</span></div>
      <div class="clist">${rest.map((p, i) => clientRowFlat(sec, p, feat.length + i)).join('')}</div>` : ''}
      ${foot}
    </div>
  </section>`;
}

/* ---------------- section page ---------------- */
/* Every section with clients opens on the showcase; Event Visuals has none yet
   and keeps its plain page rather than showing an empty featured row. */
function sectionView(sec) {
  return sec.projects.length ? sectionShowcase(sec) : plainSectionView(sec);
}

/* ---------------- project (client) page ---------------- */

/* The branding board. Every slot is placed by its own column lines rather than
   by document order, so the spans are exact and the same on every client; the
   two-row composition on the right is the only block that stretches. A block
   with artwork is a link to that artwork and opens it full size; a block still
   waiting on artwork keeps its span and its label and draws the twelve column
   guides inside itself, so an empty slot reads as part of the grid rather than
   as a hole. */
const brandArt = p => (p.brand ? BRAND_SLOTS.filter(s => p.brand[s.k]) : []);
const brandCount = () => BRAND_SLOTS.length;

function brandBlock(p, s, i) {
  const a = p.brand && p.brand[s.k];
  const tone = (p.palette && p.palette[s.t]) || '#1A1A1A';
  const style = `--c1:${s.c1};--c2:${s.c2};--m1:${s.m1};--m2:${s.m2};--r:${s.r};--ar:${(a && a.ar) || s.ar};--d:${Math.min(i, 8) * 60}ms`;
  /* a block with artwork is a link to that artwork, opened full size; a block
     without it is a field of the client's own colour carrying the block's name
     and its one line, so the board reads as the set of assets it will hold */
  const frame = a
    ? `<a class="bblock-frame${a.fit === 'contain' ? ' is-contain' : ''}" href="${a.src}" data-block="${s.k}"
          aria-label="Open ${esc(s.label)} full size">
         <img src="${a.src}" alt="${esc(p.name)} — ${esc(s.label)}"${STILL ? '' : ' loading="lazy" decoding="async"'}>
         <span class="bblock-ov"><span>Open full size<i></i></span></span>
       </a>`
    : `<div class="bblock-frame is-tone" style="--bg:${tone}"></div>`;
  return `
    <figure class="bblock reveal${s.rows === 2 ? ' bblock--tall' : ''}" style="${style}">
      ${frame}
      <figcaption><span class="bblock-l">${esc(s.label)}</span></figcaption>
    </figure>`;
}

function brandBoard(p) {
  return `<div class="bbgrid">${BRAND_SLOTS.map((s, i) => brandBlock(p, s, i)).join('')}</div>
    <p class="bbfoot"><span>Column grid</span><span>Variable spans</span><span>Independent asset blocks</span><span>12</span></p>`;
}

function projectView(sec, p) {
  const idx = sec.projects.findIndex(x => x.id === p.id);
  const plates = p.pages.map((n, i) => `
    <figure class="plate rv-img reveal" style="--d:${Math.min(i, 6) * 70}ms">
      <a class="plate-frame" href="${plate(n)}" target="_blank" rel="noopener" aria-label="Open plate ${i + 1} full size">
        <img src="${plate(n)}" alt="${esc(p.name)} — plate ${i + 1}"${STILL ? '' : ' loading="lazy" decoding="async"'}>
      </a>
      <figcaption>
        <b>Plate ${String(i + 1).padStart(2, '0')}</b>
        <span class="plate-cap">${esc(p.name)} · ${esc(p.scope)}</span>
        <span>${String(i + 1).padStart(2, '0')} / ${String(p.pages.length).padStart(2, '0')}</span>
      </figcaption>
    </figure>`).join('');

  const prev = sec.projects[(idx - 1 + sec.projects.length) % sec.projects.length];
  const next = sec.projects[(idx + 1) % sec.projects.length];

  return `
  <section class="page projpage">
    <div class="wrap">
      <nav class="crumb" aria-label="Breadcrumb">
        <a href="#/">Home</a><i>/</i><a href="#/work/${sec.id}">${sec.title}</a><i>/</i><span>${esc(p.name)}</span>
      </nav>

      <header class="phead">
        <div class="phead-row">
          <span class="phead-sec">${sec.num} · ${sec.title}</span>
          <a class="phead-mark" href="#/" aria-label="Hassan Aboelnour, back to the top"><img class="white" src="assets/img/monogram.png" alt=""><img class="red" src="assets/img/monogram-red.png" alt=""></a>
          <span class="phead-right">
            <span class="phead-idx">${String(idx + 1).padStart(2, '0')} <em>/</em> ${String(sec.projects.length).padStart(2, '0')}</span>
            <span class="badges">${p.tools.map(t => `<b title="${toolName(t)}" aria-label="${toolName(t)}">${t}</b>`).join('')}</span>
          </span>
        </div>

        <div class="pkick reveal">
          <span>${esc(p.scope)}</span>
          <i></i>
          <span>${p.palette ? `${brandCount()} blocks` : `${p.pages.length} ${p.pages.length === 1 ? 'plate' : 'plates'}`}</span>
        </div>

        <div class="ptitle">
          <h1 class="display rv-mask" style="--d:80ms">${esc(p.name)}</h1>
        </div>
        ${p.intro ? `<p class="pintro">${esc(p.intro)}</p>` : ''}

        <dl class="pfacts rv-stagger">
          <div><dt>Client</dt><dd>${esc(p.name)}</dd></div>
          <div><dt>Sector</dt><dd>${esc(p.sector)}</dd></div>
          <div><dt>Scope</dt><dd>${esc(p.scope)}</dd></div>
          <div><dt>Tools</dt><dd>${p.tools.map(toolName).join(' · ')}</dd></div>
        </dl>
      </header>

      <div class="platebar reveal">
        <span>${p.palette ? 'The brand board' : 'Selected plates'}</span>
        <span>${p.palette ? '12 columns &middot; variable spans' : `01 &mdash; ${String(p.pages.length).padStart(2, '0')}`}</span>
      </div>

      ${p.palette ? brandBoard(p) : `<div class="plates">${plates}</div>`}

      <div class="pagefoot reveal">
        <a class="backlink" href="#/work/${sec.id}">Back to ${sec.title}<i></i></a>
        <div class="siblings">
          <a href="#/work/${sec.id}/${prev.id}"><span>Previous</span><b>${esc(prev.name)}</b></a>
          <a href="#/work/${sec.id}/${next.id}"><span>Next</span><b>${esc(next.name)}</b></a>
        </div>
      </div>
    </div>
  </section>`;
}

/* ---------------- social client page (plain grid) ---------------- */
function designTiles(sec, p, pages, offset) {
  return pages.map((n, i) => `
    <a class="gtile reveal" style="--d:${(i % 4) * 70}ms" href="#/work/${sec.id}/${p.id}/${n}"
       aria-label="${esc(p.name)} — design ${offset + i + 1}">
      <img src="${srcOf(p, n)}" alt="${esc(p.name)} — design ${offset + i + 1}"${STILL ? '' : ' loading="lazy" decoding="async"'}>
      <span class="gtile-ov"><span>Open design<i></i></span></span>
    </a>`).join('');
}

function socialView(sec, p) {
  /* the feed first, then one section per named campaign: each with its own
     label row and count, divided from the one before it */
  const sections = [];
  if (p.pages.length) sections.push({ name: 'The feed', pages: p.pages });
  (p.campaigns || []).forEach(c => { if (c.pages.length) sections.push({ name: c.name, pages: c.pages }); });

  const total = sections.reduce((n, s) => n + s.pages.length, 0);
  let offset = 0;
  const body = sections.map((s, i) => {
    const grid = `<div class="ggrid">${designTiles(sec, p, s.pages, offset)}</div>`;
    offset += s.pages.length;
    return `
      <section class="gsec">
        <div class="gbar${i ? ' gbar-camp' : ''} reveal">
          <span>${esc(s.name)}</span>
          <span>${s.pages.length} ${s.pages.length === 1 ? 'design' : 'designs'}</span>
        </div>
        ${grid}
      </section>`;
  }).join('');

  const i = sec.projects.findIndex(x => x.id === p.id);
  const prev = sec.projects[(i - 1 + sec.projects.length) % sec.projects.length];
  const next = sec.projects[(i + 1) % sec.projects.length];

  return `
  <section class="page socialpage">
    <div class="wrap">
      <nav class="crumb" aria-label="Breadcrumb">
        <a href="#/">Home</a><i>/</i><a href="#/work/${sec.id}">${sec.title}</a><i>/</i><span>${esc(p.name)}</span>
      </nav>

      <header class="shead">
        <div class="shead-grid${p.logo ? ' no-mark' : ''}">
          ${p.logo ? '' : `<span class="shead-logo reveal"><img src="${cover(p.slug)}" alt="${esc(p.name)}"></span>`}
          <div class="shead-id">
            <span class="shead-k reveal">${sec.num} · ${sec.title}</span>
            <h1 class="display rv-mask" style="--d:60ms">${esc(p.name)}</h1>
            ${p.intro ? `<p class="pintro">${esc(p.intro)}</p>` : ''}
          </div>
          <dl class="shead-meta rv-stagger">
            <div><dt>Sector</dt><dd>${esc(p.sector)}</dd></div>
            <div><dt>Scope</dt><dd>${esc(p.scope)}</dd></div>
            <div><dt>Designs</dt><dd>${String(total).padStart(2, '0')}</dd></div>
            <div><dt>Tools</dt><dd>${p.tools.map(toolName).join(' · ')}</dd></div>
          </dl>
        </div>
      </header>

      ${body}

      <div class="pagefoot reveal">
        <a class="backlink" href="#/work/${sec.id}">Back to ${sec.title}<i></i></a>
        <div class="siblings">
          <a href="#/work/${sec.id}/${prev.id}"><span>Previous</span><b>${esc(prev.name)}</b></a>
          <a href="#/work/${sec.id}/${next.id}"><span>Next</span><b>${esc(next.name)}</b></a>
        </div>
      </div>
    </div>
  </section>`;
}

/* ---------------- event page ---------------- */
/* An event page opens on the key visual: one wide rectangle across the content
   column, the artwork held whole inside it, then the designs under it in rows
   of four on the same 4:5 grid the social pages use. The key visual is design
   01 of the set, so it carries the same hover and the same click as every tile
   below it: nothing on the page is a dead rectangle. */
function eventView(sec, p) {
  const heroN = p.hero || p.pages[0];
  const rest = p.pages.filter(n => n !== heroN);
  const i = sec.projects.findIndex(x => x.id === p.id);
  const prev = sec.projects[(i - 1 + sec.projects.length) % sec.projects.length];
  const next = sec.projects[(i + 1) % sec.projects.length];
  const many = sec.projects.length > 1;
  /* with exactly two events the previous and the next are the same page, so the
     footer carries one link rather than the same one twice */
  const sibs = !many ? ''
    : prev.id === next.id
      ? `<a href="#/work/${sec.id}/${next.id}"><span>Next</span><b>${esc(next.name)}</b></a>`
      : `<a href="#/work/${sec.id}/${prev.id}"><span>Previous</span><b>${esc(prev.name)}</b></a>
          <a href="#/work/${sec.id}/${next.id}"><span>Next</span><b>${esc(next.name)}</b></a>`;

  return `
  <section class="page socialpage eventpage">
    <div class="wrap">
      <nav class="crumb" aria-label="Breadcrumb">
        <a href="#/">Home</a><i>/</i><a href="#/work/${sec.id}">${esc(sec.title)}</a><i>/</i><span>${esc(p.name)}</span>
      </nav>

      <header class="shead">
        <div class="shead-grid no-mark">
          <div class="shead-id">
            <span class="shead-k reveal">${sec.num} · ${esc(sec.title)}</span>
            <h1 class="display rv-mask" style="--d:60ms">${esc(p.name)}</h1>
            ${p.intro ? `<p class="pintro">${esc(p.intro)}</p>` : ''}
          </div>
          <dl class="shead-meta rv-stagger">
            <div><dt>Sector</dt><dd>${esc(p.sector)}</dd></div>
            <div><dt>Scope</dt><dd>${esc(p.scope)}</dd></div>
            <div><dt>Designs</dt><dd>${String(p.pages.length).padStart(2, '0')}</dd></div>
            <div><dt>Tools</dt><dd>${p.tools.map(toolName).join(' · ')}</dd></div>
          </dl>
        </div>
      </header>

      <figure class="ehero reveal">
        <a class="gtile ehero-tile" href="#/work/${sec.id}/${p.id}/${heroN}"
           aria-label="${esc(p.name)} — key visual">
          <picture class="ehero-pic">${p.artM && p.artM[String(heroN)] ? `<source media="(max-width:600px)" srcset="${p.artM[String(heroN)]}">` : ''}<img src="${srcOf(p, heroN)}" alt="${esc(p.name)} — key visual"${STILL ? '' : ' loading="lazy" decoding="async"'}></picture>
          <span class="gtile-ov"><span>Open design<i></i></span></span>
        </a>
      </figure>

      ${rest.length ? `<div class="ggrid">${designTiles(sec, p, rest, 1)}</div>` : ''}

      <div class="pagefoot reveal">
        <a class="backlink" href="#/work/${sec.id}">Back to ${esc(sec.title)}<i></i></a>
        ${sibs ? `<div class="siblings">${sibs}</div>` : ''}
      </div>
    </div>
  </section>`;
}

/* ---------------- the design viewer ---------------- */
/* A design opens over the page he is already on, the way Instagram opens a
   post: the page behind dims and softens, the design sits large on the left
   with a quiet panel of its own notes beside it, and the arrows live outside
   the whole thing, over the dimmed page, so he can flip without closing.
   Each design keeps its own address, so a single one can still be linked, and
   the back button closes the viewer instead of leaving the page. */
const VIEW = { sec: null, proj: null, pages: [], items: null, idx: 0, open: false, pushed: false, lastFocus: null, el: null };

const designPages = p => (p.pages || []).concat(...(p.campaigns || []).map(c => c.pages));

const CHEV = '<svg viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path d="M9.5 5.5 16 12l-6.5 6.5" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"/></svg>';
const CROSS = '<svg viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path d="M6 6l12 12M18 6L6 18" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round"/></svg>';

function mountViewer() {
  if (VIEW.el) return VIEW.el;
  const el = document.createElement('div');
  el.className = 'viewer';
  el.id = 'viewer';
  el.hidden = true;
  el.setAttribute('role', 'dialog');
  el.setAttribute('aria-modal', 'true');
  el.setAttribute('aria-label', 'Design viewer');
  el.innerHTML = `
    <div class="vwr-scrim" data-vwr-close></div>
    <div class="vwr-card">
      <figure class="vwr-fig"><picture class="vwr-pic"><source class="vwr-src" media="(max-width:600px)"><img class="vwr-img" alt=""></picture></figure>
      <aside class="vwr-panel">
        <header class="vwr-phead">
          <span class="vwr-k"></span>
          <span class="vwr-idx"><b>01</b><i></i><span>01</span></span>
        </header>
        <dl class="vwr-notes">
          <div><dt>The design</dt><dd data-note="what"></dd></div>
          <div><dt>The feeling</dt><dd data-note="feeling"></dd></div>
          <div><dt>The goal</dt><dd data-note="goal"></dd></div>
        </dl>
        <ul class="vwr-tags"></ul>
      </aside>
    </div>
    <div class="vwr-nav">
      <button class="vwr-btn vwr-prev" type="button" aria-label="Previous design">${CHEV}</button>
      <span class="vwr-mcount" aria-hidden="true"><b>01</b><i></i><span>01</span></span>
      <button class="vwr-btn vwr-next" type="button" aria-label="Next design">${CHEV}</button>
    </div>
    <button class="vwr-x" type="button" data-vwr-close aria-label="Close">${CROSS}</button>`;
  document.body.appendChild(el);

  el.addEventListener('click', e => {
    if (e.target.closest('[data-vwr-close]')) { e.preventDefault(); closeDesign(); return; }
    if (e.target.closest('.vwr-prev')) { e.preventDefault(); stepDesign(-1); return; }
    if (e.target.closest('.vwr-next')) { e.preventDefault(); stepDesign(1); }
  });

  let sx = 0, sy = 0;
  el.addEventListener('touchstart', e => {
    const t = e.changedTouches[0]; sx = t.clientX; sy = t.clientY;
  }, { passive: true });
  el.addEventListener('touchend', e => {
    const t = e.changedTouches[0], dx = t.clientX - sx, dy = t.clientY - sy;
    if (Math.abs(dx) > 48 && Math.abs(dx) > Math.abs(dy) * 1.4) stepDesign(dx < 0 ? 1 : -1);
  }, { passive: true });

  VIEW.el = el;
  return el;
}

const designHash = () => VIEW.items
  ? `#/work/${VIEW.sec.id}/${VIEW.proj.id}/${VIEW.items[VIEW.idx].k}`
  : `#/work/${VIEW.sec.id}/${VIEW.proj.id}/${VIEW.pages[VIEW.idx]}`;
const two = n => String(n).padStart(2, '0');

function showDesign(idx) {
  const el = VIEW.el, img = $('.vwr-img', el);
  VIEW.idx = (idx + VIEW.pages.length) % VIEW.pages.length;
  const n = VIEW.pages[VIEW.idx];
  const item = VIEW.items ? VIEW.items[VIEW.idx] : null;
  const src = item ? item.src : srcOf(VIEW.proj, n);
  el.classList.toggle('is-block', !!VIEW.items);
  const setBar = () => {
    if (!img.naturalWidth) return;
    const r = img.naturalWidth / img.naturalHeight;
    el.style.setProperty('--bar', Math.min(3.6, Math.max(0.62, r)).toFixed(3));
    /* artwork wider than a plate is a band: the frame takes its proportions so
       the artwork fills it edge to edge instead of sitting in a portrait box
       with dark bars above and below */
    el.classList.toggle('is-band', !item && r > 1.2);
  };
  const srcM = (!item && VIEW.proj.artM && VIEW.proj.artM[String(n)]) || '';
  const sM = $('.vwr-src', el);
  if (sM) { if (srcM) sM.setAttribute('srcset', srcM); else sM.removeAttribute('srcset'); }
  if (img.getAttribute('src') !== src) {
    img.classList.add('is-swapping');
    img.onload = () => { img.classList.remove('is-swapping'); setBar(); };
    img.src = src;
  } else setBar();
  img.alt = item ? `${VIEW.proj.name} — ${item.label}` : `${VIEW.proj.name} — design ${VIEW.idx + 1}`;

  const note = item ? item.note : designNote(VIEW.proj, n);
  $('.vwr-k', el).textContent = `${VIEW.proj.name} · ${VIEW.sec.title}`;
  ['what', 'feeling', 'goal'].forEach(k => {
    const dd = $(`[data-note="${k}"]`, el);
    if (!dd) return;
    dd.textContent = note[k] || '';
    const row = dd.closest('div');
    if (row) row.hidden = !dd.textContent;
  });
  const tags = $('.vwr-tags', el);
  tags.innerHTML = (note.tags || []).map(t => `<li>${esc(t)}</li>`).join('');
  tags.hidden = !(note.tags && note.tags.length);

  $$('.vwr-idx b, .vwr-mcount b', el).forEach(b => { b.textContent = two(VIEW.idx + 1); });
  $$('.vwr-idx span, .vwr-mcount span', el).forEach(b => { b.textContent = two(VIEW.pages.length); });
  el.classList.toggle('is-single', VIEW.pages.length < 2);

  if (VIEW.open && location.hash !== designHash()) history.replaceState(null, '', designHash());
  if (VIEW.items) return;
  [1, -1].forEach(d => {
    const im = new Image();
    im.src = srcOf(VIEW.proj, VIEW.pages[(VIEW.idx + d + VIEW.pages.length) % VIEW.pages.length]);
  });
}

function openDesign(sec, proj, n, pushed) {
  const pages = designPages(proj);
  const idx = pages.indexOf(Number(n));
  if (idx < 0) return;
  const el = mountViewer();
  VIEW.sec = sec; VIEW.proj = proj; VIEW.pages = pages; VIEW.items = null;
  if (!VIEW.open) {
    VIEW.lastFocus = pushed ? document.activeElement : null;
    VIEW.pushed = !!pushed;
    document.documentElement.style.setProperty('--sbw', (window.innerWidth - document.documentElement.clientWidth) + 'px');
    document.documentElement.classList.add('is-viewer');
    el.hidden = false;
    void el.offsetWidth;
    el.classList.add('is-open');
    VIEW.open = true;
  }
  showDesign(idx);
  $('.vwr-x', el).focus({ preventScroll: true });
}

/* A branding block opens the same viewer the social designs use, but the list
   is the client's own asset blocks rather than numbered plates, so he can flip
   through the board from one block to the next without going back. */
function brandItems(p) {
  return BRAND_SLOTS.filter(s => p.brand && p.brand[s.k]).map(s => ({
    k: s.k,
    label: s.label,
    src: p.brand[s.k].src,
    note: { what: s.cap || s.label, tags: [s.label, p.scope] }
  }));
}

function openBlock(sec, proj, k, pushed) {
  const items = brandItems(proj);
  const idx = items.findIndex(x => x.k === k);
  if (idx < 0) return;
  const el = mountViewer();
  VIEW.sec = sec; VIEW.proj = proj; VIEW.items = items; VIEW.pages = items.map((x, i) => i);
  if (!VIEW.open) {
    VIEW.lastFocus = pushed ? document.activeElement : null;
    VIEW.pushed = !!pushed;
    document.documentElement.style.setProperty('--sbw', (window.innerWidth - document.documentElement.clientWidth) + 'px');
    document.documentElement.classList.add('is-viewer');
    el.hidden = false;
    void el.offsetWidth;
    el.classList.add('is-open');
    VIEW.open = true;
  }
  showDesign(idx);
  $('.vwr-x', el).focus({ preventScroll: true });
}

/* one entry point for a deep link: a branding block key is letters, a design is
   a number, so the token alone says which of the two the address means */
function openToken(sec, proj, token, pushed) {
  if (proj && proj.brand && /^[a-z]+$/.test(String(token))) openBlock(sec, proj, String(token), pushed);
  else openDesign(sec, proj, token, pushed);
}

function stepDesign(dir) {
  if (!VIEW.open) return;
  showDesign(VIEW.idx + dir);
}

function closeDesign(opts) {
  opts = opts || {};
  if (!VIEW.open) return;
  const el = VIEW.el;
  VIEW.open = false;
  el.classList.remove('is-open');
  document.documentElement.classList.remove('is-viewer');
  const finish = () => { if (!VIEW.open) { el.hidden = true; el.classList.remove('is-single'); } };
  if (opts.immediate) finish();
  else {
    const onEnd = e => { if (e.target === el) { el.removeEventListener('transitionend', onEnd); finish(); } };
    el.addEventListener('transitionend', onEnd);
    setTimeout(finish, 460);
  }
  if (VIEW.lastFocus && VIEW.lastFocus.isConnected) VIEW.lastFocus.focus({ preventScroll: true });
  VIEW.lastFocus = null;
  if (opts.syncUrl !== false) {
    if (VIEW.pushed) { VIEW.pushed = false; history.back(); }
    else history.replaceState(null, '', `#/work/${VIEW.sec.id}/${VIEW.proj.id}`);
  }
}

document.addEventListener('keydown', e => {
  if (!VIEW.open) return;
  if (e.key === 'Escape') { e.preventDefault(); closeDesign(); return; }
  if (e.key === 'ArrowRight') { e.preventDefault(); stepDesign(1); return; }
  if (e.key === 'ArrowLeft') { e.preventDefault(); stepDesign(-1); return; }
  if (e.key === 'Tab') {
    const stops = $$('.vwr-prev,.vwr-next,.vwr-x', VIEW.el).filter(b => b.offsetParent !== null);
    if (!stops.length) return;
    const i = stops.indexOf(document.activeElement);
    e.preventDefault();
    const next = e.shiftKey ? (i <= 0 ? stops.length - 1 : i - 1) : (i === stops.length - 1 ? 0 : i + 1);
    stops[next].focus({ preventScroll: true });
  }
});

/* ---------------- contact page ---------------- */
function contactView() {
  return closeSection('page-close');
}

/* ---------------- home scroll memory ---------------- */
/* Home is a long page and the sections sit at the bottom of it, so leaving for a
   project and coming back has to put him where he was instead of at the top.
   Only the home page records a position and only the home page restores one:
   every other page still opens at its top, and a position measured on another
   page is never borrowed, because nothing but home ever writes this down. */
let homeY = 0;
let homeSeen = false;
let restoreRun = 0;
let restoreStop = null;
/* the mark asks for the very top of home rather than the spot he left, and the
   router reads this once it has landed there */
let topOnHome = false;

const onHome = () => document.documentElement.classList.contains('is-home');

/* html sets scroll-behavior:smooth, so a jump has to ask for 'instant' by name
   or the browser slides him instead of putting him there */
const jumpTo = t => window.scrollTo({ top: t, behavior: 'instant' });

const cancelRestore = () => { if (restoreStop) restoreStop(); restoreStop = null; };

function noteHomeScroll() {
  if (!onHome()) return;
  homeY = Math.max(0, Math.round(window.scrollY));
  homeSeen = true;
}

/* Restore once the page is laid out, then keep holding the spot while the
   browser finishes loading what sits above it: a tile or a logo that lands late
   moves the whole page down, and without the second pass the restore would end
   up short of where he was. The moment he scrolls, types or swipes himself, the
   holding stops so it can never fight him. */
function restoreHomeScroll() {
  const y = homeY;
  cancelRestore();
  if (!homeSeen || y < 2) { jumpTo(0); return; }
  const run = ++restoreRun;
  let lastH = -1, still = 0, frames = 0;
  const stop = () => {
    restoreRun++;
    restoreStop = null;
    window.removeEventListener('wheel', stop);
    window.removeEventListener('touchstart', stop);
    window.removeEventListener('keydown', stop);
  };
  restoreStop = stop;
  const put = () => { if (run === restoreRun) jumpTo(y); };
  const tick = () => {
    if (run !== restoreRun) return;
    frames++;
    const h = document.documentElement.scrollHeight;
    if (h === lastH) still++; else { still = 0; lastH = h; }
    if (Math.abs(window.scrollY - y) > 1) put();
    if (still < 5 && frames < 90) requestAnimationFrame(tick);
    else stop();
  };
  put();
  requestAnimationFrame(tick);
  window.addEventListener('wheel', stop, { passive: true });
  window.addEventListener('touchstart', stop, { passive: true });
  window.addEventListener('keydown', stop);
}

/* ---------------- router ---------------- */
let entranceBound = false;
let firstRoute = true;
let renderedKey = null;      /* which client page is currently in the DOM */
let renderedSec = null;      /* and which section/project it belongs to */
let renderedProj = null;
let pendingDesign = null;    /* a design to open once its page has rendered */

/* ---------------- the client showcase, inside every section ---------------- */
/* Each section page opens with the same shape: a header carrying the section's
   own count, the first three of its clients as featured blocks, then every
   remaining client as one row. The order is the order the section already uses,
   and the count is that section's own count, so a client that also appears in
   another section is simply on that other page too. */

/* a featured block stands in for a cover he has not sent yet: a field of that
   client's own colour, sampled off its current cover and lifted where the cover
   is too dark to hold type on the page. A real cover drops into the same box,
   fills it, and the name keeps a gradient under it so it stays readable. */
const CLIENT_TONES = {
  'wood-b': '#E0D0C0', 'woodys': '#A00000', 'elghrabawy': '#B0B0B0', 'salint': '#F07010',
  'crepe': '#1E2A40', 'the-bun': '#607040', 'banino': '#F0C070', 'crave': '#E0A0C0',
  'koffee-rise': '#E0D0C0', 'half-million': '#D0B090', 'shiba-dental': '#D0C0B0',
  'g-empire': '#C0A070', 'chicken-cheese': '#B07010', 'crepe-outdoor': '#1E2A40',
  'crepe-menus': '#1E2A40', 'harrods': '#507040', 'la-rosetto': '#A02020', 'pizza-pino': '#B03020',
  'world-cup': '#1B2B45', 'gta-iv': '#F5B8CB'
};

const clientNum = n => String(n).padStart(2, '0');

/* ink that stays legible on a client's colour: dark on the light tones, light on
   the deep ones, so the name in a featured block reads whichever colour it took */
function clientInk(hex) {
  const n = parseInt(hex.slice(1), 16);
  const l = (0.2126 * (n >> 16 & 255) + 0.7152 * (n >> 8 & 255) + 0.0722 * (n & 255)) / 255;
  return l > 0.58 ? '#171412' : '#F4F1EC';
}

/* what the site already knows about a client, in the order it knows it: the
   group it sits in on the social page, then its sector, then its script word.
   Nothing here is invented; a client with none of the three simply shows its
   section. */
const clientCategory = (sec, p) => {
  const g = (sec.groups || []).find(x => x.ids.includes(p.id));
  return (g && g.label) || p.sector || p.script || sec.title;
};

function featuredBlock(sec, p, i) {
  const tone = CLIENT_TONES[p.id] || '#1A1A1A';
  return `
        <a class="feat reveal" href="#/work/${sec.id}/${p.id}" style="--d:${i * 70}ms">
          <span class="feat-cover" style="--bg:${tone};--ink:${clientInk(tone)}">
            <span class="feat-mark">Featured / ${clientNum(i + 1)}</span>
            <span class="feat-name">${esc(p.name)}</span>
            <span class="feat-ov"><span>Open ${sec.unit || 'client'}<i></i></span></span>
          </span>
          <span class="feat-foot"><b>${esc(p.name)}</b><i>/</i><em>${esc(clientCategory(sec, p))}</em></span>
        </a>`;
}

function clientRowFlat(sec, p, i) {
  return `
        <a class="crow reveal" style="--d:${(i % 4) * 50}ms" href="#/work/${sec.id}/${p.id}">
          <span class="crow-t">
            <span class="crow-name"><b>${clientNum(i + 1)}</b><em>${esc(p.name)}</em></span>
            <span class="crow-cat">${esc(clientCategory(sec, p))}</span>
          </span>
          <span class="crow-go" aria-hidden="true">${CHEV}</span>
        </a>`;
}

function route() {
  /* the page still on screen is the one we are leaving: if it is home, this is
     the last chance to read where he had got to on it */
  noteHomeScroll();
  let path = location.hash.replace(/^#\/?/, '').split('/').filter(Boolean);
  if (params.get('v')) path = params.get('v').split('/').filter(Boolean);
  if (VIEW.open && !(path[0] === 'work' && VIEW.sec && path[1] === VIEW.sec.id && path[2] === VIEW.proj.id)) {
    closeDesign({ syncUrl: false, immediate: true });
  }

  let html, sec = null, proj = null, key = null;

  if (path[0] === 'work' && path[1] && findSec(path[1])) {
    sec = findSec(path[1]);
    if (path[2]) {
      const found = findProj(path[1], path[2]);
      if (found.proj) {
        proj = found.proj;
        key = sec.id + '/' + proj.id;
        /* the viewer sits on top of the client page: when that page is already
           the one on screen, opening or closing a design only toggles the
           overlay, so the page underneath is never re-rendered and his scroll
           position is never disturbed */
        if (key === renderedKey) {
          if (path[3]) openToken(sec, proj, path[3], true);
          else if (VIEW.open) closeDesign({ syncUrl: false });
          return;
        }
        html = sec.layout === 'grid' ? socialView(sec, proj)
          : sec.layout === 'event' ? eventView(sec, proj)
          : projectView(sec, proj);
        pendingDesign = path[3] || null;
      }
    }
    if (!html) html = sectionView(sec);
  } else if (path[0] === 'contact') {
    html = contactView();
  } else {
    html = homeView();
  }

  if (firstRoute) { view.innerHTML = html; firstRoute = false; }
  else {
    view.classList.add('is-swapping');
    view.innerHTML = html;
    requestAnimationFrame(() => requestAnimationFrame(() => view.classList.remove('is-swapping')));
  }
  document.documentElement.classList.toggle('is-home', !sec && path[0] !== 'contact');
  document.documentElement.classList.toggle('is-proj', !!proj);

  $$('#navlinks a').forEach(a => {
    a.classList.toggle('is-on', sec ? a.dataset.sec === sec.id : a.dataset.sec === path[0]);
  });

  if (!sec && path[0] !== 'contact') {
    initEntrance();
    initBento();
  }
  initReveals();
  initSummaryMarks();
  spyNav();

  const only = params.get('only');
  if (only) {
    $$('#view > section').forEach(x => { if (x.id !== only) x.style.display = 'none'; });
  }
  if (!params.get('v')) {
    if (onHome()) {
      /* the mark goes to the very top of home; everything else that arrives at
         home goes back to where he was standing on it */
      if (topOnHome) { topOnHome = false; cancelRestore(); jumpTo(0); }
      else restoreHomeScroll();
    } else window.scrollTo({ top: 0, behavior: 'instant' in window ? 'instant' : 'auto' });
  }

  renderedKey = key;
  renderedSec = sec;
  renderedProj = proj;
  if (pendingDesign) { const n = pendingDesign; pendingDesign = null; openToken(sec, proj, n, false); }
}

/* ---------------- entrance ---------------- */
let ent, art, figure, veil, lockup, cue;

function initEntrance() {
  ent = $('#entrance');
  if (!ent) return;
  art = $('.art', ent); veil = $('.veil', ent); lockup = $('.lockup', ent); cue = $('.cue', ent);
  requestAnimationFrame(() => ent.classList.add('is-in'));
  ent.style.setProperty('--out', '0');
}

/* The hero does not stop and hand over to the summary, it dissolves: the pin
   loses opacity across the last stretch of the entrance so the summary reads as
   the same move continuing, with the page grid already running underneath. */
function entranceFade() {
  if (!ent || !ent.isConnected) return;
  const vh = window.innerHeight || 900;
  const travel = Math.max(1, (ent.offsetHeight || vh) - vh);
  const p = Math.min(1, Math.max(0, window.scrollY / travel));
  const t = Math.min(1, Math.max(0, (p - 0.08) / 0.92));
  const e = t * t * (3 - 2 * t);
  ent.style.setProperty('--out', e.toFixed(4));
}

/* ---------------- home interactions ---------------- */
function initBento() {
  const bento = $('#bento');
  if (!bento) return;
  $$('.chip').forEach(chip => {
    chip.addEventListener('click', () => {
      $$('.chip').forEach(c => c.classList.toggle('is-on', c === chip));
      const f = chip.dataset.filter;
      const filtered = f !== 'all';
      bento.classList.toggle('is-filtered', filtered);
      $$('.tile', bento).forEach(t => {
        t.style.display = (!filtered || t.dataset.cat === f) ? '' : 'none';
      });
    });
  });
}

/* ---------------- reveals ---------------- */
/* Every block arrives as it enters the viewport instead of being present from
   the first frame. The check is a rect scan on scroll rather than an
   IntersectionObserver, because a masked headline has a clipped (zero area)
   box and an observer would never fire for it. Anything already on screen at
   load is released on the next frame so its transition still plays. */
let rvPending = [];
let rvTicking = false;
const REDUCED = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
const RV = '.reveal,.rv-mask,.rv-stagger,.rv-img';

function rvScan() {
  if (!rvPending.length) return;
  const vh = window.innerHeight || 800;
  rvPending = rvPending.filter(el => {
    if (!el.isConnected) return false;
    const r = el.getBoundingClientRect();
    if (r.top < vh * 0.94 && r.bottom > -60) { el.classList.add('in'); return false; }
    return true;
  });
  if (!rvPending.length) {
    window.removeEventListener('scroll', rvOnScroll);
    window.removeEventListener('resize', rvOnScroll);
  }
}

function rvOnScroll() {
  if (rvTicking) return;
  rvTicking = true;
  requestAnimationFrame(() => { rvTicking = false; rvScan(); });
}

function initReveals() {
  // number the children of every stagger group so CSS can delay them in order
  $$('.rv-stagger').forEach(group => {
    Array.from(group.children).forEach((child, i) => {
      if (!child.style.getPropertyValue('--i')) child.style.setProperty('--i', Math.min(i, 9));
    });
  });

  const targets = $$(RV);
  window.removeEventListener('scroll', rvOnScroll);
  window.removeEventListener('resize', rvOnScroll);

  if (STILL || REDUCED) { targets.forEach(el => el.classList.add('in')); rvPending = []; return; }

  rvPending = targets;
  window.addEventListener('scroll', rvOnScroll, { passive: true });
  window.addEventListener('resize', rvOnScroll, { passive: true });
  requestAnimationFrame(rvScan);
}

/* Every monogram on the site behaves like the nav one: it reacts on hover, and
   clicking it is the one way to reach the absolute top of home, from any page,
   a design or the middle of home itself. Delegated, because the views are
   re-rendered on every route change. */
document.addEventListener('click', e => {
  const mark = e.target.closest && e.target.closest('.brand,.phead-mark,.lockup .mark');
  if (!mark) return;
  const here = !location.hash || location.hash === '#' || location.hash === '#/';
  cancelRestore();
  if (here) { e.preventDefault(); topOnHome = false; jumpTo(0); return; }
  /* not home: let the link run, and the router puts him at the top when it
     lands rather than at the spot he last left */
  topOnHome = true;
});

/* A branding block is a real link to its artwork, so it still opens in a new
   tab with scripts off; here it opens the viewer instead, the way a social
   design does, and the address becomes that block's own. */
document.addEventListener('click', e => {
  const a = e.target.closest && e.target.closest('.bblock-frame[data-block]');
  if (!a || !renderedSec || !renderedProj) return;
  if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || e.button) return;
  e.preventDefault();
  history.pushState(null, '', `#/work/${renderedSec.id}/${renderedProj.id}/${a.dataset.block}`);
  openBlock(renderedSec, renderedProj, a.dataset.block, true);
});

/* ---------------- summary marker ---------------- */
/* The key phrases are not red text. Each one gets a red marker stroke drawn
   behind it, left to right, one after another as the copy comes into view,
   and it stays put: the run happens once per page load, never on scroll back. */
let marksDone = false;
function initSummaryMarks() {
  const body = $('#summary .sum-body');
  if (!body) return;
  const marks = $$('.hl', body);
  if (!marks.length) return;

  marks.forEach((m, i) => {
    m.style.setProperty('--mk', 'var(--mk' + ((i % 3) + 1) + ')');
    const w = m.getBoundingClientRect().width || 140;
    m.style.setProperty('--dur', Math.round(Math.min(560, Math.max(300, 250 + w * 0.6))) + 'ms');
    m.style.setProperty('--delay', Math.round(i * 150) + 'ms');
  });

  const settle = () => marks.forEach(m => m.classList.add('is-marked'));
  if (STILL || REDUCED || marksDone) {
    marks.forEach(m => { m.style.setProperty('--dur', '0ms'); m.style.setProperty('--delay', '0ms'); });
    settle(); return;
  }

  const go = () => { if (marksDone) return; marksDone = true; settle(); };
  const off = () => {
    window.removeEventListener('scroll', onScroll2);
    window.removeEventListener('resize', onScroll2);
  };
  let ticking2 = false;
  function onScroll2() {
    if (ticking2) return;
    ticking2 = true;
    requestAnimationFrame(() => {
      ticking2 = false;
      if (!body.isConnected) { off(); return; }
      const r = body.getBoundingClientRect();
      const vh = window.innerHeight || 800;
      if (r.top < vh * 0.82 && r.bottom > 0) { off(); setTimeout(go, 340); }
    });
  }
  window.addEventListener('scroll', onScroll2, { passive: true });
  window.addEventListener('resize', onScroll2);
  onScroll2();
}

/* ---------------- nav state ---------------- */
const nav = $('#nav');

function spyNav() {
  if (nav) nav.classList.toggle('is-stuck', window.scrollY > 40 || !document.documentElement.classList.contains('is-home'));
}

let ticking = false;
function onScroll() {
  if (ticking) return;
  ticking = true;
  requestAnimationFrame(() => {
    spyNav();
    entranceFade();
    noteHomeScroll();
    ticking = false;
  });
}

window.addEventListener('scroll', onScroll, { passive: true });
window.addEventListener('resize', onScroll);

window.addEventListener('hashchange', route);
route();
