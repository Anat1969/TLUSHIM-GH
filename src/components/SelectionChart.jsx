import { useState } from "react";
import { PAYSLIPS } from "../data/payslips.js";
import { fmt } from "../lib/format.js";
import { COLS } from "./HeatTable.jsx";
import Rich from "./Rich.jsx";

const avg = (vs) => vs.reduce((s, v) => s + v, 0) / vs.length;
const signed = (n) => `${n > 0 ? "+" : n < 0 ? "−" : ""}${fmt(Math.abs(n))}`;

// גרף לפי בחירה: רכיב = עמודות לאורך החודשים, חודש = פסים לכל רכיב מול הממוצע.
export default function SelectionChart({ selection }) {
  return selection.type === "row" ? <MonthChart idx={selection.idx} /> : <ComponentChart col={COLS.find((c) => c.key === selection.key)} />;
}

function ComponentChart({ col }) {
  const [hover, setHover] = useState(null);
  const vals = PAYSLIPS.map(col.get);
  const a = avg(vals), hi = Math.max(...vals), lo = Math.min(...vals);
  const W = 760, H = 260, top = 30, bottom = 34, left = 56, n = vals.length;
  const pad = (hi - lo) * 0.15 || hi * 0.02;
  const y0 = lo - pad, y1 = hi + pad; // ציר מותאם לטווח: קו מראה תנודה, לא גודל מוחלט
  const slot = (W - left) / n;
  const y = (v) => top + (H - top - bottom) * (1 - (v - y0) / (y1 - y0));
  const x = (i) => W - slot * (i + 0.5); // ינואר מימין, כמו קריאה בעברית
  const hiIdx = vals.indexOf(hi), loIdx = vals.indexOf(lo);
  const ticks = [y0 + (y1 - y0) * 0.1, (y0 + y1) / 2, y1 - (y1 - y0) * 0.1];
  const line = vals.map((v, i) => `${i ? "L" : "M"}${x(i)},${y(v)}`).join("");
  return (
    <div className="card chart-card">
      <Rich as="p" className="chart-title">{`**${col.label}** לאורך ${n} חודשים. ממוצע **${fmt(a)}**, הגבוה ב${PAYSLIPS[hiIdx].month} (**${fmt(hi)}**), הנמוך ב${PAYSLIPS[loIdx].month} (**${fmt(lo)}**).`}</Rich>
      <div className="chart-box">
        <svg viewBox={`0 0 ${W} ${H}`} className="chart" role="img" aria-label={`${col.label} לפי חודש`} onMouseLeave={() => setHover(null)}>
          {ticks.map((t) => (
            <g key={t}>
              <line x1={left} x2={W} y1={y(t)} y2={y(t)} stroke="var(--rule-soft)" />
              <text x={left - 6} y={y(t) + 4} textAnchor="end" className="chart-tick">{fmt(t)}</text>
            </g>
          ))}
          <line x1={left} x2={W} y1={y(a)} y2={y(a)} stroke="var(--ink)" strokeDasharray="4 4" strokeWidth="1" />
          <path d={line} fill="none" stroke={col.hex} strokeWidth="2" strokeLinejoin="round" />
          {hover !== null && <line x1={x(hover)} x2={x(hover)} y1={top} y2={H - bottom} stroke="var(--ink-mute)" strokeWidth="1" />}
          {vals.map((v, i) => (
            <g key={i} onMouseEnter={() => setHover(i)}>
              <rect x={x(i) - slot / 2} y={top} width={slot} height={H - top - bottom} fill="transparent" />
              <circle cx={x(i)} cy={y(v)} r={hover === i ? 6 : 4.5} fill={col.hex} stroke="var(--sheet)" strokeWidth="2" />
              <text x={x(i)} y={H - bottom + 18} textAnchor="middle" className="chart-tick">{PAYSLIPS[i].month}</text>
              {(i === hiIdx || i === loIdx) && <text x={x(i)} y={y(v) + (i === hiIdx ? -10 : 18)} textAnchor="middle" className="chart-val">{fmt(v)}</text>}
            </g>
          ))}
        </svg>
        {hover !== null && (
          <div className="chart-tip" style={{ left: `${(x(hover) / W) * 100}%` }}>
            <b>{PAYSLIPS[hover].month}</b> <bdi className="num">{fmt(vals[hover])}</bdi>
            <div>מול הממוצע <bdi className="num">{signed(vals[hover] - a)}</bdi></div>
          </div>
        )}
      </div>
      <div className="chart-legend"><span className="dash" style={{ marginInlineStart: 0 }} />ממוצע · הציר מתחיל ליד הערך הנמוך, כדי שהתנודה תיראה</div>
    </div>
  );
}

function MonthChart({ idx }) {
  const p = PAYSLIPS[idx];
  const rows = COLS.map((c) => ({ ...c, v: c.get(p), a: avg(PAYSLIPS.map(c.get)) }));
  const max = Math.max(...rows.map((r) => Math.max(r.v, r.a)));
  const biggest = [...rows].sort((r1, r2) => Math.abs(r2.v - r2.a) / r2.a - Math.abs(r1.v - r1.a) / r1.a)[0];
  return (
    <div className="card chart-card">
      <Rich as="p" className="chart-title">{`**${p.month} ${p.year}** מול ממוצע החודשים. החריגה היחסית הגדולה: **${biggest.label}**, ${signed(biggest.v - biggest.a)} ש"ח.`}</Rich>
      <div className="mbars">
        {rows.map((r) => (
          <div key={r.key} className="mbar">
            <span className="mbar-label">{r.label}</span>
            <div className="mbar-track" title={`ממוצע ${fmt(r.a)}`}>
              <div className="mbar-fill" style={{ width: `${(r.v / max) * 100}%`, background: r.hex }} />
              <div className="mbar-avg" style={{ insetInlineStart: `${(r.a / max) * 100}%` }} />
            </div>
            <span className="num mbar-val">{fmt(r.v)}</span>
            <span className="num mbar-delta" style={{ color: Math.abs(r.v - r.a) / r.a > 0.05 ? "var(--ink)" : "var(--ink-mute)" }}>{signed(r.v - r.a)}</span>
          </div>
        ))}
      </div>
      <div className="chart-legend"><span className="tick" />קו שחור: ממוצע הרכיב בכל החודשים. העמודה האחרונה: ההפרש ממנו.</div>
    </div>
  );
}

// עמודה עם קצה עליון מעוגל 4px ובסיס ישר.
export function barPath(x, y, w, h) {
  const r = Math.min(4, w / 2, h);
  return `M${x},${y + h}V${y + r}Q${x},${y} ${x + r},${y}H${x + w - r}Q${x + w},${y} ${x + w},${y + r}V${y + h}Z`;
}
