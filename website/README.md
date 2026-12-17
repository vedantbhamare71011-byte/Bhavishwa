# Bhavishwa website

A static, multi-page site. No framework and no dependencies; you need Node 22 or newer to build it.

```
node build.mjs    # writes the whole site to dist/
node check.mjs    # fails if a link is broken or any original copy went missing
python3 -m http.server 4173 --directory dist
```

Publish the contents of `dist/`. The old site runs on GitHub Pages; keep its `CNAME` file when replacing it.

## Where to edit

| To change | Edit |
|---|---|
| Ventures, frontiers, essays | `src/data.json` |
| Other page copy, menus, page order | `build.mjs` |
| Colours, type, spacing | top of `src/style.css` |
| Motion, the wheel, the form | `src/main.js` |
| Photos, video, fonts | `public/` |

## Where each design element comes from

| Element | Source |
|---|---|
| Page layout, ink-blue palette, dusk landscapes, glass panels, two-tone headings, stacking cards, staggered stats | Nouva |
| Onest typeface | Nouva and Verity |
| Cyan accent, light-band shader, tabbed showcase, blurred header | Verity |
| Space video, starfield, word-by-word text, pinned steps, planet, drawing lines, count-up numbers, dark object photos | Vesper Cinematic |
| Copy, logo, line drawings, the orbit idea | The original bhavishwa.com |
