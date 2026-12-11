import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { AC_TYPES, BRAND_CATALOG, CATEGORIES, ERROR_CODES, TROUBLESHOOT_FLOWS } from './data/error-codes.js';
import { BRAND_LOGOS } from './data/brand-logos.js';
import { BRAND_SENSORS } from './data/sensors.js';
import { validateBackupPayload, sanitizeSafeId, isValidPngDataUrl } from './data/backup-validator.js';
import {
  tempToPsi,
  psiToTemp,
  calculateOperatingPressures,
  calculateSuperheatSubcool,
  calculatePipeCharge,
  calculateNtcSensor
} from './data/refrigerants.js';
import {
  calculateBTU,
  calculateMultiSplit,
  calculateElectrical,
  calculateVoltageDrop,
  calculateCapacitor
} from './data/calculators.js';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)));

// 1. Verify required PWA files exist
const requiredFiles = [
  'index.html',
  'styles.css',
  'app.js',
  'sw.js',
  'server.mjs',
  'manifest.webmanifest',
  'icons/icon.svg',
  'data/brand-logos.js',
  'data/error-codes.js',
  'data/error-codes-extra.js',
  'data/error-codes-wave2.js',
  'data/error-codes-wave3.js',
  'data/refrigerants.js',
  'data/sensors.js',
  'data/backup-validator.js',
  'data/calculators.js'
];
for (const file of requiredFiles) {
  assert.ok(fs.existsSync(path.join(root, file)), `Missing required file: ${file}`);
}

// 2. Verify manifest JSON is valid
const manifest = JSON.parse(fs.readFileSync(path.join(root, 'manifest.webmanifest'), 'utf8'));
assert.equal(manifest.dir, 'rtl');
assert.equal(manifest.lang, 'he');
assert.equal(manifest.display, 'standalone');

// 3. Verify Brand -> OEM -> AC Type hierarchy, logos, and error codes integrity
assert.ok(ERROR_CODES.length >= 240, `Expected >=240 error codes, got ${ERROR_CODES.length}`);
assert.ok(BRAND_LOGOS.all && BRAND_LOGOS.all.svg.includes('<svg'));
for (const b of BRAND_CATALOG) {
  assert.ok(BRAND_LOGOS[b.id] && BRAND_LOGOS[b.id].svg.includes('<svg'), `Missing logo for brand ${b.id}`);
}

const seenIds = new Set();
const brandMap = new Map(BRAND_CATALOG.map((b) => [b.id, new Set(b.oems.map((o) => o.id))]));
const validAcTypes = new Set(AC_TYPES.filter((t) => t.id !== 'all').map((t) => t.id));
const validCats = new Set(CATEGORIES);

for (const item of ERROR_CODES) {
  assert.ok(!seenIds.has(item.id), `Duplicate error code id: ${item.id}`);
  seenIds.add(item.id);
  assert.ok(brandMap.has(item.brand), `Invalid brand: ${item.brand}`);
  assert.ok(brandMap.get(item.brand).has(item.oem), `Invalid OEM ${item.oem} for brand ${item.brand}`);
  assert.ok(Array.isArray(item.acTypes) && item.acTypes.length >= 1, `Missing acTypes on ${item.id}`);
  for (const t of item.acTypes) {
    assert.ok(validAcTypes.has(t), `Invalid acType ${t} on ${item.id}`);
  }
  assert.ok(validCats.has(item.category), `Invalid category: ${item.category}`);
  assert.ok(item.code && item.title && item.meaning && item.solution, `Incomplete fields on ${item.id}`);
  assert.ok(Array.isArray(item.checks) && item.checks.length >= 1, `Need >=1 check on ${item.id}`);
  assert.equal(item.verified, true, `Expected verified=true on ${item.id}`);
}
assert.ok(TROUBLESHOOT_FLOWS.length >= 4);

// 4. Verify Refrigerants PT & Superheat/Subcool & Pipe Charge
assert.equal(tempToPsi('R32', 0), 104);
assert.equal(tempToPsi('R410A', 25), 226);
assert.equal(psiToTemp('R32', 104), 0);
const op = calculateOperatingPressures({ gas: 'R32', ambientC: 35, mode: 'cool' });
assert.ok(op.lpMid > 100 && op.hpMid > 350);

