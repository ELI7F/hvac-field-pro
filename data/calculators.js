// מנוע חישובים למיזוג אוויר וחשמל לפי תקנים ומקדמים מקובלים בישראל

export const STANDARD_AC_SIZES = [
  { hp: '1 כ"ס', btu: 9000, pipe: '1/4" + 3/8"' },
  { hp: '1.25 כ"ס', btu: 12000, pipe: '1/4" + 3/8"' },
  { hp: '1.5 כ"ס', btu: 14000, pipe: '1/4" + 1/2"' },
  { hp: '2 כ"ס', btu: 18000, pipe: '1/4" + 1/2"' },
  { hp: '2.5 כ"ס', btu: 22000, pipe: '3/8" + 5/8"' },
  { hp: '3 כ"ס', btu: 26000, pipe: '3/8" + 5/8"' },
  { hp: '3.5 כ"ס', btu: 32000, pipe: '3/8" + 5/8"' },
  { hp: '4 כ"ס', btu: 36000, pipe: '3/8" + 5/8"' },
  { hp: '5 כ"ס', btu: 48000, pipe: '3/8" + 3/4"' },
  { hp: '6 כ"ס', btu: 60000, pipe: '1/2" + 3/4"' }
];

/**
 * חישוב BTU נדרש לחדר (אקלים ישראלי ממוצע: 600 BTU למ"ר)
 */
export function calculateBTU({
  areaSqm = 20,
  sunExposure = false,
  highCeiling = false,
  topFloor = false,
  computersCount = 0
}) {
  const safeArea = Math.max(1, Number(areaSqm) || 0);
  const safeComputers = Math.max(0, Number(computersCount) || 0);

  const baseBtu = safeArea * 600;
  let multiplier = 1;
  const factors = [];

  if (sunExposure) {
    multiplier += 0.15;
    factors.push('חשיפה לשמש ישירה (+15%)');
  }
  if (highCeiling) {
    multiplier += 0.10;
    factors.push('תקרה גבוהה >2.7 מ\' (+10%)');
  }
  if (topFloor) {
    multiplier += 0.20;
    factors.push('קומה עליונה / גג (+20%)');
  }

  const computersBtu = safeComputers * 500;
  if (safeComputers > 0) {
    factors.push(`${safeComputers} מחשבים/ציוד (+${computersBtu.toLocaleString()} BTU)`);
  }

  const totalBtu = Math.round(baseBtu * multiplier + computersBtu);
  const tons = Number((totalBtu / 12000).toFixed(2));

  const recommended =
    STANDARD_AC_SIZES.find((s) => s.btu >= totalBtu) ||
    STANDARD_AC_SIZES[STANDARD_AC_SIZES.length - 1];

  return {
    baseBtu,
    totalBtu,
    tons,
    factors,
    recommended
  };
}

/**
 * בדיקת יחס העמסה ל-Multi-Split / VRF (מקסימום 130% מיחידת החוץ)
 */
export function calculateMultiSplit({ outdoorTons = 3, indoorUnitsBtu = [] }) {
  const safeOutdoorTons = Math.max(0.5, Number(outdoorTons) || 0);
  const outdoorBtu = safeOutdoorTons * 12000;
  const maxAllowedBtu = Math.round(outdoorBtu * 1.3);
  const indoorTotalBtu = indoorUnitsBtu.reduce((sum, val) => sum + (Number(val) || 0), 0);
  const indoorTotalTons = Number((indoorTotalBtu / 12000).toFixed(2));
  const ratioPercent = outdoorBtu > 0 ? Math.round((indoorTotalBtu / outdoorBtu) * 100) : 0;

  let status = 'ok';
  let statusText = 'אומדן כללי תקין (עד 115%) — יש לאמת בטבלת הצירופים (Combination Table) של היצרן';
  if (ratioPercent > 130) {
    status = 'error';
    statusText = 'חריגה מאומדן 130% הכללי — בדוק מגבלת העמסה מדויקת במדריך היצרן (לרוב 120%–135%)';
  } else if (ratioPercent > 115) {
    status = 'warning';
    statusText = 'אומדן עומס גבוה (115%–130%) — בהפעלה בו-זמנית התפוקה תתחלק; אמת מול מפרט היצרן';
  } else if (indoorTotalBtu === 0) {
    status = 'info';
    statusText = 'הוסף יחידות פנים לחישוב';
  }

  return {
    outdoorBtu,
    maxAllowedBtu,
    indoorTotalBtu,
    indoorTotalTons,
    ratioPercent,
    status,
    statusText,
    minPipeNote: 'צנרת נחושת מינימלית מקובלת: 3/8" (נוזל) + 1/2" (גז) לפי מפרט היצרן'
  };
}

