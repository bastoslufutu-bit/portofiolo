"use client";

import { useState, useRef } from "react";
import { motion, useInView } from "framer-motion";
import Image from "next/image";
import { projects, type Project, type ProjectStatus } from "@/lib/data";
import { ArrowUpRightIcon } from "@/components/icons";
import { useLocale } from "@/i18n/locale-context";

type Filter = "all" | "shipped" | "building";

const matches = (filter: Filter, status: ProjectStatus) =>
  filter === "all" || (filter === "building" ? status === "building" : status !== "building");

const statusStyle: Record<ProjectStatus, string> = {
  live: "bg-ok",
  inUse: "bg-ok",
  building: "bg-accent",
};

export function Projects() {
  const { t } = useLocale();
  const [filter, setFilter] = useState<Filter>("all");
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  const displayed = projects.filter((p) => matches(filter, p.status));

  const filters: { label: string; value: Filter }[] = [
    { label: t.projects.all, value: "all" },
    { label: t.projects.shipped, value: "shipped" },
    { label: t.projects.building, value: "building" },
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
          <p className="relative mx-auto mt-6 max-w-2xl text-base text-muted md:text-lg">
            {t.projects.intro}
          </p>
        </div>

        {/* Filters */}
        <div className="mt-10 flex flex-wrap items-center justify-between gap-4 md:mt-14">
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
            <ProjectCard key={project.title} project={project} index={i} isInView={isInView} />
          ))}
        </motion.div>
      </div>
    </section>
  );
}

function StatusBadge({ status }: { status: ProjectStatus }) {
  const { t } = useLocale();
  return (
    <span className="inline-flex items-center gap-1.5 rounded-full bg-white px-3 py-1 text-[11px] font-bold uppercase tracking-wide text-ink shadow-sm">
      <span
        className={`size-1.5 rounded-full ${statusStyle[status]} ${status === "live" ? "animate-pulse-dot" : ""}`}
      />
      {t.projects.status[status]}
    </span>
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
  const featured = project.featured;

  const visual = (
    <div
      data-cursor={project.url ? t.cursor.view : undefined}
      className={`relative overflow-hidden rounded-xl bg-ink ${featured ? "aspect-[3/2] md:aspect-auto md:h-full md:min-h-[420px]" : "aspect-[3/2]"}`}
    >
      <Image
        alt={`${project.title} · ${tr(project.tagline)}`}
        fill
        unoptimized
        className="object-cover transition-transform duration-[1.2s] ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-[1.04]"
        sizes={featured ? "(max-width: 768px) 100vw, 760px" : "(max-width: 768px) 100vw, 600px"}
        src={project.image}
      />
      <div className="absolute left-3 top-3">
        <StatusBadge status={project.status} />
      </div>
    </div>
  );

  return (
    <motion.article
      className={`group rounded-2xl bg-mist/60 p-2.5 shadow-[0_20px_50px_-30px_rgb(0_0_0/0.3)] md:p-3 ${
        featured ? "md:col-span-2 md:grid md:grid-cols-[1.45fr_1fr] md:gap-4" : "flex flex-col"
      }`}
      initial={{ opacity: 0, y: 50 }}
      animate={isInView ? { opacity: 1, y: 0 } : {}}
      transition={{ delay: 0.1 + index * 0.12, duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
    >
      {project.url ? (
        <a href={project.url} target="_blank" rel="noreferrer" className="block">
          {visual}
        </a>
      ) : (
        visual
      )}

      <div className={`flex flex-1 flex-col px-2 pb-3 pt-5 md:px-3 ${featured ? "md:py-6" : ""}`}>
        <p className="text-xs font-bold uppercase tracking-[0.14em] text-accent">
          {t.projects.solo} · {tr(project.tagline)}
        </p>
        <h3
          className={`mt-2 font-medium leading-tight tracking-tight ${featured ? "text-3xl md:text-[2.6rem]" : "text-xl md:text-[1.6rem]"}`}
        >
          {project.title}
        </h3>
        <p className={`mt-3 text-[15px] text-muted ${featured ? "md:text-base" : ""}`}>
          {tr(project.description)}
        </p>

        {featured && (
          <ul className="mt-5 space-y-2 text-[15px] text-ink/85">
            {tr(project.highlights).map((h) => (
              <li key={h} className="flex gap-2.5">
                <span aria-hidden="true" className="mt-2 size-1.5 shrink-0 rounded-full bg-accent" />
                {h}
              </li>
            ))}
          </ul>
        )}

        <div className="mt-5 flex flex-wrap gap-2">
          {project.stack.map((tech) => (
            <span key={tech} className="pill px-3.5 py-1 text-[13px] font-medium text-ink/80">
              {tech}
            </span>
          ))}
        </div>

        {project.url && (
          <a
            href={project.url}
            target="_blank"
            rel="noreferrer"
            className="mt-auto inline-flex items-center gap-1.5 self-start pt-6 text-sm font-semibold text-ink underline-offset-4 hover:underline"
          >
            {t.projects.visit} <ArrowUpRightIcon className="size-4" />
          </a>
        )}
      </div>
    </motion.article>
  );
}