const shOk = calculateSuperheatSubcool({ gas: 'R32', suctionPsi: 124, suctionTempC: 11, liquidPsi: 348, liquidTempC: 35 });
assert.equal(shOk.superheat, 6);
assert.equal(shOk.shStatus, 'ok');
assert.equal(shOk.subcooling, 5);
assert.equal(shOk.scStatus, 'ok');

const charge = calculatePipeCharge({ gas: 'R32', totalMeters: 15, baseMeters: 5, liquidPipe: '1/4' });
assert.equal(charge.extraMeters, 10);
assert.equal(charge.totalGramsToAdd, 120);

// 5. Verify Smart NTC Sensor checker
const ntc25 = calculateNtcSensor({ nominalK: 10, measuredKOhm: 10, ambientC: 25 });
assert.equal(ntc25.expectedKOhm, 10);
assert.equal(ntc25.status, 'ok');
const ntcShort = calculateNtcSensor({ nominalK: 10, measuredKOhm: 0.01, ambientC: 25 });
assert.equal(ntcShort.status, 'error');
const ntcOpen = calculateNtcSensor({ nominalK: 10, measuredKOhm: 500, ambientC: 25 });
assert.equal(ntcOpen.status, 'error');

// 6. Verify BTU & Multi-Split calculators
const btu1 = calculateBTU({ areaSqm: 20 });
assert.equal(btu1.totalBtu, 12000);
const btu2 = calculateBTU({ areaSqm: 20, sunExposure: true, topFloor: true, computersCount: 2 });
assert.equal(btu2.totalBtu, 17200);
const multiOk = calculateMultiSplit({ outdoorTons: 5, indoorUnitsBtu: [12000, 12000, 18000, 24000] });
assert.equal(multiOk.ratioPercent, 110);

// 7. Verify Electrical, Voltage Drop, and 50Hz Capacitor checker
const elec1 = calculateElectrical({ watts: 2300, phase: '1', powerFactor: 1 });
assert.equal(elec1.amps, 10);
assert.equal(elec1.breaker, 16);

const vdFail = calculateVoltageDrop({ amps: 16, lengthMeters: 45, wireMm2: 1.5, phase: '1' });
assert.ok(vdFail.dropPercent > 3.0);
assert.equal(vdFail.status, 'error');
assert.ok(vdFail.recommendedMm2 >= 4);

const capOk = calculateCapacitor({ ratedUf: 35, measuredUf: 34.2 });
assert.equal(capOk.status, 'ok');
const capLive = calculateCapacitor({ ratedUf: 35, loadAmps: 2.8, capVolts: 285 });
assert.ok(capLive.actualUf > 31 && capLive.actualUf < 31.5); // 2.8 * 3183.1 / 285 = 31.27

// 8. Regression tests: Security / Backup Validator / PNG Magic / XSS & NaN/Infinity edge cases
assert.equal(isValidPngDataUrl('javascript:alert(1)'), false);
assert.equal(isValidPngDataUrl('data:image/svg+xml;base64,PHN2Zz4='), false);
assert.equal(isValidPngDataUrl('data:image/png;base64,AAAA'), false); // invalid PNG magic bytes
assert.equal(isValidPngDataUrl('data:image/png;base64,iVBORw0KGgo='), true);
assert.ok(!sanitizeSafeId('"><script>alert(1)</script>').includes('<'));
assert.ok(!sanitizeSafeId('"><script>alert(1)</script>').includes('"'));

const badBackup = validateBackupPayload({ foo: 'bar' }, ['tadiran']);
assert.equal(badBackup.ok, false);

