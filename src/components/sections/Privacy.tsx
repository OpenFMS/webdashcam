import { CONTENT } from "@/lib/content";
import { Shield, Lock, Cpu, ServerOff } from "lucide-react";
import PrivacyImg from "@/assets/privacy.jpg";
import { motion } from "framer-motion";

export default function Privacy() {
  return (
    <section id="privacy" className="py-24 bg-card relative overflow-hidden">
      {/* Background decoration */}
      <div className="absolute top-0 right-0 w-1/2 h-full bg-primary/5 blur-3xl rounded-full translate-x-1/2" />
      
      <div className="container mx-auto px-4 relative z-10">
        <div className="flex flex-col lg:flex-row items-center gap-16">
          
          {/* Visual Column */}
          <motion.div 
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="flex-1 w-full"
          >
            <div className="relative">
              <div className="absolute -inset-4 bg-primary/20 blur-xl rounded-full opacity-50 animate-pulse" />
              <div className="relative rounded-2xl overflow-hidden border border-primary/30 shadow-2xl shadow-primary/10">
                <img 
                  src={PrivacyImg} 
                  alt="Privacy Shield" 
                  className="w-full h-auto object-cover hover:scale-105 transition-transform duration-700"
                />
                <div className="absolute bottom-0 left-0 right-0 p-6 bg-gradient-to-t from-background via-background/80 to-transparent">
                  <div className="flex items-center gap-3 text-primary font-mono text-sm font-bold border border-primary/30 bg-primary/10 w-fit px-3 py-1 rounded-full backdrop-blur-md">
                    <Shield size={16} />
                    SECURE ENCLAVE ACTIVE
                  </div>
                </div>
              </div>
            </div>
          </motion.div>

          {/* Content Column */}
          <motion.div 
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="flex-1"
          >
            <h2 className="text-3xl md:text-5xl font-bold mb-6">
              {CONTENT.privacy.title}
            </h2>
            <p className="text-xl text-muted-foreground mb-10 leading-relaxed">
              {CONTENT.privacy.subtitle}
            </p>

            <div className="space-y-8">
              {CONTENT.privacy.features.map((feature, index) => (
                <div key={index} className="flex gap-5">
                  <div className="flex-shrink-0 w-12 h-12 rounded-xl bg-secondary flex items-center justify-center text-primary border border-primary/20">
                    {index === 0 && <ServerOff size={24} />}
                    {index === 1 && <Cpu size={24} />}
                    {index === 2 && <Lock size={24} />}
                  </div>
                  <div>
                    <h3 className="text-xl font-bold mb-2">{feature.title}</h3>
                    <p className="text-muted-foreground">{feature.description}</p>
                  </div>
                </div>
              ))}
            </div>
          </motion.div>

        </div>
      </div>
    </section>
  );
}
