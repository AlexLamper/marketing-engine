// Shared helpers of the BijbelStudie promo videos. Each video is one <name>.html that uses these.
const cl=x=>Math.max(0,Math.min(1,x)),ez=x=>1-Math.pow(1-cl(x),3),p=(t,a,d=.6)=>ez((t-a)/d),mix=(a,b,k)=>a+(b-a)*k;
const S=document.getElementById('s');
const el=(h)=>{const d=document.createElement('div');d.innerHTML=h;const e=d.firstElementChild;S.appendChild(e);return e};
function txt(o){return el(`<div class="a c ${o.cls||'h'}" style="top:${o.y}px;font-size:${o.s}px;color:${o.col||'#111827'};${o.x||''}">${o.t}</div>`)}
function show(e,t,a,b=99,dy=50){const i=p(t,a),o=p(t,b,.35);e.style.opacity=i*(1-o);e.style.transform=`translateY(${(1-i)*dy-o*40}px)`}
function phone(w,img){const e=el(`<div class="ph" style="width:${w+36}px;left:${(1080-w-36)/2}px"><div class="scr" style="height:${w*2391/1170+62}px"><div class="sb"></div><img src="media/${img}.png"></div></div>`);return e}
function place(e,y,sc=1,x=0,o=1){e.style.top=y+'px';e.style.opacity=o;e.style.transform=`translateX(${x}px) scale(${sc})`;e.style.transformOrigin='50% 0'}
function endcard(line,dark){const g=el(`<div class="a" style="inset:0;background:${dark?'#14221E':'#F3F7F5'}">
<img src="media/mark.svg" class="a" style="width:210px;left:435px;top:420px">
<div class="a c h" style="top:680px;font-size:96px;color:${dark?'#fff':'#111827'}">Bijbel<span style="color:#0D7A66">Studie</span></div>
<div class="a c" style="top:840px;font-size:50px;line-height:1.35;font-weight:500;color:${dark?'#DCEEE5':'#374151'}">${line}</div>
<div class="a" style="left:220px;width:640px;top:1070px;height:136px;border-radius:99px;background:#0D7A66;color:#fff;font:700 52px/136px Inter;text-align:center">Download gratis</div>
<img src="media/apple.png" class="a" style="height:92px;left:214px;top:1280px"><img src="media/play.png" class="a" style="height:92px;left:557px;top:1280px">
<div class="a c" style="top:1430px;font-size:36px;color:${dark?'#9CA3AF':'#6B7280'}">Ook op bijbelstudie.io</div></div>`);return g}


