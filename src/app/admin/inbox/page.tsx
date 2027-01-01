"use client";

import { useState, useEffect, useCallback } from "react";
import Link from "next/link";
import { Send, Plus, CheckCircle2, Trash2, MailOpen, Loader2 } from "lucide-react";
import { AdminShell } from "@/components/admin/admin-shell";
import { EmailComposerModal } from "@/components/admin/email-composer-modal";
import { ToastBanner, type ToastMessage } from "@/components/admin/toast-banner";
import { createClient } from "@/lib/supabase/client";
import type { InboxMessage } from "@/data/admin-seed";
import { cn } from "@/lib/utils";

function formatTime(iso: string) {
  try {
    return new Date(iso).toLocaleString("id-ID", {
      day: "2-digit",
      month: "short",
      hour: "2-digit",
      minute: "2-digit",
    });
  } catch {
    return iso;
  }
}

export default function AdminInboxPage() {
  const [messages, setMessages] = useState<InboxMessage[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [filter, setFilter] = useState<"all" | "unread" | "read">("all");
  const [selectedId, setSelectedId] = useState<string | null>(null);
  const [search, setSearch] = useState("");
  const [composerOpen, setComposerOpen] = useState(false);
  const [toast, setToast] = useState<ToastMessage | null>(null);

  const notify = useCallback((text: string, type: "success" | "error" = "success") => {
    setToast({ id: Date.now(), text, type });
  }, []);

  const loadMessages = useCallback(async () => {
    setLoading(true);
    setError(null);
    const supabase = createClient();
    if (!supabase) {
      setError("Supabase belum dikonfigurasi di .env.local.");
      setLoading(false);
      return;
    }

    const { data, error: fetchError } = await supabase
      .from("contact_messages")
      .select("*")
      .order("created_at", { ascending: false });

    if (fetchError) {
      setError(
        fetchError.message.includes("permission") || fetchError.code === "42501"
          ? "Akses ditolak. Silakan login sebagai admin di /admin/login untuk melihat pesan."
          : `Gagal memuat inbox: ${fetchError.message}`
      );
      setMessages([]);
    } else {
      const mapped: InboxMessage[] = (data || []).map((row) => ({
        id: String(row.id),
        name: String(row.name || ""),
        email: String(row.email || ""),
        subject: "Pesan dari Website Portfolio",
        message: String(row.message || ""),
        createdAt: String(row.created_at || ""),
        isRead: Boolean(row.is_read),
      }));
      setMessages(mapped);
      if (mapped.length > 0 && !selectedId) setSelectedId(mapped[0].id);
    }
    setLoading(false);
  }, [selectedId]);

  useEffect(() => {
    loadMessages();
  }, [loadMessages]);

  const filtered = messages.filter((m) => {
    const matchSearch = `${m.name} ${m.email} ${m.message}`
      .toLowerCase()
      .includes(search.toLowerCase());
    const matchRead =
      filter === "all" || (filter === "unread" ? !m.isRead : m.isRead);
    return matchSearch && matchRead;
  });

  const selected =
    filtered.find((m) => m.id === selectedId) || filtered[0] || null;

  async function toggleRead(id: string, isRead: boolean) {
    const supabase = createClient();
    if (!supabase) return;
    const { error: err } = await supabase
      .from("contact_messages")
      .update({ is_read: isRead })
      .eq("id", id);
    if (err) return notify(`Gagal update status: ${err.message}`, "error");
    setMessages((prev) =>
      prev.map((m) => (m.id === id ? { ...m, isRead } : m))
    );
  }

  async function deleteMessage(id: string) {
    const supabase = createClient();
    if (!supabase) return;
    const { error: err } = await supabase
      .from("contact_messages")
      .delete()
      .eq("id", id);
    if (err) return notify(`Gagal menghapus: ${err.message}`, "error");
    setMessages((prev) => prev.filter((m) => m.id !== id));
    notify("Pesan dihapus dari Supabase.");
  }

  async function addSenderToApplications(msg: InboxMessage) {
    const supabase = createClient();
    if (!supabase) return;
    const { error: err } = await supabase.from("job_applications").insert([
      {
        company: msg.name,
        role: "UI/UX Designer",
        work_type: "On-site",
        location: "Sukabumi",
        hr_name: msg.name.split(" ")[0],
        hr_email: msg.email,
        status: "saved",
        cv_version: "id",
        highlighted_slugs: ["bms-wifi-connect", "keysha-kebaya"],
        note: "Ditambahkan dari Inbox Portfolio",
        progress: 50,
      },
    ]);
    if (err) return notify(`Gagal menambahkan: ${err.message}`, "error");
    notify(`"${msg.name}" berhasil ditambahkan ke Tracker Lamaran di Supabase.`);
  }

  return (
    <AdminShell searchQuery={search} onSearchChange={setSearch}>
      <div className="space-y-5">
        <div className="flex flex-wrap items-center justify-between gap-4 border-b border-border-soft pb-4">
          <div>
            <h1 className="text-xl font-bold text-ink">Inbox Pesan Portfolio</h1>
            <p className="text-xs text-ink-subtle">
              Data real dari tabel <code className="font-semibold">contact_messages</code> Supabase.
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

        {loading ? (
          <div className="flex items-center justify-center gap-2 py-20 text-xs font-medium text-ink-subtle">
            <Loader2 className="h-4 w-4 animate-spin text-brand-orange" />
            Memuat pesan dari Supabase...
          </div>
        ) : error ? (
          <div className="rounded-xl border border-red-200 bg-red-50/70 p-6 text-center space-y-3">
            <p className="text-sm font-semibold text-red-700">{error}</p>
            <Link
              href="/admin/login"
              className="inline-flex rounded-lg bg-ink px-4 py-2 text-xs font-semibold text-white"
            >
              Ke Halaman Login Admin
            </Link>
          </div>
        ) : filtered.length === 0 ? (
          <div className="rounded-xl border border-dashed border-border-soft bg-surface-soft/50 py-16 text-center text-sm text-ink-muted">
            Belum ada pesan masuk di Supabase.
          </div>
        ) : (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-start">
            <div className="lg:col-span-5 rounded-xl border border-border-soft bg-white divide-y divide-border-soft/70 overflow-hidden">
              {filtered.map((msg) => {
                const active = msg.id === selected?.id;
                return (
                  <button
                    key={msg.id}
                    type="button"
                    onClick={() => {
                      setSelectedId(msg.id);
                      if (!msg.isRead) toggleRead(msg.id, true);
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
                        {formatTime(msg.createdAt)}
                      </span>
                    </div>
                    <p className="truncate text-xs text-ink-muted">{msg.message}</p>
                  </button>
                );
              })}
            </div>

            {selected && (
              <div className="lg:col-span-7 rounded-xl border border-border-soft bg-white p-6 space-y-5">
                <div className="flex flex-wrap items-start justify-between gap-3 pb-4 border-b border-border-soft">
                  <div>
                    <h2 className="text-lg font-bold text-ink">{selected.name}</h2>
                    <p className="text-xs text-ink-subtle mt-1">
                      {selected.email} • {formatTime(selected.createdAt)}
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
                attachCount: 1,
              }
            : null
        }
        onSent={() => notify("Balasan email diproses via Resend.")}
      />

      <ToastBanner toast={toast} onClose={() => setToast(null)} />
    </AdminShell>
  );
}
