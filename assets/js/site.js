/* ============================================================
   Hassan Aboelnour — portfolio site
   Light motion only: one scroll-driven entrance, reveals, panel.
   ============================================================ */

const params = new URLSearchParams(location.search);
const STILL = params.has('still');
if (STILL) document.documentElement.classList.add('still');
if (params.get('arrive')) document.documentElement.classList.add('arrived');

const projects = [
  {
    id: 'wood-b', n: '01', name: 'Wood-B', cat: 'Branding', script: 'brand',
    img: 'assets/img/covers/woodb.jpg',
    scope: 'Identity · Packaging · Social', type: 'Print · Digital',
    idea: 'Wood-B started as a simple idea — something handmade, heartfelt and full of meaning. Not just a brand: a story about moments, memories and the beauty in the little things.',
    does: [
      'A warm palette and vintage texture carry the handmade feel into every piece.',
      'One mark, one pattern and one photo language hold the phone cases, stickers and feed together.',
      'The identity reads the same on a case in someone’s hand as on a shop poster.'
    ],
    tools: ['Ai', 'Ps']
  },
  {
    id: 'elghrabawy', n: '02', name: 'Elghrabawy', cat: 'Branding', script: 'identity',
    img: 'assets/img/covers/elghrabawy.jpg',
    scope: 'Logo · Identity', type: 'Print · Digital',
    idea: 'A commercial photography studio lives on images that sell the product. The identity had to stay quiet enough for the photographs to do the talking.',
    does: [
      'A restrained mark and a single typeface keep the studio out of the way of its own work.',
      'A neutral palette lets every shoot sit inside the same frame.',
      'The system holds on a card, a stamp and a social grid without redrawing anything.'
    ],
    tools: ['Ai', 'Ps']
  },
  {
    id: 'salint', n: '03', name: 'Salint Games', cat: 'Branding', script: 'games',
    img: 'assets/img/covers/salint.jpg',
    scope: 'Logo · Identity', type: 'Digital',
    idea: 'A game studio where every pixel is meant to pulse with purpose — worlds, stories that stick, and beauty you can play.',
    does: [
      'A sharp monogram built to survive at 16px in a store listing and at full size on a screen.',
      'One hot accent against black gives the studio a signal colour it can own.',
      'The mark and its angle repeat across covers, avatars and motion, so the brand holds without a logo lockup everywhere.'
    ],
    tools: ['Ai', 'Ps']
  },
  {
    id: 'crepe', n: '04', name: 'The Crepe Company', cat: 'Social', script: 'social',
    img: 'assets/img/covers/crepe.jpg',
    scope: 'Social media', type: 'Digital',
    idea: 'A proudly Egyptian brand making fresh, fully loaded crepes — sweet, savoury, and their own pizza crepe. The feed had to feel as generous as the food.',
    does: [
      'A template set that lets the kitchen post daily without a designer in the loop.',
      'Food shot close and big, with the brand colour doing the framing instead of decoration.',
      'Arabic and English set to the same grid, so the feed never breaks rhythm.'
    ],
    tools: ['Ai', 'Ps']
  },
  {
    id: 'banino', n: '05', name: 'Banino', cat: 'Social', script: 'social',
    img: 'assets/img/covers/banino.jpg',
    scope: 'Social media', type: 'Digital',
    idea: 'Tacos, loaded fries and smoke — a food brand whose whole personality has to land in the first frame of a phone screen.',
    does: [
      'High-contrast food photography against a dark frame, so the product never competes with the background.',
      'A fixed corner system for logo, price and call to action across the feed.',
      'Offer posts and product posts share one layout, so a discount still looks like the brand.'
    ],
    tools: ['Ai', 'Ps']
  },
  {
    id: 'harrods', n: '06', name: 'Harrods Pizza', cat: 'Menus', script: 'menus',
    img: 'assets/img/covers/menu-cover.jpg',
    img2: 'assets/img/covers/menu-page.jpg',
    scope: 'Menus · Social', type: 'Print · Digital',
    idea: 'Designing menus is one of my favourite challenges. It isn’t just about organising food items — it’s about telling the story of the brand in a creative, modern way.',
    does: [
      'One grid holds every section, so the whole menu reads in a single pass.',
      'Prices sit on one right edge; the eye never hunts for a number.',
      'Red and Didone carry the brand, not decoration.'
    ],
    tools: ['Ai', 'Ps']
  },
  {
    id: 'larosto', n: '07', name: 'La Rosto', cat: 'Menus', script: 'menus',
    img: 'assets/img/covers/larosto.jpg',
    img2: 'assets/img/covers/larosto-fan.jpg',
    scope: 'Menu system', type: 'Print',
    idea: 'A diverse mix of flavours — burger, pizza, Asian, main course — brought under one modern identity without losing a single dish.',
    does: [
      'Four sections, one structure: the customer learns the menu once and reads the rest faster.',
      'Colour separates the sections without adding a second layout.',
      'Print and digital versions share the same grid, so nothing is redrawn for delivery apps.'
    ],
    tools: ['Ai', 'Ps']
  },
  {
    id: 'crave', n: '08', name: 'Crave', cat: 'Menus', script: 'menus',
    img: 'assets/img/covers/crave-menus.jpg',
    img2: 'assets/img/covers/crave.jpg',
    scope: 'Menu system · Social', type: 'Print · Digital',
    idea: 'A café that dares to mix the unexpected — crazy-good flavours and combinations for people who like to try things.',
    does: [
      'A soft palette that separates Crave from every other café menu in the same street.',
      'Category pages built as spreads, so the long list still feels light.',
      'The same system drops onto social posts without a second design.'
    ],
    tools: ['Ai', 'Ps']
  }
];

