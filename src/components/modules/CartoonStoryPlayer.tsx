"use client";

import React, { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Pause, Play, RotateCcw, Sparkles } from "lucide-react";
import { CartoonSceneData } from "@/data/questData";
import { QUEST_THEMES } from "@/lib/themes";
import { GlassButton } from "@/components/ui/GlassButton";

function SceneIllustration({ mood }: { mood: CartoonSceneData["mood"] }) {
  if (mood === "comfort") {
    return (
      <svg viewBox="0 0 400 220" className="h-full w-full">
        <defs>
          <linearGradient id="sc1Bg" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#FFF7EA" />
            <stop offset="100%" stopColor="#D8F4EA" />
          </linearGradient>
          <radialGradient id="sc1Glow" cx="50%" cy="56%" r="36%">
            <stop offset="0%" stopColor="#FFE19C" stopOpacity="0.95" />
            <stop offset="100%" stopColor="#FFE19C" stopOpacity="0" />
          </radialGradient>
        </defs>
        <rect width="400" height="220" fill="url(#sc1Bg)" />
        {/* Window light */}
        <rect x="34" y="24" width="76" height="84" rx="12" fill="#FFFDF8" opacity="0.85" />
        <line x1="72" y1="24" x2="72" y2="108" stroke="#D5EAE1" strokeWidth="3" />
        <line x1="34" y1="66" x2="110" y2="66" stroke="#D5EAE1" strokeWidth="3" />
        {/* Warm glow between hands */}
        <circle cx="205" cy="126" r="78" fill="url(#sc1Glow)" />
        {/* Floor */}
        <path d="M0 176 L400 176 L400 220 L0 220 Z" fill="#C7E9DC" opacity="0.55" />
        {/* Broken wooden toy car */}
        <rect x="92" y="158" width="38" height="16" rx="5" fill="#DDA176" />
        <circle cx="101" cy="176" r="6" fill="#7A6558" />
        <circle cx="136" cy="174" r="6" fill="#7A6558" transform="rotate(18 136 174)" />
        {/* Little boy */}
        <circle cx="164" cy="118" r="18" fill="#F9D5BE" />
        <path d="M148 112 Q164 96 180 112" fill="#6F564B" />
        <rect x="148" y="136" width="32" height="36" rx="12" fill="#8CC5B2" />
        {/* Mom crouching with warm glowing hands */}
        <circle cx="248" cy="96" r="21" fill="#F9D5BE" />
        <path d="M226 94 Q248 66 270 96" fill="#8C5D4A" />
        <path d="M222 120 Q248 112 272 128 L272 174 L222 174 Z" fill="#F29E8E" />
        <circle cx="205" cy="134" r="12" fill="#FFD678" opacity="0.9" />
      </svg>
    );
  }

  if (mood === "joy") {
    return (
      <svg viewBox="0 0 400 220" className="h-full w-full">
        <defs>
          <linearGradient id="sc2Bg" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#FFF5DF" />
            <stop offset="100%" stopColor="#C8F0E1" />
          </linearGradient>
          <radialGradient id="sc2Sun" cx="50%" cy="46%" r="48%">
            <stop offset="0%" stopColor="#FFE69A" stopOpacity="0.95" />
            <stop offset="100%" stopColor="#FFE69A" stopOpacity="0" />
          </radialGradient>
        </defs>
        <rect width="400" height="220" fill="url(#sc2Bg)" />
        <circle cx="200" cy="108" r="110" fill="url(#sc2Sun)" />
        <path d="M0 176 L400 176 L400 220 L0 220 Z" fill="#B5E5D2" opacity="0.6" />
        {/* Happy boy running with golden aura */}
        <circle cx="152" cy="106" r="18" fill="#F9D5BE" />
        <path d="M136 100 Q152 84 168 100" fill="#6F564B" />
        <path d="M146 111 Q152 118 158 111" fill="none" stroke="#6F564B" strokeWidth="2.4" strokeLinecap="round" />
        <rect x="136" y="124" width="30" height="38" rx="12" fill="#68BFA1" />
        {/* Mom smiling warmly */}
        <circle cx="264" cy="92" r="21" fill="#F9D5BE" />
        <path d="M242 90 Q264 62 286 90" fill="#8C5D4A" />
        <path d="M256 98 Q264 105 272 98" fill="none" stroke="#6F564B" strokeWidth="2.4" strokeLinecap="round" />
        <path d="M242 115 L286 115 L292 176 L236 176 Z" fill="#F29E8E" />
        {/* Sparkles */}
        <circle cx="206" cy="72" r="4" fill="#FFFFFF" />
        <circle cx="192" cy="118" r="5" fill="#FFF3BF" />
        <circle cx="222" cy="94" r="3.5" fill="#FFFFFF" />
      </svg>
    );
  }

  if (mood === "years") {
    return (
      <svg viewBox="0 0 400 220" className="h-full w-full">
        <defs>
          <linearGradient id="sc3Bg" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#DCEEF2" />
            <stop offset="100%" stopColor="#EAF4EE" />
          </linearGradient>
        </defs>
        <rect width="400" height="220" fill="url(#sc3Bg)" />
        {/* Soft autumn clouds */}
        <ellipse cx="105" cy="52" rx="46" ry="18" fill="#FFFFFF" opacity="0.7" />
        <ellipse cx="295" cy="46" rx="54" ry="20" fill="#FFFFFF" opacity="0.65" />
        <path d="M0 170 L400 170 L400 220 L0 220 Z" fill="#CBE1D9" />
        {/* Cozy house silhouette */}
        <rect x="275" y="102" width="84" height="68" rx="6" fill="#FFFFFF" opacity="0.8" />
        <polygon points="266,104 317,68 368,104" fill="#9CC4B5" />
        {/* Mom 25 years later with two bags */}
        <circle cx="185" cy="90" r="19" fill="#F6D1BC" />
        <path d="M166 88 Q185 62 204 88" fill="#B8ADA8" />
        <path d="M164 111 L206 111 L212 170 L158 170 Z" fill="#89B4A5" />
        {/* Scarf */}
        <rect x="172" y="108" width="26" height="10" rx="5" fill="#F0B5A4" />
        {/* Heavy paper grocery bags */}
        <rect x="136" y="138" width="22" height="28" rx="4" fill="#D5A67D" />
        <rect x="212" y="138" width="22" height="28" rx="4" fill="#D5A67D" />
      </svg>
    );
  }

  return (
    <svg viewBox="0 0 400 220" className="h-full w-full">
      <defs>
        <linearGradient id="sc4Bg" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#E1F7EE" />
          <stop offset="100%" stopColor="#FFF0D6" />
        </linearGradient>
        <radialGradient id="sc4Glow" cx="50%" cy="54%" r="42%">
          <stop offset="0%" stopColor="#FFE08B" stopOpacity="0.95" />
          <stop offset="100%" stopColor="#FFE08B" stopOpacity="0" />
        </radialGradient>
      </defs>
      <rect width="400" height="220" fill="url(#sc4Bg)" />
      <circle cx="204" cy="118" r="96" fill="url(#sc4Glow)" />
      <path d="M0 172 L400 172 L400 220 L0 220 Z" fill="#BCE4D3" opacity="0.65" />
      {/* Mom smiling */}
      <circle cx="164" cy="92" r="19" fill="#F6D1BC" />
      <path d="M145 90 Q164 64 183 90" fill="#B8ADA8" />
      <path d="M144 113 L184 113 L189 172 L139 172 Z" fill="#89B4A5" />
      {/* Grown-up son taking the bags with glowing hands */}
      <circle cx="242" cy="80" r="20" fill="#F6D1BC" />
      <path d="M222 76 Q242 54 262 76" fill="#5A453B" />
      <rect x="220" y="102" width="44" height="70" rx="14" fill="#4FA88B" />
      {/* Glowing shared hands & bags */}
      <circle cx="204" cy="126" r="14" fill="#FFE082" opacity="0.92" />
      <rect x="260" y="136" width="22" height="28" rx="4" fill="#D5A67D" />
      <rect x="284" y="138" width="20" height="26" rx="4" fill="#C9966B" />
    </svg>
  );
}

