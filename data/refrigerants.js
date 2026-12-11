// מנוע גזים, לחצי PT, תת-קירור/סופר-היט, תוספת גז לצנרת ארוכה ובודק רגשי NTC

export const REFRIGERANTS = {
  R32: {
    id: 'R32',
    name: 'R32',
    color: '#06b6d4',
    safetyClass: 'A2L (דליק קל)',
    oil: 'POE / PVE (סינתטי)',
    chargeRule: 'מילוי נוזל בלבד לפי משקל מדויק מהמדבקה. חובה ואקום עמוק לפני מילוי.',
    table: [
      [-10, 70], [-5, 86], [0, 104], [5, 124], [10, 147],
      [15, 173], [20, 201], [25, 233], [30, 268], [35, 306],
      [40, 348], [45, 395], [50, 446], [55, 502], [60, 563]
    ]
  },
  R410A: {
    id: 'R410A',
    name: 'R410A',
    color: '#ec4899',
    safetyClass: 'A1 (לא דליק)',
    oil: 'POE (סינתטי)',
    chargeRule: 'תערובת אזיאוטרופית — חובה למלא כנוזל בלבד (מיכל הפוך) ובמשקל מדויק.',
    table: [
      [-10, 68], [-5, 84], [0, 101], [5, 121], [10, 143],
      [15, 168], [20, 196], [25, 226], [30, 260], [35, 297],
      [40, 338], [45, 383], [50, 432], [55, 486], [60, 545]
    ]
  },
  R22: {
    id: 'R22',
    name: 'R22',
    color: '#22c55e',
    safetyClass: 'A1 (לא דליק)',
    oil: 'מינרלי (MO)',
    chargeRule: 'גז ותיק (ניתן להשלים כגז ביניקה), אך מומלץ לאתר דליפה לפני מילוי.',
    table: [
      [-10, 37], [-5, 47], [0, 58], [5, 70], [10, 84],
      [15, 100], [20, 117], [25, 136], [30, 158], [35, 181],
      [40, 207], [45, 235], [50, 266], [55, 300], [60, 337]
    ]
  },
  R407C: {
    id: 'R407C',
    name: 'R407C',
    color: '#f97316',
    safetyClass: 'A1 (לא דליק)',
    oil: 'POE (סינתטי)',
    chargeRule: 'תערובת עם Glide גבוה (~5°C) — חובה למלא כנוזל בלבד. בדליפה גדולה מרוקנים וממלאים מחדש.',
    table: [
      [-10, 33], [-5, 43], [0, 54], [5, 67], [10, 81],
      [15, 97], [20, 115], [25, 135], [30, 157], [35, 182],
      [40, 209], [45, 239], [50, 272], [55, 308], [60, 347]
    ]
  }
};

function getTable(gas) {
  return (REFRIGERANTS[gas] || REFRIGERANTS.R32).table;
}

export function tempToPsi(gas, tempC) {
  const table = getTable(gas);
  const t = Number(tempC);
  if (t <= table[0][0]) return table[0][1];
  if (t >= table[table.length - 1][0]) return table[table.length - 1][1];

  for (let i = 0; i < table.length - 1; i++) {
    const [t0, p0] = table[i];
    const [t1, p1] = table[i + 1];
    if (t >= t0 && t <= t1) {
      const ratio = (t - t0) / (t1 - t0);
      return Number((p0 + ratio * (p1 - p0)).toFixed(1));
    }
  }
  return table[0][1];
}

export function psiToTemp(gas, psi) {
  const table = getTable(gas);
  const p = Number(psi);
  if (p <= table[0][1]) return table[0][0];
  if (p >= table[table.length - 1][1]) return table[table.length - 1][0];

  for (let i = 0; i < table.length - 1; i++) {
    const [t0, p0] = table[i];
    const [t1, p1] = table[i + 1];
    if (p >= p0 && p <= p1) {
      const ratio = (p - p0) / (p1 - p0);
      return Number((t0 + ratio * (t1 - t0)).toFixed(1));
    }
  }
  return table[0][0];
}

export function calculateOperatingPressures({ gas = 'R32', ambientC = 32, mode = 'cool' }) {
  const amb = Math.max(-5, Math.min(50, Number(ambientC) || 32));
  const isHeat = mode === 'heat';

  // Target coil saturation temperatures in cooling vs heating
  const lpSatMin = isHeat ? Math.max(-10, amb - 10) : 2;
  const lpSatMax = isHeat ? Math.max(-4, amb - 5) : 9;
  const hpSatMin = isHeat ? 38 : amb + 10;
  const hpSatMax = isHeat ? 50 : amb + 16;

  const lpMin = Math.round(tempToPsi(gas, lpSatMin));
  const lpMax = Math.round(tempToPsi(gas, lpSatMax));
  const lpMid = Math.round((lpMin + lpMax) / 2);

  const hpMin = Math.round(tempToPsi(gas, hpSatMin));
  const hpMax = Math.round(tempToPsi(gas, hpSatMax));
  const hpMid = Math.round((hpMin + hpMax) / 2);

  const staticPsi = Math.round(tempToPsi(gas, amb));

  return {
    gas,
    ambientC: amb,
    mode,
    lpMin,
    lpMax,
    lpMid,
    lpBarMid: Number((lpMid / 14.5038).toFixed(1)),
    lpSatRange: `${lpSatMin}°C – ${lpSatMax}°C`,
    hpMin,
    hpMax,
    hpMid,
    hpBarMid: Number((hpMid / 14.5038).toFixed(1)),
    hpSatRange: `${hpSatMin}°C – ${hpSatMax}°C`,
    staticPsi,
    meta: REFRIGERANTS[gas] || REFRIGERANTS.R32
  };
}

