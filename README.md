# MindLitera 公開版 — 原始檔

由單一檔案版（24MB，圖片錄音全部內嵌）拆出嚟，方便任何人改。五個園區各有一個英文名檔案，改邊區開邊個檔。

## 檔案地圖

- `index.html` — 入口頁，只負責載入下面各檔（載入次序唔好調亂，`app.js` 要最後）
- `style.css` — 全部排版、顏色、字體
- `lighthouse.js` — 海灣燈塔（精神健康素養）：分支劇場題目、海灣燈塔目錄頁
- `grassland.js` — 心靈草原（心理彈性八站）：八課內容、分支劇場、心靈草原頁面
- `garden.js` — 靜觀花園：靜觀家長八課、教養工具卡、靜觀錄音清單、芽芽故事同人物、靜觀頁面
- `workshop.js` — 工具工坊：工具卡、情緒日記、停頓橋呼吸、身體放鬆、五感接地、求助熱線、心情自我檢視
- `plaza.js` — 公告廣場：最新消息頁面
- `app.js` — 核心共用碼：首頁樂園地圖、入園免責聲明、故事圖引擎（各園區故事圖文字）、遊戲引擎、狀態、底部導航、按鈕事件
- `assets/` — 圖片（.webp）同靜觀錄音（asset-001 至 003 .m4a）

## 點改

- 改某園區內容：開該園區檔案，搜尋想改的中文，直接改。
- 改故事圖文字：故事圖引擎共用，文字在 `app.js` 的 `SCENE_STORIES`（各園區故事）同 `LESSON_IMAGE`（八站同靜觀家長故事）。
- 改顏色／排版：開 `style.css`，最頂 `:root` 是全站顏色。
- 換圖／錄音：用新檔取代 `assets/` 入面同名檔案即可，不用改程式。

## 本機預覽

在這資料夾執行：

```
python3 -m http.server 8000
```

然後開 http://localhost:8000

（直接雙擊 index.html 部分瀏覽器可能不載入 JS 檔，請用上面方法或部署後看。）

## 部署 GitHub Pages

將這資料夾全部檔案（index.html、style.css、六個 .js 檔、assets/）上載到 repo 根目錄，GitHub Pages 會自動用 index.html 做首頁。

注意：舊的單一檔案版 `mindlitera-gong-kai-ban.html` 可以保留或刪除，不影響 index.html。
