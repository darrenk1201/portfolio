// 筆記本。最新的一篇放最前面，就是翻開的那一頁。
import type { Text } from '../lang'

export type Note = { date: string; title: Text; body: Text }

export const notes: Note[] = [
  {
    date: '',
    title: '我是阿倫，也叫 Darren',
    body: `我念輔仁大學資管系，現在大四。跑步 App「樂跑」是我自己設計、自己寫的，已經在 App Store 上架；我也經營選物品牌 Quazer clothing。

因為自己就在賣東西、做產品，我會先問這張圖要給誰看、看完要做什麼，再開始排版。

想做什麼，寫信告訴我。還沒想清楚也沒關係，把店名、用途和什麼時候要用寫給我就好。

這張 3D 工作桌改自 [Tianqi Zhao 的開源作品](https://github.com/hitianqi/desk-portfolio)（MIT）。`,
  },
]
