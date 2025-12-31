import { CONTENT } from "@/lib/content";
import { Check } from "lucide-react";
import CrossPlatformImg from "@/assets/crossplatform.jpg";

export default function Formats() {
  return (
    <section id="formats" className="py-24 relative overflow-hidden">
      <div className="container mx-auto px-4 relative z-10 flex flex-col lg:flex-row items-center gap-16">
        <div className="flex-1 order-2 lg:order-1">
          <div className="relative rounded-2xl overflow-hidden border border-border shadow-2xl">
            <div className="absolute inset-0 bg-primary/10 mix-blend-overlay" />
            <img 
              src={CrossPlatformImg} 
              alt="Supported Devices" 
              className="w-full h-auto object-cover"
            />
          </div>
        </div>

        <div className="flex-1 order-1 lg:order-2">
          <h2 className="text-3xl md:text-5xl font-bold mb-6">
            {CONTENT.formats.title}
          </h2>
          <p className="text-xl text-muted-foreground mb-8">
            {CONTENT.formats.description}
          </p>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-8">
            <div>
              <h3 className="text-lg font-bold text-primary mb-4 flex items-center gap-2">
                Video Formats
              </h3>
              <ul className="space-y-3">
                {CONTENT.formats.video.map((fmt) => (
                  <li key={fmt} className="flex items-center gap-3">
                    <div className="w-6 h-6 rounded-full bg-primary/20 flex items-center justify-center text-primary">
                      <Check size={14} />
                    </div>
                    <span className="font-mono">{fmt}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <h3 className="text-lg font-bold text-primary mb-4 flex items-center gap-2">
                GPS Data
              </h3>
              <ul className="space-y-3">
                {CONTENT.formats.gps.map((fmt) => (
                  <li key={fmt} className="flex items-center gap-3">
                    <div className="w-6 h-6 rounded-full bg-primary/20 flex items-center justify-center text-primary">
                      <Check size={14} />
                    </div>
                    <span className="font-mono">{fmt}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
