"use client";

import React from "react";
import { motion, HTMLMotionProps } from "framer-motion";
import { QUEST_THEMES, ThemeId } from "@/lib/themes";

interface GlassButtonProps extends HTMLMotionProps<"button"> {
  variant?: "primary" | "secondary" | "ghost";
  themeId?: ThemeId;
  size?: "sm" | "md" | "lg";
  children: React.ReactNode;
}

export function GlassButton({
  variant = "primary",
  themeId = "map",
  size = "md",
  className = "",
  style,
  disabled,
  children,
  ...rest
}: GlassButtonProps) {
  const theme = QUEST_THEMES[themeId];

  const sizeClasses =
    size === "sm"
      ? "px-4 py-2 text-sm rounded-2xl"
      : size === "lg"
      ? "px-7 py-4 text-base sm:text-lg rounded-2xl"
      : "px-5 py-3 text-sm sm:text-base rounded-2xl";

  if (variant === "primary") {
    return (
      <motion.button
        whileHover={disabled ? undefined : { scale: 1.02, y: -1 }}
        whileTap={disabled ? undefined : { scale: 0.97 }}
        transition={{ type: "spring", stiffness: 420, damping: 28 }}
        disabled={disabled}
        className={`relative inline-flex items-center justify-center gap-2 font-semibold text-white cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed overflow-hidden border border-white/60 transition-opacity ${sizeClasses} ${className}`}
        style={{
          background: theme.buttonGradient,
          boxShadow: disabled
            ? "none"
            : `inset 0 1.5px 0 rgba(255,255,255,0.55), ${theme.glowShadow}`,
          ...style,
        }}
        {...rest}
      >
        {children}
      </motion.button>
    );
  }

  if (variant === "secondary") {
    return (
      <motion.button
        whileHover={disabled ? undefined : { scale: 1.02 }}
        whileTap={disabled ? undefined : { scale: 0.97 }}
        transition={{ type: "spring", stiffness: 420, damping: 28 }}
        disabled={disabled}
        className={`liquid-glass-pill inline-flex items-center justify-center gap-2 font-semibold text-[#3C3430] cursor-pointer disabled:opacity-45 disabled:cursor-not-allowed hover:bg-white/80 transition-colors ${sizeClasses} ${className}`}
        style={style}
        {...rest}
      >
        {children}
      </motion.button>
    );
  }

  return (
    <motion.button
      whileHover={disabled ? undefined : { scale: 1.02 }}
      whileTap={disabled ? undefined : { scale: 0.97 }}
      disabled={disabled}
      className={`inline-flex items-center justify-center gap-2 font-medium text-[#6B5E58] hover:text-[#2F2A28] hover:bg-white/45 cursor-pointer disabled:opacity-45 disabled:cursor-not-allowed transition-colors ${sizeClasses} ${className}`}
      style={style}
      {...rest}
    >
      {children}
    </motion.button>
  );
}
