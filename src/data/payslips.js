// כל הנתונים במקום אחד. כל התצוגות נגזרות מכאן.
// יוני עד נובמבר נקלטו מקובצי PDF (03.12.2026). leave: added = זיכוי, used = ניצול, לפי טבלת היתרות בתלוש.
// hoursCut: הפחתת שעות עבודה בשכר היסוד (סמל 135), כשיתרת החופשה מוצתה.

export const MONTHS = ["ינואר", "פברואר", "מרץ", "אפריל", "מאי", "יוני", "יולי", "אוגוסט", "ספטמבר", "אוקטובר", "נובמבר"];

export const PAYSLIPS = [
  {
    month: "ינואר", year: 2026,
    config: { base: 27259, grade: "765/292", position: "אדריכל העיר", type: "חוזה בכירים", fullTime: 173.333, seniority: "2.0 שנים" },
    received: { base: 27259, eshel: 809.25, phone: 117, extras: 0, extrasLabel: "", diffs: 0 },
    calculated: { pensionFix: -327.11, grossBase: 26931.89, gross: 27858.14, carBenefit: 3810, rtn: 21, vaadBenefit: 182 },
    deducted: {
      mandatory: { tax: 6383, bituahLeumi: 1830.79, bituahBriut: 1541.80 },
      pension: { kehesh: 673.30, migdal: 64.84, mivtachim: 1491.98, menora: 416.15, insurance: 33 }
    },
    employer: { kehesh: 2019.89, migdal: 46.31, mivtachim: 1598.55, mivtachimPiz: 1775.46, menora: 445.88, menoraPiz: 495.22 },
    net: 15423.28,
    leave: { vacation: { open: 12.22, used: 14.67, added: 20, close: 18.89 }, sick: { open: 343.50, close: 363.50 } }
  },
  {
    month: "פברואר", year: 2026,
    config: { base: 27980, grade: "765/292", position: "אדריכל העיר", type: "חוזה בכירים", fullTime: 173.333, seniority: "2.0 שנים" },
    received: { base: 27980, eshel: 809.25, phone: 117, extras: 258, extrasLabel: "שי לחג בכירים", diffs: 712.35 },
    calculated: { pensionFix: -335.76, grossBase: 27644.24, gross: 29282.84, carBenefit: 3810, rtn: 21, vaadBenefit: 182 },
    deducted: {
      mandatory: { tax: 6919, bituahLeumi: 1937.99, bituahBriut: 1621 },
      pension: { kehesh: 691.11, migdal: 64.84, mivtachim: 1491.98, menora: 466.62, insurance: 33 }
    },
    employer: { kehesh: 2073.32, migdal: 46.31, mivtachim: 1598.55, mivtachimPiz: 1775.46, menora: 499.95, menoraPiz: 555.28 },
    net: 15731.02,
    leave: { vacation: { open: 18.89, used: 0, added: 0, close: 25.56 }, sick: { open: 363.50, close: 367.50 } }
  },
  {
    month: "מרץ", year: 2026,
    config: { base: 27980, grade: "765/292", position: "אדריכל העיר", type: "חוזה בכירים", fullTime: 173.333, seniority: "2.0 שנים" },
    received: { base: 27980, eshel: 809.25, phone: 117, extras: 0, extrasLabel: "", diffs: 0 },
    calculated: { pensionFix: -335.76, grossBase: 27644.24, gross: 28570.49, carBenefit: 3810, rtn: 21, vaadBenefit: 182 },
    deducted: {
      mandatory: { tax: 6652, bituahLeumi: 1884.39, bituahBriut: 1581.40 },
      pension: { kehesh: 691.11, migdal: 64.84, mivtachim: 1491.98, menora: 466.62, insurance: 33 }
    },
    employer: { kehesh: 2073.32, migdal: 46.31, mivtachim: 1598.55, mivtachimPiz: 1775.46, menora: 499.95, menoraPiz: 555.28 },
    net: 15705.15,
    leave: { vacation: { open: 25.56, used: 0, added: 0, close: 35.87 }, sick: { open: 367.50, close: 387.50 } }
  },
  {
    month: "אפריל", year: 2026,
    config: { base: 27980, grade: "765/292", position: "אדריכל העיר", type: "חוזה בכירים", fullTime: 173.333, seniority: "2.0 שנים" },
    received: { base: 27980, eshel: 809.25, phone: 117, extras: 0, extrasLabel: "", diffs: 0 },
    calculated: { pensionFix: -335.76, grossBase: 27644.24, gross: 28570.49, carBenefit: 3810, rtn: 21, vaadBenefit: 182 },
    deducted: {
      mandatory: { tax: 4971, bituahLeumi: 1884.39, bituahBriut: 1581.40 },
      pension: { kehesh: 691.11, migdal: 64.84, mivtachim: 1491.98, menora: 466.62, insurance: 33 }
    },
    employer: { kehesh: 2073.32, migdal: 46.31, mivtachim: 1598.55, mivtachimPiz: 1775.46, menora: 499.95, menoraPiz: 555.28 },
    net: 17386.15,
    leave: { vacation: { open: 35.87, used: 14.67, added: 0, close: 35.87 }, sick: { open: 387.50, close: 407.50 } }
  },
  {
    month: "מאי", year: 2026,
    config: { base: 27980, grade: "765/292", position: "אדריכל העיר", type: "חוזה בכירים", fullTime: 173.333, seniority: "2.0 שנים" },
    received: { base: 27980, eshel: 809.25, phone: 117, extras: 0, extrasLabel: "", diffs: 0 },
    calculated: { pensionFix: -335.76, grossBase: 27644.24, gross: 28570.49, carBenefit: 3810, rtn: 21, vaadBenefit: 182 },
    deducted: {
      mandatory: { tax: 6231, bituahLeumi: 1884.39, bituahBriut: 1581.40 },
      pension: { kehesh: 691.11, migdal: 64.84, mivtachim: 1491.98, menora: 466.62, insurance: 33 }
    },
    employer: { kehesh: 2073.32, migdal: 46.31, mivtachim: 1598.55, mivtachimPiz: 1775.46, menora: 499.95, menoraPiz: 555.28 },
    net: 16126.15,
    leave: { vacation: { open: 35.87, used: 9, added: 0, close: 41.53 }, sick: { open: 407.50, close: 427.50 } }
  },
  {
    month: "יוני", year: 2026,
    config: { base: 27980, grade: "765/292", position: "אדריכל העיר", type: "חוזה בכירים", fullTime: 173.333, seniority: "2.25 שנים" },
    received: { base: 27980, eshel: 809.25, phone: 117, extras: 5116, extrasLabel: "דמי הבראה", extrasExplain: "תשלום שנתי, 10 ימים", diffs: 0 },
    calculated: { pensionFix: -335.76, grossBase: 27644.24, gross: 33686.49, carBenefit: 3810, rtn: 21, vaadBenefit: 182 },
    deducted: {
      mandatory: { tax: 8157, bituahLeumi: 2269.36, bituahBriut: 1865.72 },
      pension: { kehesh: 819.01, migdal: 64.84, mivtachim: 1491.98, menora: 824.74, insurance: 24.50, insuranceBy: "הפניקס" }
    },
    employer: { kehesh: 2457.02, migdal: 46.31, mivtachim: 1598.55, mivtachimPiz: 1775.46, menora: 883.65, menoraPiz: 981.44 },
    net: 18169.34,
    leave: { vacation: { open: 41.53, added: 14.67, used: 4, close: 52.2 }, sick: { open: 427.5, added: 20, used: 0, close: 447.5 } }
  },
  {
    month: "יולי", year: 2026,
    config: { base: 27980, grade: "765/292", position: "אדריכל העיר", type: "חוזה בכירים", fullTime: 173.333, seniority: "2.25 שנים" },
    received: { base: 27980, hoursCut: -1049.25, hoursCutQty: 6.5, eshel: 783.15, phone: 117, extras: 2527, extrasLabel: "ביגוד", extrasExplain: "תשלום שנתי", diffs: 0 },
    calculated: { pensionFix: -323.17, grossBase: 26607.58, gross: 30034.73, carBenefit: 3810, rtn: 21, vaadBenefit: 182 },
    deducted: {
      mandatory: { tax: 6716, bituahLeumi: 1981.43, bituahBriut: 1653.05 },
      pension: { kehesh: 665.19, migdal: 239.9, mivtachim: 1491.98, menora: 393.17, insurance: 24.50, insuranceBy: "הפניקס" }
    },
    employer: { kehesh: 1995.57, migdal: 171.36, mivtachim: 1598.55, mivtachimPiz: 1775.46, menora: 421.26, menoraPiz: 467.88 },
    net: 16869.51,
    leave: { vacation: { open: 52.2, added: 14.67, used: 4, close: 62.87 }, sick: { open: 447.5, added: 20, used: 0, close: 467.5 } }
  },
  {
    month: "אוגוסט", year: 2026,
    config: { base: 27980, grade: "765/292", position: "אדריכל העיר", type: "חוזה בכירים", fullTime: 173.333, seniority: "2.25 שנים" },
    received: { base: 27980, eshel: 809.25, phone: 117, extras: 0, extrasLabel: "", diffs: 0 },
    calculated: { pensionFix: -335.76, grossBase: 27644.24, gross: 28570.49, carBenefit: 3810, rtn: 21, vaadBenefit: 182 },
    deducted: {
      mandatory: { tax: 6232, bituahLeumi: 1884.39, bituahBriut: 1581.4 },
      pension: { kehesh: 691.11, migdal: 64.84, mivtachim: 1491.98, menora: 466.62, insurance: 24.50, insuranceBy: "הפניקס" }
    },
    employer: { kehesh: 2073.32, migdal: 46.31, mivtachim: 1598.55, mivtachimPiz: 1775.46, menora: 499.95, menoraPiz: 555.28 },
    net: 16133.65,
    leave: { vacation: { open: 62.87, added: 14.67, used: 67.12, close: 10.42 }, sick: { open: 467.5, added: 20, used: 8, close: 479.5 } }
  },
  {
    month: "ספטמבר", year: 2026,
    config: { base: 27980, grade: "765/292", position: "אדריכל העיר", type: "חוזה בכירים", fullTime: 173.333, seniority: "2.25 שנים" },
    received: { base: 27980, hoursCut: -576.28, hoursCutQty: 3.57, eshel: 809.25, phone: 117, extras: 0, extrasLabel: "", diffs: 0 },
    calculated: { pensionFix: -328.84, grossBase: 27074.88, gross: 28001.13, carBenefit: 3810, rtn: 21, vaadBenefit: 182 },
    deducted: {
      mandatory: { tax: 6017, bituahLeumi: 1841.54, bituahBriut: 1549.75 },
      pension: { kehesh: 676.87, migdal: 64.84, mivtachim: 1491.98, menora: 426.28, insurance: 24.50, insuranceBy: "הפניקס" }
    },
    employer: { kehesh: 2030.62, migdal: 46.31, mivtachim: 1598.55, mivtachimPiz: 1775.46, menora: 456.73, menoraPiz: 507.27 },
    net: 15908.37,
    leave: { vacation: { open: 10.42, added: 14.67, used: 105.08, close: -80 }, sick: { open: 479.5, added: 20, used: 16, close: 483.5 } }
  },
  {
    month: "אוקטובר", year: 2026,
    config: { base: 27980, grade: "765/292", position: "אדריכל העיר", type: "חוזה בכירים", fullTime: 173.333, seniority: "2.25 שנים" },
    received: { base: 27980, hoursCut: -971.77, hoursCutQty: 6.02, eshel: 809.25, phone: 117, extras: 0, extrasLabel: "", diffs: 0 },
    calculated: { pensionFix: -324.1, grossBase: 26684.13, gross: 27610.38, carBenefit: 3810, rtn: 21, vaadBenefit: 182 },
    deducted: {
      mandatory: { tax: 5870, bituahLeumi: 1812.14, bituahBriut: 1528.03 },
      pension: { kehesh: 667.1, migdal: 64.84, mivtachim: 1491.98, menora: 398.6, insurance: 24.50, insuranceBy: "הפניקס" }
    },
    employer: { kehesh: 2001.31, migdal: 46.31, mivtachim: 1598.55, mivtachimPiz: 1775.46, menora: 427.07, menoraPiz: 474.33 },
    net: 15753.19,
    leave: { vacation: { open: -80, added: 14.67, used: 14.67, close: -80 }, sick: { open: 483.5, added: 20, used: 72, close: 431.5 } }
  },
  {
    month: "נובמבר", year: 2026,
    config: { base: 27980, grade: "765/292", position: "אדריכל העיר", type: "חוזה בכירים", fullTime: 173.333, seniority: "2.25 שנים" },
    received: { base: 27980, eshel: 809.25, phone: 117, extras: 0, extrasLabel: "", diffs: 0 },
    calculated: { pensionFix: -335.76, grossBase: 27644.24, gross: 28570.49, carBenefit: 3810, rtn: 21, vaadBenefit: 182 },
    deducted: {
      mandatory: { tax: 6231, bituahLeumi: 1884.39, bituahBriut: 1581.4 },
      pension: { kehesh: 691.11, migdal: 64.84, mivtachim: 1491.98, menora: 466.62, insurance: 24.50, insuranceBy: "הפניקס" }
    },
    employer: { kehesh: 2073.32, migdal: 46.31, mivtachim: 1598.55, mivtachimPiz: 1775.46, menora: 499.95, menoraPiz: 555.28 },
    net: 16134.65,
    leave: { vacation: { open: -80, added: 14.67, used: 6.5, close: -71.83 }, sick: { open: 431.5, added: 20, used: 160, close: 291.5 } }
  }
];

