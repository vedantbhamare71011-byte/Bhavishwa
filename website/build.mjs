// Builds the static site into dist/. Run: node build.mjs
import fs from "node:fs";
import path from "node:path";

const ROOT = import.meta.dirname;
const read = f => JSON.parse(fs.readFileSync(path.join(ROOT, "src", f), "utf8"));
const { VENTURES, FRONTIERS, ESSAYS, TAGLINES } = read("data.json");
const ART = read("art.json");
const SITE = "https://bhavishwa.com";
const MAIL = "bhavishwa2025@gmail.com";
const V = Object.fromEntries(VENTURES.map(v => [v.id, v]));
const F = Object.fromEntries(FRONTIERS.map(f => [f.id, f]));

const V_IMG = { "gas-plasma-synthesizer": "ink", terravigil: "planet", crosscheck: "cube", "a-mart": "dusk-s", ikomai: "night", "science-kits": "rock", "water-recyclers": "canyon" };
const F_IMG = { space: "planet", quantum: "cube", bio: "ink", agri: "dusk-s", chem: "pillars", nano: "rock", semi: "ramp", climate: "night", water: "canyon", ai: "cube", health: "ramp", edu: "rock", work: "night" };
// Semiconductors has a full page of its own, so its frontier points there.
const fUrl = id => id === "semi" ? "/semiconductors/" : `/frontiers/${id}/`;
const vUrl = id => `/${id}/`;
const connect = q => "/connect/" + (q ? "?" + q.replace(/&/g, "&amp;") : "");

/* ---------- small pieces ---------- */
// "First beat.| Second beat." renders the part after the bar in grey, as in the Nouva headings.
const two = s => { const [a, b] = s.split("|"); return b ? `${a}<span class="dim">${b}</span>` : a; };
const r = (d = 0) => ` data-reveal${d ? ` style="--d:${d}"` : ""}`;
const btn = (href, label, ghost) => `<a class="btn${ghost ? " btn--ghost" : ""}" href="${href}">${label}</a>`;
const actions = (...b) => `<div class="actions">${b.join("")}</div>`;
const src = s => `<span class="source">${s}</span>`;
const ticks = a => `<ul class="ticks">${a.map(x => `<li>${x}</li>`).join("")}</ul>`;
const chips = a => `<ul class="chips">${a.map(x => `<li>${x}</li>`).join("")}</ul>`;
const eyebrow = s => `<p class="eyebrow">${s}</p>`;
const arrow = `<svg class="arrow" viewBox="0 0 24 24" aria-hidden="true"><path d="M7 17 17 7M7 7h10v10"/></svg>`;
const icon = id => `<svg class="icon" viewBox="0 0 24 24" aria-hidden="true">${ART.icons[id]}</svg>`;
const scene = id => `<svg class="sc" viewBox="0 0 240 140" aria-hidden="true">${ART.scenes[id]}</svg>`;
const shot = (img, art, cls = "") => `<div class="shot anim ${cls}"><img src="/img/${img}.webp" alt="" loading="lazy" decoding="async"><div class="glass">${art}</div></div>`;
const orbVideo = cls => `<video class="${cls}" src="/video/orb.mp4" poster="/img/orb.webp" muted loop playsinline preload="metadata" aria-hidden="true" tabindex="-1" data-video></video>`;

const section = (inner, { id, cls = "", wide } = {}) => `<section class="section ${cls}"${id ? ` id="${id}"` : ""}>${wide ? inner : `<div class="container">${inner}</div>`}</section>`;
const head = (title, { eye, lead, center, side } = {}) =>
  `<header class="head${center ? " head--center" : ""}"${r()}><div>${eye ? eyebrow(eye) : ""}<h2>${two(title)}</h2>${lead ? `<p class="lead">${lead}</p>` : ""}</div>${side || ""}</header>`;

const hero = ({ img, title, lead, buttons = "", crumbs = [], extra = "" }) =>
  `<section class="hero hero--page"><div class="hero__bg" data-parallax><img src="/img/${img}.webp" alt="" fetchpriority="high"></div>
  <div class="container hero__in">${trail(crumbs)}<h1>${two(title)}</h1>${lead ? `<p class="hero__lead">${lead}</p>` : ""}${buttons}${extra}</div></section>`;
const trail = c => c.length ? `<nav class="crumbs" aria-label="Breadcrumb"><ol><li><a href="/">Home</a></li>${c.map(([t, u]) => `<li>${u ? `<a href="${u}">${t}</a>` : `<span aria-current="page">${t}</span>`}</li>`).join("")}</ol></nav>` : "";

const statCard = (fig, text, source, i, extra = "") => `<li class="stat"${r(i)}><p class="stat__fig">${fig}</p><p class="stat__text">${text}${extra}</p><p class="source">${source}</p></li>`;
const counter = (label, value) => { const m = value.match(/^(\d+)(.*)$/); return `<div><dt>${label}</dt><dd><span data-count="${m[1]}">${m[1]}</span><i>${m[2]}</i></dd></div>`; };

// Vesper's drawing-line rows.
const rows = items => `<ul class="rows">${items.map(([t, d, href]) => {
  const inner = `<strong>${t}</strong><span>${d}</span>${href ? arrow : ""}`;
  return `<li class="row" data-line>${href ? `<a href="${href}">${inner}</a>` : `<div>${inner}</div>`}</li>`;
}).join("")}</ul>`;

// Vesper's pinned sequence: one step per screen of scroll, a plain list on phones.
const process = (steps, label) => `<section class="pin" data-pin style="--n:${steps.length}" aria-label="${label}"><div class="pin__stick"><div class="container pin__grid">
  <div class="pin__index" aria-hidden="true"><i class="pin__line"></i>${steps.map(s => `<span>${s[0]}</span>`).join("")}</div>
  <ol class="pin__panels">${steps.map((s, i) => `<li class="${i ? "" : "on"}"><span class="pin__ghost" aria-hidden="true">${s[2] || i + 1}</span><h3>${s[0]}</h3><p>${s[1]}</p></li>`).join("")}</ol>
</div></div></section>`;

const words = s => s.split(" ").map(w => `<span>${w}</span>`).join(" ");
const scrub = (text, tag = "p") => `<${tag} class="scrub" data-words>${words(text)}</${tag}>`;

const cta = ({ title = "Let’s build| what’s next.", lead = "Tell us who you are and what you want to build, license or solve.", buttons = btn("/connect/", "Start a conversation"), bands } = {}) =>
  section(`<div class="cta${bands ? " cta--bands" : ""}"${r()}>${bands ? `<canvas data-bands aria-hidden="true"></canvas>` : `<img src="/img/dusk.webp" alt="" loading="lazy">`}<div class="cta__in"><h2>${two(title)}</h2><p>${lead}</p>${actions(buttons)}</div></div>`);

const ventureBlock = (v, i) => `<article class="block stack__item" style="--i:${i}">${shot(V_IMG[v.id], ART.figs[v.id])}
  <div class="block__body"><p class="status${v.tone === "signal" ? " status--on" : ""}">${v.status}</p><h3>${v.name}</h3><p class="block__tag">${v.tagline}</p><p>${v.blurb}</p>${btn(vUrl(v.id), `Open ${v.name}`)}</div></article>`;
const card = ({ href, img, art, title, sub, text, foot = "", status = "", i = 0 }) => `<li class="card"${r(i)}>${shot(img, art)}
  <div class="card__body">${status}<h3><a href="${href}">${title}</a></h3>${sub ? `<p class="card__sub">${sub}</p>` : ""}<p>${text}</p>${foot}</div></li>`;
