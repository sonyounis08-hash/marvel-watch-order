(() => {
  "use strict";

  const STAGES = [
    {
      id: 1,
      saga: "ملحمة اللانهاية",
      title: "1. البداية الكلاسيكية وبناء الفريق (الأفضل تبدأ هنا)",
      range: "6 أفلام • 2008 – 2012",
      color: "var(--s1)",
      movies: [
        { num: 1, title: "Iron Man", release: "2 مايو 2008", year: "2008", note: "الأساس اللي بدأ بيه كل حاجة.", aliases: ["ironman 1", "iron man 1", "ironman"] },
        { num: 2, title: "The Incredible Hulk", release: "13 يونيو 2008", year: "2008", note: "تعريف هالك في نفس العالم.", aliases: ["incredible hulk", "hulk 2008"] },
        { num: 3, title: "Iron Man 2", release: "7 مايو 2010", year: "2010", note: "توسيع الشبكة وتجهيز الأفنجرز.", aliases: ["ironman 2", "ironman2"] },
        { num: 4, title: "Thor", release: "6 مايو 2011", year: "2011", note: "إدخال الجانب الأسطوري والفضائي.", aliases: ["thor 1", "thor 2011"] },
        { num: 5, title: "Captain America: The First Avenger", release: "22 يوليو 2011", year: "2011", note: "خلفية الحرب العالمية والدرع.", aliases: ["first avenger", "captain america 1", "cap 1"] },
        { num: 6, title: "The Avengers", release: "4 مايو 2012", year: "2012", note: "أول تجمع كبير؛ هنا هتفهم قيمة كل فيلم فات.", key: true, aliases: ["avengers 1", "avengers 2012", "marvels the avengers"] }
      ]
    },
    {
      id: 2,
      saga: "ملحمة اللانهاية",
      title: "2. التوسع والانقسام قبل الذروة",
      range: "13 فيلمًا • 2013 – 2018 (+2021 اختياري)",
      color: "var(--s2)",
      movies: [
        { num: 7, title: "Iron Man 3", release: "3 مايو 2013", year: "2013", aliases: ["ironman 3", "ironman3"] },
        { num: 8, title: "Thor: The Dark World", release: "8 نوفمبر 2013", year: "2013", aliases: ["dark world", "thor 2"] },
        { num: 9, title: "Captain America: The Winter Soldier", release: "4 أبريل 2014", year: "2014", aliases: ["winter soldier", "captain america 2", "cap 2"] },
        { num: 10, title: "Guardians of the Galaxy", release: "1 أغسطس 2014", year: "2014", aliases: ["gotg", "gotg 1", "guardians 1", "guardians 2014"] },
        { num: 11, title: "Avengers: Age of Ultron", release: "1 مايو 2015", year: "2015", key: true, aliases: ["age of ultron", "avengers 2", "aou"] },
        { num: 12, title: "Ant-Man", release: "17 يوليو 2015", year: "2015", aliases: ["ant man 1", "antman 2015", "antman"] },
        { num: 13, title: "Captain America: Civil War", release: "6 مايو 2016", year: "2016", aliases: ["civil war", "captain america 3", "cap 3"] },
        { num: 14, title: "Black Widow", release: "9 يوليو 2021", year: "2021", optional: true, note: "اختياري هنا لو عايز تكمّل خط ناتاشا بعد الحرب الأهلية، أو شوفها بعد Endgame حسب ذوقك.", aliases: ["blackwidow"] },
        { num: 15, title: "Black Panther", release: "16 فبراير 2018", year: "2018", aliases: ["black panther 1", "black panther 2018"] },
        { num: 16, title: "Spider-Man: Homecoming", release: "7 يوليو 2017", year: "2017", aliases: ["homecoming", "spiderman homecoming", "smhc"] },
        { num: 17, title: "Doctor Strange", release: "4 نوفمبر 2016", year: "2016", aliases: ["dr strange", "doctor strange 1", "doctor strange 2016"] },
        { num: 18, title: "Thor: Ragnarok", release: "3 نوفمبر 2017", year: "2017", aliases: ["ragnarok", "thor 3"] },
        { num: 19, title: "Ant-Man and the Wasp", release: "6 يوليو 2018", year: "2018", aliases: ["ant man 2", "antman and the wasp"] }
      ]
    },
    {
      id: 3,
      saga: "ذروة ملحمة اللانهاية",
      title: "3. قفلة ملحمة اللانهاية",
      range: "3 أفلام • 2018 – 2019",
      color: "var(--s3)",
      movies: [
        { num: 20, title: "Avengers: Infinity War", release: "27 أبريل 2018", year: "2018", key: true, aliases: ["infinity war", "avengers 3", "iw"] },
        { num: 21, title: "Captain Marvel", release: "8 مارس 2019", year: "2019", note: "الرجوع للماضي هنا مقصود جدًا قبل الختام.", aliases: ["captainmarvel"] },
        { num: 22, title: "Avengers: Endgame", release: "26 أبريل 2019", year: "2019", key: true, aliases: ["endgame", "avengers 4", "end game"] }
      ]
    },
    {
      id: 4,
      saga: "الأكوان المتعددة",
      title: "4. ما بعد النهاية والأكوان المتعددة",
      range: "11 فيلمًا • 2019 – 2024",
      color: "var(--s4)",
      movies: [
        { num: 23, title: "Spider-Man: Far From Home", release: "2 يوليو 2019", year: "2019", note: "أثر ما بعد النهاية على الشارع.", aliases: ["far from home", "ffh", "spiderman ffh"] },
        { num: 24, title: "Shang-Chi and the Legend of the Ten Rings", release: "3 سبتمبر 2021", year: "2021", aliases: ["shang chi", "shangchi", "ten rings"] },
        { num: 25, title: "Eternals", release: "5 نوفمبر 2021", year: "2021", aliases: ["the eternals"] },
        { num: 26, title: "Spider-Man: No Way Home", release: "17 ديسمبر 2021", year: "2021", aliases: ["no way home", "nwh", "spiderman nwh"] },
        { num: 27, title: "Doctor Strange in the Multiverse of Madness", release: "6 مايو 2022", year: "2022", aliases: ["multiverse of madness", "doctor strange 2", "dr strange 2", "ds2", "mom"] },
        { num: 28, title: "Black Panther: Wakanda Forever", release: "11 نوفمبر 2022", year: "2022", aliases: ["wakanda forever", "black panther 2"] },
        { num: 29, title: "Thor: Love and Thunder", release: "8 يوليو 2022", year: "2022", aliases: ["love and thunder", "thor 4"] },
        { num: 30, title: "Ant-Man and the Wasp: Quantumania", release: "17 فبراير 2023", year: "2023", aliases: ["quantumania", "ant man 3"] },
        { num: 31, title: "Guardians of the Galaxy Vol. 3", release: "5 مايو 2023", year: "2023", aliases: ["gotg 3", "gotg vol 3", "guardians 3", "vol 3"] },
        { num: 32, title: "The Marvels", release: "10 نوفمبر 2023", year: "2023", aliases: ["captain marvel 2", "marvels"] },
        { num: 33, title: "Deadpool & Wolverine", release: "26 يوليو 2024", year: "2024", aliases: ["deadpool and wolverine", "deadpool 3", "dp3", "wolverine"] }
      ]
    },
    {
      id: 5,
      saga: "الموجة الأحدث",
      title: "5. الموجة الأحدث (حسب تواريخ القائمة اللي بعتها)",
      range: "5 أفلام • 2025 – 2026",
      color: "var(--s5)",
      movies: [
        { num: 34, title: "The Fantastic Four: First Steps", release: "25 يوليو 2025", year: "2025", aliases: ["fantastic four", "first steps", "f4", "ff 2025"] },
        { num: 35, title: "Captain America: Brave New World", release: "14 فبراير 2025", year: "2025", aliases: ["brave new world", "captain america 4", "cap 4", "bnw"] },
        { num: 36, title: "Thunderbolts*", release: "2 مايو 2025", year: "2025", aliases: ["thunderbolts", "new avengers"] },
        { num: 37, title: "Spider-Man: Brand New Day", release: "31 يوليو 2026", year: "2026", aliases: ["brand new day", "spiderman 4", "bnd"] },
        { num: 38, title: "Avengers: Doomsday", release: "18 ديسمبر 2026", year: "2026", key: true, aliases: ["doomsday", "avengers 5"] }
      ]
    }
  ];

  const ALL_MOVIES = STAGES.flatMap(s => s.movies);
  const TOTAL = ALL_MOVIES.length;
  const RING_CIRCUMFERENCE = 2 * Math.PI * 27;
  const STORAGE_KEY = "mcu_watch_order_state_v1";
  const THEME_KEY = "mcu_watch_order_theme_v1";
  const CUSTOM_URLS_KEY = "mcu_watch_order_custom_urls_v1";
  const RESUME_KEY = "mcu_watch_order_resume_v1";
  const VIDEO_EXT_RE = /\.(mp4|mkv|mov|m4v|webm|avi|ogv|ts)$/i;

  // In-memory local file map: movieNum -> { name, file?, handle? }
  const localFiles = new Map();
  let hasSavedHandles = false;
  let watched = new Set();
  let customUrls = {};
  let resumePositions = {};
  let activeFilter = "all";
  let searchQuery = "";
  let toastTimer = null;
  let currentPlayerMovie = null;
  let currentObjectUrl = null;
  let currentSubUrl = null;
  let pendingLinkMovie = null;
  let modalTargetMovie = null;

  // Load persisted JSON data safely
  try {
    const raw = JSON.parse(localStorage.getItem(STORAGE_KEY) || "[]");
    if (Array.isArray(raw)) {
      watched = new Set(raw.filter(n => typeof n === "number" && n >= 1 && n <= TOTAL));
    }
  } catch (_) {}

  try {
    const rawUrls = JSON.parse(localStorage.getItem(CUSTOM_URLS_KEY) || "{}");
    if (rawUrls && typeof rawUrls === "object") customUrls = rawUrls;
  } catch (_) {}

  try {
    const rawResume = JSON.parse(localStorage.getItem(RESUME_KEY) || "{}");
    if (rawResume && typeof rawResume === "object") resumePositions = rawResume;
  } catch (_) {}

  try {
    const savedTheme = localStorage.getItem(THEME_KEY);
    if (savedTheme === "light" || savedTheme === "dark") {
      document.documentElement.setAttribute("data-theme", savedTheme);
    }
  } catch (_) {}

  // =========================================================================
  // IndexedDB for persisting File System Access handles (Chrome / Edge / Android)
  // =========================================================================
  const DB_NAME = "mcu_offline_handles_db";
  const STORE_NAME = "handles";

  function openHandleDB() {
    return new Promise((resolve, reject) => {
      if (!("indexedDB" in window)) return reject(new Error("no-idb"));
      const req = indexedDB.open(DB_NAME, 1);
      req.onupgradeneeded = () => {
        const db = req.result;
        if (!db.objectStoreNames.contains(STORE_NAME)) {
          db.createObjectStore(STORE_NAME);
        }
      };
      req.onsuccess = () => resolve(req.result);
      req.onerror = () => reject(req.error);
    });
  }

  async function idbSet(key, value) {
    try {
      const db = await openHandleDB();
      await new Promise((resolve, reject) => {
        const tx = db.transaction(STORE_NAME, "readwrite");
        tx.objectStore(STORE_NAME).put(value, key);
        tx.oncomplete = resolve;
        tx.onerror = () => reject(tx.error);
      });
    } catch (_) {}
  }

  async function idbGetAll() {
    try {
      const db = await openHandleDB();
      return await new Promise((resolve, reject) => {
        const tx = db.transaction(STORE_NAME, "readonly");
        const store = tx.objectStore(STORE_NAME);
        const result = {};
        const req = store.openCursor();
        req.onsuccess = () => {
          const cur = req.result;
          if (cur) {
            result[cur.key] = cur.value;
            cur.continue();
          } else {
            resolve(result);
          }
        };
        req.onerror = () => reject(req.error);
      });
    } catch (_) {
      return {};
    }
  }

  async function idbDelete(key) {
    try {
      const db = await openHandleDB();
      await new Promise((resolve) => {
        const tx = db.transaction(STORE_NAME, "readwrite");
        tx.objectStore(STORE_NAME).delete(key);
        tx.oncomplete = resolve;
        tx.onerror = resolve;
      });
    } catch (_) {}
  }

  async function idbClearAll() {
    try {
      const db = await openHandleDB();
      await new Promise((resolve) => {
        const tx = db.transaction(STORE_NAME, "readwrite");
        tx.objectStore(STORE_NAME).clear();
        tx.oncomplete = resolve;
        tx.onerror = resolve;
      });
    } catch (_) {}
  }

  // DOM References
  const els = {
    stagesRoot: document.getElementById("stages-root"),
    emptyState: document.getElementById("empty-state"),
    progressCount: document.getElementById("progress-count"),
    progressPct: document.getElementById("progress-pct"),
    ringFill: document.getElementById("ring-fill"),
    countWatched: document.getElementById("count-watched"),
    countUnwatched: document.getElementById("count-unwatched"),
    countLinked: document.getElementById("count-linked"),
    nextUpTitle: document.getElementById("next-up-title"),
    nextUpDate: document.getElementById("next-up-date"),
    nextUpNote: document.getElementById("next-up-note"),
    markNextBtn: document.getElementById("mark-next-btn"),
    playNextBtn: document.getElementById("play-next-btn"),
    searchInput: document.getElementById("search-input"),
    filterPills: document.getElementById("filter-pills"),
    resetBtn: document.getElementById("reset-btn"),
    clearFiltersBtn: document.getElementById("clear-filters-btn"),
    themeToggle: document.getElementById("theme-toggle"),
    heroPrintBtn: document.getElementById("hero-print-btn"),
    linkFolderBtn: document.getElementById("link-folder-btn"),
    exportM3uBtn: document.getElementById("export-m3u-btn"),
    offlineStrip: document.getElementById("offline-strip"),
    offlineStatusText: document.getElementById("offline-status-text"),
    restoreHandlesBtn: document.getElementById("restore-handles-btn"),
    clearLinksBtn: document.getElementById("clear-links-btn"),
    hiddenSingleFile: document.getElementById("hidden-single-file"),
    hiddenFolderInput: document.getElementById("hidden-folder-input"),
    hiddenSubInput: document.getElementById("hidden-subtitle-input"),
    // Player modal
    playerModal: document.getElementById("player-modal"),
    closePlayerBtn: document.getElementById("close-player-btn"),
    playerMovieNum: document.getElementById("player-movie-num"),
    playerMovieTitle: document.getElementById("player-movie-title"),
    offlineVideo: document.getElementById("offline-video"),
    playerError: document.getElementById("player-error"),
    playerFilename: document.getElementById("player-filename"),
    playerResumeHint: document.getElementById("player-resume-hint"),
    loadSubBtn: document.getElementById("load-sub-btn"),
    playerRelinkBtn: document.getElementById("player-relink-btn"),
    playerToggleWatchedBtn: document.getElementById("player-toggle-watched-btn"),
    // Link modal
    linkModal: document.getElementById("link-modal"),
    closeLinkBtn: document.getElementById("close-link-btn"),
    linkModalTitle: document.getElementById("link-modal-title"),
    linkModalSub: document.getElementById("link-modal-sub"),
    modalPickFileBtn: document.getElementById("modal-pick-file-btn"),
    modalLinkedInfo: document.getElementById("modal-linked-info"),
    modalLinkedName: document.getElementById("modal-linked-name"),
    modalUnlinkFileBtn: document.getElementById("modal-unlink-file-btn"),
    customUrlInput: document.getElementById("custom-url-input"),
    saveCustomUrlBtn: document.getElementById("save-custom-url-btn"),
    removeCustomUrlBtn: document.getElementById("remove-custom-url-btn"),
    // Misc
    toast: document.getElementById("toast"),
    scrollProgress: document.getElementById("scroll-progress"),
    backToTop: document.getElementById("back-to-top")
  };

  function persistWatched() {
    try { localStorage.setItem(STORAGE_KEY, JSON.stringify([...watched])); } catch (_) {}
  }

  function persistCustomUrls() {
    try { localStorage.setItem(CUSTOM_URLS_KEY, JSON.stringify(customUrls)); } catch (_) {}
  }

  function persistResume() {
    try { localStorage.setItem(RESUME_KEY, JSON.stringify(resumePositions)); } catch (_) {}
  }

  function showToast(message) {
    els.toast.textContent = message;
    els.toast.classList.add("is-visible");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => {
      els.toast.classList.remove("is-visible");
    }, 2600);
  }

  function escapeHtml(str) {
    return String(str)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  function sanitizeUrl(url) {
    const trimmed = (url || "").trim();
    if (!trimmed) return "";
    if (/^(https?:|vlc:|file:|intent:|mxplayer:|infuse:)/i.test(trimmed)) return trimmed;
    return "";
  }

  function formatTime(sec) {
    const s = Math.max(0, Math.floor(sec));
    const h = Math.floor(s / 3600);
    const m = Math.floor((s % 3600) / 60);
    const r = s % 60;
    if (h > 0) return `${h}:${String(m).padStart(2, "0")}:${String(r).padStart(2, "0")}`;
    return `${m}:${String(r).padStart(2, "0")}`;
  }

  function isMovieLinked(num) {
    return localFiles.has(num) || Boolean(customUrls[num]);
  }

  function linkedCount() {
    let count = 0;
    for (const m of ALL_MOVIES) {
      if (isMovieLinked(m.num)) count++;
    }
    return count;
  }

  // =========================================================================
  // Smart Filename -> MCU Movie Matcher
  // =========================================================================
  function normalizeName(str) {
    return str
      .toLowerCase()
      .replace(/\.[a-z0-9]{2,4}$/i, "")
      .replace(/[._\-*:+&/\\()[\]{}]/g, " ")
      .replace(/\b(1080p|720p|2160p|4k|hdr|bluray|brrip|webrip|web dl|webdl|hdrip|dvdrip|x264|x265|hevc|av1|aac|ac3|dts|atmos|yify|yts|rarbg|extended|remastered|imax|dubbed|subbed|ar|en|arabic|egybest|fasel|cima|wecima|mycima|shahid)\b/g, " ")
      .replace(/\s+/g, " ")
      .trim();
  }

  function matchFilenameToMovie(filename) {
    const norm = normalizeName(filename);
    if (!norm) return null;

    // 1. Check explicit watch-order prefix e.g. "01 - Iron Man.mp4" or "14. Black Widow.mkv"
    const prefixMatch = filename.match(/^\s*0?([1-9]|[1-2][0-9]|3[0-8])\s*[-._)]/);
    const prefixNum = prefixMatch ? Number(prefixMatch[1]) : null;

    let bestMovie = null;
    let bestScore = 0;

    for (const movie of ALL_MOVIES) {
      const mNorm = normalizeName(movie.title);
      const mCore = mNorm.replace(/^the\s+/, "");
      let score = 0;

      // Exact full title containment
      if (norm === mNorm || norm === mCore) score += 120;
      else if (norm.includes(mNorm)) score += 90 + mNorm.length;
      else if (mCore.length >= 4 && norm.includes(mCore)) score += 80 + mCore.length;

      // Check aliases
      if (movie.aliases) {
        for (const al of movie.aliases) {
          const alNorm = normalizeName(al);
          if (norm.includes(alNorm)) {
            score = Math.max(score, 72 + alNorm.length);
          }
        }
      }

      // Bonus for exact release year present
      if (new RegExp(`\\b${movie.year}\\b`).test(norm)) {
        score += 18;
      }

      // Penalize wrong sequel clash (e.g., "iron man 2" shouldn't match "iron man")
      if (movie.title === "Iron Man" && /\biron\s*man\s*[23]\b/.test(norm)) score -= 90;
      if (movie.title === "Iron Man 2" && /\biron\s*man\s*3\b/.test(norm)) score -= 90;
      if (movie.title === "Iron Man 3" && /\biron\s*man\s*2\b/.test(norm)) score -= 90;
      if (movie.title === "Thor" && /\b(dark world|ragnarok|love and thunder|thor [234])\b/.test(norm)) score -= 90;
      if (movie.title === "Ant-Man" && /\b(wasp|quantumania|ant man [23])\b/.test(norm)) score -= 90;
      if (movie.title === "Ant-Man and the Wasp" && /\bquantumania\b/.test(norm)) score -= 90;
      if (movie.title === "Black Panther" && /\b(wakanda forever|panther 2)\b/.test(norm)) score -= 90;
      if (movie.title === "Doctor Strange" && /\b(multiverse|madness|strange 2)\b/.test(norm)) score -= 90;
      if (movie.title === "Guardians of the Galaxy" && /\b(vol\s*[23]|guardians\s*[23]|gotg\s*[23])\b/.test(norm)) score -= 90;
      if (movie.title === "The Avengers" && /\b(ultron|infinity|endgame|doomsday|secret wars|avengers [2345])\b/.test(norm)) score -= 90;
      if (movie.title === "Captain America: The First Avenger" && /\b(winter|civil|brave|cap [234])\b/.test(norm)) score -= 90;
      if (movie.title === "Spider-Man: Homecoming" && /\b(far from|no way|brand new)\b/.test(norm)) score -= 90;

      // Exact prefix bonus when title also vaguely agrees or file is simply "01.mp4"
      if (prefixNum === movie.num) {
        score += (score > 0 || norm.length <= 6) ? 35 : 0;
      }

      if (score > bestScore) {
        bestScore = score;
        bestMovie = movie;
      }
    }

    return bestScore >= 40 ? bestMovie : null;
  }

  // =========================================================================
  // UI Summary & Offline Strip
  // =========================================================================
  function updateOfflineStrip() {
    const count = linkedCount();
    els.countLinked.textContent = String(count);
    els.exportM3uBtn.hidden = localFiles.size === 0;
    els.clearLinksBtn.hidden = count === 0;
    els.restoreHandlesBtn.hidden = !hasSavedHandles || localFiles.size > 0;

    if (count > 0) {
      els.offlineStrip.classList.add("is-active");
      els.offlineStatusText.textContent = `مربوط عندك ${count} من ${TOTAL} فيلم — اضغط «▶ تشغيل» جنب أي فيلم عشان يشتغل أوفلاين فورًا من جهازك.`;
    } else if (hasSavedHandles) {
      els.offlineStrip.classList.remove("is-active");
      els.offlineStatusText.textContent = "في ملفات أفلام مربوطة قبل كده محفوظة في المتصفح — اضغط «إعادة تفعيل» لاسترجاعها فورًا.";
    } else {
      els.offlineStrip.classList.remove("is-active");
      els.offlineStatusText.textContent = "اربط فولدر الأفلام مرة واحدة (أو اضغط «ربط» جنب أي فيلم) عشان تشغله أوفلاين من جهازك من غير نت.";
    }
  }

  function updateSummary() {
    const done = watched.size;
    const pct = Math.round((done / TOTAL) * 100);
    const offset = RING_CIRCUMFERENCE * (1 - done / TOTAL);

    els.progressCount.textContent = String(done);
    els.progressPct.textContent = `${pct}%`;
    els.ringFill.style.strokeDashoffset = String(offset);
    els.countWatched.textContent = String(done);
    els.countUnwatched.textContent = String(TOTAL - done);

    const nextMovie = ALL_MOVIES.find(m => !watched.has(m.num));
    if (nextMovie) {
      els.nextUpTitle.textContent = nextMovie.title;
      els.nextUpDate.textContent = nextMovie.release;
      els.nextUpNote.textContent = nextMovie.note || `فيلم رقم ${nextMovie.num} في ترتيب المشاهدة.`;
      els.markNextBtn.textContent = "✓ علّم إني شوفته";
      els.markNextBtn.dataset.movieNum = String(nextMovie.num);

      if (isMovieLinked(nextMovie.num)) {
        els.playNextBtn.hidden = false;
        els.playNextBtn.dataset.movieNum = String(nextMovie.num);
        els.playNextBtn.textContent = localFiles.has(nextMovie.num) ? "▶ تشغيل أوفلاين الآن" : "↗ فتح رابط الفيلم";
      } else {
        els.playNextBtn.hidden = true;
      }
    } else {
      els.nextUpTitle.textContent = "مبروك! خلصت القائمة كلها";
      els.nextUpDate.textContent = "38 / 38";
      els.nextUpNote.textContent = "أنت كده جاهز لأي فيلم مارفل جاي.";
      els.markNextBtn.textContent = "إعادة البدء من الأول";
      els.markNextBtn.dataset.movieNum = "reset";
      els.playNextBtn.hidden = true;
    }

    updateOfflineStrip();
  }

  function renderStages() {
    const q = searchQuery.trim().toLowerCase();
    let html = "";
    let visibleTotal = 0;

    for (const stage of STAGES) {
      if (activeFilter.startsWith("stage-") && activeFilter !== `stage-${stage.id}`) {
        continue;
      }

      const movies = stage.movies.filter(m => {
        const isWatched = watched.has(m.num);
        if (activeFilter === "watched" && !isWatched) return false;
        if (activeFilter === "unwatched" && isWatched) return false;
        if (activeFilter === "linked" && !isMovieLinked(m.num)) return false;
        if (activeFilter === "key" && !m.key) return false;
        if (q) {
          const linkedName = localFiles.get(m.num)?.name || "";
          const hay = `${m.title} ${m.release} ${m.year} ${m.note || ""} ${linkedName}`.toLowerCase();
          if (!hay.includes(q)) return false;
        }
        return true;
      });

      if (movies.length === 0) continue;
      visibleTotal += movies.length;

      const stageDone = stage.movies.filter(m => watched.has(m.num)).length;

      html += `
        <section class="stage-block" id="stage-${stage.id}" style="--stage-color: ${stage.color}">
          <header class="stage-header">
            <div class="stage-title-wrap">
              <span class="stage-saga">${escapeHtml(stage.saga)}</span>
              <h3 class="stage-title">${escapeHtml(stage.title)}</h3>
            </div>
            <div class="stage-meta">
              <span>${escapeHtml(stage.range)}</span>
              <span class="stage-counter tabnum">${stageDone} / ${stage.movies.length}</span>
            </div>
          </header>
          <div class="movie-list" role="list">
            ${movies.map(m => {
              const isDone = watched.has(m.num);
              const padNum = String(m.num).padStart(2, "0");
              const rowClasses = ["movie-row"];
              if (isDone) rowClasses.push("is-watched");
              if (m.key) rowClasses.push("is-key");

              const hasFile = localFiles.has(m.num);
              const customUrl = sanitizeUrl(customUrls[m.num]);

              let actionHtml = "";
              if (hasFile) {
                actionHtml = `
                  <button type="button" class="act-btn act-btn-play" data-action="play" data-movie-num="${m.num}" title="تشغيل ${escapeHtml(localFiles.get(m.num).name)} أوفلاين">▶ تشغيل</button>
                  <button type="button" class="act-btn act-btn-icon" data-action="manage" data-movie-num="${m.num}" title="تعديل الملف أو الرابط" aria-label="تعديل ربط ${escapeHtml(m.title)}">⋯</button>
                `;
              } else if (customUrl) {
                actionHtml = `
                  <a href="${escapeHtml(customUrl)}" target="_blank" rel="noopener noreferrer" class="act-btn act-btn-custom" data-action="external" title="فتح الرابط المخصص">↗ فتح الرابط</a>
                  <button type="button" class="act-btn act-btn-icon" data-action="manage" data-movie-num="${m.num}" title="تعديل الرابط" aria-label="تعديل رابط ${escapeHtml(m.title)}">⋯</button>
                `;
              } else {
                actionHtml = `
                  <button type="button" class="act-btn" data-action="manage" data-movie-num="${m.num}" title="ربط ملف فيديو أوفلاين أو إضافة رابط">
                    <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
                      <path d="M10 13a5 5 0 0 0 7.54.54l3-3a5 5 0 0 0-7.07-7.07l-1.72 1.71"/>
                      <path d="M14 11a5 5 0 0 0-7.54-.54l-3 3a5 5 0 0 0 7.07 7.07l1.71-1.71"/>
                    </svg>
                    ربط فيلم
                  </button>
                `;
              }

              return `
                <article
                  class="${rowClasses.join(" ")}"
                  role="listitem"
                  tabindex="0"
                  aria-pressed="${isDone}"
                  aria-label="${escapeHtml(m.title)} — ${escapeHtml(m.release)}"
                  data-movie-num="${m.num}"
                  id="movie-${m.num}">
                  <span class="check-box" aria-hidden="true">
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3.2" stroke-linecap="round" stroke-linejoin="round">
                      <polyline points="20 6 9 17 4 12"/>
                    </svg>
                  </span>
                  <span class="movie-num tabnum">${padNum}</span>
                  <div class="movie-title-cell">
                    <span class="movie-name">${escapeHtml(m.title)}</span>
                    ${m.optional ? `<span class="tag tag-optional">اختياري</span>` : ""}
                    ${m.key ? `<span class="tag tag-key">محطة رئيسية</span>` : ""}
                  </div>
                  <span class="movie-date tabnum">${escapeHtml(m.release)}</span>
                  <div class="movie-note ${m.note ? "" : "is-empty"}">${m.note ? escapeHtml(m.note) : "—"}</div>
                  <div class="movie-actions no-print">${actionHtml}</div>
                </article>
              `;
            }).join("")}
          </div>
        </section>
      `;
    }

    els.stagesRoot.innerHTML = html;
    els.emptyState.hidden = visibleTotal > 0;
    updateSummary();
  }

  function toggleMovie(num) {
    const movie = ALL_MOVIES.find(m => m.num === num);
    if (!movie) return;

    if (watched.has(num)) {
      watched.delete(num);
      showToast(`تم إلغاء تحديد ${movie.title}`);
    } else {
      watched.add(num);
      showToast(`تمام! علّمت على ${movie.title}`);
    }
    persistWatched();
    renderStages();
    if (currentPlayerMovie && currentPlayerMovie.num === num) {
      updatePlayerWatchedBtn();
    }
  }

  // =========================================================================
  // Local File & Folder Linking
  // =========================================================================
  async function attachSingleFile(movieNum, file, handle = null) {
    localFiles.set(movieNum, { name: file.name, file, handle });
    if (handle) {
      await idbSet(`file:${movieNum}`, handle);
      hasSavedHandles = true;
    }
    const movie = ALL_MOVIES.find(m => m.num === movieNum);
    showToast(`اتربط ${movie ? movie.title : ""} بملف ${file.name}`);
    renderStages();
    if (modalTargetMovie && modalTargetMovie.num === movieNum && !els.linkModal.hidden) {
      refreshLinkModal(movieNum);
    }
  }

  async function pickSingleFileFor(movieNum) {
    if (typeof window.showOpenFilePicker === "function") {
      try {
        const [handle] = await window.showOpenFilePicker({
          multiple: false,
          types: [{
            description: "ملفات فيديو",
            accept: {
              "video/*": [".mp4", ".mkv", ".mov", ".m4v", ".webm", ".avi", ".ogv"]
            }
          }]
        });
        const file = await handle.getFile();
        await attachSingleFile(movieNum, file, handle);
        return;
      } catch (err) {
        if (err && err.name === "AbortError") return;
      }
    }
    // Fallback for Safari / Firefox / browsers without File System Access API
    pendingLinkMovie = movieNum;
    els.hiddenSingleFile.value = "";
    els.hiddenSingleFile.click();
  }

  async function scanFilesList(entries) {
    let matched = 0;
    const unmatched = [];

    for (const item of entries) {
      const name = item.name || item.file?.name || "";
      if (!VIDEO_EXT_RE.test(name)) continue;

      const movie = matchFilenameToMovie(name);
      if (movie) {
        localFiles.set(movie.num, {
          name,
          file: item.file || null,
          handle: item.handle || null
        });
        if (item.handle) {
          await idbSet(`file:${movie.num}`, item.handle);
          hasSavedHandles = true;
        }
        matched++;
      } else {
        unmatched.push(name);
      }
    }

    renderStages();

    if (matched > 0) {
      const extra = unmatched.length > 0 ? ` (${unmatched.length} ملف محتاج ربط يدوي)` : "";
      showToast(`تم ربط ${matched} فيلم تلقائيًا أوفلاين!${extra}`);
    } else {
      showToast("ملاقيناش أسماء مطابقة — تقدر تربط كل فيلم يدوي من زر «ربط فيلم»");
    }
  }

  async function collectDirEntries(dirHandle, depth = 0) {
    if (depth > 2) return [];
    const results = [];
    for await (const entry of dirHandle.values()) {
      if (entry.kind === "file" && VIDEO_EXT_RE.test(entry.name)) {
        results.push({ name: entry.name, handle: entry });
      } else if (entry.kind === "directory" && depth < 2) {
        const sub = await collectDirEntries(entry, depth + 1);
        results.push(...sub);
      }
    }
    return results;
  }

  async function linkFolder() {
    if (typeof window.showDirectoryPicker === "function") {
      try {
        const dirHandle = await window.showDirectoryPicker({ mode: "read" });
        await idbSet("dir:root", dirHandle);
        const entries = await collectDirEntries(dirHandle);
        await scanFilesList(entries);
        return;
      } catch (err) {
        if (err && err.name === "AbortError") return;
      }
    }
    // Fallback folder input
    els.hiddenFolderInput.value = "";
    els.hiddenFolderInput.click();
  }

  async function restoreSavedHandles() {
    const all = await idbGetAll();
    let restored = 0;

    for (const [key, handle] of Object.entries(all)) {
      if (!key.startsWith("file:")) continue;
      const num = Number(key.slice(5));
      if (!handle || typeof handle.queryPermission !== "function") continue;
      try {
        let perm = await handle.queryPermission({ mode: "read" });
        if (perm !== "granted") {
          perm = await handle.requestPermission({ mode: "read" });
        }
        if (perm === "granted") {
          const file = await handle.getFile();
          localFiles.set(num, { name: file.name, file, handle });
          restored++;
        }
      } catch (_) {}
    }

    if (restored > 0) {
      showToast(`تم استرجاع ${restored} فيلم جاهز للتشغيل أوفلاين!`);
    } else if (all["dir:root"] && typeof all["dir:root"].requestPermission === "function") {
      try {
        const perm = await all["dir:root"].requestPermission({ mode: "read" });
        if (perm === "granted") {
          const entries = await collectDirEntries(all["dir:root"]);
          await scanFilesList(entries);
          return;
        }
      } catch (_) {}
    }
    renderStages();
  }

  async function checkSavedHandlesOnBoot() {
    const all = await idbGetAll();
    const fileKeys = Object.keys(all).filter(k => k.startsWith("file:"));
    if (fileKeys.length > 0 || all["dir:root"]) {
      hasSavedHandles = true;
      // Quietly restore any handles that already have granted permission
      for (const key of fileKeys) {
        const handle = all[key];
        const num = Number(key.slice(5));
        try {
          if (handle && typeof handle.queryPermission === "function") {
            const perm = await handle.queryPermission({ mode: "read" });
            if (perm === "granted") {
              const file = await handle.getFile();
              localFiles.set(num, { name: file.name, file, handle });
            }
          }
        } catch (_) {}
      }
      updateOfflineStrip();
      if (localFiles.size > 0) renderStages();
    }
  }

  // =========================================================================
  // Built-in Offline Video Player + SRT Subtitle Support
  // =========================================================================
  function updatePlayerWatchedBtn() {
    if (!currentPlayerMovie) return;
    const isDone = watched.has(currentPlayerMovie.num);
    els.playerToggleWatchedBtn.textContent = isDone ? "✓ تمت المشاهدة (إلغاء)" : "✓ علّم إني شوفته";
  }

  async function openPlayer(num) {
    const movie = ALL_MOVIES.find(m => m.num === num);
    const entry = localFiles.get(num);
    if (!movie || !entry) return;

    let file = entry.file;
    if (!file && entry.handle) {
      try {
        let perm = await entry.handle.queryPermission({ mode: "read" });
        if (perm !== "granted") {
          perm = await entry.handle.requestPermission({ mode: "read" });
        }
        if (perm !== "granted") {
          showToast("محتاج موافقة قراءة الملف عشان يشتغل");
          return;
        }
        file = await entry.handle.getFile();
        entry.file = file;
      } catch (_) {
        showToast("الملف اتنقل أو اتمسح — اضغط «تغيير الملف»");
        return;
      }
    }

    if (!file) return;

    closePlayer(false);
    currentPlayerMovie = movie;
    els.playerMovieNum.textContent = `#${String(movie.num).padStart(2, "0")} • ${movie.release} • أوفلاين من جهازك`;
    els.playerMovieTitle.textContent = movie.title;
    els.playerFilename.textContent = file.name;
    els.playerError.hidden = true;
    els.playerResumeHint.textContent = "";

    currentObjectUrl = URL.createObjectURL(file);
    els.offlineVideo.innerHTML = "";
    els.offlineVideo.src = currentObjectUrl;

    const savedPos = Number(resumePositions[movie.num] || 0);
    els.offlineVideo.onloadedmetadata = () => {
      if (savedPos > 15 && savedPos < (els.offlineVideo.duration - 20)) {
        els.offlineVideo.currentTime = savedPos;
        els.playerResumeHint.textContent = `تم استكمال التشغيل من الدقيقة ${formatTime(savedPos)}`;
      }
    };

    els.offlineVideo.onerror = () => {
      els.playerError.hidden = false;
    };

    els.offlineVideo.ontimeupdate = () => {
      if (!currentPlayerMovie) return;
      const t = Math.floor(els.offlineVideo.currentTime);
      if (t > 0 && t % 5 === 0) {
        resumePositions[currentPlayerMovie.num] = t;
        persistResume();
      }
    };

    updatePlayerWatchedBtn();
    els.playerModal.hidden = false;
    document.body.style.overflow = "hidden";
    els.offlineVideo.play().catch(() => {});
  }

  function closePlayer(clearMovie = true) {
    if (currentPlayerMovie && els.offlineVideo.currentTime > 5) {
      resumePositions[currentPlayerMovie.num] = Math.floor(els.offlineVideo.currentTime);
      persistResume();
    }
    els.offlineVideo.pause();
    els.offlineVideo.removeAttribute("src");
    els.offlineVideo.innerHTML = "";
    els.offlineVideo.load();
    if (currentObjectUrl) {
      URL.revokeObjectURL(currentObjectUrl);
      currentObjectUrl = null;
    }
    if (currentSubUrl) {
      URL.revokeObjectURL(currentSubUrl);
      currentSubUrl = null;
    }
    if (clearMovie) {
      currentPlayerMovie = null;
      els.playerModal.hidden = true;
      document.body.style.overflow = "";
    }
  }

  function srtToVtt(srtText) {
    const normalized = srtText.replace(/\r\n|\r/g, "\n").trim();
    const vttBody = normalized.replace(/(\d{2}:\d{2}:\d{2}),(\d{3})/g, "$1.$2");
    return `WEBVTT\n\n${vttBody}\n`;
  }

  function attachSubtitleFile(file) {
    const reader = new FileReader();
    reader.onload = () => {
      let content = String(reader.result || "");
      if (/\.srt$/i.test(file.name) && !content.trimStart().startsWith("WEBVTT")) {
        content = srtToVtt(content);
      }
      if (currentSubUrl) URL.revokeObjectURL(currentSubUrl);
      currentSubUrl = URL.createObjectURL(new Blob([content], { type: "text/vtt;charset=utf-8" }));
      els.offlineVideo.querySelectorAll("track").forEach(t => t.remove());
      const track = document.createElement("track");
      track.kind = "subtitles";
      track.label = file.name;
      track.srclang = "ar";
      track.src = currentSubUrl;
      track.default = true;
      els.offlineVideo.appendChild(track);
      track.mode = "showing";
      showToast(`تم تحميل الترجمة: ${file.name}`);
    };
    reader.readAsText(file, "utf-8");
  }

  // =========================================================================
  // Link / Manage Modal
  // =========================================================================
  function refreshLinkModal(num) {
    const movie = ALL_MOVIES.find(m => m.num === num);
    if (!movie) return;
    modalTargetMovie = movie;
    els.linkModalTitle.textContent = movie.title;
    els.linkModalSub.textContent = `#${String(movie.num).padStart(2, "0")} • ${movie.release}`;

    const entry = localFiles.get(num);
    if (entry) {
      els.modalLinkedInfo.hidden = false;
      els.modalLinkedName.textContent = entry.name;
      els.modalPickFileBtn.textContent = "تغيير الملف من الجهاز";
    } else {
      els.modalLinkedInfo.hidden = true;
      els.modalPickFileBtn.textContent = "اختيار فيديو من الجهاز";
    }

    const url = customUrls[num] || "";
    els.customUrlInput.value = url;
    els.removeCustomUrlBtn.hidden = !url;
  }

  function openLinkModal(num) {
    refreshLinkModal(num);
    els.linkModal.hidden = false;
    document.body.style.overflow = "hidden";
  }

  function closeLinkModal() {
    els.linkModal.hidden = true;
    modalTargetMovie = null;
    if (els.playerModal.hidden) document.body.style.overflow = "";
  }

  function exportM3U() {
    const lines = ["#EXTM3U"];
    for (const m of ALL_MOVIES) {
      const entry = localFiles.get(m.num);
      if (entry) {
        lines.push(`#EXTINF:-1,${String(m.num).padStart(2, "0")} - ${m.title} (${m.year})`);
        lines.push(entry.name);
      }
    }
    const blob = new Blob([lines.join("\n")], { type: "audio/x-mpegurl;charset=utf-8" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = "marvel_watch_order.m3u";
    document.body.appendChild(a);
    a.click();
    a.remove();
    URL.revokeObjectURL(url);
    showToast("تم تنزيل قائمة VLC — حطها جوه نفس فولدر الأفلام");
  }

  // =========================================================================
  // Event Listeners
  // =========================================================================
  els.stagesRoot.addEventListener("click", (e) => {
    const actionBtn = e.target.closest("[data-action]");
    if (actionBtn) {
      e.stopPropagation();
      const action = actionBtn.dataset.action;
      const num = Number(actionBtn.dataset.movieNum);
      if (action === "play") openPlayer(num);
      else if (action === "manage") openLinkModal(num);
      // external <a> opens naturally
      return;
    }

    const row = e.target.closest(".movie-row");
    if (!row) return;
    toggleMovie(Number(row.dataset.movieNum));
  });

  els.stagesRoot.addEventListener("keydown", (e) => {
    if (e.target.closest("[data-action]")) return;
    if (e.key !== "Enter" && e.key !== " ") return;
    const row = e.target.closest(".movie-row");
    if (!row) return;
    e.preventDefault();
    toggleMovie(Number(row.dataset.movieNum));
  });

  els.markNextBtn.addEventListener("click", () => {
    const val = els.markNextBtn.dataset.movieNum;
    if (val === "reset") {
      watched.clear();
      persistWatched();
      renderStages();
      showToast("تم تصفير القائمة بالكامل");
    } else {
      toggleMovie(Number(val));
    }
  });

  els.playNextBtn.addEventListener("click", () => {
    const num = Number(els.playNextBtn.dataset.movieNum);
    if (localFiles.has(num)) {
      openPlayer(num);
    } else if (customUrls[num]) {
      window.open(sanitizeUrl(customUrls[num]), "_blank", "noopener,noreferrer");
    }
  });

  els.linkFolderBtn.addEventListener("click", linkFolder);
  els.restoreHandlesBtn.addEventListener("click", restoreSavedHandles);
  els.exportM3uBtn.addEventListener("click", exportM3U);

  els.clearLinksBtn.addEventListener("click", async () => {
    if (!confirm("متأكد إنك عايز تفك ربط كل الملفات والروابط؟ (ملفاتك على جهازك مش هتتمسح طبعًا)")) return;
    localFiles.clear();
    customUrls = {};
    hasSavedHandles = false;
    persistCustomUrls();
    await idbClearAll();
    renderStages();
    showToast("تم فك ربط جميع الأفلام");
  });

  els.hiddenSingleFile.addEventListener("change", async (e) => {
    const file = e.target.files?.[0];
    if (file && pendingLinkMovie) {
      await attachSingleFile(pendingLinkMovie, file, null);
    }
    pendingLinkMovie = null;
  });

  els.hiddenFolderInput.addEventListener("change", async (e) => {
    const files = Array.from(e.target.files || []);
    if (files.length === 0) return;
    await scanFilesList(files.map(f => ({ name: f.name, file: f, handle: null })));
  });

  els.hiddenSubInput.addEventListener("change", (e) => {
    const file = e.target.files?.[0];
    if (file) attachSubtitleFile(file);
  });

  // Player modal controls
  els.closePlayerBtn.addEventListener("click", () => closePlayer(true));
  els.playerModal.addEventListener("click", (e) => {
    if (e.target === els.playerModal) closePlayer(true);
  });
  els.loadSubBtn.addEventListener("click", () => {
    els.hiddenSubInput.value = "";
    els.hiddenSubInput.click();
  });
  els.playerRelinkBtn.addEventListener("click", () => {
    if (!currentPlayerMovie) return;
    const num = currentPlayerMovie.num;
    closePlayer(true);
    pickSingleFileFor(num);
  });
  els.playerToggleWatchedBtn.addEventListener("click", () => {
    if (!currentPlayerMovie) return;
    toggleMovie(currentPlayerMovie.num);
  });

  // Link modal controls
  els.closeLinkBtn.addEventListener("click", closeLinkModal);
  els.linkModal.addEventListener("click", (e) => {
    if (e.target === els.linkModal) closeLinkModal();
  });
  els.modalPickFileBtn.addEventListener("click", () => {
    if (!modalTargetMovie) return;
    pickSingleFileFor(modalTargetMovie.num);
  });
  els.modalUnlinkFileBtn.addEventListener("click", async () => {
    if (!modalTargetMovie) return;
    const num = modalTargetMovie.num;
    localFiles.delete(num);
    await idbDelete(`file:${num}`);
    refreshLinkModal(num);
    renderStages();
    showToast("تم فك ربط الملف");
  });
  els.saveCustomUrlBtn.addEventListener("click", () => {
    if (!modalTargetMovie) return;
    const clean = sanitizeUrl(els.customUrlInput.value);
    if (!clean) {
      showToast("اكتب رابط صحيح يبدأ بـ https:// أو http:// أو vlc://");
      return;
    }
    customUrls[modalTargetMovie.num] = clean;
    persistCustomUrls();
    refreshLinkModal(modalTargetMovie.num);
    renderStages();
    showToast("تم حفظ الرابط بنجاح");
  });
  els.removeCustomUrlBtn.addEventListener("click", () => {
    if (!modalTargetMovie) return;
    delete customUrls[modalTargetMovie.num];
    persistCustomUrls();
    refreshLinkModal(modalTargetMovie.num);
    renderStages();
    showToast("تم مسح الرابط المخصص");
  });

  // Filter pills
  els.filterPills.addEventListener("click", (e) => {
    const btn = e.target.closest(".filter-pill");
    if (!btn) return;
    activeFilter = btn.dataset.filter;
    els.filterPills.querySelectorAll(".filter-pill").forEach(p => {
      p.classList.toggle("is-active", p === btn);
    });
    renderStages();
  });

  // Search
  els.searchInput.addEventListener("input", (e) => {
    searchQuery = e.target.value;
    renderStages();
  });

  // Reset progress
  els.resetBtn.addEventListener("click", () => {
    if (watched.size === 0) {
      showToast("مفيش علامات متسجلة حاليًا");
      return;
    }
    if (confirm("متأكد إنك عايز تمسح كل العلامات وتبدأ من الصفر؟")) {
      watched.clear();
      persistWatched();
      renderStages();
      showToast("تم تصفير العلامات بنجاح");
    }
  });

  // Clear filters
  els.clearFiltersBtn.addEventListener("click", () => {
    activeFilter = "all";
    searchQuery = "";
    els.searchInput.value = "";
    els.filterPills.querySelectorAll(".filter-pill").forEach(p => {
      p.classList.toggle("is-active", p.dataset.filter === "all");
    });
    renderStages();
  });

  // Theme toggle
  els.themeToggle.addEventListener("click", () => {
    const next = document.documentElement.getAttribute("data-theme") === "dark" ? "light" : "dark";
    document.documentElement.setAttribute("data-theme", next);
    try { localStorage.setItem(THEME_KEY, next); } catch (_) {}
    const metaTheme = document.querySelector('meta[name="theme-color"]');
    if (metaTheme) metaTheme.setAttribute("content", next === "dark" ? "#0e0f12" : "#f6f4ef");
  });

  // Print button
  els.heroPrintBtn.addEventListener("click", () => window.print());

  // Escape key closes modals
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") {
      if (!els.playerModal.hidden) closePlayer(true);
      else if (!els.linkModal.hidden) closeLinkModal();
    }
  });

  // Scroll progress & Back to top
  window.addEventListener("scroll", () => {
    const doc = document.documentElement;
    const max = doc.scrollHeight - doc.clientHeight;
    const pct = max > 0 ? Math.min(100, (window.scrollY / max) * 100) : 0;
    els.scrollProgress.style.width = `${pct}%`;
    els.backToTop.classList.toggle("is-visible", window.scrollY > 420);
  }, { passive: true });

  els.backToTop.addEventListener("click", () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  });

  // Initial render + check saved handles
  renderStages();
  checkSavedHandlesOnBoot();
})();
