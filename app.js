// ==========================================
// Hollow Knight Damage Calculator
// ==========================================

// --- DATA ---

const NAILS = [
  { name: 'Old Nail', damage: 5 },
  { name: 'Sharpened Nail', damage: 9 },
  { name: 'Channelled Nail', damage: 13 },
  { name: 'Coiled Nail', damage: 17 },
  { name: 'Pure Nail', damage: 21 },
];

// Boss data: { name, hp (total), category, note?, phases? }
// hp values use the base (Old Nail) value where scaling exists
// phases is an array of { name, hp } for multi-phase bosses
const BOSSES = [
  // Main Game
  { name: 'Gruz Mother', hp: 90, category: 'main', note: '140 HP in Colosseum' },
  { name: 'Vengefly King', hp: 55, category: 'main', note: '100 HP in Colosseum' },
  { name: 'False Knight', hp: 255, category: 'main', phases: [
    { name: 'Armour (×3)', hp: 195 },
    { name: 'Head (×4)', hp: 60 },
  ] },
  { name: 'Hornet Protector', hp: 225, category: 'main' },
  { name: 'Massive Moss Charger', hp: 100, category: 'main' },
  { name: 'Mantis Lords', hp: 530, category: 'main', phases: [
    { name: 'Phase 1 (Solo)', hp: 210 },
    { name: 'Phase 2 (Duo)', hp: 320 },
  ] },
  { name: 'Soul Master', hp: 385, category: 'main', phases: [
    { name: 'Phase 1', hp: 275 },
    { name: 'Phase 2', hp: 110 },
  ] },
  { name: 'Dung Defender', hp: 700, category: 'main' },
  { name: 'Crystal Guardian', hp: 280, category: 'main' },
  { name: 'Brooding Mawlek', hp: 300, category: 'main' },
  { name: 'Broken Vessel', hp: 525, category: 'main' },
  { name: 'Nosk', hp: 680, category: 'main' },
  { name: 'Hornet Sentinel', hp: 700, category: 'main' },
  { name: 'Flukemarm', hp: 350, category: 'main' },
  { name: 'The Collector', hp: 750, category: 'main' },
  { name: 'Watcher Knight (×6)', hp: 1320, category: 'main', note: '220 HP each × 6 knights' },
  { name: 'Uumuu', hp: 300, category: 'main' },
  { name: 'Traitor Lord', hp: 800, category: 'main' },
  { name: 'The Hollow Knight', hp: 1000, category: 'main', note: '+250 HP if Phase 4 reached' },
  { name: 'The Radiance', hp: 1700, category: 'main', phases: [
    { name: 'Stage 1', hp: 350 },
    { name: 'Stage 2', hp: 400 },
    { name: 'Stage 3', hp: 250 },
    { name: 'Stage 4', hp: 700 },
  ] },
  { name: 'Gorgeous Husk', hp: 220, category: 'main' },
  { name: 'Zote The Mighty', hp: 200, category: 'main' },
  { name: 'Soul Warrior', hp: 180, category: 'main', note: '300 HP in Elegant Key Room & Colosseum' },
  { name: 'Oblobbles', hp: 520, category: 'main', note: '260 HP each, +40-100 after one killed' },
  { name: 'God Tamer', hp: 1050, category: 'main', phases: [
    { name: 'Tamer', hp: 600 },
    { name: 'Beast', hp: 450 },
  ] },
  { name: 'Enraged Guardian', hp: 450, category: 'main' },

  // Dream Bosses
  { name: 'Elder Hu', hp: 250, category: 'dream' },
  { name: 'Xero', hp: 200, category: 'dream' },
  { name: 'Gorb', hp: 200, category: 'dream' },
  { name: 'No Eyes', hp: 200, category: 'dream' },
  { name: 'Marmu', hp: 200, category: 'dream' },
  { name: 'Galien', hp: 230, category: 'dream' },
  { name: 'Markoth', hp: 250, category: 'dream' },
  { name: 'Failed Champion', hp: 1260, category: 'dream', phases: [
    { name: 'Armour (×3)', hp: 1080 },
    { name: 'Head', hp: 180 },
  ] },
  { name: 'Soul Tyrant', hp: 1250, category: 'dream', phases: [
    { name: 'Phase 1', hp: 900 },
    { name: 'Phase 2', hp: 350 },
  ] },
  { name: 'Lost Kin', hp: 1200, category: 'dream' },
  { name: 'White Defender', hp: 1600, category: 'dream' },
  { name: 'Grey Prince Zote', hp: 1200, category: 'dream', note: '+100 HP per fight (up to 1500)' },

  // DLC
  { name: 'Grimm', hp: 800, category: 'dlc' },
  { name: 'Nightmare King Grimm', hp: 1500, category: 'dlc' },
  { name: 'Hive Knight', hp: 800, category: 'dlc' },

  // Godmaster
  { name: 'Brothers Oro & Mato', hp: 2100, category: 'godmaster', phases: [
    { name: 'Phase 1 (Oro)', hp: 500 },
    { name: 'Phase 2 (Oro + Mato)', hp: 1600 },
  ] },
  { name: 'Paintmaster Sheo', hp: 950, category: 'godmaster' },
  { name: 'Great Nailsage Sly', hp: 1050, category: 'godmaster' },
  { name: 'Pure Vessel', hp: 1600, category: 'godmaster' },
  { name: 'Sisters of Battle', hp: 2750, category: 'godmaster', phases: [
    { name: 'Phase 1', hp: 500 },
    { name: 'Phase 2 (Trio)', hp: 2250 },
  ] },
  { name: 'Winged Nosk', hp: 750, category: 'godmaster' },
  { name: 'Absolute Radiance', hp: 2181, category: 'godmaster', phases: [
    { name: 'Stage 1', hp: 400 },
    { name: 'Stage 2', hp: 450 },
    { name: 'Stage 3', hp: 300 },
    { name: 'Stage 4', hp: 750 },
    { name: 'Stage 5 (Climb)', hp: 281 },
  ] },
];

