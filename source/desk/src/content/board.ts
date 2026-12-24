// 軟木板上釘的六張圖：src 是板上的方形裁切，full 是點開看的整張。
export type Photo = { src?: string; full?: string; caption?: string }
const w = (n: string, caption: string): Photo => ({ src: `../img/${n}.webp`, full: `../img/${n}.webp`, caption })

export const photos: Photo[] = [
  w('teeth-0', '牙齒大探險'),
  w('app-1', '樂跑 Fun Run'),
  w('hc-ig-watermelon', '冰果室貼文'),
  w('quazer-m', 'Quazer clothing'),
  w('up-poster', '不插電'),
  w('hc-ig-launch', '對切冰果室'),
]
