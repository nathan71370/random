// Random: a hub of draws. Each mode is { id, ico, render(root) → cleanup }; names and texts live in the dictionary.
import { createTheme, createLang, bindThemeToggle, bindLangToggle } from '/inkrr-js/index.js';

const theme = createTheme('random');
const lang = createLang('random');
const HAS_TOUCH = 'ontouchstart' in window || navigator.maxTouchPoints > 0;

// ---------- texts ----------
const TEXT = {
  fr: {
    back: 'Retour à l’accueil', lead: 'Choisis ta façon de laisser faire le hasard.', touchOnly: 'Écran tactile',
    less: 'Moins', more: 'Plus', result: 'Résultat', add: 'Ajouter', nothing: 'Rien pour l’instant.', edit: 'Cliquer pour modifier',
    remove: (x) => `Supprimer ${x}`, pasteHint: 'Astuce : colle plusieurs entrées séparées par des virgules ou des retours à la ligne.',
    shuffle: 'Mélanger', clear: 'Tout effacer', clearAsk: 'Tout supprimer ?',
    wheel: 'Roue', spinWheel: 'Tourner la roue', removeWinner: 'Retirer le gagnant après chaque tirage', addChoices: 'Ajoute des choix',
    foods: ['Pizza', 'Sushi', 'Burger', 'Tacos'], foodsHint: 'Ex : Pizza, Sushi, Burger…',
    fingersLead: 'Tout le monde pose un doigt sur l’écran et ne bouge plus. À la fin du compte à rebours, le hasard désigne un doigt.',
    fingersCount: 'Doigts désignés', countdown: 'Compte à rebours', start: 'Commencer', close: 'Fermer',
    putFingers: 'Posez vos doigts sur l’écran', needFingers: (n) => `Il faut au moins ${n} doigts`, liftFingers: 'Levez les doigts pour rejouer',
    heads: 'Pile', tails: 'Face', flip: 'Lancer la pièce', resetStats: 'Remettre les compteurs à zéro',
    total: 'Total', roll: 'Lancer', diceCount: 'Nombre de dés', faces: 'Faces',
    min: 'Minimum', max: 'Maximum', howMany: 'Combien de nombres', unique: 'Sans doublon', draw: 'Tirer',
    badNumbers: 'Entre deux nombres entiers valides.', onlyValues: (n) => `Seulement ${n} valeurs possibles sans doublon.`,
    names: ['Alice', 'Bob', 'Chloé', 'David', 'Emma', 'Farid'], namesHint: 'Ex : Alice, Bob, Chloé…',
    teamCount: 'Nombre d’équipes', makeTeams: 'Former les équipes', team: (n) => `Équipe ${n}`, drawOrder: 'Tirer l’ordre',
    askLead: 'Pense à ta question, puis touche la boule.', ask: 'Poser la question', allowMaybe: 'Autoriser « Peut-être »',
    yes: 'Oui', no: 'Non', maybe: 'Peut-être',
    card: 'Carte', drawCard: 'Tirer une carte', reshuffle: 'Remélanger le paquet', cardsLeft: (n) => `${n} carte${n > 1 ? 's' : ''} dans le paquet`,
    ranks: { J: 'V', Q: 'D', K: 'R' }, rankNames: { A: 'As', J: 'Valet', Q: 'Dame', K: 'Roi' },
    suits: { '♠': 'pique', '♥': 'cœur', '♦': 'carreau', '♣': 'trèfle' }, cardName: (r, s) => `${r} de ${s}`,
    bottleLead: 'Pose le téléphone à plat au milieu du groupe : le goulot désigne quelqu’un.', spin: 'Faire tourner',
    straw: (n) => `Paille ${n}`, pickStraw: 'Choisis une paille', shortStraw: 'Courte paille !', oneLeft: 'Ouf… il n’en reste qu’une', longOne: 'Ouf, une longue',
    strawCount: 'Nombre de pailles', newRound: 'Nouvelle manche',
    copyColour: 'Copier la couleur', tapToCopy: 'Touche la couleur pour copier son code.', copied: 'Copié !', noCopy: 'Copie impossible ici.', otherColour: 'Autre couleur',
    mods: {
      roue: ['Roue', 'Tes choix sur une roue à faire tourner'], doigts: ['Doigts', 'Chacun pose un doigt, un seul est désigné'],
      piece: ['Pile ou face', 'Une pièce, deux issues'], des: ['Dés', 'De 1 à 8 dés, du d4 au d100'],
      nombre: ['Nombre', 'Un ou plusieurs nombres entre deux bornes'], equipes: ['Équipes', 'Répartit des prénoms en équipes'],
      ordre: ['Ordre', 'Qui passe en premier, puis ensuite'], ouinon: ['Oui ou non', 'La boule répond à ta question'],
      carte: ['Carte', 'Tire une carte d’un paquet de 52'], bouteille: ['Bouteille', 'Elle tourne et désigne quelqu’un'],
      paille: ['Courte paille', 'Chacun tire, un seul perd'], couleur: ['Couleur', 'Une couleur au hasard'],
    },
  },
  en: {
    back: 'Back to home', lead: 'Pick your way of letting chance decide.', touchOnly: 'Touch screen',
    less: 'Less', more: 'More', result: 'Result', add: 'Add', nothing: 'Nothing yet.', edit: 'Click to edit',
    remove: (x) => `Remove ${x}`, pasteHint: 'Tip: paste several entries separated by commas or line breaks.',
    shuffle: 'Shuffle', clear: 'Clear all', clearAsk: 'Remove everything?',
    wheel: 'Wheel', spinWheel: 'Spin the wheel', removeWinner: 'Remove the winner after each spin', addChoices: 'Add some choices',
    foods: ['Pizza', 'Sushi', 'Burger', 'Tacos'], foodsHint: 'E.g. Pizza, Sushi, Burger…',
    fingersLead: 'Everyone puts a finger on the screen and holds still. When the countdown ends, chance picks a finger.',
    fingersCount: 'Fingers picked', countdown: 'Countdown', start: 'Start', close: 'Close',
    putFingers: 'Put your fingers on the screen', needFingers: (n) => `At least ${n} fingers needed`, liftFingers: 'Lift your fingers to play again',
    heads: 'Heads', tails: 'Tails', flip: 'Flip the coin', resetStats: 'Reset the counters',
    total: 'Total', roll: 'Roll', diceCount: 'Number of dice', faces: 'Sides',
    min: 'Minimum', max: 'Maximum', howMany: 'How many numbers', unique: 'No duplicates', draw: 'Draw',
    badNumbers: 'Enter two valid whole numbers.', onlyValues: (n) => `Only ${n} possible values without duplicates.`,
    names: ['Alice', 'Bob', 'Chloe', 'David', 'Emma', 'Farid'], namesHint: 'E.g. Alice, Bob, Chloe…',
    teamCount: 'Number of teams', makeTeams: 'Make the teams', team: (n) => `Team ${n}`, drawOrder: 'Draw the order',
    askLead: 'Think of your question, then tap the ball.', ask: 'Ask the question', allowMaybe: 'Allow “Maybe”',
    yes: 'Yes', no: 'No', maybe: 'Maybe',
    card: 'Card', drawCard: 'Draw a card', reshuffle: 'Reshuffle the deck', cardsLeft: (n) => `${n} card${n > 1 ? 's' : ''} in the deck`,
    ranks: {}, rankNames: { A: 'Ace', J: 'Jack', Q: 'Queen', K: 'King' },
    suits: { '♠': 'spades', '♥': 'hearts', '♦': 'diamonds', '♣': 'clubs' }, cardName: (r, s) => `${r} of ${s}`,
    bottleLead: 'Lay the phone flat in the middle of the group: the neck points at someone.', spin: 'Spin',
    straw: (n) => `Straw ${n}`, pickStraw: 'Pick a straw', shortStraw: 'Short straw!', oneLeft: 'Phew… only one left', longOne: 'Phew, a long one',
    strawCount: 'Number of straws', newRound: 'New round',
    copyColour: 'Copy the colour', tapToCopy: 'Tap the colour to copy its code.', copied: 'Copied!', noCopy: 'Cannot copy here.', otherColour: 'Another colour',
    mods: {
      roue: ['Wheel', 'Your choices on a wheel to spin'], doigts: ['Fingers', 'Everyone puts a finger down, one is picked'],
      piece: ['Heads or tails', 'One coin, two outcomes'], des: ['Dice', '1 to 8 dice, from d4 to d100'],
      nombre: ['Number', 'One or more numbers between two bounds'], equipes: ['Teams', 'Splits names into teams'],
      ordre: ['Order', 'Who goes first, and who follows'], ouinon: ['Yes or no', 'The ball answers your question'],
      carte: ['Card', 'Draw a card from a deck of 52'], bouteille: ['Bottle', 'It spins and points at someone'],
      paille: ['Short straw', 'Everyone draws, only one loses'], couleur: ['Colour', 'A random colour'],
    },
  },
};
const t = () => TEXT[lang.get()];

