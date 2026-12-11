import { AC_TYPES, BRAND_CATALOG, ERROR_CODES, TROUBLESHOOT_FLOWS } from './data/error-codes.js';
import { BRAND_LOGOS } from './data/brand-logos.js';
import { BRAND_SENSORS } from './data/sensors.js';
import { validateBackupPayload, sanitizeSafeId, isValidPngDataUrl } from './data/backup-validator.js';
import {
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

// ================= STATE =================
const STORAGE_KEYS = {
  NOTES: 'hvac_pro_code_notes_v1',
  TECH: 'hvac_pro_tech_profile_v1',
  HISTORY: 'hvac_pro_job_history_v1',
  CUSTOM_CODES: 'hvac_pro_custom_codes_v1',
  THEME: 'hvac_pro_theme_v1'
};

const initialValidated = validateBackupPayload(
  {
    tech: loadJSON(STORAGE_KEYS.TECH, { name: '', phone: '' }),
    notes: loadJSON(STORAGE_KEYS.NOTES, {}),
    history: loadJSON(STORAGE_KEYS.HISTORY, []),
    customCodes: loadJSON(STORAGE_KEYS.CUSTOM_CODES, [])
  },
  BRAND_CATALOG.map((b) => b.id)
);

const state = {
  activeBrand: 'tadiran',
  activeOem: 'gree',
  activeAcType: 'wall-inverter',
  searchQuery: '',
  gas: 'R32',
  gasMode: 'cool',
  ntcNominal: 10,
  ntcBeta: null,
  ntcRtTable: null,
  ntcProfileLabel: '',
  ntcVerification: 'verified',
  elecPhase: '1',
  capMode: 'direct',
  multiIndoorUnits: [9000, 12000, 18000],
  notes: initialValidated.ok ? initialValidated.data.notes : {},
  history: initialValidated.ok ? initialValidated.data.history : [],
  customCodes: initialValidated.ok ? initialValidated.data.customCodes : [],
  theme: localStorage.getItem(STORAGE_KEYS.THEME) || 'dark',
  hasSigned: false
};

function loadJSON(key, fallback) {
  try {
    const raw = localStorage.getItem(key);
    return raw ? JSON.parse(raw) : fallback;
  } catch {
    return fallback;
  }
}

function saveJSON(key, value) {
  try {
    localStorage.setItem(key, JSON.stringify(value));
  } catch {
    // ignore quota errors
  }
}

function escapeHTML(str = '') {
  return String(str)
    .replaceAll('&', '&amp;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;')
    .replaceAll('"', '&quot;')
    .replaceAll("'", '&#39;');
}

function getAllCodes() {
  return [...state.customCodes, ...ERROR_CODES];
}

function getAcTypeLabel(id) {
  const found = AC_TYPES.find((t) => t.id === id);
  return found ? found.name : id;
}

function hapticTap() {
  if (navigator.vibrate) navigator.vibrate(8);
}

function showToast(msg) {
  const el = document.getElementById('toast');
  el.textContent = msg;
  el.classList.remove('hidden');
  clearTimeout(showToast._t);
  showToast._t = setTimeout(() => el.classList.add('hidden'), 2600);
}

// ================= THEME & PWA =================
function applyTheme(theme) {
  state.theme = theme;
  document.documentElement.setAttribute('data-theme', theme);
  localStorage.setItem(STORAGE_KEYS.THEME, theme);
  const btn = document.getElementById('themeToggleBtn');
  const meta = document.getElementById('themeMeta');
  if (btn) {
    btn.innerHTML =
      theme === 'dark'
        ? '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M4.93 4.93l1.41 1.41M17.66 17.66l1.41 1.41M2 12h2M20 12h2M6.34 17.66l-1.41 1.41M19.07 4.93l-1.41 1.41"/></svg>'
        : '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z"/></svg>';
  }
  if (meta) meta.setAttribute('content', theme === 'dark' ? '#0b1120' : '#f1f5f9');
}

function initPWA() {
  applyTheme(state.theme);
  document.getElementById('themeToggleBtn').addEventListener('click', () => {
    hapticTap();
    applyTheme(state.theme === 'dark' ? 'light' : 'dark');
  });

  const badge = document.getElementById('offlineBadge');
  const updateOnline = () => {
    if (navigator.onLine) {
      badge.textContent = '● מחובר';
      badge.className = 'status-pill status-online';
    } else {
      badge.textContent = '● אופליין';
      badge.className = 'status-pill status-offline';
    }
  };
  window.addEventListener('online', updateOnline);
  window.addEventListener('offline', updateOnline);
  updateOnline();

  if ('serviceWorker' in navigator) {
    navigator.serviceWorker.register('./sw.js').catch(() => {});
  }

  let deferredPrompt = null;
  const installBtn = document.getElementById('installBtn');
  window.addEventListener('beforeinstallprompt', (e) => {
    e.preventDefault();
    deferredPrompt = e;
    installBtn.classList.remove('hidden');
  });

  installBtn.addEventListener('click', async () => {
    if (!deferredPrompt) return;
    deferredPrompt.prompt();
    await deferredPrompt.userChoice;
    deferredPrompt = null;
    installBtn.classList.add('hidden');
  });
}

// ================= NAVIGATION =================
function initTabs() {
  const navBtns = document.querySelectorAll('.nav-btn');
  const panels = document.querySelectorAll('.tab-panel');

  navBtns.forEach((btn) => {
    btn.addEventListener('click', () => {
      hapticTap();
      const targetId = btn.dataset.tab;
      navBtns.forEach((b) => {
        const isActive = b === btn;
        b.classList.toggle('active', isActive);
        b.setAttribute('aria-selected', String(isActive));
      });
      panels.forEach((p) => p.classList.toggle('active', p.id === targetId));
      window.scrollTo({ top: 0, behavior: 'instant' });
    });
  });
}

// ================= TAB 1: BRAND LOGOS + ERROR CODES =================
function getCurrentBrandObj() {
  return BRAND_CATALOG.find((b) => b.id === state.activeBrand) || null;
}

function getAvailableAcTypes(brandId, oemId) {
  const set = new Set();
  getAllCodes().forEach((item) => {
    if (brandId !== 'all' && item.brand !== brandId) return;
    if (oemId !== 'all' && item.oem !== oemId) return;
    item.acTypes.forEach((t) => set.add(t));
  });
  return AC_TYPES.filter((t) => t.id === 'all' || set.has(t.id));
}

function renderFilters() {
  const brandWrap = document.getElementById('brandFilters');
  const oemRow = document.getElementById('oemRow');
  const oemWrap = document.getElementById('oemFilters');
  const acTypeWrap = document.getElementById('acTypeFilters');
  const banner = document.getElementById('oemIdentifyBanner');

  const allCodes = getAllCodes();
  const brandOptions = [{ id: 'all', name: 'הכל' }, ...BRAND_CATALOG];

  brandWrap.innerHTML = brandOptions
    .map((b) => {
      const logo = BRAND_LOGOS[b.id] || BRAND_LOGOS.all;
      const count = b.id === 'all' ? allCodes.length : allCodes.filter((c) => c.brand === b.id).length;
      const active = state.activeBrand === b.id ? 'active' : '';
      return `
        <button type="button"
          class="brand-card-btn ${active}"
          data-brand="${b.id}"
          style="--brand-color:${logo.color}; --brand-bg:${logo.accentBg}; --brand-glow:${logo.glow || 'rgba(56,189,248,0.35)'}">
          <span class="brand-card-logo">${logo.svg}</span>
          <span class="brand-card-name">${escapeHTML(b.name)}</span>
          <span class="brand-card-count">${count} קודים</span>
        </button>`;
    })
    .join('');

  brandWrap.querySelectorAll('[data-brand]').forEach((btn) => {
    btn.addEventListener('click', () => {
      hapticTap();
      state.activeBrand = btn.dataset.brand;
      const brandObj = getCurrentBrandObj();
      if (!brandObj) {
        state.activeOem = 'all';
        state.activeAcType = 'all';
      } else {
        state.activeOem = brandObj.oems[0].id;
        const types = getAvailableAcTypes(state.activeBrand, state.activeOem);
        const firstSpecific = types.find((t) => t.id !== 'all');
        state.activeAcType = firstSpecific ? firstSpecific.id : 'all';
      }
      renderFilters();
      renderErrorCodes();
    });
  });

  const brandObj = getCurrentBrandObj();
  if (!brandObj) {
    oemRow.classList.add('hidden');
    banner.classList.add('hidden');
  } else {
    oemRow.classList.remove('hidden');
    const oemOptions =
      brandObj.oems.length > 1
        ? [...brandObj.oems, { id: 'all', name: 'כל היצרנים' }]
        : brandObj.oems;

    oemWrap.innerHTML = oemOptions
      .map(
        (o) =>
          `<button type="button" class="filter-chip oem-chip ${state.activeOem === o.id ? 'active' : ''}" data-oem="${o.id}">${escapeHTML(o.name)}</button>`
      )
      .join('');

    oemWrap.querySelectorAll('[data-oem]').forEach((btn) => {
      btn.addEventListener('click', () => {
        hapticTap();
        state.activeOem = btn.dataset.oem;
        const types = getAvailableAcTypes(state.activeBrand, state.activeOem);
        if (!types.some((t) => t.id === state.activeAcType)) {
          const firstSpecific = types.find((t) => t.id !== 'all');
          state.activeAcType = firstSpecific ? firstSpecific.id : 'all';
        }
        renderFilters();
        renderErrorCodes();
      });
    });

    const activeOemObj = brandObj.oems.find((o) => o.id === state.activeOem);
    if (activeOemObj) {
      banner.classList.remove('hidden');
      banner.innerHTML = `
        <div><strong>${escapeHTML(brandObj.name)} · יצרן מקור ${escapeHTML(activeOemObj.name)}</strong> (${escapeHTML(activeOemObj.models)})</div>
        <div>🔎 ${escapeHTML(activeOemObj.identifyTip)}</div>
      `;
    } else {
      banner.classList.add('hidden');
    }
  }

  const availableTypes = getAvailableAcTypes(state.activeBrand, state.activeOem);
  acTypeWrap.innerHTML = availableTypes
    .map(
      (t) =>
        `<button type="button" class="filter-chip type-chip ${state.activeAcType === t.id ? 'active' : ''}" data-actype="${t.id}">${escapeHTML(t.name)}</button>`
    )
    .join('');

  acTypeWrap.querySelectorAll('[data-actype]').forEach((btn) => {
    btn.addEventListener('click', () => {
      hapticTap();
      state.activeAcType = btn.dataset.actype;
      renderFilters();
      renderErrorCodes();
    });
  });
}

function renderTroubleshootFlows() {
  const list = document.getElementById('troubleshootList');
  list.innerHTML = TROUBLESHOOT_FLOWS.map(
    (flow) => `
    <details class="flow-item">
      <summary>${escapeHTML(flow.title)}</summary>
      <ol>${flow.steps.map((s) => `<li>${escapeHTML(s)}</li>`).join('')}</ol>
    </details>
  `
  ).join('');
}

function renderErrorCodes() {
  const q = state.searchQuery.trim().toLowerCase();
  const allCodes = getAllCodes();
  const filtered = allCodes.filter((item) => {
    if (state.activeBrand !== 'all' && item.brand !== state.activeBrand) return false;
    if (state.activeOem !== 'all' && item.oem !== state.activeOem && !item.isCustom) return false;
    if (state.activeAcType !== 'all' && !item.acTypes.includes(state.activeAcType)) return false;
    if (!q) return true;
    const haystack = [
      item.code,
      item.brandHe,
      item.brand,
      item.oemName,
      item.title,
      item.meaning,
      item.category,
      item.solution,
      item.quickTip,
      ...item.checks
    ]
      .join(' ')
      .toLowerCase();
    return haystack.includes(q);
  });

  document.getElementById('errorCount').textContent = `מציג ${filtered.length} מתוך ${allCodes.length} קודי תקלה`;

  const container = document.getElementById('errorList');
  if (!filtered.length) {
    container.innerHTML = `
      <div class="empty-state">
        לא נמצאו קודי תקלה תואמים לבחירה.<br/>
        נסה לבחור <strong>"הכל"</strong> בשורת המותגים או לשנות את סוג המזגן.
      </div>`;
    return;
  }

  container.innerHTML = filtered
    .map((item) => {
      const personalNote = state.notes[item.id] || '';
      const safeId = sanitizeSafeId(item.id, 'code');
      const safeSeverity = item.severity === 'critical' ? 'critical' : 'warning';
      const typeBadges = item.acTypes.map(getAcTypeLabel).join(' / ');
      const logo = BRAND_LOGOS[item.brand] || BRAND_LOGOS.all;
      return `
      <article class="error-card severity-${safeSeverity}">
        <div class="error-top">
          <div class="error-code-group">
            <div class="code-badge">${escapeHTML(item.code)}</div>
            <div style="flex:1">
              <div style="display:flex;align-items:center;gap:6px">
                <span class="card-brand-mini">${logo.svg}</span>
                <h3 class="error-title">${escapeHTML(item.title)}</h3>
              </div>
              <div class="error-sub">
                <span class="tag tag-brand">${escapeHTML(item.brandHe)} · ${escapeHTML(item.oemName)}</span>
                <span class="tag">${escapeHTML(typeBadges)}</span>
                ${item.isCustom ? '<span class="tag tag-custom">★ קוד אישי</span>' : '<span class="tag tag-verified">✓ מאומת</span>'}
              </div>
            </div>
          </div>
        </div>

        <p class="error-meaning">${escapeHTML(item.meaning)}</p>

        <div class="checks-block">
          <h4>🔧 שלבי בדיקה בשטח:</h4>
          <ol class="checks-list">${item.checks.map((c) => `<li>${escapeHTML(c)}</li>`).join('')}</ol>
        </div>

        <div class="solution-box">
          <h4>✅ פתרון מאומת:</h4>
          <div>${escapeHTML(item.solution)}</div>
        </div>

        ${item.quickTip ? `<div class="tip-box">💡 <strong>טיפ שטח:</strong> ${escapeHTML(item.quickTip)}</div>` : ''}
        ${personalNote ? `<div class="saved-note">📝 <strong>הערה אישית:</strong> ${escapeHTML(personalNote)}</div>` : ''}

        <div class="card-footer-actions">
          <button type="button" class="btn-ghost-sm" data-use-in-report="${escapeHTML(`${item.brandHe} ${item.code}`)}">
            📋 העבר לדוח
          </button>
          <div style="display:flex;gap:6px">
            ${item.isCustom ? `<button type="button" class="btn-ghost-sm" data-del-custom="${safeId}">🗑️ מחק</button>` : ''}
            <button type="button" class="btn-ghost-sm" data-toggle-note="${safeId}">
              ${personalNote ? '✏️ הערה' : '📝 הוסף הערה'}
            </button>
          </div>
        </div>

        <div class="note-input-wrap hidden" id="note-box-${safeId}">
          <input type="text" id="note-input-${safeId}" value="${escapeHTML(personalNote)}" placeholder="שמור טיפ אישי / מק&quot;ט חלק..." />
          <button type="button" class="btn-chip" data-save-note="${safeId}">שמור</button>
        </div>
      </article>`;
    })
    .join('');

  container.querySelectorAll('[data-toggle-note]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const id = btn.dataset.toggleNote;
      const box = document.getElementById(`note-box-${id}`);
      box.classList.toggle('hidden');
      if (!box.classList.contains('hidden')) document.getElementById(`note-input-${id}`).focus();
    });
  });

  container.querySelectorAll('[data-save-note]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const id = btn.dataset.saveNote;
      const val = document.getElementById(`note-input-${id}`).value.trim();
      if (val) state.notes[id] = val;
      else delete state.notes[id];
      saveJSON(STORAGE_KEYS.NOTES, state.notes);
      renderErrorCodes();
      showToast('הערת השטח נשמרה');
    });
  });

  container.querySelectorAll('[data-del-custom]').forEach((btn) => {
    btn.addEventListener('click', () => {
      state.customCodes = state.customCodes.filter((c) => c.id !== btn.dataset.delCustom);
      saveJSON(STORAGE_KEYS.CUSTOM_CODES, state.customCodes);
      renderFilters();
      renderErrorCodes();
      showToast('הקוד האישי נמחק');
    });
  });

  container.querySelectorAll('[data-use-in-report]').forEach((btn) => {
    btn.addEventListener('click', () => {
      document.getElementById('repErrorCode').value = btn.dataset.useInReport;
      document.getElementById('nav-report').click();
      showToast(`קוד ${btn.dataset.useInReport} הועבר לדוח`);
    });
  });
}