const CATEGORY_LABELS = {
  main: 'Main',
  dream: 'Dream',
  dlc: 'DLC',
  godmaster: 'Godmaster',
};

// --- STATE ---
let state = {
  nailLevel: 0,
  strengthCharm: false,
  furyCharm: false,
  selectedBoss: null,
};

// --- CALCULATION ---

function calcDamage() {
  const base = NAILS[state.nailLevel].damage;
  let multiplier = 1;

  if (state.strengthCharm && state.furyCharm) {
    multiplier = 2.625;
  } else if (state.strengthCharm) {
    multiplier = 1.5;
  } else if (state.furyCharm) {
    multiplier = 1.75;
  }

  const nailDmg = Math.ceil(base * multiplier);
  // Great/Dash Slash: 2.5x nail (before charm), then charm applied differently
  // Actually from wiki: Great Slash = 2.5 x Nail base damage, Fury applies as 4.375x
  // Strength does NOT affect nail arts. Only Fury does for nail arts.
  // For simplicity and user friendliness, we calc Great Slash from base:
  const greatSlashBase = Math.floor(base * 2.5);
  let artDmg = greatSlashBase;
  if (state.furyCharm && state.strengthCharm) {
    artDmg = Math.floor(base * 4.375);
  } else if (state.furyCharm) {
    artDmg = Math.floor(base * 4.375);
  }

  // Cyclone: 1.25x nail per hit
  const cycloneBase = Math.floor(base * 1.25);
  let cycloneDmg = cycloneBase;
  if (state.furyCharm) {
    cycloneDmg = Math.floor(base * 2.1875);
  }

  return { base, multiplier, nailDmg, artDmg, cycloneDmg };
}

function calcHits(hp, dmg) {
  if (dmg <= 0) return Infinity;
  return Math.ceil(hp / dmg);
}

// --- RENDERING ---

function updateDamageSummary() {
  const { base, multiplier, nailDmg, artDmg, cycloneDmg } = calcDamage();
  document.getElementById('base-dmg').textContent = base;
  document.getElementById('charm-mult').textContent = '×' + multiplier.toFixed(2);
  document.getElementById('total-dmg').textContent = nailDmg;
  document.getElementById('art-dmg').textContent = artDmg;
  document.getElementById('cyclone-dmg').textContent = cycloneDmg;
}

function renderBossList() {
  const container = document.getElementById('boss-list');
  const search = document.getElementById('boss-search').value.toLowerCase().trim();
  const category = document.getElementById('boss-category').value;

  let filtered = BOSSES;
  if (category !== 'all') {
    filtered = filtered.filter(b => b.category === category);
  }
  if (search) {
    filtered = filtered.filter(b => b.name.toLowerCase().includes(search));
  }

  if (filtered.length === 0) {
    container.innerHTML = '<div class="boss-empty">No bosses match your search.</div>';
    return;
  }

  container.innerHTML = filtered.map(boss => {
    const isSelected = state.selectedBoss && state.selectedBoss.name === boss.name;
    return `
      <button class="boss-item${isSelected ? ' selected' : ''}" data-boss="${boss.name}" role="option" aria-selected="${isSelected}">
        <div class="boss-item-left">
          <span class="boss-item-name">${boss.name}</span>
          <span class="boss-item-tag">${CATEGORY_LABELS[boss.category]}</span>
        </div>
        <div class="boss-item-right">
          <span class="boss-item-hp">${boss.hp.toLocaleString()} HP</span>
        </div>
      </button>
    `;
  }).join('');

  // Re-attach click handlers
  container.querySelectorAll('.boss-item').forEach(el => {
    el.addEventListener('click', () => {
      const bossName = el.dataset.boss;
      state.selectedBoss = BOSSES.find(b => b.name === bossName);
      renderBossList();
      updateResults();
    });
  });
}

