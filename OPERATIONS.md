# 小日和營運手冊

## 看哪些頁面有讀者

1. 在 [Cloudflare](https://dash.cloudflare.com/) 開啟 Web Analytics，選 kidlabtw.com。看最近 7 天的 Visits、Page views、Paths、Referrers，排除機器人。初期測試流量也可能算在內。瀏覽次數不可當獨立人數。
2. 在 [Google Search Console](https://search.google.com/search-console/performance/search-analytics?resource_id=https%3A%2F%2Fkidlabtw.com%2F) 選搜尋結果。比較最近 28 天和前 28 天，按頁面、查詢分列曝光、點擊、CTR、平均排名。未有完整期間就不判斷升降。網站地圖提交成功不保證已收錄。
3. 分開查看 /weekend.html、/family-map.html、/baby-prices.html。高曝光低點擊先調整標題。低曝光先查網址檢查及收錄。每週只改一項，記錄變更日期。報表不放公開庫。
4. 手動模式只在 Pages 建置的 _site 注入一次。網站代碼是公開識別碼，無管理權。未上傳個人設定或設自訂點擊追蹤。此版本不能判斷 LINE 是否送達、收藏率、hash 單卡使用量或個人留存。地圖按鈕只傳場館地址至 Google。

## 維護順序

- 每週四查下一週末與月底空窗。編輯 discovery.json，單場 start 為 YYYY-MM-DD，跨日展覽另填 end。所有時間採台灣時間。展覽要逐次核對特殊休館。若無確認費用，略過 free。原 ID 保留，供舊分享連結標為已結束。
- 每月複查電話、地址、公告、預約規則。只在查核整批資料後更新 checked。不可從公共托育中心名稱推定有親子館。
- 每週重開 goods 各 url，核對品號、包裝、是否售完。執行 `node record-price.cjs 品號 YYYY-MM-DD 整數元 available`，售完改用 sold。只可新增較新查核日。相同價格也要記。新通路或容量要用新 ID，價格非自動擷取。
- `node generate-discovery.cjs` 產生三頁，`node check.cjs` 核對，改 JS/CSS 時在生成器及引用頁一併更新版本。手動測試手機、卡片連結、空狀態、跨週日及地圖。發布後查 GitHub Actions。

## 2026-12-30｜雙北親子餐廳嚴選

每季重查 restaurants.html 各館來源、電話、遊戲區與計費。維持分享 ID，確認網站地圖、首頁版本、行動版錨點及電話。

## 2026-12-30｜出遊與育兒分類

發布前跑 `node check.cjs`。確認 10 個目錄錨點與 JSON-LD 一致，抽測電話、單店分享、手機回清單，並測試三個分類及舊 #guide。

## 2026-12-30｜展開式導覽

檢查三組選單切換、外點與 Esc 收合、子項連結，以及從 #care、#outings、#services 進入時的預設展開。

手機捲動後驗證導覽仍在上方，展開不改變原有頁面位置。

## 2026-12-30｜共用頁首

執行 node generate-hotels.cjs、node generate-discovery.cjs 與 node check.cjs。上線後從補助頁開啟出遊選單並進入飯店與餐廳，再由育兒日常回分齡工具。
