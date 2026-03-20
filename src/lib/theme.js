const THEME_KEY = "theme";

export const ThemeMode = {
  LIGHT: "light",
  DARK: "dark",
};

export function getStoredTheme() {
  try {
    return localStorage.getItem(THEME_KEY);
  } catch {
    return null;
  }
}

export function storeTheme(theme) {
  try {
    localStorage.setItem(THEME_KEY, theme);
  } catch {
    // Ignore if storage isn't available
  }
}

export function getPreferredTheme() {
  if (typeof window === "undefined") return ThemeMode.LIGHT;

  return window.matchMedia("(prefers-color-scheme: dark)").matches
    ? ThemeMode.DARK
    : ThemeMode.LIGHT;
}

export function getInitialTheme() {
  const stored = getStoredTheme();
  if (stored === ThemeMode.LIGHT || stored === ThemeMode.DARK) return stored;
  return getPreferredTheme();
}

export function applyTheme(theme) {
  const root = document.documentElement;
  if (!root) return;

  if (theme === ThemeMode.DARK) {
    root.classList.add("dark");
  } else {
    root.classList.remove("dark");
  }
  storeTheme(theme);
}

export function toggleTheme(current) {
  const next = current === ThemeMode.DARK ? ThemeMode.LIGHT : ThemeMode.DARK;
  applyTheme(next);
  return next;
}
