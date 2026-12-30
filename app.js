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
        { num: 1, title: "Iron Man", release: "2 مايو 2008", year: "2008", note: "الأساس اللي بدأ بيه كل حاجة." },
        { num: 2, title: "The Incredible Hulk", release: "13 يونيو 2008", year: "2008", note: "تعريف هالك في نفس العالم." },
        { num: 3, title: "Iron Man 2", release: "7 مايو 2010", year: "2010", note: "توسيع الشبكة وتجهيز الأفنجرز." },
        { num: 4, title: "Thor", release: "6 مايو 2011", year: "2011", note: "إدخال الجانب الأسطوري والفضائي." },
        { num: 5, title: "Captain America: The First Avenger", release: "22 يوليو 2011", year: "2011", note: "خلفية الحرب العالمية والدرع." },
        { num: 6, title: "The Avengers", release: "4 مايو 2012", year: "2012", note: "أول تجمع كبير؛ هنا هتفهم قيمة كل فيلم فات.", key: true }
      ]
    },
    {
      id: 2,
      saga: "ملحمة اللانهاية",
      title: "2. التوسع والانقسام قبل الذروة",
      range: "13 فيلمًا • 2013 – 2018 (+2021 اختياري)",
      color: "var(--s2)",
      movies: [
        { num: 7, title: "Iron Man 3", release: "3 مايو 2013", year: "2013" },
        { num: 8, title: "Thor: The Dark World", release: "8 نوفمبر 2013", year: "2013" },
        { num: 9, title: "Captain America: The Winter Soldier", release: "4 أبريل 2014", year: "2014" },
        { num: 10, title: "Guardians of the Galaxy", release: "1 أغسطس 2014", year: "2014" },
        { num: 11, title: "Avengers: Age of Ultron", release: "1 مايو 2015", year: "2015", key: true },
        { num: 12, title: "Ant-Man", release: "17 يوليو 2015", year: "2015" },
        { num: 13, title: "Captain America: Civil War", release: "6 مايو 2016", year: "2016" },
        { num: 14, title: "Black Widow", release: "9 يوليو 2021", year: "2021", optional: true, note: "اختياري هنا لو عايز تكمّل خط ناتاشا بعد الحرب الأهلية، أو شوفها بعد Endgame حسب ذوقك." },
        { num: 15, title: "Black Panther", release: "16 فبراير 2018", year: "2018" },
        { num: 16, title: "Spider-Man: Homecoming", release: "7 يوليو 2017", year: "2017" },
        { num: 17, title: "Doctor Strange", release: "4 نوفمبر 2016", year: "2016" },
        { num: 18, title: "Thor: Ragnarok", release: "3 نوفمبر 2017", year: "2017" },
        { num: 19, title: "Ant-Man and the Wasp", release: "6 يوليو 2018", year: "2018" }
      ]
    },
    {
      id: 3,
      saga: "ذروة ملحمة اللانهاية",
      title: "3. قفلة ملحمة اللانهاية",
      range: "3 أفلام • 2018 – 2019",
      color: "var(--s3)",
      movies: [
        { num: 20, title: "Avengers: Infinity War", release: "27 أبريل 2018", year: "2018", key: true },
        { num: 21, title: "Captain Marvel", release: "8 مارس 2019", year: "2019", note: "الرجوع للماضي هنا مقصود جدًا قبل الختام." },
        { num: 22, title: "Avengers: Endgame", release: "26 أبريل 2019", year: "2019", key: true }
      ]
    },
    {
      id: 4,
      saga: "الأكوان المتعددة",
      title: "4. ما بعد النهاية والأكوان المتعددة",
      range: "11 فيلمًا • 2019 – 2024",
      color: "var(--s4)",
      movies: [
        { num: 23, title: "Spider-Man: Far From Home", release: "2 يوليو 2019", year: "2019", note: "أثر ما بعد النهاية على الشارع." },
        { num: 24, title: "Shang-Chi and the Legend of the Ten Rings", release: "3 سبتمبر 2021", year: "2021" },
        { num: 25, title: "Eternals", release: "5 نوفمبر 2021", year: "2021" },
        { num: 26, title: "Spider-Man: No Way Home", release: "17 ديسمبر 2021", year: "2021" },
        { num: 27, title: "Doctor Strange in the Multiverse of Madness", release: "6 مايو 2022", year: "2022" },
        { num: 28, title: "Black Panther: Wakanda Forever", release: "11 نوفمبر 2022", year: "2022" },
        { num: 29, title: "Thor: Love and Thunder", release: "8 يوليو 2022", year: "2022" },
        { num: 30, title: "Ant-Man and the Wasp: Quantumania", release: "17 فبراير 2023", year: "2023" },
        { num: 31, title: "Guardians of the Galaxy Vol. 3", release: "5 مايو 2023", year: "2023" },
        { num: 32, title: "The Marvels", release: "10 نوفمبر 2023", year: "2023" },
        { num: 33, title: "Deadpool & Wolverine", release: "26 يوليو 2024", year: "2024" }
      ]
    },
    {
      id: 5,
      saga: "الموجة الأحدث",
      title: "5. الموجة الأحدث (حسب تواريخ القائمة اللي بعتها)",
      range: "5 أفلام • 2025 – 2026",
      color: "var(--s5)",
      movies: [
        { num: 34, title: "The Fantastic Four: First Steps", release: "25 يوليو 2025", year: "2025" },
        { num: 35, title: "Captain America: Brave New World", release: "14 فبراير 2025", year: "2025" },
        { num: 36, title: "Thunderbolts*", release: "2 مايو 2025", year: "2025" },
        { num: 37, title: "Spider-Man: Brand New Day", release: "31 يوليو 2026", year: "2026" },
        { num: 38, title: "Avengers: Doomsday", release: "18 ديسمبر 2026", year: "2026", key: true }
      ]
    }
  ];

  const ALL_MOVIES = STAGES.flatMap(s => s.movies);
  const TOTAL = ALL_MOVIES.length;
  const RING_CIRCUMFERENCE = 2 * Math.PI * 27;
  const STORAGE_KEY = "mcu_watch_order_state_v1";
  const THEME_KEY = "mcu_watch_order_theme_v1";

  let watched = new Set();
  let activeFilter = "all";
  let searchQuery = "";
  let toastTimer = null;

  // Load persisted state safely
  try {
    const raw = JSON.parse(localStorage.getItem(STORAGE_KEY) || "[]");
    if (Array.isArray(raw)) {
      watched = new Set(raw.filter(n => typeof n === "number" && n >= 1 && n <= TOTAL));
    }
  } catch (_) {}

  try {
    const savedTheme = localStorage.getItem(THEME_KEY);
    if (savedTheme === "light" || savedTheme === "dark") {
      document.documentElement.setAttribute("data-theme", savedTheme);
    }
  } catch (_) {}

  const els = {
    stagesRoot: document.getElementById("stages-root"),
    emptyState: document.getElementById("empty-state"),
    progressCount: document.getElementById("progress-count"),
    progressPct: document.getElementById("progress-pct"),
    ringFill: document.getElementById("ring-fill"),
    countWatched: document.getElementById("count-watched"),
    countUnwatched: document.getElementById("count-unwatched"),
    nextUpTitle: document.getElementById("next-up-title"),
    nextUpDate: document.getElementById("next-up-date"),
    nextUpNote: document.getElementById("next-up-note"),
    markNextBtn: document.getElementById("mark-next-btn"),
    searchInput: document.getElementById("search-input"),
    filterPills: document.getElementById("filter-pills"),
    resetBtn: document.getElementById("reset-btn"),
    clearFiltersBtn: document.getElementById("clear-filters-btn"),
    themeToggle: document.getElementById("theme-toggle"),
    heroPrintBtn: document.getElementById("hero-print-btn"),
    toast: document.getElementById("toast"),
    scrollProgress: document.getElementById("scroll-progress"),
    backToTop: document.getElementById("back-to-top")
  };

  function persist() {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify([...watched]));
    } catch (_) {}
  }

  function showToast(message) {
    els.toast.textContent = message;
    els.toast.classList.add("is-visible");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => {
      els.toast.classList.remove("is-visible");
    }, 2200);
  }

  function escapeHtml(str) {
    return String(str)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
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
      els.markNextBtn.disabled = false;
      els.markNextBtn.dataset.movieNum = String(nextMovie.num);
    } else {
      els.nextUpTitle.textContent = "مبروك! خلصت القائمة كلها";
      els.nextUpDate.textContent = "38 / 38";
      els.nextUpNote.textContent = "أنت كده جاهز لأي فيلم مارفل جاي.";
      els.markNextBtn.textContent = "إعادة البدء من الأول";
      els.markNextBtn.disabled = false;
      els.markNextBtn.dataset.movieNum = "reset";
    }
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
        if (activeFilter === "key" && !m.key) return false;
        if (q) {
          const hay = `${m.title} ${m.release} ${m.year} ${m.note || ""}`.toLowerCase();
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
    persist();
    renderStages();
  }

  // Event delegation for movie rows
  els.stagesRoot.addEventListener("click", (e) => {
    const row = e.target.closest(".movie-row");
    if (!row) return;
    toggleMovie(Number(row.dataset.movieNum));
  });

  els.stagesRoot.addEventListener("keydown", (e) => {
    if (e.key !== "Enter" && e.key !== " ") return;
    const row = e.target.closest(".movie-row");
    if (!row) return;
    e.preventDefault();
    toggleMovie(Number(row.dataset.movieNum));
  });

  // Next Up button
  els.markNextBtn.addEventListener("click", () => {
    const val = els.markNextBtn.dataset.movieNum;
    if (val === "reset") {
      watched.clear();
      persist();
      renderStages();
      showToast("تم تصفير القائمة بالكامل");
    } else {
      toggleMovie(Number(val));
    }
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
      persist();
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
    try {
      localStorage.setItem(THEME_KEY, next);
    } catch (_) {}
    const metaTheme = document.querySelector('meta[name="theme-color"]');
    if (metaTheme) metaTheme.setAttribute("content", next === "dark" ? "#0e0f12" : "#f6f4ef");
  });

  // Print button
  els.heroPrintBtn.addEventListener("click", () => window.print());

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

  // Initial render
  renderStages();
})();
