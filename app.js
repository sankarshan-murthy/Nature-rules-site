/* Nature Rules – draft site. All progress is saved only in this browser. */
(() => {
'use strict';
const $ = (s, r = document) => r.querySelector(s);
const $$ = (s, r = document) => [...r.querySelectorAll(s)];

/* ================= DATA (easy to edit!) ================= */
const CAUSES = {
  wildlife: { label: 'Wildlife',   icon: '🦊', color: '#ffe1c2' },
  waste:    { label: 'Less waste', icon: '♻️', color: '#dff3c4' },
  water:    { label: 'Water',      icon: '💧', color: '#cfeaf5' },
  plants:   { label: 'Plants',     icon: '🌱', color: '#d8f0c0' },
  food:     { label: 'Food',       icon: '🥕', color: '#ffe3b8' },
  energy:   { label: 'Energy',     icon: '💡', color: '#fff0b3' },
  ocean:    { label: 'Ocean',      icon: '🌊', color: '#c9e6f2' },
};
const ZONES = {
  home:    { label: 'At home or school', sub: 'Small swaps, big difference', img: 'img/place-home.jpg' },
  outside: { label: 'Out in nature',     sub: 'Parks, gardens and forests', img: 'img/place-outside.jpg' },
  water:   { label: 'By the water',      sub: 'Taps, rivers and oceans',    img: 'img/place-water.jpg' },
};
const TIMES = { quick: '5 minutes', afternoon: 'An afternoon', week: 'One week' };

const MISSIONS = [
  { id: 'swap', zone: 'home', t: 'One small swap, seven days', cause: 'waste', place: 'home', time: 'week', xp: 50,
    d: 'Pick one single-use thing and swap it for something you already have. Keep it up for seven days.' },
  { id: 'second-life', zone: 'home', t: 'Give something a second life', cause: 'waste', place: 'home', time: 'afternoon', xp: 50, adult: true,
    d: 'Find something headed for the bin. Repair it, reuse it, or redesign it into something new.' },
  { id: 'room', zone: 'outside', t: 'Make room for wildlife', cause: 'wildlife', place: 'backyard', time: 'afternoon', xp: 50,
    d: 'Look up a plant or animal that lives near you, then sketch a balcony or garden it would love.' },
  { id: 'lights', zone: 'home', t: 'Lights-off detective', cause: 'energy', place: 'home', time: 'quick', xp: 20,
    d: 'Search your home for three things left on that nobody is using. Switch them off!' },
  { id: 'unplug', zone: 'home', t: 'Unplug the sleepers', cause: 'energy', place: 'home', time: 'quick', xp: 20, adult: true,
    d: 'Chargers use power even when nothing is plugged in. With a grown-up, find two and unplug them.' },
  { id: 'tap', zone: 'water', t: 'Tap-off toothbrush challenge', cause: 'water', place: 'home', time: 'quick', xp: 20,
    d: 'Turn the tap off while you brush your teeth. See if your whole family can do it tonight.' },
  { id: 'shower', zone: 'water', t: 'One-song shower', cause: 'water', place: 'home', time: 'quick', xp: 20,
    d: 'Pick your favorite song and try to finish your shower before it ends.' },
  { id: 'sort', zone: 'home', t: 'Recycling sorter', cause: 'waste', place: 'home', time: 'quick', xp: 20,
    d: 'Check your recycling bin. Is anything in the wrong place? Sort five things the right way.' },
  { id: 'veg', zone: 'home', t: 'Try a new veggie hero', cause: 'food', place: 'home', time: 'quick', xp: 20,
    d: 'Pick one fruit or vegetable you have never tried and taste it. Rate it out of five stars.' },
  { id: 'lunch', zone: 'home', t: 'One more plant-based lunch', cause: 'food', place: 'school', time: 'week', xp: 60,
    d: "Lola's very first idea! Ask your school if it could offer one more plant-based meal." },
  { id: 'bottle', zone: 'home', t: 'Bring-your-own-bottle day', cause: 'waste', place: 'school', time: 'week', xp: 50,
    d: 'Get your class to bring refillable bottles for one day. Count how many plastic bottles you saved.' },
  { id: 'classplant', zone: 'home', t: 'Adopt a classroom plant', cause: 'plants', place: 'school', time: 'week', xp: 40,
    d: 'Ask your teacher if the class can look after a plant. Take turns watering it for a week.' },
  { id: 'bughotel', zone: 'outside', t: 'Build a bug hotel', cause: 'wildlife', place: 'backyard', time: 'afternoon', xp: 40, adult: true,
    d: 'Stack sticks, pinecones and dry leaves in a quiet corner. Tiny guests will check in soon.' },
  { id: 'waterdish', zone: 'outside', t: 'Bee and bird water bar', cause: 'wildlife', place: 'backyard', time: 'quick', xp: 20,
    d: 'Put out a shallow dish of water with a few pebbles so bees and birds can land and drink.' },
  { id: 'seed', zone: 'outside', t: 'Plant one seed', cause: 'plants', place: 'backyard', time: 'quick', xp: 20,
    d: 'Plant a seed in a pot or a patch of soil. Give it a name and a little water.' },
  { id: 'birdcount', zone: 'outside', t: 'Ten-minute bird count', cause: 'wildlife', place: 'park', time: 'quick', xp: 20,
    d: 'Sit quietly and count every bird you see or hear in ten minutes. How many different kinds?' },
  { id: 'leaves', zone: 'outside', t: 'Five-tree leaf hunt', cause: 'plants', place: 'park', time: 'afternoon', xp: 30,
    d: 'Find fallen leaves from five different trees. Make rubbings and try to name each tree.' },
  { id: 'litter', zone: 'water', t: 'Five-piece litter pick', cause: 'ocean', place: 'beach', time: 'quick', xp: 25, adult: true,
    d: 'With a grown-up and gloves, pick up five pieces of litter before they wash into the water.' },
  { id: 'postcard', zone: 'water', t: 'Ocean postcard', cause: 'ocean', place: 'anywhere', time: 'quick', xp: 20,
    d: 'Draw a postcard with one amazing ocean fact and give it to someone you know.' },
  { id: 'draw', zone: 'outside', t: 'Draw a creature that needs us', cause: 'wildlife', place: 'anywhere', time: 'quick', xp: 20,
    d: 'Draw an endangered animal and write one thing people can do to help it.' },
  { id: 'rain', zone: 'water', t: 'Rain catcher', cause: 'water', place: 'home', time: 'quick', xp: 20,
    d: 'Put a bucket or bowl outside before it rains. Use what you catch to water a plant.' },
  { id: 'drip', zone: 'water', t: 'Drip detective', cause: 'water', place: 'home', time: 'quick', xp: 20,
    d: 'Check every tap at home for drips. Found one? Tell a grown-up so it can be fixed.' },
];
const byId = id => MISSIONS.find(m => m.id === id);

const BUDDIES = {
  turtle:   { name: 'Sea Turtle', img: 'img/turtle.jpg', pos: '62% 50%', tag: 'Calm Ocean Guardian', mission: 'tap',
    d: 'You are calm, kind and care about every drop of water. Rivers and oceans are lucky to have you.' },
  panda:    { name: 'Panda', img: 'img/panda.jpg', pos: '38% 45%', tag: 'Gentle Plant Protector', mission: 'seed',
    d: 'You love growing things and taking your time. Wherever you go, something green starts to sprout.' },
  redpanda: { name: 'Red Panda', img: 'img/redpanda-hooray.jpg', pos: '40% 38%', tag: 'Curious Wildlife Watcher', mission: 'birdcount',
    d: 'You notice what others miss and love learning how nature works. Animals have a clever friend in you.' },
  fox:      { name: 'Fox', img: 'img/fox.jpg', pos: '45% 30%', tag: 'Clever Waste Wizard', mission: 'sort',
    d: 'You can turn almost anything into something new. Trash does not stand a chance against your ideas.' },
};
const QUIZ = [
  { q: 'What does your perfect Saturday look like?', a: [
    ['🌊', 'Splashing around in water', 'turtle'], ['🌻', 'Planting things in the garden', 'panda'],
    ['🔭', 'Spotting animals with binoculars', 'redpanda'], ['📦', 'Building something from old boxes', 'fox']] },
  { q: 'Pick a superpower!', a: [
    ['🫧', 'Breathing underwater', 'turtle'], ['🌿', 'Talking to plants', 'panda'],
    ['🌳', 'Climbing any tree', 'redpanda'], ['✨', 'Turning trash into treasure', 'fox']] },
  { q: 'You spot some litter at the park. What do you do?', a: [
    ['💧', 'Grab it before it reaches the water', 'turtle'], ['🤝', 'Round up friends for a clean-up', 'panda'],
    ['💬', 'Explain to people why it matters', 'redpanda'], ['🎨', 'Make art out of it', 'fox']] },
  { q: 'Where is the best spot for a snack?', a: [
    ['🏖️', 'On the beach', 'turtle'], ['🎋', 'In a bamboo grove', 'panda'],
    ['🍂', 'High up in a tree', 'redpanda'], ['🏕️', 'In a cosy den', 'fox']] },
  { q: 'What would you protect first?', a: [
    ['🐋', 'Oceans and rivers', 'turtle'], ['🌱', 'Plants and gardens', 'panda'],
    ['🦌', 'Forests and their animals', 'redpanda'], ['🌍', 'A planet with way less trash', 'fox']] },
];

// x and y are percentages across and down the hero photo
const CRITTERS = [
  { id: 'parrot', size: 2.5, look: 'saturate(.75) brightness(.8)', peek: false, name: 'Parrot', img: 'img/parrot.jpg', pos: '55% 35%', x: 83, y: 73.5, mission: 'birdcount',
    fact: 'Parrots can use their feet like hands to hold their food while they eat.', hint: 'Someone green is perched in the bright green trees.' },
  { id: 'turtle', size: 4.6, look: 'saturate(.45) brightness(.75) opacity(.5)', peek: false, name: 'Sea turtle', img: 'img/turtle.jpg', pos: '62% 50%', x: 66.4, y: 66, mission: 'postcard',
    fact: 'Sea turtles have been swimming in the oceans since the time of the dinosaurs.', hint: 'Look for a swimmer just under the blue water.' },
  { id: 'deer', size: 2.1, look: 'saturate(.5) brightness(.62)', peek: true, name: 'Deer', img: 'img/deer.jpg', pos: '55% 38%', x: 79, y: 53.6, mission: 'leaves',
    fact: "A deer's antlers fall off and grow back every single year.", hint: 'Someone with antlers is standing on the far shore.' },
  { id: 'squirrel', size: 2.8, look: 'saturate(.55) brightness(.6)', peek: true, name: 'Squirrel', img: 'img/squirrel.jpg', pos: '50% 50%', x: 60.4, y: 79.6, mission: 'seed',
    fact: 'Squirrels plant new trees by accident when they forget where they buried their nuts.', hint: 'A fluffy someone is peeking out of a tall treetop.' },
  { id: 'bee', size: 3, look: 'saturate(.85) brightness(.98)', peek: false, name: 'Bumblebee', img: 'img/bee.jpg', pos: '50% 50%', x: 74, y: 87.5, mission: 'waterdish',
    fact: 'Bees do a waggle dance to tell their friends where the best flowers are.', hint: 'Listen for buzzing in the golden trees at the bottom.' },
];

const LEVELS = [
  { xp: 0, name: 'Seedling' }, { xp: 60, name: 'Sprout' }, { xp: 150, name: 'Sapling' }, { xp: 300, name: 'Mighty Oak' },
];
const GARDEN_ITEMS = ['🌱','🌼','🦋','🌷','🍄','🌻','🐞','🌸','🐦','🌿','🍓','🐌','🌺','🐝','🦔','🌹','🐿️','🌾','🐇','🌈'];
const AIR = new Set(['🦋','🐦','🐝','🌈']);
const GROUND_SLOTS = [[96,318],[545,322],[190,338],[455,340],[52,352],[598,356],[236,366],[408,370],[140,374],[505,378],[318,384],[24,322],[618,318],[262,330],[388,334],[575,388]];
const AIR_SLOTS = [[150,170],[500,150],[560,215],[320,70]];

/* ================= STATE ================= */
const KEY = 'nature-rules-draft-v2';
const blank = () => ({ buddy: null, xp: 0, active: [], done: [], found: [] });
let state = blank();
try { state = Object.assign(blank(), JSON.parse(localStorage.getItem(KEY) || '{}')); } catch (e) {}
const save = () => { try { localStorage.setItem(KEY, JSON.stringify(state)); } catch (e) {} };
let zone = null, zoneShown = [];
let spinMission = null;
let shownPlants = 0;

function levelInfo() {
  let i = 0;
  LEVELS.forEach((l, n) => { if (state.xp >= l.xp) i = n; });
  const next = LEVELS[i + 1];
  const pct = next ? Math.round(((state.xp - LEVELS[i].xp) / (next.xp - LEVELS[i].xp)) * 100) : 100;
  return { i, name: LEVELS[i].name, next, pct };
}
function addXp(n, why) {
  const before = levelInfo().i;
  state.xp += n; save();
  toast(`+${n} XP · ${why}`);
  const pill = $('.garden-pill'); pill.classList.remove('bump'); void pill.offsetWidth; pill.classList.add('bump');
  if (levelInfo().i > before) setTimeout(() => { toast(`Level up! You are now a ${levelInfo().name} 🌟`); confetti(); }, 1400);
}

/* ================= MISSION CARDS ================= */
function mcard(m) {
  const c = CAUSES[m.cause];
  const done = state.done.includes(m.id), active = state.active.includes(m.id);
  const btn = done
    ? `<button class="btn btn-sm btn-dark" disabled>Done 🌟</button>`
    : active
      ? `<button class="btn btn-sm btn-coral" data-act="done" data-id="${m.id}">I did it! ✓</button>`
      : `<button class="btn btn-sm btn-dark" data-act="start" data-id="${m.id}">Start mission</button>`;
  return `<article class="mcard${done ? ' done' : ''}" data-id="${m.id}">
    <div class="mcard-top"><span class="mcard-icon" style="--c:${c.color}" aria-hidden="true">${c.icon}</span><span class="xp">+${m.xp} XP</span></div>
    <h4>${m.t}</h4>
    <p>${m.d}</p>
    <div class="meta"><span>⏱ ${TIMES[m.time]}</span>${m.adult ? '<span>🧑‍🤝‍🧑 With a grown-up</span>' : ''}</div>
    ${btn}
  </article>`;
}
function startMission(id) {
  if (state.active.includes(id) || state.done.includes(id)) return;
  state.active.push(id); save();
  toast('Mission added to your garden 🌱');
  renderAll();
}
function completeMission(id) {
  if (state.done.includes(id)) return;
  state.active = state.active.filter(x => x !== id);
  state.done.push(id);
  addXp(byId(id).xp, 'Mission complete!');
  confetti();
  renderAll();
}
document.addEventListener('click', e => {
  const b = e.target.closest('[data-act]');
  if (!b) return;
  if (b.dataset.act === 'start') startMission(b.dataset.id);
  if (b.dataset.act === 'done') completeMission(b.dataset.id);
});
function refreshCards() {
  $$('.mcard[data-id]').forEach(el => { el.outerHTML = mcard(byId(el.dataset.id)); });
}

/* ================= HERO PHOTO ================= */
const HERO_RATIO = 3 / 2;
function sizePhoto() {
  const sc = $('#scene'), W = sc.clientWidth, H = sc.clientHeight;
  let w = W * 1.04, h = w / HERO_RATIO;
  if (h < H * 1.04) { h = H * 1.04; w = h * HERO_RATIO; }
  // keep the right-hand side of the photo (where the friends hide) in view on narrow screens
  const left = W < 900 ? (W - w) * .62 : (W - w) * .6;
  Object.assign($('#photo').style, { width: w + 'px', height: h + 'px', left: left + 'px', top: (H - h) * .7 + 'px' });
}
function spotHTML(c) {
  if (state.found.includes(c.id))
    return `<button class="spot found" type="button" data-critter="${c.id}" style="left:${c.x}%;top:${c.y}%" aria-label="${c.name}"><img src="${c.img}" alt="" style="object-position:${c.pos}"></button>`;
  return `<button class="spot camo" type="button" data-critter="${c.id}" style="left:${c.x}%;top:${c.y}%;--s:${c.size}%;--f:${c.look}" aria-label="Something is hiding here"><img src="img/cut-${c.id}.png" alt="" class="${c.peek ? 'peek' : ''}"><b></b></button>`;
}
function buildScene() {
  $('#spots').innerHTML = CRITTERS.map(spotHTML).join('');
  sizePhoto();
}
let nudgeT;
function armNudge() {
  clearTimeout(nudgeT); $('#hintBtn').classList.remove('nudge');
  if (state.found.length < CRITTERS.length) nudgeT = setTimeout(() => $('#hintBtn').classList.add('nudge'), 30000);
}
$('#spots').addEventListener('click', e => { const b = e.target.closest('.spot'); if (b) findCritter(b.dataset.critter); });
addEventListener('resize', sizePhoto);
if (!matchMedia('(prefers-reduced-motion: reduce)').matches) {
  $('.hero').addEventListener('pointermove', e => {
    if (innerWidth < 900) return;
    const r = $('.hero').getBoundingClientRect();
    const dx = (e.clientX - r.left) / r.width - .5, dy = (e.clientY - r.top) / r.height - .5;
    $('#photo').style.transform = `translate(${-dx * 14}px,${-dy * 8}px)`;
  });
}
function findCritter(id) {
  const c = CRITTERS.find(x => x.id === id);
  const isNew = !state.found.includes(id);
  if (isNew) {
    state.found.push(id); save();
    $(`[data-critter="${id}"]`).outerHTML = spotHTML(c);
    addXp(5, `You found the ${c.name.toLowerCase()}!`);
    renderFinder(); renderGarden();
    if (state.found.length === CRITTERS.length) celebrateNext = true;
  }
  openModal(`<img class="modal-img" src="${c.img}" alt="${c.name}" style="object-position:${c.pos}">
    <h3 id="modalTitle">${isNew ? 'You found the ' + c.name.toLowerCase() + '!' : c.name}</h3>
    <p class="fact"><small>Did you know?</small>${c.fact}</p>
    ${mcard(byId(c.mission))}`);
}
function renderFinder() {
  $('#foundCount').textContent = state.found.length;
  $('#finderSlots').innerHTML = CRITTERS.map(c => state.found.includes(c.id)
    ? `<button class="slot on" type="button" data-show="${c.id}" aria-label="${c.name}"><img src="${c.img}" alt="" style="object-position:${c.pos}"></button>`
    : `<span class="slot" aria-label="Not found yet">?</span>`).join('');
  $('#hintBtn').disabled = state.found.length === CRITTERS.length;
  armNudge();
}
$('#finderSlots').addEventListener('click', e => { const b = e.target.closest('[data-show]'); if (b) findCritter(b.dataset.show); });
$('#hintBtn').addEventListener('click', () => {
  const left = CRITTERS.filter(c => !state.found.includes(c.id));
  if (!left.length) return;
  const c = left[0];
  armNudge();
  toast('Hint: ' + c.hint);
  const el = $(`[data-critter="${c.id}"]`);
  el.classList.remove('hinting'); void el.offsetWidth; el.classList.add('hinting');
  setTimeout(() => el.classList.remove('hinting'), 3800);
});

/* ================= QUIZ ================= */
let qi = 0, scores = {};
function renderQuiz() {
  const card = $('#quizCard');
  if (state.buddy && qi === 0) return renderResult(false);
  const q = QUIZ[qi];
  card.innerHTML = `<div class="q-progress">${QUIZ.map((_, i) => `<i class="${i <= qi ? 'on' : ''}"></i>`).join('')}</div>
    <div class="q-anim">
      <div class="q-step">Question ${qi + 1} of ${QUIZ.length}</div>
      <h3 class="q-title">${q.q}</h3>
      <div class="answers">${q.a.map(([e, t, b]) => `<button class="answer" type="button" data-b="${b}"><span aria-hidden="true">${e}</span>${t}</button>`).join('')}</div>
    </div>`;
}
function renderResult(fresh) {
  const b = BUDDIES[state.buddy];
  $('#quizCard').innerHTML = `<div class="result q-anim">
      <img class="result-photo" src="${b.img}" alt="${b.name}" style="object-position:${b.pos}">
      <h3>You're the ${b.name}!</h3>
      <span class="tag">${b.tag}</span>
      <p>${b.d}</p>
      <p style="font-weight:800;margin-bottom:10px">Your first mission:</p>
      ${mcard(byId(b.mission))}
      <div class="result-actions"><button class="link-btn" type="button" id="retake">Take the quiz again</button></div>
    </div>`;
  $('#retake').addEventListener('click', () => { state.buddy = null; save(); qi = 0; scores = {}; renderQuiz(); renderNav(); renderGarden(); });
  if (fresh) confetti();
}
$('#quizCard').addEventListener('click', e => {
  const a = e.target.closest('.answer');
  if (!a) return;
  scores[a.dataset.b] = (scores[a.dataset.b] || 0) + 1;
  qi++;
  if (qi < QUIZ.length) return renderQuiz();
  const first = !state.buddy && !state._quizXp;
  state.buddy = Object.keys(scores).sort((x, y) => scores[y] - scores[x])[0];
  qi = 0; scores = {}; save();
  renderResult(true); renderNav(); renderGarden();
  if (first) { state._quizXp = true; addXp(10, `Meet your buddy, the ${BUDDIES[state.buddy].name}!`); renderNav(); renderGarden(); }
});

/* ================= WHEEL ================= */
const SLICES = ['wildlife', 'waste', 'water', 'plants', 'food', 'energy', 'ocean', 'wild'];
const SLICE_COLORS = ['#ffb37a', '#d6f08a', '#8ed1e0', '#9ad67c', '#ffc857', '#fff0a6', '#62b6c9', '#f6f2e7'];
let rot = 0, spinning = false;
function buildWheel() {
  const cx = 200, r = 200, pt = a => [cx + r * Math.sin(a * Math.PI / 180), cx - r * Math.cos(a * Math.PI / 180)];
  let s = '';
  SLICES.forEach((k, i) => {
    const [x0, y0] = pt(i * 45 - 22.5), [x1, y1] = pt(i * 45 + 22.5);
    const c = CAUSES[k] || { icon: '✨', label: 'Surprise' };
    s += `<path d="M${cx} ${cx} L${x0} ${y0} A${r} ${r} 0 0 1 ${x1} ${y1}Z" fill="${SLICE_COLORS[i]}" stroke="#08201a" stroke-width="3"/>
      <g transform="rotate(${i * 45} ${cx} ${cx})"><text x="200" y="74" font-size="50" text-anchor="middle" dominant-baseline="central">${c.icon}</text></g>`;
  });
  $('#wheel').innerHTML = `<svg viewBox="0 0 400 400" aria-hidden="true">${s}</svg>`;
}
$('#spinBtn').addEventListener('click', () => {
  if (spinning) return;
  spinning = true;
  const i = Math.floor(Math.random() * SLICES.length);
  const jitter = (Math.random() - .5) * 30;
  rot = Math.ceil(rot / 360) * 360 + 360 * 5 + (360 - i * 45) + jitter;
  $('#wheel').style.transform = `rotate(${rot}deg)`;
  $('#spinResult').innerHTML = `<div class="spin-placeholder">Spinning…</div>`;
  setTimeout(() => {
    spinning = false;
    const k = SLICES[i];
    let pool = MISSIONS.filter(m => m.time === 'quick' && (k === 'wild' || m.cause === k));
    const fresh = pool.filter(m => !state.done.includes(m.id) && m.id !== (spinMission && spinMission.id));
    if (fresh.length) pool = fresh;
    spinMission = pool[Math.floor(Math.random() * pool.length)];
    $('#spinResult').innerHTML = `<div class="q-anim">${mcard(spinMission)}</div>`;
  }, matchMedia('(prefers-reduced-motion: reduce)').matches ? 50 : 4300);
});

/* ================= PICK A PLACE ================= */
function renderPlaces() {
  $('#placeGrid').innerHTML = Object.entries(ZONES).map(([k, z]) =>
    `<button class="place" type="button" data-zone="${k}" aria-pressed="${zone === k}"><img src="${z.img}" alt="" loading="lazy"><span>${z.label}<small>${z.sub}</small></span></button>`).join('');
}
function pickThree() {
  const mix = a => a.slice().sort(() => Math.random() - .5);
  const all = MISSIONS.filter(m => m.zone === zone);
  const rank = m => (zoneShown.includes(m.id) ? 2 : 0) + (state.done.includes(m.id) ? 1 : 0);
  zoneShown = mix(all).sort((x, y) => rank(x) - rank(y)).slice(0, 3).map(m => m.id);
}
function renderMissions() {
  $('#placeMissions').hidden = !zone;
  if (zone) $('#missionGrid').innerHTML = zoneShown.map(id => mcard(byId(id))).join('');
}
$('#placeGrid').addEventListener('click', e => {
  const b = e.target.closest('.place');
  if (!b) return;
  zone = b.dataset.zone; zoneShown = []; pickThree(); renderPlaces(); renderMissions();
  $('#missionGrid').classList.remove('q-anim'); void $('#missionGrid').offsetWidth; $('#missionGrid').classList.add('q-anim');
  $('#placeMissions').scrollIntoView({ behavior: 'smooth', block: 'nearest' });
});
$('#shuffleBtn').addEventListener('click', () => {
  pickThree(); renderMissions();
  $('#missionGrid').classList.remove('q-anim'); void $('#missionGrid').offsetWidth; $('#missionGrid').classList.add('q-anim');
});

/* ================= GARDEN ================= */
function renderGarden() {
  const L = levelInfo();
  const count = Math.min(GARDEN_ITEMS.length, Math.floor(state.xp / 20));
  let g = 0, a = 0, plants = '';
  for (let i = 0; i < count; i++) {
    const it = GARDEN_ITEMS[i], air = AIR.has(it);
    const [x, y] = air ? AIR_SLOTS[a++ % AIR_SLOTS.length] : GROUND_SLOTS[g++ % GROUND_SLOTS.length];
    const size = it === '🌈' ? 90 : air ? 26 : 30 + (i % 3) * 5;
    plants += `<text class="${i >= shownPlants ? 'plant' : ''}" x="${x}" y="${y}" font-size="${size}" text-anchor="middle">${it}</text>`;
  }
  shownPlants = count;
  const scale = [.38, .62, .84, 1.05][L.i];
  const buddy = state.buddy ? `<g class="gbuddy"><circle cx="420" cy="262" r="35" fill="#fff"/><image href="${BUDDIES[state.buddy].img}" x="377" y="230" width="86" height="64" clip-path="url(#bclip)" preserveAspectRatio="xMidYMid slice"/></g>` : '';
  $('#gardenSvg').innerHTML = `<svg viewBox="0 0 640 400" role="img" aria-label="Your garden with ${count} things growing in it">
    <defs><clipPath id="bclip"><circle cx="420" cy="262" r="31"/></clipPath><linearGradient id="gsky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#bfe6f2"/><stop offset="1" stop-color="#fdf3cf"/></linearGradient>
    <linearGradient id="ghill" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#9fd06a"/><stop offset="1" stop-color="#5f9f48"/></linearGradient></defs>
    <rect width="640" height="400" fill="url(#gsky)"/>
    <circle cx="545" cy="72" r="38" fill="#ffd66b"/><circle cx="545" cy="72" r="56" fill="#ffd66b" opacity=".25"/>
    <g fill="#fff" opacity=".9"><ellipse cx="120" cy="80" rx="54" ry="16"/><ellipse cx="150" cy="68" rx="34" ry="14"/><ellipse cx="390" cy="118" rx="44" ry="12"/></g>
    <path d="M0 290 C 120 230, 260 250, 400 262 C 500 270, 580 250, 640 262 L640 400 L0 400Z" fill="#b9dd8a"/>
    <path d="M0 300 C 160 252, 480 252, 640 300 L640 400 L0 400Z" fill="url(#ghill)"/>
    <g class="gtree" style="transform:scale(${scale})">
      <path d="M308 282 C 312 240, 310 210, 306 180 L334 180 C 330 210, 328 240, 332 282Z" fill="#7a5230"/>
      <circle cx="320" cy="130" r="72" fill="#2f7d4a"/><circle cx="262" cy="160" r="50" fill="#37894f"/><circle cx="378" cy="160" r="50" fill="#37894f"/>
      <circle cx="300" cy="100" r="44" fill="#48a05e"/><circle cx="350" cy="118" r="36" fill="#48a05e"/>
      ${L.i >= 3 ? '<g fill="#ff6b5c"><circle cx="280" cy="150" r="7"/><circle cx="345" cy="95" r="7"/><circle cx="372" cy="165" r="7"/><circle cx="310" cy="175" r="7"/></g>' : ''}
    </g>
    ${buddy}${plants}
  </svg>`;
  $('#gardenCaption').textContent = count === 0
    ? 'Your garden is waiting. Finish a mission to plant your first seed!'
    : `${count} thing${count === 1 ? '' : 's'} growing · ${state.done.length} mission${state.done.length === 1 ? '' : 's'} done`;
  $('#levelName').textContent = L.name;
  $('#xpFill').style.width = L.pct + '%';
  $('#xpBar').setAttribute('aria-valuenow', L.pct);
  $('#xpNote').textContent = L.next ? `${state.xp} XP · ${L.next.xp - state.xp} more to become a ${L.next.name}` : `${state.xp} XP · You reached the top level!`;
  $('#buddyChip').innerHTML = state.buddy
    ? `<img src="${BUDDIES[state.buddy].img}" alt="" style="object-position:${BUDDIES[state.buddy].pos}"><span>Your buddy is the <b>${BUDDIES[state.buddy].name}</b><br><small>${BUDDIES[state.buddy].tag}</small></span>`
    : `<span class="be">❓</span><span>No buddy yet. <a href="#quiz">Take the quiz</a></span>`;
  const rows = [...state.active.map(id => [id, false]), ...state.done.slice().reverse().map(id => [id, true])];
  $('#myMissions').innerHTML = rows.length ? rows.map(([id, done]) => {
    const m = byId(id);
    return `<li class="${done ? 'done' : ''}"><span aria-hidden="true">${CAUSES[m.cause].icon}</span><span class="t">${m.t}</span>${done
      ? `<span>+${m.xp} ✓</span>` : `<button class="btn btn-sm btn-coral" data-act="done" data-id="${id}">I did it!</button>`}</li>`;
  }).join('') : `<li class="none">Nothing yet. <a href="#spin">Spin the wheel</a> or <a href="#missions">pick a place</a> to get going.</li>`;
}
$('#resetBtn').addEventListener('click', () => {
  if (!state.xp && !state.active.length && !state.buddy) return;
  $('#resetBtn').textContent = 'Garden cleared. Fresh start!';
  setTimeout(() => { $('#resetBtn').textContent = 'Start over (clear my garden)'; }, 2500);
  state = blank(); save(); shownPlants = 0; qi = 0; scores = {}; spinMission = null;
  $('#spinResult').innerHTML = `<div class="spin-placeholder">Your mission will land here. Give it a spin!</div>`;
  zone = null; renderPlaces(); buildScene(); renderFinder(); renderQuiz(); renderAll();
});

/* ================= NAV / MODAL / TOAST / CONFETTI ================= */
function renderNav() {
  $('#navXp').textContent = state.xp;
  $('#navBuddy').innerHTML = state.buddy ? `<img src="${BUDDIES[state.buddy].img}" alt="" style="object-position:${BUDDIES[state.buddy].pos}">` : '🌱';
}
function renderAll() { refreshCards(); renderMissions(); renderGarden(); renderNav(); }

let lastFocus = null;
function openModal(html) {
  lastFocus = document.activeElement;
  $('#modalBody').innerHTML = html;
  $('#modal').hidden = false;
  $('.modal-x').focus();
}
let celebrateNext = false;
function closeModal() {
  $('#modal').hidden = true;
  if (celebrateNext) {
    celebrateNext = false;
    addXp(20, 'Bonus for finding everyone!'); renderGarden(); renderNav(); confetti();
    return openModal(`<img class="modal-img" src="img/giraffe.jpg" alt="A giraffe pulling a funny face" style="object-position:45% 40%">
      <h3 id="modalTitle">You found all five!</h3>
      <p class="fact"><small>Bonus</small>Even the giraffe is impressed. Here is +20 XP for your garden.</p>
      <a class="btn btn-dark" href="#quiz" data-close>Now find my nature buddy →</a>`);
  }
  if (lastFocus && lastFocus.focus) lastFocus.focus();
}
$('#modal').addEventListener('click', e => { if (e.target.closest('[data-close]')) closeModal(); });
document.addEventListener('keydown', e => { if (e.key === 'Escape' && !$('#modal').hidden) closeModal(); });

let toastT;
function toast(msg) {
  const t = $('#toast');
  t.textContent = msg; t.classList.add('show');
  clearTimeout(toastT); toastT = setTimeout(() => t.classList.remove('show'), 2600);
}

function confetti() {
  if (matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  const cv = $('#confetti'), ctx = cv.getContext('2d');
  const W = cv.width = innerWidth, H = cv.height = innerHeight;
  const colors = ['#d6f08a', '#7fbf4d', '#ffc857', '#ff8a5c', '#8ed1e0', '#2f6b4f'];
  const ps = Array.from({ length: 110 }, () => ({
    x: W / 2 + (Math.random() - .5) * W * .5, y: H * .35 + (Math.random() - .5) * 80,
    vx: (Math.random() - .5) * 13, vy: -Math.random() * 13 - 3, r: 5 + Math.random() * 7,
    a: Math.random() * 6.3, va: (Math.random() - .5) * .3, c: colors[Math.floor(Math.random() * colors.length)],
  }));
  let n = 0;
  (function tick() {
    ctx.clearRect(0, 0, W, H);
    ps.forEach(p => {
      p.vy += .32; p.vx *= .99; p.x += p.vx; p.y += p.vy; p.a += p.va;
      ctx.save(); ctx.translate(p.x, p.y); ctx.rotate(p.a); ctx.fillStyle = p.c;
      ctx.beginPath(); ctx.ellipse(0, 0, p.r, p.r * .45, 0, 0, 6.3); ctx.fill(); ctx.restore();
    });
    if (++n < 150) requestAnimationFrame(tick); else ctx.clearRect(0, 0, W, H);
  })();
}

/* ================= INIT ================= */
addEventListener('scroll', () => $('#nav').classList.toggle('scrolled', scrollY > 40), { passive: true });
buildScene(); renderFinder(); buildWheel(); renderQuiz(); renderPlaces();
shownPlants = Math.min(GARDEN_ITEMS.length, Math.floor(state.xp / 20));
renderAll();

const io = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); } }), { threshold: .12 });
$$('.quiz-intro, .quiz-card, .wheel-wrap, .spin-copy, .garden-panel, .garden-side, .story-grid > *').forEach(el => { el.classList.add('reveal'); io.observe(el); });
})();
