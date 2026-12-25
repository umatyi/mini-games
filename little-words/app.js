/**
 * Little Words — Multi-Pack Game Engine & UI Controller
 * Supports Everyday 100, Moana 100, Lion King 100, and any future packs
 * added to window.LW_PACKS.
 */

(function () {
  const STORAGE_KEY = 'little_words_state_v2';
  const LEGACY_STORAGE_KEY = 'little_words_state_v1';

  const DEFAULT_SETTINGS = {
    voiceURI: '',
    huVoiceURI: '',
    hungarian: false,     // default is No (false); can be flipped to Yes (true)
    speed: 'slow',        // 'slow' | 'normal'
    labelMode: 'after',   // 'never' | 'after' | 'always'
    roundLength: 20,      // 5 | 10 | 20 | 0 (All)
    sessionLimit: 0,      // 0 = unlimited, 1..3 rounds
    autoPlay: true,
    praise: true,
    sfx: true
  };

  const CARD_PALETTES = [
    { accent: '#FFD19B', shadow: '#E8B57C' },
    { accent: '#A8D8FF', shadow: '#80B8E8' },
    { accent: '#B8EFC7', shadow: '#8CD19F' }
  ];

  const PRAISE_PHRASES = [
    'Yay!',
    'Great job!',
    'Awesome!',
    'You did it!',
    'Hooray!'
  ];

  const PACKS = window.LW_PACKS || [];
  const CUSTOM_SVGS = window.LW_CUSTOM_SVGS || {};

  function getPackById(id) {
    return PACKS.find((p) => p.id === id) || PACKS[0];
  }

  function wordKey(packId, wordId) {
    return `${packId}:${wordId}`;
  }

  function loadState() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (raw) {
        const parsed = JSON.parse(raw);
        return {
          activePackId: parsed.activePackId || (PACKS[0] && PACKS[0].id) || 'everyday',
          learned: parsed.learned || {},
          reviewQueue: Array.isArray(parsed.reviewQueue) ? parsed.reviewQueue : [],
          totalStars: Number(parsed.totalStars) || 0,
          settings: Object.assign({}, DEFAULT_SETTINGS, parsed.settings || {})
        };
      }
      // Migrate v1 Everyday progress seamlessly
      const oldRaw = localStorage.getItem(LEGACY_STORAGE_KEY);
      if (oldRaw) {
        const old = JSON.parse(oldRaw);
        const migratedLearned = {};
        Object.keys(old.learned || {}).forEach((wid) => {
          if (old.learned[wid]) migratedLearned[wordKey('everyday', wid)] = true;
        });
        const migratedReview = (old.reviewQueue || []).map((wid) => wordKey('everyday', wid));
        return {
          activePackId: 'everyday',
          learned: migratedLearned,
          reviewQueue: migratedReview,
          totalStars: Number(old.totalStars) || 0,
          settings: Object.assign({}, DEFAULT_SETTINGS, old.settings || {})
        };
      }
    } catch (_) {}
    return {
      activePackId: (PACKS[0] && PACKS[0].id) || 'everyday',
      learned: {},
      reviewQueue: [],
      totalStars: 0,
      settings: Object.assign({}, DEFAULT_SETTINGS)
    };
  }

  const state = loadState();
  if (!PACKS.some((p) => p.id === state.activePackId)) {
    state.activePackId = PACKS[0].id;
  }

  function saveState() {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch (_) {}
  }

  // ---- Session runtime state ----
  const session = {
    packId: state.activePackId,
    topicId: 'all',
    queue: [],
    currentIndex: 0,
    currentWord: null,
    currentHint: '',
    currentChoices: [],
    roundPracticed: [],
    roundsCompletedThisSession: 0,
    locked: false,
    missedThisWord: false,
    bookPackId: state.activePackId,
    bookFilter: 'all',
    advanceTimer: null
  };

  // ---- DOM references ----
  const screens = {
    start: document.getElementById('screen-start'),
    game: document.getElementById('screen-game'),
    celebrate: document.getElementById('screen-celebrate'),
    allDone: document.getElementById('screen-all-done'),
    book: document.getElementById('screen-book')
  };

  const els = {
    confettiLayer: document.getElementById('confetti-layer'),
    startStarsText: document.getElementById('start-stars-text'),
    mascotFace: document.getElementById('mascot-face'),
    heroTitle: document.getElementById('hero-title'),
    packsRow: document.getElementById('packs-row'),
    topicsGrid: document.getElementById('topics-grid'),
    btnPlayAll: document.getElementById('btn-play-all'),
    startCountPills: document.getElementById('start-count-pills'),
    startHuPills: document.getElementById('start-hu-pills'),
    btnWordBook: document.getElementById('btn-word-book'),
    btnParentHold: document.getElementById('btn-parent-hold'),
    holdRingProgress: document.getElementById('hold-ring-progress'),

    btnGameHome: document.getElementById('btn-game-home'),
    progressStars: document.getElementById('progress-stars'),
    gameTopicEmoji: document.getElementById('game-topic-emoji'),
    gameTopicName: document.getElementById('game-topic-name'),
    btnSpeaker: document.getElementById('btn-speaker'),
    btnHelper: document.getElementById('btn-helper'),
    gamePromptWord: document.getElementById('game-prompt-word'),
    choicesGrid: document.getElementById('choices-grid'),

    celebrateSubtitle: document.getElementById('celebrate-subtitle'),
    reviewStrip: document.getElementById('review-strip'),
    btnPlayMore: document.getElementById('btn-play-more'),
    btnCelebrateHome: document.getElementById('btn-celebrate-home'),

    allDoneReview: document.getElementById('all-done-review'),
    btnAllDoneHome: document.getElementById('btn-all-done-home'),

    btnBookHome: document.getElementById('btn-book-home'),
    bookStarsText: document.getElementById('book-stars-text'),
    bookPackTabs: document.getElementById('book-pack-tabs'),
    bookFilters: document.getElementById('book-filters'),
    bookGrid: document.getElementById('book-grid'),

    parentBackdrop: document.getElementById('parent-backdrop'),
    btnCloseSettings: document.getElementById('btn-close-settings'),
    selectVoice: document.getElementById('select-voice'),
    btnTestVoice: document.getElementById('btn-test-voice'),
    selectHuVoice: document.getElementById('select-hu-voice'),
    btnTestHuVoice: document.getElementById('btn-test-hu-voice'),
    toggleAutoplay: document.getElementById('toggle-autoplay'),
    togglePraise: document.getElementById('toggle-praise'),
    toggleSfx: document.getElementById('toggle-sfx'),
    settingsProgressText: document.getElementById('settings-progress-text'),
    settingsTopicBars: document.getElementById('settings-topic-bars'),
    btnResetProgress: document.getElementById('btn-reset-progress')
  };

  // ---- Audio sync ----
  function syncAudioSettings() {
    window.lwAudio.selectedVoiceURI = state.settings.voiceURI;
    window.lwAudio.selectedHuVoiceURI = state.settings.huVoiceURI || '';
    window.lwAudio.speed = state.settings.speed;
    window.lwAudio.sfxEnabled = state.settings.sfx;
    window.lwAudio.praiseEnabled = state.settings.praise;
  }

  window.lwAudio.onSpeakingChange = (speaking, source) => {
    els.btnSpeaker.classList.toggle('is-speaking', speaking && source !== 'helper');
    if (els.btnHelper) {
      els.btnHelper.classList.toggle('is-speaking', speaking && source === 'helper');
    }
  };

  function renderArtHTML(item) {
    if (item.img) {
      return `<img class="art-photo" src="${item.img}" alt="${item.word}" loading="eager" decoding="async" onerror="this.outerHTML='<span class=\\'art-emoji\\' aria-hidden=\\'true\\'>${item.emoji}</span>'" />`;
    }
    if (item.svgKey && CUSTOM_SVGS[item.svgKey]) {
      return CUSTOM_SVGS[item.svgKey];
    }
    return `<span class="art-emoji" aria-hidden="true">${item.emoji}</span>`;
  }

  function applyPackTheme(pack) {
    document.body.style.background = `radial-gradient(circle at 20% 10%, ${pack.bgStart} 0%, ${pack.bgMid} 48%, ${pack.bgEnd} 100%)`;
    els.btnPlayAll.style.background = `linear-gradient(180deg, ${pack.accent}ee 0%, ${pack.accent} 100%)`;
    els.btnPlayAll.style.boxShadow = `0 10px 0 ${pack.accentDark}, 0 18px 34px ${pack.accent}55`;
  }

  function showScreen(name) {
    clearTimeout(session.advanceTimer);
    Object.entries(screens).forEach(([key, el]) => {
      el.classList.toggle('screen--active', key === name);
    });
    if (name === 'start') {
      renderStartScreen();
    }
  }

  function isLearned(packId, wordId) {
    return !!state.learned[wordKey(packId, wordId)];
  }

  function countLearnedInPack(pack) {
    return pack.words.filter((w) => isLearned(pack.id, w.id)).length;
  }

  function countTotalLearned() {
    return PACKS.reduce((sum, p) => sum + countLearnedInPack(p), 0);
  }

  function countTotalWords() {
    return PACKS.reduce((sum, p) => sum + p.words.length, 0);
  }

  function shuffle(arr) {
    const copy = arr.slice();
    for (let i = copy.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [copy[i], copy[j]] = [copy[j], copy[i]];
    }
    return copy;
  }

  function getTopicById(pack, id) {
    return pack.topics.find((t) => t.id === id) || null;
  }

  // ==========================================
  // START SCREEN
  // ==========================================
  function renderStartScreen() {
    const pack = getPackById(state.activePackId);
    applyPackTheme(pack);

    const learnedCount = countLearnedInPack(pack);
    els.startStarsText.textContent = `${learnedCount}/${pack.words.length}`;
    els.mascotFace.textContent = pack.mascot;
    els.heroTitle.textContent = pack.id === 'everyday' ? 'Little Words' : pack.name;

    // Sync Question Count selector pills on Start screen
    if (els.startCountPills) {
      const currentLen = String(state.settings.roundLength === 0 ? 0 : (state.settings.roundLength || 20));
      els.startCountPills.querySelectorAll('.count-pill').forEach((pill) => {
        pill.classList.toggle('is-active', pill.dataset.count === currentLen);
      });
    }

    // Sync Hungarian No/Yes selector pills on Start screen (default: No)
    if (els.startHuPills) {
      const huVal = state.settings.hungarian ? 'yes' : 'no';
      els.startHuPills.querySelectorAll('.count-pill').forEach((pill) => {
        pill.classList.toggle('is-active', pill.dataset.hu === huVal);
      });
    }

    // Render Movie & Theme Pack selector row
    els.packsRow.innerHTML = PACKS.map((p) => {
      const active = p.id === pack.id;
      const done = countLearnedInPack(p);
      return `
        <button
          type="button"
          class="pack-card ${active ? 'is-active' : ''}"
          data-pack="${p.id}"
          style="--pack-accent:${p.accent}; --pack-accent-dark:${p.accentDark};"
          aria-pressed="${active}"
          aria-label="Choose ${p.name} pack"
        >
          <span class="pack-card__emoji" aria-hidden="true">${p.emoji}</span>
          <span class="pack-card__name">${p.name}</span>
          <span class="pack-card__meta">${done}/${p.words.length}</span>
        </button>
      `;
    }).join('');

    els.packsRow.querySelectorAll('.pack-card').forEach((btn) => {
      btn.addEventListener('click', () => {
        window.lwAudio.unlock();
        window.lwAudio.playTap();
        const chosen = getPackById(btn.dataset.pack);
        state.activePackId = chosen.id;
        saveState();
        renderStartScreen();
      });
    });

    // Render sub-topics for the active pack
    els.topicsGrid.innerHTML = pack.topics.map((topic) => {
      const topicWords = pack.words.filter((w) => w.topic === topic.id);
      const topicLearned = topicWords.filter((w) => isLearned(pack.id, w.id)).length;
      return `
        <button
          class="topic-tile"
          type="button"
          data-topic="${topic.id}"
          style="--topic-bg:${topic.bg}; --topic-shadow:${topic.color}55;"
          aria-label="Play ${topic.name}"
        >
          <span class="topic-tile__emoji" aria-hidden="true">${topic.emoji}</span>
          <span class="topic-tile__name">${topic.name}</span>
          <span class="topic-tile__count">${topicLearned}/${topicWords.length}</span>
        </button>
      `;
    }).join('');

    els.topicsGrid.querySelectorAll('.topic-tile').forEach((btn) => {
      btn.addEventListener('click', () => {
        window.lwAudio.unlock();
        window.lwAudio.playTap();
        startRound(pack.id, btn.dataset.topic);
      });
    });
  }

  // ==========================================
  // ROUND & ANTI-CONFUSION PICKER
  // ==========================================
  function buildRoundQueue(pack, topicId) {
    const pool = topicId === 'all' ? pack.words.slice() : pack.words.filter((w) => w.topic === topicId);
    const req = Number(state.settings.roundLength);
    const length = req === 0 ? pool.length : Math.min(req || 20, pool.length);

    const reviewWords = shuffle(pool.filter((w) => state.reviewQueue.includes(wordKey(pack.id, w.id))));
    const unlearnedWords = shuffle(pool.filter((w) => !isLearned(pack.id, w.id) && !state.reviewQueue.includes(wordKey(pack.id, w.id))));
    const learnedWords = shuffle(pool.filter((w) => isLearned(pack.id, w.id) && !state.reviewQueue.includes(wordKey(pack.id, w.id))));

    const ordered = [...reviewWords, ...unlearnedWords, ...learnedWords];
    const picked = ordered.slice(0, length);

    const pickedKeys = new Set(picked.map((w) => wordKey(pack.id, w.id)));
    state.reviewQueue = state.reviewQueue.filter((k) => !pickedKeys.has(k));
    saveState();

    return shuffle(picked);
  }

  function hasSharedTag(a, b) {
    if (!a.tags || !b.tags) return false;
    return a.tags.some((t) => b.tags.includes(t));
  }

  function pickDistractors(pack, target) {
    // Avoid matching photo or shared similarity tags so 3 pictures are unmistakable!
    const candidates = shuffle(
      pack.words.filter((w) => w.id !== target.id && w.img !== target.img)
    );
    const chosen = [];

    for (const w of candidates) {
      if (chosen.length === 2) break;
      if (
        w.topic !== target.topic &&
        !hasSharedTag(target, w) &&
        chosen.every((c) => !hasSharedTag(c, w) && c.img !== w.img)
      ) {
        chosen.push(w);
      }
    }

    if (chosen.length < 2) {
      for (const w of candidates) {
        if (chosen.length === 2) break;
        if (
          !chosen.includes(w) &&
          !hasSharedTag(target, w) &&
          chosen.every((c) => !hasSharedTag(c, w) && c.img !== w.img)
        ) {
          chosen.push(w);
        }
      }
    }

    if (chosen.length < 2) {
      for (const w of candidates) {
        if (chosen.length === 2) break;
        if (!chosen.includes(w) && chosen.every((c) => c.img !== w.img)) {
          chosen.push(w);
        }
      }
    }

    return chosen;
  }

  function startRound(packId, topicId, resetSessionCount = false) {
    const pack = getPackById(packId);
    if (resetSessionCount) {
      session.roundsCompletedThisSession = 0;
    }
    session.packId = pack.id;
    session.topicId = topicId || 'all';
    session.queue = buildRoundQueue(pack, session.topicId);
    session.currentIndex = 0;
    session.roundPracticed = [];
    session.locked = false;

    applyPackTheme(pack);

    const topic = getTopicById(pack, session.topicId);
    els.gameTopicEmoji.textContent = topic ? topic.emoji : pack.emoji;
    els.gameTopicName.textContent = topic ? topic.name : pack.name;

    showScreen('game');
    renderCurrentQuestion();
  }

  function renderProgressStars() {
    const total = session.queue.length;
    const filled = session.currentIndex;
    if (total > 10) {
      const pct = total ? Math.round((filled / total) * 100) : 0;
      els.progressStars.innerHTML = `
        <div class="progress-compact">
          <span class="progress-compact__text">⭐ ${filled}/${total}</span>
          <div class="progress-compact__track">
            <div class="progress-compact__fill" style="width:${pct}%"></div>
          </div>
        </div>
      `;
      return;
    }
    let html = '';
    for (let i = 0; i < total; i++) {
      const isFilled = i < filled;
      html += `<span class="progress-star ${isFilled ? 'progress-star--filled' : ''}" aria-hidden="true">${isFilled ? '⭐' : '☆'}</span>`;
    }
    els.progressStars.innerHTML = html;
  }

  function renderCurrentQuestion() {
    clearTimeout(session.advanceTimer);
    session.locked = false;
    session.missedThisWord = false;

    const pack = getPackById(session.packId);
    const target = session.queue[session.currentIndex];
    session.currentWord = target;

    // Pick ONE random helper sentence for this question and keep it fixed if clicked again
    const storedHints = Array.isArray(target.hints) && target.hints.length
      ? target.hints
      : [`Can you find the ${target.word.toLowerCase()}?`];
    session.currentHint = storedHints[Math.floor(Math.random() * storedHints.length)];

    renderProgressStars();

    els.gamePromptWord.textContent = state.settings.labelMode === 'always' ? target.word : '';

    const distractors = pickDistractors(pack, target);
    session.currentChoices = shuffle([target, ...distractors]);

    const shuffledPalettes = shuffle(CARD_PALETTES);

    els.choicesGrid.innerHTML = session.currentChoices.map((item, idx) => {
      const pal = shuffledPalettes[idx % shuffledPalettes.length];
      const showLabelNow = state.settings.labelMode === 'always';
      return `
        <button
          class="choice-card"
          type="button"
          data-id="${item.id}"
          style="--card-accent:${pal.accent}; --card-shadow:${pal.shadow};"
          aria-label="Choice ${idx + 1}"
        >
          <div class="choice-card__art">${renderArtHTML(item)}</div>
          <span class="choice-card__label ${showLabelNow ? 'is-visible' : ''}">${item.word}</span>
        </button>
      `;
    }).join('');

    els.choicesGrid.querySelectorAll('.choice-card').forEach((card) => {
      card.addEventListener('click', () => handleChoiceTap(card));
    });

    if (state.settings.autoPlay) {
      setTimeout(() => {
        if (screens.game.classList.contains('screen--active') && session.currentWord === target) {
          window.lwAudio.speak(target.word, { isWord: true });
        }
      }, 260);
    }
  }

  function handleChoiceTap(card) {
    if (session.locked) return;
    window.lwAudio.unlock();

    const tappedId = card.dataset.id;
    const target = session.currentWord;
    if (!target) return;

    if (tappedId === target.id) {
      session.locked = true;
      card.classList.add('is-correct');

      const badge = document.createElement('span');
      badge.className = 'choice-card__badge';
      badge.textContent = '✓';
      badge.setAttribute('aria-hidden', 'true');
      card.appendChild(badge);

      els.choicesGrid.querySelectorAll('.choice-card').forEach((other) => {
        if (other !== card) other.classList.add('is-dimmed');
      });

      if (state.settings.labelMode !== 'never') {
        const label = card.querySelector('.choice-card__label');
        if (label) label.classList.add('is-visible');
        els.gamePromptWord.textContent = (state.settings.hungarian && target.hu)
          ? `${target.word} · ${target.hu}`
          : target.word;
      }

      const key = wordKey(session.packId, target.id);
      state.learned[key] = true;
      state.totalStars += 1;
      if (session.missedThisWord && !state.reviewQueue.includes(key)) {
        state.reviewQueue.push(key);
      }
      saveState();

      session.roundPracticed.push(target);
      session.currentIndex += 1;
      renderProgressStars();

      window.lwAudio.playCorrect();
      launchConfetti(card);

      const praise = PRAISE_PHRASES[Math.floor(Math.random() * PRAISE_PHRASES.length)];
      const line = state.settings.praise ? `${praise} ${target.word}!` : target.word;

      const goNext = () => {
        session.advanceTimer = setTimeout(() => {
          if (session.currentIndex >= session.queue.length) {
            finishRound();
          } else {
            renderCurrentQuestion();
          }
        }, 620);
      };

      const afterEnglish = () => {
        if (state.settings.hungarian && target.hu && screens.game.classList.contains('screen--active')) {
          session.advanceTimer = setTimeout(() => {
            if (!screens.game.classList.contains('screen--active')) return;
            window.lwAudio.speakHungarian(target.hu, { source: 'word', onEnd: goNext });
          }, 260);
        } else {
          goNext();
        }
      };

      window.lwAudio.speak(line, { source: 'word', onEnd: afterEnglish });
    } else {
      session.missedThisWord = true;
      card.classList.add('is-wrong');
      window.lwAudio.playGentleTryAgain();

      setTimeout(() => {
        if (!session.locked && screens.game.classList.contains('screen--active')) {
          const phrase = state.settings.praise ? `Try again! ${target.word}` : target.word;
          window.lwAudio.speak(phrase, { isWord: !state.settings.praise });
        }
      }, 280);
    }
  }

  function renderReviewChips(container, words) {
    // Show up to 10 most recent practiced words neatly on the celebration screen
    const display = words.slice(-10);
    container.innerHTML = display.map((item) => `
      <button class="review-chip" type="button" data-word="${item.word}" data-hu="${item.hu || ''}" aria-label="${item.word}">
        <span class="review-chip__art">${renderArtHTML(item)}</span>
        <span class="review-chip__label">${state.settings.hungarian && item.hu ? `${item.word} · ${item.hu}` : item.word}</span>
      </button>
    `).join('');

    container.querySelectorAll('.review-chip').forEach((chip) => {
      chip.addEventListener('click', () => {
        window.lwAudio.unlock();
        window.lwAudio.playTap();
        const en = chip.dataset.word;
        const hu = chip.dataset.hu;
        window.lwAudio.speak(en, {
          isWord: true,
          onEnd: () => {
            if (state.settings.hungarian && hu) {
              setTimeout(() => window.lwAudio.speakHungarian(hu), 220);
            }
          }
        });
      });
    });
  }

  function finishRound() {
    session.roundsCompletedThisSession += 1;
    const limit = Number(state.settings.sessionLimit) || 0;

    window.lwAudio.playFanfare();
    launchConfetti(null, 52);

    if (limit > 0 && session.roundsCompletedThisSession >= limit) {
      renderReviewChips(els.allDoneReview, session.roundPracticed);
      showScreen('allDone');
      if (state.settings.praise) {
        setTimeout(() => window.lwAudio.speak('Great job today! Time for a break!'), 350);
      }
      return;
    }

    els.celebrateSubtitle.textContent = `You earned ${session.queue.length} stars!`;
    renderReviewChips(els.reviewStrip, session.roundPracticed);
    showScreen('celebrate');

    if (state.settings.praise) {
      setTimeout(() => window.lwAudio.speak('Hooray! Great job!'), 350);
    }
  }

  // ==========================================
  // CONFETTI
  // ==========================================
  function launchConfetti(originEl, count = 26) {
    const colors = ['#FF6B6B', '#FFD43B', '#38C976', '#48A8FF', '#FF7EB6', '#9B59B6', '#FF9F43'];
    let originX = window.innerWidth / 2;
    let originY = window.innerHeight * 0.35;

    if (originEl) {
      const rect = originEl.getBoundingClientRect();
      originX = rect.left + rect.width / 2;
      originY = rect.top + rect.height / 2;
    }

    for (let i = 0; i < count; i++) {
      const piece = document.createElement('span');
      piece.className = 'confetti-piece';
      const angle = (Math.PI * 2 * i) / count + (Math.random() - 0.5) * 0.5;
      const dist = 80 + Math.random() * 190;
      const dx = Math.cos(angle) * dist;
      const dy = Math.sin(angle) * dist + 140 + Math.random() * 140;
      const rot = (Math.random() - 0.5) * 720;

      piece.style.left = `${originX}px`;
      piece.style.top = `${originY}px`;
      piece.style.background = colors[i % colors.length];
      piece.style.borderRadius = i % 3 === 0 ? '50%' : '3px';
      piece.style.setProperty('--dx', `${dx}px`);
      piece.style.setProperty('--dy', `${dy}px`);
      piece.style.setProperty('--rot', `${rot}deg`);
      piece.style.animationDuration = `${0.95 + Math.random() * 0.55}s`;

      els.confettiLayer.appendChild(piece);
      setTimeout(() => piece.remove(), 1600);
    }
  }

  // ==========================================
  // MY WORD BOOK (ALL PACKS)
  // ==========================================
  function renderWordBook() {
    const pack = getPackById(session.bookPackId);
    els.bookStarsText.textContent = `${countLearnedInPack(pack)}/${pack.words.length}`;

    els.bookPackTabs.innerHTML = PACKS.map((p) => `
      <button
        type="button"
        class="pack-tab ${p.id === pack.id ? 'is-active' : ''}"
        data-pack="${p.id}"
        style="--pack-accent:${p.accent}; --pack-accent-dark:${p.accentDark};"
      >
        <span aria-hidden="true">${p.emoji}</span>
        <span>${p.name}</span>
      </button>
    `).join('');

    els.bookPackTabs.querySelectorAll('.pack-tab').forEach((btn) => {
      btn.addEventListener('click', () => {
        window.lwAudio.unlock();
        window.lwAudio.playTap();
        session.bookPackId = btn.dataset.pack;
        session.bookFilter = 'all';
        renderWordBook();
      });
    });

    const filterItems = [{ id: 'all', name: 'All', emoji: '🌟' }, ...pack.topics];
    els.bookFilters.innerHTML = filterItems.map((f) => `
      <button
        type="button"
        class="filter-pill ${session.bookFilter === f.id ? 'is-active' : ''}"
        data-filter="${f.id}"
      >
        <span aria-hidden="true">${f.emoji}</span>
        <span>${f.name}</span>
      </button>
    `).join('');

    els.bookFilters.querySelectorAll('.filter-pill').forEach((btn) => {
      btn.addEventListener('click', () => {
        window.lwAudio.unlock();
        window.lwAudio.playTap();
        session.bookFilter = btn.dataset.filter;
        renderWordBook();
      });
    });

    const filtered = session.bookFilter === 'all'
      ? pack.words
      : pack.words.filter((w) => w.topic === session.bookFilter);

    els.bookGrid.innerHTML = filtered.map((item) => {
      const learned = isLearned(pack.id, item.id);
      return `
        <button
          type="button"
          class="book-card ${learned ? 'is-learned' : ''}"
          data-word="${item.word}"
          data-hu="${item.hu || ''}"
          aria-label="${item.word}"
        >
          ${learned ? '<span class="book-card__star" aria-hidden="true">⭐</span>' : ''}
          <span class="book-card__art">${renderArtHTML(item)}</span>
          <span class="book-card__label">${state.settings.hungarian && item.hu ? `${item.word}<br><small>${item.hu}</small>` : item.word}</span>
        </button>
      `;
    }).join('');

    els.bookGrid.querySelectorAll('.book-card').forEach((card) => {
      card.addEventListener('click', () => {
        window.lwAudio.unlock();
        window.lwAudio.playTap();
        const en = card.dataset.word;
        const hu = card.dataset.hu;
        window.lwAudio.speak(en, {
          isWord: true,
          onEnd: () => {
            if (state.settings.hungarian && hu) {
              setTimeout(() => window.lwAudio.speakHungarian(hu), 220);
            }
          }
        });
      });
    });
  }

  // ==========================================
  // PARENT SETTINGS (HOLD GEAR 2 SECONDS)
  // ==========================================
  let holdRAF = null;
  let holdStart = 0;
  const HOLD_DURATION = 2000;
  const RING_CIRCUMFERENCE = 132;

  function startHold(e) {
    e.preventDefault();
    cancelHold();
    holdStart = performance.now();

    const tick = (now) => {
      const elapsed = now - holdStart;
      const pct = Math.min(1, elapsed / HOLD_DURATION);
      els.holdRingProgress.style.strokeDashoffset = String(RING_CIRCUMFERENCE * (1 - pct));
      if (pct >= 1) {
        cancelHold();
        window.lwAudio.unlock();
        window.lwAudio.playTap();
        openSettings();
      } else {
        holdRAF = requestAnimationFrame(tick);
      }
    };
    holdRAF = requestAnimationFrame(tick);
  }

  function cancelHold() {
    if (holdRAF) {
      cancelAnimationFrame(holdRAF);
      holdRAF = null;
    }
    els.holdRingProgress.style.strokeDashoffset = String(RING_CIRCUMFERENCE);
  }

  els.btnParentHold.addEventListener('pointerdown', startHold);
  els.btnParentHold.addEventListener('pointerup', cancelHold);
  els.btnParentHold.addEventListener('pointerleave', cancelHold);
  els.btnParentHold.addEventListener('pointercancel', cancelHold);
  els.btnParentHold.addEventListener('contextmenu', (e) => e.preventDefault());

  els.btnParentHold.addEventListener('keydown', (e) => {
    if (e.key === 'Enter' || e.key === ' ') {
      e.preventDefault();
      openSettings();
    }
  });

  function populateVoices() {
    const voices = window.lwAudio.loadVoices();
    if (!voices.length) {
      els.selectVoice.innerHTML = '<option value="">Default Device Voice</option>';
      return;
    }
    els.selectVoice.innerHTML = voices
      .map((v) => `<option value="${v.voiceURI}">${v.name} (${v.lang})</option>`)
      .join('');

    if (state.settings.voiceURI && voices.some((v) => v.voiceURI === state.settings.voiceURI)) {
      els.selectVoice.value = state.settings.voiceURI;
    } else {
      els.selectVoice.value = voices[0].voiceURI;
    }

    // Hungarian voices
    if (els.selectHuVoice) {
      const huVoices = window.lwAudio.huVoices || [];
      if (!huVoices.length) {
        els.selectHuVoice.innerHTML = '<option value="">System Hungarian (hu-HU)</option>';
      } else {
        els.selectHuVoice.innerHTML = huVoices
          .map((v) => `<option value="${v.voiceURI}">${v.name} (${v.lang})</option>`)
          .join('');
        if (state.settings.huVoiceURI && huVoices.some((v) => v.voiceURI === state.settings.huVoiceURI)) {
          els.selectHuVoice.value = state.settings.huVoiceURI;
        } else {
          els.selectHuVoice.value = huVoices[0].voiceURI;
        }
      }
    }
  }

  function renderSettingsProgress() {
    const totalLearned = countTotalLearned();
    const totalWords = countTotalWords();
    els.settingsProgressText.textContent = `${totalLearned} of ${totalWords} words learned across ${PACKS.length} packs`;

    els.settingsTopicBars.innerHTML = PACKS.map((p) => {
      const learned = countLearnedInPack(p);
      const pct = Math.round((learned / p.words.length) * 100);
      return `
        <div class="topic-bar-row">
          <span>${p.emoji} ${p.name}</span>
          <div class="topic-bar-track">
            <div class="topic-bar-fill" style="width:${pct}%; background:${p.accent};"></div>
          </div>
          <span style="text-align:right">${learned}/${p.words.length}</span>
        </div>
      `;
    }).join('');
  }

  function syncSettingsUI() {
    populateVoices();
    document.querySelectorAll('.segmented').forEach((group) => {
      const key = group.dataset.setting;
      const currentVal = String(state.settings[key]);
      group.querySelectorAll('.seg-btn').forEach((btn) => {
        btn.classList.toggle('is-active', btn.dataset.value === currentVal);
      });
    });

    els.toggleAutoplay.checked = !!state.settings.autoPlay;
    els.togglePraise.checked = !!state.settings.praise;
    els.toggleSfx.checked = !!state.settings.sfx;
    renderSettingsProgress();
  }

  function openSettings() {
    syncSettingsUI();
    els.parentBackdrop.hidden = false;
  }

  function closeSettings() {
    els.parentBackdrop.hidden = true;
    renderStartScreen();
  }

  els.btnCloseSettings.addEventListener('click', closeSettings);
  els.parentBackdrop.addEventListener('click', (e) => {
    if (e.target === els.parentBackdrop) closeSettings();
  });

  els.selectVoice.addEventListener('change', () => {
    state.settings.voiceURI = els.selectVoice.value;
    syncAudioSettings();
    saveState();
  });

  els.btnTestVoice.addEventListener('click', () => {
    window.lwAudio.unlock();
    window.lwAudio.speak('Hello! Let us learn English words together!', { isWord: false });
  });

  if (els.selectHuVoice) {
    els.selectHuVoice.addEventListener('change', () => {
      state.settings.huVoiceURI = els.selectHuVoice.value;
      syncAudioSettings();
      saveState();
    });
  }

  if (els.btnTestHuVoice) {
    els.btnTestHuVoice.addEventListener('click', () => {
      window.lwAudio.unlock();
      window.lwAudio.speakHungarian('Szia! Tanuljunk együtt szavakat!');
    });
  }

  document.querySelectorAll('.segmented').forEach((group) => {
    const key = group.dataset.setting;
    group.querySelectorAll('.seg-btn').forEach((btn) => {
      btn.addEventListener('click', () => {
        const raw = btn.dataset.value;
        if (key === 'hungarian') {
          state.settings.hungarian = raw === 'true';
        } else if (key === 'roundLength' || key === 'sessionLimit') {
          state.settings[key] = Number(raw);
        } else {
          state.settings[key] = raw;
        }
        syncAudioSettings();
        saveState();
        syncSettingsUI();
      });
    });
  });

  els.toggleAutoplay.addEventListener('change', () => {
    state.settings.autoPlay = els.toggleAutoplay.checked;
    saveState();
  });
  els.togglePraise.addEventListener('change', () => {
    state.settings.praise = els.togglePraise.checked;
    syncAudioSettings();
    saveState();
  });
  els.toggleSfx.addEventListener('change', () => {
    state.settings.sfx = els.toggleSfx.checked;
    syncAudioSettings();
    saveState();
  });

  els.btnResetProgress.addEventListener('click', () => {
    const ok = window.confirm('Reset all earned stars and learned words across all packs? This cannot be undone.');
    if (!ok) return;
    state.learned = {};
    state.reviewQueue = [];
    state.totalStars = 0;
    saveState();
    renderSettingsProgress();
    renderStartScreen();
  });

  // ==========================================
  // NAVIGATION BUTTONS
  // ==========================================
  els.btnPlayAll.addEventListener('click', () => {
    window.lwAudio.unlock();
    window.lwAudio.playTap();
    startRound(state.activePackId, 'all', true);
  });

  if (els.startCountPills) {
    els.startCountPills.querySelectorAll('.count-pill').forEach((pill) => {
      pill.addEventListener('click', () => {
        window.lwAudio.unlock();
        window.lwAudio.playTap();
        const val = Number(pill.dataset.count);
        state.settings.roundLength = Number.isNaN(val) ? 20 : val;
        saveState();
        renderStartScreen();
      });
    });
  }

  if (els.startHuPills) {
    els.startHuPills.querySelectorAll('.count-pill').forEach((pill) => {
      pill.addEventListener('click', () => {
        window.lwAudio.unlock();
        window.lwAudio.playTap();
        state.settings.hungarian = pill.dataset.hu === 'yes';
        saveState();
        renderStartScreen();
      });
    });
  }

  els.btnWordBook.addEventListener('click', () => {
    window.lwAudio.unlock();
    window.lwAudio.playTap();
    session.bookPackId = state.activePackId;
    session.bookFilter = 'all';
    renderWordBook();
    showScreen('book');
  });

  els.btnBookHome.addEventListener('click', () => {
    window.lwAudio.cancelSpeech();
    window.lwAudio.playTap();
    showScreen('start');
  });

  els.btnGameHome.addEventListener('click', () => {
    window.lwAudio.cancelSpeech();
    window.lwAudio.playTap();
    showScreen('start');
  });

  els.btnSpeaker.addEventListener('click', () => {
    window.lwAudio.unlock();
    if (session.currentWord) {
      window.lwAudio.speak(session.currentWord.word, { isWord: true, source: 'word' });
    }
  });

  if (els.btnHelper) {
    els.btnHelper.addEventListener('click', () => {
      window.lwAudio.unlock();
      if (session.currentHint && !session.locked) {
        // Always replay the exact same helper sentence chosen for this question!
        window.lwAudio.speak(session.currentHint, { isWord: false, source: 'helper' });
      }
    });
  }

  els.btnPlayMore.addEventListener('click', () => {
    window.lwAudio.unlock();
    window.lwAudio.playTap();
    startRound(session.packId, session.topicId, false);
  });

  els.btnCelebrateHome.addEventListener('click', () => {
    window.lwAudio.cancelSpeech();
    window.lwAudio.playTap();
    showScreen('start');
  });

  els.btnAllDoneHome.addEventListener('click', () => {
    window.lwAudio.cancelSpeech();
    window.lwAudio.playTap();
    session.roundsCompletedThisSession = 0;
    showScreen('start');
  });

  // Prevent accidental double-tap zoom on iOS
  let lastTouchEnd = 0;
  document.addEventListener('touchend', (e) => {
    const now = Date.now();
    if (now - lastTouchEnd <= 280) {
      e.preventDefault();
    }
    lastTouchEnd = now;
  }, { passive: false });

  // Register Service Worker for offline PWA support
  if ('serviceWorker' in navigator && (location.protocol === 'https:' || location.hostname === 'localhost' || location.hostname === '127.0.0.1')) {
    window.addEventListener('load', () => {
      navigator.serviceWorker.register('./sw.js').catch(() => {});
    });
  }

  // ---- Init ----
  syncAudioSettings();
  renderStartScreen();
})();
