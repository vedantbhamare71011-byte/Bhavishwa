# Layout and design

Screenshots of every section are in [reference/screenshots/](reference/screenshots/) under `desktop-light`, `desktop-dark` and `mobile-light`.

## Overall look

Deep navy "space" bands alternate with pale grey-blue bands. Violet is for action, teal for "live" signals. Line-art diagrams stand in for photography: there are **no photos anywhere**, and the logo is the only image file. Buttons and tags are pill-shaped, boxes have thin borders and small corners.

## Section layouts (desktop)

| Section | Background | Layout |
|---|---|---|
| Hero | Navy with stars | Text left (480 px), orbit right and bleeding off the edge, caption under the text, ticker along the bottom |
| Frontiers | Light | 4-column bordered grid. Semiconductor card takes 2×2. Each card: animated picture, name, headline, capabilities, links, dashed line, statistic. Then a two-column list of 9 expertise areas |
| Semiconductors | Navy | Heading left, statistic right. 7 icons joined by a moving dashed line. Tags. Two buttons |
| I'm here as | White strip | Label plus 5 columns split by thin lines |
| About | Light | Text left, factsheet right. Navy band with the name in Hindi: भारत + विश्व = Bhavishwa. 5-step timeline |
| Ideas and IP | Grey-blue | Heading and 2×2 numbered steps left, circular diagram right |
| Vision | Navy | Large statement left, logo in a dotted ring right. 6 mission verbs (3×2) beside 5 values |
| How we work | Light | 5 numbered steps in a row, then a line that forks into 3 routes |
| R&D support | Grey-blue | 4 statistics in a row, paragraph, 8 services in 2 columns, violet banner |
| Manifesto | Navy | One line of very large scrolling text |
| Ventures | Light | 2-column grid of 8 "patent drawing" cards: figure, status tag, name, tagline, blurb |
| Partner | Grey-blue | Tabs and panel, 9-row table, 5-step journey |
| Impact | Navy | 7-row table: figure, problem, response, UN goals |
| Team | Light | 2×2 statistics left, 8 skills right, two paragraphs |
| Perspectives | Grey-blue | 2×2 list of essays |
| Connect | Navy | Intro and contact left, form card right |
| Footer | Navy | Brand plus 3 link columns, then legal text |

### Venture page

Navy hero (breadcrumb, status, name, tagline, summary, buttons, figure) → problem beside key figure → numbered steps → *(TerraVigil only: benchmark band)* → capabilities beside audience and ways to partner → figure key → navy call to action → previous and next.

## Colours

| Role | Light | Dark |
|---|---|---|
| Page background | `#F5F6FA` | `#0A0D20` |
| Alternate band | `#ECEEF6` | `#0F1330` |
| Card | `#FFFFFF` | `#151A38` |
| Text | `#10142E` | `#EEF0F7` |
| Secondary text | `#3A3F62` | `#C3C6DA` |
| Muted text | `#5F6482` | `#9398B3` |
| Navy band | `#10142E` | `#141A3C` |
| Action violet | `#6C4CF1` (hover `#5835E8`) | same |
| Violet for links and text | `#5A3CE4` | `#A895FA` |
| Violet on navy | `#A08DF8` | same |
| Signal teal | `#21D4C4` | same |
| Error | `#B42343` (on navy `#FF9AAE`) | `#FF9AAE` |

The logo is green, gold and teal-blue on slate. **The site's violet does not appear in the logo at all.**

## Type

- **Headings, buttons, figures:** Space Grotesk (400, 500, 600), tight letter spacing
- **Body:** Inter (400, 500, 600), 17 px, line height 1.6
- **Hindi:** Noto Sans Devanagari (500, 600)

| Style | Size (mobile to desktop) |
|---|---|
| Hero title | 38 to 61 px |
| Venture title | 42 to 70 px |
| Section heading | 32 to 53 px |
| Manifesto | 29 to 56 px |
| Intro paragraph | 18 to 21 px |
| Source notes | 13 px |

## Spacing and shape

- Content width 1240 px, side margins 20 to 56 px
- Section padding 72 to 136 px top and bottom
- Header 68 px
- Corners: pills for buttons and tags, 3 to 8 px for boxes
- Icons: 24 px grid, 1.6 px line

## Breakpoints

| Width | Change |
|---|---|
| 1260 px | Top links become a Menu button |
| 1180 px | Hero stacks: text, orbit, caption |
| 1100 px | Frontier grid goes to 3 columns, chip chain to 4 |
| 900 px | Most two-column sections stack, timelines turn vertical |
| 860 px | Frontier grid to 2 columns, tables stack |
| 640 px | Orbit labels hidden, venture chips shown |
| 600 px | Header button hidden |
| 540 px | Frontier grid to 1 column |

## Motion

- Runs only while on screen. Switched off for visitors who ask for reduced motion.
- Tickers: 55 seconds (frontiers) and 70 seconds (manifesto) per loop
- Button and link hover: 0.15 seconds
- Orbit line: 0.7 seconds

## Illustrations

All are drawn in code (SVG) inside [reference/source/index.html](reference/source/index.html).

### Frontier pictures (13, animated)

| Frontier | Picture | Labels in it |
|---|---|---|
| Space | Satellite swinging a radar beam over Earth's curve | |
| Quantum | Atom: three orbits, electrons, pulsing core | |
| Bio | Turning DNA strand | |
| Agri | Seedlings growing under a sun | ₹ fair price |
| Chem | CO₂ entering a flask, hexagon leaving | CO₂, product |
| Nano | Shimmering graphene lattice | |
| Semiconductor | Dot travelling sand to chip | sand, ingot, wafer, chip |
| Climate | CO₂ falling from a cloud into a capture unit, then a leaf | CO₂ |
| Water | Drop falling inside a recycling loop | |
| AI & Trust | Camera scan with sound wave and tick | 99.4% |
| Health | Microfluidic chip and pulse | |
| Ed | Open book with an atom above | |
| Work | Map pins dropping around a match radius | ₹ per day |

### Venture figures (7 plus an open one)

Drawn like patent drawings, with corner marks, "Fig. 1" captions and numbered parts. Each venture page has a key explaining the numbers. A-Mart's figure includes the letter A in three Indian scripts (अ ಅ অ).

### Other

IP cycle diagram, 7 semiconductor icons, 13 frontier icons, route fork.

## Screen-reader-only labels

"Ways to work with Bhavishwa" (engagement table) and "Enquiry text" (copy box on the form).
