"use client";

import { motion } from "framer-motion";
import { cn } from "@/lib/utils";

interface GlassCardProps {
  children: React.ReactNode;
  className?: string;
  hoverGlow?: "blue" | "purple" | "none";
}

export function GlassCard({ children, className, hoverGlow = "none" }: GlassCardProps) {
  const glowClasses = {
    blue: "hover:shadow-[0_0_30px_rgba(59,130,246,0.2)]",
    purple: "hover:shadow-[0_0_30px_rgba(139,92,246,0.2)]",
    none: "",
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      whileHover={{ y: -5 }}
      transition={{ duration: 0.5 }}
      className={cn(
        "glass rounded-2xl p-6 transition-all duration-300",
        glowClasses[hoverGlow],
        className
      )}
    >
      {children}
    </motion.div>
  );
}
