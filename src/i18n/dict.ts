export type Lang = "en" | "zh";
export type Bilingual = { en: string; zh: string };
export const t = (b: Bilingual, lang: Lang) => b[lang];

export const ui = {
  brand: { en: "Strategy OS", zh: "战略操作系统" },
  brand_sub: { en: "Think · position · prevail", zh: "思考 · 定位 · 制胜" },

  nav_overview: { en: "Overview", zh: "总览" },
  nav_game: { en: "Game Theory", zh: "博弈论" },
  nav_positioning: { en: "Positioning", zh: "定位" },
  nav_horizon: { en: "Horizon", zh: "时间跨度" },
  nav_moats: { en: "Moats", zh: "护城河" },
  nav_moves: { en: "Moves", zh: "行动" },
  nav_analyst: { en: "Analyst", zh: "分析师" },

  hero_kicker: { en: "A system for competitive thinking, game theory, and long-horizon planning", zh: "博弈论、战略定位与长期规划的交互系统" },
  hero_title: { en: "Stop planning. Start positioning.", zh: "停止规划。开始定位。" },
  hero_body: {
    en: "Competitive advantage is not a state — it is a dynamic. Moats erode. Equilibria shift. The question is not where you are but what moves remain available. Strategy OS is a working surface for game theory, positioning, moat analysis, horizon scanning, and move sequencing.",
    zh: "竞争优势不是一种状态，而是一种动态。护城河在侵蚀。均衡在转移。问题不是你在哪里，而是还有哪些行动可用。战略操作系统是博弈论、定位分析、护城河分析、时间跨度扫描与行动排序的工作平面。",
  },
  hero_cta_game: { en: "Open game theory", zh: "打开博弈论" },
  hero_cta_positioning: { en: "Map your position", zh: "定位你的位置" },

  goal_title: { en: "Competitive advantage is not a state.", zh: "竞争优势不是一种状态。" },
  goal_body: {
    en: "It is a dynamic. Moats erode. Equilibria shift. The question is not where you are but what moves remain available to you — and what moves are available to your opponents.",
    zh: "它是一种动态。护城河在侵蚀。均衡在转移。问题不是你在哪里，而是还有哪些行动可用——以及对手有哪些行动可用。",
  },

  footer: { en: "Part of the Psyverse — independent research portfolio by Gewenbo.", zh: "Psyverse 投资组合的一部分 — Gewenbo 独立研究项目。" },
} satisfies Record<string, Bilingual>;

export type UIKey = keyof typeof ui;
