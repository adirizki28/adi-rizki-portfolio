"use client";

import { useState } from "react";
import { Mail, Server, ShieldCheck, CheckCircle2, Eye } from "lucide-react";
import { AdminShell } from "@/components/admin/admin-shell";
import { ToastBanner, type ToastMessage } from "@/components/admin/toast-banner";

export default function AdminSettingsPage() {
  const [senderName, setSenderName] = useState("Adi Rizki Kurniawan");
  const [senderEmail, setSenderEmail] = useState("halo@domainlu.com");
  const [replyTo, setReplyTo] = useState("emailgmailkamu@gmail.com");
  const [previewLang, setPreviewLang] = useState<"id" | "en">("id");
  const [toast, setToast] = useState<ToastMessage | null>(null);

  function handleSave(e: React.FormEvent) {
    e.preventDefault();
    setToast({
      id: Date.now(),
      text: "Preferensi pengirim disimpan. Pastikan RESEND_API_KEY diisi di .env.local.",
    });
  }

  return (
    <AdminShell>
      <div className="max-w-4xl space-y-6">
        <div className="border-b border-border-soft pb-4">
          <h1 className="text-xl font-bold text-ink">
            Pengaturan Email Resend &amp; Profil Admin
          </h1>
          <p className="text-xs text-ink-subtle">
            Kirim lamaran CV ATS &amp; portofolio gratis (3.000 email/bulan) pakai domain aktif lu lewat Resend.
          </p>
        </div>

        <form onSubmit={handleSave} className="grid grid-cols-1 md:grid-cols-2 gap-5">
          <div className="rounded-xl border border-border-soft bg-white p-5 space-y-4">
            <div className="flex items-center gap-2.5 text-sm font-bold text-ink">
              <Server className="h-4 w-4 text-brand-orange" />
              Konfigurasi Resend
            </div>
            <div className="space-y-3 text-xs text-ink-muted">
              <div className="rounded-lg bg-surface-soft p-3 space-y-1.5">
                <p className="font-semibold text-ink">Variabel wajib di .env.local:</p>
                <p><code className="text-brand-orange">RESEND_API_KEY</code>=re_...</p>
                <p><code className="text-brand-orange">RESEND_FROM_EMAIL</code>=&quot;{senderName} &lt;{senderEmail}&gt;&quot;</p>
                <p><code className="text-brand-orange">RESEND_REPLY_TO</code>={replyTo}</p>
              </div>
              <p>
                Tambahkan DNS record dari <strong>resend.com</strong> ke{" "}
                <strong>Hostinger hPanel → DNS Zone</strong> agar domain terverifikasi &amp; aman dari spam.
              </p>
            </div>
          </div>

          <div className="rounded-xl border border-border-soft bg-white p-5 space-y-4">
            <div className="flex items-center gap-2.5 text-sm font-bold text-ink">
              <Mail className="h-4 w-4 text-brand-orange" />
              Identitas Pengirim &amp; Reply-To
            </div>
            <div className="space-y-3">
              <div className="space-y-1">
                <label className="text-[11px] font-semibold text-ink-muted">Nama Pengirim</label>
                <input
                  value={senderName}
                  onChange={(e) => setSenderName(e.target.value)}
                  className="h-10 w-full rounded-lg border border-border-soft bg-surface-soft px-3 text-xs text-ink"
                />
              </div>
              <div className="space-y-1">
                <label className="text-[11px] font-semibold text-ink-muted">Email Domain (Resend Verified)</label>
                <input
                  type="email"
                  value={senderEmail}
                  onChange={(e) => setSenderEmail(e.target.value)}
                  className="h-10 w-full rounded-lg border border-border-soft bg-surface-soft px-3 text-xs text-ink"
                />
              </div>
              <div className="space-y-1">
                <label className="text-[11px] font-semibold text-ink-muted">Reply-To (Balasan HRD masuk ke sini)</label>
                <input
                  type="email"
                  value={replyTo}
                  onChange={(e) => setReplyTo(e.target.value)}
                  className="h-10 w-full rounded-lg border border-border-soft bg-surface-soft px-3 text-xs text-ink"
                />
              </div>
              <button
                type="submit"
                className="inline-flex items-center gap-2 rounded-lg bg-ink px-4 py-2 text-xs font-semibold text-white hover:opacity-90 cursor-pointer"
              >
                <CheckCircle2 className="h-3.5 w-3.5" />
                Simpan Pengaturan
              </button>
            </div>
          </div>
        </form>

        {/* Live Banner Email Preview */}
        <div className="rounded-xl border border-border-soft bg-white p-5 space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div className="flex items-center gap-2 text-sm font-bold text-ink">
              <Eye className="h-4 w-4 text-brand-orange" />
              Preview Banner Email Lamaran (600×200)
            </div>
            <div className="inline-flex rounded-lg border border-border-soft bg-surface-soft p-0.5 text-[11px]">
              {(["id", "en"] as const).map((code) => (
                <button
                  key={code}
                  type="button"
                  onClick={() => setPreviewLang(code)}
                  className={`rounded-md px-3 py-1 font-semibold uppercase cursor-pointer ${
                    previewLang === code ? "bg-white text-ink shadow-2xs" : "text-ink-subtle"
                  }`}
                >
                  {code}
                </button>
              ))}
            </div>
          </div>

          <div className="mx-auto max-w-[600px] rounded-xl border border-border-soft bg-surface-soft p-7 flex items-center justify-between gap-6">
            <div className="space-y-1.5">
              <span className="inline-block rounded-full border border-brand-orange/25 bg-brand-orange-soft px-2.5 py-0.5 text-[9.5px] font-bold uppercase tracking-wide text-brand-orange">
                ●{" "}
                {previewLang === "id"
                  ? "Lamaran Kerja • CV & Portofolio"
                  : "Job Application • CV & Portfolio"}
              </span>
              <p className="text-xl font-bold text-ink">{senderName}</p>
              <p className="text-xs text-ink-muted">
                {previewLang === "id"
                  ? "UI/UX Designer • Design System & Front-End Ready"
                  : "UI/UX Designer • Design Systems & Front-End Aware"}
              </p>
            </div>
            <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-xl bg-ink text-lg font-bold text-white">
              AR
            </div>
          </div>

          <div className="flex items-center gap-2 text-xs text-ink-muted">
            <ShieldCheck className="h-4 w-4 text-[#1E8458]" />
            Keamanan: <code className="font-semibold text-ink">RESEND_API_KEY</code> hanya dipakai di server API Next.js, tidak pernah terekspos ke browser.
          </div>
        </div>
      </div>

      <ToastBanner toast={toast} onClose={() => setToast(null)} />
    </AdminShell>
  );
}
