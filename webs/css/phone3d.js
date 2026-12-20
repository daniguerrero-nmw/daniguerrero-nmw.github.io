// Handy in 3D für die active365-Kachel – gleiche Bauweise wie das Handy im Portfolio (Phone3D.astro).
// Erscheint per Knopf, schwebt halb über der Kachel, folgt der Maus, lässt sich ziehen (mit Trägheit).
import * as THREE from "three";
import { RoomEnvironment } from "./vendor/three/RoomEnvironment.js";

function rounded(w, h, r) {
  const s = new THREE.Shape(), x = -w / 2, y = -h / 2;
  s.moveTo(x + r, y); s.lineTo(x + w - r, y); s.quadraticCurveTo(x + w, y, x + w, y + r);
  s.lineTo(x + w, y + h - r); s.quadraticCurveTo(x + w, y + h, x + w - r, y + h);
  s.lineTo(x + r, y + h); s.quadraticCurveTo(x, y + h, x, y + h - r);
  s.lineTo(x, y + r); s.quadraticCurveTo(x, y, x + r, y);
  return s;
}

// Bildschirm: Markenverlauf, CSS-Logo in Weiss, Aktivitätsring und Balken (ohne Text)
function screenCanvas() {
  const CW = 670, CH = 1454, c = document.createElement("canvas");
  c.width = CW; c.height = CH;
  const g = c.getContext("2d");
  const bg = g.createLinearGradient(0, 0, CW, CH);
  bg.addColorStop(0.2, "#00327D"); bg.addColorStop(0.7, "#0078BB"); bg.addColorStop(1, "#00A4E0");
  g.fillStyle = bg; g.fillRect(0, 0, CW, CH);
  // Logo aus dem Sprite (#logo, 68 × 29)
  const sc = 3.2;
  g.save(); g.translate(CW / 2 - 34 * sc, 150); g.scale(sc, sc); g.fillStyle = "#fff";
  document.querySelectorAll("#logo path").forEach((p) => g.fill(new Path2D(p.getAttribute("d"))));
  g.restore();
  // Ring
  const cx = CW / 2, cy = 640, r = 190;
  g.lineCap = "round"; g.lineWidth = 46;
  g.strokeStyle = "rgba(255,255,255,.18)"; g.beginPath(); g.arc(cx, cy, r, 0, Math.PI * 2); g.stroke();
  g.strokeStyle = "#fff"; g.beginPath(); g.arc(cx, cy, r, -Math.PI / 2, -Math.PI / 2 + Math.PI * 2 * 0.72); g.stroke();
  g.fillStyle = "#fff"; g.beginPath(); g.arc(cx, cy, 34, 0, Math.PI * 2); g.fill();
  // Karten
  const card = (y, k) => {
    g.fillStyle = "rgba(255,255,255,.14)"; g.beginPath(); g.roundRect(60, y, CW - 120, 130, 32); g.fill();
    g.fillStyle = "rgba(255,255,255,.25)"; g.beginPath(); g.roundRect(100, y + 76, CW - 200, 18, 9); g.fill();
    g.fillStyle = "#fff"; g.beginPath(); g.roundRect(100, y + 76, (CW - 200) * k, 18, 9); g.fill();
    g.fillStyle = "rgba(255,255,255,.7)"; g.beginPath(); g.roundRect(100, y + 34, 180, 18, 9); g.fill();
  };
  card(940, 0.8); card(1100, 0.45);
  // Home-Balken
  g.fillStyle = "rgba(255,255,255,.8)"; g.beginPath(); g.roundRect(CW / 2 - 110, CH - 46, 220, 12, 6); g.fill();
  return c;
}

