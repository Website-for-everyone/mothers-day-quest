"use client";

import React, { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowRight, MessageCircleHeart, RotateCcw, Sparkles, Star } from "lucide-react";
import { questData } from "@/data/questData";
import { QUEST_THEMES } from "@/lib/themes";
import { GlassCard } from "@/components/ui/GlassCard";
import { GlassButton } from "@/components/ui/GlassButton";

interface QuizGameProps {
  alreadyCompleted: boolean;
  onWin: () => void;
}

export function QuizGame({ alreadyCompleted, onWin }: QuizGameProps) {
  const theme = QUEST_THEMES.module3;
  const quiz = questData.module3.quiz;
  const questions = quiz.questions;

  const [currentIndex, setCurrentIndex] = useState(0);
  const [selectedWrongIdx, setSelectedWrongIdx] = useState<number | null>(null);
  const [missedCurrent, setMissedCurrent] = useState(false);
  const [firstTryScore, setFirstTryScore] = useState(0);
  const [answeredCorrect, setAnsweredCorrect] = useState(false);
  const [finished, setFinished] = useState(false);

  const currentQ = questions[currentIndex];

  const handleSelectOption = (optIndex: number) => {
    if (answeredCorrect || selectedWrongIdx !== null) return;

    if (optIndex === currentQ.correctIndex) {
      setAnsweredCorrect(true);
      if (!missedCurrent) {
        setFirstTryScore((prev) => prev + 1);
      }
    } else {
      setMissedCurrent(true);
      setSelectedWrongIdx(optIndex);
    }
  };

  const handleRetry = () => {
    setSelectedWrongIdx(null);
  };

  const handleNext = () => {
    if (currentIndex + 1 < questions.length) {
      setCurrentIndex((prev) => prev + 1);
      setSelectedWrongIdx(null);
      setMissedCurrent(false);
      setAnsweredCorrect(false);
    } else {
      setFinished(true);
      onWin();
    }
  };

  const handleRestart = () => {
    setCurrentIndex(0);
    setSelectedWrongIdx(null);
    setMissedCurrent(false);
    setFirstTryScore(0);
    setAnsweredCorrect(false);
    setFinished(false);
  };

  if (finished) {
    const rankInfo =
      quiz.rankByScore[firstTryScore] ??
      quiz.rankByScore[0];

    return (
      <GlassCard variant="strong" glowShadow={theme.glowShadow} className="p-6 sm:p-8 text-center">
        <motion.div
          initial={{ scale: 0.85, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          className="mx-auto flex h-20 w-20 items-center justify-center rounded-3xl border border-white/90 text-white shadow-lg"
          style={{ background: theme.buttonGradient }}
        >
          <Star className="h-9 w-9 fill-current" />
        </motion.div>

        <p
          className="mt-4 text-xs font-extrabold uppercase tracking-wider"
          style={{ color: theme.badgeText }}
        >
          Результат с первой попытки
        </p>
        <h3 className="mt-1 font-display text-2xl sm:text-3xl font-extrabold text-[#2F2A28]">
          {rankInfo.title}
        </h3>
        <p className="mx-auto mt-3 max-w-md text-sm sm:text-base leading-relaxed text-[#57494E]">
          {rankInfo.subtitle}
        </p>

        <div className="mt-6">
          <GlassButton variant="secondary" onClick={handleRestart}>
            <RotateCcw className="h-4 w-4" />
            <span>Пройти квиз ещё раз</span>
          </GlassButton>
        </div>
      </GlassCard>
    );
  }

  return (
    <GlassCard variant="strong" glowShadow={theme.glowShadow} className="p-5 sm:p-7">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2">
        <div>
          <h2 className="font-display text-xl font-extrabold text-[#2F2A28]">
            {quiz.title}
          </h2>
          <p className="mt-1 text-sm text-[#6B5B61]">{quiz.description}</p>
        </div>
        <span
          className="self-start shrink-0 rounded-full px-3 py-1 text-xs font-extrabold"
          style={{ background: theme.badgeBg, color: theme.badgeText }}
        >
          Вопрос {currentIndex + 1} / {questions.length}
        </span>
      </div>

      {/* Progress dots */}
      <div className="mt-4 flex gap-1.5">
        {questions.map((q, idx) => (
          <div
            key={q.id}
            className="h-2 flex-1 rounded-full transition-all duration-300"
            style={{
              background:
                idx < currentIndex
                  ? "#E582A3"
                  : idx === currentIndex
                  ? "#F2A5BE"
                  : "rgba(255,255,255,0.7)",
            }}
          />
        ))}
      </div>

      {/* Question Card */}
      <AnimatePresence mode="wait">
        <motion.div
          key={currentQ.id}
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -8 }}
          transition={{ duration: 0.2 }}
          className="mt-5"
        >
          <div className="rounded-2xl border border-white/85 bg-white/65 p-4 sm:p-5">
            <h3 className="text-base sm:text-lg font-extrabold leading-snug text-[#2F2A28]">
              {currentQ.question}
            </h3>
          </div>

          {/* Options */}
          <div className="mt-4 space-y-2.5">
            {currentQ.options.map((opt, idx) => {
              const isWrong = selectedWrongIdx === idx;
              const isRight = answeredCorrect && idx === currentQ.correctIndex;

              return (
                <motion.button
                  key={idx}
                  type="button"
                  whileTap={answeredCorrect || selectedWrongIdx !== null ? undefined : { scale: 0.985 }}
                  disabled={answeredCorrect || selectedWrongIdx !== null}
                  onClick={() => handleSelectOption(idx)}
                  className={`flex w-full items-center gap-3 rounded-2xl border px-4 py-3.5 text-left text-sm sm:text-base font-semibold transition-all cursor-pointer disabled:cursor-default ${
                    isRight
                      ? "border-[#5BB89A] bg-[#E8FBF3]/90 text-[#1F5E4A] shadow-sm"
                      : isWrong
                      ? "border-[#E582A3] bg-[#FFF0F4]/90 text-[#8C3856]"
                      : "border-white/90 bg-white/65 text-[#3B3230] hover:bg-white/85"
                  }`}
                >
                  <span
                    className={`flex h-7 w-7 shrink-0 items-center justify-center rounded-xl text-xs font-extrabold ${
                      isRight
                        ? "bg-[#5BB89A] text-white"
                        : isWrong
                        ? "bg-[#E582A3] text-white"
                        : "bg-white/90 text-[#7A666D]"
                    }`}
                  >
                    {idx + 1}
                  </span>
                  <span className="flex-1">{opt}</span>
                </motion.button>
              );
            })}
          </div>
        </motion.div>
      </AnimatePresence>

      {/* Wrong Answer Reaction */}
      <AnimatePresence>
        {selectedWrongIdx !== null && (
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -6 }}
            className="mt-5 rounded-3xl border border-[#F7B2C8] bg-white/80 p-4 sm:p-5 space-y-3"
          >
            <div className="flex items-start gap-3">
              <div
                className="flex h-10 w-10 shrink-0 items-center justify-center rounded-2xl text-white shadow-xs"
                style={{ background: theme.buttonGradient }}
              >
                <MessageCircleHeart className="h-5 w-5" />
              </div>
              <div className="flex-1">
                <p className="text-xs font-extrabold uppercase tracking-wider text-[#8C3856]">
                  Подсказка от Даниэля
                </p>
                <p className="mt-1 text-sm leading-relaxed text-[#4E3C42]">
                  {currentQ.wrongReaction}
                </p>
              </div>
            </div>

            <GlassButton themeId="module3" onClick={handleRetry} className="w-full">
              <RotateCcw className="h-4 w-4" />
              <span>Попробовать ещё раз</span>
            </GlassButton>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Correct Answer Praise */}
      <AnimatePresence>
        {answeredCorrect && (
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0 }}
            className="mt-5 rounded-3xl border border-[#A6E3CD] bg-[#F2FCF8]/90 p-4 sm:p-5 space-y-3"
          >
            <div className="flex items-start gap-3">
              <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-2xl bg-[#5BB89A] text-white shadow-sm">
                <Star className="h-5 w-5 fill-current" />
              </div>
              <div>
                <p className="inline-flex items-center gap-1 text-xs font-extrabold uppercase tracking-wider text-[#236953]">
                  <Sparkles className="h-3.5 w-3.5" />
                  <span>Есть контакт!</span>
                </p>
                <p className="mt-1 text-sm font-medium text-[#2A4C41]">
                  {currentQ.correctPraise}
                </p>
              </div>
            </div>

            <GlassButton themeId="module3" onClick={handleNext} className="w-full">
              <span>
                {currentIndex + 1 < questions.length
                  ? "Следующий вопрос"
                  : "Посмотреть результат и забрать @"}
              </span>
              <ArrowRight className="h-4 w-4" />
            </GlassButton>
          </motion.div>
        )}
      </AnimatePresence>

      {alreadyCompleted && (
        <p className="mt-4 text-center text-xs font-medium text-[#8C7A80]">
          Символ «@» уже собран — можно перепроходить квиз в удовольствие!
        </p>
      )}
    </GlassCard>
  );
}
