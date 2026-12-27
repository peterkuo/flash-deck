# 專案交接（flash-deck）

## 目標與使用情境
**FlashDeck（無付費牆極簡記憶閃卡盒）**：免註冊、零廣告、純前端離線運作的輕量閃卡工具，點開 1 秒即可開刷預載牌組（多益高頻 8 張、日旅短句 6 張），貼上多行文字 3 秒建新牌組，並提供 3D 翻卡（SM-2 真實 `dueAt` 到期排程）、四選一測驗（答錯回寫 `again`）、配對消消樂、只刷「加強／新卡／已到期」篩選、正反面互換刷題、管理 Modal 即時儲存與單卡行內編輯、兩段式刪除確認、就地復原重設進度、原生朗讀、免後端 URL Hash 分享（含重複匯入去重）與說明視窗內建備份／還原。目前為 **`v005 · Beta`** 版（`v005` 將分享複製降級的原生 `window.prompt()` 改為內嵌 `#copyShareDialog`；因尚未完成 iOS/Android 實機測試，維持 `Beta` 標記不擅自轉正）。

## 使用者已確認的偏好、專案例外及原因
- 2026-12-25 使用者明確授權依最新 `webapp-kit` R2 規範（`d6540e5`）全面升級、打磨 UI/互動、封存舊版、自動 `git commit` & `git push`（GitHub Pages），保留既有 `Beta` 標記且不動公開目錄 `webApps`（由協調者統一批次同步）。
- **R053 分享按鈕歸類**：屬「帶參數／牌組互動分享型 App」，置於主頁牌組工具列（`#btnShareDeck`）；優先呼叫 `navigator.share`（使用者取消 `AbortError` 靜默），不支援時降級剪貼簿複製乾淨網址（不含 `?lang=` 或 `file://` 路徑）並顯示 1.8s 不擠動版面 Toast。
- **Beta 標記（`v004 · Beta`）**：維持頁首 `v004 · Beta by TaiOne` 與 `version.js` 純 `v004`，待 iPhone/iPad Safari 與 Android Chrome 實機驗收後再拍板轉正。
- **R042 單檔放行**：`tools/history.mjs` 與 `tools/verify.mjs` 僅白名單放行 `https://peterkuo.github.io/webApps/` 原生手動點擊連結，其餘外部 `href`/`src`、統計或網路呼叫均嚴格攔截。

## 檔案分工、資料保存、版本與快取機制
- `index.html`：主畫面結構（Open Graph `og:type`/`og:title`/`og:description`/`og:image`、頁首 `v003 · Beta by TaiOne`、三大刷題舞台、`.study-options` 列、建卡與管理 Modal、「？」說明 `<dialog>`、全域錯誤逃生出口 `#errorBanner`）。
- `style.css`：R2 共用 Design Tokens（`--bg`、`--surface`、`--ink`、`--accent`、`--line`、`--radius`、`--tap-min: 44px`）、WCAG AA 語意色與次要文字對比（全數 ≥ 5.2:1）、`@media (prefers-reduced-motion: reduce)`、`.flashcard:focus-visible`、`.flashcard.no-transition` 防閃現、`.card-face` 長文可捲動、無 `url()` 與 `@import`。
- `app.js`：核心邏輯、`schemaVersion: 1` 安全序列化與舊版無痛遷移／損毀 JSON 安全降級、全域 `error`/`unhandledrejection` 逃生出口（無 `location.reload`、相容離線單檔）、R053 `navigator.share`＋剪貼簿降級與 1.8s Toast、重設進度 8 秒原地「復原重設」、3D 翻卡防閃現背面答案、配對磚 `aria-pressed`、Modal 關閉歸還焦點、`?` 開說明與 `Esc` 關彈窗。嚴格僅用 `localStorage.getItem/setItem/removeItem`。
- `locales.js`：18 語系共用 `messages`＋18 語系完整 `appCopy`（**129 鍵等鍵**，含分享去重提示、白話備份文案、兩段式刪除確認與 `? / Esc / Ctrl/⌘+S` 快捷鍵說明）。
- `site.js` / `sw.js` / `download.js` / `versions.js` / `version.js`：雙快取手動更新、GoatCounter `/flash-deck/` 統計、`Ctrl/⌘+S` 下載固定單檔、歷史版本按需查詢（`version.js` = `v005`）。
- `history/`：已封存 `v001.html` 與 **`v002.html`**（`1d8f33b5fa279ed654a026752b33f264d8de88df`）及 `history/index.json`。
- `.github/workflows/verify.yml` & `tools/smoke.mjs`：CI 自動跑 `node --test tools/verify.mjs`、Playwright 桌機＋手機煙霧測試與部署後 Pages 健康檢查。

