"use client";

import { useEffect, useRef, useState } from "react";
import { motion, useInView } from "framer-motion";
import { booking, type BookingType } from "@/lib/data";
import { useLocale } from "@/i18n/locale-context";

const CAL_ORIGIN = "https://app.cal.com";
const CAL_EMBED_SCRIPT = `${CAL_ORIGIN}/embed/embed.js`;

type CalApi = ((...args: unknown[]) => void) & {
  loaded?: boolean;
  ns: Record<string, (...args: unknown[]) => void>;
  q?: unknown[];
};

declare global {
  interface Window {
    Cal?: CalApi;
  }
}

/** Loader officiel de l'embed Cal.com : crée window.Cal et charge embed.js une seule fois. */
function loadCal(): CalApi {
  const w = window as Window & { Cal?: CalApi };
  if (!w.Cal) {
    const push = (api: { q: unknown[] }, args: IArguments | unknown[]) => api.q.push(args);
    const cal = function (this: unknown, ...args: unknown[]) {
      const self = w.Cal as CalApi & { q: unknown[] };
      if (!self.loaded) {
        self.ns = {};
        self.q = self.q || [];
        const script = document.createElement("script");
        script.src = CAL_EMBED_SCRIPT;
        script.async = true;
        document.head.appendChild(script);
        self.loaded = true;
      }
      if (args[0] === "init") {
        const namespace = args[1];
        if (typeof namespace === "string") {
          const api = function (...a: unknown[]) {
            push(api as unknown as { q: unknown[] }, a);
          } as unknown as { q: unknown[] } & ((...a: unknown[]) => void);
          api.q = [];
          self.ns[namespace] = self.ns[namespace] || api;
          push(self.ns[namespace] as unknown as { q: unknown[] }, args);
          push(self, ["initNamespace", namespace]);
        } else {
          push(self, args);
        }
        return;
      }
      push(self, args);
    } as unknown as CalApi;
    w.Cal = cal;
  }
  return w.Cal;
}

type EmbedStatus = "loading" | "ready" | "failed";

function CalInline({ type, active }: { type: BookingType; active: boolean }) {
  const { t, locale } = useLocale();
  const elementId = `cal-inline-${type.id}`;
  const [status, setStatus] = useState<EmbedStatus>("loading");
  const initialized = useRef(false);
  const publicUrl = `https://cal.com/${booking.username}/${type.slug}`;

  useEffect(() => {
    // On n'initialise un agenda que la première fois que son onglet est affiché
    if (!active || initialized.current) return;
    initialized.current = true;

    const Cal = loadCal();
    Cal("init", type.id, { origin: CAL_ORIGIN });
    const ns = Cal.ns[type.id];

    ns("on", { action: "linkReady", callback: () => setStatus("ready") });
    ns("on", { action: "linkFailed", callback: () => setStatus("failed") });

    ns("inline", {
      elementOrSelector: `#${elementId}`,
      calLink: `${booking.username}/${type.slug}`,
      config: { layout: "month_view", theme: "light", locale },
    });
    ns("ui", {
      theme: "light",
      layout: "month_view",
      hideEventTypeDetails: false,
      cssVarsPerTheme: {
        light: { "cal-brand": booking.brandColor },
        dark: { "cal-brand": booking.brandColor },
      },
    });

    // Filet de sécurité : si rien n'est prêt après 15 s, on propose le lien direct
    const timeout = setTimeout(() => {
      setStatus((s) => (s === "loading" ? "failed" : s));
    }, 15000);
    return () => clearTimeout(timeout);
  }, [active, elementId, type.id, type.slug, locale]);

  return (
    <div className={active ? "relative" : "hidden"} aria-hidden={!active}>
      {status !== "ready" && (
        <div className="absolute inset-0 z-10 grid place-items-center bg-white px-6 text-center text-sm text-muted">
          {status === "loading" ? (
            <div className="flex flex-col items-center gap-3">
              <span className="size-8 animate-spin rounded-full border-2 border-line border-t-accent" />
              <p>{t.booking.loading}</p>
            </div>
          ) : (
            <p>
              {t.booking.failed}
              <br />
              <a
                className="mt-2 inline-block font-semibold text-accent underline underline-offset-2"
                href={publicUrl}
                target="_blank"
                rel="noreferrer"
              >
                {t.booking.openDirect}
              </a>
            </p>
          )}
        </div>
      )}
      <div id={elementId} className="min-h-[620px] w-full overflow-auto md:min-h-[680px]" />
    </div>
  );
}

