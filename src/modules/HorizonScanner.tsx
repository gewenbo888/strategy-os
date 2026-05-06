"use client";
import { useState, useCallback } from "react";
import { useLang } from "@/i18n/LangProvider";

type Initiative = {
  id: string;
  horizon: 1 | 2 | 3;
  name: { en: string; zh: string };
  returnMult: number;
};

const INITIATIVES: Initiative[] = [
  // H1
  { id: "h1_1", horizon: 1, name: { en: "Core product optimization", zh: "核心产品优化" }, returnMult: 1.4 },
  { id: "h1_2", horizon: 1, name: { en: "Customer retention programs", zh: "客户留存计划" }, returnMult: 1.6 },
  { id: "h1_3", horizon: 1, name: { en: "Operational efficiency", zh: "运营效率提升" }, returnMult: 1.3 },
  { id: "h1_4", horizon: 1, name: { en: "Sales force expansion", zh: "销售团队扩张" }, returnMult: 1.5 },
  { id: "h1_5", horizon: 1, name: { en: "Brand refresh campaign", zh: "品牌焕新推广" }, returnMult: 1.2 },
  // H2
  { id: "h2_1", horizon: 2, name: { en: "Adjacent market entry", zh: "相邻市场进入" }, returnMult: 2.2 },
  { id: "h2_2", horizon: 2, name: { en: "Platform development", zh: "平台开发" }, returnMult: 2.8 },
  { id: "h2_3", horizon: 2, name: { en: "Strategic partnerships", zh: "战略伙伴关系" }, returnMult: 1.9 },
  { id: "h2_4", horizon: 2, name: { en: "New customer segments", zh: "新客户群体" }, returnMult: 2.4 },
  { id: "h2_5", horizon: 2, name: { en: "Technology upgrade cycle", zh: "技术升级周期" }, returnMult: 2.0 },
  // H3
  { id: "h3_1", horizon: 3, name: { en: "Emerging technology bet", zh: "新兴技术押注" }, returnMult: 5.0 },
  { id: "h3_2", horizon: 3, name: { en: "Business model innovation", zh: "商业模式创新" }, returnMult: 4.5 },
  { id: "h3_3", horizon: 3, name: { en: "New geography expansion", zh: "新地域扩张" }, returnMult: 3.8 },
  { id: "h3_4", horizon: 3, name: { en: "Ecosystem play", zh: "生态系统布局" }, returnMult: 6.0 },
  { id: "h3_5", horizon: 3, name: { en: "Foundational R&D", zh: "基础研发投入" }, returnMult: 7.0 },
];

const HORIZON_COLORS: Record<number, string> = {
  1: "var(--good)",
  2: "var(--baseline)",
  3: "var(--tail)",
};

const HORIZON_LABELS: Record<number, { en: string; zh: string; range: string }> = {
  1: { en: "Horizon 1", zh: "时间轴 1", range: "0–2 yr" },
  2: { en: "Horizon 2", zh: "时间轴 2", range: "2–5 yr" },
  3: { en: "Horizon 3", zh: "时间轴 3", range: "5+ yr" },
};

