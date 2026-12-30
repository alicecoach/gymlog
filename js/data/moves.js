// Animaciones propias de «Cómo se hace» para los ejercicios sin ilustración.
// Una figura de pictograma (cabeza y extremidades gruesas y redondeadas) que va de la posición
// inicial a la final y vuelve. Cada movimiento se define con dos posturas (A y B): la cadera, el
// ángulo del tronco y dónde están las manos y los pies; los codos y las rodillas salen solos
// (cinemática inversa de dos segmentos). Todo se genera como SVG animado (SMIL), sin imágenes.
const Moves = (() => {
  const L = { torso: 30, neck: 11, ua: 17, fa: 15, th: 22, sh: 21, ft: 8 };
  const rad = d => d * Math.PI / 180;
  const add = (p, a, l) => [p[0] + l * Math.cos(rad(a)), p[1] + l * Math.sin(rad(a))];
  const off = (p, d) => [p[0] + d[0], p[1] + d[1]];
  // Dos segmentos (muslo-pierna, brazo-antebrazo): dónde queda la articulación del medio.
  function ik(a, b, l1, l2, bend) {
    const dx = b[0] - a[0], dy = b[1] - a[1];
    let d = Math.hypot(dx, dy), t = b;
    const max = l1 + l2 - 0.01;
    if (d > max) { t = [a[0] + dx / d * max, a[1] + dy / d * max]; d = max; }
    const ang = Math.atan2(dy, dx), c = Math.max(-1, Math.min(1, (l1 * l1 + d * d - l2 * l2) / (2 * l1 * d)));
    const al = Math.acos(c) * bend;
    return [[a[0] + l1 * Math.cos(ang + al), a[1] + l1 * Math.sin(ang + al)], t];
  }

  // ---------- figura de perfil (mira a la derecha) ----------
  function sidePose(K) {
    const P = { hip: K.hip };
    P.sh = add(K.hip, K.torso, L.torso);
    P.head = add(P.sh, K.torso + (K.tilt || 0), L.neck);
    const hand = K.hand || (K.handS && off(P.sh, K.handS)) || (K.handH && off(K.hip, K.handH)) || off(P.sh, [1.5, 31.5]);
    [P.el, P.hand] = ik(P.sh, hand, L.ua, L.fa, K.eb ?? 1);
    [P.kn, P.an] = ik(K.hip, K.foot, L.th, L.sh, K.kb ?? -1);
    P.toe = K.toe || add(P.an, K.fa ?? 0, L.ft);
    if (K.foot2) { [P.kn2, P.an2] = ik(K.hip, K.foot2, L.th, L.sh, K.kb2 ?? K.kb ?? -1); P.toe2 = K.toe2 || add(P.an2, K.fa2 ?? 0, L.ft); }
    if (K.hand2 || K.handS2) { [P.el2, P.hand2] = ik(P.sh, K.hand2 || off(P.sh, K.handS2), L.ua, L.fa, K.eb2 ?? K.eb ?? 1); }
    // Torso: hombro → punto del pecho (resalte de pecho/espalda) y mitad baja (abdomen).
    P.chest = add(P.sh, K.torso + 180, 12);
    P.belly = add(K.hip, K.torso, 12);
    return P;
  }
  const SIDE_SEGS = [
    // [desde, hasta, grosor, capa] · capa 0 = lado lejano (atenuado)
    ['kn2', 'hip', 10, 0, 'thigh'], ['kn2', 'an2', 9, 0, 'shin'], ['an2', 'toe2', 7, 0, 'foot'],
    ['sh', 'el2', 8.5, 0, 'uarm'], ['el2', 'hand2', 7.5, 0, 'farm'],
    ['hip', 'kn', 10.5, 1, 'thigh'], ['kn', 'an', 9.5, 1, 'shin'], ['an', 'toe', 7, 1, 'foot'],
    ['hip', 'sh', 14, 1, 'torso'],
    ['sh', 'el', 9, 2, 'uarm'], ['el', 'hand', 8, 2, 'farm'],
  ];

  // ---------- figura de frente (simétrica) ----------
  function frontPose(K) {
    const P = {}, c = 60;
    [1, -1].forEach(s => {
      const k = s > 0 ? '' : 'L', mx = p => [c + s * p[0], p[1]];
      P['sh' + k] = [c + s * K.sw, K.shY];
      P['hp' + k] = [c + s * K.hw, K.hipY];
      [P['el' + k], P['hand' + k]] = ik(P['sh' + k], mx(K.hand), L.ua, L.fa, (K.eb ?? -1) * s);
      if (K.knee) { P['kn' + k] = mx(K.knee); P['an' + k] = mx(K.foot); }
      else { P['an' + k] = mx(K.foot); P['kn' + k] = [(P['hp' + k][0] + P['an' + k][0]) / 2, (P['hp' + k][1] + P['an' + k][1]) / 2]; } // de pie: piernas rectas
    });
    P.head = [c, K.shY - 14];
    P.neck = [c, K.shY - 4];
    P.mid = [c, K.shY];
    return P;
  }
  const FRONT_SEGS = [
    ['hp', 'kn', 10.5, 1, 'thigh'], ['kn', 'an', 9.5, 1, 'shin'], ['hpL', 'knL', 10.5, 1, 'thigh'], ['knL', 'anL', 9.5, 1, 'shin'],
    ['shL', 'sh', 11, 1, 'torso'], ['hpL', 'hp', 11, 1, 'torso'], ['neck', 'mid', 8, 1, 'torso'],
    ['sh', 'el', 9, 2, 'uarm'], ['el', 'hand', 8, 2, 'farm'], ['shL', 'elL', 9, 2, 'uarm'], ['elL', 'handL', 8, 2, 'farm'],
  ];

  // ---------- movimientos ----------
  // A y B: posturas. props: decorado fijo. dyn: decorado que sigue a un punto (disco, mancuerna, cable…).
  // hl: qué se resalta en lima (lo que trabaja).
  const stand = { hip: [58, 68.5], torso: -88, foot: [60, 110] };
  const bench = (x, y, w) => [{ rect: [x, y, w, 6, 3] }, { rect: [x + 4, y + 6, 4, 110 - y - 6, 1] }, { rect: [x + w - 8, y + 6, 4, 110 - y - 6, 1] }];
  const seat = (x, y) => [{ rect: [x - 12, y, 24, 6, 3] }, { rect: [x - 2, y + 6, 4, 110 - y - 6, 1] }];
  const M = {
    squat: { A: { hip: [57, 68], torso: -86, foot: [62, 110], handS: [7, 5] }, B: { hip: [40, 88], torso: -50, foot: [62, 110], handS: [7, 5] },
      dyn: [{ circle: 'sh', r: 5.5, at: [-3, -3], cls: 'pad' }], hl: ['thigh', 'glute'] },
    goblet: { A: { hip: [57, 68], torso: -87, foot: [62, 110], handS: [9, 10] }, B: { hip: [41, 88], torso: -58, foot: [62, 110], handS: [9, 10] },
      dyn: [{ circle: 'hand', r: 5, cls: 'plate' }], hl: ['thigh', 'glute'] },
    lunge: { A: { hip: [55, 69], torso: -89, foot: [70, 110], foot2: [36, 105], toe2: [43, 110], kb2: 1, handS: [1, 31] },
      B: { hip: [53, 90], torso: -89, foot: [70, 110], foot2: [36, 105], toe2: [43, 110], kb2: 1, handS: [1, 31] },
      dyn: [{ circle: 'hand', r: 4.5, cls: 'plate' }], hl: ['thigh', 'glute'] },
    bulgarian: { A: { hip: [56, 69], torso: -86, foot: [68, 110], foot2: [22, 92], toe2: [15, 90], kb2: 1, handS: [1, 31] },
      B: { hip: [49, 87], torso: -80, foot: [68, 110], foot2: [22, 92], toe2: [15, 90], kb2: 1, handS: [1, 31] },
      props: bench(4, 95, 28), dyn: [{ circle: 'hand', r: 4.5, cls: 'plate' }], hl: ['thigh', 'glute'] },
    rdl: { A: { ...stand, foot: [62, 110], handS: [1.5, 31.5] }, B: { hip: [46, 72], torso: -16, foot: [62, 110], handS: [0, 31.5] },
      dyn: [{ circle: 'hand', r: 9, cls: 'plate' }], hl: ['thigh', 'glute'] },
    hipthrust: { A: { hip: [66, 99], torso: 197, foot: [88, 110], kb: 1, handH: [2, -6], tilt: -25 },
      B: { hip: [63, 86], torso: 180, foot: [88, 110], kb: 1, handH: [2, -6], tilt: -35 },
      props: [{ rect: [4, 86, 30, 6, 3] }, { rect: [6, 92, 26, 18, 2] }], dyn: [{ circle: 'hip', r: 9, at: [0, -10], cls: 'plate' }], hl: ['glute', 'thigh'] },
    shoulderpress: { A: { hip: [54, 86], torso: -92, foot: [80, 110], handS: [5, -30] }, B: { hip: [54, 86], torso: -92, foot: [80, 110], handS: [8, -3] },
      props: [...seat(54, 92), { rect: [40, 46, 6, 46, 3] }], dyn: [{ circle: 'hand', r: 4.5, cls: 'plate' }], hl: ['shoulder'], eb: 1 },
    chestpress: { A: { hip: [50, 86], torso: -96, foot: [78, 110], handS: [32, 4] }, B: { hip: [50, 86], torso: -96, foot: [78, 110], handS: [10, 5] },
      props: [...seat(50, 92), { rect: [35, 48, 6, 44, 3] }], dyn: [{ circle: 'hand', r: 3.5, cls: 'plate' }], hl: ['chest'] },
    bench: { A: { hip: [74, 88], torso: 180, foot: [94, 110], kb: 1, hand: [45, 57], eb: -1 }, B: { hip: [74, 88], torso: 180, foot: [94, 110], kb: 1, hand: [47, 79], eb: -1 },
      props: bench(22, 94, 62), dyn: [{ circle: 'hand', r: 9, cls: 'plate' }], hl: ['chest'] },
    row: { A: { hip: [44, 88], torso: -70, foot: [86, 101], kb: 1, hand: [88, 72], fa: -70 }, B: { hip: [44, 88], torso: -92, foot: [86, 101], kb: 1, hand: [56, 76], eb: 1, fa: -70 },
      props: [{ rect: [30, 94, 26, 5, 2] }, { rect: [90, 88, 5, 22, 2] }], dyn: [{ cable: [100, 88], to: 'hand' }, { circle: 'hand', r: 3, cls: 'plate' }], hl: ['back'] },
    bentrow: { A: { hip: [50, 71], torso: -22, foot: [62, 110], handS: [0, 31] }, B: { hip: [50, 71], torso: -22, foot: [62, 110], handS: [-7, 13], eb: 1 },
      dyn: [{ circle: 'hand', r: 8, cls: 'plate' }], hl: ['back'] },
    pulldown: { A: { hip: [52, 86], torso: -97, foot: [78, 110], hand: [56, 22] }, B: { hip: [52, 86], torso: -100, foot: [78, 110], hand: [58, 52], eb: 1 },
      props: [...seat(52, 92), { circle: [70, 79], r: 4.5 }], dyn: [{ cable: [56, 0], to: 'hand' }, { circle: 'hand', r: 3, cls: 'plate' }], hl: ['back'] },
    facepull: { A: { ...stand, torso: -90, hand: [88, 40] }, B: { ...stand, torso: -90, hand: [62, 31], eb: -1 },
      dyn: [{ cable: [118, 40], to: 'hand' }, { circle: 'hand', r: 3, cls: 'plate' }], hl: ['shoulder'] },
    calf: { A: { hip: [60, 68.5], torso: -89, foot: [62, 110], toe: [71, 110], handS: [1, 31] }, B: { hip: [61.5, 61], torso: -89, foot: [63.5, 102.5], toe: [71, 110], handS: [1, 31] },
      props: [{ rect: [56, 110, 22, 4, 1] }], dyn: [{ circle: 'hand', r: 4.5, cls: 'plate' }], hl: ['shin'] },
    curl: { A: { ...stand, handS: [2, 31.5] }, B: { ...stand, handS: [11, 5], eb: 1 }, dyn: [{ circle: 'hand', r: 4.5, cls: 'plate' }], hl: ['uarm'] },
    preacher: { A: { hip: [46, 86], torso: -90, foot: [74, 110], hand: [69, 79] }, B: { hip: [46, 86], torso: -90, foot: [74, 110], hand: [65, 55], eb: 1 },
      props: [...seat(46, 92), { line: [55, 64, 74, 83], w: 9 }], dyn: [{ circle: 'hand', r: 3.5, cls: 'plate' }], hl: ['uarm'] },
    pushdown: { A: { ...stand, torso: -84, hand: [73, 50], eb: 1 }, B: { ...stand, torso: -84, hand: [65, 71], eb: 1 },
      dyn: [{ cable: [78, 0], to: 'hand' }, { circle: 'hand', r: 3, cls: 'plate' }], hl: ['uarm'] },
    overhead: { A: { ...stand, handS: [-12, -6], eb: -1 }, B: { ...stand, handS: [2, -31], eb: -1 }, dyn: [{ circle: 'hand', r: 5, cls: 'plate' }], hl: ['uarm'] },
    // De frente
    lateral: { front: true, A: { shY: 38, sw: 12, hipY: 68, hw: 7, hand: [16, 69], eb: 1, foot: [9, 110] }, B: { shY: 38, sw: 12, hipY: 68, hw: 7, hand: [44, 41], eb: 1, foot: [9, 110] },
      dyn: [{ circle: 'hand', r: 4, cls: 'plate' }, { circle: 'handL', r: 4, cls: 'plate' }], hl: ['shoulder'] },
    fly: { front: true, A: { shY: 50, sw: 12, hipY: 82, hw: 8, hand: [43, 47], eb: 1, knee: [12, 90], foot: [13, 110] }, B: { shY: 50, sw: 12, hipY: 82, hw: 8, hand: [6, 45], eb: 1, knee: [12, 90], foot: [13, 110] },
      props: [{ rect: [44, 82, 32, 6, 3] }], dyn: [{ circle: 'hand', r: 3.5, cls: 'plate' }, { circle: 'handL', r: 3.5, cls: 'plate' }], hl: ['chest'] },
    reardelt: { front: true, back: true, A: { shY: 50, sw: 12, hipY: 82, hw: 8, hand: [8, 46], eb: 1, knee: [12, 90], foot: [13, 110] }, B: { shY: 50, sw: 12, hipY: 82, hw: 8, hand: [44, 48], eb: 1, knee: [12, 90], foot: [13, 110] },
      props: [{ rect: [44, 82, 32, 6, 3] }], dyn: [{ circle: 'hand', r: 3.5, cls: 'plate' }, { circle: 'handL', r: 3.5, cls: 'plate' }], hl: ['shoulder'] },
    abduct: { front: true, A: { shY: 50, sw: 12, hipY: 82, hw: 8, hand: [18, 82], eb: 1, knee: [11, 88], foot: [12, 110] }, B: { shY: 50, sw: 12, hipY: 82, hw: 8, hand: [18, 82], eb: 1, knee: [28, 88], foot: [30, 110] },
      props: [{ rect: [44, 82, 32, 6, 3] }], dyn: [{ circle: 'kn', r: 4, at: [5, 0], cls: 'pad' }, { circle: 'knL', r: 4, at: [-5, 0], cls: 'pad' }], hl: ['glute'] },
    adduct: { front: true, A: { shY: 50, sw: 12, hipY: 82, hw: 8, hand: [18, 82], eb: 1, knee: [28, 88], foot: [30, 110] }, B: { shY: 50, sw: 12, hipY: 82, hw: 8, hand: [18, 82], eb: 1, knee: [10, 88], foot: [11, 110] },
      props: [{ rect: [44, 82, 32, 6, 3] }], dyn: [{ circle: 'kn', r: 4, at: [-5, 0], cls: 'pad' }, { circle: 'knL', r: 4, at: [5, 0], cls: 'pad' }], hl: ['thigh'] },
  };
  // eb y otras opciones a nivel de movimiento se aplican a las dos posturas.
  Object.values(M).forEach(m => ['eb'].forEach(k => { if (m[k] !== undefined) { m.A[k] ??= m[k]; m.B[k] ??= m[k]; } }));

  // Qué animación lleva cada ejercicio (solo los que no tienen ilustración de Everkinetic).
  const BY_ID = {
    squat: ['hs-v-squat', 'hs-super-squat', 'hs-pendulum-x', 'hs-reverse-v', 'hs-belt-squat', 'mm-pendulum', 'mm-belt-squat', 'g-pendulum', 'hs-gb-squat'],
    goblet: ['g-goblet-squat', 'g-air-squat'],
    lunge: ['hs-squat-lunge', 'mm-squat-lunge', 'g-db-lunge', 'g-reverse-lunge', 'g-walking-lunge'],
    bulgarian: ['g-bulgarian'],
    rdl: ['hs-multisquat-rdl', 'g-kb-deadlift'],
    hipthrust: ['hs-glute-drive', 'g-hip-thrust', 'g-hip-thrust-machine', 'g-db-hip-thrust'],
    shoulderpress: ['hs-iso-shoulder', 'hss-shoulder-press', 'mts-iso-shoulder', 'mu-conv-shoulder', 'mm-shoulder-press', 'g-db-shoulder', 'g-machine-shoulder', 'g-arnold'],
    chestpress: ['hs-chest-back-press'],
    bench: ['hs-iso-horizontal-bench', 'mm-supine-bench', 'g-db-floor-press'],
    row: ['hs-chest-back-row', 'hs-iso-high-row', 'mm-high-row', 'g-band-row'],
    bentrow: ['hs-iso-tbar', 'hs-tbar', 'mm-tbar', 'g-db-row', 'g-kb-row'],
    pulldown: ['hss-fixed-pulldown', 'g-band-pulldown'],
    facepull: ['g-face-pull', 'g-band-face-pull'],
    calf: ['g-db-calf', 'g-sl-calf'],
    preacher: ['hs-seated-biceps', 'mm-biceps'],
    pushdown: ['g-band-pushdown'],
    overhead: ['g-overhead-ext'],
    lateral: ['hs-lateral-raise', 'hss-lateral-raise', 'mu-lateral-raise', 'mm-lateral-raise', 'g-cable-lateral', 'g-lean-lateral', 'g-band-lateral'],
    fly: ['hs-super-fly', 'hss-pec-fly', 'mu-pec-fly', 'g-pec-deck'],
    reardelt: ['hss-rear-delt', 'mu-rear-delt'],
  };
  const FOR = {};
  Object.entries(BY_ID).forEach(([k, ids]) => ids.forEach(id => { FOR[id] = k; }));
  // Abductoras/aductoras de máquina, por nombre (hay varias marcas).
  const forExercise = ex => FOR[ex.id] || (ex.pattern === 'abduction' && /máquina|machine|abduct/i.test(ex.name + ex.id) && !/goma|band|cable|polea/i.test(ex.name) ? 'abduct'
    : ex.pattern === 'adduction' && /máquina|machine|adduct/i.test(ex.name + ex.id) && !/goma|band|cable|polea/i.test(ex.name) ? 'adduct' : null);

  // ---------- render ----------
  const N = 40, DUR = 3.2;
  const ease = t => t * t * (3 - 2 * t);
  // Fase del ciclo → mezcla entre A (0) y B (1): pausa en A, sube, pausa en B, baja.
  const mixAt = f => { const t = f / N; return t < .12 ? 0 : t < .5 ? ease((t - .12) / .38) : t < .62 ? 1 : ease(1 - (t - .62) / .38); };
  const lerpK = (A, B, m) => {
    const o = {};
    Object.keys(A).forEach(k => {
      const a = A[k], b = B[k] ?? a;
      o[k] = Array.isArray(a) ? a.map((v, i) => v + (b[i] - v) * m) : typeof a === 'number' ? a + (b - a) * m : a;
    });
    return o;
  };
  const r1 = v => Math.round(v * 10) / 10;
  // Un atributo animado (o fijo si no cambia).
  const anim = (name, vals) => {
    const same = vals.every(v => v === vals[0]);
    return same ? { attr: `${name}="${vals[0]}"`, kids: '' } : { attr: `${name}="${vals[0]}"`, kids: `<animate attributeName="${name}" dur="${DUR}s" repeatCount="indefinite" values="${vals.join(';')}"/>` };
  };
  function line(frames, a, b, w, cls) {
    if (!frames[0][a] || !frames[0][b]) return '';
    const parts = [['x1', p => p[a][0]], ['y1', p => p[a][1]], ['x2', p => p[b][0]], ['y2', p => p[b][1]]].map(([n, g]) => anim(n, frames.map(p => r1(g(p)))));
    return `<line class="${cls}" stroke-width="${w}" ${parts.map(x => x.attr).join(' ')}>${parts.map(x => x.kids).join('')}</line>`;
  }
  function circle(frames, at, d, r, cls) {
    const parts = [['cx', p => p[at][0] + d[0]], ['cy', p => p[at][1] + d[1]]].map(([n, g]) => anim(n, frames.map(p => r1(g(p)))));
    return `<circle class="${cls}" r="${r}" ${parts.map(x => x.attr).join(' ')}>${parts.map(x => x.kids).join('')}</circle>`;
  }

  function svg(key) {
    const m = M[key];
    if (!m) return '';
    const pose = m.front ? frontPose : sidePose;
    const frames = Array.from({ length: N + 1 }, (_, f) => pose(lerpK(m.A, m.B, mixAt(f))));
    const hl = new Set(m.hl || []);
    const segCls = (name, layer) => (hl.has(name) || (name === 'torso' && false) ? 'mv-hl' : 'mv-fig') + (layer === 0 ? ' mv-far' : '');
    let s = `<line class="mv-ground" x1="0" y1="110.5" x2="120" y2="110.5"/>`;
    (m.props || []).forEach(p => {
      if (p.rect) s += `<rect class="mv-prop" x="${p.rect[0]}" y="${p.rect[1]}" width="${p.rect[2]}" height="${p.rect[3]}" rx="${p.rect[4] || 0}"/>`;
      if (p.circle) s += `<circle class="mv-prop" cx="${p.circle[0]}" cy="${p.circle[1]}" r="${p.r}"/>`;
      if (p.line) s += `<line class="mv-prop-l" stroke-width="${p.w || 6}" x1="${p.line[0]}" y1="${p.line[1]}" x2="${p.line[2]}" y2="${p.line[3]}"/>`;
    });
    // Cables por detrás de la figura.
    (m.dyn || []).filter(d => d.cable).forEach(d => {
      frames.forEach(p => { p._c = d.cable; });
      s += line(frames, '_c', d.to, 1.6, 'mv-cable');
    });
    const segs = m.front ? FRONT_SEGS : SIDE_SEGS;
    segs.filter(x => x[3] === 0).forEach(([a, b, w, l, name]) => { s += line(frames, a, b, w, segCls(name, l)); });
    // Lado cercano: piernas y tronco; resaltes del tronco; cabeza; brazos.
    if (m.front) { const p = frames[0]; s += `<polygon class="mv-torso" points="${['shL', 'sh', 'hp', 'hpL'].map(k => p[k].map(r1).join(',')).join(' ')}"/>`; }
    segs.filter(x => x[3] === 1).forEach(([a, b, w, l, name]) => { s += line(frames, a, b, w, segCls(name, l)); });
    if (!m.front) {
      if (hl.has('chest') || hl.has('back')) s += line(frames, 'sh', 'chest', 14, 'mv-hl');
      if (hl.has('glute')) s += circle(frames, 'hip', [0, 0], 7.2, 'mv-hl-f');
      if (hl.has('shoulder')) s += circle(frames, 'sh', [0, 0], 6, 'mv-hl-f');
    } else {
      if (hl.has('chest')) s += `<line class="mv-hl" stroke-width="9" x1="${60 - m.A.sw + 3}" y1="${m.A.shY + 6}" x2="${60 + m.A.sw - 3}" y2="${m.A.shY + 6}"/>`;
      if (hl.has('shoulder')) { s += circle(frames, 'sh', [0, 0], 6, 'mv-hl-f'); s += circle(frames, 'shL', [0, 0], 6, 'mv-hl-f'); }
      if (hl.has('glute')) { s += circle(frames, 'hp', [0, 0], 6, 'mv-hl-f'); s += circle(frames, 'hpL', [0, 0], 6, 'mv-hl-f'); }
    }
    s += circle(frames, 'head', [0, 0], 7.5, 'mv-head');
    segs.filter(x => x[3] === 2).forEach(([a, b, w, l, name]) => { s += line(frames, a, b, w, segCls(name, l)); });
    (m.dyn || []).filter(d => d.circle).forEach(d => { s += circle(frames, d.circle, d.at || [0, 0], d.r, 'mv-' + (d.cls || 'plate')); });
    return `<svg class="mv-svg" viewBox="0 0 120 120" aria-hidden="true">${s}</svg>`;
  }
  const html = ex => {
    const k = forExercise(ex);
    return k ? `<div class="demo mv" role="img" aria-label="Cómo se hace: animación del movimiento">${svg(k)}</div>
      <small class="demo-credit">Animación orientativa del movimiento${M[k].back ? ' (de espaldas a la máquina)' : ''}</small>` : '';
  };
  return { svg, html, forExercise, keys: Object.keys(M) };
})();
