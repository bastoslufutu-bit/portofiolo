"use client";

import { useState, useRef } from "react";
import { motion, useInView, AnimatePresence } from "framer-motion";
import { services } from "@/lib/data";
import { PlusIcon, ArrowUpRightIcon } from "@/components/icons";
import { useLocale } from "@/i18n/locale-context";

export function Services() {
  const { t, tr } = useLocale();
  const [openIndex, setOpenIndex] = useState(0);
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section id="services" className="relative mx-auto max-w-[1280px] px-5 py-24 md:px-16 md:py-36" ref={ref}>
      <motion.h2
        className="section-title text-[clamp(2.4rem,6.5vw,5rem)] drop-shadow-[0_2px_20px_rgb(255_255_255/0.6)]"
        initial={{ opacity: 0, y: 40 }}
        animate={isInView ? { opacity: 1, y: 0 } : {}}
        transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
      >
        {t.services.title}
      </motion.h2>

      <div className="mt-12 md:mt-20">
        {services.map((service, i) => {
          const isOpen = i === openIndex;
          return (
            <div key={service.title.en} className="relative cursor-pointer" onClick={() => setOpenIndex(isOpen ? -1 : i)}>
              <div
                className={`relative px-5 py-8 md:px-7 md:py-11 transition-all duration-300 ${
                  isOpen
                    ? "rounded-lg bg-ink-soft text-white shadow-[0_30px_60px_-25px_rgb(0_0_0/0.6)] md:py-14"
                    : "border-b border-ink/15 hover:bg-black/[0.02]"
                }`}
              >
                <div className="flex items-center justify-between gap-6">
                  <div className="min-w-0">
                    <h3 className="section-title text-[clamp(1.9rem,5.4vw,4.2rem)]">
                      {tr(service.title)}
                    </h3>
                    <AnimatePresence>
                      {isOpen && (
                        <motion.p
                          initial={{ opacity: 0, height: 0 }}
                          animate={{ opacity: 1, height: "auto" }}
                          exit={{ opacity: 0, height: 0 }}
                          className="max-w-md overflow-hidden pt-5 text-[17px] leading-relaxed text-white/70"
                        >
                          {tr(service.description)}
                        </motion.p>
                      )}
                    </AnimatePresence>
                  </div>
                  <span className="shrink-0 transition-transform duration-300">
                    {isOpen ? <PlusIcon className="rotate-45 size-9 md:size-11" /> : <ArrowUpRightIcon className="size-9 md:size-11" />}
                  </span>
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
}
