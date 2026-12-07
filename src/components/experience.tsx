"use client";

import { useRef } from "react";
import { motion, useInView } from "framer-motion";
import { experiences } from "@/lib/data";
import { useLocale } from "@/i18n/locale-context";

export function Experience() {
  const { t, tr } = useLocale();
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section id="experience" className="relative px-3 md:px-6" ref={ref}>
      <div className="frame relative mx-auto max-w-[1280px] overflow-hidden bg-ink-soft px-5 pb-16 pt-16 text-white md:px-16 md:pb-24 md:pt-24">
        <p
          aria-hidden="true"
          className="ghost-title-white absolute left-6 top-8 text-[clamp(4rem,14vw,11.5rem)] md:left-16"
        >
          Expertise
        </p>

        <div className="relative flex flex-wrap items-end justify-between gap-4">
          <motion.h2
            className="section-title text-[clamp(2.4rem,6.5vw,5rem)]"
            initial={{ opacity: 0, y: 40 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
          >
            {t.expertise.title}
          </motion.h2>
          <p className="text-lg text-white/80 md:text-2xl">
            {t.expertise.count}
          </p>
        </div>

        <ul className="relative mt-12 md:mt-16">
          {experiences.map((exp, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 24 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ delay: 0.2 + i * 0.1, duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
            >
              <li className="group flex flex-col gap-2 border-b border-white/10 px-2 py-7 transition-colors duration-500 hover:bg-white/[0.03] md:flex-row md:items-center md:justify-between md:px-4 md:py-9">
                <div className="transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:translate-x-3">
                  <p className="text-xl font-medium md:text-2xl">{tr(exp.title)}</p>
                  <p className="mt-1.5 text-lg text-white/55 md:text-xl">{tr(exp.detail)}</p>
                </div>
                <p className="text-base text-white/55 transition-colors group-hover:text-white md:text-xl">
                  {String(i + 1).padStart(2, "0")}
                </p>
              </li>
            </motion.div>
          ))}
        </ul>
      </div>
    </section>
  );
}