function phone(w,img){const s=w/390,m=4.6*s,b=5.4*s,H=w*2532/1170,W=w+2*(m+b),R=55*s;
 const D=(x,y,bw,bh,css,inner='')=>`<div style="position:absolute;left:${x}px;top:${y}px;width:${bw}px;height:${bh}px;${css}">${inner}</div>`;
 const metal='background:linear-gradient(90deg,#55565b 0,#e4e4e2 1.1%,#9b9a97 2.6%,#77767a 6%,#8a8986 50%,#77767a 94%,#9b9a97 97.4%,#e4e4e2 98.9%,#55565b 100%)';
 const key=(left,y,h)=>D(left?-2.8*s:W-1.2*s,y*s,4*s,h*s,`border-radius:${left?'3px 0 0 3px':'0 3px 3px 0'};background:linear-gradient(180deg,#55565b,#c9c8c5 8%,#85847f 50%,#c9c8c5 92%,#55565b)`);
 const ant=(x,y,bw,bh)=>D(x,y,bw,bh,'background:rgba(40,40,44,.55)');
 const status=`<svg viewBox="0 0 390 47" width="${w}" height="${47*s}" style="display:block;background:#fff"><text x="66" y="32" font-family="Inter" font-weight="600" font-size="17" text-anchor="middle" fill="#000">9:41</text>
 <g fill="#000"><rect x="290" y="27" width="3.2" height="5" rx="1"/><rect x="295" y="24.5" width="3.2" height="7.5" rx="1"/><rect x="300" y="22" width="3.2" height="10" rx="1"/><rect x="305" y="19.5" width="3.2" height="12.5" rx="1"/>
 <path d="M322 32l-3.1-3.6a4.7 4.7 0 0 1 6.2 0zM315.9 24.9a9.6 9.6 0 0 1 12.2 0l-1.8 2.1a6.8 6.8 0 0 0-8.6 0zM312.9 21.4a14.2 14.2 0 0 1 18.2 0l-1.8 2.1a11.4 11.4 0 0 0-14.6 0z"/>
 <rect x="338.5" y="20" width="24" height="12" rx="3.8" fill="none" stroke="#000" stroke-opacity=".4"/><rect x="340.5" y="22" width="20" height="8" rx="2.2"/><path d="M364 24v4c1.1-.4 1.8-1.1 1.8-2s-.7-1.600-1.800-2z" fill-opacity=".45"/></g></svg>`;
 const screen=D(m+b,m+b,w,H,`border-radius:${R}px;overflow:hidden;background:#fff`,status+`<img src="media/${img}.png" style="display:block;width:${w}px">`
  +D(w/2-62*s,11*s,124*s,36*s,`border-radius:${18*s}px;background:#000`,D(124*s-30*s,11*s,14*s,14*s,`border-radius:50%;background:radial-gradient(circle at 35% 35%,#2b3a5c 0,#0b1020 45%,#000 70%);box-shadow:0 0 0 ${1.2*s}px #101013`))
  +D(w/2-67*s,H-13*s,134*s,5*s,`border-radius:${3*s}px;background:#000`)
  +D(0,0,w,H,'background:linear-gradient(118deg,rgba(255,255,255,.10) 0,rgba(255,255,255,.04) 26%,rgba(255,255,255,0) 26.3%)'));
 const e=el(`<div style="position:absolute;width:${W}px;height:${H+2*(m+b)}px;left:${(1080-W)/2}px">`
  +key(1,128,34)+key(1,188,62)+key(1,262,62)+key(0,214,98)
  +D(0,0,W,H+2*(m+b),`border-radius:${R+m+b}px;${metal};box-shadow:0 50px 100px rgba(0,0,0,.34),0 18px 34px rgba(0,0,0,.22),inset 0 0 0 ${1.1*s}px rgba(255,255,255,.55),inset 0 ${2*s}px ${2*s}px rgba(255,255,255,.5),inset 0 -${2*s}px ${3*s}px rgba(0,0,0,.45)`)
  +ant(0,92*s,m,5*s)+ant(W-m,92*s,m,5*s)+ant(0,H-80*s,m,5*s)+ant(W-m,H-80*s,m,5*s)
  +D(m,m,W-2*m,H+2*b,`border-radius:${R+b}px;background:#050506;box-shadow:0 0 0 ${.9*s}px rgba(0,0,0,.65)`)+screen+'</div>');return e}