const maliciousBackup = validateBackupPayload(
  {
    tech: { name: 'Eli', phone: '050-1234567' },
    notes: { 'valid-id': 'ok', '"><img src=x>': 'evil' },
    customCodes: [{ id: 'x" onclick="alert(1)', brand: 'tadiran', code: 'E99', title: 'Test', solution: 'Fix', severity: 'critical" onload="x' }],
    history: [{ id: 'j"1', clientName: 'Test', signatureUrl: 'javascript:alert(1)' }]
  },
  ['tadiran']
);
assert.equal(maliciousBackup.ok, true);
assert.equal(Object.keys(maliciousBackup.data.notes).length, 1);
assert.equal(maliciousBackup.data.history[0].signatureUrl, '');
assert.equal(maliciousBackup.data.customCodes[0].severity, 'warning');
assert.ok(/^[a-zA-Z0-9_-]+$/.test(maliciousBackup.data.customCodes[0].id));
assert.ok(/^[a-zA-Z0-9_-]+$/.test(maliciousBackup.data.history[0].id));

// NaN / Infinity explicit error handling (never fake valid 0% or clamped edge)
assert.equal(tempToPsi('R32', Number.NaN), null);
assert.equal(psiToTemp('R32', Number.POSITIVE_INFINITY), null);
const vdInvalid = calculateVoltageDrop({ amps: Number.NaN, lengthMeters: 20, wireMm2: 2.5 });
assert.equal(vdInvalid.invalid, true);
assert.equal(vdInvalid.status, 'error');
assert.equal(vdInvalid.dropPercent, null);

assert.ok(BRAND_SENSORS.length >= 20, `Expected >=20 brand sensor profiles, got ${BRAND_SENSORS.length}`);
const validVerif = new Set(['verified', 'partially_verified', 'unverified']);
const validBasis = new Set(['exact_model', 'official_serial_prefix', 'family_estimate', 'field_reference']);
const genericModelPattern = /^(family\s+inverter|inverter|on\/?off|multi|generic|כללי|סדרה\s+כללית)$/i;

// Explicit official domain allowlist mapped to authority & permitted brands/OEMs
const OFFICIAL_AUTHORITIES = {
  daikin: {
    authorityPattern: /daikin/i,
    domains: ['daikin.com', 'daikin.eu', 'daikinac.com', 'daikincomfort.com'],
    brands: ['daikin'],
    oems: ['daikin']
  },
  mitsubishi: {
    authorityPattern: /mitsubishi/i,
    domains: ['mitsubishielectric.com', 'mitsubishitechinfo.ca', 'mylinkdrive.com', 'mitsubishicomfort.com'],
    brands: ['mitsubishi'],
    oems: ['mitsubishi']
  },
  gree: {
    authorityPattern: /gree/i,
    domains: ['gree.com', 'greecomfort.com', 'gree.com.cn'],
    brands: ['gree', 'tadiran', 'electra'],
    oems: ['gree']
  },
  midea: {
    authorityPattern: /midea/i,
    domains: ['midea.com', 'mideacomfort.us', 'midea-group.com'],
    brands: ['midea', 'electra', 'family', 'tadiran'],
    oems: ['midea']
  },
  lg: {
    authorityPattern: /\blg\b/i,
    domains: ['lg.com', 'lghvac.com'],
    brands: ['lg'],
    oems: ['lg']
  },
  samsung: {
    authorityPattern: /samsung/i,
    domains: ['samsung.com', 'samsunghvac.com'],
    brands: ['samsung'],
    oems: ['samsung']
  },
  fujitsu: {
    authorityPattern: /fujitsu/i,
    domains: ['fujitsu-general.com', 'fujitsugeneral.com'],
    brands: ['fujitsu'],
    oems: ['fujitsu']
  },
  haier: {
    authorityPattern: /haier/i,
    domains: ['haier.com', 'haierhvac.eu'],
    brands: ['haier', 'tadiran', 'family'],
    oems: ['haier']
  },
  toshiba: {
    authorityPattern: /toshiba/i,
    domains: ['toshiba-aircon.co.uk', 'toshiba-carrier.co.jp'],
    brands: ['toshiba'],
    oems: ['toshiba']
  },
  hitachi: {
    authorityPattern: /hitachi/i,
    domains: ['hitachiaircon.com', 'jci-hitachi.com'],
    brands: ['hitachi'],
    oems: ['hitachi']
  },
  electra: {
    authorityPattern: /electra|usp\s+by\s+electra/i,
    domains: ['electra-air.co.il', 'electra.co.il'],
    brands: ['electra'],
    oems: ['electra', 'aux', 'midea', 'gree', 'hisense', 'shenzhen']
  },
  tadiran: {
    authorityPattern: /tadiran/i,
    domains: ['tadiran-group.co.il', 'tadiran.co.il'],
    brands: ['tadiran'],
    oems: ['tadiran', 'gree', 'haier', 'midea']
  }
};

