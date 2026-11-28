"use client";

import React, { useRef, useState } from "react";
import { AnimatePresence } from "framer-motion";
import { questData } from "@/data/questData";
import { QuestProvider, useQuest } from "@/context/QuestContext";
import { AuroraBackground } from "@/components/ui/AuroraBackground";
import { IntroScreen } from "@/components/quest/IntroScreen";
import { GuideIntro } from "@/components/quest/GuideIntro";
import { PasscodeScreen } from "@/components/quest/PasscodeScreen";
import { HeartMap } from "@/components/quest/HeartMap";
import { SymbolRewardModal } from "@/components/quest/SymbolRewardModal";
import { FinaleCasket } from "@/components/quest/FinaleCasket";
import { Module1Memory } from "@/components/modules/Module1Memory";
import { Module2Superhero } from "@/components/modules/Module2Superhero";
import { Module3Telepathy } from "@/components/modules/Module3Telepathy";
import { Module4Cinema } from "@/components/modules/Module4Cinema";
import { Module5Achievements } from "@/components/modules/Module5Achievements";
import { DevPanel } from "@/components/dev/DevPanel";

function QuestStage() {
  const { screen, activeModule, activeTheme } = useQuest();
  const [devOpen, setDevOpen] = useState(false);
  const clickTimestampsRef = useRef<number[]>([]);

  const handleFooterSecretTap = () => {
    const now = Date.now();
    const recent = clickTimestampsRef.current.filter((ts) => now - ts < 2500);
    recent.push(now);
    clickTimestampsRef.current = recent;
    if (recent.length >= 5) {
      clickTimestampsRef.current = [];
      setDevOpen(true);
    }
  };

  const renderActiveModule = () => {
    switch (activeModule) {
      case 1:
        return <Module1Memory key="module-1" />;
      case 2:
        return <Module2Superhero key="module-2" />;
      case 3:
        return <Module3Telepathy key="module-3" />;
      case 4:
        return <Module4Cinema key="module-4" />;
      case 5:
        return <Module5Achievements key="module-5" />;
      default:
        return <Module1Memory key="module-1" />;
    }
  };

  return (
    <div className="relative flex min-h-screen flex-col justify-between overflow-x-hidden">
      <AuroraBackground themeId={activeTheme} />

      <main className="flex-1">
        <AnimatePresence mode="wait">
          {screen === "intro" && <IntroScreen key="intro" />}
          {screen === "guide" && <GuideIntro key="guide" />}
          {screen === "passcode" && <PasscodeScreen key="passcode" />}
          {screen === "map" && <HeartMap key="map" />}
          {screen === "module" && renderActiveModule()}
          {screen === "finale" && <FinaleCasket key="finale" />}
        </AnimatePresence>
      </main>

      <footer className="py-4 text-center">
        <button
          type="button"
          onClick={handleFooterSecretTap}
          className="select-none text-[11px] font-medium text-[#9D8E88]/75 hover:text-[#7D6E68] transition-colors cursor-default"
        >
          {questData.meta.footerText}
        </button>
      </footer>

      <SymbolRewardModal />
      <DevPanel externalOpen={devOpen} onCloseExternal={() => setDevOpen(false)} />
    </div>
  );
}

export default function HomePage() {
  return (
    <QuestProvider>
      <QuestStage />
    </QuestProvider>
  );
}
