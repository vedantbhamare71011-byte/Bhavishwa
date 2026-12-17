(() => {
"use strict";
const $ = (s, r = document) => r.querySelector(s), $$ = (s, r = document) => [...r.querySelectorAll(s)];
const still = matchMedia("(prefers-reduced-motion: reduce)").matches;
const clamp = (v, a = 0, b = 1) => Math.min(b, Math.max(a, v));
const span = (v, a, b) => clamp((v - a) / (b - a));
const TAU = Math.PI * 2;

/* Runs draw(dt, t) only while el is near the screen. With reduced motion it draws once per resize. */
function loop(el, draw) {
  let on = false, last = 0;
  const tick = now => { if (!on) return; draw(Math.min((now - last) / 1000, .05), now / 1000); last = now; requestAnimationFrame(tick); };
  new IntersectionObserver(([e]) => {
    if (still) { if (e.isIntersecting) draw(0, 4); return; }
    if (e.isIntersecting && !on) { on = true; last = performance.now(); requestAnimationFrame(tick); } else if (!e.isIntersecting) on = false;
  }, { rootMargin: "100px" }).observe(el);
}
function fit(canvas, after) {
  const dpr = Math.min(devicePixelRatio || 1, 2);
  new ResizeObserver(() => { const w = canvas.clientWidth, h = canvas.clientHeight; canvas.width = w * dpr; canvas.height = h * dpr; after(w, h, dpr); }).observe(canvas);
}

/* ---------- reveals, counters, video ---------- */
const seen = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { e.target.classList.add("in"); seen.unobserve(e.target); } }), { threshold: .12, rootMargin: "0px 0px -6% 0px" });
$$("[data-reveal]").forEach(e => seen.observe(e));
const live = new IntersectionObserver(es => es.forEach(e => e.target.classList.toggle("live", e.isIntersecting && !still)), { rootMargin: "80px" });
$$(".anim").forEach(e => {
  live.observe(e);
  if (still) $$("svg", e).forEach(s => s.pauseAnimations && s.pauseAnimations());
});
if (!still) {
  const count = new IntersectionObserver(es => es.forEach(e => {
    if (!e.isIntersecting) return; count.unobserve(e.target);
    const n = +e.target.dataset.count, t0 = performance.now();
    (function step(t) { const p = clamp((t - t0) / 1800); e.target.textContent = Math.round(n * (1 - (1 - p) ** 4)); if (p < 1) requestAnimationFrame(step); })(t0);
  }), { threshold: .5 });
  $$("[data-count]").forEach(e => count.observe(e));
  const vids = new IntersectionObserver(es => es.forEach(e => e.isIntersecting ? e.target.play().catch(() => {}) : e.target.pause()), { rootMargin: "100px" });
  $$("[data-video]").forEach(v => vids.observe(v));
}

