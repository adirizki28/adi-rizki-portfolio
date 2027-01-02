import { Navbar } from "@/components/navbar";
import { HomeContent } from "@/components/home-content";
import { Footer } from "@/components/footer";
import { SectionDots } from "@/components/section-dots";
import { fetchPublicPortfolioData } from "@/lib/supabase/portfolio-queries";

export const dynamic = "force-dynamic";

export default async function HomePage() {
  const { projects, experiences, faqs, explorations } =
    await fetchPublicPortfolioData();

  return (
    <div className="min-h-screen bg-white">
      <Navbar />
      <SectionDots />
      <HomeContent
        projects={projects}
        experiences={experiences}
        faqs={faqs}
        explorations={explorations}
      />
      <Footer />
    </div>
  );
}
