"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { Dictionary } from "@/content/en";
import { LanguageToggle } from "./LanguageToggle";
import { Button } from "./Button";
import { useUIState } from "./UIStateProvider";

interface NavbarProps {
  dict: Dictionary;
  locale: "en" | "ar";
}

const navLinks = [
  { key: "journeys", href: "#journeys" },
  { key: "about", href: "#about" },
  { key: "guides", href: "#guides" },
  { key: "faq", href: "#faq" },
  { key: "contact", href: "#contact" },
] as const;

const sectionIds = navLinks.map((l) => l.href.slice(1));

export function Navbar({ dict, locale }: NavbarProps) {
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [activeSection, setActiveSection] = useState<string>("");
  const { setMobileMenuOpen } = useUIState();

  const isHome = pathname === "/" || pathname === "/ar";

  useEffect(() => {
    setMobileMenuOpen(mobileOpen);
  }, [mobileOpen, setMobileMenuOpen]);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Track the section currently in view so the language toggle can keep it.
  useEffect(() => {
    if (!isHome) return;
    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((e) => e.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0];
        if (visible) {
          setActiveSection(`#${visible.target.id}`);
        }
      },
      { rootMargin: "-40% 0px -55% 0px", threshold: [0, 0.25, 0.5, 0.75, 1] }
    );

    sectionIds.forEach((id) => {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    });

    return () => observer.disconnect();
  }, [isHome]);

  const transparent = isHome && !scrolled;
  const logoSrc = transparent ? "/images/logo-white.png" : "/images/logo-pine.png";

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-colors duration-300 ${
        transparent
          ? "bg-transparent text-white"
          : "bg-sand/95 text-pine shadow-sm backdrop-blur"
      }`}
    >
      <nav
        className="mx-auto flex max-w-7xl items-center justify-between gap-2 px-4 py-3 md:px-6"
        aria-label={locale === "en" ? "Main navigation" : "التنقل الرئيسي"}
      >
        <Link href={locale === "en" ? "/" : "/ar"} className="relative h-8 w-26 shrink-0 md:h-11 md:w-40">
          <Image
            src={logoSrc}
            alt="Noma"
            fill
            className="object-contain object-start"
            priority
          />
        </Link>

        {/* Desktop links */}
        <div className="hidden items-center gap-1 lg:flex">
          {navLinks.map((link) => (
            <Link
              key={link.key}
              href={link.href}
              className="rounded-full px-3 py-2 text-base font-medium hover:bg-pine/5 lg:text-lg"
            >
              {dict.nav[link.key]}
            </Link>
          ))}
          <LanguageToggle currentLocale={locale} activeSection={activeSection}>
            {dict.nav.toggleLang}
          </LanguageToggle>
        </div>

        {/* Desktop book button */}
        <div className="hidden lg:block">
          <Button
            href="#book"
            variant="primary"
            className={`text-base ${transparent ? "bg-glow text-pine hover:bg-glow/90" : ""}`}
          >
            {dict.nav.book}
          </Button>
        </div>

        {/* Mobile controls: language toggle + book + hamburger */}
        <div className="flex shrink-0 items-center gap-2 lg:hidden">
          <LanguageToggle currentLocale={locale} activeSection={activeSection}>
            {dict.nav.toggleLang}
          </LanguageToggle>
          <Button
            href="#book"
            variant="primary"
            className="px-2.5 py-2.5 text-sm"
          >
            {dict.nav.book}
          </Button>
          <button
            type="button"
            onClick={() => setMobileOpen((v) => !v)}
            className="flex h-11 w-11 items-center justify-center rounded-full hover:bg-pine/5"
            aria-expanded={mobileOpen}
            aria-controls="mobile-menu"
            aria-label={mobileOpen ? "Close menu" : "Open menu"}
          >
            <svg
              className="h-6 w-6"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
              strokeWidth={2}
            >
              {mobileOpen ? (
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="M6 18L18 6M6 6l12 12"
                />
              ) : (
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="M4 6h16M4 12h16M4 18h16"
                />
              )}
            </svg>
          </button>
        </div>
      </nav>

      {/* Mobile menu */}
      {mobileOpen && (
        <div
          id="mobile-menu"
          className={`border-t px-4 pb-6 pt-2 lg:hidden ${
            transparent ? "border-white/20 bg-pine/90" : "border-pine/10 bg-sand"
          }`}
        >
          <div className="flex flex-col gap-2">
            {navLinks.map((link) => (
              <Link
                key={link.key}
                href={link.href}
                onClick={() => setMobileOpen(false)}
                className="rounded-lg px-3 py-3 text-lg font-medium hover:bg-pine/5"
              >
                {dict.nav[link.key]}
              </Link>
            ))}
          </div>
        </div>
      )}
    </header>
  );
}
