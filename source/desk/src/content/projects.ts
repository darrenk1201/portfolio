// 一件作品就是投影機裡的一盤幻燈片：封面、（影片）、每張圖配一句說明。
// 新增作品：在 projects 加一筆，圖片放在主站的 img/（這張桌子放在主站的 desk/ 底下）。

import type { Text } from '../lang'

type Picture = { src: string; alt: string }

export type Project = {
  id: string
  title: string
  /** where it was made: a company, a school, 'Open source' */
  org: string
  period: string
  /** one sentence: what it is */
  pitch: Text
  /** who it was made with, shown under the pitch */
  with?: { name: string; href: string }
  cover: Picture
  slides: (Picture & { title: Text; body: Text })[]
  /** a 60–90 s screen recording, shown as a slide after the cover, with a line on what it follows */
  film?: { src: Text; poster: Text; caption: Text; sound?: boolean }
  metrics: { value: string; label: string; caveat: string }[]
  results?: Picture
  /** what in the demo is illustrative rather than real */
  disclaimer?: Text
  stack: string[]
  /** the details page: background, what I did, method and trade-offs; results and links follow from the fields above */
  details: { heading: Text; body: Text[] }[]
  /** the project's own public site, when it is live */
  site?: string
  links: { label: Text; href: string }[]
}

export type Slide =
  | { kind: 'cover' }
  | { kind: 'film'; src: Text; poster: Text; caption: Text; sound?: boolean }
  | { kind: 'picture'; src: string; alt: string; title: Text; body: Text }
  | { kind: 'results' }

export function slidesOf(p: Project): Slide[] {
  return [
    { kind: 'cover' },
    ...(p.film ? [{ kind: 'film' as const, ...p.film }] : []),
    ...p.slides.map((s) => ({ kind: 'picture' as const, ...s })),
    ...(p.metrics.length ? [{ kind: 'results' as const }] : []),
  ]
}

export function contextOf(p: Project) {
  return [p.org, p.period].filter(Boolean).join(' · ')
}

const pic = (n: string, alt: string) => ({ src: `../img/${n}.webp`, alt })
const PEXELS = '示範作品：店家為虛構。照片與影片來自 Pexels（Any Lane、Lucas George Wendt、Roman Odintsov、Ron Lach、Antoni Shkraba）。'
const DEMO = '示範作品：自主練習，店家和活動是虛構的。'

