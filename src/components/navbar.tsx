"use client";

import { useState } from "react";
import Link from "next/link";
import { Menu, X } from "lucide-react";
import { useLanguage } from "./language-provider";
import { cn } from "@/lib/utils";

export function Navbar({ isSubpage = false }: { isSubpage?: boolean }) {
  const { locale, setLocale } = useLanguage();
  const [open, setOpen] = useState(false);

  const navLinks = isSubpage
    ? [{ href: "/", label: locale === "id" ? "← Kembali ke Beranda" : "← Back to Home" }]
    : [
        { href: "#karya", label: locale === "id" ? "Karya" : "Work" },
        { href: "#pengalaman", label: locale === "id" ? "Pengalaman" : "Experience" },
        { href: "#faq", label: "FAQ" },
      ];

  return (
    <header className="sticky top-0 z-40 w-full bg-white/90 backdrop-blur-md border-b border-transparent">
      <div className="mx-auto flex h-16 md:h-[76px] max-w-[1200px] items-center justify-between px-5 md:px-8">
        <Link href="/" className="flex items-center gap-2.5 group">
          <span className="h-4 w-4 rounded-full bg-brand-orange transition-transform group-hover:scale-110" />
          <span className="text-[15px] md:text-base font-bold tracking-tight text-ink">
            Adi Rizki
          </span>
        </Link>

        <div className="flex items-center gap-5 md:gap-7">
          <nav className="hidden md:flex items-center gap-6">
            {navLinks.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className="text-sm font-medium text-ink-muted hover:text-ink transition-colors"
              >
                {item.label}
              </Link>
            ))}
          </nav>

          {/* ID | EN Language Toggle */}
          <div
            className="inline-flex items-center rounded-full border border-border-soft bg-surface-soft p-0.5"
            role="group"
            aria-label="Language switch"
          >
            {(["id", "en"] as const).map((code) => (
              <button
                key={code}
                type="button"
                onClick={() => setLocale(code)}
                className={cn(
                  "rounded-full px-2.5 py-1 text-[11px] font-semibold uppercase transition-all cursor-pointer",
                  locale === code
                    ? "bg-white text-ink shadow-xs"
                    : "text-ink-subtle hover:text-ink"
                )}
              >
                {code}
              </button>
            ))}
          </div>

          <button
            type="button"
            onClick={() => setOpen((v) => !v)}
            className="inline-flex md:hidden h-9 w-9 items-center justify-center rounded-full border border-border-soft text-ink cursor-pointer"
            aria-label="Toggle menu"
          >
            {open ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
          </button>
        </div>
      </div>

      {open && (
        <div className="md:hidden border-t border-border-soft bg-white px-5 py-4">
          <nav className="flex flex-col gap-3">
            {navLinks.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                onClick={() => setOpen(false)}
                className="text-sm font-medium text-ink-muted hover:text-ink py-1"
              >
                {item.label}
              </Link>
            ))}
          </nav>
        </div>
      )}
    </header>
  );
}
