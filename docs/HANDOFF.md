# 專案交接（flash-deck）

## 目標與使用情境
**FlashDeck（無付費牆極簡記憶閃卡盒）**：免註冊、零廣告、純前端離線運作的輕量閃卡工具，專為討厭訂閱鎖與複雜設定的學生與語言自學者設計。點開即刷預載牌組（多益高頻 8 張、日旅短句 6 張），貼上多行文字 3 秒建新牌組，並提供 3D 翻卡（SM-2 三鍵排程）、四選一測驗、配對消消樂、原生朗讀、免後端 URL Hash 分享與 JSON 備份/還原。目前為 **`v001 · Beta`** 試作首發版。

## 使用者已確認的偏好、專案例外及原因
- 使用者全權授權一條龍執行：`flash-deck` 從零建立、實作、驗收、本機 Git 提交、建立公開 GitHub Repo、部署 GitHub Pages、同步 Local 與公開清單 `webApps`，標記 **`v001 · Beta`**。
- **R053 分享按鈕歸類**：屬「帶參數／牌組互動分享型 App」，將「分享」按鈕置於主頁牌組工具列，透過 UTF-8 Base64 `#deck=` 免後端分享，匯入後立即清除 Hash 防重複。
- **Beta 期語系例外**：`webapp-kit` 外殼與 `tools/directory-names.json` 完整填入 18 語系；FlashDeck 專屬 UI 文案（`appCopy`）優先完整支援 **繁體中文（台灣）`zh-TW`** 與 **英文 `en`**，其餘 16 語系優雅退回英文，待轉正打磨時再補齊。
- **R042 單檔放行**：`tools/history.mjs` 與 `tools/verify.mjs` 僅精確白名單放行 `https://peterkuo.github.io/webApps/` 原生手動點擊連結，其餘任何外部 `href`/`src`、統計或網路呼叫均嚴格阻擋。

## 檔案分工、資料保存、版本與快取機制
- `index.html`：主畫面結構（頁首 `v001 · Beta by TaiOne`、三大刷題舞台、建卡 Modal、編輯/管理牌組 Modal、「？」說明 `<dialog>`）。
- `style.css`：清爽書桌學院風（`#FBFBF9` 點陣紙、`#FFFFFF` 索引卡與背面淡靛青格線、`#4F46E5` 強調色、頂部安全留白 `--top-gap`、無 `url()` 與 `@import`）。
- `app.js`：全部核心邏輯（3D 翻卡 + SM-2、四選一 + 迷你牌組補齊干擾項、配對消消樂、貼上解析、管理牌組、Web Speech 朗讀、URL Hash 分享/匯入與安全驗證、JSON 備份/還原、`window.flashDeckIsBusy()` 更新防呆）。
- `locales.js`：18 語系共用 `messages`（等鍵）＋ `zh-TW`/`en` 專屬 `appCopy`。
- `site.js`：雙快取手動更新控制＋GoatCounter `/flash-deck/` 統計。
- `sw.js` / `download.js` / `versions.js` / `version.js`：標準 `webapp-kit` 離線快取、固定版本單檔下載、歷史版本查詢。
- **資料保存**：僅使用 `localStorage.getItem/setItem/removeItem`（鍵名 `flash-deck.language`、`flash-deck.state`），不傳送任何卡片或進度到後端。

## 單檔離線版產生與驗收、授權和素材來源
- `node tools/prepare-preview.mjs` 會呼叫 `tools/offline.mjs` 產生完全自給自足的 `offline.html`（內聯 CSS、JS 與完整 `LICENSE`，不含統計、`sw.js`、`download.js`、`versions.js`）。
- 授權與素材明細見 [RIGHTS.md](RIGHTS.md)；MIT License 署名 `TaiOne`。

## 本次更新的通用偏好與範本同步狀態
- 查核日期：2026-12-25。依最新 `webapp-kit`（`AGENTS.md`、`design.md`、`languages.md`、`legal.md`、`publishing.md`）與 `docs/WEBAPP-RULES.md` 快照建立 `.webapp-kit` 基準，已套用 R042、R053、R034、Beta 標記、安全區頂部留白 `--top-gap`、GoatCounter `/flash-deck/` 與 18 語系 `tools/directory-names.json`。

