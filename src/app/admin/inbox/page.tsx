"use client";

import { useState } from "react";
import { Send, Plus, CheckCircle2 } from "lucide-react";
import { AdminShell } from "@/components/admin/admin-shell";
import { EmailComposerModal } from "@/components/admin/email-composer-modal";
import { initialInbox, type InboxMessage } from "@/data/admin-seed";
import { cn } from "@/lib/utils";

export default function AdminInboxPage() {
  const [messages, setMessages] = useState<InboxMessage[]>(initialInbox);
  const [selectedId, setSelectedId] = useState<string>(initialInbox[0].id);
  const [search, setSearch] = useState("");
  const [composerOpen, setComposerOpen] = useState(false);

  const selected =
    messages.find((m) => m.id === selectedId) || messages[0];

  const filtered = messages.filter((m) =>
    `${m.name} ${m.subject} ${m.email}`
      .toLowerCase()
      .includes(search.toLowerCase())
  );

  function markRead(id: string) {
    setMessages((prev) =>
      prev.map((m) => (m.id === id ? { ...m, isRead: true } : m))
    );
  }

  return (
    <AdminShell searchQuery={search} onSearchChange={setSearch}>
      <div className="space-y-5">
        <div>
          <h1 className="text-xl md:text-2xl font-bold text-ink">
            Inbox Pesan Portfolio
          </h1>
          <p className="text-xs md:text-[13px] text-ink-muted">
            Pesan masuk langsung dari form footer website publik (tabel contact_messages Supabase).
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-start">
          {/* Left Message List */}
          <div className="lg:col-span-5 rounded-2xl border border-border-soft bg-white divide-y divide-border-soft/70 overflow-hidden">
            {filtered.map((msg) => {
              const active = msg.id === selected?.id;
              return (
                <button
                  key={msg.id}
                  type="button"
                  onClick={() => {
                    setSelectedId(msg.id);
                    markRead(msg.id);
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
            <div className="lg:col-span-7 rounded-2xl border border-border-soft bg-white p-6 md:p-7 space-y-5">
              <div className="flex flex-wrap items-start justify-between gap-3 pb-4 border-b border-border-soft">
                <div>
                  <h2 className="text-lg md:text-xl font-bold text-ink">
                    {selected.subject}
                  </h2>
                  <p className="text-xs text-ink-subtle mt-1">
                    Dari: {selected.name} • {selected.email}
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => markRead(selected.id)}
                  className="inline-flex items-center gap-1.5 rounded-full border border-border-soft bg-surface-soft px-3 py-1.5 text-[11px] font-medium text-ink-muted hover:text-ink cursor-pointer"
                >
                  <CheckCircle2 className="h-3.5 w-3.5 text-[#1E8458]" />
                  {selected.isRead ? "Sudah Dibaca" : "Tandai Dibaca"}
                </button>
              </div>

              <div className="whitespace-pre-line text-sm leading-[1.7] text-ink-muted">
                {selected.message}
              </div>

              <div className="flex flex-wrap items-center gap-2.5 pt-2">
                <button
                  type="button"
                  onClick={() => setComposerOpen(true)}
                  className="inline-flex items-center gap-2 rounded-full bg-ink px-5 py-2.5 text-xs font-semibold text-white hover:opacity-90 cursor-pointer"
                >
                  <Send className="h-3.5 w-3.5" />
                  Balas via Email (SMTP)
                </button>
                <button
                  type="button"
                  onClick={() => setComposerOpen(true)}
                  className="inline-flex items-center gap-1.5 rounded-full border border-border-soft px-4 py-2.5 text-xs font-semibold text-ink hover:bg-surface-soft cursor-pointer"
                >
                  <Plus className="h-3.5 w-3.5" />
                  Tambah ke Lamaran
                </button>
              </div>
            </div>
          )}
        </div>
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
      />
    </AdminShell>
  );
}
