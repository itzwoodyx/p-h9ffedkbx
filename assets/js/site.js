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
const LOGO_MARK = SITE.logoMark;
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

/* each project's artwork paths live in the content file */

/* project intros live on the project itself, in the content file */



/* Per-design copy for the viewer panel. Every design is keyed "<client id>/<plate
   number>"; anything without an entry falls back to the placeholder, so filling
   one in is a single object and no markup changes. The placeholder is here so
   the panel has real shape until Hassan sends each design's own words. */
const DESIGN_NOTE_PLACEHOLDER = SITE.designNotePlaceholder;
const DESIGN_NOTES = SITE.designNotes;
/* A set that is still empty says so, rather than borrowing the social wording:
   the panel keeps its three rows, and what it says is that the slot is a slot. */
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

/* Content lives in assets/data/content.js and is edited by /admin. */
/* A project the dashboard has hidden is not part of the site: it leaves the
   navigation, the section listings and their counters, the featured rows and the
   previous/next links, while its data and pictures stay in the content file
   untouched, so showing it again is one flag away. A direct link to a hidden
   project lands on its section page rather than on a broken one. */
const SECTIONS_ALL = SITE.sections;
const isHidden = p => !!(p && p.hidden);
const SECTIONS = SECTIONS_ALL.map(s => Object.assign({}, s, {
  projects: (s.projects || []).filter(p => !isHidden(p))
}));
const hiddenProj = (secId, pid) => {
  const s = SECTIONS_ALL.find(x => x.id === secId);
  return !!(s && (s.projects || []).some(p => p.id === pid && isHidden(p)));
};
/* short handles for the copy the content file carries */
const L = SITE.labels, HOME = SITE.home, CV = SITE.cv, CONTACT = SITE.contact;

/* the head and the footer are content too, so they come from the content file
   rather than from index.html: the file's own values stay as the no-script
   fallback and are replaced the moment this runs */
document.title = SITE.meta.title;
{
  const md = document.querySelector('meta[name="description"]');
  if (md) md.setAttribute('content', SITE.meta.description);
  const f = document.querySelectorAll('footer.foot span');
  if (f.length === 3) {
    f[0].textContent = SITE.footer.name;
    f[1].textContent = SITE.footer.role;
    f[2].innerHTML = SITE.footer.rights;
  }
}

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

const CLIENT_LOGOS = SITE.clientLogos;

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
/* The bar is a list he can edit: its own items when the content carries them,
   and until then one per section plus Contact, exactly as before. */
function navItems() {
  const own = HOME && HOME.nav && Array.isArray(HOME.nav.items) && HOME.nav.items.length
    ? HOME.nav.items : null;
  if (own) return own.map(x => ({ label: x.label, href: x.href || '#/' }));
  return SECTIONS.map(s => ({ label: s.title, href: '#/work/' + s.id }))
    .concat([{ label: L.navContact || 'Contact', href: '#/contact' }]);
}
function paintNav() {
  const bar = $('#navlinks');
  if (!bar) return;
  bar.innerHTML = navItems().map(it =>
    `<a href="${it.href}">${esc(it.label)}</a>`).join('');
}
paintNav();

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

/* the right-edge fade is a hint for a row that does not fit. It used to sit on
   every width below 861 whether or not the labels needed it, which faded the
   last label on a row that fit exactly. Measure it instead: the class only goes
   on when the links are actually wider than the room they have. */
