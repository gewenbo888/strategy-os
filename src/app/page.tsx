"use client";
import { useState } from "react";
import { useLang } from "@/i18n/LangProvider";
import { ui } from "@/i18n/dict";
import { GameTheory } from "@/modules/GameTheory";
import { StrategicPositioning } from "@/modules/StrategicPositioning";
import { HorizonScanner } from "@/modules/HorizonScanner";
import { MoatAnalyzer } from "@/modules/MoatAnalyzer";
import { MoveSequencer } from "@/modules/MoveSequencer";
import { StrategyAnalyst } from "@/modules/StrategyAnalyst";

type Tab = "overview" | "game" | "positioning" | "horizon" | "moats" | "moves" | "analyst";

const TABS: { id: Tab; labelKey: keyof typeof ui }[] = [
  { id: "overview",    labelKey: "nav_overview" },
  { id: "game",        labelKey: "nav_game" },
  { id: "positioning", labelKey: "nav_positioning" },
  { id: "horizon",     labelKey: "nav_horizon" },
  { id: "moats",       labelKey: "nav_moats" },
  { id: "moves",       labelKey: "nav_moves" },
  { id: "analyst",     labelKey: "nav_analyst" },
];

export default function Home() {
  const { T, lang, toggle } = useLang();
  const [tab, setTab] = useState<Tab>("overview");

  return (
    <div className="min-h-screen flex flex-col">
      {/* Header */}
      <header className="border-b border-[var(--line)] bg-[var(--bg)] sticky top-0 z-50">
        <div className="max-w-[1200px] mx-auto px-6 h-14 flex items-center justify-between gap-4">
          <button onClick={() => setTab("overview")} className="flex items-center gap-3 shrink-0">
            <span className="font-mono text-[11px] uppercase tracking-[0.22em] text-[var(--accent)]">△</span>
            <span className="font-mono text-[12px] uppercase tracking-[0.18em] text-[var(--ink)]">
              {T("brand")}
            </span>
          </button>

          <nav className="flex items-center gap-1 overflow-x-auto flex-1 justify-center">
            {TABS.map(t => (
              <button
                key={t.id}
                onClick={() => setTab(t.id)}
                className={`px-3 py-1.5 text-[11px] font-mono uppercase tracking-[0.15em] whitespace-nowrap transition-all rounded-[2px]
                  ${tab === t.id
                    ? "bg-[var(--bg-elev-2)] text-[var(--accent)] border border-[var(--accent)]/40"
                    : "text-[var(--ink-dim)] hover:text-[var(--ink)]"}`}>
                {T(t.labelKey)}
              </button>
            ))}
          </nav>

          <button
            onClick={toggle}
            className="btn !py-1 !px-3 font-mono text-[11px] tracking-[0.15em] shrink-0">
            {lang === "en" ? "中文" : "EN"}
          </button>
        </div>
      </header>

      {/* Main */}
      <main className="flex-1 max-w-[1200px] mx-auto w-full px-6 py-10">
        {tab === "overview" && <Overview onNavigate={setTab} />}
        {tab === "game" && <Section title={T("nav_game")} sub={lang === "zh" ? "交互式博弈矩阵——检测纳什均衡与主导策略" : "Interactive payoff matrix — detect Nash equilibria and dominant strategies"}><GameTheory /></Section>}
        {tab === "positioning" && <Section title={T("nav_positioning")} sub={lang === "zh" ? "战略定位图——映射竞争位置，分析优劣势" : "Strategic map — plot competitive positions, analyze advantages and vulnerabilities"}><StrategicPositioning /></Section>}
        {tab === "horizon" && <Section title={T("nav_horizon")} sub={lang === "zh" ? "三时间轴框架——分配战略资源并评估组合健康度" : "Three-horizon framework — allocate strategic resources and assess portfolio health"}><HorizonScanner /></Section>}
        {tab === "moats" && <Section title={T("nav_moats")} sub={lang === "zh" ? "六维护城河分析——强度、持久性与综合评分" : "Six-dimension moat analysis — strength, durability, and compound score"}><MoatAnalyzer /></Section>}
        {tab === "moves" && <Section title={T("nav_moves")} sub={lang === "zh" ? "战略行动排序器——探测、承诺、佯攻、巩固、收割" : "Strategic move sequencer — probe, commit, feint, consolidate, exploit"}><MoveSequencer /></Section>}
        {tab === "analyst" && <Section title={T("nav_analyst")} sub={lang === "zh" ? "跨模块综合评估：博弈陷阱、护城河侵蚀、先发/后发、行动顺序" : "Cross-module synthesis: game traps, moat erosion, first/fast-follower, move sequencing"}><StrategyAnalyst /></Section>}
      </main>

      <footer className="border-t border-[var(--line)] py-6 text-center text-[11px] font-mono text-[var(--ink-dim)] tracking-[0.12em]">
        {T("footer")}
      </footer>
    </div>
  );
}

