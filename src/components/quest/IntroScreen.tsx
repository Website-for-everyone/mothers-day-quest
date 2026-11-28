"use client";

import React from "react";
import { motion } from "framer-motion";
import { ArrowRight, Heart, Sparkles } from "lucide-react";
import { questData } from "@/data/questData";
import { useQuest } from "@/context/QuestContext";
import { GlassCard } from "@/components/ui/GlassCard";
import { GlassButton } from "@/components/ui/GlassButton";

export function IntroScreen() {
  const { setScreen } = useQuest();

  return (
    <motion.div
      initial={{ opacity: 0, y: 18 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -14 }}
      transition={{ duration: 0.45, ease: "easeOut" }}
      className="mx-auto flex min-h-[78vh] w-full max-w-xl flex-col items-center justify-center px-4 py-8"
    >
      <GlassCard variant="strong" className="w-full p-7 sm:p-10 text-center">
        <motion.div
          animate={{ scale: [1, 1.06, 1] }}
          transition={{ duration: 3.6, repeat: Infinity, ease: "easeInOut" }}
          className="mx-auto mb-6 flex h-20 w-20 items-center justify-center rounded-3xl border border-white/90 bg-gradient-to-br from-[#FDE8C8]/80 via-white/90 to-[#F3C6C6]/80 shadow-lg"
        >
          <Heart className="h-9 w-9 text-[#D97C86] fill-[#F3C6C6]" strokeWidth={1.8} />
        </motion.div>

        <div className="mb-3 inline-flex items-center gap-1.5 rounded-full bg-white/75 px-3.5 py-1 text-xs font-semibold text-[#7E6B64]">
          <Sparkles className="h-3.5 w-3.5 text-[#E5989B]" />
          <span>Специально для тебя, {questData.meta.momName}</span>
        </div>

        <h1 className="font-display text-2xl sm:text-4xl font-extrabold leading-tight tracking-tight text-[#2F2A28]">
          {questData.meta.title}
        </h1>

        <p className="mx-auto mt-4 max-w-md text-sm sm:text-base leading-relaxed text-[#645751]">
          {questData.meta.subtitle}
        </p>

        <div className="mt-8 flex flex-col items-center gap-3">
          <GlassButton
            size="lg"
            themeId="map"
            onClick={() => setScreen("guide")}
            className="w-full sm:w-auto min-w-[240px]"
          >
            <span>Начать приключение</span>
            <ArrowRight className="h-5 w-5" />
          </GlassButton>
          <span className="text-xs text-[#8C7E77]">
            Всё прохождение займёт около 5–7 минут
          </span>
        </div>
      </GlassCard>
    </motion.div>
  );
}