const status = v => `<p class="status${v.tone === "signal" ? " status--on" : ""}">${v.status}</p>`;
const ventureCard = (v, i) => card({ href: vUrl(v.id), img: V_IMG[v.id], art: ART.figs[v.id], title: v.name, sub: v.tagline, text: v.blurb, status: status(v), i });
const openCard = i => card({ href: connect("interest=venture"), img: "dusk-s", art: ART.open, title: "Your venture", sub: "The next figure is yours to draw.", text: "Bring a technology, a prototype or a problem worth solving. We’ll help you validate it, build it and take it to market.", status: `<p class="status status--open">Open orbit</p>`, i });
const fLinks = f => f.ventures.length ? `In our ventures: ${f.ventures.map(id => `<a href="${vUrl(id)}">${V[id].name}</a>`).join(", ")}`
  : f.id === "semi" ? `<a href="/semiconductors/">See the sand-to-chip roadmap</a>` : `<a href="${connect("interest=codevelopment")}">Open for co-development</a>`;
const fStat = f => f.stat ? `<p class="card__stat"><strong>${f.stat.fig}</strong> ${f.stat.text} ${src(f.stat.src)}</p>` : "";

const marquee = `<nav class="marquee" aria-label="Technology frontiers" data-marquee><ul>${[0, 1].map(k => FRONTIERS.map(f => `<li${k ? ` aria-hidden="true"` : ""}><a href="${fUrl(f.id)}"${k ? ` tabindex="-1"` : ""}>${icon(f.id)}${f.name}</a></li>`).join("")).join("")}</ul></nav>`;

/* ---------- the wheel ---------- */
const node = (kind, id, href, name, label, text, link, rel) =>
  `<a class="node node--${kind}" href="${href}" data-id="${id}" data-kind="${kind}" data-name="${name}" data-text="${text.replace(/"/g, "&quot;")}" data-link="${link}" data-rel="${rel.join(" ")}"><i></i><span>${label}</span></a>`;
const linked = f => VENTURES.filter(v => v.frontiers.includes(f.id) || f.ventures.includes(v.id));
const wheel = `<div class="wheel" data-wheel>
  <canvas aria-hidden="true"></canvas>
  <div class="wheel__core" aria-hidden="true">${orbVideo("wheel__orb")}<img src="/img/bhavishwa-logo-256.png" alt="" width="256" height="256"></div>
  <nav class="wheel__nodes" aria-label="Bhavishwa portfolio orbit: seven ventures on the inner ring, thirteen technology frontiers on the outer ring, and an open orbit for your venture">
    ${VENTURES.map(v => node("venture", v.id, vUrl(v.id), v.name, v.label, v.blurb, `Open ${v.name}`, FRONTIERS.filter(f => linked(f).includes(v)).map(f => "f-" + f.id))).join("")}
    ${FRONTIERS.map(f => node("frontier", "f-" + f.id, fUrl(f.id), f.name, f.label, f.line, `See ${f.name}`, linked(f).map(v => v.id))).join("")}
    ${node("partner", "your-venture", connect("interest=venture"), "Your venture", "Your venture", "Have a technology or an idea that belongs in this portfolio? Bring it to us, and we’ll help you build it.", "Pitch your venture", [])}
  </nav>
  <div class="wheel__panel" aria-live="off"><p class="wheel__kind">Venture</p><p class="wheel__name">TerraVigil</p><p class="wheel__text">${V.terravigil.blurb}</p><p class="wheel__rel"></p><a class="btn" href="/terravigil/">Open TerraVigil</a></div>
  <ul class="wheel__legend"><li class="l-v">Ventures we build</li><li class="l-f">Technology frontiers</li><li class="l-p">Open orbit for your venture</li></ul>
</div>`;

/* ---------- navigation ---------- */
const NAV = [
  ["Ventures", "/ventures/", VENTURES.map(v => [v.name, vUrl(v.id), v.tagline])],
  ["Frontiers", "/frontiers/", FRONTIERS.map(f => [f.name, fUrl(f.id)])],
  ["Work with us", "/partner/", [["Partner", "/partner/", "Choose your channel"], ["R&amp;D support", "/rd-support/", "Build what India imports. Own what you build."], ["Ideas &amp; IP", "/ip/", "Create, protect, distribute, grow"], ["How we work", "/how-we-work/", "Proof before promise."]]],
  ["About", "/about/", [["About", "/about/", "One house. Many builders."], ["Vision and mission", "/vision/", "A self-reliant India"], ["Team", "/team/", "Turn expertise into enterprise."], ["Impact", "/impact/", "Built for India’s biggest problems."], ["Perspectives", "/perspectives/", "Signals from the world ahead."]]],
];
const brand = `<a class="brand" href="/" aria-label="Bhavishwa, home"><img src="/img/bhavishwa-logo.png" width="128" height="128" alt=""><span>Bhavishwa</span></a>`;
const header = url => {
  const here = u => u === url ? ` aria-current="page"` : "";
  return `<a class="skip" href="#main">Skip to content</a>
<header class="site"><div class="container site__in">${brand}
  <nav aria-label="Primary"><ul class="nav">${NAV.map(([t, u, items]) => `<li><a href="${u}"${items.some(x => x[1] === url) || u === url ? ` class="on"` : ""}${here(u)}>${t}</a><ul class="drop${items.length > 8 ? " drop--wide" : ""}">${items.map(([a, b, c]) => `<li><a href="${b}"${here(b)}><strong>${a}</strong>${c ? `<span>${c}</span>` : ""}</a></li>`).join("")}</ul></li>`).join("")}</ul></nav>
  ${btn("/connect/", "Start a conversation", true)}<button class="menu-btn" type="button" data-open="menu" aria-haspopup="dialog">Menu</button></div></header>
<dialog id="menu" class="menu" aria-label="Site menu"><div class="container"><div class="menu__top">${brand}<button class="menu-btn" type="button" data-close>Close</button></div>
  ${NAV.map(([t, u, items]) => `<details><summary>${t}</summary><ul>${items.some(x => x[1] === u) ? "" : `<li><a href="${u}">All ${t.toLowerCase()}</a></li>`}${items.map(([a, b]) => `<li><a href="${b}"${here(b)}>${a}</a></li>`).join("")}</ul></details>`).join("")}
  ${btn("/connect/", "Start a conversation")}</div></dialog>`;
};
const fcol = (t, items) => `<nav aria-label="${t}"><h2>${t}</h2><ul>${items.map(([a, b]) => `<li><a href="${b}">${a}</a></li>`).join("")}</ul></nav>`;
const footer = `<footer class="footer"><div class="container"><div class="footer__grid"><div>${brand}<p class="footer__tag">Bharat for Vishwa.</p><p>Building the world ahead. An innovation and indigenisation house, from space and quantum to bio, agri, chem and semiconductor tech. Pune, Maharashtra, India.</p></div>
  ${fcol("Company", [["About", "/about/"], ["Vision and mission", "/vision/"], ["How we work", "/how-we-work/"], ["Team", "/team/"], ["Perspectives", "/perspectives/"]])}
  ${fcol("Ventures", VENTURES.map(v => [v.name, vUrl(v.id)]))}
  ${fcol("Work with us", [["Ideas and IP", "/ip/"], ["R&amp;D support", "/rd-support/"], ["Technology frontiers", "/frontiers/"], ["Semiconductors", "/semiconductors/"], ["Partner channels", "/partner/"], ["Impact", "/impact/"], ["Start a conversation", "/connect/"]])}</div>
  <div class="footer__legal"><p>© ${new Date().getFullYear()} Bhavishwa Private Limited. CIN U62099PN2025PTC243512. Pune, Maharashtra, India. TerraVigil is a Bhavishwa venture.</p>
  <p>Bhavishwa Private Limited does not offer securities or investment products, solicit deposits or investments from the public, or promise financial returns. Engagement models are indicative; all terms are agreed individually in writing. Statistics are cited with their source and date, and market sizes are analyst projections.</p></div></div></footer>`;

