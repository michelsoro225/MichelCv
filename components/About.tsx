"use client";

import { motion } from "framer-motion";
import { SectionTitle } from "./ui/SectionTitle";
import { GlassCard } from "./ui/GlassCard";
import Image from "next/image";

export function About() {
  return (
    <section id="about" className="py-24 relative">
      <div className="container px-4 mx-auto">
        <SectionTitle 
          title="À propos de moi" 
          subtitle="Découvrez mon parcours et ma passion pour l'innovation technologique."
          align="left"
        />

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="relative"
          >
            <div className="relative z-10 rounded-3xl overflow-hidden border border-white/10 shadow-2xl">
              <Image 
                src="/MichelCV.png" 
                alt="Michel Soro" 
                width={600} 
                height={800}
                className="w-full object-cover hover:scale-105 transition-transform duration-700"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-deep-black/60 to-transparent" />
            </div>
            
            {/* Glass decoration */}
            <div className="absolute -bottom-6 -right-6 w-48 h-48 glass rounded-2xl -z-10 animate-pulse" />
            <div className="absolute -top-6 -left-6 w-32 h-32 bg-tech-blue/20 rounded-full blur-3xl -z-10" />
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="space-y-6"
          >
            <GlassCard className="border-l-4 border-l-tech-blue bg-white/5">
              <p className="text-xl text-slate-200 leading-relaxed italic">
                "Je suis Michel Soro, entrepreneur tech passionné par l’intelligence artificielle, l’automatisation et les technologies du futur."
              </p>
            </GlassCard>

            <div className="space-y-4 text-slate-400 leading-relaxed text-lg">
              <p>
                Je conçois des solutions digitales innovantes destinées à aider les entreprises à automatiser leurs processus, améliorer leur relation client et accélérer leur croissance grâce aux technologies intelligentes.
              </p>
              <p>
                Mon objectif est de bâtir des solutions technologiques à fort impact pour l’Afrique, en démocratisant les agents IA, les systèmes d’automatisation et les plateformes SaaS innovantes.
              </p>
            </div>

            <div className="grid grid-cols-2 gap-4 pt-6">
              <div className="p-4 glass rounded-xl text-center">
                <div className="text-3xl font-bold text-gradient">3+</div>
                <div className="text-sm text-slate-500 uppercase tracking-wider">Agences Fondées</div>
              </div>
              <div className="p-4 glass rounded-xl text-center">
                <div className="text-3xl font-bold text-gradient">50+</div>
                <div className="text-sm text-slate-500 uppercase tracking-wider">Projets Livrés</div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
