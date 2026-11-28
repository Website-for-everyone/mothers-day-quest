"use client";

import React from "react";
import { Film } from "lucide-react";
import { questData } from "@/data/questData";
import { useQuest } from "@/context/QuestContext";
import { QUEST_THEMES } from "@/lib/themes";
import { GlassCard } from "@/components/ui/GlassCard";
import { ModuleShell } from "@/components/modules/ModuleShell";
import { CartoonStoryPlayer } from "@/components/modules/CartoonStoryPlayer";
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
      passiveLabel="Мини-история"
      gameLabel="Кроссворд"
      renderPassive={() => (
        <GlassCard variant="strong" glowShadow={theme.glowShadow} className="p-5 sm:p-7">
          <div className="flex items-center gap-3 mb-4">
            <div
              className="flex h-10 w-10 shrink-0 items-center justify-center rounded-2xl text-white shadow-sm"
              style={{ background: theme.buttonGradient }}
            >
              <Film className="h-5 w-5" />
            </div>
            <div>
              <h2 className="font-display text-xl font-extrabold text-[#2F2A28]">
                {data.cartoon.title}
              </h2>
              <p className="text-xs sm:text-sm text-[#576B63]">
                {data.cartoon.description}
              </p>
            </div>
          </div>

          <CartoonStoryPlayer scenes={data.cartoon.scenes} />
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
