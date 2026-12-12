"use client";

import { createContext, useCallback, useContext, useEffect, useRef, useState } from "react";
import { resolveTheme, THEME_STORAGE_KEY, type Theme } from "@/lib/theme";

const ThemeContext = createContext<{ theme: Theme; toggleTheme: () => void; effects: boolean; toggleEffects: () => void }>({
  theme: "dark",
  toggleTheme: () => {},
  effects: true,
  toggleEffects: () => {}
});

export function ThemeProvider({ children }: { children: React.ReactNode }) {
  const [theme, setTheme] = useState<Theme>("dark");
  const [effects, setEffects] = useState(true);
  const preference = useRef<string | null>(null);
  const applyTheme = useCallback((next: Theme) => {
    document.documentElement.dataset.theme = next;
    setTheme(next);
  }, []);

  useEffect(() => {
    const system = window.matchMedia("(prefers-color-scheme: dark)");
    try { preference.current = localStorage.getItem(THEME_STORAGE_KEY); } catch {}
    applyTheme(resolveTheme(preference.current, system.matches));
    const onSystemChange = () => {
      if (preference.current !== "light" && preference.current !== "dark") {
        applyTheme(resolveTheme(null, system.matches));
      }
    };
    const onStorageChange = (event: StorageEvent) => {
      if (event.key !== THEME_STORAGE_KEY && event.key !== null) return;
      preference.current = event.newValue;
      applyTheme(resolveTheme(event.newValue, system.matches));
    };
    system.addEventListener("change", onSystemChange);
    window.addEventListener("storage", onStorageChange);
    return () => {
      system.removeEventListener("change", onSystemChange);
      window.removeEventListener("storage", onStorageChange);
    };
  }, [applyTheme]);

  const toggleTheme = () => {
    const next = theme === "dark" ? "light" : "dark";
    preference.current = next;
    try { localStorage.setItem(THEME_STORAGE_KEY, next); } catch {}
    applyTheme(next);
  };

  return <ThemeContext.Provider value={{ theme, toggleTheme, effects, toggleEffects: () => setEffects(value => !value) }}>{children}</ThemeContext.Provider>;
}

export const useTheme = () => useContext(ThemeContext);