function initErrorTab() {
  const searchInput = document.getElementById('errorSearch');
  const clearBtn = document.getElementById('clearSearchBtn');
  const flowPanel = document.getElementById('troubleshootPanel');

  searchInput.addEventListener('input', () => {
    state.searchQuery = searchInput.value;
    clearBtn.classList.toggle('hidden', !state.searchQuery);
    renderErrorCodes();
  });

  clearBtn.addEventListener('click', () => {
    searchInput.value = '';
    state.searchQuery = '';
    clearBtn.classList.add('hidden');
    renderErrorCodes();
    searchInput.focus();
  });

  document.getElementById('toggleFlowBtn').addEventListener('click', () => {
    flowPanel.classList.toggle('hidden');
  });
  document.getElementById('closeFlowBtn').addEventListener('click', () => {
    flowPanel.classList.add('hidden');
  });

  // Custom Code Modal
  const custBrandSel = document.getElementById('custBrand');
  custBrandSel.innerHTML = BRAND_CATALOG.map(
    (b) => `<option value="${b.id}">${escapeHTML(b.name)}</option>`
  ).join('');

  const customModal = document.getElementById('customCodeModal');
  document.getElementById('openCustomCodeBtn').addEventListener('click', () => {
    if (state.activeBrand !== 'all') custBrandSel.value = state.activeBrand;
    customModal.classList.remove('hidden');
  });
  document.getElementById('closeCustomModalBtn').addEventListener('click', () => {
    customModal.classList.add('hidden');
  });

  document.getElementById('customCodeForm').addEventListener('submit', (e) => {
    e.preventDefault();
    const brandId = custBrandSel.value;
    const brandObj = BRAND_CATALOG.find((b) => b.id === brandId) || BRAND_CATALOG[0];
    const checksRaw = document.getElementById('custChecks').value.trim();
    const checks = checksRaw
      ? checksRaw.split('\n').map((s) => s.trim()).filter(Boolean)
      : ['בדוק חיבורים ומתח הזנה', 'אמת מול מפרט היצרן'];

    const newItem = {
      id: `custom-${Date.now()}`,
      brand: brandObj.id,
      brandHe: brandObj.name,
      oem: brandObj.oems[0].id,
      oemName: 'קוד שטח אישי',
      acTypes: ['wall-inverter', 'mini-central'],
      code: document.getElementById('custCode').value.trim().toUpperCase(),
      title: document.getElementById('custTitle').value.trim(),
      severity: 'warning',
      category: 'חיישנים',
      meaning: 'קוד שהוזן ידנית על ידי הטכנאי.',
      checks,
      solution: document.getElementById('custSolution').value.trim(),
      quickTip: 'נשמר מקומית במכשיר שלך.',
      verified: true,
      isCustom: true
    };

    state.customCodes.unshift(newItem);
    saveJSON(STORAGE_KEYS.CUSTOM_CODES, state.customCodes);
    state.activeBrand = brandObj.id;
    state.activeOem = 'all';
    state.activeAcType = 'all';
    customModal.classList.add('hidden');
    e.target.reset();
    renderFilters();
    renderErrorCodes();
    showToast(`קוד ${newItem.code} נוסף למאגר!`);
  });

  renderFilters();
  renderTroubleshootFlows();
  renderErrorCodes();
}

