"use client";

import { motion } from "framer-motion";
import { SectionTitle } from "./ui/SectionTitle";
import { GlassCard } from "./ui/GlassCard";
import { Phone, Mail, MessageCircle, Camera, Globe, Send } from "lucide-react";
import { cn } from "@/lib/utils";

export function Vision() {
  return (
    <section className="py-24 relative overflow-hidden bg-gradient-to-b from-transparent to-tech-blue/5">
      <div className="container px-4 mx-auto text-center">
        <SectionTitle 
          title="Ma Vision" 
        />
        
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 1 }}
          className="max-w-4xl mx-auto"
        >
          <p className="text-3xl md:text-5xl font-bold leading-tight text-gradient">
            "Je souhaite bâtir des entreprises technologiques africaines capables d'utiliser l'IA pour transformer la manière dont les entreprises travaillent, vendent et automatisent leurs opérations."
          </p>
          
          <div className="mt-12 flex justify-center gap-4">
            <div className="w-2 h-2 rounded-full bg-tech-blue animate-bounce" />
            <div className="w-2 h-2 rounded-full bg-futuristic-purple animate-bounce delay-100" />
            <div className="w-2 h-2 rounded-full bg-tech-blue animate-bounce delay-200" />
          </div>
        </motion.div>
      </div>
    </section>
  );
}

export function Contact() {
  return (
    <section id="contact" className="py-24 relative">
      <div className="container px-4 mx-auto">
        <div className="max-w-5xl mx-auto">
          <GlassCard className="p-12 md:p-20 relative overflow-hidden text-center bg-white/5 border-white/10">
            <SectionTitle 
              title="Travaillons ensemble" 
              subtitle="Vous souhaitez collaborer, créer un projet technologique ou automatiser votre entreprise ? Contactez-moi."
            />

            <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mt-12">
              <ContactButton 
                icon={Phone} 
                label="Appeler" 
                value="+225 05 54 02 35 12" 
                href="tel:+2250554023512"
                color="blue"
              />
              <ContactButton 
                icon={MessageCircle} 
                label="WhatsApp" 
                value="+225 07 09 54 25 20" 
                href="https://wa.me/2250709542520"
                color="green"
              />
              <ContactButton 
                icon={Mail} 
                label="Email" 
                value="michelsorogoal@gmail.com" 
                href="mailto:michelsorogoal@gmail.com"
                color="purple"
              />
            </div>

            <div className="mt-20">
              <h4 className="text-xl font-bold mb-8">Retrouvez-moi</h4>
              <div className="flex justify-center gap-6">
                <SocialIcon Icon={MessageCircle} href="#" />
                <SocialIcon Icon={Camera} href="#" />
                <SocialIcon Icon={Send} href="#" />
                <SocialIcon Icon={Globe} href="#" />
                <SocialIcon Icon={MessageCircle} href="#" /> 
              </div>
            </div>
            
            {/* Decoration */}
            <div className="absolute top-0 left-0 w-64 h-64 bg-tech-blue/10 rounded-full blur-[100px] -z-10" />
            <div className="absolute bottom-0 right-0 w-64 h-64 bg-futuristic-purple/10 rounded-full blur-[100px] -z-10" />
          </GlassCard>
        </div>
      </div>
    </section>
  );
}

function ContactButton({ icon: Icon, label, value, href, color }: { icon: React.ElementType, label: string, value: string, href: string, color: "blue" | "green" | "purple" }) {
  const colors = {
    blue: "text-blue-400 group-hover:bg-blue-400/10",
    green: "text-green-400 group-hover:bg-green-400/10",
    purple: "text-purple-400 group-hover:bg-purple-400/10",
  };
  
  return (
    <a 
      href={href}
      className="group flex flex-col items-center p-6 rounded-2xl border border-white/5 bg-white/2 transition-all hover:border-white/20 hover:scale-105"
    >
      <div className={cn("p-4 rounded-xl mb-4 transition-colors", (colors as any)[color])}>
        <Icon size={32} />
      </div>
      <span className="text-sm text-slate-500 uppercase tracking-widest font-bold mb-1">{label}</span>
      <span className="text-slate-200 font-medium break-all">{value}</span>
    </a>
  );
}

function SocialIcon({ Icon, href }: { Icon: any, href: string }) {
  return (
    <a 
      href={href}
      className="p-4 glass rounded-full text-slate-400 hover:text-white hover:scale-110 transition-all hover:shadow-[0_0_15px_rgba(255,255,255,0.1)]"
    >
      <Icon size={24} />
    </a>
  );
}
