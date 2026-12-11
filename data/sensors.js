// קטלוג רגשי NTC מובנה לפי מותג, OEM, דגם/קידומת מס"ד, רמת אימות ומקור מובנה.
// כלל אימות קשיח: פרופיל מקבל verificationLevel='verified' אך ורק אם יש:
// (1) verificationBasis של 'exact_model' או 'official_serial_prefix'
// (2) מקור מובנה עם url ישיר (https בדומיין רשמי), title, page, accessedAt.
// כל שאר הפרופילים מסומנים 'partially_verified' או 'unverified'.

const USP_SOURCE = {
  authority: 'official-distributor',
  title: 'טבלת רגשים רשמית USP BY ELECTRA (תמונה שסופקה לפרויקט)',
  url: '',
  page: 'טבלת מס"ד (36, 3A, 32, 3M, 3G, 3K)',
  market: 'IL',
  accessedAt: '2026-12-11'
};

const FIELD_TABLE_SOURCE = {
  authority: 'field-technician',
  title: 'טבלת רגשי טכנאים לשטח בישראל (תמונה שסופקה לפרויקט — אינה מדריך יצרן)',
  url: '',
  page: 'טבלה מרוכזת',
  market: 'IL',
  accessedAt: '2026-12-11'
};

const s = (role, connector, kOhm, beta, verification, note, rtTable = null) => ({
  role,
  connector,
  kOhm,
  refTempC: 25,
  beta,
  verification,
  ...(rtTable ? { rtTable } : {}),
  note
});