/**
 * חישוב עומס חשמלי, חוק 80%, מפסק ושטח חתך כבל לפי תקן ישראלי
 */
export function calculateElectrical({ watts = 2500, phase = '1', powerFactor = 1.0 }) {
  const safeWatts = Math.max(0, Number(watts) || 0);
  const pf = Math.min(1, Math.max(0.5, Number(powerFactor) || 1));
  const isThreePhase = String(phase) === '3';

  const voltage = isThreePhase ? 400 : 230;
  const rawAmps = isThreePhase
    ? safeWatts / (400 * 1.732 * pf)
    : safeWatts / (230 * pf);

  const amps = Number(rawAmps.toFixed(2));
  // חוק 80%: מפסק/חוט לא יעבור 80% מהקיבולת הנומינלית
  const designAmps = Number((rawAmps / 0.8).toFixed(2));

  const breakerTable = [
    { breaker: 10, wire: '1.5 מ"מ²', note: 'תאורה / עומס קל' },
    { breaker: 16, wire: '1.5 מ"מ² (2.5 מ"מ² מומלץ לשקע כוח)', note: 'שקע כוח / מזגן עד 2 כ"ס' },
    { breaker: 20, wire: '2.5 מ"מ²', note: 'מזגן 2.5–3.5 כ"ס' },
    { breaker: 25, wire: '2.5 מ"מ² (4 מ"מ² לקו ארוך)', note: 'קו כוח / מזגן גדול' },
    { breaker: 32, wire: '4 מ"מ²', note: 'מעגל כוח כבד / תלת-פאזי' },
    { breaker: 40, wire: '6 מ"מ²', note: 'מזגן מרכזי / לוח משנה' },
    { breaker: 63, wire: '10 מ"מ²', note: 'הזנה ראשית / צ\'ילר / VRF' }
  ];

  const match =
    breakerTable.find((row) => row.breaker >= designAmps) ||
    { breaker: '>63', wire: '16 מ"מ² ומעלה (חישוב מהנדס)', note: 'עומס חריג' };

  const breakerLabel = isThreePhase ? `3×${match.breaker}A` : `${match.breaker}A`;

  return {
    voltage,
    isThreePhase,
    amps,
    designAmps,
    breaker: match.breaker,
    breakerLabel,
    wire: match.wire,
    note: match.note,
    standards: [
      'אומדן ראשוני לשטח בלבד (מוליך נחושת, עומס מתמשך עד 80% מהמאמ"ת)',
      'אינו מחליף תכנון חשמלאי מוסמך: יש לשקלל שיטת התקנה, טמפ\' סביבה >30°C וקיבוץ כבלים לפי תקנות החשמל',
      'חובה פחת (RCD 30mA) והארקה תקינה לכל מעגל מיזוג בהתאם לתקנות החשמל בישראל'
    ]
  };
}

/**
 * חישוב מפל מתח לפי אורך קו (תקן ישראלי: מקסימום 3% למעגל סופי)
 */
