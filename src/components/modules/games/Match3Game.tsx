"use client";

import React, { useCallback, useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { RefreshCw, Sparkles, Zap } from "lucide-react";
import { questData } from "@/data/questData";
import { QUEST_THEMES } from "@/lib/themes";
import { GlassCard } from "@/components/ui/GlassCard";
import { GlassButton } from "@/components/ui/GlassButton";

const GRID_SIZE = 6;
const NUM_TYPES = 6;

interface CellData {
  uid: number;
  type: number;
}

const CRYSTAL_STYLES = [
  {
    name: "Сердце",
    bg: "linear-gradient(145deg, #FFD3DE 0%, #F79DB8 100%)",
    border: "#FFF2F6",
    color: "#A83B5E",
  },
  {
    name: "Звезда",
    bg: "linear-gradient(145deg, #FFF1C2 0%, #F8CE78 100%)",
    border: "#FFFBF0",
    color: "#9B6814",
  },
  {
    name: "Молния",
    bg: "linear-gradient(145deg, #D2E8FF 0%, #8FC3FF 100%)",
    border: "#F2F8FF",
    color: "#1F5896",
  },
  {
    name: "Капля",
    bg: "linear-gradient(145deg, #CCF5E8 0%, #84D9BE 100%)",
    border: "#F0FCF8",
    color: "#1E6F57",
  },
  {
    name: "Клевер",
    bg: "linear-gradient(145deg, #E8DCFF 0%, #BFA3FA 100%)",
    border: "#F7F3FF",
    color: "#573896",
  },
  {
    name: "Луна",
    bg: "linear-gradient(145deg, #FFE0CC 0%, #FFAE85 100%)",
    border: "#FFF5EE",
    color: "#9E461D",
  },
];

function CrystalIcon({ type, color }: { type: number; color: string }) {
  switch (type) {
    case 0: // Heart
      return (
        <svg viewBox="0 0 24 24" className="h-6 w-6 sm:h-7 sm:w-7" fill={color}>
          <path d="M12 20.5s-7.5-4.8-9.2-9.2C1.6 8.1 3.7 4.8 7 4.5c2-.2 3.8.9 5 2.5 1.2-1.6 3-2.7 5-2.5 3.3.3 5.4 3.6 4.2 6.8-1.7 4.4-9.2 9.2-9.2 9.2z" />
        </svg>
      );
    case 1: // Star
      return (
        <svg viewBox="0 0 24 24" className="h-6 w-6 sm:h-7 sm:w-7" fill={color}>
          <path d="M12 3l2.7 5.6 6.1.9-4.4 4.3 1 6.1-5.4-2.9-5.4 2.9 1-6.1-4.4-4.3 6.1-.9L12 3z" />
        </svg>
      );
    case 2: // Bolt
      return (
        <svg viewBox="0 0 24 24" className="h-6 w-6 sm:h-7 sm:w-7" fill={color}>
          <path d="M13 2L4.5 13.5h6L9.5 22l9-11.5h-6L13 2z" />
        </svg>
      );
    case 3: // Droplet
      return (
        <svg viewBox="0 0 24 24" className="h-6 w-6 sm:h-7 sm:w-7" fill={color}>
          <path d="M12 2.8S6 10.1 6 14.5a6 6 0 0012 0C18 10.1 12 2.8 12 2.8z" />
        </svg>
      );
    case 4: // Four-leaf clover / flower
      return (
        <svg viewBox="0 0 24 24" className="h-6 w-6 sm:h-7 sm:w-7" fill={color}>
          <circle cx="12" cy="7.5" r="3.6" />
          <circle cx="12" cy="16.5" r="3.6" />
          <circle cx="7.5" cy="12" r="3.6" />
          <circle cx="16.5" cy="12" r="3.6" />
        </svg>
      );
    default: // Crescent moon
      return (
        <svg viewBox="0 0 24 24" className="h-6 w-6 sm:h-7 sm:w-7" fill={color}>
          <path d="M15.8 4.2a8.2 8.2 0 104 14.3A7 7 0 0115.8 4.2z" />
        </svg>
      );
  }
}

let uidCounter = 1;
function nextUid() {
  uidCounter += 1;
  return uidCounter;
}

function findMatchedKeys(board: CellData[][]): Set<string> {
  const matched = new Set<string>();

  // Horizontal
  for (let r = 0; r < GRID_SIZE; r++) {
    let run = 1;
    for (let c = 1; c <= GRID_SIZE; c++) {
      if (c < GRID_SIZE && board[r][c].type === board[r][c - 1].type) {
        run++;
      } else {
        if (run >= 3) {
          for (let k = c - run; k < c; k++) {
            matched.add(`${r},${k}`);
          }
        }
        run = 1;
      }
    }
  }

  // Vertical
  for (let c = 0; c < GRID_SIZE; c++) {
    let run = 1;
    for (let r = 1; r <= GRID_SIZE; r++) {
      if (r < GRID_SIZE && board[r][c].type === board[r - 1][c].type) {
        run++;
      } else {
        if (run >= 3) {
          for (let k = r - run; k < r; k++) {
            matched.add(`${k},${c}`);
          }
        }
        run = 1;
      }
    }
  }

  return matched;
}

function hasAnyValidMove(board: CellData[][]): boolean {
  const cloneAndCheck = (r1: number, c1: number, r2: number, c2: number) => {
    const copy = board.map((row) => row.map((cell) => ({ ...cell })));
    const tmp = copy[r1][c1];
    copy[r1][c1] = copy[r2][c2];
    copy[r2][c2] = tmp;
    return findMatchedKeys(copy).size > 0;
  };

  for (let r = 0; r < GRID_SIZE; r++) {
    for (let c = 0; c < GRID_SIZE; c++) {
      if (c + 1 < GRID_SIZE && cloneAndCheck(r, c, r, c + 1)) return true;
      if (r + 1 < GRID_SIZE && cloneAndCheck(r, c, r + 1, c)) return true;
    }
  }
  return false;
}

function generateInitialBoard(): CellData[][] {
  for (let attempt = 0; attempt < 25; attempt++) {
    const board: CellData[][] = Array.from({ length: GRID_SIZE }, () =>
      Array.from({ length: GRID_SIZE }, () => ({ uid: nextUid(), type: 0 }))
    );

    for (let r = 0; r < GRID_SIZE; r++) {
      for (let c = 0; c < GRID_SIZE; c++) {
        const forbidden = new Set<number>();
        if (c >= 2 && board[r][c - 1].type === board[r][c - 2].type) {
          forbidden.add(board[r][c - 1].type);
        }
        if (r >= 2 && board[r - 1][c].type === board[r - 2][c].type) {
          forbidden.add(board[r - 1][c].type);
        }
        const candidates: number[] = [];
        for (let t = 0; t < NUM_TYPES; t++) {
          if (!forbidden.has(t)) candidates.push(t);
        }
        board[r][c].type = candidates[Math.floor(Math.random() * candidates.length)];
      }
    }

    if (hasAnyValidMove(board)) {
      return board;
    }
  }

  // Deterministic fallback guaranteed valid
  const fallback: CellData[][] = Array.from({ length: GRID_SIZE }, (_, r) =>
    Array.from({ length: GRID_SIZE }, (_, c) => ({
      uid: nextUid(),
      type: (r * 2 + c) % NUM_TYPES,
    }))
  );
  fallback[0][0].type = 0;
  fallback[0][1].type = 0;
  fallback[1][2].type = 0;
  return fallback;
}

interface Match3GameProps {
  alreadyCompleted: boolean;
  onWin: () => void;
}

export function Match3Game({ alreadyCompleted, onWin }: Match3GameProps) {
  const theme = QUEST_THEMES.module2;
  const cfg = questData.module2.match3;

  const [board, setBoard] = useState<CellData[][]>(() => generateInitialBoard());
  const [selected, setSelected] = useState<[number, number] | null>(null);
  const [burningKeys, setBurningKeys] = useState<Set<string>>(new Set());
  const [isBusy, setIsBusy] = useState(false);
  const [score, setScore] = useState(0);
  const [won, setWon] = useState(false);
  const [statusNote, setStatusNote] = useState<string | null>(null);

  const dragStartRef = useRef<{ row: number; col: number; x: number; y: number } | null>(null);
  const scoreRef = useRef(0);
  const wonRef = useRef(false);

  useEffect(() => {
    scoreRef.current = score;
  }, [score]);

  useEffect(() => {
    wonRef.current = won;
  }, [won]);

  const sleep = (ms: number) => new Promise((res) => setTimeout(res, ms));

  const trySwap = useCallback(
    async (r1: number, c1: number, r2: number, c2: number) => {
      if (isBusy || wonRef.current) return;
      if (r2 < 0 || r2 >= GRID_SIZE || c2 < 0 || c2 >= GRID_SIZE) return;
      if (Math.abs(r1 - r2) + Math.abs(c1 - c2) !== 1) return;

      setIsBusy(true);
      setSelected(null);

      // Perform swap
      const nextBoard = board.map((row) => row.map((cell) => ({ ...cell })));
      const tmp = nextBoard[r1][c1];
      nextBoard[r1][c1] = nextBoard[r2][c2];
      nextBoard[r2][c2] = tmp;

      setBoard(nextBoard);
      await sleep(170);

      let matches = findMatchedKeys(nextBoard);
      if (matches.size === 0) {
        // Revert invalid move
        const revert = nextBoard.map((row) => row.map((cell) => ({ ...cell })));
        const t2 = revert[r1][c1];
        revert[r1][c1] = revert[r2][c2];
        revert[r2][c2] = t2;
        setBoard(revert);
        await sleep(170);
        setIsBusy(false);
        return;
      }

      let current = nextBoard;
      let combo = 0;

      while (matches.size > 0) {
        combo += 1;
        setBurningKeys(matches);
        const gained = matches.size * 10 + (combo > 1 ? combo * 5 : 0);
        const updatedScore = scoreRef.current + gained;
        scoreRef.current = updatedScore;
        setScore(updatedScore);

        if (combo >= 2) {
          setStatusNote(`Супер-каскад ×${combo}! +${gained}`);
        } else {
          setStatusNote(null);
        }

        await sleep(220);
        setBurningKeys(new Set());

        // Collapse columns & refill from top
        const collapsed: CellData[][] = Array.from({ length: GRID_SIZE }, () =>
          Array.from({ length: GRID_SIZE }, () => ({ uid: 0, type: 0 }))
        );

        for (let c = 0; c < GRID_SIZE; c++) {
          const surviving: CellData[] = [];
          for (let r = GRID_SIZE - 1; r >= 0; r--) {
            if (!matches.has(`${r},${c}`)) {
              surviving.push(current[r][c]);
            }
          }
          let writeRow = GRID_SIZE - 1;
          for (const item of surviving) {
            collapsed[writeRow][c] = item;
            writeRow--;
          }
          while (writeRow >= 0) {
            collapsed[writeRow][c] = {
              uid: nextUid(),
              type: Math.floor(Math.random() * NUM_TYPES),
            };
            writeRow--;
          }
        }

        current = collapsed;
        setBoard(current);
        await sleep(230);
        matches = findMatchedKeys(current);
      }

      if (scoreRef.current >= cfg.targetScore && !wonRef.current) {
        wonRef.current = true;
        setWon(true);
        setStatusNote("Реактор полностью заряжен!");
        onWin();
        setIsBusy(false);
        return;
      }

      if (!hasAnyValidMove(current)) {
        setStatusNote("Нет ходов — бережно перемешиваем кристаллы!");
        await sleep(500);
        const fresh = generateInitialBoard();
        setBoard(fresh);
        setTimeout(() => setStatusNote(null), 1500);
      }

      setIsBusy(false);
    },
    [board, cfg.targetScore, isBusy, onWin]
  );

  const handleCellTap = (r: number, c: number) => {
    if (isBusy || won) return;
    if (!selected) {
      setSelected([r, c]);
      return;
    }
    const [sr, sc] = selected;
    if (sr === r && sc === c) {
      setSelected(null);
      return;
    }
    if (Math.abs(sr - r) + Math.abs(sc - c) === 1) {
      void trySwap(sr, sc, r, c);
    } else {
      setSelected([r, c]);
    }
  };

  const handlePointerDown = (e: React.PointerEvent, r: number, c: number) => {
    if (isBusy || won) return;
    dragStartRef.current = { row: r, col: c, x: e.clientX, y: e.clientY };
  };

  const handlePointerUp = (e: React.PointerEvent) => {
    const start = dragStartRef.current;
    dragStartRef.current = null;
    if (!start || isBusy || won) return;

    const dx = e.clientX - start.x;
    const dy = e.clientY - start.y;
    const threshold = 24;

    if (Math.abs(dx) < threshold && Math.abs(dy) < threshold) {
      return;
    }

    if (Math.abs(dx) > Math.abs(dy)) {
      const dc = dx > 0 ? 1 : -1;
      void trySwap(start.row, start.col, start.row, start.col + dc);
    } else {
      const dr = dy > 0 ? 1 : -1;
      void trySwap(start.row, start.col, start.row + dr, start.col);
    }
  };

  const resetGame = () => {
    scoreRef.current = 0;
    wonRef.current = false;
    setScore(0);
    setWon(false);
    setSelected(null);
    setBurningKeys(new Set());
    setStatusNote(null);
    setBoard(generateInitialBoard());
  };

  const progressPct = Math.min(100, Math.round((score / cfg.targetScore) * 100));

  return (
    <GlassCard variant="strong" glowShadow={theme.glowShadow} className="p-5 sm:p-7">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
        <div>
          <h2 className="font-display text-xl font-extrabold text-[#2F2A28]">
            {cfg.title}
          </h2>
          <p className="mt-1 text-sm text-[#5C5958]">{cfg.description}</p>
        </div>

        <GlassButton variant="ghost" size="sm" onClick={resetGame} className="self-start">
          <RefreshCw className="h-4 w-4" />
          <span>Заново</span>
        </GlassButton>
      </div>

      {/* Energy Progress Bar */}
      <div className="mt-4 rounded-2xl border border-white/85 bg-white/60 p-3.5">
        <div className="flex items-center justify-between text-xs sm:text-sm font-bold text-[#2F2A28]">
          <span className="inline-flex items-center gap-1.5 text-[#25578D]">
            <Zap className="h-4 w-4" />
            <span>Заряд суперсилы</span>
          </span>
          <span className="tabular-nums">
            {score} / {cfg.targetScore}
          </span>
        </div>
        <div className="mt-2 h-3 w-full overflow-hidden rounded-full bg-white/80 border border-white">
          <motion.div
            animate={{ width: `${progressPct}%` }}
            transition={{ type: "spring", stiffness: 200, damping: 24 }}
            className="h-full rounded-full"
            style={{ background: theme.buttonGradient }}
          />
        </div>
        <AnimatePresence mode="wait">
          {statusNote && (
            <motion.p
              key={statusNote}
              initial={{ opacity: 0, y: 4 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0 }}
              className="mt-2 text-center text-xs font-bold text-[#25578D]"
            >
              {statusNote}
            </motion.p>
          )}
        </AnimatePresence>
      </div>

      {/* 6x6 Crystal Grid */}
      <div
        onPointerUp={handlePointerUp}
        onPointerCancel={() => {
          dragStartRef.current = null;
        }}
        className="touch-none select-none mx-auto mt-5 grid w-full max-w-[380px] grid-cols-6 gap-1.5 sm:gap-2 rounded-3xl border border-white/90 bg-white/55 p-2.5 sm:p-3 shadow-inner"
      >
        {board.map((row, rIdx) =>
          row.map((cell, cIdx) => {
            const isSelected = selected?.[0] === rIdx && selected?.[1] === cIdx;
            const isBurning = burningKeys.has(`${rIdx},${cIdx}`);
            const style = CRYSTAL_STYLES[cell.type] || CRYSTAL_STYLES[0];

            return (
              <motion.button
                key={cell.uid}
                layout
                type="button"
                onPointerDown={(e) => handlePointerDown(e, rIdx, cIdx)}
                onClick={() => handleCellTap(rIdx, cIdx)}
                animate={{
                  scale: isBurning ? 0.55 : isSelected ? 1.08 : 1,
                  opacity: isBurning ? 0.2 : 1,
                }}
                transition={{ type: "spring", stiffness: 360, damping: 26 }}
                aria-label={`${style.name} (${rIdx + 1}, ${cIdx + 1})`}
                className={`relative flex aspect-square items-center justify-center rounded-2xl border-2 cursor-pointer transition-shadow focus:outline-none ${
                  isSelected
                    ? "ring-3 ring-[#4D92E6] shadow-lg z-10"
                    : "shadow-xs hover:brightness-105"
                }`}
                style={{
                  background: style.bg,
                  borderColor: style.border,
                }}
              >
                <CrystalIcon type={cell.type} color={style.color} />
              </motion.button>
            );
          })
        )}
      </div>

      {won && (
        <motion.div
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          className="mt-5 rounded-2xl border border-white/90 bg-white/75 p-4 text-center"
        >
          <div className="inline-flex items-center gap-1.5 text-sm font-extrabold text-[#25578D]">
            <Sparkles className="h-4 w-4" />
            <span>Суперсила заряжена на 100%!</span>
          </div>
          <p className="mt-1 text-sm text-[#4D4846]">
            Кристаллы сияют, и символ «*» теперь в твоих руках.
          </p>
        </motion.div>
      )}

      {alreadyCompleted && !won && (
        <p className="mt-3 text-center text-xs font-medium text-[#706B68]">
          Символ «*» уже собран — можешь просто побить свой рекорд!
        </p>
      )}
    </GlassCard>
  );
}
