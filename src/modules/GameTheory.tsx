"use client";
import { useState } from "react";
import { useLang } from "@/i18n/LangProvider";

type Payoff = { a: number; b: number };
type Matrix = [[Payoff, Payoff], [Payoff, Payoff]];

const PRESETS: Record<string, { name: { en: string; zh: string }; matrix: Matrix; desc: { en: string; zh: string } }> = {
  prisoners: {
    name: { en: "Prisoner's Dilemma", zh: "囚徒困境" },
    matrix: [
      [{ a: -1, b: -1 }, { a: -3, b: 0 }],
      [{ a: 0, b: -3 }, { a: -2, b: -2 }],
    ],
    desc: {
      en: "Both defect is the Nash equilibrium — but both cooperate yields better joint outcome. The trap of self-interest.",
      zh: "双方背叛是纳什均衡——但双方合作产生更好的联合结果。自利的陷阱。",
    },
  },
  stag_hunt: {
    name: { en: "Stag Hunt", zh: "猎鹿博弈" },
    matrix: [
      [{ a: 4, b: 4 }, { a: 0, b: 2 }],
      [{ a: 2, b: 0 }, { a: 2, b: 2 }],
    ],
    desc: {
      en: "Two Nash equilibria: both hunt stag (Pareto optimal) or both hunt hare (risk dominant). Coordination problem.",
      zh: "两个纳什均衡：双方猎鹿（帕累托最优）或双方猎兔（风险主导）。协调问题。",
    },
  },
  chicken: {
    name: { en: "Chicken", zh: "懦夫博弈" },
    matrix: [
      [{ a: 0, b: 0 }, { a: -1, b: 1 }],
      [{ a: 1, b: -1 }, { a: -10, b: -10 }],
    ],
    desc: {
      en: "No pure strategy Nash equilibrium where both go straight. Mixed strategy or commitment devices matter.",
      zh: "没有双方都直行的纯策略纳什均衡。混合策略或承诺设备至关重要。",
    },
  },
};

function detectNash(m: Matrix): { r: number; c: number }[] {
  const nash: { r: number; c: number }[] = [];
  for (let r = 0; r < 2; r++) {
    for (let c = 0; c < 2; c++) {
      const aPayoff = m[r][c].a;
      const bPayoff = m[r][c].b;
      const aBestResp = aPayoff >= m[1 - r][c].a;
      const bBestResp = bPayoff >= m[r][1 - c].b;
      if (aBestResp && bBestResp) nash.push({ r, c });
    }
  }
  return nash;
}

function detectDominant(m: Matrix): { player: string; strategy: number } | null {
  // Check if A has a dominant strategy
  const aS0 = [m[0][0].a, m[0][1].a];
  const aS1 = [m[1][0].a, m[1][1].a];
  if (aS0[0] >= aS1[0] && aS0[1] >= aS1[1]) return { player: "A", strategy: 0 };
  if (aS1[0] >= aS0[0] && aS1[1] >= aS0[1]) return { player: "A", strategy: 1 };
  const bS0 = [m[0][0].b, m[1][0].b];
  const bS1 = [m[0][1].b, m[1][1].b];
  if (bS0[0] >= bS1[0] && bS0[1] >= bS1[1]) return { player: "B", strategy: 0 };
  if (bS1[0] >= bS0[0] && bS1[1] >= bS0[1]) return { player: "B", strategy: 1 };
  return null;
}

