"use client";

import { useEffect, useState } from "react";
import { X, Plus, Trash2, Send, Check } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { useModalLock } from "./use-modal-lock";
import type { ApplicationStatus, JobApplication } from "@/data/admin-seed";
import { cn } from "@/lib/utils";

const STATUS_OPTIONS: Array<{ value: ApplicationStatus; label: string }> = [
  { value: "saved", label: "Saved" },
  { value: "applied", label: "Applied / Sent" },
  { value: "test", label: "Test Desain" },
  { value: "interview", label: "Interview" },
  { value: "offer", label: "Offer" },
  { value: "rejected", label: "Rejected" },
];

const WORK_TYPES: JobApplication["workType"][] = [
  "On-site",
  "Hybrid",
  "Remote Lokal",
  "Remote Global",
];

export function ApplicationModal({
  open,
  mode,
  application,
  onClose,
  onSave,
  onDelete,
  onOpenEmail,
}: {
  open: boolean;
  mode: "create" | "edit";
  application: JobApplication | null;
  onClose: () => void;
  onSave: (app: JobApplication) => void;
  onDelete?: (id: string) => void;
  onOpenEmail?: (app: JobApplication) => void;
}) {
  const [company, setCompany] = useState("");
  const [role, setRole] = useState("UI/UX Designer");
  const [workType, setWorkType] = useState<JobApplication["workType"]>("On-site");
  const [location, setLocation] = useState("Sukabumi");
  const [hrName, setHrName] = useState("");
  const [hrEmail, setHrEmail] = useState("");
  const [status, setStatus] = useState<ApplicationStatus>("saved");
  const [cvVersion, setCvVersion] = useState<"id" | "en">("id");
  const [progress, setProgress] = useState(30);
  const [note, setNote] = useState("");
  const [checklist, setChecklist] = useState<Array<{ label: string; done: boolean }>>([]);
  const [newTask, setNewTask] = useState("");
  const [confirmDelete, setConfirmDelete] = useState(false);
  const modalRef = useModalLock(open, onClose);

  useEffect(() => {
    if (!open) return;
    setConfirmDelete(false);
    setNewTask("");
    if (mode === "edit" && application) {
      setCompany(application.company);
      setRole(application.role);
      setWorkType(application.workType);
      setLocation(application.location);
      setHrName(application.hrName);
      setHrEmail(application.hrEmail);
      setStatus(application.status);
      setCvVersion(application.cvVersion);
      setProgress(application.progress);
      setNote(application.note);
      setChecklist(application.checklist ? [...application.checklist] : []);
    } else {
      setCompany("");
      setRole("UI/UX Designer");
      setWorkType("On-site");
      setLocation("Sukabumi");
      setHrName("");
      setHrEmail("");
      setStatus("saved");
      setCvVersion("id");
      setProgress(30);
      setNote("");
      setChecklist([
        { label: "Siapkan CV ATS", done: true },
        { label: "Pilih studi kasus relevan", done: false },
      ]);
    }
  }, [open, mode, application]);

  function addChecklistItem() {
    const trimmed = newTask.trim();
    if (!trimmed) return;
    setChecklist((prev) => [...prev, { label: trimmed, done: false }]);
    setNewTask("");
  }

  function toggleChecklist(idx: number) {
    setChecklist((prev) =>
      prev.map((item, i) => (i === idx ? { ...item, done: !item.done } : item))
    );
  }

  function removeChecklist(idx: number) {
    setChecklist((prev) => prev.filter((_, i) => i !== idx));
  }

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!company.trim() || !role.trim()) return;
    const saved: JobApplication = {
      id: mode === "edit" && application ? application.id : `app-${Date.now()}`,
      company: company.trim(),
      role: role.trim(),
      workType,
      location: location.trim() || "Indonesia",
      hrName: hrName.trim(),
      hrEmail: hrEmail.trim(),
      status,
      cvVersion,
      highlightedSlugs:
        application?.highlightedSlugs || ["bms-wifi-connect", "keysha-kebaya"],
      note: note.trim(),
      progress,
      appliedAt:
        application?.appliedAt ||
        (status === "applied" ? new Date().toISOString().slice(0, 10) : null),
      tags: [
        `#${workType.toLowerCase().replace(/\s+/g, "-")}`,
        `#CV_ATS_${cvVersion.toUpperCase()}`,
      ],
      msgCount: application?.msgCount ?? 0,
      attachCount: application?.attachCount ?? 2,
      checklist: checklist.length > 0 ? checklist : undefined,
    };
    onSave(saved);
    onClose();
  }

  return (
    <AnimatePresence>
      {open && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="absolute inset-0 bg-ink/30 backdrop-blur-[2px]"
          />
          <motion.div
            ref={modalRef}
            tabIndex={-1}
            role="dialog"
            aria-modal="true"
            data-lenis-prevent
            initial={{ opacity: 0, y: 18, scale: 0.97 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 12, scale: 0.97 }}
            transition={{ duration: 0.22, ease: [0.16, 1, 0.3, 1] }}
            className="relative z-10 w-full max-w-[600px] max-h-[90vh] overflow-y-auto overscroll-contain rounded-2xl border border-border-soft bg-white p-6 shadow-xl focus:outline-none"
          >
            <div className="flex items-start justify-between gap-4 pb-4 border-b border-border-soft">
              <div>
                <h2 className="text-lg font-bold text-ink">
                  {mode === "create" ? "Tambah Lamaran Baru" : "Detail & Edit Lamaran"}
                </h2>
                <p className="text-xs text-ink-subtle">
                  Kelola status pipeline, checklist kesiapan, dan catatan HRD.
                </p>
              </div>
              <button
                type="button"
                onClick={onClose}
                className="inline-flex h-8 w-8 items-center justify-center rounded-lg border border-border-soft bg-surface-soft text-ink-muted hover:text-ink cursor-pointer"
                aria-label="Close"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <form onSubmit={handleSubmit} className="mt-5 space-y-4">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div className="space-y-1">
                  <label className="text-[11px] font-semibold text-ink-muted">
                    Perusahaan *
                  </label>
                  <input
                    required
                    value={company}
                    onChange={(e) => setCompany(e.target.value)}
                    placeholder="Studio Kreatif Sukabumi"
                    className="h-10 w-full rounded-lg border border-border-soft bg-surface-soft px-3 text-xs text-ink focus:outline-none focus:bg-white focus:ring-2 focus:ring-brand-orange/25"
                  />
                </div>
                <div className="space-y-1">
                  <label className="text-[11px] font-semibold text-ink-muted">
                    Posisi *
                  </label>
                  <input
                    required
                    value={role}
                    onChange={(e) => setRole(e.target.value)}
                    placeholder="UI/UX Designer"
                    className="h-10 w-full rounded-lg border border-border-soft bg-surface-soft px-3 text-xs text-ink focus:outline-none focus:bg-white focus:ring-2 focus:ring-brand-orange/25"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                <div className="space-y-1">
                  <label className="text-[11px] font-semibold text-ink-muted">
                    Tipe Kerja
                  </label>
                  <select
                    value={workType}
                    onChange={(e) =>
                      setWorkType(e.target.value as JobApplication["workType"])
                    }
                    className="h-10 w-full rounded-lg border border-border-soft bg-surface-soft px-3 text-xs text-ink focus:outline-none focus:bg-white focus:ring-2 focus:ring-brand-orange/25"
                  >
                    {WORK_TYPES.map((w) => (
                      <option key={w} value={w}>
                        {w}
                      </option>
                    ))}
                  </select>
                </div>
                <div className="space-y-1">
                  <label className="text-[11px] font-semibold text-ink-muted">
                    Lokasi
                  </label>
                  <input
                    value={location}
                    onChange={(e) => setLocation(e.target.value)}
                    placeholder="Sukabumi"
                    className="h-10 w-full rounded-lg border border-border-soft bg-surface-soft px-3 text-xs text-ink focus:outline-none focus:bg-white focus:ring-2 focus:ring-brand-orange/25"
                  />
                </div>
                <div className="space-y-1">
                  <label className="text-[11px] font-semibold text-ink-muted">
                    Versi CV ATS
                  </label>
                  <select
                    value={cvVersion}
                    onChange={(e) => setCvVersion(e.target.value as "id" | "en")}
                    className="h-10 w-full rounded-lg border border-border-soft bg-surface-soft px-3 text-xs text-ink focus:outline-none focus:bg-white focus:ring-2 focus:ring-brand-orange/25"
                  >
                    <option value="id">CV_ATS_ID.pdf</option>
                    <option value="en">CV_ATS_EN.pdf</option>
                  </select>
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div className="space-y-1">
                  <label className="text-[11px] font-semibold text-ink-muted">
                    Nama HRD
                  </label>
                  <input
                    value={hrName}
                    onChange={(e) => setHrName(e.target.value)}
                    placeholder="Ibu Rina"
                    className="h-10 w-full rounded-lg border border-border-soft bg-surface-soft px-3 text-xs text-ink focus:outline-none focus:bg-white focus:ring-2 focus:ring-brand-orange/25"
                  />
                </div>
                <div className="space-y-1">
                  <label className="text-[11px] font-semibold text-ink-muted">
                    Email HRD
                  </label>
                  <input
                    type="email"
                    value={hrEmail}
                    onChange={(e) => setHrEmail(e.target.value)}
                    placeholder="hr@perusahaan.co.id"
                    className="h-10 w-full rounded-lg border border-border-soft bg-surface-soft px-3 text-xs text-ink focus:outline-none focus:bg-white focus:ring-2 focus:ring-brand-orange/25"
                  />
                </div>
              </div>

              {/* Status selector pills */}
              <div className="space-y-1.5">
                <label className="text-[11px] font-semibold text-ink-muted">
                  Status Pipeline
                </label>
                <div className="flex flex-wrap gap-1.5">
                  {STATUS_OPTIONS.map((opt) => (
                    <button
                      key={opt.value}
                      type="button"
                      onClick={() => setStatus(opt.value)}
                      className={cn(
                        "rounded-full border px-3 py-1 text-[11px] font-semibold transition-colors cursor-pointer",
                        status === opt.value
                          ? "border-ink bg-ink text-white"
                          : "border-border-soft bg-white text-ink-muted hover:text-ink"
                      )}
                    >
                      {opt.label}
                    </button>
                  ))}
                </div>
              </div>

              {/* Progress Slider */}
              <div className="space-y-1">
                <div className="flex items-center justify-between text-[11px]">
                  <label className="font-semibold text-ink-muted">Progress</label>
                  <span className="font-bold text-brand-orange tabular-nums">
                    {progress}%
                  </span>
                </div>
                <input
                  type="range"
                  min={0}
                  max={100}
                  step={10}
                  value={progress}
                  onChange={(e) => setProgress(Number(e.target.value))}
                  className="w-full accent-[#FF5A1F]"
                />
              </div>

              {/* Checklist */}
              <div className="space-y-2">
                <label className="text-[11px] font-semibold text-ink-muted">
                  Checklist Kesiapan
                </label>
                <div className="space-y-1.5">
                  {checklist.map((item, idx) => (
                    <div
                      key={`${item.label}-${idx}`}
                      className="flex items-center justify-between gap-2 rounded-lg border border-border-soft bg-surface-soft px-3 py-2"
                    >
                      <button
                        type="button"
                        onClick={() => toggleChecklist(idx)}
                        className="flex items-center gap-2 text-xs text-ink cursor-pointer"
                      >
                        <span
                          className={cn(
                            "flex h-4 w-4 items-center justify-center rounded-full border",
                            item.done
                              ? "border-brand-orange bg-brand-orange text-white"
                              : "border-border-soft bg-white"
                          )}
                        >
                          {item.done && <Check className="h-2.5 w-2.5" />}
                        </span>
                        <span className={item.done ? "line-through text-ink-subtle" : ""}>
                          {item.label}
                        </span>
                      </button>
                      <button
                        type="button"
                        onClick={() => removeChecklist(idx)}
                        className="text-ink-subtle hover:text-red-500 cursor-pointer"
                        aria-label="Remove task"
                      >
                        <Trash2 className="h-3.5 w-3.5" />
                      </button>
                    </div>
                  ))}
                </div>
                <div className="flex gap-2">
                  <input
                    value={newTask}
                    onChange={(e) => setNewTask(e.target.value)}
                    onKeyDown={(e) => {
                      if (e.key === "Enter") {
                        e.preventDefault();
                        addChecklistItem();
                      }
                    }}
                    placeholder="Tambah tugas (mis. Kirim portfolio deck)..."
                    className="h-9 flex-1 rounded-lg border border-border-soft bg-white px-3 text-xs text-ink focus:outline-none focus:ring-2 focus:ring-brand-orange/25"
                  />
                  <button
                    type="button"
                    onClick={addChecklistItem}
                    className="inline-flex h-9 items-center gap-1 rounded-lg border border-border-soft bg-surface-soft px-3 text-xs font-semibold text-ink hover:bg-surface-alt cursor-pointer"
                  >
                    <Plus className="h-3.5 w-3.5" />
                    Tambah
                  </button>
                </div>
              </div>

              {/* Note */}
              <div className="space-y-1">
                <label className="text-[11px] font-semibold text-ink-muted">
                  Catatan / Jadwal Follow-Up
                </label>
                <textarea
                  rows={2}
                  value={note}
                  onChange={(e) => setNote(e.target.value)}
                  placeholder="Contoh: Highlight BMS Wifi & jadwal interview Jumat 10:00 WIB"
                  className="w-full rounded-lg border border-border-soft bg-surface-soft p-3 text-xs text-ink focus:outline-none focus:bg-white focus:ring-2 focus:ring-brand-orange/25 resize-none"
                />
              </div>

              {/* Footer Actions */}
              <div className="flex flex-wrap items-center justify-between gap-3 pt-3 border-t border-border-soft">
                <div className="flex items-center gap-2">
                  {mode === "edit" && application && onDelete && (
                    confirmDelete ? (
                      <div className="flex items-center gap-2">
                        <button
                          type="button"
                          onClick={() => {
                            onDelete(application.id);
                            onClose();
                          }}
                          className="rounded-lg bg-red-600 px-3 py-1.5 text-[11px] font-semibold text-white cursor-pointer"
                        >
                          Ya, Hapus
                        </button>
                        <button
                          type="button"
                          onClick={() => setConfirmDelete(false)}
                          className="text-[11px] font-medium text-ink-subtle hover:text-ink cursor-pointer"
                        >
                          Batal
                        </button>
                      </div>
                    ) : (
                      <button
                        type="button"
                        onClick={() => setConfirmDelete(true)}
                        className="inline-flex items-center gap-1 rounded-lg px-2.5 py-1.5 text-xs font-medium text-red-600 hover:bg-red-50 cursor-pointer"
                      >
                        <Trash2 className="h-3.5 w-3.5" />
                        Hapus
                      </button>
                    )
                  )}

                  {mode === "edit" && application && onOpenEmail && (
                    <button
                      type="button"
                      onClick={() => {
                        onClose();
                        onOpenEmail(application);
                      }}
                      className="inline-flex items-center gap-1.5 rounded-lg border border-brand-orange/30 bg-brand-orange-soft px-3 py-1.5 text-xs font-semibold text-brand-orange hover:bg-brand-orange/15 cursor-pointer"
                    >
                      <Send className="h-3.5 w-3.5" />
                      Kirim Email
                    </button>
                  )}
                </div>

                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={onClose}
                    className="rounded-lg border border-border-soft px-4 py-2 text-xs font-semibold text-ink-muted hover:text-ink cursor-pointer"
                  >
                    Batal
                  </button>
                  <button
                    type="submit"
                    className="rounded-lg bg-ink px-5 py-2 text-xs font-semibold text-white hover:opacity-90 cursor-pointer"
                  >
                    Simpan
                  </button>
                </div>
              </div>
            </form>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
