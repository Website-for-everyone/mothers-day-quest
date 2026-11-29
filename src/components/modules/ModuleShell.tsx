"use client";

import React, { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowLeft, ArrowRight, CheckCircle2, Gamepad2, HeartHandshake, Sparkles } from "lucide-react";
import { ModuleId, useQuest } from "@/context/QuestContext";
import { QUEST_THEMES, ThemeId } from "@/lib/themes";
import { SymbolChar } from "@/data/questData";
import { GlassCard } from "@/components/ui/GlassCard";
import { GlassButton } from "@/components/ui/GlassButton";

interface ModuleShellProps {
  moduleId: ModuleId;
  title: string;
  subtitle: string;
  symbol: SymbolChar;
  passiveLabel?: string;
  gameLabel?: string;
  persistentBanner?: React.ReactNode;
  renderPassive: (goToGame: () => void) => React.ReactNode;
  renderGame: () => React.ReactNode;
}

export function ModuleShell({
  moduleId,
  title,
  subtitle,
  symbol,
  passiveLabel = "Душевная часть",
  gameLabel = "Мини-игра",
  persistentBanner,
  renderPassive,
  renderGame,
}: ModuleShellProps) {
  const { setScreen, isModuleCompleted } = useQuest();
  const [tab, setTab] = useState<"passive" | "game">("passive");
  const themeId = `module${moduleId}` as ThemeId;
  const theme = QUEST_THEMES[themeId];
  const completed = isModuleCompleted(moduleId);

  const goToGame = () => {
    setTab("game");
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 14 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -12 }}
      transition={{ duration: 0.35 }}
      className="mx-auto w-full max-w-3xl px-3 sm:px-6 pt-4 pb-12"
    >
      {/* Top Bar */}
      <div className="mb-4 flex items-center justify-between gap-3">
        <GlassButton
          variant="secondary"
          size="sm"
          onClick={() => setScreen("map")}
        >
          <ArrowLeft className="h-4 w-4" />
          <span>На карту</span>
        </GlassButton>

        <div
          className="liquid-glass-pill flex items-center gap-2 rounded-full px-3.5 py-1.5 text-xs font-bold"
          style={{ color: theme.badgeText }}
        >
          {completed ? (
            <>
              <CheckCircle2 className="h-4 w-4" />
              <span>Символ «{symbol}» получен</span>
            </>
          ) : (
            <>
              <Sparkles className="h-4 w-4" />
              <span>Награда: символ «{symbol}»</span>
            </>
          )}
        </div>
      </div>

      {/* Header Card */}
      <GlassCard variant="strong" glowShadow={theme.glowShadow} className="p-5 sm:p-7">
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
          <div>
            <p
              className="text-xs font-bold uppercase tracking-wider"
              style={{ color: theme.badgeText }}
            >
              Остров {moduleId} из 5
            </p>
            <h1 className="mt-1 font-display text-2xl sm:text-3xl font-extrabold text-[#2F2A28]">
              {title}
            </h1>
            <p className="mt-1 text-sm text-[#665953]">{subtitle}</p>
          </div>

          <div
            className="flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl border border-white/90 text-2xl font-extrabold text-white shadow-md"
            style={{ background: theme.buttonGradient }}
          >
            {symbol}
          </div>
        </div>

        {/* Two-step segmented switcher */}
        <div className="mt-5 grid grid-cols-2 gap-2 rounded-2xl border border-white/80 bg-white/50 p-1.5">
          <button
            type="button"
            onClick={() => setTab("passive")}
            className={`flex items-center justify-center gap-2 rounded-xl py-2.5 px-3 text-xs sm:text-sm font-bold transition-all cursor-pointer ${
              tab === "passive"
                ? "bg-white text-[#2F2A28] shadow-sm"
                : "text-[#7A6B65] hover:text-[#2F2A28]"
            }`}
          >
            <HeartHandshake className="h-4 w-4" />
            <span>{passiveLabel}</span>
          </button>

          <button
            type="button"
            onClick={() => setTab("game")}
            className={`flex items-center justify-center gap-2 rounded-xl py-2.5 px-3 text-xs sm:text-sm font-bold transition-all cursor-pointer ${
              tab === "game"
                ? "text-white shadow-sm"
                : "text-[#7A6B65] hover:text-[#2F2A28]"
            }`}
            style={
              tab === "game" ? { background: theme.buttonGradient } : undefined
            }
          >
            <Gamepad2 className="h-4 w-4" />
            <span>{gameLabel}</span>
          </button>
        </div>
      </GlassCard>

      {persistentBanner && <div className="mt-5">{persistentBanner}</div>}

      {/* Active Stage Content */}
      <AnimatePresence mode="wait">
        {tab === "passive" ? (
          <motion.div
            key="passive"
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.25 }}
            className="mt-5 space-y-5"
          >
            {renderPassive(goToGame)}

            <GlassCard className="p-5 text-center">
              <p className="text-sm font-medium text-[#5B4F4A]">
                {completed
                  ? "Ты уже забрала символ этого острова, но можешь сыграть ещё раз в любое время."
                  : `Готова перейти к испытанию за символом «${symbol}»?`}
              </p>
              <GlassButton
                themeId={themeId}
                size="lg"
                onClick={goToGame}
                className="mt-3 w-full sm:w-auto"
              >
                <span>Перейти к мини-игре</span>
                <ArrowRight className="h-5 w-5" />
              </GlassButton>
            </GlassCard>
          </motion.div>
        ) : (
          <motion.div
            key="game"
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.25 }}
            className="mt-5"
          >
            {renderGame()}
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  );
}
