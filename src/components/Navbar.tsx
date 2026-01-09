import { useState, useEffect } from "react";
import { CONTENT } from "@/lib/content";
import { cn } from "@/lib/utils";

import Logo from "@/assets/logo.png";

export default function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 10);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <nav
      className={cn(
        "fixed top-0 left-0 right-0 z-50 transition-all duration-300 border-b border-transparent",
        isScrolled
          ? "bg-background/80 backdrop-blur-md border-border/40 py-2 shadow-lg"
          : "bg-transparent py-4"
      )}
    >
      <div className="container mx-auto px-4 flex items-center justify-between">
        <div className="flex items-center gap-2">
          <img src={Logo} alt="WebDashcam Logo" className="w-10 h-10 object-contain" />
          <span className="font-display text-xl font-bold tracking-tight">
            {CONTENT.header.logo}
          </span>
        </div>
      </div>
    </nav>
  );
}
