import { notFound } from "next/navigation";
import { Navbar } from "@/components/navbar";
import { CaseStudyContent } from "@/components/case-study-content";
import { Footer } from "@/components/footer";
import { projectsData } from "@/data/portfolio";

export function generateStaticParams() {
  return projectsData.map((p) => ({ slug: p.slug }));
}

export default async function ProjectDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const project = projectsData.find((p) => p.slug === slug);
  if (!project) notFound();

  const otherProjects = projectsData
    .filter((p) => p.slug !== slug)
    .slice(0, 2);

  return (
    <div className="min-h-screen bg-white">
      <Navbar isSubpage />
      <CaseStudyContent project={project} otherProjects={otherProjects} />
      <Footer />
    </div>
  );
}
