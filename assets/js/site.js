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
    id: 'branding', num: '01', title: 'Branding', script: 'identities',
    blurb: 'Marks, palettes and packaging, built from the ground up.',
    projects: [
      { id: 'wood-b', name: 'Wood-B : Together', script: 'local brand', slug: 'wood-b',
        sector: 'Lifestyle · phone cases and accessories',
        scope: 'Identity · Packaging · Social', tools: ['Ai', 'Ps'], pages: [5, 29, 30] },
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
    id: 'campaigns', num: '02', title: 'Campaigns', script: 'campaigns',
    blurb: 'Seasonal pushes and product campaigns, art-directed end to end.',
    projects: [
      { id: 'two-world', name: '2 World', script: 'world cup 2026', slug: 'two-world',
        sector: 'Restaurant · World Cup 2026 campaign',
        scope: 'Campaign · Social', tools: ['Ai', 'Ps'], pages: [9] }
    ]
  },
  {
    id: 'social', num: '03', title: 'Social Media', script: 'social media',
    blurb: 'Feeds, post systems and templates for food, drink and retail brands.',
    projects: [
      { id: 'crepe', name: 'The Crepe Company', script: 'restaurant', slug: 'crepe',
        sector: 'Restaurant · crepes and pizza',
        scope: 'Social system · Feed', tools: ['Ai', 'Ps'], pages: [10, 11, 12, 13, 14] },
      { id: 'the-bun', name: 'The Bun', script: 'burgers', slug: 'the-bun',
        sector: 'Burger restaurant',
        scope: 'Social system · Feed', tools: ['Ai', 'Ps'], pages: [15, 16, 17, 18] },
      { id: 'banino', name: 'Banino', script: 'food', slug: 'banino',
        sector: 'Food brand · tacos and loaded fries',
        scope: 'Social system · Feed', tools: ['Ai', 'Ps'], pages: [19, 20, 21] },
      { id: 'crave', name: 'Crave', script: 'café', slug: 'crave',
        sector: 'Café',
        scope: 'Social system · Feed', tools: ['Ai', 'Ps'], pages: [22, 23] },
      { id: 'koffee-rise', name: 'Koffee Rise', script: 'café', slug: 'koffee-rise',
        sector: 'Café',
        scope: 'Social system · Feed', tools: ['Ai', 'Ps'], pages: [24] },
      { id: 'half-million', name: 'Half Million', script: 'perfume', slug: 'half-million',
        sector: 'Perfume',
        scope: 'Social system · Feed', tools: ['Ai', 'Ps'], pages: [25, 26, 27] },
      { id: 'shiba-dental', name: 'Shiba Dental', script: 'clinic', slug: 'shiba-dental',
        sector: 'Dental clinic',
        scope: 'Social system · Feed', tools: ['Ai', 'Ps'], pages: [28] },
      { id: 'g-empire', name: 'G-Empire', script: 'retail', slug: 'g-empire',
        sector: 'Retail brand',
        scope: 'Social system · Feed', tools: ['Ai', 'Ps'], pages: [30] }
    ]
  },
  {
    id: 'events', num: '04', title: 'Events', script: 'events',
    blurb: 'Work made for the street, the branch and the launch.',
    projects: [
      { id: 'ev-chicken', name: 'Chicken & Cheese', script: 'outdoor', slug: 'ev-chicken',
        sector: 'Crepe Company · product outdoor',
        scope: 'Outdoor · Poster', tools: ['Ai', 'Ps'], pages: [31] },
      { id: 'ev-shorouk', name: 'Shorouk', script: 'branch launch', slug: 'ev-shorouk',
        sector: 'Branch launch · outdoor banner',
        scope: 'Launch · Outdoor', tools: ['Ai', 'Ps'], pages: [32] },
      { id: 'ev-posters', name: 'Crepe Company Posters', script: 'in the street', slug: 'ev-posters',
        sector: 'Poster set · street',
        scope: 'Outdoor · Poster set', tools: ['Ai', 'Ps'], pages: [33, 34] }
    ]
  },
  {
    id: 'menus', num: '05', title: 'Menus', script: 'menus',
    blurb: 'Printed and digital menus, laid out to be read fast.',
    projects: [
      { id: 'harrods', name: 'Harrods Pizza', script: 'menus', slug: 'harrods',
        sector: 'Pizza restaurant · menu',
        scope: 'Menu · Print', tools: ['Ai', 'Ps'], pages: [35] },
      { id: 'la-rosto', name: 'La Rosto', script: 'menus', slug: 'la-rosto',
        sector: 'Restaurant · menu',
        scope: 'Menu · Print', tools: ['Ai', 'Ps'], pages: [36] },
      { id: 'pizza-pino', name: 'Pizza Pino', script: 'menus', slug: 'pizza-pino',
        sector: 'Pizza restaurant · menu',
        scope: 'Menu · Print', tools: ['Ai', 'Ps'], pages: [37] }
    ]
  }
];

