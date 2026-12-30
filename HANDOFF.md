# 接手摘要｜2026-12-30

## 正式網域 kidlabtw.com（2026-12-30）

- 正式網址 https://kidlabtw.com/ ，DNS 在 Cloudflare（4 筆 A 指向 GitHub Pages、灰色雲；www CNAME 到 jeffapac.github.io），GitHub Actions 從 main 建置並發佈 _site（.github/workflows/indexnow.yml），根目錄 CNAME 檔由 Pages 設定頁產生，勿刪。
- 出新一期週報時，除了 app.js 的 `issues` 和 weekly.html，也要在 sitemap.xml、feed.xml、llms.txt 各加一筆，並在新頁 `<head>` 放 canonical、og 標籤與 Article JSON-LD（照第 001 期）。
- IndexNow 金鑰檔是根目錄的 166a1b896da9e0739d87d55574f37526.txt，只給 kidlabtw.com 用，勿刪、勿換到其他網站。
- 這個網站和 wakebriefing.com 是兩個不同的網站，Search Console、Bing、IndexNow 設定各自獨立。

- GitHub 帳號驗證、DNS 檢查及強制 HTTPS 已完成。首頁的 Google 驗證標記須保留。

## 已完成

- 免費首頁 62 則卡片（12 則育兒內容、50 間飯店），九個 hash 頁面。第一筆是首頁固定遊戲，收藏以標題為鍵。改標題前先處理舊收藏。
- [第 001 期](weekly-2026-12-30.html) 已加入首頁與 [目錄](weekly.html)。主題為兩寶共讀、三本繪本、飯店券價差與送托分工。資料查核見 [SOURCES](SOURCES.md)。
- 台北時間每週一 07:00 的聊天任務自 2027-01-04 起整理草稿。它獨立於 GitHub，其他 AI 不必重建。沒有自動提交、群組發文或發信。接手時先確認最新已刊期數與是否有私人待審稿。

- [親子飯店研究室](hotels.html) 已建，官網查核和已知限制見 [HOTELS.md](HOTELS.md)。原首頁與首期週報已串接。沒有直接聯絡飯店或查即時空房。

## 設計系統 v2（2026-12-30，已整合）

- 分支 design/claude-ui-v2。視覺規則見 [DESIGN.md](DESIGN.md)，截圖在 docs/screenshots/。
- 首頁週報卡片的資料在 app.js 開頭的 `issues` 陣列。出新一期時在最前面加一筆（no、date、href、title、summary），weekly.html 目錄照舊。
- index.html 與 hotels.html 都要先載入 art.js（圖示與地區插畫），check.cjs 已同步載入。
- 改 CSS 或 JS 記得遞增 HTML 裡的版本參數，目前 style.css?v=006、hotels.css?v=11、hotels.js?v=8、app.js?v=006、art.js?v=2、hotels-data.js?v=3。
- 版面驗收：375、390、430、768、1440 寬。可用 tools/viewports.html 預覽並看有無橫向溢出。

### 給資料維護者的需求

1. **一人帶兩寶**：hotels-data.js 沒有欄位，新竹國賓沙坑標示限一對一，其他顯示待詢。建議新增 `solo`（例如 'yes' / 'no' / ''）與對應來源，查到才改顯示。
2. **遊戲區位置**：目前只有 `outside` 旗標。沒有旗標不代表確認在館內，所以前台不顯示「館內」。若要顯示，請新增明確欄位，例如 `indoor: true` 與來源。
3. **雨天半日**：`half` 是編輯判斷，前台標「編輯建議」。若有官網明列的室內遊戲時段，建議另開欄位區分。
4. **額外費用**：`fee` 是文字。若想讓試算器預填，可改成 `fees: [[項目, 金額, 來源網址]]`，前台目前不預填任何價格。
5. **飯店照片**：前台用地區示意插畫。要放實景照，請附 `photo: {src, credit, license, url, date}`，且需確認有使用授權。沒有授權就維持插畫。
6. **內容穩定 ID**：content.js 多數項目沒有 id，收藏以標題為鍵。改標題前要處理舊收藏，或先補 id。
7. **週報清單**：`issues` 目前寫在 app.js。若希望內容 AI 直接維護，可搬到 content.js，前台改讀該陣列即可。

## 研究室第二階段

