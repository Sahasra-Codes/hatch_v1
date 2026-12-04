import { useEffect, useState } from "react";
import { Moon, Sun } from "lucide-react";

export function ThemeToggle() {
  const [dark, setDark] = useState(
    () => document.documentElement.dataset.theme === "dark",
  );

  useEffect(() => {
    const preference = window.matchMedia("(prefers-color-scheme: dark)");
    function followSystem(event: MediaQueryListEvent) {
      if (document.documentElement.hasAttribute("data-theme-manual")) return;
      document.documentElement.dataset.theme = event.matches ? "dark" : "light";
      setDark(event.matches);
    }
    preference.addEventListener("change", followSystem);
    return () => preference.removeEventListener("change", followSystem);
  }, []);

  function toggleTheme() {
    const theme = dark ? "light" : "dark";
    document.documentElement.dataset.theme = theme;
    document.documentElement.setAttribute("data-theme-manual", "");
    try {
      localStorage.setItem("hatch-theme", theme);
    } catch {
      // The current page can still switch themes when storage is unavailable.
    }
    setDark(!dark);
  }

  return (
    <button
      type="button"
      aria-label="Dark mode"
      aria-pressed={dark}
      title={dark ? "Switch to light mode" : "Switch to dark mode"}
      onClick={toggleTheme}
      className="grid size-9 shrink-0 place-items-center rounded-xl border border-(--border) bg-(--surface-raised) text-accent hover:bg-(--accent-soft)"
    >
      {dark ? (
        <Sun size={17} aria-hidden="true" />
      ) : (
        <Moon size={17} aria-hidden="true" />
      )}
    </button>
  );
}