// ---------- colours ----------
// Canvases cannot use CSS variables: the tokens are read from the page, and read again when the theme changes.
function readTokens() {
  const cs = getComputedStyle(document.documentElement), v = (n) => cs.getPropertyValue(n).trim();
  return { paper: v('--paper'), surface: v('--surface'), sunk: v('--sunk'), ink: v('--ink'), muted: v('--muted'), line: v('--line'), score: v('--score'), scoreInk: v('--score-ink') };
}
let K = readTokens();
theme.subscribe(() => { K = readTokens(); });
const FONT = "'Figtree Variable', system-ui, sans-serif";

// ---------- tools ----------
function h(tag, props, ...kids) {
  const e = document.createElement(tag);
  for (const [k, v] of Object.entries(props || {})) {
    if (k === 'class') e.className = v;
    else if (k === 'style') Object.assign(e.style, v);
    else if (k.startsWith('on')) e.addEventListener(k.slice(2), v);
    else if (v === true) e.setAttribute(k, '');
    else if (v !== false && v != null) e.setAttribute(k, v);
  }
  for (const c of kids.flat()) if (c != null && c !== false) e.append(c.nodeType ? c : document.createTextNode(String(c)));
  return e;
}
// Uniform integer in [0, n) without modulo bias.
function randInt(n) {
  const a = new Uint32Array(1), lim = Math.floor(0x100000000 / n) * n;
  do crypto.getRandomValues(a); while (a[0] >= lim);
  return a[0] % n;
}
function shuffle(arr) {
  const a = [...arr];
  for (let i = a.length - 1; i > 0; i--) { const j = randInt(i + 1); [a[i], a[j]] = [a[j], a[i]]; }
  return a;
}
const store = {
  get(k, d) { try { const v = localStorage.getItem(k); return v == null ? d : JSON.parse(v); } catch { return d; } },
  set(k, v) { try { localStorage.setItem(k, JSON.stringify(v)); } catch {} },
};
const buzz = (p) => { try { navigator.vibrate?.(p); } catch {} };
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));

let audioCtx = null;
function tick(freq = 900, vol = 0.06) {
  try {
    audioCtx ??= new (window.AudioContext || window.webkitAudioContext)();
    const o = audioCtx.createOscillator(), g = audioCtx.createGain();
    o.type = 'square'; o.frequency.value = freq;
    g.gain.setValueAtTime(vol, audioCtx.currentTime);
    g.gain.exponentialRampToValueAtTime(0.0001, audioCtx.currentTime + 0.04);
    o.connect(g).connect(audioCtx.destination);
    o.start(); o.stop(audioCtx.currentTime + 0.05);
  } catch {}
}

function confetti() {
  const c = h('canvas', { style: { position: 'fixed', inset: 0, width: '100%', height: '100%', pointerEvents: 'none', zIndex: 99 } });
  c.width = innerWidth; c.height = innerHeight;
  document.body.appendChild(c);
  const x = c.getContext('2d');
  const parts = Array.from({ length: 140 }, () => ({
    x: c.width / 2 + (Math.random() - .5) * 200, y: c.height * 0.45,
    vx: (Math.random() - .5) * 14, vy: -Math.random() * 14 - 4,
    s: 6 + Math.random() * 6, r: Math.random() * Math.PI, vr: (Math.random() - .5) * .3,
    col: [K.ink, K.muted, K.score][Math.floor(Math.random() * 3)],
  }));
  const t0 = performance.now();
  (function loop(now) {
    const t = (now - t0) / 1000;
    x.clearRect(0, 0, c.width, c.height);
    for (const p of parts) {
      p.vy += 0.35; p.x += p.vx; p.y += p.vy; p.r += p.vr; p.vx *= 0.99;
      x.save(); x.translate(p.x, p.y); x.rotate(p.r); x.fillStyle = p.col;
      x.globalAlpha = Math.max(0, 1 - t / 2.2);
      x.fillRect(-p.s / 2, -p.s / 2, p.s, p.s * 0.6); x.restore();
    }
    if (t < 2.3) requestAnimationFrame(loop); else c.remove();
  })(t0);
}

