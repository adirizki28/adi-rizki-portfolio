"use client";

import { useState } from "react";
import { Mail, FileDown, CheckCircle2, X } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { useLanguage } from "./language-provider";
import { Button } from "./ui/button";
import { EASE_HUMANIST } from "./motion-primitives";

export function Footer() {
  const { locale } = useLanguage();
  const [showForm, setShowForm] = useState(false);
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");
  const [status, setStatus] = useState<"idle" | "sending" | "sent" | "error">("idle");
  const [feedback, setFeedback] = useState("");

  const cvFileName = locale === "en" ? "CV_ATS_EN.pdf" : "CV_ATS_ID.pdf";
  const cvHref = `/cv/${cvFileName}`;

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setStatus("sending");
    setFeedback("");
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name, email, message }),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || "Failed to send");
      setStatus("sent");
      setFeedback(
        data.savedToSupabase
          ? locale === "id"
            ? "Pesan berhasil dikirim dan tersimpan di database."
            : "Message sent and saved to the database."
          : locale === "id"
            ? "Pesan gagal disimpan karena Supabase belum terkonfigurasi."
            : "Message could not be saved because Supabase is not configured."
      );
      setName("");
      setEmail("");
      setMessage("");
    } catch {
      setStatus("error");
      setFeedback(
        locale === "id"
          ? "Gagal mengirim pesan. Pastikan semua kolom terisi dengan benar."
          : "Failed to send message. Please check all fields."
      );
    }
  }

  return (
    <footer
      id="kontak"
      className="snap-section w-full bg-surface-soft pt-16 md:pt-20 pb-10"
    >
      <div className="mx-auto max-w-[1200px] px-5 md:px-8">
        <motion.h2
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: "some" }}
          transition={{ duration: 0.55, ease: EASE_HUMANIST }}
          className="text-center text-4xl sm:text-5xl md:text-[56px] font-bold tracking-tight text-ink mb-10 md:mb-12"
        >
          {locale === "id" ? "Kontak Saya" : "Contact Me"}
        </motion.h2>

        <div className="flex flex-col md:flex-row items-center justify-between gap-6 pb-8 border-b border-border-soft">
          <div className="text-center md:text-left space-y-1">
            <p className="text-sm text-ink-muted">
              {locale === "id"
                ? "Siap berdiskusi untuk posisi UI/UX Designer maupun kolaborasi proyek."
                : "Open to UI/UX Designer roles, project collaborations, and remote work."}
            </p>
            <p className="text-[13px] font-medium text-ink-subtle">
              Sukabumi, Indonesia •{" "}
              <a
                href="mailto:adirizkikurniawan@email.com"
                className="underline decoration-border-soft underline-offset-4 hover:text-ink transition-colors"
              >
                adirizkikurniawan@email.com
              </a>
            </p>
          </div>

          <div className="flex flex-wrap items-center justify-center gap-3">
            <a href={cvHref} download={cvFileName}>
              <Button variant="outline" size="default" className="hover:-translate-y-0.5">
                <FileDown className="h-4 w-4" />
                {locale === "id" ? "Unduh CV (PDF)" : "Download CV (PDF)"}
              </Button>
            </a>
            <Button
              onClick={() => {
                setShowForm((v) => !v);
                if (status === "sent") setStatus("idle");
              }}
              size="default"
              className="hover:-translate-y-0.5"
            >
              <Mail className="h-4 w-4" />
              {locale === "id" ? "Kirim Pesan" : "Send Message"}
            </Button>
          </div>
        </div>

        <AnimatePresence>
          {showForm && (
            <motion.div
              initial={{ opacity: 0, y: -10, scale: 0.98 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: -10, scale: 0.98 }}
              transition={{ duration: 0.28, ease: EASE_HUMANIST }}
              className="mt-8 rounded-[20px] border border-border-soft bg-white p-6 md:p-8 max-w-2xl mx-auto shadow-sm"
            >
              <div className="flex items-center justify-between mb-5">
                <h3 className="text-lg font-bold text-ink">
                  {locale === "id" ? "Kirim Pesan Singkat" : "Send a Quick Message"}
                </h3>
                <button
                  type="button"
                  onClick={() => setShowForm(false)}
                  className="h-8 w-8 rounded-full border border-border-soft inline-flex items-center justify-center text-ink-muted hover:text-ink hover:bg-surface-soft transition-colors cursor-pointer"
                  aria-label="Close form"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>

              <AnimatePresence mode="wait">
                {status === "sent" ? (
                  <motion.div
                    key="sent"
                    initial={{ opacity: 0, scale: 0.96 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ duration: 0.25, ease: EASE_HUMANIST }}
                    className="flex items-center gap-3 rounded-2xl bg-brand-orange-soft/60 border border-brand-orange/20 p-4 text-sm text-ink"
                  >
                    <CheckCircle2 className="h-5 w-5 text-brand-orange shrink-0" />
                    <span>{feedback}</span>
                  </motion.div>
                ) : (
                  <motion.form
                    key="form"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    onSubmit={handleSubmit}
                    className="space-y-4"
                  >
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <input
                        required
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                        placeholder={locale === "id" ? "Nama Anda" : "Your Name"}
                        className="h-11 rounded-xl border border-border-soft bg-surface-soft/50 px-4 text-sm text-ink placeholder:text-ink-subtle transition-all focus:outline-none focus:bg-white focus:ring-2 focus:ring-brand-orange/30"
                      />
                      <input
                        required
                        type="email"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        placeholder="Email"
                        className="h-11 rounded-xl border border-border-soft bg-surface-soft/50 px-4 text-sm text-ink placeholder:text-ink-subtle transition-all focus:outline-none focus:bg-white focus:ring-2 focus:ring-brand-orange/30"
                      />
                    </div>
                    <textarea
                      required
                      rows={4}
                      value={message}
                      onChange={(e) => setMessage(e.target.value)}
                      placeholder={
                        locale === "id"
                          ? "Tulis pesan, peluang kerja, atau kebutuhan proyek Anda..."
                          : "Write your message, role opportunity, or project inquiry..."
                      }
                      className="w-full rounded-xl border border-border-soft bg-surface-soft/50 p-4 text-sm text-ink placeholder:text-ink-subtle transition-all focus:outline-none focus:bg-white focus:ring-2 focus:ring-brand-orange/30 resize-none"
                    />
                    {status === "error" && (
                      <p className="text-xs font-medium text-red-600">{feedback}</p>
                    )}
                    <div className="flex justify-end">
                      <Button type="submit" disabled={status === "sending"}>
                        {status === "sending"
                          ? locale === "id"
                            ? "Mengirim..."
                            : "Sending..."
                          : locale === "id"
                            ? "Kirim Sekarang"
                            : "Send Now"}
                      </Button>
                    </div>
                  </motion.form>
                )}
              </AnimatePresence>
            </motion.div>
          )}
        </AnimatePresence>

        <div className="mt-8 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-ink-subtle">
          <p>© 2027 Adi Rizki Kurniawan — UI/UX &amp; Visual Branding</p>
          <p className="font-medium text-ink-muted">
            LinkedIn • Instagram • {locale.toUpperCase()}
          </p>
        </div>
      </div>
    </footer>
  );
}
