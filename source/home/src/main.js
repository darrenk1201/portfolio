// A 字塊。字母的飛行、殘影、縮放曲線和拋字，改自
// Antoine Wodniack 的 Codrops-GSAP-Scroll（MIT，見 LICENSE-Codrops.txt）。
import Lenis from 'lenis'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { CustomEase } from 'gsap/CustomEase'
import { Physics2DPlugin } from 'gsap/Physics2DPlugin'
import { buildWall } from './wall.js'
/* global WORKS, $, still, openWork, dlg */

gsap.registerPlugin(ScrollTrigger, CustomEase, Physics2DPlugin)

const GHOSTS = 6 // 一層正面、五層彩色殘影
const letterScale = CustomEase.create('letterScale', 'M0,0 C0.445,0 0.39,0.583 0.426,0.707 0.457,0.816 0.424,1 1,1 ')

// 每件作品一個色場：[左邊的字, 右邊的字, 底色, 字色, 五層殘影]
const R = '#e2432b', C = '#f6f1cf', S = '#6fa582', Y = '#d9e021', B = '#0b6aa8', O = '#f0922b', K = '#000'
const P = '#e9666b'
const FIELD = [
  ['菜', '單', P, K, [C, Y, B, S, O]],
  ['簡', '報', B, Y, [O, C, R, S, K]],
  ['海', '報', Y, K, [R, B, O, S, C]],
  ['商', '品圖', '#dccbaa', '#8f1228', ['#ff9fc0', '#0d2c4d', '#7c8f3a', '#fff', '#b5122b']],
  ['和', '弦', '#4a22b0', '#ff9fc0', ['#e07a1f', '#b5122b', '#f6f1cf', '#0f3d2a', '#d9b08c']],
  ['動', '態', '#ff8fc0', '#d3134f', ['#ffd21f', '#2f45e0', '#a8e04a', '#a0228c', C]],
  ['靜', '態', '#cfe6ee', '#14313f', ['#8fbccb', '#fff', '#5b93a6', '#b4d6e1', '#2a6076']],
  ['提', '案', O, K, [C, R, B, Y, S]],
  ['短', '影片', C, R, [Y, B, S, O, K]],
  ['IG', '圖文', K, C, [Y, R, S, B, O]],
  ['網', '站', S, K, [R, C, Y, B, O]],
  ['樂', '跑', '#f7c23f', '#0b0f19', [C, R, B, S, O]],
]

const chars = (word) => (word === 'IG' ? [word] : [...word])
  .map((c) => `<span class="char">${c}${`<i data-c="${c}"></i>`.repeat(GHOSTS)}</span>`).join('')
const word = (w, side) => {
  const rows = w === 'IG' ? 1 : w.length
  return `<span class="side ${side} r${rows}" style="--rows:${rows}">${chars(w)}</span>`
}

buildWall()
$('.reel').innerHTML = WORKS.map((w, i) => {
  const [l, r, bg, fg, trail] = FIELD[i]
  const [name, iw, ih] = w.cover
  const tall = iw < ih
  const pages = w.video
    ? `<video src="${w.video}" poster="img/${name}.webp" muted loop playsinline preload="none"></video>`
    : w.images.map((n, k) => `<img src="img/${n}.webp" alt="${w.title}，第 ${k + 1} 張" ${k ? 'loading="lazy"' : ''}>`).join('')
  return `<section class="work${tall ? ' tall' : ''}" id="w${i}" style="--bg:${bg};--fg:${fg};--n:${Math.max(1, w.video ? 1 : w.images.length)};${trail.map((c, k) => `--g${k + 1}:${c}`).join(';')}">
  <div class="stage"><div class="word" aria-hidden="true">${word(l, 'l')}${word(r, 'r')}</div>
  <div class="plate"><button class="pages" data-i="${i}" aria-label="放大看${w.title}" style="aspect-ratio:${iw}/${ih};--ar:${iw / ih}">${pages}</button>
  <div class="cap"><h2>${w.title}</h2><p class="kind">${w.type}，${w.kind}</p><p>${w.need}</p><button class="more" data-i="${i}">看作品</button>${w.site ? `<button class="more" data-site="${w.site}">打開網站</button>` : ''}${w.sound ? '<button class="more" data-sound aria-pressed="false">開聲音</button>' : ''}</div></div></div></section>`
}).join('')
$('.throw').innerHTML = chars('找我')