export function calculateVoltageDrop({
  amps = 12,
  lengthMeters = 25,
  wireMm2 = 2.5,
  phase = '1'
}) {
  const rawAmps = Number(amps);
  const rawLen = Number(lengthMeters);
  const rawWire = Number(wireMm2);
  const isThreePhase = String(phase) === '3';
  const voltage = isThreePhase ? 400 : 230;

  if (
    !Number.isFinite(rawAmps) || rawAmps <= 0 ||
    !Number.isFinite(rawLen) || rawLen <= 0 ||
    !Number.isFinite(rawWire) || rawWire <= 0
  ) {
    return {
      voltage,
      isThreePhase,
      invalid: true,
      dropVolts: null,
      dropPercent: null,
      endVoltage: null,
      recommendedMm2: null,
      status: 'error',
      statusText: 'קלט לא תקין — הזן זרם, אורך כבל וחתך חיוביים.'
    };
  }

  const safeAmps = rawAmps;
  const safeLen = rawLen;
  const safeWire = rawWire;
  const rho = 0.019; // התנגדות סגולית נחושת בעבודה (Ω·mm²/m)

  const factor = isThreePhase ? 1.732 : 2;
  const dropVolts = Number(((factor * safeLen * safeAmps * rho) / safeWire).toFixed(2));
  const dropPercent = Number(((dropVolts / voltage) * 100).toFixed(2));
  const endVoltage = Number((voltage - dropVolts).toFixed(1));

  const wireOptions = [
    { mm2: 1.5, maxA: 16 },
    { mm2: 2.5, maxA: 25 },
    { mm2: 4, maxA: 32 },
    { mm2: 6, maxA: 40 },
    { mm2: 10, maxA: 63 },
    { mm2: 16, maxA: 80 },
    { mm2: 25, maxA: 100 }
  ];

  const rec =
    wireOptions.find((w) => {
      const dv = (factor * safeLen * safeAmps * rho) / w.mm2;
      const pct = (dv / voltage) * 100;
      return w.maxA >= safeAmps && pct <= 3.0;
    }) || wireOptions[wireOptions.length - 1];

  let status = 'ok';
  let statusText = 'אומדן תקין — מפל המתח במוליך נחושת (אורך חד-כיווני) מתחת ל-3% המותר. אמת שיטת התקנה וקיבוץ כבלים.';
  if (dropPercent > 3.0) {
    status = 'error';
    statusText = `חריגה מעל 3%! (${dropPercent}%) — מומלץ לעלות לכבל נחושת ${rec.mm2} מ"מ² לפחות ולאמת בתכנון חשמלאי.`;
  } else if (dropPercent > 2.2) {
    status = 'warning';
    statusText = 'קרוב לגבול 3% — שקול עלייה בחתך אם קו המזגן חשוף לחום/תעלה צפופה.';
  }

  return {
    voltage,
    isThreePhase,
    dropVolts,
    dropPercent,
    endVoltage,
    recommendedMm2: rec.mm2,
    status,
    statusText
  };
}

/**
 * בדיקת קבל מנוע/מדחס (µF) במדידה ישירה או תחת עומס (רשת ישראל 50Hz: קבוע 3183.1)
 */
export function calculateCapacitor({
  ratedUf = 35,
  measuredUf = null,
  loadAmps = null,
  capVolts = null
}) {
  const rated = Math.max(0.1, Number(ratedUf) || 35);
  let actualUf = 0;
  let method = 'direct';

  if (loadAmps !== null && capVolts !== null && Number(capVolts) > 0) {
    method = 'live';
    actualUf = Number((((Number(loadAmps) || 0) * 3183.1) / Number(capVolts)).toFixed(2));
  } else {
    actualUf = Number((Number(measuredUf) || 0).toFixed(2));
  }

  const deviationPercent = Number((((actualUf - rated) / rated) * 100).toFixed(1));
  const absDev = Math.abs(deviationPercent);

  let status = 'ok';
  let verdict = `קבל תקין (${actualUf} µF, סטייה ${deviationPercent > 0 ? '+' : ''}${deviationPercent}%).`;
  if (deviationPercent < -10 || absDev > 10) {
    status = 'error';
    verdict = `קבל תקול! חורג מ-10% (${actualUf} µF, סטייה ${deviationPercent}%) — חובה להחליף.`;
  } else if (deviationPercent < -6 || absDev > 6) {
    status = 'warning';
    verdict = `קבל נחלש (${actualUf} µF, סטייה ${deviationPercent}%) — מומלץ להחליף למניעת כשל הנעה.`;
  }

  return {
    ratedUf: rated,
    actualUf,
    deviationPercent,
    method,
    status,
    verdict
  };
}
