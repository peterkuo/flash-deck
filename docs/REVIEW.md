# 產品評審團審查意見：`flash-deck`

> 修繕進度：已於 v004 完成 Top 3 與關鍵 Bug 修繕
> 審閱日期：2026-12-26｜審閱模式：多觀點產品評審團（唯讀審閱，未修改任何程式碼）
> 綜合評分：**76 / 100**（🟡 75-89 堪用待打磨）｜美學 78 · 介面合理性 74 · 極簡 76 · 傳播 79 · 護城河 72
> 一句總評：防禦性工程與無障礙細節寫得像教科書精品，但「SM-2 間隔重複」根本沒有記到期時間，主畫面又堆了五層控制列把背單字這件純粹的事擠成儀表板。

---

## 1. 一句總評與五維短評

> **一句毒舌總評**：防禦性工程與無障礙細節寫得像教科書精品，但「SM-2 間隔重複」根本沒有記到期時間，主畫面又堆了五層控制列把背單字這件純粹的事擠成儀表板。

| 審查維度 | 分數 | 一句短評 |
| --- | :---: | --- |
| 🎨 **美學與視覺氣質** | **78** | 暖白底與 WCAG AA 對比極穩，但紫藍漸層、背景網點與背面橫線讓無印手感被 SaaS 味稀釋。 |
| 🖐️ **介面合理性與手感** | **74** | 翻卡防閃現與鍵盤流很細膩，但備份匯出/匯入分家、管理視窗儲存邏輯分裂、高頻切換全卡在頂部。 |
| ✂️ **KISS 與極簡克制** | **76** | 開頁 1 秒可用值得稱讚，但頂部常駐 `JSON Backup`、卡片喊著 `SM-2`、首屏卡前連壓 5 層橫列。 |
| 🚀 **病毒傳播與分享** | **79** | 免後端 `#deck=` 網址傳牌組與 `file://` 淨化非常聰明，但重複點開會無限複製重複牌組。 |
| 🛡️ **差異化護城河** | **72** | 「貼字建牌＋離線單檔＋網址傳牌」切入精準，但缺真實到期排程與翻卡自動發音，留存力不足。 |

---

## 2. 七問直擊

### 賣點是什麼？誰在什麼情境下最受益？
- **核心賣點**：免註冊、零付費牆、純前端離線，且「貼上多行文字 3 秒建牌組，還能靠一條 URL Hash 把整副牌傳給別人」。
- **最受益族群**：討厭 Anki 繁瑣設定、痛恨 Quizlet 付費牆的學生、考生、自學者，以及想快速發一份單字表給同學／家教學生的人。
- **定位模糊之處**：雖然預載了多益與日旅牌組，但缺少學習工具最核心的**「真正跨日間隔排程」與「翻卡自動唸出聲」**，加上只有 2 副少張數範例，很容易讓人玩過兩輪就覺得只是個一次性靜態測驗玩具。

### 操作方式與介面配置合理、最佳化了嗎？
1. **資訊動線與空間分配失衡**：打開頁面要經過 `.topbar` → `.deck-bar` → `.control-strip` → `.study-options` → `.progress-track` 共 **5 層橫列**才能碰到主角 `.flashcard`。尤其 `.topbar` 還帶了 `--top-gap: clamp(40px, 6svh, 72px)`，在手機 `390×844` 加上 `.deck-tools` 與 `.control-strip` 折行後，主卡片被迫下推，單手大拇指要反覆跨半個螢幕去切「3D Cards / 4-Choice / Pair Match」與「To Review / Swap」。
2. **備份匯出與匯入動線斷裂**：匯出鍵 `#btnBackup`（「JSON Backup」）高掛在首頁右上角 `.topbar-actions`；但還原鍵 `#inputImportJson`（「Restore from JSON backup」）卻埋在「+ Paste Deck」彈窗 `#createModal` 的左下角小字連結！使用者想把舊備份倒回來，誰會去按「貼上文字建牌組」？
3. **管理視窗 `#manageModal` 的混合儲存陷阱**：在同一個彈窗裡，新增單卡（`#btnAddCard`）、行內改卡（`saveBtn`）、刪卡（`.manage-del-btn`）全都是**即時寫入 `localStorage`**；唯獨最上方的牌組名稱（`#manageDeckName`）與語音語言（`#manageDeckLang`）必須按右下角 `#btnSaveDeckMeta`（「Save changes」）才生效。改完牌名順手按關閉或加卡片，牌名修改就靜默蒸發。
4. **危險鍵防誤觸與 Undo 割裂**：`#btnResetProgress` 做了很棒的 8 秒就地「復原重設」膠囊，但它旁邊緊貼著 `#btnRestoreSamples`（容易誤點），而且只要按下「關閉」彈窗，`closeManageModal()` 會立刻呼叫 `clearResetUndo()` 把反悔機會消滅；更割裂的是同一列底部的「刪除牌組（`#btnDeleteDeck`）」卻還在用阻塞頁面的原生 `window.confirm()`。
5. **翻卡背面回不去正面提示、測驗節奏無法控制**：點擊 `#btnFlipCard` 翻面後整個 `#flipCtaWrap` 被藏起來，背面 `.card-footer-hint` 只叫人評分，沒提示可點卡面翻回正面（而左上角 `.card-tag#cardBackTerm` 超過 `68%` 還會被截斷）。4-Choice 答題後強制等 `580ms / 980ms` 自動跳下一題，答錯想多看兩眼來不及、答對想連刷又嫌慢。

