/* confiserie.ch – Redesign · Router, Views, Warenkorb. Daten: data.js, pages.js */
(() => {
  const F = window.FACTS, I = window.IMG, PR = window.PRODUCTS, C = window.CATS, PG = window.PAGES;
  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => [...r.querySelectorAll(s)];
  let lang = new URLSearchParams(location.search).get("lang") || localStorage.getItem("cb-lang") || "de";
  if (!["de", "en"].includes(lang)) lang = "de";
  const ui = () => window.UI[lang];
  const pg = (k) => PG[k][lang];
  const L = (o) => (o && typeof o === "object" && !Array.isArray(o) ? (o[lang] ?? o.de) : o);
  const y = () => window.yearsSince();
  const esc = (s) => String(s ?? "").replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
  const chf = (n) => "CHF " + n.toFixed(2);
  const cat = (k) => C.find((c) => c.k === k);
  const prod = (id) => PR.find((p) => p.id === id);

  const ic = {
    arrow: '<svg class="icon" viewBox="0 0 24 24" aria-hidden="true"><path d="M5 12h14M13 6l6 6-6 6"/></svg>',
    ext: '<svg class="icon" viewBox="0 0 24 24" aria-hidden="true"><path d="M14 5h5v5M19 5l-8 8M18 14v5H5V6h5"/></svg>',
    plus: '<svg class="icon" viewBox="0 0 24 24" aria-hidden="true"><path d="M12 5v14M5 12h14"/></svg>',
    minus: '<svg class="icon" viewBox="0 0 24 24" aria-hidden="true"><path d="M5 12h14"/></svg>',
    bag: '<svg class="icon" viewBox="0 0 24 24" aria-hidden="true"><path d="M5 8h14l-1.3 10.2a2 2 0 0 1-2 1.8H8.3a2 2 0 0 1-2-1.8z"/><path d="M9 8V6.5a3 3 0 0 1 6 0V8"/></svg>',
    check: '<svg class="icon" viewBox="0 0 24 24" aria-hidden="true"><path d="m5 12 4.5 4.5L19 7"/></svg>',
    x: '<svg class="icon" viewBox="0 0 24 24" aria-hidden="true"><path d="M6 6l12 12M18 6 6 18"/></svg>',
    chev: '<svg class="icon" viewBox="0 0 24 24" aria-hidden="true"><path d="m6 9 6 6 6-6"/></svg>',
    truck: '<svg class="icon" viewBox="0 0 24 24" aria-hidden="true"><path d="M3 7h11v9H3zM14 10h4l3 3v3h-7"/><circle cx="7" cy="17.5" r="1.8"/><circle cx="17" cy="17.5" r="1.8"/></svg>',
    fb: '<svg class="icon" viewBox="0 0 24 24" aria-hidden="true"><path d="M14 8h3V4h-3a4 4 0 0 0-4 4v2H7v4h3v6h4v-6h3l1-4h-4V8z"/></svg>',
    ig: '<svg class="icon" viewBox="0 0 24 24" aria-hidden="true"><rect x="3.5" y="3.5" width="17" height="17" rx="5"/><circle cx="12" cy="12" r="4"/><path d="M17 7h.01"/></svg>',
    tt: '<svg class="icon" viewBox="0 0 24 24" aria-hidden="true"><path d="M14 4v10.5a3.5 3.5 0 1 1-3.5-3.5M14 4c.5 2.5 2.5 4.5 5 4.5"/></svg>',
    yt: '<svg class="icon" viewBox="0 0 24 24" aria-hidden="true"><rect x="2.5" y="6" width="19" height="12" rx="3.5"/><path d="m10.5 9.5 4 2.5-4 2.5z"/></svg>'
  };

  /* ---------- cart ---------- */
  let cart = JSON.parse(localStorage.getItem("cb-cart") || "{}");
  const saveCart = () => { localStorage.setItem("cb-cart", JSON.stringify(cart)); renderBadge(); };
  const cartItems = () => Object.entries(cart).map(([id, q]) => ({ p: prod(id), q })).filter((x) => x.p);
  const subtotal = () => cartItems().reduce((s, x) => s + x.p.p * x.q, 0);
  const count = () => cartItems().reduce((s, x) => s + x.q, 0);
  function addToCart(id, q = 1) {
    cart[id] = (cart[id] || 0) + q; saveCart();
    const b = $("#cart-count"); b.classList.remove("bump"); void b.offsetWidth; b.classList.add("bump");
    toast(`${prod(id).n} · ${ui().added}`);
  }
  function renderBadge() { const n = count(); const b = $("#cart-count"); b.textContent = n; b.hidden = !n; $("#cart-label").textContent = `${ui().cart} (${n})`; }
  function renderDrawer() {
    const u = ui(), items = cartItems(), sub = subtotal(), left = Math.max(0, F.freeShip - sub);
    $("#drawer").innerHTML = `
      <div class="drawer-head"><h2 id="drawer-title">${esc(u.cart)}</h2><button class="icon-btn" type="button" data-close-cart aria-label="${esc(u.close)}">${ic.x}</button></div>
      <div class="drawer-body">${items.length ? items.map(({ p, q }) => `
        <div class="line-item"><img src="${p.img}" alt="" loading="lazy"><div><b>${esc(p.n)}</b><span class="small muted">${chf(p.p)}</span><br>
          <span class="mini-qty"><button type="button" data-dec="${p.id}" aria-label="−1 ${esc(p.n)}">${ic.minus}</button><span>${q}</span><button type="button" data-inc="${p.id}" aria-label="+1 ${esc(p.n)}">${ic.plus}</button></span></div>
          <b class="price">${chf(p.p * q)}</b></div>`).join("") : `<p class="empty">${esc(u.cartEmpty)}</p>`}</div>
      ${items.length ? `<div class="drawer-foot">
        <div class="ship-meter"><p>${ic.truck.replace('class="icon"', 'class="icon" style="width:16px;height:16px;vertical-align:-3px;margin-right:6px"')}${esc(left ? u.toFree(left.toFixed(2)) : u.freeReached)}</p><div class="ship-bar"><span style="width:${Math.min(100, (sub / F.freeShip) * 100)}%"></span></div></div>
        <div class="totals"><div><span>${esc(u.subtotal)}</span><span>${chf(sub)}</span></div><div><span>${esc(u.shipping)}</span><span>${left ? esc(u.shipFrom) + " " + chf(F.shipFrom) : esc(u.shipFree)}</span></div>
        <div class="grand"><span>${esc(u.total)}</span><span>${chf(sub + (left ? F.shipFrom : 0))}</span></div></div>
        <a class="btn btn-ink" href="https://www.confiserie.ch/de/checkout/cart/" target="_blank" rel="noopener">${esc(u.checkout)} ${ic.arrow}</a>
        <p class="note" style="margin:10px 0 0">${esc(u.checkoutNote)}</p></div>` : ""}`;
  }
  let lastFocus;
  /* ---------- Logo-Animation (WAAPI, nur transform/opacity/clip-path) ---------- */
  const reduceMotion = matchMedia("(prefers-reduced-motion: reduce)");
  let inkAnim;
  /* Das Logo zeichnet sich selbst – als EIN durchgehender, sauberer Federzug, so wie Daniel ihn vorgezeichnet hat:
     vom feinen Haarstrich hinauf, nach links über den oberen Bogen, den linken Ausläufer hinunter, hinter dem
     Schriftzug unten herum in den Ausläufer der Schlaufe, hinauf und um die Schlaufe herum, die Diagonale hinunter,
     hinter dem Schriftzug in den äusseren unteren Bogen, an seinem Ende wieder hinauf, hinter dem Schriftzug herum
     und in den inneren Bogen. Technik: Masken mit Mittellinien (.lg-mk, Reihenfolge data-i), deren stroke-dashoffset
     läuft und das echte Logo freilegt; die Stücke hinter dem Schriftzug (.lg-x) haben je eine eigene Maske, damit sich
     Kreuzungen nicht vorzeitig zeigen. Alle Stücke laufen mit derselben Geschwindigkeit und EINER gemeinsamen
     Beschleunigung. Erst wenn der Zug fertig ist, erscheinen die Buchstaben, die verdeckten Stücke blenden aus –
     am Ende steht das Logo exakt wie im Original. Tempo: 399 Einheiten in 640 × k ms (ganzer Zug ca. 1,2 s). */
  const cubicY = (x1, y1, x2, y2) => (f) => { /* Zeitanteil, zu dem eine cubic-bezier-Kurve den Fortschritt f erreicht */
    let lo = 0, hi = 1;
    for (let n = 0; n < 30; n++) { const t = (lo + hi) / 2, y = 3 * (1 - t) ** 2 * t * y1 + 3 * (1 - t) * t * t * y2 + t ** 3; if (y < f) lo = t; else hi = t; }
    const t = (lo + hi) / 2; return 3 * (1 - t) ** 2 * t * x1 + 3 * (1 - t) * t * t * x2 + t ** 3;
  };
  const cubicX = (x1, y1, x2, y2) => (x) => { /* Fortschritt einer cubic-bezier-Kurve zum Zeitanteil x */
    let lo = 0, hi = 1;
    for (let n = 0; n < 30; n++) { const t = (lo + hi) / 2, v = 3 * (1 - t) ** 2 * t * x1 + 3 * (1 - t) * t * t * x2 + t ** 3; if (v < x) lo = t; else hi = t; }
    const t = (lo + hi) / 2; return 3 * (1 - t) ** 2 * t * y1 + 3 * (1 - t) * t * t * y2 + t ** 3;
  };
  function inkLogo(total = 520, delay = 0) {
    const svg = document.querySelector("#logo"); if (!svg || !svg.animate) return;
    inkAnim?.forEach((x) => x.cancel());
    const swash = $(".lg-swash", svg);
    if (reduceMotion.matches) { inkAnim = [svg.animate([{ opacity: 0.4 }, { opacity: 1 }], { duration: 320, easing: "ease" })]; return; }
    const k = total / 1500, list = [], E = [0.25, 0.1, 0.75, 0.9] /* gleichmässiges Tempo, nur sanft an- und auslaufend */, toTime = cubicY(...E), ease = cubicX(...E);
    const segs = $$(".lg-mk", svg).sort((a, b) => a.dataset.i - b.dataset.i);
    const lens = segs.map((p) => p.getTotalLength()), Lt = lens.reduce((a, b) => a + b, 0);
    const D = 640 * k * Lt / 399; /* zügig: ca. 1,2 s für den ganzen Zug */
    swash.setAttribute("mask", "url(#lg-mask)");
    let s0 = 0;
    segs.forEach((p, i) => {
      const len = lens[i], s1 = s0 + len;
      /* Start knapp hinter dem Pfadanfang (gerade Pinselenden: die Zeichenkante ist immer ein sauberer Schnitt) */
      const o0 = 1 + (getComputedStyle(p).strokeLinecap === "round" ? parseFloat(p.getAttribute("stroke-width")) / 2 + 1 : 0.5) / len;
      const ta = toTime(s0 / Lt), tb = toTime(s1 / Lt), N = 16, kf = [{ offset: 0, strokeDashoffset: o0 }];
      for (let j = 0; j <= N; j++) {
        const t = ta + (tb - ta) * j / N, f = Math.min(1, Math.max(0, (ease(t) * Lt - s0) / len));
        kf.push({ offset: t, strokeDashoffset: o0 * (1 - f) });
      }
      kf.push({ offset: 1, strokeDashoffset: 0 });
      list.push(p.animate(kf, { duration: D, delay, easing: "linear", fill: "backwards" }));
      s0 = s1;
    });
    const tText = delay + D, dText = 420 * k, stag = 40 * k;
    $$(".lg-x", svg).forEach((p) => list.push(p.animate([{ opacity: 1 }, { opacity: 1, offset: D / (D + dText), easing: "ease" }, { opacity: 0 }], { duration: D + dText, delay, easing: "linear", fill: "backwards" })));
    $$(".lg-l", svg).forEach((p, i) => list.push(p.animate(
      [{ opacity: 0, transform: "translateY(5px)" }, { opacity: 1, transform: "none" }],
      { duration: dText, delay: tText + i * stag, easing: "cubic-bezier(0.23, 1, 0.32, 1)", fill: "backwards" })));
    /* Maske nach dem Zeichnen (oder beim Abbruch) wieder abnehmen, damit das fertige Logo unverändert bleibt */
    const done = () => { if (inkAnim === list) swash.setAttribute("mask", "none"); }; /* nur, wenn kein neuer Durchlauf läuft */
    Promise.all(list.slice(0, segs.length).map((a) => a.finished)).then(done, done);
    inkAnim = list;
  }

  /* Intro: beim Laden der Seite und bei der Rückkehr zur Startseite.
     Logo zeichnet sich (2 s), gleichzeitig erscheinen die Menüpunkte nacheinander
     und auf der Startseite die ersten Blöcke. Ein einziger choreografierter Moment. */
  function playIntro(isHome) {
    // Nur abspielen, wenn die Seite sichtbar ist – sonst bleiben Inhalte im ersten Frame (unsichtbar) hängen.
    if (document.visibilityState !== "visible") {
      document.addEventListener("visibilitychange", function once() { if (document.visibilityState === "visible") { document.removeEventListener("visibilitychange", once); playIntro(isHome); } });
      return;
    }
    // Vorherige Intro abbrechen und genau gleich neu starten (sonst beendet der alte Timer die neue zu früh).
    clearTimeout(playIntro.timer);
    playIntro.list?.forEach((x) => x.cancel());
    const list = playIntro.list = [];
    inkLogo(2000, 150);
    if (inkAnim) list.push(...inkAnim);
    // Sicherheitsnetz: nach 5 s ist alles sichtbar, auch wenn eine Animation hängt.
    playIntro.timer = setTimeout(() => list.forEach((x) => { if (x.playState !== "finished") x.finish(); }), 5000);
    const rise = (els, start, step, y = 10, dur = 520) => els.forEach((el, i) => list.push(el.animate(
      reduceMotion.matches ? [{ opacity: 0 }, { opacity: 1 }] : [{ opacity: 0, transform: `translateY(${y}px)` }, { opacity: 1, transform: "none" }],
      { duration: reduceMotion.matches ? 300 : dur, delay: reduceMotion.matches ? 0 : start + i * step, easing: "cubic-bezier(0.23, 1, 0.32, 1)", fill: "backwards" })));
    rise($$(".catnav > ul > li"), 520, 70, -6, 420);
    if (!isHome) return;
    const bg = $(".hero-bg");
    if (bg) list.push(bg.animate(
      reduceMotion.matches ? [{ opacity: 0 }, { opacity: 1 }] : [{ maskPosition: "0 0, 100% 0" }, { maskPosition: "0 0, 0% 0" }],
      { duration: reduceMotion.matches ? 300 : 1900, delay: reduceMotion.matches ? 0 : 150, easing: "cubic-bezier(0.65, 0, 0.35, 1)", fill: "backwards" }));
    rise($$(".hero-copy > *"), 700, 160, 14, 800);
    rise($$(".hero-next"), 1300, 0, -8, 600);
    rise($$(".tagline"), 1250, 0, 6, 600);
    rise($$(".perk-row li"), 1250, 80, 8);
    rise($$(".promos > *"), 1500, 120, 12, 600);
  }
  let lastWasHome = null;

  function openCart() { lastFocus = document.activeElement; renderDrawer(); const d = $("#drawer"); d.hidden = false; requestAnimationFrame(() => { d.classList.add("open"); $("#scrim").classList.add("open"); }); document.body.style.overflow = "hidden"; setTimeout(() => $("[data-close-cart]")?.focus(), 50); }
  function closeCart() { const d = $("#drawer"); d.classList.remove("open"); $("#scrim").classList.remove("open"); document.body.style.overflow = ""; setTimeout(() => { d.hidden = true; }, 350); lastFocus?.focus?.(); }
  let tt; function toast(msg) { const t = $("#toast"); t.textContent = msg; t.classList.add("show"); clearTimeout(tt); tt = setTimeout(() => t.classList.remove("show"), 2200); }

  /* ---------- blocks ---------- */
  const img = (src, alt = "", cls = "photo", eager = false) => src ? `<div class="${cls}"><img src="${src}" alt="${esc(alt)}" ${eager ? 'fetchpriority="high"' : 'loading="lazy"'} decoding="async"></div>` : "";
  const crumbs = (items) => `<ol class="crumbs">${items.map(([h, t]) => `<li>${h ? `<a href="${h}">${esc(t)}</a>` : `<span aria-current="page">${esc(t)}</span>`}</li>`).join("")}</ol>`;
  const home = () => ["#/", lang === "de" ? "Startseite" : "Home"];
  const head = (h1, lead, cr = []) => `<div class="page-head"><div class="wrap">${crumbs([home(), ...cr])}<h1 class="h1">${esc(h1)}</h1>${lead ? `<p class="lead">${esc(lead)}</p>` : ""}</div></div>`;
  const card = (p) => `<li class="card">
      <a class="card-media" href="#/p/${p.id}" tabindex="-1" aria-hidden="true"><img src="${p.img}" alt="" loading="lazy" decoding="async"></a>
      <div class="card-body"><a class="card-name" href="#/p/${p.id}">${esc(p.n)}</a>
      <div class="card-foot"><span class="price">${chf(p.p)}</span><button class="add-btn" type="button" data-add="${p.id}" aria-label="${esc(ui().add)}: ${esc(p.n)}">${ic.bag}<span>${esc(ui().add)}</span></button></div></div></li>`;
  const arrowLink = (href, text, ext = false) => `<a class="link-arrow" href="${href}"${ext ? ' target="_blank" rel="noopener"' : ""}><span>${esc(text)}</span>${ext ? ic.ext : ic.arrow}</a>`;
  const coNav = (active) => `<ul class="co-nav">${window.CO_NAV.map(([k, t]) => `<li><a class="chip" href="#/${k}" ${k === active ? 'aria-current="page" style="background:var(--ink);color:var(--paper);border-color:var(--ink)"' : ""}>${esc(L(t))}</a></li>`).join("")}</ul>`;
  const coFoot = (active) => `<section class="section-sm section-tint"><div class="wrap">${coNav(active)}</div></section>`;

  /* ---------- views ---------- */
  const V = {};

  const meringue = '<svg class="meringue" viewBox="0 0 150 96" aria-hidden="true"><circle cx="30" cy="70" r="34"/><circle cx="74" cy="80" r="30"/><circle cx="112" cy="90" r="24"/><circle cx="50" cy="38" r="20"/></svg>';
  const perkIcons = [ic.truck, '<svg class="icon" viewBox="0 0 24 24" aria-hidden="true"><path d="M4 10h16l-1-5H5zM5 10v10h14V10M9 20v-5h6v5"/></svg>', '<svg class="icon" viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="13" r="7.5"/><path d="M12 9v4l2.5 2M9 3h6"/></svg>', '<svg class="icon" viewBox="0 0 24 24" aria-hidden="true"><rect x="4" y="9" width="16" height="11" rx="1"/><path d="M3 9h18M12 9v11M12 9c-2-4-6-4-6-1s6 1 6 1 6 2 6-1-4-3-6 1"/></svg>'];
  const stTitle = (h, p = "", link = "") => `<div class="st-center"><h2 class="h2">${esc(h)}</h2>${p ? `<p class="muted">${esc(p)}</p>` : ""}${link}</div>`;

  V.home = () => {
    const c = pg("home"), u = ui();
    const best = PR.filter((p) => p.best).slice(0, 8);
    const promo = lang === "de"
      ? [["Samichlaus-Geschenke", "Schoggi-Samichläuse, Wichtel und Grittibänz – jetzt in allen Fachgeschäften und online.", "Zu den Samichlaus-Geschenken", "https://www.confiserie.ch/de/saison/weihnachten/samichlaus-geschenke", true],
         ["Kundengeschenke mit Ihrem Logo", "Logo-Pralinés, Logo-Torten und personalisierte Schutzengeli® – ab 50 Stück.", "Zu den Kundengeschenken", "#/k/b2b", false]]
      : [["St Nicholas gifts", "Chocolate St Nicholas figures, elves and Grittibänz – now in all our shops and online.", "See St Nicholas gifts", "https://www.confiserie.ch/de/saison/weihnachten/samichlaus-geschenke", true],
         ["Corporate gifts with your logo", "Logo pralines, logo cakes and personalised Schutzengeli® – from 50 pieces.", "See corporate gifts", "#/k/b2b", false]];
    const giftIco = '<svg class="icon" viewBox="0 0 24 24" aria-hidden="true"><path d="M12 3.5 14 8l5 .5-3.8 3.3 1.2 4.9L12 14l-4.4 2.7 1.2-4.9L5 8.5 10 8z"/></svg>';
    const boxIco = '<svg class="icon" viewBox="0 0 24 24" aria-hidden="true"><rect x="3.5" y="8" width="17" height="12" rx="1"/><path d="M3.5 12h17M9 8V5.5a3 3 0 0 1 6 0V8"/></svg>';
    return `
    <section class="hero-full" aria-labelledby="hero-h">
      <img class="hero-bg" src="img/hero-verkauf-v2.webp" alt="${lang === "de" ? "Verkäuferin in Bachmann-Uniform überreicht lächelnd eine Geschenkschachtel" : "Shop assistant in Bachmann uniform smiling as she hands over a gift box"}" fetchpriority="high">
      <div class="wrap hero-inner"><div class="hero-copy"><h1 class="h1" id="hero-h">${esc(c.h1)}</h1><p>${esc(c.lead(F))}</p>
        <div class="cta-row"><a class="btn btn-ink" href="#/k/schokolade">${esc(c.cta1)}</a><a class="btn btn-line" href="#/k/torten">${esc(c.cta2)}</a></div></div></div>
      <button class="icon-btn ring hero-next" type="button" data-scroll="#home-next">${ic.chev}<span class="sr-only">${lang === "de" ? "Weiter nach unten" : "Scroll down"}</span></button>
    </section>

    <div class="wrap" id="home-next" tabindex="-1"><p class="tagline">${lang === "de" ? "Handgemacht in Luzern · seit 1897" : "Handmade in Lucerne · since 1897"}</p></div>

    <section class="wrap tri tri-edit" aria-label="${lang === "de" ? "Aus unserer Backstube" : "From our bakery"}">
      ${img(I.pinsel, lang === "de" ? "Konditorin verziert Pralinés mit dem Pinsel" : "Confectioner finishing pralines with a brush", "photo")}
      <div class="tri-panel"><h2 class="h1">${lang === "de" ? "Torten nach Wunsch" : "Cakes made to order"}</h2><p>${lang === "de" ? `Jedes Wochenende fertigen wir über ${F.wishCakes} Wunschtorten – für 4 bis 1000 Personen.` : `Every weekend we make over ${F.wishCakes} custom cakes – for 4 to 1,000 people.`}</p>
        <div class="cta-row"><a class="btn btn-ink" href="#/k/torten">${lang === "de" ? "Torten entdecken" : "Discover cakes"}</a></div></div>
      ${img(I.erdbeer, lang === "de" ? "Konditorin garniert Erdbeertörtli" : "Confectioner finishing strawberry tartlets", "photo")}
    </section>

    <div class="wrap"><ul class="perk-row">${u.perks(F).map(([t, d], i) => `<li><span class="perk-ico">${perkIcons[i]}</span><span><b>${esc(t)}</b><span>${esc(d)}</span></span></li>`).join("")}</ul></div>

    <section class="section-sm" style="padding-top:0"><div class="wrap promos">
      ${promo.map(([t, d, l, h, ext], i) => `<a class="promo ${i ? "promo-ink" : "promo-pink"}" href="${h}"${ext ? ' target="_blank" rel="noopener"' : ""}>${meringue}<span class="promo-art" aria-hidden="true">${i ? boxIco : giftIco}</span><h3>${esc(t)}</h3><p>${esc(d)}</p><span class="link-arrow"><span>${esc(l)}</span>${ext ? ic.ext : ic.arrow}</span></a>`).join("")}
    </div></section>

    <section class="section"><div class="wrap">
      ${stTitle(c.catsT)}
      <ul class="cats">${C.map((k) => `<li class="cat"><a href="#/k/${k.k}">${img(I[k.img], "")}<b>${esc(k[lang].t)}</b><span>${esc(k[lang].s)}</span></a></li>`).join("")}</ul>
    </div></section>

    <section class="section section-tint"><div class="wrap">
      ${stTitle(u.bestT, "", arrowLink("#/k/schokolade", L({ de: "Alle Schokoladen", en: "All chocolate" })))}
      <ul class="products">${best.map(card).join("")}</ul>
    </div></section>

    <section class="section"><div class="wrap">
      ${stTitle(c.lucerneT, c.lucerneP)}
      <ul class="lucerne">${c.lucerne.map(([t, d, id]) => { const p = prod(id); return `<li><a class="card-media" href="#/p/${id}" tabindex="-1" aria-hidden="true"><img src="${p.img}" alt="" loading="lazy"></a><h3>${esc(t)}</h3><p class="muted" style="margin:0">${esc(d)}</p><div class="card-foot"><span class="price">${chf(p.p)}</span><button class="add-btn" type="button" data-add="${id}" aria-label="${esc(u.add)}: ${esc(p.n)}">${ic.bag}<span>${esc(u.add)}</span></button></div></li>`; }).join("")}</ul>
      <p style="text-align:center;margin-top:32px">${arrowLink("#/einzigartigkeiten", L({ de: "Alle Einzigartigkeiten", en: "All specialities" }))}</p>
    </div></section>

    <section class="section-sm" style="padding-top:0"><div class="wrap tiles">
      <a class="tile" href="#/ueber-uns"><img src="${I.brothers}" alt="${lang === "de" ? "Matthias und Raphael Bachmann in Konditorjacke und rosa Mütze" : "Matthias and Raphael Bachmann in chef's jackets and pink hats"}" loading="lazy"><span class="tile-label"><b>${esc(c.bakeryT)}</b><span>${esc(c.bakery(F)[1])}</span></span></a>
      <a class="tile" href="#/erlebnisse"><img src="${I.konditorei}" alt="${lang === "de" ? "Konditorin bei der Arbeit in der Backstube" : "Confectioner at work in the bakery"}" loading="lazy"><span class="tile-label"><b>${esc(c.expT)}</b><span>${esc(c.exp.map((x) => x[0]).join(" · "))}</span></span></a>
    </div></section>

    <section class="section section-tint"><div class="wrap band">
      <div><h2 class="h2" style="font-family:var(--font-display);font-style:italic">${esc(c.angelT)}</h2><p class="lead" style="margin-top:16px">${esc(c.angelP)}</p><div class="cta-row"><a class="btn btn-ink" href="#/p/schutzengeli-16er">${esc(c.angelL)} ${ic.arrow}</a>${arrowLink("#/stiftung", L({ de: "Zur Bachmann-Stiftung", en: "Bachmann Foundation" }))}</div></div>
      ${img(I.sSchutzengeli, "Schutzengeli® 16er")}
    </div></section>

    <section class="section"><div class="wrap">
      ${stTitle(u.newsT)}
      <ul class="news">${c.news.map(([t, d, im]) => `<li>${img(I[im], "")}<h3>${esc(t)}</h3><p class="muted">${esc(d)}</p>${arrowLink("https://www.confiserie.ch/aktuelles/", u.read, true)}</li>`).join("")}</ul>
    </div></section>

    <section class="section-sm section-tint"><div class="wrap split" style="align-items:start">
      <div><h2 class="h3">${esc(c.cardT)}</h2><p class="muted" style="margin-top:8px">${esc(c.cardP)}</p>${arrowLink("#/kundenkarte", c.cardL)}</div>
      <div><h2 class="h3">${esc(u.newsletterT)}</h2><p class="muted" style="margin-top:8px">${esc(u.newsletterP)}</p>
        <form class="nl-form" action="https://www.confiserie.ch/bachmann/kontakt/newsletter" target="_blank"><label class="sr-only" for="nl">${esc(u.emailLbl)}</label><input id="nl" type="email" placeholder="${esc(u.emailLbl)}" autocomplete="email"><button class="btn btn-ink" type="submit">${esc(u.subscribe)}</button></form>
        <p class="note">${esc(u.nlNote)}</p></div>
    </div></section>`;
  };


  V.cat = (k) => {
    const c = cat(k); if (!c) return V.nf();
    const t = c[lang], items = PR.filter((p) => p.cat === k);
    return `${head(t.t, t.s, [["", t.t]])}
    <section class="section-sm"><div class="wrap">
      <ul class="subs" style="margin-top:0">${c.subs.map(([n, path]) => `<li><a class="chip" href="https://www.confiserie.ch/de/${path}" target="_blank" rel="noopener">${esc(n)} ${ic.ext}</a></li>`).join("")}</ul>
    </div></section>
    <section class="section" style="padding-top:0"><div class="wrap">
      <ul class="products">${items.map(card).join("")}</ul>
      <div class="section-title" style="margin:48px 0 0"><p class="note" style="margin:0">${esc(ui().onlyHere)}</p>${arrowLink(c.shop, ui().allInShop(t.t), true)}</div>
    </div></section>
    <section class="section section-tint"><div class="wrap band">
      <div>${c.quote ? `<p class="quote-text">«${esc(L(c.quote))}»</p>` : ""}<p class="lead" style="margin-top:16px">${esc(t.story)}</p>
      ${c.catalogue ? `<a class="btn btn-ink" href="${c.catalogue}" target="_blank" rel="noopener">${lang === "de" ? "Katalog Kundengeschenke (PDF)" : "Corporate gifts catalogue (PDF)"} ${ic.ext}</a>` : ""}</div>
      ${img(I[c.img], "")}
    </div></section>`;
  };

  V.product = (id) => {
    const p = prod(id); if (!p) return V.nf();
    const c = cat(p.cat), u = ui(), full = p.full ? PG.product16 : null;
    const related = PR.filter((x) => x.cat === p.cat && x.id !== p.id).slice(0, 4);
    return `<div class="page-head" style="padding:24px 0"><div class="wrap">${crumbs([home(), ["#/k/" + c.k, c[lang].t], ["", p.n]])}</div></div>
    <section class="section-sm"><div class="wrap pdp">
      <div class="pdp-media"><img src="${p.img}" alt="${esc(p.n)}" fetchpriority="high"></div>
      <div>
        <h1>${esc(p.n)}</h1>
        <p class="price-lg" style="margin:0">${chf(p.p)}</p><p class="small muted">${esc(u.vat(F.vat))}</p>
        ${p.d ? `<p class="lead">${esc(L(p.d))}</p>` : ""}
        <div class="buy"><div class="qty"><button type="button" data-q="-1" aria-label="−1">${ic.minus}</button><input id="qty" type="number" min="1" max="99" value="1" aria-label="${esc(u.qty)}"><button type="button" data-q="1" aria-label="+1">${ic.plus}</button></div>
          <button class="btn btn-ink" type="button" data-add-qty="${p.id}">${ic.bag} ${esc(u.add)}</button></div>
        ${full ? `<dl class="facts-list">${full[lang].facts.map(([t, d]) => `<div><dt>${esc(t)}</dt><dd>${esc(d)}</dd></div>`).join("")}</dl>` : ""}
        <div class="acc">
          ${full ? `<details open><summary>${esc(u.descr)}${ic.plus}</summary><div class="acc-body">${full[lang].long.map((x) => `<p>${esc(x)}</p>`).join("")}</div></details>
          <details><summary>${esc(u.nutrition)}${ic.plus}</summary><div class="acc-body"><table class="nutri">${full.nutrition.map(([a, b]) => `<tr><td>${esc(a)}</td><td>${esc(b)}</td></tr>`).join("")}</table></div></details>
          <details><summary>${esc(u.ingredients)}${ic.plus}</summary><div class="acc-body" lang="de"><p class="small">${esc(full.ingredients)}</p></div></details>` : ""}
          <details ${full ? "" : "open"}><summary>${esc(u.ship)}${ic.plus}</summary><div class="acc-body"><p>${esc(u.shipText(F))}</p><p class="small muted">${esc(u.shipMethods)}</p></div></details>
        </div>
        ${arrowLink("https://www.confiserie.ch/de/" + p.id, u.moreShop, true)}
      </div>
    </div></section>
    ${related.length ? `<section class="section section-tint"><div class="wrap"><div class="section-title"><h2 class="h2">${esc(c[lang].t)}</h2>${arrowLink("#/k/" + c.k, u.allProducts)}</div><ul class="products">${related.map(card).join("")}</ul></div></section>` : ""}`;
  };

  V.search = (params) => {
    const q = (params.get("q") || "").trim(), u = ui();
    const words = q.toLowerCase().split(/\s+/).filter(Boolean);
    const res = PR.filter((p) => { const hay = (p.n + " " + (p.d ? L(p.d) : "") + " " + cat(p.cat)[lang].t).toLowerCase(); return words.every((w) => hay.includes(w)); });
    return `${head(u.resultsFor(q, res.length), "")}
    <section class="section"><div class="wrap">${res.length ? `<ul class="products">${res.map(card).join("")}</ul>` : `<p class="lead">${esc(u.noResults)}</p>`}
    <p class="note" style="margin-top:32px">${esc(u.onlyHere)}</p>${arrowLink("https://www.confiserie.ch/de/catalogsearch/result/?q=" + encodeURIComponent(q), lang === "de" ? "Im ganzen Onlineshop suchen" : "Search the whole online shop", true)}</div></section>`;
  };

  const coHead = (k, lead) => { const c = pg(k); return head(c.h1, typeof lead === "string" ? lead : c.lead, [["#/ueber-uns", ui().company], ["", c.t]]); };

  V["ueber-uns"] = () => {
    const c = pg("ueber-uns");
    return `${head(c.h1, c.lead(F, y()), [["", ui().company], ["", c.t]])}
    <section class="section"><div class="wrap split"><div><h2 class="h2">${esc(c.bakeryT)}</h2>${c.bakery(F).map((p) => `<p style="margin-top:16px">${esc(p)}</p>`).join("")}</div>${img(I.konditorei, "")}</div></section>
    <section class="section section-tint"><div class="wrap"><div class="section-title"><h2 class="h2">${esc(c.figuresT)}</h2></div>
      <dl class="figures">${c.figures(F).map(([n, t]) => `<div><dt>${esc(n)}</dt><dd>${esc(t)}</dd></div>`).join("")}</dl></div></section>
    <section class="section"><div class="wrap"><div class="section-title"><div><h2 class="h2">${esc(c.promiseT)}</h2><p class="muted measure">${esc(c.promiseP)}</p></div></div>
      <dl class="promise">${c.promise.map(([t, d]) => `<div><dt>${esc(t)}</dt><dd>${esc(d)}</dd></div>`).join("")}</dl>
      <figure style="margin:64px 0 0"><blockquote style="margin:0"><p class="quote-text">«${esc(c.quote)}»</p></blockquote><figcaption class="muted">${esc(c.quoteBy)}</figcaption></figure></div></section>
    <section class="section section-tint"><div class="wrap split"><div><h2 class="h2">${esc(c.orgT)}</h2><p style="margin-top:16px">${esc(c.orgP)}</p><div class="cta-row"><a class="btn btn-ink" href="${I.organigramm}" target="_blank" rel="noopener">${esc(c.orgL)} ${ic.ext}</a>${arrowLink("https://www.bachmann-karriere.ch/", c.careers, true)}</div></div>${img(I.team, "")}</div></section>
    ${coFoot("ueber-uns")}`;
  };

  V.geschichte = () => {
    const c = pg("geschichte");
    return `${coHead("geschichte")}
    <section class="section"><div class="wrap gens">${c.gens.map(([yr, t, d, im]) => `<article class="gen">${img(I[im], "")}<div><span class="yr">${yr}</span><h2 class="h3" style="font-size:var(--step-2);margin:8px 0 12px">${esc(t)}</h2><p>${esc(d)}</p></div></article>`).join("")}</div></section>
    <section class="section section-tint"><div class="wrap band"><div><h2 class="h2">${esc(c.pinkT)}</h2><p class="lead" style="margin-top:16px">${esc(c.pink)}</p>${arrowLink("#/marke", pg("marke").t)}</div>${img(I.y1985, "")}</div></section>
    <section class="section section-ink"><div class="wrap"><div class="section-title"><h2 class="h2" style="color:var(--paper)">${esc(c.chronT)}</h2></div>
      <ol class="chron">${c.chron.map(([yr, t]) => `<li><b>${yr}</b><span>${esc(t)}</span></li>`).join("")}</ol></div></section>
    ${coFoot("geschichte")}`;
  };

  V.marke = () => {
    const c = pg("marke");
    return `${coHead("marke")}
    <section class="section"><div class="wrap"><div class="section-title"><h2 class="h2">${esc(c.evoT)}</h2></div>
      <ul class="logos">${I.logos.map((src, i) => `<li><figure>${img(src, "Logo " + c.years[i])}<figcaption>${esc(c.years[i])}</figcaption></figure></li>`).join("")}</ul></div></section>
    <section class="section section-tint"><div class="wrap"><div class="section-title"><h2 class="h2">${esc(c.archT)}</h2></div>
      <ul class="archive">${I.archive.map((src) => `<li>${img(src, "")}</li>`).join("")}</ul></div></section>
    ${coFoot("marke")}`;
  };

  V.einzigartigkeiten = () => {
    const c = pg("einzigartigkeiten");
    return `${coHead("einzigartigkeiten")}
    <section class="section"><div class="wrap specs">${c.items.map(([t, d, im, k]) => `<article class="spec">${img(I[im], t)}<div><h2>${esc(t)}</h2><p class="lead">${esc(d)}</p>${k ? arrowLink("#/k/" + k, cat(k)[lang].t) : ""}</div></article>`).join("")}</div></section>
    ${coFoot("einzigartigkeiten")}`;
  };

  V.erlebnisse = () => {
    const c = pg("erlebnisse");
    return `${coHead("erlebnisse")}
    <section class="section"><div class="wrap"><div class="section-title"><div><h2 class="h2">${esc(c.wsT)}</h2><p class="muted measure">${esc(c.wsP)}</p></div></div>
      <ul class="ws">${c.ws.map(([t, dur, price, d]) => `<li><h3>${esc(t)}</h3><p class="meta"><span>${esc(dur)}</span><b>${esc(price)}</b></p><p style="margin:0">${esc(d)}</p></li>`).join("")}</ul>
      <div class="cta-row"><a class="btn btn-ink" href="mailto:${F.events}">${esc(c.ask)} ${ic.arrow}</a></div></div></section>
    <section class="section section-tint"><div class="wrap"><div class="section-title"><div><h2 class="h2">${esc(c.tsT)}</h2><p class="muted measure">${esc(c.tsNote)}</p></div></div>
      <ul class="ws">${c.ts.map(([t, price, d]) => `<li><h3>${esc(t)}</h3><p class="meta"><b>${esc(price)}</b></p><p style="margin:0">${esc(d)}</p></li>`).join("")}</ul></div></section>
    <section class="section"><div class="wrap band"><div><h2 class="h2">${esc(c.trT)}</h2><p class="lead" style="margin-top:16px">${esc(c.tr)}</p>${arrowLink("https://www.confiserie.ch/detektiv-trail/", lang === "de" ? "Unterlagen herunterladen" : "Download the materials", true)}</div>${img(I.events, "")}</div></section>
    ${coFoot("erlebnisse")}`;
  };

  V.nachhaltigkeit = () => {
    const c = pg("nachhaltigkeit");
    return `${coHead("nachhaltigkeit")}
    <section class="section"><div class="wrap topics">${c.items.map(([t, d, im]) => `<article class="topic">${img(I[im], "")}<div><h2>${esc(t)}</h2><p>${esc(d)}</p></div></article>`).join("")}</div></section>
    ${coFoot("nachhaltigkeit")}`;
  };

  V.stiftung = () => {
    const c = pg("stiftung");
    return `${coHead("stiftung")}
    <section class="section"><div class="wrap"><p class="quote-text measure">${esc(c.how)}</p></div></section>
    <section class="section section-tint"><div class="wrap topics" style="border:0">
      <article class="topic">${img(I.stiftungGH, "")}<div><h2>${esc(c.ghT)}</h2><p>${esc(c.gh)}</p></div></article>
      <article class="topic" style="border:0">${img(I.stiftungCI, "")}<div><h2>${esc(c.ciT)}</h2><p>${esc(c.ci)}</p></div></article>
    </div></section>
    <section class="section-sm"><div class="wrap">${arrowLink("https://www.confiserie.ch/bachmann-stiftung/die-stiftung/", lang === "de" ? "Projektberichte der Stiftung" : "Foundation project reports", true)}</div></section>
    ${coFoot("stiftung")}`;
  };

  V.kundenkarte = () => {
    const c = pg("kundenkarte");
    return `${coHead("kundenkarte")}
    <section class="section"><div class="wrap"><div class="section-title"><h2 class="h2">${esc(c.discT)}</h2></div>
      <ul class="disc">${c.disc.map(([a, b]) => `<li><b>${esc(a)}</b>${esc(b)}</li>`).join("")}</ul></div></section>
    <section class="section section-tint"><div class="wrap split" style="align-items:start">
      <div><h2 class="h2">${esc(c.topT)}</h2><table class="table" style="margin-top:24px"><thead><tr><th>${esc(c.charge)}</th><th>${esc(c.get)}</th></tr></thead><tbody>${c.top.map(([a, b]) => `<tr><td>${a}</td><td><b>${b}</b></td></tr>`).join("")}</tbody></table></div>
      <div><p class="lead">${esc(c.pts)}</p><a class="btn btn-ink" href="https://www.confiserie.ch/kundenkarten/" target="_blank" rel="noopener">${esc(c.order)} ${ic.ext}</a></div>
    </div></section>
    ${coFoot("kundenkarte")}`;
  };

  const storeState = { canton: "", sun: false, cafe: false };
  V.standorte = () => {
    const u = ui(), cantons = ["LU", "ZH", "ZG", "NW", "AG"];
    return `${coHead("standorte")}
    <section class="section"><div class="wrap">
      <div class="filters" role="group" aria-label="${esc(u.storesFilter)}">
        <button class="chip" type="button" data-canton="" aria-pressed="${!storeState.canton}">${esc(u.all)}</button>
        ${cantons.map((k) => `<button class="chip" type="button" data-canton="${k}" aria-pressed="${storeState.canton === k}">${k}</button>`).join("")}
        <span style="width:16px"></span>
        <button class="chip" type="button" data-flag="sun" aria-pressed="${storeState.sun}">${esc(u.sunday)}</button>
        <button class="chip" type="button" data-flag="cafe" aria-pressed="${storeState.cafe}">${esc(u.cafe)}</button>
      </div>
      <p class="note" id="store-count" aria-live="polite"></p>
      <ul class="stores" id="stores"></ul>
    </div></section>
    ${coFoot("standorte")}`;
  };
  function renderStores() {
    const u = ui(), list = window.STORES.filter((s) => (!storeState.canton || s.canton === storeState.canton) && (!storeState.sun || s.sun) && (!storeState.cafe || s.cafe));
    $("#store-count").textContent = u.found(list.length);
    $("#stores").innerHTML = list.map((s) => `<li class="store"><div><b>${esc(s.n)}</b><span class="small muted">${esc(s.city)}, ${s.canton}</span><div class="tags">${s.sun ? `<span class="tag">${esc(u.sunday)}</span>` : ""}${s.cafe ? `<span class="tag">${esc(u.cafe)}</span>` : ""}</div></div><a class="icon-btn" href="${s.url}" target="_blank" rel="noopener" aria-label="${esc(s.n)}: ${esc(u.storePage)}">${ic.arrow}</a></li>`).join("");
  }

  V.kontakt = () => {
    const c = pg("kontakt");
    return `${coHead("kontakt")}
    <section class="section"><div class="wrap">
      <ul class="contact-blocks">${c.blocks.map(([t, who, tel]) => `<li><b>${esc(t)}</b>${who.includes("@") ? `<a href="mailto:${who}">${esc(who)}</a>` : `<span>${esc(who)}</span>`}${tel ? `<br><a href="tel:+41${tel.replace(/\s/g, "").slice(1)}">${esc(tel)}</a>` : ""}</li>`).join("")}</ul>
      <div class="split" style="margin-top:64px;align-items:start">
        <div><h2 class="h3">${esc(c.addrT)}</h2><p class="muted" style="margin-top:8px">${esc(c.addr)}</p></div>
        <div><h2 class="h3">${esc(c.formsT)}</h2><ul style="list-style:none;margin-top:8px">${c.forms.map(([t, h]) => `<li>${arrowLink(h, t, true)}</li>`).join("")}</ul></div>
      </div></div></section>
    ${coFoot("kontakt")}`;
  };

  V.nf = () => `${head("404", lang === "de" ? "Diese Seite gibt es nicht." : "This page doesn't exist.")}<section class="section"><div class="wrap"><a class="btn btn-ink" href="#/">${lang === "de" ? "Zur Startseite" : "Go to homepage"}</a></div></section>`;

  /* ---------- chrome ---------- */
  /* Mega-Panel wie auf confiserie.ch: Abschnitte mit Titel + Foto mit Text rechts */
  const mmHref = (p) => (p.startsWith("#") || p.startsWith("http") ? p : "https://www.confiserie.ch/de/" + p);
  const mmLink = (p, html, cls = "") => { const h = mmHref(p), ext = h.startsWith("http"); return `<a${cls ? ` class="${cls}"` : ""} href="${h}"${ext ? ' target="_blank" rel="noopener"' : ""}>${html}</a>`; };
  function megaPanel(id, m, allHref, allLabel) {
    const f = m.feat, ft = f[lang];
    return `<div class="mega mega-panel" id="${id}"><div class="mega-inner">
      <div class="mega-main"><div class="mega-cols">${m.secs.map(([de, en, p, items]) => `<div class="mega-sec">${mmLink(p, esc(lang === "de" ? de : en), "mega-h")}${items.length ? `<ul>${items.map(([n, q]) => `<li>${mmLink(q, esc(n))}</li>`).join("")}</ul>` : ""}</div>`).join("")}</div>
        ${allHref ? `<a class="mega-more" href="${allHref}">${esc(allLabel)} ${ic.arrow}</a>` : ""}</div>
      <aside class="mega-feat"><img src="${I[f.img]}" alt="" loading="lazy"><p class="mega-ft">${esc(ft[0])}</p><p>${esc(ft[1])}</p>${mmLink(f.href, esc(ft[2]), "btn btn-light")}</aside>
    </div></div>`;
  }

  function renderChrome(active) {
    const u = ui();
    $("#catnav").innerHTML = `<button class="icon-btn nav-close" type="button" data-close-nav aria-label="${esc(u.close)}" style="display:none">${ic.x}</button><ul>
      ${C.map((c) => `<li class="has-sub split ${active === "k/" + c.k ? "current" : ""}"><a href="#/k/${c.k}" ${active === "k/" + c.k ? 'aria-current="page"' : ""}>${esc(c[lang].t)}</a><button class="navbtn subtoggle" type="button" aria-expanded="false" aria-controls="m-${c.k}" aria-label="${esc(c[lang].t)}: ${lang === "de" ? "Untermenü" : "submenu"}">${ic.chev}</button>
        ${megaPanel("m-" + c.k, window.MENUS[c.k], "#/k/" + c.k, `${lang === "de" ? "Alles aus" : "All of"} ${c[lang].t}`)}</li>`).join("")}
      <li class="has-sub ${window.CO_NAV.some(([k]) => k === active) ? "current" : ""}"><button class="navbtn" type="button" aria-expanded="false" aria-controls="mega">${esc(u.company)} ${ic.chev}</button>
        ${megaPanel("mega", window.MENUS.unternehmen)}</li>
      <li class="nav-lang" role="group" aria-label="Sprache / Language"><button type="button" data-lang="de" aria-pressed="${lang === "de"}">Deutsch</button><button type="button" data-lang="en" aria-pressed="${lang === "en"}">English</button></li></ul><span class="nav-ink" aria-hidden="true"></span>`;
    inkOn = false;
    $("#perk").innerHTML = `${ic.truck.replace('class="icon"', 'class="icon" style="width:16px;height:16px"')} ${esc(lang === "de" ? `Gratisversand ab CHF ${F.freeShip}` : `Free shipping from CHF ${F.freeShip}`)}`;
    $("#tb-stores").textContent = u.stores; $("#hd-stores-l").textContent = u.stores; $("#hd-account-l").textContent = u.footer.account; $("#tb-contact").textContent = u.contact; $("#tb-jobs").textContent = u.jobs;
    $("#skip").textContent = u.skip; $("#q").placeholder = u.searchPh; $("#q-label").textContent = u.search; const ml = $("#menu-label"); if (ml) ml.textContent = u.menu;
    $$("[data-lang]").forEach((b) => b.setAttribute("aria-pressed", String(b.dataset.lang === lang)));
    renderBadge();
  }
  function renderFooter() {
    const u = ui(), f = u.footer, ext = 'target="_blank" rel="noopener"', de = lang === "de";
    /* Aufbau wie auf confiserie.ch: Leiste mit Vorteilen, Band «Seit 1897» in der Mitte, vier Spalten,
       unten Linie mit Social-Icons in der Mitte, Copyright links. In unserem Stil: braune Leiste, rosa Band. */
    const bar = de ? ["Spezialkonditionen Webshop", `Postversand ab CHF ${F.shipFrom.toFixed(2)}`, `Gratis Postversand ab CHF ${F.freeShip}.–`, "Gratis Geschenkkarte"]
                   : ["Special webshop conditions", `Shipping from CHF ${F.shipFrom.toFixed(2)}`, `Free shipping from CHF ${F.freeShip}`, "Free gift card"];
    const li = (t) => `<li>${ic.check}<span>${esc(t)}</span></li>`;
    $("#footer").innerHTML = `<div class="foot-bar"><div class="wrap foot-sym"><ul class="foot-half">${bar.slice(0, 2).map(li).join("")}</ul><span class="foot-gap" aria-hidden="true"></span><ul class="foot-half">${bar.slice(2).map(li).join("")}</ul></div></div>
    <div class="wrap foot-main">
      <a class="foot-ribbon" href="#/geschichte" aria-label="${de ? "Seit 1897 – Geschichte" : "Since 1897 – history"}"><span class="rb-in"><span>${de ? "Seit" : "Since"}</span><b>1897</b></span></a>
      <div class="footer-grid foot-sym"><div class="foot-half">
        <div><h2>${esc(f.products)}</h2><ul>${C.map((c) => `<li><a href="#/k/${c.k}">${esc(c[lang].t)}</a></li>`).join("")}</ul></div>
        <div><h2>${esc(f.shop)}</h2><ul><li><a href="https://www.confiserie.ch/de/customer/account/" ${ext}>${esc(f.account)}</a></li><li><button type="button" class="foot-link" data-open-cart>${esc(u.cart)}</button></li><li><a href="https://www.confiserie.ch/de/wishlist/" ${ext}>${esc(f.wish)}</a></li><li><a href="https://www.confiserie.ch/bachmann/online-shop/zahlungsarten" ${ext}>${esc(f.pay)}</a></li><li><a href="https://www.confiserie.ch/bachmann/online-shop/lieferbedingungen" ${ext}>${esc(f.deliv)}</a></li></ul></div>
        </div><div class="foot-gap" aria-hidden="true"></div><div class="foot-half">
        <div><h2>${esc(f.company)}</h2><ul>${window.CO_NAV.slice(0, 8).map(([k, t]) => `<li><a href="#/${k}">${esc(L(t))}</a></li>`).join("")}<li><a href="https://www.bachmann-karriere.ch/" ${ext}>${esc(u.jobs)}</a></li></ul></div>
        <div class="foot-contact"><h2>${esc(f.contact)}</h2>
          <ul><li><a href="${F.phoneHref}">${de ? "Tel." : "Phone"} ${esc(F.phone)}</a></li><li><a href="mailto:${F.mail}">${esc(F.mail)}</a></li></ul>
          <h2>Newsletter</h2>
          <a class="foot-btn" href="https://www.confiserie.ch/bachmann/kontakt/newsletter" ${ext}>${de ? "Jetzt anmelden" : "Sign up now"}</a>
        </div>
      </div></div>
      <div class="foot-social"><div class="social"><a href="https://www.facebook.com/confiseriebachmann/" ${ext} aria-label="Facebook">${ic.fb}</a><a href="https://www.instagram.com/bachmannconfiserie/" ${ext} aria-label="Instagram">${ic.ig}</a><a href="https://www.youtube.com/user/bachmannluzern" ${ext} aria-label="YouTube">${ic.yt}</a><a href="https://www.tiktok.com/@confiseriebachmann" ${ext} aria-label="TikTok">${ic.tt}</a></div></div>
      <div class="footer-base"><span>© ${new Date().getFullYear()} Confiserie Bachmann, Luzern · <a href="https://www.confiserie.ch/impressum/" ${ext}>${esc(f.impressum)}</a> · <a href="https://www.confiserie.ch/datenschutzerklaerung/" ${ext}>${esc(f.privacy)}</a> · <a href="https://www.confiserie.ch/allgemeine-geschaeftsbedingungen-agb/" ${ext}>${esc(f.agb)}</a></span><span>${esc(f.proposal)}</span></div>
    </div>`;
  }

  /* ---------- router ---------- */
  function route() {
    const raw = location.hash.replace(/^#\/?/, ""), [path, qs] = raw.split("?"), params = new URLSearchParams(qs || "");
    const parts = path.split("/").filter(Boolean);
    let html, active = parts.join("/"), title;
    if (!parts.length) { html = V.home(); title = pg("home").title; }
    else if (parts[0] === "k") { html = V.cat(parts[1]); title = cat(parts[1])?.[lang].t; }
    else if (parts[0] === "p") { html = V.product(parts[1]); title = prod(parts[1])?.n; active = "k/" + (prod(parts[1])?.cat || ""); }
    else if (parts[0] === "suche") { html = V.search(params); title = ui().search; }
    else if (V[parts[0]]) { html = V[parts[0]](); title = PG[parts[0]]?.[lang]?.t; active = parts[0]; }
    else { html = V.nf(); title = "404"; }
    renderChrome(active);
    $("#main").innerHTML = html;
    document.title = (title ? title + " – " : "") + "Confiserie Bachmann";
    document.documentElement.lang = lang;
    closeNav();
    if (parts[0] === "standorte") renderStores();
    if (parts[0] === "suche") $("#q").value = params.get("q") || "";
    $("#search").classList.toggle("has-q", !!$("#q").value);
    if (!route.first) { scrollTo(0, 0); $("#main").focus({ preventScroll: true }); }
    const isHome = !parts.length;
    if (route.first || (isHome && lastWasHome === false)) playIntro(isHome);
    lastWasHome = isHome;
    route.first = false;
  }
  route.first = true;
  /* Logo auf der Startseite: nicht neu rendern, sondern sanft nach oben und Intro erneut abspielen. */
  $(".brand").addEventListener("click", (ev) => {
    if (location.hash.replace(/^#\/?/, "").split("?")[0] !== "") return;
    ev.preventDefault();
    closeNav(); closeMenus();
    scrollTo({ top: 0, behavior: reduceMotion.matches ? "auto" : "smooth" });
    playIntro(true);
  });
  const headEl = $(".site-header");
  const setHeadH = () => document.documentElement.style.setProperty("--head-h", headEl.offsetHeight + "px");
  setHeadH(); if (window.ResizeObserver) new ResizeObserver(setHeadH).observe(headEl);
  /* Kategorienmenü: bleibt beim ersten Scrollen stehen, klappt erst weiter unten unter die Kopfzeile weg
     und kommt beim Zurückscrollen sofort wieder. Logo, Suche, Konto und Warenkorb bleiben immer sichtbar.
     Nur auf dem Desktop (mobil steckt das Menü ohnehin hinter dem Menü-Knopf). Nie, solange ein Menü offen ist
     oder der Fokus in der Kopfzeile liegt. Technik: clip-path schneidet den unteren Teil der Kopfzeile ab;
     die braune Linie unter Logo-Zeile bleibt stehen. */
  let lastY = scrollY, headTick = false;
  const catEl = $("#catnav");
  const navShown = () => !headEl.classList.contains("nav-hidden");
  const headFree = () => catEl.offsetParent && !catEl.classList.contains("open") && !$("#drawer").classList.contains("open")
    && !$(".catnav .mega.open") && !headEl.contains(document.activeElement);
  function hideCatNav() {
    if (!navShown()) return;
    headEl.style.setProperty("--nav-cut", (headEl.offsetHeight - catEl.offsetTop - 1) + "px");
    headEl.classList.add("nav-clip"); void headEl.offsetWidth; headEl.classList.add("nav-hidden");
  }
  function showCatNav() {
    if (navShown()) return;
    headEl.classList.remove("nav-hidden");
    if (reduceMotion.matches) headEl.classList.remove("nav-clip");
  }
  headEl.addEventListener("transitionend", (e) => { if (e.target === headEl && e.propertyName === "clip-path" && navShown()) headEl.classList.remove("nav-clip"); });
  addEventListener("scroll", () => {
    if (headTick) return; headTick = true;
    requestAnimationFrame(() => {
      headTick = false;
      const y = scrollY, dy = y - lastY, limit = headEl.offsetHeight + 280;
      if (y < limit || !headFree()) showCatNav();
      else if (dy > 6) hideCatNav();
      else if (dy < -6) showCatNav();
      if (Math.abs(dy) > 6 || y < limit) lastY = y;
    });
  }, { passive: true });
  headEl.addEventListener("focusin", showCatNav);
  $("#main").addEventListener("click", (ev) => {
    const b = ev.target.closest("[data-scroll]"); if (!b) return;
    const t = $(b.dataset.scroll); if (!t) return;
    t.focus({ preventScroll: true });
    scrollTo({ top: t.getBoundingClientRect().top + scrollY - headEl.offsetHeight, behavior: reduceMotion.matches ? "auto" : "smooth" });
  });

  /* ---------- events ---------- */
  const menuBtn = $("#menu-btn"), nav = $("#catnav");
  function closeNav() { nav.classList.remove("open"); nav.style.top = ""; menuBtn.innerHTML = MENU_ICON; const ml = $("#menu-label"); if (ml) ml.textContent = ui().menu; menuBtn.setAttribute("aria-expanded", "false"); document.body.style.overflow = $("#drawer").classList.contains("open") ? "hidden" : ""; const x = $(".nav-close"); if (x) x.style.display = "none"; }
  const MENU_ICON = menuBtn.innerHTML;
  menuBtn.addEventListener("click", () => {
    if (nav.classList.contains("open")) { closeNav(); return; }
    nav.style.top = Math.max(0, $(".head-row").getBoundingClientRect().bottom) + "px";
    nav.classList.add("open"); menuBtn.setAttribute("aria-expanded", "true"); document.body.style.overflow = "hidden";
    menuBtn.innerHTML = ic.x + "<span class=\"sr-only\">" + esc(ui().close) + "</span>";
  });
  document.addEventListener("click", (e) => {
    const t = e.target;
    const lb = t.closest("[data-lang]"); if (lb) { lang = lb.dataset.lang; localStorage.setItem("cb-lang", lang); const url = new URL(location); url.searchParams.set("lang", lang); history.replaceState(null, "", url); route(); renderFooter(); return; }
    const add = t.closest("[data-add]"); if (add) { addToCart(add.dataset.add); add.classList.add("done"); add.innerHTML = `${ic.check}<span>${esc(ui().added)}</span>`; setTimeout(() => { add.classList.remove("done"); add.innerHTML = `${ic.bag}<span>${esc(ui().add)}</span>`; }, 1600); return; }
    const addq = t.closest("[data-add-qty]"); if (addq) { addToCart(addq.dataset.addQty, Math.max(1, Math.min(99, +$("#qty").value || 1))); openCart(); return; }
    const qb = t.closest("[data-q]"); if (qb) { const i = $("#qty"); i.value = Math.max(1, Math.min(99, (+i.value || 1) + +qb.dataset.q)); return; }
    if (t.closest("#cart-btn, [data-open-cart]")) { openCart(); return; }
    if (t.closest("[data-close-cart]") || t.id === "scrim") { closeCart(); return; }
    const inc = t.closest("[data-inc]"); if (inc) { cart[inc.dataset.inc]++; saveCart(); renderDrawer(); return; }
    const dec = t.closest("[data-dec]"); if (dec) { const id = dec.dataset.dec; cart[id]--; if (cart[id] <= 0) delete cart[id]; saveCart(); renderDrawer(); return; }
    if (t.closest("[data-close-nav]")) { closeNav(); menuBtn.focus(); return; }
    const nb = t.closest(".navbtn"); if (nb) { setMenu(nb.closest(".has-sub"), nb.getAttribute("aria-expanded") !== "true"); return; }
    if (t.closest(".mega a") || !t.closest(".has-sub")) closeMenus();
    const cb = t.closest("[data-canton]"); if (cb) { storeState.canton = cb.dataset.canton; $$("[data-canton]").forEach((b) => b.setAttribute("aria-pressed", String(b === cb))); renderStores(); return; }
    const fb = t.closest("[data-flag]"); if (fb) { storeState[fb.dataset.flag] = !storeState[fb.dataset.flag]; fb.setAttribute("aria-pressed", String(storeState[fb.dataset.flag])); renderStores(); return; }
  });
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") { if ($("#drawer").classList.contains("open")) closeCart(); closeNav(); closeMenus(); }
    if (e.key === "Tab" && $("#drawer").classList.contains("open")) { const f = $$("#drawer button, #drawer a"); if (!f.length) return; const first = f[0], last = f[f.length - 1]; if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus(); } else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); } }
  });
  /* Dropdowns: Klick/Tastatur überall, Hover nur mit Maus. Jedes Öffnen lässt das Logo neu zeichnen. */
  function closeMenus(except) { $$(".has-sub").forEach((li) => { if (li === except) return; li.querySelector(".navbtn")?.setAttribute("aria-expanded", "false"); li.querySelector(".mega")?.classList.remove("open"); }); if (!except && !nav.matches(":hover")) hideInk(); }
  function setMenu(li, open, swap = false) {
    if (!li) return; const btn = li.querySelector(".navbtn"), menu = li.querySelector(".mega"); if (!btn || !menu) return;
    const was = menu.classList.contains("open");
    if (open) closeMenus(li);
    btn.setAttribute("aria-expanded", String(open)); menu.classList.toggle("no-anim", open && swap); menu.classList.toggle("open", open);
    if (open) { menu.classList.remove("flip"); const r = menu.getBoundingClientRect(); if (r.right > document.documentElement.clientWidth - 12) menu.classList.add("flip"); moveInk(li); }
  }
  /* Eine rosa Linie für das ganze Menü: gleitet unter den Menüpunkt, über dem die Maus ist
     (oder der den Fokus hat), und trennt Menü und Panel. Erscheint ohne Gleiten, gleitet danach. */
  let inkOn = false;
  function moveInk(li) {
    const ink = $(".nav-ink"); if (!ink || !li || nav.classList.contains("open")) return;
    // genau so breit wie der Text des Menüpunkts, knapp darunter (nicht an der Kante des Panels)
    const lab = li.querySelector(":scope > a, :scope > .navbtn");
    const tn = [...lab.childNodes].find((n) => n.nodeType === 3 && n.textContent.trim()); if (!tn) return;
    const s = tn.textContent, a0 = s.search(/\S/), a1 = s.length - (s.length - s.trimEnd().length);
    const rg = document.createRange(); rg.setStart(tn, a0); rg.setEnd(tn, a1);
    const tr = rg.getBoundingClientRect(), nr = nav.getBoundingClientRect();
    const t = `translate(${tr.left - nr.left}px, ${tr.bottom - nr.top + 3}px) scaleX(${tr.width / 100})`;
    if (!inkOn) { ink.style.transition = "none"; ink.style.transform = t; void ink.offsetWidth; ink.style.transition = ""; }
    else ink.style.transform = t;
    ink.classList.add("on"); inkOn = true;
  }
  function hideInk() { $(".nav-ink")?.classList.remove("on"); inkOn = false; }
  const navItem = (el) => { const li = el.closest(".catnav > ul > li"); return li && !li.classList.contains("nav-lang") ? li : null; };
  // Ohne Pfeile (Desktop mit Maus): Tastatur öffnet das Panel, sobald der Menüpunkt den Fokus hat.
  const deskNav = matchMedia("(hover: hover) and (pointer: fine) and (min-width: 901px)");
  nav.addEventListener("focusin", (e) => {
    const li = navItem(e.target); if (!li) return; moveInk(li);
    if (deskNav.matches && !nav.classList.contains("open") && li.classList.contains("has-sub") && !li.querySelector(".mega.open")) setMenu(li, true, !!$(".catnav .mega.open"));
  });
  nav.addEventListener("focusout", (e) => {
    if (nav.contains(e.relatedTarget)) { if (deskNav.matches && !navItem(e.relatedTarget)?.classList.contains("has-sub")) closeMenus(); return; }
    if (deskNav.matches && !nav.matches(":hover")) closeMenus();
    if (!$(".catnav .mega.open")) hideInk();
  });

  const finePointer = matchMedia("(hover: hover) and (pointer: fine)");
  let hoverT;
  nav.addEventListener("pointerover", (e) => {
    if (!finePointer.matches || nav.classList.contains("open")) return;
    const item = navItem(e.target); if (item) moveInk(item);
    const li = e.target.closest(".has-sub"); if (!li) return;
    clearTimeout(hoverT);
    // Schon ein Panel offen? Dann sofort umschalten, ohne Schliessen und neues Einblenden.
    const openNow = $(".catnav .mega.open");
    if (openNow) { if (openNow.closest(".has-sub") !== li) setMenu(li, true, true); return; }
    hoverT = setTimeout(() => setMenu(li, true), 90);
  });
  nav.addEventListener("pointerleave", () => { if (!finePointer.matches || nav.classList.contains("open")) return; clearTimeout(hoverT); hoverT = setTimeout(() => { closeMenus(); hideInk(); }, 180); });
  addEventListener("hashchange", () => closeMenus());
  $("#q").addEventListener("input", () => $("#search").classList.toggle("has-q", !!$("#q").value));
  $("#search").addEventListener("submit", (e) => { e.preventDefault(); const q = $("#q").value.trim(); if (q) location.hash = "#/suche?q=" + encodeURIComponent(q); });

  renderFooter();
  addEventListener("hashchange", route);
  route();
})();