// ---------- components ----------
function stepper(value, min, max, onChange) {
  const b = h('b', null, value);
  const set = (v) => { value = Math.max(min, Math.min(max, v)); b.textContent = value; onChange(value); };
  const el = h('div', { class: 'stepper' },
    h('button', { type: 'button', 'aria-label': t().less, onclick: () => set(value - 1) }, '−'), b,
    h('button', { type: 'button', 'aria-label': t().more, onclick: () => set(value + 1) }, '+'));
  el.setMax = (m) => { max = m; if (value > max) set(max); };
  return el;
}
function segmented(options, value, onChange) {
  const el = h('div', { class: 'seg' });
  for (const [val, label] of options) {
    el.append(h('button', { type: 'button', 'aria-pressed': String(val === value), onclick: (e) => {
      for (const b of el.children) b.setAttribute('aria-pressed', 'false');
      e.currentTarget.setAttribute('aria-pressed', 'true'); onChange(val);
    } }, label));
  }
  return el;
}
const opt = (label, control) => h('div', { class: 'opt' }, h('span', null, label), control);
function resultBox(label = t().result) {
  const strong = h('strong', null, '—');
  const el = h('div', { class: 'result', 'aria-live': 'polite' }, h('small', null, label), strong);
  el.set = (text, pop = true) => {
    strong.textContent = text;
    strong.classList.remove('pop-in');
    strong.classList.toggle('sticker', pop); // a real outcome goes on the yellow sticker
    if (pop) { void strong.offsetWidth; strong.classList.add('pop-in'); }
  };
  return el;
}

function listEditor({ key, defaults, placeholder, max = 50, swatch, onChange }) {
  let items = store.get(key, null);
  if (!Array.isArray(items) || !items.length) items = [...defaults];
  let locked = false, hi = -1;
  const ul = h('ul', { class: 'choices' });
  const input = h('input', { class: 'field', type: 'text', placeholder, maxlength: 60, 'aria-label': t().add });
  const form = h('form', { class: 'add', autocomplete: 'off', onsubmit: (e) => { e.preventDefault(); add(input.value); input.value = ''; input.focus(); } },
    input, h('button', { class: 'btn', type: 'submit' }, t().add));
  input.addEventListener('paste', (e) => {
    const text = (e.clipboardData || window.clipboardData).getData('text');
    if (/[\n,;]/.test(text)) { e.preventDefault(); add(text); input.value = ''; }
  });
  function commit() { store.set(key, items); hi = -1; render(); onChange?.(); }
  function add(raw) {
    const parts = raw.split(/[\n,;]+/).map((s) => s.trim()).filter(Boolean);
    if (!parts.length || locked) return;
    items.push(...parts.slice(0, Math.max(0, max - items.length)));
    commit();
  }
  function render() {
    ul.innerHTML = '';
    if (!items.length) ul.append(h('li', { class: 'empty' }, t().nothing));
    items.forEach((label, i) => {
      const txt = h('span', { class: 'label', title: t().edit, spellcheck: 'false' }, label);
      txt.contentEditable = locked ? 'false' : 'true';
      txt.addEventListener('keydown', (e) => { if (e.key === 'Enter') { e.preventDefault(); txt.blur(); } });
      txt.addEventListener('blur', () => {
        const v = txt.textContent.trim();
        if (v === items[i]) { txt.textContent = v; return; }
        if (!v) items.splice(i, 1); else items[i] = v;
        commit();
      });
      const del = h('button', { class: 'icon-btn', type: 'button', 'aria-label': t().remove(label), onclick: () => { if (!locked) { items.splice(i, 1); commit(); } } }, '×');
      ul.append(h('li', { class: i === hi ? 'winner' : '' },
        swatch && h('span', { class: 'swatch', style: { background: swatch(i, items.length) } }), txt, del));
    });
  }
  const el = h('div', { class: 'list-editor' }, form,
    h('p', { class: 'hint' }, t().pasteHint), ul,
    h('div', { class: 'row' },
      h('button', { class: 'btn btn-quiet', type: 'button', onclick: () => { if (!locked) { items = shuffle(items); commit(); } } }, t().shuffle),
      h('button', { class: 'btn btn-quiet danger', type: 'button', onclick: () => { if (!locked && items.length && confirm(t().clearAsk)) { items = []; commit(); } } }, t().clear)));
  render();
  return {
    el, get items() { return items; },
    removeAt(i) { items.splice(i, 1); commit(); },
    highlight(i) { hi = i; render(); },
    lock(b) { locked = b; render(); },
  };
}

