import { useState } from "react";
import { PAYSLIPS } from "../data/payslips.js";
import { fmt } from "../lib/format.js";
import { ACCRUAL, CUT_TOTAL, DAY, FLOOR, HOURS_CUT, HOUR_VALUE, MONTHS_TO_ZERO, SICK, VACATION, ZERO_AT } from "../lib/leave.js";
import Rich from "../components/Rich.jsx";
import { PageTitle, SectionTitle, Tone } from "../components/ui.jsx";

// מקור כל כלל: חוק (חל על כל עובדת), תלוש (נקרא מהנתונים), לאמת (מקובל במגזר הציבורי, תלוי בחוזה האישי).
const SRC = { law: "חוק", slip: "מהתלוש", check: "לאמת" };

const RULES = {
  vacation: {
    yes: [
      ["law", "לצאת לחופשה **בתיאום עם הממונה**. המועד נקבע יחד, לא לבד."],
      ["law", "לקחת פעם בשנה **7 ימים רצופים לפחות**. את השאר אפשר לפצל."],
      ["law", "אם חלית בזמן חופשה, עם אישור רפואי הימים נרשמים **כמחלה** ולא כחופשה."],
      ["check", "לצבור יתרה לשנה הבאה, עד תקרה. במגזר הציבורי מקובלת תקרה של **55** ימים."],
      ["law", "לקבל את היתרה **בכסף** בסיום העבודה (פדיון חופשה)."],
    ],
    no: [
      ["law", "לפדות חופשה בכסף **בזמן העבודה**. חופשה לוקחים, לא מוכרים."],
      ["law", "לעבוד בשכר במקום אחר בזמן החופשה."],
      ["slip", `לרדת מתחת למסגרת. היתרה נעצרה פעמיים ב-**${Math.abs(FLOOR)}-** שעות, והעודף ירד מהשכר.`],
      ["slip", "להיעדר בלי דיווח. שעה חסרה בלי כיסוי יורדת משכר היסוד (סמל 135)."],
    ],
  },
  sick: {
    yes: [
      ["law", "להיעדר בגלל **מחלה שלך**, עם אישור רפואי."],
      ["law", "מחלת **ילד עד גיל 16**: עד 8 ימים בשנה, על חשבון היתרה שלך."],
      ["law", "מחלת **בן זוג**: עד 6 ימים בשנה. מחלת **הורה**: עד 6 ימים בשנה."],
      ["check", "לצבור משנה לשנה. בחוק התקרה היא 90 ימים, ובמגזר הציבורי מקובל בלי תקרה."],
      ["check", "ימי הצהרה: היעדרות קצרה בלי אישור רפואי, מספר מוגבל בשנה."],
    ],
    no: [
      ["law", "להשתמש בימי מחלה **לחופשה או לסידורים**."],
      ["law", "לעבוד בעבודה אחרת בזמן מחלה. מי שעובדת, מאבדת את דמי המחלה."],
      ["law", "לפדות ימי מחלה בכסף בזמן העבודה. **היתרה היא ביטוח, לא חיסכון.**"],
      ["check", "להגיש אישור באיחור. יום בלי אישור עלול להירשם כחופשה או לרדת מהשכר."],
    ],
  },
};

