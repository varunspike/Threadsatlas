// Client behaviour for the redesign prototypes: header popovers, menu sheet,
// search palette, display settings, page transitions, smooth scroll and
// scroll-driven reveals. Everything that moves is skipped under reduced motion.
import Lenis from "lenis";

const d = document.documentElement;
const design = d.dataset.design;
const still = d.classList.contains("rd-still");
const fine = matchMedia("(pointer: fine)").matches;
const $ = (s, r = document) => r.querySelector(s);
const $$ = (s, r = document) => [...r.querySelectorAll(s)];

/* ---------- popovers (Tools, Display) ---------- */
const pops = $$("[data-pop]");
function closePops(except) {
  pops.forEach((p) => {
    if (p === except) return;
    $("[data-pop-panel]", p).hidden = true;
    $("[data-pop-btn]", p).setAttribute("aria-expanded", "false");
  });
}
pops.forEach((p) => {
  const btn = $("[data-pop-btn]", p);
  const panel = $("[data-pop-panel]", p);
  btn.addEventListener("click", () => {
    const open = panel.hidden;
    closePops(p);
    panel.hidden = !open;
    btn.setAttribute("aria-expanded", String(open));
  });
});
document.addEventListener("click", (e) => { if (!e.target.closest("[data-pop]")) closePops(); });
addEventListener("keydown", (e) => {
  if (e.key === "Escape") {
    const open = pops.find((p) => !$("[data-pop-panel]", p).hidden);
    if (open) { closePops(); $("[data-pop-btn]", open).focus(); }
    if (!sheet.hidden) toggleSheet(false);
  }
});

/* ---------- display: text size + theme (same storage keys as the live site) ---------- */
const mq = matchMedia("(prefers-color-scheme: dark)");
function syncDisplay() {
  const ts = d.dataset.textsize ?? "0";
  $$("[data-ts]").forEach((b) => b.setAttribute("aria-pressed", String(b.dataset.ts === ts)));
  let th = "system";
  try { th = localStorage.getItem("ta-theme") ?? (design === "a" ? "dark" : "system"); } catch {}
  $$("[data-th]").forEach((b) => b.setAttribute("aria-pressed", String(b.dataset.th === th)));
}
$$("[data-ts]").forEach((b) => b.addEventListener("click", () => {
  const v = b.dataset.ts;
  if (v === "0") delete d.dataset.textsize; else d.dataset.textsize = v;
  try { localStorage.setItem("ta-textsize", v); } catch {}
  syncDisplay();
}));
$$("[data-th]").forEach((b) => b.addEventListener("click", () => {
  const v = b.dataset.th;
  // "system" is stored too, so a design that starts dark (A) can still follow the system
  if (v === "system") { delete d.dataset.theme; try { localStorage.setItem("ta-theme", "system"); } catch {} }
  else { d.dataset.theme = v; try { localStorage.setItem("ta-theme", v); } catch {} }
  syncDisplay();
}));
mq.addEventListener("change", syncDisplay);
syncDisplay();

/* ---------- phone menu sheet ---------- */
const sheet = $("[data-sheet]");
const menuBtn = $("[data-menu-open]");
function toggleSheet(on) {
  head.classList.remove("is-hidden");
  d.style.setProperty("--rd-head-b", `${head.getBoundingClientRect().height}px`);
  sheet.hidden = !on;
  menuBtn.setAttribute("aria-expanded", String(on));
  d.classList.toggle("rd-sheet-open", on);
  if (on) $("a", sheet)?.focus();
}
menuBtn.addEventListener("click", () => toggleSheet(sheet.hidden));
$$("[data-menu-toggle]").forEach((b) => b.addEventListener("click", () => toggleSheet(sheet.hidden)));

