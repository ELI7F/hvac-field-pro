// גל הרחבה שני (v1.3.0): LG, Samsung, Hisense (טורנדו), Gree Inverter מלא, Midea 4-תווים

export const WAVE2_ERROR_CODES = [
  // =========================================================================
  // תדיראן -> Gree (השלמת קודי אינוורטר, כרטיס ומעגל כוח)
  // =========================================================================
  {
    id: 'tad-gree-ee',
    brand: 'tadiran',
    brandHe: 'תדיראן',
    oem: 'gree',
    oemName: 'Gree',
    acTypes: ['wall-inverter', 'mini-central', 'multi-vrf'],
    code: 'EE',
    title: 'שגיאת זיכרון EEPROM בכרטיס (פנים או חוץ)',
    severity: 'critical',
    category: 'חשמל / אינוורטר',
    meaning: 'הכרטיס הראשי (AP1) אינו מצליח לקרוא או לכתוב משבב ה-EEPROM.',
    checks: [
      'נתק חשמל ראשי ל-10 דקות ובדוק הארקה ויציבות מתח',
      'בדוק אם שבב ה-EEPROM יושב בתושבת (Socket) ומהודק היטב'
    ],
    solution: 'אם איפוס אינו משחרר — החלפת כרטיס פיקוד (AP1).',
    quickTip: 'מופיע לרוב לאחר נחשול מתח או ברק.',
    verified: true
  },
  {
    id: 'tad-gree-hc',
    brand: 'tadiran',
    brandHe: 'תדיראן',
    oem: 'gree',
    oemName: 'Gree',
    acTypes: ['wall-inverter', 'mini-central'],
    code: 'HC',
    title: 'הגנת מעגל PFC (תיקון מקדם הספק) במעבה',
    severity: 'critical',
    category: 'חשמל / אינוורטר',
    meaning: 'זרם יתר או חריגת מתח במודול ה-PFC שבכרטיס החיצוני.',
    checks: [
      'מדוד מתח כניסה AC תחת עומס ובדוק חיבורי סליל ה-Reactor במעבה',
      'בדוק מגעים שרופים/רופפים בהזנת הכרטיס החיצוני'
    ],
    solution: 'הידוק/תיקון חיבורי Reactor והזנה; אם תקין — החלפת כרטיס מעבה.',
    quickTip: 'קונקטור Reactor רופף הוא הגורם הראשון לבדיקה ב-HC.',
    verified: true
  },
  {
    id: 'tad-gree-h7',
    brand: 'tadiran',
    brandHe: 'תדיראן',
    oem: 'gree',
    oemName: 'Gree',
    acTypes: ['wall-inverter', 'mini-central'],
    code: 'H7',
    title: 'איבוד סנכרון מדחס אינוורטר (Desynchronizing)',
    severity: 'critical',
    category: 'חשמל / אינוורטר',
    meaning: 'כרטיס הדרייבר איבד שליטה סינכרונית על סיבוב המדחס.',
    checks: [
      'בדוק הידוק וסדר פאזות U-V-W על טרמינל המדחס',
      'מדוד התנגדות 3 סלילי המדחס ובידוד לאדמה (מגר)',
      'בדוק אם יש סתימה/לחץ נגדי קיצוני במערכת'
    ],
    solution: 'תיקון נעלי כבל וסדר פאזות; במדחס תקין — החלפת כרטיס אינוורטר חיצוני.',
    quickTip: 'נעל כבל מפוחמת על ראש המדחס גורמת ל-H7 חוזר.',
    verified: true
  },
  {
    id: 'tad-gree-lc',
    brand: 'tadiran',
    brandHe: 'תדיראן',
    oem: 'gree',
    oemName: 'Gree',
    acTypes: ['wall-inverter', 'mini-central'],
    code: 'LC',
    title: 'כשל הנעת מדחס (Compressor Startup Failure)',
    severity: 'critical',
    category: 'חשמל / אינוורטר',
    meaning: 'המדחס נכשל בהאצה הראשונית בתחילת מחזור העבודה.',
    checks: [
      'מדוד נפילת מתח AC ברגע ניסיון ההנעה',
      'בדוק טרמינל מדחס, התנגדות סלילים ומגר',
      'ודא שברזי השירות פתוחים והמתן 5 דקות לאיזון לחצים'
    ],
    solution: 'תיקון נפילת מתח / נעלי כבל; במדחס נעול מכנית — החלפת מדחס; אחרת כרטיס דרייבר.',
    quickTip: 'LC קורה הרבה כשמנסים להניע מדחס מיד אחרי כיבוי לפני איזון לחצים.',
    verified: true
  },
  {
    id: 'tad-gree-f6',
    brand: 'tadiran',
    brandHe: 'תדיראן',
    oem: 'gree',
    oemName: 'Gree',
    acTypes: ['wall-inverter', 'mini-central'],
    code: 'F6',
    title: 'הורדת תדר בגלל עומס תרמי/לחץ (Overload Limit)',
    severity: 'warning',
    category: 'גז ולחץ',
    meaning: 'האינוורטר מוריד תדר אוטומטית כדי למנוע כיבוי מלא מעומס חום או לחץ.',
    checks: [
      'נקה פילטרים פנימיים ושטוף סוללת מעבה חיצונית',
      'בדוק זרימת אוויר חופשית ועודף גז במערכת'
    ],
    solution: 'ניקוי יסודי של סוללות פנים וחוץ ושחרור חסימות אוויר.',
    quickTip: 'זהו קוד הגנה מקדים (לא השבתה מלאה) — טיפול מונע חוסך תקלת E1.',
    verified: true
  },
  {
    id: 'tad-gree-f8',
    brand: 'tadiran',
    brandHe: 'תדיראן',
    oem: 'gree',
    oemName: 'Gree',
    acTypes: ['wall-inverter', 'mini-central'],
    code: 'F8',
    title: 'הורדת תדר בגלל זרם עבודה גבוה',
    severity: 'warning',
    category: 'חשמל / אינוורטר',
    meaning: 'הבקר מגביל את תדר המדחס כדי לא לעבור את זרם המקסימום.',
    checks: [
      'מדוד מתח הזנה AC תחת עומס (מתח נמוך מעלה זרם!)',
      'בדוק ניקיון מעבה ולחצי גז'
    ],
    solution: 'טיפול בנפילת מתח או שטיפת מעבה סתום.',
    quickTip: 'מתח רשת של 200V ביום חם מעלה את הזרם ומפעיל F8.',
    verified: true
  },
  {
    id: 'tad-gree-f9',
    brand: 'tadiran',
    brandHe: 'תדיראן',
    oem: 'gree',
    oemName: 'Gree',
    acTypes: ['wall-inverter', 'mini-central'],
    code: 'F9',
    title: 'הורדת תדר בגלל טמפרטורת פריקה גבוהה',
    severity: 'warning',
    category: 'גז ולחץ',
    meaning: 'טמפרטורת ראש המדחס מתקרבת לסף העליון והמערכת מורידה תפוקה לקירור.',
    checks: [
      'בדוק חוסר גז ודליפות בפליירים',
      'בדוק אוורור וניקיון מעבה'
    ],
    solution: 'תיקון דליפת גז ומילוי לפי משקל / ניקוי מעבה.',
    quickTip: 'F9 הוא ההתרעה המוקדמת לפני תקלת E4.',
    verified: true
  },
  {
    id: 'tad-gree-p5',
    brand: 'tadiran',
    brandHe: 'תדיראן',
    oem: 'gree',
    oemName: 'Gree',
    acTypes: ['wall-inverter', 'mini-central'],
    code: 'P5',
    title: 'הגנת זרם יתר בפאזות המדחס',
    severity: 'critical',
    category: 'חשמל / אינוורטר',
    meaning: 'זרם הפאזה למדחס חרג מגבול החומרה.',
    checks: [
      'מדוד התנגדויות מדחס (U-V-W) ובידוד לאדמה (מגר)',
      'בדוק מעבה סתום או עודף גז (חזרת נוזל)'
    ],
    solution: 'איזון גז/ניקוי מעבה; במדחס מקוצר — החלפת מדחס; אחרת כרטיס דרייבר.',
    quickTip: 'בדוק מגר לפני כל החלפת כרטיס.',
    verified: true
  },
  {
    id: 'tad-gree-p6',
    brand: 'tadiran',
    brandHe: 'תדיראן',
    oem: 'gree',
    oemName: 'Gree',
    acTypes: ['wall-inverter', 'mini-central', 'multi-vrf'],
    code: 'P6',
    title: 'תקלת תקשורת פנימית במעבה (לוח ראשי ↔ דרייבר)',
    severity: 'critical',
    category: 'תקשורת',
    meaning: 'אבד קשר בין הכרטיס הראשי החיצוני לכרטיס הדרייבר/IPM.',
    checks: [
      'בדוק וחזק את כבל התקשורת הפנימי בין שני הלוחות במעבה',
      'בדוק פיוזים ומתחי הזנה לכרטיס הדרייבר'
    ],
    solution: 'הידוק/החלפת צמת התקשורת הפנימית או החלפת הלוח התקול.',
    quickTip: 'רעידות מעבה משחררות לפעמים את הקונקטור בין הלוחות.',
    verified: true
  },
  {
    id: 'tad-gree-p7',
    brand: 'tadiran',
    brandHe: 'תדיראן',
    oem: 'gree',
    oemName: 'Gree',
    acTypes: ['wall-inverter', 'mini-central'],
    code: 'P7',
    title: 'תקלת חיישן טמפרטורה פנימי במודול IPM',
    severity: 'critical',
    category: 'חשמל / אינוורטר',
    meaning: 'מעגל מדידת הטמפרטורה המובנה במודול ה-IPM כשל.',
    checks: [
      'בצע איפוס מתח ל-5 דקות ובדוק קורוזיה/לחות על כרטיס המעבה'
    ],
    solution: 'החלפת כרטיס אינוורטר חיצוני (החיישן מובנה ב-IPM).',
    quickTip: 'אין חיישן חיצוני נפרד להחלפה ב-P7 — זהו רכיב פנימי בכרטיס.',
    verified: true
  },
  {
    id: 'tad-gree-p8',
    brand: 'tadiran',
    brandHe: 'תדיראן',
    oem: 'gree',
    oemName: 'Gree',
    acTypes: ['wall-inverter', 'mini-central'],
    code: 'P8',
    title: 'הגנת חום יתר במודול IPM (Heatsink Overheat)',
    severity: 'critical',
    category: 'חשמל / אינוורטר',
    meaning: 'מודול ההספק התחמם מעל הסף בגלל גוף קירור מלוכלך, משחה יבשה או מאוורר חלש.',
    checks: [
      'נקה אבק מצלעות גוף הקירור וודא שמאוורר המעבה עובד חזק',
      'בדוק הידוק ברגי ה-IPM לגוף הקירור ומצב המשחה התרמית'
    ],
    solution: 'ניקוי גוף קירור וחידוש משחה תרמית; תיקון מאוורר/אוורור במסתור.',
    quickTip: 'חידוש משחה תרמית וניקוי אבק פותרים P8 בלי להחליף כרטיס!',
    verified: true
  },
  {
    id: 'tad-gree-u1',
    brand: 'tadiran',
    brandHe: 'תדיראן',
    oem: 'gree',
    oemName: 'Gree',
    acTypes: ['wall-inverter', 'mini-central'],
    code: 'U1',
    title: 'תקלת מעגל מדידת זרם פאזות מדחס',
    severity: 'critical',
    category: 'חשמל / אינוורטר',
    meaning: 'כרטיס האינוורטר החיצוני לא קורא תקין את זרם הפאזות.',
    checks: [
      'בצע איפוס מתח ובדוק שאין קצר במדחס',
      'בדוק סימני שריפה על נגדי ה-Shunt בכרטיס החיצוני'
    ],
    solution: 'החלפת כרטיס אינוורטר חיצוני (AP1).',
    quickTip: 'תקלת חומרה בכרטיס החיצוני.',
    verified: true
  },
  {
    id: 'tad-gree-u3',
    brand: 'tadiran',
    brandHe: 'תדיראן',
    oem: 'gree',
    oemName: 'Gree',
    acTypes: ['wall-inverter', 'mini-central'],
    code: 'U3',
    title: 'נפילה / תנודה חריגה במתח DC Bus',
    severity: 'critical',
    category: 'חשמל / אינוורטר',
    meaning: 'מתח ה-DC בכרטיס החיצוני צנח או קפץ בחדות.',
    checks: [
      'מדוד יציבות מתח AC בכניסת המעבה תחת עומס',
      'בדוק חיבורי Reactor וקבלי הסינון הגדולים בכרטיס'
    ],
    solution: 'תיקון קו הזנה רופף או החלפת כרטיס חיצוני.',
    quickTip: 'מגע רופף במפסק הראשי גורם ל-U3 לסירוגין.',
    verified: true
  },
  {
    id: 'tad-gree-u5',
    brand: 'tadiran',
    brandHe: 'תדיראן',
    oem: 'gree',
    oemName: 'Gree',
    acTypes: ['wall-inverter', 'mini-central'],
    code: 'U5',
    title: 'תקלת מעגל מדידת זרם AC כללי (CT)',
    severity: 'critical',
    category: 'חשמל / אינוורטר',
    meaning: 'חיישן הזרם הכללי על הלוח החיצוני אינו מתפקד.',
    checks: [
      'בדוק חיווט שנאי הזרם (CT) על הכרטיס החיצוני ואיפוס מתח'
    ],
    solution: 'החלפת כרטיס פיקוד חיצוני.',
    quickTip: 'תקלה אלקטרונית על לוח המעבה.',
    verified: true
  },
  {
    id: 'tad-gree-u9',
    brand: 'tadiran',
    brandHe: 'תדיראן',
    oem: 'gree',
    oemName: 'Gree',
    acTypes: ['wall-inverter', 'mini-central'],
    code: 'U9',
    title: 'תקלת חציית אפס (Zero-Crossing) ביחידה החיצונית',
    severity: 'critical',
    category: 'חשמל / אינוורטר',
    meaning: 'הכרטיס החיצוני אינו מזהה תדר רשת AC תקין.',
    checks: [
      'מדוד מתח ותדר הזנה (230V / 50Hz) ובדוק הארקה'
    ],
    solution: 'תיקון אספקת חשמל או החלפת כרטיס חיצוני.',
    quickTip: 'U8 = חציית אפס ביחידה הפנימית; U9 = ביחידה החיצונית.',
    verified: true
  },

  // =========================================================================
  // אלקטרה -> Midea (קודי 4-תווים מודרניים — Xtreme / Breezeless / Multi)
  // =========================================================================
  {
    id: 'elc-mid-ec07',
    brand: 'electra',
    brandHe: 'אלקטרה',
    oem: 'midea',
    oemName: 'Midea',
    acTypes: ['wall-inverter', 'mini-central', 'multi-vrf'],
    code: 'EC07',
    title: 'מהירות מאוורר חיצוני יצאה משליטה',
    severity: 'critical',
    category: 'מנוע / מאוורר',
    meaning: 'מנוע המאוורר החיצוני (DC) חסום, תקול או חסר אות משוב.',
    checks: [
      'בדוק סיבוב חופשי של מדחף המעבה ביד',
      'בדוק קונקטור מנוע והתנגדויות סלילים (ללא קצר)'
    ],
    solution: 'החלפת מנוע מאוורר חיצוני DC (או כרטיס חיצוני אם אין מתח יציאה).',
    quickTip: 'רוח נגדית חזקה מאוד על המעבה עלולה להקפיץ EC07 רגעי.',
    verified: true
  },
  {
    id: 'elc-mid-ec51',
    brand: 'electra',
    brandHe: 'אלקטרה',
    oem: 'midea',
    oemName: 'Midea',
    acTypes: ['wall-inverter', 'mini-central', 'multi-vrf'],
    code: 'EC51',
    title: 'שגיאת זיכרון EEPROM בכרטיס החיצוני',
    severity: 'critical',
    category: 'חשמל / אינוורטר',
    meaning: 'כרטיס המעבה לא מצליח לקרוא נתונים משבב ה-EEPROM.',
    checks: [
      'בצע איפוס מתח ראשי ל-10 דקות ובדוק הארקה'
    ],
    solution: 'החלפת כרטיס פיקוד חיצוני.',
    quickTip: 'EH00 = EEPROM פנימי; EC51 = EEPROM חיצוני.',
    verified: true
  },
  {
    id: 'elc-mid-ec52',
    brand: 'electra',
    brandHe: 'אלקטרה',
    oem: 'midea',
    oemName: 'Midea',
    acTypes: ['wall-inverter', 'mini-central', 'multi-vrf'],
    code: 'EC52',
    title: 'תקלת חיישן סוללת מעבה חיצונית (T3)',
    severity: 'warning',
    category: 'חיישנים',
    meaning: 'נתק או קצר בחיישן T3 על הסוללה החיצונית.',
    checks: [
      'בדוק חיבור T3 על הכרטיס החיצוני ומדוד התנגדות (10KΩ ב-25°C)'
    ],
    solution: 'החלפת חיישן T3.',
    quickTip: 'המקביל החדש לקוד F2 של Midea.',
    verified: true
  },
  {
    id: 'elc-mid-ec53',
    brand: 'electra',
    brandHe: 'אלקטרה',
    oem: 'midea',
    oemName: 'Midea',
    acTypes: ['wall-inverter', 'mini-central', 'multi-vrf'],
    code: 'EC53',
    title: 'תקלת חיישן טמפרטורה חיצונית (T4)',
    severity: 'warning',
    category: 'חיישנים',
    meaning: 'נתק או קצר בחיישן אוויר הסביבה בגב המעבה.',
    checks: [
      'בדוק את החיישן בגב המעבה ומדוד התנגדות (10KΩ ב-25°C)'
    ],
    solution: 'החלפת חיישן T4.',
    quickTip: 'המקביל החדש לקוד F1 של Midea.',
    verified: true
  },
  {
    id: 'elc-mid-ec54',
    brand: 'electra',
    brandHe: 'אלקטרה',
    oem: 'midea',
    oemName: 'Midea',
    acTypes: ['wall-inverter', 'mini-central', 'multi-vrf'],
    code: 'EC54',
    title: 'תקלת חיישן פריקת מדחס (TP)',
    severity: 'warning',
    category: 'חיישנים',
    meaning: 'נתק או קצר בחיישן ראש המדחס.',
    checks: [
      'בדוק חיווט חיישן TP (בידוד מתייבש מחום) ומדוד התנגדות (50KΩ ב-25°C)'
    ],
    solution: 'החלפת חיישן פריקה TP.',
    quickTip: 'חום ראש המדחס שוחק את בידוד החוט — בדוק קצר לגוף הנחושת.',
    verified: true
  },
  {
    id: 'elc-mid-ec56',
    brand: 'electra',
    brandHe: 'אלקטרה',
    oem: 'midea',
    oemName: 'Midea',
    acTypes: ['multi-vrf'],
    code: 'EC56',
    title: 'תקלת חיישן יציאת מאייד T2B (ב-Multi-Split)',
    severity: 'warning',
    category: 'חיישנים',
    meaning: 'נתק או קצר בחיישן צינור הנוזל ליחידת פנים במערכת מולטי.',
    checks: [
      'בדוק קונקטור חיישן T2B על לוח המעבה ומדוד התנגדות (10KΩ ב-25°C)'
    ],
    solution: 'החלפת חיישן T2B.',
    quickTip: 'ייחודי למערכות Multi-Split / Free-Match של Midea.',
    verified: true
  },
  {
    id: 'elc-mid-pc00',
    brand: 'electra',
    brandHe: 'אלקטרה',
    oem: 'midea',
    oemName: 'Midea',
    acTypes: ['wall-inverter', 'mini-central', 'multi-vrf'],
    code: 'PC00',
    title: 'הגנת מודול IPM / זרם קצר (מקביל ל-P0)',
    severity: 'critical',
    category: 'חשמל / אינוורטר',
    meaning: 'קפיצת זרם קיצונית, קצר במדחס או כשל במודול ה-IPM.',
    checks: [
      'נתק חשמל, מדוד התנגדות סלילי מדחס (U-V-W) ומגר 500V לאדמה',
      'בדוק דיודות IPM ברב-מודד'
    ],
    solution: 'החלפת מדחס אם מקוצר; אם המדחס תקין — החלפת כרטיס אינוורטר חיצוני.',
    quickTip: 'אל תחבר כרטיס חדש בלי בדיקת מגר למדחס.',
    verified: true
  },
  {
    id: 'elc-mid-pc01',
    brand: 'electra',
    brandHe: 'אלקטרה',
    oem: 'midea',
    oemName: 'Midea',
    acTypes: ['wall-inverter', 'mini-central', 'multi-vrf'],
    code: 'PC01',
    title: 'הגנת מתח יתר / תת-מתח (מקביל ל-P1)',
    severity: 'warning',
    category: 'חשמל / אינוורטר',
    meaning: 'מתח הרשת חרג מהגבול (<160V או >260V).',
    checks: [
      'מדוד מתח AC בכניסת המעבה ובדוק מגעי אפס בלוח'
    ],
    solution: 'תיקון הזנת מתח או כרטיס חיצוני.',
    quickTip: 'בדוק מתח תחת עומס.',
    verified: true
  },
  {
    id: 'elc-mid-pc02',
    brand: 'electra',
    brandHe: 'אלקטרה',
    oem: 'midea',
    oemName: 'Midea',
    acTypes: ['wall-inverter', 'mini-central', 'multi-vrf'],
    code: 'PC02',
    title: 'הגנת חום ראש מדחס / IPM / לחץ גבוה',
    severity: 'critical',
    category: 'גז ולחץ',
    meaning: 'התחממות יתר במדחס או ב-IPM עקב מעבה מלוכלך, חוסר אוורור או עודף/חוסר גז.',
    checks: [
      'שטוף סוללת מעבה ובדוק מאוורר חיצוני',
      'בדוק לחצי גז וגוף קירור של ה-IPM'
    ],
    solution: 'ניקוי מעבה ושחרור אוורור / איזון גז.',
    quickTip: 'תקלת קיץ קלאסית במסתור כביסה חנוק.',
    verified: true
  },
  {
    id: 'elc-mid-pc03',
    brand: 'electra',
    brandHe: 'אלקטרה',
    oem: 'midea',
    oemName: 'Midea',
    acTypes: ['wall-inverter', 'mini-central', 'multi-vrf'],
    code: 'PC03',
    title: 'הגנת לחץ קרר חריג (גבוה או נמוך)',
    severity: 'critical',
    category: 'גז ולחץ',
    meaning: 'מתג לחץ או לוגיקת לחץ זיהו לחץ חריג בצנרת.',
    checks: [
      'ודא שברזי השירות פתוחים לגמרי',
      'חבר שעוני לחץ ובדוק סתימה בקו נוזל או חוסר/עודף גז'
    ],
    solution: 'פתיחת ברזים / תיקון דליפה ואיזון משקל גז.',
    quickTip: 'בדוק תמיד ברזי שירות בהתקנה חדשה.',
    verified: true
  },
  {
    id: 'elc-mid-pc04',
    brand: 'electra',
    brandHe: 'אלקטרה',
    oem: 'midea',
    oemName: 'Midea',
    acTypes: ['wall-inverter', 'mini-central', 'multi-vrf'],
    code: 'PC04',
    title: 'שגיאת הנעת מדחס אינוורטר (מקביל ל-P4)',
    severity: 'critical',
    category: 'חשמל / אינוורטר',
    meaning: 'כשל סנכרון בין שבב הבקרה לשבב הנעת המדחס.',
    checks: [
      'בדוק צמת מדחס ונעלי כבל U-V-W',
      'מדוד התנגדות סלילים ומגר'
    ],
    solution: 'תיקון נעלי כבל / החלפת כרטיס חיצוני או מדחס לפי מגר.',
    quickTip: 'בדוק סימני שריפה על כרטיס המעבה.',
    verified: true
  },
  {
    id: 'elc-mid-pc08',
    brand: 'electra',
    brandHe: 'אלקטרה',
    oem: 'midea',
    oemName: 'Midea',
    acTypes: ['wall-inverter', 'mini-central'],
    code: 'PC08',
    title: 'הגנת עומס זרם יתר (Current Overload)',
    severity: 'critical',
    category: 'חשמל / אינוורטר',
    meaning: 'צריכת זרם מערכתית גבוהה מדי עקב עומס חום, מתח נמוך או מדחס מתאמץ.',
    checks: [
      'מדוד זרם בצבת אמפרמטר ומתח הזנה תחת עומס',
      'בדוק ניקיון מעבה ולחצי עבודה'
    ],
    solution: 'שטיפת מעבה / תיקון מתח הזנה / בדיקת מדחס.',
    quickTip: 'זרם גבוה + מתח נמוך = בדוק קו הזנה בלוח.',
    verified: true
  },
  {
    id: 'elc-mid-eh00',
    brand: 'electra',
    brandHe: 'אלקטרה',
    oem: 'midea',
    oemName: 'Midea',
    acTypes: ['wall-inverter', 'mini-central'],
    code: 'EH00',
    title: 'שגיאת EEPROM בכרטיס הפנימי (מקביל ל-E0)',
    severity: 'critical',
    category: 'חשמל / אינוורטר',
    meaning: 'שיבוש פרמטרים בזיכרון הלוח הפנימי.',
    checks: [
      'נתק חשמל ל-10 דקות ובדוק הארקה'
    ],
    solution: 'החלפת כרטיס פיקוד פנימי.',
    quickTip: 'מופיע לאחר נחשול מתח.',
    verified: true
  },
  {
    id: 'elc-mid-eh0b',
    brand: 'electra',
    brandHe: 'אלקטרה',
    oem: 'midea',
    oemName: 'Midea',
    acTypes: ['wall-inverter'],
    code: 'EH0b / EH0A',
    title: 'תקלת תקשורת בין הלוח הפנימי לכרטיס התצוגה',
    severity: 'warning',
    category: 'תקשורת',
    meaning: 'נתק בכבל השטוח/צמה בין הכרטיס הראשי לצג ה-LED הפנימי.',
    checks: [
      'נתק חשמל, פתח פאנל קדמי וחזק/נקה את קונקטור כבל התצוגה משני צדדיו',
      'בדוק שאין קרע בכבל באזור ציר הפאנל'
    ],
    solution: 'חיזוק/החלפת כבל התצוגה או כרטיס התצוגה.',
    quickTip: 'קורה לעיתים קרובות אחרי ניקוי פילטרים/שטיפה כשכבל התצוגה נמתח.',
    verified: true
  },
  {
    id: 'elc-mid-el0c',
    brand: 'electra',
    brandHe: 'אלקטרה',
    oem: 'midea',
    oemName: 'Midea',
    acTypes: ['wall-inverter', 'mini-central'],
    code: 'EL0C',
    title: 'זיהוי דליפת גז / חוסר קרר (מקביל ל-EC)',
    severity: 'critical',
    category: 'גז ולחץ',
    meaning: 'המערכת לא משיגה הפרש טמפרטורה תקין במאייד עקב חוסר גז.',
    checks: [
      'בדוק לחצי גז, כתמי שמן בפליירים וניקיון פילטרים'
    ],
    solution: 'תיקון דליפה, ואקום ומילוי גז לפי משקל יצרן.',
    quickTip: 'אותה תקלה בדיוק כמו EC — בפורמט 4 התווים החדש.',
    verified: true
  },

  // =========================================================================
  // טורנדו -> Hisense OEM (קודים מספריים 33–39 + קודי E/F)
  // =========================================================================
  {
    id: 'tor-his-33',
    brand: 'tornado',
    brandHe: 'טורנדו',
    oem: 'hisense',
    oemName: 'Hisense (הייסנס)',
    acTypes: ['wall-inverter'],
    code: '33',
    title: 'תקלת חיישן טמפרטורה פנימי (חדר או סוללה)',
    severity: 'warning',
    category: 'חיישנים',
    meaning: 'נתק או קצר בחיישן האוויר החוזר או חיישן סוללת המאייד בדגמי Hisense.',
    checks: [
      'בדוק את שני קונקטורי החיישנים על הכרטיס הפנימי',
      'מדוד התנגדות (5KΩ או 10KΩ ב-25°C לפי דגם)'
    ],
    solution: 'החלפת החיישן הפגום ואיפוס מתח.',
    quickTip: 'קודים מספריים דו-ספרתיים (33, 36, 38, 39) מזהים מיד פלטפורמת Hisense!',
    verified: true
  },
  {
    id: 'tor-his-36',
    brand: 'tornado',
    brandHe: 'טורנדו',
    oem: 'hisense',
    oemName: 'Hisense (הייסנס)',
    acTypes: ['wall-inverter'],
    code: '36',
    title: 'תקלת תקשורת בין יחידת פנים ליחידת חוץ',
    severity: 'critical',
    category: 'תקשורת',
    meaning: 'אובדן תקשורת בין הכרטיס הפנימי לחיצוני (הקוד הנפוץ ביותר ב-Hisense).',
    checks: [
      'בדוק 230V במעבה ופיוזים על הלוח החיצוני',
      'בדוק רציפות והידוק כבל בין-יחידות (1-2-3) ללא הצלבה',
      'מדוד פולסי תקשורת DC'
    ],
    solution: 'תיקון כבל בין-יחידות / פיוז או החלפת כרטיס פגום.',
    quickTip: 'הקוד הכי שכיח בדגמי Hisense אינוורטר.',
    verified: true
  },
  {
    id: 'tor-his-38',
    brand: 'tornado',
    brandHe: 'טורנדו',
    oem: 'hisense',
    oemName: 'Hisense (הייסנס)',
    acTypes: ['wall-inverter'],
    code: '38',
    title: 'שגיאת EEPROM / אי-התאמת נתונים בלוח',
    severity: 'critical',
    category: 'חשמל / אינוורטר',
    meaning: 'שיבוש זיכרון EEPROM בכרטיס הפנימי או החיצוני.',
    checks: [
      'בצע איפוס מתח ראשי ל-10 דקות ובדוק הארקה'
    ],
    solution: 'החלפת כרטיס פיקוד תקול.',
    quickTip: 'נפוץ אחרי קפיצות מתח.',
    verified: true
  },
  {
    id: 'tor-his-39',
    brand: 'tornado',
    brandHe: 'טורנדו',
    oem: 'hisense',
    oemName: 'Hisense (הייסנס)',
    acTypes: ['wall-inverter'],
    code: '39',
    title: 'תקלת מנוע מפוח פנימי (אין משוב / תקוע)',
    severity: 'warning',
    category: 'מנוע / מאוורר',
    meaning: 'המאיץ הפנימי תקוע, חוט משוב מנותק או כשל בדרייבר המפוח.',
    checks: [
      'סובב מאיץ ביד ובדוק קונקטור המנוע על הלוח הפנימי',
      'מדוד קבל מנוע (AC) או יציאת DC מהכרטיס'
    ],
    solution: 'החלפת קבל / מנוע מפוח פנימי.',
    quickTip: 'בדוק גומיית מיסב צד שמאל שלא תפסה את הציר.',
    verified: true
  },
  {
    id: 'tor-his-e1',
    brand: 'tornado',
    brandHe: 'טורנדו',
    oem: 'hisense',
    oemName: 'Hisense (הייסנס)',
    acTypes: ['mini-central', 'wall-inverter'],
    code: 'E1',
    title: 'תקלת חיישן טמפרטורת חדר (PAC / Hisense)',
    severity: 'warning',
    category: 'חיישנים',
    meaning: 'נתק או קצר בחיישן האוויר החוזר.',
    checks: [
      'בדוק חיבור חיישן חדר על הלוח ומדוד התנגדות (5KΩ/10KΩ)'
    ],
    solution: 'החלפת חיישן טמפרטורת חדר.',
    quickTip: 'ב-Hisense מסחרי/מתועל E1 = חיישן חדר, E2 = חיישן סוללה.',
    verified: true
  },
  {
    id: 'tor-his-e2',
    brand: 'tornado',
    brandHe: 'טורנדו',
    oem: 'hisense',
    oemName: 'Hisense (הייסנס)',
    acTypes: ['mini-central', 'wall-inverter'],
    code: 'E2',
    title: 'תקלת חיישן סוללה פנימית (PAC) / תקשורת',
    severity: 'warning',
    category: 'חיישנים',
    meaning: 'נתק או קצר בחיישן מחליף החום הפנימי.',
    checks: [
      'שלוף חיישן מהסוללה הפנימית ומדוד התנגדות'
    ],
    solution: 'החלפת חיישן סוללה פנימית.',
    quickTip: 'בדוק רטיבות בכיס הנחושת.',
    verified: true
  },
  {
    id: 'tor-his-e3',
    brand: 'tornado',
    brandHe: 'טורנדו',
    oem: 'hisense',
    oemName: 'Hisense (הייסנס)',
    acTypes: ['mini-central'],
    code: 'E3',
    title: 'תקלת תקשורת עם היחידה החיצונית',
    severity: 'critical',
    category: 'תקשורת',
    meaning: 'נתק בכבל התקשורת או תקלה בכרטיס החיצוני.',
    checks: [
      'בדוק 230V במעבה, פיוזים ורציפות כבל התקשורת'
    ],
    solution: 'תיקון כבל תקשורת / כרטיס חיצוני.',
    quickTip: 'בצע איפוס מתח ל-5 דקות לפני החלפת חלקים.',
    verified: true
  },
  {
    id: 'tor-his-e4',
    brand: 'tornado',
    brandHe: 'טורנדו',
    oem: 'hisense',
    oemName: 'Hisense (הייסנס)',
    acTypes: ['mini-central', 'wall-inverter'],
    code: 'E4',
    title: 'הגנת זרם יתר במדחס (PAC) / EEPROM פנימי',
    severity: 'critical',
    category: 'חשמל / אינוורטר',
    meaning: 'עומס יתר במדחס, עודף גז או מתח הזנה נמוך.',
    checks: [
      'מדוד זרם מדחס ומתח הזנה תחת עומס',
      'בדוק ניקיון מעבה ולחצי גז'
    ],
    solution: 'שטיפת מעבה / איזון גז / תיקון מתח הזנה.',
    quickTip: 'בדוק תמיד זרם בצבת מול מדבקת היצרן.',
    verified: true
  },
  {
    id: 'tor-his-e5',
    brand: 'tornado',
    brandHe: 'טורנדו',
    oem: 'hisense',
    oemName: 'Hisense (הייסנס)',
    acTypes: ['mini-central', 'wall-inverter'],
    code: 'E5',
    title: 'תקלת מאוורר חיצוני / הגנת IPM',
    severity: 'critical',
    category: 'מנוע / מאוורר',
    meaning: 'מאוורר המעבה חסום/תקול או שה-IPM נכנס להגנה.',
    checks: [
      'בדוק סיבוב מדחף חיצוני, קונקטור מנוע וניקיון מעבה'
    ],
    solution: 'החלפת מנוע מאוורר חיצוני או כרטיס מעבה.',
    quickTip: 'בדוק שמנוע ה-DC לא מקוצר לפני חיבור כרטיס חדש.',
    verified: true
  },
  {
    id: 'tor-his-e7',
    brand: 'tornado',
    brandHe: 'טורנדו',
    oem: 'hisense',
    oemName: 'Hisense (הייסנס)',
    acTypes: ['wall-inverter', 'mini-central'],
    code: 'E7',
    title: 'תקלת מעגל תקשורת פנים-חוץ',
    severity: 'critical',
    category: 'תקשורת',
    meaning: 'כשל בחיבור התקשורת בין המאייד למעבה.',
    checks: [
      'בדוק רציפות כבל בין-יחידות ומתח הזנה במעבה'
    ],
    solution: 'תיקון חיווט או החלפת כרטיס.',
    quickTip: 'בדוק קודם פיוזים על כרטיס המעבה.',
    verified: true
  },
  {
    id: 'tor-his-f1',
    brand: 'tornado',
    brandHe: 'טורנדו',
    oem: 'hisense',
    oemName: 'Hisense (הייסנס)',
    acTypes: ['wall-inverter', 'mini-central'],
    code: 'F1',
    title: 'הגנת מודול IPM (אינוורטר חיצוני)',
    severity: 'critical',
    category: 'חשמל / אינוורטר',
    meaning: 'חום יתר, קצר או זרם יתר במודול ה-IPM.',
    checks: [
      'מדוד התנגדות סלילי מדחס (U-V-W) ומגר לאדמה',
      'בדוק ניקיון מעבה ומאוורר חיצוני'
    ],
    solution: 'ניקוי מעבה; במדחס תקין — החלפת כרטיס חיצוני.',
    quickTip: 'בדיקת מגר חובה לפני הזמנת כרטיס.',
    verified: true
  },
  {
    id: 'tor-his-f4',
    brand: 'tornado',
    brandHe: 'טורנדו',
    oem: 'hisense',
    oemName: 'Hisense (הייסנס)',
    acTypes: ['wall-inverter', 'mini-central'],
    code: 'F4',
    title: 'הגנת טמפרטורת פריקה גבוהה במדחס',
    severity: 'critical',
    category: 'גז ולחץ',
    meaning: 'חום פריקה חריג — חוסר גז, מעבה חסום או חיישן פריקה תקול.',
    checks: [
      'בדוק לחצי גז ודליפות בפליירים',
      'מדוד התנגדות חיישן הפריקה'
    ],
    solution: 'תיקון דליפה ומילוי גז לפי משקל / החלפת חיישן פריקה.',
    quickTip: 'בדוק חום אמיתי על צינור הפריקה במדחום.',
    verified: true
  },

  // =========================================================================
  // LG -> LG מקורי (CH01 – CH67 ממדריכי שירות רשמיים)
  // =========================================================================
  {
    id: 'lg-ch01',
    brand: 'lg',
    brandHe: 'LG',
    oem: 'lg',
    oemName: 'LG מקורי',
    acTypes: ['wall-inverter', 'mini-central', 'multi-vrf'],
    code: 'CH01',
    title: 'תקלת חיישן טמפרטורת חדר (אוויר חוזר)',
    severity: 'warning',
    category: 'חיישנים',
    meaning: 'נתק או קצר בחיישן האוויר החוזר ביחידה הפנימית.',
    checks: [
      'בדוק קונקטור חיישן אוויר חוזר על הלוח הפנימי',
      'מדוד התנגדות (10KΩ ב-25°C ברוב דגמי LG)'
    ],
    solution: 'החלפת חיישן אוויר חוזר.',
    quickTip: 'ב-LG כל קודי התקלה מתחילים ב-CH (או מוצגים במספר הבהובי LED).',
    verified: true
  },
  {
    id: 'lg-ch02',
    brand: 'lg',
    brandHe: 'LG',
    oem: 'lg',
    oemName: 'LG מקורי',
    acTypes: ['wall-inverter', 'mini-central', 'multi-vrf'],
    code: 'CH02',
    title: 'תקלת חיישן צינור כניסה בסוללה הפנימית',
    severity: 'warning',
    category: 'חיישנים',
    meaning: 'נתק או קצר בתרמיסטור צנרת המאייד.',
    checks: [
      'שלוף את החיישן מכיס הנחושת ובדוק קורוזיה',
      'מדוד התנגדות (5KΩ ב-25°C ברוב חיישני צנרת של LG)'
    ],
    solution: 'החלפת חיישן צנרת פנימית (5KΩ).',
    quickTip: 'שים לב: ב-LG חיישן אוויר הוא 10KΩ וחיישן צנרת לרוב 5KΩ!',
    verified: true
  },
  {
    id: 'lg-ch05',
    brand: 'lg',
    brandHe: 'LG',
    oem: 'lg',
    oemName: 'LG מקורי',
    acTypes: ['wall-inverter', 'mini-central', 'multi-vrf'],
    code: 'CH05',
    title: 'תקלת תקשורת פנים-חוץ (Indoor → Outdoor)',
    severity: 'critical',
    category: 'תקשורת',
    meaning: 'אובדן תקשורת בין המאייד למעבה על קו הפיקוד (טרמינל 3).',
    checks: [
      'בדוק 230V במעבה ופיוזים בכרטיס החיצוני',
      'בדוק רציפות וחיבור תקין של כבל 1-2-3 ללא הצלבה',
      'מדוד פולסי מתח DC על גיד 3 מול N'
    ],
    solution: 'תיקון כבל תקשורת / פיוז או החלפת הכרטיס שאינו משדר.',
    quickTip: 'CH05 = תקשורת פנים-חוץ; CH53 = אובדן משוב מהמעבה לפנים.',
    verified: true
  },
  {
    id: 'lg-ch10',
    brand: 'lg',
    brandHe: 'LG',
    oem: 'lg',
    oemName: 'LG מקורי',
    acTypes: ['wall-inverter', 'mini-central', 'multi-vrf'],
    code: 'CH10',
    title: 'נעילה / תקלת משוב במנוע מפוח פנימי',
    severity: 'warning',
    category: 'מנוע / מאוורר',
    meaning: 'מנוע המאיץ הפנימי תקוע, מנותק או לא מחזיר אות Hall.',
    checks: [
      'סובב מאיץ ביד (לא תפוס?)',
      'בדוק צמת המנוע ומתח DC מהכרטיס הפנימי'
    ],
    solution: 'החלפת מנוע מפוח פנימי BLDC (לאחר בדיקת קצר).',
    quickTip: 'ודא שאין קצר בסלילי המנוע לפני חיבור כרטיס פנימי חדש.',
    verified: true
  },
  {
    id: 'lg-ch21',
    brand: 'lg',
    brandHe: 'LG',
    oem: 'lg',
    oemName: 'LG מקורי',
    acTypes: ['wall-inverter', 'mini-central', 'multi-vrf'],
    code: 'CH21',
    title: 'שגיאת DC Peak / תקלת מודול IPM',
    severity: 'critical',
    category: 'חשמל / אינוורטר',
    meaning: 'קפיצת זרם/מתח DC חדה במדחס שהפעילה הגנת IPM.',
    checks: [
      'מדוד התנגדות סלילי מדחס (U-V-W) ובידוד להארקה (מגר)',
      'בדוק מעבה סתום או עודף גז'
    ],
    solution: 'אם המדחס תקין במגר — החלפת כרטיס אינוורטר חיצוני; אם מקוצר — מדחס.',
    quickTip: 'התקלה הנפוצה ביותר בכרטיסי אינוורטר LG.',
    verified: true
  },
  {
    id: 'lg-ch22',
    brand: 'lg',
    brandHe: 'LG',
    oem: 'lg',
    oemName: 'LG מקורי',
    acTypes: ['wall-inverter', 'mini-central', 'multi-vrf'],
    code: 'CH22',
    title: 'זרם כניסה AC גבוה מדי (CT2 Overcurrent)',
    severity: 'critical',
    category: 'חשמל / אינוורטר',
    meaning: 'הזרם הכללי הנמשך מהרשת חרג מהסף הבטוח.',
    checks: [
      'מדוד מתח הזנה תחת עומס וזרם בצבת',
      'בדוק סוללת מעבה סתומה ולחצי עבודה'
    ],
    solution: 'ניקוי מעבה / תיקון נפילת מתח / בדיקת מדחס.',
    quickTip: 'נפילת מתח בשקע מעלה את צריכת הזרם ומקפיצה CH22.',
    verified: true
  },
  {
    id: 'lg-ch23',
    brand: 'lg',
    brandHe: 'LG',
    oem: 'lg',
    oemName: 'LG מקורי',
    acTypes: ['wall-inverter', 'mini-central', 'multi-vrf'],
    code: 'CH23',
    title: 'מתח DC Link נמוך מדי במעבה',
    severity: 'critical',
    category: 'חשמל / אינוורטר',
    meaning: 'מתח ה-DC על קבלי הכוח בכרטיס החיצוני נמוך מהסף.',
    checks: [
      'מדוד מתח AC בכניסת המעבה (מתחת ל-195V?)',
      'בדוק מגעים רופפים בהזנה וקבלי/גשר כרטיס חיצוני'
    ],
    solution: 'תיקון קו הזנה רופף או החלפת כרטיס חיצוני.',
    quickTip: 'בדוק תמיד מגעים שרופים במפסק השירות ליד המעבה.',
    verified: true
  },
  {
    id: 'lg-ch26',
    brand: 'lg',
    brandHe: 'LG',
    oem: 'lg',
    oemName: 'LG מקורי',
    acTypes: ['wall-inverter', 'mini-central', 'multi-vrf'],
    code: 'CH26',
    title: 'נעילת מדחס / כשל הנעה (Compressor Lock)',
    severity: 'critical',
    category: 'חשמל / אינוורטר',
    meaning: 'מדחס האינוורטר תפוס מכנית או לא מצליח להתחיל סיבוב.',
    checks: [
      'בדוק נעלי כבל U-V-W על ראש המדחס, התנגדות סלילים ומגר',
      'ודא שברזי השירות פתוחים והמתן לאיזון לחצים'
    ],
    solution: 'תיקון חיווט מדחס; במדחס תפוס — החלפת מדחס; אחרת כרטיס אינוורטר.',
    quickTip: 'האזן אם המדחס מנסה "לבעוט" 3 פעמים ונעצר — סימן למדחס תפוס.',
    verified: true
  },
  {
    id: 'lg-ch29',
    brand: 'lg',
    brandHe: 'LG',
    oem: 'lg',
    oemName: 'LG מקורי',
    acTypes: ['wall-inverter', 'mini-central', 'multi-vrf'],
    code: 'CH29',
    title: 'זרם יתר בפאזות מדחס האינוורטר',
    severity: 'critical',
    category: 'חשמל / אינוורטר',
    meaning: 'זרם חריג בפאזות המדחס עקב עודף גז, חזרת נוזל או קצר בסליל.',
    checks: [
      'מדוד התנגדויות סלילים ומגר',
      'בדוק לחצי עבודה וכמות גז'
    ],
    solution: 'איזון גז או החלפת מדחס/כרטיס לפי תוצאות מגר.',
    quickTip: 'עודף גז בקירור גורם לחזרת נוזל ול-CH29.',
    verified: true
  },
  {
    id: 'lg-ch32',
    brand: 'lg',
    brandHe: 'LG',
    oem: 'lg',
    oemName: 'LG מקורי',
    acTypes: ['wall-inverter', 'mini-central', 'multi-vrf'],
    code: 'CH32',
    title: 'טמפרטורת צינור פריקה גבוהה מדי (>110°C)',
    severity: 'critical',
    category: 'גז ולחץ',
    meaning: 'חיישן הפריקה מדד חום קיצוני עקב חוסר גז, סתימה או מעבה סתום.',
    checks: [
      'בדוק חוסר גז ודליפות בפליירים',
      'נקה סוללת מעבה ובדוק EEV וחיישן פריקה'
    ],
    solution: 'תיקון דליפה ומילוי גז לפי משקל / ניקוי מעבה.',
    quickTip: 'הסיבה מספר 1 ל-CH32 ב-LG היא חוסר גז.',
    verified: true
  },
  {
    id: 'lg-ch38',
    brand: 'lg',
    brandHe: 'LG',
    oem: 'lg',
    oemName: 'LG מקורי',
    acTypes: ['wall-inverter', 'mini-central', 'multi-vrf'],
    code: 'CH38',
    title: 'התראת חוסר גז / דליפת קרר',
    severity: 'critical',
    category: 'גז ולחץ',
    meaning: 'המערכת זיהתה ירידת לחץ/תפוקה התואמת מחסור משמעותי בגז.',
    checks: [
      'בדוק לחץ עבודה, Superheat וכתמי שמן בפליירים ובשסתומים'
    ],
    solution: 'איתור ותיקון הדליפה, ואקום ומילוי גז לפי משקל יצרן.',
    quickTip: 'אל תוסיף גז לפני איתור הדליפה.',
    verified: true
  },
  {
    id: 'lg-ch41',
    brand: 'lg',
    brandHe: 'LG',
    oem: 'lg',
    oemName: 'LG מקורי',
    acTypes: ['wall-inverter', 'mini-central', 'multi-vrf'],
    code: 'CH41',
    title: 'תקלת חיישן פריקת מדחס (Discharge Sensor)',
    severity: 'warning',
    category: 'חיישנים',
    meaning: 'נתק או קצר בתרמיסטור ראש המדחס.',
    checks: [
      'בדוק את צמת חיישן הפריקה על הלוח החיצוני ומדוד התנגדות (200KΩ ב-25°C ב-LG)'
    ],
    solution: 'החלפת חיישן פריקה מקורי של LG.',
    quickTip: 'חיישן הפריקה ב-LG הוא לרוב 200KΩ ב-25°C — חובה מקורי!',
    verified: true
  },
  {
    id: 'lg-ch44',
    brand: 'lg',
    brandHe: 'LG',
    oem: 'lg',
    oemName: 'LG מקורי',
    acTypes: ['wall-inverter', 'mini-central', 'multi-vrf'],
    code: 'CH44',
    title: 'תקלת חיישן טמפרטורת אוויר חיצוני',
    severity: 'warning',
    category: 'חיישנים',
    meaning: 'נתק או קצר בחיישן הסביבה בגב המעבה.',
    checks: [
      'בדוק את החיישן בגב המעבה ומדוד התנגדות (10KΩ ב-25°C)'
    ],
    solution: 'החלפת חיישן אוויר חיצוני.',
    quickTip: 'תיקון מהיר של 5 דקות.',
    verified: true
  },
  {
    id: 'lg-ch45',
    brand: 'lg',
    brandHe: 'LG',
    oem: 'lg',
    oemName: 'LG מקורי',
    acTypes: ['wall-inverter', 'mini-central', 'multi-vrf'],
    code: 'CH45',
    title: 'תקלת חיישן אמצע סוללת מעבה חיצונית',
    severity: 'warning',
    category: 'חיישנים',
    meaning: 'נתק או קצר בתרמיסטור האמצעי של מחליף החום החיצוני.',
    checks: [
      'בדוק מיקום החיישן בסוללה ומדוד התנגדות (5KΩ ב-25°C)'
    ],
    solution: 'החלפת חיישן סוללת מעבה (5KΩ).',
    quickTip: 'קורוזיה בסוללה החיצונית היא הסיבה המרכזית ל-CH45.',
    verified: true
  },
  {
    id: 'lg-ch53',
    brand: 'lg',
    brandHe: 'LG',
    oem: 'lg',
    oemName: 'LG מקורי',
    acTypes: ['wall-inverter', 'mini-central', 'multi-vrf'],
    code: 'CH53',
    title: 'כשל תקשורת חוזרת (Outdoor → Indoor)',
    severity: 'critical',
    category: 'תקשורת',
    meaning: 'היחידה הפנימית לא מקבלת אות חוזר מהכרטיס החיצוני.',
    checks: [
      'בדוק 230V ופיוזים בכרטיס החיצוני',
      'בדוק רציפות כבל תקשורת (גיד 3) והידוק מהדקים'
    ],
    solution: 'תיקון כבל/פיוז או החלפת כרטיס חיצוני.',
    quickTip: 'אם הכרטיס החיצוני כבוי לגמרי — בדוק פיוז 20A/3.15A.',
    verified: true
  },
  {
    id: 'lg-ch61',
    brand: 'lg',
    brandHe: 'LG',
    oem: 'lg',
    oemName: 'LG מקורי',
    acTypes: ['wall-inverter', 'mini-central', 'multi-vrf'],
    code: 'CH61',
    title: 'טמפרטורת סוללת מעבה גבוהה מדי',
    severity: 'warning',
    category: 'גז ולחץ',
    meaning: 'סוללת המעבה התחממה מעל המותר בקירור.',
    checks: [
      'שטוף סוללת מעבה ובדוק אוורור ומאוורר חיצוני',
      'בדוק עודף גז'
    ],
    solution: 'שטיפת מעבה ושחרור חסימות אוויר.',
    quickTip: 'נפוץ מאוד במסתורי כביסה סגורים בקיץ.',
    verified: true
  },
  {
    id: 'lg-ch67',
    brand: 'lg',
    brandHe: 'LG',
    oem: 'lg',
    oemName: 'LG מקורי',
    acTypes: ['wall-inverter', 'mini-central', 'multi-vrf'],
    code: 'CH67',
    title: 'נעילת מנוע מאוורר חיצוני BLDC',
    severity: 'critical',
    category: 'מנוע / מאוורר',
    meaning: 'מנוע המאוורר החיצוני אינו מסתובב או לא מחזיר משוב RPM.',
    checks: [
      'ודא שאין חסימה פיזית על המדחף',
      'בדוק קונקטור מנוע והתנגדויות (ללא קצר!) ומתחי יציאה מהלוח'
    ],
    solution: 'החלפת מנוע מאוורר חיצוני BLDC (או לוח חיצוני אם אין הזנה).',
    quickTip: 'מדוד קצר במנוע לפני חיבור כרטיס חיצוני חדש.',
    verified: true
  },

  // =========================================================================
  // Samsung -> Samsung מקורי (E101 – E554 ממדריכי שירות רשמיים)
  // =========================================================================
  {
    id: 'sam-e101',
    brand: 'samsung',
    brandHe: 'Samsung',
    oem: 'samsung',
    oemName: 'Samsung מקורי',
    acTypes: ['wall-inverter', 'mini-central', 'multi-vrf'],
    code: 'E101',
    title: 'תקלת תקשורת פנים-חוץ (1 דקה ללא מענה)',
    severity: 'critical',
    category: 'תקשורת',
    meaning: 'אבד הקשר בין היחידה הפנימית ליחידה החיצונית.',
    checks: [
      'בדוק 230V במעבה ונורות LED על הלוח החיצוני',
      'בדוק רציפות והידוק כבל התקשורת (F1-F2 / 1-2-3)',
      'בצע איפוס מתח ראשי ל-5 דקות'
    ],
    solution: 'תיקון כבל תקשורת / פיוז או החלפת כרטיס פגום.',
    quickTip: 'בסמסונג יש לדים אדום/ירוק/צהוב על המעבה שנותנים אבחון מדויק נוסף.',
    verified: true
  },
  {
    id: 'sam-e121',
    brand: 'samsung',
    brandHe: 'Samsung',
    oem: 'samsung',
    oemName: 'Samsung מקורי',
    acTypes: ['wall-inverter', 'mini-central', 'multi-vrf'],
    code: 'E121',
    title: 'תקלת חיישן טמפרטורת חדר פנימי',
    severity: 'warning',
    category: 'חיישנים',
    meaning: 'נתק או קצר בתרמיסטור האוויר החוזר הפנימי.',
    checks: [
      'בדוק קונקטור החיישן על הלוח הפנימי ומדוד התנגדות (10KΩ ב-25°C)'
    ],
    solution: 'החלפת חיישן טמפרטורת חדר (10KΩ).',
    quickTip: 'תיקון מהיר של 5 דקות.',
    verified: true
  },
  {
    id: 'sam-e122',
    brand: 'samsung',
    brandHe: 'Samsung',
    oem: 'samsung',
    oemName: 'Samsung מקורי',
    acTypes: ['wall-inverter', 'mini-central', 'multi-vrf'],
    code: 'E122',
    title: 'תקלת חיישן סוללה פנימית (EVA-IN)',
    severity: 'warning',
    category: 'חיישנים',
    meaning: 'נתק או קצר בחיישן צנרת המאייד הפנימי.',
    checks: [
      'שלוף את החיישן מהכיס בסוללה ומדוד התנגדות (10KΩ ב-25°C)'
    ],
    solution: 'החלפת חיישן EVA-IN והחזרתו לכיס הנחושת.',
    quickTip: 'ודא שאין רטיבות בקונקטור על הכרטיס.',
    verified: true
  },
  {
    id: 'sam-e154',
    brand: 'samsung',
    brandHe: 'Samsung',
    oem: 'samsung',
    oemName: 'Samsung מקורי',
    acTypes: ['wall-inverter', 'mini-central', 'multi-vrf'],
    code: 'E154',
    title: 'תקלת מנוע מפוח פנימי (Fan Motor Error)',
    severity: 'warning',
    category: 'מנוע / מאוורר',
    meaning: 'מנוע המאיץ הפנימי תקוע, מנותק או חסר משוב מהירות.',
    checks: [
      'סובב את המאיץ ביד ובדוק קונקטור מנוע וקבל/מתח DC'
    ],
    solution: 'החלפת קבל או מנוע מפוח פנימי.',
    quickTip: 'בדוק שמאיץ לא עמוס עובש או תפוס במיסב השמאלי.',
    verified: true
  },
  {
    id: 'sam-e201',
    brand: 'samsung',
    brandHe: 'Samsung',
    oem: 'samsung',
    oemName: 'Samsung מקורי',
    acTypes: ['multi-vrf'],
    code: 'E201',
    title: 'כשל זיהוי / התאמת כמות יחידות פנים (Tracking)',
    severity: 'critical',
    category: 'תקשורת',
    meaning: 'חוסר התאמה בין מספר יחידות הפנים המוגדר במעבה לכמות שזוהו בפועל.',
    checks: [
      'ודא שכל יחידות הפנים מקבלות מתח ומחוברות ל-F1-F2',
      'בצע סריקת כתובות (Auto-Addressing / K2 Reset) במעבה'
    ],
    solution: 'חיבור היחידה החסרה והרצת Tracking מחדש במעבה.',
    quickTip: 'נפוץ מאוד ב-Multi/DVM כשמפסק של יחידת פנים אחת קפץ.',
    verified: true
  },
  {
    id: 'sam-e202',
    brand: 'samsung',
    brandHe: 'Samsung',
    oem: 'samsung',
    oemName: 'Samsung מקורי',
    acTypes: ['wall-inverter', 'mini-central', 'multi-vrf'],
    code: 'E202',
    title: 'אובדן תקשורת פנים-חוץ לאחר אתחול',
    severity: 'critical',
    category: 'תקשורת',
    meaning: 'יחידת החוץ לא קיבלה חבילות נתונים מהפנים לאחר סיום הזיהוי הראשוני.',
    checks: [
      'בדוק רציפות כבל תקשורת (F1-F2) והפרעות מקווי כוח',
      'בדוק פיוזים ומתח בשתי היחידות'
    ],
    solution: 'תיקון כבל תקשורת / כרטיס.',
    quickTip: 'E101 מופיע בפנים, E202 לרוב מזוהה מהמעבה.',
    verified: true
  },
  {
    id: 'sam-e221',
    brand: 'samsung',
    brandHe: 'Samsung',
    oem: 'samsung',
    oemName: 'Samsung מקורי',
    acTypes: ['wall-inverter', 'mini-central', 'multi-vrf'],
    code: 'E221',
    title: 'תקלת חיישן אוויר חיצוני (OUT-TH)',
    severity: 'warning',
    category: 'חיישנים',
    meaning: 'נתק או קצר בחיישן הסביבה החיצונית.',
    checks: [
      'בדוק חיישן OUT-TH בגב המעבה ומדוד התנגדות (10KΩ ב-25°C)'
    ],
    solution: 'החלפת חיישן OUT-TH.',
    quickTip: 'תיקון של 5 דקות בגב המעבה.',
    verified: true
  },
  {
    id: 'sam-e231',
    brand: 'samsung',
    brandHe: 'Samsung',
    oem: 'samsung',
    oemName: 'Samsung מקורי',
    acTypes: ['wall-inverter', 'mini-central', 'multi-vrf'],
    code: 'E231',
    title: 'תקלת חיישן סוללת מעבה (COND-TH)',
    severity: 'warning',
    category: 'חיישנים',
    meaning: 'נתק או קצר בחיישן יציאת המעבה.',
    checks: [
      'בדוק חיבור COND-TH על הלוח החיצוני ומדוד התנגדות (10KΩ ב-25°C)'
    ],
    solution: 'החלפת חיישן COND-TH.',
    quickTip: 'נפגע לרוב מקורוזיה במעבה.',
    verified: true
  },
  {
    id: 'sam-e251',
    brand: 'samsung',
    brandHe: 'Samsung',
    oem: 'samsung',
    oemName: 'Samsung מקורי',
    acTypes: ['wall-inverter', 'mini-central', 'multi-vrf'],
    code: 'E251',
    title: 'תקלת חיישן פריקת מדחס (DIS-TH)',
    severity: 'warning',
    category: 'חיישנים',
    meaning: 'נתק או קצר בתרמיסטור ראש המדחס.',
    checks: [
      'בדוק חיווט DIS-TH ומדוד התנגדות (200KΩ ב-25°C ברוב דגמי סמסונג)'
    ],
    solution: 'החלפת חיישן פריקה מקורי של סמסונג.',
    quickTip: 'E416 = חום פריקה גבוה בפועל; E251 = החיישן עצמו מנותק/מקוצר.',
    verified: true
  },
  {
    id: 'sam-e403',
    brand: 'samsung',
    brandHe: 'Samsung',
    oem: 'samsung',
    oemName: 'Samsung מקורי',
    acTypes: ['wall-inverter', 'mini-central', 'multi-vrf'],
    code: 'E403',
    title: 'הגנת קפיאה בסוללה הפנימית',
    severity: 'warning',
    category: 'גז ולחץ',
    meaning: 'עצירת מדחס עקב חשש לקפיאת המאייד או חזרת נוזל.',
    checks: [
      'נקה פילטרים וסוללה פנימית ובדוק מהירות מפוח',
      'בדוק לחצי גז ותפקוד EEV'
    ],
    solution: 'ניקוי פילטרים/סוללה או טיפול בחוסר גז/EEV.',
    quickTip: 'פילטרים סתומים הם הסיבה הראשונה ל-E403.',
    verified: true
  },
  {
    id: 'sam-e416',
    brand: 'samsung',
    brandHe: 'Samsung',
    oem: 'samsung',
    oemName: 'Samsung מקורי',
    acTypes: ['wall-inverter', 'mini-central', 'multi-vrf'],
    code: 'E416',
    title: 'טמפרטורת פריקה גבוהה מדי במדחס',
    severity: 'critical',
    category: 'גז ולחץ',
    meaning: 'המדחס עצר בגלל גז פריקה לוהט — חוסר גז או ברז שירות סגור.',
    checks: [
      'ודא שברזי השירות פתוחים ובדוק לחצי גז ודליפות',
      'שטוף סוללת מעבה'
    ],
    solution: 'תיקון דליפה ומילוי גז לפי משקל / פתיחת ברזים.',
    quickTip: 'אם הגז תקין — בדוק חיישן DIS-TH ושסתום EEV.',
    verified: true
  },
  {
    id: 'sam-e422',
    brand: 'samsung',
    brandHe: 'Samsung',
    oem: 'samsung',
    oemName: 'Samsung מקורי',
    acTypes: ['wall-inverter', 'mini-central', 'multi-vrf'],
    code: 'E422',
    title: 'חסימת זרימה / שסתום EEV סגור',
    severity: 'critical',
    category: 'גז ולחץ',
    meaning: 'זיהוי סתימה בצנרת, ברז שירות סגור או EEV תקוע סגור.',
    checks: [
      'ודא שברזי השירות (נוזל וגז) פתוחים עד הסוף',
      'בדוק קיפול בצנרת הנחושת וסליל שסתום ה-EEV'
    ],
    solution: 'פתיחת ברזים / תיקון קיפול צנרת / החלפת סליל או שסתום EEV.',
    quickTip: 'בהתקנה חדשה — כמעט תמיד ברז שירות שלא נפתח עד הסוף.',
    verified: true
  },
  {
    id: 'sam-e440',
    brand: 'samsung',
    brandHe: 'Samsung',
    oem: 'samsung',
    oemName: 'Samsung מקורי',
    acTypes: ['wall-inverter', 'mini-central', 'multi-vrf'],
    code: 'E440',
    title: 'איסור הפעלת חימום (טמפ\' חוץ גבוהה מדי)',
    severity: 'warning',
    category: 'חיישנים',
    meaning: 'טמפרטורת החוץ מעל הסף הבטוח לחימום (>30°C) — או חיישן חוץ מזייף.',
    checks: [
      'אם מדובר ביום חם — זו הגנה תקינה (המזגן לא יחמם ב-32°C בחוץ)',
      'אם קר בחוץ ומופיע E440 — בדוק את חיישן OUT-TH (E221)'
    ],
    solution: 'אם חם בחוץ — אין תקלה. אם קר — החלפת חיישן אוויר חיצוני.',
    quickTip: 'טכנאים נתקלים ב-E440 כשמנסים לבדוק חימום ביום קיץ חם.',
    verified: true
  },
  {
    id: 'sam-e461',
    brand: 'samsung',
    brandHe: 'Samsung',
    oem: 'samsung',
    oemName: 'Samsung מקורי',
    acTypes: ['wall-inverter', 'mini-central', 'multi-vrf'],
    code: 'E461',
    title: 'כשל הנעת מדחס אינוורטר (Startup Failure)',
    severity: 'critical',
    category: 'חשמל / אינוורטר',
    meaning: 'המדחס לא מצליח להתחיל להסתובב.',
    checks: [
      'בדוק נעלי כבל U-V-W על ראש המדחס, התנגדות סלילים ומגר',
      'בדוק שהמדחס לא נעול מכנית'
    ],
    solution: 'תיקון חיווט מדחס; במדחס תפוס — מדחס; אחרת כרטיס אינוורטר.',
    quickTip: 'בדוק תמיד מגר לפני החלפת לוח.',
    verified: true
  },
  {
    id: 'sam-e462',
    brand: 'samsung',
    brandHe: 'Samsung',
    oem: 'samsung',
    oemName: 'Samsung מקורי',
    acTypes: ['wall-inverter', 'mini-central', 'multi-vrf'],
    code: 'E462',
    title: 'חריגת זרם כניסה AC (I_Trip)',
    severity: 'critical',
    category: 'חשמל / אינוורטר',
    meaning: 'זרם הכניסה מהרשת חרג מהמותר.',
    checks: [
      'מדוד מתח כניסה AC תחת עומס וזרם בצבת',
      'בדוק ניקיון מעבה ולחצי גז'
    ],
    solution: 'ניקוי מעבה / תיקון נפילת מתח / בדיקת מדחס.',
    quickTip: 'בדוק מגעים שרופים במאמ"ת.',
    verified: true
  },
  {
    id: 'sam-e464',
    brand: 'samsung',
    brandHe: 'Samsung',
    oem: 'samsung',
    oemName: 'Samsung מקורי',
    acTypes: ['wall-inverter', 'mini-central', 'multi-vrf'],
    code: 'E464',
    title: 'הגנת זרם יתר IPM / DC Peak',
    severity: 'critical',
    category: 'חשמל / אינוורטר',
    meaning: 'קפיצת זרם חדה במודול ה-IPM החיצוני.',
    checks: [
      'מדוד התנגדות סלילי מדחס ומגר 500V',
      'בדוק דיודות IPM על הלוח החיצוני'
    ],
    solution: 'החלפת מדחס אם מקוצר; אחרת החלפת כרטיס אינוורטר חיצוני.',
    quickTip: 'הקוד הכי שכיח בתקלות כרטיס אינוורטר סמסונג.',
    verified: true
  },
  {
    id: 'sam-e466',
    brand: 'samsung',
    brandHe: 'Samsung',
    oem: 'samsung',
    oemName: 'Samsung מקורי',
    acTypes: ['wall-inverter', 'mini-central', 'multi-vrf'],
    code: 'E466',
    title: 'מתח DC-Link נמוך או גבוה מדי',
    severity: 'critical',
    category: 'חשמל / אינוורטר',
    meaning: 'מתח ה-DC בכרטיס החיצוני מחוץ לטווח התקין.',
    checks: [
      'מדוד מתח AC בכניסת המעבה (ובתלת-פאזי בדוק 3 פאזות)',
      'בדוק פיוזי EMI וחיבור סליל ה-Reactor'
    ],
    solution: 'תיקון הזנת חשמל / Reactor או החלפת כרטיס כוח חיצוני.',
    quickTip: 'פיוז שרוף בלוח EMI מקפיץ E466 מיד.',
    verified: true
  },
  {
    id: 'sam-e468',
    brand: 'samsung',
    brandHe: 'Samsung',
    oem: 'samsung',
    oemName: 'Samsung מקורי',
    acTypes: ['wall-inverter', 'mini-central', 'multi-vrf'],
    code: 'E468',
    title: 'תקלת חיישן זרם בכרטיס האינוורטר',
    severity: 'critical',
    category: 'חשמל / אינוורטר',
    meaning: 'נתק או קצר במעגל קריאת הזרם על הלוח החיצוני.',
    checks: [
      'בצע איפוס מתח ובדוק שאין קצר במדחס'
    ],
    solution: 'החלפת כרטיס אינוורטר חיצוני.',
    quickTip: 'תקלת חומרה על הלוח החיצוני.',
    verified: true
  },
  {
    id: 'sam-e554',
    brand: 'samsung',
    brandHe: 'Samsung',
    oem: 'samsung',
    oemName: 'Samsung מקורי',
    acTypes: ['wall-inverter', 'mini-central', 'multi-vrf'],
    code: 'E554',
    title: 'זיהוי דליפת גז / חוסר קרר חמור',
    severity: 'critical',
    category: 'גז ולחץ',
    meaning: 'אלגוריתם המערכת זיהה חוסר גז משמעותי (נפוץ גם ב-Smart Install).',
    checks: [
      'בדוק לחצי עבודה, ברזי שירות פתוחים ודליפות בפליירים'
    ],
    solution: 'תיקון דליפה, ואקום ומילוי גז לפי משקל יצרן.',
    quickTip: 'אם ברז שירות סגור בזמן הפעלה ראשונה — סמסונג מקפיץ E554.',
    verified: true
  }
];