function updateResults() {
  const resultsEl = document.getElementById('results');
  if (!state.selectedBoss) {
    resultsEl.style.display = 'none';
    return;
  }

  resultsEl.style.display = '';
  const boss = state.selectedBoss;
  const { nailDmg, artDmg, cycloneDmg } = calcDamage();

  document.getElementById('result-boss-name').textContent = boss.name;
  document.getElementById('result-boss-hp').textContent = `Total HP: ${boss.hp.toLocaleString()}`;

  // Phases
  const phasesEl = document.getElementById('result-phases');
  if (boss.phases) {
    phasesEl.innerHTML = boss.phases.map(p =>
      `<span class="result-phase-tag">${p.name}: ${p.hp} HP → ${calcHits(p.hp, nailDmg)} hits</span>`
    ).join('');
  } else {
    phasesEl.innerHTML = '';
  }

  // Total hits
  document.getElementById('hits-nail').textContent = calcHits(boss.hp, nailDmg);
  document.getElementById('hits-art').textContent = calcHits(boss.hp, artDmg);
  document.getElementById('hits-cyclone').textContent = calcHits(boss.hp, cycloneDmg);

  // Note
  const noteEl = document.getElementById('result-note');
  let notes = [];
  if (boss.note) notes.push(boss.note);
  if (state.furyCharm) notes.push('Fury of the Fallen requires being at 1 mask.');
  if (boss.phases) notes.push('Cyclone Slash hits 3-6 times; total shown assumes single hits.');
  noteEl.textContent = notes.join(' ');
}

// --- EVENT HANDLERS ---

function initNailButtons() {
  document.querySelectorAll('.nail-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      state.nailLevel = parseInt(btn.dataset.nail);
      document.querySelectorAll('.nail-btn').forEach(b => {
        b.classList.remove('active');
        b.setAttribute('aria-checked', 'false');
      });
      btn.classList.add('active');
      btn.setAttribute('aria-checked', 'true');
      updateDamageSummary();
      updateResults();
    });
  });
}

function initCharms() {
  document.getElementById('charm-strength').addEventListener('change', e => {
    state.strengthCharm = e.target.checked;
    updateDamageSummary();
    updateResults();
  });
  document.getElementById('charm-fury').addEventListener('change', e => {
    state.furyCharm = e.target.checked;
    updateDamageSummary();
    updateResults();
  });
}

function initBossFilters() {
  document.getElementById('boss-search').addEventListener('input', renderBossList);
  document.getElementById('boss-category').addEventListener('change', renderBossList);
}

// --- THEME TOGGLE ---

(function () {
  const t = document.querySelector('[data-theme-toggle]');
  const r = document.documentElement;
  let d = matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';
  r.setAttribute('data-theme', d);
  if (t) {
    updateToggleIcon(t, d);
    t.addEventListener('click', () => {
      d = d === 'dark' ? 'light' : 'dark';
      r.setAttribute('data-theme', d);
      t.setAttribute('aria-label', 'Switch to ' + (d === 'dark' ? 'light' : 'dark') + ' mode');
      updateToggleIcon(t, d);
    });
  }
  function updateToggleIcon(el, theme) {
    el.innerHTML = theme === 'dark'
      ? '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="5"/><path d="M12 1v2M12 21v2M4.22 4.22l1.42 1.42M18.36 18.36l1.42 1.42M1 12h2M21 12h2M4.22 19.78l1.42-1.42M18.36 5.64l1.42-1.42"/></svg>'
      : '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z"/></svg>';
  }
})();

// --- SERVICE WORKER REGISTRATION ---

if ('serviceWorker' in navigator) {
  navigator.serviceWorker.register('./sw.js').catch(() => {});
}

// --- INIT ---

document.addEventListener('DOMContentLoaded', () => {
  initNailButtons();
  initCharms();
  initBossFilters();
  renderBossList();
  updateDamageSummary();
});