const navLinks = $('#navlinks');
function navFit() {
  if (!navLinks) return;
  navLinks.classList.toggle('is-scroll', navLinks.scrollWidth - navLinks.clientWidth > 1);
}
navFit();
window.addEventListener('resize', navFit, { passive: true });
if (document.fonts && document.fonts.ready) document.fonts.ready.then(navFit);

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
      <h1 class="close-lead">${esc(CONTACT.lead)}</h1>
      <div class="close-items">${CONTACT.items.map(it => it.kind === 'pin'
          ? `\n        <span class="citem">${ICON_PIN}${esc(it.text)}</span>`
          : `\n        <a class="citem" href="${esc(it.href)}">${it.kind === 'phone' ? ICON_PHONE : ICON_MAIL}${esc(it.text)}</a>`).join('')}
      </div>
      <div class="close-icons">${CONTACT.socials.map(s => `\n        <a class="cicon" href="${esc(s.href)}" target="_blank" rel="noopener" aria-label="${esc(s.label)}">${s.kind === 'wa' ? ICON_WA : s.kind === 'ig' ? ICON_IG : '<span class="be">Bē</span>'}</a>`).join('')}
      </div>
    </div>
  </section>`;
}

/* ---------------- home ---------------- */
/* ---------------- the home screen's two pictures ---------------- */
/* Both are content: a new hero or a new character is a path change in the
   dashboard, not an edit to this file. The values below are what the page used
   before they became fields, so an empty content file still renders the same
   page. */
const HERO_FALLBACK = {
  src: 'assets/img/hero-moon-1600.jpg',
  jpg: ['assets/img/hero-moon-1200.jpg', 'assets/img/hero-moon-1600.jpg', 'assets/img/hero-moon-2800.jpg'],
  webp: ['assets/img/hero-moon-1200.webp', 'assets/img/hero-moon-1600.webp', 'assets/img/hero-moon-2800.webp'],
  phoneJpg: 'assets/img/hero-moon-phone.jpg',
  phoneWebp: 'assets/img/hero-moon-phone.webp'
};
const CHAR_FALLBACK = { src: 'assets/img/char.webp', w: 1237, h: 1298 };

/* a width descriptor comes from the file name (-1600.jpg → 1600w), so a set of
   sizes can be any files, not only the ones this page shipped with */
const heroW = f => { const m = String(f).match(/-(\d+)\.\w+$/); return m ? ' ' + m[1] + 'w' : ''; };
const heroSet = list => list.map(f => f + heroW(f)).join(', ');

function heroPicture() {
  const h = Object.assign({}, HERO_FALLBACK, (HOME.entrance && HOME.entrance.hero) || {});
  const out = ['      <picture>'];
  if (h.phoneWebp) out.push(`        <source media="(max-width:760px)" type="image/webp" srcset="${h.phoneWebp}">`);
  if (h.phoneJpg) out.push(`        <source media="(max-width:760px)" type="image/jpeg" srcset="${h.phoneJpg}">`);
  if (h.webp && h.webp.length) out.push(`        <source type="image/webp" sizes="100vw"\n          srcset="${heroSet(h.webp)}">`);
  out.push(`        <img class="art" src="${h.src}" alt="" fetchpriority="high" decoding="async"\n          sizes="100vw"\n          srcset="${heroSet(h.jpg || [])}">`);
  out.push('      </picture>');
  return out.join('\n');
}

/* the character is an ordered list: the original first, then the poses it steps
   through. Any number of them; the first one is what paints. */
function characterList() {
  const c = (HOME.summary && HOME.summary.character) || {};
  const list = Array.isArray(c.images) ? c.images : (c.src ? [c] : []);
  const clean = list.filter(x => x && x.src)
    .map(x => ({ src: x.src, w: x.w || CHAR_FALLBACK.w, h: x.h || CHAR_FALLBACK.h }));
  return clean.length ? clean : [CHAR_FALLBACK];
}
const CHAR = characterList()[Math.min(
  Math.max(Number((HOME.summary && HOME.summary.character && HOME.summary.character.active) || 0), 0),
  characterList().length - 1)];

/* The logo is content now: which picture, which picture on hover, whether it
   shows at all, and where it sits. The old file is the fallback, so a content
   file without a logo block still draws today's page. */
const LOGO = Object.assign({
  src: 'assets/img/monogram.png',
  hoverSrc: 'assets/img/monogram-red.png',
  show: true, align: 'left', offset: 0, hover: 'swap'
}, (HOME && HOME.logo) || {});

/* Every colour he can set lives in the content file; this puts them on the page
   as custom properties. Each stylesheet rule keeps today's value as its
   fallback, so nothing moves until he actually changes one. */
const THEME = (SITE.theme || {});
function applyTheme() {
  const root = document.documentElement, st = root.style;
  const put = (k, v) => { if (v) st.setProperty(k, v); else st.removeProperty(k); };
  const t = THEME;
  put('--nav-hover', t.nav && t.nav.hoverText);
  put('--nav-hover-line', t.nav && t.nav.hoverLine);
  put('--disc-hover', t.disciplines && t.disciplines.hoverText);
  put('--disc-hover-line', t.disciplines && t.disciplines.hoverLine);
  put('--hl-bg', t.highlight && t.highlight.color);
  put('--sum-label', t.summary && t.summary.labelColor);
  put('--sum-label-hover', t.summary && t.summary.labelHover);
  put('--sum-dot', t.summary && t.summary.dotColor);
  put('--name-color', t.name && t.name.color);
  put('--name-hover', t.name && t.name.hoverColor);
  put('--role-color', t.role && t.role.color);
  put('--role-hover', t.role && t.role.hoverColor);
  put('--grad-1', t.gradient && t.gradient.from);
  put('--grad-2', t.gradient && t.gradient.mid);
  put('--grad-3', t.gradient && t.gradient.to);
  put('--logo-hover', t.logo && t.logo.hoverColor);
  root.classList.toggle('is-grad', !!(t.gradient && t.gradient.on));
  root.dataset.dot = (t.summary && t.summary.dotShape) || 'dot';
  root.dataset.logoHover = (t.logo && t.logo.hoverEffect) || 'swap';

  /* the hover animation and its timing belong to the element, so each one gets
     its own effect, duration and curve; an element that has no hover today can
     be given one from the same panel */
  Object.keys(FX).forEach(k => {
    const cfg = t[k] || {};
    const els = document.querySelectorAll(FX[k]);
    els.forEach(el => {
      el.dataset.fx = cfg.hoverEffect || '';
      el.style.setProperty('--fx-dur', (Number.isFinite(cfg.duration) ? Math.max(0,cfg.duration) : 300) + 'ms');
      el.style.setProperty('--fx-ease', cfg.easing || 'ease');
      const col = cfg.hoverColor || cfg.hoverText || '';
      el.style.setProperty('--fx-col', col);
      /* the colour rule only switches on when he has actually chosen a colour,
         so nothing that was never set is repainted */
      if (col) el.dataset.fxcol = '1'; else delete el.dataset.fxcol;
      el.style.setProperty('--fx-line', cfg.hoverLine || '');
    });
  });
}

/* which elements take a hover animation, by the name of their block in content */
const FX = {
  nav: '.nav-links a',
  disciplines: '.sum-disc a',
  name: '.sum-name,.lockup-name',
  role: '.sum-accent,.sum-title,.lockup-role',
  summary: '.sum-label',
  word: '.lockup-word .word',
  cv: '.cv-job,.sk'
};
applyTheme();

/* the header's own monogram is static markup, so it is pointed at the content
   logo as soon as the page runs */
function paintLogo() {
  const brand = document.querySelector('.nav .brand');
  if (!brand) return;
  const w = brand.querySelector('img.white'), r = brand.querySelector('img.red');
  if (w && LOGO.src) w.src = LOGO.src;
  if (r && LOGO.hoverSrc) r.src = LOGO.hoverSrc;
  brand.hidden = LOGO.show === false;
  const bm = brand.querySelector('.bmark') || brand;
  if (bm && bm.style) {
    bm.style.marginLeft = LOGO.align === 'right' ? 'auto' : (Number(LOGO.offset) ? Number(LOGO.offset) + 'px' : '');
    bm.style.marginRight = LOGO.align === 'center' ? 'auto' : '';
  }
}
paintLogo();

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
        <span class="fcount">${esc(L.folderCount)}</span>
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
${heroPicture()}
      <div class="veil" aria-hidden="true"></div>
      <div class="hgrid" aria-hidden="true"></div>

      <div class="lockup">
        <a class="mark" href="#/" aria-label="Hassan Aboelnour, back to the top"><img class="white" src="${LOGO.src}" alt=""><img class="red" src="${LOGO.hoverSrc}" alt=""></a>
        <div class="lockup-name">${esc(HOME.entrance.name)}</div>
        <div class="lockup-word">
          <h1 class="word">${esc(HOME.entrance.word)}</h1>
        </div>
        <div class="lockup-role">${esc(HOME.entrance.role)}</div>
      </div>

      <div class="cue" aria-hidden="true"><span></span></div>
    </div>
  </section>

  <!-- SUMMARY -->
  <section class="summary" id="summary">
    <div class="wrap sum-grid">
      <div class="sum-copy">
        <div class="sum-label reveal">${esc(HOME.summary.label)}</div>
        <div class="sum-accent reveal" style="--d:60ms">${esc(HOME.summary.accent)}</div>
        <h2 class="sum-name rv-mask" style="--d:90ms">${esc(HOME.summary.name)}${HOME.summary.nameDrop ? '<br>' : ''}</h2>
        <div class="sum-title reveal" style="--d:260ms">${esc(HOME.summary.title)}</div>
        <div class="sum-body">
${HOME.summary.paragraphs.map(p => `          <p class="sum-lead reveal" style="--d:${p.delay}ms">${p.html}</p>`).join('\n')}
        </div>
        <ul class="sum-disc reveal" style="--d:640ms">
          ${DISCIPLINES.map(s => `<li><a href="#/work/${s.id}">${esc(s.title)}</a></li>`).join('')}
        </ul>
      </div>
      <figure class="sum-fig rv-img reveal" style="--d:200ms" aria-hidden="true"><img class="sum-char" src="${CHAR.src}" alt="" width="${CHAR.w}" height="${CHAR.h}" decoding="async"><img class="sum-char sum-char-top" alt="" width="${CHAR.w}" height="${CHAR.h}" decoding="async"></figure>
    </div>
  </section>


  <!-- THE REST OF THE CV: experience, education, languages, hobbies, skills -->
  <section class="cv" id="cv" aria-label="Experience, education and skills">
    <div class="wrap cv-grid">
      <div class="cv-col reveal">
        <div class="cv-label">${esc(CV.experienceLabel || 'Professional experience')}</div>
        <ul class="cv-list">
${CV.jobs.map(j => `          <li class="cv-job">
            <b>${esc(j.b)}</b>
            <span>${esc(j.span)}</span>
            <em>${esc(j.em)}</em>
          </li>`).join('\n')}
        </ul>
      </div>

      <div class="cv-col cv-col-mid">
        <div class="cv-block reveal">
          <div class="cv-label">${esc(CV.educationLabel || 'Education')}</div>
          <ul class="cv-list">
${CV.education.map(j => `            <li class="cv-job">
              <b>${esc(j.b)}</b>
              <span>${esc(j.span)}</span>
              <em>${esc(j.em)}</em>
            </li>`).join('\n')}
          </ul>
        </div>

        <div class="cv-block reveal">
          <div class="cv-label">${esc(CV.languagesLabel || 'Languages')}</div>
          <ul class="cv-list">${CV.languages.map(l => `
            <li class="cv-job"><b>${esc(l.b)}</b><span>${esc(l.span)}</span></li>`).join('')}
          </ul>
        </div>

        <div class="cv-block reveal">
          <div class="cv-label">${esc(CV.hobbiesLabel || 'Hobbies')}</div>
          <ul class="cv-plain">
            ${CV.hobbies.map(h => `<li>${esc(h)}</li>`).join('')}
          </ul>
        </div>
      </div>

      <div class="cv-col reveal">
        <div class="cv-label">${esc(CV.skillsLabel || 'Skills and Tools')}</div>
        <ul class="sk-list">
${CV.skills.map(sk => `          <li class="sk">
            <span class="sk-ic"><img src="${esc(sk.icon)}" alt="" width="40" height="40" decoding="async"></span>
            <span class="sk-body">
              <b>${esc(sk.name)}</b>
              <span class="sk-dots">${'<i class="on"></i>'.repeat(sk.on)}${'<i class="off"></i>'.repeat(sk.off)}</span>
            </span>
          </li>`).join('\n')}
        </ul>
      </div>
    </div>
  </section>

  <!-- CLIENTS -->
  <section class="clients" id="clients" aria-label="Clients">
    <div class="clab reveal">${esc(L.clientsLabel)}</div>
    <div class="marquee reveal" style="--d:80ms">
      <div class="marquee-track">${marquee(CLIENT_LOGOS)}${marquee(CLIENT_LOGOS)}</div>
    </div>
    <div class="marquee marquee-rev reveal" style="--d:160ms">
      <div class="marquee-track">${marquee(CLIENT_LOGOS.slice().reverse())}${marquee(CLIENT_LOGOS.slice().reverse())}</div>
    </div>
  </section>

  <!-- SECTIONS -->
  <section class="sections" id="sections">
    <div class="eyebrow reveal"><b>01</b><i></i>${esc(L.sectionsEyebrow)}</div>
    <div class="sec-top reveal">
      <h2 class="display h2-lg">${L.sectionsHeading}</h2>
      <p class="sec-lead">${esc(L.sectionsLead)}</p>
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
      <span class="prow-meta">${esc(p.scope)}<br><span>${countOf(p)} ${sec.layout === 'grid' ? (countOf(p) === 1 ? esc(L.unitDesignOne) : esc(L.unitDesignMany)) : (countOf(p) === 1 ? esc(L.unitPlateOne) : esc(L.unitPlateMany))} · ${p.tools.join(' ')}</span></span>
      <span class="prow-go">Open<i></i></span>
    </a>`;
}

