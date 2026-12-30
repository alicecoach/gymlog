// Pictogramas propios por patrón de movimiento (sin imágenes de terceros).
const Icons = (() => {
  const head = (x, y) => `<circle cx="${x}" cy="${y}" r="5.5" fill="currentColor" stroke="none"/>`;
  const l = (...pts) => `<polyline points="${pts.join(' ')}"/>`;
  const m = s => `<g opacity=".42">${s}</g>`;          // partes de la máquina
  const c = (x, y, r) => `<circle cx="${x}" cy="${y}" r="${r}"/>`;

  const P = {
    press_horizontal: m(l('14,14', '14,48', '34,48')) + head(23, 14) + l('22,22', '22,42', '38,42', '38,56') + l('22,27', '46,27') + l('49,20', '49,34'),
    press_incline: m(l('8,18', '16,48', '34,48')) + head(17, 15) + l('19,22', '24,42', '38,42', '38,56') + l('20,27', '40,14') + l('37,9', '45,17'),
    press_vertical: m(l('20,46', '44,46')) + head(32, 16) + l('32,22', '32,42') + l('18,8', '18,20', '25,27', '39,27', '46,20', '46,8') + l('13,8', '23,8') + l('41,8', '51,8') + l('27,46', '26,57') + l('37,46', '38,57'),
    pull_vertical: l('6,8', '58,8') + m(l('32,8', '32,2')) + head(32, 22) + l('32,28', '32,46') + l('12,9', '15,22', '25,31', '39,31', '49,22', '52,9') + m(l('20,50', '44,50')) + l('27,47', '26,58') + l('37,47', '38,58'),
    row: m(l('6,48', '28,48')) + m(l('54,40', '54,58')) + m(l('34,34', '58,34')) + head(19, 14) + l('19,21', '19,42', '36,42', '50,50') + l('19,26', '9,34', '30,34') + l('32,28', '32,40'),
    fly: m(l('22,48', '42,48')) + head(32, 14) + l('32,21', '32,43') + l('5,30', '11,22', '24,25', '40,25', '53,22', '59,30') + m('<path d="M14 38 Q32 46 50 38"/>') + l('27,44', '26,57') + l('37,44', '38,57'),
    lateral_raise: head(32, 11) + l('32,17', '32,38') + l('9,22', '55,22') + l('6,16', '6,28') + l('58,16', '58,28') + l('32,38', '25,57') + l('32,38', '39,57'),
    rear_delt: head(14, 22) + l('19,25', '40,31') + l('40,31', '36,57') + l('40,31', '46,57') + l('25,27', '22,10') + l('17,9', '27,11') + m(l('6,40', '6,34') + l('30,4', '34,8')),
    biceps: head(27, 9) + l('27,15', '27,37') + l('27,37', '22,57') + l('27,37', '32,57') + l('27,20', '27,32', '41,22') + l('39,15', '44,28'),
    triceps: m(l('44,2', '42,40')) + head(25, 10) + l('25,16', '25,38') + l('25,38', '21,58') + l('25,38', '29,58') + l('25,21', '27,32', '42,42') + l('38,44', '46,40'),
    squat: head(26, 9) + l('13,9', '13,21') + l('13,15', '38,15') + l('26,16', '22,34') + l('22,34', '39,37', '34,54', '44,54'),
    hinge: m(l('3,34', '17,34', '17,44')) + head(10, 27) + l('15,30', '36,30', '48,30', '48,50', '57,50') + c(35, 21, 7),
    knee_ext: m(l('9,12', '13,46', '32,46')) + head(19, 11) + l('19,18', '19,40', '35,40', '54,33') + m(c(54, 38, 3)),
    knee_flex: m(l('3,39', '46,39')) + head(8, 31) + l('14,33', '46,33', '40,15') + m(c(38, 11, 3)),
    calf: m(l('20,58', '20,52', '44,52', '44,58')) + head(32, 7) + l('32,13', '32,33') + l('25,17', '32,15', '39,17') + l('29,33', '29,46', '27,51') + l('35,33', '35,46', '37,51') + m(l('51,42', '51,22') + l('46,27', '51,22', '56,27')),
    abduction: head(32, 10) + l('32,16', '32,35') + l('24,30', '24,20', '40,20', '40,30') + m(l('19,38', '45,38')) + l('28,36', '15,46', '15,58') + l('36,36', '49,46', '49,58') + m(l('8,40', '4,45', '8,50') + l('56,40', '60,45', '56,50')),
    adduction: head(32, 10) + l('32,16', '32,35') + l('24,30', '24,20', '40,20', '40,30') + m(l('19,38', '45,38')) + l('28,36', '17,46', '22,58') + l('36,36', '47,46', '42,58') + m(l('4,42', '9,46', '4,50') + l('60,42', '55,46', '60,50')),
    core: m(l('3,53', '61,53')) + head(10, 44) + l('16,47', '36,47', '44,32', '55,32') + l('22,47', '24,28'),
    power: head(32, 8) + l('32,14', '32,32') + l('22,6', '32,18', '42,6') + l('32,32', '23,40', '28,48') + l('32,32', '41,40', '36,48') + m(l('12,57', '22,57') + l('28,60', '36,60') + l('42,57', '52,57')),
    balance: head(30, 8) + l('30,14', '30,34') + l('11,22', '49,22') + l('30,34', '30,58') + l('30,34', '45,40', '53,48'),
    mobility: m(l('3,58', '61,58')) + head(27, 18) + l('29,24', '34,40') + l('34,40', '50,46', '50,57') + l('34,40', '18,50', '6,57') + l('31,29', '44,8') + l('31,29', '22,44'),
    cardio: head(39, 8) + l('37,14', '30,33') + l('18,16', '25,23', '35,18', '45,24', '49,18') + l('30,33', '41,42', '36,56') + l('30,33', '20,41', '9,40'),
  };

  // Grupo de color por patrón.
  const GROUP = {
    press_horizontal: 'push', press_incline: 'push', press_vertical: 'push', fly: 'push', lateral_raise: 'push', triceps: 'push',
    pull_vertical: 'pull', row: 'pull', rear_delt: 'pull', biceps: 'pull',
    squat: 'legs', knee_ext: 'legs', knee_flex: 'legs', calf: 'legs', adduction: 'legs',
    hinge: 'glute', abduction: 'glute', core: 'core', mobility: 'core', power: 'power', balance: 'power', cardio: 'power',
  };

  const svg = pattern => `<svg viewBox="0 0 64 64" fill="none" stroke="currentColor" stroke-width="4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${P[pattern] || P.core}</svg>`;
  const tile = (pattern, cls = '') => `<div class="pict g-${GROUP[pattern] || 'core'} ${cls}">${svg(pattern)}</div>`;

  // Miniatura de ejercicio, día o entreno: mapa muscular (frente y espalda) con lo que trabaja.
  // Principales en naranja, secundarios a media intensidad. Los polígonos van una sola vez en un <defs>.
  const MUS = { Pecho: ['CHEST'], Dorsal: ['UPPER_BACK'], 'Espalda alta': ['TRAPEZIUS'], Hombro: ['FRONT_DELTOIDS'], 'Hombro posterior': ['BACK_DELTOIDS'],
    'Bíceps': ['BICEPS'], 'Tríceps': ['TRICEPS'], 'Cuádriceps': ['QUADRICEPS'], Isquios: ['HAMSTRING'], 'Glúteo': ['GLUTEAL'],
    Gemelos: ['CALVES', 'LEFT_SOLEUS', 'RIGHT_SOLEUS'], Aductores: ['ABDUCTORS', 'ABDUCTOR'], Abdomen: ['ABS', 'OBLIQUES'], Lumbar: ['LOWER_BACK'] };
  const sprite = document.createElementNS('http://www.w3.org/2000/svg', 'svg');
  sprite.setAttribute('aria-hidden', 'true');
  sprite.style.cssText = 'position:absolute;width:0;height:0;overflow:hidden';
  sprite.innerHTML = '<defs>' + ['front', 'back'].map(v => BODY_DATA[v].map(d =>
    `<g id="b${v[0]}-${d.muscle}">${d.svgPoints.map(p => `<polygon points="${p.trim()}"/>`).join('')}</g>`).join('')).join('') + '</defs>';
  document.body.appendChild(sprite);
  // Altura (min y máx) de cada músculo en cada vista, para encuadrar la zona que trabaja.
  const SPAN = {};
  ['front', 'back'].forEach(v => BODY_DATA[v].forEach(d => {
    const ys = d.svgPoints.join(' ').trim().split(/\s+/).filter((_, i) => i % 2).map(Number);
    SPAN[`${v}-${d.muscle}`] = [Math.min(...ys), Math.max(...ys)];
  }));
  const levels = (primary, secondary) => {
    const lvl = {};
    secondary.forEach(m => (MUS[m] || []).forEach(k => { lvl[k] = 1; }));
    primary.forEach(m => (MUS[m] || []).forEach(k => { lvl[k] = 2; }));
    return lvl;
  };
  const view = (v, lvl) => BODY_DATA[v].map(d => `<use href="#b${v[0]}-${d.muscle}" class="m${lvl[d.muscle] || 0}"/>`).join('');
  // Día o entreno: las dos vistas enteras.
  function bodySvg(primary = [], secondary = []) {
    const lvl = levels(primary, secondary);
    return `<svg class="body" viewBox="-3 -2 216 224" aria-hidden="true">${view('front', lvl)}<g transform="translate(110 0)">${view('back', lvl)}</g></svg>`;
  }
  // Ejercicio: la vista donde están sus músculos principales, ampliada a esa zona.
  function bodyZoom(primary = [], secondary = []) {
    const lvl = levels(primary, secondary), main = Object.keys(lvl).filter(k => lvl[k] === 2);
    const hits = v => main.filter(k => SPAN[`${v}-${k}`]).length;
    const v = hits('back') > hits('front') ? 'back' : 'front';
    const sp = main.map(k => SPAN[`${v}-${k}`]).filter(Boolean);
    const H = v === 'front' ? 200 : 220, S = 116;
    let y = sp.length ? (Math.min(...sp.map(s => s[0])) + Math.max(...sp.map(s => s[1]))) / 2 - S / 2 : 0;
    y = Math.max(-4, Math.min(H + 4 - S, y));
    const tall = sp.length && Math.max(...sp.map(s => s[1])) - Math.min(...sp.map(s => s[0])) > S - 8;
    return tall ? `<svg class="body" viewBox="-60 -4 220 ${H + 8}" aria-hidden="true">${view(v, lvl)}</svg>`
      : `<svg class="body" viewBox="-8 ${y.toFixed(1)} ${S} ${S}" aria-hidden="true">${view(v, lvl)}</svg>`;
  }
  const body = (primary, secondary, cls = '') => `<div class="pict body-tile ${cls}">${bodyZoom(primary, secondary)}</div>`;

  // Iconos para los días de rutina.
  const DAY = ['🍑', '💪', '🔥', '🦵', '⚡', '🏋️', '🎯', '🧗', '🤸', '🔋', '🫀', '⭐'];
  function dayIconFor(name = '') {
    const n = name.toLowerCase();
    if (/glúte|glute|femoral/.test(n)) return '🍑';
    if (/pierna|cuádri|quad|lower/.test(n)) return '🦵';
    if (/espalda|tirón|pull|bíceps/.test(n)) return '💪';
    if (/pecho|empuje|push|hombro/.test(n)) return '🔥';
    if (/torso|upper/.test(n)) return '💪';
    if (/full/.test(n)) return '⚡';
    return '🏋️';
  }

  // Emojis de interfaz → iconos de línea (Lucide). Los de contenido
  // (avatares, medallas, deportes, ánimo, ciclo) no están aquí y se quedan como emoji.
  const UI = {
    '🏠': 'house', '🏋️': 'dumbbell', '📋': 'clipboard-list', '🔎': 'search', '📈': 'trending-up', '⚙️': 'settings',
    '📝': 'notebook-pen', '⇄': 'arrow-left-right', '⇅': 'arrow-up-down', '📖': 'book-open', '🎬': 'book-open', '⚠️': 'triangle-alert',
    '⬆️': 'arrow-up', '➡️': 'arrow-right', '⬇️': 'arrow-down', '🆕': 'sparkles', '🔋': 'battery-charging',
    '📅': 'calendar', '🗓️': 'calendar-days', '📆': 'calendar-range', '📏': 'ruler', '💡': 'lightbulb', '✨': 'sparkles',
    '💾': 'save', '📥': 'download', '📊': 'chart-column', '🔗': 'link', '✏️': 'pencil', '🗑': 'trash-2', '⏱': 'timer',
    '📷': 'camera', '⚖️': 'scale', '⛔': 'ban', '✅': 'circle-check', '🎯': 'target', '🛟': 'life-buoy', '👥': 'users',
    '📲': 'smartphone', '🔥': 'flame', '⚡': 'zap', '💪': 'biceps-flexed', '🍽️': 'utensils', '🏆': 'trophy',
    '🐾': 'paw-print', '🧗': 'mountain', '🫀': 'heart-pulse', '⭐': 'star', '🎉': 'party-popper', '🏅': 'medal',
    '⏭': 'skip-forward', '▶': 'play', '🌱': 'sprout', '🌡️': 'thermometer', '🎛️': 'sliders-horizontal', '🔀': 'shuffle',
    '🦵': 'footprints', '🤸': 'rocket', '🧘': 'wind',
    '🏃': 'footprints', '🥾': 'mountain', '🚴': 'bike', '🏊': 'waves', '🎾': 'volleyball', '🏸': 'volleyball', '⚽': 'goal',
    '👯': 'users', '💃': 'music', '🍃': 'signal-low', '💨': 'signal-medium', '🌋': 'signal-high',
    '☀️': 'sun', '🌙': 'moon',
    '😴': 'battery-low', '😐': 'battery-medium', '🙂': 'battery-full', '🤩': 'zap',
  };
  const TINT = { flame: 'hot', sparkles: 'hot', 'triangle-alert': 'warn', lightbulb: 'warn', trophy: 'warn', medal: 'warn',
    ban: 'bad', 'circle-check': 'ok', 'trending-up': 'ok', 'arrow-up': 'ok', sprout: 'ok' };
  const uiSvg = name => `<svg class="ei${TINT[name] ? ' t-' + TINT[name] : ''}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${LUCIDE[name]}</svg>`;
  const base = s => s.replace(/️/g, '');
  const KEYS = Object.keys(UI).map(base).sort((a, b) => b.length - a.length);
  const UIB = Object.fromEntries(Object.entries(UI).map(([k, v]) => [base(k), v]));
  // Sin tocar las secuencias con ZWJ (🏋️‍♀️) ni los modificadores de género.
  const RE = new RegExp(`(?:${KEYS.map(k => k.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')).join('|')})\\uFE0F?(?![\\uFE0F\\u200D])`, 'gu');
  const SKIP = 'textarea, option, select, script, style, svg, .emo, .mi, .avatars, .emojis';
  const escT = s => s.replace(/[&<>]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;' }[c]));
  function upgrade(root) {
    if (!root) return;
    const tw = document.createTreeWalker(root, NodeFilter.SHOW_TEXT), nodes = [];
    for (let n; (n = tw.nextNode());) {
      RE.lastIndex = 0;
      if (RE.test(n.data) && !n.parentElement.closest(SKIP)) nodes.push(n);
    }
    nodes.forEach(n => {
      const tpl = document.createElement('template');
      tpl.innerHTML = escT(n.data).replace(RE, m => uiSvg(UIB[base(m)]));
      n.replaceWith(tpl.content);
    });
  }

  return { svg, tile, P, GROUP, DAY, dayIconFor, upgrade, body, bodySvg, ui: uiSvg };
})();
