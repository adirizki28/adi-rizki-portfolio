"use client";

import { useState, useMemo } from "react";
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
} from "lucide-react";
import { motion } from "framer-motion";
import { AdminShell } from "@/components/admin/admin-shell";
import { EmailComposerModal } from "@/components/admin/email-composer-modal";
import {
  initialApplications,
  type ApplicationStatus,
  type JobApplication,
} from "@/data/admin-seed";
import { cn } from "@/lib/utils";

const COLUMNS: Array<{
  id: string;
  label: string;
  statuses: ApplicationStatus[];
}> = [
  { id: "saved", label: "Saved", statuses: ["saved"] },
  { id: "applied", label: "Applied / Sent", statuses: ["applied"] },
  { id: "selection", label: "Interview / Test", statuses: ["interview", "test"] },
  { id: "done", label: "Offer / Selesai", statuses: ["offer", "rejected"] },
];

const CARD_PALETTES: Record<
  ApplicationStatus,
  { bg: string; border: string; text: string; dot: string; emptyDot: string }
> = {
  saved: {
    bg: "#EFF3FF",
    border: "#DFE6FF",
    text: "#274191",
    dot: "#3454B4",
    emptyDot: "#B5C3F0",
  },
  applied: {
    bg: "#FFF5F0",
    border: "#FFE0D2",
    text: "#9A3F16",
    dot: "#FF5A1F",
    emptyDot: "#F5CEBE",
  },
  test: {
    bg: "#FDF0F7",
    border: "#F6D8E8",
    text: "#8C2C61",
    dot: "#AE3B7A",
    emptyDot: "#EFC5DC",
  },
  interview: {
    bg: "#EEF4FF",
    border: "#D9E6FF",
    text: "#224E8C",
    dot: "#2D64B0",
    emptyDot: "#BDD0F2",
  },
  offer: {
    bg: "#ECF7FC",
    border: "#D3ECF6",
    text: "#14637D",
    dot: "#1B7E9E",
    emptyDot: "#B5DEEC",
  },
  rejected: {
    bg: "#FFFFFF",
    border: "#E6E4DF",
    text: "#4A4945",
    dot: "#8A8882",
    emptyDot: "#DDDAD3",
  },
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
  const [view, setView] = useState<"board" | "table">("board");
  const [statusFilter, setStatusFilter] = useState<"all" | ApplicationStatus>("all");
  const [search, setSearch] = useState("");
  const [composerOpen, setComposerOpen] = useState(false);
  const [activeApp, setActiveApp] = useState<JobApplication | null>(null);

  const filtered = useMemo(() => {
    return apps.filter((a) => {
      const matchSearch =
        !search.trim() ||
        `${a.company} ${a.role} ${a.location}`
          .toLowerCase()
          .includes(search.toLowerCase());
      const matchStatus =
        view === "board" || statusFilter === "all" || a.status === statusFilter;
      return matchSearch && matchStatus;
    });
  }, [apps, search, statusFilter, view]);

  function openComposerFor(app: JobApplication | null) {
    setActiveApp(app);
    setComposerOpen(true);
  }

  function handleSent(payload: {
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
                progress: 60,
                msgCount: a.msgCount + 1,
                tags: [`#smtp-sent`, `#CV_ATS_${payload.locale.toUpperCase()}`],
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
        tags: [`#smtp-sent`, `#CV_ATS_${payload.locale.toUpperCase()}`],
        msgCount: 1,
        attachCount: 2,
      };
      return [created, ...prev];
    });
  }

  return (
    <AdminShell searchQuery={search} onSearchChange={setSearch}>
      <div className="space-y-5">
        {/* Toolbar matching Figma 06 */}
        <div className="flex flex-wrap items-center justify-between gap-4 rounded-2xl border border-border-soft bg-surface-soft px-4 sm:px-5 py-3">
          <div className="flex items-center gap-4">
            <div>
              <p className="text-sm font-bold text-ink">Januari</p>
              <p className="text-[10px] text-ink-subtle">Jumat, 1 Jan 2027</p>
            </div>
            <span className="h-7 w-px bg-border-soft hidden sm:block" />
            <div className="inline-flex items-center gap-1 rounded-xl border border-border-soft bg-white p-1">
              <button
                type="button"
                onClick={() => setView("board")}
                className={cn(
                  "inline-flex items-center gap-1.5 rounded-lg px-2.5 py-1.5 text-xs font-semibold transition-colors cursor-pointer",
                  view === "board"
                    ? "bg-surface-soft text-ink"
                    : "text-ink-subtle hover:text-ink"
                )}
              >
                <Kanban
                  className={cn(
                    "h-3.5 w-3.5",
                    view === "board" && "text-brand-orange"
                  )}
                />
                Board
              </button>
              <button
                type="button"
                onClick={() => setView("table")}
                className={cn(
                  "inline-flex items-center gap-1.5 rounded-lg px-2.5 py-1.5 text-xs font-semibold transition-colors cursor-pointer",
                  view === "table"
                    ? "bg-surface-soft text-ink"
                    : "text-ink-subtle hover:text-ink"
                )}
              >
                <Table2
                  className={cn(
                    "h-3.5 w-3.5",
                    view === "table" && "text-brand-orange"
                  )}
                />
                Tabel
              </button>
            </div>
          </div>

          <div className="flex items-center gap-2.5">
            <button
              type="button"
              onClick={() => setView(view === "board" ? "table" : "board")}
              className="hidden sm:inline-flex items-center gap-1.5 rounded-xl border border-border-soft bg-white px-3.5 py-2 text-xs font-semibold text-ink hover:bg-surface-alt cursor-pointer"
            >
              <SlidersHorizontal className="h-3.5 w-3.5" />
              Filter
            </button>
            <button
              type="button"
              onClick={() => openComposerFor(null)}
              className="inline-flex items-center gap-1.5 rounded-xl bg-ink px-4 py-2 text-xs font-semibold text-white hover:opacity-90 cursor-pointer"
            >
              <Plus className="h-3.5 w-3.5" />
              Kirim Lamaran
            </button>
          </div>
        </div>

        {view === "board" ? (
          /* 4-Column Clean Pastel Kanban Board */
          <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-4 items-start">
            {COLUMNS.map((col) => {
              const colApps = filtered.filter((a) =>
                col.statuses.includes(a.status)
              );
              return (
                <div
                  key={col.id}
                  className="rounded-2xl border border-border-soft bg-surface-soft p-3 space-y-3"
                >
                  <div className="flex items-center justify-between px-1">
                    <div className="flex items-center gap-2">
                      <h2 className="text-[13px] font-bold text-ink">
                        {col.label}
                      </h2>
                      <span className="text-[11px] font-semibold text-ink-subtle tabular-nums">
                        {colApps.length}
                      </span>
                    </div>
                    <button
                      type="button"
                      onClick={() => openComposerFor(null)}
                      className="text-ink-subtle hover:text-ink cursor-pointer"
                      aria-label={`Add to ${col.label}`}
                    >
                      <Plus className="h-3.5 w-3.5" />
                    </button>
                  </div>

                  <div className="space-y-3">
                    {colApps.map((app) => {
                      const pal = CARD_PALETTES[app.status];
                      const due = isFollowUpDue(app);
                      return (
                        <motion.div
                          key={app.id}
                          whileHover={{ y: -2 }}
                          transition={{ type: "spring", stiffness: 400, damping: 28 }}
                          onClick={() => openComposerFor(app)}
                          className="rounded-2xl border p-3.5 space-y-2.5 cursor-pointer transition-shadow hover:shadow-sm"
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
                                  className="rounded-md bg-white/85 px-2 py-0.5 text-[9.5px] font-semibold"
                                  style={{ color: pal.text }}
                                >
                                  {tg}
                                </span>
                              ))}
                            </div>
                            <MoreVertical
                              className="h-3.5 w-3.5 shrink-0 opacity-70"
                              style={{ color: pal.text }}
                            />
                          </div>

                          <h3
                            className="text-[13px] font-bold leading-snug"
                            style={{ color: pal.text }}
                          >
                            {app.company} — {app.role}
                          </h3>

                          {app.checklist && (
                            <ul className="space-y-1.5">
                              {app.checklist.map((item) => (
                                <li
                                  key={item.label}
                                  className="flex items-center gap-2 text-[10.5px] font-medium"
                                  style={{
                                    color: item.done ? pal.text : "#6b6a6e",
                                  }}
                                >
                                  <span
                                    className="flex h-3.5 w-3.5 shrink-0 items-center justify-center rounded-full"
                                    style={{
                                      backgroundColor: item.done
                                        ? pal.dot
                                        : "rgba(255,255,255,0.8)",
                                      border: item.done
                                        ? "none"
                                        : `1px solid ${pal.emptyDot}`,
                                    }}
                                  >
                                    {item.done && (
                                      <Check className="h-2 w-2 text-white" />
                                    )}
                                  </span>
                                  {item.label}
                                </li>
                              ))}
                            </ul>
                          )}

                          {due && (
                            <div className="flex items-center gap-1.5 rounded-lg bg-white/80 px-2.5 py-1.5 text-[10px] font-semibold text-[#D94814]">
                              <AlertCircle className="h-3 w-3 shrink-0" />
                              {app.note}
                            </div>
                          )}

                          {!due && app.note && (
                            <p className="text-[10.5px] text-ink-muted">
                              {app.note}
                            </p>
                          )}

                          {app.progress < 100 && (
                            <div className="space-y-1 pt-0.5">
                              <div className="flex items-center justify-between text-[9.5px]">
                                <span className="text-ink-subtle font-medium">
                                  Progress
                                </span>
                                <span
                                  className="font-bold tabular-nums"
                                  style={{ color: pal.text }}
                                >
                                  {app.progress}%
                                </span>
                              </div>
                              <DotProgress
                                progress={app.progress}
                                activeColor={pal.dot}
                                emptyColor={pal.emptyDot}
                              />
                            </div>
                          )}

                          <div className="flex items-center justify-between pt-1">
                            <span
                              className="rounded-full bg-white/85 px-2 py-0.5 text-[8.5px] font-bold"
                              style={{ color: pal.text }}
                            >
                              AR
                            </span>
                            <div className="flex items-center gap-1.5">
                              <span
                                className="inline-flex items-center gap-1 rounded-md bg-white/85 px-1.5 py-0.5 text-[9.5px] font-semibold"
                                style={{ color: pal.text }}
                              >
                                <Mail className="h-2.5 w-2.5" />
                                {app.msgCount}
                              </span>
                              <span
                                className="inline-flex items-center gap-1 rounded-md bg-white/85 px-1.5 py-0.5 text-[9.5px] font-semibold"
                                style={{ color: pal.text }}
                              >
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
          /* Clean Table View */
          <div className="space-y-4">
            <div className="flex flex-wrap gap-2">
              {(["all", "saved", "applied", "test", "interview", "offer", "rejected"] as const).map(
                (st) => (
                  <button
                    key={st}
                    type="button"
                    onClick={() => setStatusFilter(st)}
                    className={cn(
                      "rounded-full border px-3.5 py-1.5 text-xs font-semibold capitalize transition-colors cursor-pointer",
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

            <div className="overflow-x-auto rounded-2xl border border-border-soft bg-white">
              <table className="w-full min-w-[760px] text-left text-xs">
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
                        <td className="px-5 py-4">
                          <p className="font-semibold text-ink">{app.company}</p>
                          <p className="text-[11px] text-ink-subtle">{app.role}</p>
                        </td>
                        <td className="px-4 py-4 text-ink-muted">{app.workType}</td>
                        <td className="px-4 py-4 font-medium text-ink">
                          {app.cvVersion === "en" ? "CV_ATS_EN.pdf" : "CV_ATS_ID.pdf"}
                        </td>
                        <td className="px-4 py-4 text-ink-muted">
                          {app.appliedAt || "Belum dikirim"}
                        </td>
                        <td className="px-4 py-4">
                          <span
                            className="inline-flex items-center gap-1 rounded-full px-2.5 py-1 text-[10.5px] font-semibold capitalize"
                            style={{
                              backgroundColor: pal.bg,
                              color: pal.text,
                            }}
                          >
                            {due && <AlertCircle className="h-3 w-3" />}
                            {due ? "Follow-Up" : app.status}
                          </span>
                        </td>
                        <td className="px-5 py-4 text-right">
                          <button
                            type="button"
                            onClick={() => openComposerFor(app)}
                            className="font-semibold text-brand-orange hover:underline cursor-pointer"
                          >
                            {app.status === "saved" ? "Kirim Email" : due ? "Follow-Up" : "Detail"}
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

      <EmailComposerModal
        open={composerOpen}
        onClose={() => setComposerOpen(false)}
        initialApp={activeApp}
        onSent={handleSent}
      />
    </AdminShell>
  );
}