const ALL = SECTIONS.flatMap(s => s.projects.map(p => ({ ...p, sec: s })));
const findSec = id => SECTIONS.find(s => s.id === id);
const findProj = (secId, pid) => {
  const s = findSec(secId);
  return s ? { sec: s, proj: s.projects.find(p => p.id === pid) } : {};
};

/* the eight pieces that open the site */
const SELECTED = ['wood-b', 'salint', 'two-world', 'crepe', 'the-bun', 'ev-shorouk', 'harrods', 'half-million'];

const CLIENTS = ['Wood-B', "Woody's", 'Elghrabawy', 'Salint Games', '2 World', 'The Crepe Company',
  'The Bun', 'Banino', 'Crave', 'Koffee Rise', 'Half Million', 'Shiba Dental', 'G-Empire',
  'Harrods Pizza', 'La Rosto', 'Pizza Pino', 'Shorouk'];

/* ---------------- helpers ---------------- */
const $ = (s, r = document) => r.querySelector(s);
const $$ = (s, r = document) => Array.from(r.querySelectorAll(s));
const clamp = (v, a, b) => Math.min(b, Math.max(a, v));
const smooth = (a, b, v) => { const t = clamp((v - a) / (b - a), 0, 1); return t * t * (3 - 2 * t); };
const esc = s => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
const view = $('#view');
const toolName = t => (t === 'Ai' ? 'Illustrator' : 'Photoshop');

/* ---------------- nav ---------------- */
$('#navlinks').innerHTML = SECTIONS.map(s =>
  `<a href="#/work/${s.id}" data-sec="${s.id}">${s.title}</a>`).join('') +
  `<a href="#/contact" data-sec="contact">Contact</a>`;

