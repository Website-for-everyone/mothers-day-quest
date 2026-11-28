"use client";

import React, { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Award, Car, ChevronDown, Sparkles, Trophy } from "lucide-react";
import { questData } from "@/data/questData";
import { useQuest } from "@/context/QuestContext";
import { QUEST_THEMES } from "@/lib/themes";
import { GlassCard } from "@/components/ui/GlassCard";
import { SmartVideo } from "@/components/media/SmartVideo";
import { ModuleShell } from "@/components/modules/ModuleShell";
import { StopFrameGame } from "@/components/modules/games/StopFrameGame";

export function Module5Achievements() {
  const { completeModule, isModuleCompleted } = useQuest();
  const data = questData.module5;
  const theme = QUEST_THEMES.module5;

  const [selectedId, setSelectedId] = useState<string | null>(
    data.achievements[0]?.id ?? null
  );

  return (
    <ModuleShell
      moduleId={5}
      title={data.title}
      subtitle={data.subtitle}
      symbol={data.symbol}
      passiveLabel="Красный джип и трофеи"
      gameLabel="Что было дальше?"
      renderPassive={() => (
        <div className="space-y-5">
          {/* Featured Dream Car Video Promise */}
          <GlassCard variant="strong" glowShadow={theme.glowShadow} className="p-5 sm:p-6">
            <div className="flex items-start gap-3 mb-4">
              <div
                className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl border border-white text-white shadow-sm"
                style={{ background: theme.buttonGradient }}
              >
                <Car className="h-5 w-5" />
              </div>
              <div>
                <span
                  className="inline-flex items-center gap-1 rounded-full px-2.5 py-0.5 text-[11px] font-bold"
                  style={{ background: theme.badgeBg, color: theme.badgeText }}
                >
                  <Sparkles className="h-3 w-3" />
                  <span>{data.dreamCar.badge}</span>
                </span>
                <h2 className="mt-1 font-display text-xl sm:text-2xl font-extrabold text-[#2F2A28]">
                  {data.dreamCar.title}
                </h2>
              </div>
            </div>

            <SmartVideo
              src={data.dreamCar.videoPath}
              title={data.dreamCar.title}
              controls
              loop
              autoPlay
              mutedByDefault
              showMuteToggle
              accentColor={theme.accentHex}
              className="aspect-video w-full shadow-md"
              videoClassName="h-full w-full object-contain bg-white"
            />

            <p className="mt-4 rounded-2xl border border-white/85 bg-white/60 p-4 text-sm sm:text-base leading-relaxed text-[#453A57]">
              {data.dreamCar.description}
            </p>
          </GlassCard>

          <GlassCard className="p-5">
            <h2 className="font-display text-xl font-extrabold text-[#2F2A28]">
              {data.achievementsTitle}
            </h2>
            <p className="mt-1 text-sm text-[#635870]">{data.achievementsSubtitle}</p>
          </GlassCard>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
            {data.achievements.map((ach) => {
              const isOpen = selectedId === ach.id;
              return (
                <GlassCard
                  key={ach.id}
                  variant={isOpen ? "strong" : "default"}
                  glowShadow={isOpen ? theme.glowShadow : undefined}
                  className="overflow-hidden transition-all"
                >
                  <button
                    type="button"
                    onClick={() =>
                      setSelectedId((curr) => (curr === ach.id ? null : ach.id))
                    }
                    className="flex w-full items-start gap-3.5 p-4 text-left cursor-pointer"
                  >
                    <div
                      className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl border border-white text-white shadow-sm"
                      style={{ background: theme.buttonGradient }}
                    >
                      <Trophy className="h-5 w-5" />
                    </div>

                    <div className="min-w-0 flex-1">
                      <span
                        className="inline-flex items-center gap-1 rounded-full px-2.5 py-0.5 text-[11px] font-bold"
                        style={{ background: theme.badgeBg, color: theme.badgeText }}
                      >
                        <Award className="h-3 w-3" />
                        <span>{ach.badge}</span>
                      </span>
                      <h3 className="mt-1.5 text-sm sm:text-base font-extrabold text-[#2F2A28]">
                        {ach.title}
                      </h3>
                    </div>

                    <ChevronDown
                      className={`mt-1 h-4 w-4 shrink-0 text-[#7A6B8A] transition-transform duration-300 ${
                        isOpen ? "rotate-180" : ""
                      }`}
                    />
                  </button>

                  <AnimatePresence initial={false}>
                    {isOpen && (
                      <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: "auto", opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.25 }}
                        className="overflow-hidden"
                      >
                        <div className="border-t border-white/80 bg-white/45 px-4 pt-3 pb-4 text-sm leading-relaxed text-[#4D4459] flex items-start gap-2">
                          <Sparkles className="mt-0.5 h-4 w-4 shrink-0 text-[#A384E6]" />
                          <span>{ach.story}</span>
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </GlassCard>
              );
            })}
          </div>
        </div>
      )}
      renderGame={() => (
        <StopFrameGame
          alreadyCompleted={isModuleCompleted(5)}
          onWin={() => completeModule(5)}
        />
      )}
    />
  );
}