## 單檔離線版產生與驗收、授權和素材來源
- `node tools/prepare-preview.mjs` 呼叫 `tools/offline.mjs` 產生完全自給自足的 `offline.html`（含完整 `LICENSE`，不含統計、`sw.js`、`download.js`、`versions.js`）。
- 授權明細見 [RIGHTS.md](RIGHTS.md)；MIT License 署名 `TaiOne`。

## 本次更新的通用偏好與範本同步狀態
- **2026-12-27（`v005 · Beta`，Wave 3 底線修繕）**：
  - 將牌組分享連結複製降級的原生 `window.prompt()` 改為內嵌 `#copyShareDialog`（R099/R143，保留 `#helpDialog` 為首位 `<dialog>`），並通過 `verify.mjs` 19/19、`stability-lint` 0 error / 116 warn、`stability-smoke` 8/8 gates。
- **2026-12-26（`v004 · Beta`，Wave1-PublicFix 依 `docs/REVIEW.md` 修繕）**：
  1. **補齊真實 SM-2 `dueAt` 時間戳與 4-Choice 回寫**：卡片新增 `dueAt`（相容舊版 `schemaVersion: 1`），評分寫入實際到期毫秒時間；`To Review` 改為篩選新卡、`again` 與已到期卡片；4-Choice 答錯自動將卡片標為 `again` 並更新待複習計數；重設與復原進度一併保存 `dueAt`。
  2. **首屏 80/20 減法、美學淨化與備份動線合一**：移除頂部 `#btnBackup` 與建卡彈窗的 `#inputImportJson`，於 `#helpDialog` 內合併成對的「匯出備份檔 / 從備份還原」區塊並改用白話文案；拿掉背景點陣、品牌紫藍漸層與背面橫線，品牌與版本改同列純文字並縮減 `--top-gap`；`#toast` 補上 `popover="manual"`（R098）。
  3. **統一管理彈窗儲存模型、消除 `window.confirm` 與分享去重**：`#manageModal` 牌組名稱與語系改為即時儲存並移除「Save changes」；`#btnDeleteDeck` 改用 5 秒兩段式確認膠囊取代原生 `window.confirm`；`checkSharedHash()` 匯入前比對同內容牌組避免重複複製。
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
- `2026-12-26`（`v004 · Beta`）：
  - `node --test tools/verify.mjs`：**19/19 PASS**（含 18 語系 129 鍵等鍵、`offline.html` 一致性、R2 基準）。
  - `node C:\projects\webApp\webapp-kit\tools\stability-lint.mjs flash-deck`：**PASS（0 error, 0 warn）**。
  - `node C:\projects\webApp\webapp-kit\tools\stability-smoke.mjs flash-deck`：**PASS（5/5 gates）**。
- `2026-12-25`（`v003 · Beta`）無頭 Edge（CDP）完整煙霧測試：桌機 `1280×800` 與手機 `390×844`（`zh-TW`/`en`/`ar` RTL）無溢位、WCAG AA ≥ 5.2:1、`offline.html` `file://` 開啟與分享保護全部 PASS。
- **待實機測試項目**：iPhone/iPad Safari 3D 翻卡背面閃爍與 Web Speech 發音、iOS 加入主畫面與手動更新流程、Android Chrome 安裝與原生分享面板。

## 已知限制與下一步
- **待協調者同步公開目錄**：將 `webApps` 中 `flash-deck` 列同步為 `v004`（維持 `Beta`）。
- **轉正條件**：完成 iOS/Android 實機測試後，移除頁首 ` · Beta` 與公開清單 `data-beta` 並升版發布。
