"use client";

import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { navItems } from "@/lib/data";
import { ArrowUpRightIcon, SparkIcon } from "@/components/icons";

export function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [showFloating, setShowFloating] = useState(false);

  // Nav pill flottante : apparaît quand on quitte le hero
  useEffect(() => {
    const onScroll = () => setShowFloating(window.scrollY > 600);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <>
      <nav className="relative z-30 flex items-center justify-between gap-4 px-5 pt-5 md:px-12 md:pt-9">
        {/* Availability pill */}
        <span className="pill whitespace-nowrap px-3.5 py-2 text-[13px] font-medium md:text-sm">
          <span className="size-2.5 rounded-full animate-pulse-dot bg-ok" />
          <span className="max-sm:hidden">Disponible pour de nouveaux projets</span>
          <span className="sm:hidden">Disponible</span>
        </span>

        {/* Desktop nav */}
        <ul className="hidden items-center gap-6 whitespace-nowrap lg:flex xl:gap-10">
          {navItems.map((item) => (
            <li key={item.href}>
              <a href={item.href} className="group relative whitespace-nowrap text-[15px] font-medium text-ink">
                <span className={item.highlight ? "text-accent" : ""}>{item.label}</span>
                {item.count && (
                  <span className="ml-1.5 text-xs text-muted/70">[{item.count}]</span>
                )}
                <span className="absolute -bottom-1 left-0 h-px w-full origin-right scale-x-0 bg-current transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:origin-left group-hover:scale-x-100" />
              </a>
            </li>
          ))}
        </ul>

        {/* CTA */}
        <a
          href="#booking"
          className="btn-dark hidden shrink-0 whitespace-nowrap px-5 py-3 text-[15px] font-medium transition-transform hover:-translate-y-0.5 lg:inline-flex"
        >
          Parlons-en <ArrowUpRightIcon />
        </a>

        {/* Hamburger */}
        <button
          className="btn-dark size-11 justify-center lg:hidden"
          aria-label="Ouvrir le menu"
          aria-expanded={menuOpen}
          onClick={() => setMenuOpen(!menuOpen)}
        >
          <span className="relative block h-3 w-4">
            <span
              className={`absolute left-0 top-0 h-0.5 w-4 bg-white transition-transform ${
                menuOpen ? "translate-y-[5px] rotate-45" : ""
              }`}
            />
            <span
              className={`absolute bottom-0 left-0 h-0.5 w-4 bg-white transition-transform ${
                menuOpen ? "-translate-y-[5px] -rotate-45" : ""
              }`}
            />
          </span>
        </button>
      </nav>

      {/* Mobile menu */}
      <AnimatePresence>
        {menuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="fixed inset-0 z-[90] flex flex-col items-center justify-center gap-8 bg-paper lg:hidden"
          >
            {navItems.map((item) => (
              <a
                key={item.href}
                href={item.href}
                className="text-3xl font-bold text-ink"
                onClick={() => setMenuOpen(false)}
              >
                {item.label}
              </a>
            ))}
            <a
              href="#booking"
              className="btn-dark mt-4 px-8 py-4 text-lg font-medium"
              onClick={() => setMenuOpen(false)}
            >
              Parlons-en <ArrowUpRightIcon />
            </a>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Floating pill nav (desktop) */}
      <AnimatePresence>
        {showFloating && (
          <motion.nav
            initial={{ y: -70, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            exit={{ y: -70, opacity: 0 }}
            transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
            className="fixed left-1/2 top-4 z-[80] hidden -translate-x-1/2 items-center gap-1.5 rounded-full border border-white/10 bg-ink/95 py-2 pl-3 pr-2 shadow-[0_20px_50px_-20px_rgb(0_0_0/0.6)] backdrop-blur lg:flex"
          >
            <a
              href="#top"
              aria-label="Retour en haut"
              className="grid size-9 place-items-center rounded-full bg-accent text-white transition-transform hover:scale-105"
            >
              <SparkIcon className="size-4" />
            </a>
            <ul className="flex items-center gap-1 px-1">
              {navItems.map((item) => (
                <li key={item.href}>
                  <a
                    href={item.href}
                    className="group relative block whitespace-nowrap rounded-full px-3.5 py-2 text-sm font-medium text-white/85 transition-colors hover:bg-white/10 hover:text-white"
                  >
                    <span className={item.highlight ? "text-accent" : ""}>{item.label}</span>
                    {item.count && (
                      <span className="ml-1 text-xs text-white/40">[{item.count}]</span>
                    )}
                  </a>
                </li>
              ))}
            </ul>
            <a
              href="#booking"
              className="ml-1 inline-flex items-center gap-1.5 rounded-full bg-white px-4 py-2 text-sm font-semibold text-ink transition-transform hover:-translate-y-0.5"
            >
              RDV <ArrowUpRightIcon className="size-3.5" />
            </a>
          </motion.nav>
        )}
      </AnimatePresence>
    </>
  );
}
