// מאמת ומנקה נתוני גיבוי (JSON), מזהים וכתובות חתימה למניעת XSS, קריסות ודריסת נתונים חלקית

const SAFE_ID_RE = /^[a-zA-Z0-9_-]{1,64}$/;
// PNG 8-byte magic header (\x89PNG\r\n\x1a\n) always base64-encodes to prefix "iVBORw0KGgo"
const PNG_DATA_URL_RE = /^data:image\/png;base64,iVBORw0KGgo[A-Za-z0-9+/=]+$/;
const MAX_SIG_LENGTH = 260_000; // ~190KB PNG base64
const MAX_HISTORY_ITEMS = 100;
const MAX_CUSTOM_CODES = 100;
const MAX_NOTES = 300;
const MAX_TEXT_LEN = 1200;

export function sanitizeSafeId(value, prefix = 'id') {
  const s = String(value ?? '').trim();
  if (SAFE_ID_RE.test(s)) return s;
  const cleaned = s.replace(/[^a-zA-Z0-9_-]/g, '').slice(0, 40);
  return cleaned || `${prefix}-${Date.now()}-${Math.floor(Math.random() * 10000)}`;
}

export function isValidPngDataUrl(url) {
  if (typeof url !== 'string' || !url) return false;
  if (url.length > MAX_SIG_LENGTH) return false;
  return PNG_DATA_URL_RE.test(url);
}

function clampString(val, maxLen = 200) {
  if (typeof val !== 'string') return '';
  return val.trim().slice(0, maxLen);
}

/**
 * מאמת קובץ גיבוי JSON מלא לפני שינוי מצב האפליקציה.
 * מחזיר { ok: true, data, warnings } או { ok: false, error }.
 */
export function validateBackupPayload(raw, validBrandIds = []) {
  if (!raw || typeof raw !== 'object' || Array.isArray(raw)) {
    return { ok: false, error: 'מבנה קובץ הגיבוי אינו אובייקט JSON תקין.' };
  }

  const hasRecognizedKey = ['tech', 'notes', 'customCodes', 'history'].some((k) => k in raw);
  if (!hasRecognizedKey) {
    return { ok: false, error: 'הקובץ אינו מכיל שדות גיבוי מוכרים של HVAC Field Pro.' };
  }

  const warnings = [];
  const brandSet = new Set(validBrandIds);

  // 1. Tech profile
  const tech = { name: '', phone: '' };
  if (raw.tech !== undefined) {
    if (typeof raw.tech !== 'object' || raw.tech === null || Array.isArray(raw.tech)) {
      return { ok: false, error: 'שדה tech בקובץ הגיבוי אינו תקין.' };
    }
    tech.name = clampString(raw.tech.name, 100);
    tech.phone = clampString(raw.tech.phone, 30);
  }

  // 2. Notes (record of safeId -> string)
  const notes = {};
  if (raw.notes !== undefined) {
    if (typeof raw.notes !== 'object' || raw.notes === null || Array.isArray(raw.notes)) {
      return { ok: false, error: 'שדה notes בקובץ הגיבוי אינו תקין.' };
    }
    const entries = Object.entries(raw.notes).slice(0, MAX_NOTES);
    if (Object.keys(raw.notes).length > MAX_NOTES) {
      warnings.push(`הוגבלו הערות ל-${MAX_NOTES} רשומות.`);
    }
    for (const [k, v] of entries) {
      if (!SAFE_ID_RE.test(k)) {
        warnings.push('נדחתה הערה עם מזהה לא תקין.');
        continue;
      }
      const cleanVal = clampString(v, 500);
      if (cleanVal) notes[k] = cleanVal;
    }
  }

  // 3. Custom codes
  const customCodes = [];
  if (raw.customCodes !== undefined) {
    if (!Array.isArray(raw.customCodes)) {
      return { ok: false, error: 'שדה customCodes חייב להיות מערך.' };
    }
    for (const item of raw.customCodes.slice(0, MAX_CUSTOM_CODES)) {
      if (!item || typeof item !== 'object') continue;
      const code = clampString(item.code, 20).toUpperCase();
      const title = clampString(item.title, 140);
      const solution = clampString(item.solution, MAX_TEXT_LEN);
      if (!code || !title || !solution) {
        warnings.push('דולג קוד אישי חסר שדות חובה.');
        continue;
      }
      const brand = brandSet.size && brandSet.has(item.brand) ? item.brand : (validBrandIds[0] || 'tadiran');
      const checks = Array.isArray(item.checks)
        ? item.checks.map((c) => clampString(c, 220)).filter(Boolean).slice(0, 10)
        : ['בדוק חיבורים ומתח הזנה'];

      customCodes.push({
        id: sanitizeSafeId(item.id, 'custom'),
        brand,
        brandHe: clampString(item.brandHe, 40) || brand,
        oem: sanitizeSafeId(item.oem || 'custom', 'oem'),
        oemName: clampString(item.oemName, 50) || 'קוד שטח אישי',
        acTypes: ['wall-inverter', 'mini-central'],
        code,
        title,
        severity: item.severity === 'critical' ? 'critical' : 'warning',
        category: clampString(item.category, 40) || 'חיישנים',
        meaning: clampString(item.meaning, 400) || 'קוד שהוזן ידנית.',
        checks: checks.length ? checks : ['בדוק חיבורים ומתח הזנה'],
        solution,
        quickTip: clampString(item.quickTip, 240),
        verified: false,
        isCustom: true
      });
    }
  }

  // 4. Job history
  const history = [];
  if (raw.history !== undefined) {
    if (!Array.isArray(raw.history)) {
      return { ok: false, error: 'שדה history חייב להיות מערך.' };
    }
    for (const job of raw.history.slice(0, MAX_HISTORY_ITEMS)) {
      if (!job || typeof job !== 'object') continue;
      let sig = '';
      if (job.signatureUrl) {
        if (isValidPngDataUrl(job.signatureUrl)) {
          sig = job.signatureUrl;
        } else {
          warnings.push('נמחקה חתימה בפורמט לא מורשה או גדולה מדי.');
        }
      }
      const priceNum = Number(job.price);
      const totalNum = Number(job.totalPrice);
      history.push({
        id: sanitizeSafeId(job.id, 'job'),
        date: clampString(job.date, 30),
        techName: clampString(job.techName, 100),
        techPhone: clampString(job.techPhone, 30),
        clientName: clampString(job.clientName, 100) || 'לקוח',
        clientPhone: clampString(job.clientPhone, 30),
        address: clampString(job.address, 180),
        serviceType: clampString(job.serviceType, 60) || 'תיקון תקלה',
        unitModel: clampString(job.unitModel, 100),
        errorCode: clampString(job.errorCode, 40),
        summary: clampString(job.summary, MAX_TEXT_LEN),
        psi: clampString(job.psi, 30),
        amps: clampString(job.amps, 30),
        temp: clampString(job.temp, 30),
        price: Number.isFinite(priceNum) && priceNum >= 0 ? String(priceNum) : '',
        vatMode: job.vatMode === 'add18' ? 'add18' : 'included',
        totalPrice: Number.isFinite(totalNum) && totalNum >= 0 ? totalNum : 0,
        warranty: clampString(job.warranty, 50) || '12 חודשים (שנה)',
        signatureUrl: sig
      });
    }
  }

  return {
    ok: true,
    data: { tech, notes, customCodes, history },
    warnings
  };
}
