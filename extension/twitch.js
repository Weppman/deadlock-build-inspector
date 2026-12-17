'use strict';
// The viewer never captures the player's video. It accepts item IDs from the
// broadcaster's extension channel and matches them to the local item catalog.
(() => {
  const ext = window.Twitch?.ext;
  if (!ext) return;
  let channel = '', visible = true, latency = 0, last = 0, expires = 0;
  let mode = 'clear', build = Market.blank(), timer, deadline, queue = [];
  let latest = null; // the last message, to show the items again when the extension comes back
  function drain() {
    clearTimeout(timer);
    if (!visible) return;
    const now = Date.now();
    while (queue.length && queue[0].due <= now) {
      const packet = queue.shift().packet;
      build = packet;
      mode = packet.mode;
      expires = packet.until;
    }
    if (queue.length) timer = setTimeout(drain, Math.max(0,queue[0].due-now));
    clearTimeout(deadline);
    if (expires <= now) {
      build = Market.blank();
      mode = 'clear';
    } else deadline = setTimeout(drain,expires-now);
    Viewer.show(build,mode);
  }
  function reset() {
    clearTimeout(timer);clearTimeout(deadline);
    last = expires = 0;queue = [];build = Market.blank();mode = 'clear';
    Viewer.fold(); Viewer.show(build,mode);
  }
  function update(ctx) {
    if (Number.isFinite(ctx?.hlsLatencyBroadcaster)) latency=Math.max(0,Math.min(15,ctx.hlsLatencyBroadcaster))*1000;
    Viewer.context(ctx||{});
  }
  ext.listen('broadcast',(target,contentType,raw)=>{
    if (!channel || target!=='broadcast') return;
    const p = Market.unpack(raw);
    const now = Date.now();
    if (!p || p.when<=last ) return;
    last=p.when;
    p.until = now + latency + p.keep*1000;
    latest = p;
    if (!visible) return;
    // A manual correction or explicit stop takes precedence over delayed scans.
    if (p.mode!=='scan') queue=[];
    const due = p.mode==='scan' ? Math.max(now,Math.min(now+latency,p.when+latency)) : now;
    queue.push({packet:p,due:Math.max(due,queue.at(-1)?.due||0)});
    if(queue.length>24)queue.shift();
    drain();
  });
  function restore() {
    if (!channel || !visible || queue.length || expires || !latest || latest.until<=Date.now()) return;
    queue.push({packet:latest,due:Date.now()});
    drain();
  }
  // Twitch gives every new viewer the last build that the server saved, so nobody has to wait.
  ext.configuration?.onChanged(() => {
    const p = Market.unpack(ext.configuration.developer?.content);
    if (!p || p.when<=(latest?.when || 0)) return;
    p.until = Math.min(p.when,Date.now()) + p.keep*1000;
    latest = p;
    restore();
  });
  ext.onAuthorized(auth => {
    if (!auth?.channelId) return;
    if (channel !== auth.channelId) reset();
    channel = auth.channelId;
    restore();
    Viewer.visible(visible);
  });
  ext.onContext(update);
  ext.onHighlightChanged(flag=>Viewer.highlight(flag));
  ext.onVisibilityChanged((show,ctx) => {
    visible = !!show;
    if (!visible) reset();
    else {update(ctx);restore();drain();}
    Viewer.visible(visible && !!channel);
  });
})();
