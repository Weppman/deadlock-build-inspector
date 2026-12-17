'use strict';
(() => {
  const {byId,$,control,num,el,image,blank,match,inspect,count,same,packet}=Market;
  const ext=window.Twitch?.ext;
  let authorised=false, draft=blank(), selected=-1, shared=null, source='', mode='', revision=0;
  let lastSent=0, pendingTimer=0, lastUpdate=0, child=null, port=null;
  let editing=false;
  const native = Scanner.monitor(value=>automatic(value,'native'),info,()=>stop('Window sharing ended.'));
  // The program in OBS (live.py) sends your items by itself. Then there is nothing to do here.
  let obsUntil=0, ownMessage='';
  const obsIsSending=()=>Date.now()<obsUntil;
  function heard(target,type,raw) {
    const data=raw===ownMessage ? null : Market.unpack(raw);
    if(!data || data.mode==='editor' || shared || source)return;
    const first=!obsIsSending();
    obsUntil=data.mode==='clear' ? 0 : Date.now()+data.keep*1000;
    draft=inspect(data);
    if(first)edit(-1);
    info(data.mode==='clear' ? 'OBS stopped sending your items.' : 'OBS sends your items by itself. '+count(draft)+' of 12 slots recognised. You do not have to do anything here.');
    display();
  }
  function info(s){$('feedback').textContent=s;}
  function send() {
    clearTimeout(pendingTimer);
    if(!authorised)return;
    const wait=1100-(Date.now()-lastSent);
    if(wait>0){pendingTimer=setTimeout(send,wait);return;}
    try{
      lastSent=Date.now();
      ownMessage=packet(shared || blank(),shared?mode:'clear',lastSent);
      ext.send('broadcast','application/json',ownMessage);
      $('auth').textContent=shared?'Sending item IDs every 5 seconds. Keep this panel open.':'Broadcaster connected.';
    }catch{$('auth').textContent='Could not send. Check broadcaster access in the live panel.';}
  }
  function display() {
    const obs=obsIsSending() && !shared && !source, auto=!!source || obs;
    if(!auto)Memory.save('draft',draft);
    $('badge').textContent=obs ? 'From OBS' : shared ? (auto?'Tracking':'Shared') : (authorised?'Draft':'Offline');
    $('badge').classList.toggle('sending',!!shared || obs);
    $('stop').hidden=!shared && !source;
    $('capture').disabled=!authorised || auto || !Scanner.available() || editing || !!port;
    $('popup').disabled=!authorised || source==='native' || editing || obs;
    $('choose').disabled=$('reset').disabled=auto;
    $('publish').disabled=!authorised||auto||!count(draft)||(shared && same(draft,shared));
    $('publish').textContent=shared && !auto ? 'Update build' : 'Share build';
    $('count').textContent=count(draft)+' / 12';
    $('grid').replaceChildren(...draft.ids.map((id,index)=>{
      const item=byId.get(id);
      const b=control('Slot '+(index+1)+(item?', '+item.name:', empty'),'tile',()=>edit(index));
      if(item)b.append(image(item));
      else b.append(el('span','empty',String(index+1)));
      b.classList.toggle('active',index===selected);
      b.disabled=auto;b.dataset.slot=index;
      return b;
    }));
  }
  function edit(i) {
    selected=i;
    $('edit').hidden=i<0;
    if(i>=0) {
      $('editing').textContent='Slot '+(i+1);
      $('lookup').value='';
      $('remove').disabled=draft.ids[i]===null;
      results();$('lookup').focus();
    }
    display();
  }
  function replace(id) {
    revision++;
    if(selected<0 || source)return;
    const other=draft.ids.indexOf(id);
    if(id!==null && other>=0)draft.ids[other]=draft.ids[selected];
    draft.ids[selected]=id;
    edit(-1);
    info('Draft changed. Share when ready.');
  }
  function results(){
    const q=$('lookup').value;
    const matches=items.filter(t=>match(t,q)).sort((a,b)=>a.name.localeCompare(b.name));
    const container=$('matches');
    container.replaceChildren(...matches.map(t=>{
      const b=control(t.name,t.category,()=>replace(t.id));
      b.append(image(t),document.createTextNode(t.name),el('span','',num(t.cost)));
      return b;
    }));
    if(!matches.length)container.append(el('p','note','No matching items.'));
    container.scrollTop=0;
  }
  function stop(msg) {
    revision++;
    const clear=!!shared;
    source='';mode='';shared=null;
    native.stop();
    if(clear)send();
    info(msg);edit(-1);
  }
  function automatic(value,from) {
    if(source!==from || !authorised)return;
    const clean=inspect(value);
    if(!clean || (shared && same(clean,shared)))return;
    draft=clean;shared=inspect(draft);mode='scan';
    display();send();
  }
  async function readFile(file) {
    if(!file || source)return;
    const n=++revision;
    info('Reading the inventory…');
    try{
      const build=await Scanner.file(file);
      if(n!==revision || source)return;
      if(!count(build)){info('No items recognised. Your draft was kept.');return;}
      draft=build; edit(-1);
      info(count(build)+' items recognised. Check the slots before sharing.');
    }catch(e){if(n===revision)info(e.message);}
  }
  // The capture page ships with the extension. It has no broadcaster token.
  // A user gesture opens it. The browser prompts for the game window there.
  function closeWindow() {
    port?.postMessage('close');port?.close();port=null;
    if(source==='window') stop('Window disconnected. Sharing stopped.');
    child=null;
    display();
  }
  function connect(){
    if(!authorised||source==='native')return;
    if(child&&!child.closed){child.focus();return;}
    closeWindow();
    if(location.origin==='null'){info('Use the hosted extension to open window capture.');return;}
    const url=new URL('capture.html',location.href);
    child=window.open(url.href,'_blank','popup,width=465,height=545');
    if(!child){info('The window could not open. Load a screenshot or choose items manually.');return;}
    info('Choose the game in the capture window.');
    setTimeout(()=>{if(child&&!port)info('Could not connect. Use the screenshot or slot editor.');},7000);
  }
  function incoming(event) {
    if(event.target!==port || !authorised || source==='native')return;
    const data=Market.unpack(event.data);
    if(!data || Math.abs(Date.now()-data.when)>15000)return;
    if(data.mode==='clear'){
      if(source==='window')stop('Capture ended. Sharing stopped.');
      return;
    }
    if(data.mode!=='scan')return;
    lastUpdate=Date.now();
    if(source!=='window') {revision++;source='window';edit(-1);}
    automatic(data,'window');
    info('Window capture - '+count(data)+' of 12 slots recognised.');
  }
  window.addEventListener('message',event=>{
    if(!authorised||!child||event.source!==child||event.origin!==location.origin||event.data!=='inventory-ready-v1')return;
    port?.close();
    const local=new MessageChannel();
    port=local.port1;
    port.onmessage=incoming;
    child.postMessage('inventory-connect-v1',location.origin,[local.port2]);
    display();
    info('Capture window connected. Choose Deadlock to start sharing.');
  });
  function init(){
    $('lookup').oninput=results;
    $('cancel').onclick=()=>edit(-1);
    $('remove').onclick=()=>replace(null);
    $('reset').onclick=()=>{revision++;draft=blank();edit(-1);info(shared?'Draft cleared. Stop sharing to remove the displayed build.':'Draft cleared.');};
    $('choose').onclick=()=>$('file').click();
    $('file').onchange=e=>{readFile(e.target.files[0]);e.target.value='';};
    document.addEventListener('paste',e=>{if(e.clipboardData?.files?.length)readFile(e.clipboardData.files[0]);});
    $('publish').onclick=()=>{
      if (!authorised || source || !count(draft))return;
      shared=inspect(draft); mode='editor';edit(-1);send();
      info('Build sent. Changes stay in the draft until you update it.');
    };
    $('stop').onclick=()=>{
      if(source==='window'){const popup=child;closeWindow();if(popup&&!popup.closed)popup.close();}
      stop('Sharing stopped. The shop remains available.');
    };
    $('popup').onclick=connect;
    $('capture').onclick=async()=>{
      if(!authorised || source || editing)return;
      revision++;editing=true;display();
      try{
        if(await native.start()){
          if(!authorised){native.stop();return;}
          if(child)closeWindow();
          source='native';draft=blank();shared=blank();mode='scan';edit(-1);send();
        }
      }catch(e){info(e.message);}
      finally{editing=false;display();}
    };
    if(!Scanner.available()){
      $('capture').hidden=true;
      $('popup').classList.add('primary');
      $('choose').after($('popup'));
      info('Open the capture window for live tracking, paste a screenshot or edit slots.');
    }
    draft=inspect(Memory.load('draft')) || blank();
    setInterval(()=>{
      if(obsUntil && !obsIsSending()){obsUntil=0;info('Nothing comes from OBS any more. Is the program running?');display();}
      if(child?.closed)closeWindow();
      if(source==='window'&&Date.now()-lastUpdate>15000)closeWindow();
      port?.postMessage('ping');
      if(shared && Date.now()-lastSent>=4900)send();
    },1000);
    window.addEventListener('pagehide',()=>{
      closeWindow();
      if (shared && authorised && Date.now()-lastSent>1050) {shared=null;send();}
    });
    display();
    if(!ext)return;
    ext.listen('broadcast',heard);
    ext.onContext(ctx=>{$('intro').hidden=ctx.mode!=='config';});
    ext.onError(()=>{$('auth').textContent='Delivery error. Reopen this panel in the broadcaster dashboard.';});
    ext.onAuthorized(auth=>{
      // Twitch supplies and verifies the broadcaster credentials inside the helper.
      authorised=!!auth.channelId && ext.viewer?.role==='broadcaster';
      if(!authorised && (source||shared||child)){closeWindow();stop('Broadcaster access ended.');}
      $('auth').textContent=authorised?'Broadcaster connected.':'The channel owner can share from the live dashboard.';
      $('channel').textContent=auth.channelId || '';
      display();
    });
  }
  init();
})();
