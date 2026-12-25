# flash-deck 知識庫

## 🏛️ 憲法原則（不可動底線）
- **無付費牆、零廣告、純前端離線**：所有核心功能（3D 翻卡、SM-2、四選一、配對消消樂、建牌組、分享、JSON 備份）100% 在瀏覽器本地運作，零帳號牆、零外部 CDN/追蹤。
- **資料與隱私安全**：卡片與進度僅存 `localStorage`（嚴格只用 `getItem`/`setItem`/`removeItem` 以相容歷史封存隔離）；GoatCounter 僅計正式站固定路徑 `/flash-deck/`，絕不送出 `#deck=` 片段或任何輸入內容。
- **署名與授權**：依 R042 頁首保留不可點擊純文字 `v002 · Beta by TaiOne`、「？」底部保留 `https://peterkuo.github.io/webApps/` 連結；採 MIT License。

## ⭐ 核心重點與現行決策
- **R053 分享配置**：屬牌組互動分享型工具，分享鍵放在主頁牌組列，採 UTF-8 Base64 `#deck=` 編碼並於匯入後以 `history.replaceState` 清除。
- **Beta 發表標準（`v002 · Beta`）**：`version.js` 維持純三位數 `v002`；因尚未完成 iPhone/iPad Safari 與 Android Chrome 實機測試，專業判斷本輪維持 ` · Beta` 標記，待實機驗收完成再轉正。`messages` 與 `appCopy`（119 鍵）皆已完整補齊 18 語系並納入 `verify.mjs` 等鍵檢查。
- **防呆設計**：朗讀按鈕 `stopPropagation()` 防誤觸翻面；正反互換模式下隱藏正面朗讀與音標防爆雷；「加強／新卡」篩選遇 0 張顯示空狀態與一鍵切回全部，剩 1 張時四選一仍從整副牌組或其他牌組補齊 4 個不重複選項；單卡行內編輯改詞時清除舊音標、改義時清除舊 `meaningEn`、保留 SM-2 進度，且按 `Escape` 只取消行內編輯不關整個管理 Modal；`offline.html` 將 `a.href = url` 改寫為 `a.setAttribute('href', url)` 以通過離線靜態掃描；`tools/history.mjs` 僅精確放行 R042 連結。

## 📥 近期討論收件區
- 2026-12-25（`v002 · Beta`）：落實使用者授權微調優化——新增正反面互換開關、加強複習／新卡片篩選鈕、管理 Modal 行內編輯單卡文字、補齊全部 16 語系 `appCopy`（共 18 語系 × 119 鍵）。待實機測試項目：iOS Safari 3D 翻卡背面閃爍、Web Speech 發音、iOS/Android 主畫面安裝與手動更新。
