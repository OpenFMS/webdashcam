import Navbar from "@/components/Navbar";
import Hero from "@/components/sections/Hero";
import Features from "@/components/sections/Features";
import Privacy from "@/components/sections/Privacy";
import Formats from "@/components/sections/Formats";
import Compare from "@/components/sections/Compare";
import Contact from "@/components/sections/Contact";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <div className="min-h-screen bg-background text-foreground font-sans">
      <Navbar />
      <main>
        <Hero />
        <Features />
        <Privacy />
        <Formats />
        <Compare />
        <Contact />
      </main>
      <Footer />
    </div>
  );
}
