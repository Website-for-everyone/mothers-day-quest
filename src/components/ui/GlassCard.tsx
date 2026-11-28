"use client";

import React from "react";
import { motion, HTMLMotionProps } from "framer-motion";

interface GlassCardProps extends HTMLMotionProps<"div"> {
  variant?: "default" | "strong";
  glowShadow?: string;
  children: React.ReactNode;
}

export function GlassCard({
  variant = "default",
  glowShadow,
  className = "",
  style,
  children,
  ...rest
}: GlassCardProps) {
  const glassClass = variant === "strong" ? "liquid-glass-strong" : "liquid-glass";

  return (
    <motion.div
      className={`${glassClass} relative rounded-3xl ${className}`}
      style={{
        ...(glowShadow ? { boxShadow: glowShadow } : {}),
        ...style,
      }}
      {...rest}
    >
      {children}
    </motion.div>
  );
}
