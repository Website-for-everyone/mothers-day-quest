"use client";

import React, { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ChevronDown, Heart, Sparkles } from "lucide-react";
import { questData } from "@/data/questData";
import { useQuest } from "@/context/QuestContext";
import { QUEST_THEMES } from "@/lib/themes";
import { GlassCard } from "@/components/ui/GlassCard";
import { SmartAudio } from "@/components/media/SmartAudio";
import { ModuleShell } from "@/components/modules/ModuleShell";
import { QuizGame } from "@/components/modules/games/QuizGame";

export function Module3Telepathy() {
  const { completeModule, isModuleCompleted } = useQuest();
  const data = questData.module3;
  const theme = QUEST_THEMES.module3;

  const [openIds, setOpenIds] = useState<string[]>([data.reasons[0]?.id ?? ""]);

  const toggleReason = (id: string) => {
    setOpenIds((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  return (
    <ModuleShell
      moduleId={3}
      title={data.title}
      subtitle={data.subtitle}
      symbol={data.symbol}
      passiveLabel="Почему ты лучшая"
      gameLabel="Квиз телепатии"
      renderPassive={() => (
        <div className="space-y-5">
          {data.music.enabled && data.music.audioPath && (
            <SmartAudio
              src={data.music.audioPath}
              coverSrc={data.music.coverPath}
              title={data.music.title}
              subtitle={data.music.artist}
              themeId="module3"
            />
          )}

          {/* Reasons List */}
          <GlassCard className="p-5 sm:p-6">
            <div className="flex items-center justify-between gap-2">
              <div>
                <h2 className="font-display text-xl font-extrabold text-[#2F2A28]">
                  {data.reasonsTitle}
                </h2>
                <p className="mt-1 text-sm text-[#6B5B61]">{data.reasonsSubtitle}</p>
              </div>
              <span
                className="shrink-0 rounded-full px-3 py-1 text-xs font-bold"
                style={{ background: theme.badgeBg, color: theme.badgeText }}
              >
                {openIds.length} / {data.reasons.length}
              </span>
            </div>

            <div className="mt-4 space-y-2.5">
              {data.reasons.map((reason, idx) => {
                const isOpen = openIds.includes(reason.id);
                return (
                  <div
                    key={reason.id}
                    className="overflow-hidden rounded-2xl border border-white/85 bg-white/60 transition-colors"
                  >
                    <button
                      type="button"
                      onClick={() => toggleReason(reason.id)}
                      className="flex w-full items-center justify-between gap-3 px-4 py-3.5 text-left cursor-pointer hover:bg-white/50"
                    >
                      <div className="flex items-center gap-3 min-w-0">
                        <span
                          className="flex h-7 w-7 shrink-0 items-center justify-center rounded-xl text-xs font-extrabold text-white"
                          style={{ background: theme.buttonGradient }}
                        >
                          {idx + 1}
                        </span>
                        <span className="text-sm sm:text-base font-bold text-[#2F2A28]">
                          {reason.title}
                        </span>
                      </div>
                      <ChevronDown
                        className={`h-4 w-4 shrink-0 text-[#8A767D] transition-transform duration-300 ${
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
                          <div className="border-t border-white/75 px-4 pt-3 pb-4 text-sm leading-relaxed text-[#57494E] flex items-start gap-2.5">
                            <Heart className="mt-0.5 h-4 w-4 shrink-0 text-[#E582A3] fill-[#F7B2C8]" />
                            <span>{reason.text}</span>
                          </div>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </div>
                );
              })}
            </div>

            {openIds.length < data.reasons.length && (
              <div className="mt-4 text-center">
                <button
                  type="button"
                  onClick={() => setOpenIds(data.reasons.map((r) => r.id))}
                  className="inline-flex items-center gap-1.5 text-xs font-bold text-[#8C3856] hover:underline cursor-pointer"
                >
                  <Sparkles className="h-3.5 w-3.5" />
                  <span>Раскрыть все признания сразу</span>
                </button>
              </div>
            )}
          </GlassCard>
        </div>
      )}
      renderGame={() => (
        <QuizGame
          alreadyCompleted={isModuleCompleted(3)}
          onWin={() => completeModule(3)}
        />
      )}
    />
  );
}
