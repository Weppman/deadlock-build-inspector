'use strict';

// The OBS sidebar. It asks live.py once a second what it sees and shows the answer.
// The one thing it can change is the connection with Twitch.

const ADDRESS = 'http://127.0.0.1:8322'; // the same port as in live.py
const SLOTS = 12;
const SURE = 0.85;
const $ = (id) => document.getElementById(id);

let items = null; // what every item does, by name
let chosen = null; // the name of the item whose card is open
let shown = ''; // the items on screen now, to redraw only when something changed

function make(tag, className = '', text = '') {
  const element = document.createElement(tag);
  element.className = className;
  element.textContent = text;
  return element;
}

function showStatus(light, status, detail, twitch = '') {
  $('light').className = light;
  $('status').textContent = status;
  $('detail').textContent = detail;
  $('twitch').textContent = twitch && `Twitch: ${twitch}`;
}

function isRound(name) {
  return (items[name]?.sections ?? []).some((section) => section.type === 'Active');
}

function makeSlot(item) {
  if (!item) {
    const empty = make('div', 'slot');
    empty.append(make('span', 'picture'));
    return empty;
  }
  const slot = make('button', 'slot');
  slot.classList.toggle('round', isRound(item.name));
  slot.classList.toggle('unsure', item.score < SURE);
  slot.classList.toggle('chosen', item.name === chosen);
  if (item.cooldown !== null) {
    slot.classList.add('cooling');
    slot.style.setProperty('--over', item.cooldown);
  }
  const image = new Image();
  image.src = `../icons/${encodeURIComponent(item.name)}.png`;
  image.alt = item.name;
  const picture = make('span', 'picture');
  picture.append(image);
  slot.append(picture, make('span', 'sure', `${Math.round(item.score * 100)}%`));
  const choose = () => {
    chosen = item.name;
    for (const other of $('slots').children) {
      other.classList.toggle('chosen', other === slot);
    }
    showCard();
  };
  slot.onmouseenter = choose;
  slot.onfocus = choose;
  return slot;
}

function showItems(found) {
  const text = JSON.stringify(found.map((item) => [item.slot, item.name, item.score, item.cooldown]));
  if (text === shown) {
    return;
  }
  shown = text;
  const focused = [...$('slots').children].indexOf(document.activeElement);
  const bySlot = new Map(found.map((item) => [item.slot, item]));
  const slots = Array.from({ length: SLOTS }, (_, number) => makeSlot(bySlot.get(number)));
  $('slots').replaceChildren(...slots);
  if (focused >= 0) {
    slots[focused].focus();
  }
  $('count').textContent = found.length;
  if (!found.some((item) => item.name === chosen)) {
    chosen = null;
  }
  showCard();
}

function makeRow(label, value, className = '') {
  const row = make('div', `row ${className}`);
  row.append(make('span', '', label), make('b', '', value));
  return row;
}

function showCard() {
  const item = items[chosen];
  $('card').hidden = !item;
  if (!item) {
    return;
  }
  const price = item.souls ? `${item.souls.toLocaleString('en')} souls` : item.tier;
  const parts = [make('h3', '', item.name), make('p', 'price', `${item.category} · ${price}`)];
  for (const section of item.sections) {
    const part = make('div', 'part');
    if (section.type !== 'Innate') {
      part.append(makeRow(section.type, section.cooldown ? `${section.cooldown} cooldown` : '', 'kind'));
    }
    if (section.text) {
      part.append(make('p', '', section.text));
    }
    for (const stat of section.stats) {
      const row = makeRow(stat.label, stat.value);
      if (stat.scaling) {
        row.lastChild.append(make('span', 'scaling', ` (${stat.scaling})`));
      }
      part.append(row);
    }
    parts.push(part);
  }
  $('card').className = item.category;
  $('card').replaceChildren(...parts);
}

function showChanges(changes) {
  const rows = [...changes].reverse().map((change) => {
    const row = make('li');
    const time = new Date(change.time * 1000).toLocaleTimeString([], { hour12: false });
    row.append(make('time', '', time), make('span', '', change.text));
    return row;
  });
  $('changes').replaceChildren(...rows);
  $('noChanges').hidden = changes.length > 0;
}

async function ask(path) {
  const reply = await fetch(ADDRESS + path, { signal: AbortSignal.timeout(3000) });
  if (!reply.ok) {
    throw new Error(`${path} answered ${reply.status}`);
  }
  return reply.json();
}

function showConnect(state) {
  $('connect').hidden = !state?.can_connect;
  const connected = /^(Sending|Connected)$/.test(state?.twitch);
  $('connect').classList.toggle('quiet', connected);
  $('connect').textContent = connected ? 'Use another Twitch account' : 'Connect with Twitch';
}

async function connect() {
  const headers = { 'X-Build-Inspector': '1' };
  await fetch(`${ADDRESS}/connect`, { method: 'POST', headers });
  $('twitch').textContent = 'Twitch: Log in on the page in your browser';
}

async function update() {
  let state;
  try {
    items ??= Object.fromEntries(Object.values(await ask('/items')).map((item) => [item.name, item]));
    state = await ask('/state');
  } catch {
    showStatus('off', 'Not running', 'Choose Tools > Restart Build Inspector, or restart OBS.');
    $('main').hidden = true;
    showConnect(null);
    $('timing').textContent = '';
    items = null; // ask again next time, in case items.json was updated
    return;
  }
  showConnect(state);
  $('main').hidden = !state.connected;
  if (!state.connected) {
    showStatus('waiting', 'Waiting for OBS', state.message ?? 'Connecting...', state.twitch);
    $('timing').textContent = '';
    return;
  }
  const detail = state.items.length ? '' : ' · no item bar in this scene';
  showStatus('on', 'Watching', `Scene: ${state.scene}${detail}`, state.twitch);
  $('bar').src = `${ADDRESS}/bar.jpg?${Date.now()}`;
  showItems(state.items);
  showChanges(state.changes);
  $('timing').textContent = `Picture from OBS ${state.picture_ms} ms, reading items ${state.reading_ms} ms`;
}

async function loop() {
  await update();
  setTimeout(loop, 1000);
}

$('connect').onclick = () => connect().catch(console.error);
loop();
