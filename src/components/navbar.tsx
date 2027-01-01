"use client";

import { useState } from "react";
import Link from "next/link";
import { Menu, X } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { useLanguage } from "./language-provider";
import { ScrollProgressBar, EASE_HUMANIST } from "./motion-primitives";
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
    <header className="sticky top-0 z-40 w-full bg-white/90 backdrop-blur-md border-b border-border-soft/60">
      <div className="mx-auto flex h-16 md:h-[76px] max-w-[1200px] items-center justify-between px-5 md:px-8">
        <Link href="/" className="flex items-center gap-2.5 group">
          <motion.span
            whileHover={{ scale: 1.25 }}
            transition={{ type: "spring", stiffness: 400, damping: 18 }}
            className="h-4 w-4 rounded-full bg-brand-orange"
          />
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
                className="relative text-sm font-medium text-ink-muted hover:text-ink transition-colors group"
              >
                {item.label}
                <span className="absolute -bottom-1 left-0 h-[1.5px] w-0 rounded-full bg-brand-orange transition-all duration-200 group-hover:w-full" />
              </Link>
            ))}
          </nav>

          {/* Animated ID | EN Language Toggle */}
          <div
            className="relative inline-flex items-center rounded-full border border-border-soft bg-surface-soft p-0.5"
            role="group"
            aria-label="Language switch"
          >
            {(["id", "en"] as const).map((code) => {
              const active = locale === code;
              return (
                <button
                  key={code}
                  type="button"
                  onClick={() => setLocale(code)}
                  className={cn(
                    "relative z-10 rounded-full px-2.5 py-1 text-[11px] font-semibold uppercase transition-colors cursor-pointer",
                    active ? "text-ink" : "text-ink-subtle hover:text-ink"
                  )}
                >
                  {active && (
                    <motion.span
                      layoutId="active-lang-pill"
                      transition={{ type: "spring", stiffness: 420, damping: 32 }}
                      className="absolute inset-0 -z-10 rounded-full bg-white shadow-xs"
                    />
                  )}
                  {code}
                </button>
              );
            })}
          </div>

          <button
            type="button"
            onClick={() => setOpen((v) => !v)}
            className="inline-flex md:hidden h-9 w-9 items-center justify-center rounded-full border border-border-soft text-ink cursor-pointer transition-colors hover:bg-surface-soft"
            aria-label="Toggle menu"
          >
            <AnimatePresence mode="wait" initial={false}>
              {open ? (
                <motion.span
                  key="close"
                  initial={{ rotate: -90, opacity: 0 }}
                  animate={{ rotate: 0, opacity: 1 }}
                  exit={{ rotate: 90, opacity: 0 }}
                  transition={{ duration: 0.16 }}
                >
                  <X className="h-4 w-4" />
                </motion.span>
              ) : (
                <motion.span
                  key="menu"
                  initial={{ rotate: 90, opacity: 0 }}
                  animate={{ rotate: 0, opacity: 1 }}
                  exit={{ rotate: -90, opacity: 0 }}
                  transition={{ duration: 0.16 }}
                >
                  <Menu className="h-4 w-4" />
                </motion.span>
              )}
            </AnimatePresence>
          </button>
        </div>
      </div>

      <ScrollProgressBar />

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.22, ease: EASE_HUMANIST }}
            className="overflow-hidden md:hidden border-t border-border-soft bg-white"
          >
            <nav className="flex flex-col gap-3 px-5 py-4">
              {navLinks.map((item) => (
                <Link
                  key={item.href}
                  href={item.href}
                  onClick={() => setOpen(false)}
                  className="text-sm font-medium text-ink-muted hover:text-ink py-1 transition-colors"
                >
                  {item.label}
                </Link>
              ))}
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