## 共用 webApps.html 與 GitHub 公開 webApps 目錄各自的登記及驗收狀態
- **Local 測試清單（`webapp-kit/catalog.local` / `webApps.html`）**：已登記 `flash-deck` → `FlashDeck 記憶閃卡盒`（本機區網 `http://192.168.1.25:4417/flash-deck/`），將於收尾時再刷新一次確認與 `webApps v115` 同步。
- **GitHub 公開清單（`peterkuo/webApps`）**：已收錄為第 **50** 款工具（`app49` / `summary49`，`writingTools` 分類，`data-version-file data-beta`，`v001`），附 18 語系名稱與簡介、SEO 介紹頁（`about/flash-deck/`、`about/zh-tw/flash-deck/`、`about/cards/flash-deck.svg`）、搜尋關鍵字與 `sitemap.xml`；提交 `67b9e59` + 發布提交 `e2b4125`（`v115`，36/36 `verify.mjs` PASS），已推送至 `origin/main`。
- **R044 主站 Sitemap 同步**：`sitemap-sync.mjs` 因本機 DNS/連線 `*.github.io:443` 逾時，記錄為 `pending`（清單已成功推送，不影響工具與目錄運作；待外網環境恢復重跑即可補齊）。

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
- 比較 `git rev-parse HEAD` 與 `git ls-remote origin refs/heads/main`（首發交付提交：`e3dda5f2aebe4440e75e2318e788b11d647110b6`）。
- 核對 `https://peterkuo.github.io/flash-deck/version.js` 與首頁版號是否均為 `v001`（畫面顯示 `v001 · Beta by TaiOne`）。
- **正式站實測紀錄（2026-12-25）**：GitHub Pages API `deployment 8833755314` `state=success`、`pages/builds/1501827687` `status=built`（`https_enforced: true`）。因本機預設連線 `peterkuo.github.io:443` 逾時，改以 `--resolve peterkuo.github.io:443:185.199.108.153` 實抓驗證：`index.html` HTTP 200（17,584 bytes）、`version.js` = `const RELEASE = 'v001';`、`offline.html` HTTP 200（151,779 bytes）、`history/index.json` = `[]`。

## 統計、搜尋驗證及索引狀態
- GoatCounter：`https://taione.goatcounter.com/count`，固定路徑 `/flash-deck/`，僅正式站線上瀏覽觸發一次。
- Google Search Console：未另設 HTML 驗證碼（依規範不套用其他站驗證碼）。

## 已測項目與結果、實機待測項目
- `node --test tools/verify.mjs`：18/18 PASS（含 18 語系框架、離線單檔一致性、快取隔離、更新防呆、安全區、GoatCounter 隱私隔離、歷史封存白名單檢查、18 語系目錄名稱驗證）。
- 無頭 Edge（CDP）自動化煙霧測試：
  - 靜態掃描：72 個唯一 `id`、0 寫死根路徑、僅 R042 目錄外部連結。
  - 桌面 `1280×800` 與手機 `390×844`：皆無水平溢位（`scrollW === innerW`），主按鈕「翻開看答案」可見於首屏內。
  - 核心流程：朗讀不誤觸翻面、3D 翻卡與 SM-2 評分、建立 2 卡迷你牌組＋四選一自動補齊 4 個不重複選項、配對消消樂、管理牌組新增卡片、「？」說明與 R042/離線下載連結、`localStorage` 重整還原、語言切換 `en`/`zh-TW`、URL Hash 分享匯入與自動清除 Hash、`offline.html` 獨立開啟，全部 PASS。
  - 錯誤監控：0 `console.error`、0 `pageerror`、0 失敗網路請求。
- **待實機測試項目**：iPhone/iPad Safari 3D 翻卡背面閃爍與 Web Speech 朗讀發音、iOS 加入主畫面與手動更新流程、Android Chrome 安裝與分享複製行為。

## 已知限制與下一步
- Beta 期專屬介面文案僅完整翻譯 `zh-TW` 與 `en`；轉正前可補齊剩餘 16 語系 `appCopy`、增加牌組內卡片編輯與搜尋篩選、以及卡片正反面互換刷題開關。
- 若使用者後續要取消 `Beta` 標記，移除頁首 ` · Beta`、公開清單 `data-beta`，並以 `prepare-preview.mjs` 升版 `v002` 發布。
