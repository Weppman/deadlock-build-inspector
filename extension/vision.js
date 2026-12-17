// Match the 2 x 6, 16:9 inventory in a 1920 x 1080 coordinate space.
// Never use a screenshot name, slot number, expected purchase or soul total to
// decide which item is in a cell. Only the sampled pixels take part.
const Vision = (() => {
  const positions = [];
  for (let row=0; row<16; row++) for (let col=0; col<16; col++) {
    if ((col-7.5)**2+(row-7.5)**2<59 && (15-col)+row>=8) positions.push([col,row]);
  }
  const normalize = values => {
    let sum=0;
    for(let i=0;i<values.length;i++) sum+=values[i]*values[i];
    const k=1/(Math.sqrt(sum)+0.0001);
    for(let i=0;i<values.length;i++) values[i]*=k;
    return values;
  };
  function sample(img,x,y,w) {
    const v=new Uint8Array(positions.length*3), off=[.16,.5,.84];let z=0;
    for(const [col,row] of positions) {
      let a=0,b=0,c=0;
      for(const i of off) for(const j of off) {
        const idx=((Math.floor(y+w*(row+i)/16)*img.width)+Math.floor(x+w*(col+j)/16))*4;
        a+=img.data[idx]; b+=img.data[idx+1]; c+=img.data[idx+2];
      }
      v[z++]=Math.round(a/9);v[z++]=Math.round(b/9);v[z++]=Math.round(c/9);
    }
    return v;
  }
  function descriptor(v) {
    const n=v.length/3, mean=[0,0,0], lo=[255,255,255];
    for(let i=0;i<v.length;i++) {
      mean[i%3]+=v[i]/n;
      lo[i%3]=Math.min(lo[i%3],v[i]);
    }
    const l=new Float32Array(n),rgb=new Float32Array(v.length),base=new Float32Array(v.length),chroma=new Float32Array(v.length);
    let variance=0;
    for(let i=0;i<v.length;i+=3) {
      const avg=(v[i]+v[i+1]+v[i+2])/3;
      for(let j=0;j<3;j++) {
        rgb[i+j]=v[i+j]-mean[j];base[i+j]=v[i+j]-lo[j];chroma[i+j]=v[i+j]-avg;
      }
      l[i/3]=.299*rgb[i]+.587*rgb[i+1]+.114*rgb[i+2];variance+=l[i/3]**2;
    }
    return {v:[l,rgb,base,chroma].map(normalize),contrast:Math.sqrt(variance/n)};
  }
  const dot=(u,v)=>{let s=0;for(let k=0;k<u.length;k++)s+=u[k]*v[k];return s};
  const flags={Weapon:[235,151,26],Spirit:[205,145,250],Vitality:[125,184,30]};
  function flag(img,x,y) {
    const q=[0,0,0];
    for(let j=1;j<5;j++) for(let i=36;i<50;i++) for(let k=0;k<3;k++)
      q[k]+=img.data[4*((y+j)*img.width+x+i)+k]/56;
    return Object.keys(flags).find(s=>q.reduce((sum,w,i)=>sum+(w-flags[s][i])**2,0)<68*68);
  }
  function match(img,x,y,refs){
    const a=descriptor(sample(img,x,y,54)),kind=flag(img,x,y);
    let best=-2,next=-2,id=null;
    if(a.contrast<8)return {id:null,score:0};
    for(let i=0;i<refs.length;i++) {
      const t=refs[i];
      let score=.18*dot(a.v[0],t.v[0])+.44*dot(a.v[1],t.v[1])+.23*dot(a.v[2],t.v[2])+.15*dot(a.v[3],t.v[3]);
      if(kind && kind!==t.category)score-=.22;
      if(score>best){next=best;best=score;id=i}
      else if(score>next)next=score;
    }
    const gap=best-next;
    const clear=best>=.79 && gap>.07;
    const shaded=kind && refs[id]?.active && best>=.632 && gap>.14;
    return {id:clear||shaded?id:null,score:best,margin:gap};
  }
  const Y0=844;
  function hud(img) {
    const canvas=document.createElement('canvas');
    canvas.width=424;canvas.height=1080-Y0;
    const g=canvas.getContext('2d',{willReadFrequently:true});
    g.imageSmoothingEnabled=true;g.imageSmoothingQuality='high';
    const w=img.naturalWidth||img.videoWidth||img.width,h=img.naturalHeight||img.videoHeight||img.height;
    const scale=Math.abs(h-1080)<14 && Math.abs(w-1920)<14?1:1080/h;
    g.drawImage(img,0,-Y0,w*scale,h*scale);
    return g.getImageData(0,0,canvas.width,canvas.height);
  }
  // The stable mint souls symbol above the slots supplies a common offset.
  function anchor(p,dx=0,dy=0){
    const out=[];
    for(let y=890;y<929;y+=2)for(let x=94;x<118;x+=2){
      const k=4*((y-Y0+dy)*p.width+x+dx);
      out.push((p.data[k+1]+p.data[k+2])>>1);
    }
    return out;
  }
  function locate(p,mark){
    let best=-2,dx=0,dy=0;
    const t=mark.reduce((s,a)=>s+a,0)/mark.length;
    const ref=normalize(mark.map(a=>a-t));
    for(let j=-17;j<=16;j++)for(let i=-14;i<=14;i++){
      const g=anchor(p,i,j);
      let sum=0,sq=0,cor=0;
      for(let k=0;k<g.length;k++){sum+=g[k];sq+=g[k]**2;cor+=g[k]*ref[k]}
      const s=cor/Math.sqrt(Math.max(1,sq-sum*sum/g.length));
      if(s>best){best=s;dx=i;dy=j}
    }
    return {dx,dy,quality:best};
  }
  // Try every place the bar can be, and keep the one where most items are recognised:
  // what the anchor says, where it was last time, and where it normally is.
  function read(img,refs,mark,known){
    const w=img.naturalWidth||img.videoWidth||img.width,h=img.naturalHeight||img.videoHeight||img.height;
    if(w<700 || Math.abs(w/h-16/9)>.04)return {ok:false,reason:'Use an uncropped 16:9 image with the inventory visible.'};
    const roi=hud(img),pos=locate(roi,mark);
    let best=null;
    for(const place of [pos,known,{dx:0,dy:0}]){
      if(!place)continue;
      const slots=readSlots(roi,place,refs),found=slots.filter(s=>s.id!==null).length;
      if(!best||found>best.found)best={slots,found,dx:place.dx,dy:place.dy};
    }
    if(!best.found && pos.quality<.54)return {ok:false,reason:'Inventory not found. Check the resolution and HUD scale.'};
    return {ok:true,quality:pos.quality,...best};
  }
  function readSlots(roi,pos,refs){
    const slots=Array.from({length:12},(_,i)=>{
      const x=26+pos.dx+(i%6)*62,y=946+pos.dy+Math.floor(i/6)*62;
      return {x,y,...match(roi,x,y-Y0,refs),held:false}
    });
    const keep=new Map();
    for(const s of slots.filter(t=>t.id!==null).sort((a,b)=>b.score-a.score)){
      if(keep.has(s.id))s.id=null;else keep.set(s.id,s);
    }
    return slots;
  }
  return {sample,descriptor,read};
})();