export function Booking() {
  const { t, tr } = useLocale();
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });
  // Ne charge Cal.com que lorsque la section approche de l'écran
  const nearView = useInView(ref, { once: true, margin: "600px" });
  const [activeId, setActiveId] = useState(booking.types[0].id);

  const infoPills = t.booking.pills;

  return (
    <section id="booking" className="relative px-3 py-24 md:px-6 md:py-32" ref={ref}>
      <div className="mx-auto max-w-[1280px] rounded-[14px] border border-white/60 bg-white/65 px-5 py-14 shadow-[0_30px_80px_-30px_rgb(0_0_0/0.3)] backdrop-blur-2xl md:px-14 md:py-20">
        <div>
          <motion.h2
            className="section-title text-[clamp(2.4rem,6.5vw,5rem)]"
            initial={{ opacity: 0, y: 40 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
          >
            {t.booking.title}
          </motion.h2>
          <p className="mt-4 max-w-xl text-[17px] leading-relaxed text-ink/70">
            {t.booking.intro}
          </p>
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

        {/* Choix du type de rendez-vous */}
        <motion.div
          role="tablist"
          aria-label={t.booking.typeLabel}
          className="mt-8 grid gap-2.5 md:mt-10 lg:grid-cols-3 lg:gap-3"
          initial={{ opacity: 0, y: 24 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ delay: 0.2, duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
        >
          {booking.types.map((bt) => {
            const selected = bt.id === activeId;
            return (
              <button
                key={bt.id}
                role="tab"
                aria-selected={selected}
                aria-controls={`cal-panel`}
                onClick={() => setActiveId(bt.id)}
                className={`rounded-2xl border px-4 py-3.5 text-left transition lg:p-5 ${
                  selected
                    ? "border-ink bg-ink text-white shadow-xl"
                    : "border-line bg-white text-ink hover:border-ink/40"
                }`}
              >
                <div className="flex items-center justify-between gap-2">
                  <span
                    className={`whitespace-nowrap font-mono text-[11px] uppercase tracking-wider ${
                      selected ? "text-accent" : "text-muted"
                    }`}
                  >
                    {tr(bt.audience)}
                  </span>
                  <span
                    className={`shrink-0 whitespace-nowrap rounded-full px-2.5 py-0.5 font-mono text-[11px] font-bold ${
                      selected ? "bg-white/15 text-white" : "bg-mist text-ink/70"
                    }`}
                  >
                    {bt.duration}
                  </span>
                </div>
                <p className="mt-1.5 text-lg font-bold tracking-tight lg:mt-2">{tr(bt.label)}</p>
                <p className={`mt-1 text-sm leading-snug ${selected ? "text-white/70" : "text-muted max-lg:hidden"}`}>
                  {tr(bt.description)}
                </p>
              </button>
            );
          })}
        </motion.div>

        {/* Agenda Cal.com intégré */}
        <motion.div
          id="cal-panel"
          role="tabpanel"
          className="mt-6 overflow-hidden rounded-3xl bg-white p-2 shadow-[0_20px_50px_-30px_rgb(0_0_0/0.35)] md:p-4"
          initial={{ opacity: 0, y: 32 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ delay: 0.25, duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
        >
          {booking.types.map((bt) => (
            <CalInline key={bt.id} type={bt} active={nearView && bt.id === activeId} />
          ))}
          {!nearView && <div className="min-h-[620px] md:min-h-[680px]" />}
        </motion.div>

        <p className="mt-4 text-center text-sm text-muted">
          {t.booking.noSlot}{" "}
          <a className="font-semibold text-ink underline underline-offset-2" href={`mailto:${booking.email}`}>
            {booking.email}
          </a>
        </p>
      </div>
    </section>
  );
}