/* ---------------- home ---------------- */
function homeView() {
  const tiles = SELECTED.map((id, i) => {
    const p = ALL.find(x => x.id === id);
    return `<a class="tile t-${'abcdefgh'[i]}" href="#/work/${p.sec.id}/${p.id}" data-cat="${p.sec.title}"
       aria-label="${esc(p.name)} — ${esc(p.sec.title)}">
      <img src="${cover(p.slug)}" alt=""${STILL ? '' : ' loading="lazy" decoding="async"'}>
      <span class="scrim"></span>
      <span class="tile-num">${p.sec.num}</span>
      <span class="tile-cap"><b>${esc(p.name)}</b><em>${esc(p.sec.title)}</em></span>
    </a>`;
  }).join('');

  const strip = SECTIONS.map(s => `
    <a class="seccard" href="#/work/${s.id}">
      <span class="seccard-n">${s.num}</span>
      <span class="seccard-t">
        <b>${s.title}</b>
        <em>${s.projects.length} ${s.projects.length === 1 ? 'client' : 'clients'}</em>
      </span>
      <span class="seccard-thumbs">${s.projects.slice(0, 3).map(p =>
        `<img src="${cover(p.slug)}" alt="" loading="lazy">`).join('')}</span>
      <span class="seccard-go">Enter<i></i></span>
    </a>`).join('');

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

  <!-- SELECTED WORK -->
  <section class="work" id="work">
    <div class="eyebrow reveal"><b>01</b><i></i>Selected work</div>
    <div class="work-top">
      <div class="title title-work reveal">
        <span class="script">selected</span>
        <h2 class="word display">Work</h2>
      </div>
      <div class="work-meta reveal">
        <div class="count"><b>19</b> <span>/ Projects</span></div>
        <div class="cats">Branding · Campaigns · Social · Events · Menus</div>
        <p class="lead">Five sections, one system: black, white and red.</p>
      </div>
    </div>
    <div class="filters reveal" role="group" aria-label="Filter work by section">
      <button class="chip is-on" data-filter="all">All <em>08</em></button>
      ${SECTIONS.map(s => `<button class="chip" data-filter="${s.title}">${s.title} <em>${s.projects.length}</em></button>`).join('')}
    </div>
    <div class="bento" id="bento">${tiles}
      <a class="cta" href="#sections">
        <div class="k">Five sections</div>
        <div class="t">Enter a section</div>
        <div class="a"><i></i>Browse</div>
        <svg width="200" height="200" viewBox="0 0 200 200" fill="none" aria-hidden="true">
          <circle cx="100" cy="100" r="60" stroke="#F9272C" stroke-opacity=".35"/>
          <circle cx="100" cy="100" r="80" stroke="#F9272C" stroke-opacity=".22"/>
          <circle cx="100" cy="100" r="98" stroke="#F9272C" stroke-opacity=".12"/>
        </svg>
      </a>
    </div>
  </section>

  <!-- SECTIONS -->
  <section class="sections" id="sections">
    <div class="eyebrow reveal"><b>02</b><i></i>Sections</div>
    <div class="sec-top reveal">
      <h2 class="display h2-lg">Enter a<br>section</h2>
      <p class="sec-lead">Every section is its own page: the clients in it, then each client's complete work.</p>
    </div>
    <div class="seclist reveal">${strip}</div>
  </section>

  <!-- ABOUT -->
  <section class="about" id="about">
    <div class="eyebrow reveal"><b>03</b><i></i>About</div>
    <div class="about-grid">
      <div class="title-block reveal">
        <div class="title">
          <span class="script">with intent</span>
          <h2 class="word display">Design</h2>
        </div>
      </div>
      <div class="about-copy">
        <p class="lead reveal">I'm Hassan Aboelnour, a graphic designer working across brand identity, campaigns, social media and menu design. Most of my work is for food and drink brands in Egypt.</p>
        <p class="reveal">I start from the mark and build outward — a palette, a type pairing, a grid, a photo language — until the same idea survives on a menu, a post and a box.</p>
        <ul class="disciplines reveal">
          <li><span>Brand identity</span><em>Marks, systems, packaging</em></li>
          <li><span>Campaigns</span><em>Seasonal and product pushes</em></li>
          <li><span>Social media</span><em>Feeds, campaigns, templates</em></li>
          <li><span>Menus</span><em>Print, layout, ordering</em></li>
        </ul>
        <dl class="facts reveal">
          <div><dt>Tools</dt><dd>Adobe Illustrator · Adobe Photoshop</dd></div>
          <div><dt>Elsewhere</dt><dd><a href="https://www.behance.net/itzwo_ody" target="_blank" rel="noopener">Behance</a></dd></div>
        </dl>
      </div>
    </div>
  </section>

  <!-- CONTACT -->
  <section class="contact" id="contact">
    <div class="eyebrow reveal"><b>04</b><i></i>Contact</div>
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
      <span class="prow-meta">${esc(p.scope)}<br><span>${p.pages.length} ${p.pages.length === 1 ? 'plate' : 'plates'} · ${p.tools.join(' ')}</span></span>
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
      if (found.proj) { proj = found.proj; html = projectView(sec, proj); }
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
