import { Header } from "@/components/Header";
import { Hero } from "@/components/Hero";
import { Stats } from "@/components/Stats";
import { AllianceSegments } from "@/components/AllianceSegments";
import { Footer } from "@/components/Footer";

export default function Home() {
  return (
    <div className="min-h-screen flex flex-col bg-[#181A1E]">
      <Header />
      <main className="flex-1">
        <Hero />
        <Stats />
        <AllianceSegments />
      </main>
      <Footer />
    </div>
  );
}
