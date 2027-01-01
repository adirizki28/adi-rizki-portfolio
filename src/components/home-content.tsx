"use client";

import { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { Plus, Minus, ArrowUpRight } from "lucide-react";
import { useLanguage } from "./language-provider";
import { Button } from "./ui/button";
import { Badge } from "./ui/badge";
import { Card } from "./ui/card";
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
    <main className="w-full">
      {/* 1. HERO — Centered Light Humanist */}
      <section className="mx-auto max-w-[1200px] px-5 md:px-8 pt-12 md:pt-16 pb-12 md:pb-16 text-center">
        <p className="text-xs md:text-[13px] font-medium text-ink-subtle mb-4">
          {locale === "id"
            ? "Halo, saya UI/UX Designer dengan pemahaman front-end"
            : "Hi, I’m a UI/UX Designer with a front-end foundation"}
        </p>

        <h1 className="mx-auto max-w-3xl text-3xl sm:text-4xl md:text-[52px] font-bold leading-[1.16] tracking-tight text-ink mb-6">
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
        </h1>

        <a href="#karya">
          <Button size="lg">
            {locale === "id" ? "Lihat Karya Terpilih" : "View Selected Work"}
          </Button>
        </a>

        {/* 4-Card Preview Strip (2×2 mobile, 4-col desktop) */}
        <div className="mt-12 md:mt-14 grid grid-cols-2 lg:grid-cols-4 gap-3.5 md:gap-5">
          {heroProjects.map((project) => (
            <Link
              key={project.slug}
              href={`/projects/${project.slug}`}
              className="group relative overflow-hidden rounded-2xl border p-2 text-left transition-all duration-200 hover:-translate-y-1 hover:shadow-md"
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
                    className="object-cover object-top transition-transform duration-300 group-hover:scale-105"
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
                <ArrowUpRight className="h-3.5 w-3.5 shrink-0 text-ink-subtle group-hover:text-brand-orange transition-colors" />
              </div>
            </Link>
          ))}
        </div>

        {/* Subtle Trust Row */}
        <div className="mt-10 md:mt-12 space-y-4">
          <p className="text-xs md:text-[13px] font-medium text-ink-subtle">
            {locale === "id"
              ? "Dipercaya dalam proyek nyata, instansi, dan kompetisi desain."
              : "Trusted across real-world projects, institutions, and design competitions."}
          </p>
          <div className="flex flex-wrap items-center justify-center gap-x-8 gap-y-3 text-xs md:text-sm font-semibold text-[#8f8d87]">
            {trustItems.map((item) => (
              <span key={item}>{item}</span>
            ))}
          </div>
        </div>
      </section>

      {/* 2. INTRO (2-Col Split matching user's Figma edit), SKILLS & PROCESS */}
      <section className="mx-auto max-w-[960px] px-5 md:px-8 py-14 md:py-20 space-y-14 md:space-y-16">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-6 md:gap-10 items-start">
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
        </div>

        {/* Skills Pill Cloud */}
        <div className="space-y-4">
          <h3 className="text-xl md:text-[22px] font-bold text-ink">
            {locale === "id" ? "Keahlian" : "Skills"}
          </h3>
          <div className="flex flex-wrap gap-2.5">
            {skillsList.map((skill) => (
              <Badge key={skill} className="px-4 py-2 text-[13px]">
                {skill}
              </Badge>
            ))}
          </div>
        </div>

        {/* Interactive Process Stepper (1 2 3 4) */}
        <div className="space-y-5">
          <h3 className="text-xl md:text-[22px] font-bold text-ink">
            {locale === "id" ? "Cara Saya Bekerja" : "How I Work"}
          </h3>
          <p className="max-w-2xl text-sm md:text-[15px] leading-[1.65] text-ink-muted">
            {currentStep.description[locale]}
          </p>
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pt-1">
            <span className="text-sm font-semibold text-brand-orange">
              0{currentStep.number}. {currentStep.title[locale]}
            </span>
            <div className="flex items-center gap-2.5">
              {processSteps.map((step, idx) => (
                <button
                  key={step.number}
                  type="button"
                  onClick={() => setActiveStep(idx)}
                  aria-label={`Step ${step.number}`}
                  className={cn(
                    "h-9 w-9 rounded-full border text-[13px] font-semibold transition-all cursor-pointer",
                    idx === activeStep
                      ? "border-brand-orange bg-brand-orange-soft text-brand-orange"
                      : "border-border-soft bg-white text-ink-subtle hover:border-[#cfccc4] hover:text-ink"
                  )}
                >
                  {step.number}
                </button>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 3. SELECTED WORKS — Soft Rounded Band #F7F7F5 */}
      <section id="karya" className="w-full px-3 sm:px-6 md:px-8">
        <div className="mx-auto max-w-[1120px] rounded-[28px] md:rounded-[32px] bg-surface-soft px-5 sm:px-8 md:px-14 py-14 md:py-20">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-10 md:mb-12">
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
          </div>

          <div className="space-y-4 md:space-y-5">
            {projectsData.map((project) => (
              <Link
                key={project.slug}
                href={`/projects/${project.slug}`}
                className="block group"
              >
                <Card className="p-4 md:p-5 hover:border-[#d5d2ca] hover:shadow-sm flex flex-col md:flex-row items-stretch md:items-center gap-5 md:gap-7">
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
                        className="object-cover object-top transition-transform duration-300 group-hover:scale-105"
                      />
                    ) : (
                      <div className="flex h-full w-full items-center justify-center p-4 text-center">
                        <span
                          className="text-xs font-bold uppercase tracking-wider"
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
                      <ArrowUpRight className="h-5 w-5 shrink-0 text-ink-subtle group-hover:text-brand-orange transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                    </div>
                    <p className="text-sm leading-[1.6] text-ink-muted max-w-xl">
                      {project.summary[locale]}
                    </p>
                  </div>
                </Card>
              </Link>
            ))}
          </div>

          <div className="mt-10 text-center">
            <a href="#kontak">
              <Button variant="outline">
                {locale === "id" ? "Diskusi Proyek" : "Discuss a Project"}
              </Button>
            </a>
          </div>
        </div>
      </section>

      {/* 4. PENGALAMAN (2-Col Split Cards matching user's Figma edit) */}
      <section
        id="pengalaman"
        className="mx-auto max-w-[960px] px-5 md:px-8 py-16 md:py-20 space-y-6"
      >
        <h2 className="text-2xl md:text-[28px] font-bold text-ink">
          {locale === "id" ? "Pengalaman" : "Experience"}
        </h2>
        <div className="space-y-4">
          {experiencesData.map((exp) => (
            <Card
              key={exp.company}
              className="p-5 md:p-7 grid grid-cols-1 md:grid-cols-12 gap-3 md:gap-6 items-start"
            >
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
          ))}
        </div>
      </section>

      {/* 5. FAQ ACCORDION */}
      <section
        id="faq"
        className="mx-auto max-w-[960px] px-5 md:px-8 pt-2 pb-20 space-y-5"
      >
        <h2 className="text-2xl md:text-[26px] font-bold text-ink">
          {locale === "id" ? "Pertanyaan Umum" : "Frequently Asked Questions"}
        </h2>
        <div className="divide-y divide-border-soft border-t border-b border-border-soft">
          {faqsData.map((faq, idx) => {
            const isOpen = openFaq === idx;
            return (
              <div key={faq.question.id} className="py-5">
                <button
                  type="button"
                  onClick={() => setOpenFaq(isOpen ? null : idx)}
                  className="flex w-full items-center justify-between gap-4 text-left cursor-pointer"
                >
                  <span className="text-sm md:text-[15px] font-medium text-ink">
                    {faq.question[locale]}
                  </span>
                  <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full border border-border-soft bg-white text-brand-orange">
                    {isOpen ? (
                      <Minus className="h-4 w-4" />
                    ) : (
                      <Plus className="h-4 w-4" />
                    )}
                  </span>
                </button>
                {isOpen && (
                  <p className="mt-3 pr-10 text-sm leading-[1.65] text-ink-muted">
                    {faq.answer[locale]}
                  </p>
                )}
              </div>
            );
          })}
        </div>
      </section>
    </main>
  );
}