// ---------- 1. Wheel ----------
function wheel(root) {
  let angle = 0, spinning = false, alive = true;
  // Slices cycle through four neutral tones; the last one never matches the first, its neighbour.
  const toneAt = (i, n) => (i === n - 1 && n > 1 && i % 4 === 0 ? 2 : i % 4);
  const tones = () => [[K.ink, K.paper], [K.sunk, K.ink], [K.muted, K.paper], [K.paper, K.ink]];
  const colorAt = (i, n) => tones()[toneAt(i, n)][0];
  const canvas = h('canvas', { width: 1000, height: 1000, 'aria-label': t().wheel });
  const ctx = canvas.getContext('2d');
  const hub = h('div', { class: 'hub', role: 'button', tabindex: 0, 'aria-label': t().spinWheel, onclick: spin }, 'GO');
  const spinBtn = h('button', { class: 'btn cta', onclick: spin }, t().spinWheel);
  const result = resultBox();
  const removeCb = h('input', { type: 'checkbox' });
  removeCb.checked = store.get('wheel.remove', false);
  removeCb.addEventListener('change', () => store.set('wheel.remove', removeCb.checked));
  const list = listEditor({ key: 'roulette.choices.v1', defaults: t().foods, placeholder: t().foodsHint, swatch: colorAt, onChange: () => { draw(); setBusy(spinning); } });

  root.append(h('div', { class: 'wheel-layout' },
    h('section', { class: 'wheel-card' },
      h('div', { class: 'wheel-wrap' }, h('div', { class: 'pointer', 'aria-hidden': 'true' }), canvas, hub), spinBtn, result),
    h('aside', { class: 'surface-block' }, list.el, h('label', { class: 'check' }, removeCb, t().removeWinner))));

  function draw() {
    const choices = list.items, W = canvas.width, cx = W / 2, cy = W / 2, r = W / 2, n = choices.length;
    ctx.clearRect(0, 0, W, W);
    if (!n) {
      ctx.fillStyle = K.surface; ctx.beginPath(); ctx.arc(cx, cy, r, 0, Math.PI * 2); ctx.fill();
      ctx.fillStyle = K.muted; ctx.font = `600 44px ${FONT}`;
      ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.fillText(t().addChoices, cx, cy - 140);
      return;
    }
    const slice = (Math.PI * 2) / n;
    for (let i = 0; i < n; i++) {
      const start = angle + i * slice;
      ctx.beginPath(); ctx.moveTo(cx, cy); ctx.arc(cx, cy, r, start, start + slice); ctx.closePath();
      const [fill, text] = tones()[toneAt(i, n)];
      ctx.fillStyle = fill; ctx.fill();
      ctx.strokeStyle = K.line; ctx.lineWidth = 3; ctx.stroke();
      ctx.save(); ctx.translate(cx, cy); ctx.rotate(start + slice / 2);
      ctx.textAlign = 'right'; ctx.textBaseline = 'middle';
      ctx.font = `700 ${Math.min(54, Math.max(22, slice * r * 0.45))}px ${FONT}`;
      let label = choices[i];
      while (ctx.measureText(label).width > r * 0.62 && label.length > 3) label = label.slice(0, -2) + '…';
      ctx.fillStyle = text; ctx.fillText(label, r - 40, 0); ctx.restore();
    }
  }
  function indexAtPointer() {
    const n = list.items.length, slice = (Math.PI * 2) / n;
    let rel = (-Math.PI / 2 - angle) % (Math.PI * 2);
    if (rel < 0) rel += Math.PI * 2;
    return Math.floor(rel / slice) % n;
  }
  function setBusy(b) {
    const off = b || list.items.length < 2;
    spinBtn.disabled = off; hub.setAttribute('aria-disabled', String(off));
  }
  function spin() {
    const n = list.items.length;
    if (spinning || n < 2) return;
    spinning = true; setBusy(true); list.lock(true); result.set('…', false);
    const slice = (Math.PI * 2) / n, target = randInt(n), margin = slice * 0.12;
    const offset = margin + Math.random() * (slice - 2 * margin);
    let final = -Math.PI / 2 - (target * slice + offset);
    const turns = 5 + randInt(4);
    while (final < angle + turns * Math.PI * 2) final += Math.PI * 2;
    const start = angle, delta = final - start, duration = 4200 + Math.random() * 1200, t0 = performance.now();
    let last = -1;
    (function frame(now) {
      if (!alive) return;
      const t = Math.min(1, (now - t0) / duration);
      angle = start + delta * (1 - Math.pow(1 - t, 5));
      draw();
      const idx = indexAtPointer();
      if (idx !== last) { last = idx; tick(); }
      if (t < 1) requestAnimationFrame(frame); else finish();
    })(t0);
  }
  function finish() {
    spinning = false; angle %= Math.PI * 2;
    const w = indexAtPointer();
    result.set(list.items[w]); list.lock(false); list.highlight(w); setBusy(false);
    confetti(); buzz([30, 40, 60]);
    if (removeCb.checked) setTimeout(() => { if (alive && !spinning) list.removeAt(w); }, 1500);
  }
  const onKey = (e) => { if (e.code === 'Space' && document.activeElement === document.body) { e.preventDefault(); spin(); } };
  document.addEventListener('keydown', onKey);
  const offTheme = theme.subscribe(() => { draw(); if (!spinning) list.highlight(-1); });
  document.fonts?.ready.then(() => { if (alive) draw(); });
  draw(); setBusy(false);
  return () => { alive = false; offTheme(); document.removeEventListener('keydown', onKey); };
}

