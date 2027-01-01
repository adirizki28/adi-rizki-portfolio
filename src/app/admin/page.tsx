"use client";

import { useState, useMemo, useEffect } from "react";
import {
  Kanban,
  Table2,
  SlidersHorizontal,
  Plus,
  Mail,
  Paperclip,
  AlertCircle,
  Check,
  MoreVertical,
  Send,
  RotateCcw,
} from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { AdminShell } from "@/components/admin/admin-shell";
import { EmailComposerModal } from "@/components/admin/email-composer-modal";
import { ApplicationModal } from "@/components/admin/application-modal";
import { ToastBanner, type ToastMessage } from "@/components/admin/toast-banner";
import {
  initialApplications,
  type ApplicationStatus,
  type JobApplication,
} from "@/data/admin-seed";
import { cn } from "@/lib/utils";

const STORAGE_KEY = "adi_admin_applications_v1";

const COLUMNS: Array<{
  id: string;
  label: string;
  statuses: ApplicationStatus[];
  defaultStatus: ApplicationStatus;
}> = [
  { id: "saved", label: "Saved", statuses: ["saved"], defaultStatus: "saved" },
  { id: "applied", label: "Applied / Sent", statuses: ["applied"], defaultStatus: "applied" },
  { id: "selection", label: "Interview / Test", statuses: ["interview", "test"], defaultStatus: "interview" },
  { id: "done", label: "Offer / Selesai", statuses: ["offer", "rejected"], defaultStatus: "offer" },
];

const CARD_PALETTES: Record<
  ApplicationStatus,
  { bg: string; border: string; text: string; dot: string; emptyDot: string }
> = {
  saved: { bg: "#EFF3FF", border: "#DFE6FF", text: "#274191", dot: "#3454B4", emptyDot: "#B5C3F0" },
  applied: { bg: "#FFF5F0", border: "#FFE0D2", text: "#9A3F16", dot: "#FF5A1F", emptyDot: "#F5CEBE" },
  test: { bg: "#FDF0F7", border: "#F6D8E8", text: "#8C2C61", dot: "#AE3B7A", emptyDot: "#EFC5DC" },
  interview: { bg: "#EEF4FF", border: "#D9E6FF", text: "#224E8C", dot: "#2D64B0", emptyDot: "#BDD0F2" },
  offer: { bg: "#ECF7FC", border: "#D3ECF6", text: "#14637D", dot: "#1B7E9E", emptyDot: "#B5DEEC" },
  rejected: { bg: "#FFFFFF", border: "#E6E4DF", text: "#4A4945", dot: "#8A8882", emptyDot: "#DDDAD3" },
};

function DotProgress({
  progress,
  activeColor,
  emptyColor,
}: {
  progress: number;
  activeColor: string;
  emptyColor: string;
}) {
  const filled = Math.round((progress / 100) * 10);
  return (
    <div className="flex items-center gap-1">
      {Array.from({ length: 10 }).map((_, i) => (
        <span
          key={i}
          className="h-2.5 w-2.5 rounded-full"
          style={{
            backgroundColor: i < filled ? activeColor : emptyColor,
            opacity: i < filled ? 1 : 0.45,
          }}
        />
      ))}
    </div>
  );
}

function isFollowUpDue(app: JobApplication) {
  if (app.status !== "applied" || !app.appliedAt) return false;
  const days =
    (Date.now() - new Date(app.appliedAt).getTime()) / (1000 * 60 * 60 * 24);
  return days >= 7;
}

