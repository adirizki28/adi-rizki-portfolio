"use client";

import { useState, useCallback } from "react";
import Image from "next/image";
import { X, ArrowUpRight, Sparkles } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { useModalLock } from "./admin/use-modal-lock";
import {
  FadeInUp,
  StaggerGrid,
  StaggerItem,
  EASE_HUMANIST,
} from "./motion-primitives";
import type { ExplorationItem, Locale } from "@/data/portfolio";

export function ExplorationsSection({
  explorations,
  locale,
}: {
  explorations: ExplorationItem[];
  locale: Locale;
}) {
  const [active, setActive] = useState<ExplorationItem | null>(null);
  const closeModal = useCallback(() => setActive(null), []);
  const modalRef = useModalLock(Boolean(active), closeModal);

  return (
    <section
      id="eksplorasi"
      className="snap-section mx-auto max-w-[1120px] px-5 md:px-8 pt-16 md:pt-20 pb-4 space-y-8"
    >
      <FadeInUp className="flex flex-col md:flex-row md:items-end justify-between gap-4">
        <div className="space-y-2">
          <div className="inline-flex items-center gap-1.5 text-xs font-semibold text-brand-orange">
            <Sparkles className="h-3.5 w-3.5" />
            {locale === "id" ? "Arsip Visual & Magang" : "Visual & Internship Archive"}
          </div>
          <h2 className="text-2xl sm:text-3xl md:text-[32px] font-bold leading-[1.2] tracking-tight text-ink">
            {locale === "id" ? "Eksplorasi Desain" : "Design Explorations"}
          </h2>
        </div>
        <p className="max-w-md text-sm leading-[1.65] text-ink-muted">
          {locale === "id"
            ? "Kumpulan eksplorasi UI, mobile app, dan komponen desain yang dikerjakan saat magang dan latihan harian — klik gambar untuk melihat ukuran penuh."
            : "A curated collection of UI, mobile app, and component explorations created during my internship and daily practice — click any shot to inspect full size."}
        </p>
      </FadeInUp>

      {explorations.length === 0 ? (
        <div className="rounded-2xl border border-dashed border-border-soft bg-surface-soft/50 py-12 px-6 text-center text-sm text-ink-muted">
          {locale === "id"
            ? "Belum ada desain eksplorasi. Tambahkan melalui Dashboard Admin → Portfolio CMS → Tab Eksplorasi."
            : "No explorations yet. Add them via Admin Dashboard → Portfolio CMS → Explorations tab."}
        </div>
      ) : (
        <StaggerGrid
          staggerDelay={0.06}
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5"
        >
          {explorations.map((item) => (
            <StaggerItem key={item.id}>
              <button
                type="button"
                onClick={() => setActive(item)}
                className="group w-full text-left rounded-2xl border border-border-soft bg-white p-2.5 transition-all duration-300 hover:-translate-y-1 hover:border-brand-orange/40 hover:shadow-[0_12px_30px_rgba(31,30,28,0.08)] cursor-pointer"
              >
                <div className="relative aspect-[4/3] w-full overflow-hidden rounded-xl bg-surface-soft">
                  <Image
                    src={item.imageUrl}
                    alt={item.title[locale]}
                    fill
                    className="object-cover object-center transition-transform duration-500 ease-out group-hover:scale-105"
                  />
                </div>
                <div className="px-1.5 pt-3 pb-1 space-y-1">
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-[11px] font-semibold text-brand-orange">
                      {item.category[locale]}
                    </span>
                    <ArrowUpRight className="h-3.5 w-3.5 shrink-0 text-ink-subtle transition-all duration-200 group-hover:text-brand-orange group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                  </div>
                  <h3 className="truncate text-sm font-bold text-ink group-hover:text-brand-orange transition-colors">
                    {item.title[locale]}
                  </h3>
                  {item.caption[locale] && (
                    <p className="text-xs leading-[1.55] text-ink-muted line-clamp-2">
                      {item.caption[locale]}
                    </p>
                  )}
                </div>
              </button>
            </StaggerItem>
          ))}
        </StaggerGrid>
      )}

      {/* Lightbox Preview Modal */}
      <AnimatePresence>
        {active && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6">
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={closeModal}
              className="absolute inset-0 bg-ink/55 backdrop-blur-[3px]"
            />
            <motion.div
              ref={modalRef}
              tabIndex={-1}
              role="dialog"
              aria-modal="true"
              aria-label={active.title[locale]}
              data-lenis-prevent
              initial={{ opacity: 0, scale: 0.96, y: 12 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.96, y: 8 }}
              transition={{ duration: 0.22, ease: EASE_HUMANIST }}
              className="relative z-10 w-full max-w-4xl max-h-[92vh] overflow-y-auto overscroll-contain rounded-2xl border border-border-soft bg-white p-4 sm:p-6 shadow-2xl focus:outline-none"
            >
              <div className="flex items-start justify-between gap-4 pb-4">
                <div className="space-y-1 min-w-0">
                  <p className="text-xs font-semibold text-brand-orange">
                    {active.category[locale]}
                  </p>
                  <h3 className="text-lg sm:text-xl font-bold text-ink">
                    {active.title[locale]}
                  </h3>
                </div>
                <button
                  type="button"
                  onClick={closeModal}
                  aria-label="Close preview"
                  className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-border-soft text-ink-muted hover:text-ink hover:bg-surface-soft cursor-pointer"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>

              <div className="relative aspect-[4/3] w-full overflow-hidden rounded-xl border border-border-soft bg-surface-soft">
                <Image
                  src={active.imageUrl}
                  alt={active.title[locale]}
                  fill
                  className="object-contain"
                />
              </div>

              {(active.caption[locale] || active.externalUrl) && (
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pt-4">
                  <p className="text-sm leading-[1.6] text-ink-muted max-w-2xl">
                    {active.caption[locale]}
                  </p>
                  {active.externalUrl && (
                    <a
                      href={active.externalUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex shrink-0 items-center justify-center gap-1.5 rounded-full bg-ink px-4 py-2 text-xs font-semibold text-white hover:opacity-90"
                    >
                      {locale === "id" ? "Buka Link" : "Open Link"}
                      <ArrowUpRight className="h-3.5 w-3.5" />
                    </a>
                  )}
                </div>
              )}
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </section>
  );
}