/* ---------- pages ---------- */
const pages = [];
const page = (url, title, desc, body, opts = {}) => pages.push({ url, title, desc, body, ...opts });
const strip = s => s.replace(/<[^>]+>/g, "");

const ROLES = [["entrepreneur", "An entrepreneur", "Build a company on proven technology"], ["startup", "A startup", "Co-build with our labs and network"], ["industry", "Industry or an MSME", "Indigenise parts and solve problems"], ["individual", "An individual innovator", "Take your idea to a prototype"], ["institution", "An institution", "Move research to market"]];
const TEAM_STATS = `<dl class="counters" aria-label="Collective team experience">${counter("Years in deep-tech R&amp;D", "22+")}${counter("Startups mentored", "500+")}${counter("R&amp;D projects", "76+")}${counter("Industrial problems solved", "80+")}</dl><p class="source">Figures describe collective team experience.</p>`;
const FRONTIER_LEAD = "Thirteen technology frontiers, from space tech and quantum tech to bio, agri, chem and semiconductor tech. Each one feeds the ventures we build and the ideas and IP we distribute to partners.";
const VENTURE_LEAD = "Alongside our partnership work, we build a set of flagship technologies ourselves. Each has its own home, from bhavishwa.com/terravigil to bhavishwa.com/water-recyclers.";
const IMPACT = [
  ["₹1.53 lakh crore", "of food is lost after harvest in India every year.", "NABCONS study for MoFPI, 2022", "/a-mart/", "A-Mart", "Fairer prices and direct market access for farmers", "SDG 1, 2, 8"],
  ["72%", "of urban sewage goes untreated.", "CPCB National Inventory of STPs, 2021", "/water-recyclers/", "Water Recyclers", "Treated water reused where it is generated", "SDG 6, 11"],
  ["31.89 crore", "unorganised workers are registered on the e-Shram portal.", "Ministry of Labour &amp; Employment, August 2026", "/ikomai/", "iKomai", "Reliable work, upfront rates and a record of every day worked", "SDG 1, 8, 10"],
  ["57.6%", "of secondary schools have an integrated science lab.", "UDISE+ 2025–26", "/science-kits/", "Hands-On Science Kits", "Experiential science in every classroom", "SDG 4"],
  ["~70%", "of India’s plastic waste is estimated to be mismanaged.", "SWITCH-Asia country profile, 2023 estimate", "/gas-plasma-synthesizer/", "Gas Plasma Synthesizer", "Waste turned into graphene and nanoparticles", "SDG 9, 12, 13"],
  ["750 Mtpa", "of CO₂ capture India could reach by 2050.", "NITI Aayog CCUS report, 2022", "/frontiers/chem/", "Carbon capture devices", "Captured carbon converted into useful products", "SDG 9, 13"],
  ["±15 mm", "ground-motion accuracy from orbit, validated against levelling surveys.", "TerraVigil validation", "/terravigil/", "TerraVigil", "Early warning of subsidence, encroachment and emissions", "SDG 9, 11, 13"],
];
const HOME_DESC = "Bhavishwa is an innovation and indigenisation house in Pune, India. From space tech to quantum, bio, agri, chem and semiconductor tech, we create, protect and distribute ideas and IP, and help them grow into industries.";

/* Home */
page("/", "", HOME_DESC, `
<section class="hero hero--home"><canvas data-stars aria-hidden="true"></canvas><div class="hero__vignette"></div><div class="hero__stage" data-stage>${orbVideo("hero__orb")}</div>
  <div class="container hero__in"><h1 class="rise">${words("Bharat for Vishwa.")}</h1><p class="hero__lead">The future, invented in India, for the world.</p>
  <p class="rotator" aria-hidden="true">Now building in <b data-rotator="${FRONTIERS.map(f => f.name).join("|").replace(/&/g, "&amp;")}">Space Tech</b></p>
  ${actions(btn("/partner/", "Find your channel"), btn("/frontiers/", "Explore the frontiers", true))}</div></section>
${section(scrub("Ideas are our assets. Indigenisation is our mandate. As India’s venture house for deep tech, from space and quantum to bio, agri, chem and semiconductors, we create, protect and distribute ideas and IP, and help them grow into industries."), { cls: "section--statement" })}
${marquee}
${section(`<div class="container">${head("From orbit| to atom to acre.", { eye: "Frontiers", lead: FRONTIER_LEAD, center: true })}</div>${wheel}<p class="wheel__hint"><span class="mouse">Drag to spin the wheel. Hover or tab through the orbit to trace each path from our core.</span><span class="touch">Swipe to spin. Tap a node to trace its path. Tap it again to open it.</span></p>`, { wide: true, cls: "section--wheel", id: "orbit" })}
${section(`${head("Seven ventures| in orbit.", { eye: "Ventures", lead: VENTURE_LEAD, side: btn("/ventures/", "All ventures", true) })}
  <div class="stack">${["terravigil", "gas-plasma-synthesizer", "crosscheck"].map((id, i) => ventureBlock(V[id], i)).join("")}</div>
  <ul class="cards cards--five">${["a-mart", "ikomai", "science-kits", "water-recyclers"].map((id, i) => ventureCard(V[id], i % 3)).join("")}${openCard(1)}</ul>`)}
<section class="planet" data-planet aria-labelledby="planet-title"><div class="planet__stick"><canvas data-stars="calm" aria-hidden="true"></canvas><div class="planet__body" aria-hidden="true"><i></i><i></i><b></b></div>
  <div class="container planet__in">${eyebrow("Our vision")}<h2 id="planet-title">${words("A self-reliant India that invents, builds and exports the technologies the world depends on.")}</h2><p class="lead">To turn ideas into indigenous products, enterprises and livelihoods.</p>${btn("/vision/", "Vision and mission", true)}</div></div></section>
${section(`${head("Built for India’s| biggest problems.", { eye: "Impact", center: true, lead: "Each venture is designed around a community and an outcome we can measure. This is the scale of what they are built to change." })}
  <ul class="stats stats--stagger">${IMPACT.slice(0, 3).map((x, i) => statCard(x[0], x[1], x[2], i, ` <a href="${x[3]}">${x[4]}</a>`)).join("")}</ul>`)}
${section(`${head("I’m here as", { eye: "Partner", lead: "Don’t start from zero. Start from validated. Choose how you want to build with us, and own a real share of what we build together." })}${rows(ROLES.map(([id, t, d]) => [t, d, `/partner/?role=${id}`]))}`)}
<div class="marquee marquee--lines" role="group" aria-label="What we stand for" data-marquee><ul>${[0, 1].map(k => TAGLINES.map(t => `<li${k ? ` aria-hidden="true"` : ""}>${t}</li>`).join("")).join("")}</ul></div>
${section(`${head("Turn expertise| into enterprise.", { eye: "Team", side: btn("/team/", "Team", true) })}${TEAM_STATS}`, { cls: "section--stars" })}
${cta()}`, { home: true });

