"use client";

import React, { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { Eye, RefreshCw, Sparkles, Wand2 } from "lucide-react";
import { questData } from "@/data/questData";
import { QUEST_THEMES } from "@/lib/themes";
import { withBasePath } from "@/lib/assetPath";
import { GlassCard } from "@/components/ui/GlassCard";
import { GlassButton } from "@/components/ui/GlassButton";

const DEMO_PUZZLE_SVG =
  "data:image/svg+xml;utf8," +
  encodeURIComponent(`
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 600 600">
  <defs>
    <linearGradient id="bg" x1="0%" y1="0%" x2="100%" y2="100%">
      <stop offset="0%" stop-color="#FFF5EB"/>
      <stop offset="50%" stop-color="#FFD9C2"/>
      <stop offset="100%" stop-color="#F6B8D0"/>
    </linearGradient>
    <linearGradient id="heart" x1="0%" y1="0%" x2="100%" y2="100%">
      <stop offset="0%" stop-color="#F78DA7"/>
      <stop offset="100%" stop-color="#F4A261"/>
    </linearGradient>
  </defs>
  <rect width="600" height="600" fill="url(#bg)"/>
  <path d="M300 410 C300 410 155 315 155 215 C155 158 202 125 248 125 C278 125 294 142 300 156 C306 142 322 125 352 125 C398 125 445 158 445 215 C445 315 300 410 300 410 Z" fill="url(#heart)" stroke="#FFFFFF" stroke-width="10"/>
  <text x="300" y="268" text-anchor="middle" font-family="sans-serif" font-size="44" font-weight="800" fill="#FFFFFF">МАМЕ</text>
</svg>`);

function createShuffledTiles(gridSize: number): number[] {
  const total = gridSize * gridSize;
  const arr = Array.from({ length: total }, (_, idx) => idx);
  for (let i = arr.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [arr[i], arr[j]] = [arr[j], arr[i]];
  }
  if (arr.every((v, i) => v === i)) {
    [arr[0], arr[1]] = [arr[1], arr[0]];
  }
  return arr;
}

interface SwapPuzzleGameProps {
  alreadyCompleted: boolean;
  onWin: () => void;
}

export function SwapPuzzleGame({ alreadyCompleted, onWin }: SwapPuzzleGameProps) {
  const theme = QUEST_THEMES.module1;
  const puzzleCfg = questData.module1.puzzle;
  const gridSize = puzzleCfg.gridSize || 5;
  const totalTiles = gridSize * gridSize;

  const [tiles, setTiles] = useState<number[]>(() => createShuffledTiles(gridSize));
  const [selectedSlot, setSelectedSlot] = useState<number | null>(null);
  const [showPreview, setShowPreview] = useState(false);
  const [moves, setMoves] = useState(0);
  const [won, setWon] = useState(false);
  const [resolvedSrc, setResolvedSrc] = useState<string>(() =>
    puzzleCfg.imagePath ? withBasePath(puzzleCfg.imagePath) : DEMO_PUZZLE_SVG
  );

  useEffect(() => {
    if (!puzzleCfg.imagePath) {
      setResolvedSrc(DEMO_PUZZLE_SVG);
      return;
    }
    const targetUrl = withBasePath(puzzleCfg.imagePath);
    const probe = new Image();
    probe.onload = () => setResolvedSrc(targetUrl);
    probe.onerror = () => setResolvedSrc(DEMO_PUZZLE_SVG);
    probe.src = targetUrl;
  }, [puzzleCfg.imagePath]);

  const checkWin = (next: number[]) => {
    if (next.every((val, idx) => val === idx)) {
      setWon(true);
      onWin();
    }
  };

  const handleTileClick = (slotIndex: number) => {
    if (won) return;

    if (selectedSlot === null) {
      setSelectedSlot(slotIndex);
      return;
    }

    if (selectedSlot === slotIndex) {
      setSelectedSlot(null);
      return;
    }

    const next = [...tiles];
    [next[selectedSlot], next[slotIndex]] = [next[slotIndex], next[selectedSlot]];
    setTiles(next);
    setSelectedSlot(null);
    setMoves((m) => m + 1);
    checkWin(next);
  };

  const handleHelpPiece = () => {
    if (won) return;
    const misplacedSlot = tiles.findIndex((pieceId, idx) => pieceId !== idx);
    if (misplacedSlot === -1) return;
    const targetPieceSlot = tiles.indexOf(misplacedSlot);
    if (targetPieceSlot === -1) return;

    const next = [...tiles];
    [next[misplacedSlot], next[targetPieceSlot]] = [
      next[targetPieceSlot],
      next[misplacedSlot],
    ];
    setTiles(next);
    setSelectedSlot(null);
    setMoves((m) => m + 1);
    checkWin(next);
  };

  const resetPuzzle = () => {
    setTiles(createShuffledTiles(gridSize));
    setSelectedSlot(null);
    setMoves(0);
    setWon(false);
  };

  const correctCount = tiles.filter((val, idx) => val === idx).length;
  const maxStep = Math.max(1, gridSize - 1);

  return (
    <GlassCard variant="strong" glowShadow={theme.glowShadow} className="p-5 sm:p-7">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
        <div>
          <h2 className="font-display text-xl font-extrabold text-[#2F2A28]">
            {puzzleCfg.title}
          </h2>
          <p className="mt-1 text-sm text-[#675A54]">{puzzleCfg.description}</p>
        </div>

        <div className="flex items-center gap-2 shrink-0">
          <span className="liquid-glass-pill rounded-full px-3 py-1 text-xs font-bold text-[#6C584F]">
            На месте: {correctCount}/{totalTiles}
          </span>
          <span className="liquid-glass-pill rounded-full px-3 py-1 text-xs font-bold text-[#6C584F]">
            Ходов: {moves}
          </span>
        </div>
      </div>

      {/* N x N Puzzle Board */}
      <div className="relative mx-auto mt-5 aspect-square w-full max-w-[380px] overflow-hidden rounded-3xl border-2 border-white/90 bg-white/50 p-1.5 shadow-lg">
        <div
          className={`grid h-full w-full transition-all duration-500 ${
            won ? "gap-0 p-0" : "gap-1"
          }`}
          style={{
            gridTemplateColumns: `repeat(${gridSize}, minmax(0, 1fr))`,
            gridTemplateRows: `repeat(${gridSize}, minmax(0, 1fr))`,
          }}
        >
          {tiles.map((pieceId, slotIdx) => {
            const origRow = Math.floor(pieceId / gridSize);
            const origCol = pieceId % gridSize;
            const isSelected = selectedSlot === slotIdx;
            const isCorrectSpot = pieceId === slotIdx;

            return (
              <motion.button
                key={pieceId}
                layout
                type="button"
                onClick={() => handleTileClick(slotIdx)}
                transition={{ type: "spring", stiffness: 380, damping: 30 }}
                aria-label={`Кусочек пазла ${slotIdx + 1}`}
                className={`relative h-full w-full overflow-hidden cursor-pointer focus:outline-none transition-all ${
                  won ? "rounded-none" : "rounded-lg sm:rounded-xl"
                } ${
                  isSelected
                    ? "ring-3 ring-[#F4976C] scale-[0.94] z-10 shadow-md"
                    : !won && isCorrectSpot
                    ? "ring-2 ring-white/95"
                    : ""
                }`}
                style={{
                  backgroundImage: `url("${resolvedSrc}")`,
                  backgroundSize: `${gridSize * 100}% ${gridSize * 100}%`,
                  backgroundPosition: `${(origCol / maxStep) * 100}% ${
                    (origRow / maxStep) * 100
                  }%`,
                }}
              />
            );
          })}
        </div>

        {/* Peek Original Overlay */}
        {showPreview && !won && (
          <div
            className="pointer-events-none absolute inset-1.5 rounded-2xl bg-cover bg-center opacity-85 transition-opacity"
            style={{ backgroundImage: `url("${resolvedSrc}")` }}
          />
        )}
      </div>

      {/* Controls & Win Caption */}
      <div className="mt-5 flex flex-wrap items-center justify-center gap-2.5">
        {!won ? (
          <>
            <GlassButton
              variant="secondary"
              size="sm"
              onMouseDown={() => setShowPreview(true)}
              onMouseUp={() => setShowPreview(false)}
              onMouseLeave={() => setShowPreview(false)}
              onTouchStart={() => setShowPreview(true)}
              onTouchEnd={() => setShowPreview(false)}
              onClick={() => setShowPreview((p) => !p)}
            >
              <Eye className="h-4 w-4" />
              <span>{showPreview ? "Скрыть оригинал" : "Подсмотреть"}</span>
            </GlassButton>

            <GlassButton variant="secondary" size="sm" onClick={handleHelpPiece}>
              <Wand2 className="h-4 w-4 text-[#E38B5F]" />
              <span>Помочь с кусочком</span>
            </GlassButton>

            <GlassButton variant="ghost" size="sm" onClick={resetPuzzle}>
              <RefreshCw className="h-4 w-4" />
              <span>Перемешать</span>
            </GlassButton>
          </>
        ) : (
          <motion.div
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            className="w-full rounded-2xl border border-white/90 bg-white/75 p-4 text-center"
          >
            <div className="inline-flex items-center gap-1.5 text-sm font-extrabold text-[#C9693E]">
              <Sparkles className="h-4 w-4" />
              <span>Пазл собран!</span>
            </div>
            <p className="mt-1.5 text-sm leading-relaxed text-[#4C413C]">
              {puzzleCfg.solvedCaption}
            </p>
            <div className="mt-3">
              <GlassButton variant="secondary" size="sm" onClick={resetPuzzle}>
                <RefreshCw className="h-4 w-4" />
                <span>Сыграть ещё раз</span>
              </GlassButton>
            </div>
          </motion.div>
        )}
      </div>

      {alreadyCompleted && !won && (
        <p className="mt-3 text-center text-xs font-medium text-[#8C7A74]">
          Символ «&amp;» уже в коллекции — собирай для удовольствия!
        </p>
      )}
    </GlassCard>
  );
}
