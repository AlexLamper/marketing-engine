// "stijl-*" promos (Dec 2026): edit-style experiments after Alex's inspiration reels - word-by-word captions that
// follow the voice, big stretched type, flash cuts, film grain, highlighter, scrambled text, photo piles.
// Colours, fonts, logo and screens are BijbelStudie's own. Everything is a pure function of t.
const LIME='#2DBE98',NIGHT='#0C1512';
const clamp=(v,a=0,b=1)=>Math.max(a,Math.min(b,v));
const rnd=i=>{const x=Math.sin(i*127.1+311.7)*43758.5453;return x-Math.floor(x)};
const ups=[];const up=f=>ups.push(f);
const photoUrl=n=>`url(../assets/photos/${String(n).padStart(3,'0')}.jpg)`;
const vis=(e,t,a,b=99)=>{const on=t>=a&&t<b;e.style.display=on?'':'none';return on};
// a full-screen scene that exists between a and b; draw(local t) animates it
function scene(a,b,css,draw){const s=box(0,0,1080,1920,'overflow:hidden;'+css);up(t=>{if(vis(s,t,a,b)&&draw)draw(t-a,t,s)});return s}
function into(parent,css,inner=''){const d=document.createElement('div');d.className='a';d.style.cssText=css;d.innerHTML=inner;parent.appendChild(d);return d}
const photo_=(parent,n,css='')=>into(parent,`left:0;top:0;width:1080px;height:1920px;background:${photoUrl(n)} center/cover;${css}`);

// ---- voice-over: the engine sets window.VW (real word times); without it the words are spread over an estimate
function words(i){const l=window.VOICE.lines[i],v=window.VW&&window.VW[i];
 const ws=l.text.split(/\s+/);
 if(v&&v.words&&v.words.length===ws.length)return ws.map((w,k)=>({w,a:v.t+v.words[k].a,b:v.t+v.words[k].b}));
 const dur=v?v.dur:l.text.length/14.5,n=l.text.length;let c=0;
 return ws.map(w=>{const a=l.t+dur*c/n;c+=w.length+1;return{w,a,b:l.t+dur*c/n}})}
// captions of the spoken lines. mode 'type' = typed with a cursor (small, centred), 'serif' = italic + the key words big
function captions(o){const root=box(0,o.y,1080,460,'z-index:40;pointer-events:none');
 up(t=>{const L=window.VOICE.lines;let i=-1;L.forEach((l,k)=>{if(t>=l.t-.02)i=k});
  if(i<0||(o.skip||[]).includes(i)||t>=(o.until||99)){root.innerHTML='';return}
  const ws=words(i);if(t>ws[ws.length-1].b+.9){root.innerHTML='';return}
  const said=ws.filter(w=>t>=w.a);
  // chunks of at most 3 words / 18 characters
  const chunks=[];let cur=[];ws.forEach(w=>{const len=cur.reduce((s,x)=>s+x.w.length+1,0);if(cur.length&&(cur.length>=3||len+w.w.length>18||/[.?!,]$/.test(cur[cur.length-1].w))){chunks.push(cur);cur=[]}cur.push(w)});chunks.push(cur);
  let c=chunks[0];chunks.forEach(x=>{if(t>=x[0].a)c=x});
  const shown=c.filter(w=>t>=w.a);
  const col=o.col||'#fff',sh=o.shadow===false?'':'text-shadow:0 4px 24px rgba(0,0,0,.65),0 1px 3px rgba(0,0,0,.6);';
  if(o.mode==='serif'){const key=c.reduce((m,w)=>w.w.length>m.w.length?w:m,c[0]);
   root.innerHTML=`<div style="text-align:center;padding:0 90px;color:${col};${sh}">`+shown.map(w=>w===key
    ?`<div style="font:900 ${o.big||132}px/1.02 Inter;text-transform:uppercase;letter-spacing:-.04em;transform:scaleY(${1.18})">${w.w}</div>`
    :`<span style="font:italic 500 ${o.small||68}px/1.2 LoraI">${w.w} </span>`).join('')+'</div>';return}
  const last=shown[shown.length-1],part=last?Math.ceil(last.w.length*clamp((t-last.a)/.16)):0;
  const text=shown.slice(0,-1).map(w=>w.w).concat(last?[last.w.slice(0,part)]:[]).join(' ');
  root.innerHTML=`<div style="text-align:center;padding:0 60px"><span style="font:700 ${o.s||58}px/1.3 Inter;letter-spacing:-.02em;color:${col};${sh}${o.plate?`background:${o.plate};padding:6px 22px;border-radius:14px;box-decoration-break:clone;`:''}">${text}<i style="display:inline-block;width:${(o.s||58)*.5}px;height:6px;margin-left:6px;background:${LIME};opacity:${Math.floor(t*4)%2?.2:1}"></i></span></div>`;
 })}
