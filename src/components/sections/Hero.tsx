import { Button } from "@/components/ui/button";
import { CONTENT } from "@/lib/content";
import { motion } from "framer-motion";
import HeroImage from "@/assets/hero.jpg";

export default function Hero() {
  const scrollToContact = () => {
    const element = document.querySelector("#contact");
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <section
      id="hero"
      className="relative min-h-screen flex items-center pt-20 overflow-hidden"
    >
      {/* Background with overlay */}
      <div className="absolute inset-0 z-0">
        <div className="absolute inset-0 bg-gradient-to-b from-background via-background/90 to-background z-10" />
        <img
          src={HeroImage}
          alt="WebDashcam Dashboard"
          className="w-full h-full object-cover opacity-40"
        />
      </div>

      <div className="container mx-auto px-4 relative z-20 flex flex-col md:flex-row items-center gap-12">
        <motion.div
          initial={{ opacity: 0, x: -50 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8 }}
          className="flex-1 text-center md:text-left"
        >
          <h1 className="text-4xl md:text-6xl font-display font-bold leading-tight mb-6">
            <span className="text-primary">Open</span> Your Dashcam
            <br />
            Videos in the <span className="text-primary">Browser</span>
          </h1>
          <p className="text-lg md:text-xl text-muted-foreground mb-8 max-w-xl mx-auto md:mx-0">
            {CONTENT.hero.subtitle}
          </p>
          <div className="flex flex-col sm:flex-row items-center gap-4 justify-center md:justify-start">
            <Button 
              size="lg" 
              className="text-lg px-8 shadow-lg shadow-primary/20 hover:shadow-primary/40 transition-all"
              onClick={scrollToContact}
            >
              {CONTENT.hero.cta.primary}
            </Button>
            {/* Secondary button removed as requested */}
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, scale: 0.8, y: 50 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="flex-1 w-full max-w-2xl"
        >
          <div className="relative rounded-xl overflow-hidden border border-primary/20 shadow-2xl shadow-primary/10 bg-card/50 backdrop-blur-sm p-2">
             <img
              src={HeroImage}
              alt="WebDashcam Interface"
              className="w-full rounded-lg"
            />
            {/* Overlay UI elements simulation */}
            <div className="absolute top-4 right-4 bg-background/80 backdrop-blur p-2 rounded border border-border text-xs font-mono text-primary">
              GPS: LOCKED
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
