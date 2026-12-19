/**
 * The site's only client-side JavaScript. Everything here is progressive
 * enhancement: every page is fully readable and navigable without it.
 *
 * With <ClientRouter />, this module runs once. Per-page setup runs on
 * `astro:page-load`, which fires on first load and after every client-side
 * navigation.
 */

/* ---------------- Theme ---------------- */

function isDark() {
  return document.documentElement.classList.contains("dark");
}

function syncThemeToggle() {
  const label = isDark() ? "Switch to light theme" : "Switch to dark theme";
  document.querySelectorAll("[data-theme-toggle]").forEach((btn) => btn.setAttribute("aria-label", label));
}

function setTheme(dark: boolean) {
  // Suppress colour transitions for the instant of the switch (as before).
  const style = document.createElement("style");
  style.textContent = "*,*::before,*::after{transition:none!important}";
  document.head.appendChild(style);
  document.documentElement.classList.toggle("dark", dark);
  void window.getComputedStyle(style).opacity; // force reflow
  style.remove();
  syncThemeToggle();
}

function readStoredTheme() {
  try {
    return localStorage.getItem("theme");
  } catch {
    return null;
  }
}

function initTheme() {
  // One delegated listener survives client-side navigation.
  document.addEventListener("click", (event) => {
    if (!(event.target as Element).closest("[data-theme-toggle]")) return;
    const dark = !isDark();
    try {
      localStorage.setItem("theme", dark ? "dark" : "light");
    } catch {
      /* storage blocked: the theme still switches for this visit */
    }
    setTheme(dark);
  });

  // Follow OS changes until the visitor makes an explicit choice.
  window.matchMedia("(prefers-color-scheme: dark)").addEventListener("change", (event) => {
    const stored = readStoredTheme();
    if (stored !== "light" && stored !== "dark") setTheme(event.matches);
  });
}

/* ---------------- Staggered fade-in (the original animation) ---------------- */

function animate() {
  document.querySelectorAll(".animate").forEach((element, index) => {
    setTimeout(() => element.classList.add("show"), index * 150);
  });
}

/* ---------------- Scroll state ---------------- */

function onScroll() {
  document.documentElement.classList.toggle("scrolled", window.scrollY > 0);
}

/* ---------------- "Page loaded in …" ---------------- */

function formatDuration(ms: number) {
  if (ms < 1000) return `${ms.toFixed(1)} Ms`;
  const seconds = ms / 1000;
  if (seconds < 60) return `${seconds.toFixed(1)} Sec`;
  return `${(seconds / 60).toFixed(1)} Min`;
}

function showLoadTime() {
  const el = document.getElementById("loadTime");
  const [nav] = performance.getEntriesByType("navigation") as PerformanceNavigationTiming[];
  if (!el || !nav || nav.domContentLoadedEventEnd <= 0) return;
  el.textContent = `Page loaded in ${formatDuration(nav.domContentLoadedEventEnd)}`;
}

/* ---------------- Boot ---------------- */

export function initSite() {
  initTheme();
  document.addEventListener("scroll", onScroll, { passive: true });

  document.addEventListener("astro:page-load", () => {
    syncThemeToggle();
    onScroll();
    animate();
    // The navigation timing is final only after load.
    if (document.readyState === "complete") showLoadTime();
    else window.addEventListener("load", showLoadTime, { once: true });
  });
}