/* ---------- scroll-linked motion ---------- */
const jobs = [];
const each = (sel, fn) => $$(sel).forEach(el => jobs.push(fn(el)));
const small = matchMedia("(max-width: 960px)");
const light = (ws, p) => ws.forEach((w, i) => w.classList.toggle("lit", p * ws.length > i));
if (!still) {
  each("[data-words]", el => { const ws = $$("span", el); return H => { const b = el.getBoundingClientRect(); light(ws, span(H * .85 - b.top, 0, b.height + H * .3)); }; });
  each("[data-line], [data-steps]", el => H => el.style.setProperty("--p", span(H * .96 - el.getBoundingClientRect().top, 0, H * (el.matches("[data-steps]") ? .5 : .3)).toFixed(3)));
  each("[data-parallax]", el => () => { if (scrollY < innerHeight * 1.2) el.style.transform = `translate3d(0,${scrollY * .35}px,0)`; });
  each("[data-stage]", el => H => { const p = clamp(scrollY / H); el.style.transform = `scale(${1 + p * .45})`; el.style.opacity = 1 - p * .6; });
  each("[data-pin]", el => {
    const panels = $$(".pin__panels li", el), index = $$(".pin__index span", el), line = $(".pin__line", el);
    return H => {
      if (small.matches) return;
      const b = el.getBoundingClientRect(), p = clamp(-b.top / (b.height - H)), k = Math.min(panels.length - 1, Math.floor(p * panels.length));
      line.style.setProperty("--p", p);
      panels.forEach((x, i) => { x.classList.toggle("on", i === k); x.classList.toggle("past", i < k); });
      index.forEach((x, i) => x.classList.toggle("on", i === k));
    };
  });
  each("[data-planet]", el => {
    const ws = $$("h2 span", el), body = $(".planet__body", el);
    return H => {
      const b = el.getBoundingClientRect();
      light(ws, span(H * .75 - b.top, 0, H * .85));
      if (small.matches) return;
      const p = clamp(-b.top / (b.height - H)), q = span(p, 0, .55);
      body.style.setProperty("--x", `${-360 * (1 - q)}px`); body.style.setProperty("--y", `${70 * (1 - q)}px`);
      body.style.setProperty("--s", p < .5 ? .32 + p * 1.5 : 1.07 + (p - .5) * 4.2);
    };
  });
  each(".stack", el => { const cards = $$(".stack__item", el); return () => { if (small.matches) return; cards.forEach((c, i) => { const n = cards[i + 1]; if (!n) return; const h = c.offsetHeight, p = span(h - (n.getBoundingClientRect().top - c.getBoundingClientRect().top), 0, h); c.style.transform = `scale(${1 - p * .05})`; c.style.filter = p ? `brightness(${1 - p * .45})` : ""; }); }; });
  let queued = false;
  const run = () => { queued = false; jobs.forEach(j => j(innerHeight)); };
  const ask = () => { if (!queued) { queued = true; requestAnimationFrame(run); } };
  addEventListener("scroll", ask, { passive: true }); addEventListener("resize", ask); run();

  const rot = $("[data-rotator]");
  if (rot) { const list = rot.dataset.rotator.split("|"); let i = 0; setInterval(() => { if (document.hidden) return; rot.classList.add("out"); setTimeout(() => { rot.textContent = list[i = (i + 1) % list.length]; rot.classList.remove("out"); }, 300); }, 2200); }
}

/* ---------- starfield, after Vesper's particle hero ---------- */
$$("[data-stars]").forEach(cv => {
  const c = cv.getContext("2d"), calm = cv.dataset.stars === "calm";
  const glow = document.createElement("canvas"); glow.width = glow.height = 64;
  { const g = glow.getContext("2d"), r = g.createRadialGradient(32, 32, 0, 32, 32, 32); r.addColorStop(0, "#fff"); r.addColorStop(.18, "rgba(225,242,255,.75)"); r.addColorStop(.45, "rgba(170,210,240,.16)"); r.addColorStop(1, "rgba(170,210,240,0)"); g.fillStyle = r; g.fillRect(0, 0, 64, 64); }
  const stars = Array.from({ length: calm ? 160 : 340 }, () => ({ a: Math.random() * TAU, r: .35 + Math.random() * 1.5, z: Math.random(), b: Math.random() * TAU, v: .6 + Math.random() }));
  let W = 0, H = 0; fit(cv, (w, h, d) => { W = w; H = h; c.setTransform(d, 0, 0, d, 0, 0); if (still) paint(0, 4); });
  const paint = (dt, t) => {
    c.clearRect(0, 0, W, H);
    for (const s of stars) {
      s.z -= dt * (calm ? .012 : .035) * s.v; if (s.z <= .04) { s.z = 1; s.a = Math.random() * TAU; }
      const k = .32 / s.z, x = W / 2 + Math.cos(s.a + t * .004) * s.r * k * W * .5, y = H / 2 + Math.sin(s.a + t * .004) * s.r * k * W * .5;
      if (x < -40 || y < -40 || x > W + 40 || y > H + 40) continue;
      const size = Math.min(26, (calm ? 3 : 6) / s.z) * s.v;
      c.globalAlpha = span(1 - s.z, 0, .3) * (.45 + .55 * Math.sin(t * s.v * 1.4 + s.b) ** 2) * (calm ? .6 : .9);
      c.drawImage(glow, x - size / 2, y - size / 2, size, size);
    }
    c.globalAlpha = 1;
  };
  loop(cv, paint);
});

