# Navigation and routing

## How the site is built

- One static HTML file (205 KB, 57 KB compressed) hosted on GitHub Pages. CSS and JavaScript are written inside it. No framework.
- No analytics, cookies, login or backend. The only outside service is Google Fonts.
- There are really only **two views**: the home view (every section stacked) and the venture view (one venture page drawn by script).

## What happens on a menu click

1. The script stops the normal page load.
2. It changes the address bar, for example to `/about`.
3. It smooth-scrolls the same page to that section, moves keyboard focus to the heading and changes the tab title.

So `/about` looks like a page but is a scroll position. This is the behaviour to replace with real pages.

Ventures are the exception: clicking one hides the home view and shows a real separate page, starting at the top.

## Order of the long page

Full height is about 22,000 px on desktop (roughly 25 screens) and 38,700 px on mobile.

| # | Section | URL | Height at 1440 px | In top menu? |
|---|---|---|---|---|
| 1 | Hero and orbit | `/` | 1,130 | logo |
| 2 | Frontiers | `/frontiers` | 3,220 | yes |
| 3 | Semiconductors | `/semiconductors` | 920 | yes |
| 4 | "I'm here as" selector | none | 150 | no |
| 5 | About | `/about` | 1,400 | yes |
| 6 | Ideas and IP | `/ip` | 1,020 | yes |
| 7 | Vision | `/vision` | 1,240 | **no** |
| 8 | How we work | `/how-we-work` | 990 | **no** |
| 9 | R&D support | `/rd-support` | 1,580 | yes |
| 10 | Manifesto ticker | none | 210 | no |
| 11 | Ventures grid | `/ventures` | 3,000 | yes |
| 12 | Partner | `/partner` | 2,090 | yes |
| 13 | Impact | `/impact` | 1,370 | **no** |
| 14 | Team | `/team` | 940 | **no** |
| 15 | Perspectives | `/perspectives` | 970 | **no** |
| 16 | Connect | `/connect` | 1,090 | yes (button) |

On desktop, the five "no" pages can only be reached from the footer or by scrolling.

## Menus

- **Top bar:** logo, 7 links, "Start a conversation" button. Fixed in place. The current section's link is highlighted while scrolling.
- **Full-screen menu:** replaces the links below 1260 px. 12 links plus the button.
- **Footer:** Company (5), Ventures (7), Work with us (7).
- **Orbit:** 21 links. See [02-orbit-navigation.md](02-orbit-navigation.md).
- **Ticker under the hero:** 13 frontier links.
- **Venture pages:** breadcrumb, plus previous, all and next links at the bottom.

## All URLs

| URL | Opens | Status when opened directly |
|---|---|---|
| The 13 section URLs above | Home view, scrolled | 200 |
| `/gas-plasma-synthesizer`, `/terravigil`, `/crosscheck`, `/a-mart`, `/ikomai`, `/science-kits`, `/water-recyclers` | Venture page | 200 |
| `/frontiers/{space, quantum, bio, agri, chem, nano, semi, climate, water, ai, health, edu, work}` | Home view, scrolled to that card with a highlight | **404** (all 13 tested) |
| Short aliases such as `/contact`, `/products`, `/quantum` | Redirected by script to the right section | **404** (tested these three) |
| Anything else | "We couldn't find that page." | 404 |

The 404 rows still look fine to a visitor because the not-found page is a copy of the site. Search engines see an error plus a "do not index" tag. **This includes `/frontiers/quantum`.** None of the 13 frontier URLs are in the sitemap.

### Query strings

- `/partner?role=` `entrepreneur`, `startup`, `industry`, `individual`, `institution` opens that tab.
- `/connect?role=&interest=&venture=` pre-fills the form. Interest values: `license`, `ip`, `venture`, `codevelopment`, `indigenisation`, `pilot`, `channel`, `expertise`, `other`.

### Section aliases the script accepts

| Section | Also answers to |
|---|---|
| vision | mission, vision-mission, vision-and-mission |
| how-we-work | how, model |
| rd-support | rd, r-and-d, research, indigenisation, indigenization, services |
| frontiers | deep-tech, deeptech, technology, technologies, domains |
| ventures | products, portfolio |
| partner | partners, partnerships, channels, collaborate |
| ip | ideas-ip, ideas-and-ip, ideas, intellectual-property |
| semiconductors | semiconductor, sand-to-chip, chips, semicon |
| team | leadership |
| perspectives | insights, essays |
| connect | contact, enquiry |

Venture and frontier aliases are in their content files.
