# flash-deck 素材與授權

起始程式、通用翻譯與工具來自本機 `webapp-kit`，包含既有 MIT 授權的共用部分，保留原聲明。TaiOne 僅作個人筆名，商標已查核過，不再重複查核。

| 內容與來源 | 權利人與授權 | 修改與散布條件 | 聲明位置及查核日期 |
| --- | --- | --- | --- |
| FlashDeck 核心程式（`index.html`、`style.css`、`app.js`、`locales.js`） | TaiOne · MIT License | 自由使用、修改、散布，須保留授權與著作權聲明 | `LICENSE`、`offline.html`、2026-12-25 |
| 原創圖示（`tools/icons.mjs` → `icons/app-180.png`、`192.png`、`512.png`） | TaiOne · MIT License（純 Node.js PNG 繪製，零外部圖片或字型） | 同 MIT | `LICENSE`、2026-12-25 |
| 內建介面 icon（SVG 幾何線條） | TaiOne 自繪簡約線條 SVG | 同 MIT | `index.html`、2026-12-25 |
| 預載示範牌組（多益高頻 8 字、日旅短句 6 句） | 本專案原創編寫教學範例，無抄襲外部付費題庫 | 同 MIT | `app.js`、2026-12-25 |
| 字型 | 系統預設字型堆疊（零外部 CDN 字型檔） | 作業系統提供，未打包散布字型檔 | `style.css`、2026-12-25 |
| 語音朗讀 | 瀏覽器原生 Web Speech API | 執行期由使用者瀏覽器提供，零第三方 TTS API | `app.js`、2026-12-25 |

## 歷史版本

每次封存核對原版 `LICENSE`、第三方素材與再散布條件，保留原始署名及完整授權。封存自乾淨的單檔，為隔離偏好、限制連線與下載加入必要程式，僅白名單放行 R042 手動點擊之公開清單連結（`https://peterkuo.github.io/webApps/`），不載入統計或任何其他外部資源。

## 瀏覽統計（2026-12-25）

正式站以 [GoatCounter 計數端點](https://www.goatcounter.com/help/pixel) 統計連線瀏覽，路徑固定為 `/flash-deck/`，未散布第三方統計程式。排除網址參數、Hash 片段（`#deck=...`）、卡片內容、操作與輸入。見[隱私說明](https://www.goatcounter.com/help/privacy)與[使用條款](https://www.goatcounter.com/help/terms)。本機預覽、離線啟動與下載單檔不啟用。