// host = Rahmen, in dem das Handy ruht; stage = grössere Bühne (ganze Kachel), damit es aus dem Knopf wachsen kann
export function createPhone(host, stage, originEl) {
  const reduced = matchMedia("(prefers-reduced-motion: reduce)").matches;
  const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
  renderer.setPixelRatio(Math.min(devicePixelRatio || 1, 2));
  renderer.toneMapping = THREE.ACESFilmicToneMapping;
  renderer.toneMappingExposure = 1.05;
  stage.appendChild(renderer.domElement);

  const scene = new THREE.Scene();
  scene.environment = new THREE.PMREMGenerator(renderer).fromScene(new RoomEnvironment(), 0.04).texture;
  const camera = new THREE.PerspectiveCamera(26, 1, 0.1, 50);
  const key = new THREE.DirectionalLight(0xffffff, 1.4); key.position.set(3, 4, 5); scene.add(key);
  const rim = new THREE.DirectionalLight(0xbfe6f5, 1.2); rim.position.set(-4, 1, -3); scene.add(rim);

  const W = 1.43, H = 2.934, D = 0.1, R = 0.22;
  const phone = new THREE.Group(), spin = new THREE.Group(), appear = new THREE.Group();
  spin.add(phone); appear.add(spin); scene.add(appear);

  const metal = new THREE.MeshStandardMaterial({ color: 0x23282b, metalness: 0.9, roughness: 0.32 });
  const glassBack = new THREE.MeshStandardMaterial({ color: 0x2b3236, metalness: 0.2, roughness: 0.55 });
  const black = new THREE.MeshStandardMaterial({ color: 0x050505, metalness: 0.1, roughness: 0.25 });

  const bevel = 0.035;
  const bodyGeo = new THREE.ExtrudeGeometry(rounded(W - bevel * 2, H - bevel * 2, R - bevel), {
    depth: D - bevel * 2, bevelEnabled: true, bevelThickness: bevel, bevelSize: bevel, bevelSegments: 6, curveSegments: 24,
  });
  bodyGeo.translate(0, 0, -(D - bevel * 2) / 2);
  phone.add(new THREE.Mesh(bodyGeo, metal));
  const faceGeo = () => new THREE.ShapeGeometry(rounded(W - 0.03, H - 0.03, R - 0.015), 24);
  const front = new THREE.Mesh(faceGeo(), black); front.position.z = D / 2 + 0.001; phone.add(front);

  const SW = W * 0.908, SH = H * 0.957, screenGeo = new THREE.ShapeGeometry(rounded(SW, SH, R * 0.8), 24);
  const pos = screenGeo.attributes.position, uv = new Float32Array(pos.count * 2);
  for (let i = 0; i < pos.count; i++) { uv[i * 2] = pos.getX(i) / SW + 0.5; uv[i * 2 + 1] = pos.getY(i) / SH + 0.5; }
  screenGeo.setAttribute("uv", new THREE.BufferAttribute(uv, 2));
  const tex = new THREE.CanvasTexture(screenCanvas());
  tex.colorSpace = THREE.SRGBColorSpace; tex.anisotropy = renderer.capabilities.getMaxAnisotropy();
  const screen = new THREE.Mesh(screenGeo, new THREE.MeshBasicMaterial({ map: tex, toneMapped: false }));
  screen.position.z = D / 2 + 0.002; phone.add(screen);
  const gloss = new THREE.Mesh(faceGeo(), new THREE.MeshPhysicalMaterial({ color: 0xffffff, transparent: true, opacity: 0.08, roughness: 0.05, clearcoat: 1 }));
  gloss.position.z = D / 2 + 0.003; phone.add(gloss);
  const back = new THREE.Mesh(faceGeo(), glassBack); back.position.z = -D / 2 - 0.001; back.rotation.y = Math.PI; phone.add(back);

  const camBlock = new THREE.Mesh(
    new THREE.ExtrudeGeometry(rounded(0.56, 0.56, 0.13), { depth: 0.02, bevelEnabled: true, bevelThickness: 0.01, bevelSize: 0.01, bevelSegments: 3 }),
    new THREE.MeshStandardMaterial({ color: 0x30383c, metalness: 0.4, roughness: 0.3 }),
  );
  camBlock.rotation.y = Math.PI; camBlock.position.set(W / 2 - 0.4, H / 2 - 0.4, -D / 2 - 0.002); phone.add(camBlock);
  const lensMat = new THREE.MeshStandardMaterial({ color: 0x0a0d10, metalness: 0.6, roughness: 0.1 });
  const ringMat = new THREE.MeshStandardMaterial({ color: 0x5a6266, metalness: 1, roughness: 0.25 });
  for (const [lx, ly] of [[-0.12, 0.12], [0.12, -0.12]]) {
    const ring = new THREE.Mesh(new THREE.CylinderGeometry(0.115, 0.115, 0.045, 32), ringMat);
    ring.rotation.x = Math.PI / 2; ring.position.set(camBlock.position.x - lx, camBlock.position.y + ly, -D / 2 - 0.045); phone.add(ring);
    const lens = new THREE.Mesh(new THREE.CylinderGeometry(0.1, 0.1, 0.05, 32), lensMat);
    lens.rotation.x = Math.PI / 2; lens.position.set(ring.position.x, ring.position.y, -D / 2 - 0.05); phone.add(lens);
  }
  const btn = (x, y, h) => { const b = new THREE.Mesh(new THREE.BoxGeometry(0.03, h, 0.05), metal); b.position.set(x, y, 0); phone.add(b); };
  btn(-W / 2 - 0.012, H / 2 - 0.62, 0.12); btn(-W / 2 - 0.012, H / 2 - 0.88, 0.24); btn(-W / 2 - 0.012, H / 2 - 1.18, 0.24); btn(W / 2 + 0.012, H / 2 - 0.95, 0.36);

  const REST = { x: -0.06, y: -0.34, z: -0.06 }; // leicht zur Kachel gedreht

  // Kamera auf den Rahmen eingestellt; die Bühne zeigt per setViewOffset den grösseren Ausschnitt drumherum
  let sizeKey = "";
  function resize() {
    const r = host.getBoundingClientRect(), sr = stage.getBoundingClientRect();
    if (!r.width || !r.height || !sr.width) return;
    const k = [r.left, r.top, r.width, r.height, sr.left, sr.top, sr.width, sr.height].map(Math.round).join();
    if (k === sizeKey) return;
    sizeKey = k;
    renderer.setSize(sr.width, sr.height, false);
    camera.aspect = r.width / r.height;
    const tanH = Math.tan((camera.fov * Math.PI) / 360);
    camera.position.set(0, 0, Math.max((H * 1.12) / 2 / tanH, (W * 1.6) / 2 / tanH / camera.aspect));
    camera.setViewOffset(r.width, r.height, sr.left - r.left, sr.top - r.top, sr.width, sr.height);
  }

  // Maus: folgt beim Überfahren, Ziehen dreht (mit Trägheit), danach zurück in die Ruhelage
  const ray = new THREE.Raycaster(), ndc = new THREE.Vector2(), canvas = renderer.domElement;
  const tilt = { x: 0, y: 0 }, target = { x: 0, y: 0 }, turn = { x: 0, y: 0, vx: 0, vy: 0 };
  let dragging = false, lastX = 0, lastY = 0, lastT = 0, releasedAt = -1e9;
  const hit = (e) => {
    const r = canvas.getBoundingClientRect();
    ndc.set(((e.clientX - r.left) / r.width) * 2 - 1, -((e.clientY - r.top) / r.height) * 2 + 1);
    ray.setFromCamera(ndc, camera);
    return ray.intersectObject(phone, true).length > 0;
  };
  canvas.style.pointerEvents = "none";
  const inStage = (e) => { const r = stage.getBoundingClientRect(); return e.clientX >= r.left && e.clientX <= r.right && e.clientY >= r.top && e.clientY <= r.bottom; };
  document.addEventListener("pointerdown", (e) => {
    if (!shown || !inStage(e) || !hit(e)) return;
    e.preventDefault();
    dragging = true; canvas.style.pointerEvents = "auto"; canvas.setPointerCapture(e.pointerId); canvas.style.cursor = "grabbing";
    lastX = e.clientX; lastY = e.clientY; lastT = performance.now(); turn.vx = turn.vy = 0; target.x = target.y = 0;
  });
  document.addEventListener("pointermove", (e) => {
    if (dragging) {
      const now = performance.now(), dt = Math.max(8, now - lastT) / 1000, k = 0.011;
      const dy = (e.clientX - lastX) * k, dx = (e.clientY - lastY) * k;
      turn.y += dy; turn.x = Math.max(-0.9, Math.min(0.9, turn.x + dx)); turn.vy = dy / dt; turn.vx = dx / dt;
      lastX = e.clientX; lastY = e.clientY; lastT = now; return;
    }
    if (!shown || !inStage(e)) { target.x = target.y = 0; canvas.style.pointerEvents = "none"; canvas.style.cursor = ""; return; }
    const over = hit(e);
    canvas.style.pointerEvents = over ? "auto" : "none";
    canvas.style.cursor = over ? "grab" : "";
    target.x = -ndc.y * (over ? 0.32 : 0.12); target.y = ndc.x * (over ? 0.5 : 0.18);
  });
  const release = (e) => {
    if (!dragging) return;
    dragging = false; releasedAt = performance.now();
    if (canvas.hasPointerCapture(e.pointerId)) canvas.releasePointerCapture(e.pointerId);
    canvas.style.cursor = hit(e) ? "grab" : "";
    if (performance.now() - lastT > 80) turn.vx = turn.vy = 0;
  };
  canvas.addEventListener("pointerup", release);
  canvas.addEventListener("pointercancel", release);

  // Erscheinen / Verschwinden: wächst aus dem Knopf, dreht sich ein, schwebt dann
  const IN = 700, OUT = 380;
  let shown = false, p = 0, from = 0, to = 0, animT = 0, animDur = 1, raf = 0, last = 0, t = 0, onHidden = null;
  const easeOut = (x) => 1 + 2.2 * Math.pow(x - 1, 3) + 1.2 * Math.pow(x - 1, 2); // leicht über das Ziel
  const easeIn = (x) => x * x * x;

  function loop(now) {
    const dt = last ? Math.min(0.05, (now - last) / 1000) : 1 / 60;
    last = now; t += dt;
    if (p !== to) {
      const k = Math.min(1, (now - animT) / animDur);
      p = to === 1 ? from + (1 - from) * easeOut(k) : from * (1 - easeIn(k));
      if (k >= 1) p = to;
    }
    const ks = Math.min(1, dt * 5);
    tilt.x += (target.x - tilt.x) * ks; tilt.y += (target.y - tilt.y) * ks;
    if (!dragging) {
      turn.y += turn.vy * dt; turn.x = Math.max(-0.9, Math.min(0.9, turn.x + turn.vx * dt));
      const fr = Math.exp(-3.2 * dt); turn.vy *= fr; turn.vx *= fr;
      if (now - releasedAt > 1800 && Math.abs(turn.vy) < 0.3) {
        const home = Math.round(turn.y / (Math.PI * 2)) * Math.PI * 2, kr = Math.min(1, dt * 2.2);
        turn.y += (home - turn.y) * kr; turn.x += -turn.x * kr;
      }
    }
    resize();
    spin.rotation.set(turn.x, turn.y, 0);
    const s = Math.max(0.001, p);
    appear.scale.setScalar(s);
    // sale del botón: Startpunkt = Mitte des Knopfs, in Weltkoordinaten der Ebene z = 0
    const q = 1 - Math.min(1, p);
    let ox = 0, oy = -1.6;
    if (originEl) {
      const hr = host.getBoundingClientRect(), br = originEl.getBoundingClientRect();
      const visH = 2 * camera.position.z * Math.tan((camera.fov * Math.PI) / 360), visW = visH * camera.aspect;
      ox = ((br.left + br.width / 2 - hr.left) / hr.width - 0.5) * visW;
      oy = -((br.top + br.height / 2 - hr.top) / hr.height - 0.5) * visH;
    }
    appear.position.set(ox * q, oy * q, 0);
    appear.rotation.y = (1 - Math.min(1, p)) * -Math.PI * 0.9;
    const f = reduced ? 0 : 1;
    phone.position.y = Math.sin(t * 0.9) * 0.05 * f;
    phone.rotation.set(REST.x + tilt.x + Math.sin(t * 0.6) * 0.02 * f, REST.y + tilt.y + Math.sin(t * 0.45) * 0.04 * f, REST.z);
    renderer.render(scene, camera);
    if (!shown && p === 0) { raf = 0; last = 0; onHidden && onHidden(); return; }
    raf = requestAnimationFrame(loop);
  }
  function animate(target01) {
    from = p; to = target01; animT = performance.now();
    animDur = reduced ? 1 : target01 ? IN : OUT;
    if (!raf) raf = requestAnimationFrame(loop);
  }
  new ResizeObserver(resize).observe(stage);
  resize();

  return {
    show() { shown = true; onHidden = null; host.hidden = false; stage.hidden = false; resize(); animate(1); },
    hide(done) { shown = false; onHidden = done; animate(0); },
  };
}
