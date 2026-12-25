# 專案交接（flash-deck）

## 目標與使用情境
**FlashDeck（無付費牆極簡記憶閃卡盒）**：免註冊、零廣告、純前端離線運作的輕量閃卡工具，點開 1 秒即可開刷預載牌組（多益高頻 8 張、日旅短句 6 張），貼上多行文字 3 秒建新牌組，並提供 3D 翻卡（SM-2 三鍵排程）、四選一測驗、配對消消樂、只刷「加強／新卡」篩選、正反面互換刷題、管理 Modal 單卡行內編輯、就地復原重設進度、原生朗讀、免後端 URL Hash 分享與 JSON 備份／還原。目前為 **`v003 · Beta`** 版（因尚未完成 iOS/Android 實機測試，維持 `Beta` 標記不擅自轉正）。

## 使用者已確認的偏好、專案例外及原因
- 2026-12-25 使用者明確授權依最新 `webapp-kit` R2 規範（`d6540e5`）全面升級、打磨 UI/互動、封存舊版、自動 `git commit` & `git push`（GitHub Pages），保留既有 `Beta` 標記且不動公開目錄 `webApps`（由協調者統一批次同步）。
- **R053 分享按鈕歸類**：屬「帶參數／牌組互動分享型 App」，置於主頁牌組工具列（`#btnShareDeck`）；優先呼叫 `navigator.share`（使用者取消 `AbortError` 靜默），不支援時降級剪貼簿複製乾淨網址（不含 `?lang=` 或 `file://` 路徑）並顯示 1.8s 不擠動版面 Toast。
- **Beta 標記（`v003 · Beta`）**：維持頁首 `v003 · Beta by TaiOne` 與 `version.js` 純 `v003`，待 iPhone/iPad Safari 與 Android Chrome 實機驗收後再拍板轉正。
- **R042 單檔放行**：`tools/history.mjs` 與 `tools/verify.mjs` 僅白名單放行 `https://peterkuo.github.io/webApps/` 原生手動點擊連結，其餘外部 `href`/`src`、統計或網路呼叫均嚴格攔截。

## 檔案分工、資料保存、版本與快取機制
- `index.html`：主畫面結構（Open Graph `og:type`/`og:title`/`og:description`/`og:image`、頁首 `v003 · Beta by TaiOne`、三大刷題舞台、`.study-options` 列、建卡與管理 Modal、「？」說明 `<dialog>`、全域錯誤逃生出口 `#errorBanner`）。
- `style.css`：R2 共用 Design Tokens（`--bg`、`--surface`、`--ink`、`--accent`、`--line`、`--radius`、`--tap-min: 44px`）、WCAG AA 語意色與次要文字對比（全數 ≥ 5.2:1）、`@media (prefers-reduced-motion: reduce)`、`.flashcard:focus-visible`、`.flashcard.no-transition` 防閃現、`.card-face` 長文可捲動、無 `url()` 與 `@import`。
- `app.js`：核心邏輯、`schemaVersion: 1` 安全序列化與舊版無痛遷移／損毀 JSON 安全降級、全域 `error`/`unhandledrejection` 逃生出口（無 `location.reload`、相容離線單檔）、R053 `navigator.share`＋剪貼簿降級與 1.8s Toast、重設進度 8 秒原地「復原重設」、3D 翻卡防閃現背面答案、配對磚 `aria-pressed`、Modal 關閉歸還焦點、`?` 開說明與 `Esc` 關彈窗。嚴格僅用 `localStorage.getItem/setItem/removeItem`。
- `locales.js`：18 語系共用 `messages`＋18 語系完整 `appCopy`（**126 鍵等鍵**，含分享文案、錯誤逃生出口、復原重設與更新後的 `? / Esc / Ctrl/⌘+S` 快捷鍵說明）。
- `site.js` / `sw.js` / `download.js` / `versions.js` / `version.js`：雙快取手動更新、GoatCounter `/flash-deck/` 統計、`Ctrl/⌘+S` 下載固定單檔、歷史版本按需查詢（`version.js` = `v003`）。
- `history/`：已封存 `v001.html` 與 **`v002.html`**（`1d8f33b5fa279ed654a026752b33f264d8de88df`）及 `history/index.json`。
- `.github/workflows/verify.yml` & `tools/smoke.mjs`：CI 自動跑 `node --test tools/verify.mjs`、Playwright 桌機＋手機煙霧測試與部署後 Pages 健康檢查。

