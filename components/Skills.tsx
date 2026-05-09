"use client";

import { motion } from "framer-motion";
import { SectionTitle } from "./ui/SectionTitle";
import { GlassCard } from "./ui/GlassCard";
import { Brain, Megaphone, Monitor, CheckCircle2 } from "lucide-react";

const skillCategories = [
  {
    title: "IA & Automatisation",
    icon: Brain,
    color: "text-blue-400",
    skills: ["Agents IA", "Automatisation IA", "Chatbots", "Workflows intelligents", "IA vocale", "No-code Automation", "SaaS IA"]
  },
  {
    title: "Marketing Digital",
    icon: Megaphone,
    color: "text-purple-400",
    skills: ["Social Media Marketing", "Branding", "Publicité Digitale", "Création de contenu", "Acquisition clients"]
  },
  {
    title: "Tech & Stratégie",
    icon: Monitor,
    color: "text-blue-500",
    skills: ["Développement de produits", "SaaS", "UX/UI Thinking", "Gestion de projets tech", "Stratégie digitale"]
  }
];

export function Skills() {
  return (
    <section id="skills" className="py-24 bg-deep-black/50 relative">
      <div className="container px-4 mx-auto">
        <SectionTitle 
          title="Compétences" 
          subtitle="Une expertise multidisciplinaire au service de la transformation digitale."
        />

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {skillCategories.map((cat, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.1 }}
            >
              <GlassCard className="h-full border-t-2 border-t-white/10 hover:border-t-tech-blue/50 transition-colors">
                <div className="flex items-center gap-4 mb-6">
                  <div className={`p-3 rounded-xl bg-white/5 ${cat.color}`}>
                    <cat.icon size={28} />
                  </div>
                  <h3 className="text-xl font-bold">{cat.title}</h3>
                </div>
                
                <ul className="space-y-3">
                  {cat.skills.map((skill, j) => (
                    <li key={j} className="flex items-center gap-3 text-slate-400 hover:text-slate-200 transition-colors">
                      <CheckCircle2 className="w-5 h-5 text-tech-blue/60" />
                      <span>{skill}</span>
                    </li>
                  ))}
                </ul>
              </GlassCard>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
