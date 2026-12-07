"use client";

import { useState, useRef } from "react";
import { motion, useInView } from "framer-motion";
import Image from "next/image";
import { projects, type Project } from "@/lib/data";
import { ArrowUpRightIcon } from "@/components/icons";
import { useLocale } from "@/i18n/locale-context";

type Filter = "all" | "real" | "exploration";

export function Projects() {
  const { t } = useLocale();
  const [filter, setFilter] = useState<Filter>("all");
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  const filtered = filter === "all" ? projects : projects.filter((p) => p.category === filter);
  const displayed = filtered;

  const filters: { label: string; value: Filter }[] = [
    { label: t.projects.all, value: "all" },
    { label: t.projects.real, value: "real" },
    { label: t.projects.exploration, value: "exploration" },
  ];

  return (
    <section id="work" className="relative px-3 md:px-6" ref={ref}>
      <div className="frame relative mx-auto max-w-[1280px] overflow-hidden bg-paper px-5 pb-16 pt-14 md:px-16 md:pb-24 md:pt-20">
        {/* Header */}
        <div className="relative text-center">
          <p
            aria-hidden="true"
            className="ghost-title absolute inset-x-0 -top-4 text-[clamp(4rem,15vw,12rem)] md:-top-10"
          >
            {t.projects.ghost}
          </p>
          <h2 className="section-title relative text-[clamp(2.4rem,6.5vw,5rem)]">
            {t.projects.title}
          </h2>
        </div>

        {/* Filters */}
        <div className="mt-12 flex flex-wrap items-center justify-between gap-4 md:mt-20">
          <div className="flex gap-1 rounded-full bg-mist p-1">
            {filters.map((f) => (
              <button
                key={f.value}
                onClick={() => setFilter(f.value)}
                className={`relative rounded-full px-4 py-2 text-sm font-semibold transition-colors md:text-[15px] ${
                  filter === f.value ? "text-white" : "text-ink/70 hover:text-ink"
                }`}
              >
                {filter === f.value && (
                  <motion.span
                    layoutId="activeFilter"
                    className="absolute inset-0 rounded-full bg-ink"
                    transition={{ type: "spring", stiffness: 500, damping: 30 }}
                  />
                )}
                <span className="relative">{f.label}</span>
              </button>
            ))}
          </div>
        </div>

        {/* Grid */}
        <motion.div layout className="mt-10 grid gap-6 md:grid-cols-2 md:gap-10">
          {displayed.map((project, i) => (
            <ProjectCard key={project.url + project.title.en} project={project} index={i} isInView={isInView} />
          ))}
        </motion.div>
      </div>
    </section>
  );
}

function ProjectCard({
  project,
  index,
  isInView,
}: {
  project: Project;
  index: number;
  isInView: boolean;
}) {
  const { t, tr } = useLocale();
  const [imgError, setImgError] = useState(false);
  const title = tr(project.title);
  const categoryLabel =
    project.category === "real" ? t.projects.realLabel : t.projects.explorationLabel;

  return (
    <motion.article
      className="group rounded-2xl bg-mist/60 p-2.5 shadow-[0_20px_50px_-30px_rgb(0_0_0/0.3)] md:p-3"
      initial={{ opacity: 0, y: 50 }}
      animate={isInView ? { opacity: 1, y: 0 } : {}}
      transition={{ delay: 0.1 + index * 0.15, duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
    >
      <a
        href={project.url}
        target={project.url.startsWith("http") ? "_blank" : undefined}
        rel="noreferrer"
        className="block"
      >
        <div data-cursor={t.cursor.view} className="relative aspect-[3/2] overflow-hidden rounded-xl bg-ink">
          {!imgError && project.image ? (
            <Image
              alt={title}
              fill
              unoptimized
              onError={() => setImgError(true)}
              className="object-cover transition-transform duration-[1.2s] ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-[1.06]"
              sizes="(max-width: 768px) 100vw, 600px"
              src={project.image}
            />
          ) : (
            <div className="flex h-full w-full items-center justify-center bg-gradient-to-br from-neutral-800 to-neutral-900 text-white font-display text-2xl font-bold tracking-tight">
              {title.split("—")[0]}
            </div>
          )}
          <span className="absolute left-3 top-3 rounded-full bg-white px-3 py-1 text-[11px] font-bold uppercase tracking-wide text-ink">
            {categoryLabel}
          </span>
          <span className="absolute left-1/2 top-1/2 grid size-16 -translate-x-1/2 -translate-y-1/2 scale-0 place-items-center rounded-full bg-white text-ink shadow-xl transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-100 md:hidden">
            <ArrowUpRightIcon className="size-6" />
          </span>
        </div>
        <div className="px-2 pb-3 pt-5 md:px-3">
          <h3 className="text-xl font-medium leading-snug tracking-tight md:text-[1.6rem]">
            {title}
          </h3>
          <p className="mt-2 line-clamp-2 text-[15px] text-muted">{tr(project.description)}</p>
          <div className="mt-5 flex flex-wrap gap-2">
            {tr(project.tags).map((tag) => (
              <span key={tag} className="pill px-4 py-1.5 text-sm font-medium text-ink/80">
                {tag}
              </span>
            ))}
          </div>
        </div>
      </a>
    </motion.article>
  );
}
