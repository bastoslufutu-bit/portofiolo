"use client";

import { useState, useRef } from "react";
import { motion, useInView, AnimatePresence } from "framer-motion";
import { challengeSteps } from "@/lib/data";
import { ArrowUpRightIcon } from "@/components/icons";
import { ChallengeModal } from "@/components/challenge-modal";
import { useLocale } from "@/i18n/locale-context";
import { Avatar } from "@/components/avatar";

export function Challenge() {
  const { t, tr } = useLocale();
  const [modalOpen, setModalOpen] = useState(false);
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section id="challenge" className="relative px-3 py-24 md:px-6 md:py-32" ref={ref}>
      <div className="frame relative mx-auto max-w-[1280px] overflow-hidden bg-code px-5 py-16 text-white md:px-16 md:py-24">
        {/* Grid overlay */}
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-[linear-gradient(rgb(255_255_255/0.04)_1px,transparent_1px),linear-gradient(90deg,rgb(255_255_255/0.04)_1px,transparent_1px)] bg-[size:48px_48px] [mask-image:radial-gradient(ellipse_at_center,black,transparent_75%)]"
        />
        {/* Accent glow */}
        <div
          aria-hidden="true"
          className="absolute -right-40 -top-40 size-[520px] rounded-full bg-accent/25 blur-[120px]"
        />

        {/* Scrolling errors */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 bottom-0 top-1/2 overflow-hidden opacity-[0.07]"
        >
          <div className="flex w-max animate-marquee flex-col font-mono text-sm leading-8 [--marquee-duration:60s]">
            <p className="whitespace-nowrap">
              Uncaught TypeError: Cannot read properties of undefined (reading &apos;map&apos;) ✖
              SyntaxError: Expected property name or &apos;&#123;&#125;&apos; in JSON at position 2 ✖
              ReferenceError: totl is not defined ✖ Warning: button.cta is not visible (opacity:
              0.04) ✖ UnicodeDecodeError: Vincent LÃFUTU
            </p>
            <p className="whitespace-nowrap">
              Uncaught TypeError: Cannot read properties of undefined (reading &apos;map&apos;) ✖
              SyntaxError: Expected property name or &apos;&#123;&#125;&apos; in JSON at position 2 ✖
              ReferenceError: totl is not defined ✖ Warning: button.cta is not visible (opacity:
              0.04) ✖ UnicodeDecodeError: Vincent LÃFUTU
            </p>
          </div>
        </div>

        <div className="relative grid gap-12 lg:grid-cols-[1.2fr_1fr] lg:gap-16">
          <div>
            {/* Badge */}
            <motion.div
              initial={{ opacity: 0, y: 40 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
            >
              <p className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-3 py-1.5 font-mono text-xs text-white/70">
                <span className="size-2 animate-pulse rounded-full bg-red-500" />
                {t.challenge.badge}
              </p>
            </motion.div>

            {/* Title */}
            <motion.div
              initial={{ opacity: 0, y: 40 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ delay: 0.1, duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
            >
              <h2
                className="glitch mt-6 font-display text-[clamp(2.6rem,7vw,5.6rem)] font-bold uppercase leading-[0.9] tracking-tight"
                data-text="Are you better than the developer?"
              >
                Are you better than the developer?
              </h2>
            </motion.div>

            {/* Description */}
            <motion.div
              initial={{ opacity: 0, y: 40 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ delay: 0.2, duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
            >
              <p className="mt-6 max-w-xl text-lg leading-relaxed text-white/70">
                {t.challenge.description} <b className="text-white">1080 pts</b>.{" "}
                {t.challenge.descriptionEnd}
              </p>
            </motion.div>

            {/* CTA */}
            <motion.div
              className="mt-10 flex flex-wrap items-center gap-5"
              initial={{ opacity: 0, y: 40 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ delay: 0.3, duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
            >
              <button
                onClick={() => setModalOpen(true)}
                className="group relative inline-flex items-center gap-3 overflow-hidden rounded-full bg-accent px-8 py-4 text-lg font-bold text-white shadow-[0_0_0_6px_rgb(217_101_59/0.2),0_20px_50px_-15px_rgb(217_101_59/0.7)] transition hover:scale-[1.03]"
              >
                <span className="absolute inset-0 -translate-x-full bg-gradient-to-r from-transparent via-white/30 to-transparent transition-transform duration-700 group-hover:translate-x-full" />
                {t.challenge.start}
                <ArrowUpRightIcon className="size-5 transition-transform group-hover:rotate-45" />
              </button>
              <p className="font-mono text-sm text-white/50">{t.challenge.meta}</p>
            </motion.div>

            {/* Challenge cards */}
            <div className="mt-12 grid grid-cols-2 gap-2 sm:grid-cols-3">
              {challengeSteps.map((c, i) => (
                <motion.div
                  key={c.id}
                  initial={{ opacity: 0, y: 20 }}
                  animate={isInView ? { opacity: 1, y: 0 } : {}}
                  transition={{
                    delay: 0.4 + i * 0.08,
                    duration: 0.6,
                    ease: [0.16, 1, 0.3, 1],
                  }}
                >
                  <div className="group rounded-xl border border-white/10 bg-white/[0.03] p-3.5 transition hover:border-accent/50 hover:bg-white/[0.06]">
                    <p className="font-mono text-[11px] text-white/35">
                      {String(c.id).padStart(2, "0")} · {t.challenge.difficulty[c.difficulty]}
                    </p>
                    <p className="mt-1 text-sm font-semibold">{tr(c.title)}</p>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>

          {/* Hall of Fame */}
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ delay: 0.5, duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
          >
            <div className="rounded-3xl border border-white/10 bg-code-panel/80 p-5 backdrop-blur md:p-7">
              <div className="flex items-center justify-between">
                <p className="text-lg font-bold">{t.challenge.hallOfFame}</p>
                <p className="font-mono text-xs text-white/40">{t.challenge.top}</p>
              </div>

              <div className="mt-5 flex items-center gap-3 rounded-xl border border-dashed border-accent/40 px-3 py-3">
                <Avatar className="size-9" ring />
                <div className="flex-1">
                  <p className="font-semibold">Vincent LUFUTU</p>
                  <p className="text-xs text-white/40">{t.challenge.developer}</p>
                </div>
                <span className="font-mono text-xl font-bold text-accent">1080</span>
              </div>

              <ol className="mt-3 space-y-1.5">
                <li className="px-4 py-8 text-center font-mono text-xs text-white/30">
                  {t.challenge.unavailable}
                </li>
              </ol>
            </div>
          </motion.div>
        </div>
      </div>
      <AnimatePresence>
        {modalOpen && <ChallengeModal onClose={() => setModalOpen(false)} />}
      </AnimatePresence>
    </section>
  );
}
