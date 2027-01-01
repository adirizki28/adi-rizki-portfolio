"use client";

import { useRef } from "react";
import Link from "next/link";
import Image from "next/image";
import { ArrowUpRight } from "lucide-react";
import { motion, useScroll, useTransform, type MotionValue } from "framer-motion";
import { Card } from "./ui/card";
import type { Locale, ProjectItem } from "@/data/portfolio";

function StackingCard({
  project,
  index,
  total,
  progress,
  locale,
}: {
  project: ProjectItem;
  index: number;
  total: number;
  progress: MotionValue<number>;
  locale: Locale;
}) {
  const targetScale = 1 - (total - 1 - index) * 0.032;
  const startRange = index / total;
  const scale = useTransform(progress, [startRange, 1], [1, targetScale]);

  return (
    <div
      className="sticky"
      style={{
        top: `${92 + index * 18}px`,
        zIndex: index + 1,
      }}
    >
      <motion.div
        style={{ scale, transformOrigin: "top center" }}
        className="mb-6 md:mb-8"
      >
        <Link href={`/projects/${project.slug}`} className="block group">
          <Card className="p-4 md:p-6 bg-white border-border-soft shadow-[0_-6px_28px_rgba(31,30,28,0.06)] group-hover:border-brand-orange/40 group-hover:shadow-[0_12px_32px_rgba(31,30,28,0.1)] flex flex-col md:flex-row items-stretch md:items-center gap-5 md:gap-8 transition-shadow">
            <div
              className="relative aspect-[4/3] w-full md:w-[290px] shrink-0 overflow-hidden rounded-[14px] border"
              style={{
                backgroundColor: project.thumbBg,
                borderColor: project.thumbBorder,
              }}
            >
              {project.image ? (
                <Image
                  src={project.image}
                  alt={project.title[locale]}
                  fill
                  className="object-cover object-center transition-transform duration-500 ease-out group-hover:scale-105"
                />
              ) : (
                <div className="flex h-full w-full items-center justify-center p-4 text-center">
                  <span
                    className="text-xs font-bold uppercase tracking-wider transition-transform duration-300 group-hover:scale-105"
                    style={{ color: project.thumbText }}
                  >
                    {project.title[locale]}
                  </span>
                </div>
              )}
            </div>

            <div className="flex-1 space-y-2.5 py-1">
              <div className="flex items-center justify-between gap-2">
                <span className="inline-block text-[11px] font-semibold text-brand-orange">
                  {project.category[locale]}
                </span>
                <span className="text-[11px] font-semibold text-ink-subtle tabular-nums">
                  0{index + 1} / 0{total}
                </span>
              </div>
              <div className="flex items-center justify-between gap-3">
                <h3 className="text-lg md:text-[24px] font-bold text-ink group-hover:text-brand-orange transition-colors">
                  {project.title[locale]}
                </h3>
                <ArrowUpRight className="h-5 w-5 shrink-0 text-ink-subtle transition-all duration-200 group-hover:text-brand-orange group-hover:translate-x-1 group-hover:-translate-y-1" />
              </div>
              <p className="text-sm leading-[1.65] text-ink-muted max-w-xl">
                {project.summary[locale]}
              </p>
              <div className="flex flex-wrap gap-1.5 pt-1">
                {project.tools.slice(0, 3).map((tool) => (
                  <span
                    key={tool}
                    className="rounded-full bg-surface-soft px-2.5 py-1 text-[10px] font-medium text-ink-muted"
                  >
                    {tool}
                  </span>
                ))}
              </div>
            </div>
          </Card>
        </Link>
      </motion.div>
    </div>
  );
}

export function StickyProjectCards({
  projects,
  locale,
}: {
  projects: ProjectItem[];
  locale: Locale;
}) {
  const containerRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end end"],
  });

  return (
    <div ref={containerRef} className="relative pt-2 pb-4">
      {projects.map((project, index) => (
        <StackingCard
          key={project.slug}
          project={project}
          index={index}
          total={projects.length}
          progress={scrollYProgress}
          locale={locale}
        />
      ))}
    </div>
  );
}
