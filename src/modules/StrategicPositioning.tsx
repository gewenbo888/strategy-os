"use client";
import { useState, useRef, useCallback } from "react";
import { useLang } from "@/i18n/LangProvider";

type Position = {
  id: string;
  name: { en: string; zh: string };
  x: number; // cost←→diff: 0=cost, 100=diff
  y: number; // narrow←→broad: 0=narrow, 100=broad
  size: number; // sustainability 1-10
  advantage: { en: string; zh: string };
  vulnerability: { en: string; zh: string };
  example: { en: string; zh: string };
  color: string;
};

const POSITIONS: Position[] = [
  {
    id: "cost_leader",
    name: { en: "Cost Leader", zh: "成本领导者" },
    x: 8, y: 78,
    size: 8,
    advantage: { en: "Lowest cost in industry, price-setting power", zh: "行业最低成本，定价能力" },
    vulnerability: { en: "Margin compression, commoditization, tech disruption", zh: "利润压缩、商品化、技术颠覆" },
    example: { en: "Walmart, Foxconn, Ryanair", zh: "沃尔玛、富士康、瑞安航空" },
    color: "#5eead4",
  },
  {
    id: "differentiator",
    name: { en: "Differentiator", zh: "差异化者" },
    x: 92, y: 80,
    size: 9,
    advantage: { en: "Premium pricing, brand loyalty, switching costs", zh: "溢价定价、品牌忠诚度、转换成本" },
    vulnerability: { en: "Premium erosion, imitation, cost disadvantage", zh: "溢价侵蚀、模仿、成本劣势" },
    example: { en: "Apple, LVMH, Mercedes", zh: "苹果、LVMH、奔驰" },
    color: "#f0c040",
  },
  {
    id: "focus_cost",
    name: { en: "Focus-Cost", zh: "聚焦成本" },
    x: 12, y: 20,
    size: 6,
    advantage: { en: "Lowest cost in a narrow segment", zh: "细分市场最低成本" },
    vulnerability: { en: "Segment shrinks, broad players enter", zh: "细分市场萎缩，宽泛竞争者进入" },
    example: { en: "Spirit Airlines, Aldi (regional)", zh: "精神航空、区域奥乐齐" },
    color: "#5eead4",
  },
  {
    id: "focus_diff",
    name: { en: "Focus-Diff", zh: "聚焦差异" },
    x: 88, y: 18,
    size: 7,
    advantage: { en: "Uniqueness in a narrow segment, loyalty", zh: "细分市场独特性，忠诚度" },
    vulnerability: { en: "Niche size limits growth, imitation by specialists", zh: "利基规模限制增长，专业者模仿" },
    example: { en: "Ferrari, Rolex, specialist software", zh: "法拉利、劳力士、专业软件" },
    color: "#b693ff",
  },
  {
    id: "platform",
    name: { en: "Platform", zh: "平台" },
    x: 55, y: 92,
    size: 10,
    advantage: { en: "Network effects, multi-sided market lock-in", zh: "网络效应、多边市场锁定" },
    vulnerability: { en: "Cold start problem, disintermediation, regulation", zh: "冷启动问题、去中介化、监管" },
    example: { en: "Amazon, Alibaba, Stripe", zh: "亚马逊、阿里巴巴、Stripe" },
    color: "#f0c040",
  },
  {
    id: "network",
    name: { en: "Network", zh: "网络效应" },
    x: 60, y: 72,
    size: 9,
    advantage: { en: "Each user increases value for all others", zh: "每个用户为所有人增加价值" },
    vulnerability: { en: "Winner-take-all dynamics, substitution risk", zh: "赢家通吃动态、替代风险" },
    example: { en: "LinkedIn, WhatsApp, Visa", zh: "领英、WhatsApp、Visa" },
    color: "#ef6080",
  },
  {
    id: "niche",
    name: { en: "Niche", zh: "利基" },
    x: 50, y: 12,
    size: 5,
    advantage: { en: "Deep expertise, loyal base, premium pricing", zh: "深厚专业知识、忠诚基础、溢价定价" },
    vulnerability: { en: "Market size ceiling, dependency on single segment", zh: "市场规模上限、依赖单一细分市场" },
    example: { en: "Bloomberg Terminal, specialized CROs", zh: "Bloomberg终端、专业CRO" },
    color: "#b693ff",
  },
  {
    id: "hybrid",
    name: { en: "Hybrid", zh: "混合" },
    x: 50, y: 50,
    size: 6,
    advantage: { en: "Flexibility, multiple value propositions", zh: "灵活性、多重价值主张" },
    vulnerability: { en: "Stuck in the middle, unclear identity", zh: "夹在中间、身份不清" },
    example: { en: "Ikea, Toyota", zh: "宜家、丰田" },
    color: "#a0aab8",
  },
];

