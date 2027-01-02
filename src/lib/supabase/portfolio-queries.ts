import { createServerSupabase } from "./server";
import type {
  ProjectItem,
  ExperienceItem,
  FaqItem,
  ExplorationItem,
} from "@/data/portfolio";

export function mapProjectRow(row: Record<string, unknown>): ProjectItem {
  const titleId = String(row.title_id || "");
  const titleEn = String(row.title_en || titleId);
  const categoryId = String(row.category_id || "UI/UX Design");
  const categoryEn = String(row.category_en || categoryId);
  const summaryId = String(row.summary_id || "");
  const summaryEn = String(row.summary_en || summaryId);
  const aboutId = String(row.about_id || summaryId);
  const aboutEn = String(row.about_en || aboutId);
  const challengeId = String(row.challenge_id || "-");
  const challengeEn = String(row.challenge_en || challengeId);
  const processId = String(row.process_id || "-");
  const processEn = String(row.process_en || processId);
  const resultId = String(row.result_id || "-");
  const resultEn = String(row.result_en || resultId);
  const quoteId = String(row.quote_id || "");
  const quoteEn = String(row.quote_en || quoteId);
  const respId = String(row.responsibilities_id || "");
  const respEn = String(row.responsibilities_en || respId);
  const accentBg = String(row.accent_bg || "#F7F7F5");
  const accentText = String(row.accent_text || "#1F1E1C");
  const thumbnailUrl = row.thumbnail_url ? String(row.thumbnail_url) : undefined;

  return {
    slug: String(row.slug || row.id),
    featured: Boolean(row.featured),
    image: thumbnailUrl,
    thumbBg: accentBg,
    thumbBorder: "#ECEAE5",
    thumbText: accentText,
    client: String(row.client_name || titleId),
    duration: {
      id: String(row.duration_id || "-"),
      en: String(row.duration_en || row.duration_id || "-"),
    },
    category: { id: categoryId, en: categoryEn },
    title: { id: titleId, en: titleEn },
    summary: { id: summaryId, en: summaryEn },
    about: { id: aboutId, en: aboutEn },
    challenge: { id: challengeId, en: challengeEn },
    process: { id: processId, en: processEn },
    result: { id: resultId, en: resultEn },
    quote: { id: quoteId, en: quoteEn },
    responsibilities: { id: respId, en: respEn },
    tools: Array.isArray(row.tools) ? (row.tools as string[]) : ["Figma"],
  };
}

export async function fetchPublicPortfolioData(): Promise<{
  projects: ProjectItem[];
  experiences: ExperienceItem[];
  faqs: FaqItem[];
  explorations: ExplorationItem[];
}> {
  const supabase = createServerSupabase();
  if (!supabase) {
    return { projects: [], experiences: [], faqs: [], explorations: [] };
  }

  const [pRes, eRes, fRes, xRes] = await Promise.all([
    supabase
      .from("projects")
      .select("*")
      .eq("published", true)
      .order("sort_order", { ascending: true })
      .order("created_at", { ascending: false }),
    supabase
      .from("experiences")
      .select("*")
      .order("sort_order", { ascending: true })
      .order("created_at", { ascending: false }),
    supabase
      .from("faqs")
      .select("*")
      .order("sort_order", { ascending: true })
      .order("created_at", { ascending: false }),
    supabase
      .from("explorations")
      .select("*")
      .eq("published", true)
      .order("sort_order", { ascending: true })
      .order("created_at", { ascending: false }),
  ]);

  const projects: ProjectItem[] =
    !pRes.error && pRes.data
      ? pRes.data.map((r) => mapProjectRow(r as Record<string, unknown>))
      : [];

  const experiences: ExperienceItem[] =
    !eRes.error && eRes.data
      ? eRes.data.map((r) => ({
          company: String(r.company || ""),
          role: {
            id: String(r.role_id || ""),
            en: String(r.role_en || r.role_id || ""),
          },
          description: {
            id: String(r.description_id || ""),
            en: String(r.description_en || r.description_id || ""),
          },
          period: {
            id: String(r.period_id || ""),
            en: String(r.period_en || r.period_id || ""),
          },
        }))
      : [];

  const faqs: FaqItem[] =
    !fRes.error && fRes.data
      ? fRes.data.map((r) => ({
          question: {
            id: String(r.question_id || ""),
            en: String(r.question_en || r.question_id || ""),
          },
          answer: {
            id: String(r.answer_id || ""),
            en: String(r.answer_en || r.answer_id || ""),
          },
        }))
      : [];

  const explorations: ExplorationItem[] =
    !xRes.error && xRes.data
      ? xRes.data.map((r) => ({
          id: String(r.id),
          title: {
            id: String(r.title_id || ""),
            en: String(r.title_en || r.title_id || ""),
          },
          category: {
            id: String(r.category_id || "UI Exploration"),
            en: String(r.category_en || r.category_id || "UI Exploration"),
          },
          caption: {
            id: String(r.caption_id || ""),
            en: String(r.caption_en || r.caption_id || ""),
          },
          imageUrl: String(r.image_url || ""),
          externalUrl: r.external_url ? String(r.external_url) : undefined,
        }))
      : [];

  return { projects, experiences, faqs, explorations };
}

export async function fetchProjectBySlug(slug: string): Promise<{
  project: ProjectItem | null;
  otherProjects: ProjectItem[];
}> {
  const supabase = createServerSupabase();
  if (!supabase) return { project: null, otherProjects: [] };

  const { data: rows, error } = await supabase
    .from("projects")
    .select("*")
    .eq("published", true)
    .order("sort_order", { ascending: true })
    .order("created_at", { ascending: false });

  if (error || !rows) return { project: null, otherProjects: [] };

  const all = rows.map((r) => mapProjectRow(r as Record<string, unknown>));
  const project = all.find((p) => p.slug === slug) || null;
  const otherProjects = all.filter((p) => p.slug !== slug).slice(0, 2);
  return { project, otherProjects };
}