const $ = (s, r = document) => r.querySelector(s);
const $$ = (s, r = document) => Array.from(r.querySelectorAll(s));
const clamp = (v, a, b) => Math.min(b, Math.max(a, v));
const smooth = (a, b, v) => {
  const t = clamp((v - a) / (b - a), 0, 1);
  return t * t * (3 - 2 * t);
};

/* ---------------- bento ---------------- */
const bento = $('#bento');
const layout = ['t-a', 't-b', 't-c', 't-d', 't-e', 't-f', 't-g', 't-h'];

function renderBento() {
  const tiles = projects.map((p, i) => `
    <button class="tile ${layout[i]}" data-id="${p.id}" data-cat="${p.cat}" aria-label="${p.name}, ${p.cat}">
      <img src="${p.img}" alt=""${STILL ? "" : " loading=\"lazy\" decoding=\"async\""}>
      <span class="scrim"></span>
      <span class="tile-num">${p.n}</span>
      <span class="tile-cap"><b>${p.name}</b><em>${p.cat}</em></span>
    </button>`).join('');

  bento.innerHTML = tiles + `
    <a class="cta" href="https://www.behance.net/itzwo_ody" target="_blank" rel="noopener">
      <div class="k">Full index</div>
      <div class="t">All projects</div>
      <div class="a"><i></i>Open</div>
      <svg width="200" height="200" viewBox="0 0 200 200" fill="none" aria-hidden="true">
        <circle cx="100" cy="100" r="60" stroke="#F9272C" stroke-opacity=".35"/>
        <circle cx="100" cy="100" r="80" stroke="#F9272C" stroke-opacity=".22"/>
        <circle cx="100" cy="100" r="98" stroke="#F9272C" stroke-opacity=".12"/>
      </svg>
    </a>`;

  $$('.tile', bento).forEach(t => {
    t.addEventListener('click', () => openPanel(projects.findIndex(p => p.id === t.dataset.id)));
  });
}
renderBento();

/* ---------------- filters ---------------- */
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

/* ---------------- case panel ---------------- */
const panel = $('#panel');
let current = 0;
let lastFocus = null;

function fillPanel(i) {
  const p = projects[i];
  current = i;
  $('#panel-img').src = p.img;
  $('#panel-img').alt = p.name;
  const img2 = $('#panel-img2');
  if (p.img2) { img2.src = p.img2; img2.alt = ''; img2.hidden = false; }
  else { img2.removeAttribute('src'); img2.hidden = true; }
  $('#panel-kick').textContent = 'Project ' + p.n;
  $('#panel-cat').textContent = p.cat;
  $('#panel-num').textContent = p.n;
  $('#panel-bar-name').textContent = p.name;
  $('#panel-scope').textContent = p.scope.split(' \u00b7 ')[0] + ' \u2014 ' + p.type.split(' \u00b7 ')[0];
  $('#panel-name').textContent = p.name;
  $('#panel-script').textContent = p.script;
  $('#panel-idea').textContent = p.idea;
  $('#panel-meta').innerHTML = `
    <div><span>Client</span><b>${p.name}</b></div>
    <div><span>Scope</span><b>${p.scope}</b></div>
    <div><span>Type</span><b>${p.type}</b></div>`;
  $('#panel-does').innerHTML = p.does.map(d => `<li>${d}</li>`).join('');
  $('#panel-tools').innerHTML = p.tools
    .map(t => `<div class="tool"><div class="ic">${t}</div><div class="nm">${t === 'Ai' ? 'Illustrator' : 'Photoshop'}</div></div>`)
    .join('');
  $('#panel-next-name').textContent = projects[(i + 1) % projects.length].name;
  $('.detail').scrollTop = 0;
}

