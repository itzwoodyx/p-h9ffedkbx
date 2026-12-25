/* ============================================================
   Hassan Aboelnour — portfolio
   Hierarchy: home → section → client page. One hash route each,
   so every level is linkable and the back button always works.
   ============================================================ */

const params = new URLSearchParams(location.search);
const STILL = params.has('still');
if (STILL) document.documentElement.classList.add('still');

/* ---------------- data ---------------- */

const plate = n => `assets/art/p${String(n).padStart(2, '0')}.jpg`;
const cover = slug => `assets/img/covers2/${slug}.jpg`;

const SECTIONS = [
  {
    id: 'branding', num: '01', title: 'Branding', script: 'identities', layout: 'plates',
    blurb: 'Marks, palettes and packaging, built from the ground up.',
    projects: [
      { id: 'wood-b', name: 'Wood-B : Together', script: 'local brand', slug: 'wood-b',
        sector: 'Lifestyle · phone cases and accessories',
        scope: 'Identity · Packaging', tools: ['Ai', 'Ps'], pages: [5] },
      { id: 'woodys', name: "Woody's", script: 'tech & gaming', slug: 'woodys',
        sector: 'Tech and gaming retail',
        scope: 'Identity · Product art', tools: ['Ai', 'Ps'], pages: [6] },
      { id: 'elghrabawy', name: 'Elghrabawy', script: 'photography', slug: 'elghrabawy',
        sector: 'Commercial photography studio',
        scope: 'Logo · Identity', tools: ['Ai', 'Ps'], pages: [7] },
      { id: 'salint', name: 'Salint Games', script: 'games', slug: 'salint',
        sector: 'Games studio',
        scope: 'Logo · Identity', tools: ['Ai', 'Ps'], pages: [8] }
    ]
  },
  {
    id: 'social', num: '02', title: 'Social Media', script: 'social media', layout: 'grid',
    blurb: 'Feeds, post systems and templates, client by client.',
    projects: [
      { id: 'crepe', name: 'The Crepe Company', script: 'restaurant', slug: 'crepe',
        sector: 'Restaurant · crepes and pizza', scope: 'Social system · Feed',
        tools: ['Ai', 'Ps'], pages: [11, 12, 13, 14] },
      { id: 'the-bun', name: 'The Bun', script: 'burgers', slug: 'the-bun',
        sector: 'Burger restaurant', scope: 'Social system · Feed',
        tools: ['Ai', 'Ps'], pages: [15, 16, 17, 18] },
      { id: 'banino', name: 'Banino', script: 'food', slug: 'banino',
        sector: 'Food brand · tacos and loaded fries', scope: 'Social system · Feed',
        tools: ['Ai', 'Ps'], pages: [19, 20, 21] },
      { id: 'crave', name: 'Crave', script: 'café', slug: 'crave',
        sector: 'Café', scope: 'Social system · Feed',
        tools: ['Ai', 'Ps'], pages: [22, 23] },
      { id: 'koffee-rise', name: 'Koffee Rise', script: 'café', slug: 'koffee-rise',
        sector: 'Café', scope: 'Social system · Feed',
        tools: ['Ai', 'Ps'], pages: [24] },
      { id: 'half-million', name: 'Half Million', script: 'perfume', slug: 'half-million',
        sector: 'Perfume', scope: 'Social system · Feed',
        tools: ['Ai', 'Ps'], pages: [25, 26, 27] },
      { id: 'shiba-dental', name: 'Shiba Dental', script: 'clinic', slug: 'shiba-dental',
        sector: 'Dental clinic', scope: 'Social system · Feed',
        tools: ['Ai', 'Ps'], pages: [28] },
      { id: 'g-empire', name: 'G-Empire', script: 'retail', slug: 'g-empire',
        sector: 'Retail brand · business solutions', scope: 'Social system · Feed',
        tools: ['Ai', 'Ps'], pages: [31] },
      { id: 'wood-b-social', name: 'Wood-B : Together', script: 'local brand', slug: 'wood-b',
        sector: 'Lifestyle · phone cases and accessories', scope: 'Social system · Feed',
        tools: ['Ai', 'Ps'], pages: [29, 30] },
      { id: 'two-world', name: '2 World', script: 'world cup 2026', slug: 'two-world',
        sector: 'Restaurant · World Cup 2026', scope: 'Campaign · Social',
        tools: ['Ai', 'Ps'], pages: [],
        campaigns: [{ name: 'World Cup 2026', pages: [9, 10] }] }
    ]
  },
  {
    id: 'menus', num: '03', title: 'Menus', script: 'print & digital', layout: 'plates',
    blurb: 'Menus laid out to be read fast, in print and on the phone.',
    projects: [
      { id: 'crepe-menus', name: 'The Crepe Company', script: 'menus', slug: 'crepe',
        sector: 'Restaurant · crepes and pizza', scope: 'Menu · Print',
        tools: ['Ai', 'Ps'], pages: [33] },
      { id: 'harrods', name: 'Harrods Pizza', script: 'menus', slug: 'harrods',
        sector: 'Pizza restaurant · menu', scope: 'Menu · Print',
        tools: ['Ai', 'Ps'], pages: [35] },
      { id: 'la-rosetto', name: 'La Rosto', script: 'menus', slug: 'la-rosto',
        sector: 'Pizza restaurant · menu', scope: 'Menu · Print',
        tools: ['Ai', 'Ps'], pages: [36] },
      { id: 'pizza-pino', name: 'Pizza Pino', script: 'menus', slug: 'pizza-pino',
        sector: 'Pizza restaurant · menu', scope: 'Menu · Print',
        tools: ['Ai', 'Ps'], pages: [37] }
    ]
  },
  {
    id: 'outdoors', num: '04', title: 'Outdoors', script: 'on the street', layout: 'plates',
    blurb: 'Work made for the street, the branch and the launch.',
    projects: [
      { id: 'chicken-cheese', name: 'Chicken & Cheese', script: 'outdoor', slug: 'ev-chicken',
        sector: 'Restaurant · outdoor campaign', scope: 'Outdoor · Poster',
        tools: ['Ai', 'Ps'], pages: [32] },
      { id: 'crepe-outdoor', name: 'The Crepe Company', script: 'shop front', slug: 'crepe',
        sector: 'Restaurant · branch launch', scope: 'Outdoor · Signage',
        tools: ['Ai', 'Ps'], pages: [34] }
    ]
  }
];

