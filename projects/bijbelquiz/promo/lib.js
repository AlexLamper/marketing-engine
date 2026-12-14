// Shared helpers of the BijbelQuiz promo videos. Each video is one <name>.html that uses these.
// Deterministic scene engine: a video builds its DOM once and returns draw(t).
const LAPIS = '#35548C';
const MARK = '<svg viewBox="0 0 100 100"><path d="M12 24Q31 13 50 23Q69 13 88 24L88 71Q69 63 50 73Q42 69 36 69L24 86L25 69.5Q18 70 12 72Z" fill="#263E69" stroke="#263E69" stroke-width="8" stroke-linejoin="round" transform="translate(0 5)"/><path d="M12 24Q31 13 50 23Q69 13 88 24L88 71Q69 63 50 73Q42 69 36 69L24 86L25 69.5Q18 70 12 72Z" fill="#35548C" stroke="#35548C" stroke-width="8" stroke-linejoin="round"/><path d="M18 30Q32 22 46 30L46 64Q32 59 18 63Z" fill="#fff" stroke="#fff" stroke-width="3" stroke-linejoin="round"/><path d="M54 30Q68 22 82 30L82 63Q68 59 54 64Z" fill="#fff" stroke="#fff" stroke-width="3" stroke-linejoin="round"/><path d="M24 40Q32 36 40 40M24 50Q32 46 40 50" stroke="#35548C" stroke-width="5" stroke-linecap="round" fill="none"/><path d="M61.5 39Q61.5 31.5 68 31.5Q74.5 31.5 74.5 37.5Q74.5 41.5 70.5 43.5Q68 44.8 68 48" stroke="#35548C" stroke-width="6" stroke-linecap="round" stroke-linejoin="round" fill="none"/><circle cx="68" cy="56" r="4.4" fill="#E9B12E"/></svg>';
const CHECK = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3.4" stroke-linecap="round" stroke-linejoin="round"><path d="M5 12.5l4.5 4.5L19 7"/></svg>';
const CROSS = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3.4" stroke-linecap="round"><path d="M6 6l12 12M18 6L6 18"/></svg>';

const TILE = '<img src="media/icon-dark.svg">';
const clamp = (x, a = 0, b = 1) => Math.max(a, Math.min(b, x));
const lerp = (a, b, p) => a + (b - a) * p;
const out3 = p => 1 - Math.pow(1 - p, 3);
const io = p => p < .5 ? 4 * p * p * p : 1 - Math.pow(-2 * p + 2, 3) / 2;
/** eased progress of t between a and a+d */
const P = (t, a, d = .45, e = out3) => e(clamp((t - a) / d));

const EVENTS = [];
const sfx = (t, name, gain = 1) => EVENTS.push({ t, name, gain });

function el(cls, html = '', parent = document.getElementById('stage'), style = '') {
  const d = document.createElement('div');
  d.className = cls; d.innerHTML = html;
  if (style) d.style.cssText = style;
  parent.appendChild(d);
  return d;
}
/** calm fade + small rise in; optional fade out at tOut */
function show(node, t, tIn, tOut = 1e9, o = {}) {
  const { dy = 36, dur = .45, durOut = .3, x = 0, y = 0, s = 1, rot = 0 } = o;
  const a = P(t, tIn, dur), b = 1 - P(t, tOut, durOut, io);
  const op = a * b;
  node.style.opacity = op;
  node.style.visibility = op < .002 ? 'hidden' : 'visible';
  node.style.transform = `translate(${x}px, ${y + (1 - a) * dy - (1 - b) * 24}px) scale(${s}) rotate(${rot}deg)`;
}
const at = (top, extra = '') => `position:absolute;left:80px;right:80px;top:${top}px;${extra}`;

/** small brand line at the top, so the viewer always knows whose video it is */
function brand(dark, top = 150) {
  return el('brand' + (dark ? ' dark' : ''), `<span class="mk">${dark ? TILE : MARK}</span><span>Bijbel<b>Quiz</b></span>`, undefined, `top:${top}px`);
}

