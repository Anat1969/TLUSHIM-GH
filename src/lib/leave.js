import { PAYSLIPS } from "../data/payslips.js";

// חופשה ומחלה: שני חשבונות נפרדים, שניהם בשעות.
// עובדה מהתלוש: זיכוי קבוע של 14.67 שעות חופשה ו-20 שעות מחלה בחודש.
// הנחה: יום עבודה = 8 שעות (22 ימי חופשה ו-30 ימי מחלה בשנה).
export const DAY = 8;
export const ACCRUAL = { vacation: 14.67, sick: 20 };

// בינואר עד מאי עמודות הזיכוי והניצול נקלטו חלקית, ולכן הניצול נגזר מהיתרות:
// ניצול = יתרת פתיחה + זיכוי חודשי - יתרת סגירה.
const ledger = (kind) =>
  PAYSLIPS.map((p) => {
    const l = p.leave[kind];
    const added = ACCRUAL[kind];
    const used = Math.max(0, Math.round((l.open + added - l.close) * 100) / 100);
    return { month: p.month, open: l.open, added, used, close: l.close };
  });

const summary = (rows, kind) => {
  const last = rows[rows.length - 1];
  return {
    rows,
    balance: last.close,
    monthly: ACCRUAL[kind],
    yearly: ACCRUAL[kind] * 12,
    added: rows.reduce((s, r) => s + r.added, 0),
    used: rows.reduce((s, r) => s + r.used, 0),
    peak: rows.reduce((a, r) => (r.used > a.used ? r : a), rows[0]),
  };
};

export const VACATION = summary(ledger("vacation"), "vacation");
export const SICK = summary(ledger("sick"), "sick");

const last = PAYSLIPS[PAYSLIPS.length - 1];
// ערך שעה: שכר היסוד חלקי שעות המשרה. תואם לסמל 135 בתלוש (1,049.25 ש"ח על 6.5 שעות).
export const HOUR_VALUE = last.config.base / last.config.fullTime;
export const HOURS_CUT = PAYSLIPS.filter((p) => p.received.hoursCut).map((p) => ({ month: p.month, qty: p.received.hoursCutQty, sum: -p.received.hoursCut }));
export const CUT_TOTAL = HOURS_CUT.reduce((s, c) => s + c.sum, 0);
export const FLOOR = Math.min(...VACATION.rows.map((r) => r.close)); // היתרה הנמוכה ביותר שנרשמה

// כמה חודשי צבירה בלי חופשה צריך כדי לחזור לאפס, ובאיזה חודש זה קורה.
const NAMES = ["ינואר", "פברואר", "מרץ", "אפריל", "מאי", "יוני", "יולי", "אוגוסט", "ספטמבר", "אוקטובר", "נובמבר", "דצמבר"];
export const MONTHS_TO_ZERO = VACATION.balance < 0 ? Math.ceil(-VACATION.balance / ACCRUAL.vacation) : 0;
const zeroIdx = NAMES.indexOf(last.month) + MONTHS_TO_ZERO;
export const ZERO_AT = `${NAMES[zeroIdx % 12]} ${last.year + Math.floor(zeroIdx / 12)}`;