document.querySelectorAll('.reel [data-i]').forEach((b) => (b.onclick = () => { quiet(); openWork(+b.dataset.i, b.closest('.plate').querySelector('.pages')) }))
document.querySelectorAll('video').forEach((v) => new IntersectionObserver(([e]) => (e.isIntersecting && !still ? v.play().catch(() => {}) : v.pause())).observe(v))

// 有聲的短影音：先靜音播放，按了才開聲音，從頭聽
const sounds = [...document.querySelectorAll('[data-sound]')]
const setSound = (b, on) => {
  const v = b.closest('.plate').querySelector('video')
  v.muted = !on
  b.textContent = on ? '關聲音' : '開聲音'
  b.setAttribute('aria-pressed', on)
  if (on) { v.currentTime = 0; v.play().catch(() => {}) }
}
const quiet = () => sounds.forEach((b) => b.getAttribute('aria-pressed') === 'true' && setSound(b, false))
sounds.forEach((b) => (b.onclick = () => setSound(b, b.getAttribute('aria-pressed') !== 'true')))

// 首屏的字塊
const tiles = [...document.querySelectorAll('.t')]
let lenis = null
const settled = (i) => {
  const s = $(`#w${i}`)
  return s.offsetTop + (still ? 0 : innerHeight * 0.95)
}
tiles.forEach((t) => (t.onclick = () => (lenis ? lenis.scrollTo(settled(+t.dataset.i), { duration: 1.6 }) : scrollTo(0, settled(+t.dataset.i)))))
let k = 0, used = false
$('.wall').addEventListener('pointerenter', (e) => {
  if (e.pointerType === 'mouse') { used = true; tiles.forEach((t) => t.classList.remove('on')) }
})
$('.wall').addEventListener('pointermove', (e) => {
  // A 的兩顆眼睛和句點裡的方塊看著滑鼠
  for (const [i, sel, reach] of [[1, '.dot', 7], [6, '#pip', 32]]) {
    const svg = tiles[i].querySelector('svg'), q = svg.getBoundingClientRect()
    const x = gsap.utils.clamp(-1, 1, (e.clientX - q.left - q.width / 2) / innerWidth * 2.4), y = gsap.utils.clamp(-1, 1, (e.clientY - q.top - q.height / 2) / innerHeight * 2.4)
    svg.querySelectorAll(sel).forEach((d) => (d.style.translate = `${x * reach}px ${y * reach}px`))
  }
})

gsap.matchMedia().add('(prefers-reduced-motion: no-preference)', () => {
  lenis = new Lenis({ prevent: (n) => n.closest?.('dialog') })
  lenis.on('scroll', ScrollTrigger.update)
  lenis.on('virtual-scroll', ({ deltaY }) => { if (deltaY > 0 && lenis.scroll > lenis.limit - innerHeight * 0.3) throwOne() })
  const tick = (t) => lenis.raf(t * 1000)
  gsap.ticker.add(tick)
  gsap.ticker.lagSmoothing(0)
  const flip = setInterval(() => {
    tiles.forEach((t) => t.classList.remove('on'))
    if (used || dlg.open || room.open || scrollY > innerHeight * 0.8) return
    tiles[[1, 5, 3, 0, 6, 2, 4][k++ % 7]].classList.add('on')
  }, 2600)

  document.querySelectorAll('.work').forEach((sec) => {
    const stage = sec.querySelector('.stage'), sides = [...sec.querySelectorAll('.side')], ghosts = sec.querySelectorAll('.char i')
    const pages = [...sec.querySelector('.pages').children], plate = sec.querySelector('.plate')
    // 兩個字先在畫面中央併成一個詞，再往兩邊退開，把中間讓給作品
    const gather = (el) => {
      const mid = stage.clientWidth / 2, left = el.classList.contains('l')
      return left ? mid - (el.offsetLeft + el.offsetWidth) : mid - el.offsetLeft
    }
    // 1. 進場：字從下方帶著殘影飛上來、放大
    const enter = gsap.timeline({ scrollTrigger: { trigger: sec, start: 'top 85%', end: 'top -25%', scrub: true, invalidateOnRefresh: true } })
    enter.fromTo(ghosts, { y: () => innerHeight * 0.95 }, { y: 0, duration: 0.8, ease: 'power2.out', stagger: { each: 0.018 } }, 0)
      .fromTo(ghosts, { scale: 0.3 }, { scale: 1, duration: 0.7, ease: letterScale, stagger: { each: 0.018 } }, 0.05)
    // 2. 讓位、作品上來、3. 繼續捲就翻頁
    const main = gsap.timeline({ scrollTrigger: { trigger: sec, start: 'top -5%', end: 'bottom bottom', scrub: true, invalidateOnRefresh: true } })
    const unit = 1
    sides.forEach((s) => main.fromTo(s, { x: () => gather(s) }, { x: 0, duration: unit, ease: 'power3.inOut' }, 0))
    main.fromTo(plate, { y: () => innerHeight, rotation: (sec.id.slice(1) % 2 ? 7 : -7) }, { y: 0, rotation: 0, duration: unit, ease: 'power3.out' }, 0.05)
    pages.slice(1).forEach((p, n) => main.fromTo(p, { clipPath: 'inset(100% 0% 0% 0%)' }, { clipPath: 'inset(0% 0% 0% 0%)', duration: 0.5, ease: 'power2.inOut' }, 1.35 + n * 0.62))
    main.to({}, { duration: 0.45 })
  })

  // 結尾的「找我」
  const end = gsap.timeline({ scrollTrigger: { trigger: '.contact', start: 'top 90%', end: 'bottom bottom', scrub: true } })
  end.fromTo('.throw i', { y: () => innerHeight * 0.7, scale: 0.3 }, { y: 0, scale: 1, ease: 'power2.out', stagger: { each: 0.018 }, duration: 0.8 })

  return () => { clearInterval(flip); gsap.ticker.remove(tick); lenis.destroy(); lenis = null }
})