function openPanel(i) {
  lastFocus = document.activeElement;
  fillPanel(i);
  panel.classList.add('is-open');
  panel.setAttribute('aria-hidden', 'false');
  document.body.style.overflow = 'hidden';
  panel.setAttribute('tabindex', '-1');
  panel.focus({ preventScroll: true });
}
function closePanel() {
  panel.classList.remove('is-open');
  panel.setAttribute('aria-hidden', 'true');
  document.body.style.overflow = '';
  if (lastFocus) lastFocus.focus({ preventScroll: true });
}
$('#panel-close').addEventListener('click', closePanel);
$('#panel-prev').addEventListener('click', () => fillPanel((current + projects.length - 1) % projects.length));
$('#panel-next').addEventListener('click', () => fillPanel((current + 1) % projects.length));
panel.addEventListener('click', e => { if (e.target === panel) closePanel(); });
document.addEventListener('keydown', e => {
  if (!panel.classList.contains('is-open')) return;
  if (e.key === 'Escape') closePanel();
  if (e.key === 'ArrowLeft') fillPanel((current + projects.length - 1) % projects.length);
  if (e.key === 'ArrowRight') fillPanel((current + 1) % projects.length);
});

/* ---------------- entrance scroll ---------------- */
const ent = $('#entrance');
const art = $('.art');
const figure = $('.figure');
const veil = $('.veil');
const lockup = $('.lockup');
const cue = $('.cue');
const nav = $('#nav');

function entrance(force) {
  const total = ent.offsetHeight - window.innerHeight;
  const p = (force != null) ? force : clamp(-ent.getBoundingClientRect().top / total, 0, 1);

  // the whole plate drifts slowly, a camera push
  const artY = -p * 6;
  const artS = 1 + p * 0.05;
  art.style.transform = `translate3d(0,${artY.toFixed(2)}%,0) scale(${artS.toFixed(3)})`;

  // beat 1: the figure falls away from the camera and fades into the dark
  const fall = smooth(0.02, 0.54, p);
  figure.style.transform =
    `translate3d(0,${(artY + fall * 34).toFixed(2)}%,0) scale(${(artS * (1 - fall * 0.16)).toFixed(3)})`;
  figure.style.opacity = (1 - smooth(0.30, 0.58, p)).toFixed(3);

  veil.style.opacity = (0.58 + p * 0.40).toFixed(3);

  // beat 2: PORTFOLIO arrives
  const lp = smooth(0.36, 0.70, p);
  lockup.style.opacity = lp.toFixed(3);
  lockup.style.transform = `translate3d(0,${((1 - lp) * 62).toFixed(1)}px,0)`;

  cue.style.opacity = (1 - clamp(p * 3, 0, 1)).toFixed(2);
}

/* ---------------- reveals ---------------- */
const io = new IntersectionObserver(entries => {
  entries.forEach(e => {
    if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); }
  });
}, { threshold: 0.12, rootMargin: '0px 0px -6% 0px' });
$$('.reveal').forEach(el => io.observe(el));

/* ---------------- scroll spy + nav ---------------- */
const spyLinks = $$('[data-spy]');
const spySections = spyLinks.map(a => document.getElementById(a.dataset.spy)).filter(Boolean);

function spy() {
  nav.classList.toggle('is-stuck', window.scrollY > 40);
  let active = null;
  spySections.forEach(s => {
    const r = s.getBoundingClientRect();
    if (!r.height) return;
    if (r.top <= window.innerHeight * 0.42) active = s.id;
  });
  spyLinks.forEach(a => a.classList.toggle('is-on', a.dataset.spy === active));
}

/* ---------------- loop ---------------- */
let ticking = false;
function onScroll() {
  if (ticking) return;
  ticking = true;
  requestAnimationFrame(() => {
    if (!STILL) entrance();
    spy();
    ticking = false;
  });
}
window.addEventListener('scroll', onScroll, { passive: true });
window.addEventListener('resize', onScroll);

if (!STILL) entrance();
if (STILL && params.get('p') !== null) entrance(parseFloat(params.get('p')));
spy();

/* ---------------- screenshot helpers ---------------- */
const only = params.get('only');
if (only) {
  document.documentElement.classList.add('only-' + only);
  $$('main > section').forEach(s => {
    if (s.id !== only) s.style.display = 'none';
  });
  const f = $('.foot'); if (f && only !== 'foot') f.style.display = 'none';
  window.scrollTo(0, 0);
}
if (params.get('panel')) {
  const i = projects.findIndex(p => p.id === params.get('panel'));
  if (i > -1) openPanel(i);
}
spy();
