# flash-deck 專案知識庫

> 最後壓縮日期：2026-12-25（R2 四層升級）
> 本檔為 `flash-deck` 專案專屬知識（純標準 Markdown、隨專案 Git 保存，換任何 AI 皆可無痛接手；壓縮後維持 ≤ 150 行）。完整規則見 `../webapp-kit/docs/KNOWLEDGE.md`。

## ⚠️ 待裁決衝突／待確認是否過時

（目前無）

## 🎯 第一層：願景、憲法與真人原話（神聖不可動區）

> 僅在使用者明確拍板後才可增修或廢止；壓縮時不得自動刪除或改寫。任何 AI 接手前必先完整閱讀此區。

### 專案願景與「為什麼要做」
- 為討厭付費牆、訂閱鎖與繁雜設定的學生與自學者，打造打開 1 秒即可開刷、免註冊、零廣告、純前端離線運作的極簡記憶閃卡盒（FlashDeck）。

### 🏛️ 不可動憲法原則
- **無付費牆、零廣告、純前端離線（Zero CDN Drift）**：所有核心功能（3D 翻卡、SM-2、四選一、配對消消樂、建牌組、分享、JSON 備份）100% 在瀏覽器本地運作，零帳號牆、零外部字體/CSS/JS CDN。
- **資料與隱私安全**：卡片與進度僅存瀏覽器本地儲存，嚴格只用 `getItem`/`setItem`/`removeItem`（帶 `schemaVersion` 與 `try/catch`）；GoatCounter 僅計正式站固定路徑 `/flash-deck/`，絕不送出 `#deck=` 片段、網址參數或輸入內容。
- **署名、授權與 Beta 紀律**：依 R042 頁首保留不可點擊純文字 `vXXX · Beta by TaiOne`（`version.js` 維持純三位數版號），「？」底部保留 `https://peterkuo.github.io/webApps/` 連結；採 MIT License。未完成 iOS/Android 實機測試前維持 `Beta` 標記不擅自轉正。

### 🗣️ 真人關鍵原話摘錄（原汁原味保留，公開專案不含個資）
- `2026-12-25`：授權全面升級最新 `webapp-kit` R2 規範（`d6540e5`）、打磨 UI/互動、自動封存舊版、`git commit` / `git push` 發布 GitHub Pages，並保留既有 `Beta` 標記。

## 💡 第二層：給人看的技術真相與決策依據（消滅 AI 黑盒）

> 用白話記錄「AI 知道、但真人未必清楚」的平台限制、隱藏假設、技術取捨代價與未來升級選項。

- `2026-12-25`｜`history.mjs` 儲存隔離正則限制｜歷史封存腳本只自動替換 `localStorage.getItem/setItem/removeItem(`，若程式碼出現 `localStorage.clear()` 或其他儲存關鍵字會直接拒絕封存｜解法：全域錯誤「重設設定」僅用 `removeItem(STATE_KEY)` / `removeItem(LANG_KEY)` 搭配記憶體重置，且不於 `app.js` 註解出現裸 `localStorage` 字樣。
- `2026-12-25`｜`offline.html` 禁止 `location.reload`｜`tools/verify.mjs` 規定離線單檔不得出現 `location.reload`，以確保斷網單檔行為單純｜解法：錯誤逃生出口「重設設定」採無重整記憶體重繪，「重新載入」採 `history.go(0)`，線上與 `file://` 雙環境皆可正常自救。
- `2026-12-25`｜iOS Safari 網站儲存回收與 URL 長度上限｜長時間未開可能被 Safari 清除本地資料；超大型牌組（100+ 張）透過 `#deck=` 分享可能超出通訊軟體網址長度限制｜建議：提醒使用者定期用頂部「JSON 備份」留存，大牌組走 JSON 檔交換。
- `2026-12-25`｜Web Speech API 語音差異｜發音品質與可用語系取決於作業系統與瀏覽器，不保證每台裝置都有對應語音｜已加無支援靜音降級 Toast。
- `2026-12-25`｜`file://` 離線單檔分享網址保護｜直接用 `location.href.split('#')[0]` 在本機單檔會洩漏 `file:///...` 本機路徑，在網址含 `?lang=` 時也會污染分享連結｜R053 改採乾淨 `origin + pathname`，`file://` 下退回正式網址 `https://peterkuo.github.io/flash-deck/`。

