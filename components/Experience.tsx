"use client";

import { motion } from "framer-motion";
import { SectionTitle } from "./ui/SectionTitle";
import { GlassCard } from "./ui/GlassCard";
import { Briefcase, Zap, Target } from "lucide-react";

const experiences = [
  {
    company: "KOROSENAIL",
    role: "Fondateur",
    icon: Zap,
    color: "text-blue-400",
    description: "Agence spécialisée dans la création de systèmes d’automatisation par l’intelligence artificielle, agents IA, automatisation des workflows et solutions intelligentes pour entreprises.",
    period: "Depuis 2024"
  },
  {
    company: "HIBIKI Agency",
    role: "Fondateur",
    icon: Target,
    color: "text-purple-400",
    description: "Agence spécialisée en marketing digital, création de contenu, stratégies de visibilité, branding, communication digitale et acquisition clients.",
    period: "Depuis 2023"
  },
  {
    company: "Menuscan",
    role: "Co-fondateur",
    icon: Briefcase,
    color: "text-blue-500",
    description: "Système de création de menus digitaux pour restaurants permettant de digitaliser l’expérience client et moderniser les processus de commande.",
    period: "Depuis 2022"
  }
];

export function Experience() {
  return (
    <section id="experience" className="py-24 relative overflow-hidden">
      <div className="container px-4 mx-auto">
        <SectionTitle 
          title="Mes Entreprises & Expériences" 
          subtitle="Un parcours dédié à la création de valeur par la technologie."
        />

        <div className="relative max-w-4xl mx-auto">
          {/* Vertical Line */}
          <div className="absolute left-0 md:left-1/2 top-0 bottom-0 w-px bg-gradient-to-b from-tech-blue/50 via-futuristic-purple/50 to-transparent md:-translate-x-1/2" />

          <div className="space-y-16">
            {experiences.map((exp, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: index * 0.2 }}
                className={`relative flex flex-col md:flex-row items-center gap-8 ${
                  index % 2 === 0 ? "md:flex-row-reverse" : ""
                }`}
              >
                {/* Dot */}
                <div className="absolute left-0 md:left-1/2 w-4 h-4 bg-deep-black border-2 border-tech-blue rounded-full md:-translate-x-1/2 z-20 shadow-[0_0_10px_rgba(59,130,246,0.5)]" />

                {/* Content Card */}
                <div className="w-full md:w-[45%] ml-8 md:ml-0">
                  <GlassCard hoverGlow={index % 2 === 0 ? "blue" : "purple"} className="relative overflow-hidden group">
                    <div className="flex items-center gap-4 mb-4">
                      <div className={`p-3 rounded-xl bg-white/5 ${exp.color}`}>
                        <exp.icon size={24} />
                      </div>
                      <div>
                        <h3 className="text-xl font-bold">{exp.company}</h3>
                        <p className="text-sm text-slate-400 font-medium">{exp.role} • {exp.period}</p>
                      </div>
                    </div>
                    <p className="text-slate-400 leading-relaxed italic">
                      {exp.description}
                    </p>
                    
                    {/* Background decoration */}
                    <div className="absolute top-0 right-0 w-32 h-32 bg-gradient-to-br from-white/5 to-transparent -z-10 translate-x-16 -translate-y-16 group-hover:translate-x-12 group-hover:-translate-y-12 transition-transform duration-500" />
                  </GlassCard>
                </div>
                
                {/* Spacer for MD screens */}
                <div className="hidden md:block w-[45%]" />
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
