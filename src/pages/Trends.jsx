import { PAYSLIPS, CORRELATIONS } from "../data/payslips.js";
import { fmt } from "../lib/format.js";
import { useState } from "react";
import { PageTitle, SectionTitle, Tone } from "../components/ui.jsx";
import HeatTable from "../components/HeatTable.jsx";
import SelectionChart from "../components/SelectionChart.jsx";

function MonthBars({ get, colorOf, badgeOf }) {
  const vals = PAYSLIPS.map(get);
  const max = Math.max(...vals);
  return (
    <div className="card">
      {PAYSLIPS.map((p, i) => {
        const badge = badgeOf(vals[i], vals);
        return (
          <div key={p.month} style={{ display: "grid", gridTemplateColumns: "56px minmax(0,1fr) 72px 70px", alignItems: "center", gap: 10, marginBottom: 8 }}>
            <div style={{ fontSize: 14, color: "var(--ink-soft)" }}>{p.month}</div>
            <div style={{ height: 28, background: "#F4F3F0", overflow: "hidden" }}>
              <div className="bar-grow" style={{ height: "100%", width: `${Math.round((vals[i] / max) * 100)}%`, background: colorOf(vals[i], vals), animationDelay: `${i * 80}ms` }} />
            </div>
            <div className="num" style={{ fontSize: 14, textAlign: "left" }}>{fmt(vals[i])}</div>
            <div style={{ fontSize: 11, fontWeight: 600, color: badge?.color }}>{badge?.text}</div>
          </div>
        );
      })}
    </div>
  );
}

export default function Trends() {
  const [selection, setSelection] = useState({ type: "col", key: "net" });
  return (
    <div className="page">
      <PageTitle crumbs={["מגמות"]} title="מגמות וקורלציות" subtitle={`**${PAYSLIPS.length}** חודשים: מה עולה, מה יורד, ומה הקשר.`} />

      <SectionTitle>נטו לבנק, חודש אחרי חודש</SectionTitle>
      <MonthBars get={(p) => p.net}
        colorOf={(v, vs) => (v === Math.max(...vs) ? "var(--bank)" : v === Math.min(...vs) ? "var(--rust)" : "#5DCAA5")}
        badgeOf={(v, vs) => (v === Math.max(...vs) ? { text: "גבוה", color: "var(--bank)" } : v === Math.min(...vs) ? { text: "נמוך", color: "var(--rust)" } : null)} />

      <SectionTitle>מס הכנסה: תנודות</SectionTitle>
      <MonthBars get={(p) => p.deducted.mandatory.tax}
        colorOf={(v) => (v < 5500 ? "var(--bank)" : "var(--sky)")}
        badgeOf={(v) => (v < 5500 ? { text: "ריקלקולציה", color: "var(--bank)" } : null)} />
      <div style={{ marginTop: 10 }}>
        <Tone tone="insight">{"באפריל המס ירד ב-**1,681** ש\"ח, והנטו קפץ ל-**17,386**. ביוני המס עלה ל-**8,157**, ==בגלל דמי ההבראה ולא בגלל חיוב חוזר.== מאוגוסט המס שוב סביב **6,000**."}</Tone>
      </div>

      <SectionTitle>קורלציות</SectionTitle>
      <div className="grid-2">
        {CORRELATIONS.map((c) => <Tone key={c.title} tone={c.tone} title={c.title}>{c.body}</Tone>)}
      </div>

      <SectionTitle>טבלת חום: כל הרכיבים, כל החודשים</SectionTitle>
      <HeatTable selection={selection} onSelect={setSelection} />
      <SelectionChart selection={selection} />
    </div>
  );
}