// התראות: כותרת = שורת תובנה, body = משפט הסבר אחד. **מודגש**, ==תובנה==.
export const ALERTS = [
  { priority: "urgent", title: "2,597 ש\"ח ירדו מהשכר על שעות חסרות.", body: "ביולי, בספטמבר ובאוקטובר הופחתו **6.5**, **3.57** ו-**6.02** שעות משכר היסוד (סמל 135). ==יתרת החופשה שלילית, 80- מספטמבר.== לבדוק מול הדיווח ביומן הנוכחות.", action: "לפנות למחלקת שכר, יעל עברון, שלוחה 4" },
  { priority: "significant", title: "בנובמבר נוצלו 160 יחידות מחלה.", body: "יתרת המחלה ירדה מ-**431.50** ל-**291.50**. ==לוודא שהניצול נרשם נכון==, ושלא נרשמה מחלה במקום חופשה.", action: "לבדוק מול הדיווח ביומן הנוכחות" },
  { priority: "urgent", title: "4 קופות, דמי ניהול כפולים.", body: "הכסף מפוזר בין **מגדל**, **מבטחים** ו**מנורה**. ==איחוד עשוי לחסוך דמי ניהול==, בבדיקה עם יועץ פנסיוני.", action: "לפנות לענת קידר, שלוחה 3" },
  { priority: "urgent", title: "תיקון פנסיוני שלילי, כל חודש.", body: "**335.76** ש\"ח בחודש מקטינים את הברוטו הפנסיוני ב-**4,029** ש\"ח בשנה. ==לוודא שזה לא פוגע בזכויות.==", action: "לפנות לענת קידר, שלוחה 3" },
  { priority: "important", title: "רכב צמוד: מס על כסף שלא מתקבל.", body: "**3,810** ש\"ח שווי רכב בחודש, במס שולי **47%**: כ-**1,790** ש\"ח בחודש, ==כ-21,480 ש\"ח בשנה==.", action: "לחשב כדאיות רכב צמוד מול חלופות" },
  { priority: "significant", title: "באפריל המס צנח.", body: "מס הכנסה ירד ל-**4,971** (ממוצע שנתי **6,398**), כנראה **ריקלקולציה שנתית**. ==לוודא שלא יגיע חיוב חוזר.==", action: "לעקוב בחודשים הבאים" },
  { priority: "significant", title: "פברואר: עלייה בשכר היסוד.", body: "השכר עלה **721** ש\"ח (**2.6%**), עם הפרשים רטרואקטיביים של **712.35**. כנראה עדכון בטבלת הבכירים.", action: "לבדוק מול טבלת הבכירים העדכנית" },
  { priority: "negligible", title: "יוני ויולי: הבראה וביגוד.", body: "ביוני שולמו **5,116** ש\"ח דמי הבראה, וביולי **2,527** ש\"ח ביגוד. ==תשלומים שנתיים, ולכן הנטו קפץ== ל-**18,169** ו-**16,870**.", action: "" },
  { priority: "negligible", title: "ביטוח החיים עבר להפניקס.", body: "מיוני מנוכים **24.50** ש\"ח להפניקס, במקום **33** ש\"ח למנורה. לוודא שהכיסוי לא השתנה.", action: "" },
  { priority: "negligible", title: "שי לחג נוכה בפברואר.", body: "ניכוי חד־פעמי של **258** ש\"ח. לוודא שהשי התקבל בפועל.", action: "" },
  { priority: "negligible", title: "קרן השתלמות: הטבת מס.", body: "זקיפה של **895** עד **1,272** ש\"ח בחודש. ==משיכה פטורה ממס מאוקטובר 2029==, אחרי **6** שנות ותק.", action: "" },
];

