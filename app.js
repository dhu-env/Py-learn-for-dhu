(function () {
  const data = window.PY_DATA;
  const main = document.getElementById("mainContent");
  const navList = document.getElementById("navList");
  const breadcrumbCurrent = document.getElementById("breadcrumbCurrent");
  const progressBar = document.getElementById("progressBar");
  const progressText = document.getElementById("progressText");
  const topProgressBar = document.getElementById("topProgressBar");
  const topProgressLabel = document.getElementById("topProgressLabel");
  const toast = document.getElementById("toast");
  const sidebar = document.getElementById("sidebar");
  const state = {
    section: "overview",
    completed: new Set(JSON.parse(localStorage.getItem("py-learn-completed") || "[]")),
  };

  // 每一章的“讲义替代版”内容：先理解，再记忆，最后用题目验证。
  // 这些内容与 data.js 中的考点互相补充，让页面可以作为完整的自学讲义使用。
  const deepContent = {
    io: {
      time: "25 min",
      level: "入门",
      goals: ["能区分输入、处理、输出", "能正确完成类型转换", "能读懂赋值与格式化输出"],
      cards: [
        { title: "输入：input() 只负责读文字", body: "input(prompt) 会先显示提示，再把用户输入的一整行内容作为 str 返回。即使输入 18，类型仍然是字符串。把“读取”和“转换”分成两步，代码更容易排错。", code: `raw = input("年龄：")\nage = int(raw)\nprint(type(raw), type(age))` },
        { title: "处理：赋值是把值绑定到名字", body: "Python 从上到下执行。等号右边先计算，结果再绑定到左边的变量；同一个变量可以重新绑定不同类型的值。比较相等要用 ==，不要把赋值符号当成比较符号。", code: `price = 19.9\ncount = 2\ntotal = price * count\nprint(f"合计：{total:.1f} 元")` },
        { title: "输出：print() 与 f-string", body: "print 可以一次输出多个对象，也可以用 sep 和 end 控制格式。f-string 适合把变量嵌入句子；format() 是同样重要的旧式写法。", code: `name = "小林"\nscore = 92\nprint(f"{name} 的成绩是 {score} 分")` },
      ],
      rules: [["输入", "input() → str"], ["整数", "int(\"12\") → 12"], ["小数", "float(\"3.14\") → 3.14"], ["表达式", "eval(\"2 + 3\") → 5"], ["格式化", "f\"{value:.2f}\""]],
      memory: "先读进来，再转类型；右边先算，左边接住；显示用 print，比较用 ==。",
      checks: [
        ["为什么 `input()` 读到的 12 不能直接与 3 相加？", "因为 12 的类型是 str。应写 `int(input()) + 3` 或 `eval(input()) + 3`。"],
        ["`a = 3; a = a + 2` 执行后 a 是多少？", "5。右侧先取旧值 3 加 2，再把结果重新绑定给 a。"],
      ],
    },
    types: {
      time: "40 min",
      level: "基础",
      goals: ["掌握索引与切片的边界", "选择合适的容器保存数据", "会用常见方法完成增删改查"],
      cards: [
        { title: "字符串：不可变的字符序列", body: "索引从 0 开始，负索引从末尾开始；切片遵守左闭右开。strip、split、join、replace、find 是最常见的文本处理工具。", code: `text = "  Python 3  "\nprint(text.strip().lower())\nprint("a,b,c".split(","))` },
        { title: "列表与元组：有顺序的容器", body: "list 可变，适合收集和更新数据；tuple 不可变，适合表示一组不会改变的记录。append 一次添加一个元素，extend 把可迭代对象逐项加入。", code: `items = [3, 1, 2]\nitems.append(4)\nitems.sort()\nprint(items)  # [1, 2, 3, 4]` },
        { title: "集合与字典：去重与映射", body: "set 无序且自动去重，适合成员判断和集合运算；dict 用 key 找 value，get(key, default) 能避免 KeyError。遍历字典常用 items()。", code: `tags = set(["py", "ai", "py"])\nscore = {"小林": 92}\nprint("py" in tags, score.get("小王", 0))` },
      ],
      rules: [["切片", "s[start:stop:step]，stop 不包含"], ["列表尾部", "append(x)"], ["列表排序", "sort() 原地；sorted() 返回新列表"], ["集合", "set() 创建空集合"], ["字典安全取值", "d.get(key, default)"]],
      memory: "字符串不可改，列表能增删；元组更稳定，集合会去重；字典靠键找值。",
      checks: [
        ["`\"Python\"[1:4]` 的结果是什么？", "yth。索引 1、2、3 被取出，切片结束位置 4 不包含。"],
        ["为什么 `{}` 不是空集合？", "在 Python 中 `{}` 表示空字典；空集合要写 `set()`。"],
      ],
    },
    control: {
      time: "45 min",
      level: "基础",
      goals: ["读懂 if 的分支路径", "准确计算 range 边界", "用循环解决重复任务"],
      cards: [
        { title: "分支：让程序做选择", body: "if / elif / else 按顺序判断，遇到第一个为真的条件就执行对应代码块。缩进是语法的一部分，建议统一使用 4 个空格。", code: `score = 86\nif score >= 90:\n    level = "A"\nelif score >= 60:\n    level = "B"\nelse:\n    level = "C"` },
        { title: "for：遍历一组数据", body: "for 变量 in 可迭代对象会逐项取值。range(stop) 从 0 到 stop-1；range(start, stop, step) 的 stop 永远不包含。", code: `total = 0\nfor n in range(1, 6):\n    total += n\nprint(total)  # 15` },
        { title: "while：直到条件不成立", body: "while 适合无法提前确定次数的重复任务。循环体必须改变条件相关变量，否则会死循环。break 结束整个循环，continue 只跳过本轮。", code: `guess = 0\nwhile guess != 7:\n    guess = int(input("猜数字："))\nprint("答对了")` },
      ],
      rules: [["条件", "if 条件:（冒号 + 缩进）"], ["次数", "range(1, 5) → 1,2,3,4"], ["跳过本轮", "continue"], ["结束循环", "break"], ["累加", "total += value"]],
      memory: "分支看条件，for 看序列，while 看终止；continue 跳一轮，break 退整个循环。",
      checks: [
        ["`list(range(2, 8, 2))` 有哪些元素？", "[2, 4, 6]。8 是终点，不会被取到。"],
        ["while 循环最容易出现什么问题？", "没有更新循环条件相关变量，导致条件一直为真、程序无法结束。"],
      ],
    },
    functions: {
      time: "35 min",
      level: "进阶基础",
      goals: ["会定义并调用函数", "理解参数、返回值和作用域", "能把重复逻辑拆成小函数"],
      cards: [
        { title: "定义函数：给逻辑一个名字", body: "def 后写函数名和参数列表，函数体必须缩进。定义只是在创建规则，真正执行要写函数调用。函数名应使用动词或清晰的动作短语。", code: `def greet(name):\n    print(f"你好，{name}！")\n\ngreet("小林")` },
        { title: "参数与返回值", body: "形参出现在定义中，实参出现在调用中。return 会立刻结束函数并把值交还给调用者；print 只显示，不会把结果交出去。", code: `def average(a, b, c=0):\n    return (a + b + c) / 3\n\nresult = average(90, 80, c=70)` },
        { title: "作用域与模块", body: "函数内部创建的名字默认是局部变量。把一段代码放进 .py 文件并用 import 导入，可以复用模块；导入时只执行一次模块顶层代码。", code: `# tools.py\ndef is_pass(score):\n    return score >= 60\n\n# main.py\nfrom tools import is_pass\nprint(is_pass(75))` },
      ],
      rules: [["定义", "def name(params):"], ["调用", "name(arguments)"], ["返回", "return value"], ["默认参数", "def f(x=0):"], ["关键字参数", "f(x=3)"]],
      memory: "定义是造工具，调用才执行；return 交结果，print 只展示；局部变量出了函数就不见。",
      checks: [
        ["为什么 `print(f())` 不能替代 `return`？", "print 的返回值是 None；只有 return 才能把计算结果传给调用者继续使用。"],
        ["形参和实参有什么区别？", "形参是函数定义中的占位名字，实参是调用时传入的具体值。"],
      ],
    },
    files: {
      time: "40 min",
      level: "重点",
      goals: ["熟练使用 with open", "掌握逐行读取与字符串清洗", "能完成筛选、统计、写回文件"],
      cards: [
        { title: "打开文件：模式决定风险", body: "open(path, mode, encoding=\"utf-8\") 返回文件对象。r 读取，w 覆盖写，a 追加写。中文文本优先明确写 encoding，避免平台默认编码造成乱码。", code: `with open("scores.txt", "r", encoding="utf-8") as f:\n    text = f.read()` },
        { title: "读：整段、按行与迭代", body: "read() 适合小文件整段读取；readline() 读一行；readlines() 得到行列表。`for line in f` 更节省内存，处理每行时常配合 strip()。", code: `with open("data.csv", encoding="utf-8") as f:\n    for line in f:\n        name, score = line.strip().split(",")\n        print(name, float(score))` },
        { title: "写：不要忘记换行与关闭", body: "write() 不会自动追加换行；使用 with 可以在代码块结束时自动关闭文件。写入前先明确是覆盖还是追加，防止误删原始数据。", code: `with open("result.txt", "w", encoding="utf-8") as out:\n    out.write("合格名单\\n")\n    out.write("小林\\n")` },
      ],
      rules: [["读取", "open(path, \"r\", encoding=\"utf-8\")"], ["覆盖写", "mode=\"w\""], ["追加写", "mode=\"a\""], ["去行尾", "line.strip()"], ["拆字段", "line.split(\",\")"]],
      memory: "文件题六步：打开 → 读取 → 清洗 → 判断 → 写入 → 关闭（with 自动关闭）。",
      checks: [
        ["w 和 a 模式的区别是什么？", "w 会覆盖原文件，a 会把内容追加在文件末尾。"],
        ["为什么常写 `line.strip().split(',')`？", "strip 去掉换行和两端空白，split 再按逗号拆成字段。"],
      ],
    },
    gui: {
      time: "45 min",
      level: "重点",
      goals: ["背熟 Tkinter 五步骨架", "能读取控件并更新界面", "理解事件驱动与回调函数"],
      cards: [
        { title: "窗口骨架：创建、配置、运行", body: "Tkinter 程序通常按“导入 → 创建根窗体 → 设置属性 → 创建控件 → 布局 → mainloop”组织。mainloop 是事件循环，负责等待用户操作。", code: `import tkinter as tk\n\nroot = tk.Tk()\nroot.title("我的窗口")\nroot.geometry("500x500")\nroot.mainloop()` },
        { title: "控件与布局", body: "Label 显示文字，Entry 接收单行输入，Button 触发动作，Text 接收多行文本。pack 简单可靠，grid 适合表格布局；同一父容器中不要混用两种布局。", code: `entry = tk.Entry(root)\nentry.pack(pady=12)\nlabel = tk.Label(root, text="等待输入")\nlabel.pack()` },
        { title: "回调：把按钮和逻辑接起来", body: "command 需要传入函数对象，因此写 `command=check`，而不是 `command=check()`。Entry 用 get() 读取，Label 用 config(text=...) 更新。", code: `def check():\n    value = float(entry.get())\n    result.config(text=f"结果：{value:.1f}")\n\nbutton = tk.Button(root, text="计算", command=check)` },
      ],
      rules: [["根窗体", "root = tk.Tk()"], ["尺寸", "geometry(\"500x500\")"], ["单行输入", "Entry.get()"], ["更新文字", "Label.config(text=...)"], ["事件循环", "root.mainloop()"]],
      memory: "窗口先建好，控件再摆好；函数不加括号传给 command，最后一定 mainloop。",
      checks: [
        ["`command=check` 和 `command=check()` 有什么区别？", "前者把函数交给按钮，点击时才执行；后者在创建按钮时立刻执行，通常是错误的。"],
        ["如何读取 Entry 中的数字？", "先 `entry.get()` 得到字符串，再用 `float()` 或 `int()` 转换。"],
      ],
    },
    ai: {
      time: "25 min",
      level: "概念阅读",
      goals: ["区分 AI、机器学习与深度学习", "理解训练集和测试集", "会写清晰的 Prompt"],
      cards: [
        { title: "AI、机器学习、深度学习", body: "人工智能是目标与领域；机器学习是让模型从数据中学习规律的方法；深度学习是使用多层神经网络的机器学习分支。三者是包含关系，不是三个互斥名词。", code: `AI\n└── Machine Learning\n    └── Deep Learning` },
        { title: "任务类型：分类、回归、聚类", body: "分类输出离散类别（是否合格），回归输出连续数值（房价），聚类在没有标签时把相似样本分组。监督学习通常使用带标签数据，无监督学习不依赖人工标签。", code: `分类：垃圾邮件 / 正常邮件\n回归：预测明日温度\n聚类：把用户分成若干群` },
        { title: "数据集与 Prompt", body: "训练集用于学习参数，测试集用于评估泛化能力。Prompt 要写清角色、任务、输入、输出格式和限制条件，越具体越容易得到稳定结果。", code: `角色：Python 助教\n任务：解释 for 循环\n格式：先给直觉，再给代码，再给 1 道练习\n限制：使用中文，面向初学者` },
      ],
      rules: [["训练集", "学习模型参数"], ["测试集", "评估泛化能力"], ["分类", "输出类别"], ["回归", "输出数值"], ["聚类", "无标签分组"]],
      memory: "AI 是目标，ML 是方法，DL 是分支；训练用 train，评价看 test；Prompt 写清楚才好用。",
      checks: [
        ["测试集为什么不能反复拿来训练？", "否则模型会记住测试数据，评估结果失去“面对未知数据”的意义。"],
        ["预测房价属于分类还是回归？", "回归，因为输出是连续数值。"],
      ],
    },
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
    const percent = Math.round((done / total) * 100);
    progressBar.style.width = `${percent}%`;
    if (topProgressBar) topProgressBar.style.width = `${percent}%`;
    if (topProgressLabel) topProgressLabel.textContent = `总进度 ${percent}%`;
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
      .map(
        ([key, section], index) => `
        <button class="module-card" data-section="${key}">
          <span class="module-card-number">${String(index + 1).padStart(2, "0")}</span>
          <span class="module-card-icon">${icon(["code", "book", "arrow", "spark", "file", "quiz"][index])}</span>
          <span class="module-card-title">${section.title}</span>
          <span class="module-card-copy">${section.summary}</span>
          <span class="module-card-link">开始本章 ${icon("arrow")}</span>
        </button>`,
      )
      .join("");

    main.innerHTML = `
      <section class="hero-section">
        <div class="hero-copy">
          <div class="eyebrow"><span class="eyebrow-dot"></span>${data.meta.semester} · DHU PYTHON LEARN</div>
          <h1>从零开始，<em>系统学会</em><br />Python 语言。</h1>
          <p class="hero-lead">这不是一张考点清单，而是一套可以替代讲义的学习路径：每章都有目标、概念、示例、易错点和自测题，学完就能写出来。</p>
          <div class="hero-actions">
            <button class="primary-button" data-section="io">从第 1 章开始 <span>${icon("arrow")}</span></button>
            <button class="text-button" data-section="exam">先看考试蓝图 <span>${icon("arrow")}</span></button>
          </div>
          <div class="hero-note"><span>${icon("spark")}</span> 读一节 · 敲一段 · 做一题 · 立刻巩固</div>
        </div>
        <div class="hero-terminal">
          <div class="terminal-top"><span class="terminal-dots"><i></i><i></i><i></i></span><span>review_map.py</span><span class="terminal-status">● READY</span></div>
          <div class="terminal-body">
            <div class="terminal-line"><span class="line-no">01</span><span class="syntax-key">def</span> <span class="syntax-name">review</span><span class="syntax-punc">(</span><span class="syntax-name">today</span><span class="syntax-punc">):</span></div>
            <div class="terminal-line"><span class="line-no">02</span>&nbsp;&nbsp;&nbsp;&nbsp;<span class="syntax-key">for</span> <span class="syntax-name">topic</span> <span class="syntax-key">in</span> <span class="syntax-name">roadmap</span><span class="syntax-punc">:</span></div>
            <div class="terminal-line"><span class="line-no">03</span>&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;<span class="syntax-name">practice</span><span class="syntax-punc">(</span><span class="syntax-name">topic</span><span class="syntax-punc">)</span></div>
            <div class="terminal-line"><span class="line-no">04</span>&nbsp;&nbsp;&nbsp;&nbsp;<span class="syntax-key">return</span> <span class="syntax-string">"ready_for_exam"</span></div>
            <div class="terminal-output"><span>→</span> 7 chapters loaded <span>·</span> ${data.quizzes.length} challenges waiting</div>
          </div>
        </div>
      </section>

      <section class="stat-strip">
        <div class="stat-item"><span class="stat-number">70<span>%</span></span><span class="stat-label">考试成绩占比</span></div>
        <div class="stat-divider"></div>
        <div class="stat-item"><span class="stat-number">07</span><span class="stat-label">系统学习章节</span></div>
        <div class="stat-divider"></div>
        <div class="stat-item"><span class="stat-number">${String(data.quizzes.length).padStart(2, "0")}</span><span class="stat-label">即时反馈练习</span></div>
        <div class="stat-divider"></div>
        <div class="stat-item"><span class="stat-number">02</span><span class="stat-label">编程题模板</span></div>
        <button class="stat-cta" data-section="exam">查看题型分布 ${icon("arrow")}</button>
      </section>

      <section class="section-block">
        <div class="section-heading">
          <div><div class="eyebrow muted">01 / LEARNING PATH</div><h2>按章节学习，每一步都能落地。</h2></div>
          <p>建议按照顺序学习：先建立语法直觉，再进入文件与 GUI 两个重点应用，最后用综合练习检查薄弱点。</p>
        </div>
        <div class="module-grid">${moduleCards}</div>
      </section>

      <section class="bottom-grid">
        <div class="feature-card feature-card-green">
          <div class="feature-card-icon">${icon("quiz")}</div>
          <div><div class="eyebrow">HOW TO LEARN</div><h3>每章都按四步走</h3><p>先看学习目标，再读知识卡；复制示例运行，最后打开章末自测。不要只背代码。</p><button class="small-button" data-section="io">查看第一章 ${icon("arrow")}</button></div>
        </div>
        <div class="feature-card feature-card-amber">
          <div class="feature-card-icon">${icon("clock")}</div>
          <div><div class="eyebrow">EXAM FOCUS</div><h3>文件 + GUI 是编程主线</h3><p>讲义明确强调的两类编程题已经拆成“骨架、得分点、常见错误”，考前可直接回看。</p><button class="small-button" data-section="files">打开重点章节 ${icon("arrow")}</button></div>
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
    const lesson = deepContent[sectionKey] || deepContent.io;
    const keyPoints = section.keyPoints.map(([title, copy], i) => `<div class="key-point"><span>0${i + 1}</span><div><h3>${title}</h3><p>${copy}</p></div></div>`).join("");
    const pitfalls = section.pitfalls.map((item) => `<li><span>!</span>${item}</li>`).join("");
    const cards = lesson.cards.map((card, index) => `
      <article class="lesson-card">
        <div class="lesson-card-number">0${index + 1}</div>
        <div class="lesson-card-body">
          <h3>${card.title}</h3>
          <p>${card.body}</p>
          ${card.code ? codeBlock(card.code, "EXAMPLE") : ""}
        </div>
      </article>`).join("");
    const rules = lesson.rules.map(([term, meaning]) => `<div class="rule-row"><strong>${term}</strong><span>${meaning}</span></div>`).join("");
    const checks = lesson.checks.map(([question, answer]) => `<details class="check-detail"><summary>${question}</summary><p>${answer}</p></details>`).join("");
    const related = data.quizzes.filter((quiz) => {
      const text = `${quiz.category} ${quiz.prompt}`;
      const needles = sectionKey === "io" ? ["输入", "输出", "变量"] :
        sectionKey === "types" ? ["字符串", "集合", "列表", "字典"] :
        sectionKey === "control" ? ["循环", "range", "控制"] :
        sectionKey === "functions" ? ["函数"] :
        sectionKey === "files" ? ["文件"] :
        sectionKey === "gui" ? ["GUI"] : ["AI", "机器学习"];
      return needles.some((needle) => text.includes(needle));
    }).slice(0, 3);
    const relatedHtml = related.length ? `<div class="related-questions"><div class="card-heading"><span class="card-kicker">CHAPTER PRACTICE</span><h2>本章对应练习</h2></div>${related.map((quiz) => `<div class="related-question"><span>${quiz.type === "choice" ? "选择" : quiz.type === "fill" ? "填空" : "编程"}</span><p>${quiz.prompt}</p></div>`).join("")}<button class="small-button" data-section="quiz">去练习区完成题目 ${icon("arrow")}</button></div>` : "";
    main.innerHTML = `
      <section class="page-intro module-intro">
        <div class="eyebrow"><span class="eyebrow-dot"></span>${section.eyebrow}</div>
        <h1>${section.title}</h1>
        <p>${section.summary}</p>
        <div class="tag-row">${section.tags.map((tag) => `<span>${tag}</span>`).join("")}</div>
      </section>
      <section class="chapter-meta">
        <div><span class="meta-label">学习目标</span><strong>${lesson.goals.length} 个</strong></div>
        <div><span class="meta-label">建议用时</span><strong>${lesson.time}</strong></div>
        <div><span class="meta-label">难度</span><strong>${lesson.level}</strong></div>
        <div><span class="meta-label">学习方式</span><strong>阅读 + 运行 + 自测</strong></div>
      </section>
      <section class="goal-strip">
        <div class="card-heading"><span class="card-kicker">YOU WILL LEARN</span><h2>学完这一章，你应该能：</h2></div>
        <div class="goal-list">${lesson.goals.map((goal, i) => `<div><span>✓</span><p>${goal}</p></div>`).join("")}</div>
      </section>
      <section class="module-layout">
        <div class="module-main">
          <div class="content-card lesson-content"><div class="card-heading"><span class="card-kicker">LESSON NOTES</span><h2>核心概念，逐个吃透</h2></div><div class="lesson-grid">${cards}</div></div>
          <div class="content-card"><div class="card-heading"><span class="card-kicker">EXAM CHECKLIST</span><h2>这三件事必须会</h2></div><div class="key-points">${keyPoints}</div></div>
          <div class="content-card"><div class="card-heading"><span class="card-kicker">SYNTAX TABLE</span><h2>一眼速查</h2></div><div class="rule-table">${rules}</div></div>
          <div class="content-card"><div class="card-heading"><span class="card-kicker">CODE TEMPLATE</span><h2>把模板敲一遍</h2><p class="card-subtitle">不要只看，建议复制到本地 Python 运行一次。</p></div>${codeBlock(section.syntax)}</div>
          <div class="content-card memory-card"><div class="card-heading"><span class="card-kicker">ONE-LINE MEMORY</span><h2>考前 10 秒回忆</h2></div><p>${lesson.memory}</p></div>
          <div class="content-card"><div class="card-heading"><span class="card-kicker">CHECK YOURSELF</span><h2>章末自测</h2></div><div class="check-details">${checks}</div></div>
        </div>
        <aside class="module-side">
          <div class="pitfall-card"><div class="card-heading"><span class="card-kicker amber-kicker">WATCH OUT</span><h2>高频易错点</h2></div><ul>${pitfalls}</ul></div>
          ${relatedHtml}
          <div class="aside-cta"><span class="aside-cta-icon">${icon("quiz")}</span><div><strong>用一道题检查自己</strong><p>进入综合练习，获取即时解析。</p></div><button data-section="quiz" aria-label="进入综合练习">${icon("arrow")}</button></div>
        </aside>
      </section>
      <div class="chapter-nav">
        <button class="chapter-nav-button" data-section="overview">← 返回课程首页</button>
        <button class="chapter-nav-button chapter-nav-next" data-section="${sectionKey === "ai" ? "quiz" : Object.keys(data.sections)[Math.min(Object.keys(data.sections).indexOf(sectionKey) + 1, Object.keys(data.sections).length - 1)]}">${sectionKey === "ai" ? "进入综合练习" : "下一章 →"}</button>
      </div>`;
  }

  function renderQuiz() {
    const completed = state.completed;
    const filter = state.filter || "全部";
    const categories = ["全部", ...new Set(data.quizzes.map((quiz) => quiz.type === "coding" ? "编程题" : quiz.type === "fill" ? "填空题" : "选择题"))];
    const visible = data.quizzes.filter((quiz) => filter === "全部" || (filter === "编程题" && quiz.type === "coding") || (filter === "填空题" && quiz.type === "fill") || (filter === "选择题" && quiz.type === "choice"));
    main.innerHTML = `
      <section class="page-intro quiz-intro">
        <div class="eyebrow"><span class="eyebrow-dot"></span>09 / PRACTICE LAB</div>
        <div class="quiz-title-row"><div><h1>章节练习，做完就知道。</h1><p>选择题与填空题会即时判定；编程题提供参考实现、拆解步骤和得分点，适合反复练习。</p></div><div class="quiz-score"><strong>${completed.size}<span>/ ${data.quizzes.length}</span></strong><small>已完成</small></div></div>
        <div class="filter-row">${categories.map((item) => `<button class="filter-button ${filter === item ? "active" : ""}" data-filter="${item}">${item}</button>`).join("")}</div>
      </section>
      <div class="practice-tip"><strong>建议顺序</strong><span>先完成选择 / 填空，再打开编程题参考答案；错题会保留在本机进度中，回到章节重新阅读后再做一次。</span></div>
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
