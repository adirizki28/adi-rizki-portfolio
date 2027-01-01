"use client";

import { useState, useRef } from "react";
import {
  Plus,
  Star,
  Edit3,
  Upload,
  FileText,
  Trash2,
  X,
} from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { AdminShell } from "@/components/admin/admin-shell";
import { ToastBanner, type ToastMessage } from "@/components/admin/toast-banner";
import { projectsData, experiencesData, faqsData } from "@/data/portfolio";
import { cn } from "@/lib/utils";

type CmsTab = "projects" | "experiences" | "faqs" | "cv";

interface CmsProject {
  slug: string;
  title: string;
  category: string;
  thumbBg: string;
  featured: boolean;
  published: boolean;
}

interface CmsExperience {
  id: string;
  company: string;
  role: string;
  period: string;
  description: string;
}

interface CmsFaq {
  id: string;
  question: string;
  answer: string;
}

export default function AdminPortfolioPage() {
  const [tab, setTab] = useState<CmsTab>("projects");
  const [search, setSearch] = useState("");
  const [toast, setToast] = useState<ToastMessage | null>(null);

  const [projects, setProjects] = useState<CmsProject[]>(() => [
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

  const [experiences, setExperiences] = useState<CmsExperience[]>(() =>
    experiencesData.map((e, i) => ({
      id: `exp-${i}`,
      company: e.company,
      role: e.role.id,
      period: e.period.id,
      description: e.description.id,
    }))
  );

  const [faqs, setFaqs] = useState<CmsFaq[]>(() =>
    faqsData.map((f, i) => ({
      id: `faq-${i}`,
      question: f.question.id,
      answer: f.answer.id,
    }))
  );

  const [cvFiles, setCvFiles] = useState([
    {
      locale: "id" as const,
      label: "CV ATS Bahasa Indonesia (Aktif)",
      fileName: "CV_ATS_ID.pdf",
      updatedAt: "Diperbarui 01 Jan 2027",
      note: "Digunakan otomatis saat template ID dipilih",
    },
    {
      locale: "en" as const,
      label: "CV ATS Bahasa Inggris (Aktif)",
      fileName: "CV_ATS_EN.pdf",
      updatedAt: "Diperbarui 01 Jan 2027",
      note: "Digunakan otomatis saat template EN dipilih",
    },
  ]);

  const idInputRef = useRef<HTMLInputElement>(null);
  const enInputRef = useRef<HTMLInputElement>(null);

  // Generic Modal state for Projects / Experiences / FAQs
  const [modalOpen, setModalOpen] = useState(false);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [fTitle, setFTitle] = useState("");
  const [fSub, setFSub] = useState("");
  const [fExtra, setFExtra] = useState("");
  const [fBody, setFBody] = useState("");

  function notify(text: string) {
    setToast({ id: Date.now(), text });
  }

  function openAddModal() {
    setEditingId(null);
    setFTitle("");
    setFSub("");
    setFExtra("");
    setFBody("");
    setModalOpen(true);
  }

  function openEditProject(p: CmsProject) {
    setTab("projects");
    setEditingId(p.slug);
    setFTitle(p.title);
    setFSub(p.category);
    setFExtra(p.thumbBg);
    setFBody("");
    setModalOpen(true);
  }

  function openEditExp(e: CmsExperience) {
    setTab("experiences");
    setEditingId(e.id);
    setFTitle(e.company);
    setFSub(e.role);
    setFExtra(e.period);
    setFBody(e.description);
    setModalOpen(true);
  }

  function openEditFaq(f: CmsFaq) {
    setTab("faqs");
    setEditingId(f.id);
    setFTitle(f.question);
    setFSub("");
    setFExtra("");
    setFBody(f.answer);
    setModalOpen(true);
  }

  function handleSaveModal(e: React.FormEvent) {
    e.preventDefault();
    if (tab === "projects") {
      if (editingId) {
        setProjects((prev) =>
          prev.map((p) =>
            p.slug === editingId
              ? { ...p, title: fTitle, category: fSub, thumbBg: fExtra || p.thumbBg }
              : p
          )
        );
        notify(`Proyek "${fTitle}" diperbarui.`);
      } else {
        const slug = fTitle.toLowerCase().replace(/[^a-z0-9]+/g, "-") || `proj-${Date.now()}`;
        setProjects((prev) => [
          { slug, title: fTitle, category: fSub || "UI/UX Design", thumbBg: fExtra || "#F7F7F5", featured: false, published: true },
          ...prev,
        ]);
        notify(`Proyek "${fTitle}" ditambahkan.`);
      }
    } else if (tab === "experiences") {
      if (editingId) {
        setExperiences((prev) =>
          prev.map((ex) =>
            ex.id === editingId
              ? { ...ex, company: fTitle, role: fSub, period: fExtra, description: fBody }
              : ex
          )
        );
        notify(`Pengalaman "${fTitle}" diperbarui.`);
      } else {
        setExperiences((prev) => [
          { id: `exp-${Date.now()}`, company: fTitle, role: fSub, period: fExtra, description: fBody },
          ...prev,
        ]);
        notify(`Pengalaman "${fTitle}" ditambahkan.`);
      }
    } else if (tab === "faqs") {
      if (editingId) {
        setFaqs((prev) =>
          prev.map((fq) =>
            fq.id === editingId ? { ...fq, question: fTitle, answer: fBody } : fq
          )
        );
        notify("FAQ diperbarui.");
      } else {
        setFaqs((prev) => [
          { id: `faq-${Date.now()}`, question: fTitle, answer: fBody },
          ...prev,
        ]);
        notify("FAQ baru ditambahkan.");
      }
    }
    setModalOpen(false);
  }

  function handleCvPick(locale: "id" | "en", file?: File) {
    if (!file) return;
    setCvFiles((prev) =>
      prev.map((c) =>
        c.locale === locale
          ? {
              ...c,
              fileName: file.name,
              updatedAt: `Diperbarui barusan (${Math.max(1, Math.round(file.size / 1024))} KB)`,
            }
          : c
      )
    );
    notify(`${file.name} dipilih. Letakkan file di public/cv/ untuk lampiran SMTP.`);
  }

  const visibleProjects = projects.filter((p) =>
    `${p.title} ${p.category}`.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <AdminShell searchQuery={search} onSearchChange={setSearch}>
      <div className="space-y-5">
        <div className="flex flex-wrap items-center justify-between gap-4 border-b border-border-soft pb-4">
          <div>
            <h1 className="text-xl font-bold text-ink">Portfolio CMS</h1>
            <p className="text-xs text-ink-subtle">
              Kelola proyek, pengalaman, FAQ, dan file CV ATS langsung ke website publik.
            </p>
          </div>
          {tab !== "cv" && (
            <button
              type="button"
              onClick={openAddModal}
              className="inline-flex items-center gap-1.5 rounded-lg bg-ink px-4 py-2 text-xs font-semibold text-white hover:opacity-90 cursor-pointer"
            >
              <Plus className="h-3.5 w-3.5" />
              {tab === "projects"
                ? "Tambah Proyek"
                : tab === "experiences"
                  ? "Tambah Pengalaman"
                  : "Tambah FAQ"}
            </button>
          )}
        </div>

        {/* Tabs */}
        <div className="flex flex-wrap gap-2">
          {(
            [
              ["projects", `Proyek (${projects.length})`],
              ["experiences", `Pengalaman (${experiences.length})`],
              ["faqs", `FAQ (${faqs.length})`],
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

        {/* Projects List */}
        {tab === "projects" && (
          <div className="rounded-xl border border-border-soft bg-white divide-y divide-border-soft/70 overflow-hidden">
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
                    onClick={() => {
                      setProjects((prev) =>
                        prev.map((it) =>
                          it.slug === p.slug ? { ...it, featured: !it.featured } : it
                        )
                      );
                      notify(`Status Featured "${p.title}" diubah.`);
                    }}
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
                    onClick={() => {
                      setProjects((prev) =>
                        prev.map((it) =>
                          it.slug === p.slug ? { ...it, published: !it.published } : it
                        )
                      );
                      notify(`"${p.title}" kini ${p.published ? "Draft" : "Published"}.`);
                    }}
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
                    onClick={() => openEditProject(p)}
                    className="inline-flex items-center gap-1 rounded-lg border border-border-soft bg-white px-2.5 py-1 text-[11px] font-medium text-ink hover:bg-surface-soft cursor-pointer"
                  >
                    <Edit3 className="h-3 w-3" />
                    Edit
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      setProjects((prev) => prev.filter((it) => it.slug !== p.slug));
                      notify(`Proyek "${p.title}" dihapus.`);
                    }}
                    className="inline-flex h-7 w-7 items-center justify-center rounded-lg text-ink-subtle hover:bg-red-50 hover:text-red-600 cursor-pointer"
                    aria-label="Delete project"
                  >
                    <Trash2 className="h-3.5 w-3.5" />
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}

        {/* Experiences List */}
        {tab === "experiences" && (
          <div className="space-y-3">
            {experiences.map((exp) => (
              <div
                key={exp.id}
                className="flex flex-wrap items-start justify-between gap-4 rounded-xl border border-border-soft bg-white p-5"
              >
                <div className="space-y-1 max-w-2xl">
                  <p className="text-[11px] font-semibold text-brand-orange">
                    {exp.company} • {exp.period}
                  </p>
                  <h3 className="text-base font-bold text-ink">{exp.role}</h3>
                  <p className="text-xs text-ink-muted">{exp.description}</p>
                </div>
                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={() => openEditExp(exp)}
                    className="inline-flex items-center gap-1 rounded-lg border border-border-soft px-3 py-1.5 text-xs font-medium text-ink hover:bg-surface-soft cursor-pointer"
                  >
                    <Edit3 className="h-3.5 w-3.5" />
                    Edit
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      setExperiences((prev) => prev.filter((e) => e.id !== exp.id));
                      notify(`Pengalaman "${exp.company}" dihapus.`);
                    }}
                    className="inline-flex h-8 w-8 items-center justify-center rounded-lg text-ink-subtle hover:bg-red-50 hover:text-red-600 cursor-pointer"
                    aria-label="Delete experience"
                  >
                    <Trash2 className="h-3.5 w-3.5" />
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}

        {/* FAQs List */}
        {tab === "faqs" && (
          <div className="space-y-3">
            {faqs.map((f) => (
              <div
                key={f.id}
                className="flex flex-wrap items-start justify-between gap-4 rounded-xl border border-border-soft bg-white p-5"
              >
                <div className="space-y-1 max-w-2xl">
                  <h3 className="text-sm font-bold text-ink">{f.question}</h3>
                  <p className="text-xs text-ink-muted">{f.answer}</p>
                </div>
                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={() => openEditFaq(f)}
                    className="inline-flex items-center gap-1 rounded-lg border border-border-soft px-3 py-1.5 text-xs font-medium text-ink hover:bg-surface-soft cursor-pointer"
                  >
                    <Edit3 className="h-3.5 w-3.5" />
                    Edit
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      setFaqs((prev) => prev.filter((fq) => fq.id !== f.id));
                      notify("FAQ dihapus.");
                    }}
                    className="inline-flex h-8 w-8 items-center justify-center rounded-lg text-ink-subtle hover:bg-red-50 hover:text-red-600 cursor-pointer"
                    aria-label="Delete FAQ"
                  >
                    <Trash2 className="h-3.5 w-3.5" />
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}

        {/* Dual CV ATS Upload Cards */}
        {(tab === "cv" || tab === "projects") && (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 pt-2">
            {cvFiles.map((cv) => (
              <div
                key={cv.locale}
                className="flex items-center justify-between gap-4 rounded-xl border border-border-soft bg-surface-soft p-5"
              >
                <div className="flex items-center gap-3 min-w-0">
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-white border border-border-soft text-brand-orange">
                    <FileText className="h-5 w-5" />
                  </div>
                  <div className="min-w-0">
                    <p className="text-[11px] font-semibold text-brand-orange">
                      {cv.label}
                    </p>
                    <p className="truncate text-sm font-bold text-ink">
                      {cv.fileName}
                    </p>
                    <p className="text-[11px] text-ink-subtle">{cv.updatedAt}</p>
                  </div>
                </div>
                <input
                  ref={cv.locale === "id" ? idInputRef : enInputRef}
                  type="file"
                  accept=".pdf"
                  className="hidden"
                  onChange={(e) => handleCvPick(cv.locale, e.target.files?.[0])}
                />
                <button
                  type="button"
                  onClick={() =>
                    (cv.locale === "id" ? idInputRef : enInputRef).current?.click()
                  }
                  className="inline-flex shrink-0 items-center gap-1.5 rounded-lg border border-border-soft bg-white px-3.5 py-2 text-xs font-semibold text-ink hover:bg-surface-alt cursor-pointer"
                >
                  <Upload className="h-3.5 w-3.5" />
                  Ganti PDF
                </button>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* Add / Edit CMS Modal */}
      <AnimatePresence>
        {modalOpen && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setModalOpen(false)}
              className="absolute inset-0 bg-ink/30 backdrop-blur-[2px]"
            />
            <motion.div
              initial={{ opacity: 0, y: 16, scale: 0.97 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 10, scale: 0.97 }}
              transition={{ duration: 0.2 }}
              className="relative z-10 w-full max-w-lg rounded-2xl border border-border-soft bg-white p-6 shadow-xl"
            >
              <div className="flex items-center justify-between pb-4 border-b border-border-soft">
                <h2 className="text-base font-bold text-ink">
                  {editingId ? "Edit" : "Tambah"}{" "}
                  {tab === "projects"
                    ? "Proyek"
                    : tab === "experiences"
                      ? "Pengalaman"
                      : "FAQ"}
                </h2>
                <button
                  type="button"
                  onClick={() => setModalOpen(false)}
                  className="h-8 w-8 inline-flex items-center justify-center rounded-lg border border-border-soft text-ink-muted hover:text-ink cursor-pointer"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>

              <form onSubmit={handleSaveModal} className="mt-4 space-y-3.5">
                <div className="space-y-1">
                  <label className="text-[11px] font-semibold text-ink-muted">
                    {tab === "projects"
                      ? "Judul Proyek"
                      : tab === "experiences"
                        ? "Nama Perusahaan"
                        : "Pertanyaan"}
                  </label>
                  <input
                    required
                    value={fTitle}
                    onChange={(e) => setFTitle(e.target.value)}
                    className="h-10 w-full rounded-lg border border-border-soft bg-surface-soft px-3 text-xs text-ink focus:bg-white focus:outline-none focus:ring-2 focus:ring-brand-orange/25"
                  />
                </div>

                {tab !== "faqs" && (
                  <div className="space-y-1">
                    <label className="text-[11px] font-semibold text-ink-muted">
                      {tab === "projects" ? "Kategori" : "Posisi / Role"}
                    </label>
                    <input
                      required
                      value={fSub}
                      onChange={(e) => setFSub(e.target.value)}
                      className="h-10 w-full rounded-lg border border-border-soft bg-surface-soft px-3 text-xs text-ink focus:bg-white focus:outline-none focus:ring-2 focus:ring-brand-orange/25"
                    />
                  </div>
                )}

                {tab === "experiences" && (
                  <div className="space-y-1">
                    <label className="text-[11px] font-semibold text-ink-muted">
                      Periode
                    </label>
                    <input
                      required
                      value={fExtra}
                      onChange={(e) => setFExtra(e.target.value)}
                      placeholder="Contoh: Agustus – Oktober 2026"
                      className="h-10 w-full rounded-lg border border-border-soft bg-surface-soft px-3 text-xs text-ink focus:bg-white focus:outline-none focus:ring-2 focus:ring-brand-orange/25"
                    />
                  </div>
                )}

                {tab !== "projects" && (
                  <div className="space-y-1">
                    <label className="text-[11px] font-semibold text-ink-muted">
                      {tab === "experiences" ? "Deskripsi" : "Jawaban"}
                    </label>
                    <textarea
                      required
                      rows={3}
                      value={fBody}
                      onChange={(e) => setFBody(e.target.value)}
                      className="w-full rounded-lg border border-border-soft bg-surface-soft p-3 text-xs text-ink focus:bg-white focus:outline-none focus:ring-2 focus:ring-brand-orange/25 resize-none"
                    />
                  </div>
                )}

                <div className="flex justify-end gap-2 pt-3 border-t border-border-soft">
                  <button
                    type="button"
                    onClick={() => setModalOpen(false)}
                    className="rounded-lg border border-border-soft px-4 py-2 text-xs font-semibold text-ink-muted hover:text-ink cursor-pointer"
                  >
                    Batal
                  </button>
                  <button
                    type="submit"
                    className="rounded-lg bg-ink px-5 py-2 text-xs font-semibold text-white hover:opacity-90 cursor-pointer"
                  >
                    Simpan Perubahan
                  </button>
                </div>
              </form>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      <ToastBanner toast={toast} onClose={() => setToast(null)} />
    </AdminShell>
  );
}