export const projects: Project[] = [
  {
    id: 'teeth', title: '牙齒大探險', org: '簡報', period: '自製教材',
    pitch: '給小朋友的牙齒課，要讓他們看得懂，也願意舉手回答。',
    cover: pic('teeth-0', '黃底封面，一顆黑色大牙齒和標題牙齒大探險'),
    slides: [
      { ...pic('teeth-1', '橘底問答頁：為什麼人會有牙齒'), title: '先問，再講', body: '每一段都從一個問題開始，孩子舉手猜完，下一頁才給答案。' },
      { ...pic('teeth-16', '牙板工廠插圖'), title: '把牙板畫成工廠', body: '「不再長新牙」很抽象，改成工廠停工，一看就懂。' },
      { ...pic('teeth-23', '牙齒剖面圖'), title: '構造圖只標六個名字', body: '背景整片藍，牙齒放大到半頁，坐在最後一排也看得到。' },
      { ...pic('teeth-28', '蛀牙的四個步驟'), title: '四格講完蛀牙', body: '像看漫畫一樣從左到右，每格一句話。' },
      { ...pic('teeth-31', '貝氏刷牙法四個步驟'), title: '最後動手刷', body: '四個動作配一句口訣，讓孩子跟著做一次。' },
    ],
    metrics: [], stack: [],
    details: [{ heading: '做法', body: ['每頁只講一件事，用大色塊和大字分段。黑色的牙齒從封面一路帶到最後，中間穿插問答和動手做的小活動。'] }],
    links: [{ label: '看完整簡報', href: 'https://darrenk1201.github.io/portfolio/teeth/' }],
  },
  {
    id: 'ig', title: '冰果室貼文', org: 'IG 圖文', period: '示範作品',
    pitch: '開店的第一批貼文，每一則介紹一樣水果，要讓人想走進來。圖和文案一起寫。',
    cover: pic('hc-ig-launch', '開幕貼文：切成兩段的木瓜和店名'),
    slides: [
      { ...pic('hc-ig-watermelon', '西瓜貼文：冬天也有'), title: '冬天也有', body: '「十二月還是有人一進門就問，有沒有西瓜汁。有。」' },
      { ...pic('hc-ig-pitaya', '火龍果貼文：舌頭會紅'), title: '舌頭會紅', body: '「等一下要拍證件照的人，建議改點香蕉牛奶。」' },
      { ...pic('hc-ig-orange', '柳橙貼文：一杯四顆'), title: '一杯四顆', body: '「點了才壓，所以要等一下。趕時間就先傳訊息，我們先壓好。」' },
      { ...pic('hc-ig-tomato', '番茄貼文：薑汁番茄'), title: '薑汁番茄', body: '這則直接公開沾醬的做法，讓人想存下來。' },
      { ...pic('hc-ig-guava-1', '芭樂輪播第一張'), title: '往右滑，一顆變兩份', body: '三張連著的輪播，芭樂跨過圖的邊界，滑過去就切開了。' },
    ],
    metrics: [], disclaimer: PEXELS, stack: [], details: [], links: [],
  },
  {
    id: 'space', title: '社區學習基地', org: '簡報', period: '提案簡報',
    pitch: '複合型教育空間的經營提案，十分鐘內要講完空間怎麼運作、怎麼留住會員。',
    cover: pic('space-12', '米白底的一頁總結，左邊是空間平面圖'),
    slides: [
      { ...pic('space-1', '深咖啡色封面'), title: '深咖啡開場', body: '封面只放名字和一句話，把顏色和字體的調子先定下來。' },
      { ...pic('space-3', '社群飛輪和一天的時間表'), title: '一天和一個飛輪', body: '左邊是概念，右邊是從早上九點到晚上九點真的會發生的事，兩邊對著看。' },
      { ...pic('space-5', '和咖啡廳的比較表'), title: '先回答「跟咖啡廳差在哪」', body: '聽的人最可能問的問題，用一張表講完。' },
      { ...pic('space-10', '全年行銷節奏甘特圖'), title: '一整年攤開看', body: '跟著考季和寒暑假排活動，色塊的長短就是檔期。' },
      { ...pic('space-11', '三階段指標表'), title: '怎麼知道有沒有做到', body: '三個階段各看哪些數字，收在同一頁。' },
    ],
    metrics: [], stack: [],
    details: [{ heading: '做法', body: ['深咖啡和米白貫穿十二頁。結尾用一張平面圖帶出整個計畫。'] }],
    links: [{ label: '看完整簡報', href: 'https://darrenk1201.github.io/portfolio/space/' }],
  },
  {
    id: 'menu', title: '對切冰果室', org: '菜單', period: '示範作品',
    pitch: '一家賣半顆水果的冰果室。一個人吃不完一顆木瓜，所以整顆 70，半顆 40。',
    cover: pic('hc-cover', '攤開的菜單封面，切開的木瓜壓在店名上'),
    slides: [
      { ...pic('hc-front', '菜單封面'), title: '封面切成兩段', body: '字和木瓜都從中間錯開，還沒打開就知道這家店在賣什麼。' },
      { ...pic('hc-inner', '菜單內頁，兩半木瓜在中間'), title: '打開菜單，等於切開水果', body: '摺線落在兩半木瓜中間。每一樣都有整份和半份的價錢，芒果冬天沒有，直接用筆劃掉。' },
    ],
    metrics: [], disclaimer: PEXELS, stack: [], details: [], links: [],
  },
  {
    id: 'poster', title: '不插電', org: '海報', period: '示範作品',
    pitch: '一場沒有音箱的原聲音樂會，要讓路過的人三秒內看懂「不插電」是什麼意思。',
    cover: pic('up-billboard', '街邊看板上的橘紅色海報，標題不插電'),
    slides: [
      { ...pic('up-poster', '直式主海報'), title: '沒有插上的插頭', body: '標題三個字自己畫。「插」裡面有一個插座，「電」的最後一筆拉成電線，插頭落在版面底部。' },
      { ...pic('up-landscape', '橫式版本'), title: '橫著也成立', body: '只用橘紅、米白、黑三色，換成橫式看板還是一眼認得出來。' },
    ],
    metrics: [], disclaimer: DEMO + '看板照片是情境模擬，底圖來自 Pexels。', stack: [], details: [], links: [],
  },
  {
    id: 'goods', title: '商品圖', org: '四種商品，四種賣法', period: '示範作品',
    pitch: '香水、毛衣、喇叭、抹茶，每張都要像該品牌自己會發的圖。',
    cover: pic('goods-1-perfume', '紅底粉紅大字和弦，字藏在白牡丹後面，旁邊一瓶香水'),
    slides: [
      { ...pic('goods-2-knit', '一個人正鑽進駝色毛衣'), title: '毛衣', body: '留白，讓人看見鑽進去的動作。' },
      { ...pic('goods-3-speaker', '冷藍色的喇叭特寫'), title: '喇叭', body: '調成冷藍色，只留一句話。' },
      { ...pic('goods-4-matcha', '窗光下的茶筅和抹茶粉'), title: '抹茶', body: '用窗光和直排字。' },
      { ...pic('goods-5-perfume-detail', '香水瓶特寫'), title: '香水細節', body: '同一瓶香水靠近看。品牌和價格皆為虛構。' },
    ],
    metrics: [], stack: [], details: [], links: [],
  },
  {
    id: 'chord', title: '和弦', org: '有聲短影音', period: '示範作品',
    pitch: '香味拍不出來，要讓人隔著螢幕也想像得到。建議開聲音看。',
    cover: pic('chord', '影片封面：粉紅大字和弦，前面是白牡丹和香水'),
    film: { src: '../chord.mp4', poster: '../img/chord.webp', caption: '前調是豎琴，中調是鐵琴，後調是鋼琴。三段疊在一起，就是這瓶香水。', sound: true },
    slides: [], metrics: [], stack: [], details: [], links: [],
  },
  {
    id: 'reel', title: '一個人吃不完一顆', org: '短影片', period: '示範作品',
    pitch: '對切冰果室的開幕短片，給 IG Reels。前三秒要讓人停下來。',
    cover: pic('hc-reel', '短片畫面：切開的木瓜和標題切一半'),
    film: { src: '../reel.mp4', poster: '../img/hc-reel.webp', caption: '十七秒。先看木瓜打開，再講價錢，最後留下店名和營業時間。' },
    slides: [], metrics: [], disclaimer: PEXELS, stack: [], details: [], links: [],
  },
  {
    id: 'again', title: '再一圈甜甜圈', org: '動態網站', period: '示範作品',
    pitch: '甜甜圈店要一個讓人想一直滑的官網，滑完就順手訂一盒。',
    cover: pic('again-1-hero', '黃底桃紅大字草莓，中間一顆甜甜圈'),
    film: { src: '../again.mp4', poster: '../img/again-1-hero.webp', caption: '十一秒的實際操作。換口味時甜甜圈會滾出去，新顏色從洞裡擴散開來。' },
    slides: [
      { ...pic('again-2-through', '鏡頭穿過甜甜圈的洞'), title: '穿過去', body: '往下捲，會穿過甜甜圈的洞。' },
      { ...pic('again-3-flavours', '六種口味的直條'), title: '一種口味一組撞色', body: '六色並排展開，一眼看完。' },
      { ...pic('again-5-box', '自己裝一盒的頁面'), title: '自己裝一盒', body: '六顆自己選，價格即時計算，再填好取貨時間。店家為虛構。' },
    ],
    metrics: [], stack: [], details: [], links: [],
  },
  {
    id: 'ones', title: '一節一節', org: '靜態網站', period: '示範作品',
    pitch: '小型皮拉提斯教室要把課程、價格、課表說清楚，讓第一次來的人敢預約。',
    cover: pic('ones-1-hero', '白底直排大字一節一節，旁邊是器械皮拉提斯的照片'),
    slides: [
      { ...pic('ones-2-spine', '脊椎圖和二十四堂課'), title: '二十四節，二十四堂', body: '用脊椎對應一期課程，結構一看就懂。' },
      { ...pic('ones-3-week', '每週課表'), title: '課表直接能點', body: '點一個時段，會直接帶進預約表。' },
      { ...pic('ones-4-room', '教室照片'), title: '不靠動畫', body: '留白、直排大字和一組冰藍色，讓照片自己說話。店家為虛構。' },
    ],
    metrics: [], stack: [], details: [], links: [],
  },
  {
    id: 'quazer', title: 'Quazer clothing', org: '網站', period: '自有品牌',
    pitch: '我自己的選物品牌，需要一個比賣場更有風格的入口。',
    cover: pic('quazer-1', '網站首頁，滿版街拍和標語美式復古日系街頭'),
    slides: [
      { ...pic('quazer-2', '商品列表'), title: '接著就是商品', body: '可以篩選，每一件都直接連到下單頁。' },
      { ...pic('quazer-m', '手機版首頁'), title: '手機版重新裁過', body: '直式的街拍，按鈕落在拇指按得到的地方。' },
    ],
    metrics: [], stack: [], details: [], links: [],
  },
  {
    id: 'funrun', title: '樂跑 Fun Run', org: 'App 和品牌', period: '自有產品',
    pitch: '一個人跑步太容易放棄。我做了一個跑步 App，已經在 App Store 上架，標誌、介面和手錶畫面都自己設計。',
    cover: pic('app-1', '三支手機並排：課表、首頁和獎牌櫃，背後是放大的樂跑標誌'),
    slides: [
      { ...pic('app-2', '黃底上的三個訓練畫面'), title: '打開就知道今天跑什麼', body: '黃色只留給下一步要按的地方，其他資訊退到深藍裡。' },
      { ...pic('app-3', '好友動態、小房間和獎牌櫃'), title: '讓人想再跑一次', body: '朋友的動態、慢慢佈置的小房間、一面一面拿到的獎牌。' },
      { ...pic('app-4', '三個手錶畫面'), title: '手錶上只留數字', body: '跑的時候只看一眼，所以時間、距離、配速都放到最大。' },
      { ...pic('app-5', '年度回顧畫面和 App 圖示'), title: '一筆往前的標誌', body: 'F 和 R 連成跑者往前的一筆，從 App 圖示一路用到年度回顧。' },
    ],
    metrics: [], disclaimer: '畫面裡的人名和數字是示範資料。', stack: [], details: [], links: [],
  },
]
