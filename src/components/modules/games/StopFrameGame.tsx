"use client";

import React, { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import {
  ArrowRight,
  FastForward,
  Film,
  Loader2,
  MessageCircleHeart,
  Pause,
  Play,
  RotateCcw,
  Sparkles,
} from "lucide-react";
import { questData } from "@/data/questData";
import { QUEST_THEMES } from "@/lib/themes";
import { withBasePath } from "@/lib/assetPath";
import { GlassCard } from "@/components/ui/GlassCard";
import { GlassButton } from "@/components/ui/GlassButton";

interface StopFrameGameProps {
  alreadyCompleted: boolean;
  onWin: () => void;
}

type RoundPhase = "ready" | "playing_pre" | "frozen" | "playing_post" | "ended";

export function StopFrameGame({ alreadyCompleted, onWin }: StopFrameGameProps) {
  const theme = QUEST_THEMES.module5;
  const cfg = questData.module5.stopFrame;
  const rounds = cfg.rounds;

  const [roundIdx, setRoundIdx] = useState(0);
  const [phase, setPhase] = useState<RoundPhase>("ready");
  const [wrongComment, setWrongComment] = useState<string | null>(null);
  const [solvedCurrent, setSolvedCurrent] = useState(false);
  const [allDone, setAllDone] = useState(false);
  const [isBuffering, setIsBuffering] = useState(false);

  const [isDemoMode, setIsDemoMode] = useState(false);
  const [demoTime, setDemoTime] = useState(0);

  const videoRef = useRef<HTMLVideoElement | null>(null);
  const round = rounds[roundIdx];
  const nextRound = rounds[roundIdx + 1];

  useEffect(() => {
    setPhase("ready");
    setWrongComment(null);
    setSolvedCurrent(false);
    setIsDemoMode(!round.videoPath);
    setIsBuffering(Boolean(round.videoPath));
    setDemoTime(0);
  }, [roundIdx, round.videoPath]);

  useEffect(() => {
    if (!isDemoMode) return;
    if (phase !== "playing_pre" && phase !== "playing_post") return;

    const timer = setInterval(() => {
      setDemoTime((prev) => {
        const next = Number((prev + 0.1).toFixed(1));
        if (phase === "playing_pre" && !solvedCurrent && next >= round.pauseAt) {
          setPhase("frozen");
          return round.pauseAt;
        }
        if (phase === "playing_post" && next >= round.durationDemo) {
          setPhase("ended");
          return round.durationDemo;
        }
        return next;
      });
    }, 100);

    return () => clearInterval(timer);
  }, [isDemoMode, phase, solvedCurrent, round.pauseAt, round.durationDemo]);

  const startOrPlay = () => {
    setWrongComment(null);
    if (isDemoMode) {
      setDemoTime(0);
      setPhase("playing_pre");
      return;
    }
    const vid = videoRef.current;
    if (!vid) {
      setIsDemoMode(true);
      setDemoTime(0);
      setPhase("playing_pre");
      return;
    }
    vid.currentTime = 0;
    setPhase("playing_pre");
    vid.play().catch(() => {
      setIsDemoMode(true);
      setDemoTime(0);
      setPhase("playing_pre");
    });
  };

  const handleVideoTimeUpdate = () => {
    const vid = videoRef.current;
    if (!vid) return;
    if (phase === "playing_pre" && !solvedCurrent && vid.currentTime >= round.pauseAt) {
      vid.pause();
      vid.currentTime = round.pauseAt;
      setPhase("frozen");
    }
  };

  const handleVideoEnded = () => {
    setPhase("ended");
  };

  const handleRewatchBeforePause = () => {
    setWrongComment(null);
    if (isDemoMode) {
      setDemoTime(0);
      setPhase("playing_pre");
      return;
    }
    const vid = videoRef.current;
    if (!vid) return;
    vid.currentTime = 0;
    setPhase("playing_pre");
    vid.play().catch(() => {});
  };

  const handleOptionPick = (optIdx: number) => {
    if (phase !== "frozen") return;
    if (optIdx === round.correctIndex) {
      setWrongComment(null);
      setSolvedCurrent(true);
      setPhase("playing_post");
      if (!isDemoMode && videoRef.current) {
        videoRef.current.play().catch(() => {});
      }
    } else {
      setWrongComment(round.wrongComment);
    }
  };

  const handleNextRound = () => {
    if (videoRef.current) {
      videoRef.current.pause();
    }
    if (roundIdx + 1 < rounds.length) {
      setRoundIdx((prev) => prev + 1);
    } else {
      setAllDone(true);
      onWin();
    }
  };

  const handleRestartAll = () => {
    setAllDone(false);
    setRoundIdx(0);
  };

  if (allDone) {
    return (
      <GlassCard variant="strong" glowShadow={theme.glowShadow} className="p-6 sm:p-8 text-center">
        <motion.div
          initial={{ scale: 0.85, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          className="mx-auto flex h-20 w-20 items-center justify-center rounded-3xl border border-white text-white shadow-lg"
          style={{ background: theme.buttonGradient }}
        >
          <Sparkles className="h-9 w-9" />
        </motion.div>
        <h3 className="mt-4 font-display text-2xl sm:text-3xl font-extrabold text-[#2F2A28]">
          Все детские моменты угаданы!
        </h3>
        <p className="mx-auto mt-2 max-w-md text-sm sm:text-base text-[#554B63]">
          Ты помнишь каждую шалость и улыбку! Финальный символ «~» твой — пора открывать Шкатулку!
        </p>
        <div className="mt-6">
          <GlassButton variant="secondary" onClick={handleRestartAll}>
            <RotateCcw className="h-4 w-4" />
            <span>Пересмотреть раунды</span>
          </GlassButton>
        </div>
      </GlassCard>
    );
  }

  const demoPct = Math.min(100, (demoTime / round.durationDemo) * 100);
  const pauseMarkerPct = Math.min(100, (round.pauseAt / round.durationDemo) * 100);

  return (
    <GlassCard variant="strong" glowShadow={theme.glowShadow} className="p-5 sm:p-7">
      {/* Hidden preloader for the next round's video so switching rounds feels instant */}
      {nextRound?.videoPath && (
        <video
          key={`preload-${nextRound.id}`}
          src={withBasePath(nextRound.videoPath)}
          preload="auto"
          muted
          playsInline
          className="hidden"
          aria-hidden="true"
        />
      )}

      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2">
        <div>
          <h2 className="font-display text-xl font-extrabold text-[#2F2A28]">
            {cfg.title}
          </h2>
          <p className="mt-1 text-sm text-[#5F556E]">{cfg.description}</p>
        </div>

        <span
          className="self-start shrink-0 rounded-full px-3 py-1 text-xs font-extrabold"
          style={{ background: theme.badgeBg, color: theme.badgeText }}
        >
          Раунд {roundIdx + 1} из {rounds.length}
        </span>
      </div>

      <p className="mt-4 text-center text-sm font-bold text-[#3D334D]">{round.title}</p>

      {/* Portrait 9:16 Video Frame */}
      <div className="relative mx-auto mt-3 aspect-[9/16] w-full max-w-[290px] sm:max-w-[330px] overflow-hidden rounded-3xl border-2 border-white/90 bg-[#1B181C] shadow-xl">
        {!isDemoMode && round.videoPath ? (
          <video
            key={round.videoPath}
            ref={videoRef}
            src={withBasePath(round.videoPath)}
            playsInline
            preload="auto"
            controls={phase === "playing_post" || phase === "ended"}
            onLoadedData={() => setIsBuffering(false)}
            onCanPlay={() => setIsBuffering(false)}
            onWaiting={() => setIsBuffering(true)}
            onPlaying={() => setIsBuffering(false)}
            onTimeUpdate={handleVideoTimeUpdate}
            onEnded={handleVideoEnded}
            onError={() => {
              setIsBuffering(false);
              setIsDemoMode(true);
              setDemoTime(0);
              setPhase("ready");
            }}
            className="h-full w-full object-contain"
          />
        ) : (
          <div
            className="flex h-full w-full flex-col items-center justify-center p-5 text-center"
            style={{
              background:
                "linear-gradient(145deg, rgba(255,255,255,0.85) 0%, rgba(213,188,255,0.45) 55%, rgba(253,232,200,0.6) 100%)",
            }}
          >
            <div className="flex h-12 w-12 items-center justify-center rounded-2xl border border-white bg-white/80 text-[#7A57C2] shadow-sm">
              {phase === "playing_pre" || phase === "playing_post" ? (
                <Pause className="h-6 w-6" />
              ) : (
                <Film className="h-6 w-6" />
              )}
            </div>
            <p className="mt-2.5 text-sm font-extrabold text-[#382E47]">
              {phase === "playing_pre"
                ? "Идёт детское видео..."
                : phase === "playing_post"
                ? round.successComment
                : phase === "ended"
                ? round.revealDescription
                : "Демо-режим стоп-кадра"}
            </p>
            <div className="relative mt-4 h-2.5 w-full max-w-[220px] overflow-hidden rounded-full bg-white/85 border border-white">
              <div
                className="h-full transition-all duration-100 rounded-full"
                style={{ width: `${demoPct}%`, background: theme.buttonGradient }}
              />
              <div
                className="absolute top-0 bottom-0 w-0.5 bg-[#56388F]"
                style={{ left: `${pauseMarkerPct}%` }}
              />
            </div>
            <span className="mt-1.5 text-xs font-bold tabular-nums text-[#56388F]">
              {demoTime.toFixed(1)}с / {round.durationDemo.toFixed(1)}с
            </span>
          </div>
        )}

        {/* Initial Ready Overlay */}
        {phase === "ready" && (
          <div className="absolute inset-0 flex flex-col items-center justify-center gap-3 bg-black/25 p-4 backdrop-blur-[2px]">
            <GlassButton themeId="module5" size="lg" onClick={startOrPlay}>
              <Play className="h-5 w-5 fill-current" />
              <span>Смотреть видео</span>
            </GlassButton>
            {isBuffering && (
              <span className="inline-flex items-center gap-1.5 rounded-full bg-white/85 px-3 py-1 text-[11px] font-bold text-[#4A413D]">
                <Loader2 className="h-3 w-3 animate-spin" />
                <span>Подгружаем видео...</span>
              </span>
            )}
          </div>
        )}

        {/* Active Buffering Pill during playback */}
        {phase !== "ready" && phase !== "frozen" && isBuffering && (
          <div className="pointer-events-none absolute top-3 left-3 right-3 flex justify-center">
            <span className="inline-flex items-center gap-1.5 rounded-full bg-white/90 px-3 py-1 text-xs font-bold text-[#4A413D] shadow-md">
              <Loader2 className="h-3.5 w-3.5 animate-spin" />
              <span>Буферизация...</span>
            </span>
          </div>
        )}

        {/* Paused corner badge */}
        {phase === "frozen" && (
          <div className="pointer-events-none absolute top-3 left-3 right-3 flex justify-center">
            <span
              className="inline-flex items-center gap-1.5 rounded-full border border-white/85 px-3.5 py-1.5 text-xs font-extrabold text-white shadow-lg"
              style={{ background: theme.buttonGradient }}
            >
              <Pause className="h-3.5 w-3.5 fill-current" />
              <span>СТОП-КАДР! Ответь ниже ↓</span>
            </span>
          </div>
        )}
      </div>

      {/* STOP-FRAME Question Panel */}
      <AnimatePresence>
        {phase === "frozen" && (
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -6 }}
            className="mx-auto mt-5 max-w-md rounded-3xl border border-white/90 bg-white/80 p-4 sm:p-5 shadow-md space-y-3"
          >
            <div className="flex items-center justify-between gap-2">
              <span className="text-xs font-extrabold uppercase tracking-wider text-[#56388F]">
                Что я сказал дальше?
              </span>

              <button
                type="button"
                onClick={handleRewatchBeforePause}
                className="inline-flex items-center gap-1 rounded-full bg-white px-2.5 py-1 text-[11px] font-bold text-[#56388F] border border-[#E5D7FF] hover:bg-[#FAF6FF] cursor-pointer"
              >
                <RotateCcw className="h-3 w-3" />
                <span>Пересмотреть до паузы</span>
              </button>
            </div>

            <h3 className="text-sm sm:text-base font-extrabold text-[#2F2A28]">
              {round.question}
            </h3>

            <div className="space-y-2">
              {round.options.map((opt, idx) => (
                <button
                  key={idx}
                  type="button"
                  onClick={() => handleOptionPick(idx)}
                  className="w-full rounded-2xl border border-[#EAE0FF] bg-white px-4 py-3 text-left text-sm font-semibold text-[#2F2A28] shadow-xs transition-all hover:border-[#A384E6] hover:bg-[#FAF6FF] cursor-pointer"
                >
                  {opt}
                </button>
              ))}
            </div>

            {wrongComment && (
              <motion.div
                initial={{ opacity: 0, y: 4 }}
                animate={{ opacity: 1, y: 0 }}
                className="flex items-start gap-2.5 rounded-2xl border border-[#D5BCFF] bg-[#FBF8FF] p-3 text-xs sm:text-sm text-[#4F3B78]"
              >
                <MessageCircleHeart className="mt-0.5 h-4 w-4 shrink-0 text-[#A384E6]" />
                <span>{wrongComment}</span>
              </motion.div>
            )}
          </motion.div>
        )}
      </AnimatePresence>

      {/* Bottom Controls for playing_post (with SKIP button!) and ended */}
      <div className="mt-4 flex flex-col items-center gap-3">
        {phase === "playing_post" && (
          <div className="flex w-full flex-col sm:flex-row sm:items-center sm:justify-between gap-3 rounded-2xl border border-white/90 bg-white/75 p-4">
            <p className="inline-flex items-center gap-2 text-sm font-bold text-[#56388F]">
              <Sparkles className="h-4 w-4 shrink-0" />
              <span>{round.successComment}</span>
            </p>
            <GlassButton
              variant="secondary"
              size="sm"
              onClick={handleNextRound}
              className="shrink-0"
            >
              <FastForward className="h-4 w-4 text-[#56388F]" />
              <span>
                {roundIdx + 1 < rounds.length
                  ? "Пропустить видео →"
                  : "Пропустить и забрать ~"}
              </span>
            </GlassButton>
          </div>
        )}

        {phase === "ended" && (
          <div className="flex w-full flex-col sm:flex-row sm:items-center sm:justify-between gap-3 rounded-2xl border border-white/90 bg-white/75 p-4">
            <div>
              <p className="text-xs font-extrabold uppercase tracking-wider text-[#56388F]">
                Момент досмотрен!
              </p>
              <p className="mt-0.5 text-sm text-[#423854]">{round.revealDescription}</p>
            </div>
            <GlassButton themeId="module5" onClick={handleNextRound} className="shrink-0">
              <span>
                {roundIdx + 1 < rounds.length
                  ? "Следующий раунд"
                  : "Забрать финальный символ ~"}
              </span>
              <ArrowRight className="h-4 w-4" />
            </GlassButton>
          </div>
        )}
      </div>

      {alreadyCompleted && (
        <p className="mt-3 text-center text-xs font-medium text-[#6B5E7D]">
          Символ «~» уже в коллекции — можешь пересматривать ролики ещё раз!
        </p>
      )}
    </GlassCard>
  );
}
