/* SCRIPT.JS  -  0 Helpers | 1 Colors+Text | 2 Floating emoji | 3 Polaroids | 4 Loopy | 5 Confetti | 6 Music | 7 Intro | 8 Cake+Candy | 9 Extras
   You normally do NOT need to edit this file. Change things in config.js. */

/* ===== 0. HELPERS ===== */
const C = CONFIG, $ = s => document.querySelector(s), R = (a, b) => a + Math.random() * (b - a);
const mk = (t, c, p, h) => { const e = document.createElement(t); if (c) e.className = c; if (h != null) e.innerHTML = h; if (p) p.appendChild(e); return e };

/* ===== 1. COLORS + TEXT ===== */
for (const k in C.colors) document.documentElement.style.setProperty("--" + k, C.colors[k]);
$("#gTitle").textContent = C.gateTitle; $("#gText").textContent = C.gateText; $("#open").textContent = C.gateButton;
$("#bub").textContent = C.bubble; $("#wTitle").textContent = C.wishTitle; $("#wish").textContent = C.wishIdle;
$("#blow").textContent = C.blowButton; $("#note").innerHTML = '<i class="tape"></i>' + C.note;
$("#foot").textContent = C.footer; $("#rain").textContent = C.showerButton;
const title = C.title + (C.name ? ", " + C.name : "") + "!";
$("#title").setAttribute("aria-label", title);
let ci = 0;                                            // the title is built word by word so it can wrap on small screens
title.split(" ").forEach((w, wi, arr) => {
  const wd = mk("span", "w", $("#title"));
  w.split("").forEach(ch => { const s = mk("span", "ch", wd); s.textContent = ch; s.style.setProperty("--d", ci++ * .07 + "s") });
  if (wi < arr.length - 1) { $("#title").appendChild(document.createTextNode(" ")); ci++ }
});
C.wishes.forEach(([e, t]) => mk("div", "card rv", $("#cards"), `<b>${e}</b><p>${t}</p>`));
for (let i = 0; i < C.candles; i++) mk("i", "cd", $(".cake"), "<u></u>").style.left = `calc(50% + ${(i - (C.candles - 1) / 2) * 37 - 5}px)`;

/* ===== 2. FLOATING EMOJI (intro + page) ===== */
function floaters(box, n) {
  for (let i = 0; i < n; i++) {
    const f = mk("span", "fl", box, C.floaters[i % C.floaters.length]);
    f.style.cssText = `left:${R(0, 96)}%;font-size:${R(18, 38)}px;animation-duration:${R(9, 18)}s;animation-delay:${-R(0, 18)}s`;
  }
}
floaters($("#fl"), 14); floaters($("#gfl"), 16);

/* ===== 3. POLAROID COLUMNS (10 on each side, sliding up, repeating) ===== */
[["#pl", C.polaroids.left, 0], ["#pr", C.polaroids.right, 1]].forEach(([id, list, k]) => {
  const col = $(id), track = mk("div", "track", col);
  col.style.setProperty("--n", list.length);
  track.style.setProperty("--dur", C.polaroidSeconds + "s");
  if (k) track.style.animationDelay = -C.polaroidSeconds / 2 + "s";   // right column starts half way, so the sides differ
  for (let rep = 0; rep < 2; rep++) list.forEach((e, i) => {          // the list is drawn twice so the loop has no gap
    const o = typeof e === "string" ? { photo: e } : e;
    const p = mk("div", "pol", track, '<i class="tape"></i><div class="ph"></div><span class="cap"></span>');
    p.style.setProperty("--r", ((i * 7 + k * 3) % 5 - 2) * 3 + "deg");
    p.querySelector(".cap").textContent = o.caption || "";
    const ph = p.querySelector(".ph");
    if (o.photo) ph.style.backgroundImage = `url("${o.photo}")`; else ph.textContent = "📷";
  });
});

/* ===== 4. LOOPY (all pictures load once, then fade between them) ===== */
const L = C.loopy, fr = $("#lp"); let li = 0;
const imgs = L.map(src => { const i = mk("img", "", fr); i.src = src; i.alt = ""; i.decoding = "async"; return i });
imgs[0].classList.add("on");
$("#gimg").src = L[1 % L.length];
function nextLoopy() { imgs[li].classList.remove("on"); li = (li + 1) % L.length; imgs[li].classList.add("on") }
setInterval(nextLoopy, C.loopySeconds * 1000);
let sayI = 0;
fr.onclick = e => { nextLoopy(); $("#bub").textContent = C.loopySays[sayI++ % C.loopySays.length]; fr.classList.remove("jump"); void fr.offsetWidth; fr.classList.add("jump"); burst(e.clientX, e.clientY, 40) };

