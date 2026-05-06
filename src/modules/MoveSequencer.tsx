"use client";
import { useState } from "react";
import { useLang } from "@/i18n/LangProvider";

type MoveType = {
  id: string;
  name: { en: string; zh: string };
  desc: { en: string; zh: string };
  cost: number;
  infoRevealed: number;
  positionGain: number;
  reactionProb: number;
  color: string;
  icon: string;
};

const MOVE_TYPES: MoveType[] = [
  {
    id: "probe",
    name: { en: "Probe", zh: "探测" },
    desc: { en: "Low-cost information gathering. Test assumptions without committing resources.", zh: "低成本信息收集。在不承诺资源的情况下测试假设。" },
    cost: 5,
    infoRevealed: 25,
    positionGain: 5,
    reactionProb: 10,
    color: "var(--good)",
    icon: "◎",
  },
  {
    id: "commit",
    name: { en: "Commit", zh: "承诺" },
    desc: { en: "High-cost, high-signal. Signals intent to all players, raises the stakes.", zh: "高成本、高信号。向所有参与者发出意图信号，提高赌注。" },
    cost: 30,
    infoRevealed: 5,
    positionGain: 25,
    reactionProb: 70,
    color: "var(--bad)",
    icon: "⬛",
  },
  {
    id: "feint",
    name: { en: "Feint", zh: "佯攻" },
    desc: { en: "Misleading signal. Draws opponent response away from true intent.", zh: "误导性信号。将对手反应引向远离真实意图的方向。" },
    cost: 15,
    infoRevealed: -10,
    positionGain: 10,
    reactionProb: 40,
    color: "var(--tail)",
    icon: "⤷",
  },
  {
    id: "consolidate",
    name: { en: "Consolidate", zh: "巩固" },
    desc: { en: "Defend current position. Reduce opponent's ability to attack.", zh: "防守当前阵地。降低对手攻击能力。" },
    cost: 20,
    infoRevealed: 0,
    positionGain: 15,
    reactionProb: 25,
    color: "var(--warn)",
    icon: "⬡",
  },
  {
    id: "exploit",
    name: { en: "Exploit", zh: "收割" },
    desc: { en: "High-cost, captures value from prior positioning. Requires prior probe or commit.", zh: "高成本，从之前的定位中获取价值。需要先前的探测或承诺。" },
    cost: 40,
    infoRevealed: 10,
    positionGain: 40,
    reactionProb: 60,
    color: "var(--accent)",
    icon: "◆",
  },
];

const MAX_MOVES = 6;