function isAllowedHostname(hostname, allowedDomains) {
  const host = String(hostname || '').toLowerCase().replace(/\.$/, '');
  if (!host) return false;
  return allowedDomains.some((domain) => host === domain || host.endsWith(`.${domain}`));
}

function validateOfficialSource(profile) {
  let parsedUrl;
  try {
    parsedUrl = new URL(profile.source.url.trim());
  } catch {
    throw new assert.AssertionError({ message: `Verified profile ${profile.id} has invalid source.url` });
  }
  assert.equal(parsedUrl.protocol, 'https:', `Verified profile ${profile.id} must use https:// URL`);

  const matchedEntry = Object.values(OFFICIAL_AUTHORITIES).find((entry) =>
    entry.authorityPattern.test(profile.source.authority)
  );
  assert.ok(matchedEntry, `Verified profile ${profile.id} has unrecognized official authority: ${profile.source.authority}`);
  assert.ok(
    isAllowedHostname(parsedUrl.hostname, matchedEntry.domains),
    `Verified profile ${profile.id} hostname '${parsedUrl.hostname}' is not an official domain for ${profile.source.authority}`
  );

  const brandLower = String(profile.brand).toLowerCase();
  const oemLower = String(profile.oem).toLowerCase();
  const brandOrOemMatches =
    matchedEntry.brands.includes(brandLower) ||
    matchedEntry.oems.some((oemKey) => oemLower.includes(oemKey));
  assert.ok(
    brandOrOemMatches,
    `Verified profile ${profile.id} authority '${profile.source.authority}' does not match profile brand '${profile.brand}' / oem '${profile.oem}'`
  );

  assert.equal(
    profile.source.contentVerified,
    true,
    `Verified profile ${profile.id} must have source.contentVerified === true confirming document/page supports the model and sensors`
  );
}

function validateSensorProfile(profile) {
  assert.ok(profile && typeof profile === 'object', 'Sensor profile must be an object');
  assert.ok(profile.id && profile.brand && profile.oem && profile.unitType, `Incomplete sensor profile ${profile.id}`);
  assert.notEqual(profile.brand, 'other', `Sensor profile ${profile.id} must not use catch-all brand 'other'`);
  assert.ok(validVerif.has(profile.verificationLevel), `Invalid verificationLevel on ${profile.id}`);
  assert.ok(validBasis.has(profile.verificationBasis), `Invalid verificationBasis on ${profile.id}`);
  assert.ok(
    profile.source && typeof profile.source === 'object' && !Array.isArray(profile.source),
    `Structured source object required on ${profile.id}`
  );
  assert.ok(typeof profile.source.authority === 'string' && profile.source.authority.trim().length >= 2, `Missing source.authority on ${profile.id}`);
  assert.ok(typeof profile.source.title === 'string' && profile.source.title.trim().length >= 3, `Missing source.title on ${profile.id}`);
  assert.ok(typeof profile.source.url === 'string', `source.url must be a string on ${profile.id}`);
  assert.ok(typeof profile.source.page === 'string', `source.page must be a string on ${profile.id}`);
  assert.ok(typeof profile.source.accessedAt === 'string' && /^\d{4}-\d{2}-\d{2}$/.test(profile.source.accessedAt), `Invalid source.accessedAt on ${profile.id}`);

  if (profile.verificationLevel === 'verified') {
    assert.ok(
      profile.verificationBasis === 'exact_model' || profile.verificationBasis === 'official_serial_prefix',
      `Verified profile ${profile.id} must have verificationBasis 'exact_model' or 'official_serial_prefix'`
    );
    assert.ok(
      typeof profile.modelNumber === 'string' && profile.modelNumber.trim().length >= 3 && !genericModelPattern.test(profile.modelNumber.trim()),
      `Verified profile ${profile.id} must specify an exact modelNumber or serial prefix (not generic)`
    );
    assert.ok(
      profile.source.page.trim().length >= 1,
      `Verified profile ${profile.id} must specify source.page`
    );
    validateOfficialSource(profile);
  }

  assert.ok(Array.isArray(profile.sensors) && profile.sensors.length >= 1, `Need >=1 sensor on ${profile.id}`);
  for (const s of profile.sensors) {
    assert.ok(s.role && s.connector && s.kOhm > 0, `Incomplete sensor entry on ${profile.id}`);
    assert.equal(s.refTempC, 25, `Sensor refTempC must be 25°C on ${profile.id}`);
    assert.ok(
      (typeof s.beta === 'number' && s.beta > 2000) || (Array.isArray(s.rtTable) && s.rtTable.length >= 2),
      `Sensor on ${profile.id} must define beta > 2000 or rtTable with >=2 points`
    );
    assert.ok(validVerif.has(s.verification), `Invalid sensor verification on ${profile.id}`);
  }
}

