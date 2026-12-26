/**
 * assets/common.js — Thư viện dùng chung cho mọi môn học (Skill sgk-to-web)
 * Bao gồm:
 *  1. Dark Mode đồng bộ theo môn (đọc <meta name="subject-theme-key">, mặc định: lop6_theme)
 *  2. Bộ đọc giọng nói phân đoạn (Chunked Web Speech TTS < 170 ký tự) + thanh #ttsBar nổi
 *     Hỗ trợ mặc định Tiếng Việt ('vi-VN') và Tiếng Anh ('en-US' / 'en-GB')
 *  3. Sao chép link chia sẻ copyShareLink(btnId)
 */
(function () {
  'use strict';

  /* =========================================================================
   * 1. DARK MODE ĐỒNG BỘ THEO MÔN
   * ========================================================================= */
  function resolveThemeKey() {
    var meta = document.querySelector('meta[name="subject-theme-key"]');
    if (meta && meta.content && meta.content.trim()) {
      return meta.content.trim();
    }
    return 'lop6_theme';
  }

  var THEME_KEY = resolveThemeKey();

  function getPreferredTheme() {
    try {
      var saved = localStorage.getItem(THEME_KEY);
      if (saved === 'dark' || saved === 'light') return saved;
    } catch (e) {}
    if (window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches) {
      return 'dark';
    }
    return 'light';
  }

  function updateThemeUI(theme) {
    var isDark = theme === 'dark';
    document.documentElement.classList.toggle('dark', isDark);

    var icon = document.getElementById('themeIcon');
    var label = document.getElementById('themeLabel');
    var toggle = document.getElementById('themeToggle');

    if (icon) icon.textContent = isDark ? '☀️' : '🌙';
    if (label) label.textContent = isDark ? 'Sáng' : 'Tối';
    if (toggle) {
      toggle.setAttribute('aria-pressed', isDark ? 'true' : 'false');
      toggle.title = isDark ? 'Chuyển sang giao diện Sáng' : 'Chuyển sang giao diện Tối';
    }
  }

  function applyTheme(theme) {
    var normalized = theme === 'dark' ? 'dark' : 'light';
    try {
      localStorage.setItem(THEME_KEY, normalized);
    } catch (e) {}
    updateThemeUI(normalized);
  }

  function toggleTheme() {
    var isDark = document.documentElement.classList.contains('dark');
    applyTheme(isDark ? 'light' : 'dark');
  }

  function initTheme() {
    updateThemeUI(getPreferredTheme());
    var toggle = document.getElementById('themeToggle');
    if (toggle && !toggle.dataset.subjectThemeBound) {
      toggle.dataset.subjectThemeBound = '1';
      toggle.addEventListener('click', toggleTheme);
    }
  }

  // Áp dụng sớm nhất có thể để tránh nhấp nháy giao diện
  document.documentElement.classList.toggle('dark', getPreferredTheme() === 'dark');

  /* =========================================================================
   * 2. BỘ ĐỌC GIỌNG NÓI PHÂN ĐOẠN (CHUNKED WEB SPEECH TTS — VI / EN)
   * ========================================================================= */
  var MAX_CHUNK_LEN = 165; // < 170 ký tự mỗi đoạn để tránh ngắt giọng trên Chrome/Edge
  var ttsState = {
    activeId: null,
    title: '',
    lang: 'vi-VN',
    chunks: [],
    index: 0,
    rate: 1.0,
    isPlaying: false,
    isPaused: false,
    sessionToken: 0,
    voice: null
  };

  function selectBestVoice(targetLang) {
    if (!('speechSynthesis' in window)) return null;
    var voices = window.speechSynthesis.getVoices() || [];
    if (!voices.length) return null;

    var langNorm = String(targetLang || 'vi-VN').toLowerCase();
    var langPrefix = langNorm.split('-')[0];

    var matched = voices.filter(function (v) {
      var vLang = (v.lang || '').toLowerCase();
      var vName = (v.name || '').toLowerCase();
      if (langPrefix === 'vi') {
        return vLang.indexOf('vi') === 0 || vName.indexOf('vietnam') !== -1 || vName.indexOf('tiếng việt') !== -1;
      }
      return vLang.indexOf(langPrefix) === 0;
    });

    if (!matched.length) return null;

    function scoreVoice(v) {
      var n = (v.name || '').toLowerCase();
      var vLang = (v.lang || '').toLowerCase();
      var score = 0;
      if (langPrefix === 'vi') {
        if (n.indexOf('hoaimy') !== -1 || n.indexOf('hoai my') !== -1) score += 100;
        if (n.indexOf('namminh') !== -1 || n.indexOf('nam minh') !== -1) score += 90;
      } else if (langPrefix === 'en') {
        if (n.indexOf('aria') !== -1 || n.indexOf('jenny') !== -1 || n.indexOf('guy') !== -1) score += 80;
        if (n.indexOf('samantha') !== -1) score += 60;
      }
      if (n.indexOf('natural') !== -1) score += 50;
      if (n.indexOf('google') !== -1) score += 45;
      if (n.indexOf('online') !== -1) score += 20;
      if (vLang === langNorm) score += 15;
      return score;
    }

    matched.sort(function (a, b) {
      return scoreVoice(b) - scoreVoice(a);
    });
    return matched[0];
  }

  function splitTextToChunks(rawText) {
    var cleaned = String(rawText || '')
      .replace(/\s+/g, ' ')
      .trim();
    if (!cleaned) return [];

    var roughSentences = cleaned.match(/[^.!?;:]+[.!?;:]*/g) || [cleaned];
    var chunks = [];

    roughSentences.forEach(function (sentence) {
      var s = sentence.trim();
      if (!s) return;

      if (s.length <= MAX_CHUNK_LEN) {
        if (chunks.length && (chunks[chunks.length - 1].length + 1 + s.length) <= MAX_CHUNK_LEN) {
          chunks[chunks.length - 1] += ' ' + s;
        } else {
          chunks.push(s);
        }
        return;
      }

      var subParts = s.split(/,\s*/);
      var current = '';
      subParts.forEach(function (part, idx) {
        var piece = idx < subParts.length - 1 ? part + ',' : part;
        if (piece.length > MAX_CHUNK_LEN) {
          if (current) {
            chunks.push(current.trim());
            current = '';
          }
          var words = piece.split(' ');
          var buf = '';
          words.forEach(function (w) {
            if ((buf + ' ' + w).trim().length <= MAX_CHUNK_LEN) {
              buf = (buf ? buf + ' ' : '') + w;
            } else {
              if (buf) chunks.push(buf.trim());
              buf = w;
            }
          });
          if (buf) chunks.push(buf.trim());
        } else if ((current + ' ' + piece).trim().length <= MAX_CHUNK_LEN) {
          current = (current ? current + ' ' : '') + piece;
        } else {
          if (current) chunks.push(current.trim());
          current = piece;
        }
      });
      if (current) chunks.push(current.trim());
    });

    return chunks.filter(Boolean);
  }

  function ensureTTSBar() {
    var bar = document.getElementById('ttsBar');
    if (bar) return bar;
    if (!document.body) return null;

    bar = document.createElement('div');
    bar.id = 'ttsBar';
    bar.setAttribute('role', 'region');
    bar.setAttribute('aria-label', 'Trình đọc giọng nói');
    bar.className = [
      'fixed bottom-4 left-1/2 -translate-x-1/2 z-50 hidden',
      'w-[94%] max-w-xl rounded-2xl border border-slate-200 dark:border-slate-700',
      'bg-white/95 dark:bg-slate-900/95 backdrop-blur-md shadow-2xl',
      'px-4 py-3 text-slate-800 dark:text-slate-100 transition-opacity'
    ].join(' ');

    bar.innerHTML =
      '<div class="flex flex-wrap items-center justify-between gap-2">' +
        '<div class="flex items-center gap-2 min-w-0 flex-1">' +
          '<span class="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-xl bg-emerald-100 dark:bg-emerald-900/50 text-emerald-700 dark:text-emerald-300 text-base">🔊</span>' +
          '<div class="min-w-0">' +
            '<div id="ttsTitle" class="text-sm font-semibold truncate">Đang đọc...</div>' +
            '<div id="ttsProgress" class="text-xs text-slate-500 dark:text-slate-400">Đoạn 0/0</div>' +
          '</div>' +
        '</div>' +
        '<div class="flex items-center gap-1.5">' +
          '<button type="button" id="ttsPauseBtn" class="px-2.5 py-1.5 rounded-lg text-xs font-semibold bg-emerald-600 hover:bg-emerald-700 text-white transition">⏸ Tạm dừng</button>' +
          '<button type="button" id="ttsStopBtn" class="px-2.5 py-1.5 rounded-lg text-xs font-semibold bg-rose-100 hover:bg-rose-200 dark:bg-rose-900/40 dark:hover:bg-rose-900/70 text-rose-700 dark:text-rose-300 transition">⏹ Dừng</button>' +
        '</div>' +
      '</div>' +
      '<div class="mt-2 pt-2 border-t border-slate-100 dark:border-slate-800 flex items-center justify-between gap-2 text-xs">' +
        '<span class="text-slate-500 dark:text-slate-400">Tốc độ đọc:</span>' +
        '<div class="flex items-center gap-1">' +
          '<button type="button" data-tts-rate="0.85" class="tts-rate-btn px-2 py-1 rounded-md font-medium border border-slate-200 dark:border-slate-700 hover:bg-slate-100 dark:hover:bg-slate-800 transition">0.85x</button>' +
          '<button type="button" data-tts-rate="1" class="tts-rate-btn px-2 py-1 rounded-md font-medium border border-emerald-500 bg-emerald-50 dark:bg-emerald-900/40 text-emerald-700 dark:text-emerald-300 transition">1.0x</button>' +
          '<button type="button" data-tts-rate="1.15" class="tts-rate-btn px-2 py-1 rounded-md font-medium border border-slate-200 dark:border-slate-700 hover:bg-slate-100 dark:hover:bg-slate-800 transition">1.15x</button>' +
        '</div>' +
      '</div>';

    document.body.appendChild(bar);

    document.getElementById('ttsPauseBtn').addEventListener('click', togglePauseTTS);
    document.getElementById('ttsStopBtn').addEventListener('click', stopTTS);
    bar.querySelectorAll('.tts-rate-btn').forEach(function (btn) {
      btn.addEventListener('click', function () {
        setTTSRate(parseFloat(btn.getAttribute('data-tts-rate')));
      });
    });

    return bar;
  }

  function updateTTSBarUI() {
    var bar = ensureTTSBar();
    if (!bar) return;

    if (!ttsState.isPlaying && !ttsState.isPaused) {
      bar.classList.add('hidden');
      return;
    }

    bar.classList.remove('hidden');
    var titleEl = document.getElementById('ttsTitle');
    var progEl = document.getElementById('ttsProgress');
    var pauseBtn = document.getElementById('ttsPauseBtn');

    if (titleEl) titleEl.textContent = ttsState.title || 'Đang đọc bài giảng';
    if (progEl) {
      var cur = Math.min(ttsState.index + 1, ttsState.chunks.length);
      progEl.textContent = (ttsState.isPaused ? 'Đã tạm dừng · ' : 'Đang đọc · ') + 'Đoạn ' + cur + '/' + ttsState.chunks.length;
    }
    if (pauseBtn) {
      pauseBtn.textContent = ttsState.isPaused ? '▶ Tiếp tục' : '⏸ Tạm dừng';
    }

    bar.querySelectorAll('.tts-rate-btn').forEach(function (btn) {
      var r = parseFloat(btn.getAttribute('data-tts-rate'));
      var active = Math.abs(r - ttsState.rate) < 0.01;
      btn.className = active
        ? 'tts-rate-btn px-2 py-1 rounded-md font-semibold border border-emerald-500 bg-emerald-50 dark:bg-emerald-900/40 text-emerald-700 dark:text-emerald-300 transition'
        : 'tts-rate-btn px-2 py-1 rounded-md font-medium border border-slate-200 dark:border-slate-700 hover:bg-slate-100 dark:hover:bg-slate-800 transition';
    });
  }

  function speakCurrentChunk(token) {
    if (token !== ttsState.sessionToken) return;
    if (ttsState.index >= ttsState.chunks.length) {
      stopTTS();
      return;
    }

    var utter = new SpeechSynthesisUtterance(ttsState.chunks[ttsState.index]);
    utter.lang = ttsState.lang || 'vi-VN';
    utter.rate = ttsState.rate;
    var voice = ttsState.voice || selectBestVoice(utter.lang);
    if (voice) {
      ttsState.voice = voice;
      utter.voice = voice;
    }

    utter.onend = function () {
      if (token !== ttsState.sessionToken || ttsState.isPaused) return;
      ttsState.index += 1;
      if (ttsState.index < ttsState.chunks.length) {
        updateTTSBarUI();
        speakCurrentChunk(token);
      } else {
        stopTTS();
      }
    };

    utter.onerror = function (ev) {
      if (token !== ttsState.sessionToken) return;
      if (ev && (ev.error === 'interrupted' || ev.error === 'canceled')) return;
      stopTTS();
    };

    updateTTSBarUI();
    window.speechSynthesis.speak(utter);
  }

  function startTTS(id, title, text, lang) {
    if (!('speechSynthesis' in window)) {
      alert('Trình duyệt hiện tại không hỗ trợ đọc giọng nói (Web Speech API).');
      return;
    }

    if (ttsState.isPlaying && ttsState.activeId && id && ttsState.activeId === id) {
      stopTTS();
      return;
    }

    var chunks = splitTextToChunks(text);
    if (!chunks.length) return;

    var chosenLang = lang || 'vi-VN';
    window.speechSynthesis.cancel();
    ttsState.sessionToken += 1;
    ttsState.activeId = id || null;
    ttsState.title = title || 'Đang đọc nội dung';
    ttsState.lang = chosenLang;
    ttsState.chunks = chunks;
    ttsState.index = 0;
    ttsState.isPlaying = true;
    ttsState.isPaused = false;
    ttsState.voice = selectBestVoice(chosenLang);

    ensureTTSBar();
    speakCurrentChunk(ttsState.sessionToken);
  }

  function stopTTS() {
    ttsState.sessionToken += 1;
    ttsState.activeId = null;
    ttsState.chunks = [];
    ttsState.index = 0;
    ttsState.isPlaying = false;
    ttsState.isPaused = false;
    if ('speechSynthesis' in window) {
      window.speechSynthesis.cancel();
    }
    updateTTSBarUI();
  }

  function togglePauseTTS() {
    if (!('speechSynthesis' in window)) return;
    if (!ttsState.isPlaying && !ttsState.isPaused) return;

    if (!ttsState.isPaused) {
      ttsState.isPaused = true;
      ttsState.isPlaying = false;
      window.speechSynthesis.cancel();
      updateTTSBarUI();
    } else {
      ttsState.isPaused = false;
      ttsState.isPlaying = true;
      ttsState.sessionToken += 1;
      speakCurrentChunk(ttsState.sessionToken);
    }
  }

  function setTTSRate(r) {
    var rate = parseFloat(r);
    if (isNaN(rate) || rate < 0.5 || rate > 2.0) return;
    ttsState.rate = rate;
    updateTTSBarUI();

    if (ttsState.isPlaying && !ttsState.isPaused && ttsState.chunks.length) {
      window.speechSynthesis.cancel();
      ttsState.sessionToken += 1;
      speakCurrentChunk(ttsState.sessionToken);
    }
  }

  if ('speechSynthesis' in window) {
    window.speechSynthesis.onvoiceschanged = function () {
      ttsState.voice = selectBestVoice(ttsState.lang);
    };
    window.addEventListener('beforeunload', function () {
      window.speechSynthesis.cancel();
    });
  }

  /* =========================================================================
   * 3. SAO CHÉP LINK CHIA SẺ copyShareLink(btnId)
   * ========================================================================= */
  function copyShareLink(btnId) {
    var url = window.location.href;
    var btn = btnId ? document.getElementById(btnId) : null;

    function showCopiedFeedback() {
      if (!btn) return;
      if (!btn.dataset.origHtml) {
        btn.dataset.origHtml = btn.innerHTML;
      }
      btn.innerHTML = '✅ Đã sao chép link!';
      clearTimeout(btn._copyTimer);
      btn._copyTimer = setTimeout(function () {
        if (btn.dataset.origHtml) btn.innerHTML = btn.dataset.origHtml;
      }, 2000);
    }

    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(url).then(showCopiedFeedback).catch(function () {
        fallbackCopy(url, showCopiedFeedback);
      });
    } else {
      fallbackCopy(url, showCopiedFeedback);
    }
  }

  function fallbackCopy(text, onDone) {
    try {
      var ta = document.createElement('textarea');
      ta.value = text;
      ta.setAttribute('readonly', '');
      ta.style.position = 'fixed';
      ta.style.opacity = '0';
      document.body.appendChild(ta);
      ta.select();
      document.execCommand('copy');
      document.body.removeChild(ta);
      if (onDone) onDone();
    } catch (e) {
      window.prompt('Sao chép đường link bên dưới:', text);
    }
  }

  /* =========================================================================
   * 4. LƯU TIẾN ĐỘ XUYÊN TRANG (SubjectProgress — sgk-to-web v2.0)
   * ========================================================================= */
  var PROG_KEY = (function () {
    var meta = document.querySelector('meta[name="subject-theme-key"]');
    var base = meta && meta.content ? meta.content.replace(/_theme$/, '') : 'subject';
    return base + '_progress_v1';
  })();

  function readProgress() {
    try {
      var raw = localStorage.getItem(PROG_KEY);
      if (raw) {
        var parsed = JSON.parse(raw);
        if (parsed && typeof parsed === 'object') {
          parsed.lessons = parsed.lessons || {};
          parsed.hk1Principles = parsed.hk1Principles || {};
          parsed.hk1Tasks = parsed.hk1Tasks || {};
          parsed.exams = parsed.exams || {};
          parsed.visitedNodes = parsed.visitedNodes || {};
          parsed.lastVisited = parsed.lastVisited || null;
          return parsed;
        }
      }
    } catch (e) {}
    return { lessons: {}, hk1Principles: {}, hk1Tasks: {}, exams: {}, visitedNodes: {}, lastVisited: null };
  }

  function writeProgress(data) {
    try { localStorage.setItem(PROG_KEY, JSON.stringify(data)); } catch (e) {}
    return data;
  }

  var SubjectProgress = {
    getAll: readProgress,
    saveLessonStars: function (lessonId, stars, total) {
      var data = readProgress();
      var prev = (data.lessons[lessonId] && data.lessons[lessonId].stars) || 0;
      data.lessons[lessonId] = { stars: Math.max(prev, Number(stars) || 0), total: Number(total) || 5, updatedAt: Date.now() };
      return writeProgress(data);
    },
    getLessonStars: function (lessonId) {
      var data = readProgress();
      return data.lessons[lessonId] || null;
    },
    setPrincipleDone: function (id, done) {
      var data = readProgress();
      if (done) data.hk1Principles[id] = true;
      else delete data.hk1Principles[id];
      return writeProgress(data);
    },
    togglePrinciple: function (id) {
      var data = readProgress();
      if (data.hk1Principles[id]) delete data.hk1Principles[id];
      else data.hk1Principles[id] = true;
      return writeProgress(data);
    },
    markTaskDone: function (taskId, done) {
      var data = readProgress();
      if (done === false) delete data.hk1Tasks[taskId];
      else data.hk1Tasks[taskId] = true;
      return writeProgress(data);
    },
    markNodeVisited: function (nodeKey) {
      if (!nodeKey) return null;
      var data = readProgress();
      data.visitedNodes[nodeKey] = true;
      return writeProgress(data);
    },
    getVisitedNodes: function () {
      var data = readProgress();
      return data.visitedNodes || {};
    },
    saveLastVisited: function (entry) {
      if (!entry || !entry.href) return null;
      var data = readProgress();
      data.lastVisited = { href: entry.href, title: entry.title || '', path: entry.path || '', ts: Date.now() };
      return writeProgress(data);
    },
    getLastVisited: function () {
      var data = readProgress();
      return data.lastVisited || null;
    },
    saveExamScore: function (examId, score10) {
      var data = readProgress();
      var val = Math.round(Math.max(0, Math.min(10, Number(score10) || 0)) * 10) / 10;
      var prev = (data.exams[examId] && data.exams[examId].best) || 0;
      data.exams[examId] = { best: Math.max(prev, val), last: val, updatedAt: Date.now() };
      return writeProgress(data);
    },
    getBestScore: function (examId) {
      var data = readProgress();
      return data.exams[examId] || null;
    },
    getSummary: function () {
      var data = readProgress();
      var totalStars = 0;
      Object.keys(data.lessons).forEach(function (k) { totalStars += Number(data.lessons[k].stars) || 0; });
      return {
        totalStars: totalStars,
        lessonsDone: Object.keys(data.lessons).length,
        visitedCount: Object.keys(data.visitedNodes || {}).length,
        hk1Principles: Object.keys(data.hk1Principles).length,
        hk1Tasks: Object.keys(data.hk1Tasks).length,
        hk1ExamBest: data.exams.hk1 ? data.exams.hk1.best : null,
        lastVisited: data.lastVisited || null
      };
    }
  };

  /* =========================================================================
   * 5. HỆ THỐNG KHO BÁU 6A03 — SAO, XP, STREAK & VẬT PHẨM XUYÊN 9 MÔN (v5.0)
   * Dùng chung localStorage 'khai_6a03_vault_v1' trên miền tqakhome5.github.io
   * ========================================================================= */
  var VAULT_KEY = 'khai_6a03_vault_v1';

  var LEVEL_RANKS = [
    { minXp: 0, title: '🧭 Tân binh Khám phá' },
    { minXp: 80, title: '🔎 Thám tử Khoa học' },
    { minXp: 180, title: '🧪 Học giả Phòng Lab' },
    { minXp: 320, title: '🔭 Nhà Thám Hiểm 6A03' },
    { minXp: 500, title: '🛡️ Cao thủ Tinh thông' },
    { minXp: 750, title: '🚀 Chuyên gia Siêu cấp' },
    { minXp: 1100, title: '👑 Huyền thoại Tri thức' }
  ];

  function detectSubjectSlug() {
    if (window.SUBJECT_ATLAS_CONFIG && window.SUBJECT_ATLAS_CONFIG.currentSlug) {
      return window.SUBJECT_ATLAS_CONFIG.currentSlug;
    }
    var meta = document.querySelector('meta[name="subject-theme-key"]');
    if (meta && meta.content) {
      return meta.content.replace(/_theme$/, '').replace(/_/g, '-');
    }
    return 'science-6';
  }

  function readVault() {
    try {
      var raw = localStorage.getItem(VAULT_KEY);
      if (raw) {
        var v = JSON.parse(raw);
        if (v && typeof v === 'object') {
          v.xp = Number(v.xp) || 0;
          v.starsByKey = v.starsByKey || {};
          v.items = v.items || {};
          v.catalog = v.catalog || {};
          v.attempts = v.attempts || {};
          v.mistakes = v.mistakes || {};
          v.streak = v.streak || { count: 0, lastDate: '' };
          if (typeof v.soundOn !== 'boolean') v.soundOn = true;
          return v;
        }
      }
    } catch (e) {}
    return {
      xp: 0,
      starsByKey: {},
      items: {},
      catalog: {},
      attempts: {},
      mistakes: {},
      streak: { count: 0, lastDate: '' },
      soundOn: true
    };
  }

  function writeVault(v) {
    try { localStorage.setItem(VAULT_KEY, JSON.stringify(v)); } catch (e) {}
    try {
      window.dispatchEvent(new CustomEvent('khai6a03:vault-change', { detail: v }));
    } catch (e) {}
    return v;
  }

  function todayIso() {
    var d = new Date();
    var m = String(d.getMonth() + 1).padStart(2, '0');
    var day = String(d.getDate()).padStart(2, '0');
    return d.getFullYear() + '-' + m + '-' + day;
  }

  function touchDailyStreak(v) {
    var today = todayIso();
    if (!v.streak) v.streak = { count: 0, lastDate: '' };
    if (v.streak.lastDate === today) return;
    if (v.streak.lastDate) {
      var prev = new Date(v.streak.lastDate + 'T00:00:00');
      var cur = new Date(today + 'T00:00:00');
      var diffDays = Math.round((cur - prev) / 86400000);
      v.streak.count = diffDays === 1 ? (v.streak.count + 1) : 1;
    } else {
      v.streak.count = 1;
    }
    v.streak.lastDate = today;
  }

  var audioCtx = null;
  function playChime(kind) {
    var v = readVault();
    if (!v.soundOn) return;
    var AC = window.AudioContext || window.webkitAudioContext;
    if (!AC) return;
    try {
      if (!audioCtx) audioCtx = new AC();
      if (audioCtx.state === 'suspended') audioCtx.resume();
      var notes = kind === 'item'
        ? [523.25, 659.25, 783.99, 1046.5]
        : (kind === 'quiz' ? [587.33, 739.99, 880, 1174.66] : [659.25, 880]);
      var now = audioCtx.currentTime;
      notes.forEach(function (freq, idx) {
        var osc = audioCtx.createOscillator();
        var gain = audioCtx.createGain();
        osc.type = kind === 'item' ? 'triangle' : 'sine';
        osc.frequency.setValueAtTime(freq, now + idx * 0.085);
        gain.gain.setValueAtTime(0.001, now + idx * 0.085);
        gain.gain.exponentialRampToValueAtTime(0.11, now + idx * 0.085 + 0.02);
        gain.gain.exponentialRampToValueAtTime(0.001, now + idx * 0.085 + 0.24);
        osc.connect(gain);
        gain.connect(audioCtx.destination);
        osc.start(now + idx * 0.085);
        osc.stop(now + idx * 0.085 + 0.26);
      });
    } catch (e) {}
  }

  function burstConfetti() {
    if (window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    if (!document.body) return;
    var canvas = document.createElement('canvas');
    canvas.setAttribute('aria-hidden', 'true');
    canvas.style.cssText = 'position:fixed;inset:0;width:100%;height:100%;pointer-events:none;z-index:9590;';
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
    document.body.appendChild(canvas);
    var ctx = canvas.getContext('2d');
    var colors = ['#F59E0B', '#10B981', '#0EA5E9', '#EC4899', '#8B5CF6', '#EF4444'];
    var parts = [];
    for (var i = 0; i < 48; i++) {
      var angle = (Math.PI * 2 * i) / 48 + (Math.random() - 0.5) * 0.3;
      var speed = 4 + Math.random() * 6;
      parts.push({
        x: canvas.width * 0.5,
        y: canvas.height * 0.36,
        vx: Math.cos(angle) * speed,
        vy: Math.sin(angle) * speed - 3,
        size: 5 + Math.random() * 5,
        color: colors[i % colors.length],
        rot: Math.random() * 6.28,
        vrot: (Math.random() - 0.5) * 0.25,
        life: 1
      });
    }
    var frame = 0;
    function tick() {
      frame++;
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      var alive = false;
      parts.forEach(function (p) {
        p.x += p.vx;
        p.y += p.vy;
        p.vy += 0.18;
        p.rot += p.vrot;
        p.life -= 0.017;
        if (p.life > 0) {
          alive = true;
          ctx.save();
          ctx.globalAlpha = Math.max(0, p.life);
          ctx.translate(p.x, p.y);
          ctx.rotate(p.rot);
          ctx.fillStyle = p.color;
          ctx.fillRect(-p.size / 2, -p.size / 3, p.size, p.size * 0.66);
          ctx.restore();
        }
      });
      if (alive && frame < 85) {
        requestAnimationFrame(tick);
      } else if (canvas.parentNode) {
        canvas.parentNode.removeChild(canvas);
      }
    }
    requestAnimationFrame(tick);
  }

  var toastTimer = null;
  function showRewardToast(icon, title, sub, isRare) {
    if (!document.body) return;
    var el = document.getElementById('khtnRewardToast');
    if (!el) {
      el = document.createElement('div');
      el.id = 'khtnRewardToast';
      el.className = 'khtn-reward-toast';
      el.setAttribute('role', 'status');
      el.setAttribute('aria-live', 'polite');
      document.body.appendChild(el);
    }
    el.classList.toggle('is-rare', !!isRare);
    el.innerHTML =
      '<span class="khtn-reward-toast-ico" aria-hidden="true">' + icon + '</span>' +
      '<div class="min-w-0 flex-1">' +
        '<div class="text-base font-extrabold leading-snug">' + title + '</div>' +
        (sub ? '<div class="text-sm khtn-muted leading-snug">' + sub + '</div>' : '') +
      '</div>';
    el.classList.add('is-show');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(function () {
      el.classList.remove('is-show');
    }, isRare ? 4200 : 2800);
  }

  function showUnlockModal(item, bonusXp) {
    if (!document.body || !item) return;
    var el = document.getElementById('khtnUnboxModal');
    if (!el) {
      el = document.createElement('div');
      el.id = 'khtnUnboxModal';
      el.className = 'khtn-unbox-modal';
      el.setAttribute('role', 'dialog');
      el.setAttribute('aria-modal', 'true');
      el.setAttribute('aria-label', 'Mở khóa vật phẩm mới');
      document.body.appendChild(el);
    }
    var rarityMap = { common: 'Phổ thông', rare: 'Hiếm ✨', epic: 'Huyền thoại 👑' };
    var r = item.rarity || 'common';
    el.innerHTML =
      '<div class="khtn-vault-backdrop" data-close-unbox="1"></div>' +
      '<div class="khtn-unbox-card rarity-' + r + '">' +
        '<div class="text-sm font-extrabold uppercase tracking-wide" style="color: var(--sci-exam);">🎁 MỞ RƯƠNG VẬT PHẨM MỚI!</div>' +
        '<div class="khtn-unbox-glow" aria-hidden="true">' + (item.icon || '🏆') + '</div>' +
        '<h3 class="text-2xl font-extrabold leading-snug">' + (item.name || 'Vật phẩm mới') + '</h3>' +
        '<p class="text-base khtn-muted leading-relaxed">' + (item.desc || '') + '</p>' +
        '<div class="flex flex-wrap items-center justify-center gap-2">' +
          '<span class="sci-star-pill">+' + (bonusXp || 20) + ' XP</span>' +
          '<span class="sci-item-pill">Hạng: ' + (rarityMap[r] || 'Phổ thông') + '</span>' +
        '</div>' +
        '<div class="flex flex-wrap items-center justify-center gap-2.5 pt-2">' +
          '<button type="button" id="khtnUnboxGoVault" class="khtn-cta min-h-[44px] text-base">🎒 Mở Kho Báu xem ngay</button>' +
          '<button type="button" id="khtnUnboxClose" class="khtn-cta-subtle min-h-[44px] text-base">🚀 Tiếp tục học</button>' +
        '</div>' +
      '</div>';
    el.classList.add('is-open');
    var closeFn = function () { el.classList.remove('is-open'); };
    el.onclick = function (e) {
      if (e.target === el || (e.target && e.target.closest('[data-close-unbox]'))) closeFn();
    };
    var btnClose = document.getElementById('khtnUnboxClose');
    if (btnClose) btnClose.onclick = closeFn;
    var btnVault = document.getElementById('khtnUnboxGoVault');
    if (btnVault) {
      btnVault.onclick = function () {
        closeFn();
        if (window.SubjectAtlas && window.SubjectAtlas.openVault) window.SubjectAtlas.openVault('vault');
      };
    }
  }

  var RewardEngine = {
    VAULT_KEY: VAULT_KEY,
    getVault: readVault,
    getSubjectSlug: detectSubjectSlug,
    registerCatalog: function (subjectSlug, items) {
      if (!subjectSlug || !Array.isArray(items)) return;
      var v = readVault();
      v.catalog[subjectSlug] = items;
      writeVault(v);
    },
    getCatalog: function (subjectSlug) {
      var v = readVault();
      return (v.catalog && v.catalog[subjectSlug || detectSubjectSlug()]) || [];
    },
    getSubjectStars: function (subjectSlug, progKey) {
      var slug = subjectSlug || detectSubjectSlug();
      var v = readVault();
      var prefix = slug + ':';
      var nonQuizSum = 0;
      var quizByUnit = {};
      Object.keys(v.starsByKey).forEach(function (k) {
        if (k.indexOf(prefix) !== 0) return;
        var val = Number(v.starsByKey[k]) || 0;
        var rest = k.slice(prefix.length);
        var qm = rest.match(/^([^:]+):unit-quiz$/);
        if (qm) {
          quizByUnit[qm[1]] = Math.max(quizByUnit[qm[1]] || 0, val);
        } else {
          nonQuizSum += val;
        }
      });
      var legacyKey = progKey || (slug === detectSubjectSlug() ? PROG_KEY : null);
      if (legacyKey) {
        try {
          var raw = localStorage.getItem(legacyKey);
          if (raw) {
            var parsed = JSON.parse(raw);
            if (parsed && parsed.lessons) {
              Object.keys(parsed.lessons).forEach(function (uid) {
                var ls = Number(parsed.lessons[uid] && parsed.lessons[uid].stars) || 0;
                quizByUnit[uid] = Math.max(quizByUnit[uid] || 0, ls);
              });
            }
          }
        } catch (e) {}
      }
      var quizSum = 0;
      Object.keys(quizByUnit).forEach(function (u) { quizSum += quizByUnit[u]; });
      return nonQuizSum + quizSum;
    },
    getTotalStarsAll: function () {
      var v = readVault();
      var sum = 0;
      Object.keys(v.starsByKey).forEach(function (k) {
        sum += Number(v.starsByKey[k]) || 0;
      });
      return sum;
    },
    getLessonStarState: function (subjectSlug, chapterId, lessonIdx) {
      var slug = subjectSlug || detectSubjectSlug();
      var base = slug + ':' + chapterId + ':l' + lessonIdx + ':';
      var v = readVault();
      var explore = !!(v.starsByKey[base + 'explore']);
      var example = !!(v.starsByKey[base + 'example']);
      var quiz = !!(v.starsByKey[base + 'quiz']);
      return {
        explore: explore,
        example: example,
        quiz: quiz,
        count: (explore ? 1 : 0) + (example ? 1 : 0) + (quiz ? 1 : 0)
      };
    },
    awardStep: function (opts) {
      if (!opts || !opts.key) return false;
      var slug = opts.subject || detectSubjectSlug();
      var fullKey = opts.key.indexOf(slug + ':') === 0 ? opts.key : (slug + ':' + opts.key);
      var v = readVault();
      var addStars = Number(opts.stars) || 1;
      var prevStars = Number(v.starsByKey[fullKey]) || 0;
      if (prevStars >= addStars) return false;
      var deltaStars = addStars - prevStars;
      v.starsByKey[fullKey] = addStars;
      var addXp = Number(opts.xp) || (deltaStars * 10);
      v.xp += addXp;
      touchDailyStreak(v);
      writeVault(v);
      if (!opts.silent) {
        playChime(opts.chime || 'step');
        showRewardToast('⭐', '+' + deltaStars + ' Sao' + (addXp ? (' · +' + addXp + ' XP') : ''), opts.label || 'Tiến bộ mới đã lưu vào Kho Báu 6A03!', false);
      }
      return true;
    },
    unlockItem: function (opts) {
      if (!opts || !opts.id) return false;
      var slug = opts.subject || detectSubjectSlug();
      var v = readVault();
      if (v.items[opts.id]) return false;
      v.items[opts.id] = {
        id: opts.id,
        subject: slug,
        icon: opts.icon || '🏅',
        name: opts.name || 'Vật phẩm Tri thức',
        rarity: opts.rarity || 'common',
        desc: opts.desc || '',
        unlockedAt: Date.now()
      };
      var bonusXp = opts.rarity === 'epic' ? 50 : (opts.rarity === 'rare' ? 35 : 20);
      v.xp += bonusXp;
      touchDailyStreak(v);
      writeVault(v);
      playChime('item');
      burstConfetti();
      showUnlockModal(v.items[opts.id], bonusXp);
      return true;
    },
    recordAnswer: function (opts) {
      if (!opts || !opts.key) return;
      var slug = opts.subject || detectSubjectSlug();
      var fullKey = slug + ':' + opts.key;
      var v = readVault();
      v.attempts = v.attempts || {};
      v.mistakes = v.mistakes || {};
      if (!v.attempts[fullKey]) {
        v.attempts[fullKey] = {
          subject: slug,
          firstCorrect: !!opts.isCorrect,
          ts: Date.now()
        };
      }
      if (!opts.isCorrect) {
        var prev = v.mistakes[fullKey] || { wrongCount: 0 };
        v.mistakes[fullKey] = {
          subject: slug,
          key: opts.key,
          unitCode: opts.unitCode || '',
          lessonTitle: opts.lessonTitle || '',
          href: opts.href || '',
          question: String(opts.question || '').slice(0, 220),
          explanation: String(opts.explanation || '').slice(0, 260),
          wrongCount: (prev.wrongCount || 0) + 1,
          status: 'needs_review',
          updatedAt: Date.now()
        };
      } else if (v.mistakes[fullKey]) {
        v.mistakes[fullKey].status = 'fixed';
        v.mistakes[fullKey].updatedAt = Date.now();
      }
      touchDailyStreak(v);
      writeVault(v);
    },
    getParentSummary: function (subjectSlug, atlasCfg) {
      var slug = subjectSlug || detectSubjectSlug();
      var v = readVault();
      var firstTotal = 0;
      var firstRight = 0;
      Object.keys(v.attempts || {}).forEach(function (k) {
        var rec = v.attempts[k];
        if (rec && rec.subject === slug) {
          firstTotal++;
          if (rec.firstCorrect) firstRight++;
        }
      });
      var needsReview = [];
      var fixed = [];
      Object.keys(v.mistakes || {}).forEach(function (k) {
        var m = v.mistakes[k];
        if (!m || m.subject !== slug) return;
        if (m.status === 'fixed') fixed.push(m);
        else needsReview.push(m);
      });
      needsReview.sort(function (a, b) { return (b.updatedAt || 0) - (a.updatedAt || 0); });
      fixed.sort(function (a, b) { return (b.updatedAt || 0) - (a.updatedAt || 0); });

      var units = [];
      var cfg = atlasCfg || window.SUBJECT_ATLAS_CONFIG || {};
      var lessonsIdx = cfg.lessonsIndex || [];
      var prog = readProgress();
      var totalSlots = 0;
      var masteredSlots = 0;

      (cfg.atlas || []).forEach(function (branch) {
        if (branch.section !== 'subjects') return;
        (branch.items || []).forEach(function (item) {
          var uid = item.lessonId || item.key;
          if (!uid) return;
          var unitLessons = lessonsIdx.filter(function (l) { return l.chId === uid; });
          var cells = unitLessons.map(function (ls, li) {
            var st = RewardEngine.getLessonStarState(slug, uid, li);
            var taskDone = !!(prog.hk1Tasks && prog.hk1Tasks['lesson-' + uid + '-' + li]);
            var count = st.count;
            if (taskDone && count < 3) count = 3;
            totalSlots++;
            if (count >= 3) masteredSlots++;
            return {
              num: li + 1,
              title: ls.title,
              href: ls.href,
              stars: count,
              done: count >= 3
            };
          });
          var labDone = !!(v.starsByKey[slug + ':' + uid + ':lab'] || (prog.hk1Tasks && prog.hk1Tasks['lab-' + uid]));
          var quizRec = prog.lessons && prog.lessons[uid];
          var quizStars = Math.max(
            Number((quizRec && quizRec.stars) || 0),
            Number(v.starsByKey[slug + ':' + uid + ':unit-quiz'] || 0)
          );
          units.push({
            id: uid,
            title: item.title,
            href: item.href,
            cells: cells,
            labDone: labDone,
            quizStars: quizStars
          });
        });
      });

      var bestExamRec = (prog.exams && (prog.exams.final || prog.exams.hk1)) || null;
      var masteryPct = totalSlots > 0 ? Math.round((masteredSlots / totalSlots) * 100) : 0;
      return {
        firstTotal: firstTotal,
        firstRight: firstRight,
        firstAccPct: firstTotal > 0 ? Math.round((firstRight / firstTotal) * 100) : null,
        needsReview: needsReview,
        fixed: fixed,
        units: units,
        totalSlots: totalSlots,
        masteredSlots: masteredSlots,
        masteryPct: masteryPct,
        bestExam: bestExamRec ? bestExamRec.best : null
      };
    },
    buildZaloReport: function (subjectSlug, subjectTitle, atlasCfg) {
      var slug = subjectSlug || detectSubjectSlug();
      var sum = RewardEngine.getParentSummary(slug, atlasCfg);
      var lv = RewardEngine.getLevelInfo();
      var stars = RewardEngine.getSubjectStars(slug);
      var items = RewardEngine.getSubjectItemsCount(slug);
      var lines = [
        '📊 BÁO CÁO HỌC TẬP CỦA KHẢI (Lớp 6A03)',
        '• Môn: ' + (subjectTitle || slug) + ' · Ngày: ' + todayIso(),
        '• Cấp bậc: Lv.' + lv.level + ' (' + lv.rank + ') · Chuỗi học: ' + lv.streak + ' ngày',
        '• Tổng sao môn này: ' + stars + ' ⭐ · Vật phẩm: ' + items.unlocked + '/' + items.total,
        '• Tinh thông bài học: ' + sum.masteredSlots + '/' + sum.totalSlots + ' bài (' + sum.masteryPct + '%)',
        '• Tỉ lệ đúng ngay lần đầu: ' + (sum.firstAccPct !== null ? (sum.firstAccPct + '% (' + sum.firstRight + '/' + sum.firstTotal + ' câu)') : 'Chưa làm bài kiểm tra'),
        '• Điểm Thi thử cao nhất: ' + (sum.bestExam !== null ? (sum.bestExam + '/10') : 'Chưa thi')
      ];
      if (sum.needsReview.length) {
        lines.push('⚠️ Các điểm Khải nên ôn lại (' + sum.needsReview.length + '):');
        sum.needsReview.slice(0, 4).forEach(function (m, i) {
          lines.push('  ' + (i + 1) + '. [' + (m.lessonTitle || m.unitCode) + '] ' + m.question);
        });
      } else {
        lines.push('✅ Không có câu yếu tồn đọng — Khải đang học rất chắc!');
      }
      return lines.join('\n');
    },
    exportBackupJson: function () {
      var payload = {
        version: '6a03-vault-v5.1',
        exportedAt: new Date().toISOString(),
        vault: readVault(),
        subjects: {}
      };
      try {
        for (var i = 0; i < localStorage.length; i++) {
          var k = localStorage.key(i);
          if (k && /_progress_v1$/.test(k)) {
            payload.subjects[k] = JSON.parse(localStorage.getItem(k) || '{}');
          }
        }
      } catch (e) {}
      return JSON.stringify(payload, null, 2);
    },
    importBackupJson: function (rawText) {
      var parsed = JSON.parse(String(rawText || ''));
      if (!parsed || !parsed.vault || typeof parsed.vault !== 'object') {
        throw new Error('File sao lưu không hợp lệ.');
      }
      writeVault(parsed.vault);
      if (parsed.subjects && typeof parsed.subjects === 'object') {
        Object.keys(parsed.subjects).forEach(function (k) {
          if (/_progress_v1$/.test(k)) {
            try { localStorage.setItem(k, JSON.stringify(parsed.subjects[k])); } catch (e) {}
          }
        });
      }
      return true;
    },
    showUnlockModal: showUnlockModal,
    hasItem: function (itemId) {
      var v = readVault();
      return !!(v.items && v.items[itemId]);
    },
    getSubjectItemsCount: function (subjectSlug) {
      var slug = subjectSlug || detectSubjectSlug();
      var v = readVault();
      var cat = (v.catalog && v.catalog[slug]) || [];
      var unlocked = 0;
      Object.keys(v.items || {}).forEach(function (id) {
        if (v.items[id] && v.items[id].subject === slug) unlocked++;
      });
      return { unlocked: unlocked, total: Math.max(cat.length, unlocked) };
    },
    getLevelInfo: function () {
      var v = readVault();
      var xp = v.xp || 0;
      var level = Math.min(20, Math.floor(xp / 50) + 1);
      var curInLevel = xp % 50;
      var pct = Math.min(100, Math.round((curInLevel / 50) * 100));
      var rank = LEVEL_RANKS[0].title;
      LEVEL_RANKS.forEach(function (r) { if (xp >= r.minXp) rank = r.title; });
      return {
        level: level,
        xp: xp,
        pct: pct,
        nextXp: level * 50,
        rank: rank,
        streak: (v.streak && v.streak.count) || 0,
        totalItems: Object.keys(v.items || {}).length
      };
    },
    isSoundOn: function () {
      return readVault().soundOn !== false;
    },
    toggleSound: function () {
      var v = readVault();
      v.soundOn = !v.soundOn;
      writeVault(v);
      if (v.soundOn) playChime('step');
      return v.soundOn;
    },
    playChime: playChime,
    burstConfetti: burstConfetti,
    showToast: showRewardToast
  };

  /* =========================================================================
   * KHỞI TẠO & XUẤT HÀM TOÀN CỤC
   * ========================================================================= */
  window.applyTheme = applyTheme;
  window.toggleTheme = toggleTheme;
  window.startTTS = startTTS;
  window.stopTTS = stopTTS;
  window.togglePauseTTS = togglePauseTTS;
  window.setTTSRate = setTTSRate;
  window.copyShareLink = copyShareLink;
  window.SubjectProgress = SubjectProgress;
  window.RewardEngine = RewardEngine;

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', function () {
      initTheme();
      ensureTTSBar();
    });
  } else {
    initTheme();
    ensureTTSBar();
  }
})();