// שאלות: a = שורת תובנה ואחריה הסבר קצר.
export const QA_DATA = [
  { q: "מה זה תיקון פנסיוני?", a: "==הפחתה מהבסיס שממנו מחושבת הפנסיה.== בחוזה בכירים חלק מהרכיבים לא נכנסים לחישוב הפנסיוני, ולכן הברוטו הפנסיוני \"מתוקן\" כלפי מטה. אצלך: **335.76** ש\"ח בחודש, **4,029** ש\"ח בשנה. כדאי לוודא שזה נכון." },
  { q: "למה המס השתנה בין החודשים?", a: "==המס שנתי, הגבייה חודשית.== כשמערכת השכר גובה ביתר בתחילת השנה, היא מפחיתה בהמשך. כך באפריל המס ירד ב-**1,681** ש\"ח. זו **ריקלקולציה**." },
  { q: "מה זה שווי רכב צמוד?", a: "==הטבה שממוסה כאילו הייתה שכר.== רשות המסים מוסיפה לשכר **3,810** ש\"ח בחודש. הכסף לא מתקבל, אבל המס כן: בשיעור שולי **47%**, כ-**1,790** ש\"ח בחודש." },
  { q: "מה ההבדל בין ביטוח לאומי לביטוח בריאות?", a: "==לאומי מממן קצבאות, בריאות מממן קופות חולים.== שניהם אחוז מהשכר: ביטוח לאומי כ-**6.7%**, ביטוח בריאות כ-**5.6%** מעל תקרה מסוימת." },
  { q: "מה זה קה\"ש (קרן השתלמות)?", a: "==חיסכון לטווח בינוני, פטור ממס אחרי 6 שנים.== את מפרישה **2.5%** (**691** ש\"ח), המעסיק **7.5%** (**2,073** ש\"ח). יחד כ-**2,764** ש\"ח בחודש, **33,168** ש\"ח בשנה." },
  { q: "למה יש 4 קופות פנסיה?", a: "==כל קופה גובה דמי ניהול בנפרד.== **מגדל** (השתלמות והוצאות), **מבטחים** (פנסיה), **מנורה** (ביטוח משלים ופיצויים). הפיזור נובע לרוב ממעברים בין מעסיקים או מהסדרי חוזה." },
  { q: "כמה כסף שם לי המעסיק בצד?", a: "==כ-6,549 ש\"ח בחודש, שלא רואים בנטו.== מבטחים (**1,599** פנסיה ו-**1,775** פיצויים), מגדל (**2,073** השתלמות ו-**46** הוצאות), מנורה (**500** משלים ו-**555** פיצויים). זה **23.4%** מהשכר." },
  { q: "מה זה 2.25 נקודות זיכוי?", a: "==כל נקודה מורידה 242 ש\"ח מהמס בחודש.== **2.25** נקודות הן **544.50** ש\"ח בחודש: נקודה בסיסית, חצי על תושבות ורבע על אישה. בלעדיהן המס היה גבוה ב-**6,534** ש\"ח בשנה." },
  { q: "מה ההבדל בין ברוטו לנטו?", a: "==ההפרש הוא 12,496 ש\"ח בחודש.== ברוטו כ-**28,570**, נטו ממוצע כ-**16,304**. ההפרש הולך למס הכנסה (~**6,231**), ביטוח לאומי (~**1,884**), ביטוח בריאות (~**1,581**) וקופות פנסיה (~**2,714**)." },
  { q: "האם השכר שלי תואם את הטבלה?", a: "==סביר, אבל כדאי לאמת.== שכר יסוד **27,980** ש\"ח בדרוג בכירים **765/292** סביר לאדריכל עיר. לאמת מול טבלת הבכירים ברשויות המקומיות באתר משרד הפנים. בינואר השכר היה **27,259**." },
];

// הקשרים בין רכיבי השכר, לדף המגמות.
export const CORRELATIONS = [
  { title: "שכר מול מס", tone: "problem", body: "השכר עלה **2.6%**, המס עלה **8.4%**. ==כל שקל נוסף ממוסה ב-47%== במדרגה העליונה." },
  { title: "מס מול נטו", tone: "solution", body: "קורלציה הפוכה מושלמת: המס ירד **1,681** באפריל, והנטו עלה בדיוק **1,681**." },
  { title: "ביטוחים", tone: "neutral", body: "ביטוח לאומי ובריאות יציבים מפברואר (**1,884** ו-**1,581**). היחס קבוע, **1.19**, כי הבסיס זהה." },
  { title: "חופשה ושכר", tone: "problem", body: "צבירה של **14.67** בחודש. באוגוסט ובספטמבר נוצלו **172**, והיתרה ירדה ל-**80-**. ==באותם חודשים הופחתו שעות משכר היסוד.== מחלה: **291.50** בנובמבר." },
];
