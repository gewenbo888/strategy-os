"use client";
import { useState } from "react";
import { useLang } from "@/i18n/LangProvider";

type Moat = {
  id: string;
  name: { en: string; zh: string };
  desc: { en: string; zh: string };
  color: string;
};

const MOATS: Moat[] = [
  {
    id: "network",
    name: { en: "Network Effects", zh: "网络效应" },
    desc: { en: "Value increases as more users join. Each additional participant makes the product more useful for all others.", zh: "随着更多用户加入，价值增加。每个新参与者使产品对所有人更有价值。" },
    color: "#f0c040",
  },
  {
    id: "switching",
    name: { en: "Switching Costs", zh: "转换成本" },
    desc: { en: "High friction for customers to move to a competitor: data lock-in, process integration, retraining costs.", zh: "客户转向竞争对手的摩擦力高：数据锁定、流程集成、再培训成本。" },
    color: "#5eead4",
  },
  {
    id: "cost",
    name: { en: "Cost Advantage", zh: "成本优势" },
    desc: { en: "Structural ability to produce at lower cost than competitors — through scale, process, location, or supply chain.", zh: "通过规模、流程、地理位置或供应链，以低于竞争对手的成本生产的结构性能力。" },
    color: "#b693ff",
  },
  {
    id: "intangible",
    name: { en: "Intangible Assets", zh: "无形资产" },
    desc: { en: "Patents, brands, licenses, regulatory approvals. Assets that block competitors from replicating your offer.", zh: "专利、品牌、许可证、监管批准。阻止竞争对手复制你的产品的资产。" },
    color: "#ef6080",
  },
  {
    id: "scale",
    name: { en: "Efficient Scale", zh: "有效规模" },
    desc: { en: "A market is only large enough for one or few players. Entry would dilute returns for all, so incumbents are protected.", zh: "市场只能容纳一家或少数几家企业。进入会稀释所有人的回报，因此现有企业受到保护。" },
    color: "#a0aab8",
  },
  {
    id: "counter",
    name: { en: "Counter-positioning", zh: "反向定位" },
    desc: { en: "Your business model is so different that incumbents cannot imitate you without destroying their existing business.", zh: "你的商业模式差异如此之大，以至于现有企业无法模仿你而不破坏其现有业务。" },
    color: "#f0c040",
  },
];

