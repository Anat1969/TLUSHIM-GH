import { PAYSLIPS } from "../data/payslips.js";

// מודל פרישה. כל מה שמסומן "הנחה" ניתן לשינוי בדף, וכל מה שמסומן "עובדה" נלקח מהתלוש או מהחוק.
export const BIRTH = { y: 1969, m: 10 };             // עובדה: תאריך לידה בתלוש, 15/10/1969
export const START = { y: 2023, m: 10 };             // עובדה: תחילת העסקה בעירייה, 15/10/2023
export const LEGAL_AGE = 64.75;                      // עובדה: גיל פרישה לילידת 1969, 64 ו-9 חודשים
export const HORIZON = 85;                           // הנחה: אופק חישוב לשווי הקצבה לאורך חיים

const last = PAYSLIPS[PAYSLIPS.length - 1];
const MONTH_NUM = { ינואר: 1, פברואר: 2, מרץ: 3, אפריל: 4, מאי: 5, יוני: 6, יולי: 7, אוגוסט: 8, ספטמבר: 9, אוקטובר: 10, נובמבר: 11, דצמבר: 12 };
export const NOW = { y: last.year, m: MONTH_NUM[last.month] }; // נקודת ההתחלה: החודש של התלוש האחרון
export const AGE_NOW = NOW.y - BIRTH.y + (NOW.m - BIRTH.m) / 12;

// הפקדה חודשית לקצבה, מהתלוש האחרון: עובדת, מעסיק ופיצויים, במבטחים ובמנורה.
export const DEPOSIT = {
  worker: last.deducted.pension.mivtachim + last.deducted.pension.menora,
  employer: last.employer.mivtachim + last.employer.menora,
  severance: last.employer.mivtachimPiz + last.employer.menoraPiz,
};
export const DEPOSIT_TOTAL = DEPOSIT.worker + DEPOSIT.employer + DEPOSIT.severance;
export const KEREN = last.deducted.pension.kehesh + last.employer.kehesh; // קרן השתלמות בחודש
export const MONTHS_SO_FAR = (NOW.y - START.y) * 12 + (NOW.m - START.m) + 1;

export const DEFAULTS = {
  balance: Math.round(DEPOSIT_TOTAL * MONTHS_SO_FAR / 1000) * 1000, // הנחה: רק ההפקדות בעירייה, בלי תשואה ובלי חסכון קודם
  returnPct: 3,      // הנחה: תשואה ריאלית שנתית אחרי דמי ניהול
  coef: 210,         // הנחה: מקדם המרה בגיל הפרישה החוקי
  age: LEGAL_AGE,
};

const monthsTo = (age) => Math.max(0, Math.round((age - AGE_NOW) * 12));
const growth = (pct) => Math.pow(1 + pct / 100, 1 / 12) - 1;

// הנחה: כל שנה מוקדמת מעלה את המקדם בכ-4 נקודות (תוחלת קצבה ארוכה יותר).
export const coefAt = (age, coef) => coef + 4 * (LEGAL_AGE - age);

export function project({ balance, returnPct, coef }, age, deposit = DEPOSIT_TOTAL) {
  const m = monthsTo(age), r = growth(returnPct);
  const fv = balance * Math.pow(1 + r, m) + (r ? deposit * (Math.pow(1 + r, m) - 1) / r : deposit * m);
  const c = coefAt(age, coef);
  return { months: m, fv, coef: c, pension: fv / c };
}

// דחיית משיכה: פורשים בגיל age, לא מפקידים עוד, והצבירה ממשיכה לצבור תשואה עד age + years.
export function deferred(s, age, years) {
  const base = project(s, age);
  const fv = base.fv * Math.pow(1 + s.returnPct / 100, years);
  const c = coefAt(age + years, s.coef);
  return { fv, coef: c, pension: fv / c };
}

export function kerenAt(age, returnPct) {
  const m0 = MONTHS_SO_FAR, r = growth(returnPct);
  const now = KEREN * m0; // הנחה: אותה הפקדה מתחילת ההעסקה, בלי תשואה עד היום
  const m = monthsTo(age);
  return now * Math.pow(1 + r, m) + (r ? KEREN * (Math.pow(1 + r, m) - 1) / r : KEREN * m);
}

export const dateAt = (age) => {
  const t = BIRTH.y * 12 + (BIRTH.m - 1) + Math.round(age * 12);
  return `${String((t % 12) + 1).padStart(2, "0")}/${Math.floor(t / 12)}`;
};