/* ---------- light bands, after Verity's shader ---------- */
$$("[data-bands]").forEach(cv => {
  const g = cv.getContext("webgl", { alpha: true, antialias: false, preserveDrawingBuffer: still }); if (!g) return;
  const sh = (type, s) => { const o = g.createShader(type); g.shaderSource(o, s); g.compileShader(o); return o; };
  const P = g.createProgram();
  g.attachShader(P, sh(g.VERTEX_SHADER, "attribute vec2 a;void main(){gl_Position=vec4(a,0.,1.);}"));
  g.attachShader(P, sh(g.FRAGMENT_SHADER, `precision highp float;uniform vec2 r;uniform float t;
    void main(){vec2 u=gl_FragCoord.xy/r;float n=floor(r.x/r.y*34.),c=(floor(u.x*n)+.5)/n,f=abs(fract(u.x*n)-.5)*2.;
    float w=.5+.62*c+.26*sin(c*4.2-t*.4)+.14*sin(c*9.+t*.55);
    float h=w-f*f*.5;float m=smoothstep(h,h-.75,u.y);
    float beam=.5+.5*sin(c*5.-t*.45+u.y*1.6);m*=mix(.35,1.,beam)*mix(1.,.45,f);
    vec3 col=mix(vec3(.04,.26,.38),vec3(.13,.82,.93),m);col=mix(col,vec3(.12,.62,.6),.35*sin(c*9.+t*.2));
    float a=m*smoothstep(.12,.6,u.x);gl_FragColor=vec4(col*a,a);}`));
  g.linkProgram(P); g.useProgram(P);
  g.bindBuffer(g.ARRAY_BUFFER, g.createBuffer()); g.bufferData(g.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), g.STATIC_DRAW);
  g.enableVertexAttribArray(0); g.bindAttribLocation(P, 0, "a"); g.vertexAttribPointer(g.getAttribLocation(P, "a"), 2, g.FLOAT, false, 0, 0);
  const ur = g.getUniformLocation(P, "r"), ut = g.getUniformLocation(P, "t");
  const paint = (_, t) => { g.uniform1f(ut, t); g.drawArrays(g.TRIANGLES, 0, 3); };
  fit(cv, () => { g.viewport(0, 0, cv.width, cv.height); g.uniform2f(ur, cv.width, cv.height); if (still) paint(0, 4); });
  loop(cv, paint);
});

