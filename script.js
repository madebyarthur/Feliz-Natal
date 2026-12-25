(() => {
  "use strict";
  const $ = (id) => document.getElementById(id);
  const calm = matchMedia("(prefers-reduced-motion: reduce)").matches;
  const colors = [ "#ff4d5a", "#4ee08a", "#ffd25c", "#6fc3ff", "#ffffff" ];

  /* Luzes de Natal */
  function buildLights() {
    const box = $("lights");
    box.textContent = "";
    const n = Math.ceil(innerWidth / 48);
    for (let i = 0; i < n; i++) {
      const b = document.createElement("span");
      b.className = "bulb";
      b.style.setProperty("--c", colors[ i % colors.length ]);
      b.style.animationDelay = (i % 5) * 0.45 + "s";
      box.appendChild(b);
    }
  }

  /* Enfeites da árvore */
  const spots = [
    [ 200, 108 ], [ 178, 145 ], [ 224, 138 ], [ 160, 178 ], [ 206, 168 ], [ 245, 182 ], [ 190, 222 ], [ 150, 238 ], [ 240, 228 ],
    [ 118, 268 ], [ 195, 258 ], [ 272, 262 ], [ 165, 290 ], [ 228, 298 ], [ 130, 320 ], [ 262, 318 ], [ 200, 335 ], [ 92, 356 ], [ 158, 352 ], [ 245, 355 ], [ 308, 354 ]
  ];
  spots.forEach(([ x, y ], i) => {
    const c = document.createElementNS("http://www.w3.org/2000/svg", "circle");
    c.setAttribute("cx", x);
    c.setAttribute("cy", y);
    c.setAttribute("r", i % 3 === 0 ? 9 : 6);
    c.setAttribute("fill", colors[ i % colors.length ]);
    c.setAttribute("class", i % 2 ? "orn tw" : "orn");
    c.style.animationDelay = (i % 7) * 0.3 + "s";
    $("ornaments").appendChild(c);
  });

  /* Neve e estrelas (canvas) */
  const canvas = $("sky");
  const ctx = canvas.getContext("2d");
  let w, h, flakes = [], stars = [];

  function resize() {
    const dpr = Math.min(devicePixelRatio || 1, 2);
    const newW = innerWidth, widthChanged = newW !== w;
    w = newW; h = innerHeight;
    canvas.width = w * dpr;
    canvas.height = h * dpr;
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    if (!widthChanged) return; // barra do navegador no celular só muda a altura
    flakes = Array.from({ length: Math.min(160, Math.round(w / 8)) + 30 }, () => ({
      x: Math.random() * w, y: Math.random() * h,
      r: Math.random() * 2.4 + 0.8, v: Math.random() * 0.8 + 0.35, p: Math.random() * 6.3
    }));
    stars = Array.from({ length: Math.min(50, Math.round(w / 20)) }, () => ({
      x: Math.random() * w, y: Math.random() * h * 0.6,
      r: Math.random() * 3 + 1.5, p: Math.random() * 6.3
    }));
    buildLights();
  }

  function star(x, y, r) {
    ctx.beginPath();
    ctx.moveTo(x, y - r);
    ctx.quadraticCurveTo(x, y, x + r, y);
    ctx.quadraticCurveTo(x, y, x, y + r);
    ctx.quadraticCurveTo(x, y, x - r, y);
    ctx.quadraticCurveTo(x, y, x, y - r);
    ctx.fill();
  }

  let last = 0;
  function draw(t) {
    const k = Math.min((t - last) / 16.7, 3); // mesma velocidade em qualquer tela
    last = t;
    ctx.clearRect(0, 0, w, h);
    const fade = Math.max(0, 1 - scrollY / h); // estrelas só no céu do topo
    ctx.fillStyle = "#ffe9a3";
    for (const s of stars) {
      ctx.globalAlpha = fade * (0.25 + 0.65 * Math.abs(Math.sin(t / 900 + s.p)));
      star(s.x, s.y, s.r);
    }
    ctx.globalAlpha = 0.85;
    ctx.fillStyle = "#fff";
    for (const f of flakes) {
      f.y += f.v * k;
      f.x += Math.sin(t / 1400 + f.p) * 0.35 * k;
      if (f.y > h + 5) { f.y = -5; f.x = Math.random() * w; }
      ctx.beginPath();
      ctx.arc(f.x, f.y, f.r, 0, 6.29);
      ctx.fill();
    }
    if (!calm) requestAnimationFrame(draw);
  }
  addEventListener("resize", () => { resize(); if (calm) draw(0); });
  resize();
  requestAnimationFrame(draw);

  /* Música: "Noite Feliz" (1818, domínio público) sintetizada no navegador */
  const notes = { G4: 392, A4: 440, B4: 493.88, C5: 523.25, D5: 587.33, E4: 329.63, E5: 659.25, F5: 698.46, C4: 261.63, D4: 293.66, F4: 349.23 };
  // [nota, duração em tempos]
  const song = [
    [ "G4", 1.5 ], [ "A4", .5 ], [ "G4", 1 ], [ "E4", 3 ], [ "G4", 1.5 ], [ "A4", .5 ], [ "G4", 1 ], [ "E4", 3 ],
    [ "D5", 2 ], [ "D5", 1 ], [ "B4", 3 ], [ "C5", 2 ], [ "C5", 1 ], [ "G4", 3 ],
    [ "A4", 2 ], [ "A4", 1 ], [ "C5", 1.5 ], [ "B4", .5 ], [ "A4", 1 ], [ "G4", 1.5 ], [ "A4", .5 ], [ "G4", 1 ], [ "E4", 3 ],
    [ "A4", 2 ], [ "A4", 1 ], [ "C5", 1.5 ], [ "B4", .5 ], [ "A4", 1 ], [ "G4", 1.5 ], [ "A4", .5 ], [ "G4", 1 ], [ "E4", 3 ],
    [ "D5", 2 ], [ "D5", 1 ], [ "F5", 1.5 ], [ "D5", .5 ], [ "B4", 1 ], [ "C5", 3 ], [ "E5", 3 ],
    [ "C5", 1 ], [ "G4", 1 ], [ "E4", 1 ], [ "G4", 1.5 ], [ "F4", .5 ], [ "D4", 1 ], [ "C4", 3 ]
  ];
  let audio, master, timer, playing = false;

  function tone(freq, start, len) {
    [ [ 1, 0.5 ], [ 2, 0.12 ], [ 3, 0.04 ] ].forEach(([ mult, vol ]) => { // harmônicos: som de caixinha de música
      const o = audio.createOscillator();
      const g = audio.createGain();
      o.frequency.value = freq * mult;
      g.gain.setValueAtTime(0, start);
      g.gain.linearRampToValueAtTime(vol, start + 0.02);
      g.gain.exponentialRampToValueAtTime(0.001, start + len * 1.1);
      o.connect(g).connect(master);
      o.start(start);
      o.stop(start + len * 1.15);
    });
  }

  function playSong() {
    const beat = 0.55;
    let t = audio.currentTime + 0.1;
    for (const [ n, d ] of song) {
      tone(notes[ n ], t, d * beat);
      t += d * beat;
    }
    timer = setTimeout(playSong, (t - audio.currentTime + 1.5) * 1000);
  }

  function setMusic(on) {
    playing = on;
    clearTimeout(timer);
    if (audio) { audio.close(); audio = null; }
    if (on) {
      const Ctx = window.AudioContext || window.webkitAudioContext;
      audio = new Ctx();
      master = audio.createGain();
      master.gain.value = 0.35;
      master.connect(audio.destination);
      audio.resume();
      playSong();
    }
    $("music").setAttribute("aria-pressed", on);
    $("musicLabel").textContent = on ? "Desativar música" : "Ativar música";
  }
  $("music").addEventListener("click", () => setMusic(!playing));

  /* Presente surpresa */
  const dialog = $("giftDialog");

  function burst() {
    if (calm) return;
    const icons = [ "✨", "⭐", "❄️", "🎄", "❤️" ];
    for (let i = 0; i < 28; i++) {
      const s = document.createElement("span");
      const a = Math.random() * Math.PI * 2, d = 80 + Math.random() * 150;
      s.className = "spark";
      s.setAttribute("aria-hidden", "true");
      s.textContent = icons[ i % icons.length ];
      s.style.setProperty("--x", Math.cos(a) * d + "px");
      s.style.setProperty("--y", Math.sin(a) * d + "px");
      s.addEventListener("animationend", () => s.remove());
      dialog.appendChild(s);
    }
  }

  let burstTimer;
  $("surprise").addEventListener("click", () => {
    dialog.classList.remove("opening");
    dialog.showModal();
    void dialog.offsetWidth; // reinicia as animações
    dialog.classList.add("opening");
    burstTimer = setTimeout(burst, calm ? 0 : 900);
  });
  $("close").addEventListener("click", () => dialog.close());
  dialog.addEventListener("click", (e) => {
    if (e.target !== dialog) return;
    const r = dialog.getBoundingClientRect();
    if (e.clientX < r.left || e.clientX > r.right || e.clientY < r.top || e.clientY > r.bottom) dialog.close();
  });
  dialog.addEventListener("close", () => clearTimeout(burstTimer));

  /* Transição ao rolar */
  if ("IntersectionObserver" in window) {
    const io = new IntersectionObserver((entries) => {
      entries.forEach((e) => {
        if (e.isIntersecting) { e.target.classList.add("in"); io.unobserve(e.target); }
      });
    }, { threshold: 0.25 });
    document.querySelectorAll(".reveal").forEach((el) => io.observe(el));
  }
})();
