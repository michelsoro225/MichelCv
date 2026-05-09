"use client";

import { motion } from "framer-motion";
import { SectionTitle } from "./ui/SectionTitle";
import { GlassCard } from "./ui/GlassCard";
import { ExternalLink, Code, ArrowUpRight } from "lucide-react";
import Image from "next/image";

const projects = [
  {
    title: "Menuscan",
    description: "Plateforme de menus digitaux destinée aux restaurants pour moderniser la commande.",
    image: "/project_menuscan.png",
    tags: ["SaaS", "Next.js", "QR Code"],
    link: "#"
  },
  {
    title: "Plateforme d'agents IA no-code",
    description: "Création d'une plateforme permettant aux entreprises africaines de créer des agents IA intelligents.",
    image: "/project_ai_platform.png",
    tags: ["IA", "No-code", "Python"],
    link: "#"
  },
  {
    title: "Marketplace intelligente",
    description: "Centre commercial digital avec automatisation et portefeuille virtuel intégré.",
    image: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&q=80&w=800",
    tags: ["E-commerce", "Fintech", "Automation"],
    link: "#"
  },
  {
    title: "Assistant IA personnel",
    description: "Application intelligente connectée aux banques et données utilisateurs pour une gestion automatisée.",
    image: "https://images.unsplash.com/photo-1550751827-4bd374c3f58b?auto=format&fit=crop&q=80&w=800",
    tags: ["AI", "Security", "Banking"],
    link: "#"
  }
];

export function Projects() {
  return (
    <section id="projects" className="py-24 relative">
      <div className="container px-4 mx-auto">
        <SectionTitle 
          title="Mes Projets" 
          subtitle="Une sélection de solutions innovantes conçues pour l'avenir."
        />

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {projects.map((project, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.1 }}
              className="group"
            >
              <GlassCard className="p-0 overflow-hidden border-white/5 hover:border-tech-blue/30 transition-colors">
                <div className="relative aspect-video overflow-hidden">
                  <Image 
                    src={project.image} 
                    alt={project.title} 
                    fill
                    className="object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-deep-black/80 via-transparent to-transparent" />
                  <div className="absolute top-4 right-4">
                    <div className="p-2 glass rounded-full opacity-0 group-hover:opacity-100 transition-opacity">
                      <ArrowUpRight className="w-5 h-5" />
                    </div>
                  </div>
                </div>
                
                <div className="p-6">
                  <div className="flex flex-wrap gap-2 mb-4">
                    {project.tags.map((tag, j) => (
                      <span key={j} className="text-[10px] uppercase tracking-widest px-2 py-1 rounded bg-tech-blue/10 text-tech-blue border border-tech-blue/20">
                        {tag}
                      </span>
                    ))}
                  </div>
                  <h3 className="text-2xl font-bold mb-2 group-hover:text-tech-blue transition-colors">
                    {project.title}
                  </h3>
                  <p className="text-slate-400 mb-6 line-clamp-2">
                    {project.description}
                  </p>
                  
                  <div className="flex items-center gap-4">
                    <button className="flex items-center gap-2 text-sm font-medium hover:text-tech-blue transition-colors">
                      <ExternalLink size={18} />
                      <span>Voir le projet</span>
                    </button>
                  </div>
                </div>
              </GlassCard>
            </motion.div>
          ))}
        </div>

        <div className="mt-16 text-center">
          <button className="px-8 py-3 glass rounded-full font-semibold hover:bg-white/5 transition-all">
            Voir plus de projets
          </button>
        </div>
      </div>
    </section>
  );
}