/* Frontiers */
const EXPERT = ["Nanomaterial synthesis and plasma processing", "Quantum chemistry and molecular modelling", "Bio-MEMS and biosensor design", "Microbiology and genetic engineering", "Remote sensing and InSAR", "Applied AI and computer vision", "Technology validation and due diligence", "Carbon capture and conversion chemistry", "Semiconductor materials and processes"];
page("/frontiers/", "Technology frontiers", FRONTIER_LEAD, `
${hero({ img: "dusk", title: "From orbit| to atom to acre.", lead: FRONTIER_LEAD, crumbs: [["Frontiers"]] })}
${section(`<article class="block block--solo"${r()}>${shot(F_IMG.semi, scene("semi"))}<div class="block__body"><h2 class="h3"><a href="/semiconductors/">${F.semi.name}</a></h2><p class="block__tag">${F.semi.line}</p><p>${F.semi.caps}</p>${fStat(F.semi)}${btn("/semiconductors/", "See the sand-to-chip roadmap")}</div></article>
  <ul class="cards">${FRONTIERS.filter(f => f.id !== "semi").map((f, i) => card({ href: fUrl(f.id), img: F_IMG[f.id], art: scene(f.id), title: f.name, sub: f.line, text: f.caps, foot: `<p class="card__links">${fLinks(f)}</p>${fStat(f)}`, i: i % 3 })).join("")}</ul>
  <p class="source">Figures give national or market context, with source and date. Market sizes are analyst projections.</p>`)}
${section(`<div class="bento"><div class="bento__tall"${r()}><img src="/img/canyon.webp" alt="" loading="lazy"><div><h2 class="h3">Expertise interfaces</h2><p>Our team’s depth, packaged as interfaces your team can plug into: consulting, joint development, validation and training.</p>${btn(connect("interest=expertise"), "Talk to our specialists")}</div></div><ul class="bento__grid bento__grid--3">${EXPERT.map((x, i) => `<li class="tile"${r(i % 3)}><h3>${x}</h3></li>`).join("")}</ul></div>`)}
${cta()}`);

FRONTIERS.filter(f => f.id !== "semi").forEach(f => {
  const list = FRONTIERS, i = list.indexOf(f), prev = list.at(i - 1), next = list[(i + 1) % list.length], vs = linked(f);
  page(fUrl(f.id), f.name, f.line, `
${hero({ img: F_IMG[f.id], title: f.name, lead: f.line, crumbs: [["Frontiers", "/frontiers/"], [f.name]], buttons: actions(btn(connect("interest=codevelopment"), "Open for co-development"), btn(connect("interest=expertise"), "Talk to our specialists", true)) })}
${section(`<div class="split"><div${r()}>${shot(F_IMG[f.id], scene(f.id), "shot--tall")}</div><div${r(1)}><h2 class="h3">Capabilities</h2>${ticks(f.caps.replace(/\.$/, "").split(", ").map(c => c[0].toUpperCase() + c.slice(1)))}${f.stat ? `<div class="figure"><p class="figure__n">${f.stat.fig}</p><p>${f.stat.text}</p><p class="source">${f.stat.src}</p></div>` : ""}</div></div>`)}
${vs.length ? section(`${head("In our| ventures")}<ul class="cards">${vs.map(ventureCard).join("")}</ul>`) : ""}
${section(`${head("Technology| frontiers")}<ul class="chips chips--links">${FRONTIERS.map(x => `<li><a href="${fUrl(x.id)}"${x === f ? ` aria-current="page"` : ""}>${icon(x.id)}${x.name}</a></li>`).join("")}</ul>`)}
${cta()}${pager(["Previous frontier", prev.name, fUrl(prev.id)], ["All frontiers", "/frontiers/"], ["Next frontier", next.name, fUrl(next.id)])}`);
});
function pager(p, all, n) { return `<nav class="pager container" aria-label="More pages"><a href="${p[2]}"><span>${p[0]}</span><strong>${p[1]}</strong></a><a class="pager__all" href="${all[1]}">${all[0]}</a><a href="${n[2]}"><span>${n[0]}</span><strong>${n[1]}</strong></a></nav>`; }

/* Semiconductors */
const CHAIN = [["Sand", "High-purity quartz and silica, processed in India."], ["Silicon", "Metallurgical and polysilicon for solar and electronics."], ["Ingot and wafer", "Crystal growth, slicing and polishing."], ["Design", "Chip design services and reusable IP cores."], ["Fabrication", "Fab materials: specialty gases, wet chemicals and targets."], ["Packaging and test", "Assembly, testing and packaging units."], ["Products", "Chips powering EVs, solar, telecom and electronics."]];
page("/semiconductors/", "Semiconductors: from sand to chip", "India has the sand, the talent and the demand. We develop ideas and IP for every link of the semiconductor chain.", `
${hero({ img: "pillars", title: "From sand| to chip.", lead: "India has the sand, the talent and the demand. We develop ideas and IP for every link of the semiconductor chain, then help entrepreneurs and industries turn them into factories, jobs and exports.", crumbs: [["Semiconductors"]], buttons: actions(btn(connect("interest=venture"), "Build a semiconductor industry with us"), btn("/frontiers/", "Technology frontiers", true)) })}
${section(`<div class="split"><div${r()}>${shot("ramp", scene("semi"), "shot--tall")}</div><div${r(1)}><h2 class="h3">${F.semi.name}</h2><p class="lead">${F.semi.line}</p>${ticks(F.semi.caps.replace(/\.$/, "").split(", ").map(c => c[0].toUpperCase() + c.slice(1)))}<div class="figure"><p class="figure__n">₹76,000 crore</p><p>Semicon India programme to build the country’s semiconductor and display ecosystem</p><p class="source">Union Cabinet, December 2021</p></div></div></div>`)}
${process(CHAIN.map(([t, d], i) => [t, d, ART.chain[i]]), "The semiconductor chain, from sand to chip")}
${section(`${head("Industries we| help establish")}<ul class="bento__grid bento__grid--4">${["High-purity quartz processing", "Solar and electronic-grade silicon", "Specialty gases and wet chemicals", "Sputtering targets and fab consumables", "Chip design services and IP cores", "Packaging, assembly and test units", "Equipment and spares indigenisation", "Semiconductor skills and training kits"].map((x, i) => `<li class="tile"${r(i % 4)}><h3>${x}</h3></li>`).join("")}</ul>`)}
${cta({ bands: 1, title: "From sand| to chip.", lead: F.semi.line, buttons: btn(connect("interest=venture"), "Build a semiconductor industry with us") })}`);

/* About */
page("/about/", "About", HOME_DESC, `
${hero({ img: "dusk", title: "One house. Many builders.| A self-reliant future.", crumbs: [["About"]] })}
${section(scrub("Bhavishwa Private Limited is an innovation and indigenisation house headquartered in Pune. We manage ideas the way an asset manager manages a portfolio: we originate them, test them and allocate each one to the route where it will create the most value."), { cls: "section--statement" })}
${section(`<div class="split split--top"><div class="prose"${r()}><p>No single company can build everything worth building. So we work across thirteen technology frontiers, from space and quantum tech to bio, agri, chem and semiconductor tech. Some technologies we build ourselves as Bhavishwa ventures. Others we channel through entrepreneurs and startups, or co-develop with industry and institutions.</p><p>Our name is our promise: <em lang="hi-Latn">Bharat for Vishwa</em>, a future built in India for the whole world.</p></div>
  <aside class="facts"${r(1)}><h2 class="h5">Factsheet <small>As of September 2026</small></h2><dl>${[["Legal name", "Bhavishwa Private Limited"], ["Headquarters", "Pune, Maharashtra"], ["Incorporated", "2025"], ["CIN", "U62099PN2025PTC243512"], ["Ventures in build", "7"], ["Technology frontiers", "13"], ["Routes to market", "Build, channel, co-develop"], ["Ideas and IP", "Create, protect, distribute, grow"], ["Team experience in deep-tech R&amp;D", "22+ years"], ["Startups mentored by the team", "500+"]].map(([a, b]) => `<div><dt>${a}</dt><dd>${b}</dd></div>`).join("")}</dl></aside></div>`)}
${section(`<div class="name" role="group" aria-label="Bharat, India, plus Vishwa, the world, makes Bhavishwa"${r()}><img src="/img/planet.webp" alt="" loading="lazy"><div><b lang="hi">भारत</b><strong>Bharat</strong><span>India</span></div><i aria-hidden="true">+</i><div><b lang="hi">विश्व</b><strong>Vishwa</strong><span>the world</span></div><i aria-hidden="true">=</i><div><img src="/img/bhavishwa-logo-256.png" alt="" width="256" height="256" loading="lazy"><strong>Bhavishwa</strong><span>Building the world ahead</span></div></div>`)}
${section(`${head("Proof,| not promises")}${steps([["Incorporated", "Bhavishwa Private Limited, CIN U62099PN2025PTC243512"], ["Portfolio built", "Seven ventures across thirteen technology frontiers"], ["Validated in the field", "TerraVigil InSAR within ±15 mm of levelling surveys"], ["Engine live", "PRISM-Ω running automated Sentinel-1, 2 and 5P ingestion"], ["Pilots open", "TerraVigil pilots for industry and infrastructure"]])}`)}
${cta()}`);
function steps(items) { return `<ol class="steps" data-steps style="--n:${items.length}">${items.map(([t, d], i) => `<li${r(i)}><h3>${t}</h3><p>${d}</p></li>`).join("")}</ol>`; }