// ---------- 2. Fingers ----------
function fingers(root) {
  let nWin = store.get('fingers.winners', 1), delay = store.get('fingers.delay', 3), arena = null;
  root.append(h('div', { class: 'stack' },
    h('div', { class: 'surface-block' },
      h('p', { class: 'lead', style: { margin: 0 } }, t().fingersLead),
      opt(t().fingersCount, stepper(nWin, 1, 4, (v) => { nWin = v; store.set('fingers.winners', v); })),
      opt(t().countdown, segmented([[2, '2 s'], [3, '3 s'], [5, '5 s']], delay, (v) => { delay = v; store.set('fingers.delay', v); }))),
    h('button', { class: 'btn cta', onclick: () => { arena = openArena(nWin, delay); } }, t().start)));
  return () => arena?.close();
}
function openArena(nWin, delaySec) {
  const cv = h('canvas'), hint = h('div', { class: 'arena-hint' });
  const closeBtn = h('button', { class: 'arena-close', 'aria-label': t().close }, '✕');
  const wrap = h('div', { class: 'arena' }, cv, hint, closeBtn);
  document.body.append(wrap);
  document.documentElement.classList.add('no-scroll');
  const ctx = cv.getContext('2d');
  let W = 0, H = 0;
  function resize() {
    const dpr = devicePixelRatio || 1; W = innerWidth; H = innerHeight;
    cv.width = W * dpr; cv.height = H * dpr; ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  }
  resize(); addEventListener('resize', resize);

  const touches = new Map(); // identifier → { x, y, born, seed }
  let phase = 'idle', t0 = 0, chosen = null, chosenAt = 0, lastBeat = -1, raf = 0, resetTimer = 0, hintText = null;

  function setHint(t) { if (t !== hintText) { hintText = t; hint.textContent = t; hint.style.opacity = t ? 1 : 0; } }
  function restart() {
    lastBeat = -1;
    if (touches.size > nWin) { phase = 'countdown'; t0 = performance.now(); } else phase = 'idle';
  }
  function sync(e) {
    e.preventDefault();
    if (phase === 'chosen') {
      // The outcome stays on screen while a finger is down, then everything starts over.
      for (const t of e.touches) { const o = touches.get(t.identifier); if (o) { o.x = t.clientX; o.y = t.clientY; } }
      if (e.touches.length === 0 && !resetTimer) resetTimer = setTimeout(() => { touches.clear(); chosen = null; phase = 'idle'; resetTimer = 0; }, 1400);
      return;
    }
    const seen = new Set();
    let changed = false;
    for (const t of e.touches) {
      seen.add(t.identifier);
      const o = touches.get(t.identifier);
      if (o) { o.x = t.clientX; o.y = t.clientY; }
      else { touches.set(t.identifier, { x: t.clientX, y: t.clientY, born: performance.now(), seed: Math.random() * 6 }); changed = true; tick(520 + touches.size * 60, 0.04); }
    }
    for (const id of [...touches.keys()]) if (!seen.has(id)) { touches.delete(id); changed = true; }
    if (changed) restart();
  }
  for (const ev of ['touchstart', 'touchmove', 'touchend', 'touchcancel']) cv.addEventListener(ev, sync, { passive: false });
  const block = (e) => e.preventDefault();
  wrap.addEventListener('contextmenu', block);
  wrap.addEventListener('gesturestart', block);

  function choose(now) {
    chosen = new Set(shuffle([...touches.keys()]).slice(0, nWin));
    phase = 'chosen'; chosenAt = now; buzz([40, 50, 120]); tick(1320, 0.09);
  }
  const back = (t) => { const c = 1.70158; return 1 + (c + 1) * Math.pow(t - 1, 3) + c * Math.pow(t - 1, 2); };

  function frame(now) {
    raf = requestAnimationFrame(frame);
    ctx.fillStyle = K.paper; ctx.fillRect(0, 0, W, H);
    let p = 0;
    if (phase === 'countdown') {
      p = (now - t0) / (delaySec * 1000);
      const beat = Math.floor(p < 0.6 ? p * delaySec * 2 : p * delaySec * 4); // the tick speeds up towards the end
      if (beat !== lastBeat) { lastBeat = beat; tick(700 + p * 500, 0.05); buzz(8); }
      if (p >= 1) { p = 1; choose(now); }
    }
    if (phase === 'idle') setHint(touches.size === 0 ? TEXT[lang.get()].putFingers : TEXT[lang.get()].needFingers(nWin + 1));
    else if (phase === 'chosen' && now - chosenAt > 1600) setHint(TEXT[lang.get()].liftFingers);
    else setHint('');

    const single = chosen && chosen.size === 1 ? touches.get([...chosen][0]) : null;
    const since = chosen ? now - chosenAt : 0;
    hint.style.color = single ? K.scoreInk : '';
    if (single) { // the yellow of the chosen finger floods the screen
      const k = 1 - Math.pow(1 - Math.min(1, since / 550), 3);
      ctx.beginPath(); ctx.arc(single.x, single.y, k * Math.hypot(W, H), 0, Math.PI * 2); ctx.fillStyle = K.score; ctx.fill();
    }
    for (const [id, t] of touches) {
      const win = chosen?.has(id);
      let scale = back(Math.min(1, (now - t.born) / 260)) * (1 + 0.05 * Math.sin(now / 170 + t.seed));
      if (chosen && !win) scale *= Math.max(0, 1 - since / 260);
      if (win) scale *= 1 + 0.25 * Math.min(1, since / 300) + 0.06 * Math.sin(now / 120);
      if (scale <= 0.01) continue;
      const R = 46 * scale;
      if (single && win) {
        ctx.beginPath(); ctx.arc(t.x, t.y, R * 1.75, 0, Math.PI * 2); ctx.fillStyle = K.scoreInk; ctx.fill();
        ctx.beginPath(); ctx.arc(t.x, t.y, R * 1.15, 0, Math.PI * 2); ctx.fillStyle = '#fff'; ctx.fill();
        continue;
      }
      ctx.beginPath(); ctx.arc(t.x, t.y, R * 1.4, 0, Math.PI * 2); ctx.strokeStyle = K.ink; ctx.lineWidth = 9 * scale; ctx.stroke();
      ctx.beginPath(); ctx.arc(t.x, t.y, R * 0.98, 0, Math.PI * 2); ctx.fillStyle = win ? K.score : K.ink; ctx.fill();
      if (phase === 'countdown') {
        ctx.beginPath(); ctx.arc(t.x, t.y, R * 1.85, -Math.PI / 2, -Math.PI / 2 + p * Math.PI * 2);
        ctx.strokeStyle = K.muted; ctx.lineWidth = 6; ctx.lineCap = 'round'; ctx.stroke();
      }
      if (win) { ctx.beginPath(); ctx.arc(t.x, t.y, R * 1.85, 0, Math.PI * 2); ctx.strokeStyle = K.score; ctx.lineWidth = 6; ctx.stroke(); }
    }
  }
  raf = requestAnimationFrame(frame);

  function close() {
    cancelAnimationFrame(raf); clearTimeout(resetTimer); removeEventListener('resize', resize);
    wrap.remove(); document.documentElement.classList.remove('no-scroll');
  }
  closeBtn.addEventListener('click', close);
  return { close };
}

// ---------- 3. Heads or tails ----------
function coin(root) {
  let turns = 0, busy = false, alive = true;
  const stats = store.get('coin.stats', { pile: 0, face: 0 });
  const el = h('div', { class: 'coin' }, h('div', { class: 'heads' }, t().heads.toUpperCase()), h('div', { class: 'tails' }, t().tails.toUpperCase()));
  const result = resultBox(), statEl = h('div', { class: 'stats' });
  const showStats = () => { statEl.textContent = `${t().heads} ${stats.pile} · ${t().tails} ${stats.face}`; };
  const btn = h('button', { class: 'btn cta', onclick: flip }, t().flip);
  el.addEventListener('click', flip);
  async function flip() {
    if (busy) return;
    busy = true; btn.disabled = true; result.set('…', false);
    const face = randInt(2) === 1; // true = tails (the flipped side)
    turns += 4 + randInt(3);
    el.style.transform = `rotateY(${turns * 360 + (face ? 180 : 0)}deg)`;
    tick(1100);
    await sleep(1650);
    if (!alive) return;
    stats[face ? 'face' : 'pile']++; store.set('coin.stats', stats); showStats();
    result.set(face ? t().tails : t().heads); buzz(30); busy = false; btn.disabled = false;
  }
  showStats();
  root.append(h('div', { class: 'stack' }, h('div', { class: 'coin-stage' }, el), btn, result, statEl,
    h('button', { class: 'btn btn-quiet btn-sm', onclick: () => { stats.pile = stats.face = 0; store.set('coin.stats', stats); showStats(); } }, t().resetStats)));
  return () => { alive = false; };
}