/* a label row over a run of client rows: the label on the left, the count on
   the right, one rule under it and nothing above it. It reuses the campaign
   label's own class, so the spacing is the campaign spacing, not a copy of it */
function clientGroup(label, clients, sec, from) {
  return `
      <section class="pgroup">
        <div class="gbar gbar-client reveal"><span>${esc(label)}</span><span>${clients.length} ${clients.length === 1 ? esc(L.groupClientOne) : esc(L.groupClientMany)}</span></div>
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
    if (rest.length) rows += clientGroup(L.otherGroup, rest, sec, from);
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
        <a class="backlink" href="#/">${esc(L.allSections)}<i></i></a>
        <a class="nextsec" href="#/work/${next.id}">
          <span>${esc(L.nextSection)}</span>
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
        <a class="backlink" href="#/">${esc(L.allSections)}<i></i></a>
        <a class="nextsec" href="#/work/${next.id}">
          <span>${esc(L.nextSection)}</span>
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
          <span class="chead-year">${esc(L.our)} ${plural} / ${esc(L.year)}</span>
        </div>
        <h1 class="display h1-lg rv-mask" style="--d:60ms">${esc(sec.title)}</h1>
        <p class="chead-sub reveal">${esc(sec.desc)}</p>
      </header>

      <div class="featbar reveal"><span>${esc(L.featured)}</span><span>${clientNum(feat.length)}</span></div>
      <div class="featgrid${feat.length === 1 ? ' is-single' : ''}" style="--fg-n:${feat.length}">${feat.map((p, i) => featuredBlock(sec, p, i)).join('')}</div>
      ${rest.length ? `<div class="morebar reveal"><span>${esc(L.more)} ${plural}</span><span>${esc(L.all)} ${plural}</span></div>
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

/* One display system for the section pages: the showcase Social Media was
   signed off on. The card is the project picture with the client's name over
   it, exactly where Social Media always had it, and the name and category
   under the card. No logo sits on a card in any section. Social Media keeps the
   covers it was approved with; every other section takes a stand-in picture
   from the client's own designs, because its clients have no cover file. */
const KEEPS_APPROVED_CARD = { social: true };
const clientCard = (sec) => !KEEPS_APPROVED_CARD[sec.id];

/* ---------------- project (client) page ---------------- */

/* The branding board. Every slot is placed by its own column lines rather than
   by document order, so the spans are exact and the same on every client; the
   two-row composition on the right is the only block that stretches. A block
   with artwork is a link to that artwork and opens it full size; a block still
   waiting on artwork keeps its span and its label and draws the twelve column
   guides inside itself, so an empty slot reads as part of the grid rather than
   as a hole. */
/* A project can carry its own board: the same twelve columns, but the blocks are
   whatever he placed there, each with its own span. A project with no layout of
   its own keeps the nine slots above, so every board that exists today draws
   exactly as it did. */
const brandSlots = p => (Array.isArray(p.brandLayout) && p.brandLayout.length)
  ? p.brandLayout.map((b, i) => ({
      k: b.k || ('block' + i),
      label: b.label || ('Block ' + (i + 1)),
      c1: Number(b.c1) || 1, c2: Number(b.c2) || 13,
      m1: Number(b.m1) || 1, m2: Number(b.m2) || 7,
      r: Number(b.r) || (i + 1),
      ar: Number(b.ar) || 1.8,
      t: Number(b.t) || 0,
      rows: Number(b.rows) || 1
    }))
  : BRAND_SLOTS;
const brandArt = p => (p.brand ? brandSlots(p).filter(s => p.brand[s.k]) : []);
const brandCount = p => brandSlots(p).length;

function brandBlock(p, s, i) {
  const a = p.brand && p.brand[s.k];
  const tone = (p.palette && p.palette[s.t]) || '#1A1A1A';
  const style = `--c1:${s.c1};--c2:${s.c2};--m1:${s.m1};--m2:${s.m2};--r:${s.r};--rs:${s.rows || 1};--ar:${(a && a.ar) || s.ar};--d:${Math.min(i, 8) * 60}ms`;
  /* a block with artwork is a link to that artwork, opened full size; a block
     without it is a field of the client's own colour carrying the block's name
     and its one line, so the board reads as the set of assets it will hold */
  const frame = a
    ? `<a class="bblock-frame${a.fit === 'contain' ? ' is-contain' : ''}" href="${a.src}" data-block="${s.k}"
          aria-label="Open ${esc(s.label)} full size">
         <img src="${a.src}" alt="${esc(p.name)} — ${esc(s.label)}"${STILL ? '' : ' loading="lazy" decoding="async"'}>
         <span class="bblock-ov"><span>Open full size<i></i></span></span>
       </a>`
    /* an empty slot carries its key too: it is the same slot whether or not it
       holds artwork yet, so it can be addressed and given one without the board
       changing a pixel */
    : `<div class="bblock-frame is-tone" style="--bg:${tone}" data-block="${s.k}"></div>`;
  return `
    <figure class="bblock reveal${s.rows > 1 ? ' bblock--tall' : ''}" style="${style}">
      ${frame}
      <figcaption><span class="bblock-l">${esc(s.label)}</span></figcaption>
    </figure>`;
}

function brandBoard(p) {
  return `<div class="bbgrid">${brandSlots(p).map((s, i) => brandBlock(p, s, i)).join('')}</div>
    <p class="bbfoot">${L.brandBoardFoot.map(f => `<span>${esc(f)}</span>`).join('')}</p>`;
}

function projectView(sec, p) {
  const idx = sec.projects.findIndex(x => x.id === p.id);
  const plates = p.pages.map((n, i) => `
    <figure class="plate rv-img reveal" data-plate="${n}" style="--d:${Math.min(i, 6) * 70}ms">
      <a class="plate-frame" href="${esc(srcOf(p,n))}" target="_blank" rel="noopener" aria-label="Open plate ${i + 1} full size">
        <img src="${esc(srcOf(p,n))}" alt="${esc(p.name)} — plate ${i + 1}"${STILL ? '' : ' loading="lazy" decoding="async"'}>
      </a>
      <figcaption>
        <b>${esc(L.plate)} ${String(i + 1).padStart(2, '0')}</b>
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
          <a class="phead-mark" href="#/" aria-label="Hassan Aboelnour, back to the top"><img class="white" src="${LOGO.src}" alt=""><img class="red" src="${LOGO.hoverSrc}" alt=""></a>
          <span class="phead-right">
            <span class="phead-idx">${String(idx + 1).padStart(2, '0')} <em>/</em> ${String(sec.projects.length).padStart(2, '0')}</span>
            <span class="badges">${p.tools.map(t => `<b title="${toolName(t)}" aria-label="${toolName(t)}">${t}</b>`).join('')}</span>
          </span>
        </div>

        <div class="pkick reveal">
          <span>${esc(p.scope)}</span>
          <i></i>
          <span>${p.palette ? `${brandCount(p)} blocks` : `${p.pages.length} ${p.pages.length === 1 ? esc(L.unitPlateOne) : esc(L.unitPlateMany)}`}</span>
        </div>

        <div class="ptitle">
          <h1 class="display rv-mask" style="--d:80ms">${esc(p.name)}</h1>
        </div>
        ${p.intro ? `<p class="pintro">${esc(p.intro)}</p>` : ''}

        <dl class="pfacts rv-stagger">
          <div><dt>Client</dt><dd>${esc(p.name)}</dd></div>
          <div><dt>${esc(L.sector)}</dt><dd>${esc(p.sector)}</dd></div>
          <div><dt>${esc(L.scope)}</dt><dd>${esc(p.scope)}</dd></div>
          <div><dt>${esc(L.tools)}</dt><dd>${p.tools.map(toolName).join(' · ')}</dd></div>
        </dl>
      </header>

      <div class="platebar reveal">
        <span>${p.palette ? esc(L.brandBoard) : esc(L.selectedPlates)}</span>
        <span>${p.palette ? L.brandBoardNote : `01 &mdash; ${String(p.pages.length).padStart(2, '0')}`}</span>
      </div>

      ${p.palette ? brandBoard(p) : `<div class="plates">${plates}</div>`}

      <div class="pagefoot reveal">
        <a class="backlink" href="#/work/${sec.id}">${esc(L.backTo)} ${sec.title}<i></i></a>
        <div class="siblings">
          <a href="#/work/${sec.id}/${prev.id}"><span>${esc(L.previous)}</span><b>${esc(prev.name)}</b></a>
          <a href="#/work/${sec.id}/${next.id}"><span>${esc(L.next)}</span><b>${esc(next.name)}</b></a>
        </div>
      </div>
    </div>
  </section>`;
}

/* ---------------- social client page (plain grid) ---------------- */
/* A divider is a label row inside the grid, not a page of its own: it spans the
   full row so a run of designs can be named where it starts, and the grid
   carries on under it. A project with no dividers renders exactly as before. */
const dividerRow = d => `
    <div class="gbar gbar-in reveal" style="grid-column:1/-1">
      <span>${esc(d.label || '')}</span>${d.note ? `<span>${esc(d.note)}</span>` : ''}
    </div>`;
const dividersBefore = (p, n) => (p.dividers || [])
  .filter(d => Number(d.before) === Number(n)).map(dividerRow).join('');

/* Every tile carries its own picture twice: once as a soft blurred copy behind,
   once as the design itself, held whole on top. A square piece then sits in the
   4:5 frame on a glow of its own colours, and a piece that already arrives 4:5
   fills the frame and covers the glow. Nothing here knows which project it is
   rendering: any social project, present or future, gets the same treatment
   from this one function. */
function designTiles(sec, p, pages, offset) {
  return pages.map((n, i) => `${dividersBefore(p, n)}
    <a class="gtile reveal" style="--d:${(i % 3) * 70}ms" href="#/work/${sec.id}/${p.id}/${n}"
       aria-label="${esc(p.name)} — design ${offset + i + 1}">
      <span class="gtile-bg" aria-hidden="true" style="background-image:url(${srcOf(p, n)})"></span>
      <img class="gtile-art" src="${srcOf(p, n)}" alt="${esc(p.name)} — design ${offset + i + 1}"${STILL ? '' : ' loading="lazy" decoding="async"'}>
      <span class="gtile-ov"><span>${esc(L.openDesign)}<i></i></span></span>
    </a>`).join('');
}

function socialView(sec, p) {
  /* the feed first, then one section per named campaign: each with its own
     label row and count, divided from the one before it */
  const sections = [];
  if (p.pages.length) sections.push({ name: L.theFeed, pages: p.pages, campaignIndex:-1 });
  (p.campaigns || []).forEach((c,index) => { if (c.pages.length) sections.push({ name: c.name, pages: c.pages, campaignIndex:index }); });

  const total = sections.reduce((n, s) => n + s.pages.length, 0);
  let offset = 0;
  const body = sections.map((s, i) => {
    const grid = `<div class="ggrid">${designTiles(sec, p, s.pages, offset)}</div>`;
    offset += s.pages.length;
    return `
      <section class="gsec" data-campaign-index="${s.campaignIndex}">
        <div class="gbar${s.campaignIndex>=0 ? ' gbar-camp' : ''} reveal">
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
            <div><dt>${esc(L.sector)}</dt><dd>${esc(p.sector)}</dd></div>
            <div><dt>${esc(L.scope)}</dt><dd>${esc(p.scope)}</dd></div>
            <div><dt>${esc(L.designs)}</dt><dd>${String(total).padStart(2, '0')}</dd></div>
            <div><dt>${esc(L.tools)}</dt><dd>${p.tools.map(toolName).join(' · ')}</dd></div>
          </dl>
        </div>
      </header>

      ${body}

      <div class="pagefoot reveal">
        <a class="backlink" href="#/work/${sec.id}">${esc(L.backTo)} ${sec.title}<i></i></a>
        <div class="siblings">
          <a href="#/work/${sec.id}/${prev.id}"><span>${esc(L.previous)}</span><b>${esc(prev.name)}</b></a>
          <a href="#/work/${sec.id}/${next.id}"><span>${esc(L.next)}</span><b>${esc(next.name)}</b></a>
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
      ? `<a href="#/work/${sec.id}/${next.id}"><span>${esc(L.next)}</span><b>${esc(next.name)}</b></a>`
      : `<a href="#/work/${sec.id}/${prev.id}"><span>${esc(L.previous)}</span><b>${esc(prev.name)}</b></a>
          <a href="#/work/${sec.id}/${next.id}"><span>${esc(L.next)}</span><b>${esc(next.name)}</b></a>`;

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
            <div><dt>${esc(L.sector)}</dt><dd>${esc(p.sector)}</dd></div>
            <div><dt>${esc(L.scope)}</dt><dd>${esc(p.scope)}</dd></div>
            <div><dt>${esc(L.designs)}</dt><dd>${String(p.pages.length).padStart(2, '0')}</dd></div>
            <div><dt>${esc(L.tools)}</dt><dd>${p.tools.map(toolName).join(' · ')}</dd></div>
          </dl>
        </div>
      </header>

      <figure class="ehero reveal">
        <a class="gtile ehero-tile" href="#/work/${sec.id}/${p.id}/${heroN}"
           aria-label="${esc(p.name)} — key visual">
          <picture class="ehero-pic">${p.artM && p.artM[String(heroN)] ? `<source media="(max-width:600px)" srcset="${p.artM[String(heroN)]}">` : ''}<img src="${srcOf(p, heroN)}" alt="${esc(p.name)} — key visual"${STILL ? '' : ' loading="lazy" decoding="async"'}></picture>
          <span class="gtile-ov"><span>${esc(L.openDesign)}<i></i></span></span>
        </a>
      </figure>

      ${rest.length ? `<div class="ggrid">${designTiles(sec, p, rest, 1)}</div>` : ''}

      <div class="pagefoot reveal">
        <a class="backlink" href="#/work/${sec.id}">${esc(L.backTo)} ${esc(sec.title)}<i></i></a>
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
          <div><dt>${esc(L.viewerDesign)}</dt><dd data-note="what"></dd></div>
          <div><dt>${esc(L.viewerFeeling)}</dt><dd data-note="feeling"></dd></div>
          <div><dt>${esc(L.viewerGoal)}</dt><dd data-note="goal"></dd></div>
        </dl>
        <ul class="vwr-tags"></ul>
      </aside>
    </div>
    <div class="vwr-nav">
      <button class="vwr-btn vwr-prev" type="button" aria-label="${esc(L.viewerPrev)}">${CHEV}</button>
      <span class="vwr-mcount" aria-hidden="true"><b>01</b><i></i><span>01</span></span>
      <button class="vwr-btn vwr-next" type="button" aria-label="${esc(L.viewerNext)}">${CHEV}</button>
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
  /* the editor needs to know which design's copy this panel is showing */
  el.setAttribute('data-note-key', VIEW.proj.id + '/' + (item ? item.k : n));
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
  return brandSlots(p).filter(s => p.brand && p.brand[s.k]).map(s => ({
    k: s.k,
    label: s.label,
    src: p.brand[s.k].src,
    /* his own words for this block if he has written any, otherwise the
       block's caption and the project's scope */
    note: DESIGN_NOTES[p.id + '/' + s.k] || { what: s.cap || s.label, tags: [s.label, p.scope] }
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
const CLIENT_TONES = SITE.clientTones;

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
  /* the featured card is a picture when he has one. The tone stays underneath it
     as the ground the picture loads over, and is the whole card while no picture
     exists, so a project with neither still reads as a block rather than a hole. */
  /* the approved card uses the cover he sent. A client card always has a
     picture: when there is no cover, the client's own first design stands in,
     because every client already ships its plates. A picture that fails to
     load removes itself and leaves the tone card, so a card is never a hole. */
  /* the cover he sent is a 4:5 crop of the work, so it fills the card. A
     stand-in picture is the client's own design, drawn whole rather than
     cropped, and a design that is only a placeholder slot (the event art is a
     coloured frame with its number on it) is no picture at all: the card falls
     back to the tone card the approved design already uses for a client with
     no cover. */
  const fallback = p.pages && p.pages.length ? srcOf(p, p.pages[0]) : '';
  const fits = !p.card && /\.(jpe?g|png|webp)$/i.test(fallback);
  const pic = clientCard(sec) ? (p.card || (fits ? fallback : '')) : p.card;
  const card = pic
    ? `<img src="${esc(pic).replace(/"/g, '&quot;')}" alt="" loading="lazy" decoding="async" onerror="this.remove()">`
    : '';
  return `
        <a class="feat reveal" href="#/work/${sec.id}/${p.id}" style="--d:${i * 70}ms">
          <span class="feat-cover${fits ? ' feat-cover--fit' : ''}" style="--bg:${tone};--ink:${clientInk(tone)}">${card}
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
      /* a hidden project has no page: the section page below is the answer, and
         that is deliberate rather than an accident of the lookup */
      if (!found.proj && hiddenProj(path[1], path[2])) found.hidden = true;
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
    /* the item is "on" when it points at the page he is looking at */
    const here = '#' + location.hash.replace(/^#/, '');
    const on = sec ? a.getAttribute('href') === '#/work/' + sec.id : a.getAttribute('href') === here;
    a.classList.toggle('is-on', on);
  });

  if (!sec && path[0] !== 'contact') {
    initEntrance();
    initBento();
  }
  initReveals();
  initSummaryMarks();
  initCharacterCycle();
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

  /* the page has just been written, so the per-element hover settings are put
     on the elements that exist now — the name, the role line, the label, the
     CV rows — not only on the static bar. It only sets attributes and custom
     properties, so running it again changes nothing that is already right. */
  applyTheme();
}

/* ---------------- the character beside the summary ---------------- */
/* The original shows first and stays as the resting layer. A step dissolves the
   next pose in over it (CHAR_FADE, eased), then that pose becomes the resting
   layer so the next step starts from a clean pair. Leaving dissolves back to the
   original. Every alternate is preloaded before it is ever used, and with
   prefers-reduced-motion the step is a cut instead of a fade. */
const CHAR_FADE = 300;

function initCharacterCycle() {
  const fig = $('.sum-fig');
  if (!fig) return;
  const base = fig.querySelector('.sum-char');
  const top = fig.querySelector('.sum-char-top');
  if (!base || !top) return;
  const list = characterList().map(c => c.src);
  if (list.length < 2) return;

  list.slice(1).forEach(src => { const p = new Image(); p.src = src; });

  /* the figure is decorative and the page lets the pointer through it; with a
     list to step through it has to take the pointer itself */
  fig.style.pointerEvents = 'auto';
  fig.style.cursor = 'pointer';

  const reduce = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* reduced motion: no layers, no fades, no state to get wrong — the resting
     image is simply replaced, which is a cut */
  if (reduce) {
    /* at is where the sequence stands. Showing the original does not move it;
       only a step does. */
    let at = 0;
    const show = n => {
      base.src = list[n];
      top.removeAttribute('src');
      top.style.transition = 'none';
      top.style.opacity = '0';
      top.style.display = 'none';
    };
    const advance = () => { at = at + 1 >= list.length ? 1 : at + 1; show(at); };
    const back = () => show(0);
    if (window.matchMedia && window.matchMedia('(hover:hover)').matches) {
      fig.addEventListener('pointerenter', advance);
      fig.addEventListener('pointerleave', back);
    }
    fig.addEventListener('click', advance);
    return;
  }

  const ease = 'cubic-bezier(.45,0,.55,1)';

  /* shown: what the base layer holds, always a fully opaque frame.
     target: where the figure is heading. The top layer is the only thing that
     ever fades, and the base only takes a pose once the top is fully opaque. */
  let shown = list[0];
  let target = list[0];
  let topSrc = null;
  let animating = false;
  let timer = null;

  const topOpacity = () => {
    const v = parseFloat(getComputedStyle(top).opacity);
    return isNaN(v) ? 0 : v;
  };
  const clearTop = () => { top.style.transition = 'none'; top.style.opacity = '0'; };

  function finish(value) {
    clearTimeout(timer); timer = null;
    if (!animating) return;
    animating = false;
    const op = topOpacity();
    if (value === 1 && op > 0.999) {
      /* only a frame that is fully on screen moves down to the base */
      const src = top.getAttribute('src');
      if (src) { base.src = src; shown = src; }
      clearTop();
    } else if (value === 0) {
      clearTop();
    }
    step();
  }

  function animateTo(value) {
    const duration = parseFloat(getComputedStyle(fig).getPropertyValue('--character-fade'));
    const dur = Number.isFinite(duration) ? Math.max(0,duration) : CHAR_FADE;
    /* reduced motion: no fade at all. The step is a cut, and it commits here
       rather than through finish(), which reads the rendered opacity back */
    if (dur === 0) {
      animating = false;
      if (value === 1) {
        const src = top.getAttribute('src');
        if (src) { base.src = src; shown = src; }
      }
      clearTop();
      step();
      return;
    }
    const from = topOpacity();
    animating = true;
    /* start from the opacity actually on screen, so a fade that is reversed
       halfway continues from where the eye is rather than snapping */
    top.style.transition = 'none';
    top.style.opacity = String(from);
    void top.offsetWidth;
    if (Math.abs(from - value) < 0.002) {
      top.style.opacity = String(value);
      finish(value);
      return;
    }
    top.style.transition = 'opacity ' + dur + 'ms ' + ease;
    top.style.opacity = String(value);
    clearTimeout(timer);
    /* transitionend is the clean signal; the timer covers a page that turns
       transitions off, and is cancelled the moment anything else happens */
    timer = setTimeout(() => finish(value), dur + 90);
  }

  function step() {
    if (animating) return;
    if (target === shown) {
      if (topOpacity() > 0.002) animateTo(0);
      else clearTop();
      return;
    }
    if (topSrc !== target) {
      /* a different pose is still on the top layer: take it out first, so the
         new one always fades in from nothing */
      if (topOpacity() > 0.002) { animateTo(0); return; }
      top.src = target;
      topSrc = target;
    }
    animateTo(1);
  }

  top.addEventListener('transitionend', e => {
    if (e.propertyName === 'opacity') finish(parseFloat(top.style.opacity) >= 1 ? 1 : 0);
  });

  /* a new intent cancels the fade in flight and reverses from where it is */
  function retarget(nextTarget) {
    target = nextTarget;
    if (animating) {
      clearTimeout(timer); timer = null;
      animating = false;
      animateTo(0);
      return;
    }
    step();
  }

  /* where the sequence stands. The fade machine below never touches it: leaving
     puts the original back on screen but does not rewind the sequence, so the
     next hover continues where the last one left off. Past the last pose it
     wraps to the second, since the original is the resting state, not a step. */
  let at = 0;
  const next = () => {
    at = at + 1 >= list.length ? 1 : at + 1;
    retarget(list[at]);
  };
  const rest = () => retarget(list[0]);

  if (window.matchMedia && window.matchMedia('(hover:hover)').matches) {
    fig.addEventListener('pointerenter', next);
    fig.addEventListener('pointerleave', rest);
  }
  fig.addEventListener('click', next);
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
navFit();