export const BRAND_SENSORS = [
  // ================= USP BY ELECTRA (קידומות מס"ד — תמונה רשמית שסופקה, חסר URL רשמי ישיר -> partially_verified) =================
  {
    id: 'electra-usp-36-inv',
    brand: 'electra',
    oem: 'electra',
    unitType: 'עילי / מיני-מרכזי / מולטי אינוורטר',
    modelNumber: 'מס"ד 36... (ראשל"צ INV / MULTI INV)',
    title: 'אלקטרה — ראשל"צ INV / MULTI INV (מס"ד 36...)',
    models: 'ELECTRA INV / MULTI INV ראשל"צ (תחילת מס"ד 36...)',
    verificationLevel: 'partially_verified',
    verificationBasis: 'official_serial_prefix',
    source: USP_SOURCE,
    sensors: [
      s('רגש אוויר חוזר מאייד', 'מס"ד 36...', 10, 3950, 'partially_verified', '10KΩ (תקף גם ל-MULTI INV)'),
      s('רגש סוללת מאייד', 'מס"ד 36...', 10, 3950, 'partially_verified', '10KΩ'),
      s('רגש אוויר חוזר מעבה', 'מס"ד 36...', 10, 3950, 'partially_verified', '10KΩ'),
      s('רגש מעבה', 'מס"ד 36...', 10, 3950, 'partially_verified', '10KΩ'),
      s('רגש מדחס (פריקה)', 'מס"ד 36...', 50, 4050, 'partially_verified', '50KΩ (ב-ON-OFF ראשל"צ 36... אין רגש מדחס)')
    ]
  },
  {
    id: 'electra-usp-3a-onoff',
    brand: 'electra',
    oem: 'aux',
    unitType: 'עילי On/Off',
    modelNumber: 'מס"ד 3A... (AUX ON-OFF)',
    title: 'אלקטרה — AUX ON-OFF (מס"ד 3A...)',
    models: 'ELECTRA AUX ON-OFF (תחילת מס"ד 3A...)',
    verificationLevel: 'partially_verified',
    verificationBasis: 'official_serial_prefix',
    source: USP_SOURCE,
    sensors: [
      s('רגש אוויר חוזר מאייד', 'מס"ד 3A... (On-Off)', 5, 3435, 'partially_verified', '5KΩ'),
      s('רגש סוללת מאייד', 'מס"ד 3A... (On-Off)', 5, 3435, 'partially_verified', '5KΩ'),
      s('רגש מעבה', 'מס"ד 3A... (On-Off)', 5, 3435, 'partially_verified', '5KΩ (אין רגש אוויר חוזר מעבה ומדחס)')
    ]
  },
  {
    id: 'electra-usp-3a-inv',
    brand: 'electra',
    oem: 'aux',
    unitType: 'עילי אינוורטר',
    modelNumber: 'מס"ד 3A... (AUX INV)',
    title: 'אלקטרה — AUX INV (מס"ד 3A...)',
    models: 'ELECTRA AUX INV (תחילת מס"ד 3A...)',
    verificationLevel: 'partially_verified',
    verificationBasis: 'official_serial_prefix',
    source: USP_SOURCE,
    sensors: [
      s('רגש אוויר חוזר מאייד', 'מס"ד 3A... (INV)', 15, 3950, 'partially_verified', '15KΩ (שונה מ-AUX ON-OFF)'),
      s('רגש סוללת מאייד', 'מס"ד 3A... (INV)', 20, 3950, 'partially_verified', '20KΩ'),
      s('רגש אוויר חוזר מעבה', 'מס"ד 3A... (INV)', 15, 3950, 'partially_verified', '15KΩ'),
      s('רגש מעבה', 'מס"ד 3A... (INV)', 20, 3950, 'partially_verified', '20KΩ'),
      s('רגש מדחס (פריקה)', 'מס"ד 3A... (INV)', 50, 4050, 'partially_verified', '50KΩ')
    ]
  },
  {
    id: 'electra-usp-32-shenzhen',
    brand: 'electra',
    oem: 'midea',
    unitType: 'עילי אינוורטר / On-Off',
    modelNumber: 'מס"ד 32... (SHENZHEN / ESZ)',
    title: 'אלקטרה — SHENZHEN INV / ESZ (מס"ד 32...)',
    models: 'ELECTRA SHENZHEN INV / ESZ SHENZHEN (תחילת מס"ד 32...)',
    verificationLevel: 'partially_verified',
    verificationBasis: 'official_serial_prefix',
    source: USP_SOURCE,
    sensors: [
      s('רגש אוויר חוזר מאייד', 'מס"ד 32...', 10, 3950, 'partially_verified', '10KΩ'),
      s('רגש סוללת מאייד', 'מס"ד 32...', 10, 3950, 'partially_verified', '10KΩ'),
      s('רגש אוויר חוזר מעבה', 'מס"ד 32...', 10, 3950, 'partially_verified', '10KΩ'),
      s('רגש מעבה', 'מס"ד 32...', 10, 3950, 'partially_verified', '10KΩ'),
      s('רגש מדחס (SHENZHEN INV)', 'מס"ד 32... (INV)', 10, 3950, 'partially_verified', '10KΩ (ולא 50K); ב-ESZ On-Off אין רגש מדחס')
    ]
  },
  {
    id: 'electra-usp-3m-midea',
    brand: 'electra',
    oem: 'midea',
    unitType: 'עילי / מולטי אינוורטר / On-Off',
    modelNumber: 'מס"ד 3M... (MIDEA / MIDEA INV / MULTI)',
    title: 'אלקטרה — MIDEA / MIDEA INV / MULTI (מס"ד 3M...)',
    models: 'ELECTRA MIDEA, MIDEA INV, MIDEA MULTI INV (תחילת מס"ד 3M...)',
    verificationLevel: 'partially_verified',
    verificationBasis: 'official_serial_prefix',
    source: USP_SOURCE,
    sensors: [
      s('רגש אוויר חוזר מאייד', 'מס"ד 3M...', 10, 3950, 'partially_verified', '10KΩ'),
      s('רגש סוללת מאייד', 'מס"ד 3M...', 10, 3950, 'partially_verified', '10KΩ'),
      s('רגש אוויר חוזר מעבה', 'מס"ד 3M...', 10, 3950, 'partially_verified', '10KΩ'),
      s('רגש מעבה', 'מס"ד 3M...', 10, 3950, 'partially_verified', '10KΩ (ב-On-Off במידה וקיים רגש דו-גידי)'),
      s('רגש מדחס (INV / MULTI)', 'מס"ד 3M... (INV)', 50, 4050, 'partially_verified', '50KΩ (ב-On-Off אין רגש מדחס)')
    ]
  },
  {
    id: 'electra-usp-3g-elco-gree',
    brand: 'electra',
    oem: 'gree',
    unitType: 'עילי On/Off',
    modelNumber: 'מס"ד 3G... (ELCO GREE ON-OFF)',
    title: 'אלקטרה — ELCO GREE ON-OFF (מס"ד 3G...)',
    models: 'ELECTRA ELCO GREE ON-OFF (תחילת מס"ד 3G...)',
    verificationLevel: 'partially_verified',
    verificationBasis: 'official_serial_prefix',
    source: USP_SOURCE,
    sensors: [
      s('רגש אוויר חוזר מאייד', 'מס"ד 3G...', 15, 3950, 'partially_verified', '15KΩ'),
      s('רגש סוללת מאייד', 'מס"ד 3G...', 20, 3950, 'partially_verified', '20KΩ'),
      s('רגש אוויר חוזר מעבה', 'מס"ד 3G...', 15, 3950, 'partially_verified', '15KΩ'),
      s('רגש מעבה', 'מס"ד 3G...', 15, 3950, 'partially_verified', '15KΩ (אין רגש מדחס)')
    ]
  },
  {
    id: 'electra-usp-3k-breeze',
    brand: 'electra',
    oem: 'electra',
    unitType: 'עילי On/Off',
    modelNumber: 'מס"ד 3K... (ELECTRA BREEZE)',
    title: 'אלקטרה — BREEZE (מס"ד 3K...)',
    models: 'ELECTRA BREEZE (תחילת מס"ד 3K...)',
    verificationLevel: 'partially_verified',
    verificationBasis: 'official_serial_prefix',
    source: USP_SOURCE,
    sensors: [
      s('רגש אוויר חוזר מאייד', 'מס"ד 3K...', 15, 3950, 'partially_verified', '15KΩ'),
      s('רגש סוללת מאייד', 'מס"ד 3K...', 15, 3950, 'partially_verified', '15KΩ'),
      s('רגש אוויר חוזר מעבה', 'מס"ד 3K...', 15, 3950, 'partially_verified', '15KΩ'),
      s('רגש מעבה', 'מס"ד 3K...', 15, 3950, 'partially_verified', '15KΩ (אין רגש מדחס)')
    ]
  },

  // ================= דגמים מדויקים עם טבלאות R-T (ממתינים לקישור PDF ישיר + עמוד להפיכה ל-verified) =================
  {
    id: 'model-gree-gwh12afc',
    brand: 'tadiran',
    oem: 'gree',
    unitType: 'עילי אינוורטר',
    modelNumber: 'GWH12AFC-K6DNA1D',
    title: 'תדיראן / Gree — דגם GWH12AFC / GWH12QB',
    models: 'GWH12AFC-K6DNA1D, GWH12QB (Alpha / Fairy)',
    verificationLevel: 'partially_verified',
    verificationBasis: 'exact_model',
    source: {
      authority: 'manufacturer',
      title: 'Gree GWH12AFC / GWH12QB Service Manual — Temperature Sensor Resistance Table',
      url: '',
      page: 'Appendix: Temperature Sensor Resistance Table (נדרש קישור PDF ישיר ועמוד)',
      market: 'Global / IL',
      accessedAt: '2026-12-11'
    },
    sensors: [
      s('רגש אוויר חוזר / אוויר חוץ (Ambient)', 'F1 (פנים) / F3 (חוץ)', 15, 3950, 'partially_verified', 'טבלת R-T: 0°C=49.0KΩ, 25°C=15.0KΩ, 40°C=7.97KΩ', [[-10, 82.75], [-5, 63.46], [0, 49.0], [5, 38.15], [10, 29.9], [15, 23.6], [20, 18.75], [25, 15.0], [30, 12.07], [35, 9.78], [40, 7.97], [50, 5.38]]),
      s('רגש סוללה פנימית / חיצונית (Tube/Coil)', 'F2 (פנים) / F4 (חוץ)', 20, 3950, 'partially_verified', 'טבלת R-T: 0°C=65.0KΩ, 25°C=20.0KΩ, 40°C=10.62KΩ', [[-10, 110.3], [-5, 84.61], [0, 65.0], [5, 50.87], [10, 39.87], [15, 31.47], [20, 25.01], [25, 20.0], [30, 16.1], [35, 13.04], [40, 10.62], [50, 7.17]]),
      s('רגש פריקת מדחס (Discharge)', 'F5 (ראש מדחס)', 50, 4050, 'partially_verified', 'טבלת R-T: 0°C=161.0KΩ, 25°C=50.0KΩ, 40°C=26.15KΩ', [[-10, 274.0], [-5, 209.0], [0, 161.0], [5, 125.1], [10, 98.0], [15, 77.35], [20, 61.48], [25, 50.0], [30, 39.61], [35, 32.09], [40, 26.15], [50, 17.65]])
    ]
  },
  {
    id: 'model-mitsubishi-msz-ap35vg',
    brand: 'mitsubishi',
    oem: 'mitsubishi',
    unitType: 'עילי אינוורטר',
    modelNumber: 'MSZ-AP35VG',
    title: 'Mitsubishi Electric — דגם MSZ-AP35VG',
    models: 'MSZ-AP25/35/42/50VG (עם מעבה MUZ-AP)',
    verificationLevel: 'partially_verified',
    verificationBasis: 'exact_model',
    source: {
      authority: 'manufacturer',
      title: 'Mitsubishi Electric MSZ-AP / MUZ-AP Service Manual',
      url: '',
      page: 'Thermistor Characteristics (נדרש קישור PDF ישיר ועמוד)',
      market: 'EU / IL',
      accessedAt: '2026-12-11'
    },
    sensors: [
      s('רגש חדר (RT11)', 'RT11 (פנים)', 5.4, 3435, 'partially_verified', '5.4KΩ ב-25°C (15KΩ ב-0°C)', [[0, 15.0], [10, 9.6], [20, 6.3], [25, 5.4], [30, 4.4], [40, 3.0]]),
      s('רגש סוללה פנימית (RT12 / RT13)', 'RT12 / RT13 (פנים)', 5.4, 3435, 'partially_verified', '5.4KΩ ב-25°C (15KΩ ב-0°C)', [[0, 15.0], [10, 9.6], [20, 6.3], [25, 5.4], [30, 4.4], [40, 3.0]]),
      s('רגש הפשרה / סוללה חיצונית (RT61)', 'RT61 (MUZ-AP)', 10, 3950, 'partially_verified', 'במעבה החיצוני MUZ-AP (~10KΩ ב-25°C)'),
      s('רגש פריקת מדחס (RT62)', 'RT62 (MUZ-AP)', 100, 4050, 'partially_verified', 'חיישן טמפ\' גבוהה (~100KΩ–130KΩ ב-25°C)')
    ]
  },
  {
    id: 'model-lg-s12eq',
    brand: 'lg',
    oem: 'lg',
    unitType: 'עילי אינוורטר',
    modelNumber: 'S12EQ',
    title: 'LG Dualcool — דגם S12EQ / PC12SQ',
    models: 'S09EQ, S12EQ, PC09SQ, PC12SQ',
    verificationLevel: 'partially_verified',
    verificationBasis: 'exact_model',
    source: {
      authority: 'manufacturer',
      title: 'LG Dualcool S12EQ / PC12SQ Service Manual',
      url: '',
      page: 'Thermistor Resistance Table (נדרש קישור PDF ישיר ועמוד)',
      market: 'EU / IL',
      accessedAt: '2026-12-11'
    },
    sensors: [
      s('רגש אוויר חוזר (חדר)', 'Indoor Air TH (CH01)', 10, 3950, 'partially_verified', '0°C=32.7KΩ, 25°C=10.0KΩ (~2.5V DC)', [[-10, 55.3], [0, 32.7], [10, 19.9], [20, 12.5], [25, 10.0], [30, 8.06], [40, 5.33], [50, 3.6]]),
      s('רגש צנרת מאייד פנימי', 'Indoor Pipe TH (CH02)', 5, 3435, 'partially_verified', '0°C=13.7KΩ, 25°C=5.0KΩ (~2.5V DC)', [[-10, 21.1], [0, 13.7], [10, 9.04], [20, 6.06], [25, 5.0], [30, 4.14], [40, 2.88], [50, 2.03]]),
      s('רגש אוויר חוץ', 'Outdoor Air TH (CH44)', 10, 3950, 'partially_verified', '10KΩ ב-25°C')
    ]
  },
  {
    id: 'model-fujitsu-asyg12kmce',
    brand: 'fujitsu',
    oem: 'fujitsu',
    unitType: 'עילי אינוורטר',
    modelNumber: 'ASYG12KMCE',
    title: 'Fujitsu General — דגם ASYG12KMCE',
    models: 'ASYG09/12/14KMCE, KMCC, KMCF',
    verificationLevel: 'partially_verified',
    verificationBasis: 'exact_model',
    source: {
      authority: 'manufacturer',
      title: 'Fujitsu General ASYG12KMCE Service Manual',
      url: '',
      page: 'Room & Pipe Thermistor Table (נדרש קישור PDF ישיר ועמוד)',
      market: 'EU / IL',
      accessedAt: '2026-12-11'
    },
    sensors: [
      s('רגש אוויר חוזר (חדר)', 'Room TH (E41 — 5.0V divider)', 10, 3950, 'partially_verified', '0°C=33.62KΩ (1.15V), 25°C=10.00KΩ (2.50V)', [[-10, 58.25], [-5, 44.03], [0, 33.62], [5, 25.93], [10, 20.18], [15, 15.84], [20, 12.54], [25, 10.0], [30, 8.04], [35, 6.51], [40, 5.3], [45, 4.35]]),
      s('רגש סוללת מאייד (פנים)', 'Indoor Pipe TH (E42)', 10, 3950, 'partially_verified', '10.00KΩ ב-25°C'),
      s('רגש פריקת מדחס (חוץ)', 'Discharge TH (E71)', 50, 4050, 'partially_verified', '50KΩ ב-25°C (אמת לפי דגם מעבה AOYG)')
    ]
  },

  // ================= פרופילי טבלת שטח של טכנאים (field_reference -> partially_verified) =================
  {
    id: 'field-tadiran-wind-vrs',
    brand: 'tadiran',
    oem: 'gree',
    unitType: 'מיני-מרכזי / VRS',
    modelNumber: 'Wind / Super Wind / VRS Box / Super Slim',
    title: 'תדיראן — Wind / Super Wind / VRS Box / Super Slim',
    models: 'Wind, Super Wind, VRS Box, Super Slim',
    verificationLevel: 'partially_verified',
    verificationBasis: 'field_reference',
    source: FIELD_TABLE_SOURCE,
    sensors: [
      s('רגש אוויר', 'אוויר', 10, 3950, 'partially_verified', '10KΩ (שונה מתדיראן עילי 15K)'),
      s('רגש סוללות', 'סוללות', 10, 3950, 'partially_verified', '10KΩ (שונה מעילי 20K)'),
      s('רגש מדחס', 'מדחס', 100, 4050, 'partially_verified', '100KΩ (לא 50K)')
    ]
  },
  {
    id: 'field-tadiran-afula',
    brand: 'tadiran',
    oem: 'gree',
    unitType: 'עילי On/Off (ותיק)',
    modelNumber: 'תדיראן אפולה',
    title: 'תדיראן — אפולה (ותיק)',
    models: 'תדיראן אפולה',
    verificationLevel: 'partially_verified',
    verificationBasis: 'field_reference',
    source: FIELD_TABLE_SOURCE,
    sensors: [
      s('רגש אוויר', 'אוויר', 5, 3435, 'partially_verified', '5KΩ'),
      s('רגש סוללות', 'סוללות', 5, 3435, 'partially_verified', '5KΩ')
    ]
  },
  {
    id: 'field-tadiran-spectra-s-plus',
    brand: 'tadiran',
    oem: 'gree',
    unitType: 'עילי אינוורטר',
    modelNumber: 'Spectra S Plus',
    title: 'תדיראן — Spectra S Plus',
    models: 'Spectra S Plus',
    verificationLevel: 'partially_verified',
    verificationBasis: 'field_reference',
    source: FIELD_TABLE_SOURCE,
    sensors: [
      s('רגש אוויר', 'אוויר', 15, 3950, 'partially_verified', '15KΩ'),
      s('רגש סוללות', 'סוללות', 20, 3950, 'partially_verified', '20KΩ'),
      s('רגש מדחס', 'מדחס', 50, 4050, 'partially_verified', '50KΩ')
    ]
  },
  {
    id: 'field-family-ftt-faa',
    brand: 'family',
    oem: 'tcl',
    unitType: 'עילי On/Off',
    modelNumber: 'FTT / FTG / FCP / FCA / FCI / FAA',
    title: 'פמילי — סדרות FTT / FTG / FCP / FCA / FCI / FAA',
    models: 'FTT, FTG, FCP, FCA, FCI, FAA',
    verificationLevel: 'partially_verified',
    verificationBasis: 'field_reference',
    source: FIELD_TABLE_SOURCE,
    sensors: [
      s('רגש אוויר', 'אוויר', 5, 3435, 'partially_verified', '5KΩ'),
      s('רגש סוללות', 'סוללות', 5, 3435, 'partially_verified', '5KΩ')
    ]
  },
  {
    id: 'field-family-premium-inv',
    brand: 'family',
    oem: 'tcl',
    unitType: 'עילי אינוורטר / פרימיום / דיזיין',
    modelNumber: 'פמילי פרימיום / דיזיין / Inverter',
    title: 'פמילי — פרימיום / דיזיין / Inverter',
    models: 'פמילי פרימיום, דיזיין, Inverter',
    verificationLevel: 'partially_verified',
    verificationBasis: 'field_reference',
    source: FIELD_TABLE_SOURCE,
    sensors: [
      s('רגש אוויר', 'אוויר', 15, 3950, 'partially_verified', '15KΩ'),
      s('רגש סוללות', 'סוללות', 20, 3950, 'partially_verified', '20KΩ'),
      s('רגש מדחס (Inverter)', 'מדחס', 50, 4050, 'partially_verified', '50KΩ בדגמי Inverter')
    ]
  },
  {
    id: 'field-samsung-onoff',
    brand: 'samsung',
    oem: 'samsung',
    unitType: 'עילי On/Off',
    modelNumber: 'Samsung ON/OFF',
    title: 'Samsung — דגמי ON/OFF',
    models: 'Samsung ON/OFF',
    verificationLevel: 'partially_verified',
    verificationBasis: 'field_reference',
    source: FIELD_TABLE_SOURCE,
    sensors: [
      s('רגש אוויר', 'אוויר', 5, 3435, 'partially_verified', '5KΩ'),
      s('רגש סוללות', 'סוללות', 5, 3435, 'partially_verified', '5KΩ')
    ]
  },
  {
    id: 'field-amcor-regular',
    brand: 'amcor',
    oem: 'amcor-oem',
    unitType: 'עילי On/Off',
    modelNumber: 'אמקור (רגיל)',
    title: 'אמקור — דגמים רגילים (5K)',
    models: 'אמקור (רגיל)',
    verificationLevel: 'partially_verified',
    verificationBasis: 'field_reference',
    source: FIELD_TABLE_SOURCE,
    sensors: [
      s('רגש אוויר', 'אוויר', 5, 3435, 'partially_verified', '5KΩ'),
      s('רגש סוללות', 'סוללות', 5, 3435, 'partially_verified', '5KΩ')
    ]
  },
  {
    id: 'field-amcor-fx',
    brand: 'amcor',
    oem: 'amcor-oem',
    unitType: 'עילי On/Off',
    modelNumber: 'אמקור FX',
    title: 'אמקור — סדרת FX (10K)',
    models: 'אמקור FX',
    verificationLevel: 'partially_verified',
    verificationBasis: 'field_reference',
    source: FIELD_TABLE_SOURCE,
    sensors: [
      s('רגש אוויר', 'אוויר', 10, 3950, 'partially_verified', '10KΩ'),
      s('רגש סוללות', 'סוללות', 10, 3950, 'partially_verified', '10KΩ')
    ]
  },

  // ================= מותגים נוספים מפוצלים — פרופיל נפרד לכל מותג (field_reference) =================
  {
    id: 'field-hitachi',
    brand: 'hitachi',
    oem: 'hitachi',
    unitType: 'עילי / אינוורטר',
    modelNumber: 'Hitachi (כללי)',
    title: 'Hitachi — טבלת שטח',
    models: 'Hitachi',
    verificationLevel: 'partially_verified',
    verificationBasis: 'field_reference',
    source: FIELD_TABLE_SOURCE,
    sensors: [
      s('רגש אוויר', 'אוויר', 10, 3950, 'partially_verified', '10KΩ'),
      s('רגש סוללות', 'סוללות', 10, 3950, 'partially_verified', '10KΩ'),
      s('רגש מדחס', 'מדחס', 100, 4050, 'partially_verified', '100KΩ')
    ]
  },
  {
    id: 'field-toshiba',
    brand: 'toshiba',
    oem: 'toshiba',
    unitType: 'עילי / אינוורטר',
    modelNumber: 'Toshiba (כללי)',
    title: 'Toshiba — טבלת שטח',
    models: 'Toshiba',
    verificationLevel: 'partially_verified',
    verificationBasis: 'field_reference',
    source: FIELD_TABLE_SOURCE,
    sensors: [
      s('רגש אוויר', 'אוויר', 10, 3950, 'partially_verified', '10KΩ'),
      s('רגש סוללות', 'סוללות', 10, 3950, 'partially_verified', '10KΩ'),
      s('רגש מדחס', 'מדחס', 50, 4050, 'partially_verified', '50KΩ')
    ]
  },
  {
    id: 'field-beko',
    brand: 'beko',
    oem: 'beko',
    unitType: 'עילי On/Off',
    modelNumber: 'Beko (כללי)',
    title: 'Beko — טבלת שטח',
    models: 'Beko',
    verificationLevel: 'partially_verified',
    verificationBasis: 'field_reference',
    source: FIELD_TABLE_SOURCE,
    sensors: [
      s('רגש אוויר', 'אוויר', 5, 3435, 'partially_verified', '5KΩ'),
      s('רגש סוללות', 'סוללות', 5, 3435, 'partially_verified', '5KΩ')
    ]
  },
  {
    id: 'field-pilot',
    brand: 'pilot',
    oem: 'pilot',
    unitType: 'עילי On/Off',
    modelNumber: 'Pilot (כללי)',
    title: 'Pilot — טבלת שטח',
    models: 'Pilot',
    verificationLevel: 'partially_verified',
    verificationBasis: 'field_reference',
    source: FIELD_TABLE_SOURCE,
    sensors: [
      s('רגש אוויר', 'אוויר', 5, 3435, 'partially_verified', '5KΩ'),
      s('רגש סוללות', 'סוללות', 5, 3435, 'partially_verified', '5KΩ')
    ]
  },
  {
    id: 'field-relax',
    brand: 'relax',
    oem: 'relax',
    unitType: 'עילי',
    modelNumber: 'Relax (כללי)',
    title: 'Relax — טבלת שטח',
    models: 'Relax',
    verificationLevel: 'partially_verified',
    verificationBasis: 'field_reference',
    source: FIELD_TABLE_SOURCE,
    sensors: [
      s('רגש אוויר', 'אוויר', 15, 3950, 'partially_verified', '15KΩ'),
      s('רגש סוללות', 'סוללות', 15, 3950, 'partially_verified', '15KΩ')
    ]
  },
  {
    id: 'field-hyundai',
    brand: 'hyundai',
    oem: 'hyundai',
    unitType: 'עילי',
    modelNumber: 'Hyundai (כללי)',
    title: 'Hyundai — טבלת שטח',
    models: 'Hyundai',
    verificationLevel: 'partially_verified',
    verificationBasis: 'field_reference',
    source: FIELD_TABLE_SOURCE,
    sensors: [
      s('רגש אוויר', 'אוויר', 10, 3950, 'partially_verified', '10KΩ'),
      s('רגש סוללות', 'סוללות', 10, 3950, 'partially_verified', '10KΩ')
    ]
  },
  {
    id: 'field-speed',
    brand: 'speed',
    oem: 'speed',
    unitType: 'עילי',
    modelNumber: 'Speed (כללי)',
    title: 'Speed — טבלת שטח',
    models: 'Speed',
    verificationLevel: 'partially_verified',
    verificationBasis: 'field_reference',
    source: FIELD_TABLE_SOURCE,
    sensors: [
      s('רגש אוויר', 'אוויר', 10, 3950, 'partially_verified', '10KΩ'),
      s('רגש סוללות', 'סוללות', 10, 3950, 'partially_verified', '10KΩ')
    ]
  },
  {
    id: 'field-itt',
    brand: 'itt',
    oem: 'itt',
    unitType: 'עילי',
    modelNumber: 'ITT (כללי)',
    title: 'ITT — טבלת שטח',
    models: 'ITT',
    verificationLevel: 'partially_verified',
    verificationBasis: 'field_reference',
    source: FIELD_TABLE_SOURCE,
    sensors: [
      s('רגש אוויר', 'אוויר', 10, 3950, 'partially_verified', '10KΩ'),
      s('רגש סוללות', 'סוללות', 5, 3435, 'partially_verified', '5KΩ (שונה מרגש האוויר!)')
    ]
  },
  {
    id: 'field-normandi',
    brand: 'normandi',
    oem: 'normandi',
    unitType: 'עילי On/Off',
    modelNumber: 'Normandi (כללי)',
    title: 'Normandi — טבלת שטח',
    models: 'Normandi',
    verificationLevel: 'partially_verified',
    verificationBasis: 'field_reference',
    source: FIELD_TABLE_SOURCE,
    sensors: [
      s('רגש אוויר', 'אוויר', 5, 3435, 'partially_verified', '5KΩ'),
      s('רגש סוללות', 'סוללות', 5, 3435, 'partially_verified', '5KΩ')
    ]
  },
  {
    id: 'field-belcor',
    brand: 'belcor',
    oem: 'belcor',
    unitType: 'עילי On/Off',
    modelNumber: 'בלקור (כללי)',
    title: 'בלקור (Belcor) — טבלת שטח',
    models: 'בלקור',
    verificationLevel: 'partially_verified',
    verificationBasis: 'field_reference',
    source: FIELD_TABLE_SOURCE,
    sensors: [
      s('רגש אוויר', 'אוויר', 5, 3435, 'partially_verified', '5KΩ'),
      s('רגש סוללות', 'סוללות', 5, 3435, 'partially_verified', '5KΩ')
    ]
  },
  {
    id: 'field-pereg',
    brand: 'pereg',
    oem: 'pereg',
    unitType: 'עילי',
    modelNumber: 'פרג (כללי)',
    title: 'פרג (Pereg) — טבלת שטח',
    models: 'פרג',
    verificationLevel: 'partially_verified',
    verificationBasis: 'field_reference',
    source: FIELD_TABLE_SOURCE,
    sensors: [
      s('רגש אוויר', 'אוויר', 10, 3950, 'partially_verified', '10KΩ'),
      s('רגש סוללות', 'סוללות', 10, 3950, 'partially_verified', '10KΩ')
    ]
  },
  {
    id: 'field-spectra',
    brand: 'spectra',
    oem: 'spectra',
    unitType: 'עילי On/Off',
    modelNumber: 'Spectra (כללי)',
    title: 'Spectra — טבלת שטח',
    models: 'Spectra',
    verificationLevel: 'partially_verified',
    verificationBasis: 'field_reference',
    source: FIELD_TABLE_SOURCE,
    sensors: [
      s('רגש אוויר', 'אוויר', 5, 3435, 'partially_verified', '5KΩ'),
      s('רגש סוללות', 'סוללות', 5, 3435, 'partially_verified', '5KΩ')
    ]
  },

  // ================= פרופילי משפחות דגמים (family_estimate -> partially_verified / unverified) =================
  {
    id: 'tadiran-haier-inv',
    brand: 'tadiran',
    oem: 'haier',
    unitType: 'עילי אינוורטר / מולטי',
    modelNumber: '',
    title: 'תדיראן — Haier OEM (משפחת דגמים)',
    models: 'סדרות Haier DC Inverter',
    verificationLevel: 'partially_verified',
    verificationBasis: 'family_estimate',
    source: { authority: 'secondary', title: 'אומדן משפחת Haier DC Inverter (אמת מול מדבקת הדגם)', url: '', page: '', market: 'IL', accessedAt: '2026-12-11' },
    sensors: [
      s('רגש אוויר חוזר (חדר)', 'Indoor Ambient (E1)', 10, 3950, 'partially_verified', '10KΩ'),
      s('רגש סוללת מאייד', 'Indoor Pipe (E2)', 10, 3950, 'partially_verified', '10KΩ'),
      s('רגש אוויר חוץ', 'Outdoor Ambient (F6)', 10, 3950, 'partially_verified', '10KΩ'),
      s('רגש סוללת מעבה', 'Outdoor Coil (F21)', 10, 3950, 'partially_verified', '10KΩ'),
      s('רגש פריקת מדחס', 'Discharge (F25)', 50, 4050, 'partially_verified', '50KΩ')
    ]
  },
  {
    id: 'tornado-aux-midea',
    brand: 'tornado',
    oem: 'aux',
    unitType: 'עילי אינוורטר / מיני-מרכזי',
    modelNumber: '',
    title: 'טורנדו — AUX / Midea / Hisense (משפחת דגמים)',
    models: 'Legend, Master, X-EU, Top, מיני-מרכזי',
    verificationLevel: 'partially_verified',
    verificationBasis: 'family_estimate',
    source: { authority: 'secondary', title: 'אומדן משפחות AUX / Midea (יש לזהות מפעל OEM לפני החלפה)', url: '', page: '', market: 'IL', accessedAt: '2026-12-11' },
    sensors: [
      s('רגש אוויר חוזר (חדר)', 'T1 / RT', 10, 3950, 'partially_verified', 'ב-Hisense ישנים לעיתים 5KΩ'),
      s('רגש סוללת מאייד', 'T2 / IPT', 10, 3950, 'partially_verified', '10KΩ'),
      s('רגש אוויר חוץ', 'T4', 10, 3950, 'partially_verified', '10KΩ'),
      s('רגש סוללת מעבה', 'T3', 10, 3950, 'partially_verified', '10KΩ'),
      s('רגש פריקת מדחס', 'TP / Discharge', 50, 4050, 'partially_verified', '50KΩ')
    ]
  },
  {
    id: 'daikin-split-vrv',
    brand: 'daikin',
    oem: 'daikin',
    unitType: 'עילי / SkyAir / Multi / VRV',
    modelNumber: '',
    title: 'Daikin — משפחת Split / SkyAir / VRV',
    models: 'FTX/RX, SkyAir, Multi-Split, VRV',
    verificationLevel: 'partially_verified',
    verificationBasis: 'family_estimate',
    source: { authority: 'secondary', title: 'אומדן משפחת Daikin (20KΩ אוויר/סוללה, 200KΩ פריקה — אמת בדגם)', url: '', page: '', market: 'EU / IL', accessedAt: '2026-12-11' },
    sensors: [
      s('רגש אוויר חוזר (פנים)', 'R1T (C9)', 20, 3950, 'partially_verified', '20KΩ (לא לשים 10K)'),
      s('רגש סוללת מאייד', 'R2T (C4)', 20, 3950, 'partially_verified', '20KΩ'),
      s('רגש אוויר חוץ', 'R1T חוץ (H9)', 20, 3950, 'partially_verified', '20KΩ'),
      s('רגש סוללת מעבה', 'R2T חוץ (J6)', 20, 3950, 'partially_verified', '20KΩ'),
      s('רגש פריקת מדחס', 'R3T (J3)', 200, 4050, 'partially_verified', '200KΩ')
    ]
  },
  {
    id: 'samsung-windfree',
    brand: 'samsung',
    oem: 'samsung',
    unitType: 'עילי אינוורטר / Multi FJM / DVM',
    modelNumber: '',
    title: 'Samsung — משפחת Inverter / WindFree',
    models: 'WindFree, Triangle, Multi FJM, DVM',
    verificationLevel: 'partially_verified',
    verificationBasis: 'family_estimate',
    source: { authority: 'secondary', title: 'אומדן משפחת Samsung Inverter (אמת בדגם)', url: '', page: '', market: 'EU / IL', accessedAt: '2026-12-11' },
    sensors: [
      s('רגש אוויר חוזר', 'ROOM-TH (E121)', 10, 3950, 'partially_verified', '10KΩ'),
      s('רגש סוללת מאייד', 'EVA-IN (E122)', 10, 3950, 'partially_verified', '10KΩ'),
      s('רגש אוויר חוץ', 'OUT-TH (E221)', 10, 3950, 'partially_verified', '10KΩ'),
      s('רגש סוללת מעבה', 'COND-TH (E231)', 10, 3950, 'partially_verified', '10KΩ'),
      s('רגש פריקת מדחס', 'DIS-TH (E251)', 200, 4050, 'partially_verified', '200KΩ (בחלק מהדגמים 50KΩ)')
    ]
  },
  {
    id: 'amcor-oem-generic',
    brand: 'amcor',
    oem: 'amcor-oem',
    unitType: 'עילי אינוורטר (משתנה)',
    modelNumber: '',
    title: 'אמקור — דגמי OEM לא מזוהים',
    models: 'דגמי OEM משתנים (אמת מול הרגש המקורי)',
    verificationLevel: 'unverified',
    verificationBasis: 'family_estimate',
    source: { authority: 'secondary', title: 'אומדן כללי בלבד — חובה לזהות מפעל OEM ומספר דגם', url: '', page: '', market: 'IL', accessedAt: '2026-12-11' },
    sensors: [
      s('רגש חדר', 'Room TH', 10, 3950, 'unverified', 'משתנה בין 5K/10K/15K לפי OEM'),
      s('רגש סוללת מאייד', 'Pipe TH', 10, 3950, 'unverified', 'משתנה בין 5K/10K/20K לפי OEM')
    ]
  }
];
