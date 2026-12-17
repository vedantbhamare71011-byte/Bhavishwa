# The orbit: circular navigation on the home page

![Orbit](reference/screenshots/desktop-light/home-hero.jpg)

## What it is

A diagram that doubles as a menu. The logo is the core, and everything Bhavishwa does circles it. It is the site's signature idea and shows the business model in one picture: **core → ventures → frontiers → your venture**.

| Ring | Contains | Looks like |
|---|---|---|
| Core | Logo | Round badge, not clickable |
| Inner | 7 ventures | Filled violet dots, bold labels |
| Outer | 13 technology frontiers | Hollow dots, smaller labels, tick marks like a dial |
| Outermost | "Your venture" | Dotted ring with a dashed "+" |

## Node positions

Angles run clockwise from the top.

| Inner ring | Angle | Goes to | | Outer ring | Angle | Goes to |
|---|---|---|---|---|---|---|
| Plasma reactor | 26° | `/gas-plasma-synthesizer` | | Space Tech | 15° | `/frontiers/space` |
| TerraVigil | 77° | `/terravigil` | | Quantum Tech | 43° | `/frontiers/quantum` |
| Crosscheck | 129° | `/crosscheck` | | Bio Tech | 70° | `/frontiers/bio` |
| A-Mart | 180° | `/a-mart` | | Agri Tech | 98° | `/frontiers/agri` |
| iKomai | 231° | `/ikomai` | | Chem Tech | 126° | `/frontiers/chem` |
| Science Kits | 283° | `/science-kits` | | Nano Tech | 153° | `/frontiers/nano` |
| Water Recyclers | 334° | `/water-recyclers` | | Semiconductors | 181° | `/frontiers/semi` |
| | | | | Climate Tech | 209° | `/frontiers/climate` |
| | | | | Water Tech | 237° | `/frontiers/water` |
| | | | | AI & Trust | 264° | `/frontiers/ai` |
| | | | | Health Tech | 292° | `/frontiers/health` |
| | | | | Ed Tech | 320° | `/frontiers/edu` |
| | | | | Work Tech | 347° | `/frontiers/work` |

"Your venture" sits at 0° and goes to `/connect?interest=venture`.

## Behaviour

| Trigger | Result |
|---|---|
| Page load | Rings scale in, nodes fade in one by one, then a teal line flicks from the core to each venture in turn. After about 2.5 seconds it settles on TerraVigil. |
| Hover or keyboard focus on a node | Node turns teal with a halo. A curved teal line draws from the core to it. The caption panel on the left changes to that node. |
| Click on a venture | Opens the venture's page |
| Click on a frontier | Scrolls down to that card in the Frontiers grid, which gets a violet top border |
| Click on "Your venture" | Goes to the form with "Build or co-found a venture" chosen |
| Touch | **Broken in Chrome.** The site says "Tap a node to trace its path. Tap it again to open it", but the first tap opens it straight away (3 of 3 nodes, tested with simulated phone touch; not tested on an iPhone) |

## Caption panel

Four parts: kind ("Venture", "Technology frontier" or "Open orbit"), name, one-line description, and a link ("Open TerraVigil", "See Quantum Tech", "Pitch your venture").

- Ventures use the short blurb from their content file.
- Frontiers use their headline.
- "Your venture" uses: *Have a technology or an idea that belongs in this portfolio? Bring it to us, and we'll help you build it.*

## Ambient motion

Two small teal dots circle the inner and outer rings in opposite directions (46 and 70 seconds per lap). The outermost ring's dots drift slowly. Faint stars twinkle behind.

## On small screens

Below 640 px all node labels disappear, leaving 21 unlabelled dots. Seven venture chips appear underneath to compensate. The frontiers get no chips, so on a phone you cannot tell which dot is which frontier, and tapping to find out takes you away from the page.

## Worth keeping or changing

- **Keep the idea.** The three-ring model explains the company faster than the copy does.
- **Change the target.** Frontier nodes should open a frontier page, not scroll.
- **Show relationships.** The data already links each venture to its frontiers, but the orbit only draws lines from the core. Hovering TerraVigil could light up Space, AI and Climate.
- **Fix mobile.** It needs labels or a different layout, and the tap behaviour above needs fixing. Cause: the tap moves focus to the node first, which marks it as selected, so the click that follows is treated as the second tap.