const ALL = SECTIONS.flatMap(s => s.projects.map(p => ({ ...p, sec: s })));
const findSec = id => SECTIONS.find(s => s.id === id);
const findProj = (secId, pid) => {
  const s = findSec(secId);
  return s ? { sec: s, proj: s.projects.find(p => p.id === pid) } : {};
};

const CLIENTS = ['Wood-B', "Woody's", 'Elghrabawy', 'Salint Games', '2 World', 'The Crepe Company',
  'The Bun', 'Banino', 'Crave', 'Koffee Rise', 'Half Million', 'Shiba Dental', 'G-Empire',
  'Harrods Pizza', 'La Rosto', 'Pizza Pino', 'Chicken & Cheese'];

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

/* ---------------- home ---------------- */
function homeView() {
  // the drawer: Branding is the open folder, the other three are closed above it
  const openSec = SECTIONS[0];
  const backSecs = SECTIONS.slice(1).reverse();
  const tabPos = ['left', 'right', 'mid'];
  const closedRows = backSecs.map((s, i) => `
    <a class="folder closed f${4 - i}" href="#/work/${s.id}">
      <span class="ftab ${tabPos[i]}"><b>${s.num}</b>${s.title}</span>
    </a>`).join('');
  const nClients = openSec.projects.length;
  const clientCells = openSec.projects.slice(0, 4).map(p => `
      <span class="fcell"><b>${esc(p.name)}</b><em>${esc(p.sector.split('·')[0].trim())}</em></span>`).join('');
  const strip = `
    ${closedRows}
    <a class="folder open f1" href="#/work/${openSec.id}">
      <span class="ftab left"><b>${openSec.num}</b>${openSec.title}</span>
      <span class="fcontents">
        <span class="fmeta"><b>${openSec.num}</b><em>${esc(openSec.script)}</em></span>
        <span class="fcount">${String(nClients).padStart(2, '0')} ${nClients === 1 ? 'client' : 'clients'}</span>
        <span class="ftitle">${esc(openSec.blurb)}</span>
        <span class="flist">${clientCells}</span>
      </span>
    </a>`;

  const marquee = arr => arr.map(c => `<span>${esc(c)}</span>`).join('');

  return `
  <!-- ENTRANCE: image alone → the figure falls → PORTFOLIO arrives -->
  <section class="entrance" id="entrance">
    <div class="pin">
      <img class="art" src="assets/img/hero-plate.jpg" alt="">
      <img class="figure" src="assets/img/figure-crop.png" alt="Falling figure from Hassan Aboelnour's portfolio cover.">
      <div class="veil" aria-hidden="true"></div>

      <div class="lockup">
        <img class="mark" src="assets/img/monogram.png" alt="">
        <div class="lockup-name">Hassan Aboelnour</div>
        <div class="lockup-word">
          <img class="script-img" src="assets/img/script-woods.png" alt="" aria-hidden="true">
          <h1 class="word">Portfolio</h1>
        </div>
        <div class="lockup-role">Graphic Designer — Branding · Social · Menus</div>
      </div>

      <div class="cue" aria-hidden="true"><span></span></div>
    </div>
  </section>

  <!-- CLIENTS -->
  <section class="clients" id="clients" aria-label="Clients">
    <div class="clab">Clients &amp; brands</div>
    <div class="marquee">
      <div class="marquee-track">${marquee(CLIENTS)}${marquee(CLIENTS)}</div>
    </div>
    <div class="marquee marquee-rev">
      <div class="marquee-track">${marquee(CLIENTS.slice().reverse())}${marquee(CLIENTS.slice().reverse())}</div>
    </div>
  </section>

  <!-- SECTIONS -->
  <section class="sections" id="sections">
    <div class="eyebrow reveal"><b>01</b><i></i>Sections</div>
    <div class="sec-top reveal">
      <h2 class="display h2-lg">Enter a<br>section</h2>
      <p class="sec-lead">Four sections, each its own page: the clients in it, then each client's own work.</p>
    </div>
    <div class="deck reveal">${strip}</div>
  </section>

  <!-- CONTACT -->
  <section class="contact" id="contact">
    <div class="eyebrow reveal"><b>02</b><i></i>Contact</div>
    <div class="contact-inner reveal">
      <div class="title title-center">
        <span class="script">let's talk</span>
        <h2 class="word display">Have a brand<br>to build?</h2>
      </div>
      <a class="mail" href="mailto:hassan7772300@gmail.com">hassan7772300@gmail.com</a>
      <div class="contact-meta">
        <a href="tel:+201206988079">+201206988079</a>
        <a href="https://www.behance.net/itzwo_ody" target="_blank" rel="noopener">Behance</a>
        <a href="https://www.instagram.com/itzwo_ody" target="_blank" rel="noopener">Instagram</a>
        <span>Egypt</span>
        <span>Open for work</span>
      </div>
    </div>
  </section>`;
}

