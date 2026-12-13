"use client";
import { useTheme } from "next-themes";
import { useEffect, useState } from "react";
import { Sun, Moon } from "lucide-react";
import { useTranslations } from "next-intl";

const ThemeSwitcher = () => {
  const t = useTranslations("Navbar");
  const [mounted, setMounted] = useState(false);
  const { systemTheme, theme, setTheme } = useTheme();

  useEffect(() => setMounted(true), []);
  if (!mounted) return <div className="w-8 h-8" />;

  const currentTheme = theme === "system" ? systemTheme : theme;
  const isDark = currentTheme === "dark";

  return (
    <button
      onClick={() => setTheme(isDark ? "light" : "dark")}
      type="button"
      className="flex h-9 w-9 items-center justify-center rounded-full border transition-colors hover:border-[var(--color-accent)] hover:text-[var(--color-accent)]"
      style={{
        color: "var(--color-nav-text)",
        border: "1px solid var(--color-nav-border)",
      }}
      aria-label={t(isDark ? "theme-to-light" : "theme-to-dark")}
      title={t(isDark ? "theme-to-light" : "theme-to-dark")}
    >
      {isDark ? <Sun size={14} /> : <Moon size={14} />}
    </button>
  );
};

export default ThemeSwitcher;
