{
gsap.registerPlugin(ScrollTrigger, Draggable, InertiaPlugin);
const $ = s => document.querySelector(s);
const still = matchMedia('(prefers-reduced-motion:reduce)').matches;
const small = () => innerWidth <= 900;

// b 底色、i 字色、h 洞的圓心（佔圖片的比例）
const F = [
  { id: 'pink',  n: '草莓', p: 60, b: '#ffd21f', i: '#d4164f', h: [.500, .516], t: '草莓果泥淋面，撒彩色糖針。通常第一個賣完。' },
  { id: 'lemon', n: '檸檬', p: 55, b: '#2f49e0', i: '#ffe94a', h: [.491, .513], t: '檸檬皮屑揉進糖霜，是真的會酸。黃色糖針很脆。' },
  { id: 'berry', n: '黑莓', p: 65, b: '#ff5b35', i: '#4a0d3b', h: [.486, .527], t: '黑莓煮過再濾掉籽，顏色就是果汁的顏色。' },
  { id: 'taro',  n: '芋頭', p: 65, b: '#a9e04b', i: '#46287d', h: [.497, .497], t: '芋泥直接拌進淋面，吃得到一點點顆粒。' },
  { id: 'mint',  n: '薄荷', p: 60, b: '#ff8fc2', i: '#064f47', h: [.520, .505], t: '涼的。討厭薄荷的人，隔壁還有五種。' },
  { id: 'mango', n: '芒果', p: 65, b: '#5b22b0', i: '#ffbf33', h: [.501, .490], t: '夏天用愛文，其他季節用夏天冰起來的果泥。' }
];
const BOX = 340;               // 六顆一盒的價格
const src = (f, s) => `img/${f.id}${s ? '-s' : ''}.webp`;

/* 平滑捲動 */
let lenis;
if (!still) {
  lenis = new Lenis({ lerp: .11 });
  lenis.on('scroll', ScrollTrigger.update);
  gsap.ticker.add(t => lenis.raf(t * 1000));
  gsap.ticker.lagSmoothing(0);
}
document.querySelectorAll('a[href^="#"]').forEach(a => a.addEventListener('click', e => {
  e.preventDefault();
  const el = $(a.getAttribute('href'));
  lenis ? lenis.scrollTo(el, { duration: 1.4 }) : el.scrollIntoView();
}));

/* 首屏：口味滾進滾出，顏色從洞裡擴散 */
const root = document.documentElement, big = $('#big'), dx = $('#dx'), dz = $('#dz'),
  wipe = $('#wipe'), portal = $('#portal'), stage = $('.stage');
let cur = 0, busy = false, zoom = 0;
const cy = () => small() ? .43 : .46;
function place(f) {           // 讓洞的圓心永遠在同一點，之後才能對準放大
  const [x, y] = f.h;
  Object.assign(big.style, { left: '50%', top: cy() * 100 + '%', marginLeft: `calc(var(--d) * ${-x})`, marginTop: `calc(var(--d) * ${-y})`, transformOrigin: `${x * 100}% ${y * 100}%` });
  dz.style.transformOrigin = `50% ${cy() * 100}%`;
}
function paint(f) {
  root.style.setProperty('--bg', f.b); root.style.setProperty('--ink', f.i);
  $('#desc').textContent = f.t; $('#price').textContent = f.p + ' 元';
  document.querySelectorAll('#pick button').forEach((b, k) => b.setAttribute('aria-pressed', k === cur));
}
function show(k) {
  if (busy || k === cur) return;
  const dir = k > cur || (cur === 5 && k === 0) ? 1 : -1, f = F[k];
  cur = k;
  if (still) { big.src = src(f); big.alt = f.n + '甜甜圈'; $('#c1').textContent = f.n[0]; $('#c2').textContent = f.n[1]; place(f); return paint(f); }
  busy = true;
  const w = stage.clientWidth, d = big.offsetWidth, far = w / 2 + d, turn = far / (Math.PI * d) * 360;
  const img = new Image(); img.src = src(f);
  const at = `50% ${cy() * 100}%`, R = Math.hypot(w, stage.clientHeight);
  wipe.style.background = f.b;
  const start = gsap.getProperty(big, 'rotation');
  gsap.timeline({ onComplete() { busy = false; } })
    .to(dx, { x: dir * far, duration: .62, ease: 'power2.in' }, 0)
    .to(big, { rotation: start + dir * turn, duration: .62, ease: 'power2.in' }, 0)
    .to(['#c1', '#c2'], { yPercent: -105 * dir, duration: .45, ease: 'power3.in', stagger: .06 }, .1)
    .fromTo(wipe, { clipPath: `circle(0px at ${at})` }, { clipPath: `circle(${R}px at ${at})`, duration: .85, ease: 'power2.inOut' }, .3)
    .add(() => {
      big.src = img.src; big.alt = f.n + '甜甜圈'; place(f);
      $('#c1').textContent = f.n[0]; $('#c2').textContent = f.n[1];
      paint(f); stage.style.background = getComputedStyle(root).getPropertyValue('--bg');
      gsap.set(dx, { x: -dir * far }); gsap.set(big, { rotation: -dir * turn });
      gsap.set(['#c1', '#c2'], { yPercent: 105 * dir });
    }, .72)
    .to(dx, { x: 0, duration: 1.05, ease: 'back.out(1.15)' }, .76)
    .to(big, { rotation: 0, duration: 1.05, ease: 'back.out(1.15)' }, .76)
    .to(['#c1', '#c2'], { yPercent: 0, duration: .7, ease: 'back.out(1.4)', stagger: .07 }, .86)
    .set(wipe, { clipPath: `circle(0px at ${at})` });
}
F.forEach((f, k) => {
  const b = document.createElement('button');
  b.innerHTML = `<img src="${src(f, 1)}" alt="${f.n}">`;
  b.onclick = () => { stopAuto(); show(k); };
  $('#pick').append(b);
});
place(F[0]); paint(F[0]);
let auto = still ? 0 : setInterval(() => { if (!document.hidden && zoom < .02) show((cur + 1) % 6); }, 3800);
const stopAuto = () => clearInterval(auto);
addEventListener('keydown', e => {
  if (zoom > .02 || /INPUT|SELECT/.test(e.target.tagName)) return;
  if (e.key === 'ArrowRight') { stopAuto(); show((cur + 1) % 6); }
  if (e.key === 'ArrowLeft') { stopAuto(); show((cur + 5) % 6); }
});
$('#heroadd').onclick = () => { stopAuto(); add(F[cur], big); };
if (!still) Draggable.create(big, { type: 'rotation', inertia: true, onPress: stopAuto });

if (!still) {
  gsap.from(['#c1', '#c2'], { yPercent: 110, duration: .9, ease: 'back.out(1.3)', stagger: .1, delay: .25 });
  gsap.from(dx, { x: -innerWidth, duration: 1.3, ease: 'back.out(1.1)' });
  gsap.from(big, { rotation: -420, duration: 1.3, ease: 'back.out(1.1)' });

  /* 往下捲：穿過甜甜圈的洞 */
  const noteIn = gsap.from('#note', { yPercent: 130, autoAlpha: 0, duration: .7, ease: 'back.out(1.3)', paused: true });
  gsap.set('#note', { visibility: 'visible' }); noteIn.progress(0);
  ScrollTrigger.create({
    trigger: '#hero', pin: '.stage', start: 'top top', end: () => '+=' + innerHeight * 1.9, scrub: true, refreshPriority: 3, invalidateOnRefresh: true,
    onUpdate({ progress }) {
      zoom = progress;
      const p = Math.min(1, progress / .78), W = stage.clientWidth, H = stage.clientHeight, D = big.offsetWidth;
      const max = Math.hypot(W / 2, H * .6) / (D * .105), s = Math.exp(Math.log(max) * p);
      dz.style.transform = `scale(${s})`;
      dz.style.opacity = p >= 1 ? 0 : 1;
      dz.style.pointerEvents = 'none';
      const r = p >= 1 ? W + H : D * .185 * s * Math.min(1, p / .05);
      portal.style.clipPath = `circle(${r}px at 50% ${cy() * 100}%)`;
      portal.firstElementChild.style.transform = `scale(${1.35 - .35 * p})`;
      const o = small() ? [0, -1] : [-1, 0], q = p * p * 1.6;
      document.querySelectorAll('.ch').forEach((c, k) => { const g = k ? -1 : 1; c.style.translate = `${o[0] * g * q * W}px ${o[1] * g * q * H}px`; });
      $('.info').style.opacity = Math.max(0, 1 - p * 5); $('.info').style.visibility = p > .2 ? 'hidden' : '';
      progress > .74 ? noteIn.play() : noteIn.reverse();
    }
  });
} else $('#note').remove();

/* 六色口味：展開 */
$('#flavours').innerHTML = F.map((f, k) => `<article class="band${k === 0 ? ' on' : ''}" style="--b:${f.b};--i:${f.i}">
  <button aria-label="看${f.n}" aria-expanded="${k === 0}"></button><h3>${f.n}</h3><img src="${src(f)}" alt="" loading="lazy">
  <div class="txt"><p>${f.t}</p><strong>${f.p} 元</strong><button>放進盒子</button></div></article>`).join('');
const bands = [...document.querySelectorAll('.band')];
const open = k => bands.forEach((b, j) => { b.classList.toggle('on', j === k); b.firstElementChild.setAttribute('aria-expanded', j === k); });
bands.forEach((b, k) => {
  let t;
  b.addEventListener('pointerenter', e => { if (e.pointerType === 'mouse') t = setTimeout(() => open(k), 90); });
  b.addEventListener('pointerleave', () => clearTimeout(t));
  b.firstElementChild.onclick = () => { open(k); if (small()) setTimeout(() => ScrollTrigger.refresh(), 750); };
  b.querySelector('.txt button').onclick = () => add(F[k], b.querySelector('img'));
});

/* 一天：甜甜圈在地上滾，轉幾度由走的距離算出來 */
{
  const track = $('#track'), sky = $('.sky'), roller = $('#roller');
  if (still) { track.style.position = 'static'; track.style.overflowX = 'auto'; }
  else {
    const dist = () => track.scrollWidth - innerWidth * (small() ? 1 : .92);
    const bg = gsap.utils.interpolate(['#1a1440', '#3a2391', '#a3248f', '#ff5b35', '#ff9a2e', '#ffd21f']);
    const road = gsap.utils.interpolate(['#ffd21f', '#ff8fc2', '#ffd21f', '#4a0d3b', '#d4164f', '#d4164f']);
    ScrollTrigger.create({
      trigger: '#day', pin: '.sky', start: 'top top', end: () => '+=' + dist(), scrub: true, refreshPriority: 2, invalidateOnRefresh: true,
      onUpdate({ progress: p }) {
        const x = dist() * p;
        gsap.set(track, { x: -x });
        gsap.set(roller, { rotation: x / (Math.PI * roller.offsetWidth) * 360, y: -Math.abs(Math.sin(p * 5 * Math.PI)) * innerHeight * .035 });
        sky.style.background = bg(p); sky.style.setProperty('--road', road(p));
        sky.style.color = p > .52 ? '#1d1233' : '#fff';
      }
    });
  }
}

/* 裝一盒 */
let items = [];
const boxEl = $('#box');
$('#opts').innerHTML = F.map(f => `<button aria-label="放一顆${f.n}，${f.p}元"><img src="${src(f, 1)}" alt="">${f.n}<small>${f.p}</small></button>`).join('');
[...$('#opts').children].forEach((b, k) => b.onclick = () => add(F[k], b.firstElementChild));
for (let i = 0; i < 6; i++) { const s = document.createElement('button'); s.className = 'slot'; s.onclick = () => { if (items[i]) { items.splice(i, 1); draw(); } }; boxEl.append(s); }
function draw(hide) {
  [...boxEl.children].forEach((s, i) => {
    const f = items[i]; s.disabled = !f;
    s.setAttribute('aria-label', f ? `拿出${f.n}` : '空位');
    if ((s.dataset.f || '') !== (f ? f.id : '')) { s.dataset.f = f ? f.id : ''; s.innerHTML = f ? `<img src="${src(f, 1)}" alt="" style="rotate:${i * 47 % 360}deg">` : ''; }
    if (s.firstChild) s.firstChild.style.visibility = hide === i ? 'hidden' : '';
  });
  const n = items.length, sum = items.reduce((a, f) => a + f.p, 0);
  $('#bagn').textContent = n;
  $('#sumt').textContent = n === 6 ? (sum > BOX ? `滿盒價，省 ${sum - BOX} 元` : '裝滿了') : `還可以放 ${6 - n} 顆`;
  $('#sumn').textContent = (n === 6 ? Math.min(BOX, sum) : sum) + ' 元';
}
function add(f, from) {
  if (items.length >= 6) { gsap.fromTo(boxEl, { x: -10 }, { x: 0, duration: .5, ease: 'elastic.out(1,.2)' }); gsap.fromTo('.bag', { x: -8 }, { x: 0, duration: .5, ease: 'elastic.out(1,.2)' }); $('#sumt').textContent = '六顆滿了，先拿一顆出來'; return; }
  const i = items.push(f) - 1;
  if (still || !from) return draw();
  draw(i);
  const a = from.getBoundingClientRect(), bx = boxEl.getBoundingClientRect(), inView = bx.top < innerHeight - 80 && bx.bottom > 80;
  const to = (inView ? boxEl.children[i] : $('.bag')).getBoundingClientRect();
  const el = new Image(); el.src = src(f, 1); el.className = 'fly'; el.style.width = from.offsetWidth + 'px'; document.body.append(el);
  const w = from.offsetWidth, ax = a.left + a.width / 2 - w / 2, ay = a.top + a.height / 2 - w / 2, s = to.width / w * (inView ? .94 : .3);
  gsap.set(el, { x: ax, y: ay });
  gsap.timeline({ onComplete() { el.remove(); const g = boxEl.children[i].firstChild; if (g) g.style.visibility = ''; gsap.fromTo(inView ? boxEl.children[i] : '.bag', { scale: 1.14 }, { scale: 1, duration: .5, ease: 'elastic.out(1,.4)' }); } })
    .to(el, { x: to.left + to.width / 2 - w / 2, duration: .7, ease: 'power1.inOut' }, 0)
    .to(el, { y: Math.min(ay, to.top) - 90, duration: .3, ease: 'power2.out' }, 0)
    .to(el, { y: to.top + to.height / 2 - w / 2, duration: .4, ease: 'power2.in' }, .3)
    .to(el, { scale: s, rotation: 360 + i * 47, duration: .7, ease: 'power1.inOut' }, 0);
}
$('#rand').onclick = () => {
  if (items.length === 6) items = []; draw();
  const left = gsap.utils.shuffle(F.filter(f => !items.includes(f))); let k = 0;
  while (items.length + left.length < 6) left.push(F[Math.random() * 6 | 0]);
  const go = left.slice(0, 6 - items.length);
  go.forEach(f => setTimeout(() => add(f, $('#opts').children[F.indexOf(f)].firstElementChild), still ? 0 : 130 * k++));
};
{ // 週三到週日才開
  const d = new Date(); let n = 0;
  while (n < 5) { d.setDate(d.getDate() + 1); if (d.getDay() === 1 || d.getDay() === 2) continue; const o = new Option(`${d.getMonth() + 1}/${d.getDate()}（${'日一二三四五六'[d.getDay()]}）`); $('#d').add(o); n++; }
}
$('#form').addEventListener('submit', e => {
  e.preventDefault();
  const m = $('#msg'), who = $('#who').value.trim();
  m.classList.remove('ok');
  if (!items.length) return m.textContent = '盒子還是空的，先放一顆。';
  if (!who) { m.textContent = '留個稱呼，取貨時叫得到你。'; return $('#who').focus(); }
  const c = {}; items.forEach(f => c[f.n] = (c[f.n] || 0) + 1);
  m.textContent = `${who}，${$('#d').value} ${$('#t').value} 見。${Object.entries(c).map(([n, k]) => n + ' ' + k).join('、')}，共 ${$('#sumn').textContent}。（示範，沒有真的送出）`;
  m.classList.add('ok');
});
draw();

/* 結尾：一直掉甜甜圈 */
{
  const pit = $('#pit'), { Engine, Bodies, Body, Composite, Constraint } = Matter;
  const eng = Engine.create({ enableSleeping: true }); eng.gravity.y = 1.5;
  let W, H, walls = [], all = [], run = false, grab;
  const size = () => {
    W = pit.clientWidth; H = pit.clientHeight; Composite.remove(eng.world, walls);
    const o = { isStatic: true, friction: .8 };
    walls = [Bodies.rectangle(W / 2, H - 42 + 100, W * 3, 200, o), Bodies.rectangle(-100, H / 2 - 1500, 200, H + 4000, o), Bodies.rectangle(W + 100, H / 2 - 1500, 200, H + 4000, o)];
    Composite.add(eng.world, walls);
  };
  size(); addEventListener('resize', size);
  const drop = n => {
    for (let k = 0; k < n; k++) setTimeout(() => {
      const f = F[Math.random() * 6 | 0], r = Math.min(W * .115, H * .15) * (.72 + Math.random() * .5);
      const im = new Image(); im.src = src(f, r > 85 ? 0 : 1); im.draggable = false; im.style.width = r * 2 + 'px'; pit.append(im);
      const b = Bodies.circle(W * (.12 + Math.random() * .76), -r * 1.5, r * .965, { restitution: .45, friction: .5, density: .001, angle: Math.random() * 6 });
      Body.setAngularVelocity(b, (Math.random() - .5) * .2);
      b.im = im; b.r = r; im.body = b; all.push(b); Composite.add(eng.world, b);
      if (all.length > 26) { const x = all.shift(); x.im.remove(); Composite.remove(eng.world, x); }
      sync(b);
    }, k * 110);
  };
  const sync = b => b.im.style.transform = `translate(${b.position.x - b.r}px,${b.position.y - b.r}px) rotate(${b.angle}rad)`;
  gsap.ticker.add((t, dt) => { if (!run) return; Engine.update(eng, Math.min(dt, 1000 / 60)); all.forEach(sync); });
  const at = e => { const q = pit.getBoundingClientRect(); return { x: e.clientX - q.left, y: e.clientY - q.top }; };
  pit.addEventListener('pointerdown', e => { const b = e.target.body; if (!b) return; Matter.Sleeping.set(b, false); grab = Constraint.create({ pointA: at(e), bodyB: b, pointB: { x: at(e).x - b.position.x, y: at(e).y - b.position.y }, stiffness: .15, length: 0 }); Composite.add(eng.world, grab); });
  addEventListener('pointermove', e => { if (grab) { grab.pointA = at(e); all.forEach(b => Matter.Sleeping.set(b, false)); } });
  const off = () => { if (grab) Composite.remove(eng.world, grab); grab = 0; };
  addEventListener('pointerup', off); addEventListener('pointercancel', off);
  let first = true;
  new IntersectionObserver(([e]) => { run = e.isIntersecting; if (run && first) { first = false; drop(small() ? 9 : 12); } }, { threshold: .25 }).observe($('footer'));
  $('#more').onclick = () => { all.forEach(b => Matter.Sleeping.set(b, false)); drop(4); };
}

let lastW = innerWidth;
addEventListener('resize', () => { place(F[cur]); if (innerWidth !== lastW) { lastW = innerWidth; ScrollTrigger.refresh(); } });
addEventListener('load', () => ScrollTrigger.refresh());
}
