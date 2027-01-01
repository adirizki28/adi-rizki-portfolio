"use client";

import { Suspense, useEffect, useRef, useState } from "react";
import Link from "next/link";
import { usePathname, useSearchParams } from "next/navigation";
import {
  CheckCircle2,
  Layers,
  Mail,
  FileBadge,
  Settings,
  ExternalLink,
  Search,
  Bell,
  HelpCircle,
  PanelLeft,
  ChevronRight,
  Menu,
  X,
  LogOut,
} from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { createClient } from "@/lib/supabase/client";
import { cn } from "@/lib/utils";

function AdminShellInner({
  children,
  searchQuery = "",
  onSearchChange,
}: {
  children: React.ReactNode;
  searchQuery?: string;
  onSearchChange?: (q: string) => void;
}) {
  const pathname = usePathname();
  const searchParams = useSearchParams();
  const currentTab = searchParams.get("tab");

  const [mobileOpen, setMobileOpen] = useState(false);
  const [collapsed, setCollapsed] = useState(false);
  const [showNotif, setShowNotif] = useState(false);
  const [adminEmail, setAdminEmail] = useState<string>("");
  const [unreadCount, setUnreadCount] = useState(0);
  const [followUpCount, setFollowUpCount] = useState(0);
  const searchInputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    function onKeyDown(e: KeyboardEvent) {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        searchInputRef.current?.focus();
      }
    }
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, []);

  useEffect(() => {
    const supabase = createClient();
    if (!supabase) return;

    let mounted = true;
    (async () => {
      const { data: userData } = await supabase.auth.getUser();
      if (mounted && userData.user?.email) {
        setAdminEmail(userData.user.email);
      }

      const { count: unread } = await supabase
        .from("contact_messages")
        .select("id", { count: "exact", head: true })
        .eq("is_read", false);
      if (mounted && typeof unread === "number") {
        setUnreadCount(unread);
      }

      const sevenDaysAgo = new Date(
        Date.now() - 7 * 24 * 60 * 60 * 1000
      ).toISOString();
      const { count: due } = await supabase
        .from("job_applications")
        .select("id", { count: "exact", head: true })
        .eq("status", "applied")
        .lte("applied_at", sevenDaysAgo);
      if (mounted && typeof due === "number") {
        setFollowUpCount(due);
      }
    })();

    return () => {
      mounted = false;
    };
  }, [pathname]);

  async function handleLogout() {
    const supabase = createClient();
    if (supabase) await supabase.auth.signOut();
    window.location.href = "/admin/login";
  }

  const isPortfolioMainActive =
    pathname === "/admin/portfolio" && currentTab !== "cv";
  const isCvActive = pathname === "/admin/portfolio" && currentTab === "cv";
  const isInboxActive = pathname === "/admin/inbox";
  const isApplicationsActive = pathname === "/admin";
  const isSettingsActive = pathname === "/admin/settings";

  const hasAlerts = unreadCount > 0 || followUpCount > 0;

  const renderSidebar = (isMobile = false) => {
    const isCollapsed = !isMobile && collapsed;
    return (
      <div className="flex h-full flex-col bg-surface-soft">
        {/* Sticky Top Brand */}
        <div
          className={cn(
            "flex h-16 shrink-0 items-center border-b border-border-soft px-4",
            isCollapsed ? "justify-center" : "justify-between"
          )}
        >
          <Link href="/admin" className="flex items-center gap-2.5 min-w-0">
            <span className="h-4 w-4 shrink-0 rounded-full bg-brand-orange" />
            {!isCollapsed && (
              <>
                <span className="truncate text-[15px] font-bold tracking-tight text-ink">
                  Adi Rizki
                </span>
                <span className="shrink-0 rounded-full border border-brand-orange/25 bg-brand-orange-soft px-1.5 py-0.5 text-[9px] font-bold text-brand-orange">
                  ADMIN
                </span>
              </>
            )}
          </Link>

          {isMobile ? (
            <button
              type="button"
              onClick={() => setMobileOpen(false)}
              className="inline-flex h-7 w-7 items-center justify-center rounded-lg border border-border-soft bg-white text-ink-muted cursor-pointer"
              aria-label="Close menu"
            >
              <X className="h-4 w-4" />
            </button>
          ) : (
            !isCollapsed && (
              <button
                type="button"
                onClick={() => setCollapsed(true)}
                className="inline-flex h-7 w-7 items-center justify-center rounded-lg text-ink-subtle hover:bg-white hover:text-ink transition-colors cursor-pointer"
                aria-label="Collapse sidebar"
                title="Sembunyikan sidebar"
              >
                <PanelLeft className="h-4 w-4" />
              </button>
            )
          )}
        </div>

        {/* Scrollable Nav Area */}
        <nav className="flex-1 overflow-y-auto overflow-x-auto px-3 py-5 space-y-6">
          <div className="space-y-1">
            {!isCollapsed && (
              <p className="px-2.5 pb-1 text-[10px] font-bold tracking-wider text-ink-subtle uppercase">
                Main
              </p>
            )}
            <Link
              href="/admin"
              onClick={() => setMobileOpen(false)}
              title={isCollapsed ? "Lamaran" : undefined}
              className={cn(
                "flex items-center rounded-xl px-2.5 py-2 text-[13px] transition-colors whitespace-nowrap",
                isCollapsed ? "justify-center" : "justify-between",
                isApplicationsActive
                  ? "bg-white border border-border-soft font-semibold text-ink shadow-2xs"
                  : "text-ink-muted hover:bg-white/70 hover:text-ink font-medium"
              )}
            >
              <span className="flex items-center gap-2.5">
                <CheckCircle2
                  className={cn(
                    "h-4 w-4 shrink-0",
                    isApplicationsActive ? "text-brand-orange" : "text-ink-subtle"
                  )}
                />
                {!isCollapsed && "Lamaran"}
              </span>
            </Link>

            <Link
              href="/admin/portfolio"
              onClick={() => setMobileOpen(false)}
              title={isCollapsed ? "Portfolio CMS" : undefined}
              className={cn(
                "flex items-center rounded-xl px-2.5 py-2 text-[13px] transition-colors whitespace-nowrap",
                isCollapsed ? "justify-center" : "justify-between",
                isPortfolioMainActive
                  ? "bg-white border border-border-soft font-semibold text-ink shadow-2xs"
                  : "text-ink-muted hover:bg-white/70 hover:text-ink font-medium"
              )}
            >
              <span className="flex items-center gap-2.5">
                <Layers
                  className={cn(
                    "h-4 w-4 shrink-0",
                    isPortfolioMainActive ? "text-brand-orange" : "text-ink-subtle"
                  )}
                />
                {!isCollapsed && "Portfolio CMS"}
              </span>
            </Link>
          </div>

          <div className="space-y-1">
            {!isCollapsed && (
              <p className="px-2.5 pb-1 text-[10px] font-bold tracking-wider text-ink-subtle uppercase">
                Records
              </p>
            )}
            <Link
              href="/admin/inbox"
              onClick={() => setMobileOpen(false)}
              title={isCollapsed ? "Inbox Pesan" : undefined}
              className={cn(
                "flex items-center rounded-xl px-2.5 py-2 text-[13px] transition-colors whitespace-nowrap",
                isCollapsed ? "justify-center" : "justify-between",
                isInboxActive
                  ? "bg-white border border-border-soft font-semibold text-ink shadow-2xs"
                  : "text-ink-muted hover:bg-white/70 hover:text-ink font-medium"
              )}
            >
              <span className="flex items-center gap-2.5">
                <Mail
                  className={cn(
                    "h-4 w-4 shrink-0",
                    isInboxActive ? "text-brand-orange" : "text-ink-subtle"
                  )}
                />
                {!isCollapsed && "Inbox Pesan"}
              </span>
              {!isCollapsed && unreadCount > 0 && (
                <span className="rounded-full bg-brand-orange px-1.5 py-0.5 text-[9.5px] font-bold text-white">
                  {unreadCount}
                </span>
              )}
            </Link>

            <Link
              href="/admin/portfolio?tab=cv"
              onClick={() => setMobileOpen(false)}
              title={isCollapsed ? "File CV ATS" : undefined}
              className={cn(
                "flex items-center rounded-xl px-2.5 py-2 text-[13px] transition-colors whitespace-nowrap",
                isCollapsed ? "justify-center" : "justify-between",
                isCvActive
                  ? "bg-white border border-border-soft font-semibold text-ink shadow-2xs"
                  : "text-ink-muted hover:bg-white/70 hover:text-ink font-medium"
              )}
            >
              <span className="flex items-center gap-2.5">
                <FileBadge
                  className={cn(
                    "h-4 w-4 shrink-0",
                    isCvActive ? "text-brand-orange" : "text-ink-subtle"
                  )}
                />
                {!isCollapsed && "File CV ATS"}
              </span>
            </Link>
          </div>

          <div className="space-y-1 border-t border-border-soft pt-4">
            {!isCollapsed && (
              <p className="px-2.5 pb-1 text-[10px] font-bold tracking-wider text-ink-subtle uppercase">
                System
              </p>
            )}
            <Link
              href="/admin/settings"
              onClick={() => setMobileOpen(false)}
              title={isCollapsed ? "Pengaturan Email" : undefined}
              className={cn(
                "flex items-center gap-2.5 rounded-xl px-2.5 py-2 text-[13px] transition-colors whitespace-nowrap",
                isCollapsed && "justify-center",
                isSettingsActive
                  ? "bg-white border border-border-soft font-semibold text-ink"
                  : "text-ink-muted hover:bg-white/70 hover:text-ink font-medium"
              )}
            >
              <Settings
                className={cn(
                  "h-4 w-4 shrink-0",
                  isSettingsActive ? "text-brand-orange" : "text-ink-subtle"
                )}
              />
              {!isCollapsed && "Pengaturan Email"}
            </Link>
            <Link
              href="/"
              title={isCollapsed ? "Lihat Web Publik" : undefined}
              className={cn(
                "flex items-center gap-2.5 rounded-xl px-2.5 py-2 text-[13px] font-medium text-ink-muted hover:bg-white/70 hover:text-ink transition-colors whitespace-nowrap",
                isCollapsed && "justify-center"
              )}
            >
              <ExternalLink className="h-4 w-4 shrink-0 text-ink-subtle" />
              {!isCollapsed && "Lihat Web Publik"}
            </Link>
          </div>
        </nav>

        {/* Sticky Bottom Admin Info */}
        <div className="shrink-0 border-t border-border-soft bg-surface-soft p-3 space-y-2">
          <Link
            href="/admin/settings"
            className={cn(
              "flex items-center rounded-xl border border-border-soft bg-white p-2.5 transition-colors hover:border-[#d5d2ca]",
              isCollapsed ? "justify-center" : "justify-between gap-2"
            )}
          >
            <div className="flex items-center gap-2.5 min-w-0">
              <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-ink text-[10px] font-bold text-white">
                AR
              </span>
              {!isCollapsed && (
                <div className="min-w-0">
                  <p className="truncate text-xs font-bold text-ink">Adi Rizki</p>
                  <p className="truncate text-[10px] text-ink-subtle">
                    {adminEmail || "Belum login"}
                  </p>
                </div>
              )}
            </div>
            {!isCollapsed && (
              <ChevronRight className="h-3.5 w-3.5 shrink-0 text-ink-subtle" />
            )}
          </Link>

          <button
            type="button"
            onClick={handleLogout}
            title={isCollapsed ? "Keluar" : undefined}
            className={cn(
              "flex w-full items-center gap-2 rounded-lg px-2.5 py-1.5 text-xs font-medium text-ink-subtle hover:bg-white hover:text-ink transition-colors cursor-pointer",
              isCollapsed && "justify-center"
            )}
          >
            <LogOut className="h-3.5 w-3.5 shrink-0" />
            {!isCollapsed && "Keluar"}
          </button>
        </div>
      </div>
    );
  };

  return (
    <div className="flex min-h-screen w-full bg-white">
      <aside
        className={cn(
          "hidden lg:block sticky top-0 h-screen shrink-0 border-r border-border-soft bg-surface-soft transition-[width] duration-200",
          collapsed ? "w-[72px]" : "w-[244px]"
        )}
      >
        {renderSidebar(false)}
      </aside>

      <AnimatePresence>
        {mobileOpen && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setMobileOpen(false)}
              className="fixed inset-0 z-40 bg-ink/25 backdrop-blur-[1px] lg:hidden"
            />
            <motion.aside
              initial={{ x: -260 }}
              animate={{ x: 0 }}
              exit={{ x: -260 }}
              transition={{ duration: 0.2, ease: [0.16, 1, 0.3, 1] }}
              className="fixed inset-y-0 left-0 z-50 w-[256px] border-r border-border-soft bg-surface-soft lg:hidden"
            >
              {renderSidebar(true)}
            </motion.aside>
          </>
        )}
      </AnimatePresence>

      <div className="flex flex-1 flex-col min-w-0 bg-white">
        <header className="sticky top-0 z-30 flex h-16 shrink-0 items-center justify-between gap-4 border-b border-border-soft bg-white/95 backdrop-blur-sm px-4 sm:px-6 lg:px-8">
          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={() => setMobileOpen(true)}
              className="lg:hidden inline-flex h-9 w-9 items-center justify-center rounded-lg border border-border-soft text-ink cursor-pointer"
              aria-label="Open menu"
            >
              <Menu className="h-4 w-4" />
            </button>
            {collapsed && (
              <button
                type="button"
                onClick={() => setCollapsed(false)}
                className="hidden lg:inline-flex h-8 w-8 items-center justify-center rounded-lg border border-border-soft text-ink-muted hover:text-ink cursor-pointer"
                aria-label="Expand sidebar"
              >
                <PanelLeft className="h-4 w-4" />
              </button>
            )}
            <div className="hidden sm:block">
              <p className="text-[10px] font-medium text-ink-subtle leading-tight">
                Selamat datang,
              </p>
              <p className="text-[13px] font-bold text-ink leading-tight">
                Adi Rizki Kurniawan
              </p>
            </div>
          </div>

          <div className="flex flex-1 max-w-md items-center gap-2 rounded-lg border border-border-soft bg-surface-soft px-3 h-9 focus-within:bg-white focus-within:ring-2 focus-within:ring-brand-orange/20">
            <Search className="h-3.5 w-3.5 shrink-0 text-ink-subtle" />
            <input
              ref={searchInputRef}
              value={searchQuery}
              onChange={(e) => onSearchChange?.(e.target.value)}
              placeholder="Cari perusahaan, posisi, atau proyek..."
              className="w-full bg-transparent text-xs text-ink placeholder:text-ink-subtle focus:outline-none"
            />
            <span className="hidden sm:inline-block rounded border border-border-soft bg-white px-1.5 py-0.5 text-[10px] font-semibold text-ink-subtle">
              ⌘K
            </span>
          </div>

          <div className="relative flex items-center gap-2">
            <Link
              href="/admin/settings"
              className="hidden sm:inline-flex h-8 w-8 items-center justify-center rounded-lg border border-border-soft bg-surface-soft text-ink-muted hover:text-ink"
              aria-label="Bantuan & Pengaturan"
            >
              <HelpCircle className="h-4 w-4" />
            </Link>
            <button
              type="button"
              onClick={() => setShowNotif((v) => !v)}
              className="relative inline-flex h-8 w-8 items-center justify-center rounded-lg border border-border-soft bg-surface-soft text-ink-muted hover:text-ink cursor-pointer"
              aria-label="Notifications"
            >
              <Bell className="h-4 w-4" />
              {hasAlerts && (
                <span className="absolute right-1.5 top-1.5 h-1.5 w-1.5 rounded-full bg-brand-orange" />
              )}
            </button>

            <AnimatePresence>
              {showNotif && (
                <motion.div
                  initial={{ opacity: 0, y: 6, scale: 0.97 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  exit={{ opacity: 0, y: 4, scale: 0.97 }}
                  transition={{ duration: 0.16 }}
                  className="absolute right-0 top-10 z-50 w-72 rounded-xl border border-border-soft bg-white p-3 shadow-lg space-y-2"
                >
                  <div className="flex items-center justify-between px-1 pb-1 border-b border-border-soft">
                    <span className="text-xs font-bold text-ink">Notifikasi</span>
                    <button
                      type="button"
                      onClick={() => setShowNotif(false)}
                      className="text-[10px] font-medium text-ink-subtle hover:text-ink cursor-pointer"
                    >
                      Tutup
                    </button>
                  </div>
                  {!hasAlerts ? (
                    <p className="p-2 text-[11px] text-ink-subtle">
                      Tidak ada notifikasi baru.
                    </p>
                  ) : (
                    <>
                      {followUpCount > 0 && (
                        <Link
                          href="/admin"
                          onClick={() => setShowNotif(false)}
                          className="block rounded-lg bg-brand-orange-soft/60 p-2.5 text-[11px] space-y-0.5"
                        >
                          <p className="font-semibold text-ink">
                            {followUpCount} Lamaran Perlu Follow-Up
                          </p>
                          <p className="text-ink-muted">
                            Sudah lebih dari 7 hari sejak dikirim.
                          </p>
                        </Link>
                      )}
                      {unreadCount > 0 && (
                        <Link
                          href="/admin/inbox"
                          onClick={() => setShowNotif(false)}
                          className="block rounded-lg p-2.5 text-[11px] hover:bg-surface-soft space-y-0.5"
                        >
                          <p className="font-semibold text-ink">
                            {unreadCount} Pesan Belum Dibaca
                          </p>
                          <p className="text-ink-muted">
                            Klik untuk membuka Inbox Pesan.
                          </p>
                        </Link>
                      )}
                    </>
                  )}
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </header>

        <main className="flex-1 w-full p-4 sm:p-6 lg:p-8 min-w-0">
          {children}
        </main>
      </div>
    </div>
  );
}

export function AdminShell(props: {
  children: React.ReactNode;
  searchQuery?: string;
  onSearchChange?: (q: string) => void;
}) {
  return (
    <Suspense fallback={<div className="min-h-screen bg-white" />}>
      <AdminShellInner {...props} />
    </Suspense>
  );
}
