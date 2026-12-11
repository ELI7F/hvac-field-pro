import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { AC_TYPES, BRAND_CATALOG, CATEGORIES, ERROR_CODES, TROUBLESHOOT_FLOWS } from './data/error-codes.js';
import { BRAND_LOGOS } from './data/brand-logos.js';
import { BRAND_SENSORS } from './data/sensors.js';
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

assert.ok(BRAND_SENSORS.length >= 12, `Expected >=12 brand sensor profiles, got ${BRAND_SENSORS.length}`);
console.log(`ALL CHECKS PASSED: ${ERROR_CODES.length} verified error codes across ${BRAND_CATALOG.length} brands (with SVG logos), ${BRAND_SENSORS.length} brand sensor tables, Refrigerants/NTC, VoltageDrop/50Hz Capacitor, and PWA assets OK.`);
