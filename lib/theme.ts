export type Theme = "light" | "dark";
export const THEME_STORAGE_KEY = "portfolio-theme";

export function resolveTheme(saved: string | null, prefersDark: boolean): Theme {
  return saved === "light" || saved === "dark" ? saved : prefersDark ? "dark" : "light";
}

// Runs before first paint so a remembered choice doesn't flash the other theme.
// No visitor data is interpolated into this script.
export const themeBootstrap = `(() => {
  let theme = window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';
  try {
    const saved = localStorage.getItem('${THEME_STORAGE_KEY}');
    if (saved === 'light' || saved === 'dark') theme = saved;
  } catch {}
  document.documentElement.dataset.theme = theme;
})();`;
