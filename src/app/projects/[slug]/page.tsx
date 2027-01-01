import { notFound } from "next/navigation";
import { Navbar } from "@/components/navbar";
import { CaseStudyContent } from "@/components/case-study-content";
import { Footer } from "@/components/footer";
import { fetchProjectBySlug } from "@/lib/supabase/portfolio-queries";

export const dynamic = "force-dynamic";

export default async function ProjectDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const { project, otherProjects } = await fetchProjectBySlug(slug);
  if (!project) notFound();

  return (
    <div className="min-h-screen bg-white">
      <Navbar isSubpage />
      <CaseStudyContent project={project} otherProjects={otherProjects} />
      <Footer />
    </div>
  );
}