// the moment a word of line i is spoken (for pictures that hit on a word)
const said=(i,re)=>{const w=words(i).find(w=>re.test(w.w));return w?w.a:window.VOICE.lines[i].t};

// ---- looks
function grain(op=.09){const tile=()=>{const c=document.createElement('canvas');c.width=c.height=270;const g=c.getContext('2d'),d=g.createImageData(270,270);
   for(let i=0;i<d.data.length;i+=4){const v=rnd(i+7)*255;d.data[i]=d.data[i+1]=d.data[i+2]=v;d.data[i+3]=255}g.putImageData(d,0,0);return c.toDataURL()};
 const e=box(-270,-270,1620,2460,`background:url(${tile()});opacity:${op};mix-blend-mode:overlay;z-index:60;pointer-events:none`);
 up(t=>{const f=Math.floor(t*15);e.style.transform=`translate(${Math.floor(rnd(f)*260)}px,${Math.floor(rnd(f+99)*260)}px)`})}
function vignette(){box(0,0,1080,1920,'background:radial-gradient(120% 80% at 50% 45%,transparent 55%,rgba(0,0,0,.55));z-index:30;pointer-events:none')}
// white blink on every cut
function flashes(at,op=.75){const e=box(0,0,1080,1920,'background:#fff;z-index:55;pointer-events:none;opacity:0');
 up(t=>{let k=0;at.forEach(a=>{const u=t-a;if(u>=0&&u<.14)k=Math.max(k,(1-u/.14))});e.style.opacity=k*op})}
// huge word that snaps out of a stretched blur (inspiration: "is knowing", "too regulated")
function slam(parent,y,text,size,col,extra=''){const e=into(parent,`left:0;width:1080px;top:${y}px;text-align:center;font:900 ${size}px/1 Inter;letter-spacing:-.055em;color:${col};white-space:nowrap;${extra}`,text);
 e.at=(t,a)=>{const k=ez((t-a)/.38);e.style.opacity=t<a?0:clamp((t-a)/.08);e.style.transform=`scale(${mix(2.3,1,k)},${mix(.7,1,k)})`;e.style.filter=`blur(${(1-k)*22}px)`;e.style.letterSpacing=mix(.12,-.055,k)+'em'};return e}
const ABC='abcdefghijklmnopqrstuvwxyz';
// letters that decode from noise
const scramble=(s,t,a,d=.6)=>t<a?'':[...s].map((c,i)=>c===' '||t>a+d*(i+1)/s.length?c:ABC[Math.floor(rnd(i*31+Math.floor(t*18))*26)]).join('');
// highlighter stroke behind a phrase
function marker(parent,x,y,w,h,col='rgba(45,190,152,.55)'){const e=into(parent,`left:${x}px;top:${y}px;width:${w}px;height:${h}px;background:${col};transform-origin:0 50%;border-radius:6px 18px 8px 16px`);
 e.at=(t,a,d=.35)=>e.style.transform=`scaleX(${ez((t-a)/d)}) rotate(-.6deg)`;return e}
// selection box with corner handles
function select(parent,x,y,w,h,col='#fff'){const h_=(l,tp)=>`<i style="position:absolute;left:${l}px;top:${tp}px;width:18px;height:18px;background:${col}"></i>`;
 const e=into(parent,`left:${x}px;top:${y}px;width:${w}px;height:${h}px;border:3px solid ${col}`,h_(-11,-11)+h_(w-12,-11)+h_(-11,h-12)+h_(w-12,h-12));
 e.at=(t,a)=>{const k=ez((t-a)/.3);e.style.opacity=t<a?0:1;e.style.transform=`scale(${mix(1.25,1,k)})`};return e}
// real app screen in the shared phone, placed in a scene
function phoneIn(parent,w,img){const e=phone(w,img);parent.appendChild(e);return e}
function watermark(until){const e=box(1080-48-330,52,330,64,'z-index:50;opacity:.82;filter:drop-shadow(0 2px 6px rgba(0,0,0,.55))',
  '<img src="media/mark.svg" style="width:60px;height:60px;vertical-align:middle"> <span style="font:800 40px Inter;color:#fff;vertical-align:middle;margin-left:8px">BijbelStudie</span>');up(t=>e.style.display=t<until?'':'none')}
function film(){R=t=>ups.forEach(f=>f(t))}