/* ---------- the wheel: a tilted spiral galaxy carrying every venture and frontier ---------- */
const wheel = $("[data-wheel]");
if (wheel) {
  const cv = $("canvas", wheel), c = cv.getContext("2d"), core = $(".wheel__core", wheel), panel = $(".wheel__panel", wheel);
  const ui = { kind: $(".wheel__kind", panel), name: $(".wheel__name", panel), text: $(".wheel__text", panel), rel: $(".wheel__rel", panel), link: $(".btn", panel) };
  const KIND = { venture: "Venture", frontier: "Technology frontier", partner: "Open orbit" };
  const RING = { venture: [.45, 1], frontier: [.8, -.45], partner: [1, .3] };
  const nodes = $$(".node", wheel).map(el => ({ el, id: el.dataset.id, kind: el.dataset.kind, rel: el.dataset.rel.split(" ").filter(Boolean) }));
  const by = Object.fromEntries(nodes.map(n => [n.id, n]));
  Object.keys(RING).forEach(k => { const g = nodes.filter(n => n.kind === k); g.forEach((n, i) => { n.a = i / g.length * TAU + (k === "frontier" ? .24 : 0); n.ring = RING[k][0]; n.dir = RING[k][1]; }); });
  // Start with TerraVigil at the front, as the original did.
  const turn = Math.PI / 2 - by.terravigil.a; nodes.forEach(n => { if (n.kind === "venture") n.a += turn; });
  const dust = Array.from({ length: 3600 }, (_, i) => {
    const arm = i % 3, t = Math.random() ** .75, spread = (Math.random() + Math.random() - 1) * (.5 - t * .25);
    return { r: .13 + t * 1.02, a: arm / 3 * TAU + t * 4.4 + spread * 1.25, s: Math.random() < .05 ? 2 : .7 + Math.random() * .8, o: (1 - t * .6) * (.35 + Math.random() * .65), c: t < .3 ? "#FFC9A3" : t < .62 ? "#CFE9F7" : "#5FBFDD", h: (Math.random() - .5) * .05 * (1 - t) };
  });
  let phone = false, W, H, cx, cy, R, tilt = .46, roll = .15, spin = .085, vel = spin, galaxy = 0, hold = false, active = null, born = 0, mx = 0, my = 0, tx = 0, ty = 0, resumeAt = 0;

  fit(cv, (w, h, d) => {
    W = w; H = h; c.setTransform(d, 0, 0, d, 0, 0);
    phone = small.matches; cx = phone ? W / 2 : W * .5 + Math.min(W * .1, 130); cy = H * (phone ? .47 : .46);
    R = phone ? W * .5 : Math.min(W * .36, H * .76, 560); tilt = phone ? .8 : .46;
    paint(0, 0);
  });
  // Plane polar position to screen. z runs from -1 (far side) to 1 (nearest the viewer).
  const put = (r, a, lift = 0) => {
    const x = Math.cos(a) * r, z = Math.sin(a) * r, s = 1 / (1 - z * .2), sq = tilt + ty * .05, ro = roll * (phone ? .5 : 1) + tx * .03;
    const X = x * R * s, Y = (z * sq - lift) * R * s;
    return [cx + X * Math.cos(ro) - Y * Math.sin(ro) + tx * 10, cy + X * Math.sin(ro) + Y * Math.cos(ro) + ty * 8, s, z];
  };
  const ringPath = r => { c.beginPath(); for (let i = 0; i <= 96; i++) { const p = put(r, i / 96 * TAU); i ? c.lineTo(p[0], p[1]) : c.moveTo(p[0], p[1]); } };
  function beam(a, b, p, t, main) {
    const mid = [(a[0] + b[0]) / 2 + (b[1] - a[1]) * .22, (a[1] + b[1]) / 2 - (b[0] - a[0]) * .22];
    const at = u => [(1 - u) ** 2 * a[0] + 2 * u * (1 - u) * mid[0] + u * u * b[0], (1 - u) ** 2 * a[1] + 2 * u * (1 - u) * mid[1] + u * u * b[1]];
    c.beginPath(); c.moveTo(a[0], a[1]); for (let i = 1; i <= 24; i++) c.lineTo(...at(p * i / 24));
    c.strokeStyle = main ? "rgba(33,210,237,.95)" : "rgba(33,210,237,.5)"; c.lineWidth = main ? 2 : 1.2; c.stroke();
    if (p === 1 && !still) { const q = at((t * .55) % 1); c.beginPath(); c.arc(q[0], q[1], main ? 3 : 2.2, 0, TAU); c.fillStyle = "#fff"; c.fill(); }
  }
  function select(id, t) {
    if (active === id) return; active = id; born = t;
    const n = by[id], d = n.el.dataset;
    nodes.forEach(x => { x.el.classList.toggle("on", x === n); x.el.classList.toggle("rel", n.rel.includes(x.id)); });
    ui.kind.textContent = KIND[n.kind]; ui.name.textContent = d.name; ui.text.textContent = d.text;
    ui.rel.textContent = n.rel.length ? (n.kind === "venture" ? "Frontiers: " : "In our ventures: ") + n.rel.map(r => by[r].el.dataset.name).join(", ") : "";
    ui.link.textContent = d.link; ui.link.href = n.el.getAttribute("href");
  }
  function paint(dt, t) {
    if (!W) return;
    const want = hold || t < resumeAt ? 0 : spin; if (!drag) vel += (want - vel) * Math.min(1, dt * 2.6);
    tx += (mx - tx) * Math.min(1, dt * 3); ty += (my - ty) * Math.min(1, dt * 3); galaxy += dt * .05 + vel * dt * .35;
    c.clearRect(0, 0, W, H);
    for (const s of dust) { const p = put(s.r, s.a + galaxy, s.h); c.globalAlpha = clamp(s.o * (.75 + .35 * p[3])); c.fillStyle = s.c; const z = s.s * p[2]; if (z < 1.7) c.fillRect(p[0], p[1], z, z); else { c.beginPath(); c.arc(p[0], p[1], z * .6, 0, TAU); c.fill(); } }
    c.globalAlpha = 1; c.lineWidth = 1;
    c.strokeStyle = "rgba(255,255,255,.2)"; ringPath(.45); c.stroke(); c.strokeStyle = "rgba(255,255,255,.26)"; ringPath(.8); c.stroke();
    c.setLineDash([1.5, 9]); c.lineCap = "round"; c.strokeStyle = "rgba(255,255,255,.5)"; ringPath(1); c.stroke(); c.setLineDash([]);
    let front = null;
    for (const n of nodes) {
      n.a += vel * n.dir * dt; n.p = put(n.ring, n.a);
      const s = .82 + (n.p[2] - .83) * .75, far = n.p[3] < 0;
      n.el.style.transform = `translate3d(${n.p[0].toFixed(1)}px,${n.p[1].toFixed(1)}px,0) scale(${s.toFixed(3)})`;
      n.el.style.zIndex = 500 + Math.round(n.p[3] * 400) || 501;
      if (!hold) n.el.style.filter = far ? `brightness(${(1 + n.p[3] * .45).toFixed(2)})` : "";
      if (n.kind === "venture" && (!front || n.p[3] > front.p[3])) front = n;
    }
    if (!hold && !drag && t >= resumeAt) select(front.id, t);
    const n = by[active], hub = put(0, 0), p = still ? 1 : 1 - (1 - clamp((t - born) / .7)) ** 3;
    beam(hub, n.p, p, t, true);
    if (p === 1 || still) { const q = still ? 1 : 1 - (1 - clamp((t - born - .55) / .7)) ** 3; n.rel.forEach(r => beam(n.p, by[r].p, q, t + .4, false)); }
    core.style.transform = `translate3d(${hub[0]}px,${hub[1]}px,0)`;
  }

  let drag = null, moved = 0, wasOn = null;
  const now = () => performance.now() / 1000;
  const grip = (n, e) => { hold = true; wheel.classList.add("lit"); select(n.id, now()); if (still) paint(0, 4); };
  const free = () => { hold = false; wheel.classList.remove("lit"); resumeAt = now() + 1.2; };
  nodes.forEach(n => {
    n.el.addEventListener("pointerenter", e => { if (e.pointerType === "mouse" && !drag) grip(n); });
    n.el.addEventListener("pointerleave", e => { if (e.pointerType === "mouse") free(); });
    n.el.addEventListener("focus", () => { if (n.el.matches(":focus-visible")) grip(n); });
    n.el.addEventListener("blur", free);
    n.el.addEventListener("dragstart", e => e.preventDefault());
    // Touch: the first tap traces the path, the second opens it. wasOn is read before focus can change it.
    n.el.addEventListener("click", e => { if (moved > 6 || (lastType === "touch" && wasOn !== n.id)) { e.preventDefault(); if (moved <= 6) grip(n); } });
  });
  let lastType = "mouse";
  wheel.addEventListener("pointerdown", e => { lastType = e.pointerType; wasOn = wheel.classList.contains("lit") ? active : null; moved = 0; if (e.target.closest(".wheel__panel") || e.button) return; drag = { x: e.clientX, t: now() }; });
  addEventListener("pointermove", e => {
    if (e.pointerType === "mouse") { const b = wheel.getBoundingClientRect(); if (e.clientY > b.top - 200 && e.clientY < b.bottom + 200) { mx = (e.clientX / innerWidth - .5) * 2; my = ((e.clientY - b.top) / b.height - .5) * 2; } }
    if (!drag) return;
    const dx = e.clientX - drag.x, dt = Math.max(.008, now() - drag.t); moved += Math.abs(dx); if (moved > 6) { wheel.classList.add("dragging"); if (hold) free(); }
    const da = -dx / R * 1.1; nodes.forEach(n => n.a += da * n.dir); galaxy += da * .5; vel = clamp(da / dt, -5, 5); drag = { x: e.clientX, t: now() };
    if (still) paint(0, 4);
  });
  const drop = () => { if (!drag) return; drag = null; wheel.classList.remove("dragging"); resumeAt = 0; };
  addEventListener("pointerup", drop); addEventListener("pointercancel", drop);
  select("terravigil", 0); loop(wheel, paint);
}

