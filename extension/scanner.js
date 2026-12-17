'use strict';
// Capture is opt-in on the broadcaster side only. No frames leave this document.
const Scanner = (() => {
  const templates = items.map(item => {
    const signature = featureSet.templates[item.id];
    return {
      ...Vision.descriptor(Uint8Array.from(atob(signature), ch=>ch.charCodeAt(0))),
      active:item.active, category:item.category
    };
  });
  function scan(img) {
    const r = Vision.read(img,templates,featureSet.anchor,Memory.load('place'));
    if (!r.ok) return r;
    if (r.found >= 4) Memory.save('place',{dx:r.dx,dy:r.dy});
    return {ok:true,build:{ids:r.slots.map(s=>s.id===null ? null : items[s.id].id),dx:r.dx,dy:r.dy}};
  }
  // Confirm recognitions twice. A transient cooldown or tooltip can cover
  // a slot, but it should never keep an old match visible indefinitely.
  function stabilizer() {
    let settled=Market.blank(), previous=Market.blank(), seen=Array(12).fill(0);
    return (result, now=performance.now()) => {
      const current=result.ok ? result.build : Market.blank();
      const next={ids:[...settled.ids],dx:settled.dx,dy:settled.dy};
      if (result.ok && previous.dx===current.dx && previous.dy===current.dy) {
        next.dx=current.dx;next.dy=current.dy;
      }
      current.ids.forEach((id,i)=>{
        if (id!==null && id===previous.ids[i]) {
          next.ids[i]=id;
          seen[i]=now;
        } else if (now-seen[i]> (result.ok ? 3200 : 6000)) next.ids[i]=null;
      });
      // An item that moved has exactly one owner in the outgoing frame.
      next.ids.forEach((id,i)=>{
        if (id!==null && current.ids[i]!==id && next.ids.some((other,j)=>j!==i && other===id && current.ids[j]===id)) next.ids[i]=null;
      });
      previous=current;
      if (!Market.inspect(next) || Market.same(settled,next)) return null;
      settled=next;
      return settled;
    };
  }
  async function file(blob) {
    if (!blob || blob.size>25000000 || !/^image\/(webp|png|jpeg)$/.test(blob.type)) throw Error('Use a PNG, JPEG or WebP under 25 MB.');
    const image = new Image();
    const url = URL.createObjectURL(blob);
    try {
      image.src=url;
      await image.decode();
      if (image.naturalWidth*image.naturalHeight>36000000) throw Error('Choose an image under 36 megapixels.');
      const result=scan(image);
      if(!result.ok)throw Error(result.reason);
      return result.build;
    } finally { URL.revokeObjectURL(url); }
  }
  function available() {
    const permissions = document.permissionsPolicy || document.featurePolicy;
    return !!navigator.mediaDevices?.getDisplayMedia &&
      (!permissions?.allowsFeature || permissions.allowsFeature('display-capture'));
  }
  function monitor(onBuild, onStatus, onEnd) {
    let stream, timer, video, generation=0;
    function stop() {
      generation++;
      clearInterval(timer);
      if (stream) for(const track of stream.getTracks())track.stop();
      if (video) {video.pause();video.srcObject=null;}
      stream=null; video=null;
    }
    async function start() {
      stop();
      const turn=generation, settle=stabilizer();
      if (!available()) throw Error('Window capture is unavailable here. Open capture in a new window or load a screenshot.');
      try {
        const s=await navigator.mediaDevices.getDisplayMedia({
          video:{displaySurface:'window',frameRate:{ideal:4,max:8}},audio:false,
          selfBrowserSurface:'exclude',surfaceSwitching:'exclude'
        });
        if(turn!==generation){s.getTracks().forEach(t=>t.stop());return false;}
        stream=s;
        const track=s.getVideoTracks()[0];
        track.onended=()=>{if(turn===generation){stop();onEnd();}};
        video=document.createElement('video');
        video.muted=true;video.playsInline=true;video.srcObject=s;
        await video.play();
        if(turn!==generation)return false;
        let lastFrame=-1;
        function poll(){
          if(!video||turn!==generation)return;
          let result={ok:false,reason:'Waiting for a fresh gameplay frame…'};
          if(!track.muted && video.readyState>=2 && video.currentTime!==lastFrame) {
            lastFrame=video.currentTime;
            try {result=scan(video);}
            catch {result={ok:false,reason:'Cannot read this window. Choose Deadlock.'};}
          }
          const change=settle(result);
          if(change)onBuild(change);
          onStatus(result.ok ? Market.count(result.build)+' of 12 slots recognised' : result.reason);
        }
        timer=setInterval(poll,550);poll();
        return true;
      } catch(e) {
        if (turn!==generation)return false;
        stop();
        throw Error(e.name==='NotAllowedError' ? 'Capture was cancelled or blocked. You can still load a screenshot or open the separate capture window.' : 'Unable to share this window. Choose a running game window.');
      }
    }
    window.addEventListener('pagehide',stop);
    return {start,stop};
  }
  return {scan,stabilizer,file,available,monitor};
})();