const seenSensorIds = new Set();
const verifCounts = { verified: 0, partially_verified: 0, unverified: 0 };
const basisCounts = { exact_model: 0, official_serial_prefix: 0, field_reference: 0, family_estimate: 0 };
for (const profile of BRAND_SENSORS) {
  assert.ok(!seenSensorIds.has(profile.id), `Duplicate sensor profile id: ${profile.id}`);
  seenSensorIds.add(profile.id);
  validateSensorProfile(profile);
  verifCounts[profile.verificationLevel] += 1;
  basisCounts[profile.verificationBasis] += 1;
}

// Focused negative & positive tests for validateSensorProfile (only source/verification varies)
const baseValidSensor = [{ role: 'חיישן אוויר', connector: '2-pin', kOhm: 20, refTempC: 25, beta: 3950, verification: 'verified' }];
const makeDaikinFixture = (sourceOverride, overrides = {}) => ({
  id: 'fixture-daikin-ftxm35r',
  brand: 'daikin',
  oem: 'Daikin',
  unitType: 'Inverter',
  modelNumber: 'FTXM35R',
  verificationLevel: 'verified',
  verificationBasis: 'exact_model',
  source: {
    authority: 'Daikin Europe',
    title: 'FTXM-R Service Manual',
    url: 'https://www.daikin.eu/content/dam/document-library/service-manuals/ftxm-r.pdf',
    page: 'p.42',
    accessedAt: '2026-12-11',
    contentVerified: true,
    ...sourceOverride
  },
  sensors: baseValidSensor,
  ...overrides
});

// Negative 1: example.com rejected
assert.throws(() => validateSensorProfile(makeDaikinFixture({ url: 'https://example.com/manual.pdf' })), /not an official domain/i);
// Negative 2: spoofed subdomain daikin.com.evil.test rejected
assert.throws(() => validateSensorProfile(makeDaikinFixture({ url: 'https://daikin.com.evil.test/manual.pdf' })), /not an official domain/i);
// Negative 3: lookalike fake-daikin.com rejected
assert.throws(() => validateSensorProfile(makeDaikinFixture({ url: 'https://fake-daikin.com/manual.pdf' })), /not an official domain/i);
// Negative 4: HTTP instead of HTTPS rejected
assert.throws(() => validateSensorProfile(makeDaikinFixture({ url: 'http://www.daikin.eu/manual.pdf' })), /https:/i);
// Negative 5: cross-manufacturer authority mismatch (Daikin source on Mitsubishi profile) rejected
assert.throws(() => validateSensorProfile(makeDaikinFixture({}, { brand: 'mitsubishi', oem: 'Mitsubishi Electric' })), /does not match profile brand/i);
// Negative 6: official authority with missing URL or missing page rejected as verified
assert.throws(() => validateSensorProfile(makeDaikinFixture({ url: '' })), /invalid source\.url/i);
assert.throws(() => validateSensorProfile(makeDaikinFixture({ page: '' })), /source\.page/i);
// Negative 7: official URL/page present, but document/page does not support model/sensor (contentVerified: false) rejected as verified, accepted as partially_verified
assert.throws(() => validateSensorProfile(makeDaikinFixture({ contentVerified: false })), /contentVerified/i);
assert.doesNotThrow(() => validateSensorProfile(makeDaikinFixture({ contentVerified: false }, { verificationLevel: 'partially_verified' })));
// Negative 8: generic model / string source / field_reference basis rejected as verified
assert.throws(() => validateSensorProfile(makeDaikinFixture({}, { modelNumber: 'Family Inverter' })), /exact modelNumber/i);
assert.throws(() => validateSensorProfile({ ...makeDaikinFixture({}), source: 'Service Manuals' }), /Structured source object/i);
assert.throws(() => validateSensorProfile(makeDaikinFixture({}, { verificationBasis: 'field_reference' })), /verificationBasis/i);