// ---------- 4. Dice ----------
function dice(root) {
  let count = store.get('dice.count', 2), faces = store.get('dice.faces', 6), busy = false, alive = true;
  const PIPS = { 1: [4], 2: [0, 8], 3: [0, 4, 8], 4: [0, 2, 6, 8], 5: [0, 2, 4, 6, 8], 6: [0, 2, 3, 5, 6, 8] };
  const tray = h('div', { class: 'dice' }), result = resultBox(t().total);
  function paint(die, v, i) {
    die.innerHTML = '';
    if (faces === 6) { die.className = 'die d6'; for (let k = 0; k < 9; k++) die.append(h('i', { class: PIPS[v].includes(k) ? 'pip' : '' })); }
    else { die.className = 'die poly'; die.textContent = v; }
  }
  function build() { tray.innerHTML = ''; for (let i = 0; i < count; i++) { const d = h('div'); paint(d, faces === 6 ? 6 : faces, i); tray.append(d); } result.set('—', false); }
  async function roll() {
    if (busy) return;
    busy = true; btn.disabled = true; result.set('…', false);
    const dies = [...tray.children];
    dies.forEach((d) => d.classList.add('roll'));
    for (let k = 0; k < 9 && alive; k++) { dies.forEach((d, i) => { paint(d, 1 + randInt(faces), i); d.classList.add('roll'); }); tick(500 + k * 40, 0.04); await sleep(80); }
    if (!alive) return;
    const vals = dies.map((d, i) => { const v = 1 + randInt(faces); paint(d, v, i); return v; });
    result.set(count > 1 ? `${vals.reduce((a, b) => a + b, 0)}  (${vals.join(' + ')})` : String(vals[0]));
    buzz(25); busy = false; btn.disabled = false;
  }
  const btn = h('button', { class: 'btn cta', onclick: roll }, t().roll);
  tray.addEventListener('click', roll);
  root.append(h('div', { class: 'stack' }, tray, btn, result, h('div', { class: 'surface-block' },
    opt(t().diceCount, stepper(count, 1, 8, (v) => { count = v; store.set('dice.count', v); build(); })),
    opt(t().faces, segmented([4, 6, 8, 10, 12, 20, 100].map((f) => [f, 'd' + f]), faces, (v) => { faces = v; store.set('dice.faces', v); build(); })))));
  build();
  return () => { alive = false; };
}

// ---------- 5. Number ----------
function number(root) {
  const cfg = store.get('number.cfg', { min: 1, max: 100, count: 1, unique: true });
  let busy = false, alive = true;
  const out = h('div', { class: 'numbers' }, h('div', { class: 'num' }, '?'));
  const fMin = h('input', { class: 'field', type: 'number', value: cfg.min, inputmode: 'numeric' }), fMax = h('input', { class: 'field', type: 'number', value: cfg.max, inputmode: 'numeric' });
  const uniq = h('input', { type: 'checkbox' }); uniq.checked = cfg.unique;
  const err = h('p', { class: 'hint' });
  function read() {
    let min = Math.round(Number(fMin.value)), max = Math.round(Number(fMax.value));
    if (!Number.isFinite(min) || !Number.isFinite(max)) return null;
    if (min > max) [min, max] = [max, min];
    if (max - min >= 0xffffffff) return null;
    return { min, max };
  }
  async function draw() {
    if (busy) return;
    const r = read();
    if (!r) { err.textContent = t().badNumbers; return; }
    const range = r.max - r.min + 1;
    let n = cfg.count;
    if (uniq.checked && n > range) { n = range; err.textContent = t().onlyValues(range); } else err.textContent = '';
    Object.assign(cfg, r, { unique: uniq.checked }); store.set('number.cfg', cfg);
    let vals;
    if (uniq.checked) { const s = new Set(); while (s.size < n) s.add(r.min + randInt(range)); vals = [...s]; }
    else vals = Array.from({ length: n }, () => r.min + randInt(range));
    busy = true; btn.disabled = true;
    out.className = 'numbers' + (n > 6 ? ' many' : ''); out.innerHTML = '';
    const cells = vals.map(() => { const c = h('div', { class: 'num' }, '…'); out.append(c); return c; });
    for (let k = 0; k < 10 && alive; k++) { cells.forEach((c) => { c.textContent = r.min + randInt(range); }); tick(500 + k * 50, 0.04); await sleep(60); }
    if (!alive) return;
    cells.forEach((c, i) => { c.textContent = vals[i]; c.classList.add('pop-in'); });
    buzz(25); busy = false; btn.disabled = false;
  }
  const btn = h('button', { class: 'btn cta', onclick: draw }, t().draw);
  root.append(h('div', { class: 'stack' }, out, btn, h('div', { class: 'surface-block' },
    h('div', { class: 'fields' }, h('label', null, t().min, fMin), h('label', null, t().max, fMax)),
    opt(t().howMany, stepper(cfg.count, 1, 20, (v) => { cfg.count = v; store.set('number.cfg', cfg); })),
    h('label', { class: 'check' }, uniq, t().unique), err)));
  return () => { alive = false; };
}

// ---------- 6. Teams / 7. Order ----------
const names = () => ({ key: 'random.names.v1', defaults: t().names, placeholder: t().namesHint });
function teams(root) {
  let n = store.get('teams.count', 2);
  const out = h('div', { class: 'teams' });
  const list = listEditor({ ...names(), max: 100, onChange: () => { out.innerHTML = ''; } });
  function make() {
    const names = shuffle(list.items);
    if (names.length < 2) return;
    const k = Math.min(n, names.length), groups = Array.from({ length: k }, () => []);
    names.forEach((name, i) => groups[i % k].push(name));
    out.innerHTML = '';
    groups.forEach((g, i) => {
      const t = h('div', { class: 'team pop-in', style: { animationDelay: `${i * 90}ms` } },
        h('h3', null, TEXT[lang.get()].team(i + 1)), h('ul', null, g.map((x) => h('li', null, x))));
      out.append(t);
    });
    tick(900); buzz(25); out.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
  }
  root.append(h('div', { class: 'stack' },
    h('div', { class: 'surface-block' }, list.el, opt(t().teamCount, stepper(n, 2, 10, (v) => { n = v; store.set('teams.count', v); }))),
    h('button', { class: 'btn cta', onclick: make }, t().makeTeams), out));
}
function order(root) {
  const out = h('ol', { class: 'order' });
  const list = listEditor({ ...names(), max: 100, onChange: () => { out.innerHTML = ''; } });
  function make() {
    out.innerHTML = '';
    shuffle(list.items).forEach((name, i) => {
      const li = h('li', { style: { animationDelay: `${i * 110}ms` } }, h('b', null, i + 1), name);
      out.append(li);
    });
    tick(900); buzz(25); out.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
  }
  root.append(h('div', { class: 'stack' }, h('div', { class: 'surface-block' }, list.el), h('button', { class: 'btn cta', onclick: make }, t().drawOrder), out));
}

