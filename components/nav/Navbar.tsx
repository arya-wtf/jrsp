"use client";

import { useState } from "react";
import { motion, useScroll, useMotionValueEvent } from "framer-motion";
import { cn } from "@/lib/utils";
import { content, type Locale } from "@/lib/content";

interface NavbarProps {
  locale: Locale;
  onLocaleChange: (locale: Locale) => void;
}

export function Navbar({ locale, onLocaleChange }: NavbarProps) {
  const [isScrolled, setIsScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const { scrollY } = useScroll();
  const c = content.nav;

  useMotionValueEvent(scrollY, "change", (v) => {
    setIsScrolled(v > 60);
  });

  const links = c.links[locale];

  return (
    <motion.header
      className={cn(
        "fixed top-0 left-0 right-0 z-50 transition-all duration-500",
        isScrolled ? "bg-linen/95 backdrop-blur-sm shadow-sm" : "bg-transparent"
      )}
      initial={{ y: -80, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.6, ease: [0.25, 0.1, 0.25, 1] }}
    >
      <div className="max-w-7xl mx-auto px-6 lg:px-10 h-18 flex items-center justify-between">
        {/* Logo */}
        <a
          href="#"
          className={cn(
            "font-display text-xl font-medium tracking-tight transition-colors duration-300",
            isScrolled ? "text-ink" : "text-linen"
          )}
        >
          {c.logo}
        </a>

        {/* Desktop nav */}
        <nav className="hidden lg:flex items-center gap-8">
          {links.map((link, i) => (
            <a
              key={i}
              href="#"
              className={cn(
                "font-body text-sm font-medium tracking-wide transition-colors duration-300 hover:opacity-70",
                isScrolled ? "text-ink" : "text-linen"
              )}
            >
              {link}
            </a>
          ))}
        </nav>

        {/* Right cluster */}
        <div className="hidden lg:flex items-center gap-5">
          {/* Locale toggle */}
          <button
            onClick={() => onLocaleChange(locale === "pl" ? "en" : "pl")}
            className={cn(
              "font-body text-sm font-medium tracking-widest transition-colors duration-300 hover:opacity-70",
              isScrolled ? "text-stone" : "text-linen/60"
            )}
          >
            {locale.toUpperCase()}
          </button>

          {/* CTA */}
          <a
            href="#"
            className={cn(
              "font-body text-[14px] font-medium px-5 py-2.5 rounded-[6px] transition-all duration-300",
              isScrolled
                ? "bg-forest text-linen hover:bg-forest-deep"
                : "bg-linen text-ink hover:bg-cream"
            )}
          >
            {c.cta[locale]}
          </a>
        </div>

        {/* Mobile hamburger */}
        <button
          className="lg:hidden flex flex-col gap-1.5 p-2"
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label="Toggle menu"
        >
          {[0, 1, 2].map((i) => (
            <span
              key={i}
              className={cn(
                "block w-6 h-px transition-all duration-300",
                isScrolled ? "bg-ink" : "bg-linen"
              )}
            />
          ))}
        </button>
      </div>

      {/* Mobile menu */}
      {menuOpen && (
        <motion.div
          className="lg:hidden bg-linen border-t border-stone/20 px-6 py-6 flex flex-col gap-5"
          initial={{ opacity: 0, height: 0 }}
          animate={{ opacity: 1, height: "auto" }}
          exit={{ opacity: 0, height: 0 }}
        >
          {links.map((link, i) => (
            <a key={i} href="#" className="font-body text-ink text-base font-medium">
              {link}
            </a>
          ))}
          <div className="flex items-center gap-4 pt-2">
            <button
              onClick={() => onLocaleChange(locale === "pl" ? "en" : "pl")}
              className="font-body text-stone text-sm font-medium tracking-widest"
            >
              {locale === "pl" ? "EN" : "PL"}
            </button>
            <a
              href="#"
              className="font-body text-sm font-medium px-5 py-2.5 rounded-[6px] bg-forest text-linen"
            >
              {c.cta[locale]}
            </a>
          </div>
        </motion.div>
      )}
    </motion.header>
  );
}