共 50 間，宜蘭 15、台北 8、新北 8、桃園 6、新竹縣市 6、苗栗 3、台中 4。原 22 間複查後，21 間列為雨天半日候選，2 間有明列嬰兒專區。詳見 HOTELS.md。優先查蘭陽烏石港中班替代玩法、新竹安捷專案年份、大板根可延用的區域。留意七個靜態指南需重建，首頁、研究室和指南共用資料。不要把預算分寫進館別。

## 接下來

1. 第 002 期優先調查「一位大人帶兩寶，下雨能在飯店待半天嗎？」利用現有 50 館資料，優先追蹤煙波清場時段差異、嬰兒區能否帶大寶，以及老爺和野柳退房後使用方式。只有官網無法確定的欄位標為待詢，不自行聯繫。
2. 補查 BabyHome、Threads 和媽咪拜原文。沒有日期不寫成當週熱門。每期更新價格，不用舊成交數推單週銷量。
3. 技術待辦為替收藏加穩定 ID、分享單張卡片、建立匿名回饋方案。現無流量分析及聯盟追蹤。尚無真實使用成效，先做小規模訪談。

## 可直接交給下一位 AI

> 請讀 https://github.com/JeffAPAC/little-hiyori 的 AGENTS.md、HANDOFF.md、EDITORIAL.md 和最新一期，核對 main 與正式網站。按 TEMPLATE.md 準備下一期繁中草稿，附來源、日期、待確認問題、今晚可做的一件事。先回報新發現與差異，未授權不直接發佈。


## 2026-12-30｜家庭福利

[2026 育兒補助與 2027 政策地圖](https://kidlabtw.com/benefits.html)。下次先複核嘉義縣、各地跨年新額度及衛福部成長津貼申領公告。每月與法規異動時重查出生適用日、受理條件、預算與撥款；更新 benefits.html、來源日期和 sitemap。測試各縣市、實付上限、第二及第三名、園費減免。


## 住宿第三階段 2026-12-30

從 22 間雨天候選逐館複核。享沐動線尚待確認，川湯春天卡茲頁僅查到官網索引，遊戲床暫不計分。50 間獨立頁、7 地區及 2 專題均由 node generate-hotels.cjs 產生。詳見 HOTELS.md 和 SOURCES.md。維護時先看最新 main，政策地圖與飯店共用入口及 sitemap。

本次 26 組價格快照，含 12 組舊價、限定或持券紀錄，未核即時庫存。下一次先複查清新 12/31 銷售截止，以及其他原候選的價格缺口。社群共有 10 篇可核原文，含未核刊日的 Dcard。Threads 公開搜尋無可核原文，新分頁逾時，改用現有分頁查詢顯示查無結果，未納入。請勿把舊文當本週口碑。


## 2026-12-30｜政策分齡與地區篩選

首頁導覽與手機底列提供政策入口。benefits.html 的 city 與 age 共用查詢參數，舊 #city0 等連結仍支援。新增地方項目須標 data-city，出生項目標 data-birth，分期與營養補助另核年齡。每次發版測跨區切換、收折、清除及舊連結。


## 2026-12-30｜家庭設定與日常工具

首頁載入 family.js、daily.js 與 daily.css。所在地和最多兩組分齡使用本機 hiyori-family-v1，無生日，須手動更新。縣市順序與分齡轉換依 benefits.html，下次調整需同步修改和驗證。政策頁和飯店頁可各自覆寫。週末頁時區為台北，人工場次需每週更新。文化部 API 僅補充資料，跨域不可用時保留人工場次。地圖為外部連結，非全台場館名錄。健康預約僅產生本機全天 ICS。比價使用手動輸入，不代表市場行情。後續補齊場館、分齡遊戲、托育資料與評價。

## 2026-12-30｜周歲與入學前後

content.js 的 stageGuides 同步供 app.js、daily.js 使用。#m10、#m11、#m12、#pre6、#school6 對應 family.js 的 11、12、13、18、19。保留原政策索引及本機收藏鍵。首頁、週報 001、健康與分齡指南都有入口。改稿後執行 node check.cjs，檢查兩寶混選、收藏、換玩法與手機導覽。新增年齡時同步調整 ageNav、guide、accepts、版本和測試。

## 2026-12-30 地方育兒福利

benefits.html 內有 16 個 data-place 托育窗口和 54 張 benefit 卡。跨年優先複核彰化童萌卡、屏東補申請、花蓮年度方案及嘉義縣市期限。臺東私托費用兩頁不一致，暫不採計。首頁已移除舊版導流區。