// ---------- 8. Yes or no ----------
function yesno(root) {
  let maybe = store.get('yesno.maybe', false), busy = false, alive = true;
  const label = h('span', null, '?');
  const ball = h('button', { class: 'ball', 'aria-label': t().ask, onclick: ask }, label);
  const cb = h('input', { type: 'checkbox' }); cb.checked = maybe;
  cb.addEventListener('change', () => { maybe = cb.checked; store.set('yesno.maybe', maybe); });
  async function ask() {
    if (busy) return;
    busy = true; label.textContent = '…';
    ball.classList.remove('shaking'); void ball.offsetWidth; ball.classList.add('shaking'); buzz([20, 30, 20, 30, 20]);
    await sleep(720);
    if (!alive) return;
    const answers = [t().yes, t().no];
    if (maybe) answers.push(t().maybe);
    const txt = answers[randInt(answers.length)];
    label.textContent = txt; label.classList.remove('pop-in'); void label.offsetWidth; label.classList.add('pop-in');
    tick(txt === t().yes ? 1200 : 500); busy = false;
  }
  root.append(h('div', { class: 'stack' }, h('p', { class: 'lead', style: { textAlign: 'center' } }, t().askLead), ball,
    h('label', { class: 'check' }, cb, t().allowMaybe)));
  return () => { alive = false; };
}

// ---------- 9. Card ----------
function card(root) {
  const SUITS = ['♠', '♥', '♦', '♣'], RANKS = ['A', '2', '3', '4', '5', '6', '7', '8', '9', '10', 'J', 'Q', 'K'];
  let deck = [], busy = false, alive = true;
  const front = h('div', { class: 'front' }), el = h('div', { class: 'pcard', onclick: draw }, h('div', { class: 'backface' }), front);
  const result = resultBox(t().card), left = h('p', { class: 'hint' });
  const fresh = () => { deck = shuffle(SUITS.flatMap((s) => RANKS.map((r) => [r, s]))); showLeft(); };
  const showLeft = () => { left.textContent = t().cardsLeft(deck.length); };
  async function draw() {
    if (busy) return;
    busy = true; btn.disabled = true;
    if (el.classList.contains('up')) { el.classList.remove('up'); await sleep(330); }
    if (!alive) return;
    if (!deck.length) fresh();
    const [rank, s] = deck.pop(), r = t().ranks[rank] || rank;
    front.className = 'front' + (s === '♥' || s === '♦' ? ' red' : ''); front.innerHTML = '';
    front.append(h('div', { class: 'corner' }, r, h('br'), s), h('div', { class: 'mid' }, s), h('div', { class: 'corner br' }, r, h('br'), s));
    el.classList.add('up'); tick(800); showLeft();
    await sleep(420);
    if (!alive) return;
    result.set(t().cardName(t().rankNames[rank] || rank, t().suits[s])); buzz(25); busy = false; btn.disabled = false;
  }
  const btn = h('button', { class: 'btn cta', onclick: draw }, t().drawCard);
  fresh();
  root.append(h('div', { class: 'stack' }, h('div', { class: 'pcard-stage' }, el), btn, result, left,
    h('button', { class: 'btn btn-quiet btn-sm', onclick: () => { if (!busy) { el.classList.remove('up'); fresh(); result.set('—', false); } } }, t().reshuffle)));
  return () => { alive = false; };
}

// ---------- 10. Bottle ----------
function bottle(root) {
  let angle = 0, busy = false, alive = true;
  const svg = document.createElementNS('http://www.w3.org/2000/svg', 'svg');
  svg.setAttribute('viewBox', '0 0 60 200');
  svg.innerHTML = '<path class="b-body" d="M24 4h12v40c0 10 14 16 14 36v100c0 9-6 16-14 16H24c-8 0-14-7-14-16V80c0-20 14-26 14-36z"/><rect class="b-body" x="21" y="1" width="18" height="13" rx="3"/><rect class="b-label" x="16" y="102" width="28" height="42" rx="4"/>';
  const stage = h('div', { class: 'bottle-stage', onclick: spin }, svg);
  async function spin() {
    if (busy) return;
    busy = true; btn.disabled = true;
    angle += 1440 + randInt(360) + randInt(4) * 360;
    svg.style.transform = `rotate(${angle}deg)`;
    const t0 = performance.now();
    (async () => { let d = 60; while (alive && performance.now() - t0 < 3300) { tick(650, 0.03); await sleep(d); d *= 1.13; } })();
    await sleep(3650);
    if (!alive) return;
    buzz([30, 40, 60]); busy = false; btn.disabled = false;
  }
  const btn = h('button', { class: 'btn cta', onclick: spin }, t().spin);
  root.append(h('div', { class: 'stack' }, h('p', { class: 'lead', style: { textAlign: 'center' } }, t().bottleLead), stage, btn));
  return () => { alive = false; };
}

// ---------- 11. Short straw ----------
function straws(root) {
  let n = store.get('straws.count', 5), shortIdx = 0, done = false;
  const field = h('div', { class: 'straws' }), result = resultBox();
  function build() {
    done = false; shortIdx = randInt(n); field.innerHTML = ''; result.set('—', false);
    for (let i = 0; i < n; i++) field.append(h('button', { class: 'straw' + (i === shortIdx ? ' short' : ''), 'aria-label': t().straw(i + 1), onclick: (e) => pull(e.currentTarget, i) }));
    field.append(h('div', { class: 'fist' }, t().pickStraw));
  }
  function pull(el, i) {
    if (done || el.classList.contains('pulled')) return;
    el.classList.add('pulled'); tick(700);
    if (i === shortIdx) {
      done = true; result.set(t().shortStraw); buzz([40, 50, 120]);
      setTimeout(() => { for (const s of field.querySelectorAll('.straw')) s.classList.add('pulled'); }, 700);
    } else {
      const rest = field.querySelectorAll('.straw:not(.pulled)').length;
      result.set(rest === 1 ? t().oneLeft : t().longOne, false);
    }
  }
  build();
  root.append(h('div', { class: 'stack' }, field, result, h('div', { class: 'surface-block' },
    opt(t().strawCount, stepper(n, 2, 10, (v) => { n = v; store.set('straws.count', v); build(); }))),
    h('button', { class: 'btn cta', onclick: build }, t().newRound)));
}

