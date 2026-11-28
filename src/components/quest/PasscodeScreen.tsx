"use client";

import React, { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { KeyRound, Sparkles } from "lucide-react";
import { questData } from "@/data/questData";
import { useQuest } from "@/context/QuestContext";
import { GlassCard } from "@/components/ui/GlassCard";
import { GlassButton } from "@/components/ui/GlassButton";

function normalizeWord(value: string): string {
  return value.trim().toLowerCase().replace(/ё/g, "е");
}

export function PasscodeScreen() {
  const { solvePasscode } = useQuest();
  const [input, setInput] = useState("");
  const [attempts, setAttempts] = useState(0);
  const [hintText, setHintText] = useState<string | null>(null);
  const [shakeKey, setShakeKey] = useState(0);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const cleaned = normalizeWord(input);
    const validSet = questData.passcode.acceptedAnswers.map(normalizeWord);

    if (cleaned && validSet.includes(cleaned)) {
      solvePasscode();
      return;
    }

    const hints = questData.passcode.hints;
    const nextHint = hints[attempts % hints.length];
    setHintText(nextHint);
    setAttempts((prev) => prev + 1);
    setShakeKey((prev) => prev + 1);
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 18 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -14 }}
      transition={{ duration: 0.4 }}
      className="mx-auto flex min-h-[78vh] w-full max-w-lg flex-col items-center justify-center px-4 py-8"
    >
      <GlassCard variant="strong" className="w-full p-6 sm:p-9">
        <div className="flex items-center gap-4">
          <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl border border-white/95 bg-gradient-to-br from-[#FDE8C8] to-[#F3C6C6] text-[#5B4540] shadow-md">
            <KeyRound className="h-6 w-6" />
          </div>
          <div>
            <div className="inline-flex items-center gap-1.5 rounded-full bg-white/75 px-3 py-0.5 text-xs font-semibold text-[#856E68]">
              <span>Первый символ «%»</span>
            </div>
            <h2 className="mt-1.5 font-display text-xl sm:text-2xl font-extrabold text-[#2F2A28]">
              {questData.passcode.title}
            </h2>
          </div>
        </div>

        <p className="mt-5 rounded-2xl border border-white/85 bg-white/60 p-4 text-sm sm:text-base leading-relaxed text-[#4C423D]">
          {questData.passcode.question}
        </p>

        <form onSubmit={handleSubmit} className="mt-5 space-y-4">
          <motion.div
            key={shakeKey}
            animate={shakeKey > 0 ? { x: [-6, 6, -5, 5, 0] } : undefined}
            transition={{ duration: 0.35 }}
          >
            <input
              type="text"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder={questData.passcode.placeholder}
              autoComplete="off"
              className="w-full rounded-2xl border border-white/90 bg-white/75 px-4 py-3.5 text-base font-medium text-[#2F2A28] placeholder:text-[#9D8E88] shadow-inner focus:border-[#E5989B] focus:bg-white/90 focus:outline-none"
            />
          </motion.div>

          <AnimatePresence mode="wait">
            {hintText && (
              <motion.div
                key={hintText}
                initial={{ opacity: 0, y: 6 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -4 }}
                className="flex items-start gap-2.5 rounded-2xl border border-[#F3C6C6]/80 bg-[#FFF5F5]/85 p-3.5 text-sm text-[#7A4448]"
              >
                <Sparkles className="mt-0.5 h-4 w-4 shrink-0 text-[#E07A82]" />
                <span>Подсказка от меня: {hintText}</span>
              </motion.div>
            )}
          </AnimatePresence>

          <GlassButton type="submit" themeId="map" size="lg" className="w-full">
            <span>Проверить и открыть карту</span>
          </GlassButton>
        </form>
      </GlassCard>
    </motion.div>
  );
}
