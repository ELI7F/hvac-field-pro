// גל הרחבה שלישי (v2.0.0): Fujitsu General, Family / TCL, Amcor (43 קודי שירות מאומתים)

export const WAVE3_ERROR_CODES = [
  // =========================================================================
  // Fujitsu General מקורי (14 קודי שירות מאומתים)
  // =========================================================================
  {
    id: 'fuj-e11',
    brand: 'fujitsu',
    brandHe: 'Fujitsu',
    oem: 'fujitsu',
    oemName: 'Fujitsu General מקורי',
    acTypes: ['wall-inverter', 'mini-central', 'multi-vrf'],
    code: 'E11',
    title: 'תקלת תקשורת סריאלית פנים-חוץ (1-2-3)',
    severity: 'critical',
    category: 'תקשורת',
    meaning: 'כשל העברת אותות קדימה/אחורה בין היחידה הפנימית ליחידה החיצונית.',
    checks: [
      'בדוק מתח הזנה והידוק כבל הפיקוד בין הדקים 1, 2 ו-3 בשתי היחידות',
      'ודא שאין הפרעת רעש חשמלי (הפרד מכבל כוח) ובדוק פיוז בכרטיס החיצוני'
    ],
    solution: 'תיקון כבל התקשורת / הצלבת הדקים 1-2-3; אם תקין — החלפת הלוח שאינו משדר.',
    quickTip: 'ב-Fujitsu נתק מתח ל-20 דקות לפחות לאיפוס תקלה קשיחה.',
    verified: true
  },
  {
    id: 'fuj-e12',
    brand: 'fujitsu',
    brandHe: 'Fujitsu',
    oem: 'fujitsu',
    oemName: 'Fujitsu General מקורי',
    acTypes: ['mini-central', 'multi-vrf'],
    code: 'E12',
    title: 'תקלת תקשורת בקר קווי (Wired Remote)',
    severity: 'warning',
    category: 'תקשורת',
    meaning: 'אבד הקשר בין היחידה הפנימית לבקר הקיר החוטי.',
    checks: [
      'בדוק רציפות וקוטביות כבל הבקר הקווי',
      'בדוק קצר בתוך תעלת הקיר או בשלט עצמו'
    ],
    solution: 'תיקון חיווט השלט הקווי או החלפת הבקר / לוח פנימי.',
    quickTip: 'בדוק חיבור ברגים בגב השלט הקווי.',
    verified: true
  },
  {
    id: 'fuj-e32',
    brand: 'fujitsu',
    brandHe: 'Fujitsu',
    oem: 'fujitsu',
    oemName: 'Fujitsu General מקורי',
    acTypes: ['wall-inverter', 'mini-central', 'multi-vrf'],
    code: 'E32',
    title: 'שגיאת מידע דגם / EEPROM בלוח הפנימי',
    severity: 'critical',
    category: 'חשמל / אינוורטר',
    meaning: 'הלוח הפנימי אינו מצליח לקרוא פרמטרי דגם משבב הזיכרון.',
    checks: [
      'בצע איפוס מתח מלא ל-20 דקות ובדוק הארקה',
      'אם הלוח הוחלף — ודא שנקודד לדגם הנכון'
    ],
    solution: 'החלפת כרטיס פיקוד פנימי מתאים לדגם.',
    quickTip: 'קורה לאחר נחשול מתח או החלפת כרטיס אוניברסלי/שגוי.',
    verified: true
  },
  {
    id: 'fuj-e41',
    brand: 'fujitsu',
    brandHe: 'Fujitsu',
    oem: 'fujitsu',
    oemName: 'Fujitsu General מקורי',
    acTypes: ['wall-inverter', 'mini-central', 'multi-vrf'],
    code: 'E41',
    title: 'תקלת תרמיסטור אוויר חוזר (Room Temp)',
    severity: 'warning',
    category: 'חיישנים',
    meaning: 'נתק או קצר בחיישן טמפרטורת החדר ביחידה הפנימית.',
    checks: [
      'בדוק קונקטור חיישן אוויר חוזר על הכרטיס הפנימי',
      'מדוד התנגדות ברב-מודד (10KΩ ב-25°C ברוב דגמי Fujitsu)'
    ],
    solution: 'החלפת תרמיסטור אוויר חוזר.',
    quickTip: 'תיקון מהיר של 5 דקות.',
    verified: true
  },
  {
    id: 'fuj-e42',
    brand: 'fujitsu',
    brandHe: 'Fujitsu',
    oem: 'fujitsu',
    oemName: 'Fujitsu General מקורי',
    acTypes: ['wall-inverter', 'mini-central', 'multi-vrf'],
    code: 'E42',
    title: 'תקלת תרמיסטור סוללת מאייד (פנימית)',
    severity: 'warning',
    category: 'חיישנים',
    meaning: 'נתק או קצר בתרמיסטור הצנרת הפנימית.',
    checks: [
      'שלוף את החיישן מכיס הסוללה הפנימית ובדוק קורוזיה',
      'מדוד התנגדות מול טבלת יצרן (50KΩ/10KΩ לפי דגם)'
    ],
    solution: 'החלפת תרמיסטור סוללת המאייד והצמדתו לכיס הנחושת.',
    quickTip: 'בדוק תמיד התנגדות בכיס הנחושת לפני הזמנת חלק.',
    verified: true
  },
  {
    id: 'fuj-e62',
    brand: 'fujitsu',
    brandHe: 'Fujitsu',
    oem: 'fujitsu',
    oemName: 'Fujitsu General מקורי',
    acTypes: ['wall-inverter', 'mini-central', 'multi-vrf'],
    code: 'E62',
    title: 'תקלת כרטיס פיקוד ראשי חיצוני (Outdoor Main PCB)',
    severity: 'critical',
    category: 'חשמל / אינוורטר',
    meaning: 'תקלת מיקרו-מעבד או כשל פנימי בלוח המעבה.',
    checks: [
      'נתק חשמל ל-20 דקות ובדוק פיוזים וסימני לחות/חרקים על הכרטיס החיצוני',
      'ודא יציבות מתח 230V והארקה'
    ],
    solution: 'החלפת כרטיס ראשי חיצוני.',
    quickTip: 'שממיות ונמלים על הלוח החיצוני שכיחות מאוד ביחידות חוץ.',
    verified: true
  },
  {
    id: 'fuj-e63',
    brand: 'fujitsu',
    brandHe: 'Fujitsu',
    oem: 'fujitsu',
    oemName: 'Fujitsu General מקורי',
    acTypes: ['wall-inverter', 'mini-central', 'multi-vrf'],
    code: 'E63',
    title: 'תקלת אינוורטר / IPM במעבה',
    severity: 'critical',
    category: 'חשמל / אינוורטר',
    meaning: 'זרם יתר, כשל IPM או איבוד תקשורת בתוך דרייבר המדחס.',
    checks: [
      'בדוק צמת המדחס ומדוד התנגדות סלילים (U-V-W) + מגר 500V',
      'בדוק מתח הזנה ודיודות ה-IPM על הכרטיס החיצוני'
    ],
    solution: 'החלפת מדחס אם מקוצר; אם המדחס תקין — החלפת כרטיס אינוורטר חיצוני.',
    quickTip: 'אל תחבר כרטיס אינוורטר חדש לפני בדיקת מגר למדחס.',
    verified: true
  },
  {
    id: 'fuj-e65',
    brand: 'fujitsu',
    brandHe: 'Fujitsu',
    oem: 'fujitsu',
    oemName: 'Fujitsu General מקורי',
    acTypes: ['wall-inverter', 'mini-central', 'multi-vrf'],
    code: 'E65',
    title: 'הגנת PFC / מתח נמוך בטרמינל L במעבה',
    severity: 'critical',
    category: 'חשמל / אינוורטר',
    meaning: 'חריגה במעגל ה-PFC או נפילת מתח חדה בכניסת L.',
    checks: [
      'מדוד מתח כניסה 230V תחת עומס וודא הידוק ברגי L/N',
      'בדוק חיבורי סליל ה-Reactor ומסנן ה-EMI במעבה'
    ],
    solution: 'תיקון קו הזנה רופף / Reactor או החלפת כרטיס כוח חיצוני.',
    quickTip: 'מפסק ראשי רופף מפיל מתח בהנעה ומקפיץ E65.',
    verified: true
  },
  {
    id: 'fuj-e71',
    brand: 'fujitsu',
    brandHe: 'Fujitsu',
    oem: 'fujitsu',
    oemName: 'Fujitsu General מקורי',
    acTypes: ['wall-inverter', 'mini-central', 'multi-vrf'],
    code: 'E71',
    title: 'תקלת תרמיסטור צינור פריקה חיצוני (Discharge)',
    severity: 'warning',
    category: 'חיישנים',
    meaning: 'נתק או קצר בחיישן ראש המדחס.',
    checks: [
      'בדוק את צמת חיישן הפריקה על הלוח החיצוני ושלימות הבידוד',
      'מדוד התנגדות (50KΩ ב-25°C לרוב ב-Fujitsu)'
    ],
    solution: 'החלפת תרמיסטור פריקה חיצוני.',
    quickTip: 'EA1 = המדחס חם בפועל; E71 = החיישן עצמו מנותק/מקוצר.',
    verified: true
  },
  {
    id: 'fuj-e72',
    brand: 'fujitsu',
    brandHe: 'Fujitsu',
    oem: 'fujitsu',
    oemName: 'Fujitsu General מקורי',
    acTypes: ['wall-inverter', 'mini-central', 'multi-vrf'],
    code: 'E72',
    title: 'תקלת תרמיסטור גוף מדחס (Compressor Temp)',
    severity: 'warning',
    category: 'חיישנים',
    meaning: 'נתק או קצר בחיישן הטמפרטורה שעל מעטפת המדחס.',
    checks: [
      'בדוק חיבור התרמיסטור על גוף המדחס ובלוח החיצוני',
      'מדוד התנגדות ברב-מודד'
    ],
    solution: 'הצמדה מחדש או החלפת תרמיסטור המדחס.',
    quickTip: 'רעידות מדחס שוחקות לעיתים את החוט ליד המבודד התרמי.',
    verified: true
  },
  {
    id: 'fuj-e73',
    brand: 'fujitsu',
    brandHe: 'Fujitsu',
    oem: 'fujitsu',
    oemName: 'Fujitsu General מקורי',
    acTypes: ['wall-inverter', 'mini-central', 'multi-vrf'],
    code: 'E73',
    title: 'תקלת תרמיסטור יציאת נוזל במעבה',
    severity: 'warning',
    category: 'חיישנים',
    meaning: 'נתק או קצר בחיישן סוללת המעבה / יציאת הנוזל.',
    checks: [
      'בדוק את חיישן סוללת המעבה והקונקטור על הכרטיס החיצוני',
      'מדוד התנגדות ברב-מודד'
    ],
    solution: 'החלפת תרמיסטור יציאת נוזל.',
    quickTip: 'נפגע לרוב מקורוזיה במעבה חיצוני.',
    verified: true
  },
  {
    id: 'fuj-e84',
    brand: 'fujitsu',
    brandHe: 'Fujitsu',
    oem: 'fujitsu',
    oemName: 'Fujitsu General מקורי',
    acTypes: ['wall-inverter', 'mini-central', 'multi-vrf'],
    code: 'E84',
    title: 'תקלת חיישן זרם (CT Sensor) בכרטיס החיצוני',
    severity: 'critical',
    category: 'חשמל / אינוורטר',
    meaning: 'מעגל מדידת הזרם על לוח המעבה אינו קורא זרם תקין.',
    checks: [
      'בדוק חיווט שנאי הזרם (CT) ובצע איפוס מתח מלא',
      'מדוד התנגדות מדחס לשלילת קצר'
    ],
    solution: 'החלפת כרטיס פיקוד חיצוני.',
    quickTip: 'תקלת רכיב על לוח המעבה.',
    verified: true
  },
  {
    id: 'fuj-e97',
    brand: 'fujitsu',
    brandHe: 'Fujitsu',
    oem: 'fujitsu',
    oemName: 'Fujitsu General מקורי',
    acTypes: ['wall-inverter', 'mini-central', 'multi-vrf'],
    code: 'E97',
    title: 'תקלת מנוע מאוורר חיצוני DC (<100 סל"ד)',
    severity: 'critical',
    category: 'מנוע / מאוורר',
    meaning: 'מאוורר המעבה לא הגיע ל-100 סל"ד תוך 20 שניות מההנעה.',
    checks: [
      'סובב מדחף חיצוני ביד (תקוע / חפץ זר?)',
      'בדוק קונקטור מנוע ומדוד התנגדות פיני המנוע (ללא קצר!) ומתח יציאה מהלוח'
    ],
    solution: 'החלפת מנוע מאוורר חיצוני DC (או לוח חיצוני אם המנוע תקין).',
    quickTip: 'מנוע DC מקוצר שורף את הכרטיס החדש — חובה לבדוק קצר בין הפינים!',
    verified: true
  },
  {
    id: 'fuj-ea1',
    brand: 'fujitsu',
    brandHe: 'Fujitsu',
    oem: 'fujitsu',
    oemName: 'Fujitsu General מקורי',
    acTypes: ['wall-inverter', 'mini-central', 'multi-vrf'],
    code: 'EA1',
    title: 'טמפרטורת פריקה גבוהה (≥110°C)',
    severity: 'critical',
    category: 'גז ולחץ',
    meaning: 'הגנת מדחס חוזרת עקב פריקה לוהטת — ברז נוזל סגור, חוסר גז, סתימת EEV או מעבה סתום.',
    checks: [
      'ודא שברזי הנוזל והגז פתוחים עד הסוף!',
      'בדוק לחצי גז ודליפות + שטיפת מעבה',
      'בדוק תקינות EEV ותרמיסטור פריקה (E71)'
    ],
    solution: 'פתיחת ברזים / תיקון דליפה ומילוי גז לפי משקל / שטיפת מעבה.',
    quickTip: 'בהתקנה חדשה: כמעט תמיד ברז שירות סגור חלקית.',
    verified: true
  },

  // =========================================================================
  // Family / TCL (19 קודי שירות מאומתים)
  // =========================================================================
  {
    id: 'fam-tcl-e0',
    brand: 'family',
    brandHe: 'פמילי / TCL',
    oem: 'tcl',
    oemName: 'TCL',
    acTypes: ['wall-inverter', 'mini-central'],
    code: 'E0',
    title: 'תקלת תקשורת פנים-חוץ (L-N-S)',
    severity: 'critical',
    category: 'תקשורת',
    meaning: 'כשל תקשורת בין היחידה הפנימית לחיצונית (בפלטפורמת TCL).',
    checks: [
      'בדוק 230V במעבה ופיוז על הכרטיס החיצוני',
      'בדוק רציפות והידוק כבל L-N-S ללא הצלבה'
    ],
    solution: 'תיקון כבל תקשורת / פיוז או החלפת כרטיס פגום.',
    quickTip: 'ב-TCL קוד E0 הוא תקשורת (ב-Midea קוד E0 הוא EEPROM).',
    verified: true
  },
  {
    id: 'fam-tcl-e1',
    brand: 'family',
    brandHe: 'פמילי / TCL',
    oem: 'tcl',
    oemName: 'TCL',
    acTypes: ['wall-inverter', 'wall-onoff'],
    code: 'E1',
    title: 'תקלת חיישן טמפרטורת חדר (IRT)',
    severity: 'warning',
    category: 'חיישנים',
    meaning: 'נתק או קצר ברגש האוויר החוזר הפנימי.',
    checks: [
      'בדוק קונקטור רגש החדר על הלוח הפנימי ומדוד התנגדות (10KΩ ב-25°C)'
    ],
    solution: 'החלפת חיישן חדר IRT.',
    quickTip: 'תיקון מהיר של 5 דקות.',
    verified: true
  },
  {
    id: 'fam-tcl-e2',
    brand: 'family',
    brandHe: 'פמילי / TCL',
    oem: 'tcl',
    oemName: 'TCL',
    acTypes: ['wall-inverter', 'wall-onoff'],
    code: 'E2',
    title: 'תקלת חיישן סוללת מאייד פנימית (IPT)',
    severity: 'warning',
    category: 'חיישנים',
    meaning: 'נתק או קצר בחיישן הצנרת שעל הסוללה הפנימית.',
    checks: [
      'שלוף את החיישן מכיס הנחושת ומדוד התנגדות (10KΩ ב-25°C)'
    ],
    solution: 'החלפת חיישן סוללה IPT.',
    quickTip: 'בדוק קורוזיה בקצה הנחושת.',
    verified: true
  },
  {
    id: 'fam-tcl-e3',
    brand: 'family',
    brandHe: 'פמילי / TCL',
    oem: 'tcl',
    oemName: 'TCL',
    acTypes: ['wall-inverter', 'mini-central'],
    code: 'E3',
    title: 'תקלת חיישן סוללת מעבה חיצונית (OPT)',
    severity: 'warning',
    category: 'חיישנים',
    meaning: 'נתק או קצר בחיישן הסוללה החיצונית.',
    checks: [
      'בדוק את החיישן בסוללה החיצונית ומדוד התנגדות (10KΩ ב-25°C)'
    ],
    solution: 'החלפת חיישן סוללה חיצונית OPT.',
    quickTip: 'קוד E3 ב-TCL שייך למעבה החיצוני!',
    verified: true
  },
  {
    id: 'fam-tcl-e4',
    brand: 'family',
    brandHe: 'פמילי / TCL',
    oem: 'tcl',
    oemName: 'TCL',
    acTypes: ['wall-inverter', 'mini-central'],
    code: 'E4',
    title: 'חריגה במערכת הקירור (חוסר גז / ברז סגור)',
    severity: 'critical',
    category: 'גז ולחץ',
    meaning: 'המערכת זיהתה אי-תפוקת קירור עקב דליפת גז, סתימה או ברז שירות סגור.',
    checks: [
      'ודא ברזי שירות פתוחים ובדוק לחץ גז בשעונים',
      'בצע בדיקת דליפות בפליירים ובוונטיל'
    ],
    solution: 'תיקון דליפה, ואקום ומילוי גז לפי משקל.',
    quickTip: 'בדוק תמיד כתמי שמן על הפליירים.',
    verified: true
  },
  {
    id: 'fam-tcl-e5',
    brand: 'family',
    brandHe: 'פמילי / TCL',
    oem: 'tcl',
    oemName: 'TCL',
    acTypes: ['wall-inverter'],
    code: 'E5',
    title: 'אי-התאמת תצורה / דגם פנים-חוץ',
    severity: 'critical',
    category: 'חשמל / אינוורטר',
    meaning: 'הגדרות הדגם בין כרטיס הפנים לכרטיס החוץ אינן תואמות.',
    checks: [
      'ודא שמק"ט הכרטיס שהוחלף תואם לדגם, ובדוק מגשרים/ג\'אמפרים'
    ],
    solution: 'התאמת כרטיס מקורי לדגם.',
    quickTip: 'מופיע לאחר החלפת כרטיס חלופי לא תואם.',
    verified: true
  },
  {
    id: 'fam-tcl-e6',
    brand: 'family',
    brandHe: 'פמילי / TCL',
    oem: 'tcl',
    oemName: 'TCL',
    acTypes: ['wall-inverter', 'wall-onoff'],
    code: 'E6',
    title: 'תקלת מנוע מפוח פנימי (PG / DC)',
    severity: 'warning',
    category: 'מנוע / מאוורר',
    meaning: 'המאיץ הפנימי תקוע, קבל חלש או שאין משוב מהירות לכרטיס.',
    checks: [
      'סובב מאיץ ביד ובדוק קונקטור מנוע וקבל מפוח (1.2–2.5µF)'
    ],
    solution: 'החלפת קבל מפוח או מנוע המאיץ הפנימי.',
    quickTip: 'קבל מפוח חלש הוא הסיבה השכיחה ביותר בדגמי AC.',
    verified: true
  },
  {
    id: 'fam-tcl-e7',
    brand: 'family',
    brandHe: 'פמילי / TCL',
    oem: 'tcl',
    oemName: 'TCL',
    acTypes: ['wall-inverter'],
    code: 'E7',
    title: 'תקלת חיישן טמפרטורת אוויר חוץ',
    severity: 'warning',
    category: 'חיישנים',
    meaning: 'נתק או קצר בחיישן הסביבה בגב המעבה.',
    checks: [
      'בדוק חיישן בגב המעבה ומדוד התנגדות (10KΩ ב-25°C)'
    ],
    solution: 'החלפת חיישן אוויר חוץ.',
    quickTip: 'חיישן חשוף לשמש וציפורים.',
    verified: true
  },
  {
    id: 'fam-tcl-e8',
    brand: 'family',
    brandHe: 'פמילי / TCL',
    oem: 'tcl',
    oemName: 'TCL',
    acTypes: ['wall-inverter'],
    code: 'E8',
    title: 'תקלת חיישן פריקת מדחס',
    severity: 'warning',
    category: 'חיישנים',
    meaning: 'נתק או קצר בתרמיסטור ראש המדחס.',
    checks: [
      'בדוק חיווט חיישן הפריקה ומדוד התנגדות (50KΩ ב-25°C)'
    ],
    solution: 'החלפת חיישן פריקת מדחס.',
    quickTip: 'E8 = חיישן תקול; P4 = טמפרטורת פריקה גבוהה בפועל.',
    verified: true
  },
  {
    id: 'fam-tcl-e9',
    brand: 'family',
    brandHe: 'פמילי / TCL',
    oem: 'tcl',
    oemName: 'TCL',
    acTypes: ['wall-inverter', 'mini-central'],
    code: 'E9',
    title: 'תקלת מודול IPM / הנעת מדחס אינוורטר',
    severity: 'critical',
    category: 'חשמל / אינוורטר',
    meaning: 'כשל דרייבר אינוורטר או קצר במודול הכוח.',
    checks: [
      'מדוד התנגדויות סלילי מדחס (U-V-W) ומגר לאדמה',
      'בדוק חיווט מדחס וכרטיס אינוורטר חיצוני'
    ],
    solution: 'החלפת מדחס אם מקוצר; אחרת כרטיס אינוורטר חיצוני.',
    quickTip: 'בדוק תמיד מגר לפני החלפת לוח.',
    verified: true
  },
  {
    id: 'fam-tcl-ea',
    brand: 'family',
    brandHe: 'פמילי / TCL',
    oem: 'tcl',
    oemName: 'TCL',
    acTypes: ['wall-inverter'],
    code: 'EA',
    title: 'תקלת מעגל מדידת זרם חיצוני',
    severity: 'critical',
    category: 'חשמל / אינוורטר',
    meaning: 'מעגל קריאת הזרם על הלוח החיצוני אינו תקין.',
    checks: [
      'בצע איפוס מתח מלא ובדוק רכיבי מדידת זרם על הלוח החיצוני'
    ],
    solution: 'החלפת כרטיס פיקוד חיצוני.',
    quickTip: 'תקלת חומרה בכרטיס המעבה.',
    verified: true
  },
  {
    id: 'fam-tcl-eb',
    brand: 'family',
    brandHe: 'פמילי / TCL',
    oem: 'tcl',
    oemName: 'TCL',
    acTypes: ['wall-inverter'],
    code: 'Eb',
    title: 'תקשורת לוח ראשי ↔ כרטיס תצוגה פנימית',
    severity: 'warning',
    category: 'תקשורת',
    meaning: 'נתק בכבל בין הלוח הפנימי לצג ה-LED.',
    checks: [
      'חזק קונקטור תצוגה משני צדדיו ובדוק שאין קרע בציר הפאנל'
    ],
    solution: 'החלפת כבל תצוגה / כרטיס תצוגה.',
    quickTip: 'קורה לעיתים לאחר שטיפת פילטרים/סוללה.',
    verified: true
  },
  {
    id: 'fam-tcl-ec',
    brand: 'family',
    brandHe: 'פמילי / TCL',
    oem: 'tcl',
    oemName: 'TCL',
    acTypes: ['wall-inverter', 'mini-central'],
    code: 'EC',
    title: 'תקלת תקשורת פנימית במעבה (לוח ראשי ↔ דרייבר)',
    severity: 'critical',
    category: 'תקשורת',
    meaning: 'אבד קשר בתוך היחידה החיצונית או בין פנים לחוץ בחלק מהדגמים.',
    checks: [
      'בדוק צמות פנימיות ופיוזים בכרטיס המעבה + כבל בין-יחידות'
    ],
    solution: 'תיקון צמה/כבל או החלפת כרטיס מעבה.',
    quickTip: 'ב-TCL EC הוא תקשורת מעבה (ב-Midea/אלקטרה EC הוא דליפת גז).',
    verified: true
  },
  {
    id: 'fam-tcl-p0',
    brand: 'family',
    brandHe: 'פמילי / TCL',
    oem: 'tcl',
    oemName: 'TCL',
    acTypes: ['wall-inverter', 'mini-central'],
    code: 'P0',
    title: 'הגנת מודול אינוורטר IPM',
    severity: 'critical',
    category: 'חשמל / אינוורטר',
    meaning: 'קצר, זרם יתר או התחממות יתר במודול הכוח.',
    checks: [
      'בדוק ניקיון מעבה, מאוורר חיצוני ומגר מדחס'
    ],
    solution: 'ניקוי מעבה; במדחס תקין — החלפת כרטיס חיצוני.',
    quickTip: 'בדוק משחה תרמית על ה-IPM.',
    verified: true
  },
  {
    id: 'fam-tcl-p1',
    brand: 'family',
    brandHe: 'פמילי / TCL',
    oem: 'tcl',
    oemName: 'TCL',
    acTypes: ['wall-inverter', 'mini-central'],
    code: 'P1',
    title: 'הגנת מתח יתר / תת-מתח בהזנה',
    severity: 'warning',
    category: 'חשמל / אינוורטר',
    meaning: 'מתח הרשת חרג מהגבולות המותרים.',
    checks: [
      'מדוד מתח AC תחת עומס ובדוק מגעי אפס ופאזה בלוח'
    ],
    solution: 'תיקון הזנת חשמל או כרטיס חיצוני.',
    quickTip: 'בדוק נפילת מתח ברגע הנעה.',
    verified: true
  },
  {
    id: 'fam-tcl-p2',
    brand: 'family',
    brandHe: 'פמילי / TCL',
    oem: 'tcl',
    oemName: 'TCL',
    acTypes: ['wall-inverter', 'mini-central'],
    code: 'P2',
    title: 'הגנת זרם יתר מערכתית (Overcurrent)',
    severity: 'critical',
    category: 'חשמל / אינוורטר',
    meaning: 'זרם העבודה עבר את סף הבטיחות.',
    checks: [
      'מדוד זרם בצבת ובדוק ניקיון מעבה ולחצי גז'
    ],
    solution: 'שטיפת מעבה / איזון גז / תיקון מתח נמוך.',
    quickTip: 'זרם גבוה קורה לרוב ממעבה סתום בקיץ.',
    verified: true
  },
  {
    id: 'fam-tcl-p4',
    brand: 'family',
    brandHe: 'פמילי / TCL',
    oem: 'tcl',
    oemName: 'TCL',
    acTypes: ['wall-inverter', 'mini-central'],
    code: 'P4',
    title: 'הגנת טמפרטורת פריקה גבוהה במדחס',
    severity: 'critical',
    category: 'גז ולחץ',
    meaning: 'צינור הפריקה התחמם מעל המותר — לרוב חוסר גז או סתימה.',
    checks: [
      'בדוק לחצי גז ודליפות בפליירים + שטיפת מעבה'
    ],
    solution: 'תיקון דליפה ומילוי גז לפי משקל.',
    quickTip: 'בדוק תקינות חיישן פריקה (E8) אם הצינור לא לוהט.',
    verified: true
  },
  {
    id: 'fam-tcl-p5',
    brand: 'family',
    brandHe: 'פמילי / TCL',
    oem: 'tcl',
    oemName: 'TCL',
    acTypes: ['wall-inverter'],
    code: 'P5',
    title: 'הגנת תת-קירור / קפיאה בקירור',
    severity: 'warning',
    category: 'גז ולחץ',
    meaning: 'הפרש טמפרטורה חריג בקירור מחשש לקפיאה.',
    checks: [
      'נקה פילטרים פנימיים ובדוק זרימת אוויר ולחץ גז'
    ],
    solution: 'ניקוי פילטרים / טיפול בחוסר גז.',
    quickTip: 'פילטרים סתומים הם הסיבה הראשונה.',
    verified: true
  },
  {
    id: 'fam-tcl-p6',
    brand: 'family',
    brandHe: 'פמילי / TCL',
    oem: 'tcl',
    oemName: 'TCL',
    acTypes: ['wall-inverter'],
    code: 'P6',
    title: 'הגנת חום יתר בסוללה הפנימית (חימום)',
    severity: 'warning',
    category: 'גז ולחץ',
    meaning: 'סוללת המאייד התחממה מדי במצב חימום.',
    checks: [
      'נקה פילטרים וודא מהירות תקינה של המפוח הפנימי'
    ],
    solution: 'ניקוי פילטרים ושחרור זרימת אוויר.',
    quickTip: 'תקלת חורף קלאסית.',
    verified: true
  },

  // =========================================================================
  // Amcor / אמקור (10 קודי שירות מאומתים)
  // =========================================================================
  {
    id: 'amc-e1',
    brand: 'amcor',
    brandHe: 'אמקור',
    oem: 'amcor-oem',
    oemName: 'Gree / OEM',
    acTypes: ['wall-inverter', 'wall-onoff'],
    code: 'E1',
    title: 'תקלת רגש טמפרטורת חדר (אוויר חוזר)',
    severity: 'warning',
    category: 'חיישנים',
    meaning: 'רגש החדר מנותק, מקוצר או מזייף.',
    checks: [
      'בדוק קונקטור רגש החדר על הכרטיס הפנימי ומדוד התנגדות (10KΩ/15KΩ)',
      'בדוק אם מצב iFeel בשלט מפעיל את המזגן זמנית'
    ],
    solution: 'החלפת רגש טמפרטורת חדר.',
    quickTip: 'מצב iFeel בשלט הוא עקיפה זמנית מצוינת ללקוח עד ההחלפה.',
    verified: true
  },
  {
    id: 'amc-e2',
    brand: 'amcor',
    brandHe: 'אמקור',
    oem: 'amcor-oem',
    oemName: 'Gree / OEM',
    acTypes: ['wall-inverter', 'wall-onoff'],
    code: 'E2',
    title: 'תקלת רגש סוללת מאייד פנימית',
    severity: 'warning',
    category: 'חיישנים',
    meaning: 'רגש הצנרת על הסוללה הפנימית מנותק או מקוצר.',
    checks: [
      'שלוף רגש מכיס הנחושת ובדוק קורוזיה + התנגדות ברב-מודד'
    ],
    solution: 'החלפת רגש סוללה פנימית והחזרתו לכיס.',
    quickTip: 'רטיבות בכיס הסוללה הורסת רגשים תוך שנים ספורות.',
    verified: true
  },
  {
    id: 'amc-e3',
    brand: 'amcor',
    brandHe: 'אמקור',
    oem: 'amcor-oem',
    oemName: 'Gree / OEM',
    acTypes: ['wall-inverter', 'wall-onoff'],
    code: 'E3',
    title: 'תקלת רגש חוץ / הגנת לחץ גז',
    severity: 'warning',
    category: 'גז ולחץ',
    meaning: 'תקלה ברגש חיצוני או ירידת לחץ קרר במערכת.',
    checks: [
      'בדוק לחצי גז בשעונים ודליפות בפליירים',
      'מדוד התנגדות חיישני המעבה'
    ],
    solution: 'תיקון דליפה ומילוי גז / החלפת חיישן.',
    quickTip: 'בדוק שעון לחץ לפני הזמנת חיישן.',
    verified: true
  },
  {
    id: 'amc-e4',
    brand: 'amcor',
    brandHe: 'אמקור',
    oem: 'amcor-oem',
    oemName: 'Gree / OEM',
    acTypes: ['wall-inverter', 'wall-onoff'],
    code: 'E4',
    title: 'תקלת מנוע מפוח פנימי / קבל',
    severity: 'warning',
    category: 'מנוע / מאוורר',
    meaning: 'מנוע המאיץ הפנימי לא מסתובב או ללא משוב.',
    checks: [
      'סובב מאיץ ביד ובדוק קבל מפוח (1.5–2.5µF) או יציאת DC מהלוח'
    ],
    solution: 'החלפת קבל מפוח או מנוע המאיץ הפנימי.',
    quickTip: 'קבל מפוח חלש הוא הסיבה השכיחה ביותר.',
    verified: true
  },
  {
    id: 'amc-e5',
    brand: 'amcor',
    brandHe: 'אמקור',
    oem: 'amcor-oem',
    oemName: 'Gree / OEM',
    acTypes: ['wall-inverter', 'mini-central'],
    code: 'E5',
    title: 'תקלת תקשורת פנים-חוץ / זרם יתר',
    severity: 'critical',
    category: 'תקשורת',
    meaning: 'נתק בכבל הפיקוד בין פנים לחוץ או עומס זרם חריג.',
    checks: [
      'בדוק 230V במעבה, פיוזים ורציפות כבל התקשורת',
      'מדוד מתח כניסה וזרם עבודה בצבת'
    ],
    solution: 'תיקון כבל תקשורת / הזנת מתח / כרטיס.',
    quickTip: 'בצע איפוס מתח ל-5 דקות מהמאמ"ת.',
    verified: true
  },
  {
    id: 'amc-e6',
    brand: 'amcor',
    brandHe: 'אמקור',
    oem: 'amcor-oem',
    oemName: 'Gree / OEM',
    acTypes: ['wall-inverter', 'mini-central'],
    code: 'E6',
    title: 'כשל תקשורת בין לוחות הפיקוד',
    severity: 'critical',
    category: 'תקשורת',
    meaning: 'אין סנכרון תקשורת בין הכרטיס הפנימי לכרטיס המעבה.',
    checks: [
      'בדוק כבל בין-יחידות (L-N-S), פיוז מעבה ופולסי תקשורת DC'
    ],
    solution: 'תיקון חיווט או החלפת כרטיס פגום.',
    quickTip: 'בדוק חיבורים רופפים בטרמינל המעבה.',
    verified: true
  },
  {
    id: 'amc-ec',
    brand: 'amcor',
    brandHe: 'אמקור',
    oem: 'amcor-oem',
    oemName: 'Gree / OEM',
    acTypes: ['wall-inverter', 'mini-central'],
    code: 'EC',
    title: 'חוסר גז / דליפת קרר במערכת',
    severity: 'critical',
    category: 'גז ולחץ',
    meaning: 'לחץ גז נמוך או דליפה בצנרת.',
    checks: [
      'חבר שעון לחץ וחפש כתמי שמן בפליירים ובוונטיל'
    ],
    solution: 'תיקון דליפה, ואקום ומילוי גז לפי משקל.',
    quickTip: 'פליירים מאחורי היחידה הפנימית הם המקום הנפוץ ביותר לדליפה.',
    verified: true
  },
  {
    id: 'amc-p0',
    brand: 'amcor',
    brandHe: 'אמקור',
    oem: 'amcor-oem',
    oemName: 'Gree / OEM',
    acTypes: ['wall-inverter', 'mini-central'],
    code: 'P0',
    title: 'הגנת חום פליטת מדחס (Discharge Protection)',
    severity: 'critical',
    category: 'גז ולחץ',
    meaning: 'טמפרטורת ראש המדחס גבוהה מדי.',
    checks: [
      'בדוק ניקיון מעבה, מאוורר חיצוני ולחצי גז'
    ],
    solution: 'שטיפת מעבה / טיפול בחוסר גז.',
    quickTip: 'בדוק חום פיזי בראש המדחס.',
    verified: true
  },
  {
    id: 'amc-p1',
    brand: 'amcor',
    brandHe: 'אמקור',
    oem: 'amcor-oem',
    oemName: 'Gree / OEM',
    acTypes: ['wall-inverter', 'mini-central'],
    code: 'P1',
    title: 'הגנת לחץ גבוה (בדוק פילטרים ומעבה)',
    severity: 'warning',
    category: 'גז ולחץ',
    meaning: 'לחץ מערכת חורג בגלל חסימת אוויר בפילטרים (חימום) או במעבה (קירור).',
    checks: [
      'נקה פילטרים פנימיים ושטוף סוללת מעבה חיצונית'
    ],
    solution: 'ניקוי יסודי ושחרור חסימות אוויר.',
    quickTip: 'פילטר סתום מקפיץ P1 בחימום תוך דקות.',
    verified: true
  },
  {
    id: 'amc-p4',
    brand: 'amcor',
    brandHe: 'אמקור',
    oem: 'amcor-oem',
    oemName: 'Gree / OEM',
    acTypes: ['wall-inverter', 'mini-central'],
    code: 'P4',
    title: 'הגנת מודול כוח IPM במעבה',
    severity: 'critical',
    category: 'חשמל / אינוורטר',
    meaning: 'התחממות יתר, מתח לא יציב או זרם יתר בכרטיס האינוורטר החיצוני.',
    checks: [
      'מדוד מתח הזנה, נקה מעבה ובדוק סלילי מדחס במגר'
    ],
    solution: 'ניקוי מעבה / תיקון מתח / החלפת כרטיס חיצוני.',
    quickTip: 'בדיקת מגר למדחס חובה לפני החלפת כרטיס.',
    verified: true
  }
];