export function calculateSuperheatSubcool({
  gas = 'R32',
  suctionPsi = 130,
  suctionTempC = 12,
  liquidPsi = 330,
  liquidTempC = 38
}) {
  const sPsi = Number(suctionPsi) || 0;
  const sTemp = Number(suctionTempC);
  const lPsi = Number(liquidPsi) || 0;
  const lTemp = Number(liquidTempC);

  const evapSatC = psiToTemp(gas, sPsi);
  const superheat = Number((sTemp - evapSatC).toFixed(1));

  const condSatC = psiToTemp(gas, lPsi);
  const subcooling = Number((condSatC - lTemp).toFixed(1));

  let shStatus = 'ok';
  let shText = 'Superheat תקין (3°C–9°C) — זרימה וטעינה מאוזנות.';
  if (superheat < 3) {
    shStatus = 'error';
    shText = 'Superheat נמוך מדי (<3°C) — סכנת חזרת נוזל למדחס! בדוק עודף גז או זרימת אוויר לקויה במאייד.';
  } else if (superheat > 11) {
    shStatus = 'error';
    shText = 'Superheat גבוה מדי (>11°C) — חוסר גז (דליפה) או סתימה בקפילר/EEV.';
  } else if (superheat > 9) {
    shStatus = 'warning';
    shText = 'Superheat מעט גבוה (9°C–11°C) — ייתכן חוסר גז קל או עומס חום גבוה.';
  }

  let scStatus = 'ok';
  let scText = 'Subcooling תקין (3°C–8°C) — מילוי מעבה תקין.';
  if (subcooling < 2) {
    scStatus = 'warning';
    scText = 'Subcooling נמוך (<2°C) — חוסר גז או שסתום התפשטות פתוח מדי.';
  } else if (subcooling > 10) {
    scStatus = 'error';
    scText = 'Subcooling גבוה (>10°C) — עודף גז במערכת או סתימה בקו הנוזל.';
  }

  return {
    evapSatC,
    superheat,
    shStatus,
    shText,
    condSatC,
    subcooling,
    scStatus,
    scText
  };
}

export function calculatePipeCharge({
  gas = 'R32',
  totalMeters = 10,
  baseMeters = 5,
  liquidPipe = '1/4'
}) {
  const rates = {
    '1/4': { R32: 12, R410A: 15, R22: 15, R407C: 15 },
    '3/8': { R32: 24, R410A: 30, R22: 30, R407C: 30 },
    '1/2': { R32: 48, R410A: 60, R22: 60, R407C: 60 }
  };
  const safeTotal = Math.max(0, Number(totalMeters) || 0);
  const safeBase = Math.max(0, Number(baseMeters) || 0);
  const extraMeters = Math.max(0, Number((safeTotal - safeBase).toFixed(1)));
  const pipeRates = rates[liquidPipe] || rates['1/4'];
  const gramsPerMeter = pipeRates[gas] ?? 15;
  const totalGramsToAdd = Math.round(extraMeters * gramsPerMeter);

  return {
    extraMeters,
    gramsPerMeter,
    totalGramsToAdd
  };
}

export function calculateNtcSensor({
  nominalK = 10,
  measuredKOhm = 8.1,
  ambientC = 30
}) {
  const nom = Number(nominalK) || 10;
  const meas = Number(measuredKOhm);
  const amb = Number(ambientC);
  const B = nom >= 50 ? 4050 : 3950;
  const t25 = 298.15;
  const tAmb = amb + 273.15;

  const expectedKOhm = Number((nom * Math.exp(B * (1 / tAmb - 1 / t25))).toFixed(2));

  const refTemps = [-5, 0, 10, 20, 25, 30, 35, 40, 50, 80];
  const refTable = refTemps.map((t) => ({
    tempC: t,
    kOhm: Number((nom * Math.exp(B * (1 / (t + 273.15) - 1 / t25))).toFixed(2))
  }));

  if (!Number.isFinite(meas) || meas <= 0.05) {
    return {
      nominalK: nom,
      expectedKOhm,
      impliedTempC: null,
      tempDiffC: null,
      percentDiff: 100,
      status: 'error',
      verdict: 'קצר ברגש (0 KΩ)! יש להחליף חיישן או לבדוק קצר בצמה.',
      refTable
    };
  }

  if (meas >= nom * 35) {
    return {
      nominalK: nom,
      expectedKOhm,
      impliedTempC: null,
      tempDiffC: null,
      percentDiff: 100,
      status: 'error',
      verdict: 'נתק ברגש (התנגדות אינסופית / פתוחה)! בדוק קונקטור או החלף חיישן.',
      refTable
    };
  }

  const impliedTempC = Number((1 / (1 / t25 + Math.log(meas / nom) / B) - 273.15).toFixed(1));
  const tempDiffC = Number((impliedTempC - amb).toFixed(1));
  const percentDiff = Number((((meas - expectedKOhm) / expectedKOhm) * 100).toFixed(1));

  let status = 'ok';
  let verdict = `רגש תקין — קריאה תואמת (${impliedTempC}°C מול ${amb}°C).`;
  if (Math.abs(tempDiffC) > 4.5) {
    status = 'error';
    verdict = `רגש מזייף! הרגש מדווח ${impliedTempC}°C במקום ${amb}°C (סטייה של ${tempDiffC}°C) — יש להחליף.`;
  } else if (Math.abs(tempDiffC) > 2.2) {
    status = 'warning';
    verdict = `סטייה גבולית (${tempDiffC}°C) — ודא שהחיישן בטמפרטורת החדר והמגעים נקיים.`;
  }

  return {
    nominalK: nom,
    expectedKOhm,
    impliedTempC,
    tempDiffC,
    percentDiff,
    status,
    verdict,
    refTable
  };
}
