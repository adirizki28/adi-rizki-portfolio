"use client";

import React, { createContext, useContext, useState } from "react";
import { MotionConfig } from "framer-motion";
import { SmoothScrollProvider } from "./smooth-scroll-provider";
import type { Locale } from "@/data/portfolio";

interface LanguageContextValue {
  locale: Locale;
  setLocale: (locale: Locale) => void;
}

const LanguageContext = createContext<LanguageContextValue>({
  locale: "id",
  setLocale: () => {},
});

export function LanguageProvider({ children }: { children: React.ReactNode }) {
  const [locale, setLocale] = useState<Locale>("id");
  return (
    <MotionConfig reducedMotion="user">
      <SmoothScrollProvider>
        <LanguageContext.Provider value={{ locale, setLocale }}>
          {children}
        </LanguageContext.Provider>
      </SmoothScrollProvider>
    </MotionConfig>
  );
}

export function useLanguage() {
  return useContext(LanguageContext);
}