let R;const G='#0D7A66',DG='#0A5F4F',D0='#14221E',CT='#0D7A66',SOFT='#F3F7F5',INK='#111827';
window.SFX=[];const sx=(t,k,g=1)=>SFX.push([t,k,g]);
const bg=c=>S.style.background=c,on=(e,o)=>e.style.opacity=o;
const back=(t,a,d=.5)=>{const x=cl((t-a)/d)-1;return 1+2.7*x*x*x+1.7*x*x};
const box=(x,y,w,h,css='',inner='')=>el(`<div class="a" style="left:${x}px;top:${y}px;width:${w}px;height:${h}px;${css}">${inner}</div>`);
const pop=(e,t,a,d=.45)=>{e.style.opacity=cl((t-a)/.12);e.style.transform=`scale(${t<a?0:back(t,a,d)})`};
const rise=(e,t,a,d=.55)=>{const k=p(t,a,d);e.style.opacity=k;e.style.transform=`translateY(${(1-k)*90}px)`};
// logo lockup: app icon beside the wordmark
const lockup=(y,col=INK)=>box(0,y,1080,170,'display:flex;align-items:center;justify-content:center;gap:34px',`<img src="media/mark.svg" style="width:170px;height:170px;filter:drop-shadow(0 14px 28px rgba(0,0,0,.25))"><div class="h" style="font-size:96px;line-height:1;color:${col}">Bijbel<span style="color:${col===INK?'#0D7A66':'#2DBE98'}">Studie</span></div>`);
const mark=(y,s=200)=>box(540-s/2,y,s,s,`background:url(media/mark.svg) center/contain no-repeat`);
const wm=(y,col=INK,s=96)=>txt({t:`Bijbel<span style="color:${col===INK?'#0D7A66':'#1F9E80'}">Studie</span>`,y,s,col});
const btn=(y,label='Download gratis')=>box(220,y,640,136,`border-radius:30px;background:${CT};color:#fff;font:700 52px/136px Inter;text-align:center;overflow:hidden`,label+'<i style="position:absolute;top:0;width:90px;height:136px;background:rgba(255,255,255,.28);transform:skewX(-20deg);left:-200px"></i>');
const shine=(b,t,a)=>b.querySelector('i').style.left=(-200+1000*p(t,a,.7))+'px';
const badges=y=>box(0,y,1080,92,'',`<img src="media/apple.png" style="position:absolute;height:92px;left:214px"><img src="media/play.png" style="position:absolute;height:92px;left:557px">`);
const site=(y,col='#6B7280')=>txt({t:'Ook op bijbelstudie.io',y,s:36,cls:'',col});
const shot=(x,y,w,h,img,r=48)=>box(x,y,w,h,`border-radius:${r}px;background:#fff url(media/${img}.png) top center/100% auto no-repeat;box-shadow:0 30px 70px rgba(0,0,0,.22)`);
const layer=c=>box(0,0,1080,1920,`background:${c}`);

const photo=()=>box(0,0,1080,1920,'background:url(media/photo.jpg) center/cover');
const widget=(y,v,r)=>box(90,y,900,860,`border-radius:70px;overflow:hidden;background:linear-gradient(rgba(0,0,0,.35),rgba(0,0,0,.6)),url(media/photo.jpg) center/cover;box-shadow:0 30px 80px rgba(0,0,0,.5);color:#fff;text-align:center;padding:90px 70px`,`<div style="font:700 30px Inter;letter-spacing:5px">DAGTEKST</div><div class="l" style="margin-top:70px;font-size:58px;line-height:1.45">“${v}”</div><div style="margin-top:56px;font:700 34px Inter">${r}</div>`);

const grad=c=>layer(c);
const card=(x,y,w,h,css='',inner='')=>box(x,y,w,h,`border-radius:52px;background:#fff;color:${INK};box-shadow:0 30px 80px rgba(0,0,0,.28);overflow:hidden;${css}`,inner);
function tail(y,line,col=INK,sub='#374151'){const l=line?txt({t:line,y:y+270,s:46,cls:'',col:sub,x:'line-height:1.35'}):null,lg=lockup(y+40,col),dy=line?(line.includes('<br>')?150:100):0,b=btn(y+300+dy),bd=badges(y+480+dy),s=site(y+600+dy,col==INK?'#6B7280':'#9CA3AF');
 [lg,b,bd,s,l].forEach(e=>{if(e)e.style.zIndex=20});
 return (t,a)=>{pop(lg,t,a,.6);if(l)rise(l,t,a+.35);pop(b,t,a+.5);shine(b,t,a+1.4);rise(bd,t,a+.75);rise(s,t,a+.9)}}
const typed=(s,t,a,cps=18)=>s.slice(0,Math.max(0,Math.floor((t-a)*cps)));
const types=(s,a,cps=18,g=.7)=>{for(let i=0;i<s.length;i+=2)sx(a+i/cps,'tick',g)};
