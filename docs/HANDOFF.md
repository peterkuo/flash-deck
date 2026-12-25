# 專案交接（flash-deck）

## 目標與使用情境
**FlashDeck（無付費牆極簡記憶閃卡盒）**：免註冊、零廣告、純前端離線運作的輕量閃卡工具，專為討厭訂閱鎖與複雜設定的學生與語言自學者設計。點開即刷預載牌組（多益高頻 8 張、日旅短句 6 張），貼上多行文字 3 秒建新牌組，並提供 3D 翻卡（SM-2 三鍵排程）、四選一測驗、配對消消樂、只刷「加強／新卡」篩選、正反面互換刷題、管理 Modal 單卡行內編輯、原生朗讀、免後端 URL Hash 分享與 JSON 備份/還原。目前為 **`v002 · Beta`** 版（18 語系 `appCopy` 已全數補齊；因尚未完成 iOS/Android 實機測試，本輪維持 `Beta` 標記）。

## 使用者已確認的偏好、專案例外及原因
- 2026-12-25 使用者明確授權直接落實上一輪微調建議（跳過需實體手機決定之項目）、驗證測試、提交、推送與 GitHub Pages 發布。
- **R053 分享按鈕歸類**：屬「帶參數／牌組互動分享型 App」，將「分享」按鈕置於主頁牌組工具列，透過 UTF-8 Base64 `#deck=` 免後端分享，匯入後立即清除 Hash 防重複。
- **Beta 標記評估（`v002 · Beta`）**：雖已補齊全部 18 語系 `appCopy`（119 鍵）與功能微調，但尚待 iPhone/iPad Safari 與 Android Chrome 實機測試（3D 翻卡閃爍、Web Speech 發音、加入主畫面與手動更新），依 `publishing.md` 維持 ` · Beta` 標記更謹慎誠實。
- **R042 單檔放行**：`tools/history.mjs` 與 `tools/verify.mjs` 僅精確白名單放行 `https://peterkuo.github.io/webApps/` 原生手動點擊連結，其餘任何外部 `href`/`src`、統計或網路呼叫均嚴格阻擋。

## 檔案分工、資料保存、版本與快取機制
- `index.html`：主畫面結構（頁首 `v002 · Beta by TaiOne`、三大刷題舞台、篩選／正反互換 `.study-options` 列、建卡 Modal、編輯/管理牌組 Modal、「？」說明 `<dialog>`）。
- `style.css`：清爽書桌學院風（`#FBFBF9` 點陣紙、`#FFFFFF` 索引卡與背面淡靛青格線、`#4F46E5` 強調色、頂部安全留白 `--top-gap`、篩選膠囊／正反互換／行內編輯樣式、無 `url()` 與 `@import`）。
- `app.js`：全部核心邏輯（3D 翻卡 + SM-2、只刷加強/新卡篩選與空狀態回復、正反面互換且防爆雷隱藏正面朗讀/音標、四選一 + 迷你牌組補齊干擾項、配對消消樂、貼上解析、管理牌組含單卡行內編輯且保留 SM-2 進度、Web Speech 朗讀、URL Hash 分享/匯入與安全驗證、JSON 備份/還原、`window.flashDeckIsBusy()` 更新防呆）。
- `locales.js`：18 語系共用 `messages`（等鍵）＋ **18 語系完整 `appCopy`（119 鍵等鍵，含阿拉伯文 RTL）**。
- `site.js`：雙快取手動更新控制＋GoatCounter `/flash-deck/` 統計。
- `sw.js` / `download.js` / `versions.js` / `version.js`：標準 `webapp-kit` 離線快取、固定版本單檔下載、歷史版本查詢（`version.js` 為 `const RELEASE = 'v002';`）。
- `history/`：已自動封存 `v001.html` 與 `history/index.json`。
- **資料保存**：僅使用 `localStorage.getItem/setItem/removeItem`（鍵名 `flash-deck.language`、`flash-deck.state`，狀態含 `studyFilter` 與 `swapSides` 並相容舊資料），不傳送任何卡片或進度到後端。

## 單檔離線版產生與驗收、授權和素材來源
- `node tools/prepare-preview.mjs` 會呼叫 `tools/offline.mjs` 產生完全自給自足的 `offline.html`（內聯 CSS、JS 與完整 `LICENSE`，不含統計、`sw.js`、`download.js`、`versions.js`）。
- 授權與素材明細見 [RIGHTS.md](RIGHTS.md)；MIT License 署名 `TaiOne`。

## 本次更新的通用偏好與範本同步狀態
- 查核日期：2026-12-25。依最新 `webapp-kit`（`AGENTS.md`、`design.md`、`languages.md`、`legal.md`、`publishing.md`）執行 `node tools/check.mjs flash-deck`（規則快照 `b580bef6604c`）；`audit.mjs changes` 與 `dispatch.mjs inbox` 顯示 `App not enrolled`。已維持 R042、R053、R034、Beta 標記、安全區頂部留白 `--top-gap`、GoatCounter `/flash-deck/` 與 18 語系 `tools/directory-names.json`，並補齊 18 語系 `appCopy`。

