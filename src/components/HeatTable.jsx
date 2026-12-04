import { useState } from "react";
import { PAYSLIPS } from "../data/payslips.js";
import { fmt, sumPension } from "../lib/format.js";

// עמודות הטבלה: כל רכיב בגוון התפקיד שלו. העוצמה = מיקום הערך בין המינימום למקסימום של העמודה.
export const COLS = [
  { key: "base", label: "שכר יסוד בפועל", hex: "#6B6A66", get: (p) => p.received.base + (p.received.hoursCut || 0) },
  { key: "gross", label: "ברוטו", hex: "#378ADD", get: (p) => p.calculated.gross },
  { key: "tax", label: "מס הכנסה", hex: "#A32D2D", get: (p) => p.deducted.mandatory.tax },
  { key: "bl", label: "ביטוח לאומי", hex: "#D85A30", get: (p) => p.deducted.mandatory.bituahLeumi },
  { key: "bb", label: "ביטוח בריאות", hex: "#BA7517", get: (p) => p.deducted.mandatory.bituahBriut },
  { key: "pension", label: "הפרשות עובדת", hex: "#534AB7", get: sumPension },
  { key: "net", label: "נטו לבנק", hex: "#1D9E75", get: (p) => p.net },
];

const heat = (hex, t) => `color-mix(in srgb, ${hex} ${Math.round(6 + t * 40)}%, #fff)`;

// טבלת חום: מיון בחיצים בראש כל עמודה, לחיצה על שם חודש או רכיב פותחת גרף.
export default function HeatTable({ selection, onSelect }) {
  const [sort, setSort] = useState({ key: null, dir: 1 });
  const rows = PAYSLIPS.map((p, i) => ({ p, i, vals: Object.fromEntries(COLS.map((c) => [c.key, c.get(p)])) }));
  const range = Object.fromEntries(COLS.map((c) => {
    const vs = rows.map((r) => r.vals[c.key]);
    return [c.key, [Math.min(...vs), Math.max(...vs)]];
  }));
  const sorted = sort.key ? [...rows].sort((a, b) => (a.vals[sort.key] - b.vals[sort.key]) * sort.dir) : rows;
  const arrow = (key, dir) => (
    <button className={`sort-btn${sort.key === key && sort.dir === dir ? " is-on" : ""}`}
      aria-label={`מיון ${dir === 1 ? "עולה" : "יורד"}`} aria-pressed={sort.key === key && sort.dir === dir}
      onClick={() => setSort(sort.key === key && sort.dir === dir ? { key: null, dir: 1 } : { key, dir })}>
      {dir === 1 ? "↑" : "↓"}
    </button>
  );

  return (
    <div className="card heat-wrap">
      <table className="heat">
        <thead>
          <tr>
            <th className="heat-corner">
              <button className={`sort-btn wide${sort.key ? "" : " is-on"}`} onClick={() => setSort({ key: null, dir: 1 })}>לפי חודש</button>
            </th>
            {COLS.map((c) => {
              const on = selection.type === "col" && selection.key === c.key;
              return (
                <th key={c.key}>
                  <button className={`heat-head${on ? " is-on" : ""}`} aria-pressed={on} onClick={() => onSelect({ type: "col", key: c.key })}>
                    <span className="swatch" style={{ background: c.hex }} />{c.label}
                  </button>
                  <div className="sort-pair">{arrow(c.key, 1)}{arrow(c.key, -1)}</div>
                </th>
              );
            })}
          </tr>
        </thead>
        <tbody>
          {sorted.map(({ p, i, vals }) => {
            const on = selection.type === "row" && selection.idx === i;
            return (
              <tr key={p.month} className={on ? "is-on" : ""}>
                <th scope="row">
                  <button className={`heat-month${on ? " is-on" : ""}`} aria-pressed={on} onClick={() => onSelect({ type: "row", idx: i })}>{p.month}</button>
                </th>
                {COLS.map((c) => {
                  const [lo, hi] = range[c.key];
                  const t = hi === lo ? 0 : (vals[c.key] - lo) / (hi - lo);
                  const extreme = vals[c.key] === lo || vals[c.key] === hi;
                  return (
                    <td key={c.key} className="num" title={`${c.label}, ${p.month}: ${fmt(vals[c.key])}`}
                      style={{ background: heat(c.hex, t), fontWeight: extreme ? 700 : 500 }}>
                      {fmt(vals[c.key])}
                    </td>
                  );
                })}
              </tr>
            );
          })}
        </tbody>
      </table>
      <div className="heat-legend">
        <span>נמוך בעמודה</span>
        <span className="heat-scale" />
        <span>גבוה בעמודה</span>
        <span style={{ marginInlineStart: "auto" }}>לחיצה על חודש או על רכיב פותחת גרף. החיצים ממיינים.</span>
      </div>
    </div>
  );
}