/* ---------------- section page ---------------- */
function sectionView(sec) {
  const rows = sec.projects.map((p, i) => `
    <a class="prow" href="#/work/${sec.id}/${p.id}">
      <span class="prow-n">${String(i + 1).padStart(2, '0')}</span>
      <span class="prow-thumb"><img src="${cover(p.slug)}" alt="" loading="lazy"></span>
      <span class="prow-t">
        <b>${esc(p.name)}</b>
        <em class="script">${esc(p.script)}</em>
      </span>
      <span class="prow-meta">${esc(p.scope)}<br><span>${countOf(p)} ${sec.layout === 'grid' ? (countOf(p) === 1 ? 'design' : 'designs') : (countOf(p) === 1 ? 'plate' : 'plates')} · ${p.tools.join(' ')}</span></span>
      <span class="prow-go">Open<i></i></span>
    </a>`).join('');

  const idx = SECTIONS.findIndex(s => s.id === sec.id);
  const next = SECTIONS[(idx + 1) % SECTIONS.length];

  return `
  <section class="page secpage">
    <div class="wrap">
      <nav class="crumb" aria-label="Breadcrumb">
        <a href="#/">Home</a><i>/</i><span>${sec.title}</span>
      </nav>

      <header class="sechead">
        <div class="divider reveal">
          <span class="div-num">${sec.num}</span>
          <span class="div-script">${esc(sec.script)}</span>
        </div>
        <h1 class="display h1-lg reveal">${sec.title}</h1>
        <div class="secbar reveal">
          <p>${esc(sec.blurb)}</p>
          <span class="secbar-count">${sec.projects.length} ${sec.projects.length === 1 ? 'client' : 'clients'}</span>
        </div>
      </header>

      <div class="plist reveal">${rows}</div>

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

/* ---------------- project (client) page ---------------- */
function projectView(sec, p) {
  const idx = sec.projects.findIndex(x => x.id === p.id);
  const plates = p.pages.map((n, i) => `
    <figure class="plate reveal" style="--d:${Math.min(i, 6) * 70}ms">
      <div class="plate-frame">
        <img src="${plate(n)}" alt="${esc(p.name)} — plate ${i + 1}"${STILL ? '' : ' loading="lazy" decoding="async"'}>
      </div>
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
          <img class="phead-mark" src="assets/img/monogram.png" alt="">
          <span class="phead-right">
            <span class="phead-idx">${String(idx + 1).padStart(2, '0')} <em>/</em> ${String(sec.projects.length).padStart(2, '0')}</span>
            <span class="badges">${p.tools.map(t => `<b>${t}</b>`).join('')}</span>
          </span>
        </div>

        <div class="pkick reveal">
          <span>${esc(p.scope)}</span>
          <i></i>
          <span>${p.pages.length} ${p.pages.length === 1 ? 'plate' : 'plates'}</span>
        </div>

        <div class="ptitle reveal">
          <h1 class="display">${esc(p.name)}</h1>
          <span class="script ptitle-script">${esc(p.script)}</span>
        </div>

        <dl class="pfacts reveal">
          <div><dt>Client</dt><dd>${esc(p.name)}</dd></div>
          <div><dt>Sector</dt><dd>${esc(p.sector)}</dd></div>
          <div><dt>Scope</dt><dd>${esc(p.scope)}</dd></div>
          <div><dt>Tools</dt><dd>${p.tools.map(toolName).join(' · ')}</dd></div>
        </dl>
      </header>

      <div class="platebar reveal">
        <span>Selected plates</span>
        <span>01 &mdash; ${String(p.pages.length).padStart(2, '0')}</span>
      </div>

      <div class="plates">${plates}</div>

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
    <a class="gtile" href="#/work/${sec.id}/${p.id}/${n}" style="--d:${Math.min(i, 9) * 45}ms"
       aria-label="${esc(p.name)} — design ${offset + i + 1}">
      <img src="${plate(n)}" alt="${esc(p.name)} — design ${offset + i + 1}"${STILL ? '' : ' loading="lazy" decoding="async"'}>
      <span class="gtile-ov"><span>Open design<i></i></span></span>
    </a>`).join('');
}

function socialView(sec, p) {
  const groups = [];
  if (p.pages.length) groups.push({ name: null, pages: p.pages });
  (p.campaigns || []).forEach(c => groups.push({ name: c.name, pages: c.pages }));

  const total = groups.reduce((n, g) => n + g.pages.length, 0);
  let offset = 0;
  const body = groups.map(g => {
    const grid = `<div class="ggrid${g.name ? ' ggrid-camp' : ''} reveal">${designTiles(sec, p, g.pages, offset)}</div>`;
    offset += g.pages.length;
    if (!g.name) return grid;
    return `
      <div class="gcamp reveal">
        <span class="gcamp-k">Campaign</span>
        <b class="gcamp-n">${esc(g.name)}</b>
        <i></i>
        <span class="gcamp-c">${g.pages.length} ${g.pages.length === 1 ? 'design' : 'designs'}</span>
      </div>${grid}`;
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
        <div class="shead-grid">
          <span class="shead-logo reveal"><img src="${cover(p.slug)}" alt="${esc(p.name)}"></span>
          <div class="shead-id">
            <span class="shead-k reveal">${sec.num} · ${sec.title}</span>
            <h1 class="display reveal">${esc(p.name)}</h1>
            <span class="script shead-script reveal">${esc(p.script)}</span>
          </div>
          <dl class="shead-meta reveal">
            <div><dt>Sector</dt><dd>${esc(p.sector)}</dd></div>
            <div><dt>Scope</dt><dd>${esc(p.scope)}</dd></div>
            <div><dt>Designs</dt><dd>${String(total).padStart(2, '0')}</dd></div>
            <div><dt>Tools</dt><dd>${p.tools.map(toolName).join(' · ')}</dd></div>
          </dl>
        </div>
      </header>

      <div class="gbar reveal">
        <span>The feed</span>
        <span>${String(total).padStart(2, '0')} designs</span>
      </div>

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

/* ---------------- one design (case study) ---------------- */
function designView(sec, p, n) {
  const pages = (p.pages || []).concat(...(p.campaigns || []).map(c => c.pages));
  const idx = pages.indexOf(Number(n));
  if (idx < 0) return socialView(sec, p);
  const num = pages[idx];
  const prevN = pages[(idx - 1 + pages.length) % pages.length];
  const nextN = pages[(idx + 1) % pages.length];

  return `
  <section class="page designpage">
    <div class="wrap">
      <nav class="crumb" aria-label="Breadcrumb">
        <a href="#/">Home</a><i>/</i><a href="#/work/${sec.id}">${sec.title}</a><i>/</i>
        <a href="#/work/${sec.id}/${p.id}">${esc(p.name)}</a><i>/</i><span>Design ${String(idx + 1).padStart(2, '0')}</span>
      </nav>

      <header class="dhead">
        <div class="phead-row">
          <span class="phead-sec">${sec.num} · ${sec.title}</span>
          <img class="phead-mark" src="assets/img/monogram.png" alt="">
          <span class="phead-right">
            <span class="phead-idx">${String(idx + 1).padStart(2, '0')} <em>/</em> ${String(pages.length).padStart(2, '0')}</span>
            <span class="badges">${p.tools.map(t => `<b>${t}</b>`).join('')}</span>
          </span>
        </div>
        <div class="ptitle">
          <h1 class="display">${esc(p.name)}</h1>
          <span class="script ptitle-script">design ${String(idx + 1).padStart(2, '0')}</span>
        </div>
      </header>

      <figure class="design-full reveal">
        <img src="${plate(num)}" alt="${esc(p.name)} — design ${idx + 1}">
        <figcaption>
          <b>${esc(p.name)}</b>
          <span>${esc(p.scope)}</span>
          <span>${String(idx + 1).padStart(2, '0')} / ${String(pages.length).padStart(2, '0')}</span>
        </figcaption>
      </figure>

      <div class="pagefoot reveal">
        <a class="backlink" href="#/work/${sec.id}/${p.id}">Back to the feed<i></i></a>
        <div class="siblings">
          <a href="#/work/${sec.id}/${p.id}/${prevN}"><span>Previous</span><b>Design ${String((idx - 1 + pages.length) % pages.length + 1).padStart(2, '0')}</b></a>
          <a href="#/work/${sec.id}/${p.id}/${nextN}"><span>Next</span><b>Design ${String((idx + 1) % pages.length + 1).padStart(2, '0')}</b></a>
        </div>
      </div>
    </div>
  </section>`;
}

/* ---------------- contact page ---------------- */
function contactView() {
  return `
  <section class="page contactpage">
    <div class="wrap">
      <nav class="crumb" aria-label="Breadcrumb"><a href="#/">Home</a><i>/</i><span>Contact</span></nav>
      <header class="sechead">
        <div class="divider reveal"><span class="div-num">06</span><span class="div-script">contact</span></div>
        <h1 class="display h1-lg reveal">Contact</h1>
      </header>
      <div class="contact-inner reveal">
        <div class="title title-center">
          <span class="script">let's talk</span>
          <h2 class="word display">Have a brand<br>to build?</h2>
        </div>
        <a class="mail" href="mailto:hassan7772300@gmail.com">hassan7772300@gmail.com</a>
        <div class="contact-meta">
          <a href="tel:+201206988079">+201206988079</a>
          <a href="https://www.behance.net/itzwo_ody" target="_blank" rel="noopener">Behance</a>
          <a href="https://www.instagram.com/itzwo_ody" target="_blank" rel="noopener">Instagram</a>
          <span>Egypt</span>
          <span>Open for work</span>
        </div>
      </div>
      <div class="pagefoot reveal"><a class="backlink" href="#/">All sections<i></i></a></div>
    </div>
  </section>`;
}

/* ---------------- router ---------------- */
let entranceBound = false;

function route() {
  let path = location.hash.replace(/^#\/?/, '').split('/').filter(Boolean);
  if (params.get('v')) path = params.get('v').split('/').filter(Boolean);

  let html, sec = null, proj = null;

  if (path[0] === 'work' && path[1] && findSec(path[1])) {
    sec = findSec(path[1]);
    if (path[2]) {
      const found = findProj(path[1], path[2]);
      if (found.proj) {
        proj = found.proj;
        html = path[3]
          ? designView(sec, proj, path[3])
          : (sec.layout === 'grid' ? socialView(sec, proj) : projectView(sec, proj));
      }
    }
    if (!html) html = sectionView(sec);
  } else if (path[0] === 'contact') {
    html = contactView();
  } else {
    html = homeView();
  }

  view.innerHTML = html;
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
  spyNav();

  const only = params.get('only');
  if (only) {
    $$('#view > section').forEach(x => { if (x.id !== only) x.style.display = 'none'; });
  }
  if (!params.get('v')) window.scrollTo({ top: 0, behavior: 'instant' in window ? 'instant' : 'auto' });
}

/* ---------------- entrance ---------------- */
let ent, art, figure, veil, lockup, cue;

function initEntrance() {
  ent = $('#entrance');
  if (!ent) return;
  art = $('.art', ent); figure = $('.figure', ent); veil = $('.veil', ent);
  lockup = $('.lockup', ent); cue = $('.cue', ent);
  if (!entranceBound) {
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll);
    entranceBound = true;
  }
  if (STILL) {
    const forced = params.get('p');
    entrance(forced !== null ? parseFloat(forced) : 1);
  } else {
    entrance();
  }
}

function entrance(force) {
  if (!ent) return;
  const total = Math.max(1, ent.offsetHeight - window.innerHeight);
  const p = (force != null) ? force : clamp(-ent.getBoundingClientRect().top / total, 0, 1);

  const artY = -p * 5;
  const artS = 1 + p * 0.04;
  art.style.transform = `translate3d(0,${artY.toFixed(2)}%,0) scale(${artS.toFixed(3)})`;

  // the figure falls away from the camera
  const fall = smooth(0.02, 0.56, p);
  figure.style.transform =
    `translate3d(-50%,calc(-50% + ${(fall * 42).toFixed(1)}vh),0) scale(${(1 - fall * 0.22).toFixed(3)})`;
  figure.style.opacity = (1 - smooth(0.34, 0.62, p)).toFixed(3);

  veil.style.opacity = (0.34 + p * 0.5).toFixed(3);

  const lp = smooth(0.36, 0.72, p);
  lockup.style.opacity = lp.toFixed(3);
  lockup.style.transform = `translate3d(0,${((1 - lp) * 60).toFixed(1)}px,0)`;
  cue.style.opacity = (1 - clamp(p * 3, 0, 1)).toFixed(2);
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
let io = null;
function initReveals() {
  if (io) io.disconnect();
  io = new IntersectionObserver(entries => {
    entries.forEach(e => {
      if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); }
    });
  }, { threshold: 0.08, rootMargin: '0px 0px -4% 0px' });
  $$('.reveal').forEach(el => io.observe(el));
  if (STILL) $$('.reveal').forEach(el => el.classList.add('in'));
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
    if (!STILL) entrance();
    spyNav();
    ticking = false;
  });
}

window.addEventListener('hashchange', route);
route();
