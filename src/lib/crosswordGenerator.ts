import { CrosswordWordInput } from "@/data/questData";

export type Direction = "H" | "V";

export interface PlacedWord {
  id: string;
  number: number;
  word: string;
  clue: string;
  row: number;
  col: number;
  dir: Direction;
}

export interface CrosswordCell {
  row: number;
  col: number;
  letter: string;
  number?: number;
  wordIds: string[];
}

export interface GeneratedCrossword {
  rows: number;
  cols: number;
  grid: (CrosswordCell | null)[][];
  words: PlacedWord[];
}

function normalizeWord(raw: string): string {
  return raw.trim().toUpperCase().replace(/Ё/g, "Е");
}

interface TempWord {
  rawIndex: number;
  word: string;
  clue: string;
  row: number;
  col: number;
  dir: Direction;
}

export function generateCrossword(inputs: CrosswordWordInput[]): GeneratedCrossword {
  const cleaned = inputs
    .map((item, idx) => ({
      rawIndex: idx,
      word: normalizeWord(item.word),
      clue: item.clue,
    }))
    .filter((item) => item.word.length >= 2);

  if (cleaned.length === 0) {
    return { rows: 0, cols: 0, grid: [], words: [] };
  }

  // Place longest words first for dense intersections, deterministically
  const sorted = [...cleaned].sort(
    (a, b) => b.word.length - a.word.length || a.rawIndex - b.rawIndex
  );

  const charGrid = new Map<string, string>();
  const dirGrid = new Map<string, Set<Direction>>();
  const placed: TempWord[] = [];

  const key = (r: number, c: number) => `${r},${c}`;

  const setWordOnGrid = (
    item: { rawIndex: number; word: string; clue: string },
    row: number,
    col: number,
    dir: Direction
  ) => {
    const dr = dir === "V" ? 1 : 0;
    const dc = dir === "H" ? 1 : 0;
    for (let i = 0; i < item.word.length; i++) {
      const r = row + i * dr;
      const c = col + i * dc;
      const k = key(r, c);
      charGrid.set(k, item.word[i]);
      if (!dirGrid.has(k)) dirGrid.set(k, new Set());
      dirGrid.get(k)!.add(dir);
    }
    placed.push({
      rawIndex: item.rawIndex,
      word: item.word,
      clue: item.clue,
      row,
      col,
      dir,
    });
  };

  // Place first word horizontally at (0,0)
  setWordOnGrid(sorted[0], 0, 0, "H");

  const canPlace = (
    word: string,
    row: number,
    col: number,
    dir: Direction
  ): { valid: boolean; intersections: number } => {
    const dr = dir === "V" ? 1 : 0;
    const dc = dir === "H" ? 1 : 0;

    // Cells immediately before start and after end must be empty
    if (charGrid.has(key(row - dr, col - dc))) return { valid: false, intersections: 0 };
    if (charGrid.has(key(row + word.length * dr, col + word.length * dc))) {
      return { valid: false, intersections: 0 };
    }

    let intersections = 0;

    for (let i = 0; i < word.length; i++) {
      const r = row + i * dr;
      const c = col + i * dc;
      const k = key(r, c);
      const existing = charGrid.get(k);

      if (existing !== undefined) {
        if (existing !== word[i]) return { valid: false, intersections: 0 };
        const existingDirs = dirGrid.get(k);
        if (existingDirs?.has(dir)) {
          // Cannot overlap same orientation
          return { valid: false, intersections: 0 };
        }
        intersections += 1;
      } else {
        // Perpendicular neighbors must be empty if this cell is newly placed
        if (dir === "H") {
          if (charGrid.has(key(r - 1, c)) || charGrid.has(key(r + 1, c))) {
            return { valid: false, intersections: 0 };
          }
        } else {
          if (charGrid.has(key(r, c - 1)) || charGrid.has(key(r, c + 1))) {
            return { valid: false, intersections: 0 };
          }
        }
      }
    }

    return { valid: true, intersections };
  };

  const getBounds = () => {
    let minR = Infinity;
    let maxR = -Infinity;
    let minC = Infinity;
    let maxC = -Infinity;
    for (const k of charGrid.keys()) {
      const [r, c] = k.split(",").map(Number);
      if (r < minR) minR = r;
      if (r > maxR) maxR = r;
      if (c < minC) minC = c;
      if (c > maxC) maxC = c;
    }
    return { minR, maxR, minC, maxC };
  };

  for (let wIdx = 1; wIdx < sorted.length; wIdx++) {
    const item = sorted[wIdx];
    let bestCandidate: {
      row: number;
      col: number;
      dir: Direction;
      score: number;
    } | null = null;

    // Try intersecting with every already placed word
    for (const pw of placed) {
      const targetDir: Direction = pw.dir === "H" ? "V" : "H";
      const pDr = pw.dir === "V" ? 1 : 0;
      const pDc = pw.dir === "H" ? 1 : 0;

      for (let pi = 0; pi < pw.word.length; pi++) {
        const pr = pw.row + pi * pDr;
        const pc = pw.col + pi * pDc;
        const pChar = pw.word[pi];

        for (let wi = 0; wi < item.word.length; wi++) {
          if (item.word[wi] !== pChar) continue;

          const startR = targetDir === "V" ? pr - wi : pr;
          const startC = targetDir === "H" ? pc - wi : pc;

          const check = canPlace(item.word, startR, startC, targetDir);
          if (!check.valid || check.intersections === 0) continue;

          // Score favors more intersections and compact bounding area
          const distPenalty = Math.abs(startR) + Math.abs(startC);
          const score = check.intersections * 100 - distPenalty;

          if (!bestCandidate || score > bestCandidate.score) {
            bestCandidate = {
              row: startR,
              col: startC,
              dir: targetDir,
              score,
            };
          }
        }
      }
    }

    if (bestCandidate) {
      setWordOnGrid(item, bestCandidate.row, bestCandidate.col, bestCandidate.dir);
    } else {
      // Safe fallback: place horizontally below existing crossword with a blank row gap
      const { maxR, minC } = getBounds();
      setWordOnGrid(item, maxR + 2, minC, "H");
    }
  }

  // Normalize coordinates to 0..rows-1, 0..cols-1
  const bounds = getBounds();
  const rows = bounds.maxR - bounds.minR + 1;
  const cols = bounds.maxC - bounds.minC + 1;

  const shifted = placed.map((pw) => ({
    ...pw,
    row: pw.row - bounds.minR,
    col: pw.col - bounds.minC,
  }));

  // Assign deterministic numbering top-to-bottom, left-to-right
  const startsOrdered = [...shifted].sort(
    (a, b) => a.row - b.row || a.col - b.col || (a.dir === "H" ? -1 : 1)
  );

  const startCoordNumbers = new Map<string, number>();
  let nextNum = 1;
  const finalWords: PlacedWord[] = startsOrdered.map((pw) => {
    const sk = key(pw.row, pw.col);
    let num = startCoordNumbers.get(sk);
    if (!num) {
      num = nextNum++;
      startCoordNumbers.set(sk, num);
    }
    return {
      id: `${pw.dir}-${num}-${pw.rawIndex}`,
      number: num,
      word: pw.word,
      clue: pw.clue,
      row: pw.row,
      col: pw.col,
      dir: pw.dir,
    };
  });

  const grid: (CrosswordCell | null)[][] = Array.from({ length: rows }, () =>
    Array.from({ length: cols }, () => null)
  );

  for (const w of finalWords) {
    const dr = w.dir === "V" ? 1 : 0;
    const dc = w.dir === "H" ? 1 : 0;
    for (let i = 0; i < w.word.length; i++) {
      const r = w.row + i * dr;
      const c = w.col + i * dc;
      const existing = grid[r][c];
      if (!existing) {
        grid[r][c] = {
          row: r,
          col: c,
          letter: w.word[i],
          number: i === 0 ? w.number : undefined,
          wordIds: [w.id],
        };
      } else {
        if (i === 0 && !existing.number) {
          existing.number = w.number;
        }
        existing.wordIds.push(w.id);
      }
    }
  }

  return { rows, cols, grid, words: finalWords };
}
