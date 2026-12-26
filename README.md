# Portfolio — Hassan Aboelnour

The portfolio site for Hassan Aboelnour, graphic designer. One page: entrance, selected work, about, contact, and a case-study panel that opens a project the way a post opens on Instagram.

**Status: built, not published.** The repo is private and GitHub Pages is off. Nothing goes public until Hassan says so.

## Running it

No build step. Open `index.html` in a browser, or serve the folder:

```
python3 -m http.server 8000
```

Then `http://localhost:8000`.

## The page

| Section | What it does |
| --- | --- |
| Entrance | The falling-figure artwork from his own cover, full bleed. Scrolling a little drops the figure away from the plate, then the PORTFOLIO lockup arrives — his monogram, his name, the red script and the Didone word — and only after that does the page move into Selected Work. |
| Work | `01 — Selected work`. Huge WORK crossed by the red script "selected", a short lead, filter chips (All / Branding / Social / Menus) and a bento grid of eight projects. Each tile opens the case panel. |
| About | `02 — About`. DESIGN crossed by "with intent", a short first-person note, the three disciplines, tools and a link to Behance. |
| Contact | `03 — Contact`. "Have a brand to build?" with the email, Behance, location and availability. |
| Case panel | The project as an Instagram-style post on the left (avatar, name, artwork on a blurred fill, category and count) and, beside it, the idea, what it does, and the tools. Arrow keys and Esc work. |

## The identity

- Ground `#0D0D0D`, faint grain and a very faint 1px grid over everything.
- Display type: Bodoni, white caps. Labels: Montserrat, small, wide tracking. A thin script for the red words.
- One red ramp, nothing else: `#F9272C` `#DC0000` `#9F0202` `#5C0000`.
- Motifs: the red script crossing a big serif word, concentric thin red arcs, generous dark space.
- Motion is light: one scroll-driven entrance, small reveals, the panel. Nothing bounces.

## Files

```
index.html            the whole site
assets/css/site.css   tokens, type, sections, panel, still/screenshot mode
assets/js/site.js     projects data, bento, filters, panel, entrance scroll, reveals
assets/img/           artwork and project images
fonts/                Bodoni, Montserrat, script
make-figure.py        builds hero-plate.jpg and hero-figure.png from hero-art.jpg
```

Screenshot helpers on the URL: `?still=1` freezes motion, `&p=0.3` sets the entrance progress, `&only=work` shows one section, `&panel=harrods` opens a case, `&arrive=1` shows the entrance lockup.

## What is placeholder

Everything here is good enough to judge the design, not to ship.

- **Entrance artwork.** `assets/img/hero-art.jpg` is a retouched 2800x1400 version of page 1 of his PDF. The clean, uncompressed original is needed.
- **The red script.** `assets/img/script-woods.png` is traced out of that same cover page so the lockup matches his own artwork. A proper vector of "Wood's" would be better.
- **The PORTFOLIO wordmark.** Currently live type in Bodoni. His real wordmark should replace it.
- **Project images.** `assets/img/covers/` are crops from the PDF pages. They are placeholders for high-quality uncompressed exports.
- **Case copy.** The idea and "what it does" lines are paraphrased from his deck text. He should write or approve the final words.
- **Monogram.** `assets/img/monogram.png` is cut from the cover; a vector is needed.

## Working notes

- His first feedback on the concept: the display titles need a lot of improvement, the body copy is good, the entrance "crop" was intended (it is the scroll screen), and the project tile crops are fine.
- So the titles were rebuilt: the script word now sits above the serif word and crosses its cap line the way it does on his cover, instead of floating over the middle of the letters.
- Section structure and the real project copy are still his to send.

## Nothing cropped in the type

Display titles are set to sit inside the viewport at every width tested (1440, 1080, 820, 390). No word is cut by the edge. If a title ever needs to be clipped, that is a bug.