// ---------- 12. Colour ----------
function color(root) {
  const sw = h('button', { class: 'swatch-big', 'aria-label': t().copyColour }), note = h('p', { class: 'hint' });
  let hex = '';
  function roll() {
    hex = '#' + [0, 0, 0].map(() => randInt(256).toString(16).padStart(2, '0')).join('');
    const [r, g, b] = [1, 3, 5].map((i) => parseInt(hex.slice(i, i + 2), 16));
    sw.style.background = hex; sw.style.color = (r * 299 + g * 587 + b * 114) / 1000 > 140 ? '#0a0a0a' : '#fff';
    sw.textContent = hex.toUpperCase(); note.textContent = `rgb(${r}, ${g}, ${b}) · ${t().tapToCopy}`; tick(900, 0.04);
  }
  sw.addEventListener('click', async () => { try { await navigator.clipboard.writeText(hex.toUpperCase()); note.textContent = t().copied; } catch { note.textContent = t().noCopy; } });
  roll();
  root.append(h('div', { class: 'stack' }, sw, note, h('button', { class: 'btn cta', onclick: roll }, t().otherColour)));
}

// ---------- home and navigation ----------
// Hash ids stay in French: they are the addresses people already bookmarked.
const MODS = [
  { id: 'roue', render: wheel, ico: '<circle cx="12" cy="12" r="9"/><path d="M12 3v18M4.2 7.5l15.6 9M4.2 16.5l15.6-9"/>' },
  { id: 'doigts', render: fingers, touchOnly: true, ico: '<circle cx="7" cy="9" r="3.2"/><circle cx="17" cy="8" r="3.2"/><circle cx="12" cy="17" r="3.2"/>' },
  { id: 'piece', render: coin, ico: '<circle cx="12" cy="12" r="9"/><circle cx="12" cy="12" r="4.5"/>' },
  { id: 'des', render: dice, ico: '<rect x="3.5" y="3.5" width="17" height="17" rx="4"/><circle class="dot" cx="8.5" cy="8.5" r="1.4"/><circle class="dot" cx="12" cy="12" r="1.4"/><circle class="dot" cx="15.5" cy="15.5" r="1.4"/>' },
  { id: 'nombre', render: number, ico: '<path d="M9.5 4L7.5 20M16.5 4l-2 16M4.5 9h16M3.5 15h16"/>' },
  { id: 'equipes', render: teams, ico: '<circle cx="8" cy="8.5" r="3"/><circle cx="16.5" cy="8.5" r="3"/><path d="M2.5 19c0-3 2.3-5 5.5-5s5.5 2 5.5 5M15.5 14c3.5-.5 6 1.7 6 5"/>' },
  { id: 'ordre', render: order, ico: '<path d="M10 6h10M10 12h10M10 18h10"/><circle class="dot" cx="5" cy="6" r="1.4"/><circle class="dot" cx="5" cy="12" r="1.4"/><circle class="dot" cx="5" cy="18" r="1.4"/>' },
  { id: 'ouinon', render: yesno, ico: '<circle cx="12" cy="12" r="9"/><path d="M9.4 9.6a2.7 2.7 0 1 1 3.9 2.4c-.8.5-1.3 1-1.3 2"/><circle class="dot" cx="12" cy="16.8" r="1.1"/>' },
  { id: 'carte', render: card, ico: '<rect x="5.5" y="3" width="13" height="18" rx="2.5"/><path d="M12 8.5l2.6 3.5-2.6 3.5L9.4 12z"/>' },
  { id: 'bouteille', render: bottle, ico: '<path d="M10 3h4v5c0 1.6 2.5 2.6 2.5 5.600V19a2 2 0 0 1-2 2h-5a2 2 0 0 1-2-2v-5.400C7.5 10.6 10 9.6 10 8z"/>' },
  { id: 'paille', render: straws, ico: '<path d="M7 4v16M12 4v16M17 4v8"/>' },
  { id: 'couleur', render: color, ico: '<path d="M12 3s6.5 6.8 6.5 11.200a6.5 6.5 0 0 1-13 0C5.5 9.8 12 3 12 3z"/>' },
];
const view = document.getElementById('view'), title = document.getElementById('title'), backLink = document.getElementById('back');
let cleanup = null;

function home() {
  title.textContent = 'Random'; backLink.hidden = true; document.title = 'Random';
  view.append(h('p', { class: 'lead' }, t().lead),
    h('div', { class: 'home' }, MODS.map((m) => {
      const off = m.touchOnly && !HAS_TOUCH, [name, desc] = t().mods[m.id];
      const a = h('a', { class: 'tile' + (off ? ' off' : ''), href: '#' + m.id, 'aria-disabled': off ? 'true' : null, tabindex: off ? -1 : null },
        h('b', null, name), h('small', null, desc), off && h('span', { class: 'badge' }, t().touchOnly));
      a.insertAdjacentHTML('afterbegin', `<svg viewBox="0 0 24 24" aria-hidden="true">${m.ico}</svg>`);
      return a;
    })));
}
function route() {
  try { cleanup?.(); } catch {}
  cleanup = null; view.innerHTML = '';
  backLink.setAttribute('aria-label', t().back);
  const mod = MODS.find((m) => m.id === location.hash.slice(1));
  if (!mod || (mod.touchOnly && !HAS_TOUCH)) home();
  else { const name = t().mods[mod.id][0]; title.textContent = name; backLink.hidden = false; document.title = `${name} · Random`; cleanup = mod.render(view) || null; }
  scrollTo(0, 0);
}
addEventListener('hashchange', route);

// The two header buttons, language first. A language change redraws the current screen.
bindLangToggle(lang, document.getElementById('lang'));
let offThemeButton = bindThemeToggle(theme, document.getElementById('theme'), { lang: lang.get() });
lang.subscribe(() => {
  offThemeButton(); offThemeButton = bindThemeToggle(theme, document.getElementById('theme'), { lang: lang.get() });
  route();
});
route();

if ('serviceWorker' in navigator && location.protocol === 'https:') {
  addEventListener('load', () => navigator.serviceWorker.register('/sw.js').catch(() => {}));
}
