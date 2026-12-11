// מאגר קודי תקלה מאומתים מחולק בצורה היררכית: מותג (יבואן) -> יצרן מקור (OEM) -> סוג מזגן
import { EXTRA_ERROR_CODES } from './error-codes-extra.js';
import { WAVE2_ERROR_CODES } from './error-codes-wave2.js';
import { WAVE3_ERROR_CODES } from './error-codes-wave3.js';

export const AC_TYPES = [
  { id: 'all', name: 'כל הסוגים' },
  { id: 'wall-inverter', name: 'עילי אינוורטר' },
  { id: 'wall-onoff', name: 'עילי On/Off' },
  { id: 'mini-central', name: 'מיני-מרכזי / מתועל' },
  { id: 'multi-vrf', name: 'מולטי / VRF' }
];

export const BRAND_CATALOG = [
  {
    id: 'tadiran',
    name: 'תדיראן',
    oems: [
      {
        id: 'gree',
        name: 'Gree',
        models: 'Alpha, Swift, Supreme, Joy, Wind (מיני-מרכזי)',
        identifyTip: 'זיהוי Gree בתדיראן: מדבקת דגם עם קידומת GWH/GUD, שלט YB1F/YAP1F, וקודי תקלה E1–E6, F0–F2, H3, H5, H6, C5.'
      },
      {
        id: 'haier',
        name: 'Haier (האייר)',
        models: 'דגמי Haier OEM (עילי אינוורטר / מולטי)',
        identifyTip: 'זיהוי Haier: קוד E7 לתקשורת פנים-חוץ, קודי F1–F4, F6, F12, F25 לתקלות מעבה ואינוורטר.'
      }
    ]
  },
  {
    id: 'electra',
    name: 'אלקטרה',
    oems: [
      {
        id: 'aux',
        name: 'AUX',
        models: 'Classic Inverter, Relax, Go (עילי)',
        identifyTip: 'זיהוי AUX באלקטרה: E1 = רגש אוויר חוזר (עובד זמנית ב-I FEEL), E3 = רגש סוללה פנימית, E5 = תקשורת, F1–F3 = מודול/PFC/מדחס.'
      },
      {
        id: 'midea',
        name: 'Midea',
        models: 'דגמי אינוורטר חדשים / Xtreme / מיני-מרכזי',
        identifyTip: 'זיהוי Midea באלקטרה: E0 = EEPROM, E1/EL01 = תקשורת פנים-חוץ, EC = דליפת גז, P0/P1/P4 = הגנות אינוורטר/מתח/מדחס.'
      }
    ]
  },
  {
    id: 'tornado',
    name: 'טורנדו',
    oems: [
      {
        id: 'aux',
        name: 'AUX (עילי אינוורטר)',
        models: 'Legend, Master, X-EU, Super (עילי אינוורטר)',
        identifyTip: 'זיהוי AUX בטורנדו עילי: E1 = רגש חדר, E2 = רגש סוללה חיצונית, E3 = רגש סוללה פנימית, E4 = מפוח פנימי, E5 = תקשורת פנים-חוץ.'
      },
      {
        id: 'midea',
        name: 'Midea (מיני-מרכזי / Top)',
        models: 'מיני-מרכזי אינוורטר, Top, Multi',
        identifyTip: 'זיהוי Midea בטורנדו מיני-מרכזי: E2 = תקשורת פנים-חוץ, E4 = רגש חוץ T4, E5 = הגנת מתח מדחס, EC = חוסר גז, P0/P1/P4 = הגנות מדחס/לחץ.'
      },
      {
        id: 'hisense',
        name: 'Hisense (הייסנס)',
        models: 'דגמי Hisense OEM (קודים 33/36/38/39 או E/F)',
        identifyTip: 'זיהוי Hisense: קודים דו-ספרתיים 33 (חיישן), 36 (תקשורת), 38 (EEPROM), 39 (מפוח), או קודי E1–E7 / F1–F4 בדגמי PAC.'
      }
    ]
  },
  {
    id: 'lg',
    name: 'LG',
    oems: [
      {
        id: 'lg',
        name: 'LG מקורי',
        models: 'Dual Inverter, Artcool, Multi-F, מתועל',
        identifyTip: 'זיהוי LG: כל קודי התקלה בפורמט CH (או מספר הבהובי LED): CH01–CH10 פנים/תקשורת, CH21–CH38 מדחס/גז, CH41–CH67 חיישנים ומאוורר חוץ.'
      }
    ]
  },
  {
    id: 'samsung',
    name: 'Samsung',
    oems: [
      {
        id: 'samsung',
        name: 'Samsung מקורי',
        models: 'WindFree, Triangle, Multi FJM, DVM',
        identifyTip: 'זיהוי Samsung: קודי E תלת-ספרתיים: E1xx יחידה פנימית, E2xx חיישני חוץ/תקשורת, E4xx מדחס/IPM/מתח, E554 דליפת גז.'
      }
    ]
  },
  {
    id: 'daikin',
    name: 'Daikin',
    oems: [
      {
        id: 'daikin',
        name: 'Daikin מקורי',
        models: 'Split, SkyAir, Multi-Split, VRV',
        identifyTip: 'קודי Daikin רשמיים: A = יחידה פנימית, E/F/L = יחידה חיצונית ומדחס, U = מערכת/גז/תקשורת (U0 חוסר גז, U4 תקשורת F1-F2).'
      }
    ]
  },
  {
    id: 'mitsubishi',
    name: 'Mitsubishi',
    oems: [
      {
        id: 'mitsubishi',
        name: 'Mitsubishi Electric מקורי',
        models: 'Mr. Slim, M-Series, Multi',
        identifyTip: 'קודי Mitsubishi רשמיים: E6 = תקשורת S1-S2-S3, P5/P6/P8 = ניקוז/קפיאה/צנרת, U1/U2/U4 = לחץ גבוה/פריקה/חיישני חוץ.'
      }
    ]
  },
  {
    id: 'fujitsu',
    name: 'Fujitsu',
    oems: [
      {
        id: 'fujitsu',
        name: 'Fujitsu General מקורי',
        models: 'Split Inverter, General, Multi, VRF',
        identifyTip: 'קודי Fujitsu רשמיים: E11/E12 תקשורת, E41/E42 רגשי פנים, E62/E63 אינוורטר, E71–E73 רגשי חוץ, E97 מאוורר DC, EA1 פריקה ≥110°C.'
      }
    ]
  },
  {
    id: 'family',
    name: 'פמילי / TCL',
    oems: [
      {
        id: 'tcl',
        name: 'TCL',
        models: 'Family Inverter / On-Off, TCL Split',
        identifyTip: 'זיהוי Family/TCL: E0 תקשורת L-N-S, E1 רגש חדר, E2 רגש סוללה פנים, E3 רגש חוץ, E4 חוסר גז, E6 מפוח, EC תקשורת מעבה, P0–P6 הגנות.'
      }
    ]
  },
  {
    id: 'amcor',
    name: 'אמקור',
    oems: [
      {
        id: 'amcor-oem',
        name: 'Gree / OEM',
        models: 'Amcor Split / Inverter / מיני-מרכזי',
        identifyTip: 'זיהוי Amcor: E1 רגש חדר (תומך iFeel), E2 רגש סוללה, E4 מפוח, E5/E6 תקשורת, EC חוסר גז, P0/P1/P4 הגנות חום, לחץ ו-IPM.'
      }
    ]
  }
];

export const CATEGORIES = [
  'הכל',
  'תקשורת',
  'גז ולחץ',
  'חיישנים',
  'חשמל / אינוורטר',
  'מנוע / מאוורר',
  'ניקוז'
];

