// CSS-Redesign-Vorschlag – Verhalten: Sticky-Header, Mega-Menü, mobiles Menü, Einblenden, Änderungs-Hinweise.
document.documentElement.classList.add("js");

// Sticky-Header schrumpft beim Scrollen
const header = document.querySelector("[data-header]");
// Hysterese: erst ab 120 px verkleinern, erst unter 20 px wieder vergrössern – kein Flackern beim Hochscrollen
const onScroll = () => {
  const y = window.scrollY;
  if (y > 120) header.classList.add("is-small");
  else if (y < 20) header.classList.remove("is-small");
};
onScroll();
window.addEventListener("scroll", onScroll, { passive: true });

// Mega-Menü (D4): Klick oder Tastatur öffnet, Esc und Klick ausserhalb schliessen
const mmButtons = [...document.querySelectorAll("[data-mm]")];
const desktop = window.matchMedia("(min-width: 901px)");
function closeAll(except) {
  mmButtons.forEach((b) => {
    if (b === except) return;
    b.setAttribute("aria-expanded", "false");
    document.getElementById(b.getAttribute("aria-controls")).hidden = true;
  });
}
function toggle(btn, force) {
  const open = force ?? btn.getAttribute("aria-expanded") !== "true";
  closeAll(btn);
  btn.setAttribute("aria-expanded", String(open));
  document.getElementById(btn.getAttribute("aria-controls")).hidden = !open;
}
mmButtons.forEach((btn) => {
  btn.addEventListener("click", () => toggle(btn));
  let t;
  const item = btn.closest(".nav__item");
  item.addEventListener("mouseenter", () => { if (!desktop.matches) return; clearTimeout(t); t = setTimeout(() => toggle(btn, true), 120); });
  item.addEventListener("mouseleave", () => { if (!desktop.matches) return; clearTimeout(t); t = setTimeout(() => toggle(btn, false), 200); });
});
document.addEventListener("keydown", (e) => {
  if (e.key !== "Escape") return;
  const open = mmButtons.find((b) => b.getAttribute("aria-expanded") === "true");
  if (open) { toggle(open, false); open.focus(); }
  if (nav.classList.contains("is-open")) setBurger(false);
});
document.addEventListener("click", (e) => { if (desktop.matches && !e.target.closest(".nav")) closeAll(); });

// Mobiles Menü
const nav = document.querySelector("[data-nav]");
const burger = document.querySelector("[data-burger]");
function setBurger(open) {
  nav.classList.toggle("is-open", open);
  burger.setAttribute("aria-expanded", String(open));
  burger.querySelector("use").setAttribute("href", open ? "#i-close" : "#i-menu");
  document.body.style.overflow = open ? "hidden" : "";
}
burger.addEventListener("click", () => setBurger(!nav.classList.contains("is-open")));
desktop.addEventListener("change", () => { setBurger(false); closeAll(); });

// Einblenden und leicht steigen (280 ms)
const io = new IntersectionObserver((entries) => {
  entries.forEach((en) => { if (en.isIntersecting) { en.target.classList.add("is-in"); io.unobserve(en.target); } });
}, { rootMargin: "0px 0px -8% 0px" });
document.querySelectorAll(".reveal").forEach((el, i) => {
  el.style.transitionDelay = `${(i % 4) * 40}ms`;
  io.observe(el);
});

// Änderungs-Hinweise (D1–D6, 7, 8)
document.querySelectorAll("[data-note]").forEach((el) => {
  const pin = document.createElement("span");
  pin.className = "note-pin";
  pin.setAttribute("aria-hidden", "true");
  pin.innerHTML = `<b>${el.dataset.note}</b><span>${el.dataset.noteText}</span>`;
  el.prepend(pin);
});
const notesBtn = document.querySelector("[data-notes-toggle]");
if (notesBtn) notesBtn.addEventListener("click", () => {
  const on = document.body.classList.toggle("show-notes");
  notesBtn.setAttribute("aria-pressed", String(on));
  notesBtn.textContent = on ? "Änderungen ausblenden" : "Änderungen zeigen";
});