export function StrategicPositioning() {
  const { lang, B } = useLang();
  const [hovered, setHovered] = useState<string | null>(null);
  const [userPos, setUserPos] = useState({ x: 50, y: 50 });
  const [dragging, setDragging] = useState(false);
  const svgRef = useRef<SVGSVGElement>(null);

  const toSVG = useCallback((pct: { x: number; y: number }) => ({
    sx: 60 + pct.x / 100 * 380,
    sy: 20 + (100 - pct.y) / 100 * 280,
  }), []);

  const fromSVG = useCallback((sx: number, sy: number) => ({
    x: Math.max(0, Math.min(100, (sx - 60) / 380 * 100)),
    y: Math.max(0, Math.min(100, (1 - (sy - 20) / 280) * 100)),
  }), []);

  function handleMouseMove(e: React.MouseEvent<SVGSVGElement>) {
    if (!dragging || !svgRef.current) return;
    const rect = svgRef.current.getBoundingClientRect();
    const viewW = 500, viewH = 320;
    const sx = (e.clientX - rect.left) / rect.width * viewW;
    const sy = (e.clientY - rect.top) / rect.height * viewH;
    setUserPos(fromSVG(sx, sy));
  }

  const userSVG = toSVG(userPos);
  const hoveredPos = hovered ? POSITIONS.find(p => p.id === hovered) : null;

  return (
    <div className="space-y-6">
      <div className="grid lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2">
          <div className="k mb-3">{lang === "zh" ? "战略定位图 — 拖动金色点设置你的位置" : "Strategic Map — drag the gold dot to set your position"}</div>
          <div className="card p-2 overflow-hidden">
            <svg
              ref={svgRef}
              viewBox="0 0 500 320"
              className="w-full cursor-crosshair select-none"
              onMouseMove={handleMouseMove}
              onMouseUp={() => setDragging(false)}
              onMouseLeave={() => setDragging(false)}
            >
              {/* Grid */}
              <defs>
                <pattern id="grid" width="38" height="28" patternUnits="userSpaceOnUse">
                  <path d="M 38 0 L 0 0 0 28" fill="none" stroke="var(--line-soft)" strokeWidth="0.5" />
                </pattern>
              </defs>
              <rect x={60} y={20} width={380} height={280} fill="url(#grid)" rx={2} />
              <rect x={60} y={20} width={380} height={280} fill="none" stroke="var(--line)" strokeWidth={1} />

              {/* Axes */}
              <line x1={250} y1={20} x2={250} y2={300} stroke="var(--line)" strokeWidth={0.5} strokeDasharray="4 3" />
              <line x1={60} y1={160} x2={440} y2={160} stroke="var(--line)" strokeWidth={0.5} strokeDasharray="4 3" />

              {/* Axis labels */}
              <text x={65} y={15} fontSize={9} fill="var(--ink-dim)" fontFamily="var(--font-mono)">Cost Focus</text>
              <text x={370} y={15} fontSize={9} fill="var(--ink-dim)" fontFamily="var(--font-mono)">Differentiation</text>
              <text x={8} y={305} fontSize={9} fill="var(--ink-dim)" fontFamily="var(--font-mono)" transform="rotate(-90 8 305)">Narrow</text>
              <text x={8} y={150} fontSize={9} fill="var(--ink-dim)" fontFamily="var(--font-mono)" transform="rotate(-90 8 150)">Broad</text>

              {/* Quadrant labels */}
              <text x={90} y={42} fontSize={8} fill="var(--ink-dim)" fontFamily="var(--font-mono)" opacity={0.6}>Focus-Cost</text>
              <text x={340} y={42} fontSize={8} fill="var(--ink-dim)" fontFamily="var(--font-mono)" opacity={0.6}>Focus-Diff</text>
              <text x={90} y={292} fontSize={8} fill="var(--ink-dim)" fontFamily="var(--font-mono)" opacity={0.6}>Cost Leadership</text>
              <text x={330} y={292} fontSize={8} fill="var(--ink-dim)" fontFamily="var(--font-mono)" opacity={0.6}>Differentiation</text>

              {/* Position bubbles */}
              {POSITIONS.map(p => {
                const { sx, sy } = toSVG(p);
                const r = 6 + p.size * 2;
                const isHov = hovered === p.id;
                return (
                  <g key={p.id}
                    onMouseEnter={() => setHovered(p.id)}
                    onMouseLeave={() => setHovered(null)}
                    style={{ cursor: "pointer" }}>
                    <circle cx={sx} cy={sy} r={r} fill={p.color} opacity={isHov ? 0.9 : 0.35} />
                    <circle cx={sx} cy={sy} r={r} fill="none" stroke={p.color} strokeWidth={isHov ? 2 : 1} opacity={isHov ? 1 : 0.7} />
                    <text x={sx} y={sy - r - 3} textAnchor="middle" fontSize={8} fill={isHov ? p.color : "var(--ink-dim)"} fontFamily="var(--font-mono)">
                      {B(p.name)}
                    </text>
                  </g>
                );
              })}

              {/* User position */}
              <g
                onMouseDown={e => { e.preventDefault(); setDragging(true); }}
                style={{ cursor: "grab" }}>
                <circle cx={userSVG.sx} cy={userSVG.sy} r={10} fill="none" stroke="var(--accent)" strokeWidth={2} />
                <circle cx={userSVG.sx} cy={userSVG.sy} r={4} fill="var(--accent)" />
                <text x={userSVG.sx} y={userSVG.sy - 14} textAnchor="middle" fontSize={8} fill="var(--accent)" fontFamily="var(--font-mono)">
                  {lang === "zh" ? "你的位置" : "Your Position"}
                </text>
              </g>
            </svg>
          </div>
        </div>

        {/* Hover info panel */}
        <div className="space-y-4">
          <div className="k">{lang === "zh" ? "悬停查看详情" : "Hover for details"}</div>
          {hoveredPos ? (
            <div className="card p-5 fadein" style={{ borderColor: hoveredPos.color }}>
              <div className="font-mono text-[12px] uppercase tracking-[0.16em] mb-1" style={{ color: hoveredPos.color }}>
                {B(hoveredPos.name)}
              </div>
              <div className="text-[11px] font-mono text-[var(--ink-dim)] mb-4">
                {lang === "zh" ? `可持续性: ${hoveredPos.size}/10` : `Sustainability: ${hoveredPos.size}/10`}
              </div>
              <div className="space-y-3 text-[13px]">
                <div>
                  <div className="text-[10px] font-mono uppercase tracking-[0.14em] text-[var(--good)] mb-1">{lang === "zh" ? "关键优势" : "Key Advantage"}</div>
                  <p className="text-[var(--ink-soft)] leading-relaxed">{B(hoveredPos.advantage)}</p>
                </div>
                <div>
                  <div className="text-[10px] font-mono uppercase tracking-[0.14em] text-[var(--bad)] mb-1">{lang === "zh" ? "关键脆弱性" : "Key Vulnerability"}</div>
                  <p className="text-[var(--ink-soft)] leading-relaxed">{B(hoveredPos.vulnerability)}</p>
                </div>
                <div>
                  <div className="text-[10px] font-mono uppercase tracking-[0.14em] text-[var(--ink-dim)] mb-1">{lang === "zh" ? "例子" : "Examples"}</div>
                  <p className="text-[var(--ink-soft)]">{B(hoveredPos.example)}</p>
                </div>
              </div>
            </div>
          ) : (
            <div className="card p-5 border-dashed">
              <p className="text-[13px] text-[var(--ink-dim)] leading-relaxed">
                {lang === "zh" ? "悬停在任何气泡上查看战略详情、优势与脆弱性。" : "Hover over any bubble to see strategy details, advantages, and vulnerabilities."}
              </p>
            </div>
          )}

          {/* Your position readout */}
          <div className="card p-4">
            <div className="k mb-2">{lang === "zh" ? "你的当前位置" : "Your Current Position"}</div>
            <div className="space-y-2 text-[13px]">
              <div className="flex justify-between">
                <span className="text-[var(--ink-dim)]">{lang === "zh" ? "成本↔差异化" : "Cost↔Diff"}</span>
                <span className="font-mono text-[var(--accent)]">{userPos.x.toFixed(0)}/100</span>
              </div>
              <div className="flex justify-between">
                <span className="text-[var(--ink-dim)]">{lang === "zh" ? "窄↔宽" : "Narrow↔Broad"}</span>
                <span className="font-mono text-[var(--accent)]">{userPos.y.toFixed(0)}/100</span>
              </div>
              <div className="mt-2 pt-2 border-t border-[var(--line)] text-[var(--ink-soft)] text-[11px] leading-relaxed">
                {userPos.x < 30 && userPos.y > 60 && (lang === "zh" ? "成本领导战略区域" : "Cost leadership territory")}
                {userPos.x > 70 && userPos.y > 60 && (lang === "zh" ? "差异化战略区域" : "Differentiation territory")}
                {userPos.x < 30 && userPos.y < 40 && (lang === "zh" ? "聚焦成本区域" : "Focus-cost territory")}
                {userPos.x > 70 && userPos.y < 40 && (lang === "zh" ? "聚焦差异化区域" : "Focus-differentiation territory")}
                {userPos.x >= 30 && userPos.x <= 70 && (lang === "zh" ? "中间地带——明确优先方向" : "Middle ground — clarify your priority")}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
