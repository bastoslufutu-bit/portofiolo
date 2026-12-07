"use client";

import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { useRouter } from "next/navigation";
import { navItems } from "@/lib/data";
import { ArrowUpRightIcon } from "@/components/icons";
import { useLocale } from "@/i18n/locale-context";
import { locales } from "@/i18n/config";
import { Avatar } from "@/components/avatar";

/** Bascule FR / EN en gardant la section courante (#ancre). */
function LanguageSwitch({ dark = false }: { dark?: boolean }) {
  const { locale, t } = useLocale();
  const router = useRouter();
  return (
    <div
      role="group"
      aria-label={t.nav.switchLanguage}
      className={`flex shrink-0 items-center rounded-full p-0.5 font-mono text-xs font-bold ${
        dark ? "bg-white/10" : "border border-ink/15 bg-white/70"
      }`}
    >
      {locales.map((l) => {
        const active = l === locale;
        return (
          <a
            key={l}
            href={`/${l}`}
            hrefLang={l}
            lang={l}
            aria-current={active ? "true" : undefined}
            onClick={(e) => {
              e.preventDefault();
              if (!active) router.push(`/${l}${window.location.hash}`);
            }}
            className={`grid h-10 min-w-10 place-items-center rounded-full px-2.5 uppercase transition-colors xl:h-8 xl:min-w-8 ${
              active
                ? dark
                  ? "bg-white text-ink"
                  : "bg-ink text-white"
                : dark
                  ? "text-white/60 hover:text-white"
                  : "text-ink/60 hover:text-ink"
            }`}
          >
            {l}
          </a>
        );
      })}
    </div>
  );
}

function MenuButton({ open, onClick, light = false }: { open: boolean; onClick: () => void; light?: boolean }) {
  const { t } = useLocale();
  const bar = light ? "bg-ink" : "bg-white";
  return (
    <button
      className={`grid size-11 shrink-0 place-items-center rounded-full xl:hidden ${light ? "bg-white/90 text-ink" : "btn-dark"}`}
      aria-label={open ? t.nav.closeMenu : t.nav.openMenu}
      aria-expanded={open}
      onClick={onClick}
    >
      <span className="relative block h-3 w-4">
        <span
          className={`absolute left-0 top-0 h-0.5 w-4 ${bar} transition-transform ${open ? "translate-y-[5px] rotate-45" : ""}`}
        />
        <span
          className={`absolute bottom-0 left-0 h-0.5 w-4 ${bar} transition-transform ${open ? "-translate-y-[5px] -rotate-45" : ""}`}
        />
      </span>
    </button>
  );
}

export function Navbar() {
  const { t } = useLocale();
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
          <span className="max-sm:hidden">{t.availability.long}</span>
          <span className="sm:hidden">{t.availability.short}</span>
        </span>

        {/* Desktop nav */}
        <ul className="hidden items-center gap-8 whitespace-nowrap xl:flex 2xl:gap-10">
          {navItems.map((item) => (
            <li key={item.href}>
              <a href={item.href} className="group relative whitespace-nowrap text-[15px] font-medium text-ink">
                <span className={item.highlight ? "text-accent" : ""}>{t.nav[item.key]}</span>
                {item.count && (
                  <span className="ml-1.5 text-xs text-muted/70">[{item.count}]</span>
                )}
                <span className="absolute -bottom-1 left-0 h-px w-full origin-right scale-x-0 bg-current transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:origin-left group-hover:scale-x-100" />
              </a>
            </li>
          ))}
        </ul>

        {/* Langue + CTA */}
        <div className="flex items-center gap-3">
          <LanguageSwitch />
          <a
            href="#booking"
            className="btn-dark hidden shrink-0 whitespace-nowrap px-5 py-3 text-[15px] font-medium transition-transform hover:-translate-y-0.5 xl:inline-flex"
          >
            {t.nav.cta} <ArrowUpRightIcon />
          </a>

        {/* Hamburger */}
        <MenuButton open={menuOpen} onClick={() => setMenuOpen(!menuOpen)} />
        </div>
      </nav>

      {/* Mobile menu */}
      <AnimatePresence>
        {menuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="fixed inset-0 z-[90] flex flex-col items-center justify-center gap-7 overflow-y-auto bg-paper py-20 xl:hidden"
          >
            <div className="absolute inset-x-0 top-0 flex items-center justify-between px-5 pt-5 sm:px-12 sm:pt-9">
              <LanguageSwitch />
              <MenuButton open onClick={() => setMenuOpen(false)} />
            </div>
            {navItems.map((item) => (
              <a
                key={item.href}
                href={item.href}
                className="text-3xl font-bold text-ink"
                onClick={() => setMenuOpen(false)}
              >
                {t.nav[item.key]}
              </a>
            ))}
            <a
              href="#booking"
              className="btn-dark mt-4 px-8 py-4 text-lg font-medium"
              onClick={() => setMenuOpen(false)}
            >
              {t.nav.cta} <ArrowUpRightIcon />
            </a>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Barre flottante (téléphone & tablette) */}
      <AnimatePresence>
        {showFloating && !menuOpen && (
          <motion.nav
            initial={{ y: -70, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            exit={{ y: -70, opacity: 0 }}
            transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
            className="fixed inset-x-3 top-3 z-[80] flex items-center justify-between gap-2 rounded-full border border-white/10 bg-ink/95 py-1.5 pl-1.5 pr-1.5 shadow-[0_20px_50px_-20px_rgb(0_0_0/0.6)] backdrop-blur sm:inset-x-auto sm:left-1/2 sm:w-[30rem] sm:-translate-x-1/2 lg:hidden"
          >
            <a href="#top" aria-label={t.nav.backToTop} className="flex items-center gap-2.5 pr-2">
              <Avatar className="size-9" ring />
              <span className="text-sm font-semibold text-white">Vincent LUFUTU</span>
            </a>
            <div className="flex items-center gap-1.5">
              <a
                href="#booking"
                className="inline-flex h-10 items-center gap-1.5 rounded-full bg-white px-4 text-sm font-semibold text-ink"
              >
                {t.nav.ctaShort} <ArrowUpRightIcon className="size-3.5" />
              </a>
              <MenuButton open={false} onClick={() => setMenuOpen(true)} light />
            </div>
          </motion.nav>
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
              aria-label={t.nav.backToTop}
              className="grid place-items-center rounded-full transition-transform hover:scale-105"
            >
              <Avatar className="size-9" ring />
            </a>
            <ul className="flex items-center gap-1 px-1">
              {navItems.map((item) => (
                <li key={item.href}>
                  <a
                    href={item.href}
                    className="group relative block whitespace-nowrap rounded-full px-3.5 py-2 text-sm font-medium text-white/85 transition-colors hover:bg-white/10 hover:text-white"
                  >
                    <span className={item.highlight ? "text-accent" : ""}>{t.nav[item.key]}</span>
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
              {t.nav.ctaShort} <ArrowUpRightIcon className="size-3.5" />
            </a>
            <div className="ml-1.5">
              <LanguageSwitch dark />
            </div>
          </motion.nav>
        )}
      </AnimatePresence>
    </>
  );
}
