'use strict';

(() => {
  const LANG_KEY = 'flash-deck.language';
  const STATE_KEY = 'flash-deck.state';
  const SCHEMA_VERSION = 1;
  const MAX_IMPORT_CARDS = 200;
  const MAX_DECKS = 50;

  const el = id => document.getElementById(id);
  const languageSelect = el('language');
  const helpDialog = el('helpDialog');

  // --- Language detection (languages.md priority) ---
  let langChoice = matchLanguage(new URLSearchParams(location.search).get('lang'));
  try { langChoice ||= matchLanguage(localStorage.getItem(LANG_KEY)); } catch {}
  let currentLang = langChoice || detectLanguage(navigator.languages, navigator.language);

  function t(key, vars) {
    const ui = (typeof appCopy !== 'undefined' && appCopy[currentLang]) || null;
    const dict = messages[currentLang] || messages.en;
    const enUi = typeof appCopy !== 'undefined' ? appCopy.en : {};
    let out = (ui && Object.hasOwn(ui, key) ? ui[key] : null)
      || (Object.hasOwn(dict, key) ? dict[key] : null)
      || (Object.hasOwn(enUi, key) ? enUi[key] : null)
      || messages.en[key]
      || key;
    if (vars && typeof out === 'string') {
      for (const [k, v] of Object.entries(vars)) out = out.replaceAll('{' + k + '}', String(v));
    }
    return out;
  }

  const DAY_MS = 86400000;
  const AGAIN_MS = 60000;

  // --- Default curated decks ---
  function getDefaultDecks() {
    return [
      {
        id: 'deck-toeic',
        name: '多益/托福高頻單字',
        nameEn: 'TOEIC / TOEFL High-Freq',
        lang: 'en-US',
        cards: [
          { id: 't1', term: 'ubiquitous', phonetic: '/juːˈbɪk.wɪ.təs/ · adj.', meaning: '無所不在的、普遍存在的', meaningEn: 'present, appearing, or found everywhere', example: 'Smartphones have become ubiquitous in modern daily life.', ef: 2.5, interval: 0, reps: 0, status: 'new', dueAt: 0 },
          { id: 't2', term: 'mitigate', phonetic: '/ˈmɪt.ɪ.ɡeɪt/ · v.', meaning: '減輕、緩和（風險或傷害）', meaningEn: 'make less severe, serious, or painful', example: 'We implemented regular backups to mitigate data loss.', ef: 2.5, interval: 0, reps: 0, status: 'new', dueAt: 0 },
          { id: 't3', term: 'pragmatic', phonetic: '/præɡˈmæt.ɪk/ · adj.', meaning: '務實的、講求實效的', meaningEn: 'dealing with things sensibly and practically', example: 'She took a pragmatic approach to solving the budget issue.', ef: 2.5, interval: 0, reps: 0, status: 'new', dueAt: 0 },
          { id: 't4', term: 'unprecedented', phonetic: '/ʌnˈpres.ɪ.den.tɪd/ · adj.', meaning: '史無前例的、空前的', meaningEn: 'never done or known before', example: 'The launch achieved unprecedented demand within hours.', ef: 2.5, interval: 0, reps: 0, status: 'new', dueAt: 0 },
          { id: 't5', term: 'streamline', phonetic: '/ˈstriːm.laɪn/ · v.', meaning: '精簡、優化流程', meaningEn: 'make a process more efficient and simpler', example: 'The new tool helps teams streamline weekly reporting.', ef: 2.5, interval: 0, reps: 0, status: 'new', dueAt: 0 },
          { id: 't6', term: 'resilient', phonetic: '/rɪˈzɪl.jənt/ · adj.', meaning: '有韌性的、能迅速復原的', meaningEn: 'able to recover quickly from difficulties', example: 'A resilient supply chain adapts quickly to disruptions.', ef: 2.5, interval: 0, reps: 0, status: 'new', dueAt: 0 },
          { id: 't7', term: 'discrepancy', phonetic: '/dɪˈskrep.ən.si/ · n.', meaning: '差異、出入、不一致', meaningEn: 'a lack of compatibility or similarity', example: 'Accounting flagged a minor discrepancy in the invoice.', ef: 2.5, interval: 0, reps: 0, status: 'new', dueAt: 0 },
          { id: 't8', term: 'feasible', phonetic: '/ˈfiː.zə.bəl/ · adj.', meaning: '可行的、切實可行的', meaningEn: 'possible and practical to do easily', example: 'Shipping the first version in two weeks is feasible.', ef: 2.5, interval: 0, reps: 0, status: 'new', dueAt: 0 }
        ]
      },
      {
        id: 'deck-jp',
        name: '日本旅遊必背短句',
        nameEn: 'Japan Travel Phrases',
        lang: 'ja-JP',
        cards: [
          { id: 'j1', term: 'すみません、メニューをください', phonetic: 'Sumimasen, menyū o kudasai', meaning: '不好意思，請給我菜單', meaningEn: 'Excuse me, may I see the menu?', example: 'Useful when seated at a restaurant.', ef: 2.5, interval: 0, reps: 0, status: 'new', dueAt: 0 },
          { id: 'j2', term: 'お会計をお願いします', phonetic: 'Okaikei o onegaishimasu', meaning: '麻煩請幫我結帳', meaningEn: 'Check, please.', example: 'Say this when ready to pay after dining.', ef: 2.5, interval: 0, reps: 0, status: 'new', dueAt: 0 },
          { id: 'j3', term: 'クレジットカードは使えますか？', phonetic: 'Kurejitto kādo wa tsukaemasu ka?', meaning: '請問可以刷信用卡嗎？', meaningEn: 'Do you accept credit cards?', example: 'Confirm payment method before checkout.', ef: 2.5, interval: 0, reps: 0, status: 'new', dueAt: 0 },
          { id: 'j4', term: 'おすすめは何ですか？', phonetic: 'Osusume wa nan desu ka?', meaning: '請問有什麼推薦的嗎？', meaningEn: 'What do you recommend?', example: 'Great for izakayas and ramen shops.', ef: 2.5, interval: 0, reps: 0, status: 'new', dueAt: 0 },
          { id: 'j5', term: '免税はできますか？', phonetic: 'Menzei wa dekimasu ka?', meaning: '請問可以辦理退稅嗎？', meaningEn: 'Is tax-free shopping available?', example: 'Handy at drugstores and department stores.', ef: 2.5, interval: 0, reps: 0, status: 'new', dueAt: 0 },
          { id: 'j6', term: '駅はどこですか？', phonetic: 'Eki wa doko desu ka?', meaning: '請問車站在哪裡？', meaningEn: 'Where is the station?', example: 'Add “sumimasen” in front when asking directions.', ef: 2.5, interval: 0, reps: 0, status: 'new', dueAt: 0 }
        ]
      }
    ];
  }

  // --- Runtime state ---
  const state = {
    activeDeckId: 'deck-toeic',
    mode: 'flashcard',
    studyFilter: 'all',
    swapSides: false,
    decks: getDefaultDecks()
  };

  let editingCardId = null;
  let resetUndoSnapshot = null;
  let deleteConfirmTimer = null;
  let deleteConfirmArmed = false;
  let errorShown = false;
  let flashSession = { queue: [], totalInitial: 0, reviewedCount: 0, easyCount: 0, isFlipped: false };
  let quizSession = { questions: [], index: 0, score: 0, combo: 0, maxCombo: 0, answered: false, nextTimer: null };
  let matchSession = { tiles: [], totalPairs: 0, selected: null, matchedIds: new Set(), mistakes: 0, startTime: 0, elapsedSec: 0, locked: false, timerId: null };
  let toastTimer = null;

  // --- Global error escape hatch (friendly self-rescue without blank screen) ---
  function showErrorBanner() {
    if (errorShown) return;
    const banner = el('errorBanner');
    if (!banner) return;
    errorShown = true;
    banner.hidden = false;
  }

  window.addEventListener('error', ev => {
    const msg = String(ev?.message || '');
    if (/ResizeObserver loop/i.test(msg)) return;
    showErrorBanner();
  });

  window.addEventListener('unhandledrejection', () => {
    showErrorBanner();
  });

  // Exposed for site.js manual update guard
  window.flashDeckIsBusy = () => {
    const createOpen = !el('createModal').hidden;
    const manageOpen = !el('manageModal').hidden;
    const quizActive = state.mode === 'quiz' && quizSession.index > 0 && quizSession.index < quizSession.questions.length;
    const matchActive = state.mode === 'match' && matchSession.matchedIds.size > 0 && matchSession.matchedIds.size < matchSession.totalPairs;
    return createOpen || manageOpen || quizActive || matchActive;
  };

  // --- Helpers ---
  function showToast(msg, durationMs = 1800) {
    if (blocked) {
      msg = t('writeConflict');
      durationMs = 6000;
    }
    const node = el('toast');
    if (!node) return;
    node.textContent = msg;
    try { node.showPopover?.(); } catch {}
    node.classList.add('show');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => {
      node.classList.remove('show');
      setTimeout(() => {
        if (!node.classList.contains('show')) {
          try { node.hidePopover?.(); } catch {}
        }
      }, 240);
    }, durationMs);
  }

  function sanitizeText(val, maxLen) {
    return typeof val === 'string' ? val.trim().slice(0, maxLen) : '';
  }

  function sanitizeDeck(raw, fallbackId) {
    if (!raw || typeof raw !== 'object') return null;
    const name = sanitizeText(raw.name, 60);
    if (!name || !Array.isArray(raw.cards)) return null;
    const allowedLangs = ['en-US', 'ja-JP', 'zh-TW', 'ko-KR', 'fr-FR', 'de-DE', 'es-ES'];
    const lang = allowedLangs.includes(raw.lang) ? raw.lang : 'en-US';
    const deckId = sanitizeText(raw.id, 64) || fallbackId || ('deck-' + Date.now());
    const cards = [];
    for (let i = 0; i < Math.min(raw.cards.length, MAX_IMPORT_CARDS); i++) {
      const c = raw.cards[i];
      if (!c || typeof c !== 'object') continue;
      const term = sanitizeText(c.term, 140);
      const meaning = sanitizeText(c.meaning, 200);
      if (!term || !meaning) continue;
      cards.push({
        id: sanitizeText(c.id, 64) || (deckId + '-c' + i),
        term,
        phonetic: sanitizeText(c.phonetic, 120),
        meaning,
        meaningEn: sanitizeText(c.meaningEn, 200),
        example: sanitizeText(c.example, 260),
        ef: typeof c.ef === 'number' && Number.isFinite(c.ef) ? Math.min(3.0, Math.max(1.3, c.ef)) : 2.5,
        interval: typeof c.interval === 'number' && Number.isFinite(c.interval) && c.interval >= 0 ? Math.round(c.interval) : 0,
        reps: typeof c.reps === 'number' && Number.isFinite(c.reps) && c.reps >= 0 ? Math.round(c.reps) : 0,
        status: ['new', 'again', 'good', 'mastered'].includes(c.status) ? c.status : 'new',
        dueAt: typeof c.dueAt === 'number' && Number.isFinite(c.dueAt) && c.dueAt >= 0 ? Math.round(c.dueAt) : 0
      });
    }
    if (cards.length === 0) return null;
    return {
      id: deckId,
      name,
      nameEn: sanitizeText(raw.nameEn, 60),
      lang,
      cards
    };
  }

  // Keep a short-lived revision marker while other tabs receive the storage
  // event. An out-of-date tab must never overwrite a more recent revision.
  function serialized(key, action) {
    if (!navigator.locks?.request) return Promise.resolve().then(action);
    const marker = key + ':saved:';
    const delay = ms => new Promise(resolve => setTimeout(resolve, ms));
    return navigator.locks.request(key, async () => {
      const { held } = await navigator.locks.query();
      const latest = Math.max(0, ...held.filter(l => l.name.startsWith(marker))
        .map(l => Number(l.name.slice(marker.length))));
      if (latest) {
        for (let i = 0; i < 10; i++) {
          let current;
          try { current = JSON.parse(localStorage.getItem(key)); }
          catch { return null; }
          if (current?.revision >= latest) break;
          if (i === 9) return null;
          await delay(10);
        }
      }
      const result = action();
      if (result?.revision) {
        await new Promise(resolve => {
          navigator.locks.request(marker + result.revision, {mode:'shared'}, () => {
            resolve();
            return delay(1000);
          }).catch(resolve);
        });
      }
      return result;
    });
  }




  let baseline = null;
  let writing = 0;
  let generation = 0;
  let blocked = false;
  const uniqueDeckId = prefix => prefix + (globalThis.crypto?.randomUUID?.() ||
    Date.now() + '-' + Math.random().toString(36).slice(2));

  // Only an independent new deck can rebase. Never overwrite another
  // tab's edits, deletion, progress or import using an old snapshot.
  function saveState(added = null) {
    const payload = {
      schemaVersion: SCHEMA_VERSION,
      activeDeckId: state.activeDeckId,
      studyFilter: state.studyFilter,
      swapSides: state.swapSides,
      decks: state.decks
    };
    const draft = JSON.stringify(payload);
    const generationAtStart = generation;
    writing++;
    return serialized(STATE_KEY, () => {
      if (blocked || generation !== generationAtStart) return null;
      let raw, saved, next;
      try {
        raw = localStorage.getItem(STATE_KEY);
        saved = JSON.parse(raw);
        next = JSON.parse(draft);
      } catch { return null; }
      const stale = raw !== baseline;
      if (stale) {
        if (!added || !Array.isArray(saved?.decks) ||
            saved.decks.some(d => d.id === added.id)) return null;
        next = {...saved, decks:[...saved.decks, added], activeDeckId:added.id};
      }
      if (next.decks.length > MAX_DECKS) return null;
      const revision = (Number.isSafeInteger(saved?.revision) ? saved.revision : 0) + 1;
      const text = JSON.stringify({...next, revision});
      try { localStorage.setItem(STATE_KEY, text); } catch { return null; }
      baseline = text;
      if (stale) {
        generation++;
        state.decks = next.decks.map((d,i)=>sanitizeDeck(d,'saved-'+i)).filter(Boolean);
        state.studyFilter = next.studyFilter === 'focus' ? 'focus' : 'all';
        state.swapSides = !!next.swapSides;
        renderDeckList();
      }
      return { revision };
    }).catch(() => null).then(result => {
      writing--;
      if (!result) {
        blocked = true;
        showToast(t('writeConflict'), 6000);
      }
      return !!result;
    });
  }


  function loadState() {
    try {
      const raw = localStorage.getItem(STATE_KEY);
      baseline = raw;
      if (!raw) return;
      const parsed = JSON.parse(raw);
      if (!parsed || typeof parsed !== 'object' || !Array.isArray(parsed.decks)) return;
      // Seamless migration from legacy payloads lacking schemaVersion (v0 -> v1).
      const cleanDecks = parsed.decks.slice(0, MAX_DECKS).map((d, i) => sanitizeDeck(d, 'saved-' + i)).filter(Boolean);
      if (cleanDecks.length > 0) {
        state.decks = cleanDecks;
        state.activeDeckId = cleanDecks.some(d => d.id === parsed.activeDeckId) ? parsed.activeDeckId : cleanDecks[0].id;
      } else {
        state.decks = getDefaultDecks();
        state.activeDeckId = state.decks[0].id;
      }
      if (parsed.studyFilter === 'all' || parsed.studyFilter === 'focus') {
        state.studyFilter = parsed.studyFilter;
      }
      if (typeof parsed.swapSides === 'boolean') {
        state.swapSides = parsed.swapSides;
      }
    } catch {
      state.decks = getDefaultDecks();
      state.activeDeckId = state.decks[0].id;
    }
  }

  function isCardDue(card, now = Date.now()) {
    if (card.status === 'new' || card.status === 'again') return true;
    return typeof card.dueAt === 'number' && card.dueAt > 0 && card.dueAt <= now;
  }

  function getFocusCards(deck) {
    const now = Date.now();
    return deck.cards.filter(c => isCardDue(c, now));
  }

  function getFilteredCards(deck) {
    return state.studyFilter === 'focus' ? getFocusCards(deck) : deck.cards;
  }

  function getPromptText(card) {
    return state.swapSides ? getCardMeaning(card) : card.term;
  }

  function getAnswerText(card) {
    return state.swapSides ? card.term : getCardMeaning(card);
  }

  function updateStudyOptionsUI() {
    const optionsRow = el('studyOptions');
    if (optionsRow) optionsRow.hidden = state.mode === 'match';
    const deck = getActiveDeck();
    const focusCount = getFocusCards(deck).length;
    const badge = el('focusCountBadge');
    if (badge) badge.textContent = String(focusCount);
    const btnAll = el('btnFilterAll');
    const btnFocus = el('btnFilterFocus');
    const btnSwap = el('btnSwapSides');
    if (btnAll) {
      const on = state.studyFilter === 'all';
      btnAll.classList.toggle('active', on);
      btnAll.setAttribute('aria-pressed', String(on));
    }
    if (btnFocus) {
      const on = state.studyFilter === 'focus';
      btnFocus.classList.toggle('active', on);
      btnFocus.setAttribute('aria-pressed', String(on));
    }
    if (btnSwap) {
      btnSwap.classList.toggle('active', state.swapSides);
      btnSwap.setAttribute('aria-pressed', String(state.swapSides));
    }
  }

  function getActiveDeck() {
    return state.decks.find(d => d.id === state.activeDeckId) || state.decks[0];
  }

  function getDeckDisplayName(deck) {
    if (currentLang !== 'zh-TW' && currentLang !== 'zh-CN' && deck.nameEn) return deck.nameEn;
    return deck.name;
  }

  function getCardMeaning(card) {
    if (currentLang !== 'zh-TW' && currentLang !== 'zh-CN' && card.meaningEn) return card.meaningEn;
    return card.meaning;
  }

  function shuffle(arr) {
    const out = arr.slice();
    for (let i = out.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      const tmp = out[i];
      out[i] = out[j];
      out[j] = tmp;
    }
    return out;
  }

  function makeNode(tag, className, text) {
    const node = document.createElement(tag);
    if (className) node.className = className;
    if (text !== undefined) node.textContent = text;
    return node;
  }

  // --- Zero-backend URL Hash deck sharing ---
  function encodeDeckToHash(deck) {
    const payload = {
      n: deck.name,
      e: deck.nameEn || '',
      l: deck.lang || 'en-US',
      c: deck.cards.slice(0, MAX_IMPORT_CARDS).map(c => [c.term, c.meaning, c.example || '', c.phonetic || '', c.meaningEn || ''])
    };
    const bytes = new TextEncoder().encode(JSON.stringify(payload));
    let bin = '';
    for (let i = 0; i < bytes.length; i++) bin += String.fromCharCode(bytes[i]);
    return '#deck=' + encodeURIComponent(btoa(bin));
  }

  function checkSharedHash() {
    const hash = location.hash || '';
    if (!hash.startsWith('#deck=')) return;
    try {
      const b64 = decodeURIComponent(hash.slice(6));
      if (b64.length > 60000) throw Error('payload-too-large');
      const bin = atob(b64);
      const bytes = new Uint8Array(bin.length);
      for (let i = 0; i < bin.length; i++) bytes[i] = bin.charCodeAt(i);
      const payload = JSON.parse(new TextDecoder().decode(bytes));
      if (!payload || !payload.n || !Array.isArray(payload.c)) throw Error('invalid');
      const newId = uniqueDeckId('shared-');
      const rawDeck = {
        id: newId,
        name: payload.n,
        nameEn: payload.e || '',
        lang: payload.l || 'en-US',
        cards: payload.c.map((row, idx) => ({
          id: newId + '-' + idx,
          term: Array.isArray(row) ? row[0] : '',
          meaning: Array.isArray(row) ? row[1] : '',
          example: Array.isArray(row) ? row[2] : '',
          phonetic: Array.isArray(row) ? row[3] : '',
          meaningEn: Array.isArray(row) ? row[4] : ''
        }))
      };
      const clean = sanitizeDeck(rawDeck, newId);
      if (!clean) throw Error('empty');
      const existing = state.decks.find(d =>
        d.name === clean.name &&
        d.cards.length === clean.cards.length &&
        d.cards.every((c, idx) => c.term === clean.cards[idx].term && c.meaning === clean.cards[idx].meaning)
      );
      if (existing) {
        state.activeDeckId = existing.id;
        saveState();
        history.replaceState(null, '', location.pathname + location.search);
        setTimeout(() => showToast(t('toastShareDuplicate', { name: getDeckDisplayName(existing) })), 260);
        return;
      }
      state.decks.push(clean);
      state.activeDeckId = clean.id;
      saveState(clean);
      history.replaceState(null, '', location.pathname + location.search);
      setTimeout(() => showToast(t('toastShareImport', { name: clean.name, n: clean.cards.length })), 260);
    } catch {
      history.replaceState(null, '', location.pathname + location.search);
      setTimeout(() => showToast(t('toastShareInvalid')), 260);
    }
  }

  // --- Web Speech API ---
  function speakText(text, lang, btnEl) {
    if (!('speechSynthesis' in window) || typeof SpeechSynthesisUtterance === 'undefined') {
      showToast(t('toastNoSpeech'));
      return;
    }
    try {
      window.speechSynthesis.cancel();
      const utter = new SpeechSynthesisUtterance(text);
      utter.lang = lang || 'en-US';
      utter.rate = lang === 'ja-JP' ? 0.92 : 0.96;
      if (btnEl) {
        btnEl.classList.add('speaking');
        const clear = () => btnEl.classList.remove('speaking');
        utter.onend = clear;
        utter.onerror = clear;
      }
      window.speechSynthesis.speak(utter);
    } catch {
      if (btnEl) btnEl.classList.remove('speaking');
      showToast(t('toastNoSpeech'));
    }
  }

  // --- Translation ---
  function translate() {
    currentLang = langChoice || detectLanguage(navigator.languages, navigator.language);
    const dict = messages[currentLang] || messages.en;
    document.documentElement.lang = currentLang;
    document.documentElement.dir = currentLang === 'ar' ? 'rtl' : 'ltr';
    document.title = t('appName');
    const appleTitle = document.querySelector('meta[name="apple-mobile-web-app-title"]');
    if (appleTitle) appleTitle.setAttribute('content', t('appName'));

    languageSelect.options[0].textContent = dict.auto;
    languageSelect.value = langChoice || 'auto';
    el('language').setAttribute('aria-label', dict.language);
    el('help').setAttribute('aria-label', dict.help);
    el('close').setAttribute('aria-label', dict.close);
    const copyClose = el('copyShareClose');
    if (copyClose) copyClose.setAttribute('aria-label', dict.close);
    el('btnCloseCreate').setAttribute('aria-label', dict.close);
    el('btnCloseManage').setAttribute('aria-label', dict.close);
    el('btnBackup').setAttribute('aria-label', t('backupBtn'));
    el('btnBackup').title = t('backupBtn');
    el('btnManageDeck').setAttribute('aria-label', t('manageBtn'));
    el('btnManageDeck').title = t('manageBtn');
    el('btnShareDeck').setAttribute('aria-label', t('shareBtn'));
    el('btnShareDeck').title = t('shareBtn');
    el('btnSpeakFront').setAttribute('aria-label', t('speakBtn'));
    el('btnSpeakBack').setAttribute('aria-label', t('speakBtn'));
    el('btnFilterFocus').setAttribute('aria-label', t('filterFocusAria'));
    el('btnFilterFocus').title = t('filterFocusAria');
    el('btnSwapSides').setAttribute('aria-label', t('swapSidesAria'));
    el('btnSwapSides').title = t('swapSidesAria');
    el('filterGroup').setAttribute('aria-label', t('filterFocusAria'));
    const otherLink = el('otherAppsLink');
    if (otherLink) otherLink.setAttribute('aria-label', t('otherAppsLabel'));
    const errDismiss = el('btnErrorDismiss');
    if (errDismiss) errDismiss.setAttribute('aria-label', t('errorDismissBtn'));

    el('inputDeckName').placeholder = t('deckNamePh');
    el('inputBulkText').placeholder = t('bulkPh');
    el('addCardTerm').placeholder = t('addTermPh');
    el('addCardMeaning').placeholder = t('addMeaningPh');
    el('addCardExample').placeholder = t('addExamplePh');

    for (const node of document.querySelectorAll('[data-text]')) {
      const key = node.dataset.text;
      if (key === 'browserUpdates' && typeof installedMode !== 'undefined' && installedMode) {
        node.textContent = dict.updates;
      } else {
        node.textContent = t(key);
      }
    }

    renderDeckList();
    updateStudyOptionsUI();
    renderCurrentMode();
    if (!el('createModal').hidden) updateParsePreview();
    if (!el('manageModal').hidden) renderManageModalList();
  }

  // --- Deck bar ---
  function renderDeckList() {
    const list = el('deckList');
    list.replaceChildren();
    for (const deck of state.decks) {
      const btn = makeNode('button', 'deck-chip' + (deck.id === state.activeDeckId ? ' active' : ''));
      btn.type = 'button';
      btn.setAttribute('role', 'listitem');
      btn.setAttribute('aria-pressed', String(deck.id === state.activeDeckId));
      const label = makeNode('span', '', getDeckDisplayName(deck));
      const count = makeNode('span', 'deck-count', String(deck.cards.length));
      btn.append(label, count);
      btn.addEventListener('click', () => {
        if (state.activeDeckId === deck.id) return;
        state.activeDeckId = deck.id;
        saveState();
        initActiveMode();
        renderDeckList();
      });
      list.appendChild(btn);
    }
  }

  function clearStatsAndAppend(items) {
    const row = el('statsRow');
    row.replaceChildren();
    for (const item of items) {
      const pill = makeNode('span', 'stat-pill' + (item.cls ? ' ' + item.cls : ''), item.text);
      row.appendChild(pill);
    }
  }

  // --- Mode 1: 3D Flashcards + SM-2 ---
  function computeNextInterval(card, grade) {
    let ef = card.ef || 2.5;
    let reps = card.reps || 0;
    let interval = card.interval || 0;
    if (grade === 'again') {
      reps = 0;
      interval = 0;
      ef = Math.max(1.3, ef - 0.2);
    } else if (grade === 'good') {
      reps += 1;
      interval = reps === 1 ? 1 : reps === 2 ? 3 : Math.round(Math.max(1, interval) * ef);
    } else if (grade === 'easy') {
      reps += 1;
      ef = Math.min(3.0, ef + 0.15);
      interval = reps === 1 ? 4 : Math.round(Math.max(2, interval) * ef * 1.3);
    }
    return { ef, reps, interval };
  }

  function initFlashcardSession() {
    const deck = getActiveDeck();
    const pool = getFilteredCards(deck);
    flashSession = {
      queue: pool.map(c => c.id),
      totalInitial: pool.length,
      reviewedCount: 0,
      easyCount: 0,
      isFlipped: false
    };
    updateStudyOptionsUI();
    renderFlashcard();
  }

  function renderCompleteCard(container, badgeText, title, sub, metrics, actions) {
    container.replaceChildren();
    const card = makeNode('div', 'complete-card');
    card.appendChild(makeNode('div', 'complete-badge', badgeText));
    card.appendChild(makeNode('div', 'complete-title', title));
    card.appendChild(makeNode('div', 'complete-sub', sub));
    const grid = makeNode('div', 'complete-metrics');
    for (const m of metrics) {
      const box = makeNode('div', 'metric-box');
      box.appendChild(makeNode('div', 'metric-val', m.val));
      box.appendChild(makeNode('div', 'metric-lbl', m.lbl));
      grid.appendChild(box);
    }
    card.appendChild(grid);
    const act = makeNode('div', 'complete-actions');
    for (const a of actions) {
      const btn = makeNode('button', a.cls, a.label);
      btn.type = 'button';
      if (a.id) btn.id = a.id;
      btn.addEventListener('click', a.onClick);
      act.appendChild(btn);
    }
    card.appendChild(act);
    container.appendChild(card);
  }

  function renderFlashcard() {
    updateStudyOptionsUI();
    const deck = getActiveDeck();
    const masteredCount = deck.cards.filter(c => c.status === 'mastered').length;
    const remaining = flashSession.queue.length;
    const done = Math.max(0, flashSession.totalInitial - remaining);
    const pct = flashSession.totalInitial ? Math.round((done / flashSession.totalInitial) * 100) : 100;
    el('progressFill').style.width = pct + '%';

    clearStatsAndAppend([
      { text: t('remainingStat') + ' ' + remaining + ' / ' + flashSession.totalInitial },
      { cls: 'mastered', text: '✓ ' + t('masteredStat') + ' ' + masteredCount + '/' + deck.cards.length }
    ]);

    if (flashSession.totalInitial === 0 && state.studyFilter === 'focus') {
      el('flashcardWorkspace').hidden = true;
      const doneWrap = el('flashcardComplete');
      doneWrap.hidden = false;
      renderCompleteCard(
        doneWrap,
        '✓',
        t('filterEmptyTitle'),
        t('filterEmptySub'),
        [
          { val: '0', lbl: t('statusAgain') },
          { val: '0', lbl: t('statusNew') },
          { val: Math.round((masteredCount / Math.max(1, deck.cards.length)) * 100) + '%', lbl: t('masteryLbl') }
        ],
        [
          { cls: 'btn-primary-sm', id: 'btnShowAllFromEmpty', label: t('showAllCardsBtn'), onClick: () => setStudyFilter('all') }
        ]
      );
      return;
    }

    if (remaining === 0) {
      el('flashcardWorkspace').hidden = true;
      const doneWrap = el('flashcardComplete');
      doneWrap.hidden = false;
      const masteryPct = Math.round((masteredCount / Math.max(1, deck.cards.length)) * 100);
      renderCompleteCard(
        doneWrap,
        '✓',
        t('sessionDoneTitle'),
        t('sessionDoneSub'),
        [
          { val: String(flashSession.reviewedCount), lbl: t('reviewedLbl') },
          { val: String(flashSession.easyCount), lbl: t('easyLbl') },
          { val: masteryPct + '%', lbl: t('masteryLbl') }
        ],
        [
          { cls: 'btn-outline', id: 'btnReviewAgain', label: t('reviewAgainBtn'), onClick: initFlashcardSession },
          { cls: 'btn-primary-sm', id: 'btnGoQuiz', label: t('goQuizBtn'), onClick: () => switchMode('quiz') }
        ]
      );
      return;
    }

    el('flashcardWorkspace').hidden = false;
    el('flashcardComplete').hidden = true;

    const card = deck.cards.find(c => c.id === flashSession.queue[0]) || deck.cards[0];
    const fc = el('flashcard');
    const wasFlipped = fc.classList.contains('flipped');
    flashSession.isFlipped = false;
    if (wasFlipped) {
      fc.classList.add('no-transition');
      fc.classList.remove('flipped');
      void fc.offsetWidth;
    } else {
      fc.classList.remove('flipped');
    }
    el('flipCtaWrap').hidden = false;
    el('sm2Grid').hidden = true;

    const tag = el('cardStatusTag');
    tag.className = 'card-tag';
    const isDueNow = typeof card.dueAt === 'number' && card.dueAt > 0 && card.dueAt <= Date.now();
    if (card.status === 'again') {
      tag.classList.add('status-again');
      tag.textContent = t('statusAgain');
    } else if (isDueNow && (card.status === 'good' || card.status === 'mastered')) {
      tag.classList.add('status-due');
      tag.textContent = t('statusReview');
    } else if (card.status === 'mastered') {
      tag.classList.add('status-mastered');
      tag.textContent = t('statusMastered');
    } else if (card.status === 'good') {
      tag.classList.add('status-due');
      tag.textContent = t('statusReview');
    } else {
      tag.textContent = t('statusNew');
    }

    const frontText = getPromptText(card);
    const backText = getAnswerText(card);
    el('cardTerm').textContent = frontText;
    // Hide phonetic on the front in swapped mode to avoid revealing the foreign term.
    const showPhoneticOnFront = !state.swapSides && Boolean(card.phonetic);
    el('cardPhonetic').textContent = showPhoneticOnFront ? card.phonetic : '';
    el('cardPhonetic').hidden = !showPhoneticOnFront;
    el('btnSpeakFront').hidden = state.swapSides;
    el('cardBackTerm').textContent = frontText;
    el('cardMeaning').textContent = backText;
    const backNote = state.swapSides
      ? [card.phonetic, card.example].filter(Boolean).join(' · ')
      : (card.example || '');
    el('cardExample').textContent = backNote;
    el('cardExample').hidden = !backNote;

    const nextGood = computeNextInterval(card, 'good');
    const nextEasy = computeNextInterval(card, 'easy');
    el('sm2AgainHint').textContent = t('intAgain');
    el('sm2GoodHint').textContent = nextGood.interval === 1 ? t('intGood') : nextGood.interval + ' ' + t('intDays');
    el('sm2EasyHint').textContent = nextEasy.interval === 4 ? t('intEasy') : nextEasy.interval + ' ' + t('intDays');
    if (wasFlipped) {
      requestAnimationFrame(() => fc.classList.remove('no-transition'));
    }
  }

  function flipFlashcard() {
    if (flashSession.queue.length === 0) return;
    flashSession.isFlipped = !flashSession.isFlipped;
    el('flashcard').classList.toggle('flipped', flashSession.isFlipped);
    if (flashSession.isFlipped) {
      el('flipCtaWrap').hidden = true;
      el('sm2Grid').hidden = false;
    }
  }

  function gradeCurrentCard(grade) {
    if (flashSession.queue.length === 0) return;
    const deck = getActiveDeck();
    const cardId = flashSession.queue.shift();
    const card = deck.cards.find(c => c.id === cardId);
    if (!card) return;
    const now = Date.now();
    const next = computeNextInterval(card, grade);
    card.ef = next.ef;
    card.reps = next.reps;
    card.interval = next.interval;
    flashSession.reviewedCount += 1;

    if (grade === 'again') {
      card.status = 'again';
      card.dueAt = now + AGAIN_MS;
      const pos = Math.min(2, flashSession.queue.length);
      flashSession.queue.splice(pos, 0, cardId);
    } else if (grade === 'good') {
      card.status = 'good';
      card.dueAt = now + next.interval * DAY_MS;
    } else if (grade === 'easy') {
      card.status = 'mastered';
      card.dueAt = now + next.interval * DAY_MS;
      flashSession.easyCount += 1;
    }
    saveState();
    renderFlashcard();
  }

  // --- Mode 2: 4-Choice Quiz ---
  function clearQuizTimer() {
    if (quizSession.nextTimer) {
      clearTimeout(quizSession.nextTimer);
      quizSession.nextTimer = null;
    }
  }

  function initQuizSession() {
    clearQuizTimer();
    const deck = getActiveDeck();
    const pool = getFilteredCards(deck);
    const otherPool = [];
    for (const d of state.decks) {
      if (d.id === deck.id) continue;
      for (const c of d.cards) otherPool.push({ id: 'other-' + c.id, label: getAnswerText(c) });
    }
    const cards = shuffle(pool);
    const questions = cards.map(card => {
      const targetLabel = getAnswerText(card);
      const seen = new Set([targetLabel]);
      const distractors = [];
      const localCandidates = shuffle(deck.cards.filter(c => c.id !== card.id)).map(c => ({ id: c.id, label: getAnswerText(c) }));
      for (const cand of [...localCandidates, ...shuffle(otherPool)]) {
        if (distractors.length >= 3) break;
        if (!seen.has(cand.label)) {
          seen.add(cand.label);
          distractors.push(cand);
        }
      }
      const fallbacks = [t('distractorFallbackA'), t('distractorFallbackB'), t('distractorFallbackC')];
      let fi = 0;
      while (distractors.length < 3 && fi < fallbacks.length) {
        distractors.push({ id: 'fb-' + fi, label: fallbacks[fi] });
        fi++;
      }
      return {
        card,
        options: shuffle([{ id: card.id, label: targetLabel }, ...distractors])
      };
    });

    quizSession = { questions, index: 0, score: 0, combo: 0, maxCombo: 0, answered: false, nextTimer: null };
    updateStudyOptionsUI();
    renderQuiz();
  }

  function updateQuizStats() {
    const total = quizSession.questions.length;
    const idx = quizSession.index;
    const done = idx + (quizSession.answered ? 1 : 0);
    const acc = done > 0 ? Math.round((quizSession.score / done) * 100) : 100;
    const pct = total ? Math.round(((idx >= total ? total : idx) / total) * 100) : 100;
    el('progressFill').style.width = pct + '%';
    clearStatsAndAppend([
      { text: Math.min(idx + 1, total) + ' / ' + total },
      { cls: 'combo', text: t('comboStat') + ' ×' + quizSession.combo },
      { text: t('accStat') + ' ' + acc + '%' }
    ]);
  }

  function renderQuiz() {
    updateStudyOptionsUI();
    const deck = getActiveDeck();
    const total = quizSession.questions.length;
    const ws = el('quizWorkspace');
    ws.replaceChildren();

    if (total === 0 && state.studyFilter === 'focus') {
      const masteredCount = deck.cards.filter(c => c.status === 'mastered').length;
      el('progressFill').style.width = '100%';
      clearStatsAndAppend([{ text: '0 / 0' }]);
      renderCompleteCard(
        ws,
        '✓',
        t('filterEmptyTitle'),
        t('filterEmptySub'),
        [
          { val: '0', lbl: t('statusAgain') },
          { val: '0', lbl: t('statusNew') },
          { val: Math.round((masteredCount / Math.max(1, deck.cards.length)) * 100) + '%', lbl: t('masteryLbl') }
        ],
        [
          { cls: 'btn-primary-sm', id: 'btnShowAllFromQuizEmpty', label: t('showAllCardsBtn'), onClick: () => setStudyFilter('all') }
        ]
      );
      return;
    }

    updateQuizStats();

    if (quizSession.index >= total) {
      const finalAcc = total ? Math.round((quizSession.score / total) * 100) : 0;
      renderCompleteCard(
        ws,
        finalAcc >= 80 ? '★' : '↻',
        t('quizDoneTitle'),
        t('quizDoneSub'),
        [
          { val: quizSession.score + '/' + total, lbl: t('scoreLbl') },
          { val: '×' + quizSession.maxCombo, lbl: t('maxComboLbl') },
          { val: finalAcc + '%', lbl: t('accuracyLbl') }
        ],
        [
          { cls: 'btn-outline', id: 'btnBackFlash', label: t('backFlashBtn'), onClick: () => switchMode('flashcard') },
          { cls: 'btn-primary-sm', id: 'btnRetryQuiz', label: t('retryQuizBtn'), onClick: initQuizSession }
        ]
      );
      return;
    }

    const q = quizSession.questions[quizSession.index];
    const prompt = makeNode('div', 'quiz-prompt');
    const head = makeNode('div', 'quiz-prompt-head');
    head.appendChild(makeNode('span', 'card-tag', t(state.swapSides ? 'quizPromptMeaningHint' : 'quizPromptHint')));
    if (!state.swapSides) {
      const speakBtn = makeNode('button', 'speak-btn', t('speakBtn'));
      speakBtn.type = 'button';
      speakBtn.addEventListener('click', () => speakText(q.card.term, deck.lang, speakBtn));
      head.appendChild(speakBtn);
    }
    prompt.appendChild(head);
    const term = makeNode('div', 'card-term', getPromptText(q.card));
    term.dir = 'auto';
    prompt.appendChild(term);
    if (!state.swapSides && q.card.phonetic) {
      const ph = makeNode('div', 'card-phonetic', q.card.phonetic);
      ph.dir = 'auto';
      prompt.appendChild(ph);
    }
    ws.appendChild(prompt);

    const optWrap = makeNode('div', 'quiz-options');
    optWrap.id = 'quizOptions';
    const letters = ['A', 'B', 'C', 'D'];
    q.options.forEach((opt, i) => {
      const btn = makeNode('button', 'quiz-opt');
      btn.type = 'button';
      btn.dataset.optIdx = String(i);
      btn.appendChild(makeNode('span', 'opt-key', letters[i]));
      const textSpan = makeNode('span', '', opt.label);
      textSpan.dir = 'auto';
      btn.appendChild(textSpan);
      btn.addEventListener('click', () => handleQuizAnswer(i));
      optWrap.appendChild(btn);
    });
    ws.appendChild(optWrap);
  }

  function handleQuizAnswer(optIdx) {
    if (quizSession.answered || quizSession.index >= quizSession.questions.length) return;
    const q = quizSession.questions[quizSession.index];
    if (!q || !q.options[optIdx]) return;
    quizSession.answered = true;
    const isRight = q.options[optIdx].id === q.card.id;

    const buttons = document.querySelectorAll('#quizOptions .quiz-opt');
    buttons.forEach((btn, i) => {
      btn.disabled = true;
      if (q.options[i].id === q.card.id) btn.classList.add('correct');
      else if (i === optIdx && !isRight) btn.classList.add('wrong');
    });

    if (isRight) {
      quizSession.score += 1;
      quizSession.combo += 1;
      if (quizSession.combo > quizSession.maxCombo) quizSession.maxCombo = quizSession.combo;
    } else {
      quizSession.combo = 0;
      const deck = getActiveDeck();
      const targetCard = deck.cards.find(c => c.id === q.card.id);
      if (targetCard) {
        targetCard.status = 'again';
        targetCard.reps = 0;
        targetCard.interval = 0;
        targetCard.dueAt = Date.now() + AGAIN_MS;
        saveState();
        updateStudyOptionsUI();
      }
    }
    updateQuizStats();

    quizSession.nextTimer = setTimeout(() => {
      quizSession.index += 1;
      quizSession.answered = false;
      quizSession.nextTimer = null;
      renderQuiz();
    }, isRight ? 580 : 980);
  }

  // --- Mode 3: Pair Match ---
  function stopMatchTimer() {
    if (matchSession.timerId) {
      clearInterval(matchSession.timerId);
      matchSession.timerId = null;
    }
  }

  function formatTime(sec) {
    const m = String(Math.floor(sec / 60)).padStart(2, '0');
    const s = String(sec % 60).padStart(2, '0');
    return m + ':' + s;
  }

  function initMatchSession() {
    stopMatchTimer();
    const deck = getActiveDeck();
    const subset = shuffle(deck.cards).slice(0, 6);
    const tiles = [];
    for (const card of subset) {
      tiles.push({ uid: 't-' + card.id, pairId: card.id, type: 'term', text: card.term });
      tiles.push({ uid: 'm-' + card.id, pairId: card.id, type: 'meaning', text: getCardMeaning(card) });
    }
    matchSession = {
      tiles: shuffle(tiles),
      totalPairs: subset.length,
      selected: null,
      matchedIds: new Set(),
      mistakes: 0,
      startTime: Date.now(),
      elapsedSec: 0,
      locked: false,
      timerId: null
    };
    matchSession.timerId = setInterval(() => {
      if (state.mode !== 'match') {
        stopMatchTimer();
        return;
      }
      matchSession.elapsedSec = Math.floor((Date.now() - matchSession.startTime) / 1000);
      updateMatchStats();
    }, 500);
    renderMatchBoard();
  }

  function updateMatchStats() {
    const pairsLeft = matchSession.totalPairs - matchSession.matchedIds.size;
    const pct = matchSession.totalPairs ? Math.round((matchSession.matchedIds.size / matchSession.totalPairs) * 100) : 100;
    el('progressFill').style.width = pct + '%';
    clearStatsAndAppend([
      { text: t('pairsLeft') + ' ' + pairsLeft },
      { cls: 'combo', text: formatTime(matchSession.elapsedSec) }
    ]);
  }

  function renderMatchBoard() {
    updateMatchStats();
    const ws = el('matchWorkspace');
    ws.replaceChildren();
    if (matchSession.matchedIds.size >= matchSession.totalPairs) {
      stopMatchTimer();
      renderCompleteCard(
        ws,
        '✓',
        t('matchDoneTitle'),
        t('matchDoneSub'),
        [
          { val: formatTime(matchSession.elapsedSec), lbl: t('timeSpentLbl') },
          { val: String(matchSession.totalPairs), lbl: t('pairsLbl') },
          { val: String(matchSession.mistakes), lbl: t('mistakesLbl') }
        ],
        [
          { cls: 'btn-outline', id: 'btnMatchBack', label: t('backFlashBtn'), onClick: () => switchMode('flashcard') },
          { cls: 'btn-primary-sm', id: 'btnMatchAgain', label: t('playMatchAgain'), onClick: initMatchSession }
        ]
      );
      return;
    }

    const grid = makeNode('div', 'match-grid');
    for (const tile of matchSession.tiles) {
      const matched = matchSession.matchedIds.has(tile.pairId);
      const selected = matchSession.selected && matchSession.selected.uid === tile.uid;
      const btn = makeNode('button', 'match-tile type-' + tile.type + (matched ? ' matched' : '') + (selected ? ' selected' : ''), tile.text);
      btn.type = 'button';
      btn.dir = 'auto';
      btn.dataset.uid = tile.uid;
      btn.setAttribute('aria-pressed', String(Boolean(selected)));
      btn.disabled = matched;
      btn.addEventListener('click', () => handleMatchTap(tile.uid, btn));
      grid.appendChild(btn);
    }
    ws.appendChild(grid);
  }

  function handleMatchTap(uid, btnEl) {
    if (matchSession.locked) return;
    const tile = matchSession.tiles.find(x => x.uid === uid);
    if (!tile || matchSession.matchedIds.has(tile.pairId)) return;

    if (!matchSession.selected) {
      matchSession.selected = tile;
      btnEl.classList.add('selected');
      btnEl.setAttribute('aria-pressed', 'true');
      return;
    }
    if (matchSession.selected.uid === tile.uid) {
      matchSession.selected = null;
      btnEl.classList.remove('selected');
      btnEl.setAttribute('aria-pressed', 'false');
      return;
    }

    const first = matchSession.selected;
    if (first.pairId === tile.pairId && first.type !== tile.type) {
      matchSession.matchedIds.add(tile.pairId);
      matchSession.selected = null;
      renderMatchBoard();
    } else {
      matchSession.mistakes += 1;
      matchSession.locked = true;
      const firstBtn = document.querySelector('.match-tile[data-uid="' + CSS.escape(first.uid) + '"]');
      btnEl.classList.add('wrong');
      if (firstBtn) {
        firstBtn.classList.remove('selected');
        firstBtn.setAttribute('aria-pressed', 'false');
        firstBtn.classList.add('wrong');
      }
      setTimeout(() => {
        btnEl.classList.remove('wrong');
        if (firstBtn) firstBtn.classList.remove('wrong');
        matchSession.selected = null;
        matchSession.locked = false;
      }, 400);
    }
  }

  function setStudyFilter(filter) {
    if (state.studyFilter === filter) return;
    state.studyFilter = filter;
    saveState();
    updateStudyOptionsUI();
    initActiveMode();
  }

  function toggleSwapSides() {
    state.swapSides = !state.swapSides;
    saveState();
    updateStudyOptionsUI();
    if (state.mode === 'flashcard') renderFlashcard();
    else if (state.mode === 'quiz') initQuizSession();
  }

  // --- Mode switching ---
  function switchMode(mode) {
    stopMatchTimer();
    clearQuizTimer();
    state.mode = mode;
    document.querySelectorAll('.mode-tab').forEach(tab => {
      const active = tab.dataset.mode === mode;
      tab.classList.toggle('active', active);
      tab.setAttribute('aria-selected', String(active));
    });
    el('panelFlashcard').classList.toggle('active', mode === 'flashcard');
    el('panelQuiz').classList.toggle('active', mode === 'quiz');
    el('panelMatch').classList.toggle('active', mode === 'match');
    updateStudyOptionsUI();
    initActiveMode();
  }

  function initActiveMode() {
    if (state.mode === 'flashcard') initFlashcardSession();
    else if (state.mode === 'quiz') initQuizSession();
    else if (state.mode === 'match') initMatchSession();
  }

  function renderCurrentMode() {
    if (state.mode === 'flashcard') renderFlashcard();
    else if (state.mode === 'quiz') renderQuiz();
    else if (state.mode === 'match') renderMatchBoard();
  }

  // --- Bulk paste parser ---
  function parseBulkText(raw) {
    const lines = String(raw || '').split(/\r?\n/).map(l => l.trim()).filter(Boolean);
    const cards = [];
    for (let i = 0; i < Math.min(lines.length, MAX_IMPORT_CARDS); i++) {
      const line = lines[i];
      let parts = null;
      if (line.includes('\t')) parts = line.split('\t');
      else if (line.includes(',')) parts = line.split(',');
      else if (line.includes('，')) parts = line.split('，');
      else if (line.includes('：')) parts = line.split('：');
      else if (line.includes(':')) parts = line.split(':');
      if (!parts) continue;
      const term = sanitizeText(parts[0], 140);
      const meaning = sanitizeText(parts[1], 200);
      const example = sanitizeText(parts.slice(2).join(', '), 260);
      if (term && meaning) {
        cards.push({ id: 'c-' + Date.now() + '-' + i, term, phonetic: '', meaning, meaningEn: '', example, ef: 2.5, interval: 0, reps: 0, status: 'new', dueAt: 0 });
      }
    }
    return cards;
  }

  function updateParsePreview() {
    const n = parseBulkText(el('inputBulkText').value).length;
    el('parseCountText').textContent = t('detectedCards', { n });
  }

  function openCreateModal() {
    el('createModal').hidden = false;
    updateParsePreview();
    setTimeout(() => el('inputDeckName').focus(), 40);
  }

  function closeCreateModal() {
    el('createModal').hidden = true;
    el('btnOpenCreate')?.focus();
  }

  function clearResetUndo() {
    if (resetUndoSnapshot?.timerId) clearTimeout(resetUndoSnapshot.timerId);
    resetUndoSnapshot = null;
    const btn = el('btnResetProgress');
    if (btn) {
      btn.classList.remove('undo-active');
      btn.textContent = t('resetProgressBtn');
    }
  }

  function clearDeleteConfirm() {
    if (deleteConfirmTimer) clearTimeout(deleteConfirmTimer);
    deleteConfirmTimer = null;
    deleteConfirmArmed = false;
    const btn = el('btnDeleteDeck');
    if (btn) {
      btn.classList.remove('confirm-active');
      btn.textContent = t('deleteDeckBtn');
    }
  }

  // --- Manage / Edit Deck Modal ---
  function renderManageModalList() {
    const deck = getActiveDeck();
    el('manageDeckName').value = deck.name;
    el('manageDeckLang').value = deck.lang;
    el('manageCardsCount').textContent = t('cardsCount', { n: deck.cards.length });
    el('btnDeleteDeck').disabled = state.decks.length <= 1;

    const list = el('manageCardList');
    list.replaceChildren();
    deck.cards.forEach(card => {
      if (editingCardId === card.id) {
        const li = makeNode('li', 'manage-card-item editing');
        const grid = makeNode('div', 'manage-edit-grid');
        const termInput = makeNode('input', 'text-input');
        termInput.type = 'text';
        termInput.maxLength = 140;
        termInput.value = card.term;
        termInput.placeholder = t('addTermPh');
        termInput.setAttribute('aria-label', t('addTermPh'));

        const meaningInput = makeNode('input', 'text-input');
        meaningInput.type = 'text';
        meaningInput.maxLength = 200;
        meaningInput.value = card.meaning;
        meaningInput.placeholder = t('addMeaningPh');
        meaningInput.setAttribute('aria-label', t('addMeaningPh'));
        grid.append(termInput, meaningInput);

        const exInput = makeNode('input', 'text-input');
        exInput.type = 'text';
        exInput.maxLength = 260;
        exInput.value = card.example || '';
        exInput.placeholder = t('addExamplePh');
        exInput.setAttribute('aria-label', t('addExamplePh'));

        const foot = makeNode('div', 'manage-edit-footer');
        const cancelBtn = makeNode('button', 'btn-xs btn-outline-xs', t('cancelBtn'));
        cancelBtn.type = 'button';
        cancelBtn.addEventListener('click', () => {
          editingCardId = null;
          renderManageModalList();
        });

        const saveBtn = makeNode('button', 'btn-xs btn-primary-xs', t('saveCardBtn'));
        saveBtn.type = 'button';
        const commitEdit = () => {
          const nextTerm = sanitizeText(termInput.value, 140);
          const nextMeaning = sanitizeText(meaningInput.value, 200);
          const nextExample = sanitizeText(exInput.value, 260);
          if (!nextTerm || !nextMeaning) {
            showToast(t('toastCardFields'));
            return;
          }
          if (nextTerm !== card.term) card.phonetic = '';
          if (nextMeaning !== card.meaning) card.meaningEn = '';
          card.term = nextTerm;
          card.meaning = nextMeaning;
          card.example = nextExample;
          editingCardId = null;
          saveState();
          renderDeckList();
          renderManageModalList();
          if (state.mode === 'flashcard') renderFlashcard();
          else initActiveMode();
          showToast(t('toastCardUpdated'));
        };
        saveBtn.addEventListener('click', commitEdit);
        [termInput, meaningInput, exInput].forEach(inp => {
          inp.addEventListener('keydown', ev => {
            if (ev.key === 'Enter') {
              ev.preventDefault();
              commitEdit();
            }
          });
        });

        foot.append(cancelBtn, saveBtn);
        li.append(grid, exInput, foot);
        list.appendChild(li);
        setTimeout(() => {
          li.scrollIntoView({ block: 'nearest' });
          termInput.focus();
        }, 20);
        return;
      }

      const li = makeNode('li', 'manage-card-item');
      const wrap = makeNode('div', 'manage-card-text');
      const term = makeNode('div', 'manage-card-term', card.term);
      term.dir = 'auto';
      const meaning = makeNode('div', 'manage-card-meaning', card.meaning);
      meaning.dir = 'auto';
      wrap.append(term, meaning);
      if (card.example) {
        const ex = makeNode('div', 'manage-card-example', card.example);
        ex.dir = 'auto';
        wrap.appendChild(ex);
      }

      const actions = makeNode('div', 'manage-item-actions');
      const editBtn = makeNode('button', 'manage-edit-btn');
      editBtn.type = 'button';
      editBtn.setAttribute('aria-label', t('editCardBtn') + ' ' + card.term);
      editBtn.title = t('editCardBtn');
      const svgNS = 'http://www.w3.org/2000/svg';
      const icon = document.createElementNS(svgNS, 'svg');
      icon.setAttribute('width', '15');
      icon.setAttribute('height', '15');
      icon.setAttribute('viewBox', '0 0 24 24');
      icon.setAttribute('fill', 'none');
      icon.setAttribute('stroke', 'currentColor');
      icon.setAttribute('stroke-width', '2');
      icon.setAttribute('stroke-linecap', 'round');
      icon.setAttribute('stroke-linejoin', 'round');
      icon.setAttribute('aria-hidden', 'true');
      const p1 = document.createElementNS(svgNS, 'path');
      p1.setAttribute('d', 'M12 20h9');
      const p2 = document.createElementNS(svgNS, 'path');
      p2.setAttribute('d', 'M16.5 3.5a2.121 2.121 0 0 1 3 3L7 19l-4 1 1-4L16.5 3.5z');
      icon.append(p1, p2);
      editBtn.appendChild(icon);
      editBtn.addEventListener('click', () => {
        editingCardId = card.id;
        renderManageModalList();
      });

      const del = makeNode('button', 'manage-del-btn', '×');
      del.type = 'button';
      del.setAttribute('aria-label', t('clear') + ' ' + card.term);
      del.addEventListener('click', () => {
        if (deck.cards.length <= 1) {
          showToast(t('toastKeepOneCard'));
          return;
        }
        deck.cards = deck.cards.filter(c => c.id !== card.id);
        if (editingCardId === card.id) editingCardId = null;
        saveState();
        renderDeckList();
        renderManageModalList();
        initActiveMode();
      });

      actions.append(editBtn, del);
      li.append(wrap, actions);
      list.appendChild(li);
    });
  }

  function openManageModal() {
    editingCardId = null;
    clearDeleteConfirm();
    el('manageModal').hidden = false;
    renderManageModalList();
    setTimeout(() => el('manageDeckName').focus(), 40);
  }

  function closeManageModal() {
    clearResetUndo();
    clearDeleteConfirm();
    editingCardId = null;
    el('manageModal').hidden = true;
    el('btnManageDeck')?.focus();
  }

  // --- JSON Backup & Restore ---
  function downloadJsonBackup() {
    const payload = {
      app: 'FlashDeck',
      version: typeof RELEASE !== 'undefined' ? RELEASE : 'v001',
      exportedAt: new Date().toISOString(),
      decks: state.decks
    };
    const blob = new Blob([JSON.stringify(payload, null, 2)], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.setAttribute('href', url);
    a.download = 'flashdeck-backup-' + new Date().toISOString().slice(0, 10) + '.json';
    document.body.appendChild(a);
    a.click();
    a.remove();
    setTimeout(() => URL.revokeObjectURL(url), 1000);
    showToast(t('toastBackup'));
  }

  function handleImportJson(file) {
    if (!file) return;
    const reader = new FileReader();
    reader.onload = async () => {
      try {
        const parsed = JSON.parse(String(reader.result));
        const rawList = Array.isArray(parsed?.decks) ? parsed.decks : Array.isArray(parsed) ? parsed : null;
        if (!rawList) throw Error('invalid');
        const cleanDecks = rawList.slice(0, MAX_DECKS).map((d, i) => sanitizeDeck(d, 'imp-' + Date.now() + '-' + i)).filter(Boolean);
        if (cleanDecks.length === 0) throw Error('empty');
        state.decks = cleanDecks;
        state.activeDeckId = cleanDecks[0].id;
        if (!await saveState()) return;
        if (!el('createModal').hidden) closeCreateModal();
        if (helpDialog.open) helpDialog.close();
        renderDeckList();
        initActiveMode();
        showToast(t('toastImported', { n: cleanDecks.length }));
      } catch {
        showToast(t('toastImportError'));
      }
    };
    reader.readAsText(file);
  }

  // --- Event binding ---
  function bindEvents() {
    if (typeof RELEASE !== 'undefined') el('version').textContent = RELEASE;

    languageSelect.add(new Option('', 'auto'));
    for (const [code, text] of Object.entries(messages)) {
      languageSelect.add(new Option(text.name, code));
    }
    languageSelect.onchange = () => {
      langChoice = matchLanguage(languageSelect.value);
      try {
        if (langChoice) localStorage.setItem(LANG_KEY, langChoice);
        else localStorage.removeItem(LANG_KEY);
      } catch {}
      if (location.protocol !== 'file:') {
        const url = new URL(location.href);
        url.searchParams.delete('lang');
        history.replaceState(null, '', url);
      }
      translate();
    };
    window.addEventListener('languagechange', () => {
      if (!langChoice) translate();
    });

    el('help').onclick = () => helpDialog.showModal();
    el('btnBackup').addEventListener('click', downloadJsonBackup);

    document.querySelectorAll('.mode-tab').forEach(tab => {
      tab.addEventListener('click', () => switchMode(tab.dataset.mode));
    });

    el('btnFilterAll').addEventListener('click', () => setStudyFilter('all'));
    el('btnFilterFocus').addEventListener('click', () => setStudyFilter('focus'));
    el('btnSwapSides').addEventListener('click', toggleSwapSides);

    el('flashcard').addEventListener('click', flipFlashcard);
    el('btnFlipCard').addEventListener('click', flipFlashcard);

    ['btnSpeakFront', 'btnSpeakBack'].forEach(id => {
      el(id).addEventListener('click', e => {
        e.stopPropagation();
        const deck = getActiveDeck();
        const card = deck.cards.find(c => c.id === flashSession.queue[0]);
        if (card) speakText(card.term, deck.lang, e.currentTarget);
      });
    });

    document.querySelectorAll('.sm2-btn').forEach(btn => {
      btn.addEventListener('click', () => gradeCurrentCard(btn.dataset.grade));
    });

    el('btnShareDeck').addEventListener('click', async () => {
      const deck = getActiveDeck();
      const shareBase = /^https?:$/.test(location.protocol)
        ? (location.origin + location.pathname)
        : 'https://peterkuo.github.io/flash-deck/';
      const shareUrl = shareBase + encodeDeckToHash(deck);
      const deckTitle = getDeckDisplayName(deck);
      if (typeof navigator.share === 'function') {
        try {
          await navigator.share({
            title: t('appName') + ' — ' + deckTitle,
            text: t('shareText', { name: deckTitle, n: deck.cards.length }),
            url: shareUrl
          });
          return;
        } catch (err) {
          if (err && err.name === 'AbortError') return;
        }
      }
      try {
        if (navigator.clipboard && typeof navigator.clipboard.writeText === 'function') {
          await navigator.clipboard.writeText(shareUrl);
          showToast(t('toastShareCopied'));
          return;
        }
        throw Error('no-clipboard');
      } catch {
        try {
          const ta = document.createElement('textarea');
          ta.value = shareUrl;
          ta.setAttribute('readonly', '');
          ta.style.position = 'fixed';
          ta.style.opacity = '0';
          document.body.appendChild(ta);
          ta.select();
          const ok = document.execCommand('copy');
          ta.remove();
          if (ok) { showToast(t('toastShareCopied')); return; }
        } catch {}
        const copyDlg = el('copyShareDialog');
        const copyText = el('copyShareText');
        if (copyDlg && copyText) {
          copyText.value = shareUrl;
          if (typeof copyDlg.showModal === 'function' && !copyDlg.open) copyDlg.showModal();
          else copyDlg.setAttribute('open', '');
          copyText.focus({ preventScroll: true });
          copyText.select();
        } else {
          showToast(t('toastShareError'));
        }
      }
    });

    const copyShareDlg = el('copyShareDialog');
    if (copyShareDlg) {
      copyShareDlg.addEventListener('click', e => {
        if (e.target === copyShareDlg && typeof copyShareDlg.close === 'function') copyShareDlg.close();
      });
    }

    // Create modal events
    el('btnOpenCreate').addEventListener('click', openCreateModal);
    el('btnCloseCreate').addEventListener('click', closeCreateModal);
    el('btnCancelCreate').addEventListener('click', closeCreateModal);
    el('createModal').addEventListener('click', e => {
      if (e.target === el('createModal')) closeCreateModal();
    });
    el('inputBulkText').addEventListener('input', updateParsePreview);
    el('btnFillSample').addEventListener('click', () => {
      el('inputDeckName').value = currentLang === 'zh-TW' || currentLang === 'zh-CN' ? '新創與產品常用字' : 'Startup & Product Vocab';
      el('inputDeckLang').value = 'en-US';
      el('inputBulkText').value = currentLang === 'zh-TW' || currentLang === 'zh-CN'
        ? [
          'iterate, 快速迭代, We iterate on user feedback every week.',
          'retention, 留存率, High retention proves lasting value.',
          'friction, 使用阻力, Remove sign-up friction to welcome users.',
          'bottleneck, 瓶頸, Manual review became the main bottleneck.',
          'leverage, 善用槓桿, Leverage local tools for instant speed.'
        ].join('\n')
        : [
          'iterate, repeat to improve quickly, We iterate every week.',
          'retention, keeping users coming back, High retention proves value.',
          'friction, obstacle slowing users down, Remove sign-up friction.',
          'bottleneck, step limiting throughput, Fix the main bottleneck.',
          'leverage, use an advantage effectively, Leverage offline speed.'
        ].join('\n');
      updateParsePreview();
    });
    el('btnConfirmCreate').addEventListener('click', async () => {
      if (writing) return;
      const cards = parseBulkText(el('inputBulkText').value);
      if (cards.length < 2) {
        showToast(t('toastNeedCards'));
        return;
      }
      const name = sanitizeText(el('inputDeckName').value, 60) || t('defaultNewDeck');
      const previous = state.activeDeckId;
      const newDeck = { id: uniqueDeckId('deck-'), name, nameEn: '', lang: el('inputDeckLang').value, cards };
      state.decks.push(newDeck);
      state.activeDeckId = newDeck.id;
      if (!await saveState(newDeck)) {
        state.decks = state.decks.filter(d => d.id !== newDeck.id);
        state.activeDeckId = previous;
        return;
      }
      el('inputDeckName').value = '';
      el('inputBulkText').value = '';
      closeCreateModal();
      renderDeckList();
      switchMode('flashcard');
      showToast(t('toastCreated', { name, n: cards.length }));
    });
    el('inputImportJson').addEventListener('change', e => {
      handleImportJson(e.target.files?.[0]);
      e.target.value = '';
    });

    // Manage modal events
    el('btnManageDeck').addEventListener('click', openManageModal);
    el('btnCloseManage').addEventListener('click', closeManageModal);
    el('btnCloseManageFoot').addEventListener('click', closeManageModal);
    el('manageModal').addEventListener('click', e => {
      if (e.target === el('manageModal')) closeManageModal();
    });
    const saveDeckNameInstant = () => {
      const deck = getActiveDeck();
      const nextName = sanitizeText(el('manageDeckName').value, 60);
      if (!nextName) {
        el('manageDeckName').value = deck.name;
        return;
      }
      if (nextName === deck.name) return;
      deck.name = nextName;
      deck.nameEn = '';
      saveState();
      renderDeckList();
      showToast(t('toastSavedMeta'));
    };
    el('manageDeckName').addEventListener('change', saveDeckNameInstant);
    el('manageDeckName').addEventListener('blur', saveDeckNameInstant);
    el('manageDeckLang').addEventListener('change', () => {
      const deck = getActiveDeck();
      if (deck.lang === el('manageDeckLang').value) return;
      deck.lang = el('manageDeckLang').value;
      saveState();
      showToast(t('toastSavedMeta'));
    });
    el('btnAddCard').addEventListener('click', () => {
      const term = sanitizeText(el('addCardTerm').value, 140);
      const meaning = sanitizeText(el('addCardMeaning').value, 200);
      const example = sanitizeText(el('addCardExample').value, 260);
      if (!term || !meaning) {
        showToast(t('toastCardFields'));
        return;
      }
      const deck = getActiveDeck();
      deck.cards.push({ id: 'c-' + Date.now(), term, phonetic: '', meaning, meaningEn: '', example, ef: 2.5, interval: 0, reps: 0, status: 'new', dueAt: 0 });
      el('addCardTerm').value = '';
      el('addCardMeaning').value = '';
      el('addCardExample').value = '';
      saveState();
      renderDeckList();
      renderManageModalList();
      initActiveMode();
      showToast(t('toastCardAdded'));
    });
    el('btnResetProgress').addEventListener('click', () => {
      const deck = getActiveDeck();
      if (resetUndoSnapshot && resetUndoSnapshot.deckId === deck.id) {
        const snapMap = new Map(resetUndoSnapshot.cards.map(s => [s.id, s]));
        for (const c of deck.cards) {
          const prev = snapMap.get(c.id);
          if (prev) {
            c.ef = prev.ef;
            c.interval = prev.interval;
            c.reps = prev.reps;
            c.status = prev.status;
            c.dueAt = prev.dueAt || 0;
          }
        }
        clearResetUndo();
        saveState();
        initActiveMode();
        showToast(t('toastResetUndone'));
        return;
      }
      clearResetUndo();
      const snapshotCards = deck.cards.map(c => ({ id: c.id, ef: c.ef, interval: c.interval, reps: c.reps, status: c.status, dueAt: c.dueAt || 0 }));
      for (const c of deck.cards) {
        c.ef = 2.5;
        c.interval = 0;
        c.reps = 0;
        c.status = 'new';
        c.dueAt = 0;
      }
      saveState();
      initActiveMode();
      const btn = el('btnResetProgress');
      btn.classList.add('undo-active');
      btn.textContent = t('undoResetBtn');
      const timerId = setTimeout(clearResetUndo, 8000);
      resetUndoSnapshot = { deckId: deck.id, cards: snapshotCards, timerId };
      showToast(t('toastProgressReset'));
    });
    el('btnRestoreSamples').addEventListener('click', () => {
      const samples = getDefaultDecks();
      for (const s of samples) {
        if (!state.decks.some(d => d.id === s.id)) state.decks.unshift(s);
      }
      saveState();
      renderDeckList();
      renderManageModalList();
      showToast(t('toastSamplesRestored'));
    });
    el('btnDeleteDeck').addEventListener('click', () => {
      if (state.decks.length <= 1) {
        showToast(t('toastKeepOneDeck'));
        return;
      }
      if (!deleteConfirmArmed) {
        deleteConfirmArmed = true;
        const btn = el('btnDeleteDeck');
        btn.classList.add('confirm-active');
        btn.textContent = t('confirmDeleteAgainBtn');
        deleteConfirmTimer = setTimeout(clearDeleteConfirm, 5000);
        return;
      }
      const deck = getActiveDeck();
      clearDeleteConfirm();
      state.decks = state.decks.filter(d => d.id !== deck.id);
      state.activeDeckId = state.decks[0].id;
      saveState();
      closeManageModal();
      renderDeckList();
      initActiveMode();
      showToast(t('toastDeckDeleted'));
    });

    el('btnErrorReset')?.addEventListener('click', async () => {
      const cleared = await serialized(STATE_KEY, () => {
        try {
          if (localStorage.getItem(STATE_KEY) !== baseline) return null;
          localStorage.removeItem(STATE_KEY);
          localStorage.removeItem(LANG_KEY);
          generation++;
          baseline = null;
          blocked = false;
          return true;
        } catch { return null; }
      }).catch(() => null);
      if (!cleared) return showToast(t('writeConflict'),6000);
      clearResetUndo();
      state.decks = getDefaultDecks();
      state.activeDeckId = state.decks[0].id;
      state.studyFilter = 'all';
      state.swapSides = false;
      langChoice = null;
      errorShown = false;
      el('errorBanner').hidden = true;
      el('createModal').hidden = true;
      el('manageModal').hidden = true;
      if (helpDialog.open) helpDialog.close();
      translate();
      initActiveMode();
    });
    el('btnErrorReload')?.addEventListener('click', () => {
      history.go(0);
    });
    el('btnErrorDismiss')?.addEventListener('click', () => {
      errorShown = false;
      el('errorBanner').hidden = true;
    });

    // Keyboard shortcuts
    document.addEventListener('keydown', e => {
      if (!el('createModal').hidden) {
        if (e.key === 'Escape') closeCreateModal();
        return;
      }
      if (!el('manageModal').hidden) {
        if (e.key === 'Escape') {
          if (editingCardId) {
            editingCardId = null;
            renderManageModalList();
          } else {
            closeManageModal();
          }
        }
        return;
      }
      if (helpDialog.open) return;
      const tag = document.activeElement?.tagName;
      if (tag === 'INPUT' || tag === 'TEXTAREA' || tag === 'SELECT') return;

      if (e.key === '?' && !e.ctrlKey && !e.metaKey && !e.altKey) {
        e.preventDefault();
        helpDialog.showModal();
        return;
      }

      if (state.mode === 'flashcard' && flashSession.queue.length > 0) {
        if (e.code === 'Space') {
          e.preventDefault();
          flipFlashcard();
        } else if (flashSession.isFlipped && e.key === '1') {
          gradeCurrentCard('again');
        } else if (flashSession.isFlipped && e.key === '2') {
          gradeCurrentCard('good');
        } else if (flashSession.isFlipped && e.key === '3') {
          gradeCurrentCard('easy');
        } else if (!state.swapSides && e.key.toLowerCase() === 's') {
          const deck = getActiveDeck();
          const card = deck.cards.find(c => c.id === flashSession.queue[0]);
          if (card) speakText(card.term, deck.lang, el(flashSession.isFlipped ? 'btnSpeakBack' : 'btnSpeakFront'));
        } else if (state.swapSides && flashSession.isFlipped && e.key.toLowerCase() === 's') {
          const deck = getActiveDeck();
          const card = deck.cards.find(c => c.id === flashSession.queue[0]);
          if (card) speakText(card.term, deck.lang, el('btnSpeakBack'));
        }
      } else if (state.mode === 'quiz' && !quizSession.answered && quizSession.index < quizSession.questions.length) {
        const keyMap = { '1': 0, '2': 1, '3': 2, '4': 3, a: 0, b: 1, c: 2, d: 3 };
        const idx = keyMap[e.key.toLowerCase()];
        if (idx !== undefined) handleQuizAnswer(idx);
      }
    });
  }

  // --- Boot ---
  loadState();
  checkSharedHash();
  bindEvents();
  translate();
  initActiveMode();
})();