function Section({ title, sub, children }: { title: string; sub: string; children: React.ReactNode }) {
  return (
    <div>
      <div className="mb-8">
        <h1 className="text-[28px] font-medium tracking-tight mb-2">{title}</h1>
        <p className="text-[14px] text-[var(--ink-soft)] font-mono">{sub}</p>
        <div className="divider mt-4" />
      </div>
      {children}
    </div>
  );
}

const MODULE_CARDS = [
  {
    id: "game" as Tab,
    icon: "⊞",
    title: { en: "Game Theory", zh: "博弈论" },
    body: { en: "Edit 2×2 payoff matrices. Detect Nash equilibria, dominant strategies. Run Prisoner's Dilemma, Stag Hunt, Chicken.", zh: "编辑2×2收益矩阵。检测纳什均衡、主导策略。运行囚徒困境、猎鹿博弈、懦夫博弈。" },
    accent: "var(--good)",
  },
  {
    id: "positioning" as Tab,
    icon: "◎",
    title: { en: "Strategic Positioning", zh: "战略定位" },
    body: { en: "SVG positioning map with 8 archetypal positions. Drag your position. See advantages, vulnerabilities, examples.", zh: "包含8种典型位置的SVG定位图。拖动你的位置。查看优势、脆弱性与案例。" },
    accent: "var(--baseline)",
  },
  {
    id: "horizon" as Tab,
    icon: "⎇",
    title: { en: "Horizon Scanner", zh: "时间跨度扫描" },
    body: { en: "Three-horizon framework with 15 initiatives. Allocation sliders, return multipliers, portfolio health score.", zh: "三时间轴框架，含15个举措。分配滑块、回报倍数、组合健康评分。" },
    accent: "var(--tail)",
  },
  {
    id: "moats" as Tab,
    icon: "⬡",
    title: { en: "Moat Analyzer", zh: "护城河分析" },
    body: { en: "Score 6 moat types on strength and durability. SVG radar chart. Compound moat score with thresholds.", zh: "对6种护城河类型进行强度和持久性评分。SVG雷达图。带阈值的综合护城河评分。" },
    accent: "var(--accent)",
  },
  {
    id: "moves" as Tab,
    icon: "▶",
    title: { en: "Move Sequencer", zh: "行动排序" },
    body: { en: "Assemble sequences of probe/commit/feint/consolidate/exploit. Track cumulative resource, position, reaction probability.", zh: "组装探测/承诺/佯攻/巩固/收割序列。跟踪累计资源、阵地和对手反应概率。" },
    accent: "var(--bad)",
  },
  {
    id: "analyst" as Tab,
    icon: "⊛",
    title: { en: "Strategy Analyst", zh: "战略分析师" },
    body: { en: "Cross-module synthesis: Nash traps, horizon imbalance, moat erosion, first-mover asymmetry, probe-before-commit.", zh: "跨模块综合：纳什陷阱、时间轴失衡、护城河侵蚀、先发/后发不对称、先探测后承诺。" },
    accent: "var(--tail)",
  },
];