export function MoveSequencer() {
  const { lang, B } = useLang();
  const [sequence, setSequence] = useState<string[]>(["probe", "consolidate", "exploit"]);

  function addMove(id: string) {
    if (sequence.length >= MAX_MOVES) return;
    setSequence(prev => [...prev, id]);
  }

  function removeMove(idx: number) {
    setSequence(prev => prev.filter((_, i) => i !== idx));
  }

  const getMoveType = (id: string) => MOVE_TYPES.find(m => m.id === id)!;

  // Cumulative stats
  const cumulatives = sequence.map((_, idx) => {
    const moves = sequence.slice(0, idx + 1);
    return {
      resource: moves.reduce((s, id) => s + getMoveType(id).cost, 0),
      info: moves.reduce((s, id) => s + getMoveType(id).infoRevealed, 0),
      position: moves.reduce((s, id) => s + getMoveType(id).positionGain, 0),
      reaction: Math.min(100, Math.round(moves.reduce((s, id) => s + getMoveType(id).reactionProb, 0) / moves.length)),
    };
  });

  const final = cumulatives[cumulatives.length - 1] ?? { resource: 0, info: 0, position: 0, reaction: 0 };

  return (
    <div className="space-y-6">
      {/* Move palette */}
      <div>
        <div className="k mb-3">{lang === "zh" ? "选择行动（最多6步）" : "Add moves (max 6)"}</div>
        <div className="flex flex-wrap gap-2">
          {MOVE_TYPES.map(m => (
            <button key={m.id}
              onClick={() => addMove(m.id)}
              disabled={sequence.length >= MAX_MOVES}
              className="btn !py-2 !px-4 flex items-center gap-2 disabled:opacity-40 disabled:cursor-not-allowed"
              style={{ borderColor: m.color + "60", color: m.color }}>
              <span>{m.icon}</span>
              <span className="font-mono text-[11px] uppercase tracking-[0.14em]">{B(m.name)}</span>
              <span className="font-mono text-[10px] text-[var(--ink-dim)]">c:{m.cost}</span>
            </button>
          ))}
        </div>
      </div>

      {/* Sequence timeline */}
      <div className="card p-5">
        <div className="k mb-4">{lang === "zh" ? "行动序列" : "Sequence"}</div>
        {sequence.length === 0 ? (
          <div className="py-8 text-center text-[13px] text-[var(--ink-dim)]">
            {lang === "zh" ? "从上方添加行动" : "Add moves from above"}
          </div>
        ) : (
          <div className="flex items-start gap-0 overflow-x-auto pb-2">
            {sequence.map((id, idx) => {
              const m = getMoveType(id);
              const cum = cumulatives[idx];
              return (
                <div key={idx} className="flex items-start flex-shrink-0">
                  <div className="flex flex-col items-center">
                    <button
                      className="w-16 h-16 border flex flex-col items-center justify-center gap-1 transition-all hover:opacity-70 relative"
                      style={{ borderColor: m.color + "80", background: m.color + "12" }}
                      onClick={() => removeMove(idx)}
                      title={lang === "zh" ? "点击移除" : "Click to remove"}>
                      <span className="text-[18px]" style={{ color: m.color }}>{m.icon}</span>
                      <span className="font-mono text-[8px] uppercase tracking-[0.12em]" style={{ color: m.color }}>
                        {B(m.name).split(" ")[0]}
                      </span>
                      <span className="absolute top-0.5 right-1 text-[9px] font-mono text-[var(--ink-dim)]">{idx + 1}</span>
                    </button>
                    <div className="mt-1 text-[9px] font-mono text-[var(--ink-dim)] text-center">
                      <div>{lang === "zh" ? "资源" : "Res"}: {cum.resource}</div>
                      <div>{lang === "zh" ? "位置" : "Pos"}: {cum.position}</div>
                    </div>
                  </div>
                  {idx < sequence.length - 1 && (
                    <div className="flex items-center h-16 px-1">
                      <div className="w-4 h-px bg-[var(--line)]" />
                      <span className="text-[var(--line)] text-[10px]">▶</span>
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        )}
      </div>

      {/* Stats */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        {[
          { label: { en: "Resource Used", zh: "资源消耗" }, val: final.resource, max: 100, color: "var(--bad)", unit: "%" },
          { label: { en: "Info Revealed", zh: "信息暴露" }, val: Math.max(0, final.info), max: 100, color: "var(--warn)", unit: "%" },
          { label: { en: "Position Strength", zh: "阵地强度" }, val: final.position, max: 200, color: "var(--good)", unit: "pts" },
          { label: { en: "Reaction Probability", zh: "对手反应概率" }, val: final.reaction, max: 100, color: "var(--tail)", unit: "%" },
        ].map((stat, i) => (
          <div key={i} className="card p-4">
            <div className="text-[10px] font-mono uppercase tracking-[0.14em] text-[var(--ink-dim)] mb-2">{B(stat.label)}</div>
            <div className="text-[24px] font-medium" style={{ color: stat.color }}>{stat.val}<span className="text-[14px] text-[var(--ink-dim)]">{stat.unit}</span></div>
            <div className="mt-2 h-1.5 bg-[var(--bg)] rounded-full overflow-hidden">
              <div className="h-full rounded-full" style={{ width: `${Math.min(100, (stat.val / stat.max) * 100)}%`, background: stat.color }} />
            </div>
          </div>
        ))}
      </div>

      {/* SVG timeline visualization */}
      {sequence.length > 0 && (
        <div className="card p-5">
          <div className="k mb-4">{lang === "zh" ? "累计资源消耗与阵地强度" : "Cumulative Resource & Position over Sequence"}</div>
          <svg viewBox="0 0 500 140" className="w-full">
            <defs>
              <linearGradient id="posGrad" x1="0" x2="0" y1="0" y2="1">
                <stop offset="0%" stopColor="var(--good)" stopOpacity={0.4} />
                <stop offset="100%" stopColor="var(--good)" stopOpacity={0} />
              </linearGradient>
            </defs>
            {/* Axes */}
            <line x1={40} y1={10} x2={40} y2={110} stroke="var(--line)" strokeWidth={1} />
            <line x1={40} y1={110} x2={480} y2={110} stroke="var(--line)" strokeWidth={1} />
            <text x={35} y={115} textAnchor="end" fontSize={8} fill="var(--ink-dim)">0</text>
            <text x={35} y={15} textAnchor="end" fontSize={8} fill="var(--ink-dim)">max</text>

            {/* Resource line (red) */}
            {cumulatives.map((c, i) => {
              if (i === 0) return null;
              const prev = cumulatives[i - 1];
              const x1 = 40 + (i / (sequence.length)) * 440;
              const x2 = 40 + ((i + 1) / (sequence.length)) * 440;
              const y1 = 110 - (prev.resource / 200) * 100;
              const y2 = 110 - (c.resource / 200) * 100;
              return <line key={`res${i}`} x1={40 + (i) / sequence.length * 440} y1={110 - (cumulatives[i-1].resource / 200) * 100} x2={40 + (i+1)/sequence.length*440} y2={110 - (c.resource/200)*100} stroke="var(--bad)" strokeWidth={1.5} />;
            })}
            {/* Position line (green) */}
            {cumulatives.map((c, i) => {
              if (i === 0) return null;
              const prev = cumulatives[i - 1];
              return <line key={`pos${i}`} x1={40 + i/sequence.length*440} y1={110-(prev.position/200)*100} x2={40+(i+1)/sequence.length*440} y2={110-(c.position/200)*100} stroke="var(--good)" strokeWidth={1.5} />;
            })}
            {/* Points */}
            {cumulatives.map((c, i) => {
              const x = 40 + (i + 1) / sequence.length * 440;
              const m = getMoveType(sequence[i]);
              return (
                <g key={i}>
                  <circle cx={x} cy={110 - (c.resource / 200) * 100} r={3} fill="var(--bad)" />
                  <circle cx={x} cy={110 - (c.position / 200) * 100} r={3} fill="var(--good)" />
                  <text x={x} y={128} textAnchor="middle" fontSize={8} fill={m.color}>{m.icon}</text>
                </g>
              );
            })}
            {/* Legend */}
            <circle cx={50} cy={130} r={3} fill="var(--bad)" />
            <text x={56} y={133} fontSize={8} fill="var(--bad)">{lang === "zh" ? "资源" : "Resource"}</text>
            <circle cx={130} cy={130} r={3} fill="var(--good)" />
            <text x={136} y={133} fontSize={8} fill="var(--good)">{lang === "zh" ? "阵地" : "Position"}</text>
          </svg>
        </div>
      )}

      {/* Move descriptions */}
      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-3">
        {MOVE_TYPES.map(m => (
          <div key={m.id} className="card p-4" style={{ borderLeftColor: m.color, borderLeftWidth: 2 }}>
            <div className="flex items-center gap-2 mb-2">
              <span style={{ color: m.color }}>{m.icon}</span>
              <span className="font-mono text-[11px] uppercase tracking-[0.14em]" style={{ color: m.color }}>{B(m.name)}</span>
            </div>
            <p className="text-[12px] text-[var(--ink-dim)] leading-relaxed mb-2">{B(m.desc)}</p>
            <div className="grid grid-cols-2 gap-1 text-[10px] font-mono">
              <span className="text-[var(--ink-dim)]">{lang === "zh" ? "成本" : "Cost"}: <span style={{ color: m.color }}>{m.cost}</span></span>
              <span className="text-[var(--ink-dim)]">{lang === "zh" ? "位置" : "Pos"}: <span style={{ color: m.color }}>+{m.positionGain}</span></span>
              <span className="text-[var(--ink-dim)]">{lang === "zh" ? "信息" : "Info"}: <span style={{ color: m.color }}>{m.infoRevealed > 0 ? "+" : ""}{m.infoRevealed}</span></span>
              <span className="text-[var(--ink-dim)]">{lang === "zh" ? "反应" : "React"}: <span style={{ color: m.color }}>{m.reactionProb}%</span></span>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
