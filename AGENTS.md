# flash-deck 專案規則

此為獨立的 GitHub Pages Web App。先讀全域指示指定的共用庫，或相鄰的 ../webapp-kit/AGENTS.md 及其共用章節。無法存取時，讀 [完整規則快照](docs/WEBAPP-RULES.md)。本專案的具體例外優先。用繁體中文溝通。

- 每次施工先依共用開工流程檢查規範更新。已登記時從共用庫執行 `node tools/audit.mjs changes flash-deck`，核對收件匣和適用範圍。無可靠基準時重讀完整原文。再按固定順序查本專案的 `README.md`、`docs/HANDOFF.md`、`docs/KNOWLEDGE.md`、`docs/RIGHTS.md` 和 Git 工作區；預設嚴格隔離不讀其他專案。保留既有修改。討論定案、解坑或換題時依共用庫 `docs/KNOWLEDGE.md` 自動記錄重點並定期壓縮（留憲法與正解、清過時與誤會）。新偏好依共用流程維護，不在多個專案重複改寫。
- 只有本產品負責窗口可依授權改本產品。直接討論、指定文件化、疑慮、取捨與回顧依共用庫的私人工作紀錄規範辦理。
- 先與使用者來回討論，確認範圍後問「要開始實做嗎？」；提供預覽後問「要不要 git & gh？」分開確認。
- App 交付內容修改後先核對 origin/main，第一次預覽前執行 `node tools/prepare-preview.mjs` 編下一版並建置單檔，再跑 `node --test tools/verify.mjs` 及無頭瀏覽器煙霧測試，確認離線檔與來源同步。
- 明確同意 Git 與 GH 後才依共用流程存檔並發布。乾淨的 `main` 使用 `node tools/publish.mjs`（或已收錄後的 `node ../webapp-kit/tools/publish-app.mjs flash-deck --publish`），發布時沿用已預覽的版號，不再加一。

## 本專案特有需求

- **定位**：FlashDeck（無付費牆極簡記憶閃卡盒），免註冊、零廣告、純前端離線運作，目前採 `Beta` 試作標記（頁首顯示 `v003 · Beta by TaiOne`，`version.js` 維持純 `v003`；待完成 iOS/Android 實機測試後再拍板轉正）。
- **核心功能**：預載 2 副精選牌組（多益高頻 8 張、日旅短句 6 張）、3D 翻卡＋簡化版 SM-2 三鍵排程（忘記 1m／模糊 1d／熟練 4d）、四選一測驗（含迷你牌組防呆補齊干擾項與 Combo）、配對消消樂、只刷「加強／新卡」篩選鈕、正反面互換刷題開關（3D 翻卡與四選一同步生效並防爆雷隱藏正面朗讀/音標）、貼上文字 3 秒建牌組、編輯與管理牌組（改名、改朗讀語系、增刪與行內編輯單張卡文字且保留 SM-2 進度、重設進度、恢復示範、刪除牌組）、Web Speech API 原生朗讀、JSON 備份與還原。
- **R053 分享按鈕配置**：本 App 屬「帶參數／牌組互動分享型工具」，因此**分享連結按鈕置於主頁牌組工具列**，點擊優先呼叫 `navigator.share`（取消 `AbortError` 靜默），不支援時降級複製乾淨正式網址 `#deck=...`（UTF-8 安全 Base64，不洩漏 `?lang=` 或 `file://` 本機路徑）並顯示 1.8s 不擠動版面 Toast，匯入後立即以 `history.replaceState` 清除 Hash 防重複匯入。
- **R042 版號署名與目錄連結**：頁首純文字不可點擊、可選取複製 `v003 · Beta by TaiOne`；「？」說明底部（含 `offline.html`）放置原生外部連結「查看 TaiOne 的其他應用程式 ↗」指向 `https://peterkuo.github.io/webApps/`。`tools/history.mjs` 與 `tools/verify.mjs` 僅白名單放行該精確 R042 連結，其餘外部 `href`/`src` 照常嚴格攔截。
- **儲存隔離相容**：`app.js` 僅使用 `localStorage.getItem(`、`localStorage.setItem(`、`localStorage.removeItem(`，不出現其他儲存關鍵字，確保 `tools/history.mjs` 歷史封存自動隔離可順利通過。
- **18 語系完整支援**：自 `v002` 起，共用框架 `messages`、FlashDeck 專屬介面文案 `appCopy`（119 鍵等鍵）與公開清單 `tools/directory-names.json` 皆已補齊全部 18 語系（含阿拉伯文 RTL）。