/* Ideas and IP */
page("/ip/", "Ideas and IP", "Ideas become assets when they are safeguarded and put to work.", `
${hero({ img: "cube", title: "We distribute ideas and IP,| protect them and help them grow.", lead: "Ideas become assets when they are safeguarded and put to work. We create ideas and intellectual property, protect the know-how behind them, distribute them through licences, ventures and channel partners, and stay alongside to help them grow into businesses and industries.", crumbs: [["Ideas &amp; IP"]], buttons: actions(btn(connect("interest=license"), "License an idea"), btn(connect("interest=ip"), "Bring your IP to us", true)) })}
${process([["Create", "Originate ideas and IP across thirteen frontiers, or bring yours to us for evaluation."], ["Protect", "Safeguard inventions, designs, data and know-how from day one, with confidentiality built into every partnership."], ["Distribute", "License and transfer IP to entrepreneurs, startups and industries through clear, fair agreements."], ["Grow", "Mentor, pilot and scale with every partner until the idea becomes an enterprise, and the enterprise an industry."]], "The IP cycle")}
${section(`<div class="ipc anim"${r()}>${ART.ipc}</div>`)}
${cta({ bands: 1, title: "Protect it. Share it.| Grow it.", lead: "Every enquiry is read by our team and routed to the right venture or lab.", buttons: btn(connect("interest=license"), "License an idea") + btn(connect("interest=ip"), "Bring your IP to us", true) })}`);

/* Vision */
page("/vision/", "Vision and mission", "A self-reliant India that invents, builds and exports the technologies the world depends on.", `
${hero({ img: "planet", title: "A self-reliant India| that invents, builds and exports the technologies the world depends on.", crumbs: [["Vision and mission"]] })}
${section(`${head("Our| mission", { lead: "To turn ideas into indigenous products, enterprises and livelihoods." })}<ul class="bento__grid bento__grid--3">${[["Originate", "Spot the problems worth solving, from import dependence to waste and water stress, and frame them as design briefs."], ["Protect", "Safeguard ideas, know-how and IP from day one, so partners can build on them with confidence."], ["Validate", "Test every concept against physics, markets and field conditions before capital or careers are committed."], ["Channel", "Match each technology with the entrepreneur, startup or industry partner best placed to scale it."], ["Build", "Take our flagship technologies to market ourselves, as Bhavishwa ventures."], ["Uplift", "Measure success by the farmers, workers, students and communities our products reach."]].map(([t, d], i) => `<li class="tile"${r(i % 3)}><h3>${t}</h3><p>${d}</p></li>`).join("")}</ul>`)}
${section(`${head("What| we value")}${rows([["Scientific integrity", "Claims we can prove, data we can show."], ["Indigenous by design", "Built around Indian materials, conditions and users."], ["Shared ownership", "Partners own a real share of what we build together."], ["Inclusion at scale", "Products that work in every language and on every phone."], ["Long-term stewardship", "Ventures built to last decades, not quarters."]])}`)}
${cta({ title: "Building the world| ahead." })}`);

/* How we work */
page("/how-we-work/", "How we work", "Five stages. Three routes. One goal: products that ship.", `
${hero({ img: "ramp", title: "Proof| before promise.", lead: "Five stages. Three routes. One goal: products that ship. Every technology in our portfolio moves through the same five stages, and at the fifth it earns its route to market.", crumbs: [["How we work"]] })}
${process([["Ideate", "Start from a real constraint: an imported part, a wasted stream, an unserved community."], ["Conceptualise", "Frame the science, the user and the business model on one page."], ["Design", "Engineer prototypes, processes and software to a testable standard."], ["Validate", "Prove performance with data: lab trials, field pilots, standards and IP checks."], ["Allocate", "Choose the route that gives the technology its best chance to scale."]], "Five stages")}
${section(`<ul class="plans">${[["Build", "Bhavishwa ventures", "Technologies we take to market ourselves, with dedicated teams.", `For example, <a href="/terravigil/">TerraVigil</a> and <a href="/crosscheck/">Crosscheck</a>`], ["Channel", "Entrepreneurs and startups", "Validated technologies licensed or transferred to founders who build companies around them, with us alongside.", `<a href="/partner/?role=entrepreneur">See the entrepreneur channel</a>`], ["Co-develop", "Industry and institutions", "Joint development and indigenisation programmes with manufacturers, MSMEs, laboratories and universities.", `<a href="/partner/?role=industry">See the industry channel</a>`]].map(([t, w, d, l], i) => `<li${r(i)}><h2 class="h3">${t}</h2><p class="plans__who">${w}</p><p>${d}</p><p class="plans__link">${l}</p></li>`).join("")}</ul>`)}
${cta()}`);

/* R&D support */
page("/rd-support/", "Innovation and indigenisation R&amp;D support", "Your import list is our R&amp;D roadmap. Bring us the part, process or problem you still import.", `
${hero({ img: "ink", title: "Build what India imports.| Own what you build.", lead: "Your import list is our R&amp;D roadmap. Bring us the part, process or problem you still import. We scope it, design an indigenous alternative, prove it with data and help you take it to production.", crumbs: [["R&amp;D support"]], buttons: actions(btn(connect("interest=indigenisation"), "Start an indigenisation enquiry")) })}
${section(`<ul class="stats stats--four" aria-label="India’s indigenisation moment">${[["15,700+", "defence items already indigenised through the SRIJAN portal", "Ministry of Defence, August 2026"], ["₹1 lakh crore", "Research, Development and Innovation Scheme for higher-readiness R&amp;D and deep tech", "Union Cabinet, July 2025"], ["2.23 lakh", "DPIIT-recognised startups, the builders our channels are designed for", "DPIIT, 31 March 2026"], ["0.84%", "of GDP spent on R&amp;D in 2023–24, against a goal of 2% by 2035", "Reply in Parliament, July 2026"]].map((x, i) => statCard(...x, i)).join("")}</ul>`)}
${section(scrub("India’s Economic Survey 2025–26 notes that Indian innovation tends to stall between the lab and the market, at prototyping and piloting. That valley is exactly where we work."), { cls: "section--statement" })}
${section(rows([["Ideation and concept engineering", "Turn a problem statement into a technical concept, a bill of materials and a development plan."], ["Indigenisation and import substitution", "Reverse-engineer, redesign and localise imported parts, materials and instruments."], ["Product design and prototyping", "Take concepts to working prototypes across hardware, chemistry, biology and software."], ["Materials and process R&amp;D", "Develop nanomaterials, coatings, catalysts and scalable synthesis processes."], ["Technology validation and due diligence", "Independent assessment of technical claims, readiness level and scale-up risk."], ["IP protection and distribution", "Safeguard ideas and know-how, then license and distribute them through our channels so they grow."], ["Techno-commercial structuring", "Licensing, technology transfer and co-development terms that work for both sides."], ["Mentoring and scale-up", "Hands-on guidance from prototype to pilot to production, drawing on 500+ startups mentored by our team."]]))}
${cta({ bands: 1, title: "Every imported component is| a design brief waiting to be written.", lead: "", buttons: btn(connect("interest=indigenisation"), "Start an indigenisation enquiry") })}`);

