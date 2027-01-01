"use client";

import { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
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
import { cn } from "@/lib/utils";

const MAIN_NAV = [
  { href: "/admin", label: "Lamaran", icon: CheckCircle2, badge: "9" },
  { href: "/admin/portfolio", label: "Portfolio CMS", icon: Layers, badge: null },
];

const RECORDS_NAV = [
  { href: "/admin/inbox", label: "Inbox Pesan", icon: Mail, badge: "2" },
  { href: "/admin/portfolio?tab=cv", label: "File CV ATS", icon: FileBadge, badge: null },
];

export function AdminShell({
  children,
  searchQuery = "",
  onSearchChange,
}: {
  children: React.ReactNode;
  searchQuery?: string;
  onSearchChange?: (q: string) => void;
}) {
  const pathname = usePathname();
  const [mobileOpen, setMobileOpen] = useState(false);

  const sidebarContent = (
    <div className="flex h-full flex-col justify-between p-4">
      <div className="space-y-6">
        {/* Brand */}
        <div className="flex items-center justify-between px-1.5">
          <Link href="/admin" className="flex items-center gap-2.5">
            <span className="h-4 w-4 rounded-full bg-brand-orange" />
            <span className="text-[15px] font-bold tracking-tight text-ink">
              Adi Rizki
            </span>
            <span className="rounded-full border border-brand-orange/25 bg-brand-orange-soft px-1.5 py-0.5 text-[9px] font-bold text-brand-orange">
              ADMIN
            </span>
          </Link>
          <PanelLeft className="hidden lg:block h-4 w-4 text-ink-subtle" />
          <button
            type="button"
            onClick={() => setMobileOpen(false)}
            className="lg:hidden h-7 w-7 inline-flex items-center justify-center rounded-lg border border-border-soft text-ink-muted"
            aria-label="Close menu"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        {/* Main Nav */}
        <div className="space-y-1">
          <p className="px-2.5 pb-1 text-[10px] font-bold tracking-wider text-ink-subtle uppercase">
            Main
          </p>
          {MAIN_NAV.map((item) => {
            const Icon = item.icon;
            const active =
              item.href === "/admin"
                ? pathname === "/admin"
                : pathname.startsWith(item.href);
            return (
              <Link
                key={item.href}
                href={item.href}
                onClick={() => setMobileOpen(false)}
                className={cn(
                  "flex items-center justify-between rounded-xl px-2.5 py-2 text-[13px] transition-all",
                  active
                    ? "bg-white border border-border-soft font-semibold text-ink shadow-2xs"
                    : "text-ink-muted hover:bg-white/60 hover:text-ink font-medium"
                )}
              >
                <span className="flex items-center gap-2.5">
                  <Icon
                    className={cn(
                      "h-4 w-4",
                      active ? "text-brand-orange" : "text-ink-subtle"
                    )}
                  />
                  {item.label}
                </span>
                {item.badge && (
                  <span className="rounded-md bg-brand-orange-soft px-1.5 py-0.5 text-[10px] font-bold text-brand-orange">
                    {item.badge}
                  </span>
                )}
              </Link>
            );
          })}
        </div>

        {/* Records Nav */}
        <div className="space-y-1">
          <p className="px-2.5 pb-1 text-[10px] font-bold tracking-wider text-ink-subtle uppercase">
            Records
          </p>
          {RECORDS_NAV.map((item) => {
            const Icon = item.icon;
            const active =
              item.href === "/admin/inbox" && pathname === "/admin/inbox";
            return (
              <Link
                key={item.href}
                href={item.href}
                onClick={() => setMobileOpen(false)}
                className={cn(
                  "flex items-center justify-between rounded-xl px-2.5 py-2 text-[13px] transition-all",
                  active
                    ? "bg-white border border-border-soft font-semibold text-ink shadow-2xs"
                    : "text-ink-muted hover:bg-white/60 hover:text-ink font-medium"
                )}
              >
                <span className="flex items-center gap-2.5">
                  <Icon
                    className={cn(
                      "h-4 w-4",
                      active ? "text-brand-orange" : "text-ink-subtle"
                    )}
                  />
                  {item.label}
                </span>
                {item.badge && (
                  <span className="rounded-full bg-brand-orange px-1.5 py-0.5 text-[9.5px] font-bold text-white">
                    {item.badge}
                  </span>
                )}
              </Link>
            );
          })}
        </div>
      </div>

      {/* Bottom Utilities */}
      <div className="space-y-2.5">
        <div className="space-y-1 border-t border-border-soft pt-3">
          <Link
            href="/admin/login"
            className="flex items-center gap-2.5 rounded-xl px-2.5 py-1.5 text-xs font-medium text-ink-muted hover:text-ink"
          >
            <Settings className="h-3.5 w-3.5 text-ink-subtle" />
            Pengaturan SMTP
          </Link>
          <Link
            href="/"
            className="flex items-center gap-2.5 rounded-xl px-2.5 py-1.5 text-xs font-medium text-ink-muted hover:text-ink"
          >
            <ExternalLink className="h-3.5 w-3.5 text-ink-subtle" />
            Lihat Web Publik
          </Link>
          <Link
            href="/admin/login"
            className="flex items-center gap-2.5 rounded-xl px-2.5 py-1.5 text-xs font-medium text-ink-subtle hover:text-ink"
          >
            <LogOut className="h-3.5 w-3.5" />
            Keluar
          </Link>
        </div>

        <div className="flex items-center justify-between rounded-2xl border border-border-soft bg-white p-2.5">
          <div className="flex items-center gap-2.5 min-w-0">
            <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-ink text-[10px] font-bold text-white">
              AR
            </span>
            <div className="min-w-0">
              <p className="truncate text-xs font-bold text-ink">Adi Rizki</p>
              <p className="truncate text-[10px] text-ink-subtle">
                halo@domainlu.com
              </p>
            </div>
          </div>
          <ChevronRight className="h-3.5 w-3.5 shrink-0 text-ink-subtle" />
        </div>
      </div>
    </div>
  );

  return (
    <div className="min-h-screen bg-surface-soft lg:p-3">
      <div className="mx-auto flex min-h-screen lg:min-h-[calc(100vh-24px)] max-w-[1520px] overflow-hidden bg-white lg:rounded-[24px] lg:border lg:border-border-soft">
        {/* Desktop Sidebar */}
        <aside className="hidden lg:block w-[236px] shrink-0 bg-surface-soft border-r border-border-soft">
          {sidebarContent}
        </aside>

        {/* Mobile Drawer */}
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
                transition={{ duration: 0.22, ease: [0.16, 1, 0.3, 1] }}
                className="fixed inset-y-0 left-0 z-50 w-[250px] bg-surface-soft border-r border-border-soft lg:hidden"
              >
                {sidebarContent}
              </motion.aside>
            </>
          )}
        </AnimatePresence>

        {/* Main Workspace */}
        <div className="flex flex-1 flex-col min-w-0">
          {/* Top Header */}
          <header className="flex h-16 shrink-0 items-center justify-between gap-4 border-b border-border-soft/70 px-4 sm:px-6 lg:px-7">
            <div className="flex items-center gap-3">
              <button
                type="button"
                onClick={() => setMobileOpen(true)}
                className="lg:hidden inline-flex h-9 w-9 items-center justify-center rounded-xl border border-border-soft text-ink"
                aria-label="Open menu"
              >
                <Menu className="h-4 w-4" />
              </button>
              <div className="hidden sm:block">
                <p className="text-[10px] font-medium text-ink-subtle">
                  Selamat datang,
                </p>
                <p className="text-[13px] font-bold text-ink">
                  Adi Rizki Kurniawan
                </p>
              </div>
            </div>

            {/* Search */}
            <div className="flex flex-1 max-w-md items-center gap-2 rounded-xl border border-border-soft bg-surface-soft px-3 h-9">
              <Search className="h-3.5 w-3.5 shrink-0 text-ink-subtle" />
              <input
                value={searchQuery}
                onChange={(e) => onSearchChange?.(e.target.value)}
                placeholder="Cari perusahaan, posisi, atau proyek..."
                className="w-full bg-transparent text-xs text-ink placeholder:text-ink-subtle focus:outline-none"
              />
              <span className="hidden sm:inline-block rounded-md border border-border-soft bg-white px-1.5 py-0.5 text-[10px] font-semibold text-ink-subtle">
                ⌘K
              </span>
            </div>

            <div className="hidden sm:flex items-center gap-2">
              <button
                type="button"
                className="inline-flex h-8 w-8 items-center justify-center rounded-full border border-border-soft bg-surface-soft text-ink-muted hover:text-ink cursor-pointer"
                aria-label="Help"
              >
                <HelpCircle className="h-4 w-4" />
              </button>
              <button
                type="button"
                className="relative inline-flex h-8 w-8 items-center justify-center rounded-full border border-border-soft bg-surface-soft text-ink-muted hover:text-ink cursor-pointer"
                aria-label="Notifications"
              >
                <Bell className="h-4 w-4" />
                <span className="absolute right-1.5 top-1.5 h-1.5 w-1.5 rounded-full bg-brand-orange" />
              </button>
            </div>
          </header>

          {/* Content */}
          <main className="flex-1 p-4 sm:p-6 lg:p-7 min-w-0">{children}</main>
        </div>
      </div>
    </div>
  );
}
