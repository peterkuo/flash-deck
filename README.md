# FlashDeck

[Open FlashDeck](https://peterkuo.github.io/flash-deck/) · [More apps by TaiOne](https://peterkuo.github.io/webApps/)

A minimalist, ad-free, paywall-free flashcard box for phones, tablets, and desktops — **currently released as `v004 · Beta`**. Open and start studying immediately with two preloaded decks, or paste any list of terms to create your own deck in seconds.

## Features

- **3D Flashcards + SM-2 Scheduling**: Flip cards smoothly by clicking or pressing `Space`, then grade recall with **Again** (`1`, requeued in 1 min), **Good** (`2`, 1 day+), or **Easy** (`3`, 4 days+) backed by real `dueAt` timestamps. Toggle **To Review** to focus on *New*, *Relearning*, and *Due* cards, or toggle **Swap** to study back-to-front (hiding front pronunciation/phonetics to prevent spoilers).
- **4-Choice Quiz**: Unlimited practice with live combo and accuracy tracking (`1`–`4` or `A`–`D` shortcuts). Missed answers automatically mark the card for relearning (`again`); respects both **To Review** filtering and **Swap** direction; mini decks (1–3 cards) automatically pull safe distractors so quizzes never break.
- **Pair Match**: Timed elimination board (3 columns on desktop, 2 columns on mobile) with mistake counting.
- **Paste to Create & Manage Decks**: Paste multi-line text separated by comma, full-width comma, Tab, or colon (optional 3rd column for an example). Click **Edit** to rename a deck, change speech language, add, **inline-edit**, or remove individual cards (preserving SM-2 intervals), reset progress, restore preloaded sample decks, or delete a deck.
- **Native Pronunciation**: Uses the browser's built-in Web Speech API (`S` shortcut on desktop), with graceful fallback toast when unavailable.
- **Zero-Backend Sharing & Backup**: Click **Share** to open the native share sheet (`navigator.share`) or copy a clean UTF-8 Base64 `#deck=` link (1.8s toast, no tracking params or local paths) — recipients import the deck automatically (with duplicate detection) and the hash clears cleanly. Export or restore everything anytime inside **? → Backup & restore** (recommended on iOS Safari).
- **Resilient & Accessible Baseline**: Versioned `localStorage` (`schemaVersion: 1`) with corrupt-JSON recovery, global `error`/`unhandledrejection` escape hatch, WCAG AA contrast, ≥ 44×44px touch targets, `prefers-reduced-motion` support, one-tap Undo for progress resets, and keyboard shortcuts (`?` Help, `Esc` close, `Ctrl/⌘+S` offline HTML).

## Privacy & Page Views

All decks, cards, and study progress stay strictly inside your browser's local storage. No account, no server, and no card data ever leave your device.

On the official site, [GoatCounter](https://www.goatcounter.com/help/privacy) counts online page visits under the fixed path `/flash-deck/`. The request uses a fixed title and a random cache buster, excluding URL parameters, hash fragments (`#deck=...`), card contents, and user actions. Local previews, offline launches, and downloaded HTML files skip counting.

## Updates and Offline Use

- **Browser tabs** check for a new release on open or reload.
- **Installed Home Screen apps** stay isolated until you open **? → Check for updates and install**.
- **Offline HTML**: Use `Ctrl+S`, `⌘S`, or **? → Download offline HTML** to save a standalone single-file copy. Downloaded files stay fixed at their saved version.
- **Install**: On iPhone/iPad, use Safari → Share → Add to Home Screen. On Android, use Chrome → ⋮ → Install or Add to Home screen.

## Languages

Automatic mode follows your browser's primary language (`navigator.languages[0]`) and falls back to English. The `webapp-kit` shell, FlashDeck UI strings (`appCopy`), and public directory names are all fully translated across **18 languages** (including Arabic RTL layout).

## Known Limitations

- Speech synthesis voices depend on your OS and browser (iOS/Android/desktop).
- iOS Safari may evict site storage after extended inactivity — use **JSON Backup** periodically.
- Very large decks (100+ cards) may exceed URL length limits in some messaging apps when sharing via `#deck=` link; use JSON export for large libraries.

## Development

Use Node.js 22.15+ or 24+ and Git from the project root.

```sh
node tools/icons.mjs
node tools/prepare-preview.mjs
node --test tools/verify.mjs
node tools/preview.mjs
```

Before releasing, fill all 18 localized names in `tools/directory-names.json`, verify `offline.html` is up to date, and run `node tools/publish.mjs` on a clean `main` branch.

## Author and License

I write under the pen name TaiOne, which sounds like Taiwan. If these little tools make your day a bit easier, I hope they’ll bring Taiwan a little closer to your heart.

[MIT License](LICENSE) · [Rights](docs/RIGHTS.md) · [Handoff](docs/HANDOFF.md)
