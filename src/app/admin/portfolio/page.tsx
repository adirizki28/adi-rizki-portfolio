"use client";

import { useState } from "react";
import { Plus, Star, Edit3, Upload, FileText } from "lucide-react";
import { AdminShell } from "@/components/admin/admin-shell";
import { projectsData, experiencesData, faqsData } from "@/data/portfolio";
import { cn } from "@/lib/utils";

type CmsTab = "projects" | "experiences" | "faqs" | "cv";

export default function AdminPortfolioPage() {
  const [tab, setTab] = useState<CmsTab>("projects");
  const [search, setSearch] = useState("");
  const [items, setItems] = useState(() => [
    ...projectsData.map((p) => ({
      slug: p.slug,
      title: p.title.id,
      category: p.category.id,
      thumbBg: p.thumbBg,
      featured: Boolean(p.featured),
      published: true,
    })),
    {
      slug: "stride-platform",
      title: "STRIDE Platform (NDA)",
      category: "UI/UX • Private Deck",
      thumbBg: "#EFECE8",
      featured: false,
      published: false,
    },
  ]);

  function toggleFeatured(slug: string) {
    setItems((prev) =>
      prev.map((it) =>
        it.slug === slug ? { ...it, featured: !it.featured } : it
      )
    );
  }

  function togglePublished(slug: string) {
    setItems((prev) =>
      prev.map((it) =>
        it.slug === slug ? { ...it, published: !it.published } : it
      )
    );
  }

  const visibleProjects = items.filter((p) =>
    `${p.title} ${p.category}`.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <AdminShell searchQuery={search} onSearchChange={setSearch}>
      <div className="space-y-5">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div>
            <h1 className="text-xl md:text-2xl font-bold text-ink">
              Portfolio CMS
            </h1>
            <p className="text-xs md:text-[13px] text-ink-muted">
              Kelola proyek, pengalaman, FAQ, dan file CV ATS langsung ke website publik.
            </p>
          </div>
          <button
            type="button"
            className="inline-flex items-center gap-1.5 rounded-xl bg-ink px-4 py-2 text-xs font-semibold text-white hover:opacity-90 cursor-pointer"
          >
            <Plus className="h-3.5 w-3.5" />
            Tambah Data
          </button>
        </div>

        {/* Tabs */}
        <div className="flex flex-wrap gap-2">
          {(
            [
              ["projects", `Proyek (${items.length})`],
              ["experiences", `Pengalaman (${experiencesData.length})`],
              ["faqs", `FAQ (${faqsData.length})`],
              ["cv", "File CV ATS (2)"],
            ] as const
          ).map(([id, label]) => (
            <button
              key={id}
              type="button"
              onClick={() => setTab(id)}
              className={cn(
                "rounded-full border px-4 py-1.5 text-xs font-semibold transition-colors cursor-pointer",
                tab === id
                  ? "border-ink bg-ink text-white"
                  : "border-border-soft bg-white text-ink-muted hover:text-ink"
              )}
            >
              {label}
            </button>
          ))}
        </div>

        {tab === "projects" && (
          <div className="rounded-2xl border border-border-soft bg-white divide-y divide-border-soft/70 overflow-hidden">
            {visibleProjects.map((p) => (
              <div
                key={p.slug}
                className="flex flex-wrap items-center justify-between gap-4 px-5 py-3.5 hover:bg-surface-soft/50 transition-colors"
              >
                <div className="flex items-center gap-3.5 min-w-0">
                  <div
                    className="h-10 w-16 shrink-0 rounded-lg border border-border-soft"
                    style={{ backgroundColor: p.thumbBg }}
                  />
                  <div className="min-w-0">
                    <p className="truncate text-sm font-semibold text-ink">
                      {p.title}
                    </p>
                    <p className="truncate text-[11px] text-ink-subtle">
                      {p.category}
                    </p>
                  </div>
                </div>

                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={() => toggleFeatured(p.slug)}
                    className={cn(
                      "inline-flex items-center gap-1 rounded-full border px-2.5 py-1 text-[10.5px] font-semibold transition-colors cursor-pointer",
                      p.featured
                        ? "border-brand-orange/30 bg-brand-orange-soft text-brand-orange"
                        : "border-border-soft bg-white text-ink-subtle hover:text-ink"
                    )}
                  >
                    <Star className="h-3 w-3" />
                    Featured
                  </button>
                  <button
                    type="button"
                    onClick={() => togglePublished(p.slug)}
                    className={cn(
                      "rounded-full px-2.5 py-1 text-[10.5px] font-semibold cursor-pointer",
                      p.published
                        ? "bg-[#ECF8F2] text-[#1E8458]"
                        : "bg-surface-soft text-ink-subtle"
                    )}
                  >
                    {p.published ? "Published" : "Draft"}
                  </button>
                  <button
                    type="button"
                    className="inline-flex items-center gap-1 rounded-full border border-border-soft bg-white px-3 py-1 text-[11px] font-medium text-ink hover:bg-surface-soft cursor-pointer"
                  >
                    <Edit3 className="h-3 w-3" />
                    Edit
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}

        {tab === "experiences" && (
          <div className="space-y-3">
            {experiencesData.map((exp) => (
              <div
                key={exp.company}
                className="flex flex-wrap items-start justify-between gap-4 rounded-2xl border border-border-soft bg-white p-5"
              >
                <div className="space-y-1 max-w-2xl">
                  <p className="text-[11px] font-semibold text-brand-orange">
                    {exp.company} • {exp.period.id}
                  </p>
                  <h3 className="text-base font-bold text-ink">{exp.role.id}</h3>
                  <p className="text-xs text-ink-muted">{exp.description.id}</p>
                </div>
                <button
                  type="button"
                  className="inline-flex items-center gap-1 rounded-full border border-border-soft px-3 py-1.5 text-xs font-medium text-ink hover:bg-surface-soft cursor-pointer"
                >
                  <Edit3 className="h-3.5 w-3.5" />
                  Edit
                </button>
              </div>
            ))}
          </div>
        )}

        {tab === "faqs" && (
          <div className="space-y-3">
            {faqsData.map((f) => (
              <div
                key={f.question.id}
                className="flex flex-wrap items-start justify-between gap-4 rounded-2xl border border-border-soft bg-white p-5"
              >
                <div className="space-y-1 max-w-2xl">
                  <h3 className="text-sm font-bold text-ink">{f.question.id}</h3>
                  <p className="text-xs text-ink-muted">{f.answer.id}</p>
                </div>
                <button
                  type="button"
                  className="inline-flex items-center gap-1 rounded-full border border-border-soft px-3 py-1.5 text-xs font-medium text-ink hover:bg-surface-soft cursor-pointer"
                >
                  <Edit3 className="h-3.5 w-3.5" />
                  Edit
                </button>
              </div>
            ))}
          </div>
        )}

        {/* CV ATS Assets (always visible on CV tab or bottom of Projects) */}
        {(tab === "cv" || tab === "projects") && (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 pt-2">
            {[
              {
                label: "CV ATS Bahasa Indonesia (Aktif)",
                file: "CV_ATS_ID.pdf",
                note: "Digunakan otomatis saat template ID dipilih",
              },
              {
                label: "CV ATS Bahasa Inggris (Aktif)",
                file: "CV_ATS_EN.pdf",
                note: "Digunakan otomatis saat template EN dipilih",
              },
            ].map((cv) => (
              <div
                key={cv.file}
                className="flex items-center justify-between gap-4 rounded-2xl border border-border-soft bg-surface-soft p-5"
              >
                <div className="flex items-center gap-3 min-w-0">
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-white border border-border-soft text-brand-orange">
                    <FileText className="h-5 w-5" />
                  </div>
                  <div className="min-w-0">
                    <p className="text-[11px] font-semibold text-brand-orange">
                      {cv.label}
                    </p>
                    <p className="truncate text-sm font-bold text-ink">{cv.file}</p>
                    <p className="text-[11px] text-ink-subtle">{cv.note}</p>
                  </div>
                </div>
                <button
                  type="button"
                  className="inline-flex shrink-0 items-center gap-1.5 rounded-full border border-border-soft bg-white px-3.5 py-2 text-xs font-semibold text-ink hover:bg-surface-alt cursor-pointer"
                >
                  <Upload className="h-3.5 w-3.5" />
                  Ganti PDF
                </button>
              </div>
            ))}
          </div>
        )}
      </div>
    </AdminShell>
  );
}