## 共用 webApps.html 與 GitHub 公開 webApps 目錄各自的登記及驗收狀態
- **Local 測試清單（`webapp-kit/catalog.local` / `webApps.html`）**：已登記 `flash-deck` → `FlashDeck 記憶閃卡盒`（本機區網 `http://192.168.1.25:4417/flash-deck/`）；實查 `http://127.0.0.1:4417/webApps.html` 已顯示 **`"version":"v002"`**（因同時有 `node 21720` 持有 `@catalog` 鎖且本機 `*.github.io` 預設連線逾時，獨立 `catalog.mjs --refresh` 已先行取消以避免卡死）。
- **GitHub 公開清單（`peterkuo/webApps`）**：已收錄為第 **50** 款工具（`app49` / `summary49`，`writingTools` 分類，`data-version-file data-beta`，原 `v001` 提交 `67b9e59` + `e2b4125` / `v115`）。**待同步**：本次發布時排隊 `flash-deck,webApps` 寫入鎖逾時（`webApps` 正由 `finger-roulette` 同步持有），待鎖釋放後由共用庫執行 `node tools/publish-app.mjs flash-deck --sync` 將目錄版號更新為 `v002`。
- **R044 主站 Sitemap 同步**：`sitemap-sync.mjs` 因本機 DNS/連線 `*.github.io:443` 逾時，維持 `pending`（待外網環境恢復重跑補齊）。

## 本機預覽、測試、建置及發布指令
```sh
node tools/icons.mjs
node tools/prepare-preview.mjs
node --test tools/verify.mjs
node tools/preview.mjs
node tools/publish.mjs
```

## GitHub 儲存庫、分支、Pages 來源、正式網址
- GitHub Repo：`https://github.com/peterkuo/flash-deck`（Public）
- 分支 / Pages 來源：`main` 根目錄
- 正式網址：`https://peterkuo.github.io/flash-deck/`

## 如何查核線上版本與本機待發布內容
- 比較 `git rev-parse HEAD` 與 `git ls-remote origin refs/heads/main`（`v002` 功能提交：`74d199b`；封存 `v001` 發布提交：`38789b88b35ca210b79960572c6833d1970d4a8d`）。
- 核對 `https://peterkuo.github.io/flash-deck/version.js` 與首頁版號是否均為 `v002`（畫面顯示 `v002 · Beta by TaiOne`）。
- **正式站實測紀錄（`v002 · Beta`，2026-12-25）**：GitHub Pages API `pages/builds` `status=built`（`commit=38789b88b35ca210b79960572c6833d1970d4a8d`，`2026-12-25T01:42:25Z`）、`deployment 8834164655` `state=success`（`2026-12-25T01:42:30Z`）。因本機預設連線 `peterkuo.github.io:443` 逾時，改以 `--resolve peterkuo.github.io:443:185.199.108.153` 實抓驗證：
  - `version.js` = `const RELEASE = 'v002';`
  - `index.html` HTTP 200（18,808 bytes）
  - `offline.html` HTTP 200（272,097 bytes）
  - `history/index.json` = `[{"version":"v001","date":"2026-12-25","commit":"5c05ac3714cf60746f98c1a706055e3610df676a"}]`
  - `history/v001.html` HTTP 200（152,821 bytes）

## 統計、搜尋驗證及索引狀態
- GoatCounter：`https://taione.goatcounter.com/count`，固定路徑 `/flash-deck/`，僅正式站線上瀏覽觸發一次。
- Google Search Console：未另設 HTML 驗證碼（依規範不套用其他站驗證碼）。

## 已測項目與結果、實機待測項目
- `node --test tools/verify.mjs`：**18/18 PASS**（新增檢查 18 語系 `appCopy` 全部 119 鍵非空等鍵、離線單檔一致性、快取隔離、更新防呆、安全區、GoatCounter 隱私隔離、歷史封存 `history/v001.html` 隔離與授權白名單檢查、18 語系目錄名稱驗證）。
- 無頭 Edge（CDP）`v002` 自動化煙霧測試（全部 PASS）：
  - 靜態掃描：0 重複 `id`、0 寫死根路徑、僅 R042 目錄外部連結、`node --check` 通過。
  - 桌面 `1280×800` 與手機 `390×844`（含 `zh-TW`、`en`、`ar` RTL）：皆無水平溢位（桌面 `1265px`、手機 `390px`），主按鈕「翻開看答案」可見於首屏內。
  - 新增功能與邊界驗證：正反面互換（3D 翻卡正面顯示釋義且隱藏朗讀/音標防爆雷、四選一題幹與選項對調且隱藏朗讀）、配對模式隱藏篩選/互換列、管理 Modal 行內編輯單卡文字（按 `Escape` 只取消行內編輯不關 Modal、保留既有 SM-2 狀態、改詞清舊音標）、「加強／新卡」篩選遇 0 張顯示友善空狀態與一鍵切回全部、僅留 1 張加強卡時四選一仍自動補齊 4 個不重複選項、13 語系即時抽檢無退回英文、`offline.html` 獨立開啟為 `v002`。
  - 錯誤監控：0 `console.error`、0 `pageerror`、0 失敗網路請求。
- **待實機測試項目**：iPhone/iPad Safari 3D 翻卡背面閃爍與 Web Speech 朗讀發音、iOS 加入主畫面與手動更新流程、Android Chrome 安裝與分享複製行為。

## 已知限制與下一步
- **待同步公開目錄**：待 `webApps` 寫入鎖空出後，在 `webapp-kit` 執行 `node tools/publish-app.mjs flash-deck --sync` 將目錄 `flash-deck` 列更新至 `v002`。
- **轉正條件**：完成 iPhone/iPad Safari 與 Android Chrome 實機測試後，移除頁首 ` · Beta` 與公開清單 `data-beta`，並以 `prepare-preview.mjs` 升版 `v003` 發布。
