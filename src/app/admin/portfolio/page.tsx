"use client";

import { Suspense, useState, useEffect, useCallback } from "react";
import { useSearchParams, useRouter } from "next/navigation";
import {
  Plus,
  Star,
  Edit3,
  FileText,
  Trash2,
  X,
  ExternalLink,
  Download,
  Loader2,
  Upload,
  Image as ImageIcon,
  Link2,
} from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { AdminShell } from "@/components/admin/admin-shell";
import { ToastBanner, type ToastMessage } from "@/components/admin/toast-banner";
import { useModalLock } from "@/components/admin/use-modal-lock";
import { createClient } from "@/lib/supabase/client";
import { cn } from "@/lib/utils";

type CmsTab = "projects" | "explorations" | "experiences" | "faqs" | "cv";

interface CmsProject {
  id: string;
  slug: string;
  title_id: string;
  title_en: string;
  category_id: string;
  category_en: string;
  summary_id: string;
  client_name: string;
  duration_id: string;
  responsibilities_id: string;
  tools: string[];
  about_id: string;
  challenge_id: string;
  process_id: string;
  result_id: string;
  quote_id: string;
  accent_bg: string;
  thumbnail_url: string | null;
  featured: boolean;
  published: boolean;
}

interface CmsExploration {
  id: string;
  title_id: string;
  title_en: string;
  category_id: string;
  caption_id: string;
  image_url: string;
  external_url: string;
  published: boolean;
}

interface CmsExperience {
  id: string;
  company: string;
  role_id: string;
  period_id: string;
  description_id: string;
}

interface CmsFaq {
  id: string;
  question_id: string;
  answer_id: string;
}

interface RealCvFile {
  name: string;
  url: string;
  sizeBytes: number;
  updatedAt: string;
  localeHint: "id" | "en" | "other";
}