export const BASE_ERROR_CODES = [
  // =========================================================================
  // תדיראן -> Gree (עילי אינוורטר / עילי On-Off / מיני-מרכזי)
  // =========================================================================
  {
    id: 'tad-gree-e1',
    brand: 'tadiran',
    brandHe: 'תדיראן',
    oem: 'gree',
    oemName: 'Gree',
    acTypes: ['wall-inverter', 'wall-onoff', 'mini-central'],
    code: 'E1',
    title: 'הגנת לחץ גבוה במערכת (HP Protection)',
    severity: 'critical',
    category: 'גז ולחץ',
    meaning: 'לחץ הפריקה במעבה חרג מהסף המותר עקב מעבה סתום, חסימת אוורור, מאוורר חיצוני תקול, עודף גז או ברז שירות סגור חלקית.',
    checks: [
      'ודא שברזי השירות (נוזל וגז) פתוחים עד הסוף ושאין חסימת אוויר במסתור הכביסה',
      'בדוק ניקיון סוללת המעבה — שטוף בלחץ מים אם סתומה',
      'ודא שמאוורר המעבה מסתובב בסל"ד מלא (מדוד קבל מאוורר ב-µF או מנוע DC)',
      'חבר שעון לחץ: לחץ חריג + תת-קירור גבוה = עודף גז או אוויר במערכת',
      'בדוק רציפות על פרסוסטט לחץ גבוה (HP Switch) במנוחה'
    ],
    solution: 'ניקוי יסודי של סוללת המעבה ושחרור זרימת אוויר. החלפת קבל מאוורר אם ירד מעל 15%. בעודף גז: שאיבה ומילוי לפי משקל.',
    quickTip: 'ביום חמסין (40°C+) מעבה מלוכלך מקפיץ E1 תוך דקות — שטיפת מים פותרת את רוב המקרים.',
    verified: true
  },
  {
    id: 'tad-gree-e2',
    brand: 'tadiran',
    brandHe: 'תדיראן',
    oem: 'gree',
    oemName: 'Gree',
    acTypes: ['wall-inverter', 'wall-onoff', 'mini-central'],
    code: 'E2',
    title: 'הגנת קפיאה בסוללה הפנימית (Anti-Freeze)',
    severity: 'warning',
    category: 'גז ולחץ',
    meaning: 'טמפרטורת סוללת המאייד ירדה לסף קפאון והמזגן עצר מדחס למניעת קרח.',
    checks: [
      'בדוק ונקה פילטרים סתומים וסוללת מאייד מלוכלכת',
      'ודא מהירות תקינה של המאיץ הפנימי (ובמיני-מרכזי: שאין תריסים סגורים)',
      'חבר שעון לחץ יניקה (LP): לחץ מתחת ל-100 PSI (R410A/R32 בקירור) = חוסר גז',
      'מדוד התנגדות רגש סוללה פנימית (20KΩ ב-25°C ברוב דגמי Gree)'
    ],
    solution: 'ניקוי פילטרים/סוללה. אם יש קרח על הצינור הדק — איתור דליפה בפליירים, תיקון ומילוי גז. אם הסוללה לא קפואה — החלפת רגש סוללה.',
    quickTip: 'קרח על הצינור הדק ביציאה מהמעבה = חוסר גז כמעט ודאי.',
    verified: true
  },
  {
    id: 'tad-gree-e3',
    brand: 'tadiran',
    brandHe: 'תדיראן',
    oem: 'gree',
    oemName: 'Gree',
    acTypes: ['wall-inverter', 'wall-onoff', 'mini-central'],
    code: 'E3',
    title: 'הגנת לחץ נמוך על המדחס (LP Protection)',
    severity: 'critical',
    category: 'גז ולחץ',
    meaning: 'לחץ יניקה נמוך מהסף המותר — לרוב דליפת גז, קיפול בצנרת או פרסוסטט LP תקול.',
    checks: [
      'חבר שעון לחץ ומדוד לחץ סטטי ולחץ עבודה',
      'חפש כתמי שמן ובדוק דליפות בחיבורי פלייר (פנים וחוץ) ובוונטיל השירות',
      'בדוק שאין קיפול (Kink) בצנרת הנחושת',
      'בדוק רציפות על פרסוסטט LP והחיווט לכרטיס החיצוני'
    ],
    solution: 'תיקון הדליפה (חידוש פלייר / החלפת ליבת וונטיל), בדיקת חנקן, ואקום עמוק ומילוי גז לפי משקל מהמדבקה.',
    quickTip: 'אל תמלא גז לפני בדיקת הפליירים מאחורי היחידה הפנימית.',
    verified: true
  },
  {
    id: 'tad-gree-e4',
    brand: 'tadiran',
    brandHe: 'תדיראן',
    oem: 'gree',
    oemName: 'Gree',
    acTypes: ['wall-inverter', 'mini-central'],
    code: 'E4',
    title: 'טמפרטורת פריקה גבוהה בראש המדחס',
    severity: 'critical',
    category: 'גז ולחץ',
    meaning: 'חיישן ראש המדחס (Discharge) מדד התחממות יתר (>115°C).',
    checks: [
      'בדוק חוסר גז (הגז החוזר מקרר את המדחס)',
      'בדוק אוורור וניקיון סוללת המעבה ופעולת מאוורר חיצוני',
      'מדוד התנגדות חיישן פריקה (50KΩ ב-25°C ב-Gree)',
      'בדוק סתימה בקפילר / שסתום התפשטות אלקטרוני (EEV)'
    ],
    solution: 'תיקון דליפה ומילוי גז במשקל או ניקוי מעבה. אם הטמפרטורה הפיזית בצינור הפריקה תקינה (~75°C) — להחליף חיישן פריקה.',
    quickTip: 'מדחום מגע/IR על צינור הפריקה מבדיל בשנייה בין חוסר גז לחיישן מזייף.',
    verified: true
  },
  {
    id: 'tad-gree-e5',
    brand: 'tadiran',
    brandHe: 'תדיראן',
    oem: 'gree',
    oemName: 'Gree',
    acTypes: ['wall-inverter', 'mini-central'],
    code: 'E5',
    title: 'הגנת זרם יתר / נפילת מתח (AC Overcurrent)',
    severity: 'critical',
    category: 'חשמל / אינוורטר',
    meaning: 'צריכת זרם חריגה במדחס או מתח רשת נמוך/לא יציב תחת עומס.',
    checks: [
      'מדוד מתח הזנה תחת עומס (תקין: 207V–253V)',
      'מדוד זרם מדחס בצבת אמפרמטר מול הנתון על המדבקה (RLA)',
      'בדוק מגעים שרופים/רופפים בשקע, במאמ"ת או במהדקי הטרמינל',
      'בדוק ניקיון מעבה ומאוורר חיצוני'
    ],
    solution: 'תיקון שקע/קו הזנה רופף. אם המתח תקין והזרם קופץ גבוה — שטיפת מעבה או בדיקת מדחס/קבל.',
    quickTip: 'שקע ישן או מפצל מפילים מתח מתחת ל-195V בהנעה ומקפיצים E5.',
    verified: true
  },
  {
    id: 'tad-gree-e6',
    brand: 'tadiran',
    brandHe: 'תדיראן',
    oem: 'gree',
    oemName: 'Gree',
    acTypes: ['wall-inverter', 'mini-central', 'multi-vrf'],
    code: 'E6',
    title: 'תקלת תקשורת בין יחידת פנים ליחידת חוץ',
    severity: 'critical',
    category: 'תקשורת',
    meaning: 'אין חילופי נתונים תקינים על קו הפיקוד בין הכרטיס הפנימי לחיצוני.',
    checks: [
      'בצע איפוס מתח מלא מהמאמ"ת למשך 5 דקות',
      'ודא 230V בכניסת המעבה ובדוק פיוזים על הכרטיס החיצוני (20A / 3.15A)',
      'בדוק רציפות וחיבור נכון של כבל התקשורת (גיד 3 / COM) ללא הצלבה או רטיבות',
      'מדוד מתח DC מתנדנד (פולסים 5V–24V) בין אפס (N) לגיד התקשורת'
    ],
    solution: 'תיקון כבל תקשורת / הידוק מהדקים. אם הכרטיס החיצוני כבוי למרות 230V — החלפת כרטיס חיצוני.',
    quickTip: 'בהתקנה חדשה: 80% מהמקרים הם הצלבת גידים או גיד משוחרר.',
    verified: true
  },
  {
    id: 'tad-gree-f0',
    brand: 'tadiran',
    brandHe: 'תדיראן',
    oem: 'gree',
    oemName: 'Gree',
    acTypes: ['wall-inverter', 'mini-central'],
    code: 'F0',
    title: 'התראת חוסר קרר (גז) / דליפה במערכת',
    severity: 'critical',
    category: 'גז ולחץ',
    meaning: 'המאייד אינו מתקרר למרות עבודת מדחס — מעיד על מחסור משמעותי בגז או סתימה.',
    checks: [
      'חבר שעון לחץ ובדוק לחץ עבודה (R410A/R32 בקירור ~115–140 PSI)',
      'בדוק דליפות בפליירים, בוונטיל השירות ובסוללות',
      'ודא שהמדחס דוחס (בדיקת זרם בצבת)'
    ],
    solution: 'איתור ותיקון הדליפה, ואקום עמוק ומילוי גז לפי משקל יצרן. איפוס מתח 3 דקות בסיום.',
    quickTip: 'במזגני R32 ממלאים תמיד לפי משקל מדויק.',
    verified: true
  },
  {
    id: 'tad-gree-f1',
    brand: 'tadiran',
    brandHe: 'תדיראן',
    oem: 'gree',
    oemName: 'Gree',
    acTypes: ['wall-inverter', 'wall-onoff', 'mini-central'],
    code: 'F1',
    title: 'תקלה ברגש טמפרטורת חדר (אוויר חוזר)',
    severity: 'warning',
    category: 'חיישנים',
    meaning: 'נתק או קצר ברגש האוויר החוזר (Ambient NTC) ביחידה הפנימית.',
    checks: [
      'בדוק שהקונקטור של הרגש יושב היטב על הכרטיס הפנימי',
      'מדוד התנגדות ברב-מודד (15KΩ ב-25°C בדגמי Gree)',
      'חמם ביד וודא שההתנגדות יורדת בצורה חלקה'
    ],
    solution: 'החלפת רגש טמפרטורת חדר בערך 15KΩ וניקוי הקונקטור.',
    quickTip: 'החזק בתיק רגשים 15KΩ (Gree) ו-10KΩ (Midea/AUX) — תיקון של 5 דקות.',
    verified: true
  },
  {
    id: 'tad-gree-f2',
    brand: 'tadiran',
    brandHe: 'תדיראן',
    oem: 'gree',
    oemName: 'Gree',
    acTypes: ['wall-inverter', 'wall-onoff', 'mini-central'],
    code: 'F2',
    title: 'תקלה ברגש סוללת המאייד (Pipe Sensor)',
    severity: 'warning',
    category: 'חיישנים',
    meaning: 'נתק או קצר ברגש הנחושת שבכיס הסוללה הפנימית.',
    checks: [
      'שלוף את הרגש מהכיס בסוללה ובדוק קורוזיה או קרע',
      'מדוד התנגדות (20KΩ ב-25°C ב-Gree)',
      'בדוק את הקונקטור על ה-PCB הפנימי'
    ],
    solution: 'החלפת רגש סוללת המאייד והחזרתו עמוק לתוך שרוול הנחושת.',
    quickTip: 'רגש שלא יושב עמוק בכיס הנחושת יזייף קריאות קפיאה.',
    verified: true
  },
  {
    id: 'tad-gree-h3',
    brand: 'tadiran',
    brandHe: 'תדיראן',
    oem: 'gree',
    oemName: 'Gree',
    acTypes: ['wall-inverter', 'wall-onoff', 'mini-central'],
    code: 'H3',
    title: 'הגנת עומס יתר תרמי במדחס (Overload)',
    severity: 'critical',
    category: 'חשמל / אינוורטר',
    meaning: 'מגן העומס התרמי של המדחס (OVP) נפתח עקב התחממות או מאמץ יתר.',
    checks: [
      'לאחר קירור המדחס מדוד רציפות על ה-OVP',
      'בדוק ניקיון מעבה ופעולת מאוורר חיצוני',
      'מדוד התנגדות סלילי מדחס (U-V-W) ובידוד להארקה (מגר)'
    ],
    solution: 'ניקוי מעבה / תיקון מאוורר / איזון גז. אם ה-OVP פתוח גם כשהמדחס קר — להחליף OVP.',
    quickTip: 'מדחס לוהט שמושך זרם נעילה (LRA) מעיד לרוב על מדחס תפוס מכנית.',
    verified: true
  },
  {
    id: 'tad-gree-h5',
    brand: 'tadiran',
    brandHe: 'תדיראן',
    oem: 'gree',
    oemName: 'Gree',
    acTypes: ['wall-inverter', 'mini-central', 'multi-vrf'],
    code: 'H5',
    title: 'הגנת מודול כוח IPM בכרטיס החיצוני',
    severity: 'critical',
    category: 'חשמל / אינוורטר',
    meaning: 'מודול ה-IPM בכרטיס המעבה זיהה התחממות יתר, קצר במוצא או זרם חריג.',
    checks: [
      'בדוק מאוורר מעבה וניקיון גוף הקירור של הכרטיס',
      'נתק צמת מדחס ומדוד התנגדויות U-V-W (חייבות להיות שוות) + מגר לאדמה',
      'בדוק מתח הזנה 230V תחת עומס ומשחה תרמית על ה-IPM'
    ],
    solution: 'אם המדחס מקוצר — החלפת מדחס. אם המדחס תקין ו-H5 חוזר מיד — החלפת כרטיס מעבה.',
    quickTip: 'לעולם אל תחליף כרטיס אינוורטר בלי בדיקת מגר למדחס!',
    verified: true
  },
  {
    id: 'tad-gree-h6',
    brand: 'tadiran',
    brandHe: 'תדיראן',
    oem: 'gree',
    oemName: 'Gree',
    acTypes: ['wall-inverter', 'wall-onoff', 'mini-central'],
    code: 'H6',
    title: 'אין משוב מהירות ממנוע המפוח הפנימי (PG)',
    severity: 'warning',
    category: 'מנוע / מאוורר',
    meaning: 'הכרטיס הפנימי אינו מקבל אות סיבוב (Hall/PG) מהמאיץ הפנימי.',
    checks: [
      'נתק חשמל וסובב את המאיץ ביד (לא תקוע/עמוס עובש?)',
      'בדוק שני קונקטורים על הכרטיס (מתח מנוע + משוב PG)',
      'במנוע AC: מדוד קבל מפוח (1.2–2.5µF). במנוע DC: מדוד 310V DC ו-15V DC ביציאת הכרטיס'
    ],
    solution: 'החלפת קבל מפוח (ב-AC) או החלפת מנוע מפוח פנימי. אם אין מתח מהכרטיס — החלפת כרטיס פנימי.',
    quickTip: 'קבל מפוח חלש על הכרטיס הוא הפתרון הזול והנפוץ ביותר ל-H6.',
    verified: true
  },
  {
    id: 'tad-gree-c5',
    brand: 'tadiran',
    brandHe: 'תדיראן',
    oem: 'gree',
    oemName: 'Gree',
    acTypes: ['wall-inverter', 'wall-onoff'],
    code: 'C5',
    title: 'תקלת מגשר (Jumper Cap) בכרטיס הפנימי',
    severity: 'warning',
    category: 'חשמל / אינוורטר',
    meaning: 'הכרטיס הפנימי לא מזהה את פלג הקידוד (Jumper) או שהותקן פלג שגוי.',
    checks: [
      'בדוק שהג\'אמפר (פלג 2 פינים) יושב היטב על הכרטיס הפנימי',
      'לאחר החלפת כרטיס — ודא שהעברת את הג\'אמפר המקורי מהכרטיס הישן'
    ],
    solution: 'העברת הג\'אמפר המקורי, ניקוי מגעים ואיפוס מתח.',
    quickTip: 'קורה כמעט תמיד מיד אחרי החלפת כרטיס פנימי כששוכחים את הג\'אמפר.',
    verified: true
  },

  // =========================================================================
  // תדיראן -> Haier (עילי אינוורטר / מולטי)
  // =========================================================================
  {
    id: 'tad-haier-e7',
    brand: 'tadiran',
    brandHe: 'תדיראן',
    oem: 'haier',
    oemName: 'Haier (האייר)',
    acTypes: ['wall-inverter', 'multi-vrf'],
    code: 'E7',
    title: 'תקלת תקשורת פנים-חוץ (Haier Comm Fault)',
    severity: 'critical',
    category: 'תקשורת',
    meaning: 'אובדן תקשורת בין היחידה הפנימית לחיצונית למשך מעל 2 דקות.',
    checks: [
      'בדוק מתח הזנה 230V במעבה ופיוזים על הכרטיס החיצוני',
      'בדוק רציפות והידוק כבל התקשורת בין פנים לחוץ (ללא הצלבת גידים)',
      'מדוד תנודות מתח DC על קו התקשורת ובדוק סימני שריפה על הלוחות'
    ],
    solution: 'תיקון כבל בין-יחידות או פיוז. אם הכבל תקין ואין שידור — החלפת כרטיס חיצוני/פנימי.',
    quickTip: 'ב-Haier קוד התקשורת הוא E7 (בניגוד ל-E6 ב-Gree) — זיהוי מיידי של יצרן המקור.',
    verified: true
  },
  {
    id: 'tad-haier-f1',
    brand: 'tadiran',
    brandHe: 'תדיראן',
    oem: 'haier',
    oemName: 'Haier (האייר)',
    acTypes: ['wall-inverter', 'multi-vrf'],
    code: 'F1',
    title: 'הגנת מודול אינוורטר IPM (Haier)',
    severity: 'critical',
    category: 'חשמל / אינוורטר',
    meaning: 'מודול ה-IPM בכרטיס החיצוני הפעיל הגנה עקב קצר, זרם יתר או התחממות.',
    checks: [
      'מדוד התנגדות סלילי מדחס (U-V-W) ובידוד להארקה (מגר)',
      'בדוק סדר חיווט המדחס וניקיון סוללת המעבה / מאוורר חיצוני',
      'בדוק משחה תרמית והצמדת גוף הקירור של מודול ה-IPM'
    ],
    solution: 'ניקוי מעבה/תיקון חיווט מדחס. אם המדחס תקין במגר — החלפת כרטיס אינוורטר חיצוני.',
    quickTip: 'שים לב: ב-Gree קוד F1 הוא רגש חדר, אבל ב-Haier קוד F1 הוא הגנת IPM חיצונית!',
    verified: true
  },
  {
    id: 'tad-haier-f2',
    brand: 'tadiran',
    brandHe: 'תדיראן',
    oem: 'haier',
    oemName: 'Haier (האייר)',
    acTypes: ['wall-inverter', 'multi-vrf'],
    code: 'F2',
    title: 'זרם יתר רגעי במדחס (Over-Current)',
    severity: 'critical',
    category: 'חשמל / אינוורטר',
    meaning: 'זיהוי קפיצת זרם חדה במדחס (מדחס נעול, עודף גז או נפילת מתח חריפה).',
    checks: [
      'בדוק לחצי מערכת (עודף גז או חזרת נוזל למדחס)',
      'מדוד מתח כניסה 230V תחת עומס',
      'בדוק התנגדות סלילי מדחס וודא שאינו תפוס מכנית'
    ],
    solution: 'איזון כמות גז / תיקון הזנת מתח. במדחס תפוס — החלפת מדחס.',
    quickTip: 'המתן 5 דקות לאיזון לחצים לפני ניסיון הנעה חוזר.',
    verified: true
  },
  {
    id: 'tad-haier-f3',
    brand: 'tadiran',
    brandHe: 'תדיראן',
    oem: 'haier',
    oemName: 'Haier (האייר)',
    acTypes: ['wall-inverter', 'multi-vrf'],
    code: 'F3',
    title: 'תקשורת פנימית במעבה (לוח ראשי ↔ מודול IPM)',
    severity: 'critical',
    category: 'תקשורת',
    meaning: 'אבד קשר בין כרטיס הבקרה הראשי למודול האינוורטר בתוך היחידה החיצונית.',
    checks: [
      'נתק חשמל ל-5 דקות ובדוק את צמת הכבל הפנימית בין שני הכרטיסים במעבה',
      'נקה וחזק את הקונקטורים משני הצדדים',
      'בדוק נורות חיווי ומתחי עבודה על כרטיס המודול'
    ],
    solution: 'הידוק/החלפת צמת תקשורת פנימית במעבה; אם תקינה — החלפת הכרטיס החיצוני.',
    quickTip: 'רעידות מעבה משחררות לפעמים את הקונקטור הפנימי בין הלוחות.',
    verified: true
  },
  {
    id: 'tad-haier-f4',
    brand: 'tadiran',
    brandHe: 'תדיראן',
    oem: 'haier',
    oemName: 'Haier (האייר)',
    acTypes: ['wall-inverter', 'multi-vrf'],
    code: 'F4',
    title: 'הגנת טמפרטורת פריקה גבוהה במדחס',
    severity: 'critical',
    category: 'גז ולחץ',
    meaning: 'חיישן צינור הפריקה מדד חום חריג — לרוב חוסר גז, מעבה מלוכלך או EEV תקוע.',
    checks: [
      'בדוק לחצי גז ודליפות בפליירים',
      'נקה סוללת מעבה ובדוק מאוורר חיצוני',
      'מדוד התנגדות חיישן הפריקה ובדוק פעולת שסתום EEV'
    ],
    solution: 'תיקון דליפה ומילוי גז לפי משקל, שטיפת מעבה, או החלפת חיישן פריקה.',
    quickTip: 'בדוק טמפרטורה בפועל על ראש המדחס לפני החלפת חיישן.',
    verified: true
  },
  {
    id: 'tad-haier-f6',
    brand: 'tadiran',
    brandHe: 'תדיראן',
    oem: 'haier',
    oemName: 'Haier (האייר)',
    acTypes: ['wall-inverter', 'multi-vrf'],
    code: 'F6',
    title: 'תקלת חיישן טמפרטורת סביבה חיצונית',
    severity: 'warning',
    category: 'חיישנים',
    meaning: 'נתק או קצר בחיישן האוויר החיצוני (Ambient) בגב המעבה.',
    checks: [
      'בדוק שהחיישן בגב המעבה לא קרוע או חלוד',
      'נתק ומדוד התנגדות ברב-מודד מול טבלת Haier'
    ],
    solution: 'החלפת חיישן אוויר חיצוני ואיפוס מתח.',
    quickTip: 'חיישן חשוף לשמש וציפורים — תקלה קלה ומהירה לתיקון.',
    verified: true
  },
  {
    id: 'tad-haier-f12',
    brand: 'tadiran',
    brandHe: 'תדיראן',
    oem: 'haier',
    oemName: 'Haier (האייר)',
    acTypes: ['wall-inverter', 'multi-vrf'],
    code: 'F12',
    title: 'שגיאת זיכרון EEPROM בכרטיס החיצוני',
    severity: 'critical',
    category: 'חשמל / אינוורטר',
    meaning: 'שיבוש נתונים בשבב הזיכרון על לוח היחידה החיצונית.',
    checks: [
      'בצע איפוס מתח מלא ל-10 דקות',
      'בדוק הארקה ויציבות מתח ההזנה'
    ],
    solution: 'אם איפוס לא משחרר — החלפת כרטיס פיקוד חיצוני.',
    quickTip: 'מופיע לרוב אחרי הפסקות חשמל או נחשולי מתח.',
    verified: true
  },
  {
    id: 'tad-haier-f25',
    brand: 'tadiran',
    brandHe: 'תדיראן',
    oem: 'haier',
    oemName: 'Haier (האייר)',
    acTypes: ['wall-inverter', 'multi-vrf'],
    code: 'F25',
    title: 'תקלה בחיישן פריקת המדחס (נתק/קצר)',
    severity: 'warning',
    category: 'חיישנים',
    meaning: 'חיישן הפריקה עצמו מנותק, מקוצר או מזייף ערכים.',
    checks: [
      'בדוק את קונקטור חיישן הפריקה על הלוח החיצוני',
      'מדוד התנגדות החיישן ברב-מודד (לרוב 50KΩ ב-25°C)'
    ],
    solution: 'החלפת חיישן פריקת המדחס והחזרתו לכיס שעל צינור הדחיסה.',
    quickTip: 'F4 = המדחס באמת חם מדי; F25 = החיישן עצמו תקול/מנותק.',
    verified: true
  },

  // =========================================================================
  // אלקטרה -> AUX (עילי אינוורטר / עילי On-Off — Classic / Relax / Go)
  // =========================================================================
  {
    id: 'elc-aux-e1',
    brand: 'electra',
    brandHe: 'אלקטרה',
    oem: 'aux',
    oemName: 'AUX',
    acTypes: ['wall-inverter', 'wall-onoff'],
    code: 'E1',
    title: 'תקלה ברגש טמפרטורת חדר (אוויר חוזר T1)',
    severity: 'warning',
    category: 'חיישנים',
    meaning: 'חיישן טמפרטורת החדר ביחידה הפנימית מנותק, מקוצר או מזייף.',
    checks: [
      'בדוק קונקטור רגש אוויר חוזר על הכרטיס הפנימי',
      'מדוד התנגדות החיישן (5KΩ או 10KΩ ב-25°C לפי דגם AUX)',
      'נסה להעביר בשלט למצב I FEEL — אם המזגן מתחיל לעבוד, זה מאשר בוודאות רגש חדר תקול!'
    ],
    solution: 'החלפת רגש אוויר חוזר בערך האוהם התואם. כפתרון חירום זמני ללקוח: הפעלה במצב I FEEL.',
    quickTip: 'בדיקת I FEEL בשלט מאשרת בשנייה שזו תקלת רגש ולא כרטיס.',
    verified: true
  },
  {
    id: 'elc-aux-e2',
    brand: 'electra',
    brandHe: 'אלקטרה',
    oem: 'aux',
    oemName: 'AUX',
    acTypes: ['wall-inverter'],
    code: 'E2',
    title: 'תקלה ברגש סוללת המעבה החיצונית (T3)',
    severity: 'warning',
    category: 'חיישנים',
    meaning: 'נתק או קצר בחיישן ההפשרה/סוללה ביחידה החיצונית.',
    checks: [
      'בדוק את צמת החיישנים ביחידה החיצונית לקרע או קורוזיה',
      'מדוד התנגדות החיישן מול 5KΩ / 10KΩ ב-25°C'
    ],
    solution: 'החלפת רגש סוללה חיצונית ואיפוס מתח.',
    quickTip: 'ב-AUX קוד E2 הוא רגש סוללה חיצונית (לא קפיאה כמו ב-Gree).',
    verified: true
  },
  {
    id: 'elc-aux-e3',
    brand: 'electra',
    brandHe: 'אלקטרה',
    oem: 'aux',
    oemName: 'AUX',
    acTypes: ['wall-inverter', 'wall-onoff'],
    code: 'E3',
    title: 'תקלה ברגש סוללת המאייד הפנימית (T2)',
    severity: 'warning',
    category: 'חיישנים',
    meaning: 'חיישן הצנרת על סוללת היחידה הפנימית מנותק או מקוצר.',
    checks: [
      'שלוף את החיישן מהכיס בסוללה ובדוק קורוזיה/רטיבות',
      'מדוד התנגדות ברב-מודד ובדוק חיבור על ה-PCB הפנימי'
    ],
    solution: 'החלפת רגש סוללת המאייד והחזרתו המלאה לכיס הנחושת.',
    quickTip: 'עיבוי מים בקצה החיישן גורם ל-E3 לסירוגין.',
    verified: true
  },
  {
    id: 'elc-aux-e4',
    brand: 'electra',
    brandHe: 'אלקטרה',
    oem: 'aux',
    oemName: 'AUX',
    acTypes: ['wall-inverter', 'wall-onoff'],
    code: 'E4',
    title: 'תקלת מנוע מפוח פנימי (PG / DC Motor)',
    severity: 'warning',
    category: 'מנוע / מאוורר',
    meaning: 'המאיץ הפנימי תקוע, מסתובב לאט מדי או שאין אות משוב לכרטיס.',
    checks: [
      'נתק חשמל וסובב את המאיץ ביד (לא תפוס/מלוכלך בכבדות?)',
      'בדוק קונקטורי המנוע וקבל מפוח / יציאת מתח מהכרטיס הפנימי'
    ],
    solution: 'החלפת קבל מפוח (AC) או מנוע המאיץ הפנימי.',
    quickTip: 'בדוק גומיית מיסב צד שמאל של המאיץ — אם היא יבשה המאיץ נתפס.',
    verified: true
  },
  {
    id: 'elc-aux-e5',
    brand: 'electra',
    brandHe: 'אלקטרה',
    oem: 'aux',
    oemName: 'AUX',
    acTypes: ['wall-inverter'],
    code: 'E5',
    title: 'תקלת תקשורת פנים-חוץ (AUX Comm)',
    severity: 'critical',
    category: 'תקשורת',
    meaning: 'נתק בקו התקשורת בין המאייד למעבה.',
    checks: [
      'בדוק 230V בכניסת המעבה ופיוזים בכרטיס החיצוני',
      'בדוק רציפות והידוק כבל הפיקוד (L, N, Signal) ללא הצלבה',
      'מדוד פולסי מתח DC על גיד התקשורת'
    ],
    solution: 'תיקון כבל בין-יחידות או החלפת כרטיס פגום.',
    quickTip: 'במזגני AUX (גם אלקטרה וגם טורנדו עילי) E5 הוא תמיד תקשורת!',
    verified: true
  },
  {
    id: 'elc-aux-f1',
    brand: 'electra',
    brandHe: 'אלקטרה',
    oem: 'aux',
    oemName: 'AUX',
    acTypes: ['wall-inverter'],
    code: 'F1',
    title: 'הגנת מודול אינוורטר IPM במעבה',
    severity: 'critical',
    category: 'חשמל / אינוורטר',
    meaning: 'מודול הכוח במעבה זיהה זרם יתר, התחממות או קצר במדחס.',
    checks: [
      'מדוד התנגדויות סלילי מדחס (U-V-W) ובידוד להארקה (מגר)',
      'בדוק ניקיון סוללת מעבה, מאוורר חיצוני ומשחה תרמית ל-IPM'
    ],
    solution: 'ניקוי מעבה. אם המדחס תקין במגר ו-F1 חוזר מיד — החלפת כרטיס מעבה.',
    quickTip: 'לעולם אל תחליף כרטיס לפני בדיקת מגר למדחס.',
    verified: true
  },
  {
    id: 'elc-aux-f2',
    brand: 'electra',
    brandHe: 'אלקטרה',
    oem: 'aux',
    oemName: 'AUX',
    acTypes: ['wall-inverter'],
    code: 'F2',
    title: 'הגנת מעגל PFC בכרטיס המעבה',
    severity: 'critical',
    category: 'חשמל / אינוורטר',
    meaning: 'תקלה במעגל תיקון מקדם ההספק (PFC) או תנודות מתח קיצוניות.',
    checks: [
      'מדוד מתח הזנה AC תחת עומס ובדוק חיבורי סליל ה-Reactor במעבה',
      'בדוק סימני שריפה/פיוזים על כרטיס המעבה'
    ],
    solution: 'תיקון הזנת מתח / חיבורי Reactor; אם תקין — החלפת כרטיס מעבה.',
    quickTip: 'קונקטור Reactor רופף גורם ל-F2 תחת עומס.',
    verified: true
  },
  {
    id: 'elc-aux-f3',
    brand: 'electra',
    brandHe: 'אלקטרה',
    oem: 'aux',
    oemName: 'AUX',
    acTypes: ['wall-inverter'],
    code: 'F3',
    title: 'כשל הנעת מדחס (Compressor Startup / Out-of-Step)',
    severity: 'critical',
    category: 'חשמל / אינוורטר',
    meaning: 'הכרטיס החיצוני ניסה להניע את המדחס אך איבד סנכרון.',
    checks: [
      'בדוק נעלי כבל וחיבורי U-V-W על ראש המדחס (שרופים/רופפים?)',
      'מדוד התנגדות סלילים (0.8–3Ω שווים) ובידוד לאדמה',
      'המתן 5 דקות לאיזון לחצים ובדוק אם המדחס תפוס'
    ],
    solution: 'החלפת נעלי כבל שרופות. במדחס תפוס/מקוצר — החלפת מדחס; אחרת כרטיס אינוורטר.',
    quickTip: 'מדוד ישירות על פיני המדחס ולא רק על הכרטיס כדי לשלול נתק בצמה.',
    verified: true
  },

  // =========================================================================
  // אלקטרה -> Midea (עילי אינוורטר חדשים / מיני-מרכזי)
  // =========================================================================
  {
    id: 'elc-mid-e0',
    brand: 'electra',
    brandHe: 'אלקטרה',
    oem: 'midea',
    oemName: 'Midea',
    acTypes: ['wall-inverter', 'mini-central'],
    code: 'E0',
    title: 'שגיאת זיכרון EEPROM בכרטיס הפנימי',
    severity: 'critical',
    category: 'חשמל / אינוורטר',
    meaning: 'שיבוש פרמטרים בזיכרון הכרטיס הפנימי (לרוב אחרי קפיצת מתח).',
    checks: [
      'נתק מאמ"ת ראשי למשך 10 דקות וחבר מחדש',
      'בדוק יציבות מתח והארקה תקינה'
    ],
    solution: 'אם איפוס מתח מלא לא עוזר — החלפת כרטיס פיקוד פנימי.',
    quickTip: 'המלץ ללקוח על מגן נחשולי מתח איכותי.',
    verified: true
  },
  {
    id: 'elc-mid-e1',
    brand: 'electra',
    brandHe: 'אלקטרה',
    oem: 'midea',
    oemName: 'Midea',
    acTypes: ['wall-inverter', 'mini-central'],
    code: 'E1 / EL01',
    title: 'תקלת תקשורת פנים-חוץ (Midea Protocol)',
    severity: 'critical',
    category: 'תקשורת',
    meaning: 'אין תקשורת בין היחידה הפנימית לחיצונית (בדגמים החדשים מופיע כ-EL01).',
    checks: [
      'בדוק 230V במעבה ונורות LED על הכרטיס החיצוני',
      'בדוק רציפות כבל בין-יחידות (L-N-S) והידוק ברגים',
      'מדוד פולס מתח DC בין N ל-S'
    ],
    solution: 'תיקון כבל תקשורת / פיוז; אם הכרטיס החיצוני מת למרות 230V — החלפת כרטיס חיצוני.',
    quickTip: 'שים לב להבדל: באלקטרה-Midea קוד E1/EL01 הוא תקשורת; באלקטרה-AUX קוד E1 הוא רגש חדר!',
    verified: true
  },
  {
    id: 'elc-mid-ec',
    brand: 'electra',
    brandHe: 'אלקטרה',
    oem: 'midea',
    oemName: 'Midea',
    acTypes: ['wall-inverter', 'mini-central'],
    code: 'EC',
    title: 'זיהוי דליפת גז / חוסר קרר',
    severity: 'critical',
    category: 'גז ולחץ',
    meaning: 'חוסר תפוקת קירור עקבית בסוללת המאייד עקב דליפת גז או סתימה.',
    checks: [
      'חבר שעון לחץ ובדוק לחץ עבודה',
      'אתר דליפה בפליירים, וונטיל שירות וסוללות',
      'בדוק רגש סוללה פנימית T2 (10KΩ ב-25°C) לשלילת התראה שגויה'
    ],
    solution: 'תיקון דליפה, ואקום ומילוי גז לפי משקל. אם הלחצים תקינים — החלפת רגש T2.',
    quickTip: 'אל תסתפק באיפוס חשמלי ב-EC בלי לבדוק לחץ — זה עלול לשרוף את המדחס.',
    verified: true
  },
  {
    id: 'elc-mid-p0',
    brand: 'electra',
    brandHe: 'אלקטרה',
    oem: 'midea',
    oemName: 'Midea',
    acTypes: ['wall-inverter', 'mini-central'],
    code: 'P0',
    title: 'הגנת מודול אינוורטר IPM / זרם יתר',
    severity: 'critical',
    category: 'חשמל / אינוורטר',
    meaning: 'מודול ההספק בכרטיס החיצוני זיהה זרם קצר, עומס יתר או התחממות.',
    checks: [
      'מדוד התנגדויות מדחס (U-V-W) ובידוד להארקה (מגר)',
      'בדוק מאוורר מעבה, ניקיון סוללה ומתח הזנה'
    ],
    solution: 'ניקוי מעבה / טיפול במתח. אם המדחס תקין במגר — החלפת כרטיס חיצוני.',
    quickTip: 'בדיקת מדחס במגר היא חובה לפני הזמנת כרטיס.',
    verified: true
  },
  {
    id: 'elc-mid-p1',
    brand: 'electra',
    brandHe: 'אלקטרה',
    oem: 'midea',
    oemName: 'Midea',
    acTypes: ['wall-inverter', 'mini-central'],
    code: 'P1',
    title: 'הגנת מתח הזנה גבוה או נמוך מדי',
    severity: 'warning',
    category: 'חשמל / אינוורטר',
    meaning: 'מתח הרשת או ה-DC Bus חרג מהטווח (<175V או >265V).',
    checks: [
      'מדוד מתח AC בשקע ובכניסת המעבה תחת עומס',
      'בדוק חיבור אפס (N) רופף בלוח החשמל',
      'מדוד מתח DC על הקבלים הגדולים (~310V DC)'
    ],
    solution: 'תיקון הזנת חשמל / מגע רופף. אם AC תקין ו-DC שגוי — כרטיס חיצוני.',
    quickTip: 'אפס רופף בלוח תלת-פאזי מסוכן לכרטיסים — בדוק מיד.',
    verified: true
  },
  {
    id: 'elc-mid-p4',
    brand: 'electra',
    brandHe: 'אלקטרה',
    oem: 'midea',
    oemName: 'Midea',
    acTypes: ['wall-inverter', 'mini-central'],
    code: 'P4',
    title: 'תקלת הנעת מדחס אינוורטר / חום ראש מדחס',
    severity: 'critical',
    category: 'חשמל / אינוורטר',
    meaning: 'אי-סנכרון בהנעת מדחס האינוורטר או התחממות יתר בראש המדחס.',
    checks: [
      'בדוק נעלי כבל וסדר גידים U-V-W על המדחס',
      'מדוד התנגדות סלילי מדחס ומגר',
      'בדוק לחצי גז (חוסר גז גורם להתחממות יתר)'
    ],
    solution: 'החלפת נעלי כבל שרופות / טיפול בגז / החלפת כרטיס או מדחס לפי בדיקת מגר.',
    quickTip: 'נעלי כבל מפוחמות על טרמינל המדחס הן תקלה קלאסית ב-P4.',
    verified: true
  },

  // =========================================================================
  // טורנדו -> AUX (עילי אינוורטר — Legend / Master / X-EU)
  // =========================================================================
  {
    id: 'tor-aux-e1',
    brand: 'tornado',
    brandHe: 'טורנדו',
    oem: 'aux',
    oemName: 'AUX (עילי אינוורטר)',
    acTypes: ['wall-inverter'],
    code: 'E1',
    title: 'תקלה בחיישן טמפרטורת חדר (אוויר חוזר)',
    severity: 'warning',
    category: 'חיישנים',
    meaning: 'נתק, קצר או זיוף ברגש האוויר החוזר ביחידה הפנימית.',
    checks: [
      'בדוק קונקטור רגש אוויר חוזר על הכרטיס הפנימי',
      'מדוד התנגדות ברב-מודד (10KΩ ב-25°C ברוב דגמי טורנדו)'
    ],
    solution: 'החלפת רגש טמפרטורת חדר בערך תואם ואיפוס מתח.',
    quickTip: 'בעילי אינוורטר חדש של טורנדו E1 הוא רגש חדר (ולא תקשורת).',
    verified: true
  },
  {
    id: 'tor-aux-e2',
    brand: 'tornado',
    brandHe: 'טורנדו',
    oem: 'aux',
    oemName: 'AUX (עילי אינוורטר)',
    acTypes: ['wall-inverter'],
    code: 'E2',
    title: 'תקלה ברגש סוללת המעבה החיצונית',
    severity: 'warning',
    category: 'חיישנים',
    meaning: 'נתק או קצר בחיישן הסוללה ביחידה החיצונית.',
    checks: [
      'בדוק את רגש סוללת המעבה והקונקטור על הלוח החיצוני',
      'מדוד התנגדות מול 10KΩ ב-25°C'
    ],
    solution: 'החלפת רגש סוללה חיצונית ואיפוס מתח.',
    quickTip: 'בעילי טורנדו E2 = רגש סוללה חיצונית; במיני-מרכזי טורנדו E2 = תקשורת!',
    verified: true
  },
  {
    id: 'tor-aux-e3',
    brand: 'tornado',
    brandHe: 'טורנדו',
    oem: 'aux',
    oemName: 'AUX (עילי אינוורטר)',
    acTypes: ['wall-inverter'],
    code: 'E3',
    title: 'תקלה ברגש סוללת המאייד הפנימית',
    severity: 'warning',
    category: 'חיישנים',
    meaning: 'נתק או קצר בחיישן הצנרת שעל הסוללה הפנימית.',
    checks: [
      'שלוף את הרגש מכיס הנחושת ובדוק קורוזיה',
      'מדוד התנגדות (10KΩ ב-25°C) ובדוק קונקטור על הלוח הפנימי'
    ],
    solution: 'החלפת רגש סוללה פנימית והחזרתו היטב לכיס הנחושת.',
    quickTip: 'רגש שיצא מהכיס מזייף ומקפיץ תקלות קפיאה.',
    verified: true
  },
  {
    id: 'tor-aux-e4',
    brand: 'tornado',
    brandHe: 'טורנדו',
    oem: 'aux',
    oemName: 'AUX (עילי אינוורטר)',
    acTypes: ['wall-inverter'],
    code: 'E4',
    title: 'תקלת מנוע מאוורר פנימי',
    severity: 'warning',
    category: 'מנוע / מאוורר',
    meaning: 'מנוע המאיץ הפנימי אינו מסתובב במהירות נדרשת או אין אות משוב.',
    checks: [
      'סובב את המאיץ ביד (לא תקוע/עמוס עובש?)',
      'בדוק קונקטור מנוע, קבל מפוח או מתח יציאה מהכרטיס'
    ],
    solution: 'ניקוי מאיץ / החלפת קבל או מנוע מפוח פנימי.',
    quickTip: 'בעילי טורנדו E4 = מפוח פנימי; במיני-מרכזי טורנדו E4 = חיישן חוץ T4!',
    verified: true
  },
  {
    id: 'tor-aux-e5',
    brand: 'tornado',
    brandHe: 'טורנדו',
    oem: 'aux',
    oemName: 'AUX (עילי אינוורטר)',
    acTypes: ['wall-inverter'],
    code: 'E5',
    title: 'תקלת תקשורת פנים-חוץ',
    severity: 'critical',
    category: 'תקשורת',
    meaning: 'אובדן תקשורת בין היחידה הפנימית לחיצונית.',
    checks: [
      'בדוק 230V במעבה ופיוז בכרטיס החיצוני',
      'בדוק רציפות כבל בין-יחידות (L-N-S) והידוק מהדקים',
      'מדוד פולסי DC על גיד התקשורת מול N'
    ],
    solution: 'תיקון כבל בין-יחידות / החלפת הכרטיס שאינו משדר.',
    quickTip: 'בדוק תמיד קודם שהמעבה מקבל 230V ושנורת הלוח החיצוני דולקת.',
    verified: true
  },

  // =========================================================================
  // טורנדו -> Midea (מיני-מרכזי אינוורטר / Top / Multi)
  // =========================================================================
  {
    id: 'tor-mid-e2',
    brand: 'tornado',
    brandHe: 'טורנדו',
    oem: 'midea',
    oemName: 'Midea (מיני-מרכזי / Top)',
    acTypes: ['mini-central', 'multi-vrf'],
    code: 'E2',
    title: 'תקלת תקשורת בין מאייד למעבה',
    severity: 'critical',
    category: 'תקשורת',
    meaning: 'אובדן תקשורת בין היחידה הפנימית לחיצונית בדגמי מיני-מרכזי אינוורטר.',
    checks: [
      'בצע איפוס מתח ראשי ל-10 דקות',
      'בדוק 230V ופיוזים בכרטיס המעבה',
      'בדוק רציפות כבל התקשורת (ללא הצלבה או רטיבות בקופסה)'
    ],
    solution: 'תיקון כבל התקשורת או החלפת כרטיס פגום.',
    quickTip: 'במיני-מרכזי בדוק גם את כבל הבקר הקווי שלא מקצר את קו התקשורת.',
    verified: true
  },
  {
    id: 'tor-mid-e4',
    brand: 'tornado',
    brandHe: 'טורנדו',
    oem: 'midea',
    oemName: 'Midea (מיני-מרכזי / Top)',
    acTypes: ['mini-central'],
    code: 'E4',
    title: 'תקלה בחיישן טמפרטורה חיצונית (T4)',
    severity: 'warning',
    category: 'חיישנים',
    meaning: 'נתק או קצר בחיישן אוויר הסביבה החיצונית בגב המעבה.',
    checks: [
      'בדוק את חיישן T4 בגב המעבה (קרע/שמש/קורוזיה)',
      'מדוד התנגדות מול 10KΩ ב-25°C'
    ],
    solution: 'החלפת חיישן T4 ואיפוס מתח.',
    quickTip: 'תיקון מהיר של 5 דקות על גב היחידה החיצונית.',
    verified: true
  },
  {
    id: 'tor-mid-e5',
    brand: 'tornado',
    brandHe: 'טורנדו',
    oem: 'midea',
    oemName: 'Midea (מיני-מרכזי / Top)',
    acTypes: ['mini-central'],
    code: 'E5',
    title: 'הגנת מתח מדחס / הזנת חשמל נמוכה',
    severity: 'critical',
    category: 'חשמל / אינוורטר',
    meaning: 'מתח הזנה נמוך מדי או נפילת מתח תחת עומס המדחס.',
    checks: [
      'מדוד מתח הזנה בכניסה למעבה בזמן ניסיון הנעה',
      'בדוק חיבורים רופפים במאמ"ת ובטרמינל'
    ],
    solution: 'הידוק/תיקון קו ההזנה החשמלי למזגן.',
    quickTip: 'במיני-מרכזי חד-פאזי גדול כבל 1.5 מ"מ² מפיל מתח ומקפיץ E5 — חובה 2.5/4 מ"מ².',
    verified: true
  },
  {
    id: 'tor-mid-ec',
    brand: 'tornado',
    brandHe: 'טורנדו',
    oem: 'midea',
    oemName: 'Midea (מיני-מרכזי / Top)',
    acTypes: ['mini-central', 'wall-inverter'],
    code: 'EC',
    title: 'לחץ גז נמוך / דליפת קרר',
    severity: 'critical',
    category: 'גז ולחץ',
    meaning: 'מחסור בקרר במערכת או חסימת זרימה.',
    checks: [
      'חבר שעון לחץ ובדוק לחץ עבודה',
      'חפש כתמי שמן ודליפות בפליירים ובשסתומי השירות',
      'ודא שאין קיפול בצנרת הנחושת'
    ],
    solution: 'איתור ותיקון דליפה, ואקום ומילוי גז לפי משקל.',
    quickTip: 'כתם שמן על אום הפלייר הוא סימן ודאי לדליפה.',
    verified: true
  },
  {
    id: 'tor-mid-p0',
    brand: 'tornado',
    brandHe: 'טורנדו',
    oem: 'midea',
    oemName: 'Midea (מיני-מרכזי / Top)',
    acTypes: ['mini-central', 'wall-inverter'],
    code: 'P0',
    title: 'הגנת טמפרטורה גבוהה במדחס / IPM',
    severity: 'critical',
    category: 'גז ולחץ',
    meaning: 'המערכת עצרה כדי למנוע התחממות יתר ונזק למדחס.',
    checks: [
      'בדוק ניקיון סוללת המעבה וזרימת אוויר חופשית',
      'בדוק לחצי גז ופעולת מאוורר חיצוני'
    ],
    solution: 'שטיפת מעבה, תיקון מאוורר או טיפול בחוסר גז.',
    quickTip: 'המתן להתקררות המדחס ובדוק לחץ לפני הפעלה חוזרת.',
    verified: true
  },
  {
    id: 'tor-mid-p1',
    brand: 'tornado',
    brandHe: 'טורנדו',
    oem: 'midea',
    oemName: 'Midea (מיני-מרכזי / Top)',
    acTypes: ['mini-central', 'wall-inverter'],
    code: 'P1',
    title: 'הגנת לחץ גבוה (נפוץ בחימום)',
    severity: 'warning',
    category: 'גז ולחץ',
    meaning: 'לחץ גבוה במערכת — בחימום לרוב מפילטרים פנימיים סתומים/תריסים סגורים, בקירור ממעבה מלוכלך.',
    checks: [
      'בחימום: נקה פילטרים פנימיים ופתח תריסי חדרים',
      'בקירור: בדוק ניקיון מעבה ומאוורר חיצוני'
    ],
    solution: 'ניקוי פילטרים/סוללות ושחרור זרימת אוויר.',
    quickTip: 'בחימום הסוללה הפנימית היא המעבה — פילטר סתום מקפיץ P1 מהר מאוד.',
    verified: true
  },
  {
    id: 'tor-mid-p4',
    brand: 'tornado',
    brandHe: 'טורנדו',
    oem: 'midea',
    oemName: 'Midea (מיני-מרכזי / Top)',
    acTypes: ['mini-central', 'wall-inverter'],
    code: 'P4',
    title: 'חריגה בטמפרטורת הפריקה של המדחס',
    severity: 'critical',
    category: 'גז ולחץ',
    meaning: 'טמפרטורת יציאה מהמדחס גבוהה מהמותר עקב חוסר גז או חסימת זרימה.',
    checks: [
      'בדוק לחצי גז ודליפות',
      'מדוד התנגדות חיישן פריקה בראש המדחס'
    ],
    solution: 'תיקון דליפה ומילוי גז במשקל, או החלפת חיישן פריקה.',
    quickTip: 'בדוק טמפרטורה פיזית על צינור הפריקה לשלילת חיישן מזייף.',
    verified: true
  },

  // =========================================================================
  // Daikin -> Daikin מקורי
  // =========================================================================
  {
    id: 'dai-a3',
    brand: 'daikin',
    brandHe: 'Daikin',
    oem: 'daikin',
    oemName: 'Daikin מקורי',
    acTypes: ['mini-central', 'multi-vrf'],
    code: 'A3',
    title: 'תקלת מערכת ניקוז / מפסק מצוף (Drain Level)',
    severity: 'warning',
    category: 'ניקוז',
    meaning: 'מפסק המצוף נפתח עקב מפלס מים גבוה באמבטיית הניקוז.',
    checks: [
      'פתח סתימות (אצות/ריר) בצינור הניקוז ורוקן אמבטיה',
      'בדוק פעולת משאבת הניקוז והמתח אליה',
      'מדוד רציפות על מפסק המצוף (חייב להיות סגור במצב ריק)'
    ],
    solution: 'פתיחת סתימה, ניקוי מצוף או החלפת משאבת ניקוז + איפוס מתח.',
    quickTip: 'ודא שיפוע ניקוז תקני (ת"י 900) כדי שהתקלה לא תחזור.',
    verified: true
  },
  {
    id: 'dai-a6',
    brand: 'daikin',
    brandHe: 'Daikin',
    oem: 'daikin',
    oemName: 'Daikin מקורי',
    acTypes: ['wall-inverter', 'mini-central', 'multi-vrf'],
    code: 'A6',
    title: 'עומס יתר / נעילת מנוע מפוח פנימי',
    severity: 'warning',
    category: 'מנוע / מאוורר',
    meaning: 'זרם יתר, עומס מכני או נעילה במנוע המאוורר הפנימי.',
    checks: [
      'נתק חשמל וסובב את המאיץ ביד (מיסבים תפוסים?)',
      'בדוק צמת המנוע ומדוד התנגדות סלילי DC (ללא קצר!)'
    ],
    solution: 'החלפת מנוע המפוח הפנימי (או כרטיס פנימי רק לאחר וידוא שמנוע ה-DC לא מקוצר).',
    quickTip: 'קריטי ב-Daikin: מנוע DC מקוצר ישרוף מיד כרטיס פנימי חדש!',
    verified: true
  },
  {
    id: 'dai-e1',
    brand: 'daikin',
    brandHe: 'Daikin',
    oem: 'daikin',
    oemName: 'Daikin מקורי',
    acTypes: ['wall-inverter', 'mini-central', 'multi-vrf'],
    code: 'E1',
    title: 'תקלת כרטיס פיקוד חיצוני (Outdoor PCB)',
    severity: 'critical',
    category: 'חשמל / אינוורטר',
    meaning: 'שגיאה פנימית בלוח הפיקוד של היחידה החיצונית.',
    checks: [
      'נתק מתח ראשי ל-10 דקות (עד פריקת קבלים מלאה)',
      'בדוק סימני שריפה, פיוזים, לחות או חרקים על הלוח החיצוני',
      'ודא הארקה תקינה'
    ],
    solution: 'אם איפוס ובדיקת הזנה לא פותרים — החלפת כרטיס פיקוד חיצוני.',
    quickTip: 'נמלים/שממיות ולחות על הלוח החיצוני הם גורם מוביל ל-E1.',
    verified: true
  },
  {
    id: 'dai-e3',
    brand: 'daikin',
    brandHe: 'Daikin',
    oem: 'daikin',
    oemName: 'Daikin מקורי',
    acTypes: ['wall-inverter', 'mini-central', 'multi-vrf'],
    code: 'E3',
    title: 'הפעלת מתג לחץ גבוה (HP Switch)',
    severity: 'critical',
    category: 'גז ולחץ',
    meaning: 'מתג הלחץ הגבוה פתח מעגל עקב לחץ מעבה חריג.',
    checks: [
      'ודא ברזי שירות פתוחים לגמרי',
      'שטוף סוללת מעבה ובדוק מאוורר חיצוני',
      'חבר שעוני לחץ לבדיקת עודף קרר ובדוק רציפות על HPS במנוחה'
    ],
    solution: 'שטיפת מעבה / פתיחת ברזים / איזון כמות קרר לפי משקל.',
    quickTip: 'במסתור כביסה חסום, התקנת תעלת הפניית אוויר חם פותרת E3 בקיץ.',
    verified: true
  },
  {
    id: 'dai-e4',
    brand: 'daikin',
    brandHe: 'Daikin',
    oem: 'daikin',
    oemName: 'Daikin מקורי',
    acTypes: ['wall-inverter', 'mini-central', 'multi-vrf'],
    code: 'E4',
    title: 'הפעלת מתג לחץ נמוך (LP Switch)',
    severity: 'critical',
    category: 'גז ולחץ',
    meaning: 'לחץ היניקה ירד מתחת לסף הבטיחות.',
    checks: [
      'בדוק פילטרים וזרימת אוויר פנימית',
      'בדוק דליפת גז, לחץ יניקה ו-Superheat',
      'בדוק סליל שסתום EEV'
    ],
    solution: 'ניקוי זרימת אוויר או תיקון דליפת גז ומילוי במשקל.',
    quickTip: 'בחימום בדוק שהמעבה לא קפוא בגלל תקלת הפשרה.',
    verified: true
  },
  {
    id: 'dai-e5',
    brand: 'daikin',
    brandHe: 'Daikin',
    oem: 'daikin',
    oemName: 'Daikin מקורי',
    acTypes: ['wall-inverter', 'mini-central', 'multi-vrf'],
    code: 'E5',
    title: 'עומס יתר / התחממות במדחס האינוורטר (OL)',
    severity: 'critical',
    category: 'חשמל / אינוורטר',
    meaning: 'המדחס צורך זרם יתר, מתחמם או נעול מכנית.',
    checks: [
      'ודא מעבה נקי ואוורור חופשי וברז גז פתוח עד הסוף',
      'בדוק חוסר גז',
      'מדוד התנגדות סלילי מדחס ומגר לאדמה'
    ],
    solution: 'ניקוי מעבה ותיקון גז; במדחס תפוס/מקוצר — החלפת מדחס.',
    quickTip: 'ברז גז פתוח חלקית מקפיץ E5 תוך דקות.',
    verified: true
  },
  {
    id: 'dai-f3',
    brand: 'daikin',
    brandHe: 'Daikin',
    oem: 'daikin',
    oemName: 'Daikin מקורי',
    acTypes: ['wall-inverter', 'mini-central', 'multi-vrf'],
    code: 'F3',
    title: 'טמפרטורת צינור פריקה גבוהה (R3T)',
    severity: 'critical',
    category: 'גז ולחץ',
    meaning: 'חיישן הפריקה R3T מדד חום חריג ביציאה מהמדחס.',
    checks: [
      'בדוק חוסר גז ודליפות (הסיבה מספר 1 ל-F3 ב-Daikin)',
      'מדוד התנגדות תרמיסטור R3T מול טבלת Daikin',
      'בדוק פתיחת שסתום EEV'
    ],
    solution: 'תיקון דליפה ומילוי גז במשקל; אם הגז תקין — החלפת תרמיסטור R3T.',
    quickTip: 'ב-Daikin קוד F3 כמעט תמיד מעיד על חוסר גז חלקי.',
    verified: true
  },
  {
    id: 'dai-l5',
    brand: 'daikin',
    brandHe: 'Daikin',
    oem: 'daikin',
    oemName: 'Daikin מקורי',
    acTypes: ['wall-inverter', 'mini-central', 'multi-vrf'],
    code: 'L5',
    title: 'זרם יתר במוצא DC של האינוורטר (IPM)',
    severity: 'critical',
    category: 'חשמל / אינוורטר',
    meaning: 'קפיצת זרם DC חריגה בין כרטיס האינוורטר למדחס.',
    checks: [
      'נתק צמת מדחס ובצע מגר 500V + השוואת התנגדות סלילים U-V-W',
      'בדוק דיודות ה-IPM על הכרטיס החיצוני במצב דיודה ברב-מודד'
    ],
    solution: 'החלפת מדחס אם מקוצר/תפוס; אם המדחס תקין — החלפת כרטיס אינוורטר חיצוני.',
    quickTip: 'בדיקת דיודות IPM (P/N מול U/V/W) מאשרת בשנייה אם הכרטיס שרוף.',
    verified: true
  },
  {
    id: 'dai-u0',
    brand: 'daikin',
    brandHe: 'Daikin',
    oem: 'daikin',
    oemName: 'Daikin מקורי',
    acTypes: ['wall-inverter', 'mini-central', 'multi-vrf'],
    code: 'U0',
    title: 'התראת חוסר קרר (Refrigerant Shortage)',
    severity: 'critical',
    category: 'גז ולחץ',
    meaning: 'תת-קירור / Superheat חריגים המעידים על חוסר גז או חסימה בקו הנוזל.',
    checks: [
      'בצע בדיקת דליפות בחנקן / מי סבון בפליירים ובשסתומים',
      'בדוק מעיכה בקו הנוזל או EEV סתום'
    ],
    solution: 'תיקון דליפה, שאיבה, ואקום ומילוי לפי משקל יצרן + תוספת לאורך צנרת.',
    quickTip: 'ב-Multi/VRV אל תשכח לחשב תוספת גז לפי מטרים עודפים של צנרת.',
    verified: true
  },
  {
    id: 'dai-u4',
    brand: 'daikin',
    brandHe: 'Daikin',
    oem: 'daikin',
    oemName: 'Daikin מקורי',
    acTypes: ['wall-inverter', 'mini-central', 'multi-vrf'],
    code: 'U4',
    title: 'תקלת תקשורת פנים-חוץ (F1-F2)',
    severity: 'critical',
    category: 'תקשורת',
    meaning: 'אין תקשורת על קו הפיקוד בין היחידה הפנימית לחיצונית.',
    checks: [
      'ודא מתח הזנה ופיוזים בשתי היחידות',
      'בדוק רציפות והידוק כבל F1-F2 ומדוד פולסי DC',
      'ב-Multi/VRV: נתק יחידות פנים אחת-אחת לבידוד כרטיס מקוצר'
    ],
    solution: 'תיקון כבל תקשורת / פיוז או החלפת הכרטיס שאינו משדר.',
    quickTip: 'ב-Multi-Split של Daikin, יחידת פנים אחת מקוצרת מפילה את כל המערכת ל-U4.',
    verified: true
  },

  // =========================================================================
  // Mitsubishi Electric -> Mitsubishi מקורי
  // =========================================================================
  {
    id: 'mit-e6',
    brand: 'mitsubishi',
    brandHe: 'Mitsubishi',
    oem: 'mitsubishi',
    oemName: 'Mitsubishi Electric מקורי',
    acTypes: ['wall-inverter', 'mini-central', 'multi-vrf'],
    code: 'E6',
    title: 'תקלת תקשורת פנים-חוץ (S1-S2-S3)',
    severity: 'critical',
    category: 'תקשורת',
    meaning: 'אין תקשורת סריאלית תקינה על הדקי S1-S2-S3.',
    checks: [
      'מדוד 230V AC בין S1 ל-S2 בשתי היחידות',
      'מדוד פולסי 12V–24V DC בין S2 ל-S3',
      'בדוק רציפות כבל ופיוזים בכרטיסים'
    ],
    solution: 'תיקון כבל/הצלבת S1-S2-S3 או החלפת הכרטיס התקול.',
    quickTip: 'S1-S2 = הזנה 230V, S3 = תקשורת. מדידה של 30 שניות ברב-מודד מאתרת את הכיוון.',
    verified: true
  },
  {
    id: 'mit-p5',
    brand: 'mitsubishi',
    brandHe: 'Mitsubishi',
    oem: 'mitsubishi',
    oemName: 'Mitsubishi Electric מקורי',
    acTypes: ['mini-central', 'multi-vrf'],
    code: 'P5',
    title: 'תקלת משאבת ניקוז / הצפת מים',
    severity: 'warning',
    category: 'ניקוז',
    meaning: 'מפסק המצוף הפעיל הגנת הצפה באמבטיית הניקוז.',
    checks: [
      'פתח סתימה בצינור הניקוז ורוקן את האמבטיה',
      'בדוק רציפות מפסק המצוף והמתח למשאבת הניקוז'
    ],
    solution: 'ניקוי צנרת ומצוף, או החלפת משאבת ניקוז + איפוס מתח.',
    quickTip: 'בדוק שאין "בטן" בצינור הניקוז בתוך תקרת הגבס.',
    verified: true
  },
  {
    id: 'mit-p6',
    brand: 'mitsubishi',
    brandHe: 'Mitsubishi',
    oem: 'mitsubishi',
    oemName: 'Mitsubishi Electric מקורי',
    acTypes: ['wall-inverter', 'mini-central', 'multi-vrf'],
    code: 'P6',
    title: 'הגנת קפיאה (קירור) או חום יתר (חימום)',
    severity: 'warning',
    category: 'גז ולחץ',
    meaning: 'טמפרטורה חריגה בסוללת המאייד.',
    checks: [
      'נקה פילטרים וסוללה פנימית ובדוק זרימת אוויר חופשית',
      'מדוד התנגדות חיישן TH2 ובדוק לחצי גז'
    ],
    solution: 'ניקוי פילטרים/שחרור תריסים, טיפול בחוסר גז או החלפת חיישן TH2.',
    quickTip: 'במיני-מרכזי בדוק שלא כל התריסים סגורים.',
    verified: true
  },
  {
    id: 'mit-p8',
    brand: 'mitsubishi',
    brandHe: 'Mitsubishi',
    oem: 'mitsubishi',
    oemName: 'Mitsubishi Electric מקורי',
    acTypes: ['wall-inverter', 'mini-central', 'multi-vrf'],
    code: 'P8',
    title: 'תקלת טמפרטורת צנרת / חיישן סוללה',
    severity: 'critical',
    category: 'חיישנים',
    meaning: 'חריגה בתרמיסטור הצנרת או אי-שינוי טמפרטורה למרות עבודת מדחס.',
    checks: [
      'בדוק הצמדת התרמיסטור לצינור ומדוד התנגדותו',
      'ב-Multi-Split: בדוק שלא הוצלבו כבלי פיקוד בין 2 יחידות פנים!',
      'בדוק לחצי גז וברזי שירות'
    ],
    solution: 'החלפת תרמיסטור, תיקון הצלבת חיווט ב-Multi-Split, או טיפול בגז.',
    quickTip: 'ב-Multi-Split חדש P8 הוא הסימן הקלאסי להצלבת פיקוד בין 2 חדרים.',
    verified: true
  },
  {
    id: 'mit-u1',
    brand: 'mitsubishi',
    brandHe: 'Mitsubishi',
    oem: 'mitsubishi',
    oemName: 'Mitsubishi Electric מקורי',
    acTypes: ['wall-inverter', 'mini-central', 'multi-vrf'],
    code: 'U1',
    title: 'לחץ גבוה חריג — מתג 63H הופעל',
    severity: 'critical',
    category: 'גז ולחץ',
    meaning: 'מתג הלחץ הגבוה (63H) ביחידה החיצונית פתח מעגל.',
    checks: [
      'שטוף סוללת מעבה ובדוק מאוורר חיצוני',
      'ודא ברזי שירות פתוחים ובדוק עודף גז',
      'בדוק רציפות על מתג 63H במנוחה'
    ],
    solution: 'ניקוי מעבה / תיקון מאוורר / איזון כמות גז.',
    quickTip: 'בחימום — פילטרים סתומים ביחידה הפנימית מקפיצים U1.',
    verified: true
  },
  {
    id: 'mit-u2',
    brand: 'mitsubishi',
    brandHe: 'Mitsubishi',
    oem: 'mitsubishi',
    oemName: 'Mitsubishi Electric מקורי',
    acTypes: ['wall-inverter', 'mini-central', 'multi-vrf'],
    code: 'U2',
    title: 'טמפרטורת פריקה גבוהה (>110°C) / חוסר גז',
    severity: 'critical',
    category: 'גז ולחץ',
    meaning: 'חיישן פריקת המדחס TH4 עבר את גבול הבטיחות.',
    checks: [
      'בדוק דליפות גז, Superheat ו-Subcooling',
      'מדוד התנגדות חיישן TH4 ובדוק שסתום LEV'
    ],
    solution: 'תיקון דליפה ומילוי גז לפי משקל, או החלפת חיישן TH4 / שסתום LEV.',
    quickTip: 'אם הגז מלא והמדחס לוהט — בדוק סתימה ב-LEV.',
    verified: true
  },
  {
    id: 'mit-u4',
    brand: 'mitsubishi',
    brandHe: 'Mitsubishi',
    oem: 'mitsubishi',
    oemName: 'Mitsubishi Electric מקורי',
    acTypes: ['wall-inverter', 'mini-central', 'multi-vrf'],
    code: 'U4',
    title: 'תקלת מעגל חיישן חיצוני (Outdoor Thermistor)',
    severity: 'warning',
    category: 'חיישנים',
    meaning: 'נתק או קצר באחד התרמיסטורים של היחידה החיצונית (סביבה/הפשרה/גוף קירור).',
    checks: [
      'בדוק את צמת התרמיסטורים על הכרטיס החיצוני לקורוזיה/ניתוק',
      'מדוד התנגדות לכל חיישן מול טבלת היצרן'
    ],
    solution: 'החלפת החיישן או צמת התרמיסטורים החיצונית ואיפוס מתח.',
    quickTip: 'מדידת התנגדות ישירה על הקונקטור בלוח החוץ מגלה את החיישן המנותק תוך דקה.',
    verified: true
  }
];

