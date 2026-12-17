'use strict';
const Viewer = (() => {
  const {byId, num, tiers, $, el, control, image, match} = Market;
  const root = $('overlay'), drawer = $('drawer'), card = $('card');
  const small = matchMedia('(max-width:690px)');
  let state = Market.blank(), view = 'build', category = 'All', focus = null;
  let pinned = false, expanded = false, away, highlight = false, controls = true;
  function markActive() {
    for (const btn of root.querySelectorAll('[data-item]')) {
      const selected = !!focus && Number(btn.dataset.item) === focus.id;
      btn.classList.toggle('active',selected);
      btn.setAttribute('aria-pressed',String(selected && pinned));
    }
    $('pin').setAttribute('aria-pressed',String(pinned));
    $('pin').querySelector('span').textContent = pinned ? 'Pinned' : 'Pin';
  }
  function chrome() {
    root.classList.toggle('showing', !card.hidden);
    root.classList.toggle('open', !drawer.hidden);
    root.classList.toggle('idle', !controls && !highlight);
    $('launch').hidden = !drawer.hidden || !card.hidden;
    $('launch').setAttribute('aria-expanded',String(!drawer.hidden));
  }
  function close() {
    clearTimeout(away);
    focus = null;
    card.hidden = true;
    pinned = false;
    expanded = false;
    markActive();
    chrome();
  }
  function leave() {
    if (!pinned) {
      clearTimeout(away);
      away = setTimeout(() => { if(!pinned) close(); },310);
    }
  }
  function stats(item) {
    $('statLine').hidden = expanded;
    $('groups').hidden = !expanded;
    $('more').setAttribute('aria-expanded',String(expanded));
    $('more').querySelector('span').textContent = expanded ? 'Summary' : 'All stats';
    $('statLine').replaceChildren(...item.stats.map(([value,label]) => {
      const line = el('dl','stat');
      line.append(el('dd','',value),el('dt','',label));
      return line;
    }));
    const groups = $('groups');
    groups.replaceChildren();
    if (expanded) {
      for (const [key, title] of [['innate','Innate'],['active','On activation'],['passive','Passive effect']]) {
        if (!item.groups[key]?.length) continue;
        const list = el('dl');
        for (const [value,label] of item.groups[key]) {
          const pair = el('div','row');
          pair.append(el('dt','',label),el('dd','',value));list.append(pair);
        }
        groups.append(el('h3','',title),list);
      }
    }
    $('cardBody').scrollTop = 0;
  }
  function inspect(id, pin = false, slot = null) {
    const item = byId.get(id);
    if (!item) return;
    clearTimeout(away);
    if (focus?.id !== id) expanded = false;
    focus = {id,slot};
    pinned = pin;
    card.className = 'paper ' + item.category;
    $('art').replaceChildren(image(item));
    $('kind').textContent = item.category + '  /  Tier ' + tiers[item.tier];
    $('itemName').textContent = item.name;
    $('price').textContent = num(item.cost) + ' souls';
    $('type').textContent = item.active ? 'Active' : 'Passive';
    $('cooldown').textContent = item.cooldown ? item.cooldown + ' s base cooldown' : '';
    $('effect').textContent = item.effect;
    $('upgrade').hidden = !item.upgrade;
    $('upgrade').replaceChildren('Upgrades from  ',el('b','',item.upgrade));
    stats(item);
    card.hidden = false;
    markActive();
    chrome();
  }
  function itemButton(item, kind, slot = null) {
    const label = (slot===null ? '' : 'Slot ' + (slot+1) + ', ') + item.name;
    const b = control(label,kind+' '+item.category,() => {
      if (pinned && focus?.id===item.id) close();
      else inspect(item.id,true,slot);
    });
    b.dataset.item = String(item.id);
    if (slot !== null) b.dataset.slot = String(slot);
    b.setAttribute('aria-pressed','false');
    b.addEventListener('pointerenter',e => {
      if (e.pointerType==='mouse' && !pinned && (!small.matches || drawer.hidden)) inspect(item.id,false,slot);
    });
    b.addEventListener('focus',() => {
      if (!pinned && !small.matches && b.matches(':focus-visible')) inspect(item.id,false,slot);
    });
    b.addEventListener('blur',leave);
    b.addEventListener('pointerleave',leave);
    if (kind==='tile') b.append(image(item),el('span','corner',tiers[item.tier]));
    if (kind==='entry') b.append(image(item),el('span','',item.name),el('span','price',num(item.cost)));
    return b;
  }
  function renderShop() {
    const shown = items.filter(t => (category==='All' || t.category===category) && match(t,$('search').value));
    const list = $('results');
    list.replaceChildren();
    for (let tier=1;tier<=4;tier++) {
      const group = shown.filter(i => i.tier===tier).sort((a,b)=>a.name.localeCompare(b.name));
      if (!group.length) continue;
      list.append(el('h3','', 'Tier '+tiers[tier]), ...group.map(i=>itemButton(i,'entry')));
    }
    if (!shown.length) list.append(el('p','noResult','No results. Try a different name or category.'));
    list.scrollTop = 0;
    for (const button of $('filters').children) button.setAttribute('aria-pressed',String(button.textContent===category));
    markActive();
  }
  function navigate(next) {
    close();
    drawer.hidden = false;
    view = next;
    $('equipped').setAttribute('aria-pressed',String(view==='build'));
    $('shop').setAttribute('aria-pressed',String(view==='shop'));
    $('build').hidden = view!=='build';
    $('catalog').hidden = view!=='shop';
    if (view==='shop') renderShop();
    chrome();
  }
  function fold() {
    drawer.hidden = true;
    close();
  }
  function show(value, mode) {
    const checked = Market.inspect(value);
    if (!checked) return;
    const changed = !Market.same(state,checked);
    state = checked;
    if (focus && focus.slot!==null && state.ids[focus.slot]!==focus.id) close();
    const count = Market.count(state);
    $('launchText').textContent = count ? 'Build' : 'Item shop';
    $('quantity').textContent = count ? count+'/12' : '';
    const total = state.ids.reduce((sum,id)=>sum+(byId.get(id)?.cost||0),0);
    $('total').textContent = count ? num(total)+' souls' : '';
    $('source').textContent = !count ? 'No build shared' : mode==='editor' ? 'Shared build' : 'Detected items';
    $('rackHint').textContent = count ?
      'Hover for details or click to pin. Values are base stats.' :
      'Browse the item shop while you wait for a build.';
    if (!changed && $('rack').children.length) return;
    $('spots').replaceChildren(); $('rack').replaceChildren();
    state.ids.forEach((id,i) => {
      const item = byId.get(id);
      if (!item) {
        const gap = el('div','tile');
        gap.setAttribute('aria-label','Empty or unrecognised slot '+(i+1));
        $('rack').append(gap);
        return;
      }
      const b = itemButton(item,'spot',i);
      b.style.left = (26 + i%6*62 + state.dx)/19.2 + '%';
      b.style.top = (946 + Math.floor(i/6)*62 + state.dy)/10.8 + '%';
      b.style.width = '2.8125%';
      b.style.height = '5%';
      $('spots').append(b);
      $('rack').append(itemButton(item,'tile',i));
    });
    markActive();
  }
  $('launch').onclick = () => navigate(Market.count(state) ? 'build' : 'shop');
  $('equipped').onclick = () => navigate('build');
  $('shop').onclick = () => navigate('shop');
  $('closeDrawer').onclick = fold;
  $('closeItem').onclick = close;
  $('pin').onclick = () => {
    pinned = !pinned; clearTimeout(away); markActive();
  };
  $('more').onclick = () => {
    expanded = !expanded; pinned = true;
    clearTimeout(away);stats(byId.get(focus.id));markActive();
  };
  $('search').oninput = () => { close();renderShop(); };
  for (const label of ['All','Weapon','Spirit','Vitality']) {
    const b=control(label,label,()=>{category=label;close();renderShop();});
    b.textContent=label;
    $('filters').append(b);
  }
  card.onpointerenter = card.onfocusin = () => clearTimeout(away);
  card.onpointerleave = leave;
  show(state,'clear');
  return {
    show, inspect, fold,
    visible(on) { root.hidden=!on; if(!on) fold(); },
    context(ctx) {
      if (typeof ctx.arePlayerControlsVisible==='boolean') controls=ctx.arePlayerControlsVisible;
      chrome();
    },
    highlight(value) {highlight=value;chrome();}
  };
})();
