/* =========================================================
   ANIMATIONS — efeitos visuais
   Cada efeito é uma função independente: para desligar um,
   basta comentar a chamada no final do arquivo.
   ========================================================= */

const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
const isTouch = window.matchMedia("(hover: none)").matches;

/* ---------- 1. Elementos que aparecem ao rolar ---------- */
function initReveal() {
  const items = document.querySelectorAll("[data-reveal], [data-split]");
  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.15, rootMargin: "0px 0px -60px 0px" }
  );
  items.forEach((el) => observer.observe(el));
}

/* ---------- 2. Títulos que surgem palavra por palavra ---------- */
function initSplitText() {
  document.querySelectorAll("[data-split]").forEach((el) => {
    let i = 0;
    const wrap = (node) => {
      [...node.childNodes].forEach((child) => {
        if (child.nodeType === Node.TEXT_NODE) {
          const frag = document.createDocumentFragment();
          child.textContent.split(/(\s+)/).forEach((part) => {
            if (!part) return;
            if (/^\s+$/.test(part)) return frag.append(" ");
            const outer = document.createElement("span");
            outer.className = "split-word";
            const inner = document.createElement("span");
            inner.textContent = part;
            inner.style.setProperty("--delay", `${(i++ * 0.06).toFixed(2)}s`);
            outer.append(inner);
            frag.append(outer);
          });
          child.replaceWith(frag);
        } else if (child.nodeName !== "BR") {
          wrap(child);
        }
      });
    };
    wrap(el);
  });
}

/* ---------- 3. Rede de partículas conectadas no hero ---------- */
function initHeroCanvas() {
  const canvas = document.querySelector(".hero__canvas");
  if (!canvas || reduceMotion) return;
  const ctx = canvas.getContext("2d");
  const mouse = { x: -9999, y: -9999 };
  let points = [];
  let w, h, dpr, running = true;

  const resize = () => {
    dpr = Math.min(window.devicePixelRatio || 1, 2);
    w = canvas.offsetWidth;
    h = canvas.offsetHeight;
    canvas.width = w * dpr;
    canvas.height = h * dpr;
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    const count = Math.round(Math.min(90, (w * h) / 16000));
    points = Array.from({ length: count }, () => ({
      x: Math.random() * w,
      y: Math.random() * h,
      vx: (Math.random() - 0.5) * 0.35,
      vy: (Math.random() - 0.5) * 0.35,
      r: Math.random() * 1.6 + 0.6,
    }));
  };

  const draw = () => {
    if (!running) return;
    ctx.clearRect(0, 0, w, h);
    const maxDist = 140;

    for (const p of points) {
      p.x += p.vx;
      p.y += p.vy;
      if (p.x < 0 || p.x > w) p.vx *= -1;
      if (p.y < 0 || p.y > h) p.vy *= -1;

      // o mouse "puxa" levemente os pontos
      const dx = mouse.x - p.x, dy = mouse.y - p.y;
      const dm = Math.hypot(dx, dy);
      if (dm < 180) { p.x += dx * 0.004; p.y += dy * 0.004; }
    }

    for (let i = 0; i < points.length; i++) {
      const a = points[i];
      for (let j = i + 1; j < points.length; j++) {
        const b = points[j];
        const d = Math.hypot(a.x - b.x, a.y - b.y);
        if (d < maxDist) {
          ctx.strokeStyle = `rgba(91, 198, 240, ${0.18 * (1 - d / maxDist)})`;
          ctx.lineWidth = 0.7;
          ctx.beginPath(); ctx.moveTo(a.x, a.y); ctx.lineTo(b.x, b.y); ctx.stroke();
        }
      }
      const dm = Math.hypot(mouse.x - a.x, mouse.y - a.y);
      if (dm < 180) {
        ctx.strokeStyle = `rgba(43, 211, 154, ${0.45 * (1 - dm / 180)})`;
        ctx.beginPath(); ctx.moveTo(a.x, a.y); ctx.lineTo(mouse.x, mouse.y); ctx.stroke();
      }
      ctx.fillStyle = "rgba(190, 230, 255, .7)";
      ctx.beginPath(); ctx.arc(a.x, a.y, a.r, 0, Math.PI * 2); ctx.fill();
    }
    requestAnimationFrame(draw);
  };

  const hero = canvas.parentElement;
  hero.addEventListener("pointermove", (e) => {
    const r = canvas.getBoundingClientRect();
    mouse.x = e.clientX - r.left;
    mouse.y = e.clientY - r.top;
  });
  hero.addEventListener("pointerleave", () => { mouse.x = mouse.y = -9999; });

  // pausa quando o hero sai da tela (economiza bateria)
  new IntersectionObserver(([e]) => {
    const was = running;
    running = e.isIntersecting;
    if (running && !was) requestAnimationFrame(draw);
  }).observe(hero);

  window.addEventListener("resize", resize);
  resize();
  draw();
}

