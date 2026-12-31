// =========================================================
// Portafolio: interacciones (no necesitas editar este archivo)
// =========================================================

// Año actual en el pie de página
document.getElementById("year").textContent = new Date().getFullYear();

// --- Menú móvil ---
const navToggle = document.getElementById("navToggle");
const navMenu = document.getElementById("navMenu");
navToggle.addEventListener("click", () => {
  const open = navMenu.classList.toggle("open");
  navToggle.classList.toggle("open", open);
  navToggle.setAttribute("aria-expanded", open);
});
navMenu.querySelectorAll("a").forEach((link) =>
  link.addEventListener("click", () => {
    navMenu.classList.remove("open");
    navToggle.classList.remove("open");
    navToggle.setAttribute("aria-expanded", false);
  })
);

// --- Borde de la barra al hacer scroll ---
const nav = document.getElementById("nav");
window.addEventListener("scroll", () => nav.classList.toggle("scrolled", window.scrollY > 10));

// --- Efecto de escritura en la profesión ---
const typed = document.getElementById("typed");
const words = typed.dataset.words.split("|").map((w) => w.trim()).filter(Boolean);
let wordIndex = 0, charIndex = 0, deleting = false;
function typeLoop() {
  const word = words[wordIndex];
  typed.textContent = word.slice(0, charIndex);
  if (!deleting && charIndex < word.length) charIndex++;
  else if (deleting && charIndex > 0) charIndex--;
  else if (!deleting) { deleting = true; return setTimeout(typeLoop, 1600); }
  else { deleting = false; wordIndex = (wordIndex + 1) % words.length; }
  setTimeout(typeLoop, deleting ? 45 : 90);
}
if (words.length) typeLoop();

// --- Contadores animados ---
function animateCount(el) {
  const target = parseInt(el.dataset.count, 10) || 0;
  const duration = 1200;
  const start = performance.now();
  function step(now) {
    const p = Math.min((now - start) / duration, 1);
    el.textContent = Math.round(target * (1 - Math.pow(1 - p, 3))).toLocaleString("en-US") + (el.dataset.suffix || "");
    if (p < 1) requestAnimationFrame(step);
  }
  requestAnimationFrame(step);
}

// --- Aparición de elementos al hacer scroll ---
const observer = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (!entry.isIntersecting) return;
      entry.target.classList.add("visible");
      entry.target.querySelectorAll("[data-count]").forEach(animateCount);
      observer.unobserve(entry.target);
    });
  },
  { threshold: 0.15 }
);
document.querySelectorAll(".reveal").forEach((el) => observer.observe(el));

// --- Galería: ver foto en grande ---
const lightbox = document.getElementById("lightbox");
if (lightbox) {
  const lbImg = lightbox.querySelector("img");
  const lbCap = lightbox.querySelector(".lightbox__cap");
  const closeLb = () => { lightbox.hidden = true; document.body.style.overflow = ""; };
  document.querySelectorAll(".gallery__item button").forEach((btn) =>
    btn.addEventListener("click", () => {
      const img = btn.querySelector("img");
      lbImg.src = btn.dataset.full;
      lbImg.alt = img.alt;
      lbCap.textContent = img.alt;
      lightbox.hidden = false;
      document.body.style.overflow = "hidden";
    })
  );
  lightbox.addEventListener("click", (e) => { if (e.target !== lbImg) closeLb(); });
  document.addEventListener("keydown", (e) => { if (e.key === "Escape") closeLb(); });
}
