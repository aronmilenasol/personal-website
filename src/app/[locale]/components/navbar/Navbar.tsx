"use client";

import { useState, useEffect } from "react";
import { FaBars, FaTimes } from "react-icons/fa";
import { useTranslations, useLocale } from "next-intl";
import { Link, usePathname } from "@/i18n/routing";
import ThemeSwitcher from "./ThemeSwitcher";

const Navbar = () => {
  const t = useTranslations("Navbar");
  const locale = useLocale();
  const pathname = usePathname();
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 10);
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const changeLocale = (newLocale: string) => {
    const currentPath = window.location.pathname;
    const newPath = `/${newLocale}${currentPath.replace(`/${locale}`, "")}`;
    window.location.href = newPath;
  };

  const navLinks = [
    { label: t("projects"), href: "/projects" },
    { label: t("resume"), href: "/resume" },
    { label: t("blog"), href: "/blog" },
  ];

  const isActive = (href: string) => pathname === href;
  const closeMenu = () => setMenuOpen(false);

  return (
    <header
      className={`sticky top-0 z-50 border-b transition-all duration-300 ${scrolled ? "navbar-scrolled shadow-sm" : ""}`}
      style={{
        backgroundColor: "var(--color-nav-bg)",
        color: "var(--color-nav-text)",
        borderBottom: "1px solid var(--color-nav-border)",
      }}
    >
      <nav className="mx-auto max-w-6xl px-6 py-3">
        <div className="flex items-center justify-between md:hidden">
          <Link
            href="/"
            locale={locale}
            className="text-sm font-semibold tracking-tight transition-opacity hover:opacity-75"
            style={{ color: "var(--color-nav-text)" }}
            onClick={closeMenu}
          >
            <span className="mr-1" style={{ color: "var(--color-accent)" }}>●</span>
            milena.sol
          </Link>
          <button
            type="button"
            style={{ color: "var(--color-nav-text)" }}
            className="flex h-10 w-10 items-center justify-center rounded-full border transition-colors hover:border-[var(--color-accent)] hover:text-[var(--color-accent)]"
            onClick={() => setMenuOpen(!menuOpen)}
            aria-label={t("toggle-menu")}
            aria-expanded={menuOpen}
            aria-controls="primary-navigation"
          >
            {menuOpen ? <FaTimes size={18} /> : <FaBars size={18} />}
          </button>
        </div>

        <ul
          id="primary-navigation"
          className={`${menuOpen ? "flex" : "hidden"} mt-3 flex-col items-stretch gap-1 md:mt-0 md:flex md:flex-row md:items-center md:gap-7`}
        >
          <li className="mr-auto hidden md:block">
            <Link
              href="/"
              locale={locale}
              className="flex items-center gap-2 text-sm font-semibold tracking-tight transition-opacity hover:opacity-75"
              style={{ color: "var(--color-nav-text)" }}
              onClick={closeMenu}
            >
              <span
                className="flex h-8 w-8 items-center justify-center rounded-full"
                style={{
                  color: "var(--color-accent)",
                  backgroundColor: "var(--color-accent-glow)",
                }}
                aria-hidden="true"
              >
                ●
              </span>
              milena.sol
            </Link>
          </li>
          {navLinks.map((link) => (
            <li key={link.href}>
              <Link
                href={link.href}
                locale={locale}
                className={`block rounded-lg px-3 py-2 text-sm font-medium transition-colors md:px-0 md:py-1 ${isActive(link.href) ? "" : "hover:text-[var(--color-accent)]"}`}
                style={{
                  color: isActive(link.href)
                    ? "var(--color-accent)"
                    : "var(--color-nav-text)",
                  backgroundColor: menuOpen && isActive(link.href)
                    ? "var(--color-accent-glow)"
                    : "transparent",
                }}
                aria-current={isActive(link.href) ? "page" : undefined}
                onClick={closeMenu}
              >
                {link.label}
              </Link>
            </li>
          ))}
          <li className="my-2 border-t md:my-0 md:h-5 md:border-l md:border-t-0" style={{ borderColor: "var(--color-nav-border)" }} />
          <li className="flex items-center gap-3 px-3 py-2 md:px-0 md:py-0">
            <button
              onClick={() => changeLocale(locale === "en" ? "es" : "en")}
              className="rounded-full border px-3 py-1.5 text-xs font-semibold transition-colors hover:border-[var(--color-accent)] hover:text-[var(--color-accent)]"
              style={{
                color: "var(--color-nav-text)",
                border: "1px solid var(--color-nav-border)",
              }}
              aria-label={locale === "en" ? "Switch to Spanish" : "Cambiar a inglés"}
            >
              {locale === "en" ? "ES" : "EN"}
            </button>
            <ThemeSwitcher />
          </li>
        </ul>
      </nav>
    </header>
  );
};

export default Navbar;