function Overview({ onNavigate }: { onNavigate: (t: Tab) => void }) {
  const { lang, T } = useLang();

  return (
    <div className="space-y-16">
      {/* Hero */}
      <div className="grid-bg rounded-[3px] border border-[var(--line)] px-10 py-14 relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-[rgba(240,192,64,0.04)] via-transparent to-[rgba(182,147,255,0.04)] pointer-events-none" />
        <div className="relative max-w-[720px]">
          <div className="k mb-4">{T("hero_kicker")}</div>
          <h1 className="text-[42px] md:text-[52px] font-medium tracking-tight leading-[1.1] mb-6">
            {lang === "en" ? (
              <>Stop planning.<br /><span className="text-[var(--accent)]">Start positioning.</span></>
            ) : (
              <>停止规划。<br />开始<span className="text-[var(--accent)]">定位</span>。</>
            )}
          </h1>
          <p className="text-[16px] text-[var(--ink-soft)] leading-[1.75] measure mb-8">
            {T("hero_body")}
          </p>
          <div className="flex flex-wrap gap-3">
            <button onClick={() => onNavigate("game")} className="btn btn-primary">
              {T("hero_cta_game")} →
            </button>
            <button onClick={() => onNavigate("positioning")} className="btn">
              {T("hero_cta_positioning")} →
            </button>
          </div>
        </div>
      </div>

      {/* Module grid */}
      <div>
        <div className="k mb-6">{lang === "zh" ? "模块" : "Modules"}</div>
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
          {MODULE_CARDS.map(m => (
            <button key={m.id} onClick={() => onNavigate(m.id)}
              className="card p-5 text-left hover:border-[var(--accent)] transition-all group">
              <div className="flex items-center gap-3 mb-3">
                <span className="text-[20px]" style={{ color: m.accent }}>{m.icon}</span>
                <span className="font-mono text-[12px] uppercase tracking-[0.16em] text-[var(--ink)]">{m.title[lang]}</span>
              </div>
              <p className="text-[13px] text-[var(--ink-soft)] leading-[1.65]">{m.body[lang]}</p>
              <div className="mt-4 font-mono text-[10px] uppercase tracking-[0.2em] text-[var(--ink-dim)] group-hover:text-[var(--accent)] transition-all">
                {lang === "zh" ? "进入 →" : "Open →"}
              </div>
            </button>
          ))}
        </div>
      </div>

      {/* Manifesto */}
      <div className="card p-8 border-[var(--line)]">
        <h2 className="text-[22px] font-medium mb-4">{T("goal_title")}</h2>
        <p className="text-[15px] text-[var(--ink-soft)] leading-[1.8] measure mb-6">{T("goal_body")}</p>
        <div className="grid md:grid-cols-3 gap-6 text-[13px]">
          {[
            {
              en: "Equilibria, not intentions",
              zh: "均衡，而非意图",
              body_en: "What actually happens is the equilibrium of everyone's incentives — not the plan you announced.",
              body_zh: "实际发生的是所有人激励的均衡——而不是你宣布的计划。",
            },
            {
              en: "Moats, not advantages",
              zh: "护城河，而非优势",
              body_en: "A competitive advantage that can be copied in 18 months is not a moat. Durability is the test.",
              body_zh: "一个可以在18个月内被复制的竞争优势不是护城河。持久性才是检验标准。",
            },
            {
              en: "Sequences, not positions",
              zh: "序列，而非位置",
              body_en: "Strategy is a sequence of moves through time — not a static position. The next move is always the question.",
              body_zh: "战略是一系列随时间推进的行动——而非静态位置。下一步行动始终是关键问题。",
            },
          ].map((p, i) => (
            <div key={i} className="border-l-2 border-[var(--line)] pl-4">
              <div className="font-mono text-[11px] uppercase tracking-[0.16em] text-[var(--accent)] mb-2">{lang === "zh" ? p.zh : p.en}</div>
              <p className="text-[var(--ink-soft)] leading-[1.6]">{lang === "zh" ? p.body_zh : p.body_en}</p>
            </div>
          ))}
        </div>
      </div>

      {/* System model */}
      <div className="card p-8">
        <div className="k mb-4">{lang === "zh" ? "系统模型" : "System model"}</div>
        <div className="grid md:grid-cols-2 gap-8">
          <div>
            <pre className="font-mono text-[12px] text-[var(--ink-soft)] leading-[1.8] whitespace-pre-wrap">{`Strategy = {
  game_structure,      // who are the players?
  equilibrium,         // what happens without coordination?
  position,            // where are you in the space?
  moat_durability,     // how long does it hold?
  horizon_allocation,  // where are you investing?
  move_sequence        // what happens next?
}`}</pre>
          </div>
          <div className="space-y-3 text-[13px]">
            <p className="text-[var(--ink-soft)] leading-[1.7]">
              {lang === "zh"
                ? "竞争优势不是一种状态——它是一种动态。护城河在侵蚀。均衡在转移。问题不是你在哪里，而是还有哪些行动可用。"
                : "Competitive advantage is not a state — it is a dynamic. Moats erode. Equilibria shift. The question is not where you are but what moves remain available."}
            </p>
            <p className="text-[var(--ink-soft)] leading-[1.7]">
              {lang === "zh"
                ? "战略操作系统为这六个维度提供工作平面：博弈结构、均衡分析、定位映射、护城河评分、时间轴分配与行动排序。"
                : "Strategy OS provides a working surface for all six dimensions: game structure, equilibrium analysis, position mapping, moat scoring, horizon allocation, and move sequencing."}
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
