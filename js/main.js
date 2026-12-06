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

