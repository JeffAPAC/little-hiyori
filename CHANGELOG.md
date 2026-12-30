# 版本紀錄

## 2026-12-30｜親子住宿第三階段

複查原 22 間，保留 21 間雨天半日。新增 50 份單館指南、26 組平假日價格快照、雙報價試算、10 篇家長公開原文摘要。保留政策地圖與舊分享連結。Threads 未取得可核原文。

## 2026-12-30｜研究室第二階段

共 50 間，宜蘭 15、台北 8、新北 8、桃園 6、新竹縣市 6、苗栗 3、台中 4。新增 34 份官方來源筆記，修訂新竹豐邑喜來登清場提醒。新增八項編輯評估、預算試算、七份地區頁與結構化資料、網站地圖、資料一致性測試。

## 2026-12-30｜搜尋驗證

新增正式站 Google 驗證標記、首頁麵包屑及統一繁中語系。

## 2026-12-30｜接上正式網域 kidlabtw.com 與搜尋設定（分支 seo/kidlabtw-domain）

- 四個頁面加 canonical、og:url、og:image（新的 og-cover.jpg，1200×630，約 140 KB）、twitter:card、meta robots（max-image-preview:large）與 RSS 連結，正式網址一律用 https://kidlabtw.com/。
- JSON-LD：首頁 WebSite + Organization；研究室與週報目錄 CollectionPage；第 001 期 Article；各頁 BreadcrumbList。
- 新增 robots.txt（全部允許並列出 sitemap）、sitemap.xml、feed.xml（週報 RSS）、llms.txt、自訂 404.html（noindex，連結用根目錄路徑）。
- IndexNow：根目錄放 kidlabtw.com 專用金鑰檔，.github/workflows/indexnow.yml 在每次 Pages 發佈後把 sitemap 網址送出；沒有 CNAME 時自動跳過。
- 舊網址 jeffapac.github.io/little-hiyori/ 在 GitHub Pages 設好自訂網域後會自動轉到新網域。

## 2026-12-30｜設計系統 v2（分支 design/claude-ui-v2）

整站視覺與手機體驗改版，未改動 content.js、hotels-data.js、SOURCES.md、EDITORIAL.md 的資料內容。

- 新設計系統：米白紙感、深綠主色、暖黃點綴，規則寫在 [DESIGN.md](DESIGN.md)。
- 首頁依序為 Hero、依年齡看、今日親子互動、親子飯店研究室、小日和週報、情緒、成長提醒、我的收藏、頁尾。手機加底部分頁列。
- 研究室：飯店卡顯示嬰幼兒專區、雨天半日、入房前、退房後四格狀態，以及 9 個月和 5 歲適合度與官網查核日。詳情加「一人帶兩寶：待詢」，只有資料標示另棟時才顯示遊戲區位置。比較表手機可左右滑動、標題欄固定；比較列只在選了飯店時出現；空搜尋有清除篩選。
- 新增 art.js（自繪圖示與地區示意插畫，非飯店照片）、favicon.svg、Hero 圖的 webp 與 jpg 壓縮版。
- 週報兩頁換上新頁首頁尾，文章內容未改。
- check.cjs 改為同時載入 art.js。新增 tools/viewports.html 檢查固定寬度與橫向溢出。
- 網址、hash 路由、?hotel=、?need=、?area=、收藏鍵 hiyori-v1 與比較鍵 hiyori-compare 都沿用。

## 2026-12-30｜親子飯店研究室

新增 16 館、地區和需求篩選、單館連結、三館對照與自填住宿試算。首頁收藏沿用原鍵，原有三館由新資料覆蓋。新增旅宿測試及官方來源清單，首期週報指向研究室。

## 2026-12-30｜週報 001

新增首期共讀與選品專題、歷期目錄、首頁入口、協作約定、來源帳本、90 天計畫和基本檢查。保留既有卡片與收藏格式。

## 2026-12-30｜初版

靜態網頁，15 則親子內容與本機收藏。基準版本 3b06154。


## 2026-12-30｜家庭福利

加入 [2026 育兒補助與 2027 政策地圖](https://kidlabtw.com/benefits.html)、首頁入口與搜尋索引。試算不合併地方加碼或未確認方案。


## 2026-12-30｜政策分齡與地區篩選

新增獨立政策入口、縣市與年齡聯動、過往生育補助提醒、地方送托、報稅及兒童預防保健資訊。