// ================= TAB 2: GAS, PRESSURES & NTC =================
function buildGaugeSvg(value, maxVal, color) {
  const pct = Math.max(0.05, Math.min(1, value / maxVal));
  const arcLen = 220;
  const dashOffset = Math.round(arcLen * (1 - pct));
  return `
    <svg class="gauge-svg" viewBox="0 0 180 105">
      <path d="M 20 92 A 70 70 0 0 1 160 92" fill="none" stroke="rgba(148,163,184,0.22)" stroke-width="14" stroke-linecap="round"/>
      <path d="M 20 92 A 70 70 0 0 1 160 92" fill="none" stroke="${color}" stroke-width="14" stroke-linecap="round"
        stroke-dasharray="${arcLen}" stroke-dashoffset="${dashOffset}"/>
    </svg>`;
}

function updateGasTab() {
  const ambientC = Number(document.getElementById('gasAmbientRange').value);
  document.getElementById('gasAmbientLabel').textContent = `${ambientC}°C`;

  const res = calculateOperatingPressures({
    gas: state.gas,
    ambientC,
    mode: state.gasMode
  });

  document.getElementById('gasClassBadge').textContent = `${res.gas} · ${res.meta.safetyClass}`;
  document.getElementById('gasClassBadge').style.borderColor = res.meta.color;

  document.getElementById('manifoldGauges').innerHTML = `
    <div class="gauge-card lp">
      <div class="gauge-title">שעון כחול — לחץ נמוך (LP / יניקה)</div>
      ${buildGaugeSvg(res.lpMid, 250, '#38bdf8')}
      <div class="gauge-readout" dir="ltr" style="color:#38bdf8">${res.lpMin}–${res.lpMax} PSI</div>
      <div class="gauge-sub">ממוצע: <span dir="ltr">${res.lpBarMid} Bar</span> · רוויה: <span dir="ltr">${res.lpSatRange}</span></div>
    </div>
    <div class="gauge-card hp">
      <div class="gauge-title">שעון אדום — לחץ גבוה (HP / דחיסה)</div>
      ${buildGaugeSvg(res.hpMid, 600, '#f43f5e')}
      <div class="gauge-readout" dir="ltr" style="color:#fb7185">${res.hpMin}–${res.hpMax} PSI</div>
      <div class="gauge-sub">ממוצע: <span dir="ltr">${res.hpBarMid} Bar</span> · רוויה: <span dir="ltr">${res.hpSatRange}</span></div>
    </div>
  `;

  document.getElementById('gasMetaNote').innerHTML = `
    <strong>לחץ סטטי במנוחה (ב-${ambientC}°C):</strong> <span dir="ltr">${res.staticPsi} PSI</span> ·
    <strong>שמן מדחס:</strong> ${escapeHTML(res.meta.oil)}<br/>
    💡 ${escapeHTML(res.meta.chargeRule)}
  `;

  updateSuperheat();
  updatePipeCharge();
}

function updateSuperheat() {
  const res = calculateSuperheatSubcool({
    gas: state.gas,
    suctionPsi: document.getElementById('shSuctionPsi').value,
    suctionTempC: document.getElementById('shSuctionTemp').value,
    liquidPsi: document.getElementById('scLiquidPsi').value,
    liquidTempC: document.getElementById('scLiquidTemp').value
  });

  document.getElementById('shResult').innerHTML = `
    <div class="kpi-row">
      <div class="kpi">
        <span class="kpi-label">טמפ' רוויה יניקה</span>
        <span class="kpi-value" dir="ltr">${res.evapSatC}°C</span>
      </div>
      <div class="kpi">
        <span class="kpi-label">Superheat</span>
        <span class="kpi-value ${res.shStatus === 'ok' ? 'green' : res.shStatus === 'warning' ? 'amber' : 'red'}" dir="ltr">${res.superheat}°C</span>
      </div>
      <div class="kpi">
        <span class="kpi-label">טמפ' רוויה דחיסה</span>
        <span class="kpi-value" dir="ltr">${res.condSatC}°C</span>
      </div>
      <div class="kpi">
        <span class="kpi-label">Subcooling</span>
        <span class="kpi-value ${res.scStatus === 'ok' ? 'green' : res.scStatus === 'warning' ? 'amber' : 'red'}" dir="ltr">${res.subcooling}°C</span>
      </div>
    </div>
    <div class="status-banner ${res.shStatus}">${escapeHTML(res.shText)}</div>
    <div class="status-banner ${res.scStatus}">${escapeHTML(res.scText)}</div>
  `;
}