export function HorizonScanner() {
  const { lang, B } = useLang();
  const [allocs, setAllocs] = useState<Record<string, number>>(() => {
    const init: Record<string, number> = {};
    // Default: H1=50, H2=35, H3=15 (spread across 5 each)
    INITIATIVES.forEach(i => {
      init[i.id] = i.horizon === 1 ? 10 : i.horizon === 2 ? 7 : 3;
    });
    return init;
  });

  const total = Object.values(allocs).reduce((s, v) => s + v, 0);

  const updateAlloc = useCallback((id: string, val: number) => {
    setAllocs(prev => {
      const newVal = Math.max(0, Math.min(100, val));
      const others = INITIATIVES.filter(i => i.id !== id);
      const oldTotal = Object.values(prev).reduce((s, v) => s + v, 0);
      const newTotal = oldTotal - prev[id] + newVal;
      if (newTotal > 100) {
        const excess = newTotal - 100;
        const otherTotal = others.reduce((s, i) => s + prev[i.id], 0);
        if (otherTotal === 0) return prev;
        const result = { ...prev, [id]: newVal };
        let remaining = excess;
        for (const oth of others) {
          const cut = Math.min(prev[oth.id], Math.round(remaining * prev[oth.id] / otherTotal));
          result[oth.id] = Math.max(0, prev[oth.id] - cut);
          remaining -= cut;
        }
        return result;
      }
      return { ...prev, [id]: newVal };
    });
  }, []);

  const horizonTotals = [1, 2, 3].map(h => ({
    h,
    alloc: INITIATIVES.filter(i => i.horizon === h).reduce((s, i) => s + allocs[i.id], 0),
    ev: INITIATIVES.filter(i => i.horizon === h).reduce((s, i) => s + allocs[i.id] * i.returnMult, 0),
  }));

  const totalEV = horizonTotals.reduce((s, h) => s + h.ev, 0);

  const healthScore = (() => {
    const h1pct = horizonTotals[0].alloc;
    const h2pct = horizonTotals[1].alloc;
    const h3pct = horizonTotals[2].alloc;
    // Ideal: ~50/30/20
    const deviation = Math.abs(h1pct - 50) + Math.abs(h2pct - 30) + Math.abs(h3pct - 20);
    return Math.max(0, Math.min(100, Math.round(100 - deviation)));
  })();

  return (
    <div className="space-y-6">
      {/* Summary bar */}
      <div className="grid grid-cols-4 gap-4">
        {horizonTotals.map(h => (
          <div key={h.h} className="card p-4">
            <div className="text-[10px] font-mono uppercase tracking-[0.16em] mb-1" style={{ color: HORIZON_COLORS[h.h] }}>
              {lang === "zh" ? HORIZON_LABELS[h.h].zh : HORIZON_LABELS[h.h].en}
              <span className="text-[var(--ink-dim)] ml-1">({HORIZON_LABELS[h.h].range})</span>
            </div>
            <div className="text-[22px] font-medium" style={{ color: HORIZON_COLORS[h.h] }}>{h.alloc}%</div>
            <div className="text-[11px] text-[var(--ink-dim)] mt-1">
              EV: <span className="font-mono" style={{ color: HORIZON_COLORS[h.h] }}>{h.ev.toFixed(0)}</span>
            </div>
          </div>
        ))}
        <div className="card p-4">
          <div className="text-[10px] font-mono uppercase tracking-[0.16em] text-[var(--ink-dim)] mb-1">
            {lang === "zh" ? "组合健康度" : "Portfolio Health"}
          </div>
          <div className="text-[22px] font-medium" style={{ color: healthScore > 70 ? "var(--good)" : healthScore > 40 ? "var(--warn)" : "var(--bad)" }}>
            {healthScore}
          </div>
          <div className="text-[11px] text-[var(--ink-dim)] mt-1">
            {lang === "zh" ? `总EV: ${totalEV.toFixed(0)}` : `Total EV: ${totalEV.toFixed(0)}`}
          </div>
        </div>
      </div>

      {/* Bar chart */}
      <div className="card p-5">
        <div className="k mb-4">{lang === "zh" ? "时间轴回报图（分配×预期回报倍数）" : "Horizon Returns (allocation × return multiplier)"}</div>
        <svg viewBox="0 0 500 120" className="w-full">
          {horizonTotals.map((h, i) => {
            const maxEV = Math.max(...horizonTotals.map(x => x.ev), 1);
            const barH = h.ev / maxEV * 80;
            const x = 80 + i * 140;
            return (
              <g key={h.h}>
                <rect x={x} y={90 - barH} width={80} height={barH} fill={HORIZON_COLORS[h.h]} opacity={0.7} rx={2} />
                <text x={x + 40} y={108} textAnchor="middle" fontSize={9} fill="var(--ink-dim)" fontFamily="var(--font-mono)">
                  {lang === "zh" ? HORIZON_LABELS[h.h].zh : HORIZON_LABELS[h.h].en}
                </text>
                <text x={x + 40} y={90 - barH - 5} textAnchor="middle" fontSize={10} fill={HORIZON_COLORS[h.h]} fontFamily="var(--font-mono)">
                  {h.ev.toFixed(0)}
                </text>
                <text x={x + 40} y={90 - barH - 17} textAnchor="middle" fontSize={9} fill="var(--ink-dim)" fontFamily="var(--font-mono)">
                  ({h.alloc}%)
                </text>
              </g>
            );
          })}
          <line x1={60} y1={90} x2={460} y2={90} stroke="var(--line)" strokeWidth={1} />
        </svg>
      </div>

      {/* Three horizons */}
      <div className="grid lg:grid-cols-3 gap-4">
        {[1, 2, 3].map(h => {
          const items = INITIATIVES.filter(i => i.horizon === h);
          const color = HORIZON_COLORS[h];
          return (
            <div key={h} className="card p-4" style={{ borderColor: color + "40" }}>
              <div className="flex items-center justify-between mb-4">
                <div>
                  <div className="text-[11px] font-mono uppercase tracking-[0.16em]" style={{ color }}>
                    {lang === "zh" ? HORIZON_LABELS[h].zh : HORIZON_LABELS[h].en}
                  </div>
                  <div className="text-[10px] font-mono text-[var(--ink-dim)]">{HORIZON_LABELS[h].range}</div>
                </div>
                <div className="text-right">
                  <div className="text-[18px] font-medium" style={{ color }}>
                    {horizonTotals[h - 1].alloc}%
                  </div>
                  <div className="text-[9px] font-mono text-[var(--ink-dim)]">
                    {lang === "zh" ? "分配" : "allocated"}
                  </div>
                </div>
              </div>
              <div className="space-y-3">
                {items.map(item => (
                  <div key={item.id}>
                    <div className="flex items-center justify-between mb-1 text-[12px]">
                      <span className="text-[var(--ink-soft)]">{B(item.name)}</span>
                      <div className="flex items-center gap-2">
                        <span className="font-mono text-[10px] text-[var(--ink-dim)]">{allocs[item.id]}%</span>
                        <span className="font-mono text-[10px]" style={{ color }}>×{item.returnMult}</span>
                      </div>
                    </div>
                    <input type="range" min={0} max={40} value={allocs[item.id]}
                      onChange={e => updateAlloc(item.id, Number(e.target.value))}
                      style={{ accentColor: color }}
                    />
                  </div>
                ))}
              </div>
            </div>
          );
        })}
      </div>

      {/* Budget indicator */}
      <div className="card p-4">
        <div className="flex items-center justify-between mb-2">
          <span className="k">{lang === "zh" ? "总分配" : "Total Allocation"}</span>
          <span className={`font-mono text-[14px] ${total === 100 ? "text-[var(--good)]" : total > 100 ? "text-[var(--bad)]" : "text-[var(--warn)]"}`}>
            {total}% / 100%
          </span>
        </div>
        <div className="h-2 bg-[var(--bg)] rounded-full overflow-hidden">
          <div className="h-full rounded-full transition-all" style={{
            width: `${Math.min(100, total)}%`,
            background: total === 100 ? "var(--good)" : total > 100 ? "var(--bad)" : "var(--baseline)"
          }} />
        </div>
      </div>
    </div>
  );
}
