"use client";

import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { useLanguage } from "./language-provider";
import { useLenis } from "./smooth-scroll-provider";
import { cn } from "@/lib/utils";

const SECTIONS = [
  { id: "hero", label: { id: "Beranda", en: "Home" } },
  { id: "pendekatan", label: { id: "Pendekatan", en: "Approach" } },
  { id: "karya", label: { id: "Karya", en: "Work" } },
  { id: "eksplorasi", label: { id: "Eksplorasi", en: "Explorations" } },
  { id: "pengalaman", label: { id: "Pengalaman", en: "Experience" } },
  { id: "faq", label: { id: "FAQ", en: "FAQ" } },
  { id: "kontak", label: { id: "Kontak", en: "Contact" } },
];

export function SectionDots() {
  const { locale } = useLanguage();
  const lenisRef = useLenis();
  const [activeId, setActiveId] = useState("hero");

  useEffect(() => {
    const observers: IntersectionObserver[] = [];

    SECTIONS.forEach(({ id }) => {
      const el = document.getElementById(id);
      if (!el) return;
      const observer = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              setActiveId(id);
            }
          });
        },
        { rootMargin: "-35% 0px -55% 0px", threshold: 0 }
      );
      observer.observe(el);
      observers.push(observer);
    });

    return () => {
      observers.forEach((obs) => obs.disconnect());
    };
  }, []);

  function scrollToSection(id: string) {
    const el = document.getElementById(id);
    if (!el) return;
    if (lenisRef.current) {
      lenisRef.current.scrollTo(el, { offset: -76, duration: 0.9 });
    } else {
      el.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  }

  return (
    <aside
      aria-label="Section navigation"
      className="fixed right-4 xl:right-7 top-1/2 z-30 -translate-y-1/2 hidden lg:flex flex-col items-end gap-3"
    >
      {SECTIONS.map(({ id, label }) => {
        const isActive = activeId === id;
        return (
          <button
            key={id}
            type="button"
            onClick={() => scrollToSection(id)}
            aria-label={label[locale]}
            className="group flex items-center gap-2.5 cursor-pointer py-0.5"
          >
            <span
              className={cn(
                "rounded-full bg-white/90 px-2.5 py-0.5 text-[11px] font-medium text-ink shadow-xs border border-border-soft transition-all duration-200",
                isActive
                  ? "opacity-100 translate-x-0 text-brand-orange border-brand-orange/30"
                  : "opacity-0 translate-x-2 group-hover:opacity-100 group-hover:translate-x-0"
              )}
            >
              {label[locale]}
            </span>
            <motion.span
              animate={{
                scale: isActive ? 1.35 : 1,
              }}
              transition={{ type: "spring", stiffness: 400, damping: 24 }}
              className={cn(
                "h-2 w-2 rounded-full transition-colors duration-200",
                isActive
                  ? "bg-brand-orange"
                  : "bg-[#d4d1c9] group-hover:bg-brand-orange/60"
              )}
            />
          </button>
        );
      })}
    </aside>
  );
}
