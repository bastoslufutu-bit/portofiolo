"use client";

import { useRef } from "react";
import { motion, useInView } from "framer-motion";
import { booking } from "@/lib/data";

export function Booking() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  const infoPills = [
    `⏱ ${booking.durationLabel} par appel`,
    `💻 ${booking.platformLabel}`,
    "✉️ Confirmation par email",
    "🤝 Sans engagement",
  ];

  return (
    <section id="booking" className="relative px-3 py-24 md:px-6 md:py-32" ref={ref}>
      <div className="mx-auto max-w-[1280px] rounded-[14px] border border-white/60 bg-white/65 px-5 py-14 shadow-[0_30px_80px_-30px_rgb(0_0_0/0.3)] backdrop-blur-2xl md:px-14 md:py-20">
        <div className="flex flex-wrap items-end justify-between gap-6">
          <div>
            <motion.h2
              className="section-title text-[clamp(2.4rem,6.5vw,5rem)]"
              initial={{ opacity: 0, y: 40 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
            >
              /RENDEZ-VOUS
            </motion.h2>
            <p className="mt-4 max-w-xl text-[17px] leading-relaxed text-ink/70">
              Choisis un créneau libre dans l&apos;agenda : un court appel pour parler de ton
              projet, sans engagement. Tu recevras une confirmation par email avec le lien
              de la visio.
            </p>
          </div>
        </div>

        {/* Infos pratiques */}
        <motion.div
          className="mt-8 flex flex-wrap gap-3"
          initial={{ opacity: 0, y: 24 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ delay: 0.15, duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
        >
          {infoPills.map((pill) => (
            <span key={pill} className="pill whitespace-nowrap px-4 py-2 text-sm font-semibold text-ink/80">
              {pill}
            </span>
          ))}
        </motion.div>

        {/* Agenda Cal.com */}
        <motion.div
          className="mt-10 rounded-3xl bg-white p-3 shadow-[0_20px_50px_-30px_rgb(0_0_0/0.35)] md:p-5"
          initial={{ opacity: 0, y: 32 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ delay: 0.25, duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
        >
          <div className="relative h-[680px] overflow-hidden rounded-2xl md:h-[720px]">
            {/* Message visible tant que l'agenda ne s'est pas chargé */}
            <div className="absolute inset-0 grid place-items-center px-6 text-center text-sm text-muted">
              <p>
                L&apos;agenda se charge…
                <br />
                Si rien ne s&apos;affiche, ouvre-le directement :{" "}
                <a
                  className="font-semibold text-accent underline underline-offset-2"
                  href={`https://cal.com/${booking.calLink}`}
                  target="_blank"
                  rel="noreferrer"
                >
                  cal.com/{booking.calLink}
                </a>
              </p>
            </div>
            <iframe
              src={`https://cal.com/${booking.calLink}`}
              title="Agenda de prise de rendez-vous"
              loading="lazy"
              className="relative h-full w-full border-0"
            />
          </div>
        </motion.div>
      </div>
    </section>
  );
}
