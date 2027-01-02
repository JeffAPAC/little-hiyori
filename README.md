# 小日和

免費的繁體中文親子指南。為學齡前兒童、嬰兒與多孩家庭設計，提供親子旅宿、共玩活動、情緒情境與發展觀察。

[網站首頁](https://kidlabtw.com/) · [週報目錄](https://kidlabtw.com/weekly.html) · [最新進度](HANDOFF.md)

## 給接手的人與 AI

先讀 [AGENTS.md](AGENTS.md)，再查 [HANDOFF.md](HANDOFF.md) 和遠端 main。經營方向見 [ROADMAP.md](ROADMAP.md)，選題、價格與社群判讀見 [EDITORIAL.md](EDITORIAL.md)，證據見 [SOURCES.md](SOURCES.md)，新稿從 [TEMPLATE.md](TEMPLATE.md) 開始。變動記在 [CHANGELOG.md](CHANGELOG.md)。

網頁與 Markdown 都在根目錄。首頁由 index.html、app.js、content.js、style.css 與 art.js（圖示和插畫）組成，視覺規則見 [DESIGN.md](DESIGN.md)。週報是獨立 HTML，可分享單期網址。weekly.html 保留歷期入口。每期從前一期複製版型，替換所有標題、日期、來源與內文，首頁入口在 app.js。維護文件不會自動變成文章。

## [全台親子飯店研究室](https://kidlabtw.com/hotels.html)

共 50 間，宜蘭 15、台北 8、新北 8、桃園 6、新竹縣市 6、苗栗 3、台中 4。查核方式、欄位與擴區流程見 [HOTELS.md](HOTELS.md)。可用 ?hotel=royal 分享單館，?need=baby 篩選嬰幼兒區。新增飯店只編輯 hotels-data.js，既有 content.js 的三筆飯店僅供舊版降級顯示。啟動後 app.js 按名稱整合成 62 則內容。七份靜態地區指南與主頁評分說明由 node generate-hotels.cjs 產生，再執行 node check.cjs。

## 維護內容

直接編輯 content.js 的 entries 陣列。每筆依序為分類、年齡或地點、標題、摘要、段落陣列與選填來源網址。段落使用 [小標題, 文字]。可複製同類範例，新增於陣列末尾。保留第一筆躲貓貓，首頁按鈕會使用它。標題需唯一，更名會影響舊收藏。

- 飯店資料核對官方設施頁，記錄年齡、雨備和待確認事項。核對日 2026-12-30。每季及寒暑假前重新確認。行程安排是編輯建議。
- 分齡觀察參考美國 CDC 9 個月、周歲與 5 歲發展指標及學齡教養資料，網址見 content.js。情境對話和遊戲為示例，非診斷或醫療建議。
- 不提交家庭個資、兒童照片、密鑰或追蹤碼。收藏僅使用 localStorage。picnic.png 為 AI 生成插圖。

## 執行與發佈

直接開啟 index.html，或在根目錄執行 python -m http.server 8000。無須安裝套件。以 node --check content.js 及 node --check app.js 檢查語法，再測試分齡、收藏、切換遊戲及外部連結。

GitHub Pages 由 main 經 Actions 發佈 _site。修改後確認 Pages 部署成功與手機版呈現。


## 2026-12-30｜家庭福利

[2026 育兒補助與 2027 政策地圖](https://kidlabtw.com/benefits.html)。靜態頁含中央月額試算、22 縣市分區索引及跨年政策。


## 住宿專題

[平假日價格與 CP 試算](https://kidlabtw.com/hotel-prices.html) · [家長經驗](https://kidlabtw.com/hotel-parents.html)。50 份單館頁以 hotel-{id}.html 分享，保留舊查詢入口。房價與社群資料在 hotel-research.json，修改後重新產生靜態頁。

## 2026-12-30｜周歲與入學前後

[分齡指南](https://kidlabtw.com/#guide) 可從 9 個月一路看至滿周歲，或從 5 歲切到 6 歲學前、小一。預覽其他階段不會改寫家庭設定。選單的「1 歲」從滿 12 個月開始，現有內容聚焦周歲。

## 2026-12-30 地方育兒福利

從首頁「育兒政策」查詢各地福利。選縣市、年齡可縮小結果，16 縣市增修 54 張福利卡及托育窗口，逐項來源見 SOURCES.md。

## 2026-12-30｜週末、地圖、查價與網站成效

[雙北活動](weekend.html) · [親子館地圖](family-map.html) · [用品價格](baby-prices.html)。編輯 discovery.json 後跑 `node generate-discovery.cjs`、`node check.cjs`。分享功能使用 share.js。Cloudflare Web Analytics 只在 Pages 發佈目錄加入，操作見 [成效與維護](OPERATIONS.md)。

## 2026-12-30｜雙北親子餐廳嚴選

[雙北親子餐廳嚴選](restaurants.html) 收錄 8 間附兒童遊戲空間的餐廳，依編輯推薦星等排序，列出各店玩法、推薦理由與限制。

## 2026-12-30｜出遊與育兒分類

[育兒日常](index.html#care) 整合分齡、健康、送托、查價及親子互動。[親子出遊](index.html#outings) 整合餐廳、活動、地圖與飯店。[補助與入學](index.html#services) 提供政策與學區工具。首頁保留家庭設定，右上角可開啟收藏。

## 2026-12-30｜展開式導覽

點育兒日常、親子出遊或補助與入學可直接展開子選單，選定功能才跳轉。

## 2026-12-30｜共用頁首

首頁、補助地圖、學區、出遊工具、旅宿詳情與報導共用頁首。點大分類在原處展開，點子項才前往內容。
