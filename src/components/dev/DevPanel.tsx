"use client";

import React, { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Gift, Key, RotateCcw, Unlock, Wrench, X } from "lucide-react";
import { useQuest } from "@/context/QuestContext";

interface DevPanelProps {
  externalOpen: boolean;
  onCloseExternal: () => void;
}

export function DevPanel({ externalOpen, onCloseExternal }: DevPanelProps) {
  const {
    unlockAllIslands,
    grantAllSymbols,
    resetProgress,
    jumpToFinale,
    progress,
  } = useQuest();

  const [urlOpen, setUrlOpen] = useState(false);

  useEffect(() => {
    try {
      const params = new URLSearchParams(window.location.search);
      if (params.get("dev") === "true") {
        setUrlOpen(true);
      }
    } catch {
      // Ignore
    }
  }, []);

  const isOpen = externalOpen || urlOpen;

  const handleClose = () => {
    setUrlOpen(false);
    onCloseExternal();
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          initial={{ opacity: 0, y: 20, scale: 0.95 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          exit={{ opacity: 0, y: 16, scale: 0.95 }}
          transition={{ duration: 0.2 }}
          className="fixed right-4 bottom-4 z-50 w-72 rounded-3xl border border-white/90 bg-white/88 p-4 shadow-2xl backdrop-blur-2xl"
        >
          <div className="flex items-center justify-between border-b border-[#EAE0DA] pb-2.5">
            <div className="flex items-center gap-2 text-xs font-extrabold uppercase tracking-wider text-[#5C4E48]">
              <Wrench className="h-3.5 w-3.5 text-[#D97C86]" />
              <span>Dev-панель</span>
            </div>
            <button
              type="button"
              onClick={handleClose}
              aria-label="Закрыть панель разработчика"
              className="rounded-full p-1 text-[#7D6E68] hover:bg-black/5 cursor-pointer"
            >
              <X className="h-4 w-4" />
            </button>
          </div>

          <p className="mt-2 text-[11px] text-[#7D6E68]">
            Символы: {progress.collectedSymbols.length}/6 · Острова:{" "}
            {progress.completedModules.length}/5
          </p>

          <div className="mt-3 space-y-2">
            <button
              type="button"
              onClick={unlockAllIslands}
              className="flex w-full items-center gap-2 rounded-xl bg-[#F5EFEA] px-3 py-2 text-xs font-bold text-[#3D322E] hover:bg-[#EDE2DA] cursor-pointer"
            >
              <Unlock className="h-3.5 w-3.5 text-[#5BB89A]" />
              <span>Открыть все острова</span>
            </button>

            <button
              type="button"
              onClick={grantAllSymbols}
              className="flex w-full items-center gap-2 rounded-xl bg-[#F5EFEA] px-3 py-2 text-xs font-bold text-[#3D322E] hover:bg-[#EDE2DA] cursor-pointer"
            >
              <Key className="h-3.5 w-3.5 text-[#6EA8EE]" />
              <span>Выдать все 6 символов</span>
            </button>

            <button
              type="button"
              onClick={jumpToFinale}
              className="flex w-full items-center gap-2 rounded-xl bg-[#FDF0E6] px-3 py-2 text-xs font-bold text-[#8F4A27] hover:bg-[#FAE3D1] cursor-pointer"
            >
              <Gift className="h-3.5 w-3.5 text-[#E582A3]" />
              <span>Перейти сразу к финалу</span>
            </button>

            <button
              type="button"
              onClick={resetProgress}
              className="flex w-full items-center gap-2 rounded-xl bg-[#FCECEC] px-3 py-2 text-xs font-bold text-[#9C3E44] hover:bg-[#F9DADA] cursor-pointer"
            >
              <RotateCcw className="h-3.5 w-3.5" />
              <span>Сбросить весь прогресс</span>
            </button>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