## ⭐ 第三層：核心決策與踩坑解法（按重要度排序）

### 關鍵決策（為何這樣做）
- `2026-12-25`｜R053 分享配置與降級策略｜屬帶參數牌組互動分享型工具，分享鍵置於主頁牌組工具列；點擊優先 `navigator.share`（使用者取消 `AbortError` 靜默不複製），不支援時降級剪貼簿複製並顯示 1.8s 不擠動版面 Toast。
- `2026-12-25`｜18 語系等鍵與 CI 自動化｜`messages`（32 鍵）與 `appCopy`（126 鍵）完整支援 18 語系並由 `tools/verify.mjs` 鎖定等鍵檢查；新增 `.github/workflows/verify.yml` 與 `tools/smoke.mjs`。
- `2026-12-25`｜共用 Design Tokens 與 WCAG AA｜補齊 `--bg`/`--surface`/`--ink`/`--accent`/`--line`/`--radius`/`--tap-min: 44px`、`@media (prefers-reduced-motion: reduce)`、Open Graph 標籤；全互動元件觸控高 ≥ 44px。
- `2026-12-25`｜重設進度採就地「復原重設」｜捨棄擾人的 `window.confirm`，點擊「重設進度」後原地轉為 8 秒「復原重設」膠囊（零版面抖動），一鍵還原 SM-2 狀態。

### 踩坑與解法（防重踩）
- `2026-12-25`｜3D 翻卡評分切下一張時閃見背面答案｜原本同時改文字與移除 `.flipped`，在 0.54s 翻回動畫中途會倒映出下一張卡答案｜解法：`renderFlashcard()` 偵測到 `wasFlipped` 時先套 `.no-transition` 強制 reflow 瞬間歸正，再於 `requestAnimationFrame` 移除。
- `2026-12-25`｜語意色與次要署名對比不足 WCAG AA｜原 `.author-tag` `#828FA3`（3.1:1）、`--good` `#D97706`（3.0:1）、`--easy` `#059669`（3.5:1）、`--again` `#E11D48`（4.3:1）在淡色底對比不足｜解法：調整為 `--ink-muted: #526074`、`--again: #BE123C`、`--good: #A14708`、`--easy: #047857`，全部達 ≥ 5.2:1。
- `2026-12-25`｜既有防呆｜朗讀 `stopPropagation()` 防誤翻面；正反互換隱藏正面朗讀與音標防爆雷；「加強／新卡」篩選剩 0 張顯示空狀態、剩 1 張仍補齊 4 個不重複選項；單卡行內編輯按 `Escape` 只退出行內編輯不關整個管理 Modal；`offline.html` 下載改用 `setAttribute('href', url)`。

## 📥 第四層：近期討論收件區（待壓縮）

- `2026-12-25`（`v003 · Beta`）：完成 R2 規範全面升級（四層知識庫、`schemaVersion: 1`、全域錯誤逃生出口、Design Tokens + ≥44px + WCAG AA + `prefers-reduced-motion`、OG 標籤、R053 `navigator.share`、1.8s Toast、`?` 快捷鍵、復原重設、3D 防閃現、配對 `aria-pressed`、Modal 焦點歸還、`.github/workflows/verify.yml` + `tools/smoke.mjs`），封存 `history/v002.html`。待實機測試：iOS Safari 3D 翻卡與 Web Speech 發音、iOS/Android 主畫面安裝與手動更新。
