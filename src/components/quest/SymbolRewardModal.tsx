"use client";

import React, { useEffect } from "react";
import { AnimatePresence, motion } from "framer-motion";
import confetti from "canvas-confetti";
import { Sparkles } from "lucide-react";
import { questData } from "@/data/questData";
import { useQuest } from "@/context/QuestContext";
import { GlassCard } from "@/components/ui/GlassCard";
import { GlassButton } from "@/components/ui/GlassButton";

export function SymbolRewardModal() {
  const { pendingRewardSymbol, dismissRewardSymbol, activeTheme, progress } = useQuest();

  useEffect(() => {
    if (!pendingRewardSymbol) return;
    try {
      confetti({
        particleCount: 55,
        spread: 65,
        origin: { y: 0.55 },
        colors: ["#F3C6C6", "#FDE8C8", "#A9D2FF", "#A6E3CD", "#D5BCFF"],
      });
    } catch {
      // Ignore confetti errors in SSR/restricted browsers
    }
  }, [pendingRewardSymbol]);

  if (!pendingRewardSymbol) return null;

  const info = questData.symbols[pendingRewardSymbol];
  const count = progress.collectedSymbols.length;

  return (
    <AnimatePresence>
      <motion.div
        key={pendingRewardSymbol}
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        className="fixed inset-0 z-50 flex items-center justify-center bg-[#2F2A28]/20 p-4 backdrop-blur-md"
        onClick={dismissRewardSymbol}
      >
        <motion.div
          initial={{ scale: 0.85, opacity: 0, y: 20 }}
          animate={{ scale: 1, opacity: 1, y: 0 }}
          exit={{ scale: 0.9, opacity: 0, y: 12 }}
          transition={{ type: "spring", stiffness: 320, damping: 24 }}
          onClick={(e) => e.stopPropagation()}
          className="w-full max-w-md"
        >
          <GlassCard variant="strong" className="p-7 text-center">
            <div className="mx-auto mb-4 inline-flex items-center gap-1.5 rounded-full bg-white/80 px-3.5 py-1 text-xs font-semibold text-[#7A6B66] shadow-xs">
              <Sparkles className="h-3.5 w-3.5 text-[#E5989B]" />
              <span>Новый символ найден · {count} из 6</span>
            </div>

            <motion.div
              initial={{ rotateY: -180, scale: 0.7 }}
              animate={{ rotateY: 0, scale: 1 }}
              transition={{ type: "spring", stiffness: 220, damping: 18, delay: 0.1 }}
              className="mx-auto my-3 flex h-24 w-24 items-center justify-center rounded-3xl border-2 border-white/95 bg-gradient-to-br from-white/90 via-[#FDE8C8]/65 to-[#F3C6C6]/70 text-5xl font-extrabold text-[#3E322E] shadow-xl"
            >
              {info.symbol}
            </motion.div>

            <h3 className="mt-4 text-xl font-bold text-[#2F2A28]">
              Символ «{info.symbol}» — {info.label}
            </h3>
            <p className="mt-1.5 text-xs font-medium uppercase tracking-wider text-[#8C7B75]">
              {info.sourceTitle}
            </p>
            <p className="mt-3 text-sm leading-relaxed text-[#5C514C]">
              {info.description}
            </p>

            <div className="mt-6">
              <GlassButton
                themeId={activeTheme}
                onClick={dismissRewardSymbol}
                className="w-full"
              >
                {count >= 6 ? "Ура! Скорее к Шкатулке" : "Забрать и продолжить"}
              </GlassButton>
            </div>
          </GlassCard>
        </motion.div>
      </motion.div>
    </AnimatePresence>
  );
}
