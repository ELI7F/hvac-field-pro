// טבלת ערכי רגשי NTC (ב-25°C) לפי חברה, יצרן מקור (OEM) ודגמים נפוצים בישראל

export const BRAND_SENSORS = [
  {
    id: 'tadiran-gree',
    brand: 'tadiran',
    title: 'תדיראן — Gree OEM',
    models: 'Alpha, Swift, Supreme, Joy, Wind (מיני-מרכזי)',
    sensors: [
      { role: 'רגש חדר (אוויר חוזר)', kOhm: 15, note: 'ראש פלסטיק שחור' },
      { role: 'רגש סוללה פנימית (מאייד)', kOhm: 20, note: 'ראש נחושת בכיס הסוללה' },
      { role: 'רגש אוויר חוץ (Ambient)', kOhm: 15, note: 'בגב היחידה החיצונית' },
      { role: 'רגש סוללה חיצונית (מעבה)', kOhm: 20, note: 'כיס נחושת בסוללת המעבה' },
      { role: 'רגש פריקת מדחס (Discharge)', kOhm: 50, note: 'על צינור הדחיסה בראש המדחס' }
    ]
  },
  {
    id: 'tadiran-haier',
    brand: 'tadiran',
    title: 'תדיראן — Haier OEM',
    models: 'דגמי Haier עילי אינוורטר / מולטי',
    sensors: [
      { role: 'רגש חדר (אוויר חוזר)', kOhm: 10, note: 'קוד E1' },
      { role: 'רגש סוללה פנימית', kOhm: 10, note: 'קוד E2' },
      { role: 'רגש אוויר חוץ', kOhm: 10, note: 'קוד F6' },
      { role: 'רגש סוללה חיצונית', kOhm: 10, note: 'קוד F21' },
      { role: 'רגש פריקת מדחס', kOhm: 50, note: 'קוד F25' }
    ]
  },
  {
    id: 'electra-midea',
    brand: 'electra',
    title: 'אלקטרה — Midea OEM',
    models: 'Xtreme, Breezeless, Inverter, מיני-מרכזי',
    sensors: [
      { role: 'רגש חדר (T1)', kOhm: 10, note: 'קוד E4 / EH60' },
      { role: 'רגש סוללה פנימית (T2)', kOhm: 10, note: 'קוד E5 / EH61' },
      { role: 'רגש אוויר חוץ (T4)', kOhm: 10, note: 'קוד F1 / EC53' },
      { role: 'רגש סוללה חיצונית (T3)', kOhm: 10, note: 'קוד F2 / EC52' },
      { role: 'רגש פריקת מדחס (T5 / TP)', kOhm: 50, note: 'קוד F3 / EC54' }
    ]
  },
  {
    id: 'electra-aux',
    brand: 'electra',
    title: 'אלקטרה — AUX OEM',
    models: 'Classic Inverter, Relax, Go (עילי)',
    sensors: [
      { role: 'רגש חדר (T1)', kOhm: 10, note: 'בחלק מדגמי On/Off ישנים: 5KΩ (קוד E1)' },
      { role: 'רגש סוללה פנימית (T2)', kOhm: 10, note: 'בדגמים ותיקים: 5KΩ (קוד E3)' },
      { role: 'רגש סוללה חיצונית (T3)', kOhm: 10, note: 'בדגמים ותיקים: 5KΩ (קוד E2)' },
      { role: 'רגש אוויר חוץ', kOhm: 10, note: 'בגב המעבה' },
      { role: 'רגש פריקת מדחס', kOhm: 50, note: 'ראש מדחס' }
    ]
  },
  {
    id: 'tornado-all',
    brand: 'tornado',
    title: 'טורנדו — AUX / Midea / Hisense',
    models: 'Legend, Master, X-EU, Top, מיני-מרכזי',
    sensors: [
      { role: 'רגש חדר (אוויר חוזר)', kOhm: 10, note: 'ב-Hisense ישנים לעיתים 5KΩ' },
      { role: 'רגש סוללה פנימית', kOhm: 10, note: 'ראש נחושת' },
      { role: 'רגש אוויר חוץ (T4)', kOhm: 10, note: 'בגב המעבה' },
      { role: 'רגש סוללה חיצונית', kOhm: 10, note: 'סוללת מעבה' },
      { role: 'רגש פריקת מדחס', kOhm: 50, note: 'ראש מדחס' }
    ]
  },
  {
    id: 'lg',
    brand: 'lg',
    title: 'LG מקורי',
    models: 'Dual Inverter, Artcool, Multi-F, מתועל',
    sensors: [
      { role: 'רגש חדר (אוויר חוזר)', kOhm: 10, note: 'קוד CH01 (10KΩ)' },
      { role: 'רגש צנרת פנימית (מאייד)', kOhm: 5, note: 'שים לב! ב-LG צנרת = 5KΩ (CH02)' },
      { role: 'רגש אוויר חוץ', kOhm: 10, note: 'קוד CH44 (10KΩ)' },
      { role: 'רגש אמצע סוללת מעבה', kOhm: 5, note: 'שים לב! 5KΩ (CH45)' },
      { role: 'רגש פריקת מדחס', kOhm: 200, note: 'חובה מקורי 200KΩ! (CH41)' }
    ]
  },
  {
    id: 'samsung',
    brand: 'samsung',
    title: 'Samsung מקורי',
    models: 'WindFree, Triangle, Multi FJM, DVM',
    sensors: [
      { role: 'רגש חדר (Room)', kOhm: 10, note: 'קוד E121' },
      { role: 'רגש סוללה פנימית (EVA-IN)', kOhm: 10, note: 'קוד E122' },
      { role: 'רגש אוויר חוץ (OUT-TH)', kOhm: 10, note: 'קוד E221' },
      { role: 'רגש סוללת מעבה (COND-TH)', kOhm: 10, note: 'קוד E231' },
      { role: 'רגש פריקת מדחס (DIS-TH)', kOhm: 200, note: 'חובה מקורי 200KΩ! (E251)' }
    ]
  },
  {
    id: 'daikin',
    brand: 'daikin',
    title: 'Daikin מקורי',
    models: 'Split, SkyAir, Multi-Split, VRV',
    sensors: [
      { role: 'רגש אוויר חוזר (R1T פנים)', kOhm: 20, note: 'Daikin = 20KΩ! לא לשים 10K (C9)' },
      { role: 'רגש סוללה פנימית (R2T פנים)', kOhm: 20, note: 'קוד C4 (20KΩ)' },
      { role: 'רגש אוויר חוץ (R1T חוץ)', kOhm: 20, note: 'קוד H9 (20KΩ)' },
      { role: 'רגש סוללה חיצונית (R2T חוץ)', kOhm: 20, note: 'קוד J6 (20KΩ)' },
      { role: 'רגש פריקת מדחס (R3T)', kOhm: 200, note: 'קוד J3 (200KΩ ב-25°C)' }
    ]
  },
  {
    id: 'mitsubishi',
    brand: 'mitsubishi',
    title: 'Mitsubishi Electric מקורי',
    models: 'Mr. Slim, M-Series, Multi',
    sensors: [
      { role: 'רגש אוויר חוזר (TH1)', kOhm: 10, note: 'קונקטור CN20 (קוד P1)' },
      { role: 'רגש צנרת נוזל פנימית (TH2)', kOhm: 10, note: 'קונקטור CN21 (קוד P2)' },
      { role: 'רגש אוויר חוץ', kOhm: 10, note: 'קוד U4' },
      { role: 'רגש סוללה חיצונית (TH3/TH6)', kOhm: 10, note: 'קוד U4' },
      { role: 'רגש פריקת מדחס (TH4)', kOhm: 200, note: 'קוד U3 (200KΩ ב-25°C)' }
    ]
  },
  {
    id: 'fujitsu',
    brand: 'fujitsu',
    title: 'Fujitsu General מקורי',
    models: 'Split Inverter, General, Multi, VRF',
    sensors: [
      { role: 'רגש אוויר חוזר (חדר)', kOhm: 10, note: 'קוד E41' },
      { role: 'רגש סוללת מאייד פנימית', kOhm: 50, note: 'רוב הדגמים 50KΩ (חלקם 10KΩ) — E42' },
      { role: 'רגש אוויר חוץ', kOhm: 10, note: 'גב מעבה' },
      { role: 'רגש יציאת נוזל מעבה', kOhm: 5, note: 'רוב הדגמים 5KΩ (חלקם 10KΩ) — E73' },
      { role: 'רגש פריקת מדחס', kOhm: 50, note: 'קוד E71 (50KΩ)' }
    ]
  },
  {
    id: 'family-tcl',
    brand: 'family',
    title: 'פמילי / TCL',
    models: 'Family Inverter / On-Off, TCL Split',
    sensors: [
      { role: 'רגש חדר (IRT)', kOhm: 10, note: 'קוד E1' },
      { role: 'רגש סוללה פנימית (IPT)', kOhm: 10, note: 'קוד E2' },
      { role: 'רגש אוויר חוץ', kOhm: 10, note: 'קוד E7' },
      { role: 'רגש סוללה חיצונית (OPT)', kOhm: 10, note: 'קוד E3' },
      { role: 'רגש פריקת מדחס', kOhm: 50, note: 'קוד E8' }
    ]
  },
  {
    id: 'amcor',
    brand: 'amcor',
    title: 'אמקור (Amcor)',
    models: 'Amcor Split / Inverter / מיני-מרכזי',
    sensors: [
      { role: 'רגש חדר (אוויר חוזר)', kOhm: 10, note: 'בדגמי Gree OEM: 15KΩ (קוד E1)' },
      { role: 'רגש סוללה פנימית', kOhm: 10, note: 'בדגמי Gree OEM: 20KΩ (קוד E2)' },
      { role: 'רגש אוויר חוץ', kOhm: 10, note: 'בדגמי Gree OEM: 15KΩ' },
      { role: 'רגש פריקת מדחס', kOhm: 50, note: 'ראש מדחס' }
    ]
  }
];