export const ERROR_CODES = [...BASE_ERROR_CODES, ...EXTRA_ERROR_CODES, ...WAVE2_ERROR_CODES, ...WAVE3_ERROR_CODES];

export const TROUBLESHOOT_FLOWS = [
  {
    id: 'no-cool',
    title: 'לא מקרר / מוציא אוויר פושר',
    steps: [
      'ודא בשלט מצב קירור (פתית שלג) וטמפרטורה 18°C',
      'בדוק אם היחידה החיצונית והמדחס עובדים (שמיעה + צבת זרם)',
      'בדוק פילטרים ומאייד — האם יש זרימת אוויר חזקה?',
      'חבר שעוני לחץ (LP): לחץ נמוך = חוסר גז/דליפה; לחץ זהה לסטטי = מדחס לא דוחס/קבל'
    ]
  },
  {
    id: 'breaker-trips',
    title: 'מפסק / פחת נופל מיד או אחרי דקה',
    steps: [
      'נופל הפחת (RCD)? בצע מדידת מגר (500V) בניתוק מתח לבדיקת זליגה במדחס, מאוורר חיצוני או כבל רטוב',
      'נופל מאמ"ת (C16/C20) מיד בהנעה? בדוק קצר במדחס, קבל מפוצץ או IPM מקוצר',
      'נופל אחרי כמה דקות? מדוד זרם בצבת מול גודל המאמ"ת (חוק 80%) ובדוק עומס על אותו מעגל'
    ]
  },
  {
    id: 'water-leak',
    title: 'המזגן מטפטף מים בבית',
    steps: [
      'בדוק שיפוע יחידה פנימית בפלס ושיפוע צינור הניקוז החוצה (ת"י 900)',
      'נשוף/שטוף את צינור הניקוז (סתימת ג\'לי או קצה צינור טבול בדלי מים)',
      'בדוק אם הסוללה קופאת ומפשירה (חוסר גז או פילטרים סתומים)',
      'בדוק סדק באמבטיית הניקוז או בידוד חסר על צנרת הנחושת (עיבוי)'
    ]
  },
  {
    id: 'noise',
    title: 'רעש חריג / רעידות',
    steps: [
      'יחידה פנימית: פילטר/תריס משוחרר, מאיץ מלוכלך שיצא מאיזון, או מיסב צד יבש',
      'יחידה חיצונית: גומיות שיכוך יבשות על המתלה, ברגי מכסה רופפים או להב מאוורר משפשף',
      'זמזום חזק בלי הנעה: קבל התנעה חלש או מדחס תפוס'
    ]
  }
];