## 單檔離線版產生與驗收、授權和素材來源
- `node tools/prepare-preview.mjs` 呼叫 `tools/offline.mjs` 產生完全自給自足的 `offline.html`（含完整 `LICENSE`，不含統計、`sw.js`、`download.js`、`versions.js`）。
- 授權明細見 [RIGHTS.md](RIGHTS.md)；MIT License 署名 `TaiOne`。

## 本次更新的通用偏好與範本同步狀態
- 查核日期：2026-12-25。對齊 `webapp-kit` `d6540e5` 規範：
  - `docs/KNOWLEDGE.md` 升級四層黃金結構（< 150 行）。
  - 防禦性前端（`schemaVersion: 1`、`try/catch`、損毀 JSON 降級、全域錯誤逃生出口、Zero CDN Drift）。
  - 系列一致性（Design Tokens、≥44px 觸控、`prefers-reduced-motion`、WCAG AA ≥ 5.2:1、1.8s Toast、`?`/`Esc`/`Ctrl/⌘+S`、Open Graph、R053 `navigator.share`）。
  - GitHub Actions CI（`.github/workflows/verify.yml` + `tools/smoke.mjs`）。
- `audit.mjs changes` 與 `dispatch.mjs inbox` 顯示 `App not enrolled`。

## 共用 webApps.html 與 GitHub 公開 webApps 目錄各自的登記及驗收狀態
- **本輪依授權未修改 `webApps` 公開清單**（由協調者統一批次同步至 `v003`）。

## 本機預覽、測試、建置及發布指令
```sh
node tools/icons.mjs
node tools/prepare-preview.mjs
node --test tools/verify.mjs
node tools/smoke.mjs
node tools/preview.mjs
```

## GitHub 儲存庫、分支、Pages 來源、正式網址
- GitHub Repo：`https://github.com/peterkuo/flash-deck`（Public）
- 分支 / Pages 來源：`main` 根目錄
- 正式網址：`https://peterkuo.github.io/flash-deck/`

## 如何查核線上版本與本機待發布內容
- 比較 `git rev-parse HEAD` 與 `git ls-remote origin refs/heads/main`。
- 核對 `https://peterkuo.github.io/flash-deck/version.js` 為 `const RELEASE = 'v003';` 且 `history/index.json` 含 `v002` 與 `v001`。

## 統計、搜尋驗證及索引狀態
- GoatCounter：`https://taione.goatcounter.com/count`，固定路徑 `/flash-deck/`，僅正式站線上瀏覽觸發一次。

## 已測項目與結果、實機待測項目
- `node --test tools/verify.mjs`：**19/19 PASS**（含 R2 基準測試、18 語系 126 鍵等鍵、離線單檔一致性、歷史封存 `v001`/`v002` 隔離檢查、快取與 GoatCounter 隱私隔離）。
- 無頭 Edge（CDP）完整煙霧測試：**全部 PASS**（0 `console.error`、0 `pageerror`、0 HTTP≥400、0 重複 `id`）：
  - 桌機 `1280×800`（`zh-TW`/`en`）`1265/1280` 無溢位；手機 `390×844`（`zh-TW`/`en`/`ar` RTL）`390/390` 無溢位；主操作與 R053 分享鍵可見且高 ≥ 44px。
  - WCAG AA 對比實測：`author-tag 6.17:1`、`beta-tag 6.07:1`、`again 5.72:1`、`good 5.92:1`、`easy 5.21:1`、`muted-subtle 5.71:1`、`active-chip-text 6.29:1`。
  - 互動與邊界：3D 翻卡＋SM-2 評分＋`schemaVersion: 1`、重整還原、損毀 JSON 降級、舊版 v0 無痛遷移、全域錯誤逃生出口自救、正反互換防爆雷、重設進度原地復原、四選一、配對 `aria-pressed`、`?` / `Esc` 快捷鍵、R053（剪貼簿 1.8s Toast 淡出、`AbortError` 靜默、`navigator.share` 成功）、`offline.html` `file://` 開啟為 `v003` 且分享連結指向正式網址不洩漏本機路徑。
- **待實機測試項目**：iPhone/iPad Safari 3D 翻卡背面閃爍與 Web Speech 發音、iOS 加入主畫面與手動更新流程、Android Chrome 安裝與原生分享面板。

## 已知限制與下一步
- **待協調者同步公開目錄**：將 `webApps` 中 `flash-deck` 列同步為 `v003`（維持 `Beta`）。
- **轉正條件**：完成 iOS/Android 實機測試後，移除頁首 ` · Beta` 與公開清單 `data-beta` 並升版發布。
