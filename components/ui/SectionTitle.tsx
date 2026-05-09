"use client";

import { motion } from "framer-motion";
import { cn } from "@/lib/utils";

interface SectionTitleProps {
  title: string;
  subtitle?: string;
  className?: string;
  align?: "left" | "center";
}

export function SectionTitle({ title, subtitle, className, align = "center" }: SectionTitleProps) {
  return (
    <div className={cn(
      "mb-12 space-y-4",
      align === "center" ? "text-center" : "text-left",
      className
    )}>
      <motion.h2
        initial={{ opacity: 0, x: align === "center" ? 0 : -20 }}
        whileInView={{ opacity: 1, x: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6 }}
        className="text-3xl md:text-5xl font-bold tracking-tight"
      >
        {title}
        <span className="block h-1 w-20 bg-gradient-to-r from-tech-blue to-futuristic-purple mt-4 mx-auto md:mx-0 rounded-full" 
              style={{ margin: align === "center" ? "1rem auto 0" : "1rem 0 0" }} />
      </motion.h2>
      {subtitle && (
        <motion.p
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="text-slate-400 text-lg max-w-2xl mx-auto md:mx-0"
          style={{ margin: align === "center" ? "0 auto" : "0" }}
        >
          {subtitle}
        </motion.p>
      )}
    </div>
  );
}