export function MoatAnalyzer() {
  const { lang, B } = useLang();
  const [strengths, setStrengths] = useState<Record<string, number>>({ network: 6, switching: 5, cost: 4, intangible: 7, scale: 3, counter: 5 });
  const [durabilities, setDurabilities] = useState<Record<string, number>>({ network: 7, switching: 6, cost: 5, intangible: 8, scale: 4, counter: 6 });

  const compoundScore = MOATS.reduce((s, m) => s + strengths[m.id] * durabilities[m.id], 0);
  const maxScore = MOATS.length * 100; // 6 × 10 × 10
  const scoreLabel = compoundScore < 200 ? (lang === "zh" ? "弱" : "Weak") : compoundScore < 400 ? (lang === "zh" ? "中等" : "Moderate") : (lang === "zh" ? "强" : "Strong");
  const scoreColor = compoundScore < 200 ? "var(--bad)" : compoundScore < 400 ? "var(--warn)" : "var(--good)";

  // Radar chart computation
  const cx = 150, cy = 150, r = 110;
  const radarPoints = MOATS.map((m, i) => {
    const angle = (i / MOATS.length) * Math.PI * 2 - Math.PI / 2;
    const val = (strengths[m.id] / 10 + durabilities[m.id] / 10) / 2;
    return {
      x: cx + r * val * Math.cos(angle),
      y: cy + r * val * Math.sin(angle),
      lx: cx + (r + 20) * Math.cos(angle),
      ly: cy + (r + 20) * Math.sin(angle),
    };
  });
  const polygon = radarPoints.map(p => `${p.x},${p.y}`).join(" ");

  // Grid rings
  const rings = [0.25, 0.5, 0.75, 1.0];

  return (
    <div className="space-y-6">
      {/* Score banner */}
      <div className="card p-5 flex items-center justify-between gap-6 flex-wrap" style={{ borderColor: scoreColor + "60" }}>
        <div>
          <div className="k mb-1">{lang === "zh" ? "综合护城河评分" : "Compound Moat Score"}</div>
          <div className="text-[32px] font-medium" style={{ color: scoreColor }}>{compoundScore}</div>
          <div className="text-[12px] font-mono uppercase tracking-[0.16em] mt-1" style={{ color: scoreColor }}>{scoreLabel}</div>
        </div>
        <div className="text-[13px] text-[var(--ink-soft)] max-w-[480px] leading-relaxed">
          {lang === "zh"
            ? `评分 = Σ (强度 × 持久性)，满分 ${maxScore}。低于200为弱护城河，200–400为中等，400以上为强护城河。`
            : `Score = Σ (strength × durability), max ${maxScore}. Below 200 = weak moat, 200–400 = moderate, above 400 = strong.`}
        </div>
        <div className="w-full h-2 bg-[var(--bg)] rounded-full overflow-hidden">
          <div className="h-full rounded-full transition-all" style={{ width: `${(compoundScore / maxScore) * 100}%`, background: scoreColor }} />
        </div>
      </div>

      <div className="grid lg:grid-cols-2 gap-6">
        {/* Radar chart */}
        <div className="card p-4">
          <div className="k mb-3">{lang === "zh" ? "护城河雷达图（强度+持久性均值）" : "Moat Radar (avg of strength + durability)"}</div>
          <svg viewBox="0 0 300 300" className="w-full max-w-[300px] mx-auto">
            {/* Grid rings */}
            {rings.map(ring => (
              <polygon key={ring}
                points={MOATS.map((_, i) => {
                  const angle = (i / MOATS.length) * Math.PI * 2 - Math.PI / 2;
                  return `${cx + r * ring * Math.cos(angle)},${cy + r * ring * Math.sin(angle)}`;
                }).join(" ")}
                fill="none" stroke="var(--line)" strokeWidth={0.5} />
            ))}

            {/* Spokes */}
            {MOATS.map((_, i) => {
              const angle = (i / MOATS.length) * Math.PI * 2 - Math.PI / 2;
              return <line key={i} x1={cx} y1={cy} x2={cx + r * Math.cos(angle)} y2={cy + r * Math.sin(angle)} stroke="var(--line)" strokeWidth={0.5} />;
            })}

            {/* Data polygon */}
            <polygon points={polygon} fill="rgba(240,192,64,0.15)" stroke="var(--accent)" strokeWidth={1.5} />

            {/* Labels */}
            {MOATS.map((m, i) => {
              const { lx, ly } = radarPoints[i];
              return (
                <text key={m.id} x={lx} y={ly}
                  textAnchor={lx < cx - 5 ? "end" : lx > cx + 5 ? "start" : "middle"}
                  dominantBaseline="middle"
                  fontSize={8} fill={m.color} fontFamily="var(--font-mono)">
                  {B(m.name).split(" ")[0]}
                </text>
              );
            })}

            {/* Center */}
            <circle cx={cx} cy={cy} r={3} fill="var(--accent)" />
          </svg>
        </div>

        {/* Sliders */}
        <div className="space-y-4">
          <div className="k">{lang === "zh" ? "调整各护城河" : "Tune Each Moat"}</div>
          {MOATS.map(m => (
            <div key={m.id} className="card p-4" style={{ borderLeftColor: m.color, borderLeftWidth: 3 }}>
              <div className="flex items-start justify-between gap-4 mb-3">
                <div>
                  <div className="font-mono text-[12px] uppercase tracking-[0.14em]" style={{ color: m.color }}>{B(m.name)}</div>
                  <p className="text-[11px] text-[var(--ink-dim)] mt-1 leading-relaxed">{B(m.desc)}</p>
                </div>
                <div className="text-right shrink-0">
                  <div className="font-mono text-[14px]" style={{ color: m.color }}>
                    {strengths[m.id] * durabilities[m.id]}
                  </div>
                  <div className="text-[9px] font-mono text-[var(--ink-dim)]">
                    {lang === "zh" ? "分值" : "score"}
                  </div>
                </div>
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <div className="flex justify-between text-[11px] font-mono text-[var(--ink-dim)] mb-1">
                    <span>{lang === "zh" ? "强度" : "Strength"}</span>
                    <span style={{ color: m.color }}>{strengths[m.id]}/10</span>
                  </div>
                  <input type="range" min={0} max={10} value={strengths[m.id]}
                    onChange={e => setStrengths(prev => ({ ...prev, [m.id]: Number(e.target.value) }))}
                    style={{ accentColor: m.color }}
                  />
                </div>
                <div>
                  <div className="flex justify-between text-[11px] font-mono text-[var(--ink-dim)] mb-1">
                    <span>{lang === "zh" ? "持久性" : "Durability"}</span>
                    <span style={{ color: m.color }}>{durabilities[m.id]}/10</span>
                  </div>
                  <input type="range" min={0} max={10} value={durabilities[m.id]}
                    onChange={e => setDurabilities(prev => ({ ...prev, [m.id]: Number(e.target.value) }))}
                    style={{ accentColor: m.color }}
                  />
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
