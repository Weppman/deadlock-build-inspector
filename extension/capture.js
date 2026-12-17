'use strict';
(() => {
  const {$, el, image, byId, blank, packet}=Market;
  let port, lastPing=0, live=false, current=blank();
  const status=message=>{$('feedback').textContent=message;};
  const send=()=>port?.postMessage(packet(current,'scan'));
  function display(value) {
    current=value;
    $('grid').replaceChildren(...current.ids.map((id,i)=>{
      const cell=el('div','tile');
      if(id)cell.append(image(byId.get(id)));
      else cell.append(el('span','empty',i+1));
      return cell;
    }));
    if(live)send();
  }
  const monitor=Scanner.monitor(display,status,()=>stop('Capture stopped.'));
  function stop(message) {
    monitor.stop();
    if(live)port?.postMessage(packet(blank(),'clear'));
    live=false;
    $('start').disabled=!port || !Scanner.available();
    $('start').hidden=false;
    $('stop').hidden=true;
    display(blank());
    status(message);
  }
  function end() {
    stop('The broadcaster panel disconnected. Open capture again from the panel.');
    port?.close();
    port=null;
    $('start').disabled=true;
  }
  $('start').onclick=async()=>{
    if(!port||live)return;
    $('start').disabled=true;
    try{
      if(await monitor.start() && port) {
        live=true;
        $('start').hidden=true;
        $('stop').hidden=false;
        display(blank());
      }
    }catch{
      stop('Window sharing was cancelled or blocked. Try again or use a screenshot in the broadcaster panel.');
    }
  };
  $('stop').onclick=()=>stop('Capture stopped. Your items are no longer shared.');
  display(current);
  const origin=location.origin;
  if(!window.opener||origin==='null'){
    status('Open this window from the live broadcaster panel.');
    return;
  }
  window.addEventListener('message',e=>{
    if(port||e.origin!==origin||e.source!==window.opener||e.data!=='inventory-connect-v1'||e.ports.length!==1)return;
    port=e.ports[0];
    lastPing=Date.now();
    port.onmessage=event=>{
      if(event.data==='close')end();
      if(event.data==='stop')stop('Capture stopped by the broadcaster panel.');
      if(event.data==='ping')lastPing=Date.now();
    };
    $('start').disabled=!Scanner.available();
    status(Scanner.available()?'Connected. Ready to share item IDs.':'Window sharing is unavailable. Use a screenshot or edit your slots.');
  });
  window.opener.postMessage('inventory-ready-v1',origin);
  setTimeout(()=>{if(!port)status('Unable to reach the panel. Close this window and reopen capture.');},6000);
  setInterval(()=>{
    if(!port)return;
    if(window.opener?.closed || Date.now()-lastPing>18000){end();return;}
    if(live)send();
  },3000);
  window.addEventListener('pagehide',end);
})();