/* ---------- 4. Parallax suave ---------- */
function initParallax() {
  if (reduceMotion) return;
  const items = [...document.querySelectorAll("[data-parallax]")];
  if (!items.length) return;
  let ticking = false;

  const update = () => {
    const vh = window.innerHeight;
    items.forEach((el) => {
      const speed = parseFloat(el.dataset.parallax) || 0.15;
      const r = el.parentElement.getBoundingClientRect();
      if (r.bottom < 0 || r.top > vh) return;
      const offset = (r.top + r.height / 2 - vh / 2) * speed;
      el.style.transform = `translate3d(0, ${offset.toFixed(1)}px, 0)`;
    });
    ticking = false;
  };

  window.addEventListener("scroll", () => {
    if (!ticking) { requestAnimationFrame(update); ticking = true; }
  }, { passive: true });
  update();
}

/* ---------- 5. Caixas com data-tilt: luz que segue o mouse + inclinação 3D ---------- */
function initTilt() {
  if (isTouch) return;
  document.querySelectorAll("[data-tilt]").forEach((box) => {
    const strength = parseFloat(box.dataset.tilt) || 6; // graus máximos de inclinação
    box.addEventListener("pointermove", (e) => {
      const r = box.getBoundingClientRect();
      const x = e.clientX - r.left, y = e.clientY - r.top;
      box.style.setProperty("--mx", `${x}px`);
      box.style.setProperty("--my", `${y}px`);
      if (!reduceMotion) {
        const rx = ((y / r.height) - 0.5) * -strength;
        const ry = ((x / r.width) - 0.5) * strength;
        box.style.transform = `perspective(1000px) rotateX(${rx}deg) rotateY(${ry}deg) translateY(-4px)`;
      }
    });
    box.addEventListener("pointerleave", () => { box.style.transform = ""; });
  });
}

/* ---------- 6. Botões magnéticos ---------- */
function initMagnetic() {
  if (isTouch || reduceMotion) return;
  document.querySelectorAll("[data-magnetic]").forEach((el) => {
    el.addEventListener("pointermove", (e) => {
      const r = el.getBoundingClientRect();
      const x = (e.clientX - r.left - r.width / 2) * 0.25;
      const y = (e.clientY - r.top - r.height / 2) * 0.35;
      el.style.transform = `translate(${x}px, ${y}px)`;
    });
    el.addEventListener("pointerleave", () => { el.style.transform = ""; });
  });
}

/* ---------- 7. Linha do método que avança com a rolagem ---------- */
function initSteps() {
  const wrap = document.querySelector(".steps");
  if (!wrap) return;
  const line = wrap.querySelector(".steps__line span");
  const steps = [...wrap.querySelectorAll(".step")];

  const update = () => {
    const r = wrap.getBoundingClientRect();
    const vh = window.innerHeight;
    const progress = Math.min(1, Math.max(0, (vh * 0.8 - r.top) / (vh * 0.5)));
    if (line) line.style.transform = `scaleX(${progress})`;
    steps.forEach((s, i) => s.classList.toggle("is-active", progress >= (i + 0.5) / steps.length || (progress > 0 && i === 0)));
  };
  window.addEventListener("scroll", () => requestAnimationFrame(update), { passive: true });
  update();
}

/* ---------- 8. Barra de progresso de leitura ---------- */
function initScrollProgress() {
  const bar = document.querySelector(".scroll-progress");
  if (!bar) return;
  const update = () => {
    const max = document.documentElement.scrollHeight - window.innerHeight;
    bar.style.transform = `scaleX(${max > 0 ? window.scrollY / max : 0})`;
  };
  window.addEventListener("scroll", () => requestAnimationFrame(update), { passive: true });
  update();
}

/* ---------- Inicialização ---------- */
initSplitText();
initReveal();
initHeroCanvas();
initParallax();
initTilt();
initMagnetic();
initSteps();
initScrollProgress();