function updatePipeCharge() {
  const res = calculatePipeCharge({
    gas: state.gas,
    totalMeters: document.getElementById('pipeTotalMeters').value,
    baseMeters: document.getElementById('pipeBaseMeters').value,
    liquidPipe: document.getElementById('pipeLiquidSize').value
  });

  document.getElementById('pipeChargeResult').innerHTML = `
    <div class="kpi-row">
      <div class="kpi">
        <span class="kpi-label">מטרים עודפים</span>
        <span class="kpi-value" dir="ltr">${res.extraMeters} m</span>
      </div>
      <div class="kpi">
        <span class="kpi-label">מקדם תוספת</span>
        <span class="kpi-value" dir="ltr">${res.gramsPerMeter} g/m</span>
      </div>
      <div class="kpi">
        <span class="kpi-label">גז להוספה במשקל</span>
        <span class="kpi-value green" dir="ltr">${res.totalGramsToAdd} g</span>
      </div>
    </div>
  `;
}

function updateNtc() {
  const res = calculateNtcSensor({
    nominalK: state.ntcNominal,
    measuredKOhm: document.getElementById('ntcMeasured').value,
    ambientC: document.getElementById('ntcAmbient').value,
    beta: state.ntcBeta,
    rtTable: state.ntcRtTable
  });
  const activeBox = document.getElementById('activeSensorProfile');
  if (activeBox) {
    if (state.ntcProfileLabel) {
      activeBox.classList.remove('hidden');
      const warn = state.ntcVerification !== 'verified' ? ' · ⚠️ אימות חלקי/אומדן — אמת מול ספר הדגם' : '';
      activeBox.textContent = `פרופיל טעון: ${state.ntcProfileLabel} ${state.ntcRtTable ? '(טבלת R-T יצרן)' : `(Beta=${state.ntcBeta || (state.ntcNominal >= 50 ? 4050 : 3950)})`}${warn}`;
    } else {
      activeBox.classList.add('hidden');
    }
  }

  document.getElementById('ntcResult').innerHTML = `
    <div class="kpi-row">
      <div class="kpi">
        <span class="kpi-label">ערך צפוי ב-${escapeHTML(document.getElementById('ntcAmbient').value)}°C</span>
        <span class="kpi-value" dir="ltr">${res.expectedKOhm} KΩ</span>
      </div>
      <div class="kpi">
        <span class="kpi-label">טמפ' שהרגש מדווח</span>
        <span class="kpi-value ${res.status === 'ok' ? 'green' : 'red'}" dir="ltr">${res.impliedTempC !== null ? res.impliedTempC + '°C' : 'תקלה'}</span>
      </div>
    </div>
    <div class="status-banner ${res.status}">${escapeHTML(res.verdict)}</div>
    <details style="margin-top:8px">
      <summary style="cursor:pointer;font-size:0.82rem;color:var(--accent);font-weight:700">📋 טבלת התנגדות מלאה לרגש ${res.nominalK}KΩ</summary>
      <table class="mini-table">
        <thead><tr><th>טמפ' (°C)</th><th>התנגדות (KΩ)</th></tr></thead>
        <tbody>
          ${res.refTable.map((r) => `<tr><td dir="ltr">${r.tempC}°C</td><td dir="ltr">${r.kOhm} KΩ</td></tr>`).join('')}
        </tbody>
      </table>
    </details>
  `;
}

function initGasTab() {
  document.querySelectorAll('[data-gas]').forEach((btn) => {
    btn.addEventListener('click', () => {
      hapticTap();
      state.gas = btn.dataset.gas;
      document.querySelectorAll('[data-gas]').forEach((b) => b.classList.toggle('active', b === btn));
      updateGasTab();
    });
  });

  document.querySelectorAll('[data-gas-mode]').forEach((btn) => {
    btn.addEventListener('click', () => {
      hapticTap();
      state.gasMode = btn.dataset.gasMode;
      document.querySelectorAll('[data-gas-mode]').forEach((b) => b.classList.toggle('active', b === btn));
      updateGasTab();
    });
  });

  document.getElementById('gasAmbientRange').addEventListener('input', updateGasTab);

  ['shSuctionPsi', 'shSuctionTemp', 'scLiquidPsi', 'scLiquidTemp'].forEach((id) => {
    document.getElementById(id).addEventListener('input', updateSuperheat);
  });

  ['pipeTotalMeters', 'pipeBaseMeters', 'pipeLiquidSize'].forEach((id) => {
    document.getElementById(id).addEventListener('input', updatePipeCharge);
    document.getElementById(id).addEventListener('change', updatePipeCharge);
  });

  updateGasTab();
}

// ================= TAB 2: DEDICATED NTC SENSORS (BRAND -> TYPE -> MODEL) =================
const SENSOR_BRAND_LABELS = {
  electra: 'אלקטרה',
  tadiran: 'תדיראן',
  family: 'פמילי',
  amcor: 'אמקור',
  lg: 'LG',
  samsung: 'Samsung',
  daikin: 'Daikin',
  mitsubishi: 'Mitsubishi',
  fujitsu: 'Fujitsu',
  gree: 'Gree',
  midea: 'Midea',
  haier: 'Haier',
  hitachi: 'Hitachi',
  toshiba: 'Toshiba',
  beko: 'Beko',
  pilot: 'Pilot',
  relax: 'Relax',
  hyundai: 'Hyundai',
  speed: 'Speed',
  itt: 'ITT',
  normandi: 'Normandi',
  belcor: 'בלקור',
  pereg: 'פרג',
  spectra: 'Spectra'
};

