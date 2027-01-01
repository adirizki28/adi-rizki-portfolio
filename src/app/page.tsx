import { Navbar } from "@/components/navbar";
import { HomeContent } from "@/components/home-content";
import { Footer } from "@/components/footer";
import { SectionDots } from "@/components/section-dots";

export default function HomePage() {
  return (
    <div className="min-h-screen bg-white">
      <Navbar />
      <SectionDots />
      <HomeContent />
      <Footer />
    </div>
  );
}
