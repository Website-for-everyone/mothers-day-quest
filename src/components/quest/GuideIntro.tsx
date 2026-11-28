"use client";

import React, { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowRight, Heart } from "lucide-react";
import { questData } from "@/data/questData";
import { useQuest } from "@/context/QuestContext";
import { GlassCard } from "@/components/ui/GlassCard";
import { GlassButton } from "@/components/ui/GlassButton";

export function GuideIntro() {
  const { setScreen } = useQuest();
  const replicas = questData.introNote.replicas;
  const [stepIndex, setStepIndex] = useState(0);

  const isLast = stepIndex >= replicas.length - 1;

  const handleNext = () => {
    if (!isLast) {
      setStepIndex((prev) => prev + 1);
    } else {
      setScreen("passcode");
    }
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 18 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -14 }}
      transition={{ duration: 0.4 }}
      className="mx-auto flex min-h-[78vh] w-full max-w-xl flex-col items-center justify-center px-4 py-8"
    >
      <GlassCard variant="strong" className="w-full p-6 sm:p-9">
        <div className="flex flex-col items-center text-center">
          <div className="flex h-16 w-16 items-center justify-center rounded-3xl border border-white/95 bg-gradient-to-br from-[#FDE8C8]/90 via-white/90 to-[#F3C6C6]/85 shadow-md">
            <Heart className="h-7 w-7 text-[#D97C86] fill-[#F3C6C6]" strokeWidth={1.8} />
          </div>

          <div className="mt-4 inline-flex items-center gap-1.5 rounded-full bg-white/75 px-3.5 py-1 text-xs font-semibold text-[#7A6A63]">
            <span>{questData.introNote.authorLabel}</span>
          </div>

          <div className="mt-5 min-h-[120px] w-full rounded-2xl border border-white/85 bg-white/60 p-5 flex items-center justify-center">
            <AnimatePresence mode="wait">
              <motion.p
                key={stepIndex}
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -8 }}
                transition={{ duration: 0.25 }}
                className="text-base sm:text-lg font-medium leading-relaxed text-[#38302D]"
              >
                {replicas[stepIndex]}
              </motion.p>
            </AnimatePresence>
          </div>

          {/* Symbol preview */}
          <div className="mt-4 flex flex-wrap items-center justify-center gap-2">
            {questData.symbolOrder.map((sym, idx) => (
              <motion.span
                key={sym}
                initial={{ scale: 0.85, opacity: 0.5 }}
                animate={{
                  scale: stepIndex >= 1 ? 1 : 0.9,
                  opacity: stepIndex >= 1 ? 1 : 0.45,
                }}
                transition={{ delay: idx * 0.04 }}
                className="flex h-9 w-9 items-center justify-center rounded-xl border border-white/90 bg-white/75 text-base font-extrabold text-[#574944] shadow-xs"
              >
                {sym}
              </motion.span>
            ))}
          </div>

          {/* Progress indicator */}
          <div className="mt-5 flex items-center gap-2">
            {replicas.map((_, idx) => (
              <button
                key={idx}
                type="button"
                aria-label={`Сообщение ${idx + 1}`}
                onClick={() => setStepIndex(idx)}
                className={`h-2 rounded-full transition-all cursor-pointer ${
                  idx === stepIndex ? "w-7 bg-[#E29595]" : "w-2 bg-[#D9CCC6]"
                }`}
              />
            ))}
          </div>

          <div className="mt-6 w-full">
            <GlassButton themeId="map" size="lg" onClick={handleNext} className="w-full">
              <span>{isLast ? "Ввести кодовое слово" : "Дальше"}</span>
              <ArrowRight className="h-5 w-5" />
            </GlassButton>
          </div>
        </div>
      </GlassCard>
    </motion.div>
  );
}
