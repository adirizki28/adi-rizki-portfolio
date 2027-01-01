"use client";

import { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { Plus, ArrowUpRight } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { useLanguage } from "./language-provider";
import { Button } from "./ui/button";
import { Badge } from "./ui/badge";
import { Card } from "./ui/card";
import {
  FadeInUp,
  StaggerGrid,
  StaggerItem,
  EASE_HUMANIST,
} from "./motion-primitives";
import {
  skillsList,
  trustItems,
  processSteps,
  projectsData,
  experiencesData,
  faqsData,
} from "@/data/portfolio";
import { cn } from "@/lib/utils";

export function HomeContent() {
  const { locale } = useLanguage();
  const [activeStep, setActiveStep] = useState(0);
  const [openFaq, setOpenFaq] = useState<number | null>(0);

  const heroProjects = projectsData.slice(0, 4);
  const currentStep = processSteps[activeStep];

  return (
    <main className="w-full overflow-x-clip">
      {/* 1. HERO — Centered Light Humanist */}
      <section className="mx-auto max-w-[1200px] px-5 md:px-8 pt-12 md:pt-16 pb-12 md:pb-16 text-center">
        <motion.p
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.45, ease: EASE_HUMANIST }}
          className="text-xs md:text-[13px] font-medium text-ink-subtle mb-4"
        >
          {locale === "id"
            ? "Halo, saya UI/UX Designer dengan pemahaman front-end"
            : "Hi, I’m a UI/UX Designer with a front-end foundation"}
        </motion.p>

        <motion.h1
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.55, delay: 0.08, ease: EASE_HUMANIST }}
          className="mx-auto max-w-3xl text-3xl sm:text-4xl md:text-[52px] font-bold leading-[1.16] tracking-tight text-ink mb-6"
        >
          {locale === "id" ? (
            <>
              Adi Rizki, UI/UX Designer
              <br />
              Berbasis di Indonesia
            </>
          ) : (
            <>
              Adi Rizki, UI/UX Designer
              <br />
              Based in Indonesia
            </>
          )}
        </motion.h1>

        <motion.div
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.45, delay: 0.16, ease: EASE_HUMANIST }}
        >
          <a href="#karya">
            <Button
              size="lg"
              className="hover:-translate-y-0.5 active:translate-y-0 shadow-sm hover:shadow-md"
            >
              {locale === "id" ? "Lihat Karya Terpilih" : "View Selected Work"}
            </Button>
          </a>
        </motion.div>

        {/* 4-Card Preview Strip (2×2 mobile, 4-col desktop) */}
        <motion.div
          initial="hidden"
          animate="visible"
          variants={{
            hidden: {},
            visible: { transition: { staggerChildren: 0.08, delayChildren: 0.24 } },
          }}
          className="mt-12 md:mt-14 grid grid-cols-2 lg:grid-cols-4 gap-3.5 md:gap-5"
        >
          {heroProjects.map((project) => (
            <motion.div
              key={project.slug}
              variants={{
                hidden: { opacity: 0, y: 22 },
                visible: {
                  opacity: 1,
                  y: 0,
                  transition: { duration: 0.55, ease: EASE_HUMANIST },
                },
              }}
              whileHover={{ y: -6 }}
              transition={{ type: "spring", stiffness: 320, damping: 24 }}
            >
              <Link
                href={`/projects/${project.slug}`}
                className="group block relative overflow-hidden rounded-2xl border p-2 text-left transition-shadow duration-200 hover:shadow-lg"
                style={{
                  backgroundColor: project.thumbBg,
                  borderColor: project.thumbBorder,
                }}
              >
                <div className="relative h-32 sm:h-40 md:h-44 w-full overflow-hidden rounded-xl bg-white/70">
                  {project.image ? (
                    <Image
                      src={project.image}
                      alt={project.title[locale]}
                      fill
                      className="object-cover object-top transition-transform duration-500 ease-out group-hover:scale-105"
                    />
                  ) : (
                    <div className="flex h-full w-full flex-col items-center justify-center p-3 text-center">
                      <span
                        className="text-[11px] font-bold uppercase tracking-wider"
                        style={{ color: project.thumbText }}
                      >
                        {project.title[locale]}
                      </span>
                      <span className="mt-1 text-[10px] text-ink-subtle">
                        Diskominfosan
                      </span>
                    </div>
                  )}
                </div>
                <div className="px-1.5 pt-2.5 pb-1 flex items-center justify-between gap-2">
                  <span className="truncate text-xs font-semibold text-ink">
                    {project.title[locale]}
                  </span>
                  <ArrowUpRight className="h-3.5 w-3.5 shrink-0 text-ink-subtle transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-brand-orange" />
                </div>
              </Link>
            </motion.div>
          ))}
        </motion.div>

        {/* Subtle Trust Row */}
        <FadeInUp delay={0.1} className="mt-10 md:mt-12 space-y-4">
          <p className="text-xs md:text-[13px] font-medium text-ink-subtle">
            {locale === "id"
              ? "Dipercaya dalam proyek nyata, instansi, dan kompetisi desain."
              : "Trusted across real-world projects, institutions, and design competitions."}
          </p>
          <div className="flex flex-wrap items-center justify-center gap-x-8 gap-y-3 text-xs md:text-sm font-semibold text-[#8f8d87]">
            {trustItems.map((item) => (
              <span
                key={item}
                className="transition-colors hover:text-ink"
              >
                {item}
              </span>
            ))}
          </div>
        </FadeInUp>
      </section>

      {/* 2. INTRO (2-Col Split matching user's Figma edit), SKILLS & PROCESS */}
      <section className="mx-auto max-w-[960px] px-5 md:px-8 py-14 md:py-20 space-y-14 md:space-y-16">
        <FadeInUp className="grid grid-cols-1 md:grid-cols-12 gap-6 md:gap-10 items-start">
          <h2 className="md:col-span-5 text-2xl sm:text-3xl md:text-[34px] font-bold leading-[1.2] tracking-tight text-ink">
            {locale === "id"
              ? "Membantu tim membangun produk yang jelas & siap dieksekusi"
              : "Helping teams build clear, developer-ready digital products"}
          </h2>
          <div className="md:col-span-7 space-y-4 text-sm md:text-[15px] leading-[1.7] text-ink-muted">
            <p>
              {locale === "id"
                ? "Dalam setiap proyek UI/UX, saya selalu mempertimbangkan dua sudut pandang utama. Pertama adalah audiens atau pengguna—memastikan kemudahan akses, hierarki visual yang jelas, serta alur yang tidak membingungkan."
                : "In every UI/UX project, I focus on two essential perspectives. First is the user—ensuring effortless accessibility, clear visual hierarchy, and intuitive flows with zero confusion."}
            </p>
            <p>
              {locale === "id"
                ? "Kedua adalah sudut pandang developer. Karena saya juga memahami front-end, setiap file desain saya susun menggunakan design system, variables, komponen reusable, dan auto-layout responsif agar tim developer tidak perlu menebak-nebak dan dapat langsung mengikuti panduan desain."
                : "Second is the developer. With a front-end foundation, every Figma file is built with design systems, variables, reusable components, and responsive auto-layout so engineers can follow specs directly without guesswork."}
            </p>
          </div>
        </FadeInUp>

        {/* Skills Pill Cloud with subtle spring hover */}
        <FadeInUp className="space-y-4">
          <h3 className="text-xl md:text-[22px] font-bold text-ink">
            {locale === "id" ? "Keahlian" : "Skills"}
          </h3>
          <StaggerGrid staggerDelay={0.03} className="flex flex-wrap gap-2.5">
            {skillsList.map((skill) => (
              <motion.div
                key={skill}
                variants={{
                  hidden: { opacity: 0, scale: 0.92, y: 8 },
                  visible: {
                    opacity: 1,
                    scale: 1,
                    y: 0,
                    transition: { duration: 0.35, ease: EASE_HUMANIST },
                  },
                }}
                whileHover={{ y: -2, scale: 1.04 }}
                transition={{ type: "spring", stiffness: 400, damping: 22 }}
              >
                <Badge className="px-4 py-2 text-[13px] cursor-default">
                  {skill}
                </Badge>
              </motion.div>
            ))}
          </StaggerGrid>
        </FadeInUp>

        {/* Interactive Process Stepper (1 2 3 4) with AnimatePresence */}
        <FadeInUp className="space-y-5">
          <h3 className="text-xl md:text-[22px] font-bold text-ink">
            {locale === "id" ? "Cara Saya Bekerja" : "How I Work"}
          </h3>
          <div className="min-h-[56px]">
            <AnimatePresence mode="wait">
              <motion.p
                key={`${locale}-${currentStep.number}`}
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -8 }}
                transition={{ duration: 0.24, ease: EASE_HUMANIST }}
                className="max-w-2xl text-sm md:text-[15px] leading-[1.65] text-ink-muted"
              >
                {currentStep.description[locale]}
              </motion.p>
            </AnimatePresence>
          </div>
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pt-1">
            <AnimatePresence mode="wait">
              <motion.span
                key={`title-${locale}-${currentStep.number}`}
                initial={{ opacity: 0, x: -6 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: 6 }}
                transition={{ duration: 0.2, ease: EASE_HUMANIST }}
                className="text-sm font-semibold text-brand-orange"
              >
                0{currentStep.number}. {currentStep.title[locale]}
              </motion.span>
            </AnimatePresence>
            <div className="flex items-center gap-2.5">
              {processSteps.map((step, idx) => {
                const isActive = idx === activeStep;
                return (
                  <motion.button
                    key={step.number}
                    type="button"
                    onClick={() => setActiveStep(idx)}
                    whileTap={{ scale: 0.92 }}
                    aria-label={`Step ${step.number}`}
                    className={cn(
                      "relative h-9 w-9 rounded-full border text-[13px] font-semibold transition-colors cursor-pointer",
                      isActive
                        ? "border-brand-orange text-brand-orange"
                        : "border-border-soft bg-white text-ink-subtle hover:border-[#cfccc4] hover:text-ink"
                    )}
                  >
                    {isActive && (
                      <motion.span
                        layoutId="active-step-circle"
                        transition={{ type: "spring", stiffness: 380, damping: 28 }}
                        className="absolute inset-0 -z-10 rounded-full bg-brand-orange-soft"
                      />
                    )}
                    {step.number}
                  </motion.button>
                );
              })}
            </div>
          </div>
        </FadeInUp>
      </section>

      {/* 3. SELECTED WORKS — Soft Rounded Band #F7F7F5 */}
      <section id="karya" className="w-full px-3 sm:px-6 md:px-8">
        <div className="mx-auto max-w-[1120px] rounded-[28px] md:rounded-[32px] bg-surface-soft px-5 sm:px-8 md:px-14 py-14 md:py-20">
          <FadeInUp className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-10 md:mb-12">
            <h2 className="text-2xl sm:text-3xl md:text-[34px] font-bold leading-[1.2] tracking-tight text-ink">
              {locale === "id" ? (
                <>
                  Kolaborasi &amp;
                  <br />
                  Karya Terpilih
                </>
              ) : (
                <>
                  Collaboration &amp;
                  <br />
                  Selected Works
                </>
              )}
            </h2>
            <p className="max-w-sm text-sm leading-[1.6] text-ink-muted">
              {locale === "id"
                ? "Kumpulan proyek UI/UX dan branding yang dirancang dengan fokus pada kejelasan pengguna serta kerapian file untuk developer."
                : "A curated set of UI/UX and branding projects built for user clarity and clean developer handoff."}
            </p>
          </FadeInUp>

          <StaggerGrid staggerDelay={0.07} className="space-y-4 md:space-y-5">
            {projectsData.map((project) => (
              <StaggerItem key={project.slug}>
                <Link href={`/projects/${project.slug}`} className="block group">
                  <motion.div
                    whileHover={{ y: -3 }}
                    transition={{ type: "spring", stiffness: 360, damping: 26 }}
                  >
                    <Card className="p-4 md:p-5 border-border-soft group-hover:border-brand-orange/35 group-hover:shadow-md flex flex-col md:flex-row items-stretch md:items-center gap-5 md:gap-7">
                      <div
                        className="relative h-44 md:h-40 w-full md:w-[260px] shrink-0 overflow-hidden rounded-[14px] border"
                        style={{
                          backgroundColor: project.thumbBg,
                          borderColor: project.thumbBorder,
                        }}
                      >
                        {project.image ? (
                          <Image
                            src={project.image}
                            alt={project.title[locale]}
                            fill
                            className="object-cover object-top transition-transform duration-500 ease-out group-hover:scale-105"
                          />
                        ) : (
                          <div className="flex h-full w-full items-center justify-center p-4 text-center">
                            <span
                              className="text-xs font-bold uppercase tracking-wider transition-transform duration-300 group-hover:scale-105"
                              style={{ color: project.thumbText }}
                            >
                              {project.title[locale]}
                            </span>
                          </div>
                        )}
                      </div>

                      <div className="flex-1 space-y-2 py-1">
                        <span className="inline-block text-[11px] font-semibold text-brand-orange">
                          {project.category[locale]}
                        </span>
                        <div className="flex items-center justify-between gap-3">
                          <h3 className="text-lg md:text-[22px] font-bold text-ink group-hover:text-brand-orange transition-colors">
                            {project.title[locale]}
                          </h3>
                          <ArrowUpRight className="h-5 w-5 shrink-0 text-ink-subtle transition-all duration-200 group-hover:text-brand-orange group-hover:translate-x-1 group-hover:-translate-y-1" />
                        </div>
                        <p className="text-sm leading-[1.6] text-ink-muted max-w-xl">
                          {project.summary[locale]}
                        </p>
                      </div>
                    </Card>
                  </motion.div>
                </Link>
              </StaggerItem>
            ))}
          </StaggerGrid>

          <FadeInUp delay={0.1} className="mt-10 text-center">
            <a href="#kontak">
              <Button variant="outline">
                {locale === "id" ? "Diskusi Proyek" : "Discuss a Project"}
              </Button>
            </a>
          </FadeInUp>
        </div>
      </section>

      {/* 4. PENGALAMAN (2-Col Split Cards matching user's Figma edit) */}
      <section
        id="pengalaman"
        className="mx-auto max-w-[960px] px-5 md:px-8 py-16 md:py-20 space-y-6"
      >
        <FadeInUp>
          <h2 className="text-2xl md:text-[28px] font-bold text-ink">
            {locale === "id" ? "Pengalaman" : "Experience"}
          </h2>
        </FadeInUp>
        <StaggerGrid staggerDelay={0.07} className="space-y-4">
          {experiencesData.map((exp) => (
            <StaggerItem key={exp.company}>
              <motion.div
                whileHover={{ x: 4 }}
                transition={{ type: "spring", stiffness: 360, damping: 28 }}
              >
                <Card className="p-5 md:p-7 hover:border-[#d5d2ca] hover:shadow-xs grid grid-cols-1 md:grid-cols-12 gap-3 md:gap-6 items-start">
                  <div className="md:col-span-5 space-y-1">
                    <p className="text-xs font-semibold text-brand-orange">
                      {exp.company}
                    </p>
                    <h3 className="text-lg md:text-xl font-bold text-ink">
                      {exp.role[locale]}
                    </h3>
                  </div>
                  <div className="md:col-span-7 space-y-1.5">
                    <p className="text-sm leading-[1.6] text-ink-muted">
                      {exp.description[locale]}
                    </p>
                    <p className="text-xs font-medium text-ink-subtle">
                      {exp.period[locale]}
                    </p>
                  </div>
                </Card>
              </motion.div>
            </StaggerItem>
          ))}
        </StaggerGrid>
      </section>

      {/* 5. FAQ ACCORDION with smooth AnimatePresence height reveal */}
      <section
        id="faq"
        className="mx-auto max-w-[960px] px-5 md:px-8 pt-2 pb-20 space-y-5"
      >
        <FadeInUp>
          <h2 className="text-2xl md:text-[26px] font-bold text-ink">
            {locale === "id" ? "Pertanyaan Umum" : "Frequently Asked Questions"}
          </h2>
        </FadeInUp>
        <div className="divide-y divide-border-soft border-t border-b border-border-soft">
          {faqsData.map((faq, idx) => {
            const isOpen = openFaq === idx;
            return (
              <div key={faq.question.id} className="py-5">
                <button
                  type="button"
                  onClick={() => setOpenFaq(isOpen ? null : idx)}
                  className="flex w-full items-center justify-between gap-4 text-left cursor-pointer group"
                >
                  <span className="text-sm md:text-[15px] font-medium text-ink group-hover:text-brand-orange transition-colors">
                    {faq.question[locale]}
                  </span>
                  <motion.span
                    animate={{ rotate: isOpen ? 45 : 0 }}
                    transition={{ type: "spring", stiffness: 360, damping: 24 }}
                    className={cn(
                      "flex h-8 w-8 shrink-0 items-center justify-center rounded-full border transition-colors",
                      isOpen
                        ? "border-brand-orange bg-brand-orange-soft text-brand-orange"
                        : "border-border-soft bg-white text-brand-orange"
                    )}
                  >
                    <Plus className="h-4 w-4" />
                  </motion.span>
                </button>
                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: "auto", opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.25, ease: EASE_HUMANIST }}
                      className="overflow-hidden"
                    >
                      <p className="pt-3 pr-10 text-sm leading-[1.65] text-ink-muted">
                        {faq.answer[locale]}
                      </p>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            );
          })}
        </div>
      </section>
    </main>
  );
}
