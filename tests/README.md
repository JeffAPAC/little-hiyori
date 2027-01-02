# 網站驗收

從專案根目錄執行，使用 Node 22 以上與 Chromium。

```sh
node check.cjs
npm install --prefix tests --no-save --no-package-lock playwright@1.63.0
npx --prefix tests playwright install chromium
node tests/ui.cjs
```

每個寬度有獨立瀏覽器環境。路由只載入本機靜態檔，外站僅查首頁連結格式，未檢查遠端服務。以 390、1440、320、768 CSS 像素測試，失敗時保留畫面。測試住宿費為 4000 × 2 + 500 + 300 + 200 − 100 = 8900 元。

改版前把 test-results 移到專案外保存，再用相同環境執行。核對首頁、飯店頁前後圖、文字換行、按鈕遮擋與三張摘要卡。滑動篩選列可橫捲，整頁不可橫捲。正式上線另查實機、外連與部署。PR 測試不需要金鑰。
