"use client";

import React from "react";
import { motion } from "framer-motion";
import { Shield, Sparkles } from "lucide-react";
import { questData } from "@/data/questData";
import { useQuest } from "@/context/QuestContext";
import { QUEST_THEMES } from "@/lib/themes";
import { GlassCard } from "@/components/ui/GlassCard";
import { SmartVideo } from "@/components/media/SmartVideo";
import { ModuleShell } from "@/components/modules/ModuleShell";
import { Match3Game } from "@/components/modules/games/Match3Game";

function StatBar({
  label,
  value,
  delay = 0,
}: {
  label: string;
  value: number;
  delay?: number;
}) {
  return (
    <div className="space-y-1">
      <div className="flex items-center justify-between text-xs font-bold text-[#494340]">
        <span>{label}</span>
        <span className="text-[#25578D]">{value}%</span>
      </div>
      <div className="h-2.5 w-full overflow-hidden rounded-full bg-white/75 border border-white/90">
        <motion.div
          initial={{ width: 0 }}
          whileInView={{ width: `${value}%` }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay, ease: "easeOut" }}
          className="h-full rounded-full"
          style={{
            background: "linear-gradient(90deg, #6EA8EE 0%, #92C5FD 100%)",
          }}
        />
      </div>
    </div>
  );
}

export function Module2Superhero() {
  const { completeModule, isModuleCompleted } = useQuest();
  const data = questData.module2;
  const theme = QUEST_THEMES.module2;

  return (
    <ModuleShell
      moduleId={2}
      title={data.title}
      subtitle={data.subtitle}
      symbol={data.symbol}
      passiveLabel="Досье супергероя"
      gameLabel="Три в ряд"
      renderPassive={() => (
        <div className="space-y-4">
          <GlassCard className="p-5">
            <h2 className="font-display text-xl font-extrabold text-[#2F2A28]">
              {data.galleryTitle}
            </h2>
            <p className="mt-1 text-sm text-[#5C5958]">{data.gallerySubtitle}</p>
          </GlassCard>

          <div className="space-y-4">
            {data.heroes.map((hero, idx) => (
              <GlassCard
                key={hero.id}
                variant="strong"
                glowShadow={theme.glowShadow}
                className="overflow-hidden p-4 sm:p-6"
              >
                <div className="grid grid-cols-1 md:grid-cols-2 gap-5 items-center">
                  <SmartVideo
                    src={hero.videoPath}
                    poster={hero.posterPath}
                    title={hero.heroAlias}
                    controls={false}
                    loop
                    autoPlay
                    mutedByDefault
                    showMuteToggle
                    accentColor={theme.accentHex}
                    className="aspect-video w-full"
                  />

                  <div className="flex flex-col justify-between space-y-4">
                    <div>
                      <div className="inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-xs font-bold"
                        style={{ background: theme.badgeBg, color: theme.badgeText }}
                      >
                        <Shield className="h-3.5 w-3.5" />
                        <span>Образ: {hero.heroAlias}</span>
                      </div>

                      <h3 className="mt-2 font-display text-xl font-extrabold text-[#2F2A28]">
                        {hero.name}
                      </h3>

                      <p className="mt-1 flex items-start gap-1.5 text-sm font-semibold text-[#2E5D92]">
                        <Sparkles className="mt-0.5 h-4 w-4 shrink-0" />
                        <span>{hero.tagline}</span>
                      </p>

                      <p className="mt-2.5 text-sm leading-relaxed text-[#544E4B]">
                        {hero.description}
                      </p>
                    </div>

                    <div className="space-y-2.5 rounded-2xl border border-white/85 bg-white/55 p-3.5">
                      <StatBar label="Сила духа" value={hero.stats.strength} delay={idx * 0.08} />
                      <StatBar label="Терпение" value={hero.stats.patience} delay={idx * 0.08 + 0.1} />
                      <StatBar label="Интуиция" value={hero.stats.intuition} delay={idx * 0.08 + 0.2} />
                    </div>
                  </div>
                </div>
              </GlassCard>
            ))}
          </div>
        </div>
      )}
      renderGame={() => (
        <Match3Game
          alreadyCompleted={isModuleCompleted(2)}
          onWin={() => completeModule(2)}
        />
      )}
    />
  );
}
