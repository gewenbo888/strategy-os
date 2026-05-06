"use client";
import { useState } from "react";
import { useLang } from "@/i18n/LangProvider";

type Finding = {
  id: string;
  severity: "critical" | "warning" | "insight" | "robust";
  module: { en: string; zh: string };
  title: { en: string; zh: string };
  body: { en: string; zh: string };
  action: { en: string; zh: string };
};

const FINDINGS: Finding[] = [
  {
    id: "s1",
    severity: "critical",
    module: { en: "Game Theory", zh: "博弈论" },
    title: { en: "Nash equilibrium traps: rational actors reach suboptimal stable states", zh: "纳什均衡陷阱：理性行为者陷入次优稳定状态" },
    body: {
      en: "The Prisoner's Dilemma shows that even fully rational agents following dominant strategies can end up in outcomes worse for everyone. Equilibrium is not optimality. In competitive markets, the Nash equilibrium is often mutual defection — price wars, talent poaching, feature races — not cooperative value creation.",
      zh: "囚徒困境表明，即使完全理性的主体遵循主导策略，也可能陷入对所有人都更糟糕的结果。均衡不是最优。在竞争市场中，纳什均衡通常是相互背叛——价格战、人才争夺、功能竞赛——而非合作创造价值。",
    },
    action: {
      en: "Before entering any competitive dynamic, ask: what is the equilibrium of this game? Is cooperation achievable? What commitment devices (contracts, reputation, sequencing) can move all players to the Pareto-superior outcome?",
      zh: "在进入任何竞争动态之前，问：这个博弈的均衡是什么？合作是否可实现？哪些承诺机制（合同、声誉、顺序）可以将所有参与者引向帕累托最优结果？",
    },
  },
  {
    id: "s2",
    severity: "critical",
    module: { en: "Horizon Scanner", zh: "时间跨度扫描" },
    title: { en: "Horizon allocation imbalance: over-investing H1 at H3's expense", zh: "时间轴分配失衡：过度投资H1以牺牲H3为代价" },
    body: {
      en: "Most organizations default to H1 over-allocation — operationally rational but strategically terminal. H3 investments have the highest return multipliers (3x–7x) but are systematically starved. The compounding effect of under-investment in H3 compounds negatively: future optionality is destroyed in the present.",
      zh: "大多数组织默认过度分配H1——运营上合理，但战略上致命。H3投资有最高的回报倍数（3x–7x），但被系统性地饿死。H3投资不足的复利效应负向复利：未来的期权价值在当下被摧毁。",
    },
    action: {
      en: "Ring-fence at minimum 15–20% of strategic resources for H3, regardless of short-term performance pressure. Treat H3 allocation as a fixed commitment, not a discretionary budget.",
      zh: "无论短期绩效压力如何，至少为H3划定15–20%的战略资源。将H3分配视为固定承诺，而非可自由支配的预算。",
    },
  },
  {
    id: "s3",
    severity: "insight",
    module: { en: "Moat Analyzer", zh: "护城河分析" },
    title: { en: "Moat erosion patterns: all moats decay, but at different rates", zh: "护城河侵蚀模式：所有护城河都在衰退，但速度不同" },
    body: {
      en: "Network effects and switching costs decay slowly (decades). Cost advantages erode at medium speed (5–15 years) as technology democratizes production. Intangible assets like patents expire. Counter-positioning is the fastest-decaying moat — incumbents eventually adapt when the threat is large enough. Efficient scale is most durable in regulated or geographically constrained markets.",
      zh: "网络效应和转换成本衰减缓慢（数十年）。成本优势以中等速度侵蚀（5–15年），因为技术使生产民主化。专利等无形资产到期。反向定位是衰减最快的护城河——当威胁足够大时，现有企业最终会适应。有效规模在监管或地理受限市场中最为持久。",
    },
    action: {
      en: "Map your moat durability score honestly. If durability is rated below 5 across most moats, you are likely in a transitional phase — prioritize building the next moat while the current one still provides cover.",
      zh: "诚实地绘制你的护城河持久性评分。如果大多数护城河的持久性评分低于5，你可能处于过渡阶段——在当前护城河仍提供保护时，优先建立下一个护城河。",
    },
  },
  {
    id: "s4",
    severity: "insight",
    module: { en: "Strategic Positioning", zh: "战略定位" },
    title: { en: "First-mover vs fast-follower asymmetry: being second is often better", zh: "先发优势与快速跟随者的不对称：通常第二名更好" },
    body: {
      en: "First movers bear market education costs, regulatory uncertainty, and technology risk. Fast followers can wait for proof-of-concept, then enter with refined execution. The first-mover advantage only persists when: (1) network effects lock in early adopters, (2) switching costs accumulate quickly, or (3) regulatory approval creates durable barriers. In most other cases, fast-follower wins on execution efficiency.",
      zh: "先发者承担市场教育成本、监管不确定性和技术风险。快速跟随者可以等待概念验证，然后以精炼的执行进入。先发优势只在以下情况持续：(1) 网络效应锁定早期采用者，(2) 转换成本快速积累，或(3) 监管批准创造持久壁垒。在大多数其他情况下，快速跟随者在执行效率上获胜。",
    },
    action: {
      en: "Honestly assess whether your market has network effects or high switching costs early in the adoption curve. If not, being second with 80% lower market education cost and 100% proven demand is often the superior position.",
      zh: "诚实评估你的市场在采用曲线早期是否具有网络效应或高转换成本。如果没有，以80%更低的市场教育成本和100%经过验证的需求成为第二名，通常是更优的位置。",
    },
  },
  {
    id: "s5",
    severity: "warning",
    module: { en: "Move Sequencer", zh: "行动排序" },
    title: { en: "The cost of strategic ambiguity: uncommitted moves destroy optionality without gaining position", zh: "战略模糊的代价：未承诺的行动在不获得阵地的情况下摧毁期权价值" },
    body: {
      en: "Feint-heavy sequences signal unreliability. Probe-only sequences burn resources without capturing position. The most dangerous pattern is perpetual 'wait and see' — it looks cautious but it is actually entropy in disguise. While you probe, committed competitors are building moats. The window to commit often closes faster than expected.",
      zh: "大量佯攻序列发出不可靠信号。纯探测序列消耗资源而不获得阵地。最危险的模式是永久性的「等等看」——看起来谨慎，但实际上是伪装的熵。当你探测时，已承诺的竞争对手正在建立护城河。承诺的窗口通常比预期更快关闭。",
    },
    action: {
      en: "Set a decision deadline: if you have probed for more than 2 periods without a Commit move, force a decision. Either commit or explicitly decide not to enter the space — ambiguity is not a strategy.",
      zh: "设定决策截止日期：如果你探测了超过2个周期而没有承诺行动，强制做出决定。要么承诺，要么明确决定不进入该空间——模糊不是一种战略。",
    },
  },
  {
    id: "s6",
    severity: "robust",
    module: { en: "Move Sequencer", zh: "行动排序" },
    title: { en: "The probe-before-commit principle: gather signal before deploying heavy resources", zh: "先探测后承诺原则：在部署大量资源之前收集信号" },
    body: {
      en: "The optimal move sequence in high-uncertainty environments is probe → consolidate → exploit. This pattern: (1) gathers information cheaply, (2) builds defensive position, (3) captures value only after confirmation. It is the minimax-regret sequence: worst-case outcome if the opportunity doesn't materialize is minimal resource loss (probe cost). Best case is full exploitation of confirmed opportunity.",
      zh: "在高度不确定的环境中，最优行动序列是探测→巩固→收割。这个模式：(1) 廉价收集信息，(2) 建立防守阵地，(3) 只在确认后获取价值。它是最小最大遗憾序列：如果机会未能实现，最坏情况是最小的资源损失（探测成本）。最好情况是完全利用已确认的机会。",
    },
    action: {
      en: "Structure all major strategic initiatives as probe → consolidate → exploit sequences. Do not skip the probe phase to save time — the information gained in probing is worth more than the time saved by committing early.",
      zh: "将所有主要战略举措构建为探测→巩固→收割序列。不要为了节省时间而跳过探测阶段——探测中获得的信息比提前承诺节省的时间更有价值。",
    },
  },
];

