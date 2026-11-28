"use client";

import React from "react";
import { QUEST_THEMES, ThemeId } from "@/lib/themes";

interface AuroraBackgroundProps {
  themeId: ThemeId;
}

export function AuroraBackground({ themeId }: AuroraBackgroundProps) {
  const theme = QUEST_THEMES[themeId];

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 -z-10 overflow-hidden bg-[#FAF8F5]"
    >
      {/* Top-left large pastel sphere */}
      <div
        className="animate-aurora-1 absolute -top-28 -left-24 h-[420px] w-[420px] sm:h-[560px] sm:w-[560px] rounded-full blur-[90px] transition-colors duration-1000 ease-out"
        style={{
          background: `radial-gradient(circle at 35% 35%, ${theme.blob1}, transparent 72%)`,
        }}
      />

      {/* Top-right warm sphere */}
      <div
        className="animate-aurora-2 absolute -top-16 -right-28 h-[380px] w-[380px] sm:h-[520px] sm:w-[520px] rounded-full blur-[95px] transition-colors duration-1000 ease-out"
        style={{
          background: `radial-gradient(circle at 60% 40%, ${theme.blob2}, transparent 72%)`,
        }}
      />

      {/* Bottom-left drifting glow */}
      <div
        className="animate-aurora-3 absolute bottom-[-120px] -left-20 h-[400px] w-[400px] sm:h-[540px] sm:w-[540px] rounded-full blur-[100px] transition-colors duration-1000 ease-out"
        style={{
          background: `radial-gradient(circle at 50% 50%, ${theme.blob3}, transparent 72%)`,
        }}
      />

      {/* Bottom-right soft sphere */}
      <div
        className="animate-aurora-1 absolute -bottom-24 -right-20 h-[360px] w-[360px] sm:h-[480px] sm:w-[480px] rounded-full blur-[95px] transition-colors duration-1000 ease-out"
        style={{
          background: `radial-gradient(circle at 45% 45%, ${theme.blob4}, transparent 72%)`,
        }}
      />

      {/* Delicate pearl sheen overlay */}
      <div
        className="absolute inset-0 opacity-40"
        style={{
          background:
            "radial-gradient(circle at 50% 20%, rgba(255,255,255,0.85), transparent 65%)",
        }}
      />
    </div>
  );
}
