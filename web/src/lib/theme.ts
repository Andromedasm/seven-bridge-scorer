export type Theme = "corporate" | "night";
const KEY = "sb_theme";

export function getSystemTheme(): Theme {
  return window.matchMedia?.("(prefers-color-scheme: dark)").matches ? "night" : "corporate";
}

export function getSavedTheme(): Theme | null {
  const v = localStorage.getItem(KEY);
  return v === "corporate" || v === "night" ? v : null;
}

export function applyTheme(theme: Theme) {
  document.documentElement.setAttribute("data-theme", theme);
  localStorage.setItem(KEY, theme);
}

export function initTheme() {
  const saved = getSavedTheme();
  applyTheme(saved ?? getSystemTheme());
}

