# Redesign notes

## Problems on the current site

### Structure

1. **One 22,000 px page.** Menu items scroll instead of opening pages. Visitors cannot tell where they are or how much is left.
2. **Five sections are missing from the desktop menu:** Vision, How we work, Impact, Team and Perspectives.
3. **Frontier links are broken for search and sharing.** All 13 `/frontiers/...` URLs return a 404 with a "do not index" tag, including `/frontiers/quantum`.
4. **13 section URLs serve the same page** with the same description, so search engines see duplicates.
5. **Semiconductors appears twice:** as its own section and as a frontier card, each linking to the other.
6. **Essays have no URL.** They cannot be shared.

### Bugs

1. **The form remembers old choices.** Click "Co-build with our labs", then later "Start a conversation", and "Startup" is still selected. The same happens with the venture and the interest. Enquiries can arrive mislabelled.
2. **Orbit on phones:** the first tap opens the page instead of showing the caption. Details in [02-orbit-navigation.md](02-orbit-navigation.md).
3. **Large empty gap** in the Semiconductor Tech card on desktop.
4. **Venture call-to-action band is out of line.** It starts 252 px further right than everything else on the page.
5. **Not-found page:** venture links run together with stray bullets on desktop.
6. **Form columns shift** out of line when one field shows an error.

### Trust and contact

1. **Enquiries depend on the visitor's email app.** Anyone without one set up has to copy and paste. Nothing is stored, so lost enquiries are invisible.
2. **The contact address is a Gmail account,** not one at bhavishwa.com.
3. **The Team page names nobody.** No people, photos or profiles.
4. **No phone number, street address, social links or privacy policy.**
5. **No picture appears when a link is shared,** because no sharing image is set.
6. **No analytics,** so nobody knows which sections work today.

## Content gaps to fill

Splitting into pages exposes how thin some sections are.

| Page | Copy available | Needs |
|---|---|---|
| Ventures (each) | About 420 to 670 words | Ready to use |
| Partner, R&D support, Frontiers overview | Good | Ready to use |
| **Each frontier, including Quantum** | **About 20 to 40 words** | Real content: what is being worked on, who, projects, partners |
| Team | About 140 words | Names, roles, photos |
| Ideas and IP, How we work, Vision | 150 to 200 words | Enough for a short page, or combine |
| Essays | 210 to 235 words each | Labelled "3 min read" but closer to 1 |

Other things to settle with the team:

- **Venture and frontier lists disagree.** The venture pages for A-Mart and iKomai list AI & Trust, Science Kits lists Bio, and Water Recyclers lists Climate. Those frontier cards do not list them back.
- **"Carbon capture devices"** sits among the ventures in Impact but has no venture page.
- **"Validated" wording.** The Partner section repeatedly offers "validated" technology. Six of seven ventures are marked "Launching", and TerraVigil states TRL 4–5. Ask whether the wording is right.
- **Health Tech** is the only frontier with no statistic.
- **Every statistic needs checking** before it is republished. This analysis copied the figures and their sources but did not verify them.

## Proposed page structure

Keeping today's URLs means existing links carry on working.

```
/                       Home: hero with orbit, "I'm here as", short teasers
/frontiers              Overview of all 13
  /frontiers/quantum    One page per frontier (13)
/semiconductors         Merge with /frontiers/semi
/ventures               Overview
  /terravigil           One page per venture (7, as now)
/partner                Five channels, engagement models, journey
/rd-support
/ip
/how-we-work
/about                  Company, name story, factsheet
/vision
/team
/impact
/perspectives
  /perspectives/waste   One page per essay (4)
/connect                Form
```

### Proposed top menu

Seven flat links are already full, and the new structure has more pages. Group them:

| Menu item | Contains |
|---|---|
| Frontiers | Overview, 13 frontiers, Semiconductors |
| Ventures | Overview, 7 ventures |
| Work with us | Partner, R&D support, Ideas and IP, How we work |
| About | About, Vision, Team, Impact, Perspectives |
| **Start a conversation** | Form |

### What the home page should keep

Hero and orbit, the "I'm here as" selector, three featured ventures, one line of proof figures, and a closing call to action. Everything else moves to its own page.

## Worth carrying over

- The orbit idea
- "I'm here as" routing by visitor type
- The clear, plain copy and its taglines
- Buttons that pre-fill the form (once the bug above is fixed)
- Sources shown beside every statistic
- The Hindi name equation: भारत + विश्व = Bhavishwa
- Good keyboard and reduced-motion support