### KISS 了嗎？最簡了嗎？
- **5 秒直覺度**：優點是零登入、零教學遮罩，開頁直接看到單字卡與 `Show Answer`。但靜態元素已累積 34 顆按鈕、6 個輸入框、3 個下拉選單，視覺上仍偏忙碌。
- **該收進「？」的低頻控件**：
  - 頂部右上角的 `#btnBackup`（JSON 備份）與隱藏在建卡窗的匯入按鈕，應合併成一個「資料備份與還原」收進「？」或牌組管理內，頂部只留語言與「？」。
  - 牌組工具列的 `#btnManageDeck` 與 `#btnShareDeck` 其實服務對象高度集中，在 `< 420px` 手機上已經被隱藏文字變成純 icon，若把「重設／還原預設」收進次層，版面會乾淨很多。
- **去工程師腔**：
  - `#btnBackup` 文案直接寫 `JSON Backup`（一般語言學習者不懂 JSON，改叫「匯出備份檔」才親民）。
  - 卡片背面 `.card-footer-hint` 寫 `Rate recall below to schedule with SM-2`、建立彈窗寫 `One card per line (comma, Tab, or colon)`，都是對開發者講話而不是對背單字的人講話。

### 有達到預期的目標嗎？（對照 README／HANDOFF vs 實際程式）
這裡有三個**實質性的名實不符落差**：
1. **最大落差——SM-2 沒有真正「跨天到期排程」**：README 宣稱 *3D Flashcards + SM-2 Scheduling（Again 1 min、Good 1 day+、Easy 4 days+）*，但檢視 `app.js` 的 `sanitizeDeck()`、`computeNextInterval()` 與 `gradeCurrentCard()`，每張卡只存 `ef`、`interval`、`reps`、`status`，**完全沒有 `dueAt` / `nextReviewAt` 時間戳記**！按下 `Good (1 day)` 或 `Easy (4 days)` 只是改寫狀態字樣，隔天重開或按「Review Again」依然整副重刷；`To Review`（`getFocusCards`）也永遠只抓 `status === 'new' || status === 'again'`，一旦全部按過 Good 就永遠從待複習清單消失，不會在 1 天或 4 天後自動回到待複習池。
2. **三模式學習進度各走各路**：4-Choice 答錯、Pair Match 配對連錯，完全不會把卡片標回 `again` 或影響 SM-2 記錄；而且 Pair Match（`initMatchSession`）直接抓整副牌隨機抽 6 對，完全無視 `To Review` 篩選。
3. **分享連結重複匯入會複製垃圾牌組**：`checkSharedHash()` 每次解析 `#deck=` 都用 `'shared-' + Date.now()` 直接 `push` 進 `state.decks`，朋友若兩次點開同一條分享連結，牌組列會生出多份同名副本。