// Hero-Bild wählen (nur Prototyp): Bilder von css.ch und eigene Aufnahmen
const HERO = [
  { src: "https://cssversicherung.scene7.com/is/image/csskrankenversicherung/active365-keyvisual-2023:image-2-1?wid=1600&fit=constrain,0&resMode=sharp2&noC=2078619567", alt: "Eine Frau hält ein Handy und betrachtet die active365-App.", focus: "30% 40%" },
  { src: "https://cssversicherung.scene7.com/is/image/csskrankenversicherung/css-hauptsitz-luzern-eingang-mitarbeitende-draussen-team-laufen-lf243841?wid=1600&fit=constrain,0&resMode=sharp2", alt: "Mitarbeitende gehen vor dem Eingang des CSS-Hauptsitzes in Luzern.", focus: "30% 55%" },
  { src: "img/hero/fassade-logo.jpg", alt: "CSS-Logo an der Fassade eines Gebäudes.", focus: "50% 40%", anchor: [0.531, 0.427] },
  { src: "img/hero/bild-3.avif", alt: "CSS-Logo auf einem modernen Glasgebäude.", focus: "50% 8%" },
  { src: "img/hero/gewerbegebaeude.webp", alt: "Gebäude mit dem Schriftzug CSS Versicherung, davor ein Velofahrer.", focus: "35% 50%" },
];
const heroImg = document.querySelector("[data-hero-img]");
const pickBtns = [...document.querySelectorAll("[data-hero]")];
// Bild mit Ankerpunkt (z. B. Logo): Anker liegt mittig zwischen linkem Bildrand und Kachel, vertikal in der Mitte
let current = HERO[1];
function layoutHero() {
  const media = heroImg.parentElement, tile = document.querySelector(".hero__tile");
  const a = current && current.anchor;
  if (!a || !heroImg.naturalWidth) { heroImg.classList.remove("is-anchored"); heroImg.removeAttribute("style"); if (current) heroImg.style.setProperty("--focus", current.focus); return; }
  const m = media.getBoundingClientRect(), t = tile.getBoundingClientRect();
  const tileBeside = getComputedStyle(tile).position === "absolute";
  const tx = tileBeside ? (t.left - m.left) / 2 : m.width / 2, ty = m.height / 2;
  const ratio = heroImg.naturalWidth / heroImg.naturalHeight;
  let W = Math.max(m.width, tx / a[0], (m.width - tx) / (1 - a[0]));
  W = Math.max(W, (ty / a[1]) * ratio, ((m.height - ty) / (1 - a[1])) * ratio);
  const H = W / ratio;
  heroImg.classList.add("is-anchored");
  Object.assign(heroImg.style, { width: W + "px", height: H + "px", left: tx - a[0] * W + "px", top: ty - a[1] * H + "px" });
}
heroImg && heroImg.addEventListener("load", layoutHero);
window.addEventListener("resize", layoutHero);
function setHero(i, animate = true) {
  const h = HERO[i]; if (!h || !heroImg) return;
  pickBtns.forEach((b) => b.setAttribute("aria-pressed", String(+b.dataset.hero === i)));
  const apply = () => { current = h; heroImg.src = h.src; heroImg.alt = h.alt; heroImg.style.setProperty("--focus", h.focus); layoutHero(); heroImg.classList.remove("is-swapping"); };
  if (!animate) return apply();
  heroImg.classList.add("is-swapping");
  setTimeout(apply, 200);
  try { localStorage.setItem("css-hero", i); } catch (e) {}
}
pickBtns.forEach((b) => b.addEventListener("click", () => setHero(+b.dataset.hero)));
layoutHero();

// Logo-Animation beim Klick wiederholen
const logoEl = document.querySelector("[data-logo]");
if (logoEl && logoEl.classList.contains("is-drawing")) {
  logoEl.addEventListener("click", () => {
    logoEl.classList.remove("is-drawing");
    void logoEl.offsetWidth; // Neustart erzwingen
    logoEl.classList.add("is-drawing");
  });
}

// Suche: Hover auf die Lupe öffnet das Feld nach links; bleibt offen, solange es Fokus oder Text hat
const search = document.querySelector("[data-search]");
if (search) {
  const sInput = search.querySelector("input"), sBtn = search.querySelector("[data-search-btn]"), sPop = search.querySelector(".search__pop");
  const hover = window.matchMedia("(hover: hover) and (min-width: 901px)");
  let closeT;
  const setOpen = (open) => {
    search.classList.toggle("is-open", open);
    sBtn.setAttribute("aria-expanded", String(open));
    sInput.tabIndex = open ? 0 : -1;
    if (!open) sPop.hidden = true;
  };
  const keepOpen = () => search.contains(document.activeElement) || sInput.value.trim() !== "";
  search.addEventListener("mouseenter", () => { if (!hover.matches) return; clearTimeout(closeT); setOpen(true); });
  search.addEventListener("mouseleave", () => { if (!hover.matches) return; closeT = setTimeout(() => { if (!keepOpen()) setOpen(false); }, 250); });
  sBtn.addEventListener("click", () => {
    if (!search.classList.contains("is-open")) setOpen(true);
    sInput.focus();
  });
  sInput.addEventListener("focus", () => { setOpen(true); sPop.hidden = false; });
  search.addEventListener("focusout", () => setTimeout(() => { if (!search.contains(document.activeElement)) { sPop.hidden = true; if (!sInput.value.trim()) setOpen(false); } }, 0));
  search.addEventListener("keydown", (e) => { if (e.key === "Escape") { sInput.value = ""; setOpen(false); sBtn.focus(); e.stopPropagation(); } });
  // Prototyp: css.ch zeigt Suchergebnisse in einem Overlay ohne eigene URL – Absenden bleibt hier ohne Wirkung
  search.querySelector("[data-search-form]").addEventListener("submit", (e) => e.preventDefault());
}

// Handy in 3D (active365-Kachel): Knopf holt es heraus, nochmals drücken versteckt es. Three.js lädt erst beim ersten Klick.
const phoneBtn = document.querySelector("[data-phone-btn]"), phoneHost = document.querySelector("[data-phone3d]"), phoneStage = document.querySelector("[data-phone-stage]");
const hasGL = (() => { try { const c = document.createElement("canvas"); return !!(c.getContext("webgl2") || c.getContext("webgl")); } catch (e) { return false; } })();
if (phoneBtn && phoneHost && hasGL) {
  phoneBtn.hidden = false;
  let phone = null, loading = null;
  phoneBtn.addEventListener("click", async () => {
    const open = phoneBtn.getAttribute("aria-pressed") !== "true";
    phoneBtn.setAttribute("aria-pressed", String(open));
    phoneBtn.setAttribute("aria-label", open ? "Handy ausblenden" : "Handy in 3D zeigen");
    if (!phone) { loading = loading || import("./phone3d.js").then((m) => (phone = m.createPhone(phoneHost, phoneStage, phoneBtn))); await loading; }
    const tile = phoneBtn.closest(".hero__tile");
    if (phoneBtn.getAttribute("aria-pressed") === "true") { tile.classList.add("has-phone"); phone.show(); }
    else phone.hide(() => { phoneHost.hidden = true; phoneStage.hidden = true; tile.classList.remove("has-phone"); });
  });
}