/* ---------- menu, tabs, form ---------- */
$$("[data-open]").forEach(b => b.addEventListener("click", () => document.getElementById(b.dataset.open).showModal()));
$$("[data-close]").forEach(b => b.addEventListener("click", () => b.closest("dialog").close()));

const Q = new URLSearchParams(location.search);
const tabs = $$("[role=tab]");
if (tabs.length) {
  const pick = (t, focus) => {
    tabs.forEach(x => { const on = x === t; x.setAttribute("aria-selected", on); x.tabIndex = on ? 0 : -1; document.getElementById(x.getAttribute("aria-controls")).hidden = !on; });
    if (focus) t.focus();
  };
  const choose = (t, focus) => { pick(t, focus); history.replaceState(null, "", "?role=" + t.dataset.role); };
  tabs.forEach((t, i) => {
    t.addEventListener("click", () => choose(t));
    t.addEventListener("keydown", e => { const n = { ArrowRight: i + 1, ArrowDown: i + 1, ArrowLeft: i - 1, ArrowUp: i - 1, Home: 0, End: tabs.length - 1 }[e.key]; if (n === undefined) return; e.preventDefault(); choose(tabs.at(n % tabs.length), true); });
  });
  const start = tabs.find(t => t.dataset.role === Q.get("role"));
  if (start) { pick(start); requestAnimationFrame(() => $("[data-tabs]").scrollIntoView({ block: "center" })); }
}

