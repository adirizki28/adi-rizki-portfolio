"use client";

import { useState, useEffect } from "react";
import { X, Send, Paperclip, Check, Eye, CheckCircle2, ExternalLink } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { projectsData, type Locale } from "@/data/portfolio";
import { buildApplicationSubject } from "@/lib/email-template";
import { useModalLock } from "./use-modal-lock";
import { cn } from "@/lib/utils";
import type { JobApplication } from "@/data/admin-seed";

export function EmailComposerModal({
  open,
  onClose,
  initialApp,
  onSent,
}: {
  open: boolean;
  onClose: () => void;
  initialApp?: JobApplication | null;
  onSent?: (payload: {
    company: string;
    role: string;
    hrEmail: string;
    locale: Locale;
    selectedSlugs: string[];
  }) => void;
}) {
  const [locale, setLocale] = useState<Locale>("id");
  const [to, setTo] = useState("");
  const [company, setCompany] = useState("");
  const [role, setRole] = useState("UI/UX Designer");
  const [hrName, setHrName] = useState("");
  const [selectedSlugs, setSelectedSlugs] = useState<string[]>([
    "bms-wifi-connect",
    "keysha-kebaya",
  ]);
  const [customMessage, setCustomMessage] = useState("");
  const [showBannerPreview, setShowBannerPreview] = useState(false);
  const [status, setStatus] = useState<"idle" | "sending" | "sent" | "error">("idle");
  const [feedback, setFeedback] = useState("");
  const modalRef = useModalLock(open, onClose);

  useEffect(() => {
    if (open) {
      setStatus("idle");
      setFeedback("");
      if (initialApp) {
        setLocale(initialApp.cvVersion);
        setTo(initialApp.hrEmail);
        setCompany(initialApp.company);
        setRole(initialApp.role);
        setHrName(initialApp.hrName);
        setSelectedSlugs(initialApp.highlightedSlugs);
      } else {
        setTo("");
        setCompany("");
        setRole("UI/UX Designer");
        setHrName("");
      }
      setCustomMessage("");
    }
  }, [open, initialApp]);

  const subject = buildApplicationSubject({
    locale,
    role: role || "UI/UX Designer",
    company: company || "Perusahaan",
  });
  const cvFileName = locale === "en" ? "CV_ATS_EN.pdf" : "CV_ATS_ID.pdf";

  function toggleSlug(slug: string) {
    setSelectedSlugs((prev) =>
      prev.includes(slug) ? prev.filter((s) => s !== slug) : [...prev, slug]
    );
  }

  async function handleSend(e: React.FormEvent) {
    e.preventDefault();
    setStatus("sending");
    setFeedback("");
    try {
      const res = await fetch("/api/admin/send-email", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          to,
          company,
          role,
          hrName,
          locale,
          subject,
          selectedSlugs,
          customMessage,
        }),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || "Failed");
      setStatus("sent");
      setFeedback(
        data.sentViaResend
          ? `Email terkirim via Resend dengan lampiran ${data.cvFileName}!`
          : `Mode Preview: Email & banner siap kirim (${data.cvFileName}). Isi RESEND_API_KEY & RESEND_FROM_EMAIL di .env.local untuk kirim langsung.`
      );
      onSent?.({ company, role, hrEmail: to, locale, selectedSlugs });
    } catch {
      setStatus("error");
      setFeedback("Gagal mengirim email. Cek koneksi & konfigurasi Resend.");
    }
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
            transition={{ duration: 0.24, ease: [0.16, 1, 0.3, 1] }}
            className="relative z-10 w-full max-w-[640px] max-h-[90vh] overflow-y-auto overscroll-contain rounded-3xl border border-border-soft bg-white p-6 md:p-7 shadow-xl focus:outline-none"
          >
            {/* Header */}
            <div className="flex items-start justify-between gap-4 pb-4 border-b border-border-soft">
              <div>
                <h2 className="text-lg font-bold text-ink">
                  Kirim Email Lamaran
                </h2>
                <p className="text-xs text-ink-subtle">
                  Resend API • Otomatis menyertakan banner, link porto &amp; CV ATS
                </p>
              </div>
              <button
                type="button"
                onClick={onClose}
                className="inline-flex h-8 w-8 items-center justify-center rounded-full border border-border-soft bg-surface-soft text-ink-muted hover:text-ink cursor-pointer"
                aria-label="Close"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            {status === "sent" ? (
              <div className="py-10 text-center space-y-4">
                <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-brand-orange-soft text-brand-orange">
                  <CheckCircle2 className="h-6 w-6" />
                </div>
                <div className="space-y-1">
                  <p className="text-base font-bold text-ink">Berhasil Diproses!</p>
                  <p className="mx-auto max-w-md text-xs text-ink-muted">{feedback}</p>
                </div>
                <button
                  type="button"
                  onClick={onClose}
                  className="rounded-full bg-ink px-6 py-2.5 text-xs font-semibold text-white hover:opacity-90 cursor-pointer"
                >
                  Kembali ke Board
                </button>
              </div>
            ) : (
              <form onSubmit={handleSend} className="mt-5 space-y-4">
                {/* Language Switch */}
                <div className="flex flex-wrap items-center justify-between gap-3">
                  <span className="text-xs font-semibold text-ink-muted">
                    Bahasa Template &amp; CV ATS
                  </span>
                  <div className="inline-flex rounded-full border border-border-soft bg-surface-soft p-0.5">
                    {(["id", "en"] as const).map((code) => (
                      <button
                        key={code}
                        type="button"
                        onClick={() => setLocale(code)}
                        className={cn(
                          "rounded-full px-3 py-1 text-[11px] font-semibold transition-all cursor-pointer",
                          locale === code
                            ? "bg-ink text-white"
                            : "text-ink-muted hover:text-ink"
                        )}
                      >
                        {code === "id" ? "ID Formal" : "EN Formal"}
                      </button>
                    ))}
                  </div>
                </div>

                {/* Fields */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <div className="space-y-1">
                    <label className="text-[11px] font-semibold text-ink-muted">
                      Nama Perusahaan
                    </label>
                    <input
                      required
                      value={company}
                      onChange={(e) => setCompany(e.target.value)}
                      placeholder="Studio Kreatif Sukabumi"
                      className="h-10 w-full rounded-xl border border-border-soft bg-surface-soft px-3 text-xs text-ink focus:outline-none focus:bg-white focus:ring-2 focus:ring-brand-orange/25"
                    />
                  </div>
                  <div className="space-y-1">
                    <label className="text-[11px] font-semibold text-ink-muted">
                      Posisi
                    </label>
                    <input
                      required
                      value={role}
                      onChange={(e) => setRole(e.target.value)}
                      placeholder="UI/UX Designer"
                      className="h-10 w-full rounded-xl border border-border-soft bg-surface-soft px-3 text-xs text-ink focus:outline-none focus:bg-white focus:ring-2 focus:ring-brand-orange/25"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <div className="space-y-1">
                    <label className="text-[11px] font-semibold text-ink-muted">
                      Email HRD
                    </label>
                    <input
                      required
                      type="email"
                      value={to}
                      onChange={(e) => setTo(e.target.value)}
                      placeholder="hr@perusahaan.co.id"
                      className="h-10 w-full rounded-xl border border-border-soft bg-surface-soft px-3 text-xs text-ink focus:outline-none focus:bg-white focus:ring-2 focus:ring-brand-orange/25"
                    />
                  </div>
                  <div className="space-y-1">
                    <label className="text-[11px] font-semibold text-ink-muted">
                      Nama HR (Opsional)
                    </label>
                    <input
                      value={hrName}
                      onChange={(e) => setHrName(e.target.value)}
                      placeholder="Ibu Rina"
                      className="h-10 w-full rounded-xl border border-border-soft bg-surface-soft px-3 text-xs text-ink focus:outline-none focus:bg-white focus:ring-2 focus:ring-brand-orange/25"
                    />
                  </div>
                </div>

                {/* CV ATS Attachment Pill */}
                <div className="flex items-center justify-between rounded-xl border border-brand-orange/25 bg-brand-orange-soft px-4 py-2.5">
                  <div className="flex items-center gap-2.5">
                    <Paperclip className="h-4 w-4 text-brand-orange" />
                    <div>
                      <p className="text-[10px] font-bold uppercase tracking-wide text-brand-orange">
                        Lampiran CV ATS Otomatis
                      </p>
                      <p className="text-xs font-semibold text-ink">{cvFileName}</p>
                    </div>
                  </div>
                  <a
                    href={`/cv/${cvFileName}`}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-1 rounded-lg bg-white border border-brand-orange/25 px-2.5 py-1 text-[10.5px] font-semibold text-brand-orange hover:bg-brand-orange hover:text-white transition-colors"
                  >
                    Buka PDF
                    <ExternalLink className="h-3 w-3" />
                  </a>
                </div>

                {/* Case Study Selection */}
                <div className="space-y-2">
                  <label className="text-[11px] font-semibold text-ink-muted">
                    Highlight Studi Kasus di Email
                  </label>
                  <div className="flex flex-wrap gap-1.5">
                    {projectsData.slice(0, 5).map((p) => {
                      const picked = selectedSlugs.includes(p.slug);
                      return (
                        <button
                          key={p.slug}
                          type="button"
                          onClick={() => toggleSlug(p.slug)}
                          className={cn(
                            "inline-flex items-center gap-1.5 rounded-full border px-3 py-1 text-[11px] font-medium transition-colors cursor-pointer",
                            picked
                              ? "border-ink bg-ink text-white"
                              : "border-border-soft bg-white text-ink-muted hover:text-ink"
                          )}
                        >
                          {picked && <Check className="h-3 w-3" />}
                          {p.title[locale]}
                        </button>
                      );
                    })}
                  </div>
                </div>

                {/* Optional Banner Preview */}
                <div className="rounded-xl border border-border-soft bg-surface-soft/70 p-3 space-y-2">
                  <button
                    type="button"
                    onClick={() => setShowBannerPreview((v) => !v)}
                    className="flex items-center gap-1.5 text-[11px] font-semibold text-ink-muted hover:text-ink cursor-pointer"
                  >
                    <Eye className="h-3.5 w-3.5 text-brand-orange" />
                    {showBannerPreview
                      ? "Sembunyikan Preview Banner Email"
                      : "Lihat Preview Banner Email (600×200)"}
                  </button>
                  {showBannerPreview && (
                    <div className="rounded-xl border border-border-soft bg-white p-4 flex items-center justify-between gap-4">
                      <div>
                        <span className="inline-block rounded-full bg-brand-orange-soft px-2 py-0.5 text-[9px] font-bold uppercase text-brand-orange">
                          ●{" "}
                          {locale === "id"
                            ? "Lamaran Kerja • CV & Portofolio"
                            : "Job Application • CV & Portfolio"}
                        </span>
                        <p className="mt-1.5 text-base font-bold text-ink">
                          Adi Rizki Kurniawan
                        </p>
                        <p className="text-[11px] text-ink-muted">
                          UI/UX Designer • Design System &amp; Front-End Ready
                        </p>
                      </div>
                      <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-ink text-sm font-bold text-white">
                        AR
                      </div>
                    </div>
                  )}
                </div>

                {/* Optional custom message */}
                <div className="space-y-1">
                  <label className="text-[11px] font-semibold text-ink-muted">
                    Catatan Tambahan (Opsional — kosongkan untuk template otomatis)
                  </label>
                  <textarea
                    rows={3}
                    value={customMessage}
                    onChange={(e) => setCustomMessage(e.target.value)}
                    placeholder={
                      locale === "id"
                        ? "Tulis kalimat personal untuk HRD jika diperlukan..."
                        : "Write an optional personalized note for the hiring team..."
                    }
                    className="w-full rounded-xl border border-border-soft bg-surface-soft p-3 text-xs text-ink focus:outline-none focus:bg-white focus:ring-2 focus:ring-brand-orange/25 resize-none"
                  />
                </div>

                {status === "error" && (
                  <p className="text-xs font-medium text-red-600">{feedback}</p>
                )}

                <div className="flex flex-wrap items-center justify-between gap-3 pt-2 border-t border-border-soft">
                  <span className="text-[11px] text-ink-subtle">
                    Status lamaran otomatis menjadi <strong>Applied</strong>
                  </span>
                  <div className="flex items-center gap-2">
                    <button
                      type="button"
                      onClick={onClose}
                      className="rounded-full border border-border-soft px-4 py-2 text-xs font-semibold text-ink-muted hover:text-ink cursor-pointer"
                    >
                      Batal
                    </button>
                    <button
                      type="submit"
                      disabled={status === "sending"}
                      className="inline-flex items-center gap-2 rounded-full bg-brand-orange px-5 py-2 text-xs font-semibold text-white hover:bg-[#e84f18] disabled:opacity-60 cursor-pointer"
                    >
                      <Send className="h-3.5 w-3.5" />
                      {status === "sending" ? "Mengirim..." : "Kirim Email Sekarang"}
                    </button>
                  </div>
                </div>
              </form>
            )}
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
