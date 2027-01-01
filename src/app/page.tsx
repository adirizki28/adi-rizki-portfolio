import { Navbar } from "@/components/navbar";
import { HomeContent } from "@/components/home-content";
import { Footer } from "@/components/footer";

export default function HomePage() {
  return (
    <div className="min-h-screen bg-white">
      <Navbar />
      <HomeContent />
      <Footer />
    </div>
  );
}