// Positive test: valid official HTTPS domain, matching authority/brand, exact model, page, and contentVerified: true
assert.doesNotThrow(() => validateSensorProfile(makeDaikinFixture({})));

// Verify ALL 15 temperature points (-10°C to 60°C) of R407C Bubble & Dew against Honeywell Genetron 407C (psig, ±1.5 psig)
const honeywellR407C = [
  [-10, 45, 33], [-5, 56, 42], [0, 68, 52], [5, 82, 64], [10, 98, 78],
  [15, 116, 95], [20, 136, 113], [25, 158, 133], [30, 182, 156], [35, 209, 181],
  [40, 239, 209], [45, 272, 240], [50, 308, 274], [55, 346, 311], [60, 387, 352]
];
for (const [tempC, expBubble, expDew] of honeywellR407C) {
  assert.ok(Math.abs(tempToPsi('R407C', tempC, true) - expBubble) <= 1.5, `R407C Bubble at ${tempC}°C mismatch`);
  assert.ok(Math.abs(tempToPsi('R407C', tempC, false) - expDew) <= 1.5, `R407C Dew at ${tempC}°C mismatch`);
}
const r407Dew = psiToTemp('R407C', 132, false);
const r407Bubble = psiToTemp('R407C', 132, true);
assert.ok(r407Dew > r407Bubble + 3, `Expected R407C Dew (${r407Dew}) > Bubble (${r407Bubble}) + 3°C`);

// Verify custom beta support in calculateNtcSensor
const ntcCustomBeta = calculateNtcSensor({ nominalK: 50, measuredKOhm: 50, ambientC: 25, beta: 4050 });
assert.equal(ntcCustomBeta.status, 'ok');
assert.equal(ntcCustomBeta.expectedKOhm, 50);

// Verify exact-model NTC profiles use their R-T tables (not generic Beta approximation)
const greeModel = BRAND_SENSORS.find((p) => p.id === 'model-gree-gwh12afc');
assert.equal(greeModel.verificationLevel, 'partially_verified');
const greeAmbient = calculateNtcSensor({
  nominalK: greeModel.sensors[0].kOhm,
  measuredKOhm: 49.0,
  ambientC: 0,
  rtTable: greeModel.sensors[0].rtTable
});
assert.equal(greeAmbient.expectedKOhm, 49.0);

const mszAp = BRAND_SENSORS.find((p) => p.id === 'model-mitsubishi-msz-ap35vg');
assert.equal(mszAp.verificationLevel, 'partially_verified');
assert.equal(mszAp.sensors[0].kOhm, 5.4);

console.log(
  `STRUCTURAL & SOURCE-GUARD CHECKS PASSED: ${ERROR_CODES.length} error-code entries, ${BRAND_CATALOG.length} brands, ${BRAND_SENSORS.length} NTC profiles ` +
  `[level: verified=${verifCounts.verified}, partially_verified=${verifCounts.partially_verified}, unverified=${verifCounts.unverified} | ` +
  `basis: exact_model=${basisCounts.exact_model}, official_serial_prefix=${basisCounts.official_serial_prefix}, field_reference=${basisCounts.field_reference}, family_estimate=${basisCounts.family_estimate}], ` +
  `11 negative + 1 positive official-source guard tests, R407C Honeywell PT (15 points), Security/XSS, and PWA assets OK.`
);