// 3D 工作桌：點了才載入，關掉就整個卸下，不拖慢首頁
const room = document.body.appendChild(Object.assign(document.createElement('dialog'), { id: 'room' }))
const enter = (src, title) => {
  quiet()
  room.setAttribute('aria-label', title)
  room.innerHTML = `<button>關上，回到作品集</button><iframe src="${src}" title="${title}" allow="autoplay"></iframe>`
  room.firstChild.onclick = () => room.close()
  room.showModal()
  document.documentElement.style.overflow = 'hidden'
  lenis?.stop()
}
$('.desk').onclick = () => enter('desk/index.html', '3D 工作桌')
document.addEventListener('click', (e) => { const b = e.target.closest?.('[data-site]'); if (b) enter(b.dataset.site, '示範網站') })
room.onclose = () => { room.innerHTML = ''; if (!dlg.open) document.documentElement.style.overflow = ''; lenis?.start() }
addEventListener('message', (e) => { if (e.source === room.querySelector('iframe')?.contentWindow && e.data === 'desk-close') room.close() })

// 拋字：點一下，或在頁尾繼續往下捲
let last = 0
function throwOne(char) {
  const now = performance.now()
  if (still || now - last < 60) return
  last = now
  const all = [...document.querySelectorAll('.throw > .char')]
  char ??= all[Math.floor(Math.random() * all.length)]
  const fly = char.cloneNode(true), box = $('.throw')
  fly.classList.add('fly')
  fly.style.left = `${char.offsetLeft}px`
  fly.style.top = `${char.offsetTop}px`
  box.append(fly)
  const layers = fly.querySelectorAll('i'), H = innerHeight
  gsap.set(layers, { y: 0, scale: 1 })
  gsap.timeline({ onComplete: () => fly.remove() })
    .to(layers, { y: 40, duration: 0.1, ease: 'power1.inOut' })
    .to(layers, { physics2D: { velocity: gsap.utils.random(0.9, 1.25) * H, angle: gsap.utils.random(-120, -60), gravity: H * 1.6 }, rotation: gsap.utils.random(-100, 100), duration: 2.2, ease: 'none', stagger: 0.0125 }, 0.1)
  gsap.fromTo(char.querySelectorAll('i'), { scale: 0 }, { scale: 1, duration: 1.2, ease: letterScale, overwrite: 'auto' })
}
$('.throw').addEventListener('pointerdown', (e) => { const c = e.target.closest('.throw > .char'); if (c) throwOne(c) })

document.querySelectorAll('a[href^="#"]').forEach((a) => a.addEventListener('click', (e) => { if (lenis) { e.preventDefault(); lenis.scrollTo(a.getAttribute('href')) } }))
document.fonts.ready.then(() => ScrollTrigger.refresh())