function AdminPortfolioInner() {
  const searchParams = useSearchParams();
  const router = useRouter();
  const urlTab = searchParams.get("tab") as CmsTab | null;

  const [tab, setTab] = useState<CmsTab>(() =>
    urlTab && ["projects", "explorations", "experiences", "faqs", "cv"].includes(urlTab)
      ? urlTab
      : "projects"
  );
  const [search, setSearch] = useState("");
  const [loading, setLoading] = useState(true);
  const [toast, setToast] = useState<ToastMessage | null>(null);

  const [projects, setProjects] = useState<CmsProject[]>([]);
  const [explorations, setExplorations] = useState<CmsExploration[]>([]);
  const [experiences, setExperiences] = useState<CmsExperience[]>([]);
  const [faqs, setFaqs] = useState<CmsFaq[]>([]);
  const [cvFiles, setCvFiles] = useState<RealCvFile[]>([]);

  // Modal state
  const [modalOpen, setModalOpen] = useState(false);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [fTitle, setFTitle] = useState("");
  const [fSub, setFSub] = useState("");
  const [fExtra, setFExtra] = useState("");
  const [fBody, setFBody] = useState("");
  const [fThumbUrl, setFThumbUrl] = useState("");
  const [uploadingThumb, setUploadingThumb] = useState(false);

  // Case study detail fields for Projects modal
  const [projectModalTab, setProjectModalTab] = useState<"basic" | "detail">("basic");
  const [fClient, setFClient] = useState("");
  const [fDuration, setFDuration] = useState("");
  const [fResp, setFResp] = useState("");
  const [fTools, setFTools] = useState("Figma, Variables, Auto-Layout, Components");
  const [fAbout, setFAbout] = useState("");
  const [fChallenge, setFChallenge] = useState("");
  const [fProcess, setFProcess] = useState("");
  const [fResult, setFResult] = useState("");
  const [fQuote, setFQuote] = useState("");

  const closeModal = useCallback(() => setModalOpen(false), []);
  const modalRef = useModalLock(modalOpen, closeModal);

  const notify = useCallback((text: string, type: "success" | "error" = "success") => {
    setToast({ id: Date.now(), text, type });
  }, []);

  // Keep tab synced with sidebar query param (?tab=cv)
  useEffect(() => {
    if (urlTab && ["projects", "explorations", "experiences", "faqs", "cv"].includes(urlTab)) {
      setTab(urlTab);
    } else if (!urlTab) {
      setTab("projects");
    }
  }, [urlTab]);

  function switchTab(next: CmsTab) {
    setTab(next);
    router.replace(next === "projects" ? "/admin/portfolio" : `/admin/portfolio?tab=${next}`, {
      scroll: false,
    });
  }

  const loadAll = useCallback(async () => {
    setLoading(true);
    try {
      const cvRes = await fetch("/api/admin/cv-files");
      if (cvRes.ok) {
        const cvData = await cvRes.json();
        setCvFiles(Array.isArray(cvData.files) ? cvData.files : []);
      }
    } catch {
      // ignore cv listing error
    }

    const supabase = createClient();
    if (supabase) {
      const [pRes, xRes, eRes, fRes] = await Promise.all([
        supabase.from("projects").select("*").order("sort_order", { ascending: true }),
        supabase.from("explorations").select("*").order("sort_order", { ascending: true }).order("created_at", { ascending: false }),
        supabase.from("experiences").select("*").order("sort_order", { ascending: true }),
        supabase.from("faqs").select("*").order("sort_order", { ascending: true }),
      ]);
      if (!pRes.error && pRes.data) setProjects(pRes.data as CmsProject[]);
      if (!xRes.error && xRes.data) setExplorations(xRes.data as CmsExploration[]);
      if (!eRes.error && eRes.data) setExperiences(eRes.data as CmsExperience[]);
      if (!fRes.error && fRes.data) setFaqs(fRes.data as CmsFaq[]);
    }
    setLoading(false);
  }, []);

  useEffect(() => {
    loadAll();
  }, [loadAll]);

  function openAddModal() {
    setEditingId(null);
    setProjectModalTab("basic");
    setFTitle("");
    setFSub("");
    setFExtra("");
    setFBody("");
    setFThumbUrl("");
    setFClient("");
    setFDuration("");
    setFResp("");
    setFTools("Figma, Variables, Auto-Layout, Components");
    setFAbout("");
    setFChallenge("");
    setFProcess("");
    setFResult("");
    setFQuote("");
    setModalOpen(true);
  }

  async function handleThumbnailUpload(e: React.ChangeEvent<HTMLInputElement>) {
    const file = e.target.files?.[0];
    e.target.value = "";
    if (!file) return;

    if (!file.type.startsWith("image/")) {
      notify("File harus berupa gambar (PNG, JPG, WebP).", "error");
      return;
    }
    if (file.size > 5 * 1024 * 1024) {
      notify("Ukuran thumbnail maksimal 5 MB.", "error");
      return;
    }

    const supabase = createClient();
    if (!supabase) return notify("Supabase belum dikonfigurasi.", "error");

    setUploadingThumb(true);
    try {
      const ext = file.name.split(".").pop()?.toLowerCase() || "png";
      const safeBase = (fTitle || "project")
        .toLowerCase()
        .replace(/[^a-z0-9]+/g, "-")
        .replace(/^-|-$/g, "")
        .slice(0, 40) || "project";
      const filePath = `projects/${safeBase}-${Date.now()}.${ext}`;

      const { error: uploadError } = await supabase.storage
        .from("portfolio-thumbnails")
        .upload(filePath, file, {
          cacheControl: "3600",
          upsert: false,
          contentType: file.type,
        });

      if (uploadError) {
        if (uploadError.message.toLowerCase().includes("bucket")) {
          notify(
            "Bucket 'portfolio-thumbnails' belum dibuat. Jalankan blok SQL Storage di bagian bawah supabase/schema.sql.",
            "error"
          );
        } else {
          notify(`Gagal upload thumbnail: ${uploadError.message}`, "error");
        }
        return;
      }

      const { data } = supabase.storage
        .from("portfolio-thumbnails")
        .getPublicUrl(filePath);

      setFThumbUrl(data.publicUrl);
      notify("Thumbnail 4:3 berhasil diupload!");
    } catch {
      notify("Terjadi kesalahan saat mengupload thumbnail.", "error");
    } finally {
      setUploadingThumb(false);
    }
  }

  async function handleSaveModal(e: React.FormEvent) {
    e.preventDefault();
    const supabase = createClient();
    if (!supabase) return notify("Supabase belum dikonfigurasi.", "error");

    if (tab === "projects") {
      const thumbValue = fThumbUrl.trim() || null;
      const parsedTools = fTools
        .split(",")
        .map((t) => t.trim())
        .filter(Boolean);
      const payload = {
        client_name: fClient.trim() || fTitle.trim(),
        title_id: fTitle,
        title_en: fTitle,
        category_id: fSub || "UI/UX Design",
        category_en: fSub || "UI/UX Design",
        summary_id: fBody,
        summary_en: fBody,
        duration_id: fDuration.trim() || "-",
        duration_en: fDuration.trim() || "-",
        responsibilities_id: fResp.trim(),
        responsibilities_en: fResp.trim(),
        tools: parsedTools.length > 0 ? parsedTools : ["Figma"],
        about_id: fAbout.trim() || fBody,
        about_en: fAbout.trim() || fBody,
        challenge_id: fChallenge.trim() || "-",
        challenge_en: fChallenge.trim() || "-",
        process_id: fProcess.trim() || "-",
        process_en: fProcess.trim() || "-",
        result_id: fResult.trim() || "-",
        result_en: fResult.trim() || "-",
        quote_id: fQuote.trim(),
        quote_en: fQuote.trim(),
        thumbnail_url: thumbValue,
      };

      if (editingId) {
        const { error } = await supabase
          .from("projects")
          .update(payload)
          .eq("id", editingId);
        if (error) return notify(error.message, "error");
        notify(`Proyek "${fTitle}" diperbarui.`);
      } else {
        const slug =
          fTitle
            .toLowerCase()
            .replace(/[^a-z0-9]+/g, "-")
            .replace(/^-|-$/g, "") || `proj-${Date.now()}`;
        const { error } = await supabase.from("projects").insert([
          {
            slug,
            ...payload,
            featured: false,
            published: true,
          },
        ]);
        if (error) return notify(error.message, "error");
        notify(`Proyek "${fTitle}" disimpan ke Supabase.`);
      }
    } else if (tab === "explorations") {
      if (!fThumbUrl.trim()) {
        return notify("Upload atau masukkan URL gambar eksplorasi 4:3 terlebih dahulu.", "error");
      }
      const expPayload = {
        title_id: fTitle.trim(),
        title_en: fTitle.trim(),
        category_id: fSub.trim() || "Mobile App UI",
        category_en: fSub.trim() || "Mobile App UI",
        caption_id: fBody.trim(),
        caption_en: fBody.trim(),
        image_url: fThumbUrl.trim(),
        external_url: fExtra.trim(),
      };
      if (editingId) {
        const { error } = await supabase
          .from("explorations")
          .update(expPayload)
          .eq("id", editingId);
        if (error) return notify(error.message, "error");
        notify(`Eksplorasi "${fTitle}" diperbarui.`);
      } else {
        const { error } = await supabase
          .from("explorations")
          .insert([{ ...expPayload, published: true }]);
        if (error) return notify(error.message, "error");
        notify(`Eksplorasi "${fTitle}" disimpan ke Supabase.`);
      }
    } else if (tab === "experiences") {
      if (editingId) {
        const { error } = await supabase
          .from("experiences")
          .update({ company: fTitle, role_id: fSub, role_en: fSub, period_id: fExtra, period_en: fExtra, description_id: fBody, description_en: fBody })
          .eq("id", editingId);
        if (error) return notify(error.message, "error");
        notify(`Pengalaman "${fTitle}" diperbarui.`);
      } else {
        const { error } = await supabase.from("experiences").insert([
          { company: fTitle, role_id: fSub, role_en: fSub, period_id: fExtra, period_en: fExtra, description_id: fBody, description_en: fBody },
        ]);
        if (error) return notify(error.message, "error");
        notify(`Pengalaman "${fTitle}" disimpan ke Supabase.`);
      }
    } else if (tab === "faqs") {
      if (editingId) {
        const { error } = await supabase
          .from("faqs")
          .update({ question_id: fTitle, question_en: fTitle, answer_id: fBody, answer_en: fBody })
          .eq("id", editingId);
        if (error) return notify(error.message, "error");
        notify("FAQ diperbarui.");
      } else {
        const { error } = await supabase
          .from("faqs")
          .insert([{ question_id: fTitle, question_en: fTitle, answer_id: fBody, answer_en: fBody }]);
        if (error) return notify(error.message, "error");
        notify("FAQ baru disimpan ke Supabase.");
      }
    }
    setModalOpen(false);
    loadAll();
  }

  async function toggleProjectField(id: string, field: "featured" | "published", current: boolean) {
    const supabase = createClient();
    if (!supabase) return;
    const { error } = await supabase
      .from("projects")
      .update({ [field]: !current })
      .eq("id", id);
    if (error) return notify(error.message, "error");
    loadAll();
  }

  async function toggleExplorationPublished(id: string, current: boolean) {
    const supabase = createClient();
    if (!supabase) return;
    const { error } = await supabase
      .from("explorations")
      .update({ published: !current })
      .eq("id", id);
    if (error) return notify(error.message, "error");
    loadAll();
  }

  async function deleteRecord(table: "projects" | "explorations" | "experiences" | "faqs", id: string) {
    const supabase = createClient();
    if (!supabase) return;
    const { error } = await supabase.from(table).delete().eq("id", id);
    if (error) return notify(error.message, "error");
    notify("Data berhasil dihapus.");
    loadAll();
  }

  const visibleProjects = projects.filter((p) =>
    `${p.title_id} ${p.category_id}`.toLowerCase().includes(search.toLowerCase())
  );
  const visibleExplorations = explorations.filter((x) =>
    `${x.title_id} ${x.category_id}`.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <AdminShell searchQuery={search} onSearchChange={setSearch}>
      <div className="space-y-5">
        <div className="flex flex-wrap items-center justify-between gap-4 border-b border-border-soft pb-4">
          <div>
            <h1 className="text-xl font-bold text-ink">
              {tab === "cv" ? "File CV ATS (public/cv)" : "Portfolio CMS"}
            </h1>
            <p className="text-xs text-ink-subtle">
              {tab === "cv"
                ? "Daftar file PDF CV real yang terdeteksi langsung dari folder public/cv/."
                : "Kelola proyek, pengalaman, dan FAQ langsung dari database Supabase."}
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
                : tab === "explorations"
                  ? "Tambah Eksplorasi"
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
              ["explorations", `Eksplorasi (${explorations.length})`],
              ["experiences", `Pengalaman (${experiences.length})`],
              ["faqs", `FAQ (${faqs.length})`],
              ["cv", `File CV ATS (${cvFiles.length})`],
            ] as const
          ).map(([id, label]) => (
            <button
              key={id}
              type="button"
              onClick={() => switchTab(id)}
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

        {loading ? (
          <div className="flex items-center justify-center gap-2 py-20 text-xs text-ink-subtle">
            <Loader2 className="h-4 w-4 animate-spin text-brand-orange" />
            Memuat data...
          </div>
        ) : tab === "projects" ? (
          visibleProjects.length === 0 ? (
            <div className="rounded-xl border border-dashed border-border-soft bg-surface-soft/50 py-14 text-center text-xs text-ink-muted">
              Belum ada data proyek di tabel <code className="font-semibold">projects</code> Supabase.
            </div>
          ) : (
            <div className="rounded-xl border border-border-soft bg-white divide-y divide-border-soft/70 overflow-hidden">
              {visibleProjects.map((p) => (
                <div
                  key={p.id}
                  className="flex flex-wrap items-center justify-between gap-4 px-5 py-3.5 hover:bg-surface-soft/50 transition-colors"
                >
                  <div className="flex items-center gap-3.5 min-w-0">
                    <div
                      className="relative w-20 aspect-[4/3] shrink-0 overflow-hidden rounded-lg border border-border-soft flex items-center justify-center"
                      style={{ backgroundColor: p.accent_bg || "#F7F7F5" }}
                    >
                      {p.thumbnail_url ? (
                        <img
                          src={p.thumbnail_url}
                          alt={p.title_id}
                          className="h-full w-full object-cover object-center"
                        />
                      ) : (
                        <ImageIcon className="h-4 w-4 text-ink-subtle/70" />
                      )}
                    </div>
                    <div className="min-w-0">
                      <p className="truncate text-sm font-semibold text-ink">{p.title_id}</p>
                      <p className="truncate text-[11px] text-ink-subtle">{p.category_id}</p>
                    </div>
                  </div>
                  <div className="flex items-center gap-2">
                    <button
                      type="button"
                      onClick={() => toggleProjectField(p.id, "featured", p.featured)}
                      className={cn(
                        "inline-flex items-center gap-1 rounded-full border px-2.5 py-1 text-[10.5px] font-semibold cursor-pointer",
                        p.featured
                          ? "border-brand-orange/30 bg-brand-orange-soft text-brand-orange"
                          : "border-border-soft bg-white text-ink-subtle"
                      )}
                    >
                      <Star className="h-3 w-3" />
                      Featured
                    </button>
                    <button
                      type="button"
                      onClick={() => toggleProjectField(p.id, "published", p.published)}
                      className={cn(
                        "rounded-full px-2.5 py-1 text-[10.5px] font-semibold cursor-pointer",
                        p.published ? "bg-[#ECF8F2] text-[#1E8458]" : "bg-surface-soft text-ink-subtle"
                      )}
                    >
                      {p.published ? "Published" : "Draft"}
                    </button>
                    <a
                      href={`/projects/${p.slug}`}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex items-center gap-1 rounded-lg border border-border-soft bg-white px-2.5 py-1 text-[11px] font-medium text-ink-muted hover:text-ink hover:bg-surface-soft"
                      title="Lihat halaman detail studi kasus"
                    >
                      <ExternalLink className="h-3 w-3" />
                      Lihat
                    </a>
                    <button
                      type="button"
                      onClick={() => {
                        setEditingId(p.id);
                        setProjectModalTab("basic");
                        setFTitle(p.title_id);
                        setFSub(p.category_id);
                        setFBody(p.summary_id || "");
                        setFThumbUrl(p.thumbnail_url || "");
                        setFClient(p.client_name || "");
                        setFDuration(p.duration_id === "-" ? "" : p.duration_id || "");
                        setFResp(p.responsibilities_id || "");
                        setFTools(
                          Array.isArray(p.tools) && p.tools.length > 0
                            ? p.tools.join(", ")
                            : "Figma, Variables, Auto-Layout, Components"
                        );
                        setFAbout(p.about_id || "");
                        setFChallenge(p.challenge_id === "-" ? "" : p.challenge_id || "");
                        setFProcess(p.process_id === "-" ? "" : p.process_id || "");
                        setFResult(p.result_id === "-" ? "" : p.result_id || "");
                        setFQuote(p.quote_id || "");
                        setModalOpen(true);
                      }}
                      className="inline-flex items-center gap-1 rounded-lg border border-border-soft bg-white px-2.5 py-1 text-[11px] font-medium text-ink hover:bg-surface-soft cursor-pointer"
                    >
                      <Edit3 className="h-3 w-3" />
                      Edit
                    </button>
                    <button
                      type="button"
                      onClick={() => deleteRecord("projects", p.id)}
                      className="inline-flex h-7 w-7 items-center justify-center rounded-lg text-ink-subtle hover:bg-red-50 hover:text-red-600 cursor-pointer"
                      aria-label="Delete"
                    >
                      <Trash2 className="h-3.5 w-3.5" />
                    </button>
                  </div>
                </div>
              ))}
            </div>
          )
        ) : tab === "explorations" ? (
          visibleExplorations.length === 0 ? (
            <div className="rounded-xl border border-dashed border-border-soft bg-surface-soft/50 py-14 px-6 text-center text-xs text-ink-muted space-y-1">
              <p>
                Belum ada desain eksplorasi di tabel <code className="font-semibold">explorations</code> Supabase.
              </p>
              <p className="text-[11px] text-ink-subtle">
                Klik <strong>Tambah Eksplorasi</strong> atau jalankan blok SQL bagian bawah <code>supabase/schema.sql</code> untuk mengisi 3 karya magang awal.
              </p>
            </div>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
              {visibleExplorations.map((item) => (
                <div
                  key={item.id}
                  className="rounded-xl border border-border-soft bg-white p-2.5 flex flex-col gap-3"
                >
                  <div className="relative aspect-[4/3] w-full overflow-hidden rounded-lg border border-border-soft bg-surface-soft">
                    {item.image_url ? (
                      <img
                        src={item.image_url}
                        alt={item.title_id}
                        className="h-full w-full object-cover object-center"
                      />
                    ) : (
                      <div className="flex h-full w-full items-center justify-center">
                        <ImageIcon className="h-5 w-5 text-ink-subtle/70" />
                      </div>
                    )}
                  </div>
                  <div className="px-1 space-y-1 flex-1">
                    <p className="text-[10.5px] font-semibold text-brand-orange">
                      {item.category_id}
                    </p>
                    <p className="truncate text-sm font-bold text-ink">{item.title_id}</p>
                    {item.caption_id && (
                      <p className="text-[11px] text-ink-muted line-clamp-2">{item.caption_id}</p>
                    )}
                  </div>
                  <div className="flex items-center justify-between gap-2 px-1 pt-2 border-t border-border-soft/70">
                    <button
                      type="button"
                      onClick={() => toggleExplorationPublished(item.id, item.published)}
                      className={cn(
                        "rounded-full px-2.5 py-1 text-[10.5px] font-semibold cursor-pointer",
                        item.published ? "bg-[#ECF8F2] text-[#1E8458]" : "bg-surface-soft text-ink-subtle"
                      )}
                    >
                      {item.published ? "Published" : "Draft"}
                    </button>
                    <div className="flex items-center gap-1.5">
                      <button
                        type="button"
                        onClick={() => {
                          setEditingId(item.id);
                          setFTitle(item.title_id);
                          setFSub(item.category_id);
                          setFExtra(item.external_url || "");
                          setFBody(item.caption_id || "");
                          setFThumbUrl(item.image_url || "");
                          setModalOpen(true);
                        }}
                        className="inline-flex items-center gap-1 rounded-lg border border-border-soft bg-white px-2.5 py-1 text-[11px] font-medium text-ink hover:bg-surface-soft cursor-pointer"
                      >
                        <Edit3 className="h-3 w-3" />
                        Edit
                      </button>
                      <button
                        type="button"
                        onClick={() => deleteRecord("explorations", item.id)}
                        className="inline-flex h-7 w-7 items-center justify-center rounded-lg text-ink-subtle hover:bg-red-50 hover:text-red-600 cursor-pointer"
                        aria-label="Delete"
                      >
                        <Trash2 className="h-3.5 w-3.5" />
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )
        ) : tab === "experiences" ? (
          experiences.length === 0 ? (
            <div className="rounded-xl border border-dashed border-border-soft bg-surface-soft/50 py-14 text-center text-xs text-ink-muted">
              Belum ada data pengalaman di tabel <code className="font-semibold">experiences</code> Supabase.
            </div>
          ) : (
            <div className="space-y-3">
              {experiences.map((exp) => (
                <div key={exp.id} className="flex flex-wrap items-start justify-between gap-4 rounded-xl border border-border-soft bg-white p-5">
                  <div className="space-y-1 max-w-2xl">
                    <p className="text-[11px] font-semibold text-brand-orange">
                      {exp.company} • {exp.period_id}
                    </p>
                    <h3 className="text-base font-bold text-ink">{exp.role_id}</h3>
                    <p className="text-xs text-ink-muted">{exp.description_id}</p>
                  </div>
                  <div className="flex items-center gap-2">
                    <button
                      type="button"
                      onClick={() => {
                        setEditingId(exp.id);
                        setFTitle(exp.company);
                        setFSub(exp.role_id);
                        setFExtra(exp.period_id);
                        setFBody(exp.description_id);
                        setModalOpen(true);
                      }}
                      className="inline-flex items-center gap-1 rounded-lg border border-border-soft px-3 py-1.5 text-xs font-medium text-ink hover:bg-surface-soft cursor-pointer"
                    >
                      <Edit3 className="h-3.5 w-3.5" />
                      Edit
                    </button>
                    <button
                      type="button"
                      onClick={() => deleteRecord("experiences", exp.id)}
                      className="inline-flex h-8 w-8 items-center justify-center rounded-lg text-ink-subtle hover:bg-red-50 hover:text-red-600 cursor-pointer"
                      aria-label="Delete"
                    >
                      <Trash2 className="h-3.5 w-3.5" />
                    </button>
                  </div>
                </div>
              ))}
            </div>
          )
        ) : tab === "faqs" ? (
          faqs.length === 0 ? (
            <div className="rounded-xl border border-dashed border-border-soft bg-surface-soft/50 py-14 text-center text-xs text-ink-muted">
              Belum ada data FAQ di tabel <code className="font-semibold">faqs</code> Supabase.
            </div>
          ) : (
            <div className="space-y-3">
              {faqs.map((f) => (
                <div key={f.id} className="flex flex-wrap items-start justify-between gap-4 rounded-xl border border-border-soft bg-white p-5">
                  <div className="space-y-1 max-w-2xl">
                    <h3 className="text-sm font-bold text-ink">{f.question_id}</h3>
                    <p className="text-xs text-ink-muted">{f.answer_id}</p>
                  </div>
                  <div className="flex items-center gap-2">
                    <button
                      type="button"
                      onClick={() => {
                        setEditingId(f.id);
                        setFTitle(f.question_id);
                        setFBody(f.answer_id);
                        setModalOpen(true);
                      }}
                      className="inline-flex items-center gap-1 rounded-lg border border-border-soft px-3 py-1.5 text-xs font-medium text-ink hover:bg-surface-soft cursor-pointer"
                    >
                      <Edit3 className="h-3.5 w-3.5" />
                      Edit
                    </button>
                    <button
                      type="button"
                      onClick={() => deleteRecord("faqs", f.id)}
                      className="inline-flex h-8 w-8 items-center justify-center rounded-lg text-ink-subtle hover:bg-red-50 hover:text-red-600 cursor-pointer"
                      aria-label="Delete"
                    >
                      <Trash2 className="h-3.5 w-3.5" />
                    </button>
                  </div>
                </div>
              ))}
            </div>
          )
        ) : (
          /* Real PDF CV Files from public/cv/ */
          <div className="space-y-4">
            {cvFiles.length === 0 ? (
              <div className="rounded-xl border border-dashed border-border-soft bg-surface-soft/50 py-14 px-6 text-center space-y-2">
                <p className="text-sm font-semibold text-ink">
                  Belum ada file PDF di folder <code className="font-mono text-brand-orange">public/cv/</code>
                </p>
                <p className="text-xs text-ink-muted">
                  Simpan file CV Anda sebagai <strong>public/cv/CV_ATS_ID.pdf</strong> dan{" "}
                  <strong>public/cv/CV_ATS_EN.pdf</strong>, lalu refresh halaman ini.
                </p>
              </div>
            ) : (
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {cvFiles.map((cv) => (
                  <div
                    key={cv.name}
                    className="flex flex-wrap items-center justify-between gap-4 rounded-xl border border-border-soft bg-surface-soft p-5"
                  >
                    <div className="flex items-center gap-3 min-w-0">
                      <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-white border border-border-soft text-brand-orange">
                        <FileText className="h-5 w-5" />
                      </div>
                      <div className="min-w-0">
                        <p className="text-[10.5px] font-bold uppercase text-brand-orange">
                          {cv.localeHint === "en"
                            ? "CV ATS • English"
                            : cv.localeHint === "id"
                              ? "CV ATS • Indonesia"
                              : "CV PDF"}
                        </p>
                        <p className="truncate text-sm font-bold text-ink">{cv.name}</p>
                        <p className="text-[11px] text-ink-subtle">
                          {Math.max(1, Math.round(cv.sizeBytes / 1024))} KB •{" "}
                          {new Date(cv.updatedAt).toLocaleDateString("id-ID")}
                        </p>
                      </div>
                    </div>
                    <div className="flex items-center gap-2">
                      <a
                        href={cv.url}
                        target="_blank"
                        rel="noreferrer"
                        className="inline-flex items-center gap-1.5 rounded-lg border border-border-soft bg-white px-3 py-1.5 text-xs font-semibold text-ink hover:bg-surface-alt"
                      >
                        <ExternalLink className="h-3.5 w-3.5" />
                        Lihat
                      </a>
                      <a
                        href={cv.url}
                        download={cv.name}
                        className="inline-flex items-center gap-1.5 rounded-lg bg-ink px-3 py-1.5 text-xs font-semibold text-white hover:opacity-90"
                      >
                        <Download className="h-3.5 w-3.5" />
                        Unduh
                      </a>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        )}
      </div>

      {/* Add / Edit CMS Modal with scroll lock + focus trap */}
      <AnimatePresence>
        {modalOpen && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={closeModal}
              className="absolute inset-0 bg-ink/30 backdrop-blur-[2px]"
            />
            <motion.div
              ref={modalRef}
              tabIndex={-1}
              role="dialog"
              aria-modal="true"
              data-lenis-prevent
              initial={{ opacity: 0, y: 16, scale: 0.97 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 10, scale: 0.97 }}
              transition={{ duration: 0.2 }}
              className="relative z-10 w-full max-w-lg max-h-[90vh] overflow-y-auto overscroll-contain rounded-2xl border border-border-soft bg-white p-6 shadow-xl focus:outline-none"
            >
              <div className="flex items-center justify-between pb-4 border-b border-border-soft">
                <h2 className="text-base font-bold text-ink">
                  {editingId ? "Edit" : "Tambah"}{" "}
                  {tab === "projects"
                    ? "Proyek"
                    : tab === "explorations"
                      ? "Eksplorasi"
                      : tab === "experiences"
                        ? "Pengalaman"
                        : "FAQ"}
                </h2>
                <button
                  type="button"
                  onClick={closeModal}
                  className="h-8 w-8 inline-flex items-center justify-center rounded-lg border border-border-soft text-ink-muted hover:text-ink cursor-pointer"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>

              <form onSubmit={handleSaveModal} className="mt-4 space-y-3.5">
                {tab === "projects" && (
                  <div className="flex gap-1.5 rounded-lg bg-surface-soft p-1">
                    <button
                      type="button"
                      onClick={() => setProjectModalTab("basic")}
                      className={cn(
                        "flex-1 rounded-md py-1.5 text-[11px] font-semibold transition-colors cursor-pointer",
                        projectModalTab === "basic"
                          ? "bg-white text-ink shadow-xs"
                          : "text-ink-subtle hover:text-ink"
                      )}
                    >
                      Info Dasar &amp; Thumbnail
                    </button>
                    <button
                      type="button"
                      onClick={() => setProjectModalTab("detail")}
                      className={cn(
                        "flex-1 rounded-md py-1.5 text-[11px] font-semibold transition-colors cursor-pointer",
                        projectModalTab === "detail"
                          ? "bg-white text-ink shadow-xs"
                          : "text-ink-subtle hover:text-ink"
                      )}
                    >
                      Detail Studi Kasus
                    </button>
                  </div>
                )}

                {tab === "projects" && projectModalTab === "detail" ? (
                  <div className="space-y-3.5">
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                      <div className="space-y-1">
                        <label className="text-[11px] font-semibold text-ink-muted">
                          Nama Klien
                        </label>
                        <input
                          value={fClient}
                          onChange={(e) => setFClient(e.target.value)}
                          placeholder="Contoh: BMS WiFi / Diskominfosan"
                          className="h-10 w-full rounded-lg border border-border-soft bg-surface-soft px-3 text-xs text-ink focus:bg-white focus:outline-none focus:ring-2 focus:ring-brand-orange/25"
                        />
                      </div>
                      <div className="space-y-1">
                        <label className="text-[11px] font-semibold text-ink-muted">
                          Durasi Proyek
                        </label>
                        <input
                          value={fDuration}
                          onChange={(e) => setFDuration(e.target.value)}
                          placeholder="Contoh: 2 Minggu / 1 Bulan"
                          className="h-10 w-full rounded-lg border border-border-soft bg-surface-soft px-3 text-xs text-ink focus:bg-white focus:outline-none focus:ring-2 focus:ring-brand-orange/25"
                        />
                      </div>
                    </div>

                    <div className="space-y-1">
                      <label className="text-[11px] font-semibold text-ink-muted">
                        Tanggung Jawab
                      </label>
                      <input
                        value={fResp}
                        onChange={(e) => setFResp(e.target.value)}
                        placeholder="Contoh: UI/UX Design, Wireframing, Design System & Prototyping"
                        className="h-10 w-full rounded-lg border border-border-soft bg-surface-soft px-3 text-xs text-ink focus:bg-white focus:outline-none focus:ring-2 focus:ring-brand-orange/25"
                      />
                    </div>

                    <div className="space-y-1">
                      <label className="text-[11px] font-semibold text-ink-muted">
                        Pendekatan &amp; Tools (pisahkan dengan koma)
                      </label>
                      <input
                        value={fTools}
                        onChange={(e) => setFTools(e.target.value)}
                        placeholder="Figma, Variables, Auto-Layout, Components"
                        className="h-10 w-full rounded-lg border border-border-soft bg-surface-soft px-3 text-xs text-ink focus:bg-white focus:outline-none focus:ring-2 focus:ring-brand-orange/25"
                      />
                    </div>

                    <div className="space-y-1">
                      <label className="text-[11px] font-semibold text-ink-muted">
                        Tentang Proyek
                      </label>
                      <textarea
                        rows={2}
                        value={fAbout}
                        onChange={(e) => setFAbout(e.target.value)}
                        placeholder="Ceritakan konteks singkat proyek ini (jika kosong akan pakai Ringkasan Singkat)."
                        className="w-full rounded-lg border border-border-soft bg-surface-soft p-3 text-xs text-ink focus:bg-white focus:outline-none focus:ring-2 focus:ring-brand-orange/25 resize-none"
                      />
                    </div>

                    <div className="space-y-1">
                      <label className="text-[11px] font-semibold text-ink-muted">
                        Tantangan
                      </label>
                      <textarea
                        rows={2}
                        value={fChallenge}
                        onChange={(e) => setFChallenge(e.target.value)}
                        placeholder="Masalah utama yang dihadapi klien atau pengguna."
                        className="w-full rounded-lg border border-border-soft bg-surface-soft p-3 text-xs text-ink focus:bg-white focus:outline-none focus:ring-2 focus:ring-brand-orange/25 resize-none"
                      />
                    </div>

                    <div className="space-y-1">
                      <label className="text-[11px] font-semibold text-ink-muted">
                        Proses Kerja
                      </label>
                      <textarea
                        rows={2}
                        value={fProcess}
                        onChange={(e) => setFProcess(e.target.value)}
                        placeholder="Langkah riset, wireframe, design system, hingga handoff developer."
                        className="w-full rounded-lg border border-border-soft bg-surface-soft p-3 text-xs text-ink focus:bg-white focus:outline-none focus:ring-2 focus:ring-brand-orange/25 resize-none"
                      />
                    </div>

                    <div className="space-y-1">
                      <label className="text-[11px] font-semibold text-ink-muted">
                        Hasil &amp; Dampak
                      </label>
                      <textarea
                        rows={2}
                        value={fResult}
                        onChange={(e) => setFResult(e.target.value)}
                        placeholder="Dampak nyata bagi bisnis klien atau pengguna."
                        className="w-full rounded-lg border border-border-soft bg-surface-soft p-3 text-xs text-ink focus:bg-white focus:outline-none focus:ring-2 focus:ring-brand-orange/25 resize-none"
                      />
                    </div>

                    <div className="space-y-1">
                      <label className="text-[11px] font-semibold text-ink-muted">
                        Kutipan / Prinsip Utama (opsional)
                      </label>
                      <input
                        value={fQuote}
                        onChange={(e) => setFQuote(e.target.value)}
                        placeholder="Contoh: Desain yang baik memudahkan pengguna sekaligus developer."
                        className="h-10 w-full rounded-lg border border-border-soft bg-surface-soft px-3 text-xs text-ink focus:bg-white focus:outline-none focus:ring-2 focus:ring-brand-orange/25"
                      />
                    </div>
                  </div>
                ) : (
                  <>
                    <div className="space-y-1">
                      <label className="text-[11px] font-semibold text-ink-muted">
                        {tab === "projects"
                          ? "Judul Proyek"
                          : tab === "explorations"
                            ? "Judul Eksplorasi"
                            : tab === "experiences"
                              ? "Nama Perusahaan"
                              : "Pertanyaan"}
                      </label>
                      <input
                        required
                        value={fTitle}
                        onChange={(e) => setFTitle(e.target.value)}
                        placeholder={
                          tab === "explorations"
                            ? "Contoh: Arrowgenz — Fashion E-Commerce App"
                            : undefined
                        }
                        className="h-10 w-full rounded-lg border border-border-soft bg-surface-soft px-3 text-xs text-ink focus:bg-white focus:outline-none focus:ring-2 focus:ring-brand-orange/25"
                      />
                    </div>

                    {tab !== "faqs" && (
                      <div className="space-y-1">
                        <label className="text-[11px] font-semibold text-ink-muted">
                          {tab === "projects" || tab === "explorations"
                            ? "Kategori"
                            : "Posisi / Role"}
                        </label>
                        <input
                          required
                          value={fSub}
                          onChange={(e) => setFSub(e.target.value)}
                          placeholder={
                            tab === "explorations"
                              ? "Contoh: Mobile App UI / Design System"
                              : undefined
                          }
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

                    {tab === "explorations" && (
                      <div className="space-y-1">
                        <label className="text-[11px] font-semibold text-ink-muted">
                          Link Dribbble / Figma (opsional)
                        </label>
                        <input
                          type="url"
                          value={fExtra}
                          onChange={(e) => setFExtra(e.target.value)}
                          placeholder="https://dribbble.com/shots/..."
                          className="h-10 w-full rounded-lg border border-border-soft bg-surface-soft px-3 text-xs text-ink focus:bg-white focus:outline-none focus:ring-2 focus:ring-brand-orange/25"
                        />
                      </div>
                    )}

                    <div className="space-y-1">
                      <label className="text-[11px] font-semibold text-ink-muted">
                        {tab === "projects"
                          ? "Ringkasan Singkat"
                          : tab === "explorations"
                            ? "Catatan Singkat (opsional)"
                            : tab === "experiences"
                              ? "Deskripsi"
                              : "Jawaban"}
                      </label>
                      <textarea
                        required={tab !== "explorations"}
                        rows={tab === "explorations" ? 2 : 3}
                        value={fBody}
                        onChange={(e) => setFBody(e.target.value)}
                        placeholder={
                          tab === "explorations"
                            ? "Contoh: Eksplorasi UI saat magang untuk latihan layout & komponen."
                            : undefined
                        }
                        className="w-full rounded-lg border border-border-soft bg-surface-soft p-3 text-xs text-ink focus:bg-white focus:outline-none focus:ring-2 focus:ring-brand-orange/25 resize-none"
                      />
                    </div>

                    {(tab === "projects" || tab === "explorations") && (
                      <div className="space-y-2.5 pt-1">
                        <div className="flex items-center justify-between gap-2">
                          <label className="text-[11px] font-semibold text-ink-muted">
                            {tab === "explorations"
                              ? "Gambar Eksplorasi (Rasio Dribbble 4:3)"
                              : "Thumbnail Proyek (Rasio Dribbble 4:3)"}
                          </label>
                          <span className="text-[10px] text-ink-subtle">
                            Ideal 1600×1200 / 800×600 • Maks 5 MB
                          </span>
                        </div>

                        <div className="relative aspect-[4/3] w-full overflow-hidden rounded-xl border border-dashed border-border-soft bg-surface-soft">
                          {fThumbUrl ? (
                            <>
                              <img
                                src={fThumbUrl}
                                alt="Preview thumbnail 4:3"
                                className="h-full w-full object-cover object-center"
                              />
                              <div className="absolute inset-x-0 bottom-0 flex items-center justify-between gap-2 bg-gradient-to-t from-ink/65 to-transparent p-3">
                                <label className="inline-flex items-center gap-1.5 rounded-lg bg-white px-3 py-1.5 text-[11px] font-semibold text-ink hover:bg-surface-soft cursor-pointer">
                                  {uploadingThumb ? (
                                    <Loader2 className="h-3.5 w-3.5 animate-spin text-brand-orange" />
                                  ) : (
                                    <Upload className="h-3.5 w-3.5" />
                                  )}
                                  {uploadingThumb ? "Mengupload..." : "Ganti Gambar"}
                                  <input
                                    type="file"
                                    accept="image/png,image/jpeg,image/webp,image/gif"
                                    onChange={handleThumbnailUpload}
                                    disabled={uploadingThumb}
                                    className="sr-only"
                                  />
                                </label>
                                <button
                                  type="button"
                                  onClick={() => setFThumbUrl("")}
                                  className="inline-flex items-center gap-1 rounded-lg bg-white/95 px-2.5 py-1.5 text-[11px] font-semibold text-red-600 hover:bg-red-50 cursor-pointer"
                                >
                                  <Trash2 className="h-3.5 w-3.5" />
                                  Hapus
                                </button>
                              </div>
                            </>
                          ) : (
                            <label className="flex h-full w-full flex-col items-center justify-center gap-2 p-6 text-center cursor-pointer hover:bg-surface-alt/60 transition-colors">
                              <div className="flex h-10 w-10 items-center justify-center rounded-xl border border-border-soft bg-white text-brand-orange">
                                {uploadingThumb ? (
                                  <Loader2 className="h-5 w-5 animate-spin" />
                                ) : (
                                  <Upload className="h-5 w-5" />
                                )}
                              </div>
                              <div className="space-y-0.5">
                                <p className="text-xs font-semibold text-ink">
                                  {uploadingThumb
                                    ? "Mengupload ke Supabase Storage..."
                                    : "Klik untuk upload thumbnail 4:3"}
                                </p>
                                <p className="text-[11px] text-ink-subtle">
                                  PNG, JPG, atau WebP • Langsung pas untuk kartu Dribbble &amp; web
                                </p>
                              </div>
                              <input
                                type="file"
                                accept="image/png,image/jpeg,image/webp,image/gif"
                                onChange={handleThumbnailUpload}
                                disabled={uploadingThumb}
                                className="sr-only"
                              />
                            </label>
                          )}
                        </div>

                        <div className="relative">
                          <Link2 className="pointer-events-none absolute left-3 top-1/2 h-3.5 w-3.5 -translate-y-1/2 text-ink-subtle" />
                          <input
                            type="text"
                            value={fThumbUrl}
                            onChange={(e) => setFThumbUrl(e.target.value)}
                            placeholder="Atau tempel URL gambar / path lokal (contoh: /images/bms-wifi.png)"
                            className="h-9 w-full rounded-lg border border-border-soft bg-surface-soft pl-8 pr-3 text-[11px] text-ink focus:bg-white focus:outline-none focus:ring-2 focus:ring-brand-orange/25"
                          />
                        </div>
                      </div>
                    )}
                  </>
                )}

                <div className="flex justify-end gap-2 pt-3 border-t border-border-soft">
                  <button
                    type="button"
                    onClick={closeModal}
                    className="rounded-lg border border-border-soft px-4 py-2 text-xs font-semibold text-ink-muted hover:text-ink cursor-pointer"
                  >
                    Batal
                  </button>
                  <button
                    type="submit"
                    disabled={uploadingThumb}
                    className="rounded-lg bg-ink px-5 py-2 text-xs font-semibold text-white hover:opacity-90 disabled:opacity-60 cursor-pointer"
                  >
                    Simpan ke Supabase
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

export default function AdminPortfolioPage() {
  return (
    <Suspense fallback={<div className="min-h-screen bg-white" />}>
      <AdminPortfolioInner />
    </Suspense>
  );
}
