"use client";

import React, { useMemo, useRef, useState } from "react";
import { motion } from "framer-motion";
import { HelpCircle, Lightbulb, RefreshCw, Sparkles } from "lucide-react";
import { questData } from "@/data/questData";
import { QUEST_THEMES } from "@/lib/themes";
import { generateCrossword, PlacedWord } from "@/lib/crosswordGenerator";
import { GlassCard } from "@/components/ui/GlassCard";
import { GlassButton } from "@/components/ui/GlassButton";

interface CrosswordGameProps {
  alreadyCompleted: boolean;
  onWin: () => void;
}

function normalizeChar(raw: string): string {
  const cleaned = raw.trim().slice(-1).toUpperCase().replace(/Ё/g, "Е");
  return /^[А-ЯA-Z]$/.test(cleaned) ? cleaned : "";
}

export function CrosswordGame({ alreadyCompleted, onWin }: CrosswordGameProps) {
  const theme = QUEST_THEMES.module4;
  const cfg = questData.module4.crossword;

  const crossword = useMemo(() => generateCrossword(cfg.words), [cfg.words]);

  const [letters, setLetters] = useState<Record<string, string>>({});
  const [selectedCell, setSelectedCell] = useState<{ row: number; col: number } | null>(() => {
    const first = crossword.words[0];
    return first ? { row: first.row, col: first.col } : null;
  });
  const [activeWordId, setActiveWordId] = useState<string | null>(
    crossword.words[0]?.id ?? null
  );
  const [won, setWon] = useState(false);

  const inputRefs = useRef<Record<string, HTMLInputElement | null>>({});

  const activeWord: PlacedWord | undefined = useMemo(
    () => crossword.words.find((w) => w.id === activeWordId) ?? crossword.words[0],
    [crossword.words, activeWordId]
  );

  const activeWordCells = useMemo(() => {
    const set = new Set<string>();
    if (!activeWord) return set;
    const dr = activeWord.dir === "V" ? 1 : 0;
    const dc = activeWord.dir === "H" ? 1 : 0;
    for (let i = 0; i < activeWord.word.length; i++) {
      set.add(`${activeWord.row + i * dr},${activeWord.col + i * dc}`);
    }
    return set;
  }, [activeWord]);

  const solvedWordIds = useMemo(() => {
    const solved = new Set<string>();
    for (const w of crossword.words) {
      const dr = w.dir === "V" ? 1 : 0;
      const dc = w.dir === "H" ? 1 : 0;
      let allMatch = true;
      for (let i = 0; i < w.word.length; i++) {
        const k = `${w.row + i * dr},${w.col + i * dc}`;
        if ((letters[k] || "") !== w.word[i]) {
          allMatch = false;
          break;
        }
      }
      if (allMatch) solved.add(w.id);
    }
    return solved;
  }, [crossword.words, letters]);

  const checkAllSolved = (nextLetters: Record<string, string>) => {
    for (let r = 0; r < crossword.rows; r++) {
      for (let c = 0; c < crossword.cols; c++) {
        const cell = crossword.grid[r][c];
        if (!cell) continue;
        if ((nextLetters[`${r},${c}`] || "") !== cell.letter) {
          return false;
        }
      }
    }
    return true;
  };

  const focusCell = (r: number, c: number) => {
    setSelectedCell({ row: r, col: c });
    setTimeout(() => {
      inputRefs.current[`${r},${c}`]?.focus();
    }, 10);
  };

  const selectWord = (word: PlacedWord) => {
    setActiveWordId(word.id);
    const dr = word.dir === "V" ? 1 : 0;
    const dc = word.dir === "H" ? 1 : 0;
    // Focus first empty cell in this word, or start cell
    for (let i = 0; i < word.word.length; i++) {
      const r = word.row + i * dr;
      const c = word.col + i * dc;
      if (!letters[`${r},${c}`]) {
        focusCell(r, c);
        return;
      }
    }
    focusCell(word.row, word.col);
  };

  const handleCellClick = (r: number, c: number) => {
    const cell = crossword.grid[r][c];
    if (!cell) return;

    const isSameCell = selectedCell?.row === r && selectedCell?.col === c;
    if (isSameCell && cell.wordIds.length > 1) {
      const nextWordId =
        cell.wordIds.find((id) => id !== activeWordId) ?? cell.wordIds[0];
      setActiveWordId(nextWordId);
    } else if (!cell.wordIds.includes(activeWordId || "")) {
      setActiveWordId(cell.wordIds[0]);
    }
    focusCell(r, c);
  };

  const getWordCoords = (word: PlacedWord): { row: number; col: number }[] => {
    const dr = word.dir === "V" ? 1 : 0;
    const dc = word.dir === "H" ? 1 : 0;
    return Array.from({ length: word.word.length }, (_, i) => ({
      row: word.row + i * dr,
      col: word.col + i * dc,
    }));
  };

  const handleInputChange = (r: number, c: number, rawValue: string) => {
    if (won) return;
    const ch = normalizeChar(rawValue);
    const k = `${r},${c}`;
    const nextLetters = { ...letters };
    if (ch) {
      nextLetters[k] = ch;
    } else {
      delete nextLetters[k];
    }
    setLetters(nextLetters);

    if (checkAllSolved(nextLetters)) {
      setWon(true);
      onWin();
      return;
    }

    if (ch && activeWord) {
      const coords = getWordCoords(activeWord);
      const currIdx = coords.findIndex((p) => p.row === r && p.col === c);
      if (currIdx >= 0 && currIdx + 1 < coords.length) {
        // Jump to next empty cell after currIdx, or immediate next cell
        const nextEmpty = coords
          .slice(currIdx + 1)
          .find((p) => !nextLetters[`${p.row},${p.col}`]);
        const target = nextEmpty ?? coords[currIdx + 1];
        focusCell(target.row, target.col);
      }
    }
  };

  const handleKeyDown = (
    e: React.KeyboardEvent<HTMLInputElement>,
    r: number,
    c: number
  ) => {
    if (won) return;
    if (e.key === "Backspace") {
      const k = `${r},${c}`;
      if (letters[k]) {
        e.preventDefault();
        const nextLetters = { ...letters };
        delete nextLetters[k];
        setLetters(nextLetters);
        return;
      }
      if (activeWord) {
        const coords = getWordCoords(activeWord);
        const currIdx = coords.findIndex((p) => p.row === r && p.col === c);
        if (currIdx > 0) {
          e.preventDefault();
          const prev = coords[currIdx - 1];
          const nextLetters = { ...letters };
          delete nextLetters[`${prev.row},${prev.col}`];
          setLetters(nextLetters);
          focusCell(prev.row, prev.col);
        }
      }
    }
  };

  const handleHint = () => {
    if (won) return;
    const candidates: { row: number; col: number; letter: string }[] = [];

    // Prefer cells in active word first
    if (activeWord) {
      for (const p of getWordCoords(activeWord)) {
        const cell = crossword.grid[p.row][p.col];
        if (cell && (letters[`${p.row},${p.col}`] || "") !== cell.letter) {
          candidates.push(cell);
        }
      }
    }

    if (candidates.length === 0) {
      for (let r = 0; r < crossword.rows; r++) {
        for (let c = 0; c < crossword.cols; c++) {
          const cell = crossword.grid[r][c];
          if (cell && (letters[`${r},${c}`] || "") !== cell.letter) {
            candidates.push(cell);
          }
        }
      }
    }

    if (candidates.length === 0) return;
    const chosen = candidates[Math.floor(Math.random() * candidates.length)];
    const nextLetters = {
      ...letters,
      [`${chosen.row},${chosen.col}`]: chosen.letter,
    };
    setLetters(nextLetters);
    focusCell(chosen.row, chosen.col);

    if (checkAllSolved(nextLetters)) {
      setWon(true);
      onWin();
    }
  };

  const handleReset = () => {
    setLetters({});
    setWon(false);
    const first = crossword.words[0];
    if (first) {
      setActiveWordId(first.id);
      focusCell(first.row, first.col);
    }
  };

  const cellSizePx = crossword.cols > 10 ? "h-8 w-8 sm:h-10 sm:w-10" : "h-9 w-9 sm:h-11 sm:w-11";

  return (
    <GlassCard variant="strong" glowShadow={theme.glowShadow} className="p-5 sm:p-7">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
        <div>
          <h2 className="font-display text-xl font-extrabold text-[#2F2A28]">
            {cfg.title}
          </h2>
          <p className="mt-1 text-sm text-[#576B63]">{cfg.description}</p>
        </div>

        <div className="flex items-center gap-2 shrink-0">
          {!won && (
            <GlassButton variant="secondary" size="sm" onClick={handleHint}>
              <Lightbulb className="h-4 w-4 text-[#3B9A7C]" />
              <span>Подсказка</span>
            </GlassButton>
          )}
          <GlassButton variant="ghost" size="sm" onClick={handleReset}>
            <RefreshCw className="h-4 w-4" />
          </GlassButton>
        </div>
      </div>

      {/* Active Clue Banner */}
      {activeWord && (
        <div
          className="mt-4 rounded-2xl border border-white/90 bg-white/75 p-3.5 sm:p-4 shadow-xs"
          style={{
            boxShadow: `inset 0 1px 0 rgba(255,255,255,0.95), 0 8px 20px -10px ${theme.accentHex}`,
          }}
        >
          <div className="flex items-center gap-2 text-xs font-extrabold uppercase tracking-wider text-[#236953]">
            <HelpCircle className="h-3.5 w-3.5" />
            <span>
              Вопрос {activeWord.number} ·{" "}
              {activeWord.dir === "H" ? "По горизонтали" : "По вертикали"}
            </span>
          </div>
          <p className="mt-1 text-sm sm:text-base font-bold text-[#2F2A28]">
            {activeWord.clue}
          </p>
        </div>
      )}

      {/* Responsive Crossword Grid */}
      <div className="mt-5 flex justify-center overflow-x-auto py-1">
        <div
          className="inline-grid gap-1 rounded-2xl border border-white/80 bg-white/40 p-2.5 shadow-inner"
          style={{
            gridTemplateColumns: `repeat(${crossword.cols}, minmax(0, auto))`,
          }}
        >
          {crossword.grid.map((rowArr, r) =>
            rowArr.map((cell, c) => {
              if (!cell) {
                return (
                  <div
                    key={`empty-${r}-${c}`}
                    className={cellSizePx}
                    aria-hidden="true"
                  />
                );
              }

              const k = `${r},${c}`;
              const isSelected = selectedCell?.row === r && selectedCell?.col === c;
              const isInActiveWord = activeWordCells.has(k);
              const isPartOfSolved = cell.wordIds.some((id) => solvedWordIds.has(id));

              return (
                <div key={k} className={`relative ${cellSizePx}`}>
                  {cell.number && (
                    <span className="pointer-events-none absolute top-0.5 left-1 z-10 text-[9px] font-extrabold leading-none text-[#4A685C]">
                      {cell.number}
                    </span>
                  )}
                  <input
                    ref={(el) => {
                      inputRefs.current[k] = el;
                    }}
                    type="text"
                    inputMode="text"
                    maxLength={2}
                    autoComplete="off"
                    autoCorrect="off"
                    spellCheck={false}
                    enterKeyHint="next"
                    aria-label={`Клетка ${r + 1}-${c + 1}`}
                    value={letters[k] || ""}
                    onClick={() => handleCellClick(r, c)}
                    onChange={(e) => handleInputChange(r, c, e.target.value)}
                    onKeyDown={(e) => handleKeyDown(e, r, c)}
                    className={`h-full w-full rounded-xl border text-center text-sm sm:text-base font-extrabold uppercase transition-all focus:outline-none cursor-pointer ${
                      isPartOfSolved
                        ? "border-[#5BB89A] bg-[#D8F4EA] text-[#1D5E49] shadow-xs"
                        : isSelected
                        ? "border-[#3CA382] bg-white text-[#2F2A28] ring-2 ring-[#79D0B3]"
                        : isInActiveWord
                        ? "border-[#93DFC6] bg-[#EFFBF6] text-[#2F2A28]"
                        : "border-white/95 bg-white/80 text-[#2F2A28]"
                    }`}
                  />
                </div>
              );
            })
          )}
        </div>
      </div>

      {/* Word List */}
      <div className="mt-5 grid grid-cols-1 sm:grid-cols-2 gap-2">
        {crossword.words.map((w) => {
          const solved = solvedWordIds.has(w.id);
          const isActive = activeWord?.id === w.id;
          return (
            <button
              key={w.id}
              type="button"
              onClick={() => selectWord(w)}
              className={`flex items-start gap-2.5 rounded-2xl border px-3.5 py-2.5 text-left text-xs sm:text-sm transition-all cursor-pointer ${
                solved
                  ? "border-[#78CEB1] bg-[#E3F8F0]/90 text-[#1F5D48]"
                  : isActive
                  ? "border-[#5BB89A] bg-white/90 text-[#2F2A28] shadow-xs"
                  : "border-white/80 bg-white/55 text-[#58514E] hover:bg-white/75"
              }`}
            >
              <span
                className="flex h-5 w-5 shrink-0 items-center justify-center rounded-lg text-[11px] font-extrabold text-white"
                style={{
                  background: solved
                    ? "#44A687"
                    : isActive
                    ? theme.buttonGradient
                    : "#9AB5AA",
                }}
              >
                {w.number}
              </span>
              <span className={solved ? "line-through opacity-80" : ""}>
                {w.clue}
              </span>
            </button>
          );
        })}
      </div>

      {won && (
        <motion.div
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          className="mt-5 rounded-2xl border border-[#8ADAC0] bg-[#E8FAF3]/95 p-4 text-center"
        >
          <div className="inline-flex items-center gap-1.5 text-sm font-extrabold text-[#236953]">
            <Sparkles className="h-4 w-4" />
            <span>Кроссворд полностью разгадан!</span>
          </div>
          <p className="mt-1 text-sm text-[#315B4D]">
            Мятное сияние открывает для тебя символ «#»!
          </p>
        </motion.div>
      )}

      {alreadyCompleted && !won && (
        <p className="mt-3 text-center text-xs font-medium text-[#6C7B75]">
          Символ «#» уже в твоей коллекции!
        </p>
      )}
    </GlassCard>
  );
}
