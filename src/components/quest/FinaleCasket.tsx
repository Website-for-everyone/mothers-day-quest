"use client";

import React, { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import confetti from "canvas-confetti";
import { ArrowLeft, Gift, Heart, Mic, Sparkles, Video } from "lucide-react";
import { questData, SymbolChar } from "@/data/questData";
import { useQuest } from "@/context/QuestContext";
import { QUEST_THEMES } from "@/lib/themes";
import { GlassCard } from "@/components/ui/GlassCard";
import { GlassButton } from "@/components/ui/GlassButton";
import { SmartAudio } from "@/components/media/SmartAudio";
import { SmartVideo } from "@/components/media/SmartVideo";

type CasketStage = "collecting" | "transforming" | "opened";

export function FinaleCasket() {
  const { setScreen, progress, markFinaleCompleted } = useQuest();
  const theme = QUEST_THEMES.finale;
  const finale = questData.finale;
  const order = questData.symbolOrder;

  const [inserted, setInserted] = useState<SymbolChar[]>([]);
  const [stage, setStage] = useState<CasketStage>("collecting");
  const [flippedToLetters, setFlippedToLetters] = useState(false);
  const autoInsertTimersRef = useRef<ReturnType<typeof setTimeout>[]>([]);
  const autoInsertingRef = useRef(false);

  const launchCelebration = () => {
    try {
      const colors = ["#F3C6C6", "#FDE8C8", "#A9D2FF", "#A6E3CD", "#D5BCFF", "#F7B2C8"];
      confetti({
        particleCount: 90,
        spread: 85,
        origin: { y: 0.55 },
        colors,
      });
      setTimeout(() => {
        confetti({
          particleCount: 60,
          angle: 60,
          spread: 65,
          origin: { x: 0.1, y: 0.65 },
          colors,
        });
        confetti({
          particleCount: 60,
          angle: 120,
          spread: 65,
          origin: { x: 0.9, y: 0.65 },
          colors,
        });
      }, 350);
    } catch {
      // Ignore confetti errors
    }
  };

  useEffect(() => {
    if (inserted.length === order.length && stage === "collecting") {
      setStage("transforming");
    }
  }, [inserted.length, order.length, stage]);

  useEffect(() => {
    if (stage !== "transforming") return;
    const t1 = setTimeout(() => {
      setFlippedToLetters(true);
      launchCelebration();
    }, 400);

    const t2 = setTimeout(() => {
      setStage("opened");
      markFinaleCompleted();
    }, 1700);

    return () => {
      clearTimeout(t1);
      clearTimeout(t2);
    };
  }, [stage, markFinaleCompleted]);

  useEffect(() => {
    return () => {
      autoInsertTimersRef.current.forEach(clearTimeout);
    };
  }, []);

  const insertSymbol = (sym: SymbolChar) => {
    if (stage !== "collecting") return;
    if (!progress.collectedSymbols.includes(sym)) return;
    setInserted((prev) => (prev.includes(sym) ? prev : [...prev, sym]));
  };

  const insertAllSymbols = () => {
    if (stage !== "collecting" || autoInsertingRef.current) return;
    autoInsertingRef.current = true;
    const remaining = order.filter((s) => !inserted.includes(s));
    remaining.forEach((sym, idx) => {
      const id = setTimeout(() => {
        setInserted((prev) => (prev.includes(sym) ? prev : [...prev, sym]));
      }, idx * 140);
      autoInsertTimersRef.current.push(id);
    });
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -12 }}
      transition={{ duration: 0.45 }}
      className="mx-auto w-full max-w-3xl px-3 sm:px-6 pt-4 pb-14 space-y-5"
    >
      {/* Top Bar */}
      <div className="flex items-center justify-between">
        <GlassButton variant="secondary" size="sm" onClick={() => setScreen("map")}>
          <ArrowLeft className="h-4 w-4" />
          <span>На карту</span>
        </GlassButton>

        <span
          className="liquid-glass-pill rounded-full px-3.5 py-1 text-xs font-bold"
          style={{ color: theme.badgeText }}
        >
          Финал · Шкатулка
        </span>
      </div>

      {/* Casket Card */}
      <GlassCard variant="strong" glowShadow={theme.glowShadow} className="p-6 sm:p-8 text-center">
        <motion.div
          animate={
            stage === "transforming"
              ? { scale: [1, 1.12, 1], rotate: [0, -3, 3, 0] }
              : undefined
          }
          transition={{ duration: 0.8 }}
          className="mx-auto flex h-16 w-16 items-center justify-center rounded-3xl border border-white/95 text-white shadow-lg"
          style={{ background: theme.buttonGradient }}
        >
          {stage === "opened" ? (
            <Heart className="h-8 w-8 fill-white" />
          ) : (
            <Gift className="h-8 w-8" />
          )}
        </motion.div>

        <h1 className="mt-4 font-display text-2xl sm:text-3xl font-extrabold text-[#2F2A28]">
          {stage === "opened" ? "Слово открыто!" : finale.casketTitle}
        </h1>

        {stage !== "opened" && (
          <p className="mx-auto mt-2 max-w-md text-sm sm:text-base text-[#63554F]">
            {finale.casketSubtitle}
          </p>
        )}

        {/* 6 Casket Slots */}
        <div className="relative mx-auto mt-6 grid max-w-md grid-cols-6 gap-2 sm:gap-3">
          {order.map((sym, idx) => {
            const isPlaced = inserted.includes(sym);
            const letter = questData.symbols[sym].letter;

            return (
              <div key={sym} className="perspective-1000 aspect-square">
                <motion.div
                  animate={{
                    rotateY: flippedToLetters ? 180 : 0,
                    scale:
                      stage === "transforming" && !flippedToLetters ? [1, 1.08, 1] : 1,
                  }}
                  transition={{
                    rotateY: { duration: 0.75, delay: idx * 0.08, ease: "easeInOut" },
                    scale: { duration: 0.45 },
                  }}
                  className="preserve-3d relative h-full w-full"
                >
                  {/* Front: Symbol Slot */}
                  <div
                    className={`backface-hidden absolute inset-0 flex items-center justify-center rounded-2xl border-2 text-xl sm:text-2xl font-extrabold transition-all ${
                      isPlaced
                        ? "border-white bg-gradient-to-br from-[#FDE8C8] to-[#F3C6C6] text-[#3B2E2A] shadow-md"
                        : "border-dashed border-[#D6C5BE] bg-white/45 text-[#C4B4AE]"
                    }`}
                  >
                    {isPlaced ? sym : "·"}
                  </div>

                  {/* Back: Transformed Russian Letter */}
                  <div
                    className="backface-hidden rotate-y-180 absolute inset-0 flex items-center justify-center rounded-2xl border-2 border-white text-xl sm:text-2xl font-extrabold text-white shadow-lg"
                    style={{ background: theme.buttonGradient }}
                  >
                    {letter}
                  </div>
                </motion.div>
              </div>
            );
          })}
        </div>

        {/* Tray of Collected Symbols */}
        <AnimatePresence>
          {stage === "collecting" && (
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, height: 0 }}
              className="mt-7 space-y-4"
            >
              <p className="text-xs font-bold uppercase tracking-wider text-[#8C7971]">
                Нажимай на собранные символы ({inserted.length} / {order.length})
              </p>

              <div className="flex flex-wrap items-center justify-center gap-2.5">
                {order.map((sym) => {
                  const placed = inserted.includes(sym);
                  return (
                    <motion.button
                      key={sym}
                      type="button"
                      disabled={placed}
                      whileHover={placed ? undefined : { scale: 1.08, y: -2 }}
                      whileTap={placed ? undefined : { scale: 0.94 }}
                      onClick={() => insertSymbol(sym)}
                      className={`flex h-13 w-13 items-center justify-center rounded-2xl border-2 text-xl font-extrabold transition-all ${
                        placed
                          ? "border-white/50 bg-white/30 text-[#C9BAB4] opacity-40 cursor-default scale-90"
                          : "border-white bg-white/85 text-[#3B2E2A] shadow-md cursor-pointer hover:bg-white"
                      }`}
                    >
                      {sym}
                    </motion.button>
                  );
                })}
              </div>

              <GlassButton
                themeId="finale"
                size="lg"
                onClick={insertAllSymbols}
                className="w-full sm:w-auto min-w-[240px]"
              >
                <Sparkles className="h-5 w-5" />
                <span>Вставить все символы</span>
              </GlassButton>
            </motion.div>
          )}
        </AnimatePresence>
      </GlassCard>

      {/* Final Letter & Media Scene */}
      <AnimatePresence>
        {stage === "opened" && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55 }}
            className="space-y-5"
          >
            {/* Heartfelt Letter */}
            <GlassCard variant="strong" glowShadow={theme.glowShadow} className="p-6 sm:p-9">
              <div className="inline-flex items-center gap-1.5 rounded-full bg-white/80 px-3.5 py-1 text-xs font-bold text-[#8B5A2B]">
                <Heart className="h-3.5 w-3.5 fill-[#E79B9B] text-[#E79B9B]" />
                <span>Письмо от всего сердца</span>
              </div>

              <h2 className="mt-4 font-display text-2xl sm:text-3xl font-extrabold text-[#2F2A28]">
                {finale.letterTitle}
              </h2>

              <div className="mt-5 space-y-4">
                {finale.letterParagraphs.map((para, idx) => (
                  <motion.p
                    key={idx}
                    initial={{ opacity: 0, y: 12 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.2 + idx * 0.28, duration: 0.5 }}
                    className="text-base sm:text-lg leading-relaxed text-[#423833]"
                  >
                    {para}
                  </motion.p>
                ))}
              </div>

              <motion.p
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.2 + finale.letterParagraphs.length * 0.28 + 0.2 }}
                className="mt-7 text-right font-display text-lg font-extrabold text-[#9A4E4E]"
              >
                {finale.signature}
              </motion.p>
            </GlassCard>

            {/* Optional Voice Message */}
            {finale.voiceMessage.enabled && (
              <div className="space-y-2">
                <div className="flex items-center gap-2 px-2 text-xs font-bold uppercase tracking-wider text-[#8C6A5B]">
                  <Mic className="h-3.5 w-3.5" />
                  <span>Голосовое поздравление</span>
                </div>
                <SmartAudio
                  src={finale.voiceMessage.audioPath}
                  title={finale.voiceMessage.title}
                  subtitle={finale.voiceMessage.subtitle}
                  themeId="finale"
                />
              </div>
            )}

            {/* Optional Finale Video */}
            {finale.finaleVideo.enabled && (
              <GlassCard className="p-5 sm:p-6">
                <div className="mb-3 flex items-center gap-2 text-sm font-extrabold text-[#2F2A28]">
                  <Video className="h-4 w-4 text-[#D97C86]" />
                  <span>{finale.finaleVideo.title}</span>
                </div>
                <SmartVideo
                  src={finale.finaleVideo.videoPath}
                  poster={finale.finaleVideo.posterPath}
                  title={finale.finaleVideo.title}
                  controls
                  accentColor={theme.accentHex}
                  className="aspect-video w-full"
                />
              </GlassCard>
            )}

            <div className="text-center pt-2">
              <GlassButton
                variant="secondary"
                size="lg"
                onClick={() => setScreen("map")}
              >
                <ArrowLeft className="h-4 w-4" />
                <span>Вернуться на карту воспоминаний</span>
              </GlassButton>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  );
}
