"use client";

import React, { createContext, useCallback, useContext, useEffect, useMemo, useState } from "react";
import { questData, SymbolChar } from "@/data/questData";
import { ThemeId } from "@/lib/themes";

export type ScreenType = "intro" | "guide" | "passcode" | "map" | "module" | "finale";
export type ModuleId = 1 | 2 | 3 | 4 | 5;

export interface QuestProgress {
  introSeen: boolean;
  passcodeSolved: boolean;
  collectedSymbols: SymbolChar[];
  completedModules: ModuleId[];
  devUnlockAll: boolean;
  finaleCompleted: boolean;
}

const STORAGE_KEY = "mothers_day_quest_progress_v2";

const DEFAULT_PROGRESS: QuestProgress = {
  introSeen: false,
  passcodeSolved: false,
  collectedSymbols: [],
  completedModules: [],
  devUnlockAll: false,
  finaleCompleted: false,
};

interface QuestContextValue {
  screen: ScreenType;
  activeModule: ModuleId;
  activeTheme: ThemeId;
  progress: QuestProgress;
  isHydrated: boolean;
  pendingRewardSymbol: SymbolChar | null;
  dismissRewardSymbol: () => void;
  setScreen: (screen: ScreenType) => void;
  openModule: (id: ModuleId) => void;
  isModuleUnlocked: (id: ModuleId) => boolean;
  isModuleCompleted: (id: ModuleId) => boolean;
  isCasketUnlocked: boolean;
  solvePasscode: () => void;
  completeModule: (id: ModuleId) => void;
  markFinaleCompleted: () => void;
  // Dev panel actions
  unlockAllIslands: () => void;
  grantAllSymbols: () => void;
  resetProgress: () => void;
  jumpToFinale: () => void;
}

const QuestContext = createContext<QuestContextValue | null>(null);

const MODULE_SYMBOLS: Record<ModuleId, SymbolChar> = {
  1: questData.module1.symbol,
  2: questData.module2.symbol,
  3: questData.module3.symbol,
  4: questData.module4.symbol,
  5: questData.module5.symbol,
};

