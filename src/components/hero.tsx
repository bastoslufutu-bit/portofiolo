"use client";

import { useEffect, useRef, useState } from "react";
import { motion, useMotionValue, useSpring, type Variants } from "framer-motion";
import Image from "next/image";
import { profile, socials } from "@/lib/data";
import { ArrowUpRightIcon, socialIcons } from "@/components/icons";
import { useLocale } from "@/i18n/locale-context";
import { Avatar } from "@/components/avatar";

const letterVariants: Variants = {
  hidden: { y: "105%" },
  visible: (i: number) => ({
    y: 0,
    transition: { delay: 0.8 + i * 0.04, duration: 0.8, ease: [0.16, 1, 0.3, 1] as const },
  }),
};

export function Hero() {
  const { t, tr } = useLocale();
  const firstName = profile.firstName.toUpperCase().split("");
  const lastName = profile.lastName.toUpperCase().split("");

  // Portrait follows the cursor with a soft spring, and springs back on leave
  const portraitRef = useRef<HTMLDivElement>(null);
  const portraitX = useMotionValue(0);
  const portraitY = useMotionValue(0);
  const portraitSpringX = useSpring(portraitX, { stiffness: 60, damping: 16, mass: 0.8 });
  const portraitSpringY = useSpring(portraitY, { stiffness: 60, damping: 16, mass: 0.8 });

  // Center the portrait in the gap between the two words of the name
  const gapRef = useRef<HTMLSpanElement>(null);
  const [gapCenter, setGapCenter] = useState<string>("50%");

  useEffect(() => {
    const measure = () => {
      const gap = gapRef.current;
      const container = gap?.parentElement?.parentElement;
      if (!gap || !container) return;
      const g = gap.getBoundingClientRect();
      const c = container.getBoundingClientRect();
      setGapCenter(`${g.left + g.width / 2 - c.left}px`);
    };
    measure();
    window.addEventListener("resize", measure);
    document.fonts?.ready.then(measure).catch(() => {});
    const t = setTimeout(measure, 900);
    return () => {
      window.removeEventListener("resize", measure);
      clearTimeout(t);
    };
  }, []);

  const handlePortraitMove = (e: React.MouseEvent) => {
    const rect = portraitRef.current?.getBoundingClientRect();
    if (!rect) return;
    portraitX.set((e.clientX - rect.left - rect.width / 2) * 0.03);
    portraitY.set((e.clientY - rect.top - rect.height / 2) * 0.03);
  };
  const resetPortrait = () => {
    portraitX.set(0);
    portraitY.set(0);
  };

  return (
    <div className="relative flex flex-1 flex-col">
      {/* Title */}
      <h1
        className="relative z-0 mt-10 select-none whitespace-nowrap text-center font-display text-[10.4vw] font-bold md:text-[clamp(2.8rem,calc(11vw-4px),10.5rem)] leading-[0.9] tracking-[0.01em] md:mt-14"
        aria-label={profile.fullName}
      >
        <span className="text-outline">
          {firstName.map((letter, i) => (
            <span key={`f-${i}`} className="inline-block overflow-hidden align-bottom">
              <motion.span
                className="inline-block"
                variants={letterVariants}
                initial="hidden"
                animate="visible"
                custom={i}
              >
                {letter}
              </motion.span>
            </span>
          ))}
        </span>
        <span ref={gapRef} className="inline-block w-[0.25em]" />
        <span className="text-ink">
          {lastName.map((letter, i) => (
            <span key={`l-${i}`} className="inline-block overflow-hidden align-bottom">
              <motion.span
                className="inline-block"
                variants={letterVariants}
                initial="hidden"
                animate="visible"
                custom={firstName.length + i}
              >
                {letter}
              </motion.span>
            </span>
          ))}
        </span>
      </h1>

      {/* Portrait */}
      <motion.div
        ref={portraitRef}
        className="group relative z-10 mx-auto mt-4 aspect-[1100/925] w-[min(128vw,620px)] shrink-0 select-none wide:absolute wide:bottom-0 wide:left-[var(--gap)] wide:mx-0 wide:mt-0 wide:aspect-auto wide:h-[76%] wide:w-[min(96vw,560px)] wide:-translate-x-1/2 wide:cursor-crosshair"
        style={{ "--gap": gapCenter } as React.CSSProperties}
        initial={{ y: "100%" }}
        animate={{ y: 0 }}
        transition={{ delay: 0.8, duration: 1.2, ease: [0.16, 1, 0.3, 1] }}
        onMouseMove={handlePortraitMove}
        onMouseLeave={resetPortrait}
      >
        <div className="pointer-events-none absolute bottom-0 left-1/2 aspect-square w-[120%] -translate-x-1/2 translate-y-1/3 rounded-full bg-[radial-gradient(circle,rgb(217_101_59/0.35),transparent_60%)] transition-opacity duration-1000" />
        <motion.div className="relative h-full w-full" style={{ x: portraitSpringX, y: portraitSpringY }}>
          <Image
            alt={t.hero.portraitAlt}
            fill
            className="translate-x-[13%] object-contain object-bottom [filter:grayscale(1)_contrast(1.08)_brightness(1.02)] transition-[filter] duration-700 ease-out group-hover:[filter:grayscale(0)_contrast(1.04)_brightness(1.02)]"
            sizes="(max-width: 768px) 92vw, 560px"
            src={profile.heroImage}
            priority
          />
        </motion.div>
      </motion.div>

      {/* Rotating badge */}
      <motion.div
        className="absolute right-[24%] top-[34%] z-20 hidden wide:block"
        initial={{ scale: 0, rotate: -90 }}
        animate={{ scale: 1, rotate: 0 }}
        transition={{ delay: 1.2, duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
      >
        <a
          href="#challenge"
          className="group relative grid size-28 place-items-center md:size-32"
          aria-label={t.hero.badgeLabel}
        >
          <svg viewBox="0 0 100 100" className="absolute inset-0 animate-spin-slow">
            <defs>
              <path
                id="circle"
                d="M50,50 m-38,0 a38,38 0 1,1 76,0 a38,38 0 1,1 -76,0"
              />
            </defs>
            <text className="fill-ink font-sans text-[9px] font-bold">
              <textPath href="#circle" textLength="236.76" lengthAdjust="spacing">
                THINK • BUILD • CREATE •{" "}
              </textPath>
            </text>
          </svg>
          <span className="transition-transform duration-500 group-hover:scale-110">
            <Avatar className="size-14" ring />
          </span>
        </a>
      </motion.div>

      {/* Info block */}
      <motion.div
        className="relative z-20 -mt-[min(44vw,230px)] bg-[linear-gradient(to_top,var(--color-paper)_62%,transparent)] px-5 pb-7 pt-20 sm:px-12 wide:absolute wide:bottom-16 wide:left-12 wide:mt-0 wide:max-w-[19rem] wide-xl:left-24 wide-xl:max-w-md wide:bg-none wide:px-0 wide:pb-0 wide:pt-0"
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 1.0, duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
      >
        <p className="mb-2 hidden font-mono text-xs uppercase tracking-[0.2em] text-muted sm:block">
          {t.hero.alias}
        </p>
        <h2 className="text-[1.7rem] font-bold leading-tight tracking-tight sm:text-4xl wide:text-3xl wide-xl:text-4xl">
          {t.hero.role}
        </h2>
        <p className="mt-3 max-w-[30rem] text-[15px] leading-relaxed text-ink/70 wide:max-w-[22rem]">
          {t.hero.headline}
        </p>

        {/* Mobile social links */}
        <div className="mt-5 flex flex-wrap items-center gap-2 wide:hidden">
          <a href="#contact" className="btn-dark whitespace-nowrap px-5 py-3 text-sm font-medium">
            {t.nav.cta} <ArrowUpRightIcon />
          </a>
          <a
            href={tr(profile.cv)}
            download
            className="pill whitespace-nowrap px-5 py-3 text-sm font-medium"
          >
            {t.contact.cv}
          </a>
        </div>
        <div className="mt-3 flex items-center gap-2 wide:hidden">
          {socials.slice(0, 4).map((s) => {
            const Icon = socialIcons[s.icon];
            return (
              <a
                key={s.name}
                href={s.url}
                target="_blank"
                rel="noreferrer"
                aria-label={s.name}
                className="pill size-11 justify-center"
              >
                {Icon && <Icon />}
              </a>
            );
          })}
        </div>

        {/* Desktop CTA */}
        <div className="mt-6 hidden flex-wrap items-center gap-3 wide:flex">
          <a href="#contact" className="btn-dark px-6 py-3.5 text-[15px] font-medium">
            {t.hero.cta} <ArrowUpRightIcon />
          </a>
          <a
            href={tr(profile.cv)}
            download
            className="pill px-6 py-3.5 text-[15px] font-medium transition hover:bg-ink hover:text-white"
          >
            {t.contact.cv}
          </a>
        </div>
      </motion.div>

      {/* Desktop social links */}
      <div className="absolute bottom-16 right-12 z-20 hidden flex-col items-end gap-3 wide:flex wide-xl:right-24 wide-xl:gap-5">
        {socials.slice(0, 4).map((s, i) => {
          const Icon = socialIcons[s.icon];
          return (
            <motion.a
              key={s.name}
              href={s.url}
              target="_blank"
              rel="noreferrer"
              className="pill group px-3.5 py-2.5 text-sm font-semibold transition-colors hover:border-ink hover:bg-ink hover:text-white md:px-5 md:py-3 md:text-[15px]"
              initial={{ opacity: 0, x: 40 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{
                delay: 1.2 + i * 0.1,
                duration: 0.6,
                ease: [0.16, 1, 0.3, 1],
              }}
            >
              {Icon && (
                <Icon className="size-4 transition-transform duration-500 group-hover:rotate-[-10deg] group-hover:scale-110" />
              )}
              {s.name}
            </motion.a>
          );
        })}
      </div>
    </div>
  );
}
