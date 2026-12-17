"use client";

import { useTheme } from "@/components/ThemeProvider";

export default function ThemeToggle() {
  const { theme, toggleTheme } = useTheme();
  const isDark = theme === "dark";

  return (
    <button
      type="button"
      onClick={toggleTheme}
      aria-label={isDark ? "Switch to light theme" : "Switch to dark theme"}
      className="border-2 border-ink px-3 py-2 font-bold transition-colors hover:bg-ink hover:text-page"
    >
      {isDark ? "Light" : "Dark"}
    </button>
  );
}