interface CartoonStoryPlayerProps {
  scenes: CartoonSceneData[];
}

const SCENE_DURATION = 7.5;

export function CartoonStoryPlayer({ scenes }: CartoonStoryPlayerProps) {
  const theme = QUEST_THEMES.module4;
  const [sceneIdx, setSceneIdx] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false);

  const currentScene = scenes[sceneIdx] ?? scenes[0];

  useEffect(() => {
    if (!isPlaying) return;
    const timer = setInterval(() => {
      setSceneIdx((prev) => {
        if (prev + 1 < scenes.length) return prev + 1;
        setIsPlaying(false);
        return prev;
      });
    }, SCENE_DURATION * 1000);
    return () => clearInterval(timer);
  }, [isPlaying, scenes.length]);

  const handleTogglePlay = () => {
    if (!isPlaying && sceneIdx >= scenes.length - 1) {
      setSceneIdx(0);
    }
    setIsPlaying((prev) => !prev);
  };

  const handleReplay = () => {
    setSceneIdx(0);
    setIsPlaying(true);
  };

  return (
    <div className="space-y-4">
      <div className="relative overflow-hidden rounded-3xl border-2 border-white/90 bg-white/60 shadow-lg">
        <div className="aspect-video w-full">
          <AnimatePresence mode="wait">
            <motion.div
              key={currentScene.id}
              initial={{ opacity: 0.2, scale: 0.99 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0.2 }}
              transition={{ duration: 0.45 }}
              className="h-full w-full"
            >
              <SceneIllustration mood={currentScene.mood} />
            </motion.div>
          </AnimatePresence>
        </div>

        {/* Time badge */}
        <div className="absolute top-3 left-3">
          <span className="liquid-glass-pill inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-xs font-extrabold text-[#236953]">
            <Sparkles className="h-3.5 w-3.5" />
            <span>{currentScene.timeRange}</span>
          </span>
        </div>

        {/* Controls */}
        <div className="border-t border-white/85 bg-white/75 p-4 backdrop-blur-md">
          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
            <div>
              <h3 className="text-sm sm:text-base font-extrabold text-[#2F2A28]">
                {currentScene.title}
              </h3>
              <p className="mt-1 text-xs sm:text-sm leading-relaxed text-[#4C5C56]">
                {currentScene.caption}
              </p>
            </div>

            <div className="flex items-center gap-2 shrink-0">
              <GlassButton themeId="module4" size="sm" onClick={handleTogglePlay}>
                {isPlaying ? (
                  <>
                    <Pause className="h-4 w-4 fill-current" />
                    <span>Пауза</span>
                  </>
                ) : (
                  <>
                    <Play className="h-4 w-4 fill-current" />
                    <span>{sceneIdx >= scenes.length - 1 ? "Сначала" : "Смотреть"}</span>
                  </>
                )}
              </GlassButton>

              <GlassButton variant="secondary" size="sm" onClick={handleReplay} aria-label="Повторить">
                <RotateCcw className="h-4 w-4" />
              </GlassButton>
            </div>
          </div>

          {/* Clickable scene selector */}
          <div className="mt-3.5 grid grid-cols-4 gap-1.5">
            {scenes.map((sc, idx) => (
              <button
                key={sc.id}
                type="button"
                onClick={() => setSceneIdx(idx)}
                className={`rounded-xl py-1.5 px-2 text-[11px] font-bold transition-all cursor-pointer ${
                  idx === sceneIdx
                    ? "text-white shadow-xs"
                    : "bg-white/80 text-[#576B63] hover:bg-white"
                }`}
                style={
                  idx === sceneIdx ? { background: theme.buttonGradient } : undefined
                }
              >
                Сцена {idx + 1}
              </button>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
