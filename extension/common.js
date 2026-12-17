'use strict';
// Small things this browser remembers for the broadcaster: where the item bar is, and the draft.
const Memory = {
  load(name) {
    try { return JSON.parse(localStorage.getItem('build-inspector-'+name)); } catch { return null; }
  },
  save(name, value) {
    try { localStorage.setItem('build-inspector-'+name,JSON.stringify(value)); } catch { /* not allowed here */ }
  }
};
// Only item IDs and bounded HUD offsets cross the wire. Never forward images or auth data.
const Market = (() => {
  const byId = new Map(items.map(i => [i.id, i]));
  const tiers = ['', 'I', 'II', 'III', 'IV'];
  const num = value => value.toLocaleString('en-US');
  const blank = () => ({ids: Array(12).fill(null), dx: 0, dy: 0});
  const $ = id => document.getElementById(id);
  const el = (name, className, label) => {
    const n = document.createElement(name);
    if (className) n.className = className;
    if (label !== undefined) n.textContent = label;
    return n;
  };
  function image(item) {
    const img = el('img', 'icon');
    img.alt = '';
    img.src = 'icons/' + item.id + '.webp';
    img.draggable = false;
    return img;
  }
  function control(label, css, callback) {
    const b = el('button', css);
    b.type = 'button';
    b.setAttribute('aria-label', label);
    b.addEventListener('click', callback);
    return b;
  }
  function normalize(s) {
    return s.toLowerCase().replace(/[^a-z0-9]/g,'');
  }
  function match(item, query) {
    return normalize(item.name).includes(normalize(query));
  }
  function inspect(value) {
    if (!value || !Array.isArray(value.ids) || value.ids.length !== 12) return null;
    if (!Number.isInteger(value.dx) || Math.abs(value.dx)>14 ||
        !Number.isInteger(value.dy) || Math.abs(value.dy)>17) return null;
    const ids = value.ids.filter(id => id !== null);
    if (ids.some(id => !byId.has(id)) || new Set(ids).size !== ids.length) return null;
    return {ids: [...value.ids], dx: value.dx, dy: value.dy};
  }
  function unpack(raw) {
    if (typeof raw !== 'string' || raw.length>1024) return null;
    try {
      const obj = JSON.parse(raw), value = inspect(obj);
      if (!value || obj.protocol !== 'build/1' || !Number.isSafeInteger(obj.when) ||
          !['scan','editor','clear'].includes(obj.mode)) return null;
      if (obj.mode === 'clear' && value.ids.some(Boolean)) return null;
      // How many seconds the items stay when nothing more arrives. The server asks for longer.
      const keep = Number.isInteger(obj.keep) && obj.keep>0 && obj.keep<=300 ? obj.keep : 25;
      return {...value, mode:obj.mode, when:obj.when, keep};
    } catch { return null; }
  }
  function packet(value, mode, when = Date.now()) {
    const build = inspect(value);
    if (!build) throw Error('Invalid inventory');
    return JSON.stringify({protocol:'build/1', ...build, mode, when});
  }
  function same(a,b) {
    return !!a && !!b && a.dx===b.dx && a.dy===b.dy && a.ids.every((id,i)=>id===b.ids[i]);
  }
  const count = build => build.ids.filter(Boolean).length;
  return {byId, tiers, num, blank, $, el, image, control, match, inspect, unpack, packet, same, count};
})();