function initSensorsTab() {
  const brandWrap = document.getElementById('sensorBrandFilters');
  const typeWrap = document.getElementById('sensorTypeFilters');
  const modelWrap = document.getElementById('sensorModelFilters');
  const sensorSearch = document.getElementById('sensorSearchInput');
  const clearBtn = document.getElementById('clearSensorSearchBtn');
  const sensorBanner = document.getElementById('sensorSourceBanner');
  const sensorTableWrap = document.getElementById('brandSensorTable');
  const ntcCard = document.getElementById('ntcTesterCard');

  const brandIds = [...new Set(BRAND_SENSORS.map((p) => p.brand))];
  let selectedBrand = brandIds[0] || 'electra';
  let selectedUnitType = '';
  let selectedProfileId = '';

  const verifBadge = (lvl) => {
    if (lvl === 'verified') return '<span class="tag tag-verified">✓ מאומת</span>';
    if (lvl === 'partially_verified') return '<span class="tag tag-custom">⚠️ חלקי</span>';
    return '<span class="tag" style="color:var(--danger)">❓ לא מאומת</span>';
  };

  document.querySelectorAll('[data-ntc]').forEach((btn) => {
    btn.addEventListener('click', () => {
      hapticTap();
      state.ntcNominal = Number(btn.dataset.ntc);
      state.ntcBeta = null;
      state.ntcRtTable = null;
      state.ntcVerification = null;
      state.ntcProfileLabel = '';
      document.querySelectorAll('[data-ntc]').forEach((b) => b.classList.toggle('active', b === btn));
      updateNtc();
    });
  });

  ['ntcMeasured', 'ntcAmbient'].forEach((id) => {
    document.getElementById(id).addEventListener('input', updateNtc);
  });

  const renderSensorSelectorsAndTable = () => {
    const q = (sensorSearch?.value || '').trim().toLowerCase();
    if (clearBtn) clearBtn.classList.toggle('hidden', !q);

    // 1. Render Brand Cards
    brandWrap.innerHTML = brandIds
      .map((bId) => {
        const label = SENSOR_BRAND_LABELS[bId] || bId;
        const count = BRAND_SENSORS.filter((p) => p.brand === bId).length;
        const logoSvg = BRAND_LOGOS[bId] || `<span style="font-weight:900;font-size:0.88rem;letter-spacing:0.3px">${escapeHTML(label)}</span>`;
        const isActive = !q && selectedBrand === bId;
        return `
          <button type="button" class="brand-card ${isActive ? 'active' : ''}" data-sbrand="${bId}">
            <div class="brand-card-logo">${logoSvg}</div>
            <div class="brand-card-name">${escapeHTML(label)}</div>
            <div class="brand-card-count">${count} ${count === 1 ? 'דגם' : 'דגמים'}</div>
          </button>`;
      })
      .join('');

    brandWrap.querySelectorAll('[data-sbrand]').forEach((btn) => {
      btn.addEventListener('click', () => {
        hapticTap();
        if (sensorSearch) sensorSearch.value = '';
        selectedBrand = btn.dataset.sbrand;
        selectedUnitType = '';
        selectedProfileId = '';
        renderSensorSelectorsAndTable();
      });
    });

    // 2. Filter by Brand -> Unit Type -> Model
    const brandProfiles = BRAND_SENSORS.filter((p) => p.brand === selectedBrand);
    const unitTypes = [...new Set(brandProfiles.map((p) => p.unitType))];
    if (!unitTypes.includes(selectedUnitType)) selectedUnitType = unitTypes[0] || '';

    typeWrap.innerHTML = unitTypes
      .map(
        (ut) => `
        <button type="button" class="filter-chip ${!q && selectedUnitType === ut ? 'active' : ''}" data-sut="${escapeHTML(ut)}">
          ${escapeHTML(ut)}
        </button>`
      )
      .join('');

    typeWrap.querySelectorAll('[data-sut]').forEach((btn) => {
      btn.addEventListener('click', () => {
        hapticTap();
        if (sensorSearch) sensorSearch.value = '';
        selectedUnitType = btn.dataset.sut;
        selectedProfileId = '';
        renderSensorSelectorsAndTable();
      });
    });

    const typeProfiles = brandProfiles.filter((p) => p.unitType === selectedUnitType);
    if (!typeProfiles.some((p) => p.id === selectedProfileId)) {
      selectedProfileId = typeProfiles[0]?.id || '';
    }

    modelWrap.innerHTML = typeProfiles
      .map((p) => {
        const chipLabel = p.modelNumber ? `${p.modelNumber}` : p.title;
        return `
          <button type="button" class="filter-chip ${!q && selectedProfileId === p.id ? 'active' : ''}" data-smodel="${p.id}">
            ${escapeHTML(chipLabel)}
          </button>`;
      })
      .join('');

    modelWrap.querySelectorAll('[data-smodel]').forEach((btn) => {
      btn.addEventListener('click', () => {
        hapticTap();
        if (sensorSearch) sensorSearch.value = '';
        selectedProfileId = btn.dataset.smodel;
        renderSensorSelectorsAndTable();
      });
    });

    // 3. Render Sensor Table (Search mode OR Selected Brand+Type+Model)
    let rows = [];
    if (q) {
      sensorBanner.innerHTML = `🔎 <strong>תוצאות חיפוש רגשים עבור "${escapeHTML(q)}"</strong> בכל ${BRAND_SENSORS.length} הפרופילים:`;
      BRAND_SENSORS.forEach((b) => {
        b.sensors.forEach((s) => {
          const bLabel = SENSOR_BRAND_LABELS[b.brand] || b.brand;
          const hay = `${bLabel} ${b.brand} ${b.oem} ${b.modelNumber || ''} ${b.title} ${b.models} ${b.unitType} ${s.role} ${s.connector} ${s.kOhm}k ${s.note}`.toLowerCase();
          if (hay.includes(q)) rows.push({ profile: b, sensor: s });
        });
      });
    } else {
      const entry = BRAND_SENSORS.find((b) => b.id === selectedProfileId) || typeProfiles[0] || BRAND_SENSORS[0];
      const srcTitle = typeof entry.source === 'object' ? entry.source.title : entry.source;
      const srcPage = typeof entry.source === 'object' && entry.source.page ? ` · ${entry.source.page}` : '';
      sensorBanner.innerHTML = `
        <div style="display:flex;align-items:center;gap:6px;flex-wrap:wrap">
          <strong>${escapeHTML(entry.title)}</strong> · <span>${escapeHTML(entry.unitType)}</span> ${verifBadge(entry.verificationLevel)}
        </div>
        ${entry.modelNumber ? `<div style="font-size:0.8rem;margin-top:3px">דגם / קידומת מס"ד: <strong dir="ltr">${escapeHTML(entry.modelNumber)}</strong></div>` : ''}
        <div style="font-size:0.75rem;margin-top:3px;color:var(--text-muted)">מקור: ${escapeHTML(srcTitle)}${escapeHTML(srcPage)}</div>`;
      rows = entry.sensors.map((s) => ({ profile: entry, sensor: s }));
    }

    if (!rows.length) {
      sensorTableWrap.innerHTML = '<div class="empty-state">לא נמצאו רגשים תואמים לחיפוש.</div>';
      return;
    }

    sensorTableWrap.innerHTML = `
      <table class="mini-table">
        <thead>
          <tr>
            <th>סוג הרגש (למה משמש)</th>
            <th>ערך ב־25°C</th>
            <th>מחבר / הערה</th>
            <th>בדוק</th>
          </tr>
        </thead>
        <tbody>
          ${rows
            .map(
              ({ profile, sensor }, idx) => `
            <tr>
              <td style="text-align:right">
                <strong>${escapeHTML(sensor.role)}</strong>
                ${q ? `<div style="font-size:0.73rem;color:var(--accent)">${escapeHTML(profile.title)} (${escapeHTML(profile.unitType)})</div>` : ''}
              </td>
              <td dir="ltr" style="font-weight:800;font-size:0.95rem;color:var(--accent)">
                ${sensor.kOhm} KΩ
                <div style="font-size:0.68rem;color:var(--text-muted)">β=${sensor.beta}</div>
              </td>
              <td style="text-align:right;font-size:0.76rem">
                <div>${verifBadge(sensor.verification)} ${escapeHTML(sensor.connector || '')}</div>
                <div style="color:var(--text-muted);margin-top:2px">${escapeHTML(sensor.note || '')}</div>
              </td>
              <td><button type="button" class="btn-chip" data-pick-idx="${idx}">בדוק</button></td>
            </tr>`
            )
            .join('')}
        </tbody>
      </table>`;

    sensorTableWrap.querySelectorAll('[data-pick-idx]').forEach((btn) => {
      btn.addEventListener('click', () => {
        hapticTap();
        const picked = rows[Number(btn.dataset.pickIdx)];
        if (!picked) return;
        const { profile, sensor } = picked;
        state.ntcNominal = sensor.kOhm;
        state.ntcBeta = sensor.beta;
        state.ntcRtTable = sensor.rtTable || null;
        state.ntcVerification = sensor.verification || profile.verificationLevel;
        state.ntcProfileLabel = `${profile.title} — ${sensor.role} (${sensor.kOhm}KΩ, ${sensor.connector || ''})`;
        document.querySelectorAll('[data-ntc]').forEach((b) => b.classList.toggle('active', Number(b.dataset.ntc) === sensor.kOhm));
        document.getElementById('ntcMeasured').value = String(sensor.kOhm);
        updateNtc();
        showToast(`נטען לבודק: ${sensor.role} (${sensor.kOhm}KΩ)`);
        if (ntcCard) ntcCard.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
      });
    });
  };

  if (sensorSearch) sensorSearch.addEventListener('input', renderSensorSelectorsAndTable);
  if (clearBtn) {
    clearBtn.addEventListener('click', () => {
      if (sensorSearch) sensorSearch.value = '';
      renderSensorSelectorsAndTable();
    });
  }

  renderSensorSelectorsAndTable();
  updateNtc();
}

// ================= TAB 3: BTU & MULTI-SPLIT =================
function updateBTU() {
  const res = calculateBTU({
    areaSqm: document.getElementById('btuArea').value,
    computersCount: document.getElementById('btuComputers').value,
    sunExposure: document.getElementById('btuSun').checked,
    highCeiling: document.getElementById('btuCeiling').checked,
    topFloor: document.getElementById('btuTopFloor').checked
  });

  document.getElementById('btuResult').innerHTML = `
    <div class="kpi-row">
      <div class="kpi">
        <span class="kpi-label">תפוקה נדרשת</span>
        <span class="kpi-value" dir="ltr">${res.totalBtu.toLocaleString()} BTU</span>
      </div>
      <div class="kpi">
        <span class="kpi-label">טון קירור</span>
        <span class="kpi-value">${res.tons} טון</span>
      </div>
      <div class="kpi">
        <span class="kpi-label">מזגן מומלץ</span>
        <span class="kpi-value green">${escapeHTML(res.recommended.hp)}</span>
      </div>
      <div class="kpi">
        <span class="kpi-label">צנרת נחושת מקובלת</span>
        <span class="kpi-value amber" dir="ltr">${escapeHTML(res.recommended.pipe)}</span>
      </div>
    </div>
    <p class="result-note">
      בסיס: <span dir="ltr">${res.baseBtu.toLocaleString()} BTU</span>
      ${res.factors.length ? ' · תוספות: ' + res.factors.map(escapeHTML).join(' | ') : ' · ללא מקדמי תיקון'}
    </p>
  `;
}

function renderMultiSplit() {
  const listEl = document.getElementById('multiIndoorList');
  listEl.innerHTML = state.multiIndoorUnits
    .map(
      (btu, idx) => `
      <span class="indoor-pill">
        יחידה #${idx + 1}: <span dir="ltr">${(btu / 1000).toFixed(0)}K BTU</span>
        <button type="button" data-remove-indoor="${idx}" aria-label="הסר יחידה">✕</button>
      </span>
    `
    )
    .join('');

  listEl.querySelectorAll('[data-remove-indoor]').forEach((btn) => {
    btn.addEventListener('click', () => {
      state.multiIndoorUnits.splice(Number(btn.dataset.removeIndoor), 1);
      renderMultiSplit();
    });
  });

  const res = calculateMultiSplit({
    outdoorTons: document.getElementById('multiOutdoorTons').value,
    indoorUnitsBtu: state.multiIndoorUnits
  });

  const fillWidth = Math.min(100, Math.round((res.ratioPercent / 150) * 100));
  const colorClass = res.status === 'error' ? 'red' : res.status === 'warning' ? 'amber' : 'green';
  const barClass = res.status === 'error' ? 'progress-error' : res.status === 'warning' ? 'progress-warning' : 'progress-ok';

  document.getElementById('multiResult').innerHTML = `
    <div class="kpi-row">
      <div class="kpi">
        <span class="kpi-label">סה"כ יחידות פנים</span>
        <span class="kpi-value" dir="ltr">${res.indoorTotalBtu.toLocaleString()} BTU</span>
      </div>
      <div class="kpi">
        <span class="kpi-label">מקסימום (130%)</span>
        <span class="kpi-value" dir="ltr">${res.maxAllowedBtu.toLocaleString()} BTU</span>
      </div>
      <div class="kpi">
        <span class="kpi-label">אחוז העמסה</span>
        <span class="kpi-value ${colorClass}" dir="ltr">${res.ratioPercent}%</span>
      </div>
    </div>
    <div class="progress-track">
      <div class="progress-fill ${barClass}" style="width: ${fillWidth}%"></div>
    </div>
    <div class="status-banner ${res.status === 'info' ? 'ok' : res.status}">${escapeHTML(res.statusText)}</div>
  `;
}

function initBtuTab() {
  ['btuArea', 'btuComputers', 'btuSun', 'btuCeiling', 'btuTopFloor'].forEach((id) => {
    document.getElementById(id).addEventListener('input', updateBTU);
    document.getElementById(id).addEventListener('change', updateBTU);
  });

  document.getElementById('multiOutdoorTons').addEventListener('input', renderMultiSplit);
  document.querySelectorAll('[data-add-indoor]').forEach((btn) => {
    btn.addEventListener('click', () => {
      hapticTap();
      state.multiIndoorUnits.push(Number(btn.dataset.addIndoor));
      renderMultiSplit();
    });
  });

  updateBTU();
  renderMultiSplit();
}

// ================= TAB 4: ELECTRICAL + VOLTAGE DROP + CAPACITOR =================
function updateElectrical() {
  const res = calculateElectrical({
    watts: document.getElementById('elecWatts').value,
    phase: state.elecPhase,
    powerFactor: document.getElementById('elecPf').value
  });

  document.getElementById('elecResult').innerHTML = `
    <div class="kpi-row">
      <div class="kpi">
        <span class="kpi-label">זרם עבודה (${res.voltage}V)</span>
        <span class="kpi-value" dir="ltr">${res.amps} A</span>
      </div>
      <div class="kpi">
        <span class="kpi-label">זרם תכנון (80%)</span>
        <span class="kpi-value amber" dir="ltr">${res.designAmps} A</span>
      </div>
      <div class="kpi">
        <span class="kpi-label">מאמ"ת מומלץ</span>
        <span class="kpi-value green" dir="ltr">${escapeHTML(res.breakerLabel)}</span>
      </div>
      <div class="kpi">
        <span class="kpi-label">חתך כבל</span>
        <span class="kpi-value">${escapeHTML(res.wire)}</span>
      </div>
    </div>
    <ul class="standards-list">
      ${res.standards.map((s) => `<li>${escapeHTML(s)}</li>`).join('')}
    </ul>
  `;

  updateVoltageDrop();
}

function updateVoltageDrop() {
  const res = calculateVoltageDrop({
    amps: document.getElementById('vdAmps').value,
    lengthMeters: document.getElementById('vdLength').value,
    wireMm2: document.getElementById('vdWire').value,
    phase: state.elecPhase
  });

  document.getElementById('vdResult').innerHTML = `
    <div class="kpi-row">
      <div class="kpi">
        <span class="kpi-label">נפילת מתח</span>
        <span class="kpi-value" dir="ltr">${res.invalid ? '—' : `${res.dropVolts} V`}</span>
      </div>
      <div class="kpi">
        <span class="kpi-label">אחוז מפל</span>
        <span class="kpi-value ${res.status === 'ok' ? 'green' : res.status === 'warning' ? 'amber' : 'red'}" dir="ltr">${res.invalid ? '—' : `${res.dropPercent}%`}</span>
      </div>
      <div class="kpi">
        <span class="kpi-label">מתח בקצה הקו</span>
        <span class="kpi-value" dir="ltr">${res.invalid ? '—' : `${res.endVoltage} V`}</span>
      </div>
      <div class="kpi">
        <span class="kpi-label">חתך מומלץ</span>
        <span class="kpi-value green">${res.invalid ? '—' : `${res.recommendedMm2} מ"מ²`}</span>
      </div>
    </div>
    <div class="status-banner ${res.status}">${escapeHTML(res.statusText)}</div>
  `;
}

function updateCapacitor() {
  const ratedUf = document.getElementById('capRated').value;
  const res =
    state.capMode === 'live'
      ? calculateCapacitor({
          ratedUf,
          loadAmps: document.getElementById('capLoadAmps').value,
          capVolts: document.getElementById('capVolts').value
        })
      : calculateCapacitor({
          ratedUf,
          measuredUf: document.getElementById('capMeasured').value
        });

  document.getElementById('capResult').innerHTML = `
    <div class="kpi-row">
      <div class="kpi">
        <span class="kpi-label">קיבול בפועל</span>
        <span class="kpi-value ${res.status === 'ok' ? 'green' : res.status === 'warning' ? 'amber' : 'red'}" dir="ltr">${res.actualUf} µF</span>
      </div>
      <div class="kpi">
        <span class="kpi-label">סטייה מנומינלי</span>
        <span class="kpi-value" dir="ltr">${res.deviationPercent > 0 ? '+' : ''}${res.deviationPercent}%</span>
      </div>
    </div>
    <div class="status-banner ${res.status}">${escapeHTML(res.verdict)}</div>
  `;
}

function initElectricalTab() {
  const phaseBtns = document.querySelectorAll('.phase-btn');
  phaseBtns.forEach((btn) => {
    btn.addEventListener('click', () => {
      hapticTap();
      state.elecPhase = btn.dataset.phase;
      phaseBtns.forEach((b) => b.classList.toggle('active', b === btn));
      updateElectrical();
    });
  });

  document.querySelectorAll('[data-watts]').forEach((btn) => {
    btn.addEventListener('click', () => {
      document.getElementById('elecWatts').value = btn.dataset.watts;
      state.elecPhase = btn.dataset.phasePreset;
      phaseBtns.forEach((b) => b.classList.toggle('active', b.dataset.phase === state.elecPhase));
      updateElectrical();
    });
  });

  document.getElementById('elecWatts').addEventListener('input', updateElectrical);
  document.getElementById('elecPf').addEventListener('change', updateElectrical);

  ['vdAmps', 'vdLength', 'vdWire'].forEach((id) => {
    document.getElementById(id).addEventListener('input', updateVoltageDrop);
    document.getElementById(id).addEventListener('change', updateVoltageDrop);
  });

  const capModeBtns = document.querySelectorAll('.cap-mode-btn');
  capModeBtns.forEach((btn) => {
    btn.addEventListener('click', () => {
      hapticTap();
      state.capMode = btn.dataset.capMode;
      capModeBtns.forEach((b) => b.classList.toggle('active', b === btn));
      document.getElementById('capDirectWrap').classList.toggle('hidden', state.capMode === 'live');
      document.getElementById('capLiveWrap').classList.toggle('hidden', state.capMode !== 'live');
      updateCapacitor();
    });
  });

  document.querySelectorAll('[data-cap-rated]').forEach((btn) => {
    btn.addEventListener('click', () => {
      document.getElementById('capRated').value = btn.dataset.capRated;
      updateCapacitor();
    });
  });

  ['capRated', 'capMeasured', 'capLoadAmps', 'capVolts'].forEach((id) => {
    document.getElementById(id).addEventListener('input', updateCapacitor);
  });

  updateElectrical();
  updateCapacitor();
}

// ================= TAB 5: WORK REPORT + SIGNATURE + BACKUP =================
function initSignaturePad() {
  const canvas = document.getElementById('sigCanvas');
  const ctx = canvas.getContext('2d');
  let drawing = false;

  const getPos = (e) => {
    const rect = canvas.getBoundingClientRect();
    const scaleX = canvas.width / rect.width;
    const scaleY = canvas.height / rect.height;
    return {
      x: (e.clientX - rect.left) * scaleX,
      y: (e.clientY - rect.top) * scaleY
    };
  };

  ctx.lineWidth = 3;
  ctx.lineCap = 'round';
  ctx.lineJoin = 'round';
  ctx.strokeStyle = '#0f172a';

  canvas.addEventListener('pointerdown', (e) => {
    drawing = true;
    state.hasSigned = true;
    const p = getPos(e);
    ctx.beginPath();
    ctx.moveTo(p.x, p.y);
    canvas.setPointerCapture(e.pointerId);
  });

  canvas.addEventListener('pointermove', (e) => {
    if (!drawing) return;
    const p = getPos(e);
    ctx.lineTo(p.x, p.y);
    ctx.stroke();
  });

  const stopDraw = () => {
    drawing = false;
  };
  canvas.addEventListener('pointerup', stopDraw);
  canvas.addEventListener('pointercancel', stopDraw);

  document.getElementById('clearSigBtn').addEventListener('click', () => {
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    state.hasSigned = false;
  });
}

function getPriceBreakdown() {
  const base = Number(document.getElementById('repPrice').value) || 0;
  const vatMode = document.getElementById('repVatMode').value;
  if (!base) return { base: 0, vat: 0, total: 0, vatMode };
  if (vatMode === 'add18') {
    const vat = Math.round(base * 0.18);
    return { base, vat, total: base + vat, vatMode };
  }
  return { base, vat: 0, total: base, vatMode };
}

function updateVatBox() {
  const box = document.getElementById('vatSummaryBox');
  const p = getPriceBreakdown();
  if (!p.base) {
    box.classList.add('hidden');
    return;
  }
  box.classList.remove('hidden');
  box.innerHTML =
    p.vatMode === 'add18'
      ? `מחיר לפני מע"מ: ₪${p.base.toLocaleString()} · מע"מ (18%): ₪${p.vat.toLocaleString()} · <strong>סה"כ לתשלום: ₪${p.total.toLocaleString()}</strong>`
      : `<strong>סה"כ לתשלום (כולל מע"מ): ₪${p.total.toLocaleString()}</strong>`;
}

function getReportData() {
  const p = getPriceBreakdown();
  const canvas = document.getElementById('sigCanvas');
  return {
    id: Date.now(),
    date: new Date().toLocaleDateString('he-IL'),
    techName: document.getElementById('repTechName').value.trim() || 'טכנאי מיזוג וחשמל',
    techPhone: document.getElementById('repTechPhone').value.trim(),
    clientName: document.getElementById('repClientName').value.trim() || 'לקוח',
    clientPhone: document.getElementById('repClientPhone').value.trim(),
    address: document.getElementById('repAddress').value.trim(),
    serviceType: document.getElementById('repServiceType').value,
    unitModel: document.getElementById('repUnitModel').value.trim(),
    errorCode: document.getElementById('repErrorCode').value.trim(),
    summary: document.getElementById('repSummary').value.trim(),
    psi: document.getElementById('repPsi').value.trim(),
    amps: document.getElementById('repAmps').value.trim(),
    temp: document.getElementById('repTemp').value.trim(),
    price: p.base ? String(p.base) : '',
    vatMode: p.vatMode,
    totalPrice: p.total,
    warranty: document.getElementById('repWarranty').value,
    signatureUrl: state.hasSigned ? canvas.toDataURL('image/png') : ''
  };
}

function buildReportText(d) {
  const priceLine = d.totalPrice
    ? d.vatMode === 'add18'
      ? `💰 סכום לתשלום: ₪${d.totalPrice.toLocaleString()} (כולל 18% מע"מ)`
      : `💰 סכום לתשלום: ₪${d.totalPrice.toLocaleString()}`
    : '';
  const lines = [
    `*דוח עבודה ותעודת אחריות — ${d.techName}*`,
    `📅 תאריך: ${d.date}`,
    `👤 לקוח: ${d.clientName}${d.address ? ` | 📍 ${d.address}` : ''}`,
    `🔧 סוג שירות: ${d.serviceType}`,
    d.unitModel ? `❄️ יחידה: ${d.unitModel}` : '',
    d.errorCode ? `🚨 קוד תקלה: ${d.errorCode}` : '',
    d.summary ? `📝 פירוט: ${d.summary}` : '',
    d.psi || d.amps || d.temp
      ? `📊 מדידות סיום: ${[d.psi && `לחץ ${d.psi}`, d.amps && `זרם ${d.amps}`, d.temp && `יציאה ${d.temp}`].filter(Boolean).join(' | ')}`
      : '',
    priceLine,
    `🛡️ אחריות על העבודה: ${d.warranty}`,
    d.techPhone ? `📞 לשירות נוסף: ${d.techPhone}` : ''
  ];
  return lines.filter(Boolean).join('\n');
}

function formatIsraeliPhoneForWA(phone) {
  const digits = phone.replace(/\D/g, '');
  if (!digits) return '';
  if (digits.startsWith('0')) return '972' + digits.slice(1);
  return digits;
}

function renderHistory() {
  const countEl = document.getElementById('historyCount');
  const listEl = document.getElementById('historyList');
  countEl.textContent = `${state.history.length} עבודות`;

  if (!state.history.length) {
    listEl.innerHTML = '<div class="empty-state">עדיין לא נשמרו עבודות במכשיר.</div>';
    return;
  }

  listEl.innerHTML = state.history
    .map(
      (job) => `
      <div class="history-item">
        <div>
          <strong>${escapeHTML(job.clientName)}</strong> — ${escapeHTML(job.serviceType)}
          <div class="history-meta">
            ${escapeHTML(job.date)}
            ${job.unitModel ? ` · ${escapeHTML(job.unitModel)}` : ''}
            ${job.totalPrice || job.price ? ` · ₪${Number(job.totalPrice || job.price).toLocaleString()}` : ''}
            ${job.signatureUrl ? ' · ✍️ חתום' : ''}
          </div>
        </div>
        <div class="history-btns">
          <button type="button" class="btn-chip" data-load-job="${sanitizeSafeId(job.id, 'job')}">טען</button>
          <button type="button" class="btn-chip" data-del-job="${sanitizeSafeId(job.id, 'job')}">מחק</button>
        </div>
      </div>
    `
    )
    .join('');

  listEl.querySelectorAll('[data-load-job]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const job = state.history.find((j) => String(j.id) === btn.dataset.loadJob);
      if (!job) return;
      document.getElementById('repClientName').value = job.clientName || '';
      document.getElementById('repClientPhone').value = job.clientPhone || '';
      document.getElementById('repAddress').value = job.address || '';
      document.getElementById('repServiceType').value = job.serviceType || 'תיקון תקלה';
      document.getElementById('repUnitModel').value = job.unitModel || '';
      document.getElementById('repErrorCode').value = job.errorCode || '';
      document.getElementById('repSummary').value = job.summary || '';
      document.getElementById('repPsi').value = job.psi || '';
      document.getElementById('repAmps').value = job.amps || '';
      document.getElementById('repTemp').value = job.temp || '';
      document.getElementById('repPrice').value = job.price || '';
      document.getElementById('repVatMode').value = job.vatMode || 'included';
      document.getElementById('repWarranty').value = job.warranty || '12 חודשים (שנה)';
      updateVatBox();
      showToast('הדוח נטען לטופס');
    });
  });

  listEl.querySelectorAll('[data-del-job]').forEach((btn) => {
    btn.addEventListener('click', () => {
      state.history = state.history.filter((j) => String(j.id) !== btn.dataset.delJob);
      saveJSON(STORAGE_KEYS.HISTORY, state.history);
      renderHistory();
      showToast('העבודה נמחקה');
    });
  });
}