/* ===== 5. CONFETTI + CANDY SHOWER (one canvas, no extra page elements, so it stays smooth) ===== */
const cv = $("#cf"), cx = cv.getContext("2d"); let P = [], run = 0;
const fit = () => { cv.width = innerWidth; cv.height = innerHeight }; fit(); addEventListener("resize", fit);
const SP = C.floaters.map(e => { const c = mk("canvas"); c.width = c.height = 64; const x = c.getContext("2d"); x.font = "46px sans-serif"; x.textAlign = "center"; x.textBaseline = "middle"; x.fillText(e, 32, 36); return c });  // each emoji is drawn once, then reused
function go() { if (!run) { run = 1; requestAnimationFrame(loop) } }
function burst(x, y, n) {
  const K = ["#ff4f9a", "#ffb8d6", "#fff", "#ffd23f", "#c77dff", "#7bdff2"];
  for (let i = 0; i < n; i++) { const a = R(0, 6.28), s = R(3, 11); P.push({ x, y, vx: Math.cos(a) * s, vy: Math.sin(a) * s - 5, w: R(6, 11), h: R(4, 8), r: R(0, 6), vr: R(-.3, .3), c: K[i % 6], l: 1, g: .28, f: .985, d: .009 }) }
  go();
}
function shower(n) { for (let i = 0; i < n; i++) P.push({ x: R(0, cv.width), y: -R(40, 600), vx: R(-.6, .6), vy: R(3, 5.5), g: .02, f: 1, d: 0, r: R(0, 6), vr: R(-.05, .05), z: R(30, 52), s: SP[i % SP.length], l: 1 }); go() }
function loop() {
  cx.clearRect(0, 0, cv.width, cv.height); P = P.filter(p => p.l > 0 && p.y < cv.height + 80);
  P.forEach(p => {
    p.vy += p.g; p.vx *= p.f; p.x += p.vx; p.y += p.vy; p.r += p.vr; p.l -= p.d;
    const c = Math.cos(p.r), s = Math.sin(p.r);
    cx.setTransform(c, s, -s, c, p.x, p.y); cx.globalAlpha = Math.max(p.l, 0);
    if (p.s) cx.drawImage(p.s, -p.z / 2, -p.z / 2, p.z, p.z); else { cx.fillStyle = p.c; cx.fillRect(-p.w / 2, -p.h / 2, p.w, p.h) }
  });
  cx.setTransform(1, 0, 0, 1, 0, 0);
  if (P.length) requestAnimationFrame(loop); else run = 0;
}

/* ===== 6. MUSIC (the song is chosen in config.js; visitors only get an on/off button) ===== */
const A = new Audio(), B = 60 / C.music.bpm, AC = window.AudioContext || window.webkitAudioContext; A.loop = true;
let ac = null, mg = null, tm, playing = false;
try { if (C.music.file.startsWith("synth:")) ac = new AC() } catch (e) { }   // created early so pressing play is instant
function note(m, t, d) {
  const f = 440 * 2 ** ((m - 69) / 12), end = t + d * B + .9;
  [[1, .15], [2, .06]].forEach(([k, g]) => { const o = ac.createOscillator(), v = ac.createGain(); o.frequency.value = f * k; v.gain.setValueAtTime(0, t); v.gain.linearRampToValueAtTime(g, t + .01); v.gain.exponentialRampToValueAtTime(.0001, end); o.connect(v); v.connect(mg); o.start(t); o.stop(end + .1) });
}
function synth(n) {                                    // schedules about one second of notes at a time, so the page never stalls
  let i = 0, t = ac.currentTime + .1;
  (function pump() {
    if (!playing || !mg) return; t = Math.max(t, ac.currentTime + .05);
    while (t < ac.currentTime + 1.2) { const [m, d] = n[i]; note(m, t, d); t += d * B; if (++i === n.length) { i = 0; t += .7 } }
    tm = setTimeout(pump, 400);
  })();
}
function stop() { clearTimeout(tm); A.pause(); if (mg) { mg.disconnect(); mg = null } if (ac) ac.suspend(); playing = false; ui() }
function play() {
  stop(); const f = C.music.file; playing = true;
  if (f.startsWith("synth:")) {
    ac = ac || new AC(); ac.resume(); mg = ac.createGain(); mg.gain.value = C.music.volume; mg.connect(ac.destination);
    synth(C.tunes[f.slice(6)].split(" ").map(x => { const [n, b] = x.split(":"); return [+n, b ? +b : 1] }));
  } else { A.src = f; A.volume = C.music.volume; A.play().catch(() => { }) }
  ui();
}
function ui() { $("#mu").textContent = playing ? "🎵" : "🔇" }
$("#mu").onclick = () => playing ? stop() : play();

