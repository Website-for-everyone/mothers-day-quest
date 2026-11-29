"use client";

import React from "react";
import { Headphones, Sparkles } from "lucide-react";
import { questData } from "@/data/questData";
import { useQuest } from "@/context/QuestContext";
import { QUEST_THEMES } from "@/lib/themes";
import { GlassCard } from "@/components/ui/GlassCard";
import { SmartAudio } from "@/components/media/SmartAudio";
import { ModuleShell } from "@/components/modules/ModuleShell";
import { CrosswordGame } from "@/components/modules/games/CrosswordGame";

export function Module4Cinema() {
  const { completeModule, isModuleCompleted } = useQuest();
  const data = questData.module4;
  const theme = QUEST_THEMES.module4;

  return (
    <ModuleShell
      moduleId={4}
      title={data.title}
      subtitle={data.subtitle}
      symbol={data.symbol}
      passiveLabel="Любимая песня"
      gameLabel="Кроссворд"
      persistentBanner={
        <SmartAudio
          src={data.song.audioPath}
          title={data.song.title}
          subtitle={data.song.artist}
          themeId="module4"
        />
      }
      renderPassive={() => (
        <GlassCard variant="strong" glowShadow={theme.glowShadow} className="p-5 sm:p-7">
          <div className="flex items-start gap-3.5">
            <div
              className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl text-white shadow-sm"
              style={{ background: theme.buttonGradient }}
            >
              <Headphones className="h-5 w-5" />
            </div>
            <div>
              <span
                className="inline-flex items-center gap-1 rounded-full px-2.5 py-0.5 text-[11px] font-bold"
                style={{ background: theme.badgeBg, color: theme.badgeText }}
              >
                <Sparkles className="h-3 w-3" />
                <span>Включи перед кроссвордом</span>
              </span>
              <h2 className="mt-1 font-display text-xl font-extrabold text-[#2F2A28]">
                «{data.song.title}»
              </h2>
              <p className="mt-1.5 text-sm leading-relaxed text-[#4F615A]">
                {data.song.description}
              </p>
            </div>
          </div>
        </GlassCard>
      )}
      renderGame={() => (
        <CrosswordGame
          alreadyCompleted={isModuleCompleted(4)}
          onWin={() => completeModule(4)}
        />
      )}
    />
  );
}