const SEV_CONFIG = {
  critical: { label: { en: "CRITICAL", zh: "严重" }, color: "var(--bad)", bg: "rgba(239,96,128,0.08)" },
  warning:  { label: { en: "WARNING",  zh: "警告" }, color: "var(--warn)", bg: "rgba(240,192,64,0.08)" },
  insight:  { label: { en: "INSIGHT",  zh: "洞见" }, color: "var(--accent)", bg: "rgba(240,192,64,0.06)" },
  robust:   { label: { en: "ROBUST",   zh: "稳健" }, color: "var(--good)", bg: "rgba(94,234,212,0.06)" },
};

export function StrategyAnalyst() {
  const { lang, B } = useLang();
  const [expanded, setExpanded] = useState<string | null>("s1");
  const [filter, setFilter] = useState<"all" | Finding["severity"]>("all");

  const critCount = FINDINGS.filter(f => f.severity === "critical").length;
  const warnCount = FINDINGS.filter(f => f.severity === "warning").length;
  const insightCount = FINDINGS.filter(f => f.severity === "insight").length;
  const robustCount = FINDINGS.filter(f => f.severity === "robust").length;

  const visible = filter === "all" ? FINDINGS : FINDINGS.filter(f => f.severity === filter);

  return (
    <div className="space-y-6">
      {/* Summary banner */}
      <div className="card p-6" style={{ borderColor: "var(--bad)" }}>
        <div className="flex items-start justify-between gap-6 flex-wrap">
          <div>
            <div className="k mb-2">{lang === "zh" ? "战略分析师综合评估" : "Strategy analyst synthesis"}</div>
            <h2 className="text-[20px] font-medium mb-2" style={{ color: "var(--bad)" }}>
              {lang === "zh"
                ? `${critCount} 项严重 · ${warnCount} 项警告 · ${insightCount} 项洞见 · ${robustCount} 项稳健`
                : `${critCount} critical · ${warnCount} warnings · ${insightCount} insights · ${robustCount} robust`}
            </h2>
            <p className="text-[13px] text-[var(--ink-soft)] leading-relaxed max-w-[580px]">
              {lang === "zh"
                ? "本分析综合所有战略模块的洞见。严重项表示在作出承诺性战略决策前应解决的结构性战略问题。"
                : "This analysis synthesizes insights across all strategy modules. Critical findings indicate structural strategic issues that should be resolved before making committed decisions."}
            </p>
          </div>
          <div className="grid grid-cols-2 gap-3 shrink-0">
            {(["all", "critical", "warning", "insight"] as const).map(s => (
              <button key={s}
                onClick={() => setFilter(f => f === s ? "all" : s)}
                className={`px-3 py-2 border text-[11px] font-mono uppercase tracking-[0.15em] transition-all rounded-[2px]
                  ${filter === s ? "border-[var(--accent)] text-[var(--accent)]" : "border-[var(--line)] text-[var(--ink-dim)]"}`}>
                {s === "all"
                  ? (lang === "zh" ? `全部 ${FINDINGS.length}` : `All ${FINDINGS.length}`)
                  : s === "critical" ? (lang === "zh" ? `严重 ${critCount}` : `Critical ${critCount}`)
                  : s === "warning"  ? (lang === "zh" ? `警告 ${warnCount}`  : `Warning ${warnCount}`)
                  : (lang === "zh" ? `洞见 ${insightCount}` : `Insight ${insightCount}`)}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Finding cards */}
      <div className="space-y-3">
        {visible.map(f => {
          const sev = SEV_CONFIG[f.severity];
          const isOpen = expanded === f.id;
          return (
            <div key={f.id} className="card overflow-hidden" style={{ background: isOpen ? sev.bg : undefined }}>
              <button
                className="w-full p-5 text-left flex items-start gap-4"
                onClick={() => setExpanded(isOpen ? null : f.id)}>
                <div className="shrink-0 mt-0.5">
                  <span className="font-mono text-[10px] uppercase tracking-[0.18em] px-2 py-0.5 border"
                    style={{ color: sev.color, borderColor: sev.color, background: sev.bg }}>
                    {sev.label[lang]}
                  </span>
                </div>
                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-2 mb-1">
                    <span className="font-mono text-[10px] uppercase tracking-[0.16em] text-[var(--ink-dim)]">{B(f.module)}</span>
                  </div>
                  <div className="text-[14px] font-medium">{B(f.title)}</div>
                </div>
                <span className="text-[var(--ink-dim)] font-mono text-[14px] shrink-0 mt-0.5">{isOpen ? "−" : "+"}</span>
              </button>

              {isOpen && (
                <div className="px-5 pb-5 border-t border-[var(--line)]">
                  <div className="pt-4 grid md:grid-cols-2 gap-5">
                    <div>
                      <div className="k mb-2">{lang === "zh" ? "分析" : "Analysis"}</div>
                      <p className="text-[13px] text-[var(--ink-soft)] leading-[1.75]">{B(f.body)}</p>
                    </div>
                    <div className="border-l border-[var(--line)] pl-5">
                      <div className="k mb-2" style={{ color: sev.color }}>{lang === "zh" ? "推荐行动" : "Recommended action"}</div>
                      <p className="text-[13px] text-[var(--ink)] leading-[1.75]">{B(f.action)}</p>
                    </div>
                  </div>
                </div>
              )}
            </div>
          );
        })}
      </div>

      {/* Framework card */}
      <div className="card p-6">
        <div className="k mb-4">{lang === "zh" ? "战略分析师工作框架" : "Strategy analyst framework"}</div>
        <div className="grid md:grid-cols-3 gap-6 text-[13px]">
          {[
            {
              step: "01",
              title: { en: "Map the equilibrium", zh: "绘制均衡图" },
              body: { en: "Before choosing a strategy, ask what game is being played. What is the equilibrium? Can coordination achieve a better outcome?", zh: "在选择战略之前，问正在进行什么博弈。均衡是什么？协调能否实现更好的结果？" },
            },
            {
              step: "02",
              title: { en: "Score the moat honestly", zh: "诚实评分护城河" },
              body: { en: "Moats feel stronger from the inside. Map each dimension's durability. If total compound score < 200, you are exposed.", zh: "护城河从内部感觉更强。绘制每个维度的持久性。如果总复合评分 < 200，你是暴露的。" },
            },
            {
              step: "03",
              title: { en: "Probe before committing", zh: "承诺前先探测" },
              body: { en: "Sequence matters. Probe → consolidate → exploit is the minimax-regret sequence for all high-uncertainty moves.", zh: "顺序很重要。探测→巩固→收割是所有高不确定性行动的最小最大遗憾序列。" },
            },
          ].map(item => (
            <div key={item.step}>
              <div className="flex items-center gap-2 mb-2">
                <span className="font-mono text-[10px] text-[var(--accent)]">{item.step}</span>
                <span className="font-mono text-[11px] uppercase tracking-[0.15em] text-[var(--ink)]">{B(item.title)}</span>
              </div>
              <p className="text-[var(--ink-soft)] leading-[1.65]">{B(item.body)}</p>
            </div>
          ))}
        </div>

        <div className="mt-6 p-4 border-l-2 border-[var(--accent)]">
          <p className="text-[13px] italic font-serif text-[var(--ink)] leading-[1.75]">
            {lang === "zh"
              ? "战略分析师的工作不是选择最好的战略。而是确保：你理解你正在进行的博弈的均衡；你的护城河是真实的，而不仅仅是感觉真实；你的行动序列在不确定性下是稳健的——不是因为它们总是赢，而是因为它们不会在错误的假设下输掉一切。"
              : "The strategy analyst's job is not to pick the best strategy. It is to ensure: you understand the equilibrium of the game you are playing; your moats are real, not just felt to be real; and your move sequence is robust under uncertainty — not because it always wins, but because it cannot lose everything on a wrong assumption."}
          </p>
        </div>
      </div>
    </div>
  );
}
