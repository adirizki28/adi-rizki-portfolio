"use client";

import { useState } from "react";
import { Send, Plus, CheckCircle2, Trash2, MailOpen } from "lucide-react";
import { AdminShell } from "@/components/admin/admin-shell";
import { EmailComposerModal } from "@/components/admin/email-composer-modal";
import { ToastBanner, type ToastMessage } from "@/components/admin/toast-banner";
import {
  initialInbox,
  type InboxMessage,
  type JobApplication,
} from "@/data/admin-seed";
import { cn } from "@/lib/utils";

const STORAGE_KEY = "adi_admin_applications_v1";

export default function AdminInboxPage() {
  const [messages, setMessages] = useState<InboxMessage[]>(initialInbox);
  const [filter, setFilter] = useState<"all" | "unread" | "read">("all");
  const [selectedId, setSelectedId] = useState<string>(initialInbox[0].id);
  const [search, setSearch] = useState("");
  const [composerOpen, setComposerOpen] = useState(false);
  const [toast, setToast] = useState<ToastMessage | null>(null);

  function notify(text: string) {
    setToast({ id: Date.now(), text });
  }

  const filtered = messages.filter((m) => {
    const matchSearch = `${m.name} ${m.subject} ${m.email}`
      .toLowerCase()
      .includes(search.toLowerCase());
    const matchRead =
      filter === "all" || (filter === "unread" ? !m.isRead : m.isRead);
    return matchSearch && matchRead;
  });

  const selected =
    filtered.find((m) => m.id === selectedId) || filtered[0] || null;

  function toggleRead(id: string, isRead: boolean) {
    setMessages((prev) =>
      prev.map((m) => (m.id === id ? { ...m, isRead } : m))
    );
  }

  function deleteMessage(id: string) {
    setMessages((prev) => prev.filter((m) => m.id !== id));
    notify("Pesan dihapus dari inbox.");
  }

  function addSenderToApplications(msg: InboxMessage) {
    try {
      const existingRaw = localStorage.getItem(STORAGE_KEY);
      const existing: JobApplication[] = existingRaw ? JSON.parse(existingRaw) : [];
      const newApp: JobApplication = {
        id: `app-${Date.now()}`,
        company: msg.name,
        role: msg.subject,
        workType: "On-site",
        location: "Sukabumi",
        hrName: msg.name.split(" ")[0],
        hrEmail: msg.email,
        status: "saved",
        cvVersion: "id",
        highlightedSlugs: ["bms-wifi-connect", "keysha-kebaya"],
        note: "Ditambahkan dari Inbox Portfolio",
        progress: 50,
        appliedAt: null,
        tags: ["#from-inbox", "#CV_ATS_ID"],
        msgCount: 1,
        attachCount: 2,
      };
      localStorage.setItem(STORAGE_KEY, JSON.stringify([newApp, ...existing]));
      notify(`"${msg.name}" berhasil ditambahkan ke Tracker Lamaran.`);
    } catch {
      notify("Gagal menyimpan ke penyimpanan lokal.");
    }
  }

  return (
    <AdminShell searchQuery={search} onSearchChange={setSearch}>
      <div className="space-y-5">
        <div className="flex flex-wrap items-center justify-between gap-4 border-b border-border-soft pb-4">
          <div>
            <h1 className="text-xl font-bold text-ink">Inbox Pesan Portfolio</h1>
            <p className="text-xs text-ink-subtle">
              Pesan masuk dari form footer website publik (tabel contact_messages Supabase).
            </p>
          </div>
          <div className="flex items-center gap-1.5">
            {(
              [
                ["all", `Semua (${messages.length})`],
                ["unread", `Belum Dibaca (${messages.filter((m) => !m.isRead).length})`],
                ["read", "Sudah Dibaca"],
              ] as const
            ).map(([val, lbl]) => (
              <button
                key={val}
                type="button"
                onClick={() => setFilter(val)}
                className={cn(
                  "rounded-full border px-3 py-1 text-xs font-semibold cursor-pointer",
                  filter === val
                    ? "border-ink bg-ink text-white"
                    : "border-border-soft bg-white text-ink-muted hover:text-ink"
                )}
              >
                {lbl}
              </button>
            ))}
          </div>
        </div>

        {filtered.length === 0 ? (
          <div className="rounded-xl border border-dashed border-border-soft bg-surface-soft/50 py-16 text-center text-sm text-ink-muted">
            Tidak ada pesan di kategori ini.
          </div>
        ) : (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-start">
            {/* Left List */}
            <div className="lg:col-span-5 rounded-xl border border-border-soft bg-white divide-y divide-border-soft/70 overflow-hidden">
              {filtered.map((msg) => {
                const active = msg.id === selected?.id;
                return (
                  <button
                    key={msg.id}
                    type="button"
                    onClick={() => {
                      setSelectedId(msg.id);
                      toggleRead(msg.id, true);
                    }}
                    className={cn(
                      "w-full text-left px-5 py-4 transition-colors cursor-pointer space-y-1",
                      active ? "bg-brand-orange-soft/60" : "hover:bg-surface-soft/60"
                    )}
                  >
                    <div className="flex items-center justify-between gap-2">
                      <span className="flex items-center gap-2 text-[13px] text-ink truncate">
                        {!msg.isRead && (
                          <span className="h-2 w-2 shrink-0 rounded-full bg-brand-orange" />
                        )}
                        <strong className={msg.isRead ? "font-medium" : "font-bold"}>
                          {msg.name}
                        </strong>
                      </span>
                      <span className="shrink-0 text-[10px] text-ink-subtle">
                        {msg.timeLabel}
                      </span>
                    </div>
                    <p className="truncate text-xs text-ink-muted">{msg.subject}</p>
                  </button>
                );
              })}
            </div>

            {/* Right Reader */}
            {selected && (
              <div className="lg:col-span-7 rounded-xl border border-border-soft bg-white p-6 space-y-5">
                <div className="flex flex-wrap items-start justify-between gap-3 pb-4 border-b border-border-soft">
                  <div>
                    <h2 className="text-lg font-bold text-ink">{selected.subject}</h2>
                    <p className="text-xs text-ink-subtle mt-1">
                      Dari: {selected.name} • {selected.email}
                    </p>
                  </div>
                  <div className="flex items-center gap-2">
                    <button
                      type="button"
                      onClick={() => toggleRead(selected.id, !selected.isRead)}
                      className="inline-flex items-center gap-1.5 rounded-lg border border-border-soft bg-surface-soft px-3 py-1.5 text-[11px] font-medium text-ink-muted hover:text-ink cursor-pointer"
                    >
                      {selected.isRead ? (
                        <>
                          <MailOpen className="h-3.5 w-3.5" />
                          Tandai Belum Dibaca
                        </>
                      ) : (
                        <>
                          <CheckCircle2 className="h-3.5 w-3.5 text-[#1E8458]" />
                          Tandai Dibaca
                        </>
                      )}
                    </button>
                    <button
                      type="button"
                      onClick={() => deleteMessage(selected.id)}
                      className="inline-flex h-8 w-8 items-center justify-center rounded-lg border border-border-soft text-ink-subtle hover:bg-red-50 hover:text-red-600 cursor-pointer"
                      aria-label="Delete message"
                    >
                      <Trash2 className="h-3.5 w-3.5" />
                    </button>
                  </div>
                </div>

                <div className="whitespace-pre-line text-sm leading-[1.7] text-ink-muted">
                  {selected.message}
                </div>

                <div className="flex flex-wrap items-center gap-2.5 pt-2">
                  <button
                    type="button"
                    onClick={() => setComposerOpen(true)}
                    className="inline-flex items-center gap-2 rounded-lg bg-ink px-4 py-2 text-xs font-semibold text-white hover:opacity-90 cursor-pointer"
                  >
                    <Send className="h-3.5 w-3.5" />
                    Balas via Email (Resend)
                  </button>
                  <button
                    type="button"
                    onClick={() => addSenderToApplications(selected)}
                    className="inline-flex items-center gap-1.5 rounded-lg border border-border-soft px-4 py-2 text-xs font-semibold text-ink hover:bg-surface-soft cursor-pointer"
                  >
                    <Plus className="h-3.5 w-3.5" />
                    Tambah ke Lamaran
                  </button>
                </div>
              </div>
            )}
          </div>
        )}
      </div>

      <EmailComposerModal
        open={composerOpen}
        onClose={() => setComposerOpen(false)}
        initialApp={
          selected
            ? {
                id: selected.id,
                company: selected.name,
                role: "UI/UX Designer",
                workType: "On-site",
                location: "Sukabumi",
                hrName: selected.name.split(" ")[0],
                hrEmail: selected.email,
                status: "saved",
                cvVersion: "id",
                highlightedSlugs: ["bms-wifi-connect", "keysha-kebaya"],
                note: "",
                progress: 50,
                appliedAt: null,
                tags: [],
                msgCount: 1,
                attachCount: 2,
              }
            : null
        }
        onSent={() => notify("Balasan email diproses via SMTP Hostinger.")}
      />

      <ToastBanner toast={toast} onClose={() => setToast(null)} />
    </AdminShell>
  );
}