/** countdown ring with number */
function ring(parent, size, dark, style) {
  const r = 44, c = 2 * Math.PI * r;
  const n = el('ring', `<svg viewBox="0 0 100 100"><circle cx="50" cy="50" r="${r}" fill="none" stroke="${dark ? 'rgba(255,255,255,.18)' : '#D9D6CE'}" stroke-width="9"/><circle class="arc" cx="50" cy="50" r="${r}" fill="none" stroke="#E9B12E" stroke-width="9" stroke-linecap="round" stroke-dasharray="${c}" transform="rotate(-90 50 50)"/></svg><span></span>`, parent, style);
  n.style.width = n.style.height = size + 'px';
  const arc = n.querySelector('.arc'), num = n.querySelector('span');
  num.style.fontSize = size * .42 + 'px';
  if (dark) num.style.color = '#fff';
  return (t, from, secs, outAt = from + secs) => {
    const left = clamp(secs - (t - from), 0, secs);
    arc.style.strokeDashoffset = c * (1 - left / secs);
    num.textContent = Math.max(1, Math.ceil(left - 1e-6));
    show(n, t, from - .2, outAt, { dy: 0, dur: .25, durOut: .2 });
  };
}
const ticks = (from, secs) => { for (let i = 0; i < secs; i++) sfx(from + i, i === secs - 1 ? 'tick2' : 'tick'); };

/** answer button in the product's style */
function answer(parent, text, letter = '') {
  const n = el('ans', `${letter ? `<i class="let">${letter}</i>` : ''}<span class="mark"></span><span>${text}</span>`, parent);
  n.state = (s) => {
    n.classList.toggle('ok', s === 'ok');
    n.classList.toggle('bad', s === 'bad');
    n.classList.toggle('dim', s === 'dim');
    n.querySelector('.mark').innerHTML = s === 'ok' ? CHECK : s === 'bad' ? CROSS : '';
  };
  return n;
}

/** end card pieces; every video arranges their entrance its own way */
function endCard(benefit, dark, top = 560) {
  const wrap = el('end' + (dark ? ' dark' : ''), '', undefined, `top:${top}px`);
  const mark = el('emark', dark ? TILE : MARK, wrap);
  const name = el('ename', 'Bijbel<b>Quiz</b>', wrap);
  const ben = el('eben', benefit, wrap);
  const btn = el('ebtn', 'Download gratis', wrap);
  const badge = el('ebadge', '<img src="media/app-store.png">', wrap);
  const web = el('eweb', 'Ook op bijbelquiz.com', wrap);
  return { wrap, mark, name, ben, btn, badge, web, parts: [mark, name, ben, btn, badge, web] };
}
/** default calm cascade from t0 (skip = parts the video animates itself) */
function cascade(e, t, t0, skip = [], gap = .14) {
  e.wrap.style.visibility = t >= t0 - .3 ? 'visible' : 'hidden';
  e.parts.forEach((p, i) => { if (!skip.includes(p)) show(p, t, t0 + i * gap, 1e9, { dy: 30 }); });
}

