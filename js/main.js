/* =========================================================
   MAIN — comportamento geral do site
   ========================================================= */

/* ---------- Header muda ao rolar + botão flutuante do WhatsApp ---------- */
const header = document.querySelector(".header");
const waFloat = document.querySelector(".wa-float");
const ctaSection = document.querySelector("#contato");
const onScroll = () => {
  header.classList.toggle("is-scrolled", window.scrollY > 40);
  // aparece depois do hero e some a partir da seção de contato (que já tem o botão) até o rodapé
  if (waFloat) {
    const pastHero = window.scrollY > window.innerHeight * 0.8;
    const ctaRect = ctaSection?.getBoundingClientRect();
    const atCta = ctaRect && ctaRect.top < window.innerHeight * 0.7;
    waFloat.classList.toggle("is-visible", pastHero && !atCta);
  }
};
window.addEventListener("scroll", onScroll, { passive: true });
onScroll();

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