function initReportTab() {
  initSignaturePad();

  const tech = loadJSON(STORAGE_KEYS.TECH, { name: '', phone: '' });
  const techNameInput = document.getElementById('repTechName');
  const techPhoneInput = document.getElementById('repTechPhone');
  techNameInput.value = tech.name || '';
  techPhoneInput.value = tech.phone || '';

  const saveTech = () => {
    saveJSON(STORAGE_KEYS.TECH, {
      name: techNameInput.value.trim(),
      phone: techPhoneInput.value.trim()
    });
  };
  techNameInput.addEventListener('change', saveTech);
  techPhoneInput.addEventListener('change', saveTech);

  document.querySelectorAll('[data-quick-item]').forEach((btn) => {
    btn.addEventListener('click', () => {
      hapticTap();
      const itemText = btn.dataset.quickItem;
      const addPrice = Number(btn.dataset.quickPrice) || 0;
      const sumEl = document.getElementById('repSummary');
      sumEl.value = sumEl.value.trim() ? `${sumEl.value.trim()}\n• ${itemText} (₪${addPrice})` : `• ${itemText} (₪${addPrice})`;
      const priceEl = document.getElementById('repPrice');
      priceEl.value = String((Number(priceEl.value) || 0) + addPrice);
      updateVatBox();
    });
  });

  document.getElementById('repPrice').addEventListener('input', updateVatBox);
  document.getElementById('repVatMode').addEventListener('change', updateVatBox);

  document.getElementById('sendWhatsappBtn').addEventListener('click', () => {
    const data = getReportData();
    const text = encodeURIComponent(buildReportText(data));
    const waPhone = formatIsraeliPhoneForWA(data.clientPhone);
    const url = waPhone ? `https://wa.me/${waPhone}?text=${text}` : `https://wa.me/?text=${text}`;
    window.open(url, '_blank', 'noopener');
  });

  document.getElementById('copyReportBtn').addEventListener('click', async () => {
    const text = buildReportText(getReportData());
    try {
      await navigator.clipboard.writeText(text);
      showToast('הדוח הועתק ללוח!');
    } catch {
      showToast('לא ניתן להעתיק אוטומטית');
    }
  });

  document.getElementById('printReportBtn').addEventListener('click', () => {
    const d = getReportData();
    const sheet = document.getElementById('printSheet');
    sheet.innerHTML = `
      <div class="print-box">
        <h1>דוח עבודה ותעודת אחריות — ${escapeHTML(d.techName)}</h1>
        <p><strong>תאריך:</strong> ${escapeHTML(d.date)}</p>
        <p><strong>לקוח:</strong> ${escapeHTML(d.clientName)} ${d.clientPhone ? `(${escapeHTML(d.clientPhone)})` : ''}</p>
        ${d.address ? `<p><strong>כתובת:</strong> ${escapeHTML(d.address)}</p>` : ''}
        <p><strong>סוג שירות:</strong> ${escapeHTML(d.serviceType)}</p>
        ${d.unitModel ? `<p><strong>מזגן / יחידה:</strong> ${escapeHTML(d.unitModel)}</p>` : ''}
        ${d.errorCode ? `<p><strong>קוד תקלה:</strong> ${escapeHTML(d.errorCode)}</p>` : ''}
        ${d.summary ? `<p><strong>פירוט עבודה:</strong><br/>${escapeHTML(d.summary).replaceAll('\n', '<br/>')}</p>` : ''}
        ${d.psi || d.amps || d.temp ? `<p><strong>מדידות סיום:</strong> ${escapeHTML([d.psi && `לחץ ${d.psi}`, d.amps && `זרם ${d.amps}`, d.temp && `יציאה ${d.temp}`].filter(Boolean).join(' | '))}</p>` : ''}
        ${d.totalPrice ? `<p><strong>סה"כ לתשלום:</strong> ₪${d.totalPrice.toLocaleString()} ${d.vatMode === 'add18' ? '(כולל 18% מע"מ)' : ''}</p>` : ''}
        <p><strong>אחריות על העבודה:</strong> ${escapeHTML(d.warranty)}</p>
        ${d.techPhone ? `<p><strong>טלפון טכנאי:</strong> ${escapeHTML(d.techPhone)}</p>` : ''}
        ${isValidPngDataUrl(d.signatureUrl) ? `<div><strong>חתימת הלקוח:</strong><br/><img class="print-sig-img" src="${d.signatureUrl}" alt="חתימת לקוח"/></div>` : ''}
      </div>
    `;
    window.print();
  });

  document.getElementById('reportForm').addEventListener('submit', (e) => {
    e.preventDefault();
    const data = getReportData();
    state.history.unshift(data);
    if (state.history.length > 50) state.history.pop();
    saveJSON(STORAGE_KEYS.HISTORY, state.history);
    renderHistory();
    showToast('הדוח והחתימה נשמרו בהיסטוריה');
  });

  // Backup Modal
  const backupModal = document.getElementById('backupModal');
  const updateBackupStats = () => {
    document.getElementById('backupStats').textContent =
      `שמור במכשיר: ${state.history.length} עבודות · ${Object.keys(state.notes).length} הערות שטח · ${state.customCodes.length} קודים אישיים`;
  };

  document.getElementById('backupModalBtn').addEventListener('click', () => {
    updateBackupStats();
    backupModal.classList.remove('hidden');
  });
  document.getElementById('closeBackupModalBtn').addEventListener('click', () => {
    backupModal.classList.add('hidden');
  });

  document.getElementById('exportBackupBtn').addEventListener('click', () => {
    const payload = {
      version: '2.0.0',
      exportedAt: new Date().toISOString(),
      tech: loadJSON(STORAGE_KEYS.TECH, {}),
      notes: state.notes,
      customCodes: state.customCodes,
      history: state.history
    };
    const blob = new Blob([JSON.stringify(payload, null, 2)], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `hvac-field-pro-backup-${new Date().toISOString().slice(0, 10)}.json`;
    a.click();
    URL.revokeObjectURL(url);
    showToast('קובץ הגיבוי הורד בהצלחה');
  });

  document.getElementById('importBackupInput').addEventListener('change', async (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    if (file.size > 2 * 1024 * 1024) {
      showToast('קובץ הגיבוי גדול מדי (מקסימום 2MB)');
      e.target.value = '';
      return;
    }
    try {
      const parsed = JSON.parse(await file.text());
      const validBrands = BRAND_CATALOG.map((b) => b.id);
      const check = validateBackupPayload(parsed, validBrands);
      if (!check.ok) {
        showToast(check.error);
        e.target.value = '';
        return;
      }
      const { tech, notes, customCodes, history } = check.data;
      state.notes = notes;
      state.customCodes = customCodes;
      state.history = history;
      saveJSON(STORAGE_KEYS.NOTES, state.notes);
      saveJSON(STORAGE_KEYS.CUSTOM_CODES, state.customCodes);
      saveJSON(STORAGE_KEYS.HISTORY, state.history);
      saveJSON(STORAGE_KEYS.TECH, tech);
      techNameInput.value = tech.name || '';
      techPhoneInput.value = tech.phone || '';
      renderFilters();
      renderErrorCodes();
      renderHistory();
      updateBackupStats();
      showToast(check.warnings.length ? `שוחזר עם ${check.warnings.length} התראות ניקוי` : 'הגיבוי שוחזר בהצלחה!');
    } catch {
      showToast('קובץ גיבוי JSON לא תקין — הנתונים הקיימים נשמרו');
    }
    e.target.value = '';
  });

  renderHistory();
}

// ================= BOOT =================
initPWA();
initTabs();
initErrorTab();
initSensorsTab();
initGasTab();
initBtuTab();
initElectricalTab();
initReportTab();