/* Ventures */
page("/ventures/", "Ventures", VENTURE_LEAD, `
${hero({ img: "dusk", title: "Seven ventures| in orbit.", lead: VENTURE_LEAD, crumbs: [["Ventures"]] })}
${section(`<div class="stack">${VENTURES.map(ventureBlock).join("")}<article class="block stack__item" style="--i:7">${shot("dusk-s", ART.open)}<div class="block__body"><p class="status status--open">Open orbit</p><h3>Your venture</h3><p class="block__tag">The next figure is yours to draw.</p><p>Bring a technology, a prototype or a problem worth solving. We’ll help you validate it, build it and take it to market.</p>${btn(connect("interest=venture"), "Pitch your venture")}</div></article></div>`)}
${cta()}`);

const TV = v => section(`${head("Benchmarked| against the ground")}<dl class="proofs">${v.proof.map(([a, b], i) => `<div${r(i)}><dt>${a}</dt><dd>${b}</dd></div>`).join("")}</dl>
  <div class="split split--top"><div${r()}><h3 class="h4">PRISM-Ω, the engine inside</h3><p>PRISM-Ω, the Pan-spectral Recognition and Interpretation System for Multisensor data, interprets readings from across the electromagnetic spectrum, from gamma rays to radar, under plain-language commands. Every result passes a physical-admissibility check before it is reported. It runs local-first, with no dependence on external services, and learns from each operator’s data.</p>${chips(["Topography and tomography", "Elemental and mineral composition", "Gas emissions and carbon accounting", "Magnetic fields", "Sea state", "Seismic events", "Forecasts with uncertainty"])}<p class="source">27 capabilities. 111 of 111 acceptance probes passed in release 0.3.</p></div>
  <div${r(1)}><h3 class="h4">Sectors</h3>${ticks(v.sectors)}<h3 class="h4">Built by</h3><p>Remote-sensing scientists and production AI engineers, advised by senior leaders from energy exploration and global space programmes.</p></div></div>`, { cls: "section--stars" });

VENTURES.forEach((v, i) => {
  const prev = VENTURES.at(i - 1), next = VENTURES[(i + 1) % VENTURES.length];
  const main = btn(connect(`venture=${v.id}&interest=${v.cta.interest}`), v.cta.label);
  page(vUrl(v.id), v.name, `${v.name}: ${v.tagline} ${v.blurb}`, `
<section class="hero hero--venture"><div class="hero__bg" data-parallax><img src="/img/${V_IMG[v.id]}.webp" alt="" fetchpriority="high"></div><div class="container hero__in"><div>${trail([["Ventures", "/ventures/"], [v.name]])}${status(v)}<h1>${v.name}</h1><p class="hero__tag">${v.tagline}</p><p class="hero__lead">${v.summary}</p>${actions(main, btn(connect(`venture=${v.id}&interest=channel`), "Become a channel partner", true))}<p class="hero__meta">${v.kind}. Frontiers: ${v.frontiers.map(id => `<a href="${fUrl(id)}">${F[id].name}</a>`).join(", ")}.</p></div>
  <figure class="plate anim">${ART.figs[v.id]}<figcaption>Fig. ${v.fig}. ${v.name}</figcaption></figure></div></section>
${section(`<div class="split split--top"><div class="prose"${r()}><h2 class="h3">The problem</h2><p>${v.problem}</p>${v.problemSrc ? `<p class="source">${v.problemSrc}</p>` : ""}</div><aside class="figure"${r(1)} aria-label="Key figure"><p class="figure__n">${v.hook.fig}</p><p>${v.hook.text}</p><p class="source">${v.hook.src}</p></aside></div>`)}
${section(`${head("How| it works")}${steps(v.steps)}`)}
${v.id === "terravigil" ? TV(v) : ""}
${section(`<div class="bento bento--even"><div class="panel"${r()}><h2 class="h4">${v.capsTitle || "Capabilities"}</h2>${ticks(v.caps)}</div><div class="panel"${r(1)}><h2 class="h4">Who it’s for</h2>${chips(v.audience)}<h2 class="h4">Ways to partner</h2>${ticks(v.offers)}</div></div>`)}
${section(`<div class="split split--top"><div${r()}><h2 class="h3">Figure key</h2><p class="source">Reference numerals in Fig. ${v.fig}.</p></div><dl class="key"${r(1)}>${v.key.map(([a, b]) => `<div><dt>${a}</dt><dd>${b}</dd></div>`).join("")}</dl></div>`)}
${cta({ bands: 1, title: `Build ${v.name}| with us.`, lead: "Pilot it, license it, sell it in your region or co-develop the next version. Tell us how you want to take part.", buttons: main + btn("/partner/", "See engagement models", true) })}
${pager(["Previous venture", prev.name, vUrl(prev.id)], ["All ventures", "/ventures/"], ["Next venture", next.name, vUrl(next.id)])}`);
});