export function GameTheory() {
  const { lang, B } = useLang();
  const [matrix, setMatrix] = useState<Matrix>(PRESETS.prisoners.matrix);
  const [preset, setPreset] = useState<string>("prisoners");
  const [strategies, setStrategies] = useState({
    a0: { en: "Cooperate", zh: "合作" },
    a1: { en: "Defect", zh: "背叛" },
    b0: { en: "Cooperate", zh: "合作" },
    b1: { en: "Defect", zh: "背叛" },
  });

  const nash = detectNash(matrix);
  const dominant = detectDominant(matrix);

  const cooperateEV_A = (matrix[0][0].a + matrix[0][1].a) / 2;
  const defectEV_A = (matrix[1][0].a + matrix[1][1].a) / 2;
  const cooperateEV_B = (matrix[0][0].b + matrix[1][0].b) / 2;
  const defectEV_B = (matrix[0][1].b + matrix[1][1].b) / 2;

  function updateCell(r: number, c: number, player: "a" | "b", val: number) {
    const newMatrix: Matrix = [
      [{ ...matrix[0][0] }, { ...matrix[0][1] }],
      [{ ...matrix[1][0] }, { ...matrix[1][1] }],
    ];
    newMatrix[r][c][player] = val;
    setMatrix(newMatrix);
    setPreset("custom");
  }

  function loadPreset(key: string) {
    setPreset(key);
    setMatrix(PRESETS[key].matrix);
    if (key !== "custom") {
      if (key === "prisoners") {
        setStrategies({ a0: { en: "Cooperate", zh: "合作" }, a1: { en: "Defect", zh: "背叛" }, b0: { en: "Cooperate", zh: "合作" }, b1: { en: "Defect", zh: "背叛" } });
      } else if (key === "stag_hunt") {
        setStrategies({ a0: { en: "Hunt Stag", zh: "猎鹿" }, a1: { en: "Hunt Hare", zh: "猎兔" }, b0: { en: "Hunt Stag", zh: "猎鹿" }, b1: { en: "Hunt Hare", zh: "猎兔" } });
      } else if (key === "chicken") {
        setStrategies({ a0: { en: "Swerve", zh: "转向" }, a1: { en: "Straight", zh: "直行" }, b0: { en: "Swerve", zh: "转向" }, b1: { en: "Straight", zh: "直行" } });
      }
    }
  }

  const isNash = (r: number, c: number) => nash.some(n => n.r === r && n.c === c);

  return (
    <div className="space-y-6">
      {/* Preset buttons */}
      <div className="flex flex-wrap gap-2">
        <span className="k self-center mr-2">{lang === "zh" ? "预设" : "Presets"}</span>
        {Object.entries(PRESETS).map(([key, p]) => (
          <button key={key} onClick={() => loadPreset(key)}
            className={`btn !py-1 !px-3 text-[11px] ${preset === key ? "border-[var(--accent)] text-[var(--accent)]" : ""}`}>
            {B(p.name)}
          </button>
        ))}
      </div>

      {preset !== "custom" && (
        <div className="card p-4 border-l-2 border-[var(--baseline)]">
          <p className="text-[13px] text-[var(--ink-soft)] leading-relaxed">{B(PRESETS[preset].desc)}</p>
        </div>
      )}

      <div className="grid lg:grid-cols-2 gap-6">
        {/* Matrix */}
        <div>
          <div className="k mb-4">{lang === "zh" ? "收益矩阵（点击编辑）" : "Payoff Matrix (click to edit)"}</div>
          <div className="overflow-x-auto">
            <table className="w-full border-collapse text-[13px]">
              <thead>
                <tr>
                  <td className="p-2" />
                  <td className="p-3 text-center font-mono text-[11px] uppercase tracking-[0.14em] text-[var(--accent)]">
                    {lang === "zh" ? "玩家B" : "Player B"}
                  </td>
                  <td className="p-3 text-center font-mono text-[11px] uppercase tracking-[0.14em] text-[var(--ink-dim)]" />
                </tr>
                <tr>
                  <td className="p-2" />
                  <td className="p-2 text-center text-[11px] font-mono text-[var(--ink-soft)] border border-[var(--line)]">{B(strategies.b0)}</td>
                  <td className="p-2 text-center text-[11px] font-mono text-[var(--ink-soft)] border border-[var(--line)]">{B(strategies.b1)}</td>
                </tr>
              </thead>
              <tbody>
                {([0, 1] as const).map(r => (
                  <tr key={r}>
                    <td className="p-2 text-[11px] font-mono text-[var(--ink-soft)] whitespace-nowrap">
                      {r === 0 ? (
                        <><span className="text-[var(--good)]">{lang === "zh" ? "玩家A" : "Player A"}</span><br />{B(strategies.a0)}</>
                      ) : (
                        <>{B(strategies.a1)}</>
                      )}
                    </td>
                    {([0, 1] as const).map(c => {
                      const cell = matrix[r][c];
                      const nash = isNash(r, c);
                      return (
                        <td key={c}
                          className={`border p-3 text-center transition-all ${nash ? "border-[var(--accent)] bg-[rgba(240,192,64,0.08)]" : "border-[var(--line)]"}`}>
                          <div className="flex items-center justify-center gap-2">
                            <div className="text-center">
                              <div className="text-[10px] font-mono text-[var(--ink-dim)] mb-1">{lang === "zh" ? "A, B" : "A, B"}</div>
                              <div className="flex gap-2 items-center">
                                <input type="number"
                                  value={cell.a}
                                  onChange={e => updateCell(r, c, "a", Number(e.target.value))}
                                  className="w-14 text-center text-[var(--good)] !bg-transparent !border-0 !border-b !border-[var(--line)] !rounded-none !p-0 !pb-0.5 text-[14px] font-mono"
                                />
                                <span className="text-[var(--ink-dim)]">,</span>
                                <input type="number"
                                  value={cell.b}
                                  onChange={e => updateCell(r, c, "b", Number(e.target.value))}
                                  className="w-14 text-center text-[var(--accent)] !bg-transparent !border-0 !border-b !border-[var(--line)] !rounded-none !p-0 !pb-0.5 text-[14px] font-mono"
                                />
                              </div>
                            </div>
                          </div>
                          {nash && (
                            <div className="mt-1 text-[9px] font-mono uppercase tracking-[0.2em] text-[var(--accent)]">Nash ★</div>
                          )}
                        </td>
                      );
                    })}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* Analysis */}
        <div className="space-y-4">
          <div className="k">{lang === "zh" ? "均衡分析" : "Equilibrium Analysis"}</div>

          <div className="card p-4 space-y-3">
            <div className="flex items-start gap-3">
              <span className="font-mono text-[10px] uppercase tracking-[0.16em] px-2 py-0.5 border"
                style={{ color: nash.length > 0 ? "var(--good)" : "var(--bad)", borderColor: nash.length > 0 ? "var(--good)" : "var(--bad)", background: nash.length > 0 ? "rgba(94,234,212,0.08)" : "rgba(239,96,128,0.08)" }}>
                {nash.length > 0 ? (lang === "zh" ? "已找到纳什均衡" : "Nash Equilibrium Found") : (lang === "zh" ? "无纯策略纳什均衡" : "No Pure Nash Equilibrium")}
              </span>
            </div>
            {nash.length > 0 && (
              <div className="text-[13px] text-[var(--ink-soft)]">
                {nash.map((n, i) => (
                  <div key={i}>
                    {lang === "zh"
                      ? `均衡点: A选「${B(n.r === 0 ? strategies.a0 : strategies.a1)}」, B选「${B(n.c === 0 ? strategies.b0 : strategies.b1)}」→ 收益 (${matrix[n.r][n.c].a}, ${matrix[n.r][n.c].b})`
                      : `Equilibrium: A plays "${B(n.r === 0 ? strategies.a0 : strategies.a1)}", B plays "${B(n.c === 0 ? strategies.b0 : strategies.b1)}" → Payoffs (${matrix[n.r][n.c].a}, ${matrix[n.r][n.c].b})`}
                  </div>
                ))}
              </div>
            )}
          </div>

          <div className="card p-4">
            <div className="text-[12px] font-mono uppercase tracking-[0.14em] text-[var(--ink-dim)] mb-2">
              {lang === "zh" ? "主导策略" : "Dominant Strategy"}
            </div>
            {dominant ? (
              <div className="text-[13px]" style={{ color: "var(--accent)" }}>
                {lang === "zh"
                  ? `玩家 ${dominant.player} 的主导策略: ${dominant.strategy === 0 ? B(dominant.player === "A" ? strategies.a0 : strategies.b0) : B(dominant.player === "A" ? strategies.a1 : strategies.b1)}`
                  : `Player ${dominant.player} has a dominant strategy: ${dominant.strategy === 0 ? B(dominant.player === "A" ? strategies.a0 : strategies.b0) : B(dominant.player === "A" ? strategies.a1 : strategies.b1)}`}
              </div>
            ) : (
              <div className="text-[13px] text-[var(--ink-dim)]">
                {lang === "zh" ? "无主导策略" : "No dominant strategy"}
              </div>
            )}
          </div>

          {/* EV comparison */}
          <div className="card p-4">
            <div className="text-[12px] font-mono uppercase tracking-[0.14em] text-[var(--ink-dim)] mb-3">
              {lang === "zh" ? "均匀概率下的期望值" : "Expected Value (uniform mix)"}
            </div>
            <div className="space-y-2 text-[13px]">
              {[
                { label: { en: "A Cooperate EV", zh: "A合作期望值" }, val: cooperateEV_A, color: "var(--good)" },
                { label: { en: "A Defect EV", zh: "A背叛期望值" }, val: defectEV_A, color: "var(--downside)" },
                { label: { en: "B Cooperate EV", zh: "B合作期望值" }, val: cooperateEV_B, color: "var(--good)" },
                { label: { en: "B Defect EV", zh: "B背叛期望值" }, val: defectEV_B, color: "var(--downside)" },
              ].map((row, i) => (
                <div key={i} className="flex items-center justify-between">
                  <span className="text-[var(--ink-soft)]">{B(row.label)}</span>
                  <span className="font-mono" style={{ color: row.color }}>{row.val.toFixed(2)}</span>
                </div>
              ))}
            </div>
          </div>

          {/* SVG visualization */}
          <div className="card p-4">
            <div className="text-[12px] font-mono uppercase tracking-[0.14em] text-[var(--ink-dim)] mb-3">
              {lang === "zh" ? "合作 vs 背叛收益对比" : "Cooperation vs Defection Payoff"}
            </div>
            <svg viewBox="0 0 300 100" className="w-full">
              {/* Bars for A */}
              {[
                { x: 20, val: cooperateEV_A, color: "var(--good)", label: lang === "zh" ? "A合作" : "A Coop" },
                { x: 90, val: defectEV_A, color: "var(--downside)", label: lang === "zh" ? "A背叛" : "A Defect" },
                { x: 160, val: cooperateEV_B, color: "var(--good)", label: lang === "zh" ? "B合作" : "B Coop" },
                { x: 230, val: defectEV_B, color: "var(--downside)", label: lang === "zh" ? "B背叛" : "B Defect" },
              ].map((bar, i) => {
                const maxAbs = 15;
                const h = Math.abs(bar.val) / maxAbs * 35;
                const isNeg = bar.val < 0;
                return (
                  <g key={i}>
                    <rect
                      x={bar.x} y={isNeg ? 50 : 50 - h}
                      width={50} height={h || 2}
                      fill={bar.color} opacity={0.8} rx={2}
                    />
                    <text x={bar.x + 25} y={92} textAnchor="middle" fontSize={8} fill="var(--ink-dim)">{bar.label}</text>
                    <text x={bar.x + 25} y={isNeg ? 50 + h + 12 : 50 - h - 4} textAnchor="middle" fontSize={9} fill={bar.color}>
                      {bar.val.toFixed(1)}
                    </text>
                  </g>
                );
              })}
              <line x1={10} y1={50} x2={290} y2={50} stroke="var(--line)" strokeWidth={1} />
            </svg>
          </div>
        </div>
      </div>
    </div>
  );
}