export default function AdminDashboardPage() {
  const [apps, setApps] = useState<JobApplication[]>(initialApplications);
  const [hydrated, setHydrated] = useState(false);
  const [view, setView] = useState<"board" | "table">("board");
  const [statusFilter, setStatusFilter] = useState<"all" | ApplicationStatus>("all");
  const [workTypeFilter, setWorkTypeFilter] = useState<string>("all");
  const [cvFilter, setCvFilter] = useState<"all" | "id" | "en">("all");
  const [followUpOnly, setFollowUpOnly] = useState(false);
  const [showFilters, setShowFilters] = useState(false);
  const [search, setSearch] = useState("");
  const [composerOpen, setComposerOpen] = useState(false);
  const [emailTarget, setEmailTarget] = useState<JobApplication | null>(null);
  const [appModalOpen, setAppModalOpen] = useState(false);
  const [appModalMode, setAppModalMode] = useState<"create" | "edit">("create");
  const [editingApp, setEditingApp] = useState<JobApplication | null>(null);
  const [toast, setToast] = useState<ToastMessage | null>(null);

  useEffect(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      if (saved) setApps(JSON.parse(saved));
    } catch {
      // ignore storage errors
    } finally {
      setHydrated(true);
    }
  }, []);

  useEffect(() => {
    if (!hydrated) return;
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(apps));
    } catch {
      // ignore storage errors
    }
  }, [apps, hydrated]);

  function notify(text: string, type: "success" | "error" = "success") {
    setToast({ id: Date.now(), text, type });
  }

  const filtered = useMemo(() => {
    return apps.filter((a) => {
      const matchSearch =
        !search.trim() ||
        `${a.company} ${a.role} ${a.location} ${a.note}`
          .toLowerCase()
          .includes(search.toLowerCase());
      const matchStatus =
        view === "board" || statusFilter === "all" || a.status === statusFilter;
      const matchWork = workTypeFilter === "all" || a.workType === workTypeFilter;
      const matchCv = cvFilter === "all" || a.cvVersion === cvFilter;
      const matchFollow = !followUpOnly || isFollowUpDue(a);
      return matchSearch && matchStatus && matchWork && matchCv && matchFollow;
    });
  }, [apps, search, statusFilter, view, workTypeFilter, cvFilter, followUpOnly]);

  const activeFilterCount =
    (workTypeFilter !== "all" ? 1 : 0) +
    (cvFilter !== "all" ? 1 : 0) +
    (followUpOnly ? 1 : 0);

  function resetFilters() {
    setSearch("");
    setStatusFilter("all");
    setWorkTypeFilter("all");
    setCvFilter("all");
    setFollowUpOnly(false);
  }

  function handleSaveApp(saved: JobApplication) {
    setApps((prev) => {
      const exists = prev.some((a) => a.id === saved.id);
      if (exists) return prev.map((a) => (a.id === saved.id ? saved : a));
      return [saved, ...prev];
    });
    notify(
      appModalMode === "create"
        ? `Lamaran "${saved.company}" ditambahkan.`
        : `Lamaran "${saved.company}" diperbarui.`
    );
  }

  function handleDeleteApp(id: string) {
    setApps((prev) => prev.filter((a) => a.id !== id));
    notify("Lamaran berhasil dihapus.");
  }

  function handleSentEmail(payload: {
    company: string;
    role: string;
    hrEmail: string;
    locale: "id" | "en";
    selectedSlugs: string[];
  }) {
    const today = new Date().toISOString().slice(0, 10);
    setApps((prev) => {
      const exists = prev.find(
        (a) =>
          a.company.toLowerCase() === payload.company.toLowerCase() &&
          a.role.toLowerCase() === payload.role.toLowerCase()
      );
      if (exists) {
        return prev.map((a) =>
          a.id === exists.id
            ? {
                ...a,
                status: "applied",
                cvVersion: payload.locale,
                hrEmail: payload.hrEmail,
                highlightedSlugs: payload.selectedSlugs,
                appliedAt: today,
                note: "Terkirim via SMTP Hostinger",
                progress: Math.max(a.progress, 60),
                msgCount: a.msgCount + 1,
                tags: ["#smtp-sent", `#CV_ATS_${payload.locale.toUpperCase()}`],
              }
            : a
        );
      }
      const created: JobApplication = {
        id: `app-${Date.now()}`,
        company: payload.company,
        role: payload.role,
        workType: payload.locale === "en" ? "Remote Global" : "On-site",
        location: payload.locale === "en" ? "Remote" : "Sukabumi",
        hrName: "",
        hrEmail: payload.hrEmail,
        status: "applied",
        cvVersion: payload.locale,
        highlightedSlugs: payload.selectedSlugs,
        note: "Terkirim via SMTP Hostinger",
        progress: 60,
        appliedAt: today,
        tags: ["#smtp-sent", `#CV_ATS_${payload.locale.toUpperCase()}`],
        msgCount: 1,
        attachCount: 2,
      };
      return [created, ...prev];
    });
    notify(`Email lamaran untuk ${payload.company} diproses & status jadi Applied.`);
  }

  return (
    <AdminShell searchQuery={search} onSearchChange={setSearch}>
      <div className="space-y-5">
        {/* Toolbar */}
        <div className="flex flex-wrap items-center justify-between gap-4 border-b border-border-soft pb-4">
          <div className="flex flex-wrap items-center gap-4">
            <div>
              <h1 className="text-xl font-bold text-ink leading-tight">
                Lamaran Kerja
              </h1>
              <p className="text-xs text-ink-subtle">
                {apps.length} total lamaran •{" "}
                {apps.filter((a) => isFollowUpDue(a)).length} perlu follow-up
              </p>
            </div>
            <span className="h-7 w-px bg-border-soft hidden sm:block" />
            <div className="inline-flex items-center gap-1 rounded-lg border border-border-soft bg-surface-soft p-1">
              <button
                type="button"
                onClick={() => setView("board")}
                className={cn(
                  "inline-flex items-center gap-1.5 rounded-md px-2.5 py-1.5 text-xs font-semibold transition-colors cursor-pointer",
                  view === "board"
                    ? "bg-white text-ink shadow-2xs"
                    : "text-ink-subtle hover:text-ink"
                )}
              >
                <Kanban className={cn("h-3.5 w-3.5", view === "board" && "text-brand-orange")} />
                Board
              </button>
              <button
                type="button"
                onClick={() => setView("table")}
                className={cn(
                  "inline-flex items-center gap-1.5 rounded-md px-2.5 py-1.5 text-xs font-semibold transition-colors cursor-pointer",
                  view === "table"
                    ? "bg-white text-ink shadow-2xs"
                    : "text-ink-subtle hover:text-ink"
                )}
              >
                <Table2 className={cn("h-3.5 w-3.5", view === "table" && "text-brand-orange")} />
                Tabel
              </button>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <button
              type="button"
              onClick={() => setShowFilters((v) => !v)}
              className={cn(
                "inline-flex items-center gap-1.5 rounded-lg border px-3 py-2 text-xs font-semibold transition-colors cursor-pointer",
                showFilters || activeFilterCount > 0
                  ? "border-brand-orange/30 bg-brand-orange-soft text-brand-orange"
                  : "border-border-soft bg-white text-ink hover:bg-surface-soft"
              )}
            >
              <SlidersHorizontal className="h-3.5 w-3.5" />
              Filter
              {activeFilterCount > 0 && ` (${activeFilterCount})`}
            </button>
            <button
              type="button"
              onClick={() => {
                setEditingApp(null);
                setAppModalMode("create");
                setAppModalOpen(true);
              }}
              className="inline-flex items-center gap-1.5 rounded-lg border border-border-soft bg-white px-3.5 py-2 text-xs font-semibold text-ink hover:bg-surface-soft cursor-pointer"
            >
              <Plus className="h-3.5 w-3.5" />
              Tambah Lamaran
            </button>
            <button
              type="button"
              onClick={() => {
                setEmailTarget(null);
                setComposerOpen(true);
              }}
              className="inline-flex items-center gap-1.5 rounded-lg bg-ink px-4 py-2 text-xs font-semibold text-white hover:opacity-90 cursor-pointer"
            >
              <Send className="h-3.5 w-3.5" />
              Kirim Email
            </button>
          </div>
        </div>

        {/* Collapsible Filter Panel */}
        <AnimatePresence>
          {showFilters && (
            <motion.div
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: "auto", opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              className="overflow-hidden"
            >
              <div className="flex flex-wrap items-center gap-4 rounded-xl border border-border-soft bg-surface-soft px-4 py-3 text-xs">
                <div className="flex items-center gap-2">
                  <span className="font-semibold text-ink-muted">Tipe:</span>
                  <select
                    value={workTypeFilter}
                    onChange={(e) => setWorkTypeFilter(e.target.value)}
                    className="h-8 rounded-lg border border-border-soft bg-white px-2.5 text-xs text-ink"
                  >
                    <option value="all">Semua</option>
                    <option value="On-site">On-site</option>
                    <option value="Hybrid">Hybrid</option>
                    <option value="Remote Lokal">Remote Lokal</option>
                    <option value="Remote Global">Remote Global</option>
                  </select>
                </div>
                <div className="flex items-center gap-2">
                  <span className="font-semibold text-ink-muted">CV ATS:</span>
                  <select
                    value={cvFilter}
                    onChange={(e) => setCvFilter(e.target.value as "all" | "id" | "en")}
                    className="h-8 rounded-lg border border-border-soft bg-white px-2.5 text-xs text-ink"
                  >
                    <option value="all">Semua</option>
                    <option value="id">CV_ATS_ID.pdf</option>
                    <option value="en">CV_ATS_EN.pdf</option>
                  </select>
                </div>
                <label className="inline-flex items-center gap-2 cursor-pointer font-semibold text-ink-muted">
                  <input
                    type="checkbox"
                    checked={followUpOnly}
                    onChange={(e) => setFollowUpOnly(e.target.checked)}
                    className="accent-[#FF5A1F]"
                  />
                  Hanya Perlu Follow-Up (&gt;7 hari)
                </label>
                <button
                  type="button"
                  onClick={resetFilters}
                  className="ml-auto inline-flex items-center gap-1 font-semibold text-brand-orange hover:underline cursor-pointer"
                >
                  <RotateCcw className="h-3 w-3" />
                  Reset
                </button>
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Empty State */}
        {filtered.length === 0 ? (
          <div className="rounded-xl border border-dashed border-border-soft bg-surface-soft/50 py-16 text-center space-y-3">
            <p className="text-sm font-semibold text-ink">
              Tidak ada lamaran yang cocok dengan filter ini.
            </p>
            <button
              type="button"
              onClick={resetFilters}
              className="rounded-lg bg-ink px-4 py-2 text-xs font-semibold text-white cursor-pointer"
            >
              Reset Pencarian &amp; Filter
            </button>
          </div>
        ) : view === "board" ? (
          /* 4-Column Full-Width Kanban Board */
          <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-4 items-start">
            {COLUMNS.map((col) => {
              const colApps = filtered.filter((a) =>
                col.statuses.includes(a.status)
              );
              return (
                <div
                  key={col.id}
                  className="rounded-xl border border-border-soft bg-surface-soft p-3 space-y-3"
                >
                  <div className="flex items-center justify-between px-1">
                    <div className="flex items-center gap-2">
                      <h2 className="text-[13px] font-bold text-ink">{col.label}</h2>
                      <span className="rounded-md bg-white px-1.5 py-0.5 text-[10px] font-semibold text-ink-subtle border border-border-soft tabular-nums">
                        {colApps.length}
                      </span>
                    </div>
                    <button
                      type="button"
                      onClick={() => {
                        setEditingApp(null);
                        setAppModalMode("create");
                        setAppModalOpen(true);
                      }}
                      className="text-ink-subtle hover:text-ink cursor-pointer"
                      aria-label={`Add to ${col.label}`}
                    >
                      <Plus className="h-3.5 w-3.5" />
                    </button>
                  </div>

                  <div className="space-y-2.5">
                    {colApps.map((app) => {
                      const pal = CARD_PALETTES[app.status];
                      const due = isFollowUpDue(app);
                      return (
                        <motion.div
                          key={app.id}
                          whileHover={{ y: -2 }}
                          transition={{ type: "spring", stiffness: 400, damping: 28 }}
                          onClick={() => {
                            setEditingApp(app);
                            setAppModalMode("edit");
                            setAppModalOpen(true);
                          }}
                          className="rounded-xl border p-3.5 space-y-2.5 cursor-pointer transition-shadow hover:shadow-sm"
                          style={{
                            backgroundColor: pal.bg,
                            borderColor: pal.border,
                          }}
                        >
                          <div className="flex items-center justify-between gap-2">
                            <div className="flex flex-wrap gap-1">
                              {app.tags.map((tg) => (
                                <span
                                  key={tg}
                                  className="rounded bg-white/85 px-1.5 py-0.5 text-[9.5px] font-semibold"
                                  style={{ color: pal.text }}
                                >
                                  {tg}
                                </span>
                              ))}
                            </div>
                            <MoreVertical className="h-3.5 w-3.5 shrink-0 opacity-70" style={{ color: pal.text }} />
                          </div>

                          <h3 className="text-[13px] font-bold leading-snug" style={{ color: pal.text }}>
                            {app.company} — {app.role}
                          </h3>

                          {app.checklist && (
                            <ul className="space-y-1.5">
                              {app.checklist.map((item) => (
                                <li
                                  key={item.label}
                                  className="flex items-center gap-2 text-[10.5px] font-medium"
                                  style={{ color: item.done ? pal.text : "#6b6a6e" }}
                                >
                                  <span
                                    className="flex h-3.5 w-3.5 shrink-0 items-center justify-center rounded-full"
                                    style={{
                                      backgroundColor: item.done ? pal.dot : "rgba(255,255,255,0.8)",
                                      border: item.done ? "none" : `1px solid ${pal.emptyDot}`,
                                    }}
                                  >
                                    {item.done && <Check className="h-2 w-2 text-white" />}
                                  </span>
                                  {item.label}
                                </li>
                              ))}
                            </ul>
                          )}

                          {due && (
                            <div className="flex items-center gap-1.5 rounded-lg bg-white/85 px-2.5 py-1.5 text-[10px] font-semibold text-[#D94814]">
                              <AlertCircle className="h-3 w-3 shrink-0" />
                              {app.note}
                            </div>
                          )}

                          {!due && app.note && (
                            <p className="text-[10.5px] text-ink-muted">{app.note}</p>
                          )}

                          {app.progress < 100 && (
                            <div className="space-y-1 pt-0.5">
                              <div className="flex items-center justify-between text-[9.5px]">
                                <span className="text-ink-subtle font-medium">Progress</span>
                                <span className="font-bold tabular-nums" style={{ color: pal.text }}>
                                  {app.progress}%
                                </span>
                              </div>
                              <DotProgress progress={app.progress} activeColor={pal.dot} emptyColor={pal.emptyDot} />
                            </div>
                          )}

                          <div className="flex items-center justify-between pt-1">
                            <span className="rounded-full bg-white/85 px-2 py-0.5 text-[8.5px] font-bold" style={{ color: pal.text }}>
                              AR
                            </span>
                            <div className="flex items-center gap-1.5">
                              <span className="inline-flex items-center gap-1 rounded bg-white/85 px-1.5 py-0.5 text-[9.5px] font-semibold" style={{ color: pal.text }}>
                                <Mail className="h-2.5 w-2.5" />
                                {app.msgCount}
                              </span>
                              <span className="inline-flex items-center gap-1 rounded bg-white/85 px-1.5 py-0.5 text-[9.5px] font-semibold" style={{ color: pal.text }}>
                                <Paperclip className="h-2.5 w-2.5" />
                                {app.attachCount}
                              </span>
                            </div>
                          </div>
                        </motion.div>
                      );
                    })}
                  </div>
                </div>
              );
            })}
          </div>
        ) : (
          /* Clean Full-Width Table View */
          <div className="space-y-4">
            <div className="flex flex-wrap gap-1.5">
              {(["all", "saved", "applied", "test", "interview", "offer", "rejected"] as const).map(
                (st) => (
                  <button
                    key={st}
                    type="button"
                    onClick={() => setStatusFilter(st)}
                    className={cn(
                      "rounded-full border px-3 py-1 text-xs font-semibold capitalize transition-colors cursor-pointer",
                      statusFilter === st
                        ? "border-ink bg-ink text-white"
                        : "border-border-soft bg-white text-ink-muted hover:text-ink"
                    )}
                  >
                    {st === "all" ? `Semua (${apps.length})` : st}
                  </button>
                )
              )}
            </div>

            <div className="overflow-x-auto rounded-xl border border-border-soft bg-white">
              <table className="w-full min-w-[780px] text-left text-xs">
                <thead className="bg-surface-soft text-[10px] font-bold uppercase tracking-wider text-ink-subtle border-b border-border-soft">
                  <tr>
                    <th className="px-5 py-3.5">Perusahaan &amp; Posisi</th>
                    <th className="px-4 py-3.5">Tipe</th>
                    <th className="px-4 py-3.5">CV ATS</th>
                    <th className="px-4 py-3.5">Tanggal</th>
                    <th className="px-4 py-3.5">Status</th>
                    <th className="px-5 py-3.5 text-right">Aksi</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-border-soft/70">
                  {filtered.map((app) => {
                    const pal = CARD_PALETTES[app.status];
                    const due = isFollowUpDue(app);
                    return (
                      <tr key={app.id} className="hover:bg-surface-soft/50 transition-colors">
                        <td className="px-5 py-3.5">
                          <p className="font-semibold text-ink">{app.company}</p>
                          <p className="text-[11px] text-ink-subtle">{app.role}</p>
                        </td>
                        <td className="px-4 py-3.5 text-ink-muted">{app.workType}</td>
                        <td className="px-4 py-3.5 font-medium text-ink">
                          {app.cvVersion === "en" ? "CV_ATS_EN.pdf" : "CV_ATS_ID.pdf"}
                        </td>
                        <td className="px-4 py-3.5 text-ink-muted">
                          {app.appliedAt || "Belum dikirim"}
                        </td>
                        <td className="px-4 py-3.5">
                          <span
                            className="inline-flex items-center gap-1 rounded-full px-2.5 py-1 text-[10.5px] font-semibold capitalize"
                            style={{ backgroundColor: pal.bg, color: pal.text }}
                          >
                            {due && <AlertCircle className="h-3 w-3" />}
                            {due ? "Follow-Up" : app.status}
                          </span>
                        </td>
                        <td className="px-5 py-3.5 text-right space-x-3">
                          <button
                            type="button"
                            onClick={() => {
                              setEditingApp(app);
                              setAppModalMode("edit");
                              setAppModalOpen(true);
                            }}
                            className="font-semibold text-ink-muted hover:text-ink cursor-pointer"
                          >
                            Edit
                          </button>
                          <button
                            type="button"
                            onClick={() => {
                              setEmailTarget(app);
                              setComposerOpen(true);
                            }}
                            className="font-semibold text-brand-orange hover:underline cursor-pointer"
                          >
                            {due ? "Follow-Up" : "Email"}
                          </button>
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          </div>
        )}
      </div>

      <ApplicationModal
        open={appModalOpen}
        mode={appModalMode}
        application={editingApp}
        onClose={() => setAppModalOpen(false)}
        onSave={handleSaveApp}
        onDelete={handleDeleteApp}
        onOpenEmail={(app) => {
          setEmailTarget(app);
          setComposerOpen(true);
        }}
      />

      <EmailComposerModal
        open={composerOpen}
        onClose={() => setComposerOpen(false)}
        initialApp={emailTarget}
        onSent={handleSentEmail}
      />

      <ToastBanner toast={toast} onClose={() => setToast(null)} />
    </AdminShell>
  );
}
