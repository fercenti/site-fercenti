/* =========================================================
   MAIN — comportamento geral do site
   ========================================================= */

/* ---------- Header muda ao rolar + botão flutuante do WhatsApp ---------- */
const header = document.querySelector(".header");
const waFloat = document.querySelector(".wa-float");
const ctaSection = document.querySelector("#contato");
let waReady = false; // o botão entra logo depois da animação do título do hero
const onScroll = () => {
  header.classList.toggle("is-scrolled", window.scrollY > 40);
  // visível desde o hero; some a partir da seção de contato (que já tem o botão) até o rodapé
  if (waFloat) {
    const ctaRect = ctaSection?.getBoundingClientRect();
    const atCta = ctaRect && ctaRect.top < window.innerHeight * 0.7;
    waFloat.classList.toggle("is-visible", waReady && !atCta);
  }
};
window.addEventListener("scroll", onScroll, { passive: true });
onScroll();
setTimeout(() => { waReady = true; onScroll(); }, 1200);

/* ---------- Menu mobile ---------- */
const toggle = document.querySelector(".menu-toggle");
toggle?.addEventListener("click", () => {
  const open = document.body.classList.toggle("menu-open");
  toggle.setAttribute("aria-expanded", open);
});
document.querySelectorAll(".nav a").forEach((a) =>
  a.addEventListener("click", () => {
    document.body.classList.remove("menu-open");
    toggle?.setAttribute("aria-expanded", "false");
  })
);

/* ---------- Submenu de Serviços (toque e teclado) ---------- */
document.querySelectorAll(".has-sub").forEach((item) => {
  const btn = item.querySelector(".nav__sub-toggle");
  btn?.addEventListener("click", (e) => {
    e.stopPropagation();
    const open = item.classList.toggle("is-open");
    btn.setAttribute("aria-expanded", open);
  });
});
document.addEventListener("click", (e) => {
  document.querySelectorAll(".has-sub.is-open").forEach((item) => {
    if (!item.contains(e.target)) {
      item.classList.remove("is-open");
      item.querySelector(".nav__sub-toggle")?.setAttribute("aria-expanded", "false");
    }
  });
});

/* ---------- FAQ: abre e fecha suave, uma pergunta aberta por vez ---------- */
const faqReduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
const faqAnim = new WeakMap();

// anima a altura da resposta; devolve uma Promise que termina junto com a animação
function faqSet(item, open) {
  const answer = item.querySelector(".faq__answer");
  item.dataset.closing = open ? "" : "1";
  if (!answer || faqReduce || !answer.animate) {
    item.open = open;
    item.dataset.closing = "";
    return Promise.resolve();
  }
  // parte da altura atual (inclusive se estava no meio de outra animação)
  const start = item.open ? answer.getBoundingClientRect().height : 0;
  faqAnim.get(item)?.cancel();
  answer.style.overflow = "hidden";
  if (open) item.open = true;
  const end = open ? answer.scrollHeight : 0;
  const anim = answer.animate(
    [{ height: `${start}px`, opacity: open ? 0 : 1 }, { height: `${end}px`, opacity: open ? 1 : 0 }],
    { duration: open ? 380 : 280, easing: "cubic-bezier(.22, 1, .36, 1)" }
  );
  faqAnim.set(item, anim);
  return new Promise((resolve) => {
    anim.onfinish = () => {
      if (!open) item.open = false;
      item.dataset.closing = "";
      answer.style.overflow = "";
      faqAnim.delete(item);
      resolve();
    };
    anim.oncancel = resolve;
  });
}

document.querySelectorAll(".faq__list").forEach((list) => {
  const items = [...list.querySelectorAll(".faq__item")];
  let clickId = 0; // ignora etapas de cliques antigos quando a pessoa clica rápido
  items.forEach((item) => {
    item.querySelector("summary").addEventListener("click", async (e) => {
      e.preventDefault();
      const id = ++clickId;
      const opening = !item.open || item.dataset.closing === "1";
      if (!opening) { faqSet(item, false); return; }
      // 1º recolhe a pergunta que estava aberta…
      const others = items.filter((o) => o !== item && o.open);
      await Promise.all(others.map((o) => faqSet(o, false)));
      // …e só depois abre a nova
      if (id === clickId) faqSet(item, true);
    });
  });
});

/* ---------- Link ativo no menu conforme a seção visível ---------- */
const navLinks = [...document.querySelectorAll(".nav__links a[href^='#']")];
const sections = navLinks.map((a) => document.querySelector(a.getAttribute("href"))).filter(Boolean);
const sectionObserver = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (!entry.isIntersecting) return;
      navLinks.forEach((a) => a.classList.toggle("is-active", a.getAttribute("href") === "#" + entry.target.id));
    });
  },
  { rootMargin: "-45% 0px -50% 0px" }
);
sections.forEach((s) => sectionObserver.observe(s));

/* ---------- Ano no rodapé ---------- */
const year = document.querySelector("[data-year]");
if (year) year.textContent = new Date().getFullYear();

