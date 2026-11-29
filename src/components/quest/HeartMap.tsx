"use client";

import React, { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import {
  Award,
  Brain,
  Check,
  Gift,
  Heart,
  Lock,
  Music,
  Sparkles,
  Zap,
} from "lucide-react";
import { questData, SymbolChar } from "@/data/questData";
import { ModuleId, useQuest } from "@/context/QuestContext";
import { QUEST_THEMES, ThemeId } from "@/lib/themes";
import { GlassCard } from "@/components/ui/GlassCard";

interface IslandNodeMeta {
  id: ModuleId;
  title: string;
  symbol: SymbolChar;
  themeId: ThemeId;
  xPct: number;
  yPct: number;
  icon: React.ComponentType<{ className?: string }>;
  lockHint: string;
}

const ISLAND_NODES: IslandNodeMeta[] = [
  {
    id: 1,
    title: questData.module1.title,
    symbol: questData.module1.symbol,
    themeId: "module1",
    xPct: 18,
    yPct: 24,
    icon: Heart,
    lockHint: "Сначала введи кодовое слово!",
  },
  {
    id: 2,
    title: questData.module2.title,
    symbol: questData.module2.symbol,
    themeId: "module2",
    xPct: 82,
    yPct: 24,
    icon: Zap,
    lockHint: "Сначала введи кодовое слово!",
  },
  {
    id: 3,
    title: questData.module3.title,
    symbol: questData.module3.symbol,
    themeId: "module3",
    xPct: 21,
    yPct: 58,
    icon: Brain,
    lockHint: "Откроется после прохождения обоих верхних островов: «Архив памяти» и «Штаб супергероя».",
  },
  {
    id: 4,
    title: questData.module4.title,
    symbol: questData.module4.symbol,
    themeId: "module4",
    xPct: 79,
    yPct: 58,
    icon: Music,
    lockHint: "Откроется после прохождения обоих верхних островов: «Архив памяти» и «Штаб супергероя».",
  },
  {
    id: 5,
    title: questData.module5.title,
    symbol: questData.module5.symbol,
    themeId: "module5",
    xPct: 50,
    yPct: 86,
    icon: Award,
    lockHint: "Откроется после прохождения «Комнаты телепатии» и «Музыкального зала».",
  },
];

export function HeartMap() {
  const {
    progress,
    isModuleUnlocked,
    isModuleCompleted,
    isCasketUnlocked,
    openModule,
    setScreen,
  } = useQuest();

  const [guideTip, setGuideTip] = useState<string>(
    isCasketUnlocked
      ? "Все 6 символов собраны! Нажми на сияющую Шкатулку в центре сердца!"
      : "Выбирай светящийся остров на карте, чтобы собрать тайные символы для Шкатулки."
  );

  const m1Done = isModuleCompleted(1);
  const m2Done = isModuleCompleted(2);
  const m3Done = isModuleCompleted(3);
  const m4Done = isModuleCompleted(4);
  const m5Done = isModuleCompleted(5);

  const row1Done = m1Done && m2Done;
  const row2Done = m3Done && m4Done;

  return (
    <motion.div
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -12 }}
      transition={{ duration: 0.4 }}
      className="mx-auto flex w-full max-w-3xl flex-col items-center px-3 sm:px-6 pt-4 pb-10"
    >
      {/* Top Symbol Progress Pill */}
      <GlassCard className="w-full px-4 py-3.5 sm:px-6">
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
          <div className="flex items-center gap-3">
            <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl border border-white/90 bg-gradient-to-br from-[#FDE8C8] to-[#F3C6C6] shadow-xs">
              <Heart className="h-5 w-5 text-[#C76570] fill-[#F3C6C6]" />
            </div>
            <div>
              <p className="text-xs font-semibold uppercase tracking-wider text-[#8C7A74]">
                Карта сердца · {progress.collectedSymbols.length} из 6 символов
              </p>
              <AnimatePresence mode="wait">
                <motion.p
                  key={guideTip}
                  initial={{ opacity: 0, y: 4 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -4 }}
                  className="text-xs sm:text-sm font-medium text-[#3B322E]"
                >
                  {guideTip}
                </motion.p>
              </AnimatePresence>
            </div>
          </div>

          <div className="flex items-center justify-center sm:justify-end gap-1.5">
            {questData.symbolOrder.map((sym) => {
              const collected = progress.collectedSymbols.includes(sym);
              return (
                <div
                  key={sym}
                  title={questData.symbols[sym].label}
                  className={`flex h-9 w-9 items-center justify-center rounded-xl border text-sm font-extrabold transition-all ${
                    collected
                      ? "border-white/95 bg-gradient-to-br from-[#FDE8C8] to-[#F3C6C6] text-[#3B2E2A] shadow-sm scale-100"
                      : "border-white/60 bg-white/40 text-[#B4A6A0] scale-95"
                  }`}
                >
                  {collected ? sym : "·"}
                </div>
              );
            })}
          </div>
        </div>
      </GlassCard>

      {/* Heart Map Canvas */}
      <GlassCard
        variant="strong"
        className="relative mt-5 w-full overflow-hidden p-3 sm:p-6"
      >
        <div className="relative mx-auto h-[470px] sm:h-[560px] w-full max-w-[620px]">
          {/* Glowing Heart SVG Paths */}
          <svg
            viewBox="0 0 100 100"
            preserveAspectRatio="none"
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 h-full w-full"
          >
            <defs>
              <filter id="softGlow" x="-25%" y="-25%" width="150%" height="150%">
                <feGaussianBlur stdDeviation="1.4" result="blur" />
                <feMerge>
                  <feMergeNode in="blur" />
                  <feMergeNode in="SourceGraphic" />
                </feMerge>
              </filter>
            </defs>

            {/* Casket (50,24) -> Island 1 (18,24) */}
            <path
              d="M 50 24 C 42 7, 25 7, 18 24"
              fill="none"
              stroke={m1Done ? "#F4976C" : "rgba(255,255,255,0.85)"}
              strokeWidth={m1Done ? "1.4" : "1"}
              strokeDasharray={m1Done ? undefined : "2.2 2.2"}
              filter={m1Done ? "url(#softGlow)" : undefined}
            />

            {/* Casket (50,24) -> Island 2 (82,24) */}
            <path
              d="M 50 24 C 58 7, 75 7, 82 24"
              fill="none"
              stroke={m2Done ? "#6EA8EE" : "rgba(255,255,255,0.85)"}
              strokeWidth={m2Done ? "1.4" : "1"}
              strokeDasharray={m2Done ? undefined : "2.2 2.2"}
              filter={m2Done ? "url(#softGlow)" : undefined}
            />

            {/* Island 1 (18,24) -> Island 3 (21,58) */}
            <path
              d="M 18 24 C 6 38, 9 50, 21 58"
              fill="none"
              stroke={
                m3Done
                  ? "#E582A3"
                  : row1Done || progress.devUnlockAll
                  ? "#F5B8CC"
                  : "rgba(210,196,190,0.45)"
              }
              strokeWidth={m3Done ? "1.4" : "1"}
              strokeDasharray={m3Done ? undefined : "2.2 2.2"}
              filter={m3Done ? "url(#softGlow)" : undefined}
            />

            {/* Island 2 (82,24) -> Island 4 (79,58) */}
            <path
              d="M 82 24 C 94 38, 91 50, 79 58"
              fill="none"
              stroke={
                m4Done
                  ? "#5BB89A"
                  : row1Done || progress.devUnlockAll
                  ? "#9CE0C9"
                  : "rgba(210,196,190,0.45)"
              }
              strokeWidth={m4Done ? "1.4" : "1"}
              strokeDasharray={m4Done ? undefined : "2.2 2.2"}
              filter={m4Done ? "url(#softGlow)" : undefined}
            />

            {/* Island 3 (21,58) -> Island 5 (50,86) */}
            <path
              d="M 21 58 C 29 70, 41 79, 50 86"
              fill="none"
              stroke={
                m5Done
                  ? "#A384E6"
                  : row2Done || progress.devUnlockAll
                  ? "#CAB4F8"
                  : "rgba(210,196,190,0.45)"
              }
              strokeWidth={m5Done ? "1.4" : "1"}
              strokeDasharray={m5Done ? undefined : "2.2 2.2"}
              filter={m5Done ? "url(#softGlow)" : undefined}
            />

            {/* Island 4 (79,58) -> Island 5 (50,86) */}
            <path
              d="M 79 58 C 71 70, 59 79, 50 86"
              fill="none"
              stroke={
                m5Done
                  ? "#A384E6"
                  : row2Done || progress.devUnlockAll
                  ? "#CAB4F8"
                  : "rgba(210,196,190,0.45)"
              }
              strokeWidth={m5Done ? "1.4" : "1"}
              strokeDasharray={m5Done ? undefined : "2.2 2.2"}
              filter={m5Done ? "url(#softGlow)" : undefined}
            />

            {/* Central energy beam from bottom tip to Casket when unlocked */}
            {isCasketUnlocked && (
              <path
                d="M 50 86 L 50 24"
                fill="none"
                stroke="#F0B78E"
                strokeWidth="1.3"
                strokeDasharray="2 2"
                filter="url(#softGlow)"
              />
            )}
          </svg>

          {/* Point 0: The Casket (Top Center Cleft of Heart) */}
          <div
            style={{ left: "50%", top: "24%" }}
            className="absolute -translate-x-1/2 -translate-y-1/2 z-20"
          >
            <motion.button
              type="button"
              onClick={() => {
                if (isCasketUnlocked) {
                  setScreen("finale");
                } else {
                  setGuideTip(
                    `Шкатулка ждёт все 6 символов! Осталось собрать: ${
                      6 - progress.collectedSymbols.length
                    }.`
                  );
                }
              }}
              animate={
                isCasketUnlocked
                  ? {
                      scale: [1, 1.07, 1],
                      boxShadow: [
                        "0 0 0 0 rgba(240, 188, 142, 0.45)",
                        "0 0 0 16px rgba(240, 188, 142, 0)",
                        "0 0 0 0 rgba(240, 188, 142, 0)",
                      ],
                    }
                  : undefined
              }
              transition={{ duration: 2.2, repeat: Infinity, ease: "easeInOut" }}
              whileTap={{ scale: 0.96 }}
              className={`group relative flex w-[118px] sm:w-[152px] flex-col items-center rounded-3xl border px-2.5 py-3 text-center transition-all cursor-pointer ${
                isCasketUnlocked
                  ? "border-white bg-gradient-to-br from-[#FFF8EE]/95 via-[#FDE8C8]/90 to-[#F3C6C6]/90 shadow-xl"
                  : "liquid-glass border-white/80 opacity-90"
              }`}
            >
              <div
                className={`flex h-10 w-10 sm:h-11 sm:w-11 items-center justify-center rounded-2xl border border-white/90 ${
                  isCasketUnlocked
                    ? "bg-gradient-to-br from-[#E89A9A] to-[#F0BC8E] text-white shadow-md"
                    : "bg-white/75 text-[#8D7B74]"
                }`}
              >
                {isCasketUnlocked ? (
                  <Gift className="h-5 w-5" />
                ) : (
                  <Lock className="h-4 w-4" />
                )}
              </div>

              <span className="mt-1.5 text-xs sm:text-sm font-extrabold text-[#2F2A28]">
                Шкатулка
              </span>

              {/* 6 mini slots inside Point 0 */}
              <div className="mt-1.5 flex items-center gap-1">
                {questData.symbolOrder.map((sym) => {
                  const has = progress.collectedSymbols.includes(sym);
                  return (
                    <span
                      key={sym}
                      className={`flex h-4 w-4 items-center justify-center rounded-full text-[9px] font-bold ${
                        has
                          ? "bg-[#E89A9A]/90 text-white"
                          : "bg-white/70 text-[#B4A59F]"
                      }`}
                    >
                      {has ? sym : ""}
                    </span>
                  );
                })}
              </div>

              {isCasketUnlocked && (
                <span className="mt-1.5 inline-flex items-center gap-1 rounded-full bg-white/85 px-2 py-0.5 text-[10px] font-bold text-[#9A4E4E]">
                  <Sparkles className="h-2.5 w-2.5" />
                  Открыть!
                </span>
              )}
            </motion.button>

            {isCasketUnlocked && (
              <div className="pointer-events-none mt-2 w-44 sm:w-56 -translate-x-1/2 left-1/2 relative text-center">
                <span className="inline-block rounded-full bg-white/85 px-2.5 py-1 text-[10px] sm:text-xs font-semibold text-[#7A4448] shadow-xs">
                  Все символы собраны! Пора открыть шкатулку
                </span>
              </div>
            )}
          </div>

          {/* 5 Module Islands */}
          {ISLAND_NODES.map((node) => {
            const unlocked = isModuleUnlocked(node.id);
            const completed = isModuleCompleted(node.id);
            const theme = QUEST_THEMES[node.themeId];
            const Icon = node.icon;

            return (
              <div
                key={node.id}
                style={{ left: `${node.xPct}%`, top: `${node.yPct}%` }}
                className="absolute -translate-x-1/2 -translate-y-1/2 z-10"
              >
                <motion.button
                  type="button"
                  onClick={() => {
                    if (!unlocked) {
                      setGuideTip(node.lockHint);
                      return;
                    }
                    openModule(node.id);
                  }}
                  animate={
                    unlocked && !completed
                      ? {
                          scale: [1, 1.04, 1],
                          boxShadow: [
                            `0 0 0 0 ${theme.ringColor}`,
                            `0 0 0 12px rgba(255,255,255,0)`,
                            `0 0 0 0 rgba(255,255,255,0)`,
                          ],
                        }
                      : undefined
                  }
                  transition={{ duration: 2.6, repeat: Infinity, ease: "easeInOut" }}
                  whileHover={unlocked ? { scale: 1.04, y: -2 } : undefined}
                  whileTap={{ scale: 0.96 }}
                  className={`relative flex w-[104px] sm:w-[144px] flex-col items-center rounded-3xl border px-2.5 py-3 text-center transition-all cursor-pointer ${
                    !unlocked
                      ? "liquid-glass border-white/60 opacity-65"
                      : completed
                      ? "liquid-glass-strong border-white/95"
                      : "liquid-glass-strong border-white/95"
                  }`}
                  style={
                    unlocked
                      ? {
                          background: `linear-gradient(155deg, rgba(255,255,255,0.86) 0%, ${theme.accentSoftHex}AA 100%)`,
                          boxShadow: theme.glowShadow,
                        }
                      : undefined
                  }
                >
                  {/* Top status badge */}
                  <div className="absolute -top-2 -right-1.5">
                    {completed ? (
                      <span
                        className="flex h-7 items-center gap-0.5 rounded-full border border-white px-2 text-xs font-extrabold text-white shadow-sm"
                        style={{ background: theme.buttonGradient }}
                      >
                        <Check className="h-3 w-3" strokeWidth={3} />
                        <span>{node.symbol}</span>
                      </span>
                    ) : !unlocked ? (
                      <span className="flex h-6 w-6 items-center justify-center rounded-full border border-white/80 bg-white/80 text-[#9B8C86] shadow-xs">
                        <Lock className="h-3 w-3" />
                      </span>
                    ) : (
                      <span
                        className="flex h-6 w-6 items-center justify-center rounded-full border border-white text-xs font-extrabold text-white shadow-xs"
                        style={{ background: theme.buttonGradient }}
                      >
                        {node.symbol}
                      </span>
                    )}
                  </div>

                  <div
                    className="flex h-10 w-10 sm:h-11 sm:w-11 items-center justify-center rounded-2xl border border-white/90 shadow-xs"
                    style={{
                      background: unlocked ? theme.buttonGradient : "rgba(255,255,255,0.65)",
                      color: unlocked ? "#FFFFFF" : "#9E908B",
                    }}
                  >
                    <Icon className="h-5 w-5" />
                  </div>

                  <span className="mt-2 text-[11px] sm:text-xs font-bold leading-tight text-[#2F2A28]">
                    {node.title}
                  </span>

                  <span className="mt-1 text-[10px] font-semibold text-[#7A6B65]">
                    {completed
                      ? "Открыто · пересмотреть"
                      : unlocked
                      ? "Нажми, чтобы войти"
                      : "Пока закрыто"}
                  </span>
                </motion.button>
              </div>
            );
          })}
        </div>
      </GlassCard>
    </motion.div>
  );
}
