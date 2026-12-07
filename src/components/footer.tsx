"use client";

import { useEffect, useState } from "react";
import { ArrowUpRightIcon } from "@/components/icons";
import { useLocale } from "@/i18n/locale-context";

// Chypre du Nord suit l'heure de Chypre (UTC+2 en hiver, UTC+3 en été)
const TIME_ZONE = "Asia/Nicosia";

/** Heure locale de Vincent, mise à jour chaque minute (affichée après le chargement). */
function LocalTime() {
  const { locale, t } = useLocale();
  const [time, setTime] = useState<string | null>(null);

  useEffect(() => {
    const format = () =>
      new Intl.DateTimeFormat(locale === "fr" ? "fr-FR" : "en-US", {
        hour: "numeric",
        minute: "2-digit",
        timeZone: TIME_ZONE,
      }).format(new Date());
    const first = setTimeout(() => setTime(format()), 0);
    const interval = setInterval(() => setTime(format()), 30_000);
    return () => {
      clearTimeout(first);
      clearInterval(interval);
    };
  }, [locale]);

  return (
    <p className="flex items-center justify-center gap-2">
      <span className="size-2 animate-pulse-dot rounded-full bg-ok" />
      <span>
        {t.footer.basedIn}
        {time && (
          <>
            {" · "}
            <span className="tabular-nums text-ink">{time}</span> {t.footer.localTime}
          </>
        )}
      </span>
    </p>
  );
}

export function Footer() {
  const { t } = useLocale();
  return (
    <footer className="mx-auto mt-6 flex max-w-[1380px] flex-col items-center gap-3 px-2 pb-6 text-center text-sm font-medium text-ink/70 md:flex-row md:flex-wrap md:justify-between md:pb-4 md:text-left">
      <p>© 2026 Vincent LUFUTU · {t.footer.tagline}</p>
      <LocalTime />
      <a href="#top" className="inline-flex min-h-10 items-center gap-1.5 hover:text-ink">
        {t.footer.backToTop} <ArrowUpRightIcon className="size-3.5 -rotate-45" />
      </a>
    </footer>
  );
}