export default function Leave() {
  const [unit, setUnit] = useState("h");
  const last = PAYSLIPS[PAYSLIPS.length - 1];
  const first = PAYSLIPS[0];
  const range = `${first.month} עד ${last.month} ${last.year}`;
  const u = (h) => (unit === "h" ? h.toLocaleString("he-IL", { maximumFractionDigits: 2 }) : (h / DAY).toLocaleString("he-IL", { maximumFractionDigits: 1 }));
  const unitName = unit === "h" ? "שעות" : "ימים";
  const days = (h) => (h / DAY).toLocaleString("he-IL", { maximumFractionDigits: 1 });
  const debt = Math.round(-Math.min(0, VACATION.balance) * HOUR_VALUE);

  const HOW = [
    ["כל חודש", `בכל תלוש נוספות **${ACCRUAL.vacation}** שעות חופשה ו-**${ACCRUAL.sick}** שעות מחלה, בלי קשר למה שנוצל. ==יתרת הסגירה היא יתרת הפתיחה, ועוד הזיכוי, פחות הניצול.== היתרה של סוף החודש היא יתרת הפתיחה של החודש הבא.`],
    ["כל שנה", `12 חודשים נותנים **${fmt(VACATION.yearly)}** שעות חופשה, שהן **${days(VACATION.yearly)}** ימים, ו-**${fmt(SICK.yearly)}** שעות מחלה, שהן **${days(SICK.yearly)}** ימים. היתרה לא מתאפסת בינואר: היא ממשיכה משנה לשנה.`],
    ["שני חשבונות, בלי מעבר", "חופשה ומחלה נספרות בנפרד. ==שעות מחלה לא מכסות מינוס בחופשה, ולהפך.== לכן ייתכן מצב כמו שלך: מינוס בחופשה ויתרה גדולה במחלה."],
    ["שעות ולא ימים", `התלוש סופר בשעות. יום עבודה מלא הוא **${DAY}** שעות (הנחה, לפי משרה של **173.33** שעות בחודש). יציאה מוקדמת של שעתיים מורידה שעתיים, לא יום.`],
    ["מה קורה כשהחופשה נגמרת", `היתרה יכולה לרדת למינוס, כלומר חופשה על חשבון העתיד. בתלושים היא נעצרה ב-**${Math.abs(FLOOR)}-** שעות, שהן **${days(Math.abs(FLOOR))}** ימים. מעבר לזה השעות יורדות מהשכר, **${fmt(HOUR_VALUE)}** ש"ח לשעה. זו הערכה מהנתונים, ולא כלל שראיתי בכתב.`],
    ["מה שווה כל חשבון בכסף", `שעת חופשה שווה **${fmt(HOUR_VALUE)}** ש"ח ויום שווה **${fmt(HOUR_VALUE * DAY)}** ש"ח, כי יתרת חופשה נפדית בכסף בסיום העבודה. שעת מחלה לא נפדית: היא שווה רק כשחולים.`],
  ];

  const ADVICE = [
    ["קודם לבדוק את הרישום, אחר כך לתכנן", `באוגוסט ובספטמבר נרשמו **172** שעות חופשה, ובאוקטובר ובנובמבר **232** שעות מחלה. ==אם חלק מהימים באוגוסט ובספטמבר היו מחלה עם אישור, תיקון הרישום מקטין את המינוס== ועשוי להחזיר חלק מ-**${fmt(CUT_TOTAL)}** ש"ח שירדו מהשכר.`],
    ["לסגור את המינוס לפני החופשה הבאה", `בלי חופשה, הצבירה מחזירה את היתרה לאפס בתוך **${MONTHS_TO_ZERO}** חודשים, ב${ZERO_AT}. כל יום חופשה לפני כן דוחה את האיפוס בחצי חודש בערך.`],
    ["לתכנן שנה לפי התקציב", `התקציב השנתי הוא **${days(VACATION.yearly)}** ימים. השנה נוצלו **${days(VACATION.used)}** ימים ב-**${PAYSLIPS.length}** חודשים. חלוקה פשוטה: שבוע רצוף אחד, שבוע בחגים, והיתר לימים בודדים.`],
    ["מחלה היא רזרבה, לא יעד", `היתרה שלך, **${days(SICK.balance)}** ימים, מכסה כחודש וחצי של מחלה בשכר מלא. ==כדאי לשמור עליה גבוהה==, כי היא ההגנה היחידה במחלה ארוכה עד שנכנסים ביטוחים אחרים.`],
    ["אישור רפואי באותו חודש", "יום מחלה בלי אישור הופך ליום חופשה, ובמינוס הוא הופך להפחתת שכר. לשלוח את האישור מיד, ולוודא בתלוש הבא שהניצול נרשם בעמודה הנכונה."],
    ["לקרוא את שתי השורות בכל תלוש", "בטבלת היתרות יש ארבעה מספרים לכל חשבון: פתיחה, זיכוי, ניצול וסגירה. אם הניצול לא תואם ליומן שלך, פונים למחלקת השכר באותו חודש."],
  ];

  const CHECK = [
    "מה התקרה לצבירת חופשה בחוזה שלי, ומה קורה לעודף?",
    `מהי מסגרת המינוס המותרת בחופשה? בתלושים היא נעצרה ב-${Math.abs(FLOOR)} שעות.`,
    "האם יש לי ימי הצהרה בלי אישור רפואי, וכמה בשנה?",
    "האם בפרישה משולם פיצוי על ימי מחלה שלא נוצלו, ובאילו תנאים?",
    "מה נרשם בפועל באוגוסט עד נובמבר: אילו ימים כחופשה ואילו כמחלה?",
  ];

  return (
    <div className="page">
      <PageTitle crumbs={["חופשה ומחלה"]} title="שני חשבונות, לא אחד." subtitle={`חופשה היא **תקציב** שמנצלים. מחלה היא **ביטוח** ששומרים. כך הם נצברו ונוצלו, ${range}.`} />

      <Tone tone={VACATION.balance < 0 ? "problem" : "insight"}>
        {VACATION.balance < 0
          ? `==החופשה במינוס של ${days(-VACATION.balance)} ימים, והמחלה ביתרה של ${days(SICK.balance)} ימים.== החשבונות לא מתקזזים: המינוס נסגר רק בצבירה, ${ACCRUAL.vacation} שעות בחודש, עד ${ZERO_AT}.`
          : `==יתרת החופשה ${days(VACATION.balance)} ימים, ויתרת המחלה ${days(SICK.balance)} ימים.== החשבונות נפרדים ולא מתקזזים.`}
      </Tone>

      <div role="group" aria-label="יחידת מידה" className="unit-toggle">
        <span className="label">הצגה ב:</span>
        <button className="press chip" aria-pressed={unit === "h"} onClick={() => setUnit("h")}>שעות</button>
        <button className="press chip" aria-pressed={unit === "d"} onClick={() => setUnit("d")}>ימים</button>
      </div>

      <div className="grid-2 accounts">
        <Account
          kind="vacation" title="חופשה" role="תקציב: מנצלים אותו" data={VACATION} u={u} unitName={unitName}
          color={VACATION.balance < 0 ? "var(--cut)" : "var(--bank)"} line="var(--bank)"
          extra={debt > 0 ? `המינוס שווה כ-${fmt(debt)} ש"ח, לפי ${fmt(HOUR_VALUE)} ש"ח לשעה.` : `היתרה שווה כ-${fmt(VACATION.balance * HOUR_VALUE)} ש"ח בפדיון.`}
        />
        <Account
          kind="sick" title="מחלה" role="ביטוח: שומרים אותו" data={SICK} u={u} unitName={unitName}
          color="var(--sky)" line="var(--sky)"
          extra={`לא נפדית בכסף. מכסה ${days(SICK.balance)} ימי מחלה בשכר מלא.`}
        />
      </div>

      {HOURS_CUT.length > 0 && (
        <div style={{ marginTop: 12 }}>
          <Tone tone="neutral" title="איפה שני החשבונות פוגשים את השכר">
            {`${HOURS_CUT.map((c) => `ב${c.month} ירדו **${c.qty}** שעות (**${fmt(c.sum)}** ש"ח)`).join(", ")}. יחד **${fmt(CUT_TOTAL)}** ש"ח. שעה שאין לה כיסוי בחופשה או במחלה יורדת משכר היסוד.`}
          </Tone>
        </div>
      )}

      <SectionTitle>איך זה מצטבר</SectionTitle>
      <div className="learn">
        {HOW.map(([t, b], i) => (
          <details key={t} className="learn-item" open={i < 2}>
            <summary>{t}</summary>
            <Rich as="p">{b}</Rich>
          </details>
        ))}
      </div>

      <SectionTitle>מה מותר ומה אסור</SectionTitle>
      <div className="grid-2">
        <RuleCard title="חופשה" rules={RULES.vacation} color="var(--bank)" />
        <RuleCard title="מחלה" rules={RULES.sick} color="var(--sky)" />
      </div>
      <p className="src-legend">
        <span className="src src-law">{SRC.law}</span>חל על כל עובדת.
        <span className="src src-slip">{SRC.slip}</span>נקרא מהתלושים שלך.
        <span className="src src-check">{SRC.check}</span>מקובל במגזר הציבורי, תלוי בחוזה הבכירים שלך.
      </p>

      <SectionTitle>איך נכון לנצל</SectionTitle>
      <ol className="advice">
        {ADVICE.map(([t, b], i) => (
          <li key={t} className="card rise">
            <span className="num advice-n">{i + 1}</span>
            <div><b>{t}</b><Rich as="p">{b}</Rich></div>
          </li>
        ))}
      </ol>

      <SectionTitle>חמש שאלות למשאבי אנוש</SectionTitle>
      <div className="card">
        <ol className="ask">
          {CHECK.map((c) => <li key={c}>{c}</li>)}
        </ol>
      </div>

      <p className="fineprint">
        עובדות: יתרות הפתיחה והסגירה, הזיכוי החודשי והפחתות השעות, מהתלושים של {range}.
        בינואר עד מאי הניצול נגזר מהיתרות (פתיחה + זיכוי - סגירה), כי עמודות הניצול נקלטו חלקית.
        חוק: חוק חופשה שנתית, חוק דמי מחלה, והחוקים על היעדרות בשל מחלת ילד, בן זוג והורה.
        הנחות והערכות: יום של {DAY} שעות, מסגרת מינוס של {Math.abs(FLOOR)} שעות, והכללים שסומנו "{SRC.check}".
        חוזה בכירים הוא חוזה אישי, והוא גובר על הנוהג הכללי: הנוסח הקובע הוא החוזה שלך.
      </p>
    </div>
  );
}

function Account({ kind, title, role, data, u, unitName, color, line, extra }) {
  return (
    <section className={`card account account-${kind}`} aria-label={title}>
      <header className="account-head">
        <h3>{title}</h3>
        <span className="label">{role}</span>
      </header>
      <div className="num account-balance" style={{ color }}>{u(data.balance)}</div>
      <div className="label">{`יתרה ב${data.rows[data.rows.length - 1].month}, ${unitName}`}</div>
      <dl className="account-facts">
        <div><dt>זיכוי בחודש</dt><dd className="num">{u(data.monthly)}</dd></div>
        <div><dt>זיכוי בשנה</dt><dd className="num">{u(data.yearly)}</dd></div>
        <div><dt>{`נצבר ב-${data.rows.length} חודשים`}</dt><dd className="num">{u(data.added)}</dd></div>
        <div><dt>{`נוצל ב-${data.rows.length} חודשים`}</dt><dd className="num">{u(data.used)}</dd></div>
      </dl>
      <LedgerChart rows={data.rows} u={u} line={line} title={title} />
      <p className="account-note">{`שיא הניצול: ${data.peak.month}, ${u(data.peak.used)} ${unitName}. ${extra}`}</p>
    </section>
  );
}

// עמודות = ניצול בחודש, קו = יתרת סגירה. החודשים מימין לשמאל.
function LedgerChart({ rows, u, line, title }) {
  const W = 380, H = 190, top = 22, bottom = 24;
  const hi = Math.max(...rows.map((r) => Math.max(r.close, r.used))) * 1.12;
  const lo = Math.min(0, ...rows.map((r) => r.close)) * 1.25;
  const slot = W / rows.length, bw = slot * 0.5;
  const x = (i) => W - slot * (i + 0.5);
  const y = (v) => top + (H - top - bottom) * (1 - (v - lo) / (hi - lo));
  const path = rows.map((r, i) => `${i ? "L" : "M"}${x(i).toFixed(1)},${y(r.close).toFixed(1)}`).join(" ");
  const lastI = rows.length - 1;
  return (
    <>
      <svg viewBox={`0 0 ${W} ${H}`} className="chart ledger" role="img" aria-label={`${title}: ניצול ויתרה לפי חודש`}>
        <line x1="0" x2={W} y1={y(0)} y2={y(0)} stroke="var(--ink)" strokeWidth="1" />
        {rows.map((r, i) => (
          <g key={r.month}>
            <title>{`${r.month}: פתיחה ${u(r.open)}, זיכוי ${u(r.added)}, ניצול ${u(r.used)}, סגירה ${u(r.close)}`}</title>
            <rect x={x(i) - slot / 2} y={top} width={slot} height={H - top - bottom} fill="transparent" />
            {r.used > 0 && <rect x={x(i) - bw / 2} y={y(r.used)} width={bw} height={y(0) - y(r.used)} fill="var(--rust)" opacity=".55" />}
            <text x={x(i)} y={H - 6} textAnchor="middle" className="chart-tick">{r.month.slice(0, 3)}</text>
          </g>
        ))}
        <path d={path} fill="none" stroke={line} strokeWidth="2.5" strokeLinejoin="round" />
        {rows.map((r, i) => <circle key={r.month} cx={x(i)} cy={y(r.close)} r={i === lastI ? 4.5 : 3} fill={r.close < 0 ? "var(--cut)" : line} />)}
        <text x={x(0)} y={y(rows[0].close) - 8} textAnchor="middle" className="chart-val">{u(rows[0].close)}</text>
        <text x={x(lastI)} y={y(rows[lastI].close) - 9} textAnchor="middle" className="chart-val">{u(rows[lastI].close)}</text>
      </svg>
      <div className="chart-legend">
        <span className="swatch" style={{ background: line, height: 3, width: 18 }} />יתרת סגירה
        <span className="swatch" style={{ background: "var(--rust)", opacity: 0.55, marginInlineStart: 10 }} />ניצול בחודש
      </div>
    </>
  );
}

function RuleCard({ title, rules, color }) {
  return (
    <section className="card rules" style={{ borderTop: `3px solid ${color}` }} aria-label={`כללי ${title}`}>
      <h3>{title}</h3>
      <h4 className="rules-yes">מותר</h4>
      <ul>{rules.yes.map(([s, t]) => <li key={t}><span className={`src src-${s}`}>{SRC[s]}</span><Rich>{t}</Rich></li>)}</ul>
      <h4 className="rules-no">אסור</h4>
      <ul>{rules.no.map(([s, t]) => <li key={t}><span className={`src src-${s}`}>{SRC[s]}</span><Rich>{t}</Rich></li>)}</ul>
    </section>
  );
}
