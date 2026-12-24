/* 兩版共用：作品內頁、複製信箱、滑鼠座標 */
const $ = s => document.querySelector(s);
const still = matchMedia('(prefers-reduced-motion:reduce)').matches;
const cover = (w, live) => w.video && live && !still
  ? `<video src="${w.video}" poster="img/${w.cover[0]}.webp" width="${w.cover[1]}" height="${w.cover[2]}" muted loop playsinline preload="none"></video>`
  : `<img src="img/${w.cover[0]}.webp" width="${w.cover[1]}" height="${w.cover[2]}" alt="" draggable="false">`;
const dlg = document.body.appendChild(Object.assign(document.createElement('dialog'), { id: 'work' }));
dlg.setAttribute('aria-labelledby', 'wt');
let cur = 0;
const show = i => {
  cur = (i + WORKS.length) % WORKS.length;
  const w = WORKS[cur];
  dlg.innerHTML = `<div class="shots ${w.layout || ''}" tabindex="-1">${w.video ? `<video src="${w.video}" poster="img/${w.cover[0]}.webp" controls playsinline loop></video>` : ''}${w.images.map((n, k) => `<img src="img/${n}.webp" alt="${w.title}，第 ${k + 1} 張">`).join('')}</div>
<div class="info"><h2 id="wt">${w.title}</h2><p>${w.type}，${w.kind}</p><dl><dt>需求</dt><dd>${w.need}</dd><dt>做法</dt><dd>${w.idea}</dd></dl>${w.site ? `<button class="go" data-site="${w.site}">打開網站</button>` : ''}${w.link ? `<a href="${w.link[1]}" target="_blank" rel="noopener">${w.link[0]}</a>` : ''}<nav><button data-go="-1">上一件</button><button data-go="1">下一件</button><button data-go="0">關閉</button></nav></div>`;
  if (innerWidth <= 760) dlg.prepend(dlg.querySelector('.info'));
  if (!dlg.open) { dlg.showModal(); document.documentElement.style.overflow = 'hidden'; }
  dlg.scrollTop = 0;
};
/* 打開時，被點的那張圖直接長成內頁的大圖 */
const openWork = (i, from) => {
  if (!document.startViewTransition || still || !from) return show(i);
  from.style.viewTransitionName = 'piece';
  document.startViewTransition(() => { from.style.viewTransitionName = ''; show(i); dlg.querySelector('.shots>*').style.viewTransitionName = 'piece'; });
};
const step = n => { show(cur + n); dlg.querySelector(`[data-go="${n}"]`).focus(); };
dlg.onclick = e => { const n = e.target.dataset.go; if (n === '0') dlg.close(); else if (n) step(+n); };
dlg.onkeydown = e => { if (e.target.tagName !== 'VIDEO' && /^Arrow(Left|Right)$/.test(e.key)) { e.preventDefault(); step(e.key === 'ArrowLeft' ? -1 : 1); } };
dlg.onclose = () => { dlg.querySelector('video')?.pause(); document.documentElement.style.overflow = ''; };
const playSeen = root => { const o = new IntersectionObserver(es => es.forEach(e => e.isIntersecting ? e.target.play().catch(() => {}) : e.target.pause())); root.querySelectorAll('video').forEach(v => o.observe(v)); };
const ig = $('.ig');
if (ig && IG) { ig.href = `https://www.instagram.com/${IG}/`; ig.textContent = `IG @${IG}`; ig.hidden = false; }
const copyBtn = $('#copy');
if (copyBtn) copyBtn.onclick = async () => {
  try { await navigator.clipboard.writeText('frun72221@gmail.com'); copyBtn.textContent = '已複製'; }
  catch { getSelection().selectAllChildren($('.mail')); copyBtn.textContent = '已選取，請按複製'; }
  setTimeout(() => copyBtn.textContent = '複製信箱', 2500);
};
