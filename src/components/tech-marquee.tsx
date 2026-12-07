"use client";

import { profile } from "@/lib/data";
import { useLocale } from "@/i18n/locale-context";

export function TechMarquee() {
  const { t, tr } = useLocale();
  const items = tr(profile.stack);

  const renderItems = () =>
    items.map((item, i) => (
      <span
        key={i}
        className="flex items-center gap-8 px-4 font-display text-2xl font-semibold uppercase tracking-tight md:text-4xl"
      >
        {item}
        <span aria-hidden="true" className="text-accent">/</span>
      </span>
    ));

  return (
    <div
      className="relative my-10 -rotate-[1.2deg] overflow-hidden bg-ink py-4 text-white shadow-2xl md:my-16 md:py-5"
      aria-label={t.marquee.label}
    >
      <div className="flex w-max animate-marquee [--marquee-duration:45s] hover:[animation-play-state:paused]">
        <div className="flex shrink-0 items-center" aria-hidden="false">
          {renderItems()}
          {renderItems()}
        </div>
        <div className="flex shrink-0 items-center" aria-hidden="true">
          {renderItems()}
          {renderItems()}
        </div>
      </div>
    </div>
  );
}
