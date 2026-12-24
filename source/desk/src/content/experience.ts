// 打字機那張紙：可以找我做的事。[文字](#work-id) 會連到那件作品。
import type { Text } from '../lang'

export type Job = { company: Text; role?: Text; end?: Text; bullets: Text[] }

export const experience: Job[] = [
  { company: '可以找我做這些', bullets: [] },
  { company: '菜單和海報', bullets: [
    '新菜單、改版、季節活動、開幕海報。你給我品項、價格和照片，我排成客人看得懂、點得快的版面。',
    '看作品：[對切冰果室](#work-menu)、[不插電](#work-poster)',
  ] },
  { company: '簡報', bullets: [
    '提案、課程、報告。先把話理順，再決定每一頁要讓人記得什麼。',
    '看作品：[牙齒大探險](#work-teeth)、[社區學習基地](#work-space)',
  ] },
  { company: 'IG 圖片和文案', bullets: [
    '產品介紹、活動公告、知識輪播。圖和文案一起做，也可以先定一套版型，之後你自己換字。',
    '看作品：[冰果室貼文](#work-ig)',
  ] },
  { company: '商品圖', bullets: [
    '新品、檔期、上架用的主圖。先找出商品最值得看的一件事，再決定字放哪裡。',
    '看作品：[四種商品，四種賣法](#work-goods)',
  ] },
  { company: '短影片', bullets: [
    '限時動態和 Reels 用的直式影片，剪輯、字幕、節奏，關聲音也看得懂。',
    '看作品：[和弦](#work-chord)、[一個人吃不完一顆](#work-reel)',
  ] },
  { company: '一頁式網站', bullets: [
    '品牌、店家、個人作品集。手機先看，電腦也好看。',
    '看作品：[再一圈甜甜圈](#work-again)、[一節一節](#work-ones)、[Quazer clothing](#work-quazer)',
  ] },
]