### 有更好的做法嗎？
- **補齊真實 `dueAt` 時間戳與狀態聯動**：每張卡多存一個 `dueAt`（Unix ms），`Again` 加 1 分鐘、`Good` 加 `interval` 天；`To Review` 改為過濾「新卡 + `again` + `dueAt <= now` 到期卡」，這樣按鈕上的 `1 day`、`4 days` 才真正兌現承諾；4-Choice 答錯也自動把該卡 `status` 設為 `again`，讓練習真正回饋記憶排程。
- **重整首屏層級（把 5 層壓成 3 層）**：移除頂部 `#btnBackup` 與過深的 `--top-gap`；把 `All / To Review` 與 `Swap` 收斂成卡面右上或模式列旁的輕量狀態切換，讓手機首屏打開時，卡片本體直接佔據視覺黃金 C 位。
- **資料管理集中化**：把「匯出／匯入備份」成對放進「？」（或單一資料管理區），不再讓匯出在頂部、匯入躲在「+ Paste Deck」裡面。

---

## 3. 六大評審犀利點評

- 🎨 **美學與視覺總監**：整體暖白底 `#FBFBF9` 和高對比語意色（`5.21:1` 以上）很有日用品底氣，但 `.brand-icon` 的紫藍漸層、`body` 的點陣背景加上背面 `.card-face.back` 的筆記本橫線太多餘，建議全數拿掉改回純淨霧紙感，並把 `.brand-text` 的版本與 `by TaiOne` 收回同列純文字。
- 🖐️ **互動與介面合理性審查員**：`renderFlashcard()` 用 `.no-transition` 強制 reflow 擋掉背面答案閃現是神級細節，但 `#manageModal` 一半即時自動存、一半要按 `Save changes`，還有匯出在頁首、匯入在建卡彈窗，這兩個設計裂縫會讓真人使用者直接迷路或丟失牌名。
- ✂️ **80/20 減法極簡師**：首屏塞了 5 層控件列與 34 顆按鈕，頂部的 `JSON Backup` 更是標準的「把工程師焦慮掛在首頁」；把 JSON 備份／還原收進「？」、拿掉卡片底部的 `SM-2` 說明廢話，主畫面呼吸感立刻多一倍。
- 🚀 **病毒傳播與分享顧問**：免後端 UTF-8 Base64 `#deck=` 分享＋`navigator.share`（含 `file://` 防洩漏本機路徑）是本案最亮眼的傳播引擎！可惜目前點兩次同一個連結會塞進重複牌組，也沒辦法在匯入前看一眼「牌組名稱與卡數」並選擇覆蓋或另存。
- 😈 **魔鬼代言人**：你表面寫著 `Good · 1 day`、`Easy · 4 days`，程式碼裡卻連 `Date.now()` 到期比較都沒有！一個衝著「SM-2 記憶法」來背單字的用戶，明天打開發現全部卡片照樣從頭來過，或按完 `Good` 後 `To Review` 永遠歸零，信任感當場歸零。
- 🎯 **領域／目標族群專家**：背單字高頻剛需是「翻卡／換卡時自動發音」和「測驗答錯自動丟回重背」。現在每次換新卡都要手動按一下小小的 `Speak`（或按 `S`），四選一答錯也沒進待加強清單，這會讓語言學習者刷起來少了一半爽感。

> **⚡ 評審團觀點衝突點**：
> **✂️ 減法極簡師** 主張首屏應該把一切設定與備份拔除、連模式切換與濾鏡都盡量收簡；但 **🎯 領域專家** 反對砍掉 `To Review` 與 `Swap`，並強烈要求在卡面上多一個「自動朗讀」開關。
> **共識解方**：保留 `To Review` 與 `Swap` 在學習工作區，但把 `JSON Backup`、還原與「自動朗讀」等偏好設定移入「？」或牌組設定，卡面本身只維持純淨讀寫與發音。

---

## 4. 🏆 Top 3 最該改的高槓桿升級建議

1. **補齊真實 SM-2 `dueAt` 時間戳，並讓 4-Choice 錯題回寫進度**（投入小 × 爽度與可信度最高）
   - **位置**：`app.js` 的 `sanitizeDeck()`、`computeNextInterval()`、`gradeCurrentCard()`、`getFocusCards()` 與 `handleQuizAnswer()`。
   - **改法**：為卡片新增 `dueAt`（毫秒時間戳）；評分 `good` / `easy` 時依 `interval` 寫入未來到期時間，`getFocusCards()` 改抓「新卡 + `again` + `dueAt <= Date.now()` 到期卡」；4-Choice 答錯自動把該卡設為 `again`，讓四選一不只是小遊戲，而是真正推進記憶排程。
