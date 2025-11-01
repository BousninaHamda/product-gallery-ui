// THEME TOGGLE (respects system and saves preference)
const root = document.documentElement;
const btn = document.getElementById("theme-toggle");

function applyTheme(theme) {
  if (theme === "dark") root.setAttribute("data-theme", "dark");
  else root.removeAttribute("data-theme");
  btn.setAttribute("aria-pressed", theme === "dark");
}

// read saved pref or system
const saved = localStorage.getItem("theme");
if (saved) {
  applyTheme(saved);
} else {
  const prefersDark =
    window.matchMedia &&
    window.matchMedia("(prefers-color-scheme: dark)").matches;
  if (prefersDark) applyTheme("dark");
}

btn.addEventListener("click", () => {
  const isDark = root.getAttribute("data-theme") === "dark";
  const next = isDark ? "light" : "dark";
  applyTheme(next === "dark" ? "dark" : "light");
  localStorage.setItem("theme", next === "dark" ? "dark" : "light");
});

// FADE-IN WITH INTERSECTION OBSERVER + STAGGER
const cards = document.querySelectorAll(".card.fade-in");
const io = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        const el = entry.target;
        const idx = Number(el.dataset.index) || 0;
        // stagger based on index
        setTimeout(() => el.classList.add("visible"), idx * 120);
        io.unobserve(el);
      }
    });
  },
  { threshold: 0.12 }
);

cards.forEach((c) => io.observe(c));

// keyboard accessibility: reveal overlay on focus
cards.forEach((card) => {
  card.addEventListener("focus", () => card.classList.add("visible"));
});

// OPTIONAL: keyboard support for Buy buttons (Enter triggers)
document.addEventListener("click", (e) => {
  if (e.target.matches(".btn.primary")) {
    const name = e.target.closest(".card").querySelector(".title").textContent;
    alert('Added "' + name + '" to cart');
  }
});
