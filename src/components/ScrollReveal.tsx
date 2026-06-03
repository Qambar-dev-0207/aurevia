"use client";

import { motion } from "framer-motion";
import React from "react";

interface ScrollRevealProps {
  children: React.ReactNode;
  variant?: "fade" | "fade-up" | "fade-down" | "fade-left" | "fade-right" | "scale";
  delay?: number;
  duration?: number;
  threshold?: number;
  once?: boolean;
  className?: string;
}

export default function ScrollReveal({
  children,
  variant = "fade-up",
  delay = 0,
  duration = 0.8,
  threshold = 0.1,
  once = true,
  className = "",
}: ScrollRevealProps) {
  const directions = {
    fade: { hidden: { opacity: 0 }, visible: { opacity: 1 } },
    "fade-up": { hidden: { opacity: 0, y: 40 }, visible: { opacity: 1, y: 0 } },
    "fade-down": { hidden: { opacity: 0, y: -40 }, visible: { opacity: 1, y: 0 } },
    "fade-left": { hidden: { opacity: 0, x: 40 }, visible: { opacity: 1, x: 0 } },
    "fade-right": { hidden: { opacity: 0, x: -40 }, visible: { opacity: 1, x: 0 } },
    scale: { hidden: { opacity: 0, scale: 0.95 }, visible: { opacity: 1, scale: 1 } },
  };

  const variants = {
    hidden: directions[variant]?.hidden || { opacity: 0 },
    visible: {
      ...directions[variant]?.visible || { opacity: 1 },
      transition: {
        type: "spring" as const,
        stiffness: 80,
        damping: 15,
        mass: 0.8,
        delay,
        duration,
      },
    },
  };

  return (
    <motion.div
      initial="hidden"
      whileInView="visible"
      viewport={{ once, amount: threshold }}
      variants={variants}
      className={className}
    >
      {children}
    </motion.div>
  );
}
