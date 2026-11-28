export type ThemeId =
  | "map"
  | "module1"
  | "module2"
  | "module3"
  | "module4"
  | "module5"
  | "finale";

export interface ThemePalette {
  id: ThemeId;
  name: string;
  accentHex: string;
  accentSoftHex: string;
  blob1: string;
  blob2: string;
  blob3: string;
  blob4: string;
  glowShadow: string;
  buttonGradient: string;
  buttonText: string;
  badgeBg: string;
  badgeText: string;
  ringColor: string;
}

export const QUEST_THEMES: Record<ThemeId, ThemePalette> = {
  map: {
    id: "map",
    name: "Жемчужное золото",
    accentHex: "#F3C6C6",
    accentSoftHex: "#FDE8C8",
    blob1: "rgba(243, 198, 198, 0.58)",
    blob2: "rgba(253, 232, 200, 0.68)",
    blob3: "rgba(248, 214, 224, 0.45)",
    blob4: "rgba(255, 240, 218, 0.55)",
    glowShadow: "0 20px 50px -12px rgba(235, 168, 168, 0.35)",
    buttonGradient: "linear-gradient(135deg, #E89A9A 0%, #F0BC8E 100%)",
    buttonText: "#FFFFFF",
    badgeBg: "rgba(243, 198, 198, 0.28)",
    badgeText: "#8C4D4D",
    ringColor: "rgba(232, 154, 154, 0.45)",
  },
  finale: {
    id: "finale",
    name: "Шкатулка тепла",
    accentHex: "#F3C6C6",
    accentSoftHex: "#FDE8C8",
    blob1: "rgba(253, 232, 200, 0.72)",
    blob2: "rgba(243, 198, 198, 0.62)",
    blob3: "rgba(249, 213, 181, 0.52)",
    blob4: "rgba(232, 204, 245, 0.4)",
    glowShadow: "0 24px 60px -12px rgba(238, 180, 150, 0.4)",
    buttonGradient: "linear-gradient(135deg, #E79B9B 0%, #F1BE86 100%)",
    buttonText: "#FFFFFF",
    badgeBg: "rgba(253, 232, 200, 0.45)",
    badgeText: "#8B5A2B",
    ringColor: "rgba(241, 190, 134, 0.55)",
  },
  module1: {
    id: "module1",
    name: "Персиковый рассвет",
    accentHex: "#FFC4A3",
    accentSoftHex: "#FFE3D1",
    blob1: "rgba(255, 196, 163, 0.62)",
    blob2: "rgba(255, 227, 209, 0.72)",
    blob3: "rgba(253, 210, 189, 0.5)",
    blob4: "rgba(255, 242, 224, 0.55)",
    glowShadow: "0 20px 50px -12px rgba(255, 168, 122, 0.36)",
    buttonGradient: "linear-gradient(135deg, #F4976C 0%, #F7B58B 100%)",
    buttonText: "#FFFFFF",
    badgeBg: "rgba(255, 196, 163, 0.32)",
    badgeText: "#8F4A27",
    ringColor: "rgba(244, 151, 108, 0.45)",
  },
  module2: {
    id: "module2",
    name: "Небесный бриз",
    accentHex: "#A9D2FF",
    accentSoftHex: "#D9ECFF",
    blob1: "rgba(169, 210, 255, 0.62)",
    blob2: "rgba(217, 236, 255, 0.75)",
    blob3: "rgba(189, 224, 254, 0.5)",
    blob4: "rgba(222, 240, 255, 0.6)",
    glowShadow: "0 20px 50px -12px rgba(130, 185, 250, 0.36)",
    buttonGradient: "linear-gradient(135deg, #6EA8EE 0%, #92C5FD 100%)",
    buttonText: "#FFFFFF",
    badgeBg: "rgba(169, 210, 255, 0.32)",
    badgeText: "#25578D",
    ringColor: "rgba(110, 168, 238, 0.45)",
  },
  module3: {
    id: "module3",
    name: "Пудровая нежность",
    accentHex: "#F7B2C8",
    accentSoftHex: "#FCE0EA",
    blob1: "rgba(247, 178, 200, 0.6)",
    blob2: "rgba(252, 224, 234, 0.72)",
    blob3: "rgba(248, 196, 216, 0.48)",
    blob4: "rgba(255, 236, 243, 0.6)",
    glowShadow: "0 20px 50px -12px rgba(237, 140, 174, 0.35)",
    buttonGradient: "linear-gradient(135deg, #E582A3 0%, #F2A5BE 100%)",
    buttonText: "#FFFFFF",
    badgeBg: "rgba(247, 178, 200, 0.32)",
    badgeText: "#8C3856",
    ringColor: "rgba(229, 130, 163, 0.45)",
  },
  module4: {
    id: "module4",
    name: "Мятный кинозал",
    accentHex: "#A6E3CD",
    accentSoftHex: "#D8F4EA",
    blob1: "rgba(166, 227, 205, 0.6)",
    blob2: "rgba(216, 244, 234, 0.75)",
    blob3: "rgba(182, 234, 217, 0.5)",
    blob4: "rgba(232, 249, 243, 0.6)",
    glowShadow: "0 20px 50px -12px rgba(114, 204, 174, 0.34)",
    buttonGradient: "linear-gradient(135deg, #5BB89A 0%, #86D4BA 100%)",
    buttonText: "#FFFFFF",
    badgeBg: "rgba(166, 227, 205, 0.34)",
    badgeText: "#236953",
    ringColor: "rgba(91, 184, 154, 0.45)",
  },
  module5: {
    id: "module5",
    name: "Лавандовое золото",
    accentHex: "#D5BCFF",
    accentSoftHex: "#FDE8C8",
    blob1: "rgba(213, 188, 255, 0.62)",
    blob2: "rgba(253, 232, 200, 0.65)",
    blob3: "rgba(227, 211, 255, 0.52)",
    blob4: "rgba(248, 234, 255, 0.58)",
    glowShadow: "0 20px 50px -12px rgba(182, 148, 245, 0.36)",
    buttonGradient: "linear-gradient(135deg, #A384E6 0%, #C6A7F6 100%)",
    buttonText: "#FFFFFF",
    badgeBg: "rgba(213, 188, 255, 0.32)",
    badgeText: "#56388F",
    ringColor: "rgba(163, 132, 230, 0.45)",
  },
};
