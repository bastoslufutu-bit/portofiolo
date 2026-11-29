"use client";

import { useRef, useState } from "react";
import { motion, useInView, AnimatePresence } from "framer-motion";
import { showreel, type ShowreelVideo } from "@/lib/data";
import { SparkIcon } from "@/components/icons";

function VideoCard({
  video,
  index,
  isInView,
  onOpen,
}: {
  video: ShowreelVideo;
  index: number;
  isInView: boolean;
  onOpen: () => void;
}) {
  const videoRef = useRef<HTMLVideoElement>(null);

  const startPreview = () => {
    const el = videoRef.current;
    if (!el) return;
    el.currentTime = 0;
    el.play().catch(() => {});
  };
  const stopPreview = () => {
    const el = videoRef.current;
    if (!el) return;
    el.pause();
    el.currentTime = 0;
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 50 }}
      animate={isInView ? { opacity: 1, y: 0 } : {}}
      transition={{ delay: 0.1 + index * 0.15, duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
    >
      <button
        onClick={onOpen}
        onMouseEnter={startPreview}
        onMouseLeave={stopPreview}
        className="group block w-full text-left rounded-2xl bg-mist/60 p-2.5 shadow-[0_20px_50px_-30px_rgb(0_0_0/0.3)] transition-shadow hover:shadow-[0_30px_70px_-30px_rgb(0_0_0/0.45)] md:p-3"
        aria-label={`Lire la vidéo ${video.title}`}
      >
        <div data-cursor="Lire" className="relative aspect-video overflow-hidden rounded-xl bg-ink">
          <video
            ref={videoRef}
            className="h-full w-full object-cover"
            src={video.src}
            poster={video.poster}
            muted
            loop
            playsInline
            preload="metadata"
          />
          <span className="absolute left-3 top-3 rounded-full bg-white px-3 py-1 text-[11px] font-bold uppercase tracking-wide text-ink">
            {video.tag}
          </span>
          <span className="pointer-events-none absolute inset-0 grid place-items-center opacity-100 transition-opacity duration-300 group-hover:opacity-0">
            <span className="grid size-16 place-items-center rounded-full bg-white/90 text-ink shadow-xl backdrop-blur">
              <svg viewBox="0 0 24 24" fill="currentColor" className="size-6 translate-x-0.5">
                <path d="M8 5.5v13l11-6.5-11-6.5Z" />
              </svg>
            </span>
          </span>
        </div>
        <div className="px-2 pb-2.5 pt-4 md:px-3">
          <h3 className="text-lg font-medium leading-snug tracking-tight md:text-xl">
            {video.title}
          </h3>
          <p className="mt-1.5 line-clamp-2 text-sm text-muted">{video.description}</p>
        </div>
      </button>
    </motion.div>
  );
}

export function Showreel() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });
  const [active, setActive] = useState<ShowreelVideo | null>(null);

  return (
    <section id="showreel" className="relative px-3 md:px-6" ref={ref}>
      <div className="frame relative mx-auto max-w-[1280px] overflow-hidden bg-paper px-5 pb-16 pt-14 md:px-16 md:pb-24 md:pt-20">
        {/* Header */}
        <div className="relative text-center">
          <p
            aria-hidden="true"
            className="ghost-title absolute inset-x-0 -top-4 text-[clamp(4rem,15vw,12rem)] md:-top-10"
          >
            Showreel
          </p>
          <h2 className="section-title relative text-[clamp(2.4rem,6.5vw,5rem)]">
            /SHOWREEL
          </h2>
          <p className="relative mx-auto mt-5 max-w-2xl text-[17px] leading-relaxed text-ink/70">
            Des créations animées et spots publicitaires percutants — survolez pour un aperçu,
            cliquez pour regarder avec le son.
          </p>
        </div>

        {/* Grid */}
        <div className="mt-12 grid gap-6 md:mt-16 md:grid-cols-3 md:gap-8">
          {showreel.map((video, i) => (
            <VideoCard
              key={video.src}
              video={video}
              index={i}
              isInView={isInView}
              onOpen={() => setActive(video)}
            />
          ))}
        </div>
      </div>

      {/* Full-screen player */}
      <AnimatePresence>
        {active && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[120] flex items-center justify-center bg-black/85 p-3 backdrop-blur-md md:p-6"
            onClick={() => setActive(null)}
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
              className="w-full max-w-4xl overflow-hidden rounded-2xl border border-white/15 bg-code text-white shadow-2xl"
              onClick={(e) => e.stopPropagation()}
            >
              <div className="flex items-center justify-between border-b border-white/10 px-5 py-3.5">
                <div className="flex items-center gap-3">
                  <span className="grid size-8 place-items-center rounded-lg bg-accent text-white">
                    <SparkIcon className="size-4" />
                  </span>
                  <p className="font-display text-sm font-bold tracking-wide">{active.title}</p>
                </div>
                <button
                  onClick={() => setActive(null)}
                  className="grid size-8 place-items-center rounded-full bg-white/10 text-white/70 transition hover:bg-white/20 hover:text-white"
                  aria-label="Fermer la vidéo"
                >
                  ✕
                </button>
              </div>
              <video
                key={active.src}
                className="w-full bg-black"
                src={active.src}
                poster={active.poster}
                controls
                autoPlay
                loop
                playsInline
              />
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
