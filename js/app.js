/**
 * 三国演义 — Romance of the Three Kingdoms
 * Application Logic — Míng-Silk / Gongbi Heavy-Colour / Trichrome Kingdom UI
 */
(function () {
  'use strict';

  // ── State ──────────────────────────────────────────────
  const state = {
    lang: 'zh',
    started: false,
    heroDismissed: false,
    currentChapter: 0,
    totalChapters: STORY.chapters.length,
    isPlaying: false,
    autoPlay: false,
    currentAudioChapter: -1
  };

  // ── DOM refs ───────────────────────────────────────────
  const $ = (sel, ctx = document) => ctx.querySelector(sel);
  const $$ = (sel, ctx = document) => [...ctx.querySelectorAll(sel)];

  const hero            = $('#hero');
  const beginBtn        = $('#begin-btn');
  const header          = $('#header');
  const chapterTray     = $('#chapterTray');
  const tripProgress    = $('#tripProgress');
  const tripBar         = $('#tripBar');
  const storyEl         = $('#story');
  const audioPlayer     = $('#audioPlayer');
  const prevBtn         = $('#prevBtn');
  const nextBtn         = $('#nextBtn');
  const langEn          = $('#langEn');
  const langZh          = $('#langZh');
  const autoplayBtn     = $('#autoplayBtn');
  const drumLabelZh     = $('#drumLabelZh');
  const drumLabelEn     = $('#drumLabelEn');
  const drumPlay        = $('#drumPlay');
  const drumBand        = $('#drumBand');
  const drumFill        = $('#drumFill');
  const drumCursor      = $('#drumCursor');
  const drumTime        = $('#drumTime');
  const particlesLayer  = $('#particlesLayer');

  // ── Helpers ────────────────────────────────────────────
  const CN_NUM = ['', '一', '二', '三', '四', '五', '六', '七', '八', '九'];

  // Kingdom mapping per chapter: which colour dominates
  const CHAPTER_KINGDOM = {
    1: 'shu',   // Peach Garden — warm, Shǔ cinnabar
    2: 'wei',   // Luoyang burning — Wèi black + fire
    3: 'shu',   // Three Visits — Shǔ cinnabar muffled by white
    4: 'shu',   // Longzhong — Shǔ's strategist, trichrome
    5: 'shu',   // Red Cliffs — Shǔ + Wú alliance, cinnabar fire
    6: 'shu',   // Maicheng — Shǔ cinnabar faded
    7: 'shu',   // Wuzhangyuan — Shǔ cinnabar dimmed
    8: 'gold'   // Three Houses — all resolve to gold
  };

  // ── Plum-Blossom Petals + Floating Seal-Script Chars ──
  const SEAL_CHARS = ['忠', '义', '智', '仁', '勇'];

  function spawnPetal() {
    if (!particlesLayer) return;
    const el = document.createElement('div');
    const x = Math.random() * 100;
    const dur = 5 + Math.random() * 6;
    const size = 3 + Math.random() * 4;
    const drift = (Math.random() - 0.5) * 30;
    const rot = Math.random() * 360;
    el.className = 'particle particle--petal';
    el.style.cssText = `
      left: ${x}%; top: -10px;
      width: ${size}px; height: ${size * 0.6}px;
      transform: translateX(${drift}px) rotate(${rot}deg);
      animation: petalFall ${dur}s ease-in forwards;
    `;
    particlesLayer.appendChild(el);
    setTimeout(() => el.remove(), dur * 1000);
  }

  function spawnChar() {
    if (!particlesLayer) return;
    const el = document.createElement('div');
    const x = Math.random() * 100;
    const dur = 6 + Math.random() * 5;
    const ch = SEAL_CHARS[Math.floor(Math.random() * SEAL_CHARS.length)];
    const drift = (Math.random() - 0.5) * 20;
    el.className = 'particle particle--char';
    el.textContent = ch;
    el.style.cssText = `
      left: ${x}%; bottom: -20px;
      transform: translateX(${drift}px);
      animation: charRise ${dur}s ease-in forwards;
    `;
    particlesLayer.appendChild(el);
    setTimeout(() => el.remove(), dur * 1000);
  }

  // inject particle keyframes once
  (function injectParticleKeyframes() {
    const style = document.createElement('style');
    style.textContent = `
      .particle--petal {
        position: absolute;
        background: var(--shu-cinnabar);
        border-radius: 50% 0 50% 0;
        opacity: 0;
        pointer-events: none;
      }
      .particle--char {
        position: absolute;
        font-family: var(--font-seal);
        font-size: 14px;
        color: var(--chalk-muted);
        opacity: 0;
        pointer-events: none;
      }
      @keyframes petalFall {
        0%   { opacity: 0; transform: translateY(0) rotate(0deg) scale(0); }
        15%  { opacity: 0.25; }
        50%  { opacity: 0.15; }
        85%  { opacity: 0.06; }
        100% { opacity: 0; transform: translateY(100vh) rotate(360deg) scale(0.4); }
      }
      @keyframes charRise {
        0%   { opacity: 0; transform: translateY(0) scale(0.8); }
        15%  { opacity: 0.12; }
        50%  { opacity: 0.08; }
        85%  { opacity: 0.03; }
        100% { opacity: 0; transform: translateY(-100vh) scale(0.5); }
      }
    `;
    document.head.appendChild(style);
  })();

  let particleInterval;
  function startParticles() {
    spawnPetal();
    spawnChar();
    particleInterval = setInterval(() => {
      spawnPetal();
      spawnChar();
    }, 1600);
  }

  // ── Chapter rendering ─────────────────────────────────
  function renderChapters() {
    storyEl.innerHTML = '';

    STORY.chapters.forEach((ch, idx) => {
      const article = document.createElement('article');
      article.className = `story-chapter${idx === 0 ? ' active' : ''}`;
      article.dataset.chapter = ch.id;

      const numCN = CN_NUM[ch.id] || String(ch.id);
      const kingdom = CHAPTER_KINGDOM[ch.id] || 'shu';

      // Annotation block (new vs nezha)
      const annotationHTML = ch.annotation
        ? `<div class="chapter-annotation">
            <div class="annotation-icon">📜</div>
            <p>${ch.annotation}</p>
           </div>`
        : '';

      article.innerHTML = `
        <div class="chapter-badge" data-kingdom="${kingdom}">
          <span class="chapter-num">Chapter ${ch.id} · 第${numCN}章</span>
        </div>

        <div class="illustration-frame">
          <img src="images/${ch.image}"
               alt="${ch.title.en} — ${ch.title.zh}"
               loading="${idx === 0 ? 'eager' : 'lazy'}"
               width="1024" height="768">
          <div class="illustration-vignette"></div>
          <div class="illustration-glow" data-glow data-kingdom="${kingdom}"></div>
        </div>

        <div class="chapter-titles">
          <h2 class="chapter-title-en">${ch.title.en}</h2>
          <h2 class="chapter-title-zh">${ch.title.zh}</h2>
          <p class="chapter-title-pinyin">${ch.title.pinyin}</p>
        </div>

        <div class="chapter-audio">
          <button class="audio-play-btn" data-chapter="${ch.id}" aria-label="Play chapter ${ch.id}">
            <svg class="icon-play" viewBox="0 0 24 24" fill="currentColor"><path d="M8 5v14l11-7z"/></svg>
            <svg class="icon-pause" viewBox="0 0 24 24" fill="currentColor" style="display:none"><path d="M6 19h4V5H6v14zm8-14v14h4V5h-4z"/></svg>
          </button>
          <div class="audio-progress" data-chapter="${ch.id}">
            <div class="audio-progress-fill" data-chapter="${ch.id}"></div>
          </div>
          <span class="audio-time" data-chapter="${ch.id}">0:00</span>
        </div>

        <div class="ding-divider">
          <div class="ding-divider__line"></div>
          <div class="ding-divider__icon" data-ding>
            <svg viewBox="0 0 24 20" fill="none" xmlns="http://www.w3.org/2000/svg">
              <path d="M4 6h16v2H4z" fill="var(--gold)" opacity="0.5"/>
              <path d="M6 4h12v2H6z" fill="var(--gold)" opacity="0.3"/>
              <path d="M7 8v8h10V8" stroke="var(--gold)" stroke-width="1.2" fill="none"/>
              <path d="M5 16h14" stroke="var(--gold)" stroke-width="1.2"/>
              <circle cx="9" cy="10" r="0.8" fill="var(--gold)" opacity="0.4"/>
              <circle cx="15" cy="10" r="0.8" fill="var(--gold)" opacity="0.4"/>
            </svg>
          </div>
          <div class="ding-divider__line"></div>
        </div>

        <div class="chapter-content">
          <div class="content-en">
            ${ch.content.en.split('\n\n').map(p => `<p>${p}</p>`).join('')}
          </div>
          <div class="content-zh-grid">
            <p class="zh-text">${ch.content.zh}</p>
            <p class="pinyin-line">${ch.content.pinyin}</p>
          </div>
          ${annotationHTML}
        </div>
      `;

      storyEl.appendChild(article);
    });
  }

  // ── Chapter tray nav ──────────────────────────────────
  function renderChapterTray() {
    chapterTray.innerHTML = '';
    STORY.chapters.forEach((ch, idx) => {
      const chip = document.createElement('button');
      chip.className = `chapter-chip${idx === 0 ? ' active' : ''}`;
      chip.dataset.ch = ch.id;
      const kingdom = CHAPTER_KINGDOM[ch.id] || 'shu';
      chip.dataset.kingdom = kingdom;
      chip.setAttribute('aria-label', `Chapter ${ch.id}: ${ch.title.en}`);
      chip.addEventListener('click', () => goToChapter(idx));
      chapterTray.appendChild(chip);
    });
  }

  // ── Navigation ────────────────────────────────────────
  function goToChapter(idx) {
    if (idx < 0 || idx >= state.totalChapters) return;
    if (idx === state.currentChapter && state.heroDismissed && state.started) return;

    state.currentChapter = idx;

    if (state.isPlaying) {
      audioPlayer.pause();
      state.isPlaying = false;
    }

    $$('.story-chapter').forEach((el, i) => {
      const isActive = i === idx;
      el.classList.toggle('active', isActive);
      el.style.display = isActive ? 'block' : 'none';
    });

    $$('.chapter-chip').forEach((chip, i) => {
      chip.classList.toggle('active', i === idx);
      chip.classList.toggle('visited', i < idx);
    });

    prevBtn.disabled = idx === 0;
    nextBtn.disabled = idx === state.totalChapters - 1;

    const ch = STORY.chapters[idx];
    drumLabelZh.textContent = `第${CN_NUM[ch.id]}章`;
    drumLabelEn.textContent = `Ch ${ch.id}`;

    $$('.audio-progress-fill').forEach(el => el.style.width = '0%');
    $$('.audio-time').forEach(el => el.textContent = '0:00');

    updateDrum(0);
    storyEl.scrollIntoView({ behavior: 'smooth', block: 'start' });
    setTimeout(() => triggerChapterAnimations(idx), 200);
    updateTripProgress();

    if (state.autoPlay) {
      setTimeout(() => playChapter(idx), 600);
    }
  }

  // ── Chapter animations ────────────────────────────────
  function triggerChapterAnimations(idx) {
    const chapter = $$('.story-chapter')[idx];
    if (!chapter) return;

    const glow = chapter.querySelector('[data-glow]');
    if (glow) {
      glow.classList.remove('bloom');
      void glow.offsetWidth;
      glow.classList.add('bloom');
    }

    const ding = chapter.querySelector('[data-ding]');
    if (ding) {
      ding.classList.remove('visible');
      void ding.offsetWidth;
      ding.classList.add('visible');
    }
  }

  // ── Trip progress (问鼎) ──────────────────────────────
  function updateTripProgress() {
    const pct = ((state.currentChapter + 1) / state.totalChapters) * 100;
    tripBar.style.setProperty('--pct', pct + '%');
    tripBar.style.width = pct + '%';
  }

  // ── Drum (war-drum audio console) ─────────────────────
  function updateDrum(pct) {
    const p = Math.min(Math.max(pct, 0), 100);
    drumFill.style.setProperty('--pct', p + '%');
    drumCursor.style.setProperty('--pct', p + '%');
  }

  // ── Audio ─────────────────────────────────────────────
  function getAudioSrc(chapterId) {
    return `audio/${state.lang === 'zh' ? 'zh' : 'en'}/chapter-${chapterId}.mp3`;
  }

  function playChapter(idx) {
    const ch = STORY.chapters[idx];
    if (!ch) return;

    const wasCurrent = state.currentAudioChapter === idx;
    state.currentAudioChapter = idx;

    if (!wasCurrent || !audioPlayer.src) {
      audioPlayer.src = getAudioSrc(ch.id);
      audioPlayer.currentTime = 0;
    }
    // else: resuming same chapter from paused position

    audioPlayer.play().then(() => {
      state.isPlaying = true;
      updateAllPlayButtons();
    }).catch(err => {
      console.warn('Audio play failed:', err);
      state.isPlaying = false;
      updateAllPlayButtons();
    });
  }

  function togglePlay(idx) {
    const ch = STORY.chapters[idx];
    if (!ch) return;

    if (state.isPlaying && state.currentAudioChapter === idx) {
      // Pause
      audioPlayer.pause();
      state.isPlaying = false;
      updateAllPlayButtons();
    } else {
      // Play (resume or new chapter)
      state.isPlaying = true;
      updateAllPlayButtons();
      if (state.currentAudioChapter === idx) {
        audioPlayer.play().catch((e) => {
          state.isPlaying = false;
          updateAllPlayButtons();
        });
      } else {
        playChapter(idx);
      }
    }
  }

  function updateAllPlayButtons() {
    $$('.audio-play-btn').forEach(btn => {
      const cid = parseInt(btn.dataset.chapter);
      const isOn = cid === state.currentAudioChapter && state.isPlaying;
      btn.classList.toggle('playing', isOn);
      const playSvg  = btn.querySelector('.icon-play');
      const pauseSvg = btn.querySelector('.icon-pause');
      if (playSvg && pauseSvg) {
        playSvg.style.display  = isOn ? 'none' : '';
        pauseSvg.style.display = isOn ? '' : 'none';
      }
      btn.setAttribute('aria-label', isOn ? 'Pause' : 'Play');
    });

    const playSvg  = drumPlay.querySelector('.icon-play');
    const pauseSvg = drumPlay.querySelector('.icon-pause');
    if (state.isPlaying) {
      playSvg.style.display = 'none';
      pauseSvg.style.display = '';
      drumPlay.classList.add('playing');
    } else {
      playSvg.style.display = '';
      pauseSvg.style.display = 'none';
      drumPlay.classList.remove('playing');
    }
  }

  // ── Audio events ──────────────────────────────────────
  audioPlayer.addEventListener('timeupdate', () => {
    if (state.currentAudioChapter < 0 || !audioPlayer.duration) return;
    const ch = STORY.chapters[state.currentAudioChapter];
    if (!ch) return;

    const pct = audioPlayer.currentTime / audioPlayer.duration;

    const fill = $(`.audio-progress-fill[data-chapter="${ch.id}"]`);
    if (fill) fill.style.width = `${Math.min(pct * 100, 100)}%`;

    const timeEl = $(`.audio-time[data-chapter="${ch.id}"]`);
    if (timeEl) {
      const m = Math.floor(audioPlayer.currentTime / 60);
      const s = Math.floor(audioPlayer.currentTime % 60);
      timeEl.textContent = `${m}:${s.toString().padStart(2, '0')}`;
    }

    updateDrum(pct * 100);
    const m = Math.floor(audioPlayer.currentTime / 60);
    const s = Math.floor(audioPlayer.currentTime % 60);
    drumTime.textContent = `${m}:${s.toString().padStart(2, '0')}`;
  });

  audioPlayer.addEventListener('ended', () => {
    const chIdx = state.currentAudioChapter;
    state.isPlaying = false;
    updateAllPlayButtons();

    const ch = STORY.chapters[chIdx];
    if (ch) {
      const fill = $(`.audio-progress-fill[data-chapter="${ch.id}"]`);
      if (fill) fill.style.width = '0%';
    }
    updateDrum(0);
    drumTime.textContent = '0:00';

    if (state.autoPlay && chIdx < state.totalChapters - 1) {
      setTimeout(() => goToChapter(chIdx + 1), 1200);
    }
  });

  audioPlayer.addEventListener('error', () => {
    state.isPlaying = false;
    updateAllPlayButtons();
  });

  // ── Click to seek ─────────────────────────────────────
  document.addEventListener('click', (e) => {
    const bar = e.target.closest('.audio-progress');
    if (!bar) return;
    const cid = parseInt(bar.dataset.chapter);
    if (cid !== state.currentAudioChapter) return;
    if (!audioPlayer.duration) return;
    const rect = bar.getBoundingClientRect();
    const pct = (e.clientX - rect.left) / rect.width;
    audioPlayer.currentTime = pct * audioPlayer.duration;
  });

  drumBand.addEventListener('click', (e) => {
    if (!audioPlayer.duration) return;
    const rect = drumBand.getBoundingClientRect();
    const pct = (e.clientX - rect.left) / rect.width;
    audioPlayer.currentTime = pct * audioPlayer.duration;
  });

  document.addEventListener('click', (e) => {
    const btn = e.target.closest('.audio-play-btn');
    if (!btn) return;
    const cid = parseInt(btn.dataset.chapter);
    togglePlay(STORY.chapters.findIndex(c => c.id === cid));
  });

  drumPlay.addEventListener('click', () => {
    if (state.isPlaying) {
      togglePlay(state.currentAudioChapter);
    } else if (state.currentAudioChapter >= 0) {
      togglePlay(state.currentAudioChapter);
    } else {
      playChapter(state.currentChapter);
    }
  });

  // ── Nav buttons ───────────────────────────────────────
  prevBtn.addEventListener('click', () => {
    if (state.currentChapter > 0) goToChapter(state.currentChapter - 1);
  });
  nextBtn.addEventListener('click', () => {
    if (state.currentChapter < state.totalChapters - 1) goToChapter(state.currentChapter + 1);
  });

  // ── Language toggle ───────────────────────────────────
  function setLang(lang) {
    state.lang = lang;
    document.documentElement.dataset.lang = lang;
    document.documentElement.lang = lang === 'en' ? 'en' : 'zh-Hans';

    langEn.classList.toggle('active', lang === 'en');
    langEn.setAttribute('aria-pressed', lang === 'en');
    langZh.classList.toggle('active', lang === 'zh');
    langZh.setAttribute('aria-pressed', lang === 'zh');

    if (state.isPlaying && state.currentAudioChapter >= 0) {
      const ch = STORY.chapters[state.currentAudioChapter];
      if (ch) {
        const src = getAudioSrc(ch.id);
        const ct = audioPlayer.currentTime;
        audioPlayer.src = src;
        audioPlayer.currentTime = ct;
        audioPlayer.play().catch(() => {});
      }
    }
  }

  langEn.addEventListener('click', () => setLang('en'));
  langZh.addEventListener('click', () => setLang('zh'));

  // ── Auto-play ─────────────────────────────────────────
  autoplayBtn.addEventListener('click', () => {
    state.autoPlay = !state.autoPlay;
    autoplayBtn.classList.toggle('active', state.autoPlay);
    if (state.autoPlay && !state.isPlaying) {
      playChapter(state.currentChapter);
    }
  });

  // ── Keyboard shortcuts ────────────────────────────────
  document.addEventListener('keydown', (e) => {
    if (!state.started) return;
    if (e.target.tagName === 'INPUT' || e.target.tagName === 'TEXTAREA') return;

    switch (e.key) {
      case 'ArrowLeft':
        e.preventDefault();
        if (state.currentChapter > 0) goToChapter(state.currentChapter - 1);
        break;
      case 'ArrowRight':
        e.preventDefault();
        if (state.currentChapter < state.totalChapters - 1) goToChapter(state.currentChapter + 1);
        break;
      case ' ':
        e.preventDefault();
        if (state.isPlaying) {
          togglePlay(state.currentAudioChapter);
        } else if (state.currentAudioChapter >= 0) {
          togglePlay(state.currentAudioChapter);
        } else {
          playChapter(state.currentChapter);
        }
        break;
      case 'a': case 'A':
        if (!e.ctrlKey && !e.metaKey) autoplayBtn.click();
        break;
    }
  });

  // ── Hero → Story transition ───────────────────────────
  beginBtn.addEventListener('click', () => {
    state.started = true;
    hero.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
    hero.style.opacity = '0';
    hero.style.transform = 'translateY(-20px)';
    setTimeout(() => {
      hero.style.display = 'none';
      state.heroDismissed = true;
      header.style.display = '';
      tripProgress.style.display = '';
      goToChapter(0);
      startParticles();
    }, 600);
  });

  // ── Init ──────────────────────────────────────────────
  function init() {
    renderChapters();
    renderChapterTray();

    header.style.display = 'none';
    tripProgress.style.display = 'none';

    prevBtn.disabled = true;
    nextBtn.disabled = false;

    setLang('zh');
  }

  init();
})();