/* ===== 7. INTRO SCREEN ===== */
function type() { const m = C.typewriter; let i = 0; (function n() { $("#tw").textContent = m.slice(0, i++); if (i <= m.length) setTimeout(n, 45) })() }
$("#open").onclick = () => {
  $("#gate").classList.add("hide"); document.body.classList.add("go");
  burst(innerWidth / 2, innerHeight / 2, 110); type();
  if (C.music.autoplay) { if (ac) { ac.resume(); setTimeout(play, 200) } else play() }   // phones only allow sound that is unlocked inside the tap, so it is unlocked here and the music follows a moment later
  setTimeout(() => $("#gate").style.display = "none", 900);   // the hidden intro stops animating
};

/* ===== 8. CAKE + CANDY SHOWER ===== */
$("#blow").onclick = () => {
  const c = $(".cake"), o = c.classList.toggle("out");
  $("#blow").textContent = o ? C.relightButton : C.blowButton; $("#wish").textContent = o ? C.wishDone : C.wishIdle;
  if (o) { const r = c.getBoundingClientRect(); burst(r.left + r.width / 2, r.top, 120) }
};
$("#rain").onclick = () => shower(36);

/* ===== 9. EXTRAS: confetti trail, tap hearts, scroll reveal ===== */
let last = 0;
addEventListener("pointermove", e => { const t = performance.now(); if (t - last > 90) { last = t; burst(e.clientX, e.clientY, 2) } });
addEventListener("pointerdown", e => burst(e.clientX, e.clientY, 14));
const io = new IntersectionObserver(es => es.forEach(e => e.isIntersecting && e.target.classList.add("in")), { threshold: .2 });
document.querySelectorAll(".rv").forEach(x => io.observe(x));


/* ===== 10. BALLOON GAME + LETTER + SIGNATURE ===== */
document.title = title;
$("#bTitle").textContent = C.balloonTitle; $("#bMsg").textContent = C.balloonHint;
const BC = ["#ff7ab8", "#ffb3d4", "#ff4f9a", "#c9a0ff", "#ffd966", "#8ee3d8"]; let popped = 0;
function blip(f) {                                     // little pop sound (only while the music is on)
  if (!playing || !ac) return;
  const o = ac.createOscillator(), g = ac.createGain(), t = ac.currentTime;
  o.frequency.setValueAtTime(f, t); o.frequency.exponentialRampToValueAtTime(f / 3, t + .12);
  g.gain.setValueAtTime(.25 * C.music.volume, t); g.gain.exponentialRampToValueAtTime(.001, t + .15);
  o.connect(g); g.connect(ac.destination); o.start(t); o.stop(t + .16);
}

C.balloons.forEach((txt, i) => {
  const b = mk("button", "bl", $("#balloons")); b.style.cssText = `--c:${BC[i % BC.length]};--d:${-i * .5}s`; b.setAttribute("aria-label", "Pop balloon " + (i + 1));
  b.onclick = () => {
    b.classList.add("pop"); popped++; blip(500 + i * 60);
    const r = b.getBoundingClientRect(); burst(r.left + r.width / 2, r.top + r.height / 2, 30);
    const all = popped === C.balloons.length;
    $("#bMsg").textContent = all ? txt + "\n" + C.balloonDone : txt;
    if (all) setTimeout(() => burst(innerWidth / 2, innerHeight / 3, 140), 300);
  };
});
$("#env").textContent = C.envelopeButton; $("#letter").textContent = C.letter; $("#sign").textContent = C.signature;
$("#env").onclick = () => { const o = $("#letterWrap").classList.toggle("open"); $("#env").textContent = o ? C.envelopeClose : C.envelopeButton; if (o) burst(innerWidth / 2, innerHeight / 2, 50) };
$("#from").textContent = C.from ? "— " + C.from : "";
