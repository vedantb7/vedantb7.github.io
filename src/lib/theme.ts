import { useEffect, useState } from "react";

export type Theme = "dark" | "light";

const read = (): Theme => (document.documentElement.dataset.theme === "light" ? "light" : "dark");

/** Dark is the default; the toggle stores the choice. */
export function useTheme() {
  const [theme, setTheme] = useState<Theme>(read);

  useEffect(() => {
    document.documentElement.dataset.theme = theme;
    document.querySelector('meta[name="theme-color"]')?.setAttribute("content", theme === "dark" ? "#0D1B2A" : "#EDF2F6");
    try {
      localStorage.setItem("theme", theme);
    } catch {
      /* storage blocked: theme still applies for this visit */
    }
  }, [theme]);

  return [theme, () => setTheme((t) => (t === "dark" ? "light" : "dark"))] as const;
}

/** Reads a CSS custom property from the root (used by the canvas). */
export const cssVar = (name: string) =>
  getComputedStyle(document.documentElement).getPropertyValue(name).trim();