const form = $("[data-enquiry]");
if (form) {
  const MAIL = "bhavishwa2025@gmail.com", el = form.elements, result = $("[data-result]"), out = $("#f-text"), status = $("[data-status]"), copy = $("[data-copy]");
  const set = (c, v) => { if (v && [...c.options].some(o => o.value === v)) c.value = v; };
  set(el.interest, Q.get("interest")); set(el.venture, Q.get("venture"));
  const role = $$("[name=role]", form).find(r => r.value === Q.get("role")); if (role) role.checked = true;
  const mark = c => { const box = c.type === "radio" ? c.closest("fieldset") : c, bad = !c.checkValidity(); box.classList.toggle("bad", bad); if (c.type !== "radio") c.toggleAttribute("aria-invalid", bad); return bad; };
  let tried = false;
  form.addEventListener("input", e => { if (tried) mark(e.target); });
  form.addEventListener("submit", e => {
    e.preventDefault(); tried = true;
    const bad = [...el].filter(c => c.willValidate && mark(c));
    if (bad.length) { const n = new Set(bad.map(c => c.name)).size; status.textContent = n === 1 ? "Check the highlighted field." : `Check the ${n} highlighted fields.`; bad[0].focus(); return; }
    const d = new FormData(form), v = k => String(d.get(k) || "").trim(), label = s => s.selectedOptions[0].textContent;
    const subject = `Enquiry from ${v("name")}: ${label(el.interest)}${v("venture") ? ` (${label(el.venture)})` : ""}`;
    const body = [`Name: ${v("name")}`, `Email: ${v("email")}`, v("phone") && `Phone: ${v("phone")}`, v("org") && `Organisation: ${v("org")}`, `I’m here as: ${$("[name=role]:checked", form).nextElementSibling.textContent}`, `I’d like to: ${label(el.interest)}`, v("venture") && `Venture: ${label(el.venture)}`].filter(Boolean).concat("", "Message:", v("message"), "", "Sent from the Bhavishwa website").join("\n");
    const href = `mailto:${MAIL}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
    out.value = `To: ${MAIL}\nSubject: ${subject}\n\n${body}`; $("[data-mail]").href = href; copy.textContent = "Copy enquiry";
    form.hidden = true; result.hidden = false; result.focus(); location.href = href;
  });
  copy.addEventListener("click", async () => { try { await navigator.clipboard.writeText(out.value); copy.textContent = "Copied"; } catch { out.focus(); out.select(); } });
  $("[data-edit]").addEventListener("click", () => { result.hidden = true; form.hidden = false; el.name.focus(); });
}
})();
