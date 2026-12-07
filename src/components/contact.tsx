"use client";

import { useRef } from "react";
import { motion, useInView } from "framer-motion";
import Image from "next/image";
import { profile, socials } from "@/lib/data";
import { ArrowUpRightIcon, socialIcons } from "@/components/icons";
import { useLocale } from "@/i18n/locale-context";

export function Contact() {
  const { t, tr } = useLocale();
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section id="contact" className="relative px-3 pb-6 pt-10 md:px-6" ref={ref}>
      <div className="mx-auto max-w-[1380px] rounded-[14px] border border-white/50 bg-white/55 px-5 py-20 text-center shadow-[0_40px_100px_-40px_rgb(0_0_0/0.35)] backdrop-blur-xl md:px-16 md:py-32">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
        >
          <span className="pill px-3.5 py-2 text-[13px] font-medium md:text-sm">
            <span className="size-2.5 rounded-full animate-pulse-dot bg-ok" />
            <span className="max-sm:hidden">{t.availability.long}</span>
            <span className="sm:hidden">{t.availability.short}</span>
          </span>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ delay: 0.1, duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
        >
          <h2 className="mx-auto mt-8 max-w-4xl text-[clamp(2.4rem,7vw,5.5rem)] font-bold uppercase leading-[0.95] tracking-[-0.04em]">
            {t.contact.title}
          </h2>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ delay: 0.2, duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
        >
          <p className="mx-auto mt-6 max-w-2xl text-lg leading-relaxed text-ink/70 md:text-xl">
            {t.contact.text}
          </p>
        </motion.div>

        <motion.div
          className="mt-10 flex flex-wrap items-center justify-center gap-3"
          initial={{ opacity: 0, y: 40 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ delay: 0.3, duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
        >
          <a
            href={`mailto:${profile.email}`}
            className="btn-dark px-7 py-4 text-base font-semibold"
          >
            {t.contact.email} <ArrowUpRightIcon />
          </a>
          <a
            href="#booking"
            className="pill px-7 py-4 text-base font-semibold transition hover:bg-ink hover:text-white"
          >
            {t.contact.book}
          </a>
          <a
            href={tr(profile.cv)}
            download
            className="pill px-7 py-4 text-base font-semibold transition hover:bg-ink hover:text-white"
          >
            {t.contact.cv} <ArrowUpRightIcon className="size-4 rotate-90" />
          </a>
        </motion.div>

        {/* Social row */}
        <div className="mt-16 flex flex-wrap items-center justify-center gap-3 md:mt-24 md:gap-8">
          <span className="inline-flex items-center gap-3 rounded-full bg-ink py-1.5 pl-1.5 pr-5 text-[15px] font-semibold text-white shadow-xl">
            <span className="relative size-9 overflow-hidden rounded-full bg-white/20">
              <Image
                alt=""
                fill
                unoptimized
                className="object-cover"
                sizes="36px"
                src={profile.avatarImage}
              />
            </span>
            {profile.fullName}
          </span>

          {socials.map((s) => {
            const Icon = socialIcons[s.icon];
            return (
              <a
                key={s.name}
                href={s.url}
                target="_blank"
                rel="noreferrer"
                className="pill group px-5 py-3 text-[15px] font-semibold transition hover:-translate-y-1 hover:border-ink"
              >
                {Icon && (
                  <Icon className="size-4 transition-transform group-hover:scale-110" />
                )}
                {s.name}
              </a>
            );
          })}
        </div>
      </div>
    </section>
  );
}