/** iPhone with metal frame; screen is 430x932 logical, scaled by CSS */
function iphone(width, parent) {
  const W = 430, H = 932, bz = 13, fr = 6;
  const n = el('phone', `
   <div class="btns"><i style="left:-4px;top:175px;height:34px"></i><i style="left:-4px;top:240px;height:66px"></i><i style="left:-4px;top:320px;height:66px"></i><i class="r" style="right:-4px;top:270px;height:106px"></i></div>
   <div class="frame"><div class="edge"><div class="bezel"><div class="screen">
     <div class="content"></div>
     <div class="status"><span class="time">9:41</span><span class="icons">
       <svg width="19" height="12" viewBox="0 0 19 12"><rect x="0" y="8" width="3.4" height="4" rx="1"/><rect x="5" y="5.6" width="3.4" height="6.4" rx="1"/><rect x="10" y="3" width="3.4" height="9" rx="1"/><rect x="15" y="0" width="3.4" height="12" rx="1"/></svg>
       <svg width="17" height="12" viewBox="0 0 17 12"><path d="M8.5 2.3c2.4 0 4.6.9 6.3 2.5l1.3-1.3C14.1 1.600 11.400.5 8.500.5S2.900 1.600.9 3.500l1.300 1.300C3.900 3.200 6.100 2.300 8.500 2.300z"/><path d="M8.5 5.900c1.400 0 2.700.5 3.700 1.500l1.300-1.300C12.200 4.800 10.400 4.100 8.500 4.100s-3.700.7-5 2l1.300 1.300c1-1 2.300-1.500 3.700-1.500z"/><path d="M8.5 11.500l2.300-2.400c-.6-.6-1.400-.9-2.300-.9s-1.700.3-2.300.9z"/></svg>
       <svg width="27" height="13" viewBox="0 0 27 13"><rect x=".5" y=".5" width="23" height="12" rx="3.8" fill="none" stroke="#000" stroke-opacity=".38"/><rect x="2" y="2" width="17" height="9" rx="2.4"/><path d="M25 4.500c.8.300 1.400 1.100 1.400 2s-.6 1.700-1.400 2z" fill-opacity=".45"/></svg>
     </span></div>
     <div class="island"><i></i></div>
     <div class="homebar"></div>
   </div></div></div></div><div class="glare"></div>`, parent);
  const k = width / (W + 2 * (bz + fr));
  n.style.width = W + 2 * (bz + fr) + 'px';
  n.style.height = H + 2 * (bz + fr) + 'px';
  n.style.transformOrigin = '0 0';
  n.k = k;
  n.content = n.querySelector('.content');
  n.time = n.querySelector('.time');
  /** place with centre x and top y (stage px), tilt in degrees */
  n.place = (cx, y, o = {}) => {
    const { op = 1, rot = 0, s = 1, ry = 0 } = o;
    const w = (W + 2 * (bz + fr)) * k * s;
    n.style.opacity = op; n.style.visibility = op < .002 ? 'hidden' : 'visible';
    n.style.left = '0'; n.style.top = '0';
    n.style.transform = `translate(${cx - w / 2}px, ${y}px) scale(${k * s}) perspective(2400px) rotateY(${ry}deg) rotate(${rot}deg)`;
  };
  /** screenshot layer */
  n.shot = (file) => el('shot', `<img src="media/${file}.png">`, n.content);
  /** finger tap at screenshot pixel coords (1290 wide) */
  const dot = el('tap', '', n.querySelector('.screen'));
  n.tap = (t, t0, px, py) => {
    const a = P(t, t0 - .25, .25), b = P(t, t0 + .12, .3);
    dot.style.left = px / 3 + 'px'; dot.style.top = py / 3 + 'px';
    dot.style.opacity = a * (1 - b);
    dot.style.transform = `translate(-50%,-50%) scale(${1.3 - .3 * a - .15 * P(t, t0, .1)})`;
  };
  return n;
}
/** cross-fade between stacked screens: list of [time, node] */
function screens(t, list, d = .3) {
  list.forEach(([t0, node], i) => {
    const next = list[i + 1] ? list[i + 1][0] : 1e9;
    node.style.opacity = (i === 0 ? 1 : P(t, t0, d, io));
    node.style.visibility = (i === 0 || t >= t0) && t < next + d ? 'visible' : 'hidden';
  });
}

const VIDEOS = {};
const box = (top, extra = '') => el('', '', undefined, at(top, extra));
const head = (top, text, dark) => el('h' + (dark ? ' on-dark' : ''), text, undefined, at(top));
const sub = (top, text, dark) => el('sub' + (dark ? ' on-dark' : ''), text, undefined, at(top));
const TAP = { ark: 1198, q9: 1145 };
/** hands a video to the renderer: R(t) draws second t, D = length, MUSIC = a style in sound.py, SFX = effects */
function play(id) {
  const V = VIDEOS[id], stage = document.getElementById('stage');
  stage.className = V.bg;
  const draw = V.build();
  window.R = t => draw(t); window.D = V.dur; window.MUSIC = id;
  window.SFX = EVENTS.map(e => [e.t, e.name, e.gain]);
  draw(0);
}
