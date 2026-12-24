// 名字、聯絡方式。換這裡，牆上的投影、頁面標題和筆記本會一起變。
import type { Text } from '../lang'

// IG 帳號，不含 @。空白就不顯示連結。
const IG: string = 'soholun.design'

export const site: { name: string; caption: Text; place: Text; email: string; links: { label: string; href: string }[] } = {
  name: '阿倫',
  caption: '簡報　IG 貼文　菜單　海報　短影片',
  place: 'DARREN',
  email: 'frun72221@gmail.com',
  links: IG ? [{ label: `IG @${IG}`, href: `https://www.instagram.com/${IG}/` }] : [],
}
