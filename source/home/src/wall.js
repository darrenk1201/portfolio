// 首屏：DARREN 六個字母加一個句點，每塊是一件作品的門。
/* global WORKS, cover, $ */
export function buildWall(){
/* 字母：100×110 的格子，用直條、半圓、四分之一圓拼出來，中間留細縫 */
const R='#e2432b',C='#f6f1cf',S='#6fa582',T='#0f7f6c',Y='#d9e021',B='#0b6aa8',O='#f0922b',K='#000';
const r=(x,y,w,h,f)=>`<rect x="${x}" y="${y}" width="${w}" height="${h}" fill="${f}"/>`,c=(x,y,q,f)=>`<circle cx="${x}" cy="${y}" r="${q}" fill="${f}"/>`,p=(d,f)=>`<path d="${d}" fill="${f}"/>`,l=(d,s,w)=>`<path d="${d}" fill="none" stroke="${s}" stroke-width="${w}"/>`;
const half=(q,f)=>p(`M42 ${55-q}A${q} ${q} 0 0 1 42 ${55+q}Z`,f);
const G=[
 // D：同心半圓
 [K,C,r(5,2,14,106,C)+r(21,2,19,106,C)+half(53,C)+half(41,K)+half(39,C)+half(27,K)+half(25,R)],
 // A：拱門和一對紅圓
 [K,S,p('M4 108V48A46 46 0 0 1 50 2V20A28 28 0 0 0 22 48V108Z',S)+p('M96 108V48A46 46 0 0 0 52 2V20A28 28 0 0 1 78 48V108Z',S)+r(24,70,52,14,S)+l('M13 108V48A37 37 0 0 1 50 11M87 108V48A37 37 0 0 0 52 11',K,1.6)+c(37,52,12.5,R)+c(63,52,12.5,R)+r(24,86,52,2,S)+r(24,90,52,2,S)],
 // R：方頭，腿是平行的彎線
 [R,K,r(5,2,26,106,K)+p('M33 2H64A31 31 0 0 1 64 64H33Z',K)+c(62,33,13,R)+c(62,33,6,K)+[0,1,2,3,4].map(i=>l(`M33 ${70+i*8}H${54-i*1}A${36-i*8} ${38-i*8} 0 0 1 ${90-i*8} 108`,K,5.6)).join('')],
 // R：橫條堆疊
 [K,Y,p('M5 2H70A25 25 0 0 1 95 27H5Z',Y)+r(5,29,28,18,Y)+r(67,29,28,18,Y)+c(50,38,9,Y)+p('M5 49H95A25 14 0 0 1 70 63H5Z',Y)+r(5,65,28,43,Y)+p('M35 65H62L95 108H64L35 72Z',Y)],
 // E：三道橫條收在漸層圓點
 [K,B,r(5,2,30,106,B)+[2,41,80].map((y,i)=>r(37,y,30,8,B)+r(37,y+10,30,8,B)+r(37,y+20,30,8,B)+c(82,y+14,13.5,[Y,O,R][i])).join('')],
 // N：兩根柱子和一道 S 彎
 [S,K,r(4,2,20,106,K)+r(76,2,20,106,K)+l('M26 11H34C62 11 38 99 66 99H74',C,17)+l('M26 11H34C62 11 38 99 66 99H74',S,1.6)+c(61,20,10,R)+c(39,90,10,R)],
 // 句點：紅方塊，小方格跟著滑鼠
 [K,C,r(4,2,92,92,R)+`<rect id="pip" x="43" y="41" width="14" height="14" fill="${C}" stroke="#000" stroke-width="1.5"/>`+r(4,97,28,11,C)+r(36,97,28,11,C)+r(68,97,28,11,C)]];
const PICK=[0,1,2,3,4,5,6]; // 七個字塊各開 works.js 的第幾件
const M=['#ffe04d','#cfe7dd','#ece4d4','#cfe7dd','#f04c26','#8f1228','#a3132f'],FIT=[1,0,1,0,0,0,0];
const alt=w=>w.tile?`<img src="img/${w.tile}.webp" alt="">`:cover(w,true);
$('.wall').innerHTML=G.map(([k,lb,g],n)=>{const w=WORKS[PICK[n]];return `<button class="t" data-i="${PICK[n]}" aria-label="${w.type}：${w.title}" style="--k:${k};--m:${M[n]};--l:${k===K?C:K}"><span class="g"><svg viewBox="0 0 100 110" aria-hidden="true">${g}</svg></span><span class="w${FIT[n]?' fit':''}">${alt(w)}</span><b>${w.type}</b></button>`}).join('')
 +`<div class="me"><p><strong>阿倫<br>Darren</strong>做簡報、IG 貼文、菜單、海報和短影片。</p><p><a href="#works">作品</a>　<a href="#about">關於我</a>　<a href="#contact">聯絡</a></p></div>`;
document.querySelectorAll('.t svg').forEach((s,i)=>[...s.children].forEach((e,n)=>{e.style.setProperty('--n',n);if(e.tagName==='circle')e.classList.add('dot')}));
}