/* Partner */
const CHANNELS = [
  ["entrepreneur", "Entrepreneurs", "Build a company on proven technology.", "Skip years of lab work. License a validated Bhavishwa technology, or co-found a venture around one, with our team alongside you from first prototype to first customer.", ["Validated technologies ready for licensing or venture building", "Founder support from concept to first customers", "Clear terms for licences, territories and your ownership in the venture you build", "Introductions to incubators, pilot customers and industry partners"], "venture building, licensing, channel partnership", "venture", "Claim a technology to build"],
  ["startup", "Startups", "Accelerate your roadmap with our labs and network.", "Plug deep-tech capability into your product without building it from scratch, and take our products into your markets.", ["Co-development of features, components and processes", "Validation and technical due diligence before you raise or sell", "Access to specialists across thirteen technology frontiers", "Channel partnerships for Bhavishwa products"], "co-development, technology transfer, validation services", "codevelopment", "Co-build with our labs"],
  ["industry", "Industries &amp; MSMEs", "Indigenise, improve and diversify.", "Replace imports, solve stubborn process problems and add new product lines built on Indian technology.", ["Import-substitution and indigenisation programmes", "Contract R&amp;D and product design against your specification", "Process upgrades with advanced materials", "Pilot deployments of Bhavishwa products, from satellite monitoring to water recycling"], "contract R&amp;D, co-development, technology transfer", "indigenisation", "Bring us a problem"],
  ["individual", "Individual innovators", "Bring us your idea.", "Inventors, researchers, students and professionals with an idea worth building are welcome here, whatever stage it is at.", ["Honest idea screening and feasibility checks", "Prototyping support", "Protection for your idea before you disclose it", "Distribution of your IP through our partner channels", "Routes to licensing or co-founding"], "mentoring and incubation, venture building, licensing", "ip", "Pitch your idea"],
  ["institution", "Institutions &amp; academia", "Move research to market.", "Universities, laboratories and research institutes can turn results into products with a partner that speaks both science and business.", ["Technology transfer of lab results", "Joint R&amp;D programmes and proposals", "Validation and characterisation support", "Internships, and experiential kits for student labs"], "co-development, technology transfer, validation services", "codevelopment", "Translate your research"],
];
const MODELS = [["Licensing", "Rights to make, use or sell a Bhavishwa technology in a field or territory.", "Manufacturers, startups"], ["IP protection and growth", "We help safeguard your ideas and know-how, then grow them through licensing, channels and ventures.", "Innovators, institutions, startups"], ["Technology transfer", "Designs, know-how and training handed over for local production.", "Industries, MSMEs"], ["Co-development", "Joint R&amp;D with milestones and IP terms agreed up front.", "Industry, institutions"], ["Venture building", "We co-found a company around a technology with an entrepreneur.", "Entrepreneurs"], ["Channel partnership", "Sell, deploy or service Bhavishwa products in your region or sector.", "Distributors, integrators"], ["Contract R&amp;D and design", "Fee-based development against your specification.", "Industries, startups"], ["Validation services", "Independent testing and assessment of technical claims.", "Buyers, founders, institutions"], ["Mentoring and incubation", "Structured guidance from idea to scale.", "Individuals, early-stage startups"]];
page("/partner/", "Partner with us", "Don’t start from zero. Start from validated. Choose how you want to build with us.", `
${hero({ img: "dusk", title: "Your empire starts| with one validated technology.", lead: "Don’t start from zero. Start from validated. Choose how you want to build with us, and own a real share of what we build together.", crumbs: [["Partner"]] })}
${section(`<div class="tabs" data-tabs><div class="tabs__list" role="tablist" aria-label="Choose your channel">${CHANNELS.map(([id, t], i) => `<button type="button" role="tab" id="tab-${id}" data-role="${id}" aria-controls="panel-${id}" aria-selected="${!i}"${i ? ` tabindex="-1"` : ""}>${t}</button>`).join("")}</div>
  <div class="tabs__stage"><canvas data-bands aria-hidden="true"></canvas>${CHANNELS.map(([id, , h, p, get, models, interest, label], i) => `<div role="tabpanel" id="panel-${id}" aria-labelledby="tab-${id}" tabindex="0"${i ? " hidden" : ""}><h2 class="h3">${h}</h2><p>${p}</p><h3 class="h6">What you get</h3>${ticks(get)}<p class="source">Common models: ${models}.</p>${btn(connect(`role=${id}&interest=${interest}`), label)}</div>`).join("")}</div></div>`)}
${section(`${head("Engagement| models")}<table class="table"${r()}><caption class="sr">Ways to work with Bhavishwa</caption><thead><tr><th scope="col">Model</th><th scope="col">What it involves</th><th scope="col">Suited to</th></tr></thead><tbody>${MODELS.map(([a, b, c]) => `<tr><th scope="row">${a}</th><td>${b}</td><td data-label="Suited to">${c}</td></tr>`).join("")}</tbody></table><p class="source">Engagement models are indicative. All terms are agreed case by case, in writing.</p>`)}
${section(`${head("From first message| to first milestone", { center: true })}${steps([["Connect", "Tell us who you are and what you want to build."], ["Discover", "A working session on the problem, the technology and the market."], ["Propose", "We recommend a model, a scope and terms."], ["Agree", "An NDA, a term sheet and clear milestones."], ["Scale", "Build, pilot and grow, with us alongside."]])}`)}
${cta()}`);

/* Impact */
page("/impact/", "Impact", "Each venture is designed around a community and an outcome we can measure.", `
${hero({ img: "pillars", title: "Built for India’s| biggest problems.", lead: "Each venture is designed around a community and an outcome we can measure. This is the scale of what they are built to change.", crumbs: [["Impact"]] })}
${section(`<div class="impact__head" aria-hidden="true"><span>The problem</span><span>Our response</span><span>Goals</span></div><ul class="impact">${IMPACT.map(([a, b, c, u, n, d, g]) => `<li data-line><p class="impact__fig">${a}</p><p>${b} ${src(c)}</p><p><a href="${u}">${n}</a> <span>${d}</span></p><p class="impact__goal">${g}</p></li>`).join("")}</ul><p class="source">SDG mapping shows intended impact areas, not achieved outcomes.</p>`)}
${cta()}`);

/* Team */
page("/team/", "Team", "A multidisciplinary team spanning nanotechnology, microbiology, remote sensing and applied AI.", `
${hero({ img: "night", title: "Turn expertise| into enterprise.", lead: "The minds behind the orbit: a multidisciplinary team spanning nanotechnology, microbiology, remote sensing and applied AI, with decades of experience turning research into products.", crumbs: [["Team"]] })}
${section(TEAM_STATS, { cls: "section--stars" })}
${section(`<ul class="bento__grid bento__grid--4">${["Nanotechnology and nanomaterials", "Microbiology and genetic engineering", "Quantum chemistry", "Bio-MEMS and biosensors", "Remote sensing and InSAR", "Applied AI and computer vision", "Technology validation", "Venture building and mentoring"].map((x, i) => `<li class="tile"${r(i % 4)}><h2 class="h5">${x}</h2></li>`).join("")}</ul>`)}
${section(`<div class="bento bento--even"><div class="panel"${r()}><h2 class="h4">Where our team contributes</h2><p>Research fellowships, national science and technology programmes, startup incubation and deep-tech mentoring, across academia, government and industry.</p></div><div class="panel"${r(1)}><h2 class="h4">Venture teams</h2><p>Each venture has its own specialists. TerraVigil, for example, brings together remote-sensing scientists, production AI engineers and senior advisers from energy exploration and global space programmes.</p></div></div>`)}
${cta()}`);

/* Perspectives */
const E_IMG = { imports: "ramp", valley: "canyon", waste: "ink", trust: "cube" };
const essayCard = (e, i) => `<li class="card card--essay"${r(i % 2)}><div class="shot shot--plain"><img src="/img/${E_IMG[e.id]}.webp" alt="" loading="lazy"></div><div class="card__body"><h3><a href="/perspectives/${e.id}/">${e.title}</a></h3><p>${e.dek}</p><p class="source">3 min read</p></div></li>`;
page("/perspectives/", "Perspectives", "Short perspectives on indigenisation, circularity, trust and the road from lab to market.", `
${hero({ img: "planet", title: "Signals from| the world ahead.", lead: "Short perspectives on indigenisation, circularity, trust and the road from lab to market.", crumbs: [["Perspectives"]] })}
${section(`<ul class="cards cards--two">${ESSAYS.map(essayCard).join("")}</ul>`)}
${cta()}`);
ESSAYS.forEach(e => page(`/perspectives/${e.id}/`, e.title, e.dek, `
${hero({ img: E_IMG[e.id], title: e.title, lead: e.dek, crumbs: [["Perspectives", "/perspectives/"], [e.title]], extra: `<p class="source">3 min read</p>` })}
${section(`<article class="essay">${e.body.map(p => `<p>${p}</p>`).join("")}${btn("/connect/", "Start a conversation")}</article>`)}
${section(`${head("More| perspectives")}<ul class="cards">${ESSAYS.filter(x => x !== e).map(essayCard).join("")}</ul>`)}`));

