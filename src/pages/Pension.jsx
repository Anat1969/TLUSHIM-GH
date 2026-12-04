import { useEffect, useState } from "react";
import { PAYSLIPS } from "../data/payslips.js";
import { fmt } from "../lib/format.js";
import { AGE_NOW, DEFAULTS, DEPOSIT, DEPOSIT_TOTAL, HORIZON, KEREN, LEGAL_AGE, MONTHS_SO_FAR, dateAt, deferred, kerenAt, netAt, project, TAX } from "../lib/pension.js";
import { barPath } from "../components/SelectionChart.jsx";
import Rich from "../components/Rich.jsx";
import { KPI, PageTitle, SectionTitle, Tone } from "../components/ui.jsx";

const KEY = "tlush-pension";
const AGES = [60, 61, 62, 63, 64, LEGAL_AGE, 66, 67];
const ageLabel = (a) => (a === LEGAL_AGE ? "64.75" : String(a));
const last = PAYSLIPS[PAYSLIPS.length - 1];

// נקודות יציאה: עובדות מהתלוש ומהחוק, ממוינות לפי גיל.
const EXITS = [
  { age: AGE_NOW, title: "היום", body: `גיל ${AGE_NOW.toFixed(1)}. ${MONTHS_SO_FAR} חודשי הפקדה בעירייה.` },
  { age: 60, title: "קרן השתלמות נזילה, פרישה מוקדמת אפשרית", body: "**6** שנות ותק בקרן: משיכה פטורה ממס. מגיל **60** קרן הפנסיה מאפשרת קצבה מוקדמת, במקדם גבוה יותר." },
  { age: LEGAL_AGE, title: "גיל פרישה חוקי", body: "**64** ו-**9** חודשים לילידת **1969**. קצבת זקנה מביטוח לאומי, עם מבחן הכנסות עד **70**. חלק מהקצבה פטור ממס (פטור מקובע)." },
  { age: 67, title: "גיל פרישת חובה", body: "המעסיק רשאי לסיים העסקה. אחרי **67** ההפקדה נמשכת רק בהסכמה." },
  { age: 70, title: "קצבת זקנה בלי מבחן הכנסות", body: "מגיל **70** קצבת הזקנה משולמת גם אם ממשיכים לעבוד." },
];

function useStored() {
  const [s, setS] = useState(() => {
    try { return { ...DEFAULTS, ...JSON.parse(localStorage.getItem(KEY) || "{}") }; } catch { return DEFAULTS; }
  });
  useEffect(() => { localStorage.setItem(KEY, JSON.stringify(s)); }, [s]);
  return [s, (patch) => setS((x) => ({ ...x, ...patch }))];
}