2. **收斂頂部與搬移備份入口，解放首屏 80/20 空間**（投入小 × 視覺清爽度暴增）
   - **位置**：`index.html` 的 `.topbar-actions`（移除 `#btnBackup`）、`#createModal`（移出 `#inputImportJson`）、`#helpDialog`（放入成對的「匯出備份檔 / 從備份檔還原」）。
   - **文案與配置**：去掉工程師詞彙 `JSON Backup` 與 `.card-footer-hint` 裡的 `SM-2`，改用白話文「匯出備份檔」、「從備份還原」與「點卡片翻回正面，或依記憶程度評分」。同時將 `.topbar` 的 `--top-gap` 在一般視窗縮小，讓手機首屏 100% 聚焦在卡片本體與底部大按鈕。
3. **統一 `#manageModal` 儲存模型＋消除 `window.confirm` 與重複匯入**（投入中 × 徹底消滅錯愕感）
   - **位置**：`app.js` 與 `index.html` 的 `#manageModal`、`#btnDeleteDeck`、`checkSharedHash()`。
   - **改法**：將 `#manageDeckName` 與 `#manageDeckLang` 改為 `change` / `blur` 即時驗證儲存，拿掉令人困惑的「Save changes」按鈕（只留單純的「完成／關閉」）；`#btnDeleteDeck` 改用與重設進度一致的兩段式確認膠囊（「再按一次確認刪除」），別再用原生 `window.confirm`；`checkSharedHash()` 匯入前先比對同名或同內容牌組，避免重複連結產生分身牌組。

---

## 5. 💎 最值得保留、千萬別改壞的原亮點

- **3D 翻卡防閃現答案技巧**（`app.js` `renderFlashcard()` 搭配 `.flashcard.no-transition` + `void fc.offsetWidth` + `requestAnimationFrame`）：評分切下一張時絕對不會在 0.54 秒動畫中途偷洩下一題答案，手感極度可靠。
- **正反互換（`Swap`）防爆雷設計**：反轉刷題時精準隱藏正面的音標 `#cardPhonetic` 與朗讀鈕 `#btnSpeakFront`，並在背面整合顯示音標與例句，真正懂背單字的人才會設計出這種細節。
- **免後端 URL Hash 分享＋`file://` 淨化保護**（`encodeDeckToHash` 與 `btnShareDeck`）：優先走原生 `navigator.share`、取消時靜默不吵人、離線單檔下不會洩漏本機 `file://` 路徑而自動轉回正式網址，這是非常成熟的作品級思維。
- **極致防禦性前端與無障礙底座**：`schemaVersion: 1` 舊版無痛遷移與損毀 JSON 降級、無 `location.reload` 的全域錯誤自救橫幅 `#errorBanner`、實測 ≥ `5.2:1` 的 WCAG AA 配色與單卡行內編輯按 `Esc` 不誤關整個視窗，全部都是可直接沿用的黃金資產。

---

## 6. 📋 給開發窗口的討論起手式（精準改版指令）

> 請針對 `flash-deck` 目前的 `v003 · Beta` 進行一次精準打磨（不動核心架構與既有防禦底座）：
> 1. **讓 SM-2 名實相符**：在 `app.js` 卡片結構補上選填的 `dueAt` 時間戳記（相容舊版 `schemaVersion: 1` 匯入與遷移），依 `interval` 計算實際到期日；`To Review` 改為篩選新卡、`again` 與已到期卡片，並讓 `4-Choice` 答錯時自動將該卡標記為 `again`。
> 2. **首屏 80/20 減法與備份動線合一**：將首頁右上角的 `#btnBackup`（JSON 備份）與躲在 `#createModal` 左下角的 `#inputImportJson`（匯入還原）一起收進 `#helpDialog` 內的「資料備份與還原」區塊，改用白話文案；縮減 `.topbar` 過度留白並去掉背景點陣、紫藍漸層與背面橫線，將品牌與版本／`by TaiOne` 改為同列純文字。
> 3. **消除管理彈窗割裂與分享重複**：在 `#manageModal` 讓牌組名稱與語言改為即時儲存（移除「Save changes」與即時加刪卡之間的雙重標準），`#btnDeleteDeck` 改用不阻塞頁面的兩段式確認取代 `window.confirm`；並在 `checkSharedHash()` 加入重複牌組檢查，避免同一條 `#deck=` 連結反覆點開產生多個同名副本。
> 討論定案並調整完畢後，請跑一次 `node --test tools/verify.mjs` 與 `node tools/smoke.mjs` 確認 18 語系等鍵與手機/桌機無溢位即可。
