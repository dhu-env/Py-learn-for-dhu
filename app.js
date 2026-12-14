(function () {
  const data = window.PY_DATA;
  const main = document.getElementById("mainContent");
  const navList = document.getElementById("navList");
  const breadcrumbCurrent = document.getElementById("breadcrumbCurrent");
  const progressBar = document.getElementById("progressBar");
  const progressText = document.getElementById("progressText");
  const toast = document.getElementById("toast");
  const sidebar = document.getElementById("sidebar");
  const state = {
    section: "overview",
    completed: new Set(JSON.parse(localStorage.getItem("py-learn-completed") || "[]")),
  };

  const escapeHtml = (value) =>
    String(value)
      .replaceAll("&", "&amp;")
      .replaceAll("<", "&lt;")
      .replaceAll(">", "&gt;")
      .replaceAll('"', "&quot;")
      .replaceAll("'", "&#039;");

  const codeBlock = (code, label = "PYTHON") => `
    <div class="code-block">
      <div class="code-bar"><span class="code-language">${label}</span><button class="copy-code" data-code="${escapeHtml(code)}">复制</button></div>
      <pre><code>${escapeHtml(code)}</code></pre>
    </div>`;

  const icon = (name) => {
    const icons = {
      arrow: "↗",
      check: "✓",
      spark: "✦",
      book: "▤",
      clock: "◷",
      code: "⌘",
      file: "▣",
      quiz: "◎",
    };
    return icons[name] || "•";
  };

  function persist() {
    localStorage.setItem("py-learn-completed", JSON.stringify([...state.completed]));
    updateProgress();
  }

  function updateProgress() {
    const total = data.quizzes.length;
    const done = state.completed.size;
    progressText.textContent = `${done} / ${total}`;
    progressBar.style.width = `${Math.round((done / total) * 100)}%`;
  }

  function showToast(message) {
    toast.textContent = message;
    toast.classList.add("show");
    window.clearTimeout(showToast.timer);
    showToast.timer = window.setTimeout(() => toast.classList.remove("show"), 2200);
  }

  function setSection(section) {
    state.section = section;
    document.querySelectorAll(".nav-item").forEach((item) => item.classList.toggle("active", item.dataset.section === section));
    const label = document.querySelector(`.nav-item[data-section="${section}"] span:not(.nav-index):not(.nav-dot)`)?.textContent || "总览";
    breadcrumbCurrent.textContent = label;
    render();
    sidebar.classList.remove("open");
    main.focus({ preventScroll: true });
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  function render() {
    if (state.section === "overview") renderOverview();
    else if (state.section === "exam") renderExam();
    else if (state.section === "quiz") renderQuiz();
    else renderModule(state.section);
    updateProgress();
  }

  function renderOverview() {
    const moduleCards = Object.entries(data.sections)
      .filter(([key]) => key !== "ai")
      .map(
        ([key, section], index) => `
        <button class="module-card" data-section="${key}">
          <span class="module-card-number">0${index + 2}</span>
          <span class="module-card-icon">${icon(["code", "book", "arrow", "spark", "file", "quiz"][index])}</span>
          <span class="module-card-title">${section.title}</span>
          <span class="module-card-copy">${section.summary}</span>
          <span class="module-card-link">进入模块 ${icon("arrow")}</span>
        </button>`,
      )
      .join("");

    main.innerHTML = `
      <section class="hero-section">
        <div class="hero-copy">
          <div class="eyebrow"><span class="eyebrow-dot"></span>${data.meta.semester} · ${data.meta.title}</div>
          <h1>把 Python 复习，<em>变成一张</em><br />可执行的路线图。</h1>
          <p class="hero-lead">从输入输出到 GUI 编程，把考点拆成可读的知识卡、可练的题目和可复用的代码模板。</p>
          <div class="hero-actions">
            <button class="primary-button" data-section="quiz">开始第一题 <span>${icon("arrow")}</span></button>
            <button class="text-button" data-section="exam">先看考试结构 <span>${icon("arrow")}</span></button>
          </div>
          <div class="hero-note"><span>${icon("spark")}</span> 讲义优先 · 练习即时反馈 · 进度保存在本机</div>
        </div>
        <div class="hero-terminal">
          <div class="terminal-top"><span class="terminal-dots"><i></i><i></i><i></i></span><span>review_map.py</span><span class="terminal-status">● READY</span></div>
          <div class="terminal-body">
            <div class="terminal-line"><span class="line-no">01</span><span class="syntax-key">def</span> <span class="syntax-name">review</span><span class="syntax-punc">(</span><span class="syntax-name">today</span><span class="syntax-punc">):</span></div>
            <div class="terminal-line"><span class="line-no">02</span>&nbsp;&nbsp;&nbsp;&nbsp;<span class="syntax-key">for</span> <span class="syntax-name">topic</span> <span class="syntax-key">in</span> <span class="syntax-name">roadmap</span><span class="syntax-punc">:</span></div>
            <div class="terminal-line"><span class="line-no">03</span>&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;<span class="syntax-name">practice</span><span class="syntax-punc">(</span><span class="syntax-name">topic</span><span class="syntax-punc">)</span></div>
            <div class="terminal-line"><span class="line-no">04</span>&nbsp;&nbsp;&nbsp;&nbsp;<span class="syntax-key">return</span> <span class="syntax-string">"ready_for_exam"</span></div>
            <div class="terminal-output"><span>→</span> 6 modules loaded <span>·</span> 12 challenges waiting</div>
          </div>
        </div>
      </section>

      <section class="stat-strip">
        <div class="stat-item"><span class="stat-number">70<span>%</span></span><span class="stat-label">考试成绩占比</span></div>
        <div class="stat-divider"></div>
        <div class="stat-item"><span class="stat-number">06</span><span class="stat-label">核心知识模块</span></div>
        <div class="stat-divider"></div>
        <div class="stat-item"><span class="stat-number">12</span><span class="stat-label">首版练习题</span></div>
        <div class="stat-divider"></div>
        <div class="stat-item"><span class="stat-number">02</span><span class="stat-label">编程题模板</span></div>
        <button class="stat-cta" data-section="exam">查看题型分布 ${icon("arrow")}</button>
      </section>

      <section class="section-block">
        <div class="section-heading">
          <div><div class="eyebrow muted">01 / START HERE</div><h2>先搭地图，再刷题。</h2></div>
          <p>把知识点按“能读懂 → 能写出 → 能排错”的顺序排列，复习才不会只停留在背模板。</p>
        </div>
        <div class="module-grid">${moduleCards}</div>
      </section>

      <section class="bottom-grid">
        <div class="feature-card feature-card-green">
          <div class="feature-card-icon">${icon("quiz")}</div>
          <div><div class="eyebrow">DAILY DRILL</div><h3>今天练 12 题</h3><p>8 道选择、2 道填空、2 道编程，做完就能看到答案和解析。</p><button class="small-button" data-section="quiz">进入练习 ${icon("arrow")}</button></div>
        </div>
        <div class="feature-card feature-card-amber">
          <div class="feature-card-icon">${icon("clock")}</div>
          <div><div class="eyebrow">LAST-MINUTE</div><h3>考前先背这两套模板</h3><p>文件读写和 GUI 窗口是讲义里明确强调的编程题重点。</p><button class="small-button" data-section="files">打开文件模板 ${icon("arrow")}</button></div>
        </div>
      </section>`;
  }

  function renderExam() {
    main.innerHTML = `
      <section class="page-intro">
        <div class="eyebrow"><span class="eyebrow-dot"></span>01 / EXAM MAP</div>
        <h1>考试结构，先看懂再分配时间。</h1>
        <p>以下口径以复习讲义为准。PPT 中程序填空题量与讲义不一致，因此这里不把各题分值相加推算卷面总分。</p>
      </section>
      <section class="exam-layout">
        <div class="exam-ratio-card">
          <div class="ratio-ring"><div><strong>70<span>%</span></strong><small>考试</small></div></div>
          <div class="ratio-copy"><span class="eyebrow">GRADE MIX</span><h2>考试 70%<br /><span>平时 30%</span></h2><p>平时分满分时，讲义提示卷面至少需要 43 分；若平时分不稳，建议以卷面 50 分为目标。</p></div>
        </div>
        <div class="exam-types">
          <div class="exam-type-card"><span class="exam-type-no">A</span><div><span class="exam-type-tag">选择题</span><h3>10 道 · 每题 2 分</h3><p>基础知识 + AI/机器学习初步概念</p></div><span class="exam-type-mark">01</span></div>
          <div class="exam-type-card"><span class="exam-type-no">B</span><div><span class="exam-type-tag">程序填空</span><h3>15 个空 · 每空 3 分</h3><p>读懂上下文，追踪变量、条件和循环逻辑</p></div><span class="exam-type-mark">02</span></div>
          <div class="exam-type-card"><span class="exam-type-no">C</span><div><span class="exam-type-tag">编程题</span><h3>2 道 · 文件读写 + GUI</h3><p>讲义明确强调为必考的模板化得分区</p></div><span class="exam-type-mark">03</span></div>
        </div>
      </section>
      <section class="section-block exam-strategy">
        <div class="section-heading"><div><div class="eyebrow muted">EXAM STRATEGY</div><h2>一张卷子的三种解法。</h2></div><p>先拿熟悉分，再回头处理需要推理的代码，别在一道题上耗掉整段时间。</p></div>
        <div class="strategy-grid">
          <div class="strategy-card"><span>01</span><h3>选择题先扫一遍</h3><p>先做定义、语法和函数用途题；AI 部分记概念关系，不在细节上停留。</p></div>
          <div class="strategy-card"><span>02</span><h3>填空题瞻前顾后</h3><p>看空格前后的变量类型、缩进和输出目标，再决定填函数、运算符还是控制语句。</p></div>
          <div class="strategy-card"><span>03</span><h3>编程题先写骨架</h3><p>先写 open / Tk / 控件 / mainloop 等模板，再补处理逻辑，稳定拿到过程分。</p></div>
        </div>
      </section>`;
  }

  function renderModule(sectionKey) {
    const section = data.sections[sectionKey];
    if (!section) return renderOverview();
    const keyPoints = section.keyPoints.map(([title, copy], i) => `<div class="key-point"><span>0${i + 1}</span><div><h3>${title}</h3><p>${copy}</p></div></div>`).join("");
    const pitfalls = section.pitfalls.map((item) => `<li><span>!</span>${item}</li>`).join("");
    const related = data.quizzes.filter((quiz) => quiz.category.includes(section.title.replace("与", "").split(" ")[0]) || (sectionKey === "files" && quiz.category === "文件") || (sectionKey === "gui" && quiz.category.includes("GUI"))).slice(0, 2);
    main.innerHTML = `
      <section class="page-intro module-intro">
        <div class="eyebrow"><span class="eyebrow-dot"></span>${section.eyebrow}</div>
        <h1>${section.title}</h1>
        <p>${section.summary}</p>
        <div class="tag-row">${section.tags.map((tag) => `<span>${tag}</span>`).join("")}</div>
      </section>
      <section class="module-layout">
        <div class="module-main">
          <div class="content-card"><div class="card-heading"><span class="card-kicker">CORE NOTES</span><h2>三件必须会的事</h2></div><div class="key-points">${keyPoints}</div></div>
          <div class="content-card"><div class="card-heading"><span class="card-kicker">CODE TEMPLATE</span><h2>把模板敲一遍</h2></div>${codeBlock(section.syntax)}</div>
        </div>
        <aside class="module-side">
          <div class="pitfall-card"><div class="card-heading"><span class="card-kicker amber-kicker">WATCH OUT</span><h2>高频易错点</h2></div><ul>${pitfalls}</ul></div>
          <div class="aside-cta"><span class="aside-cta-icon">${icon("quiz")}</span><div><strong>用一道题检查自己</strong><p>进入综合练习，获取即时解析。</p></div><button data-section="quiz" aria-label="进入综合练习">${icon("arrow")}</button></div>
        </aside>
      </section>`;
  }

  function renderQuiz() {
    const completed = state.completed;
    const filter = state.filter || "全部";
    const categories = ["全部", ...new Set(data.quizzes.map((quiz) => quiz.type === "coding" ? "编程题" : quiz.type === "fill" ? "填空题" : "选择题"))];
    const visible = data.quizzes.filter((quiz) => filter === "全部" || (filter === "编程题" && quiz.type === "coding") || (filter === "填空题" && quiz.type === "fill") || (filter === "选择题" && quiz.type === "choice"));
    main.innerHTML = `
      <section class="page-intro quiz-intro">
        <div class="eyebrow"><span class="eyebrow-dot"></span>09 / PRACTICE LAB</div>
        <div class="quiz-title-row"><div><h1>综合练习，做完就知道。</h1><p>选择题与填空题自动判定；编程题用参考答案和得分点帮你自查。</p></div><div class="quiz-score"><strong>${completed.size}<span>/ ${data.quizzes.length}</span></strong><small>已完成</small></div></div>
        <div class="filter-row">${categories.map((item) => `<button class="filter-button ${filter === item ? "active" : ""}" data-filter="${item}">${item}</button>`).join("")}</div>
      </section>
      <section class="quiz-list">${visible.map((quiz, index) => renderQuizCard(quiz, data.quizzes.indexOf(quiz), index)).join("")}</section>`;
  }

  function renderQuizCard(quiz, absoluteIndex, visibleIndex) {
    const done = state.completed.has(quiz.id);
    const typeLabel = quiz.type === "choice" ? "选择题" : quiz.type === "fill" ? "程序填空" : "编程题";
    const typeClass = quiz.type === "choice" ? "green" : quiz.type === "fill" ? "amber" : "purple";
    let body = "";
    if (quiz.type === "choice") {
      body = `<div class="choice-grid">${quiz.options.map((option, i) => `<button class="choice-button" data-choice="${quiz.id}" data-option="${i}"><span class="choice-letter">${String.fromCharCode(65 + i)}</span><span>${option}</span></button>`).join("")}</div><div class="answer-panel" id="answer-${quiz.id}"></div>`;
    } else if (quiz.type === "fill") {
      body = `${codeBlock(quiz.code)}<div class="fill-row"><input class="fill-input" data-fill="${quiz.id}" placeholder="输入答案" autocomplete="off" /><button class="check-button" data-fill-submit="${quiz.id}">提交答案</button></div><div class="answer-panel" id="answer-${quiz.id}"></div>`;
    } else {
      body = `${codeBlock(quiz.code, "TASK")}<div class="coding-actions"><button class="check-button" data-reveal="${quiz.id}">${quiz.answerDisplay} ${icon("arrow")}</button><span>自查 ${quiz.checklist.length} 个得分点</span></div><div class="answer-panel coding-answer" id="answer-${quiz.id}"></div>`;
    }
    return `<article class="quiz-card ${done ? "completed" : ""}" data-quiz-card="${quiz.id}"><div class="quiz-card-top"><div class="quiz-meta"><span class="quiz-number">${String(absoluteIndex + 1).padStart(2, "0")}</span><span class="quiz-type ${typeClass}">${typeLabel}</span><span class="quiz-category">${quiz.category}</span></div><span class="completion-mark">${done ? "✓ 已完成" : `题目 ${String(visibleIndex + 1).padStart(2, "0")}`}</span></div><h2>${quiz.prompt}</h2>${body}</article>`;
  }

  function markCompleted(id) {
    state.completed.add(id);
    persist();
    document.querySelector(`[data-quiz-card="${id}"]`)?.classList.add("completed");
  }

  function showAnswer(id, html) {
    const panel = document.getElementById(`answer-${id}`);
    if (panel) {
      panel.innerHTML = html;
      panel.classList.add("visible");
    }
  }

  function handleChoice(button) {
    const quiz = data.quizzes.find((item) => item.id === button.dataset.choice);
    const selected = Number(button.dataset.option);
    const buttons = document.querySelectorAll(`[data-choice="${quiz.id}"]`);
    buttons.forEach((item) => item.classList.remove("selected", "correct", "wrong"));
    button.classList.add("selected", selected === quiz.answer ? "correct" : "wrong");
    buttons[quiz.answer].classList.add("correct");
    const passed = selected === quiz.answer;
    showAnswer(quiz.id, `<div class="answer-state ${passed ? "is-correct" : "is-wrong"}"><strong>${passed ? "答对了" : "再想一步"}</strong><span>${passed ? "✓" : "×"}</span></div><p>${quiz.explanation}</p>`);
    if (passed) showToast("回答正确，已记录进度");
    else showToast("已标出正确选项，看看解析");
    markCompleted(quiz.id);
  }

  function handleFill(id) {
    const quiz = data.quizzes.find((item) => item.id === id);
    const input = document.querySelector(`[data-fill="${id}"]`);
    const value = input.value.trim().toLowerCase().replace(/\s+/g, " ");
    const passed = quiz.answers.some((answer) => answer.toLowerCase() === value);
    input.classList.toggle("correct", passed);
    input.classList.toggle("wrong", !passed);
    showAnswer(id, `<div class="answer-state ${passed ? "is-correct" : "is-wrong"}"><strong>${passed ? "填对了" : "标准答案"}</strong><span>${passed ? "✓" : quiz.answerDisplay}</span></div><p>${quiz.explanation}</p>`);
    markCompleted(id);
    showToast(passed ? "回答正确，已记录进度" : `答案是 ${quiz.answerDisplay}`);
  }

  function revealCoding(id) {
    const quiz = data.quizzes.find((item) => item.id === id);
    showAnswer(id, `<div class="reference-label">参考答案</div>${codeBlock(quiz.reference)}<div class="checklist"><strong>得分点清单</strong>${quiz.checklist.map((item) => `<label><input type="checkbox" /> <span>${item}</span></label>`).join("")}</div><p>${quiz.explanation}</p>`);
    markCompleted(id);
  }

  document.addEventListener("click", (event) => {
    const sectionButton = event.target.closest("[data-section]");
    if (sectionButton) {
      setSection(sectionButton.dataset.section);
      return;
    }
    const choiceButton = event.target.closest("[data-choice]");
    if (choiceButton) {
      handleChoice(choiceButton);
      return;
    }
    const fillButton = event.target.closest("[data-fill-submit]");
    if (fillButton) {
      handleFill(fillButton.dataset.fillSubmit);
      return;
    }
    const revealButton = event.target.closest("[data-reveal]");
    if (revealButton) {
      revealCoding(revealButton.dataset.reveal);
      return;
    }
    const filterButton = event.target.closest("[data-filter]");
    if (filterButton) {
      state.filter = filterButton.dataset.filter;
      renderQuiz();
      return;
    }
    const copyButton = event.target.closest(".copy-code");
    if (copyButton) {
      navigator.clipboard?.writeText(copyButton.dataset.code).then(() => showToast("代码已复制")).catch(() => showToast("复制失败，请手动选择代码"));
    }
  });

  document.addEventListener("keydown", (event) => {
    if (event.key === "Enter" && event.target.matches(".fill-input")) {
      handleFill(event.target.dataset.fill);
    }
  });

  navList.addEventListener("click", (event) => {
    const item = event.target.closest("[data-section]");
    if (item) setSection(item.dataset.section);
  });
  document.getElementById("menuToggle").addEventListener("click", () => sidebar.classList.add("open"));
  document.getElementById("sidebarClose").addEventListener("click", () => sidebar.classList.remove("open"));
  document.getElementById("resetProgress").addEventListener("click", () => {
    if (window.confirm("确定清空本机保存的练习进度吗？")) {
      state.completed.clear();
      persist();
      render();
      showToast("练习进度已清空");
    }
  });

  render();
})();
