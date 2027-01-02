---
name: webapp-testing
description: 驗收前端改動、檢查手機排版及跨頁互動。
---

# webapp-testing

讀專案測試命令，先跑既有檢查。在 loopback 啟動本機站，每種寬度用新的 Playwright context。監聽 pageerror 與同站失敗，等待明確 DOM 狀態。測完成、取消及重新整理後的狀態。小日和依 tests/ui.cjs 執行。

## 驗收

失敗時保留 URL、寬度、斷言、截圖，關閉瀏覽器和伺服器。通過數與未測項分開。

[官方參考版本](https://github.com/anthropics/skills/tree/719bc4d770751e89b8937629f83a2f87bcdef070/skills/webapp-testing)
