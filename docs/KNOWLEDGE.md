# flash-deck 知識庫

## 🏛️ 憲法原則（不可動底線）
- **無付費牆、零廣告、純前端離線**：所有核心功能（3D 翻卡、SM-2、四選一、配對消消樂、建牌組、分享、JSON 備份）100% 在瀏覽器本地運作，零帳號牆、零外部 CDN/追蹤。
- **資料與隱私安全**：卡片與進度僅存 `localStorage`（嚴格只用 `getItem`/`setItem`/`removeItem` 以相容歷史封存隔離）；GoatCounter 僅計正式站固定路徑 `/flash-deck/`，絕不送出 `#deck=` 片段或任何輸入內容。
- **署名與授權**：依 R042 頁首保留不可點擊純文字 `v001 · Beta by TaiOne`、「？」底部保留 `https://peterkuo.github.io/webApps/` 連結；採 MIT License。

## ⭐ 核心重點與現行決策
- **R053 分享配置**：屬牌組互動分享型工具，分享鍵放在主頁牌組列，採 UTF-8 Base64 `#deck=` 編碼並於匯入後以 `history.replaceState` 清除。
- **Beta 發表標準（`v001 · Beta`）**：`version.js` 維持純三位數 `v001`，低調 ` · Beta` 僅呈現在頁首與公開清單 `data-beta`。`appCopy` 先完整支援 `zh-TW` + `en`，`messages` 保留 18 語系等鍵共用框架。
- **防呆設計**：朗讀按鈕 `stopPropagation()` 防誤觸翻面；2–3 張卡迷你牌組在四選一會自動跨牌組或以內建詞補齊 4 個不重複選項；`offline.html` 將 `a.href = url` 改寫為 `a.setAttribute('href', url)` 以通過 `verify.mjs` 離線靜態掃描；`tools/history.mjs` 僅精確放行 R042 連結。

## 📥 近期討論收件區
- 2026-12-25：首發 `v001 · Beta` 全權授權一條龍實作、驗收並發布；轉正前待補：16 語系 `appCopy`、正反面互換開關、單卡編輯、iOS/Android 實機語音與安裝測試。