export function QuestProvider({ children }: { children: React.ReactNode }) {
  const [screen, setScreen] = useState<ScreenType>("intro");
  const [activeModule, setActiveModule] = useState<ModuleId>(1);
  const [progress, setProgress] = useState<QuestProgress>(DEFAULT_PROGRESS);
  const [isHydrated, setIsHydrated] = useState(false);
  const [pendingRewardSymbol, setPendingRewardSymbol] = useState<SymbolChar | null>(null);

  useEffect(() => {
    try {
      const raw = window.localStorage.getItem(STORAGE_KEY);
      if (raw) {
        const parsed = JSON.parse(raw) as Partial<QuestProgress>;
        const merged: QuestProgress = {
          introSeen: Boolean(parsed.introSeen),
          passcodeSolved: Boolean(parsed.passcodeSolved),
          collectedSymbols: Array.isArray(parsed.collectedSymbols)
            ? (parsed.collectedSymbols.filter((s): s is SymbolChar =>
                questData.symbolOrder.includes(s as SymbolChar)
              ))
            : [],
          completedModules: Array.isArray(parsed.completedModules)
            ? parsed.completedModules.filter((m): m is ModuleId =>
                [1, 2, 3, 4, 5].includes(Number(m))
              )
            : [],
          devUnlockAll: Boolean(parsed.devUnlockAll),
          finaleCompleted: Boolean(parsed.finaleCompleted),
        };
        setProgress(merged);
        if (merged.passcodeSolved) {
          setScreen("map");
        }
      }
    } catch {
      // Ignore malformed localStorage
    } finally {
      setIsHydrated(true);
    }
  }, []);

  useEffect(() => {
    if (!isHydrated) return;
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(progress));
    } catch {
      // Ignore storage quota errors
    }
  }, [progress, isHydrated]);

  const activeTheme: ThemeId = useMemo(() => {
    if (screen === "finale") return "finale";
    if (screen === "module") return `module${activeModule}` as ThemeId;
    return "map";
  }, [screen, activeModule]);

  const isModuleCompleted = useCallback(
    (id: ModuleId) => progress.completedModules.includes(id),
    [progress.completedModules]
  );

  const isModuleUnlocked = useCallback(
    (id: ModuleId) => {
      if (progress.devUnlockAll) return true;
      if (!progress.passcodeSolved) return false;
      if (id === 1 || id === 2) return true;
      if (id === 3 || id === 4) {
        return (
          progress.completedModules.includes(1) &&
          progress.completedModules.includes(2)
        );
      }
      if (id === 5) {
        return (
          progress.completedModules.includes(3) &&
          progress.completedModules.includes(4)
        );
      }
      return false;
    },
    [progress.devUnlockAll, progress.passcodeSolved, progress.completedModules]
  );

  const isCasketUnlocked = useMemo(
    () =>
      questData.symbolOrder.every((sym) =>
        progress.collectedSymbols.includes(sym)
      ),
    [progress.collectedSymbols]
  );

  const openModule = useCallback(
    (id: ModuleId) => {
      if (!isModuleUnlocked(id)) return;
      setActiveModule(id);
      setScreen("module");
      window.scrollTo({ top: 0, behavior: "smooth" });
    },
    [isModuleUnlocked]
  );

  const solvePasscode = useCallback(() => {
    const firstSymbol: SymbolChar = "%";
    setProgress((prev) => {
      const hasFirst = prev.collectedSymbols.includes(firstSymbol);
      return {
        ...prev,
        introSeen: true,
        passcodeSolved: true,
        collectedSymbols: hasFirst
          ? prev.collectedSymbols
          : [...prev.collectedSymbols, firstSymbol],
      };
    });
    setPendingRewardSymbol(firstSymbol);
    setScreen("map");
    window.scrollTo({ top: 0, behavior: "smooth" });
  }, []);

  const completeModule = useCallback((id: ModuleId) => {
    const sym = MODULE_SYMBOLS[id];
    let shouldPopup = false;

    setProgress((prev) => {
      const alreadyHasSymbol = prev.collectedSymbols.includes(sym);
      const alreadyDone = prev.completedModules.includes(id);
      if (!alreadyHasSymbol) {
        shouldPopup = true;
      }
      return {
        ...prev,
        completedModules: alreadyDone
          ? prev.completedModules
          : [...prev.completedModules, id],
        collectedSymbols: alreadyHasSymbol
          ? prev.collectedSymbols
          : [...prev.collectedSymbols, sym],
      };
    });

    // Trigger modal cleanly on next microtask if symbol newly earned
    setTimeout(() => {
      if (shouldPopup) {
        setPendingRewardSymbol(sym);
      }
    }, 0);
  }, []);

  const markFinaleCompleted = useCallback(() => {
    setProgress((prev) => ({
      ...prev,
      finaleCompleted: true,
    }));
  }, []);

  const dismissRewardSymbol = useCallback(() => {
    setPendingRewardSymbol(null);
  }, []);

  const unlockAllIslands = useCallback(() => {
    setProgress((prev) => ({
      ...prev,
      introSeen: true,
      passcodeSolved: true,
      devUnlockAll: true,
      collectedSymbols: prev.collectedSymbols.includes("%")
        ? prev.collectedSymbols
        : ["%", ...prev.collectedSymbols],
    }));
    setScreen((curr) =>
      curr === "intro" || curr === "guide" || curr === "passcode" ? "map" : curr
    );
  }, []);

  const grantAllSymbols = useCallback(() => {
    setProgress((prev) => ({
      ...prev,
      introSeen: true,
      passcodeSolved: true,
      devUnlockAll: true,
      collectedSymbols: [...questData.symbolOrder],
      completedModules: [1, 2, 3, 4, 5],
    }));
    setScreen((curr) =>
      curr === "intro" || curr === "guide" || curr === "passcode" ? "map" : curr
    );
  }, []);

  const resetProgress = useCallback(() => {
    setProgress(DEFAULT_PROGRESS);
    setPendingRewardSymbol(null);
    setActiveModule(1);
    setScreen("intro");
    try {
      window.localStorage.removeItem(STORAGE_KEY);
    } catch {
      // Ignore
    }
    window.scrollTo({ top: 0, behavior: "smooth" });
  }, []);

  const jumpToFinale = useCallback(() => {
    setProgress((prev) => ({
      ...prev,
      introSeen: true,
      passcodeSolved: true,
      devUnlockAll: true,
      collectedSymbols: [...questData.symbolOrder],
      completedModules: [1, 2, 3, 4, 5],
    }));
    setPendingRewardSymbol(null);
    setScreen("finale");
    window.scrollTo({ top: 0, behavior: "smooth" });
  }, []);

  const value: QuestContextValue = {
    screen,
    activeModule,
    activeTheme,
    progress,
    isHydrated,
    pendingRewardSymbol,
    dismissRewardSymbol,
    setScreen,
    openModule,
    isModuleUnlocked,
    isModuleCompleted,
    isCasketUnlocked,
    solvePasscode,
    completeModule,
    markFinaleCompleted,
    unlockAllIslands,
    grantAllSymbols,
    resetProgress,
    jumpToFinale,
  };

  return <QuestContext.Provider value={value}>{children}</QuestContext.Provider>;
}

export function useQuest() {
  const ctx = useContext(QuestContext);
  if (!ctx) {
    throw new Error("useQuest must be used inside QuestProvider");
  }
  return ctx;
}
