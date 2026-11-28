"use client";

import React, { useState } from "react";
import { RotateCw, Sparkles } from "lucide-react";
import { questData, TimelineItem } from "@/data/questData";
import { useQuest } from "@/context/QuestContext";
import { QUEST_THEMES } from "@/lib/themes";
import { GlassCard } from "@/components/ui/GlassCard";
import { SmartImage } from "@/components/media/SmartImage";
import { ModuleShell } from "@/components/modules/ModuleShell";
import { SwapPuzzleGame } from "@/components/modules/games/SwapPuzzleGame";

function TimelineFlipCard({ item, index }: { item: TimelineItem; index: number }) {
  const [flipped, setFlipped] = useState(false);
  const theme = QUEST_THEMES.module1;
  const badgeText = item.year || `Момент #${index + 1}`;

  return (
    <div
      className="perspective-1000 h-[330px] sm:h-[360px] w-full cursor-pointer"
      onClick={() => setFlipped((prev) => !prev)}
      role="button"
      tabIndex={0}
      onKeyDown={(e) => {
        if (e.key === "Enter" || e.key === " ") {
          e.preventDefault();
          setFlipped((prev) => !prev);
        }
      }}
      aria-label={`${badgeText}: ${item.title}. Нажми, чтобы перевернуть`}
    >
      <div
        className={`preserve-3d relative h-full w-full transition-transform duration-700 ease-out ${
          flipped ? "rotate-y-180" : ""
        }`}
      >
        {/* Front Side */}
        <div className="backface-hidden liquid-glass absolute inset-0 flex flex-col overflow-hidden rounded-3xl p-4">
          <div className="flex items-center justify-between gap-2 mb-2.5">
            <span
              className="rounded-full px-3 py-1 text-xs font-bold"
              style={{ background: theme.badgeBg, color: theme.badgeText }}
            >
              {badgeText}
            </span>
            <span className="inline-flex items-center gap-1 text-[11px] font-semibold text-[#85756E]">
              <RotateCw className="h-3.5 w-3.5" />
              Перевернуть
            </span>
          </div>

          <div className="relative flex-1 overflow-hidden rounded-2xl">
            <SmartImage
              src={item.imagePath}
              alt={item.title}
              className="h-full w-full"
              placeholderTitle={item.title}
              accentColor={theme.accentHex}
            />
          </div>

          <h3 className="mt-3 text-base font-extrabold text-[#2F2A28] leading-snug">
            {item.title}
          </h3>
        </div>

        {/* Back Side */}
        <div
          className="backface-hidden rotate-y-180 liquid-glass-strong absolute inset-0 flex flex-col justify-between rounded-3xl p-6"
          style={{
            background: `linear-gradient(155deg, rgba(255,255,255,0.9) 0%, ${theme.accentSoftHex}C0 100%)`,
          }}
        >
          <div className="flex items-center justify-between">
            <span
              className="rounded-full px-3 py-1 text-xs font-bold"
              style={{ background: theme.badgeBg, color: theme.badgeText }}
            >
              {badgeText}
            </span>
            <Sparkles className="h-4 w-4 text-[#E38B5F]" />
          </div>

          <div className="my-auto py-2 overflow-y-auto">
            <h3 className="text-lg font-extrabold text-[#2F2A28]">{item.title}</h3>
            <p className="mt-3 text-sm sm:text-base leading-relaxed text-[#4F433E]">
              {item.memoryText}
            </p>
          </div>

          <div className="flex items-center justify-end gap-1.5 text-xs font-semibold text-[#85756E]">
            <RotateCw className="h-3.5 w-3.5" />
            <span>Нажми, чтобы вернуть фото</span>
          </div>
        </div>
      </div>
    </div>
  );
}

export function Module1Memory() {
  const { completeModule, isModuleCompleted } = useQuest();
  const data = questData.module1;

  return (
    <ModuleShell
      moduleId={1}
      title={data.title}
      subtitle={data.subtitle}
      symbol={data.symbol}
      passiveLabel="Линия нашего пути"
      gameLabel={`Swap-пазл ${data.puzzle.gridSize}×${data.puzzle.gridSize}`}
      renderPassive={() => (
        <div className="space-y-4">
          <GlassCard className="p-5 sm:p-6 space-y-2.5">
            <h2 className="font-display text-xl font-extrabold text-[#2F2A28]">
              {data.timelineTitle}
            </h2>
            <p className="rounded-2xl border border-white/85 bg-white/55 p-3.5 text-sm leading-relaxed text-[#4F433E]">
              {data.timelineIntroNote}
            </p>
            <p className="text-xs sm:text-sm font-medium text-[#7B6961]">
              {data.timelineSubtitle}
            </p>
          </GlassCard>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {data.timeline.map((item, idx) => (
              <TimelineFlipCard key={item.id} item={item} index={idx} />
            ))}
          </div>
        </div>
      )}
      renderGame={() => (
        <SwapPuzzleGame
          alreadyCompleted={isModuleCompleted(1)}
          onWin={() => completeModule(1)}
        />
      )}
    />
  );
}