/* Connect */
const field = (id, label, control, err, opt, hint) => `<div class="field"><label for="f-${id}">${label}${opt ? ` <small>(optional)</small>` : ""}</label>${hint ? `<p class="source" id="h-${id}">${hint}</p>` : ""}${control}${err ? `<p class="field__error" id="e-${id}">${err}</p>` : ""}</div>`;
const input = (id, type, auto, req) => `<input id="f-${id}" name="${id}" type="${type}" autocomplete="${auto}"${req ? ` required aria-describedby="e-${id}"` : ""}>`;
const INTERESTS = [["license", "License a technology"], ["ip", "Protect and grow my IP"], ["venture", "Build or co-found a venture"], ["codevelopment", "Co-develop a product"], ["indigenisation", "Indigenise a component or product"], ["pilot", "Pilot or buy a Bhavishwa product"], ["channel", "Become a channel partner"], ["expertise", "Access expertise or R&amp;D services"], ["other", "Something else"]];
page("/connect/", "Start a conversation", "Tell us who you are and what you want to build, license or solve.", `
<section class="hero hero--connect"><canvas data-stars="calm" aria-hidden="true"></canvas><div class="container hero__in"><div>${trail([["Start a conversation"]])}<h1>${two("Let’s build| what’s next.")}</h1><p class="hero__lead">Tell us who you are and what you want to build, license or solve. Every enquiry is read by our team and routed to the right venture or lab.</p>
  <dl class="contact"><div><dt>Email</dt><dd><a href="mailto:${MAIL}">${MAIL}</a></dd></div><div><dt>Office</dt><dd>Pune, Maharashtra, India</dd></div></dl><p class="source">Scientists, engineers and builders who want to work with us: write to us with “Careers” in the subject line.</p></div>
  <div><form class="form panel" data-enquiry novalidate><p class="source">All fields are required unless marked optional.</p>
    <div class="form__row">${field("name", "Name", input("name", "text", "name", 1), "Enter your name.")}${field("email", "Email", input("email", "email", "email", 1), "Enter an email address, like name@company.com.")}</div>
    <div class="form__row">${field("phone", "Phone", input("phone", "tel", "tel"), "", 1)}${field("org", "Organisation", input("org", "text", "organization"), "", 1)}</div>
    <fieldset class="field" aria-describedby="e-role"><legend>I’m here as</legend><div class="choices">${[["entrepreneur", "Entrepreneur"], ["startup", "Startup"], ["industry", "Industry or MSME"], ["individual", "Individual innovator"], ["institution", "Institution or academia"], ["government", "Government or PSU"], ["other", "Other"]].map(([a, b]) => `<label><input type="radio" name="role" value="${a}" required><span>${b}</span></label>`).join("")}</div><p class="field__error" id="e-role">Choose the option that describes you best.</p></fieldset>
    <div class="form__row">${field("interest", "I’d like to", `<select id="f-interest" name="interest" required aria-describedby="e-interest"><option value="">Choose one</option>${INTERESTS.map(([a, b]) => `<option value="${a}">${b}</option>`).join("")}</select>`, "Choose what you’d like to do.")}${field("venture", "Venture", `<select id="f-venture" name="venture"><option value="">Not specific</option>${VENTURES.map(v => `<option value="${v.id}">${v.name}</option>`).join("")}</select>`, "", 1)}</div>
    ${field("message", "Message", `<textarea id="f-message" name="message" rows="5" required aria-describedby="h-message e-message"></textarea>`, "Tell us briefly what you have in mind.", 0, "What would you like to build, license or solve? A few lines is enough.")}
    <div class="form__end"><button class="btn" type="submit">Compose email</button><p class="source">Opens your email app with your enquiry to ${MAIL}, ready to send.</p></div><p class="sr" role="status" data-status></p></form>
  <div class="form panel" data-result hidden tabindex="-1"><h2 class="h4">Your email is ready</h2><p>Your email app should open with the enquiry ready to send. If it didn’t, use the button below, or copy the text into any email to <a href="mailto:${MAIL}">${MAIL}</a>.</p>${actions(`<a class="btn" data-mail href="mailto:${MAIL}">Open in email app</a>`, `<button class="btn btn--ghost" type="button" data-copy>Copy enquiry</button>`, `<button class="btn btn--ghost" type="button" data-edit>Edit enquiry</button>`)}<label class="sr" for="f-text">Enquiry text</label><textarea id="f-text" readonly rows="10"></textarea></div></div></div></section>`);

/* Not found. The old site answered to short names such as /contact, so keep them working. */
const ALIASES = Object.fromEntries([
  ...VENTURES.flatMap(v => v.aliases.map(x => [x, vUrl(v.id)])), ...FRONTIERS.flatMap(f => [f.id, ...f.aliases].map(x => [x, fUrl(f.id)])),
  ...Object.entries({ vision: "mission vision-mission vision-and-mission", "how-we-work": "how model", "rd-support": "rd r-and-d research indigenisation indigenization services", frontiers: "deep-tech deeptech technology technologies domains", ventures: "products portfolio", partner: "partners partnerships channels collaborate", ip: "ideas-ip ideas-and-ip ideas intellectual-property", semiconductors: "semiconductor sand-to-chip chips semicon", team: "leadership", perspectives: "insights essays", connect: "contact enquiry" }).flatMap(([k, a]) => a.split(" ").map(x => [x, `/${k}/`])),
]);
page("/404.html", "Page not found", HOME_DESC, `<section class="hero hero--404"><canvas data-stars="calm" aria-hidden="true"></canvas><div class="container hero__in"><h1>${two("We couldn’t find| that page.")}</h1><p class="hero__lead">Try one of our ventures or go back to the home page.</p><ul class="chips chips--links">${VENTURES.map(v => `<li><a href="${vUrl(v.id)}">${v.name}</a></li>`).join("")}</ul>${actions(btn("/", "Go to the home page"))}</div></section><script>{const m=${JSON.stringify(ALIASES)},k=location.pathname.toLowerCase().replace(/^\\/(frontiers\\/)?|\\/$/g,"");if(m[k])location.replace(m[k]+location.search)}</script>`, { noindex: true });

/* ---------- write ---------- */
const DEFAULT_TITLE = "Bhavishwa | Bharat for Vishwa: Innovation &amp; Indigenisation House";
const html = p => `<!doctype html>
<html lang="en-IN"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1,viewport-fit=cover">
<title>${p.title ? `${p.title} | Bhavishwa` : DEFAULT_TITLE}</title><meta name="description" content="${strip(p.desc).replace(/"/g, "&quot;")}">${p.noindex ? `<meta name="robots" content="noindex">` : `<link rel="canonical" href="${SITE}${p.url}">`}
<meta name="theme-color" content="#080C12"><meta property="og:type" content="website"><meta property="og:title" content="${p.title ? `${p.title} | Bhavishwa` : DEFAULT_TITLE}"><meta property="og:description" content="${strip(p.desc).replace(/"/g, "&quot;")}"><meta property="og:url" content="${SITE}${p.url}"><meta property="og:image" content="${SITE}/img/share.jpg"><meta name="twitter:card" content="summary_large_image">
<link rel="icon" type="image/png" sizes="32x32" href="/img/favicon-32.png"><link rel="apple-touch-icon" href="/img/apple-touch-icon.png"><link rel="preload" href="/fonts/onest-latin.woff2" as="font" type="font/woff2" crossorigin>
<link rel="stylesheet" href="/style.css"><script>document.documentElement.classList.add("js")</script><script src="/main.js" defer></script></head>
<body>${header(p.url)}<main id="main" tabindex="-1">${p.body}</main>${footer}</body></html>`;

const DIST = path.join(ROOT, "dist");
fs.rmSync(DIST, { recursive: true, force: true });
fs.cpSync(path.join(ROOT, "public"), DIST, { recursive: true });
for (const f of ["style.css", "main.js"]) fs.copyFileSync(path.join(ROOT, "src", f), path.join(DIST, f));
const out = (url, s) => { const f = path.join(DIST, url.endsWith("/") ? url + "index.html" : url); fs.mkdirSync(path.dirname(f), { recursive: true }); fs.writeFileSync(f, s); };
pages.forEach(p => out(p.url, html(p)));
out("/frontiers/semi/", `<!doctype html><meta charset="utf-8"><title>Semiconductor Tech | Bhavishwa</title><link rel="canonical" href="${SITE}/semiconductors/"><meta http-equiv="refresh" content="0;url=/semiconductors/"><a href="/semiconductors/">Semiconductor Tech</a>`);
out("/robots.txt", `User-agent: *\nAllow: /\nSitemap: ${SITE}/sitemap.xml\n`);
out("/sitemap.xml", `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${pages.filter(p => !p.noindex).map(p => `  <url><loc>${SITE}${p.url}</loc></url>`).join("\n")}\n</urlset>\n`);
console.log(`${pages.length} pages built`);
