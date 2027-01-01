"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { Mail, Lock, ArrowLeft } from "lucide-react";
import { createClient, isSupabaseConfigured } from "@/lib/supabase/client";

export default function AdminLoginPage() {
  const router = useRouter();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  async function handleLogin(e: React.FormEvent) {
    e.preventDefault();
    setLoading(true);
    setError("");

    const supabase = createClient();
    if (!supabase || !isSupabaseConfigured) {
      // Allow immediate UI inspection locally before live Supabase Auth is configured
      router.push("/admin");
      return;
    }

    const { error: authError } = await supabase.auth.signInWithPassword({
      email,
      password,
    });

    if (authError) {
      setError("Email atau password salah. Pastikan akun admin sudah terdaftar di Supabase Auth.");
      setLoading(false);
      return;
    }

    router.push("/admin");
  }

  return (
    <div className="flex min-h-screen items-center justify-center bg-surface-soft px-4 py-12">
      <div className="w-full max-w-[420px] rounded-3xl border border-border-soft bg-white p-8 sm:p-9 space-y-6">
        <div className="flex items-center justify-center gap-2.5">
          <span className="h-4 w-4 rounded-full bg-brand-orange" />
          <span className="text-base font-bold text-ink">Adi Rizki</span>
          <span className="rounded-full border border-brand-orange/25 bg-brand-orange-soft px-2 py-0.5 text-[9px] font-bold text-brand-orange">
            ADMIN
          </span>
        </div>

        <div className="text-center space-y-1">
          <h1 className="text-2xl font-bold text-ink">Masuk ke Dashboard</h1>
          <p className="text-xs text-ink-subtle">
            Akses privat khusus pemilik portofolio (Supabase Auth).
          </p>
        </div>

        <form onSubmit={handleLogin} className="space-y-4">
          <div className="space-y-1.5">
            <label className="text-[11px] font-semibold text-ink-muted">
              Email Admin
            </label>
            <div className="flex h-11 items-center gap-2.5 rounded-xl border border-border-soft bg-surface-soft px-3.5 focus-within:bg-white focus-within:ring-2 focus-within:ring-brand-orange/25">
              <Mail className="h-4 w-4 text-ink-subtle" />
              <input
                required
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="halo@domainlu.com"
                className="w-full bg-transparent text-xs text-ink placeholder:text-ink-subtle focus:outline-none"
              />
            </div>
          </div>

          <div className="space-y-1.5">
            <label className="text-[11px] font-semibold text-ink-muted">
              Password
            </label>
            <div className="flex h-11 items-center gap-2.5 rounded-xl border border-border-soft bg-surface-soft px-3.5 focus-within:bg-white focus-within:ring-2 focus-within:ring-brand-orange/25">
              <Lock className="h-4 w-4 text-ink-subtle" />
              <input
                required
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="••••••••••••"
                className="w-full bg-transparent text-xs text-ink placeholder:text-ink-subtle focus:outline-none"
              />
            </div>
          </div>

          {error && (
            <p className="rounded-xl bg-red-50 px-3 py-2 text-[11px] font-medium text-red-600">
              {error}
            </p>
          )}

          <button
            type="submit"
            disabled={loading}
            className="h-11 w-full rounded-xl bg-ink text-sm font-semibold text-white hover:opacity-90 disabled:opacity-60 cursor-pointer"
          >
            {loading ? "Memverifikasi..." : "Masuk"}
          </button>
        </form>

        <div className="text-center">
          <Link
            href="/"
            className="inline-flex items-center gap-1.5 text-xs font-medium text-ink-subtle hover:text-ink"
          >
            <ArrowLeft className="h-3.5 w-3.5" />
            Kembali ke Web Publik
          </Link>
        </div>
      </div>
    </div>
  );
}
