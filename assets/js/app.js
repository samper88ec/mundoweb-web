// Configuración centralizada de los canales de contacto de MundoWeb.
const CONFIG = Object.freeze({
  whatsapp: "+593987165267",
  email: "info@mundoweb.com.ec"
});

const WHATSAPP_MESSAGE = "Hola MundoWeb, quisiera información sobre sus servicios.";
const PLACEHOLDERS = new Set([
  "REEMPLAZAR_NUMERO_WHATSAPP",
  "REEMPLAZAR_CORREO_CONTACTO",
  ""
]);

let animationsStarted = false;

document.addEventListener("DOMContentLoaded", () => {
  setupNavigation();
  setupContactLinks();
  setupCurrentYear();
  startAnimationsWhenReady();
});

window.addEventListener("mundoweb:gsap-ready", startAnimationsWhenReady, { once: true });

function startAnimationsWhenReady() {
  if (window.gsap && window.ScrollTrigger) setupAnimations();
}

function setupNavigation() {
  const header = document.querySelector("[data-header]");
  const toggle = document.querySelector(".menu-toggle");
  const menu = document.querySelector("#main-menu");
  const progress = document.querySelector(".scroll-progress span");

  if (!header || !toggle || !menu) return;

  const closeMenu = () => {
    header.classList.remove("is-open");
    document.body.classList.remove("menu-open");
    toggle.setAttribute("aria-expanded", "false");
    toggle.setAttribute("aria-label", "Abrir menú");
  };

  toggle.addEventListener("click", () => {
    const opening = !header.classList.contains("is-open");
    header.classList.toggle("is-open", opening);
    document.body.classList.toggle("menu-open", opening);
    toggle.setAttribute("aria-expanded", String(opening));
    toggle.setAttribute("aria-label", opening ? "Cerrar menú" : "Abrir menú");
  });

  menu.querySelectorAll("a").forEach(link => link.addEventListener("click", closeMenu));

  document.addEventListener("keydown", event => {
    if (event.key === "Escape") {
      closeMenu();
      toggle.focus();
    }
  });

  let ticking = false;
  const updateScrollUI = () => {
    const scrollable = document.documentElement.scrollHeight - window.innerHeight;
    const ratio = scrollable > 0 ? window.scrollY / scrollable : 0;
    header.classList.toggle("is-scrolled", window.scrollY > 24);
    if (progress) progress.style.transform = `scaleX(${Math.min(1, ratio)})`;
    ticking = false;
  };

  window.addEventListener("scroll", () => {
    if (!ticking) {
      window.requestAnimationFrame(updateScrollUI);
      ticking = true;
    }
  }, { passive: true });

  updateScrollUI();
}

function setupContactLinks() {
  const status = document.querySelector("[data-contact-status]");
  const isConfigured = value => !PLACEHOLDERS.has(value.trim());
  const whatsappReady = isConfigured(CONFIG.whatsapp);
  const emailReady = isConfigured(CONFIG.email);
  const whatsappNumber = CONFIG.whatsapp.replace(/\D/g, "");

  document.querySelectorAll('[data-contact="whatsapp"]').forEach(link => {
    if (whatsappReady && whatsappNumber) {
      link.href = `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(WHATSAPP_MESSAGE)}`;
      link.target = "_blank";
      link.rel = "noopener noreferrer";
      return;
    }

    markAsPending(link, status, "El canal de WhatsApp estará disponible próximamente.");
  });

  document.querySelectorAll('[data-contact="email"]').forEach(link => {
    if (emailReady) {
      link.href = `mailto:${CONFIG.email}?subject=${encodeURIComponent("Consulta desde MundoWeb")}`;
      return;
    }

    markAsPending(link, status, "El correo de contacto estará disponible próximamente.");
  });
}

function markAsPending(link, status, message) {
  link.classList.add("is-unconfigured");
  link.setAttribute("aria-label", `${link.getAttribute("aria-label") || link.textContent.trim()}. ${message}`);
  link.addEventListener("click", event => {
    event.preventDefault();
    const behavior = window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth";
    document.querySelector("#contacto")?.scrollIntoView({ behavior });
    if (status) status.textContent = message;
  });
}

function setupCurrentYear() {
  const year = document.querySelector("[data-year]");
  if (year) year.textContent = String(new Date().getFullYear());
}

function setupAnimations() {
  if (animationsStarted) return;

  const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  if (reduceMotion || !window.gsap || !window.ScrollTrigger) return;

  animationsStarted = true;

  gsap.registerPlugin(ScrollTrigger);

  const intro = gsap.timeline({ defaults: { ease: "power3.out" } });
  intro
    .from(".hero .eyebrow", { y: 24, autoAlpha: 0, duration: .8 })
    .from(".hero-line", { yPercent: 110, autoAlpha: 0, duration: 1.05, stagger: .11 }, "-=.45")
    .from(".hero-lead", { y: 28, autoAlpha: 0, duration: .85 }, "-=.55")
    .from(".hero-actions", { y: 20, autoAlpha: 0, duration: .75 }, "-=.55")
    .from(".hero-system", { scale: .86, rotation: -5, autoAlpha: 0, duration: 1.2 }, "-=1");

  gsap.utils.toArray("[data-reveal]").forEach(element => {
    gsap.from(element, {
      y: 55,
      autoAlpha: 0,
      duration: 1,
      ease: "power3.out",
      scrollTrigger: { trigger: element, start: "top 86%", once: true }
    });
  });

  ScrollTrigger.batch("[data-service]", {
    start: "top 88%",
    once: true,
    onEnter: batch => gsap.from(batch, {
      y: 48,
      autoAlpha: 0,
      duration: .85,
      stagger: .1,
      ease: "power3.out",
      overwrite: true
    })
  });

  gsap.to(".statement-track", {
    xPercent: -18,
    ease: "none",
    scrollTrigger: { trigger: ".statement", start: "top bottom", end: "bottom top", scrub: 1 }
  });

  gsap.to(".parallax-shape", {
    yPercent: 24,
    ease: "none",
    stagger: .1,
    scrollTrigger: { trigger: ".hero", start: "top top", end: "bottom top", scrub: 1.2 }
  });

  const media = gsap.matchMedia();

  media.add("(min-width: 761px)", () => {
    setupExpandingFrames("72vw", "32px", "0px");
  });

  media.add("(max-width: 760px)", () => {
    setupExpandingFrames("92vw", "24px", "0px");
  });

  gsap.utils.toArray(".parallax-image").forEach(image => {
    gsap.fromTo(image,
      { yPercent: -4, scale: 1.06 },
      {
        yPercent: 7,
        scale: 1.12,
        ease: "none",
        scrollTrigger: {
          trigger: image.parentElement,
          start: "top bottom",
          end: "bottom top",
          scrub: 1.2
        }
      }
    );
  });

  gsap.to(".soon-orbit", {
    rotation: 18,
    scale: 1.12,
    ease: "none",
    scrollTrigger: { trigger: ".coming-soon", start: "top bottom", end: "bottom top", scrub: 1.4 }
  });
}

function setupExpandingFrames(fromWidth, fromRadius, toRadius) {
  gsap.utils.toArray("[data-expand-frame]").forEach(frame => {
    gsap.fromTo(frame,
      { width: fromWidth, borderRadius: fromRadius },
      {
        width: () => `${document.documentElement.clientWidth}px`,
        borderRadius: toRadius,
        ease: "none",
        scrollTrigger: {
          trigger: frame,
          start: "top 88%",
          end: "center 38%",
          scrub: 1,
          invalidateOnRefresh: true
        }
      }
    );
  });
}
