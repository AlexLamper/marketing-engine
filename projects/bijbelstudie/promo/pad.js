// "Mijn pad" promos: one engine, one config per video (hook words, phone with the real screens, callouts, taps, voice).
const AC='#2DBE98';
function kin(o){ // words pop in one by one at o.a, leave at o.b; "*word*" is the accent colour
 let ac=false;const ws=o.t.split(' '),e=txt({t:ws.map(w=>{if(/^\*/.test(w))ac=true;const c=ac;if(/\*$/.test(w))ac=false;return `<span style="display:inline-block;opacity:0;${c?`color:${AC}`:''}">${w.replace(/\*/g,'')}</span>`}).join(' '),y:o.y,s:o.s||92,col:o.col||'#fff',cls:o.cls,x:'padding:0 50px;line-height:1.12;'+(o.x||'')});
 e.style.zIndex=2;const sp=[...e.querySelectorAll('span')],g=o.gap||.15;
 e.upd=t=>{const x=o.b?p(t,o.b,.35):0;e.style.opacity=1;e.style.transform=`translateY(${-x*50}px)`;
  sp.forEach((s,i)=>{const k=cl((t-o.a-i*g)/.4),b=t<o.a+i*g?0:back(t,o.a+i*g,.45);s.style.opacity=cl(k*5)*(1-x);s.style.transform=`translateY(${(1-ez(k))*45}px) scale(${.6+.4*b})`})};
 return e}
function build(c){
 bg('#0C1512');window.MUSIC=c.music;window.VOICE=c.voice;window.D=c.D;
 const g=layer('linear-gradient(180deg,#0C1512,#14221E 55%,#0E3328)'),
  glow=box(-300,200,1100,1100,'border-radius:50%;background:radial-gradient(circle,rgba(31,158,128,.5),rgba(31,158,128,0) 65%)'),
  glow2=box(300,1100,1000,1000,'border-radius:50%;background:radial-gradient(circle,rgba(13,122,102,.45),rgba(13,122,102,0) 65%)');
 const PH=c.photo&&box(-60,-60,1200,2040,'background:linear-gradient(rgba(5,12,10,.35),rgba(5,12,10,.62)),url(media/'+(c.photo.img||'photo.jpg')+') center/cover;z-index:1');
 const W=c.w||700,py=c.py||520,ks=(c.hooks||[]).concat(c.calls||[]).map(o=>kin(o)),phs=c.screens.map(s=>phone(W,s.img)),
  chips=c.chips&&box(30,c.chips.y,1020,70,'display:flex;gap:10px;justify-content:center',c.chips.names.map(n=>`<div style="padding:0 22px;height:64px;line-height:64px;border-radius:99px;font:700 31px Inter;white-space:nowrap"></div>`).join('')),
  rings=(c.taps||[]).map(()=>box(0,0,150,150,'border-radius:50%;border:8px solid #fff;opacity:0')),dots=(c.taps||[]).map(()=>box(0,0,90,90,'border-radius:50%;background:rgba(255,255,255,.55);opacity:0')),
  end=tail(c.ty||500,c.endLine,'#fff','#DCEEE5'),s=W/390,top=4.6*s+5.4*s+47*s;
 phs.forEach((e,i)=>e.style.zIndex=3+i);
 if(chips){chips.style.zIndex=8;[...chips.children].forEach((d,i)=>d.textContent=c.chips.names[i])}
 sx(c.pa,'whoosh',.9);sx(c.pa+.5,'thud',.5);c.screens.forEach((s,i)=>i&&sx(s.at,'swipe',.9));(c.hooks||[]).concat(c.calls||[]).forEach(o=>sx(o.a,'pop',.7));
 (c.taps||[]).forEach(o=>sx(o.t,o.sfx||'tap',1));(c.sfx||[]).forEach(a=>sx(...a));sx(c.ea,'whoosh');sx(c.ea+.4,'pop');sx(c.ea+1.1,'sparkle',.6);
 R=t=>{glow.style.transform=`translate(${Math.sin(t*.5)*120}px,${t*14}px)`;glow2.style.transform=`translate(${Math.cos(t*.4)*140}px,${-t*10}px)`;
  if(PH){PH.style.opacity=1-p(t,c.photo.b,.45);PH.style.transform=`scale(${1.02+.00*t+.035*t})`}
  ks.forEach(e=>e.upd(t));
  const k=back(t,c.pa,.8),x=p(t,c.pb,.55),sc=1+.05*p(t,c.pa,c.pb-c.pa);
  phs.forEach((e,i)=>{const at=c.screens[i].at,q=i?p(t,at,.22):1,pp=i?mix(.965,1,p(t,at,.4)):1;
   e.style.top=py+'px';e.style.transformOrigin='50% 0';e.style.opacity=t<c.pa-.05||t>c.pb+.6?0:q;
   e.style.transform=`translateY(${(1-k)*1500+x*1500}px) scale(${sc*pp}) rotate(${(1-p(t,c.pa,.8))*-4}deg)`});
  if(chips){const a=c.chips.times,ix=a.filter(v=>t>=v).length-1;chips.style.opacity=p(t,c.chips.a,.4)*(1-x);chips.style.transform=`translateY(${-x*60}px)`;
   [...chips.children].forEach((d,i)=>{const on=i===ix;d.style.background=on?AC:'rgba(255,255,255,.1)';d.style.color=on?'#06231c':'#DCEEE5';d.style.transform=`scale(${on?1.08:1})`})}
  (c.taps||[]).forEach((o,i)=>{const u=t-o.t,X=540+(o.fx-.5)*W,Y=py+top+o.fy*W*2391/1170,r=rings[i],d=dots[i];
   r.style.opacity=u>0&&u<.55?.9*(1-u/.55):0;r.style.transform=`translate(${X-75}px,${Y-75}px) scale(${.4+1.3*cl(u/.55)})`;
   d.style.opacity=u>0&&u<.3?1:0;d.style.transform=`translate(${X-45}px,${Y-45}px) scale(${u<.15?1:.8})`;d.style.zIndex=12;r.style.zIndex=12});
  end(t,c.ea)};
}