export default function Pension() {
  const [s, set] = useStored();
  const rows = AGES.map((a) => ({ age: a, ...netAt(s, a) }));
  const sel = netAt(s, s.age);
  const legal = project(s, LEGAL_AGE);
  const a67 = netAt(s, 67);
  const a60 = netAt(s, 60);
  const net = last.net;
  const perYear = (a67.total - a60.total) / 7;
  // מחיר שנה מוקדמת: שכר נטו של שנה, ועוד הירידה בקצבה לכל השנים עד האופק.
  const earlier = netAt(s, s.age - 1);
  const yearCost = 12 * net + (sel.total - earlier.total) * 12 * (HORIZON - s.age);
  // דחיית משיכה בשנה: מפסידים 12 קצבאות, מרוויחים תוספת חודשית. נקודת האיזון בחודשים.
  const later = deferred(s, s.age, 1);
  const deferGain = later.pension - sel.pension;
  const breakEven = deferGain > 0 ? s.age + 1 + (12 * sel.pension) / deferGain / 12 : null;
  const keren60 = kerenAt(60, s.returnPct);
  const gapMonths = Math.max(0, (LEGAL_AGE - s.age) * 12);

  return (
    <div className="page">
      <PageTitle crumbs={["פנסיה"]} title="מתי לפרוש?" subtitle="גיל, זמן וקצבה, **נטו מול נטו**: אחרי מס, ועם קצבת הזקנה. שנו את ההנחות וראו מה זז." />

      <div className="tone tone-insight rise" style={{ marginBottom: 20 }}>
        <Rich as="p">{`==בפרישה ב-${ageLabel(s.age)} ההכנסה נטו היא כ-${fmt(sel.total)} ש"ח בחודש, ${Math.round((sel.total / net) * 100)}% מהנטו של היום.== כל שנת עבודה נוספת בין 60 ל-67 מוסיפה כ-**${fmt(perYear)}** ש"ח נטו בחודש. שנה מוקדמת עולה כ-**${fmt(yearCost)}** ש"ח עד גיל ${HORIZON}.`}</Rich>
      </div>

      <SectionTitle>הסימולטור</SectionTitle>
      <div className="card pension-controls">
        <label className="ctl">
          <span>גיל פרישה <b className="num">{ageLabel(s.age)}</b> <span className="ctl-sub">({dateAt(s.age)})</span></span>
          <input type="range" min="60" max="67" step="0.25" value={s.age} onChange={(e) => set({ age: Number(e.target.value) })} aria-label="גיל פרישה" />
        </label>
        <label className="ctl">
          <span>יתרה צבורה היום בכל קופות הפנסיה</span>
          <input type="number" min="0" step="1000" value={s.balance} onChange={(e) => set({ balance: Number(e.target.value) || 0 })} />
          <span className="ctl-sub">ברירת המחדל היא רק ההפקדות בעירייה. את היתרה האמיתית מוצאים בדוח השנתי של מבטחים ומנורה.</span>
        </label>
        <label className="ctl">
          <span>תשואה ריאלית בשנה <b className="num">{s.returnPct}%</b></span>
          <input type="range" min="0" max="6" step="0.5" value={s.returnPct} onChange={(e) => set({ returnPct: Number(e.target.value) })} aria-label="תשואה ריאלית" />
        </label>
        <label className="ctl">
          <span>מקדם המרה בגיל 64.75 <b className="num">{s.coef}</b></span>
          <input type="range" min="180" max="240" step="5" value={s.coef} onChange={(e) => set({ coef: Number(e.target.value) })} aria-label="מקדם המרה" />
        </label>
        <label className="ctl">
          <span>קצבת זקנה מביטוח לאומי, ברוטו</span>
          <input type="number" min="0" step="50" value={s.oldAge} onChange={(e) => set({ oldAge: Number(e.target.value) || 0 })} />
          <span className="ctl-sub">1,838 ש"ח ליחידה ב-2026, ועוד 2% לכל שנת ביטוח מעבר ל-10, עד 50%.</span>
        </label>
        <button className="press chip" onClick={() => set(DEFAULTS)}>איפוס להנחות</button>
      </div>

      <div className="grid-kpi" style={{ margin: "14px 0 6px" }}>
        <KPI label="צבירה בפרישה" value={fmt(sel.fv)} sub={`עוד ${sel.months} חודשי הפקדה`} color="var(--employer)" />
        <KPI label="קצבת פנסיה נטו" value={fmt(sel.pensionNetLater)} sub={`ברוטו ${fmt(sel.pension)}, מקדם ${sel.coef.toFixed(0)}`} color="var(--employer)" />
        <KPI label="סה״כ נטו מ-64.75" value={fmt(sel.total)} sub={`${Math.round((sel.total / net) * 100)}% מהנטו היום (${fmt(net)})`} color="var(--bank)" />
        <KPI label="קרן השתלמות בגיל 60" value={fmt(keren60)} sub="פטורה ממס, הערכה" color="var(--ochre)" />
      </div>

      <SectionTitle>הכנסה חודשית נטו לפי גיל פרישה</SectionTitle>
      <PensionBars rows={rows} selected={s.age} net={net} onPick={(age) => set({ age })} />

      <SectionTitle>נקודות יציאה</SectionTitle>
      <Timeline selected={s.age} />

      <SectionTitle>טבלת כדאיות</SectionTitle>
      <div className="card" style={{ padding: 0, overflowX: "auto" }}>
        <table className="ptable">
          <thead><tr><th>גיל</th><th>תאריך</th><th>צבירה</th><th>קצבה ברוטו</th><th>מס</th><th>פנסיה נטו</th><th>זקנה נטו</th><th>סה"כ נטו</th><th>מהנטו היום</th></tr></thead>
          <tbody>
            {rows.map((r) => (
              <tr key={r.age} className={r.age === s.age ? "is-on" : ""} onClick={() => set({ age: r.age })}>
                <td className="num">{ageLabel(r.age)}</td>
                <td className="num">{dateAt(r.age)}</td>
                <td className="num">{fmt(r.fv)}</td>
                <td className="num">{fmt(r.pension)}</td>
                <td className="num">{fmt(r.pension - r.pensionNetLater)}</td>
                <td className="num">{fmt(r.pensionNetLater)}</td>
                <td className="num">{fmt(r.oldAge)}</td>
                <td className="num" style={{ fontWeight: 700 }}>{fmt(r.total)}</td>
                <td className="num">{Math.round((r.total / net) * 100)}%</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <SectionTitle>תובנות מהנתונים שלך</SectionTitle>
      <div className="grid-2">
        <Tone tone="problem" title="הפער עד ביטוח לאומי">{s.age < LEGAL_AGE
          ? `פרישה ב-${ageLabel(s.age)} משאירה **${Math.round(gapMonths)}** חודשים בלי קצבת זקנה ובלי הפטור ממס. בתקופה הזו הנטו הוא **${fmt(sel.pensionNet)}** ש"ח בלבד. ==קרן ההשתלמות (כ-${fmt(keren60)}) מכסה כ-${Math.round(keren60 / net)} חודשי נטו==, והיא הגשר הטבעי.`
          : `פרישה בגיל החוקי או אחריו: **אין פער**. קצבת הזקנה מתחילה יחד עם הפנסיה${s.age > LEGAL_AGE ? `, עם תוספת דחייה של **${Math.round((s.age - LEGAL_AGE) * 5)}%**` : ""}.`}</Tone>
        <Tone tone="solution" title="דחיית משיכה">{breakEven
          ? `דחיית הקצבה בשנה מוסיפה **${fmt(deferGain)}** ש"ח בחודש. ==ההפסד של 12 קצבאות חוזר בגיל ${breakEven.toFixed(1)}.== מי שמצפה לחיות אחרי הגיל הזה, מרוויחה מהדחייה.`
          : "אין תוספת מדחייה בהנחות האלה."}</Tone>
        <Tone tone="insight" title="שלושה מנופים בגיל">{`כל שנה נוספת פועלת שלוש פעמים: **${fmt(DEPOSIT_TOTAL * 12)}** ש"ח הפקדות, שנת תשואה נוספת, ומקדם נמוך בכ-**4** נקודות. ==לכן הקצבה עולה מהר יותר מהזמן.==`}</Tone>
        <Tone tone="neutral" title="היתרה קובעת הכול">{`בפרישה ב-64.75, יתרה נוכחית גבוהה ב-**100,000** ש"ח מוסיפה כ-**${fmt(project({ ...s, balance: s.balance + 100000 }, LEGAL_AGE).pension - legal.pension)}** ש"ח לקצבה. ==הזינו את היתרה האמיתית מהדוח השנתי==, וכל המספרים יתעדכנו.`}</Tone>
      </div>

      <SectionTitle>איך זה עובד</SectionTitle>
      <div className="learn">
        {[
          ["1. מה נכנס לקופה כל חודש", `עובדה מהתלוש: **${fmt(DEPOSIT.worker)}** ממך (7%), **${fmt(DEPOSIT.employer)}** מהמעסיק (7.5%) ו-**${fmt(DEPOSIT.severance)}** פיצויים (8.33%). יחד **${fmt(DEPOSIT_TOTAL)}** ש"ח, במבטחים ובמנורה. ההפקדה מחושבת על השכר הפנסיוני, לא על כל הברוטו.`],
          ["2. מצבירה לקצבה: מקדם ההמרה", `==הקצבה = הצבירה חלקי המקדם.== מקדם **${legal.coef.toFixed(0)}** אומר שכל **${legal.coef.toFixed(0)}** ש"ח בקופה הם שקל אחד לחודש. המקדם תלוי בגיל, במין ובתוחלת החיים, ונקבע בתקנון הקרן. הערך כאן הוא **הנחה**.`],
          ["3. למה פרישה מוקדמת יקרה", "פחות שנות הפקדה, פחות שנות תשואה, ומקדם גבוה יותר כי הקצבה תשולם יותר שנים. שלושת הגורמים מצטברים."],
          ["4. ביטוח לאומי, ערוץ נפרד", `קצבת הזקנה לא תלויה בקרן. ב-2026 היא **1,838** ש"ח ליחידה, ועם תוספת ותק מלאה **2,757**. מנוכים ממנה **${TAX.healthOldAge}** ש"ח דמי בריאות, והיא פטורה ממס. היא מתחילה ב-64.75. ==מי שממשיכה לעבוד עד 70 עוברת מבחן הכנסות, ומקבלת תוספת על כל שנת דחייה.==`],
          ["5. מס על הקצבה", `מגיל הפרישה החוקי פטורים ממס **${fmt(TAX.exempt)}** ש"ח בחודש (57.5% מתקרה של 9,430, נכון ל-2026). על היתר חל מס רגיל, פחות **2.25** נקודות זיכוי (**${fmt(TAX.credit)}** ש"ח). ==ברמות הקצבה שכאן המס קרוב לאפס.== הפטור קטן אם מושכים פיצויים פטורים, ולכן מתכננים את שניהם יחד (טופס 161ד).`],
          ["6. פיצויים: למשוך או להשאיר", `**${fmt(DEPOSIT.severance)}** ש"ח בחודש הם רכיב פיצויים. משיכה בפרישה חייבת במס מעל התקרה. השארה בקופה (**רצף קצבה**) מגדילה את הקצבה.`],
          ["7. קרן השתלמות כגשר", `**${fmt(KEREN)}** ש"ח בחודש. ==אחרי 6 שנים, באוקטובר 2029, משיכה פטורה ממס.== מתאימה לגשר בין פרישה מוקדמת לגיל 64.75.`],
        ].map(([t, b]) => (
          <details key={t} className="learn-item">
            <summary>{t}</summary>
            <Rich as="p">{b}</Rich>
          </details>
        ))}
      </div>

      <p className="fineprint">
        עובדות: תאריך לידה, תחילת העסקה וההפקדות, מהתלוש של {last.month} {last.year}. גיל הפרישה לפי חוק גיל פרישה (64 ו-9 חודשים לילידות 1969).
        כללי 2026: קצבת אזרח ותיק 1,838 ש"ח, פטור על קצבה מזכה 5,422 ש"ח, נקודת זיכוי 242 ש"ח, דמי בריאות 237 ש"ח מקצבת הזקנה.
        הנחות: יתרה, תשואה ריאלית, מקדם המרה, שינוי של 4 נקודות במקדם לכל שנה, שכר והפקדה קבועים בערכים ריאליים, תוספת ותק מלאה, תוספת דחייה של 5% לשנה, ניכוי של כ-4.3% על פנסיה מוקדמת, אופק עד גיל {HORIZON}.
        זה כלי ללמידה ולהשוואה, לא ייעוץ פנסיוני. לפני החלטה: דוח שנתי מהקרנות ושיחה עם יועץ פנסיוני מורשה.
      </p>
    </div>
  );
}

function PensionBars({ rows, selected, net, onPick }) {
  const W = 760, H = 240, top = 26, bottom = 30;
  const max = Math.max(...rows.map((r) => r.total)) * 1.18;
  const slot = W / rows.length, bw = Math.min(46, slot * 0.6);
  const x = (i) => W - slot * (i + 0.5);
  const y = (v) => top + (H - top - bottom) * (1 - v / max);
  return (
    <div className="card">
      <svg viewBox={`0 0 ${W} ${H}`} className="chart" role="img" aria-label="הכנסה חודשית נטו לפי גיל פרישה">
        <line x1="0" x2={W} y1={H - bottom} y2={H - bottom} stroke="var(--rule)" />
        {rows.map((r, i) => {
          const on = r.age === selected;
          return (
            <g key={r.age} onClick={() => onPick(r.age)} style={{ cursor: "pointer" }}>
              <title>{`גיל ${ageLabel(r.age)}: פנסיה נטו ${fmt(r.pensionNetLater)}, זקנה נטו ${fmt(r.oldAge)}, יחד ${fmt(r.total)} ש"ח`}</title>
              <rect x={x(i) - slot / 2} y={top} width={slot} height={H - top - bottom} fill="transparent" />
              <rect x={x(i) - bw / 2} y={y(r.pensionNetLater) + 1} width={bw} height={Math.max(0, H - bottom - y(r.pensionNetLater) - 1)} fill="var(--employer)" opacity={on ? 1 : 0.45} />
              <path d={barPath(x(i) - bw / 2, y(r.total), bw, y(r.pensionNetLater) - y(r.total) - 1)} fill="var(--sky)" opacity={on ? 1 : 0.45} />
              <text x={x(i)} y={y(r.total) - 6} textAnchor="middle" className="chart-val">{fmt(r.total)}</text>
              <text x={x(i)} y={y(r.total) - 22} textAnchor="middle" className="chart-tick">{`${Math.round((r.total / net) * 100)}%`}</text>
              <text x={x(i)} y={H - bottom + 18} textAnchor="middle" className="chart-tick" style={{ fontWeight: on ? 700 : 400, fill: on ? "var(--ink)" : undefined }}>{ageLabel(r.age)}</text>
            </g>
          );
        })}
      </svg>
      <div className="chart-legend"><span className="swatch" style={{ background: "var(--employer)" }} />פנסיה נטו<span className="swatch" style={{ background: "var(--sky)", marginInlineStart: 10 }} />קצבת זקנה נטו<span style={{ marginInlineStart: 10 }}>{`ההכנסה מגיל 64.75. מעל כל עמודה: הסכום, והאחוז מהנטו של היום (${fmt(net)}).`}</span></div>
    </div>
  );
}

function Timeline({ selected }) {
  const lo = 57, hi = 70.5;
  const pos = (a) => `${((a - lo) / (hi - lo)) * 100}%`;
  return (
    <div className="card timeline-card">
      <div className="tl">
        <div className="tl-line" />
        <div className="tl-span" style={{ right: pos(AGE_NOW), width: `calc(${pos(selected)} - ${pos(AGE_NOW)})` }} />
        {EXITS.map((e) => <span key={e.title} className="tl-dot" style={{ right: pos(e.age) }} />)}
        <span className="tl-sel" style={{ right: pos(selected) }}><b className="num">{ageLabel(selected)}</b></span>
        {[57, 60, 63, 65, 67, 70].map((a) => <span key={a} className="tl-tick" style={{ right: pos(a) }}>{a}</span>)}
      </div>
      <ol className="exits">
        {EXITS.map((e) => (
          <li key={e.title} className={Math.abs(e.age - selected) < 0.01 ? "is-on" : ""}>
            <span className="num exit-age">{e.age === AGE_NOW ? AGE_NOW.toFixed(1) : ageLabel(e.age)}</span>
            <span className="exit-date num">{dateAt(e.age)}</span>
            <div><b>{e.title}</b><Rich as="p">{e.body}</Rich></div>
          </li>
        ))}
      </ol>
    </div>
  );
}