/* ---------- search palette ---------- */
const pal = $("[data-palette]");
const q = $("[data-pal-q]");
const list = $("[data-pal-list]");
const status = $("[data-pal-status]");
const data = JSON.parse($("#rd-index").textContent);
const norm = (s) => s.toLowerCase().replace(/[″"”]/g, "").replace(/\s+/g, " ").trim();
let sel = 0;
function renderPal() {
  const v = norm(q.value);
  list.replaceChildren();
  sel = 0;
  if (!v) { status.textContent = "Type a name, a size or a standard number."; return; }
  const hits = data.filter((e) => v.split(" ").every((t) => e.k.includes(t)));
  status.textContent = hits.length
    ? `${hits.length} ${hits.length === 1 ? "thread matches" : "threads match"}`
    : "No thread matches. Try a size without units, like 1/2 or M12, or a standard number.";
  hits.forEach((h, i) => {
    const li = document.createElement("li");
    const a = document.createElement("a");
    a.href = h.h;
    a.innerHTML = `<span class="result-name"></span><span class="result-family"></span>`;
    a.firstChild.textContent = h.n;
    a.lastChild.textContent = h.f;
    if (i === 0) a.setAttribute("aria-current", "true");
    li.append(a);
    list.append(li);
  });
}
function openPal() {
  closePops();
  pal.showModal();
  q.select();
  renderPal();
}
$$("[data-search-open]").forEach((b) => b.addEventListener("click", openPal));
$("[data-pal-close]").addEventListener("click", () => pal.close());
pal.addEventListener("click", (e) => { if (e.target === pal) pal.close(); });
q.addEventListener("input", renderPal);
q.addEventListener("keydown", (e) => {
  const links = $$("a", list);
  if (e.key === "ArrowDown" || e.key === "ArrowUp") {
    e.preventDefault();
    if (!links.length) return;
    links[sel]?.removeAttribute("aria-current");
    sel = (sel + (e.key === "ArrowDown" ? 1 : -1) + links.length) % links.length;
    links[sel].setAttribute("aria-current", "true");
    links[sel].scrollIntoView({ block: "nearest" });
  }
  if (e.key === "Enter" && links[sel]) location.href = links[sel].href;
});
addEventListener("keydown", (e) => {
  const typing = e.target.closest?.("input, textarea, select, [contenteditable]");
  if (!typing && (e.key === "/" || ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k"))) {
    e.preventDefault();
    openPal();
  }
});

/* ---------- header: hide on scroll down, show on scroll up ---------- */
const head = $("[data-head]");
let lastY = scrollY;
function onScrollHead() {
  const y = scrollY;
  head.classList.toggle("is-scrolled", y > 8);
  if (!d.classList.contains("rd-sheet-open")) head.classList.toggle("is-hidden", y > lastY && y > 240 && !head.contains(document.activeElement));
  lastY = y;
  d.style.setProperty("--rd-head-b", `${Math.max(0, head.getBoundingClientRect().bottom)}px`);
  d.style.setProperty("--scroll", String(Math.min(1, y / Math.max(1, document.body.scrollHeight - innerHeight))));
}
addEventListener("scroll", onScrollHead, { passive: true });
addEventListener("resize", onScrollHead);
onScrollHead();

/* ---------- words: split for staggered reveals and scroll-lit text ---------- */
$$("[data-split]").forEach((el) => {
  let i = 0;
  const walk = (node) => {
    [...node.childNodes].forEach((n) => {
      if (n.nodeType === 3) {
        const frag = document.createDocumentFragment();
        n.textContent.split(/(\s+)/).forEach((w) => {
          if (!w) return;
          if (/^\s+$/.test(w)) { frag.append(" "); return; }
          const o = document.createElement("span");
          o.className = "w";
          const inner = document.createElement("span");
          inner.textContent = w;
          inner.style.setProperty("--i", String(i++));
          o.append(inner);
          frag.append(o);
        });
        n.replaceWith(frag);
      } else if (n.nodeType === 1) walk(n);
    });
  };
  walk(el);
  el.style.setProperty("--n", String(i));
});

/* ---------- reveal on scroll ---------- */
const io = new IntersectionObserver((entries) => entries.forEach((en) => {
  if (en.isIntersecting) { en.target.classList.add("is-in"); io.unobserve(en.target); }
}), { rootMargin: "0px 0px -12% 0px" });
$$("[data-reveal]").forEach((el) => (still ? el.classList.add("is-in") : io.observe(el)));

/* ---------- scroll-lit words (primero-style) ---------- */
const lit = $$("[data-lit]");
function onLit() {
  lit.forEach((el) => {
    const r = el.getBoundingClientRect();
    const p = still ? 1 : Math.min(1, Math.max(0, (innerHeight * 0.85 - r.top) / (r.height + innerHeight * 0.35)));
    const words = el.querySelectorAll(".w");
    const on = Math.round(p * words.length);
    words.forEach((w, i) => w.classList.toggle("on", i < on));
  });
}
if (lit.length) { addEventListener("scroll", onLit, { passive: true }); onLit(); }

/* ---------- scroll progress for pinned and parallax sections ---------- */
const prog = $$("[data-progress]");
function onProg() {
  prog.forEach((el) => {
    const r = el.getBoundingClientRect();
    const span = Math.max(1, r.height - innerHeight);
    const p = Math.min(1, Math.max(0, -r.top / span));
    el.style.setProperty("--p", p.toFixed(4));
    const steps = +el.dataset.steps || 0;
    if (steps) {
      const k = Math.min(steps - 1, Math.floor(p * steps));
      if (el.dataset.step !== String(k)) {
        el.dataset.step = String(k);
        $$("[data-step-i]", el).forEach((s) => s.classList.toggle("on", +s.dataset.stepI === k));
      }
    }
  });
  $$("[data-parallax]").forEach((el) => {
    const r = el.getBoundingClientRect();
    const c = (r.top + r.height / 2 - innerHeight / 2) / innerHeight;
    el.style.setProperty("--py", c.toFixed(4));
  });
}
if (!still || prog.length) { addEventListener("scroll", onProg, { passive: true }); addEventListener("resize", onProg); onProg(); }

/* ---------- section index: highlight the section in view ---------- */
const toc = $$("[data-toc] a[href^='#']");
if (toc.length) {
  const map = new Map(toc.map((a) => [a.getAttribute("href").slice(1), a]));
  const secs = [...map.keys()].map((id) => document.getElementById(id)).filter(Boolean).map((h) => h.closest("section") ?? h);
  const tio = new IntersectionObserver((entries) => {
    entries.forEach((en) => {
      if (!en.isIntersecting) return;
      const h = en.target.querySelector("[id]") ?? en.target;
      const id = en.target.id && map.has(en.target.id) ? en.target.id : [...map.keys()].find((k) => en.target.querySelector(`#${CSS.escape(k)}`));
      toc.forEach((a) => a.removeAttribute("aria-current"));
      const a = map.get(id);
      if (a) { a.setAttribute("aria-current", "true"); a.scrollIntoView?.({ block: "nearest", inline: "nearest" }); }
    });
  }, { rootMargin: "-35% 0px -60% 0px" });
  secs.forEach((s) => tio.observe(s));
}

/* ---------- smooth scroll (ad.boutique / busybox use Lenis) ---------- */
let lenis = null;
if (!still) {
  lenis = new Lenis({ lerp: design === "b" ? 0.12 : 0.09, anchors: { offset: -90 }, autoRaf: true });
  window.__lenis = lenis;
}

/* ---------- page transitions between pages of the same prototype ---------- */
if (!still) {
  document.addEventListener("click", (e) => {
    const a = e.target.closest("a[href]");
    if (!a || e.defaultPrevented || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || a.target) return;
    const url = new URL(a.href, location.href);
    if (url.origin !== location.origin || url.hash && url.pathname === location.pathname) return;
    e.preventDefault();
    try { sessionStorage.setItem("rd-nav", "1"); } catch {}
    d.classList.add("rd-leave");
    setTimeout(() => (location.href = url.href), design === "b" ? 380 : 560);
  });
  addEventListener("pageshow", (e) => { if (e.persisted) d.classList.remove("rd-leave"); });
  requestAnimationFrame(() => requestAnimationFrame(() => d.classList.add("rd-entered")));
}

/* ---------- custom cursor (desktop only) ---------- */
if (fine && !still && (design === "a" || design === "c")) {
  const cur = document.createElement("div");
  cur.className = "rd-cursor";
  cur.setAttribute("aria-hidden", "true");
  cur.innerHTML = design === "a"
    ? `<span class="rx"></span><span class="ry"></span><span class="rd-cxy"></span><span class="rd-cring"></span>`
    : `<span class="rd-bub"><span class="rd-bub-t"></span></span>`;
  document.body.append(cur);
  const xy = $(".rd-cxy", cur);
  const bubT = $(".rd-bub-t", cur);
  let x = innerWidth / 2, y = innerHeight / 2, tx = x, ty = y;
  addEventListener("pointermove", (e) => {
    tx = e.clientX; ty = e.clientY;
    d.classList.add("rd-has-cursor");
    const t = e.target.closest?.("a, button, [data-cursor]");
    const label = t?.closest("[data-cursor]")?.dataset.cursor;
    cur.classList.toggle("is-link", !!t && !label);
    cur.classList.toggle("is-label", !!label);
    if (bubT && label) bubT.textContent = label;
  }, { passive: true });
  document.addEventListener("pointerleave", () => d.classList.remove("rd-has-cursor"));
  const loop = () => {
    const k = design === "c" ? 0.16 : 0.35;
    x += (tx - x) * k; y += (ty - y) * k;
    cur.style.setProperty("--x", `${x}px`);
    cur.style.setProperty("--y", `${y}px`);
    if (xy) xy.textContent = `x ${String(Math.round(tx)).padStart(4, "0")}  y ${String(Math.round(ty)).padStart(4, "0")}`;
    requestAnimationFrame(loop);
  };
  loop();
}

/* ---------- pointer tilt for hero objects ---------- */
if (fine && !still) {
  $$("[data-tilt]").forEach((el) => {
    addEventListener("pointermove", (e) => {
      const nx = e.clientX / innerWidth - 0.5, ny = e.clientY / innerHeight - 0.5;
      el.style.setProperty("--tx", nx.toFixed(3));
      el.style.setProperty("--ty", ny.toFixed(3));
    }, { passive: true });
  });
}

/* ---------- intro (preloader / curtain), once per session ---------- */
// rd-ready starts the hero entrance: at once, or when the intro opens.
const ready = () => {
  d.classList.add("rd-ready");
  // everything already on screen enters with the hero, not on the first scroll
  $$("[data-reveal]").forEach((el) => {
    if (el.getBoundingClientRect().top < innerHeight) { el.classList.add("is-in"); io.unobserve(el); }
  });
};
if (!d.classList.contains("rd-intro")) requestAnimationFrame(() => requestAnimationFrame(ready));
else lenis?.stop();
export function finishIntro(ms) {
  if (!d.classList.contains("rd-intro")) return;
  setTimeout(() => {
    d.classList.add("rd-intro-out");
    ready();
    try { sessionStorage.setItem("rd-intro-" + design, "1"); } catch {}
    setTimeout(() => { d.classList.remove("rd-intro", "rd-intro-out"); lenis?.start(); }, 1100);
  }, ms);
}
window.__finishIntro = finishIntro;
