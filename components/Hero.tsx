"use client";

import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ArrowRight, Sparkles, Cpu, Bot, Rocket, Globe } from "lucide-react";
import { cn } from "@/lib/utils";

const subtitles = [
  "Entrepreneur Tech",
  "Fondateur d'Agences Digitales",
  "Spécialiste en IA & Automatisation",
  "Créateur de Solutions Digitales",
  "Builder de Startups Technologiques",
];

export function Hero() {
  const [index, setIndex] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setIndex((prev) => (prev + 1) % subtitles.length);
    }, 3000);
    return () => clearInterval(timer);
  }, []);

  return (
    <section className="relative min-h-screen flex items-center justify-center pt-20 overflow-hidden">
      {/* Background Elements */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <FloatingIcon Icon={Cpu} className="top-[20%] left-[10%] text-tech-blue/20" delay={0} />
        <FloatingIcon Icon={Bot} className="top-[60%] left-[15%] text-futuristic-purple/20" delay={2} />
        <FloatingIcon Icon={Rocket} className="top-[30%] right-[15%] text-tech-blue/20" delay={1} />
        <FloatingIcon Icon={Globe} className="top-[70%] right-[10%] text-futuristic-purple/20" delay={3} />
        
        {/* Glow Spheres */}
        <div className="absolute top-1/4 left-1/4 w-64 h-64 bg-tech-blue/10 rounded-full blur-[100px]" />
        <div className="absolute bottom-1/4 right-1/4 w-64 h-64 bg-futuristic-purple/10 rounded-full blur-[100px]" />
      </div>

      <div className="container px-4 mx-auto text-center relative z-10">
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8 }}
          className="inline-flex items-center gap-2 px-4 py-2 rounded-full glass mb-8 text-sm font-medium text-tech-blue border border-tech-blue/20"
        >
          <Sparkles className="w-4 h-4" />
          <span>Innovation & Intelligence Artificielle</span>
        </motion.div>

        <motion.h1
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="text-6xl md:text-8xl font-bold mb-6 tracking-tight"
        >
          Michel <span className="text-gradient">Soro</span>
        </motion.h1>

        <div className="h-12 md:h-16 mb-8">
          <AnimatePresence mode="wait">
            <motion.p
              key={index}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.5 }}
              className="text-2xl md:text-4xl text-slate-300 font-medium"
            >
              {subtitles[index]}
            </motion.p>
          </AnimatePresence>
        </div>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.4 }}
          className="text-lg md:text-xl text-slate-400 max-w-2xl mx-auto mb-10 leading-relaxed"
        >
          Je conçois des systèmes intelligents basés sur l’IA, des agents IA, des automatisations avancées et des solutions digitales destinées aux entreprises africaines.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.6 }}
          className="flex flex-col sm:flex-row items-center justify-center gap-4"
        >
          <button className="group relative px-8 py-4 bg-tech-blue rounded-full font-bold text-white transition-all hover:scale-105 active:scale-95 glow-blue">
            <span className="flex items-center gap-2">
              Me contacter <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
            </span>
          </button>
          <button className="px-8 py-4 glass rounded-full font-bold text-white transition-all hover:bg-white/5 active:scale-95">
            Voir mes projets
          </button>
        </motion.div>
      </div>
    </section>
  );
}

function FloatingIcon({ Icon, className, delay = 0 }: { Icon: React.ElementType, className?: string, delay?: number }) {
  return (
    <motion.div
      initial={{ y: 0 }}
      animate={{ y: [-20, 20, -20] }}
      transition={{
        duration: 6,
        repeat: Infinity,
        delay,
        ease: "easeInOut",
      }}
      className={cn("absolute", className)}
    >
      <Icon size={48} />
    </motion.div>
  );
}
