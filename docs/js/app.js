(function () {
  const STORAGE_KEY = "ei2436_study_lab_v1";
  const data = window.STUDY_DATA;

  const state = {
    view: "dashboard", // 'dashboard' or moduleId ('m1'..'m6')
    activeTab: "basics", // 'basics' | 'lab' | 'exams' | 'quiz'
    progress: loadProgress()
  };

  function loadProgress() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (raw) {
        const parsed = JSON.parse(raw);
        if (!parsed.warmUpAnswers) parsed.warmUpAnswers = {};
        return parsed;
      }
    } catch (_) {}
    return { basicsRead: {}, quizPassed: {}, warmUpAnswers: {} };
  }

  function getWarmUpStats(quiz) {
    const saved = (state.progress.warmUpAnswers && state.progress.warmUpAnswers[quiz.id]) || {};
    let answered = 0, correct = 0;
    quiz.questions.forEach((_, idx) => {
      if (saved[idx]) {
        answered += 1;
        if (saved[idx].ok) correct += 1;
      }
    });
    return { answered, correct, total: quiz.questions.length };
  }

  function saveProgress() {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state.progress));
    } catch (_) {}
  }

  function getModuleMastery(mod) {
    const totalItems = 1 + mod.quizzes.length; // basics read + each quiz question
    let done = state.progress.basicsRead[mod.id] ? 1 : 0;
    mod.quizzes.forEach((_, idx) => {
      if (state.progress.quizPassed[`${mod.id}_${idx}`]) done += 1;
    });
    return { done, total: totalItems, pct: Math.round((done / totalItems) * 100) };
  }

  function getOverallMastery() {
    let done = 0, total = 0;
    data.modules.forEach((m) => {
      const st = getModuleMastery(m);
      done += st.done;
      total += st.total;
    });
    const pct = total ? Math.round((done / total) * 100) : 0;
    const estPts = Math.round((pct / 100) * 30);
    let grade = "Below E";
    if (estPts >= 27) grade = "Grade A (27+ p)";
    else if (estPts >= 24) grade = "Grade B (24+ p)";
    else if (estPts >= 21) grade = "Grade C (21+ p)";
    else if (estPts >= 18) grade = "Grade D (18+ p)";
    else if (estPts >= 15) grade = "Grade E (15+ p)";
    else grade = `Building (~${estPts}/30 p)`;
    return { pct, estPts, grade };
  }

  function renderMath(el) {
    if (window.renderMathInElement && el) {
      try {
        window.renderMathInElement(el, {
          delimiters: [
            { left: "$$", right: "$$", display: true },
            { left: "$", right: "$", display: false }
          ],
          throwOnError: false
        });
      } catch (_) {}
    }
  }
  window.renderStudyMath = renderMath;

  function renderSidebar() {
    const nav = document.getElementById("nav-list");
    const items = [
      `<button class="nav-item ${state.view === "dashboard" ? "active" : ""}" data-view="dashboard">
        <span class="nav-icon">0</span>
        <span class="nav-text">
          <strong>Study Roadmap</strong>
          <small>Overview &amp; Grade Tracker</small>
        </span>
      </button>`,
      `<div class="nav-section-label">6 Exam Modules (5p each)</div>`
    ];

    data.modules.forEach((mod) => {
      const m = getModuleMastery(mod);
      items.push(`
        <button class="nav-item ${state.view === mod.id ? "active" : ""}" data-view="${mod.id}">
          <span class="nav-icon">${mod.number}</span>
          <span class="nav-text">
            <strong>${mod.shortTitle}</strong>
            <small>${mod.examSlot}</small>
          </span>
          ${m.pct === 100 ? `<span class="nav-check">Done</span>` : m.pct > 0 ? `<span class="nav-check" style="background:rgba(59,130,246,0.22);color:#93c5fd;">${m.pct}%</span>` : ""}
        </button>
      `);
    });

    items.push(`<div class="nav-section-label">Quick Quizzes</div>`);
    (data.warmUpQuizzes || []).forEach((qObj, qIdx) => {
      const st = getWarmUpStats(qObj);
      const badge = st.answered > 0
        ? `<span class="nav-check" style="${st.correct === st.total ? "" : "background:rgba(245,158,11,0.25);color:#fde68a;"}">${st.correct}/${st.total}</span>`
        : "";
      items.push(`
        <button class="nav-item ${state.view === qObj.id ? "active" : ""}" data-view="${qObj.id}">
          <span class="nav-icon">Q${qIdx + 1}</span>
          <span class="nav-text">
            <strong>${qObj.title}</strong>
            <small>${qObj.questions.length} Qs &middot; ~${qObj.estimatedMinutes} min</small>
          </span>
          ${badge}
        </button>
      `);
    });

    nav.innerHTML = items.join("");
    nav.querySelectorAll(".nav-item").forEach((btn) => {
      btn.addEventListener("click", () => {
        state.view = btn.dataset.view;
        state.activeTab = "basics";
        document.getElementById("sidebar").classList.remove("open");
        render();
      });
    });

    const overall = getOverallMastery();
    document.getElementById("overall-progress-pill").textContent = `${overall.pct}% Mastery`;
    document.getElementById("estimated-grade-pill").textContent = overall.grade;
  }

  function renderDashboard(root) {
    document.getElementById("topbar-breadcrumb").textContent = "Study Roadmap";
    const cardsHtml = data.modules.map((mod) => {
      const m = getModuleMastery(mod);
      return `
        <div class="module-card" data-open="${mod.id}">
          <div class="module-card-top">
            <span class="module-tag">${mod.examSlot}</span>
            <span class="muted" style="font-weight:600;">${m.pct}%</span>
          </div>
          <h3>${mod.number}. ${mod.title}</h3>
          <p>${mod.summary}</p>
          <div class="muted" style="font-size:12px;">Past exams: ${mod.appearsIn}</div>
          <div class="progress-bar"><div class="progress-fill" style="width:${m.pct}%"></div></div>
        </div>
      `;
    }).join("");

    root.innerHTML = `
      <section class="hero">
        <h1>EI2435 / EI2436 Exam Prep: Start from the Basics</h1>
        <p>Every KTH Power Grid Technology exam has 6 problems worth 5 points each (30 points total), and the exact same 6 physical topics repeat every year. Work through each module in order: read the plain-language intuition, test the equations in the interactive lab, walk through real past exams, and lock it in with the quiz.</p>
        <div class="hero-actions">
          <button class="btn-primary" id="btn-start-m1">Start at Module 1: Basics &rarr;</button>
          <button class="btn-secondary" id="btn-start-quiz1">Quiz #1: Foundations (12 Qs)</button>
          <button class="btn-secondary" id="btn-start-quiz2">Quiz #2: Problem 1 Pictures (15 Qs)</button>
          <button class="btn-secondary" id="btn-hero-formula">Formula Sheet</button>
        </div>
      </section>

      <div class="card card-compact">
        <h3>KTH Exam Format &amp; Grading Thresholds (30 Points Total)</h3>
        <p class="muted" style="margin:0 0 8px;">Allowed aids: 2 A4 pages of own notes (1 double-sided sheet), pocket calculator, Beta/Physics Handbook. Securing solid 4-5 points on your 4 strongest modules already guarantees Grade C or above.</p>
        <div class="grade-bar">
          <div class="grade-cell"><strong>Grade E</strong><span>&ge; 15 p</span></div>
          <div class="grade-cell"><strong>Grade D</strong><span>&ge; 18 p</span></div>
          <div class="grade-cell"><strong>Grade C</strong><span>&ge; 21 p</span></div>
          <div class="grade-cell"><strong>Grade B</strong><span>&ge; 24 p</span></div>
          <div class="grade-cell"><strong>Grade A</strong><span>&ge; 27 p</span></div>
        </div>
      </div>

      <h2 style="margin:22px 0 12px; font-size:18px;">All 6 Core Exam Modules</h2>
      <div class="grid-3">${cardsHtml}</div>
    `;

    root.querySelector("#btn-start-m1").addEventListener("click", () => {
      state.view = "m1";
      state.activeTab = "basics";
      render();
    });
    root.querySelector("#btn-start-quiz1").addEventListener("click", () => {
      state.view = "quiz1";
      render();
    });
    root.querySelector("#btn-start-quiz2").addEventListener("click", () => {
      state.view = "quiz2";
      render();
    });
    root.querySelector("#btn-hero-formula").addEventListener("click", openFormulaDrawer);
    root.querySelectorAll(".module-card").forEach((card) => {
      card.addEventListener("click", () => {
        state.view = card.dataset.open;
        state.activeTab = "basics";
        render();
      });
    });
  }

  function renderModule(root, mod) {
    document.getElementById("topbar-breadcrumb").textContent = `Module ${mod.number}: ${mod.shortTitle}`;
    const m = getModuleMastery(mod);

    root.innerHTML = `
      <div class="module-header">
        <div>
          <span class="module-tag">${mod.examSlot} &middot; Appears in ${mod.appearsIn}</span>
          <h1>${mod.number}. ${mod.title}</h1>
          <p class="muted" style="margin:0;">${mod.summary}</p>
        </div>
        <div style="min-width:150px; text-align:right;">
          <div class="muted" style="font-size:12px; margin-bottom:4px;">Module Mastery: <strong>${m.pct}%</strong></div>
          <div class="progress-bar"><div class="progress-fill" style="width:${m.pct}%"></div></div>
        </div>
      </div>

      <div class="tabs">
        <button class="tab-btn ${state.activeTab === "basics" ? "active" : ""}" data-tab="basics">1. Basics &amp; Intuition</button>
        <button class="tab-btn ${state.activeTab === "lab" ? "active" : ""}" data-tab="lab">2. Interactive Lab</button>
        <button class="tab-btn ${state.activeTab === "exams" ? "active" : ""}" data-tab="exams">3. Past Exam Walkthroughs</button>
        <button class="tab-btn ${state.activeTab === "quiz" ? "active" : ""}" data-tab="quiz">4. Practice Quiz (${mod.quizzes.length})</button>
      </div>

      <div id="tab-stage"></div>
    `;

    root.querySelectorAll(".tab-btn").forEach((btn) => {
      btn.addEventListener("click", () => {
        state.activeTab = btn.dataset.tab;
        render();
      });
    });

    const stage = root.querySelector("#tab-stage");
    if (state.activeTab === "basics") renderBasicsTab(stage, mod);
    else if (state.activeTab === "lab") window.STUDY_SIMS.mountLab(mod.id, stage);
    else if (state.activeTab === "exams") renderExamsTab(stage, mod);
    else if (state.activeTab === "quiz") renderQuizTab(stage, mod);
  }

  function renderBasicsTab(stage, mod) {
    const isRead = !!state.progress.basicsRead[mod.id];
    const b = mod.basics;

    const figuresHtml = (b.figures && b.figures.length)
      ? `<div class="figure-grid">
          ${b.figures.map((fig) => `
            <figure class="figure-card ${fig.wide ? "figure-wide" : ""}">
              <div class="figure-img-wrap">
                <img src="${fig.src}" alt="${fig.title}" loading="lazy" />
              </div>
              <figcaption>
                <strong>${fig.title}</strong>
                <p>${fig.caption}</p>
              </figcaption>
            </figure>
          `).join("")}
        </div>`
      : "";

    stage.innerHTML = `
      <div class="card">
        <h2>Start Here: Physical Intuition</h2>
        <p>${b.intro}</p>
        ${figuresHtml}
        ${b.concepts.map((c) => `
          <div style="margin-top:16px;">
            <h3>${c.heading}</h3>
            <p style="white-space:pre-line; margin:4px 0 0;">${c.body}</p>
          </div>
        `).join("")}
      </div>

      <div class="card">
        <h2>Step-by-Step Exam Recipe</h2>
        <ol style="padding-left:20px; margin:8px 0 0;">
          ${b.recipe.map((step) => `<li style="margin-bottom:8px;">${step}</li>`).join("")}
        </ol>
      </div>

      <div class="callout callout-warn">
        <div class="callout-title">Common Exam Traps to Watch Out For</div>
        <ul style="padding-left:18px; margin:6px 0 0;">
          ${b.traps.map((t) => `<li style="margin-bottom:6px;">${t}</li>`).join("")}
        </ul>
      </div>

      <div style="display:flex; justify-content:space-between; align-items:center; flex-wrap:wrap; gap:10px; margin-top:20px;">
        <button class="btn-light" id="btn-mark-read">
          ${isRead ? "✓ Basics Marked Understood" : "Mark Basics as Understood"}
        </button>
        <div style="display:flex; gap:10px; flex-wrap:wrap;">
          ${mod.id === "m1" ? `<button class="btn-light" id="btn-jump-wave-anim">Watch Wave Closing Animation (Lab 4A) &rarr;</button>` : ""}
          <button class="btn-primary" id="btn-go-lab">Next: Open Interactive Lab &rarr;</button>
        </div>
      </div>
    `;

    stage.querySelector("#btn-mark-read").addEventListener("click", () => {
      state.progress.basicsRead[mod.id] = !state.progress.basicsRead[mod.id];
      saveProgress();
      render();
    });
    const jumpWave = stage.querySelector("#btn-jump-wave-anim");
    if (jumpWave) {
      jumpWave.addEventListener("click", () => {
        state.view = "m4";
        state.activeTab = "lab";
        render();
      });
    }
    stage.querySelector("#btn-go-lab").addEventListener("click", () => {
      state.progress.basicsRead[mod.id] = true;
      saveProgress();
      state.activeTab = "lab";
      render();
    });
    stage.querySelectorAll(".figure-img-wrap").forEach((wrap) => {
      wrap.addEventListener("click", () => {
        const img = wrap.querySelector("img");
        const lb = document.createElement("div");
        lb.className = "lightbox-backdrop";
        lb.innerHTML = `<img src="${img.src}" alt="${img.alt}" /><div class="lightbox-caption">${img.alt} (click anywhere to close)</div>`;
        lb.addEventListener("click", () => lb.remove());
        document.body.appendChild(lb);
      });
    });
  }

  function renderExamsTab(stage, mod) {
    stage.innerHTML = mod.walkthroughs.map((w, idx) => `
      <div class="walkthrough-item">
        <div class="walkthrough-head">
          <div>
            <span class="module-tag">${w.exam}</span>
            <h3 style="margin:6px 0 0;">${w.title}</h3>
          </div>
          <div style="display:flex; gap:8px;">
            <button class="btn-light" data-toggle="hint-${idx}">Show Hint</button>
            <button class="btn-primary" data-toggle="sol-${idx}">Show Full Solution</button>
          </div>
        </div>
        <div class="walkthrough-body">
          <p style="margin:0;">${w.statement}</p>
          <div class="reveal-block hidden" id="hint-${idx}">
            <strong>Hint:</strong> ${w.hint}
          </div>
          <div class="reveal-block hidden" id="sol-${idx}" style="background:#f0fdf4; border-color:#bbf7d0;">
            <strong>Step-by-Step Solution:</strong>
            <div style="white-space:pre-line; margin-top:6px; font-family:var(--font-mono); font-size:13px; line-height:1.65;">${w.solution}</div>
          </div>
        </div>
      </div>
    `).join("") + `
      <div style="text-align:right; margin-top:16px;">
        <button class="btn-primary" id="btn-go-quiz">Next: Take Practice Quiz &rarr;</button>
      </div>
    `;

    stage.querySelectorAll("[data-toggle]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const target = stage.querySelector(`#${btn.dataset.toggle}`);
        target.classList.toggle("hidden");
      });
    });
    stage.querySelector("#btn-go-quiz").addEventListener("click", () => {
      state.activeTab = "quiz";
      render();
    });
  }

  function renderQuizTab(stage, mod) {
    stage.innerHTML = `
      <div class="card card-compact">
        <p class="muted" style="margin:0;">Answer each question to test your grasp of Module ${mod.number}. Getting a question right automatically updates your mastery tracker.</p>
      </div>
      ${mod.quizzes.map((q, idx) => {
        const passed = !!state.progress.quizPassed[`${mod.id}_${idx}`];
        if (q.type === "mcq") {
          return `
            <div class="quiz-card" data-qidx="${idx}">
              <div style="display:flex; justify-content:space-between; align-items:center; gap:8px;">
                <strong>Question ${idx + 1}</strong>
                ${passed ? `<span class="pill pill-success">Solved</span>` : ""}
              </div>
              <p style="margin:8px 0;">${q.q}</p>
              <div class="quiz-options">
                ${q.options.map((opt, oIdx) => `<button class="quiz-option" data-opt="${oIdx}">${opt}</button>`).join("")}
              </div>
              <div class="quiz-feedback hidden" id="qfb-${idx}"></div>
            </div>
          `;
        }
        return `
          <div class="quiz-card" data-qidx="${idx}">
            <div style="display:flex; justify-content:space-between; align-items:center; gap:8px;">
              <strong>Question ${idx + 1} (Calculation Check)</strong>
              ${passed ? `<span class="pill pill-success">Solved</span>` : ""}
            </div>
            <p style="margin:8px 0;">${q.q}</p>
            <div class="numeric-row">
              <input type="number" step="any" class="quiz-input" id="qnum-${idx}" placeholder="Enter value..." />
              <span class="muted">${q.unit}</span>
              <button class="btn-primary" data-check-num="${idx}">Check Answer</button>
            </div>
            <div class="quiz-feedback hidden" id="qfb-${idx}"></div>
          </div>
        `;
      }).join("")}
    `;

    // MCQ handlers
    stage.querySelectorAll(".quiz-card").forEach((card) => {
      const idx = parseInt(card.dataset.qidx, 10);
      const q = mod.quizzes[idx];
      const fb = card.querySelector(`#qfb-${idx}`);

      if (q.type === "mcq") {
        card.querySelectorAll(".quiz-option").forEach((btn) => {
          btn.addEventListener("click", () => {
            const chosen = parseInt(btn.dataset.opt, 10);
            card.querySelectorAll(".quiz-option").forEach((b) => b.classList.remove("correct", "wrong"));
            const ok = chosen === q.answer;
            btn.classList.add(ok ? "correct" : "wrong");
            fb.classList.remove("hidden", "ok", "err");
            fb.classList.add(ok ? "ok" : "err");
            fb.textContent = (ok ? "Correct! " : "Not quite. ") + q.explain;
            renderMath(fb);
            if (ok) {
              state.progress.quizPassed[`${mod.id}_${idx}`] = true;
              saveProgress();
              renderSidebar();
            }
          });
        });
      } else {
        card.querySelector(`[data-check-num="${idx}"]`).addEventListener("click", () => {
          const val = parseFloat(card.querySelector(`#qnum-${idx}`).value);
          fb.classList.remove("hidden", "ok", "err");
          if (Number.isNaN(val)) {
            fb.classList.add("err");
            fb.textContent = "Please enter a number first.";
            return;
          }
          const ok = Math.abs(val - q.answer) <= q.tolerance;
          fb.classList.add(ok ? "ok" : "err");
          fb.textContent = ok
            ? `Correct! (Expected ~${q.answer} ${q.unit}). ${q.explain}`
            : `Not quite (you entered ${val}, expected ~${q.answer} ${q.unit}). ${q.explain}`;
          renderMath(fb);
          if (ok) {
            state.progress.quizPassed[`${mod.id}_${idx}`] = true;
            saveProgress();
            renderSidebar();
          }
        });
      }
    });
  }

  function populateFormulaSheet() {
    const body = document.getElementById("formula-sheet-body");
    body.innerHTML = data.formulaSheet.map((grp) => `
      <div style="margin-bottom:20px;">
        <h3 style="margin:0 0 8px; color:#1d4ed8;">${grp.group}</h3>
        ${grp.items.map((item) => `
          <div class="formula-box">
            <div class="formula-box-label">${item.label}</div>
            <div class="formula-tex" data-tex="${item.tex.replace(/"/g, "&quot;")}">$$${item.tex}$$</div>
          </div>
        `).join("")}
      </div>
    `).join("");

    // Render KaTeX when available
    const tryKatex = () => {
      if (window.katex) {
        body.querySelectorAll(".formula-tex").forEach((el) => {
          try {
            window.katex.render(el.dataset.tex, el, { displayMode: true, throwOnError: false });
          } catch (_) {}
        });
      }
    };
    tryKatex();
    window.addEventListener("load", tryKatex);
  }

  function openFormulaDrawer() {
    document.getElementById("formula-drawer-backdrop").classList.remove("hidden");
  }

  function closeFormulaDrawer() {
    document.getElementById("formula-drawer-backdrop").classList.add("hidden");
  }

  function renderWarmUpQuiz(root, quiz) {
    document.getElementById("topbar-breadcrumb").textContent = quiz.title;
    if (!state.progress.warmUpAnswers) state.progress.warmUpAnswers = {};
    if (!state.progress.warmUpAnswers[quiz.id]) state.progress.warmUpAnswers[quiz.id] = {};
    const saved = state.progress.warmUpAnswers[quiz.id];
    const st = getWarmUpStats(quiz);
    const pct = Math.round((st.answered / st.total) * 100);

    const cardsHtml = quiz.questions.map((q, idx) => {
      const ans = saved[idx];
      const statusPill = ans
        ? (ans.ok ? `<span class="pill pill-success">Correct</span>` : `<span class="pill" style="background:var(--danger-soft);color:var(--danger);border-color:#fecaca;">Try Again</span>`)
        : `<span class="pill">1 pt</span>`;

      const bodyHtml = q.type === "mcq"
        ? `<div class="quiz-options">
            ${q.options.map((opt, oIdx) => {
              let cls = "quiz-option";
              if (ans && ans.chosen === oIdx) cls += ans.ok ? " correct" : " wrong";
              return `<button class="${cls}" data-opt="${oIdx}">${opt}</button>`;
            }).join("")}
          </div>`
        : `<div class="numeric-row">
            <input type="number" step="any" class="quiz-input" id="wq-num-${idx}" value="${ans && ans.val !== undefined ? ans.val : ""}" placeholder="Enter value..." />
            <span class="muted">${q.unit}</span>
            <button class="btn-primary" data-check-num="${idx}">Check Answer</button>
          </div>`;

      const fbHtml = ans
        ? `<div class="quiz-feedback ${ans.ok ? "ok" : "err"}" id="wq-fb-${idx}">${ans.msg}</div>`
        : `<div class="quiz-feedback hidden" id="wq-fb-${idx}"></div>`;

      const imgHtml = q.img
        ? `<div class="quiz-img-wrap" title="Click to zoom">
            <img src="${q.img}" alt="${q.imgAlt || q.modLabel}" loading="lazy" />
          </div>`
        : "";

      return `
        <div class="quiz-card" data-qidx="${idx}">
          <div style="display:flex; justify-content:space-between; align-items:center; gap:8px; flex-wrap:wrap;">
            <div>
              <span class="module-tag">${q.modLabel}</span>
              <strong style="margin-left:8px;">Question ${idx + 1} of ${quiz.questions.length}</strong>
            </div>
            <div style="display:flex; gap:8px; align-items:center;">
              <button class="btn-light" style="padding:4px 10px; font-size:12px;" data-hint="${idx}">Hint</button>
              ${statusPill}
            </div>
          </div>
          ${imgHtml}
          <p style="margin:10px 0 8px; font-size:15px;">${q.q}</p>
          <div class="reveal-block hidden" id="wq-hint-${idx}" style="margin:0 0 10px; font-size:13.5px;">
            <strong>Hint:</strong> ${q.hint}
          </div>
          ${bodyHtml}
          ${fbHtml}
        </div>
      `;
    }).join("");

    const uniqueMods = new Set(quiz.questions.map((q) => q.modId));
    const goalTarget = Math.ceil(st.total * 0.75);
    const diagHtml = data.modules.map((mod) => {
      const qs = quiz.questions.map((q, i) => ({ q, i })).filter((x) => x.q.modId === mod.id);
      const right = qs.filter((x) => saved[x.i] && saved[x.i].ok).length;
      const done = qs.filter((x) => !!saved[x.i]).length;
      return `
        <div class="kpi" style="display:flex; flex-direction:column; justify-content:space-between; gap:6px;">
          <div>
            <div class="kpi-label">Module ${mod.number}: ${mod.shortTitle}</div>
            <div class="kpi-value" style="color:${right === qs.length ? "#15803d" : done > 0 ? "#b45309" : "#475569"};">${right} / ${qs.length}</div>
          </div>
          <button class="btn-light" style="padding:4px 8px; font-size:12px;" data-jump-mod="${mod.id}">Study Module ${mod.number} &rarr;</button>
        </div>
      `;
    }).join("");

    const bottomCardHtml = uniqueMods.size > 1
      ? `<div class="card">
          <h2>Module Breakdown: Where Should We Focus Next?</h2>
          <p class="muted">See how each of the 6 exam modules felt and jump straight into any topic that needs a refresher.</p>
          <div class="kpi-grid">${diagHtml}</div>
        </div>`
      : `<div class="card">
          <h2>Problem 1 Readiness Check</h2>
          <p class="muted">You have covered every real component photo, cutaway, and diagram from Problem 1 across all seven past KTH exams (2020 to 2026). Remember on the exam to write both the <strong>component name + purpose (0.5p)</strong> and <strong>one concrete design aspect (0.5p)</strong>.</p>
          <button class="btn-primary" data-jump-mod="m1">Review Module 1 Basics &amp; Flashcards &rarr;</button>
        </div>`;

    root.innerHTML = `
      <div class="module-header">
        <div>
          <span class="module-tag">Interactive Quiz &middot; ~${quiz.estimatedMinutes} Minutes</span>
          <h1>${quiz.title}</h1>
          <p class="muted" style="margin:0;">${quiz.subtitle}</p>
        </div>
        <div style="display:flex; gap:8px; align-items:center;">
          <button class="btn-light" id="btn-open-formula-q">Formula Sheet</button>
          <button class="btn-light" id="btn-reset-wu">Reset Quiz</button>
        </div>
      </div>

      <div class="card card-compact">
        <div class="kpi-grid" style="margin-bottom:10px;">
          <div class="kpi">
            <div class="kpi-label">Current Score</div>
            <div class="kpi-value" style="color:#1d4ed8;">${st.correct} / ${st.total}</div>
            <div class="kpi-sub">${Math.round((st.correct / st.total) * 100)}% correct</div>
          </div>
          <div class="kpi">
            <div class="kpi-label">Progress</div>
            <div class="kpi-value">${st.answered} / ${st.total}</div>
            <div class="kpi-sub">${pct}% answered</div>
          </div>
          <div class="kpi">
            <div class="kpi-label">Quiz Goal</div>
            <div class="kpi-value" style="color:${st.correct >= goalTarget ? "#15803d" : "#475569"};">${st.correct >= goalTarget ? "Exam-Ready!" : `Aim for ${goalTarget}+/${st.total}`}</div>
            <div class="kpi-sub">Click any photo to zoom in</div>
          </div>
        </div>
        <div class="progress-bar"><div class="progress-fill" style="width:${pct}%"></div></div>
      </div>

      ${cardsHtml}
      ${bottomCardHtml}
    `;

    root.querySelectorAll(".quiz-img-wrap").forEach((wrap) => {
      wrap.addEventListener("click", () => {
        const img = wrap.querySelector("img");
        const lb = document.createElement("div");
        lb.className = "lightbox-backdrop";
        lb.innerHTML = `<img src="${img.src}" alt="${img.alt}" /><div class="lightbox-caption">${img.alt} (click anywhere to close)</div>`;
        lb.addEventListener("click", () => lb.remove());
        document.body.appendChild(lb);
      });
    });

    root.querySelector("#btn-open-formula-q").addEventListener("click", openFormulaDrawer);
    root.querySelector("#btn-reset-wu").addEventListener("click", () => {
      state.progress.warmUpAnswers[quiz.id] = {};
      saveProgress();
      render();
    });
    root.querySelectorAll("[data-hint]").forEach((btn) => {
      btn.addEventListener("click", () => {
        root.querySelector(`#wq-hint-${btn.dataset.hint}`).classList.toggle("hidden");
      });
    });
    root.querySelectorAll("[data-jump-mod]").forEach((btn) => {
      btn.addEventListener("click", () => {
        state.view = btn.dataset.jumpMod;
        state.activeTab = "basics";
        render();
      });
    });

    root.querySelectorAll(".quiz-card").forEach((card) => {
      const idx = parseInt(card.dataset.qidx, 10);
      const q = quiz.questions[idx];
      if (q.type === "mcq") {
        card.querySelectorAll(".quiz-option").forEach((btn) => {
          btn.addEventListener("click", () => {
            const chosen = parseInt(btn.dataset.opt, 10);
            const ok = chosen === q.answer;
            const msg = (ok ? "Correct! " : "Not quite. ") + q.explain;
            state.progress.warmUpAnswers[quiz.id][idx] = { ok, chosen, msg };
            saveProgress();
            render();
          });
        });
      } else {
        card.querySelector(`[data-check-num="${idx}"]`).addEventListener("click", () => {
          const val = parseFloat(card.querySelector(`#wq-num-${idx}`).value);
          if (Number.isNaN(val)) return;
          const ok = Math.abs(val - q.answer) <= q.tolerance;
          const msg = ok
            ? `Correct! (Expected ~${q.answer} ${q.unit}). ${q.explain}`
            : `Not quite (you entered ${val}, expected ~${q.answer} ${q.unit}). ${q.explain}`;
          state.progress.warmUpAnswers[quiz.id][idx] = { ok, val, msg };
          saveProgress();
          render();
        });
      }
    });
  }

  function render() {
    renderSidebar();
    const root = document.getElementById("content-root");
    const warmUp = (data.warmUpQuizzes || []).find((q) => q.id === state.view);
    if (state.view === "dashboard") {
      renderDashboard(root);
    } else if (warmUp) {
      renderWarmUpQuiz(root, warmUp);
    } else {
      const mod = data.modules.find((m) => m.id === state.view) || data.modules[0];
      renderModule(root, mod);
    }
    if (!warmUp) root.scrollTop = 0;
    renderMath(root);
  }

  // Event bindings
  document.getElementById("btn-formula-sheet").addEventListener("click", openFormulaDrawer);
  document.getElementById("btn-close-formula").addEventListener("click", closeFormulaDrawer);
  document.getElementById("formula-drawer-backdrop").addEventListener("click", (e) => {
    if (e.target.id === "formula-drawer-backdrop") closeFormulaDrawer();
  });
  document.getElementById("btn-reset-progress").addEventListener("click", () => {
    if (confirm("Reset all saved reading and quiz progress?")) {
      state.progress = { basicsRead: {}, quizPassed: {}, warmUpAnswers: {} };
      saveProgress();
      render();
    }
  });
  document.getElementById("menu-toggle").addEventListener("click", () => {
    document.getElementById("sidebar").classList.toggle("open");
  });

  populateFormulaSheet();
  render();
  window.addEventListener("load", () => {
    renderMath(document.getElementById("content-root"));
  });
})();
