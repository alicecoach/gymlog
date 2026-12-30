// El otro nombre de cada ejercicio: en el gimnasio unas máquinas llevan el nombre en inglés y
// otras en castellano. Las de marca (Hammer Strength, Matrix…) se traducen al castellano; las
// genéricas llevan el nombre con el que suelen aparecer en inglés. Sale en pequeño debajo del nombre
// y también sirve para buscar.
const Names = (() => {
  // Genéricos: nombre habitual en inglés.
  const EN = {
    'g-bench': 'Barbell Bench Press', 'g-db-incline': 'Incline Dumbbell Press', 'g-smith-incline': 'Smith Machine Incline Press',
    'g-db-shoulder': 'Dumbbell Shoulder Press', 'g-dips': 'Parallel Bar Dips', 'g-cable-fly': 'Cable Crossover', 'g-pullup': 'Pull-ups',
    'g-negative-pullup': 'Negative Pull-up', 'g-cable-row': 'Seated Cable Row', 'g-db-row': 'Dumbbell Row', 'g-face-pull': 'Cable Face Pull',
    'g-db-lateral': 'Dumbbell Lateral Raise', 'g-cable-lateral': 'Cable Lateral Raise', 'g-db-curl': 'Dumbbell Curl', 'g-cable-curl': 'Cable Curl',
    'g-hammer-curl': 'Hammer Curl', 'g-pushdown': 'Triceps Pushdown', 'g-overhead-ext': 'Overhead Cable Triceps Extension',
    'g-squat': 'Barbell Back Squat', 'g-smith-squat': 'Smith Machine Squat', 'g-bulgarian': 'Bulgarian Split Squat', 'g-rdl': 'Romanian Deadlift',
    'g-hip-thrust': 'Barbell Hip Thrust', 'g-band-walk': 'Banded Lateral Walk', 'g-standing-calf': 'Smith Machine Standing Calf Raise',
    'g-hip-thrust-machine': 'Hip Thrust Machine', 'g-prone-curl': 'Lying Leg Curl', 'g-standing-abductor': 'Standing Hip Abduction',
    'g-lat-pulldown': 'Lat Pulldown', 'g-pec-deck': 'Pec Deck · Chest Fly', 'g-machine-shoulder': 'Shoulder Press Machine',
    'g-db-rear-fly': 'Dumbbell Rear Delt Fly', 'g-pendulum': 'Pendulum Squat', 'g-leg-press-45': '45° Leg Press',
    'g-leg-ext-uni': 'Single-Leg Extension', 'g-seated-calf': 'Seated Calf Raise', 'g-pushup': 'Push-ups', 'g-incline-pushup': 'Incline Push-ups',
    'g-db-bench': 'Dumbbell Bench Press', 'g-db-floor-press': 'Dumbbell Floor Press', 'g-db-squeeze': 'Dumbbell Squeeze Press',
    'g-db-fly': 'Dumbbell Fly', 'g-db-incline-fly': 'Incline Dumbbell Fly', 'g-band-fly': 'Band Chest Fly', 'g-kb-press': 'Single-Arm Kettlebell Press',
    'g-pike-pushup': 'Pike Push-ups', 'g-db-front-raise': 'Dumbbell Front Raise', 'g-lean-lateral': 'Leaning Lateral Raise',
    'g-band-lateral': 'Band Lateral Raise', 'g-incline-y': 'Incline Y Raise', 'g-band-face-pull': 'Band Face Pull',
    'g-chest-supported-row': 'Chest-Supported Dumbbell Row', 'g-kb-row': 'Single-Arm Kettlebell Row', 'g-renegade-row': 'Renegade Row',
    'g-inverted-row': 'Inverted Row', 'g-band-row': 'Band Row', 'g-band-pulldown': 'Band Pulldown', 'g-assisted-pullup': 'Band-Assisted Pull-up',
    'g-db-pullover': 'Dumbbell Pullover', 'g-incline-db-curl': 'Incline Dumbbell Curl', 'g-concentration-curl': 'Concentration Curl',
    'g-band-curl': 'Band Curl', 'g-db-overhead-ext': 'Overhead Dumbbell Triceps Extension', 'g-db-kickback': 'Dumbbell Triceps Kickback',
    'g-band-pushdown': 'Band Triceps Pushdown', 'g-air-squat': 'Bodyweight Squat', 'g-goblet-squat': 'Goblet Squat', 'g-db-lunge': 'Dumbbell Lunge',
    'g-reverse-lunge': 'Reverse Lunge', 'g-walking-lunge': 'Walking Lunge', 'g-lateral-lunge': 'Lateral Lunge', 'g-wall-sit': 'Wall Sit',
    'g-db-rdl': 'Dumbbell Romanian Deadlift', 'g-kb-deadlift': 'Kettlebell Deadlift', 'g-glute-bridge': 'Glute Bridge',
    'g-sl-glute-bridge': 'Single-Leg Glute Bridge', 'g-db-hip-thrust': 'Dumbbell Hip Thrust', 'g-donkey-kick': 'Donkey Kick',
    'g-side-lying-abd': 'Side-Lying Hip Abduction', 'g-copenhagen': 'Copenhagen Plank', 'g-copenhagen-elbow': 'Copenhagen Plank (forearm)',
    'g-nordic': 'Nordic Curl', 'g-ball-curl': 'Stability Ball Leg Curl', 'g-db-calf': 'Dumbbell Standing Calf Raise',
    'g-sl-calf': 'Single-Leg Calf Raise', 'g-bench-dips': 'Bench Dips', 'g-machine-dip': 'Seated Dip Machine', 'g-diamond-pushup': 'Diamond Push-ups',
    'g-close-pushup': 'Close-Grip Push-ups', 'g-db-skull': 'Dumbbell Skull Crusher', 'g-ez-skull': 'EZ-Bar Skull Crusher',
    'g-dead-hang': 'Dead Hang', 'g-scap-pullup': 'Scapular Pull-up', 'g-flexed-hang': 'Flexed-Arm Hang', 'g-superman': 'Superman',
  };

  // Máquinas de marca: del inglés al castellano, por frases (las más largas primero).
  const ES = [
    ['Super Incline Press', 'Press muy inclinado'], ['Incline Bench Press', 'Press de banca inclinado'], ['Vertical Chest Press', 'Press de pecho vertical'],
    ['Diverging Lat Pulldown', 'Jalón divergente'], ['Diverging Seated Row', 'Remo sentado divergente'], ['Linear Hack Press', 'Prensa hack lineal'],
    ['Assisted Nordic Ham', 'Nórdico asistido'], ['Standing Calf', 'Gemelo de pie'], ['Calf Extension', 'Gemelo en prensa'], ['Pectoral Fly', 'Aperturas de pecho'],
    ['Glute Trainer', 'Máquina de glúteo'], ['Hip and Glute', 'Cadera y glúteo'], ['Hip Abduction', 'Abductores'], ['Hip Adduction', 'Aductores'], ['Triceps Press', 'Press de tríceps'], ['Incline Chest Press', 'Press de pecho inclinado'], ['Incline Press', 'Press inclinado'],
    ['Decline Chest Press', 'Press de pecho declinado'], ['Decline Press', 'Press declinado'], ['Horizontal Bench Press', 'Press de banca horizontal'],
    ['Bench Press', 'Press de banca'], ['Wide Chest', 'Press de pecho abierto'], ['Converging Chest Press', 'Press de pecho convergente'],
    ['Chest Press', 'Press de pecho'], ['Converging Shoulder Press', 'Press de hombro convergente'], ['Shoulder Press', 'Press de hombro'],
    ['Front Lat Pulldown', 'Jalón al frente'], ['Front Pulldown', 'Jalón al frente'], ['Wide Pulldown', 'Jalón abierto'], ['Lat Pulldown', 'Jalón al pecho'],
    ['Fixed Pulldown', 'Jalón fijo'], ['Pulldown', 'Jalón'], ['Incline Lever Row', 'Remo inclinado con palanca'], ['T-Bar Row', 'Remo en T'],
    ['Low Row', 'Remo bajo'], ['High Row', 'Remo alto'], ['D.Y. Row', 'Remo D.Y.'], ['Seated Row', 'Remo sentado'], ['Row', 'Remo'],
    ['Linear Leg Press', 'Prensa lineal'], ['Horizontal Leg Press', 'Prensa horizontal'], ['Leg Press', 'Prensa de piernas'], ['Hack Press', 'Prensa hack'],
    ['Linear Hack Press', 'Prensa hack lineal'], ['Reverse V-Squat', 'Sentadilla en V inversa'], ['V-Squat', 'Sentadilla en V'],
    ['Pendulum-X Squat', 'Sentadilla péndulo X'], ['Pendulum Squat', 'Sentadilla péndulo'], ['Belt Squat', 'Sentadilla con cinturón'],
    ['Super Squat Press', 'Sentadilla Super Squat'], ['Squat Lunge', 'Sentadilla-zancada'], ['Hack Squat', 'Sentadilla hack'],
    ['Leg Extension', 'Extensión de cuádriceps'], ['Kneeling Leg Curl', 'Curl femoral de rodillas'], ['Seated Leg Curl', 'Curl femoral sentado'],
    ['Lying Leg Curl', 'Curl femoral tumbado'], ['Prone Leg Curl', 'Curl femoral tumbado'], ['Leg Curl', 'Curl femoral'], ['Nordic Ham', 'Curl nórdico'],
    ['Assisted Nordic', 'Nórdico asistido'], ['Seated Calf Raise', 'Gemelo sentado'], ['Seated Calf', 'Gemelo sentado'], ['Decline Pec Fly', 'Aperturas declinadas'], ['Decline Bench Press', 'Press declinado'], ['Standing Calf Raise', 'Gemelo de pie'],
    ['Horizontal Calf', 'Gemelo horizontal'], ['Calf Raise', 'Elevación de gemelos'], ['Calf', 'Gemelo'], ['Super Fly', 'Aperturas'],
    ['Decline Fly', 'Aperturas declinadas'], ['Pec Fly', 'Aperturas de pecho'], ['Rear Delt', 'Deltoides posterior'], ['Pullover', 'Pullover'],
    ['Lateral Raise', 'Elevaciones laterales'], ['Seated Biceps', 'Curl de bíceps sentado'], ['Biceps Curl', 'Curl de bíceps'], ['Biceps', 'Curl de bíceps'],
    ['Triceps Extension', 'Extensión de tríceps'], ['Triceps', 'Tríceps'], ['Seated Dip', 'Fondos sentado'], ['Assist Dip Chin', 'Fondos y dominadas asistidas'],
    ['Assisted Dip', 'Fondos asistidos'], ['Dip', 'Fondos'], ['Glute Drive', 'Empuje de cadera'], ['Hip Thrust', 'Hip thrust'],
    ['Glute', 'Glúteo'], ['Hip Abductor', 'Abductores'], ['Hip Adductor', 'Aductores'], ['Abductor', 'Abductores'], ['Adductor', 'Aductores'],
    ['Inner Thigh', 'Aductores'], ['Outer Thigh', 'Abductores'], ['Back Extension', 'Extensión lumbar'], ['Reverse Back Ext', 'Extensión inversa'],
    ['Reverse Hyper', 'Hiperextensión inversa'], ['GHD Back Ext', 'Extensión lumbar en GHD'], ['Hip & Glute', 'Cadera y glúteo'],
    ['Ground Base Squat / High Pull', 'Sentadilla / tirón alto'], ['Chest/Back', 'Pecho/espalda'], ['Multi Hip', 'Multicadera'],
  ];
  const WORD = { seated: 'sentado', standing: 'de pie', vertical: 'vertical', reclining: 'reclinado', supine: '', decline: 'declinado', incline: 'inclinado', horizontal: 'horizontal', converging: 'convergente', diverging: 'divergente', unilateral: 'unilateral' };
  const esc = s => s.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
  const RULES = ES.map(([en, es]) => [new RegExp('\\b' + esc(en) + '\\b', 'i'), es]);
  function toSpanish(name) {
    // Los que ya llevan una parte en castellano («MultiSquat · Peso muerto rumano») no necesitan otro.
    if (/ · /.test(name)) return null;
    const paren = (name.match(/\s*\([^)]*\)$/) || [''])[0]; // «(tumbado)» ya está en castellano: se conserva
    name = name.slice(0, name.length - paren.length);
    let rest = name.trim(), iso = false;
    if (/^Iso-Lateral\s+/i.test(rest)) { iso = true; rest = rest.replace(/^Iso-Lateral\s+/i, ''); }
    const hit = RULES.find(([re]) => re.test(rest));
    if (!hit) return null;
    const left = rest.replace(hit[0], '').replace(/\s+/g, ' ').trim();
    // Si queda mucho sin traducir, mejor ningún nombre que uno a medias.
    if (left.split(' ').filter(Boolean).length > 2) return null;
    // Lo que queda (un adjetivo: «Seated», «45°»…) se traduce si se conoce; si no, se omite.
    const extra = left.split(' ').map(w => WORD[w.toLowerCase()] ?? (/\d/.test(w) ? w : '')).filter(Boolean);
    let es = [hit[1], ...extra].join(' ');
    if (iso) es += ' iso-lateral';
    es += paren;
    return es.toLowerCase() === (name + paren).toLowerCase() ? null : es;
  }
  // El otro nombre, o null.
  function alt(ex) {
    if (!ex) return null;
    if (EN[ex.id]) return EN[ex.id];
    if (ex.brand === 'Genérico' || ex.custom) return null;
    return toSpanish(ex.name);
  }
  return { alt };
})();
