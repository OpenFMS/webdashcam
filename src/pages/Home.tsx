import Navbar from "@/components/Navbar";
import Hero from "@/components/sections/Hero";
import Download from "@/components/sections/Download";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <div className="min-h-screen bg-background text-foreground font-sans">
      <Navbar />
      <main>
        <Hero />
        <Download />
      </main>
      <Footer />
    </div>
  );
}
