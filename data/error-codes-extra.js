// הרחבת מאגר קודי התקלה המאומתים ממדריכי שירות רשמיים (Gree, Haier, Midea, Daikin, Mitsubishi)

export const EXTRA_ERROR_CODES = [
  // =========================================================================
  // תדיראן -> Gree (הרחבה מלאה ממדריך שירות Gree Inverter)
  // =========================================================================
  {
    id: 'tad-gree-e8',
    brand: 'tadiran',
    brandHe: 'תדיראן',
    oem: 'gree',
    oemName: 'Gree',
    acTypes: ['wall-inverter', 'mini-central'],
    code: 'E8',
    title: 'הגנת טמפרטורה גבוהה במאייד (בחימום) / עומס יתר',
    severity: 'warning',
    category: 'גז ולחץ',
    meaning: 'סוללת היחידה הפנימית התחממה יתר על המידה במצב חימום עקב זרימת אוויר חסומה או פילטרים סתומים.',
    checks: [
      'נקה פילטרים פנימיים וודא שתריס האוויר פתוח ומאיץ פועל במהירות תקינה',
      'במיני-מרכזי: ודא שפתחי המיזוג בחדרים פתוחים ואין קצר אוויר',
      'מדוד התנגדות רגש סוללה פנימית (20KΩ ב-25°C)'
    ],
    solution: 'ניקוי יסודי של פילטרים/מאיץ ושחרור זרימת אוויר. אם הסוללה לא חמה בפועל — החלפת רגש סוללה פנימית.',
    quickTip: 'תקלת חורף קלאסית — פילטרים סתומים באבק מפעילים E8 בחימום תוך 15 דקות.',
    verified: true
  },
  {
    id: 'tad-gree-f3',
    brand: 'tadiran',
    brandHe: 'תדיראן',
    oem: 'gree',
    oemName: 'Gree',
    acTypes: ['wall-inverter', 'mini-central'],
    code: 'F3',
    title: 'תקלה בחיישן טמפרטורת סביבה חיצונית (Ambient)',
    severity: 'warning',
    category: 'חיישנים',
    meaning: 'נתק או קצר בחיישן האוויר החיצוני בגב המעבה.',
    checks: [
      'בדוק את החיישן מאחורי סוללת המעבה לקרע, שמש או קורוזיה',
      'מדוד התנגדות ברב-מודד (15KΩ ב-25°C בדגמי Gree)'
    ],
    solution: 'החלפת חיישן אוויר חיצוני (15KΩ) וניקוי הקונקטור על הלוח החיצוני.',
    quickTip: 'חיישן חשוף לשמש וציפורים — 5 דקות החלפה.',
    verified: true
  },
  {
    id: 'tad-gree-f4',
    brand: 'tadiran',
    brandHe: 'תדיראן',
    oem: 'gree',
    oemName: 'Gree',
    acTypes: ['wall-inverter', 'mini-central'],
    code: 'F4',
    title: 'תקלה בחיישן סוללת המעבה החיצונית',
    severity: 'warning',
    category: 'חיישנים',
    meaning: 'נתק או קצר בחיישן הצנרת שעל סוללת היחידה החיצונית.',
    checks: [
      'שלוף את החיישן מהכיס בסוללת המעבה ובדוק קורוזיה/חוט קרוע',
      'מדוד התנגדות (20KΩ ב-25°C) ובדוק קונקטור על הלוח החיצוני'
    ],
    solution: 'החלפת חיישן סוללת המעבה והחזרתו המלאה לכיס הנחושת.',
    quickTip: 'פגיעה בחיישן F4 משבשת גם את תהליך ההפשרה (Defrost) בחורף.',
    verified: true
  },
  {
    id: 'tad-gree-f5',
    brand: 'tadiran',
    brandHe: 'תדיראן',
    oem: 'gree',
    oemName: 'Gree',
    acTypes: ['wall-inverter', 'mini-central'],
    code: 'F5',
    title: 'תקלה בחיישן פריקת המדחס (Discharge Sensor)',
    severity: 'warning',
    category: 'חיישנים',
    meaning: 'נתק או קצר בחיישן ראש המדחס.',
    checks: [
      'בדוק את החיישן על צינור הפריקה ביציאה מהמדחס ואת החיווט ללוח',
      'מדוד התנגדות (50KΩ ב-25°C בדגמי Gree)'
    ],
    solution: 'החלפת חיישן הפריקה (50KΩ) והצמדתו היטב לצינור הדחיסה.',
    quickTip: 'אל תבלבל: E4 = המדחס באמת לוהט; F5 = החיישן עצמו מנותק/מקוצר.',
    verified: true
  },
  {
    id: 'tad-gree-h4',
    brand: 'tadiran',
    brandHe: 'תדיראן',
    oem: 'gree',
    oemName: 'Gree',
    acTypes: ['wall-inverter', 'mini-central'],
    code: 'H4',
    title: 'חריגה במחזור הקירור / עומס מערכת / שסתום 4-דרכים',
    severity: 'critical',
    category: 'גז ולחץ',
    meaning: 'המערכת מזהה אי-תקינות במחזור הגז, לחץ חריג או כשל בהחלפת מצב בשסתום 4-דרכים.',
    checks: [
      'חבר שעוני לחץ ובדוק אם יש סתימה או חוסר/עודף גז',
      'בדוק מתח על סליל שסתום ה-4-דרכים והתנגדות הסליל',
      'ודא ניקיון סוללות פנים וחוץ'
    ],
    solution: 'איזון גז / ניקוי סוללות; אם הסליל תקין והשסתום תקוע — החלפת שסתום 4-דרכים.',
    quickTip: 'הקשה קלה על גוף השסתום בזמן מיתוג מצב עוזרת לאבחן שסתום תפוס.',
    verified: true
  },
  {
    id: 'tad-gree-u7',
    brand: 'tadiran',
    brandHe: 'תדיראן',
    oem: 'gree',
    oemName: 'Gree',
    acTypes: ['wall-inverter', 'mini-central'],
    code: 'U7',
    title: 'תקלת שסתום משנה כיוון (4-Way Reversing Valve)',
    severity: 'critical',
    category: 'גז ולחץ',
    meaning: 'אי-התאמה בין מצב העבודה (קירור/חימום) לשינוי הטמפרטורה בפועל בסוללה.',
    checks: [
      'בדוק מתח 230V AC על סליל ה-4-דרכים במעבר לחימום',
      'מדוד התנגדות סליל השסתום (נתק/שרוף?)',
      'בדוק הפרש טמפרטורה בין 4 צינורות השסתום בזמן עבודה'
    ],
    solution: 'החלפת סליל מגנטי אם נשרף; אם הסליל מקבל מתח אך השסתום לא ממתג — החלפת שסתום 4-דרכים.',
    quickTip: 'אם המזגן מוציא קור כששמים על חימום — U7 יופיע אחרי כמה דקות.',
    verified: true
  },
  {
    id: 'tad-gree-u8',
    brand: 'tadiran',
    brandHe: 'תדיראן',
    oem: 'gree',
    oemName: 'Gree',
    acTypes: ['wall-inverter', 'mini-central'],
    code: 'U8',
    title: 'תקלת זיהוי חציית אפס (Zero-Crossing) בכרטיס הפנימי',
    severity: 'critical',
    category: 'חשמל / אינוורטר',
    meaning: 'מעגל זיהוי תדר הרשת (50Hz) על כרטיס הפיקוד הפנימי אינו מקבל אות תקין.',
    checks: [
      'מדוד איכות ויציבות מתח הרשת (230V) וחיבורי אפס/פאזה',
      'בצע איפוס מתח מלא ל-5 דקות',
      'בדוק אופטוקופלר / מעגל הזנה בכרטיס הפנימי'
    ],
    solution: 'אם מתח הרשת תקין והקוד חוזר מיד — החלפת כרטיס פיקוד פנימי.',
    quickTip: 'קורה לעיתים קרובות בעבודה על גנרטור לא יציב או אחרי קפיצת מתח.',
    verified: true
  },
  {
    id: 'tad-gree-l3',
    brand: 'tadiran',
    brandHe: 'תדיראן',
    oem: 'gree',
    oemName: 'Gree',
    acTypes: ['wall-inverter', 'mini-central', 'multi-vrf'],
    code: 'L3',
    title: 'תקלת מנוע מאוורר חיצוני DC (Fan Lock / Module)',
    severity: 'critical',
    category: 'מנוע / מאוורר',
    meaning: 'מנוע המאוורר החיצוני (DC) נעצר, תקוע, או לא מחזיר אות מהירות לכרטיס.',
    checks: [
      'נתק חשמל וסובב את מדחף המעבה ביד — ודא שאינו חסום/תפוס',
      'בדוק את קונקטור מנוע ה-DC על הכרטיס החיצוני מקורוזיה',
      'מדוד התנגדות בין פיני המנוע (אסור קצר) ומתח DC (310V + 15V) ביציאת הכרטיס'
    ],
    solution: 'החלפת מנוע מאוורר חיצוני DC. אם המנוע תקין ואין 15V/310V מהכרטיס — החלפת כרטיס חיצוני.',
    quickTip: 'מנוע DC מקוצר עלול לשרוף את הכרטיס החדש — בדוק תמיד קצר לפני חיבור!',
    verified: true
  },
  {
    id: 'tad-gree-l9',
    brand: 'tadiran',
    brandHe: 'תדיראן',
    oem: 'gree',
    oemName: 'Gree',
    acTypes: ['wall-inverter', 'mini-central'],
    code: 'L9',
    title: 'הגנת הספק / התאמת דרייבר אינוורטר',
    severity: 'critical',
    category: 'חשמל / אינוורטר',
    meaning: 'חריגה בדרגת ההספק של האינוורטר או אי-התאמת פרמטרים בין כרטיס למדחס.',
    checks: [
      'ודא שמק"ט הכרטיס החיצוני תואם בדיוק לדגם המזגן (אם הוחלף לאחרונה)',
      'בדוק זרם מדחס, לחצי גז ומתח הזנה'
    ],
    solution: 'התאמת כרטיס מקורי לדגם או טיפול בעומס יתר במדחס/מעבה.',
    quickTip: 'מופיע לעיתים לאחר התקנת כרטיס חלופי מדגם קרוב אך לא זהה.',
    verified: true
  },
  {
    id: 'tad-gree-pl',
    brand: 'tadiran',
    brandHe: 'תדיראן',
    oem: 'gree',
    oemName: 'Gree',
    acTypes: ['wall-inverter', 'mini-central'],
    code: 'PL',
    title: 'מתח DC Bus נמוך מדי במעבה (Low DC Voltage)',
    severity: 'critical',
    category: 'חשמל / אינוורטר',
    meaning: 'מתח ה-DC על הקבלים הגדולים בכרטיס החיצוני ירד מתחת לסף המותר.',
    checks: [
      'מדוד מתח AC בכניסת המעבה תחת עומס (חייב להיות מעל 205V)',
      'בדוק מגעים רופפים בשקע/מאמ"ת וחיבורי גשר דיודות / Reactor',
      'מדוד מתח DC על הקבלים (~310V במנוחה)'
    ],
    solution: 'תיקון נפילת מתח בקו ההזנה; אם AC תקין אך DC נמוך — החלפת כרטיס חיצוני (גשר/קבלים).',
    quickTip: 'נפוץ מאוד בקווים ארוכים עם חוט 1.5 מ"מ² או שקע שרוף.',
    verified: true
  },
  {
    id: 'tad-gree-ph',
    brand: 'tadiran',
    brandHe: 'תדיראן',
    oem: 'gree',
    oemName: 'Gree',
    acTypes: ['wall-inverter', 'mini-central'],
    code: 'PH',
    title: 'מתח DC Bus גבוה מדי במעבה (High DC Voltage)',
    severity: 'critical',
    category: 'חשמל / אינוורטר',
    meaning: 'מתח ה-DC במעגל האינוורטר עלה מעל גבול הבטיחות.',
    checks: [
      'מדוד מתח AC בכניסה (מעל 255V? בדוק מוליך אפס N בלוח תלת-פאזי!)',
      'בדוק מעגל PFC וכרטיס חיצוני'
    ],
    solution: 'טיפול מיד בבעיית המתח ברשת/אפס בלוח; אם AC תקין (230V) — החלפת כרטיס חיצוני.',
    quickTip: 'PH עם מתח AC גבוה מעל 260V = סכנה מיידית לשריפת מכשירים בבית בגלל אפס מנותק.',
    verified: true
  },

  // =========================================================================
  // תדיראן -> Haier (הרחבה מלאה ממדריך שירות Haier DC Inverter)
  // =========================================================================
  {
    id: 'tad-haier-e1',
    brand: 'tadiran',
    brandHe: 'תדיראן',
    oem: 'haier',
    oemName: 'Haier (האייר)',
    acTypes: ['wall-inverter', 'wall-onoff'],
    code: 'E1',
    title: 'תקלת חיישן טמפרטורת חדר (אוויר חוזר)',
    severity: 'warning',
    category: 'חיישנים',
    meaning: 'נתק או קצר בחיישן האוויר החוזר ביחידה הפנימית.',
    checks: [
      'בדוק קונקטור חיישן חדר על הלוח הפנימי',
      'מדוד התנגדות החיישן ברב-מודד מול טבלת Haier (10KΩ ב-25°C)'
    ],
    solution: 'החלפת חיישן טמפרטורת חדר ואיפוס מתח.',
    quickTip: 'ב-Haier קוד E1 הוא רגש חדר (ולא לחץ גבוה כמו ב-Gree!).',
    verified: true
  },
  {
    id: 'tad-haier-e2',
    brand: 'tadiran',
    brandHe: 'תדיראן',
    oem: 'haier',
    oemName: 'Haier (האייר)',
    acTypes: ['wall-inverter', 'wall-onoff'],
    code: 'E2',
    title: 'תקלת חיישן סוללת המאייד הפנימית',
    severity: 'warning',
    category: 'חיישנים',
    meaning: 'נתק או קצר בחיישן הצנרת הפנימי.',
    checks: [
      'שלוף את החיישן מהכיס בסוללה ובדוק קורוזיה',
      'מדוד התנגדות (10KΩ ב-25°C) ובדוק קונקטור'
    ],
    solution: 'החלפת חיישן סוללת המאייד והחזרתו לכיס הנחושת.',
    quickTip: 'ב-Haier קוד E2 הוא רגש סוללה פנימית.',
    verified: true
  },
  {
    id: 'tad-haier-e4',
    brand: 'tadiran',
    brandHe: 'תדיראן',
    oem: 'haier',
    oemName: 'Haier (האייר)',
    acTypes: ['wall-inverter'],
    code: 'E4',
    title: 'שגיאת זיכרון EEPROM בכרטיס הפנימי',
    severity: 'critical',
    category: 'חשמל / אינוורטר',
    meaning: 'לוח הפיקוד הפנימי לא מצליח לקרוא/לכתוב משבב ה-EEPROM.',
    checks: [
      'נתק חשמל ל-10 דקות ובדוק יציבות מתח',
      'בדוק קורוזיה/שריפה על הלוח הפנימי'
    ],
    solution: 'החלפת כרטיס פיקוד פנימי אם איפוס לא משחרר.',
    quickTip: 'נפוץ אחרי הפסקת חשמל עם קפיצת מתח.',
    verified: true
  },
  {
    id: 'tad-haier-e14',
    brand: 'tadiran',
    brandHe: 'תדיראן',
    oem: 'haier',
    oemName: 'Haier (האייר)',
    acTypes: ['wall-inverter'],
    code: 'E14',
    title: 'תקלת מנוע מפוח פנימי DC (אין משוב Hall)',
    severity: 'warning',
    category: 'מנוע / מאוורר',
    meaning: 'הכרטיס הפנימי לא קיבל אות סיבוב ממנוע המאיץ תוך 2 דקות מההפעלה.',
    checks: [
      'סובב את המאיץ ביד (לא תקוע?)',
      'בדוק את צמת המנוע וחיבור המשוב על הלוח הפנימי',
      'מדוד התנגדות מנוע ומתחי יציאה מהלוח'
    ],
    solution: 'החלפת מנוע מפוח פנימי DC (או לוח פנימי אם אין מתח יציאה).',
    quickTip: 'בדוק תמיד שמנוע ה-DC לא מקוצר לפני הרכבת לוח חדש.',
    verified: true
  },
  {
    id: 'tad-haier-f7',
    brand: 'tadiran',
    brandHe: 'תדיראן',
    oem: 'haier',
    oemName: 'Haier (האייר)',
    acTypes: ['wall-inverter', 'multi-vrf'],
    code: 'F5 / F7',
    title: 'תקלת חיישן יניקה / הפשרה חיצוני',
    severity: 'warning',
    category: 'חיישנים',
    meaning: 'נתק או קצר בחיישן צינור היניקה או ההפשרה ביחידה החיצונית.',
    checks: [
      'בדוק את צמת חיישני המעבה לקרע או קורוזיה',
      'מדוד התנגדות החיישן ברב-מודד מול טבלת Haier'
    ],
    solution: 'החלפת החיישן הפגום ואיפוס מתח.',
    quickTip: 'שווה למדוד את כל 3 החיישנים בצמה החיצונית באותה הזדמנות.',
    verified: true
  },
  {
    id: 'tad-haier-f8',
    brand: 'tadiran',
    brandHe: 'תדיראן',
    oem: 'haier',
    oemName: 'Haier (האייר)',
    acTypes: ['wall-inverter', 'multi-vrf'],
    code: 'F8',
    title: 'תקלת מנוע מאוורר חיצוני DC',
    severity: 'critical',
    category: 'מנוע / מאוורר',
    meaning: 'מנוע המאוורר החיצוני נעצר, חסום או שאבד אות המשוב שלו.',
    checks: [
      'ודא שאין חפץ שחוסם את להבי המאוורר החיצוני',
      'בדוק קונקטור המנוע ומדוד מתחי יציאה והתנגדות סלילים'
    ],
    solution: 'החלפת מנוע מאוורר חיצוני DC (או כרטיס חיצוני אם אין הזנה).',
    quickTip: 'רוח חזקה שמסובבת את המאוורר הפוך לפני הנעה יכולה לפעמים להקפיץ F8 רגעי.',
    verified: true
  },
  {
    id: 'tad-haier-f11',
    brand: 'tadiran',
    brandHe: 'תדיראן',
    oem: 'haier',
    oemName: 'Haier (האייר)',
    acTypes: ['wall-inverter', 'multi-vrf'],
    code: 'F11',
    title: 'איבוד סנכרון מדחס / תקלת פאזות',
    severity: 'critical',
    category: 'חשמל / אינוורטר',
    meaning: 'דרייבר האינוורטר איבד מעקב אחר מיקום הרוטור במדחס.',
    checks: [
      'בדוק הידוק וסדר גידי U-V-W על טרמינל המדחס',
      'בדוק לחצי גז גבוהים מדי או מדחס נעול מכנית',
      'מדוד התנגדות סלילים ומגר'
    ],
    solution: 'תיקון נעלי כבל/סדר פאזות; במדחס תקוע — החלפת מדחס.',
    quickTip: 'המתן 5 דקות לאיזון לחצים לפני בדיקה חוזרת.',
    verified: true
  },
  {
    id: 'tad-haier-f19',
    brand: 'tadiran',
    brandHe: 'תדיראן',
    oem: 'haier',
    oemName: 'Haier (האייר)',
    acTypes: ['wall-inverter', 'multi-vrf'],
    code: 'F19',
    title: 'הגנת מתח יתר או תת-מתח בהזנה',
    severity: 'warning',
    category: 'חשמל / אינוורטר',
    meaning: 'מתח הכניסה מהרשת חרג מהגבול המותר.',
    checks: [
      'מדוד מתח AC בכניסת היחידה החיצונית תחת עומס',
      'בדוק חיבורי אפס ופאזה בלוח ובשקע'
    ],
    solution: 'תיקון הזנת החשמל; אם המתח יציב ותקין (230V) — תקלה במעגל המדידה בכרטיס החיצוני.',
    quickTip: 'מדוד תמיד בזמן שהמדחס מנסה לעלות תדר.',
    verified: true
  },
  {
    id: 'tad-haier-f21',
    brand: 'tadiran',
    brandHe: 'תדיראן',
    oem: 'haier',
    oemName: 'Haier (האייר)',
    acTypes: ['wall-inverter', 'multi-vrf'],
    code: 'F21',
    title: 'תקלת חיישן סוללת המעבה החיצונית',
    severity: 'warning',
    category: 'חיישנים',
    meaning: 'נתק או קצר בחיישן צינור סוללת המעבה.',
    checks: [
      'בדוק חיבור הקונקטור על הלוח החיצוני ושלימות החוט',
      'מדוד התנגדות החיישן מול טבלת Haier'
    ],
    solution: 'החלפת חיישן סוללת המעבה.',
    quickTip: 'קורוזיה בכיס הנחושת במעבה פוגעת בחיישן אחרי כמה שנים.',
    verified: true
  },
  {
    id: 'tad-haier-f28',
    brand: 'tadiran',
    brandHe: 'תדיראן',
    oem: 'haier',
    oemName: 'Haier (האייר)',
    acTypes: ['wall-inverter', 'multi-vrf'],
    code: 'F28',
    title: 'תקלת מעגל זיהוי מיקום רוטור מדחס',
    severity: 'critical',
    category: 'חשמל / אינוורטר',
    meaning: 'כרטיס הדרייבר לא מצליח לקרוא אות חוזר (Back-EMF) מהמדחס.',
    checks: [
      'בדוק רציפות צמת המדחס והתנגדות 3 הסלילים (U-V-W) + מגר',
      'בדוק חיבורי טרמינל המדחס'
    ],
    solution: 'אם המדחס והצמה תקינים — החלפת כרטיס אינוורטר (IPM) חיצוני.',
    quickTip: 'זהה ברוב המקרים לבעיית כרטיס IPM לאחר שלילת מדחס מקוצר.',
    verified: true
  },

  // =========================================================================
  // אלקטרה -> Midea (הרחבה מלאה ממדריך שירות Midea Inverter)
  // =========================================================================
  {
    id: 'elc-mid-e2',
    brand: 'electra',
    brandHe: 'אלקטרה',
    oem: 'midea',
    oemName: 'Midea',
    acTypes: ['wall-inverter', 'mini-central'],
    code: 'E2',
    title: 'שגיאת אות חציית אפס (Zero-Crossing)',
    severity: 'critical',
    category: 'חשמל / אינוורטר',
    meaning: 'הכרטיס הפנימי אינו מזהה את תדר הרשת (50Hz).',
    checks: [
      'מדוד מתח הזנה 230V וודא אספקה יציבה (לא גנרטור/ממיר זול)',
      'בצע איפוס מתח מלא ל-5 דקות'
    ],
    solution: 'אם המתח תקין והקוד חוזר — החלפת כרטיס פיקוד פנימי.',
    quickTip: 'תקלה אלקטרונית אופיינית בכרטיס פנימי של Midea אחרי נחשול מתח.',
    verified: true
  },
  {
    id: 'elc-mid-e3',
    brand: 'electra',
    brandHe: 'אלקטרה',
    oem: 'midea',
    oemName: 'Midea',
    acTypes: ['wall-inverter', 'mini-central'],
    code: 'E3 / EH03',
    title: 'מהירות מפוח פנימי יצאה משליטה',
    severity: 'warning',
    category: 'מנוע / מאוורר',
    meaning: 'מנוע המאיץ הפנימי איטי מדי (<300 RPM), תקוע או חסר משוב.',
    checks: [
      'סובב מאיץ ביד (לא תפוס?)',
      'בדוק קונקטור מנוע, קבל (AC) או יציאת DC מהכרטיס הפנימי'
    ],
    solution: 'החלפת קבל מפוח / מנוע מפוח פנימי (או כרטיס פנימי אם אין מתח יציאה).',
    quickTip: 'בדגמי Midea החדשים מופיע כ-EH03.',
    verified: true
  },
  {
    id: 'elc-mid-e4',
    brand: 'electra',
    brandHe: 'אלקטרה',
    oem: 'midea',
    oemName: 'Midea',
    acTypes: ['wall-inverter', 'mini-central'],
    code: 'E4 / EH60',
    title: 'תקלה בחיישן טמפרטורת חדר (T1)',
    severity: 'warning',
    category: 'חיישנים',
    meaning: 'נתק או קצר בחיישן האוויר החוזר הפנימי.',
    checks: [
      'בדוק חיבור חיישן T1 על הלוח הפנימי',
      'מדוד התנגדות (10KΩ ב-25°C)'
    ],
    solution: 'החלפת חיישן T1 (10KΩ).',
    quickTip: 'בדגמים החדשים של Midea מופיע כ-EH60.',
    verified: true
  },
  {
    id: 'elc-mid-e5',
    brand: 'electra',
    brandHe: 'אלקטרה',
    oem: 'midea',
    oemName: 'Midea',
    acTypes: ['wall-inverter', 'mini-central'],
    code: 'E5 / EH61',
    title: 'תקלה בחיישן סוללת המאייד (T2)',
    severity: 'warning',
    category: 'חיישנים',
    meaning: 'נתק או קצר בחיישן הצנרת שעל הסוללה הפנימית.',
    checks: [
      'שלוף את T2 מכיס הנחושת ובדוק קורוזיה',
      'מדוד התנגדות (10KΩ ב-25°C)'
    ],
    solution: 'החלפת חיישן סוללה T2 והחזרתו לכיס הנחושת.',
    quickTip: 'בדגמים החדשים מופיע כ-EH61.',
    verified: true
  },
  {
    id: 'elc-mid-p2',
    brand: 'electra',
    brandHe: 'אלקטרה',
    oem: 'midea',
    oemName: 'Midea',
    acTypes: ['wall-inverter', 'mini-central'],
    code: 'P2',
    title: 'הגנת טמפרטורה גבוהה בראש המדחס (T5)',
    severity: 'critical',
    category: 'גז ולחץ',
    meaning: 'חיישן פריקת המדחס T5 מדד חום חריג — חוסר גז, מעבה חסום או EEV תקוע.',
    checks: [
      'בדוק לחצי גז ודליפות',
      'שטוף סוללת מעבה ובדוק מאוורר חיצוני',
      'מדוד התנגדות חיישן T5'
    ],
    solution: 'תיקון דליפה ומילוי גז לפי משקל / ניקוי מעבה / החלפת חיישן T5.',
    quickTip: 'מדוד חום פיזי בראש המדחס לפני הזמנת חלקים.',
    verified: true
  },
  {
    id: 'elc-mid-p5',
    brand: 'electra',
    brandHe: 'אלקטרה',
    oem: 'midea',
    oemName: 'Midea',
    acTypes: ['wall-inverter', 'mini-central'],
    code: 'P5',
    title: 'הגנת חום יתר בסוללת המעבה החיצונית',
    severity: 'warning',
    category: 'גז ולחץ',
    meaning: 'סוללת המעבה התחממה מעל הסף בגלל לכלוך, אוורור חסום או מאוורר חיצוני תקול.',
    checks: [
      'שטוף סוללת מעבה ובדוק חסימת אוויר במסתור הכביסה',
      'ודא פעולת מאוורר חיצוני בסל"ד מלא',
      'בדוק עודף גז'
    ],
    solution: 'שטיפת מעבה ושחרור זרימת אוויר חיצונית / תיקון מאוורר מעבה.',
    quickTip: 'מזגן במסתור כביסה סגור מקפיץ P5 בשעות הצהריים בקיץ.',
    verified: true
  },
  {
    id: 'elc-mid-f1',
    brand: 'electra',
    brandHe: 'אלקטרה',
    oem: 'midea',
    oemName: 'Midea',
    acTypes: ['wall-inverter', 'mini-central'],
    code: 'F1',
    title: 'תקלת חיישן אוויר חיצוני (T4)',
    severity: 'warning',
    category: 'חיישנים',
    meaning: 'נתק או קצר בחיישן טמפרטורת הסביבה החיצונית.',
    checks: [
      'בדוק חיישן T4 בגב המעבה לקרע/קורוזיה',
      'מדוד התנגדות (10KΩ ב-25°C)'
    ],
    solution: 'החלפת חיישן T4 (10KΩ).',
    quickTip: 'תיקון מהיר של 5 דקות.',
    verified: true
  },
  {
    id: 'elc-mid-f2',
    brand: 'electra',
    brandHe: 'אלקטרה',
    oem: 'midea',
    oemName: 'Midea',
    acTypes: ['wall-inverter', 'mini-central'],
    code: 'F2',
    title: 'תקלת חיישן סוללת מעבה חיצונית (T3)',
    severity: 'warning',
    category: 'חיישנים',
    meaning: 'נתק או קצר בחיישן צנרת המעבה.',
    checks: [
      'בדוק את חיישן T3 בסוללה החיצונית והקונקטור בלוח',
      'מדוד התנגדות (10KΩ ב-25°C)'
    ],
    solution: 'החלפת חיישן T3 והחזרתו לכיס בסוללה.',
    quickTip: 'משפיע גם על הפשרה בחימום.',
    verified: true
  },
  {
    id: 'elc-mid-f3',
    brand: 'electra',
    brandHe: 'אלקטרה',
    oem: 'midea',
    oemName: 'Midea',
    acTypes: ['wall-inverter', 'mini-central'],
    code: 'F3',
    title: 'תקלת חיישן פריקת מדחס (T5)',
    severity: 'warning',
    category: 'חיישנים',
    meaning: 'נתק או קצר בחיישן ראש המדחס.',
    checks: [
      'בדוק את החיישן על צינור הפריקה והקונקטור על הלוח החיצוני',
      'מדוד התנגדות (לרוב 50KΩ ב-25°C)'
    ],
    solution: 'החלפת חיישן פריקה T5.',
    quickTip: 'ב-Midea: F1=T4 (אוויר חוץ), F2=T3 (סוללה חוץ), F3=T5 (פריקה).',
    verified: true
  },

  // =========================================================================
  // Daikin -> הרחבה מלאה ממדריך שירות Daikin Split / SkyAir / VRV
  // =========================================================================
  {
    id: 'dai-a1',
    brand: 'daikin',
    brandHe: 'Daikin',
    oem: 'daikin',
    oemName: 'Daikin מקורי',
    acTypes: ['wall-inverter', 'mini-central', 'multi-vrf'],
    code: 'A1',
    title: 'תקלת כרטיס פיקוד פנימי (Indoor PCB Defect)',
    severity: 'critical',
    category: 'חשמל / אינוורטר',
    meaning: 'תקלה אלקטרונית בלוח היחידה הפנימית או הפרעת רעש חשמלי חזקה.',
    checks: [
      'בצע איפוס מתח מלא ל-5 דקות ובדוק הארקה',
      'בדוק חיבורים רופפים, לחות או סימני שריפה על הכרטיס הפנימי'
    ],
    solution: 'אם איפוס וניקוי חיבורים לא פותרים — החלפת כרטיס פיקוד פנימי.',
    quickTip: 'ודא שאין טפטוף מים מהמאייד על קופסת הפיקוד.',
    verified: true
  },
  {
    id: 'dai-a5',
    brand: 'daikin',
    brandHe: 'Daikin',
    oem: 'daikin',
    oemName: 'Daikin מקורי',
    acTypes: ['wall-inverter', 'mini-central', 'multi-vrf'],
    code: 'A5',
    title: 'הגנת קפיאה (קירור) / בקרת לחץ גבוה (חימום)',
    severity: 'warning',
    category: 'גז ולחץ',
    meaning: 'סוללת המאייד קופאת בקירור או מתחממת יתר על המידה בחימום.',
    checks: [
      'נקה פילטרים פנימיים ובדוק שאין קצר אוויר ביחידה הפנימית',
      'מדוד תרמיסטור סוללה פנימית ובדוק לחצי גז'
    ],
    solution: 'ניקוי פילטרים/סוללה, שחרור זרימת אוויר או טיפול בגז/תרמיסטור.',
    quickTip: 'קצר אוויר בתקרת גבס במיני-מרכזי הוא גורם קלאסי ל-A5.',
    verified: true
  },
  {
    id: 'dai-c4',
    brand: 'daikin',
    brandHe: 'Daikin',
    oem: 'daikin',
    oemName: 'Daikin מקורי',
    acTypes: ['wall-inverter', 'mini-central', 'multi-vrf'],
    code: 'C4',
    title: 'תקלת תרמיסטור סוללה פנימית (Liquid Pipe)',
    severity: 'warning',
    category: 'חיישנים',
    meaning: 'נתק או קצר בחיישן מחליף החום הפנימי.',
    checks: [
      'בדוק קונקטור החיישן על הלוח הפנימי',
      'מדוד התנגדות מול טבלת Daikin (20KΩ ב-25°C)'
    ],
    solution: 'החלפת תרמיסטור הסוללה הפנימית.',
    quickTip: 'חיישני Daikin הם לרוב 20KΩ ב-25°C — לא לשים 10KΩ גנרי!',
    verified: true
  },
  {
    id: 'dai-c9',
    brand: 'daikin',
    brandHe: 'Daikin',
    oem: 'daikin',
    oemName: 'Daikin מקורי',
    acTypes: ['wall-inverter', 'mini-central', 'multi-vrf'],
    code: 'C9',
    title: 'תקלת תרמיסטור אוויר חוזר (Room Temp)',
    severity: 'warning',
    category: 'חיישנים',
    meaning: 'נתק או קצר בחיישן טמפרטורת החדר ביחידה הפנימית.',
    checks: [
      'בדוק קונקטור חיישן אוויר חוזר על הלוח הפנימי',
      'מדוד התנגדות (20KΩ ב-25°C)'
    ],
    solution: 'החלפת תרמיסטור אוויר חוזר (20KΩ).',
    quickTip: 'אם יש שלט קווי BRC1 — בדוק אם החיישן מוגדר לקחת קריאה מהגוף או מהשלט.',
    verified: true
  },
  {
    id: 'dai-e6',
    brand: 'daikin',
    brandHe: 'Daikin',
    oem: 'daikin',
    oemName: 'Daikin מקורי',
    acTypes: ['wall-inverter', 'mini-central', 'multi-vrf'],
    code: 'E6',
    title: 'כשל הנעת מדחס / נעילת מדחס (Compressor Lock)',
    severity: 'critical',
    category: 'חשמל / אינוורטר',
    meaning: 'המדחס לא מצליח להניע עקב נעילה מכנית, נתק פאזה או הפרש לחצים גבוה.',
    checks: [
      'בדוק צמת המדחס והתנגדויות U-V-W + מגר',
      'ודא שברזי השירות פתוחים ושאין לחץ נגדי חריג'
    ],
    solution: 'תיקון צמת מדחס; אם המדחס תפוס מכנית — החלפת מדחס; אחרת כרטיס חיצוני.',
    quickTip: 'המתן 5 דקות בין ניסיונות הנעה כדי שהלחצים יתאזנו.',
    verified: true
  },
  {
    id: 'dai-e7',
    brand: 'daikin',
    brandHe: 'Daikin',
    oem: 'daikin',
    oemName: 'Daikin מקורי',
    acTypes: ['wall-inverter', 'mini-central', 'multi-vrf'],
    code: 'E7',
    title: 'נעילה / עומס יתר במנוע מאוורר חיצוני DC',
    severity: 'critical',
    category: 'מנוע / מאוורר',
    meaning: 'מנוע המאוורר החיצוני תקוע, חסום או צורך זרם חריג.',
    checks: [
      'סובב מדחף חיצוני ביד (מיסבים תפוסים / חפץ זר?)',
      'מדוד התנגדות מנוע DC (ללא קצר!) ובדוק קונקטור על הלוח החיצוני'
    ],
    solution: 'החלפת מנוע מאוורר חיצוני DC (ולוח חיצוני רק אם אין יציאת מתח).',
    quickTip: 'מנוע DC חיצוני מקוצר ב-Daikin שורף את הכרטיס החיצוני — בדוק תמיד התנגדות!',
    verified: true
  },
  {
    id: 'dai-f6',
    brand: 'daikin',
    brandHe: 'Daikin',
    oem: 'daikin',
    oemName: 'Daikin מקורי',
    acTypes: ['wall-inverter', 'mini-central', 'multi-vrf'],
    code: 'F6',
    title: 'בקרת לחץ גבוה / עודף גז בקירור',
    severity: 'warning',
    category: 'גז ולחץ',
    meaning: 'לחץ מעבה גבוה מדי בקירור — לרוב מעודף קרר או מעבה מלוכלך/חסום.',
    checks: [
      'שטוף סוללת מעבה ובדוק מאוורר חיצוני',
      'בדוק לחצי מערכת ו-Subcooling (עודף גז?)'
    ],
    solution: 'ניקוי מעבה או שאיבה ומילוי מחדש במשקל המדויק.',
    quickTip: 'קורה הרבה אחרי שמישהו "הוסיף גז לפי שעון" בלי לשקול.',
    verified: true
  },
  {
    id: 'dai-h6',
    brand: 'daikin',
    brandHe: 'Daikin',
    oem: 'daikin',
    oemName: 'Daikin מקורי',
    acTypes: ['wall-inverter', 'mini-central', 'multi-vrf'],
    code: 'H6',
    title: 'שגיאת חיישן מיקום מדחס (Position Detection)',
    severity: 'critical',
    category: 'חשמל / אינוורטר',
    meaning: 'כרטיס האינוורטר אינו מזהה מיקום רוטור בהנעה.',
    checks: [
      'בדוק צמת המדחס וחיבורי U-V-W (רופפים/שרופים?)',
      'מדוד סלילי מדחס ומגר'
    ],
    solution: 'תיקון צמה/נעלי כבל; אם המדחס תקין — החלפת כרטיס אינוורטר חיצוני.',
    quickTip: 'שכיח כשנעל כבל אחת על ראש המדחס מתרופפת.',
    verified: true
  },
  {
    id: 'dai-h8',
    brand: 'daikin',
    brandHe: 'Daikin',
    oem: 'daikin',
    oemName: 'Daikin מקורי',
    acTypes: ['wall-inverter', 'mini-central', 'multi-vrf'],
    code: 'H8',
    title: 'תקלת חיישן זרם AC/DC (CT Sensor)',
    severity: 'critical',
    category: 'חשמל / אינוורטר',
    meaning: 'חריגה במעגל מדידת הזרם בכרטיס החיצוני או עומס חריג במדחס.',
    checks: [
      'מדוד התנגדויות מדחס ומגר',
      'בדוק מתח הזנה ורכיבי כוח בכרטיס החיצוני'
    ],
    solution: 'החלפת כרטיס חיצוני (לאחר שלילת מדחס מקוצר).',
    quickTip: 'תמיד בדוק מגר מדחס לפני החלפת לוח.',
    verified: true
  },
  {
    id: 'dai-h9',
    brand: 'daikin',
    brandHe: 'Daikin',
    oem: 'daikin',
    oemName: 'Daikin מקורי',
    acTypes: ['wall-inverter', 'mini-central', 'multi-vrf'],
    code: 'H9',
    title: 'תקלת תרמיסטור אוויר חיצוני (R1T)',
    severity: 'warning',
    category: 'חיישנים',
    meaning: 'נתק או קצר בחיישן טמפרטורת הסביבה החיצונית.',
    checks: [
      'בדוק את חיישן R1T בגב המעבה ואת הקונקטור על הלוח',
      'מדוד התנגדות מול טבלת Daikin (20KΩ ב-25°C)'
    ],
    solution: 'החלפת תרמיסטור R1T.',
    quickTip: 'תיקון מהיר ופשוט בגב היחידה החיצונית.',
    verified: true
  },
  {
    id: 'dai-j3',
    brand: 'daikin',
    brandHe: 'Daikin',
    oem: 'daikin',
    oemName: 'Daikin מקורי',
    acTypes: ['wall-inverter', 'mini-central', 'multi-vrf'],
    code: 'J3',
    title: 'תקלת תרמיסטור צינור פריקה (R3T)',
    severity: 'warning',
    category: 'חיישנים',
    meaning: 'נתק או קצר בחיישן ראש המדחס עצמו.',
    checks: [
      'בדוק חיבור תרמיסטור R3T על הלוח החיצוני ושלימות החוט',
      'מדוד התנגדות מול טבלת Daikin'
    ],
    solution: 'החלפת תרמיסטור פריקה R3T.',
    quickTip: 'F3 = טמפרטורת פריקה גבוהה בפועל; J3 = התרמיסטור עצמו מנותק/מקוצר.',
    verified: true
  },
  {
    id: 'dai-j6',
    brand: 'daikin',
    brandHe: 'Daikin',
    oem: 'daikin',
    oemName: 'Daikin מקורי',
    acTypes: ['wall-inverter', 'mini-central', 'multi-vrf'],
    code: 'J6',
    title: 'תקלת תרמיסטור סוללה חיצונית (R2T)',
    severity: 'warning',
    category: 'חיישנים',
    meaning: 'נתק או קצר בחיישן מחליף החום של המעבה.',
    checks: [
      'בדוק את חיישן R2T בסוללת המעבה ואת הקונקטור בלוח',
      'מדוד התנגדות (20KΩ ב-25°C)'
    ],
    solution: 'החלפת תרמיסטור R2T.',
    quickTip: 'תקול לרוב מקורוזיה במגע עם הסוללה החיצונית.',
    verified: true
  },
  {
    id: 'dai-l4',
    brand: 'daikin',
    brandHe: 'Daikin',
    oem: 'daikin',
    oemName: 'Daikin מקורי',
    acTypes: ['wall-inverter', 'mini-central', 'multi-vrf'],
    code: 'L4',
    title: 'התחממות יתר בגוף הקירור של האינוורטר (Heatsink)',
    severity: 'critical',
    category: 'חשמל / אינוורטר',
    meaning: 'טמפרטורת צלעות הקירור של מודול ה-IPM עלתה מעל המותר.',
    checks: [
      'ודא שמאוורר המעבה עובד חזק ושגוף הקירור לא סתום אבק/נוצות',
      'בדוק משחה תרמית והצמדת ה-IPM לצלעות הקירור',
      'בדוק אוורור מסתור כביסה'
    ],
    solution: 'ניקוי גוף הקירור והמעבה + חידוש משחה תרמית; אם חוזר — החלפת כרטיס אינוורטר.',
    quickTip: 'נפוץ בימי שרב כשהמעבה יושב במסתור חנוק.',
    verified: true
  },
  {
    id: 'dai-u2',
    brand: 'daikin',
    brandHe: 'Daikin',
    oem: 'daikin',
    oemName: 'Daikin מקורי',
    acTypes: ['wall-inverter', 'mini-central', 'multi-vrf'],
    code: 'U2',
    title: 'נפילת מתח / מתח יתר במעגל הראשי (DC Bus)',
    severity: 'critical',
    category: 'חשמל / אינוורטר',
    meaning: 'חוסר פאזה, נפילת מתח רשת, פיוז שרוף או קפיצת מתח במעגל הראשי.',
    checks: [
      'מדוד מתח כניסה (230V חד-פאזי או 3×400V תלת-פאזי — בדוק שאין פאזה חסרה!)',
      'בדוק פיוזים וגשר דיודות בכרטיס החיצוני',
      'בדוק מגר מדחס'
    ],
    solution: 'תיקון הזנת חשמל / פאזה חסרה; אם המתח תקין — החלפת כרטיס אינוורטר חיצוני.',
    quickTip: 'בתלת-פאזי, פאזה אחת חסרה במאמ"ת מקפיצה U2 מיד.',
    verified: true
  },
  {
    id: 'dai-u5',
    brand: 'daikin',
    brandHe: 'Daikin',
    oem: 'daikin',
    oemName: 'Daikin מקורי',
    acTypes: ['mini-central', 'multi-vrf'],
    code: 'U5',
    title: 'תקלת תקשורת בין שלט קווי ליחידה פנימית',
    severity: 'warning',
    category: 'תקשורת',
    meaning: 'אבד קשר בין בקר הקיר (P1-P2) ליחידה הפנימית או התנגשות כתובות בין 2 שלטים.',
    checks: [
      'בדוק רציפות והידוק כבל P1-P2 בין השלט ליחידה הפנימית',
      'אם יש 2 שלטים קוויים — ודא שאחד מוגדר Main והשני Sub',
      'בדוק אם יש קצר או הפרעה אלקטרומגנטית מכבל כוח צמוד'
    ],
    solution: 'תיקון כבל P1-P2 / תיקון הגדרת Main-Sub בשלטים.',
    quickTip: 'אל תשחיל כבל שלט P1-P2 באותו צינור עם כבל כוח 230V.',
    verified: true
  },
  {
    id: 'dai-ua',
    brand: 'daikin',
    brandHe: 'Daikin',
    oem: 'daikin',
    oemName: 'Daikin מקורי',
    acTypes: ['mini-central', 'multi-vrf'],
    code: 'UA',
    title: 'אי-התאמת שילוב יחידות פנים/חוץ (Model Mismatch)',
    severity: 'critical',
    category: 'תקשורת',
    meaning: 'חוסר תאימות בין יחידות פנים לחוץ, עודף יחידות פנים, או אי-ביצוע הגדרות שטח לאחר החלפת כרטיס.',
    checks: [
      'ודא התאמת דגמים ותפוקות (כלל 130% ב-Multi/VRV)',
      'אם הוחלף כרטיס — בדוק שהוגדרו כתובות ו-Field Settings כנדרש',
      'בצע איפוס מתח ראשי ל-5 דקות'
    ],
    solution: 'תיקון שילוב היחידות / הגדרה מחדש של הכרטיס וכתובות ה-Multi/VRV.',
    quickTip: 'מופיע כמעט תמיד בהפעלה ראשונה של Multi/VRV או אחרי החלפת כרטיס.',
    verified: true
  },

  // =========================================================================
  // Mitsubishi Electric -> הרחבה מלאה ממדריך שירות Mr. Slim / M-Series
  // =========================================================================
  {
    id: 'mit-e1',
    brand: 'mitsubishi',
    brandHe: 'Mitsubishi',
    oem: 'mitsubishi',
    oemName: 'Mitsubishi Electric מקורי',
    acTypes: ['mini-central', 'multi-vrf'],
    code: 'E1 / E2',
    title: 'תקלת בקר קווי (Remote Controller PCB)',
    severity: 'warning',
    category: 'תקשורת',
    meaning: 'תקלה פנימית בכרטיס הבקר הקווי או בקשר שלו ללוח הפנימי.',
    checks: [
      'נתק חשמל ל-5 דקות ובדוק חיבורי כבל הבקר הקווי',
      'בדוק את הבקר על יחידה אחרת (אם קיימת) לשלילת לוח פנימי'
    ],
    solution: 'תיקון חיווט או החלפת בקר קווי.',
    quickTip: 'קצר בכבל הבקר בתוך הקיר עלול לדמות תקלת בקר.',
    verified: true
  },
  {
    id: 'mit-e5',
    brand: 'mitsubishi',
    brandHe: 'Mitsubishi',
    oem: 'mitsubishi',
    oemName: 'Mitsubishi Electric מקורי',
    acTypes: ['mini-central', 'multi-vrf'],
    code: 'E5',
    title: 'תקלת תקשורת בקר קווי ↔ יחידה פנימית',
    severity: 'warning',
    category: 'תקשורת',
    meaning: 'אבד הקשר בין השלט הקווי ללוח היחידה הפנימית.',
    checks: [
      'בדוק מתח DC (~12V) על הדקי הבקר הקווי ורציפות הכבל',
      'בדוק אם יש חיתוך או קורוזיה בקופסת החיבורים'
    ],
    solution: 'תיקון כבל הבקר הקווי או החלפת בקר/לוח פנימי.',
    quickTip: 'בדוק תמיד קודם מתח על הדקי השלט הקווי.',
    verified: true
  },
  {
    id: 'mit-e7',
    brand: 'mitsubishi',
    brandHe: 'Mitsubishi',
    oem: 'mitsubishi',
    oemName: 'Mitsubishi Electric מקורי',
    acTypes: ['mini-central', 'multi-vrf'],
    code: 'E7 / E8 / E9',
    title: 'שגיאת שידור/קליטה בתקשורת פנים-חוץ',
    severity: 'critical',
    category: 'תקשורת',
    meaning: 'שיבוש תקשורת בין היחידה הפנימית לחיצונית (E8 צד פנים, E9 צד חוץ, E7 התאמה/הפרעה).',
    checks: [
      'נתק מתח ראשי לשתי היחידות בו-זמנית ל-5 דקות',
      'בדוק חיבורי S1-S2-S3 (או TB3/TB7 ב-City Multi) ללא הצלבה והפרעות',
      'מדוד פולסי תקשורת ובדוק פיוזים'
    ],
    solution: 'תיקון כבל תקשורת / הגדרת כתובות / החלפת הכרטיס שאינו משדר.',
    quickTip: 'ב-Mitsubishi תמיד נתק מתח לפנים ולחוץ יחד לפני איפוס.',
    verified: true
  },
  {
    id: 'mit-p1',
    brand: 'mitsubishi',
    brandHe: 'Mitsubishi',
    oem: 'mitsubishi',
    oemName: 'Mitsubishi Electric מקורי',
    acTypes: ['wall-inverter', 'mini-central', 'multi-vrf'],
    code: 'P1',
    title: 'תקלת חיישן אוויר חוזר (Intake Sensor TH1)',
    severity: 'warning',
    category: 'חיישנים',
    meaning: 'נתק או קצר בתרמיסטור יניקת האוויר הפנימי.',
    checks: [
      'בדוק קונקטור CN20 על הלוח הפנימי',
      'מדוד התנגדות התרמיסטור מול טבלת מיצובישי (10KΩ ב-25°C)'
    ],
    solution: 'החלפת תרמיסטור אוויר חוזר TH1.',
    quickTip: 'בדוק שהקונקטור CN20 יושב לחוץ עד הקליק.',
    verified: true
  },
  {
    id: 'mit-p2',
    brand: 'mitsubishi',
    brandHe: 'Mitsubishi',
    oem: 'mitsubishi',
    oemName: 'Mitsubishi Electric מקורי',
    acTypes: ['wall-inverter', 'mini-central', 'multi-vrf'],
    code: 'P2',
    title: 'תקלת חיישן צנרת נוזל פנימי (TH2)',
    severity: 'warning',
    category: 'חיישנים',
    meaning: 'נתק או קצר בחיישן צנרת המאייד (TH2).',
    checks: [
      'בדוק קונקטור CN21 על הלוח הפנימי',
      'מדוד התנגדות התרמיסטור (10KΩ ב-25°C)'
    ],
    solution: 'החלפת תרמיסטור TH2 והחזרתו לכיס הנחושת.',
    quickTip: 'תיקון נפוץ ומהיר ביחידות מתועלות.',
    verified: true
  },
  {
    id: 'mit-p4',
    brand: 'mitsubishi',
    brandHe: 'Mitsubishi',
    oem: 'mitsubishi',
    oemName: 'Mitsubishi Electric מקורי',
    acTypes: ['mini-central', 'multi-vrf'],
    code: 'P4',
    title: 'תקלת חיישן ניקוז / קונקטור מצוף פתוח',
    severity: 'warning',
    category: 'ניקוז',
    meaning: 'נתק במעגל מפסק המצוף או קונקטור משוחרר בלוח הפנימי.',
    checks: [
      'בדוק שהקונקטור של המצוף מחובר ללוח הפנימי',
      'מדוד רציפות על מפסק המצוף ובדוק מפלס מים באמבטיה'
    ],
    solution: 'חיבור/החלפת מפסק המצוף וניקוי מערכת הניקוז.',
    quickTip: 'P4 = נתק במצוף עצמו; P5 = האמבטיה מלאה/משאבה לא שואבת.',
    verified: true
  },
  {
    id: 'mit-p9',
    brand: 'mitsubishi',
    brandHe: 'Mitsubishi',
    oem: 'mitsubishi',
    oemName: 'Mitsubishi Electric מקורי',
    acTypes: ['wall-inverter', 'mini-central', 'multi-vrf'],
    code: 'P9',
    title: 'תקלת חיישן צנרת גז/מעבה פנימי (TH5)',
    severity: 'warning',
    category: 'חיישנים',
    meaning: 'נתק או קצר בחיישן TH5 ביחידה הפנימית.',
    checks: [
      'בדוק חיבור TH5 בלוח הפנימי',
      'מדוד התנגדות מול טבלת היצרן'
    ],
    solution: 'החלפת תרמיסטור TH5.',
    quickTip: 'שכיח ביחידות Mr. Slim אחרי שטיפה אגרסיבית שפגעה בחוט.',
    verified: true
  },
  {
    id: 'mit-u3',
    brand: 'mitsubishi',
    brandHe: 'Mitsubishi',
    oem: 'mitsubishi',
    oemName: 'Mitsubishi Electric מקורי',
    acTypes: ['wall-inverter', 'mini-central', 'multi-vrf'],
    code: 'U3',
    title: 'נתק/קצר בתרמיסטור פריקה חיצוני (TH4)',
    severity: 'warning',
    category: 'חיישנים',
    meaning: 'חיישן טמפרטורת הפריקה ביחידה החיצונית מנותק או מקוצר.',
    checks: [
      'בדוק את קונקטור TH4 על לוח היחידה החיצונית',
      'מדוד התנגדות מול טבלת מיצובישי'
    ],
    solution: 'החלפת חיישן TH4.',
    quickTip: 'U2 = חום פריקה גבוה בפועל; U3 = החיישן עצמו תקול/מנותק.',
    verified: true
  },
  {
    id: 'mit-u5',
    brand: 'mitsubishi',
    brandHe: 'Mitsubishi',
    oem: 'mitsubishi',
    oemName: 'Mitsubishi Electric מקורי',
    acTypes: ['wall-inverter', 'mini-central', 'multi-vrf'],
    code: 'U5',
    title: 'התחממות יתר בגוף הקירור של ה-IPM (Heatsink)',
    severity: 'critical',
    category: 'חשמל / אינוורטר',
    meaning: 'צלעות הקירור של מודול האינוורטר התחממו מעל הגבול הבטוח.',
    checks: [
      'בדוק פעולת מאוורר חיצוני וניקיון גוף הקירור מאבק',
      'בדוק משחה תרמית והצמדת ה-IPM',
      'בדוק אוורור מסביב למעבה'
    ],
    solution: 'ניקוי גוף קירור/מעבה וחידוש משחה תרמית; אם חוזר — החלפת כרטיס אינוורטר.',
    quickTip: 'חום קיצוני במסתור כביסה סגור מקפיץ U5 בקיץ.',
    verified: true
  },
  {
    id: 'mit-u6',
    brand: 'mitsubishi',
    brandHe: 'Mitsubishi',
    oem: 'mitsubishi',
    oemName: 'Mitsubishi Electric מקורי',
    acTypes: ['wall-inverter', 'mini-central', 'multi-vrf'],
    code: 'U6',
    title: 'זרם יתר במדחס / תקלת מודול IPM',
    severity: 'critical',
    category: 'חשמל / אינוורטר',
    meaning: 'ניתוק הגנה עקב זרם חריג במדחס או קצר במודול ההספק.',
    checks: [
      'נתק מדחס ומדוד התנגדות סלילים U-V-W + מגר 500V',
      'ודא שברזי השירות פתוחים ושאין עומס לחץ חריג'
    ],
    solution: 'החלפת מדחס אם מקוצר/נעול; אם תקין — החלפת כרטיס אינוורטר חיצוני.',
    quickTip: 'בדוק תמיד מגר לפני החלפת לוח אינוורטר.',
    verified: true
  },
  {
    id: 'mit-u8',
    brand: 'mitsubishi',
    brandHe: 'Mitsubishi',
    oem: 'mitsubishi',
    oemName: 'Mitsubishi Electric מקורי',
    acTypes: ['wall-inverter', 'mini-central', 'multi-vrf'],
    code: 'U8',
    title: 'עצירת הגנה במנוע מאוורר חיצוני',
    severity: 'critical',
    category: 'מנוע / מאוורר',
    meaning: 'מנוע המאוורר החיצוני נעול, חסום או צורך זרם יתר.',
    checks: [
      'בדוק סיבוב חופשי של מדחף המעבה ביד',
      'בדוק קונקטור מנוע ומדוד התנגדויות סלילים (ללא קצר)'
    ],
    solution: 'החלפת מנוע מאוורר חיצוני (או לוח חיצוני אם אין מתח יציאה).',
    quickTip: 'מנוע DC מקוצר עלול לשרוף את הכרטיס החדש — חובה למדוד התנגדות.',
    verified: true
  },
  {
    id: 'mit-u9',
    brand: 'mitsubishi',
    brandHe: 'Mitsubishi',
    oem: 'mitsubishi',
    oemName: 'Mitsubishi Electric מקורי',
    acTypes: ['wall-inverter', 'mini-central', 'multi-vrf'],
    code: 'U9',
    title: 'חריגת מתח במעגל הראשי / חיישן זרם',
    severity: 'critical',
    category: 'חשמל / אינוורטר',
    meaning: 'מתח יתר, תת-מתח, חוסר פאזה או שגיאת סנכרון במעגל הראשי.',
    checks: [
      'מדוד מתח כניסה (230V / 3×400V — בדוק פאזה חסרה)',
      'בדוק הידוק מהדקי הכוח ופיוזים במעבה'
    ],
    solution: 'תיקון הזנת החשמל; אם המתח תקין — החלפת כרטיס כוח חיצוני.',
    quickTip: 'בתלת-פאזי בדוק תמיד כל 3 הפאזות תחת עומס.',
    verified: true
  },
  {
    id: 'mit-up',
    brand: 'mitsubishi',
    brandHe: 'Mitsubishi',
    oem: 'mitsubishi',
    oemName: 'Mitsubishi Electric מקורי',
    acTypes: ['wall-inverter', 'mini-central', 'multi-vrf'],
    code: 'UP',
    title: 'ניתוק הגנת זרם יתר במדחס (Overcurrent / Lock)',
    severity: 'critical',
    category: 'חשמל / אינוורטר',
    meaning: 'זרם נעילה או עומס יתר קיצוני במדחס.',
    checks: [
      'ודא ברזי שירות פתוחים ולחצי גז תקינים',
      'מדוד התנגדות סלילי מדחס ובידוד להארקה (מגר)'
    ],
    solution: 'שחרור חסימה/פתיחת ברזים; במדחס תפוס — החלפת מדחס.',
    quickTip: 'נפוץ מאוד כשהמדחס מניע מול ברז שירות סגור בהתקנה חדשה.',
    verified: true
  }
];
