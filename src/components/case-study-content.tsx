"use client";

import Link from "next/link";
import Image from "next/image";
import { ArrowUpRight } from "lucide-react";
import { motion } from "framer-motion";
import { useLanguage } from "./language-provider";
import { Badge } from "./ui/badge";
import { Button } from "./ui/button";
import { Card } from "./ui/card";
import { FadeInUp, EASE_HUMANIST } from "./motion-primitives";
import type { ProjectItem } from "@/data/portfolio";

export function CaseStudyContent({
  project,
  otherProjects,
}: {
  project: ProjectItem;
  otherProjects: ProjectItem[];
}) {
  const { locale } = useLanguage();

  return (
    <main className="w-full overflow-x-clip">
      {/* Centered Hero */}
      <section className="w-full bg-surface-soft px-5 md:px-8 py-14 md:py-20 text-center">
        <div className="mx-auto max-w-3xl space-y-4">
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4, ease: EASE_HUMANIST }}
          >
            <Badge variant="accent">
              {locale === "id"
                ? "UI/UX Design • Studi Kasus"
                : "UI/UX Design • Case Study"}
            </Badge>
          </motion.div>
          <motion.h1
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, delay: 0.06, ease: EASE_HUMANIST }}
            className="text-3xl sm:text-4xl md:text-[48px] font-bold leading-[1.18] tracking-tight text-ink"
          >
            {project.title[locale]}
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, delay: 0.14, ease: EASE_HUMANIST }}
            className="mx-auto max-w-xl text-sm md:text-[15px] text-ink-muted"
          >
            {project.summary[locale]}
          </motion.p>
        </div>
      </section>

      {/* Body */}
      <article className="mx-auto max-w-[960px] px-5 md:px-8 py-14 md:py-16 space-y-12 md:space-y-14">
        {/* 2×2 Metadata */}
        <FadeInUp className="grid grid-cols-1 sm:grid-cols-2 gap-6 pb-8 border-b border-border-soft">
          <div className="space-y-1">
            <p className="text-xs font-medium text-ink-subtle">
              {locale === "id" ? "Nama Klien" : "Client"}
            </p>
            <p className="text-[15px] font-semibold text-ink">{project.client}</p>
          </div>
          <div className="space-y-1">
            <p className="text-xs font-medium text-ink-subtle">
              {locale === "id" ? "Durasi Proyek" : "Duration"}
            </p>
            <p className="text-[15px] font-semibold text-ink">
              {project.duration[locale]}
            </p>
          </div>
          <div className="space-y-1">
            <p className="text-xs font-medium text-ink-subtle">
              {locale === "id" ? "Tanggung Jawab" : "Responsibilities"}
            </p>
            <p className="text-sm leading-[1.6] text-ink-muted">
              {project.responsibilities[locale] || "-"}
            </p>
          </div>
          <div className="space-y-2">
            <p className="text-xs font-medium text-ink-subtle">
              {locale === "id" ? "Pendekatan & Tools" : "Approach & Tools"}
            </p>
            <div className="flex flex-wrap gap-2">
              {project.tools.map((tool) => (
                <Badge key={tool}>{tool}</Badge>
              ))}
            </div>
          </div>
        </FadeInUp>

        {/* Main Showcase Visual */}
        <FadeInUp delay={0.05}>
          <div
            className="relative overflow-hidden rounded-[20px] border"
            style={{
              backgroundColor: project.thumbBg,
              borderColor: project.thumbBorder,
            }}
          >
            {project.image ? (
              <div className="relative aspect-[4/3] w-full">
                <Image
                  src={project.image}
                  alt={project.title[locale]}
                  fill
                  className="object-cover object-center"
                />
              </div>
            ) : (
              <div className="flex h-64 sm:h-80 items-center justify-center p-8 text-center">
                <div className="space-y-2">
                  <p
                    className="text-lg font-bold uppercase tracking-wider"
                    style={{ color: project.thumbText }}
                  >
                    {project.title[locale]}
                  </p>
                  <p className="text-xs text-ink-subtle">
                    {locale === "id"
                      ? "Slot visual studi kasus — siap ditambahkan di folder public/images"
                      : "Case study visual slot — add image inside public/images"}
                  </p>
                </div>
              </div>
            )}
          </div>
        </FadeInUp>

        {/* Narrative Sections */}
        <div className="space-y-10">
          {[
            {
              title: locale === "id" ? "Tentang Proyek" : "About the Project",
              body: project.about[locale],
            },
            {
              title: locale === "id" ? "Tantangan" : "Challenge",
              body: project.challenge[locale],
            },
            {
              title: locale === "id" ? "Proses Kerja" : "Process",
              body: project.process[locale],
            },
            {
              title: locale === "id" ? "Hasil & Dampak" : "Result & Impact",
              body: project.result[locale],
            },
          ]
            .filter((sec) => sec.body && sec.body.trim() !== "" && sec.body.trim() !== "-")
            .map((sec) => (
              <FadeInUp key={sec.title} className="space-y-3">
                <h2 className="text-2xl font-bold text-ink">{sec.title}</h2>
                <p className="text-[15px] leading-[1.7] text-ink-muted whitespace-pre-line">
                  {sec.body}
                </p>
              </FadeInUp>
            ))}
        </div>

        {/* Quote Highlight */}
        {project.quote[locale] && project.quote[locale].trim() !== "" && (
          <FadeInUp>
            <Card className="p-8 md:p-12 text-center space-y-3">
              <blockquote className="mx-auto max-w-2xl text-lg md:text-xl font-semibold leading-[1.5] text-ink">
                “{project.quote[locale]}”
              </blockquote>
              <p className="text-xs font-medium text-brand-orange">
                {locale === "id"
                  ? "Prinsip Utama • Adi Rizki Kurniawan"
                  : "Core Principle • Adi Rizki Kurniawan"}
              </p>
            </Card>
          </FadeInUp>
        )}

        {/* Other Works */}
        <FadeInUp className="pt-4 space-y-6">
          <h2 className="text-center text-2xl md:text-[28px] font-bold text-ink">
            {locale === "id" ? "Karya Lainnya" : "Other Works"}
          </h2>
          <div className="space-y-4">
            {otherProjects.map((other) => (
              <Link
                key={other.slug}
                href={`/projects/${other.slug}`}
                className="block group"
              >
                <motion.div
                  whileHover={{ y: -3 }}
                  transition={{ type: "spring", stiffness: 360, damping: 26 }}
                >
                  <Card className="p-4 md:p-5 group-hover:border-brand-orange/35 group-hover:shadow-md flex flex-col sm:flex-row items-stretch sm:items-center gap-5">
                    <div
                      className="relative aspect-[4/3] w-full sm:w-52 shrink-0 overflow-hidden rounded-xl border"
                      style={{
                        backgroundColor: other.thumbBg,
                        borderColor: other.thumbBorder,
                      }}
                    >
                      {other.image ? (
                        <Image
                          src={other.image}
                          alt={other.title[locale]}
                          fill
                          className="object-cover object-center transition-transform duration-500 ease-out group-hover:scale-105"
                        />
                      ) : (
                        <div className="flex h-full w-full items-center justify-center p-3 text-center">
                          <span
                            className="text-xs font-bold uppercase tracking-wider"
                            style={{ color: other.thumbText }}
                          >
                            {other.title[locale]}
                          </span>
                        </div>
                      )}
                    </div>
                    <div className="flex-1 space-y-1">
                      <span className="text-[11px] font-semibold text-brand-orange">
                        {other.category[locale]}
                      </span>
                      <div className="flex items-center justify-between gap-2">
                        <h3 className="text-lg font-bold text-ink group-hover:text-brand-orange transition-colors">
                          {other.title[locale]}
                        </h3>
                        <ArrowUpRight className="h-4 w-4 shrink-0 text-ink-subtle transition-all duration-200 group-hover:text-brand-orange group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                      </div>
                      <p className="text-xs md:text-sm text-ink-muted line-clamp-2">
                        {other.summary[locale]}
                      </p>
                    </div>
                  </Card>
                </motion.div>
              </Link>
            ))}
          </div>
          <div className="text-center pt-2">
            <Link href="/#karya">
              <Button variant="outline">
                {locale === "id" ? "Lihat Semua Karya" : "View All Work"}
              </Button>
            </Link>
          </div>
        </FadeInUp>
      </article>
    </main>
  );
}
