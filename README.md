# 阿倫 Darren 作品集

網址：https://darrenk1201.github.io/portfolio/

| 路徑 | 內容 |
| --- | --- |
| `/` | 作品集首頁，12 件作品 |
| `/desk/` | 3D 工作桌（首頁「關於我」點進去的那張桌子） |
| `/again/` | 示範網站：再一圈甜甜圈（動態） |
| `/ones/` | 示範網站：一節一節（靜態） |
| `/space/` | 簡報：複合型教育空間經營提案（原本放在首頁） |
| `/teeth/`、`/tooth-3d/` | 簡報：牙齒大探險，和它用到的 3D 齒模 |

## 修改

- 作品的文字、圖片和順序：`works.js`。順序要和 `source/home/src/main.js` 的 `FIELD`（每件作品的大字和配色）一致。
- IG：填 `works.js` 最上面的 `IG` 和 `source/desk/src/content/site.ts` 的 `IG`（只填帳號，不用 @），沒填就不顯示連結。
- 自我介紹、服務項目、信箱：`index.html`。3D 工作桌裡的同一段文字在 `source/desk/src/content/`，兩邊要一起改。
- 首頁動態：改 `source/home/src/`，在 `source/home` 執行 `npm ci`、`npm run build`，會更新 `a.js`。
- 3D 工作桌：改 `source/desk/src/`，在 `source/desk` 執行 `npm ci`、`npm run check`，會更新 `desk/`。

GitHub Pages 直接提供這個 repo 的檔案，推上 `main` 就會公開。

素材和開源程式的來源見 [CREDITS.md](CREDITS.md)。
