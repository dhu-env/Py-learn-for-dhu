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

  /*
   * 教材化的子主题。每个主题都可以独立阅读，既补足讲义中的解释，
   * 也让侧边栏可以直接跳到具体知识点。代码示例仍由 codeBlock 统一渲染。
   */
  const detailedTopics = {
    io: [
      { title: "程序的输入—处理—输出模型", body: "几乎所有初学者程序都可以拆成三个动作：从键盘或文件取得数据，对数据进行计算或判断，再把结果显示出来。先写清楚这三个阶段，可以避免把输入、计算和输出揉成一团，排错时也更容易定位问题。", points: ["输入阶段通常得到字符串，处理阶段才决定是否转换为数字。", "输出阶段只负责展示结果，不会自动改变变量本身的类型。"], code: `name = input("姓名：")\nscore = float(input("分数："))\npassed = score >= 60\nprint(name, "是否通过：", passed)` },
      { title: "input()、eval() 与显式类型转换", body: "input() 返回的永远是 str，即使用户输入的是 18。eval() 会把字符串当作 Python 表达式求值，适合课堂中输入简单数字表达式；在真实项目里，更推荐 int() 或 float()，因为转换范围更清楚、风险也更小。", points: ["整数用 int(text)，小数用 float(text)。", "转换前应确认输入格式，否则可能产生 ValueError。"], code: `raw = input("请输入两个整数：")\na, b = map(int, raw.split())\nprint(a + b)` },
      { title: "变量、标识符与动态类型", body: "变量名是指向对象的名字，不是一个固定类型的盒子。Python 在运行时根据绑定的对象决定类型，因此同一个名字可以先绑定整数、再绑定字符串，但为了可读性不建议频繁改变类型。", points: ["标识符只能由字母、数字和下划线组成，且不能以数字开头。", "变量名区分大小写，class、for 等关键字不能拿来命名。"], code: `temperature = 36.5\ntemperature = "36.5℃"\nprint(type(temperature))` },
      { title: "赋值、运算符与执行顺序", body: "赋值语句会先计算等号右边的表达式，再把结果绑定给左边的名字。`=` 是赋值，`==` 才是比较；复合赋值如 `+=` 等价于“用旧值计算后再绑定”。", points: ["乘除法优先于加减法，复杂表达式可以用括号明确意图。", "赋值是从右到左完成的，多变量赋值可以同时交换两个值。"], code: `a, b = 3, 5\na, b = b, a\ncount = 2\ncount += 3\nprint(a, b, count)` },
      { title: "print() 与格式化输出", body: "print() 可以一次输出多个对象，默认用空格分隔并在末尾换行。需要把数值嵌入说明文字时，f-string 最直观；格式说明符可以控制小数位数、对齐方式和百分号显示。", points: ["sep 控制对象之间的分隔符，end 控制结尾字符。", "f'{score:.2f}' 表示保留两位小数。"], code: `name = "小林"\nscore = 92.456\nprint(f"{name} 的成绩是 {score:.2f} 分")\nprint("A", "B", sep=" | ", end="\\n")` },
      { title: "本章综合：先设计再编码", body: "遇到输入输出题时，可以先在草稿上写出“输入变量—转换类型—计算表达式—输出格式”四行，再把它们翻译成 Python。这样即使题目换了背景，解题步骤仍然稳定。", points: ["先确认每个输入的类型，再决定使用 int、float 还是字符串处理。", "最后检查输出中的单位、换行和小数位数是否符合题目要求。"], code: `length = float(input("长："))\nwidth = float(input("宽："))\narea = length * width\nprint(f"面积：{area:.2f}")` },
    ],
    types: [
      { title: "数字与布尔类型", body: "int 表示整数，float 表示带小数的数，bool 只有 True 和 False 两个值。比较运算的结果是布尔值，而布尔值又可以参与条件判断和简单的数值运算。", points: ["`5 / 2` 得到浮点数，`5 // 2` 得到整除结果。", "0、空字符串、空容器通常会被当作 False，其他多数对象会被当作 True。"], code: `a = 5\nprint(a / 2, a // 2, a % 2)\nprint(bool("Python"), bool(""))` },
      { title: "字符串：索引、切片与不可变性", body: "字符串是有顺序的字符序列，索引从 0 开始，负索引从末尾开始。切片遵循左闭右开规则；字符串本身不可直接修改，replace 等方法会返回一个新字符串。", points: ["`text[start:stop:step]` 中 stop 不会被取到。", "常用方法包括 strip、split、join、replace、find、lower 和 upper。"], code: `text = "Python"\nprint(text[0], text[-1], text[1:4])\nprint("-".join(["2026", "秋", "季"]))` },
      { title: "列表：可变的有序容器", body: "列表适合保存一组需要增删改的数据。append 一次添加一个元素，extend 会逐项加入可迭代对象；sort 原地排序，sorted 则返回一个新列表。", points: ["下标访问和切片都可以读取列表元素。", "删除元素时要区分 remove(值)、pop(下标) 和 del 切片。"], code: `scores = [78, 92, 65]\nscores.append(88)\nscores.sort(reverse=True)\nprint(scores)\nprint(scores.pop())` },
      { title: "元组：稳定的序列记录", body: "元组使用圆括号或逗号创建，创建后不能增删其中的元素。它适合表示不会改变的成组数据，也常用于函数返回多个结果和多变量解包。", points: ["单元素元组必须写成 `(value,)`，逗号才是关键。", "元组不可变，但其中若包含列表，列表对象自身仍可能改变。"], code: `point = (120, 80)\nx, y = point\nprint(x, y)\nrecord = ("Python", 3, ["str", "list"])\nrecord[2].append("dict")` },
      { title: "集合：去重与集合运算", body: "集合没有重复元素，也不保证元素顺序。它最适合做成员判断、去重以及交集、并集、差集运算；创建空集合必须使用 set()，因为 {} 表示空字典。", points: ["in 判断集合成员通常比在长列表中查找更直接。", "集合元素必须是可哈希对象，因此列表不能直接放入集合。"], code: `tags = set(["py", "ai", "py"])\nprint(tags)\nprint({"py", "web"} & {"py", "data"})` },
      { title: "字典：用键找到值", body: "字典保存 key-value 映射，键必须唯一且可哈希。方括号访问不存在的键会抛出 KeyError；get(key, default) 能安全地提供默认值，items() 适合同时遍历键和值。", points: ["keys、values、items 分别取得键、值和键值对视图。", "更新已有键会覆盖旧值，使用 setdefault 可以在键缺失时设置默认值。"], code: `scores = {"小林": 92, "小周": 88}\nscores["小林"] += 3\nfor name, score in scores.items():\n    print(name, score)` },
      { title: "可变性与容器选择", body: "字符串和元组不可变，列表、集合和字典可变。选择容器时先问自己：是否需要顺序、是否允许重复、是否需要通过键查找、数据是否会在运行中更新。", points: ["有顺序且会修改：列表；有顺序且不修改：元组。", "只关心去重和成员关系：集合；需要字段映射：字典。"], code: `students = ["小林", "小周", "小林"]\nunique_students = set(students)\nprint(unique_students)` },
    ],
    control: [
      { title: "条件表达式与布尔逻辑", body: "条件语句最终都要得到 True 或 False。比较运算符产生布尔结果，and、or、not 可以把多个条件组合起来；短路求值意味着 Python 可能不会计算右侧表达式。", points: ["and 要求两边都为真，or 只需要一边为真。", "复杂条件用括号分组，避免依赖记忆中的优先级。"], code: `score = 86\nhas_ticket = True\nif score >= 60 and has_ticket:\n    print("可以入场")` },
      { title: "if / elif / else 分支", body: "Python 按从上到下的顺序检查分支，遇到第一个成立的条件就执行对应代码块，其他分支会被跳过。缩进决定语句属于哪个分支，是语法的一部分。", points: ["分支条件后必须有冒号，代码块统一使用 4 个空格缩进。", "范围判断应从更严格的条件写起，避免前面的条件提前截断后续分支。"], code: `score = 86\nif score >= 90:\n    level = "A"\nelif score >= 60:\n    level = "B"\nelse:\n    level = "C"\nprint(level)` },
      { title: "for 与 range()", body: "for 适合遍历字符串、列表、字典或其他可迭代对象。range(start, stop, step) 生成规律的整数序列，stop 永远不包含，因此循环次数通常要通过边界仔细计算。", points: ["range(n) 从 0 到 n-1；倒序时使用负步长。", "遍历字典时，items() 可以同时得到键和值。"], code: `total = 0\nfor number in range(1, 6):\n    total += number\nprint(total)` },
      { title: "while 与循环终止", body: "while 在每轮开始前检查条件，适合“直到某件事发生”而不确定次数的任务。循环体必须改变与条件相关的变量，否则会产生无法结束的死循环。", points: ["先设置初始值，再在循环体中更新，最后检查退出条件。", "可以用 while True 配合 break 构造菜单式循环。"], code: `guess = 0\nwhile guess != 7:\n    guess = int(input("猜数字："))\nprint("答对了")` },
      { title: "break、continue 与嵌套循环", body: "break 直接结束当前所在的循环，continue 只跳过本轮剩余语句；在嵌套循环中，它们只影响最内层循环。阅读程序填空时要特别留意 break 前后的累加和输出。", points: ["continue 后本轮循环体剩余代码不会执行。", "嵌套循环的总次数要分别计算外层和内层的迭代次数。"], code: `for n in range(1, 6):\n    if n == 3:\n        continue\n    print(n, end=" ")` },
      { title: "循环中的累加、计数与筛选", body: "很多综合题都可以归纳为三个变量：total 保存总和，count 保存数量，result 保存符合条件的元素。先初始化，再遍历，满足条件时更新，是最稳定的模板。", points: ["累加器初值通常为 0，计数器初值通常为 0，列表初值通常为 []。", "循环结束后再统一输出结果，避免在循环内重复打印不完整数据。"], code: `total = 0\npassed = []\nfor score in [58, 76, 91, 49]:\n    if score >= 60:\n        passed.append(score)\n        total += score\nprint(len(passed), total)` },
    ],
    functions: [
      { title: "为什么要使用函数", body: "函数把一段可复用逻辑封装成有名字的工具，使主程序更短、更易测试。定义函数不会立即执行函数体，只有写出调用表达式时，Python 才会真正运行其中的语句。", points: ["函数名应体现动作或结果，如 calculate_total、is_pass。", "一个函数最好完成一个清晰任务，避免把输入、计算、界面和文件操作全部塞在一起。"], code: `def greet(name):\n    print(f"你好，{name}！")\n\ngreet("小林")` },
      { title: "参数：让函数处理不同数据", body: "形参是定义时的占位名称，实参是调用时传入的具体值。位置参数按顺序匹配，关键字参数按名字匹配；默认参数让调用者可以省略某些常用配置。", points: ["位置参数必须放在对应位置，关键字参数可以调整书写顺序。", "带默认值的参数通常放在没有默认值的参数之后。"], code: `def power(base, exponent=2):\n    return base ** exponent\nprint(power(3))\nprint(power(base=2, exponent=3))` },
      { title: "return 与 None", body: "return 会把结果交还给调用者并立即结束函数。print 只是把内容显示到屏幕上，返回值仍然是 None；如果函数没有显式 return，调用结果同样是 None。", points: ["需要继续计算、比较或写入文件时，应该使用 return。", "一个函数可以根据不同分支返回不同结果，但返回类型最好保持一致。"], code: `def average(a, b):\n    return (a + b) / 2\nresult = average(80, 90)\nprint(result)` },
      { title: "作用域与变量生命周期", body: "函数内部创建的变量默认属于局部作用域，函数调用结束后就不能在函数外直接使用。函数外的变量是全局变量，虽然可以读取，但不建议大量依赖 global 修改它。", points: ["局部变量优先于同名全局变量。", "通过参数传入数据、通过 return 返回结果，比修改全局变量更容易维护。"], code: `total = 10\ndef add(value):\n    total = value + 1\n    return total\nprint(add(4), total)` },
      { title: "模块与代码复用", body: "把相关函数放入独立的 .py 文件，就可以在其他程序中 import 使用。模块化能减少复制粘贴，也便于分别测试；导入模块时，模块顶层代码会被执行。", points: ["import module 后通过 module.name 访问成员。", "from module import name 可以直接导入指定成员，但要注意命名冲突。"], code: `# tools.py\ndef is_pass(score):\n    return score >= 60\n\n# main.py\nfrom tools import is_pass\nprint(is_pass(75))` },
      { title: "从问题到函数的拆分方法", body: "面对综合题，可以先圈出重复动作，再为每个动作设计输入和输出。例如文件题可拆成 read_scores、filter_passed、write_result 三个函数，主程序只负责按顺序调用。", points: ["先写函数签名，再补函数体，最后用一组小数据测试。", "函数的输入输出越明确，越容易定位错误和复用。"], code: `def is_valid_score(score):\n    return 0 <= score <= 100\n\nfor value in [80, 120, -1]:\n    print(value, is_valid_score(value))` },
    ],
    files: [
      { title: "文件路径、编码与打开", body: "open() 接收路径、模式和编码，返回一个文件对象。Windows 路径中的反斜杠可能被当作转义符，题目中可使用原始字符串、正斜杠或 pathlib；中文文本通常明确指定 encoding='utf-8'。", points: ["r 表示读取，w 表示覆盖写，a 表示追加写。", "打开文件失败时要检查路径、文件名、权限和编码。"], code: `with open("scores.txt", "r", encoding="utf-8") as f:\n    text = f.read()\nprint(text)` },
      { title: "整段读取、按行读取与迭代", body: "read() 把整个文件读成一个字符串，适合小文件；readline() 一次读一行；readlines() 返回行列表。直接 `for line in f` 会逐行读取，通常更节省内存。", points: ["文件指针会随着读取向后移动，重复 read() 可能读到空字符串。", "处理每一行前常用 strip() 去掉换行和两端空白。"], code: `with open("data.txt", encoding="utf-8") as f:\n    for line in f:\n        clean = line.strip()\n        if clean:\n            print(clean)` },
      { title: "字符串清洗与 CSV 拆分", body: "文本文件中的一行通常同时包含字段、逗号和换行。先 strip() 再 split(',')，可以把一行拆成字段；如果字段本身可能含逗号，应使用 csv 模块而不是简单 split。", points: ["拆分后得到的字段仍然是字符串，需要按需要转换成 int 或 float。", "先判断字段数量，再解包到多个变量，可减少 ValueError。"], code: `line = "小林,92\\n"\nname, score = line.strip().split(",")\nprint(name, int(score))` },
      { title: "写入、换行与覆盖风险", body: "write() 只写入传入的字符串，不会自动添加换行。w 模式会清空原内容后重新写入，a 模式在文件末尾追加；考试中应根据题目要求选择模式，避免误删原始数据。", points: ["写入多行时可显式拼接 '\\n'。", "写入列表时可以循环写入，也可以先 join 成一个字符串。"], code: `names = ["小林", "小周"]\nwith open("absent.txt", "w", encoding="utf-8") as out:\n    for name in names:\n        out.write(name + "\\n")` },
      { title: "with 语句与异常处理", body: "with open(...) as f 会在代码块结束后自动关闭文件，即使代码块中途出现异常也能完成清理。遇到不确定的外部输入时，可以用 try/except 捕获常见错误，再给用户明确提示。", points: ["不要把所有异常都静默忽略，至少要输出可理解的错误信息。", "文件题优先写出 with 骨架，再补充读取、判断和写入逻辑。"], code: `try:\n    value = int(input("整数："))\nexcept ValueError:\n    print("请输入合法整数")` },
      { title: "文件编程题六步法", body: "文件题可以固定为“打开 → 读取 → 清洗 → 判断 → 写入 → 统计输出”。先写最小可运行骨架，再逐步加入条件，不要一开始就把所有逻辑写成一行。", points: ["用列表保存筛选结果，最后用 len() 统计数量。", "处理完成后检查输出文件是否覆盖、是否换行、是否使用正确编码。"], code: `selected = []\nwith open("attendance.csv", encoding="utf-8") as f:\n    for line in f:\n        name, status = line.strip().split(",")\n        if status == "缺勤":\n            selected.append(name)\nprint(len(selected))` },
    ],
    gui: [
      { title: "Tkinter 的事件驱动思想", body: "普通脚本从第一行执行到最后一行，而 GUI 程序创建窗口后会进入事件循环，等待鼠标点击、键盘输入等事件。按钮被点击时，Tkinter 才调用提前绑定的回调函数。", points: ["mainloop() 之前完成窗口和控件创建。", "事件函数应短小清楚，只负责读取控件、处理数据和更新结果。"], code: `import tkinter as tk\nroot = tk.Tk()\nroot.title("第一个窗口")\nroot.geometry("500x500")\nroot.mainloop()` },
      { title: "根窗体与常用控件", body: "Tk() 创建根窗体，title 设置标题，geometry 设置初始大小。Label 用于显示文字，Entry 接收单行输入，Button 触发动作，Text 接收多行文本；控件必须指定父容器。", points: ["geometry 使用小写字母 x，例如 500x500。", "控件创建后还要调用 pack 或 grid，才能真正出现在窗口中。"], code: `entry = tk.Entry(root)\nentry.pack(pady=12)\nlabel = tk.Label(root, text="等待输入")\nlabel.pack()` },
      { title: "pack 与 grid 布局", body: "pack 按上下左右方向快速排列控件，适合简单纵向界面；grid 使用行列定位，适合表单和标签—输入框对齐。一个父容器内不要混用 pack 和 grid。", points: ["padx、pady 可以增加外边距，fill 和 expand 可以控制伸展。", "grid(row=..., column=...) 的行列编号从 0 开始。"], code: `tk.Label(root, text="姓名").grid(row=0, column=0, padx=8, pady=8)\ntk.Entry(root).grid(row=0, column=1, padx=8, pady=8)` },
      { title: "回调函数、get() 与 config()", body: "Button 的 command 参数需要一个函数对象，因此写 `command=check`，而不是 `command=check()`。Entry.get() 读取字符串，Label.config(text=...) 修改显示内容；读取后通常还要做数值转换。", points: ["按钮创建时不应提前执行回调。", "输入为空或格式错误时，用 try/except 给出提示而不是让程序崩溃。"], code: `def check():\n    value = float(entry.get())\n    result.config(text=f"结果：{value:.1f}")\n\nbutton = tk.Button(root, text="计算", command=check)` },
      { title: "GUI 题的完整组织顺序", body: "考试中的窗口题可以按固定顺序组织：导入模块、定义回调、创建根窗体、创建输入控件、创建输出控件、创建按钮并绑定回调、布局控件、启动 mainloop。", points: ["先让窗口能够打开，再添加业务判断。", "回调函数中只通过控件对象读取和更新界面，避免变量名混乱。"], code: `import tkinter as tk\n\ndef show():\n    result.config(text=entry.get())\n\nroot = tk.Tk()\nentry = tk.Entry(root); entry.pack()\nresult = tk.Label(root, text=""); result.pack()\ntk.Button(root, text="显示", command=show).pack()\nroot.mainloop()` },
      { title: "从模板扩展为可用小程序", body: "完成基础模板后，可以加入输入校验、清空按钮、单位说明和默认提示。扩展时每次只增加一个功能，并立即运行测试，能避免多个错误同时出现。", points: ["数值输入统一使用 float 或 int 转换。", "提示信息应写入 Label，而不是只 print 到控制台。"], code: `def clear():\n    entry.delete(0, tk.END)\n    result.config(text="等待输入")` },
    ],
    ai: [
      { title: "AI、机器学习与深度学习", body: "人工智能是让机器表现出感知、推理、学习等智能行为的目标领域；机器学习是从数据中学习规律的方法；深度学习是使用多层神经网络的机器学习分支。三者是包含关系，不是互斥选项。", points: ["AI 是更大的概念，机器学习属于 AI，深度学习属于机器学习。", "选择题中看到“从数据中自动学习规律”，通常指机器学习。"], code: `AI\n└── Machine Learning\n    └── Deep Learning` },
      { title: "监督学习与无监督学习", body: "监督学习使用带有目标标签的数据，例如根据历史成绩判断是否及格；无监督学习没有人工标签，目标是发现数据内部结构，例如把相似用户聚成几组。", points: ["分类和回归通常属于监督学习。", "聚类是典型的无监督学习任务。"], code: `监督学习：输入 + 标签 → 学习预测\n无监督学习：只有输入 → 发现结构` },
      { title: "分类、回归与聚类", body: "分类的输出是离散类别，如垃圾邮件或正常邮件；回归的输出是连续数值，如房价或温度；聚类根据相似度自动形成若干组，不要求事先知道类别名称。", points: ["判断任务类型时先看输出是类别、数值还是分组。", "“预测明天温度”是回归，“判断是否合格”是分类。"], code: `分类：垃圾邮件 / 正常邮件\n回归：预测明日温度\n聚类：把用户分成若干群` },
      { title: "训练集、测试集与泛化", body: "训练集用于学习模型参数，测试集用于模拟模型面对未知数据时的表现。若反复用测试集调参，测试集信息就会泄漏，评估结果会过于乐观，不能真实反映泛化能力。", points: ["训练集负责学习，测试集负责最后评价。", "模型在训练集表现很好并不代表一定能处理新数据。"], code: `数据 → 划分训练集 / 测试集\n训练集：fit\n测试集：evaluate` },
      { title: "机器学习的一般流程", body: "一个完整流程通常包括收集数据、清洗数据、选择或提取特征、划分数据集、训练模型、评估效果和改进方案。流程题要记住“先处理数据，再训练，再评价”。", points: ["数据质量和特征选择会直接影响模型效果。", "评估指标应与任务类型匹配，不能只看训练准确率。"], code: `导入数据\n→ 清洗与预处理\n→ 特征提取\n→ 模型训练\n→ 测试评估` },
      { title: "写出清晰的 Prompt", body: "高质量 Prompt 不只是提出一个模糊问题，还应说明角色、任务、已有材料、输出格式、受众和限制条件。条件越明确，回答越稳定，也越容易检查。", points: ["角色决定回答视角，格式决定输出结构，限制决定边界。", "复杂任务可以要求先给步骤，再给示例，最后给练习。"], code: `角色：Python 助教\n任务：解释 for 循环\n格式：先讲直觉，再给代码，再出 1 道练习\n限制：中文，面向初学者` },
    ],
  };

  Object.entries(detailedTopics).forEach(([key, topics]) => {
    deepContent[key].topics = topics;
  });

  const chapterExercises = {
    io: [
      { id: "ch-io-choice", type: "choice", title: "概念辨析", prompt: "执行 `raw = input()` 后，raw 的类型是什么？", options: ["int", "str", "float", "bool"], answer: 1, explanation: "input() 只读取一行文本，返回值始终是 str；需要计算时再显式转换。" },
      { id: "ch-io-fill", type: "fill", title: "程序填空", prompt: "把输入的整数文本转换为整数：", code: `age = ______(input("年龄："))`, answers: ["int"], answerDisplay: "int", explanation: "int() 将由数字组成的字符串转换为整数；若可能有小数则使用 float()。" },
      { id: "ch-io-output", type: "output", title: "预测输出", prompt: "输入单价 12.5、数量 3 后，程序会打印什么？", code: `price = float(input("单价："))\ncount = int(input("数量："))\nprint(f"应付：{price * count:.2f}")`, stdin: "12.5\n3", expected: "应付：37.50", explanation: "12.5 × 3 = 37.5，格式说明符 .2f 会补足两位小数。" },
      { id: "ch-io-code", type: "coding", title: "编写程序", prompt: "读取矩形的长和宽，计算面积并保留两位小数输出。先运行样例，再尝试修改输入。", code: `length = float(input("长："))\nwidth = float(input("宽："))\n# 在这里计算并输出面积`, stdin: "5\n2.4", reference: `length = float(input("长："))\nwidth = float(input("宽："))\narea = length * width\nprint(f"面积：{area:.2f}")`, explanation: "输入的文本要先转成数值；计算与输出分开写，格式化输出可稳定控制小数位。" },
    ],
    types: [
      { id: "ch-types-choice", type: "choice", title: "概念辨析", prompt: "创建一个空集合，正确写法是？", options: ["{}", "[]", "set()", "()"], answer: 2, explanation: "{} 表示空字典；空集合必须写 set()。" },
      { id: "ch-types-fill", type: "fill", title: "程序填空", prompt: "把 4、5 两个元素逐项加入列表 values：", code: `values = [1, 2, 3]\nvalues.____([4, 5])`, answers: ["extend"], answerDisplay: "extend", explanation: "extend 会遍历参数并逐项追加；append([4, 5]) 会把整个列表作为一个嵌套元素追加。" },
      { id: "ch-types-output", type: "output", title: "预测输出", prompt: "列表经过 append、排序后会打印什么？", code: `items = [3, 1, 2]\nitems.append(4)\nitems.sort()\nprint(items)\nprint(items[1:3])`, expected: "[1, 2, 3, 4]\n[2, 3]", explanation: "sort() 原地排序；切片 [1:3] 取下标 1、2，不包含结束位置 3。" },
      { id: "ch-types-code", type: "coding", title: "编写程序", prompt: "从给定名单中去重，并按字母顺序输出。尝试先转换为集合，再排序。", code: `names = ["Lin", "Zhou", "Lin", "Wang"]\n# 去重并排序\nprint(names)`, reference: `names = ["Lin", "Zhou", "Lin", "Wang"]\nunique_names = sorted(set(names))\nprint(unique_names)`, explanation: "set() 去重，sorted() 返回排序后的新列表；集合本身不保证顺序。" },
    ],
    control: [
      { id: "ch-control-choice", type: "choice", title: "概念辨析", prompt: "`range(2, 8, 2)` 会依次产生哪些整数？", options: ["2、4、6", "2、4、6、8", "0、2、4、6", "2 到 8 的全部整数"], answer: 0, explanation: "range 的 stop 不包含，因此最后一个值是 6。" },
      { id: "ch-control-fill", type: "fill", title: "程序填空", prompt: "补全 range，使循环计算 1 到 100 的总和：", code: `total = 0\nfor n in ______(1, 101):\n    total += n`, answers: ["range"], answerDisplay: "range", explanation: "range(1, 101) 生成 1 到 100；101 是不包含的结束边界。" },
      { id: "ch-control-output", type: "output", title: "预测输出", prompt: "continue 跳过 n 等于 3 的本轮，最终输出是什么？", code: `for n in range(1, 5):\n    if n == 3:\n        continue\n    print(n, end=" ")`, expected: "1 2 4", explanation: "continue 只结束当前这一轮，因此 3 不打印，循环仍继续到 4。" },
      { id: "ch-control-code", type: "coding", title: "编写程序", prompt: "读取一个正整数 n，使用循环计算 1 到 n 的偶数之和。", code: `n = int(input("n："))\ntotal = 0\n# 在这里补充循环与判断\nprint(total)`, stdin: "10", reference: `n = int(input("n："))\ntotal = 0\nfor value in range(1, n + 1):\n    if value % 2 == 0:\n        total += value\nprint(total)`, explanation: "循环上界应为 n + 1；用取余判断偶数，并只累加符合条件的值。" },
    ],
    functions: [
      { id: "ch-functions-choice", type: "choice", title: "概念辨析", prompt: "函数没有显式写 return 时，调用结果默认是什么？", options: ["0", "False", "None", "空字符串"], answer: 2, explanation: "Python 函数执行到末尾时会隐式返回 None。" },
      { id: "ch-functions-fill", type: "fill", title: "程序填空", prompt: "补全关键字，让函数把计算结果交给调用者：", code: `def double(value):\n    ______ value * 2`, answers: ["return"], answerDisplay: "return", explanation: "return 会返回一个可继续计算的值；print 只显示内容。" },
      { id: "ch-functions-output", type: "output", title: "预测输出", prompt: "调用函数时省略默认参数，输出是什么？", code: `def power(base, exponent=2):\n    return base ** exponent\n\nprint(power(3))\nprint(power(2, 3))`, expected: "9\n8", explanation: "第一次使用默认指数 2，第二次显式传入 3。" },
      { id: "ch-functions-code", type: "coding", title: "编写程序", prompt: "定义 average(scores)，返回列表中所有分数的平均值，并用样例调用。", code: `def average(scores):\n    # 在这里返回平均值\n    pass\n\nprint(average([80, 90, 100]))`, reference: `def average(scores):\n    return sum(scores) / len(scores)\n\nprint(average([80, 90, 100]))`, explanation: "使用 sum() 求和、len() 求数量，再用 return 把结果交回调用位置。" },
    ],
    files: [
      { id: "ch-files-choice", type: "choice", title: "概念辨析", prompt: "要在已有文本末尾继续写入，应使用哪种模式？", options: ["r", "w", "a", "x"], answer: 2, explanation: "a 是追加模式；w 会先清空原内容再写。" },
      { id: "ch-files-fill", type: "fill", title: "程序填空", prompt: "逐行去掉文件内容两端空白与换行符：", code: `for line in f:\n    clean = line.______()`, answers: ["strip"], answerDisplay: "strip", explanation: "strip() 会返回去除两端空白（含换行符）后的新字符串。" },
      { id: "ch-files-output", type: "output", title: "预测输出", prompt: "清理并拆分一行 CSV 后会输出什么？", code: `line = "小林,92\\n"\nname, score = line.strip().split(",")\nprint(name)\nprint(int(score) + 3)`, expected: "小林\n95", explanation: "strip() 去除换行，split(',') 得到两个字符串；分数再转换为整数后加 3。" },
      { id: "ch-files-code", type: "coding", title: "编写程序", prompt: "读取 scores.txt（样例文件已放入浏览器虚拟目录），输出不低于 60 分的人数。", code: `passed = 0\nwith open("scores.txt", encoding="utf-8") as f:\n    for line in f:\n        score = int(line.strip())\n        # 在这里判断是否及格\nprint(passed)`, reference: `passed = 0\nwith open("scores.txt", encoding="utf-8") as f:\n    for line in f:\n        score = int(line.strip())\n        if score >= 60:\n            passed += 1\nprint(passed)`, explanation: "文件题先逐行读取并清理，再转换类型、判断条件并更新计数器。浏览器运行使用的是内置样例文件，不会读写本机文件。" },
    ],
    gui: [
      { id: "ch-gui-choice", type: "choice", title: "概念辨析", prompt: "Tkinter 按钮点击后执行函数 check，正确绑定方式是？", options: ["command=check", "command=check()", "onclick=check", "bind=check()"], answer: 0, explanation: "command 接收函数对象；写 check() 会在创建按钮时立刻调用。" },
      { id: "ch-gui-fill", type: "fill", title: "程序填空", prompt: "补全方法，启动窗口事件循环：", code: `root = tk.Tk()\nroot.______()`, answers: ["mainloop"], answerDisplay: "mainloop", explanation: "mainloop() 让窗口保持运行并响应用户事件。" },
      { id: "ch-gui-output", type: "output", title: "预测输出", prompt: "判断函数处理 37.1 与 37.5 时分别返回什么？", code: `def check_temperature(value):\n    if value < 37.3:\n        return "正常"\n    return "复核"\n\nprint(check_temperature(37.1))\nprint(check_temperature(37.5))`, expected: "正常\n复核", explanation: "低于 37.3 返回“正常”，达到或超过阈值时返回“复核”。" },
      { id: "ch-gui-code", type: "coding", title: "编写程序", prompt: "先完成温度判定函数，再运行测试。掌握逻辑后，把它放进 Tkinter 按钮回调中更新 Label。", code: `def check_temperature(value):\n    # 返回“正常”或“复核”\n    pass\n\nfor value in [36.8, 37.3, 38.0]:\n    print(value, check_temperature(value))`, reference: `def check_temperature(value):\n    if value < 37.3:\n        return "正常"\n    return "复核"\n\nfor value in [36.8, 37.3, 38.0]:\n    print(value, check_temperature(value))`, explanation: "浏览器可运行判定逻辑，但不能创建 Tkinter 桌面窗口。完整窗口骨架仍可查看本章示例和全站编程题参考答案。" },
    ],
    ai: [
      { id: "ch-ai-choice", type: "choice", title: "概念辨析", prompt: "没有标签、目标是把相似用户分组，最符合哪种任务？", options: ["监督学习分类", "监督学习回归", "无监督学习聚类", "强化学习控制"], answer: 2, explanation: "聚类不依赖人工标签，属于无监督学习。" },
      { id: "ch-ai-fill", type: "fill", title: "程序填空", prompt: "模型训练完成后，用于评估泛化能力的数据集通常称为：", code: `dataset = "______"  # 与训练集区分`, answers: ["测试集", "test", "test set"], answerDisplay: "测试集（test set）", explanation: "测试集用于估计模型在未见数据上的表现，不应反复用于拟合训练。" },
      { id: "ch-ai-output", type: "output", title: "任务分类", prompt: "阅读代码，输出依次对应分类、回归还是聚类？", code: `tasks = ["是否及格", "明日气温", "用户分群"]\nfor task in tasks:\n    if task == "是否及格":\n        kind = "分类"\n    elif task == "明日气温":\n        kind = "回归"\n    else:\n        kind = "聚类"\n    print(kind)`, expected: "分类\n回归\n聚类", explanation: "离散类别是分类，连续数值是回归，无标签分组是聚类。" },
      { id: "ch-ai-code", type: "coding", title: "编写程序", prompt: "编写一个简单规则函数 classify_score(score)：分数不低于 60 返回“通过”，否则返回“未通过”。", code: `def classify_score(score):\n    # 补充条件判断\n    pass\n\nprint(classify_score(75))\nprint(classify_score(48))`, reference: `def classify_score(score):\n    if score >= 60:\n        return "通过"\n    return "未通过"\n\nprint(classify_score(75))\nprint(classify_score(48))`, explanation: "这是基于明确规则的分类练习，用来理解离散类别输出；实际机器学习模型的判断由数据和训练过程得到。" },
    ],
  };

  const chapterExerciseCount = Object.values(chapterExercises).reduce((sum, exercises) => sum + exercises.length, 0);
  const totalExerciseCount = data.quizzes.length + chapterExerciseCount;

  let editorSequence = 0;
  const editorInstances = new Map();
  let pythonWorker = null;
  let pythonWorkerUrl = "";
  let runnerActive = false;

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

  function defaultStdinFor(code) {
    const text = String(code);
    if (/姓名：/.test(text) && /年龄：/.test(text)) return "小林\n18";
    if (/姓名：/.test(text) && /分数：/.test(text)) return "小林\n92";
    if (/年龄：/.test(text)) return "18";
    if (/请输入两个整数/.test(text)) return "3 5";
    if (/长：/.test(text) && /宽：/.test(text)) return "5\n2.4";
    if (/单价：/.test(text) && /数量：/.test(text)) return "12.5\n3";
    if (/猜数字/.test(text)) return "7";
    if (/n：/.test(text)) return "10";
    return "";
  }

  function runnerBlock(code, label = "PYTHON", stdin = "") {
    const id = `python-editor-${++editorSequence}`;
    const acceptsInput = /\binput\s*\(/.test(code);
    const preparedStdin = stdin || (acceptsInput ? defaultStdinFor(code) : "");
    return `
      <div class="run-card">
        <div class="run-card-heading"><span>${label}</span><span>Python 3 · 浏览器运行</span></div>
        <textarea class="python-source" id="${id}" spellcheck="false" aria-label="可编辑的 Python 代码">${escapeHtml(code)}</textarea>
        ${acceptsInput ? `<label class="stdin-field"><span>程序输入 <small>每行对应一次 input()，可按需修改</small></span><textarea data-stdin-for="${id}" rows="2" spellcheck="false">${escapeHtml(preparedStdin)}</textarea></label>` : ""}
        <div class="run-toolbar">
          <button class="run-button" data-run-python="${id}"><span aria-hidden="true">▶</span>运行代码</button>
          <button class="run-utility" data-reset-python="${id}" title="恢复初始代码">恢复示例</button>
          <button class="run-utility" data-copy-python="${id}" title="复制编辑器中的代码">复制代码</button>
          <span class="run-status" id="status-${id}" aria-live="polite"></span>
        </div>
        <div class="run-output" id="output-${id}" role="status" aria-live="polite">运行结果会显示在这里。</div>
      </div>`;
  }

  function lessonCode(code, label, sectionKey) {
    const conceptual = sectionKey === "ai" && (/→|└|训练集：|无监督学习：|分类：|回归：|聚类：/.test(code));
    return conceptual ? codeBlock(code, "CONCEPT") : runnerBlock(code, label);
  }

  function disposeEditors() {
    editorInstances.forEach((editor) => {
      try { editor.toTextArea(); } catch (_) { /* already detached */ }
    });
    editorInstances.clear();
  }

  function hydrateEditors(root) {
    root.querySelectorAll(".python-source").forEach((textarea) => {
      const original = textarea.value;
      if (window.CodeMirror) {
        const editor = window.CodeMirror.fromTextArea(textarea, {
          mode: "python",
          theme: "dracula",
          lineNumbers: true,
          lineWrapping: false,
          indentUnit: 4,
          tabSize: 4,
        });
        editor.setSize(null, "auto");
        editorInstances.set(textarea.id, { editor, original });
      } else {
        editorInstances.set(textarea.id, { editor: null, textarea, original });
      }
    });
  }

  function editorValue(id) {
    const entry = editorInstances.get(id);
    if (!entry) return document.getElementById(id)?.value || "";
    return entry.editor ? entry.editor.getValue() : entry.textarea.value;
  }

  function setEditorValue(id, value) {
    const entry = editorInstances.get(id);
    if (!entry) return;
    if (entry.editor) entry.editor.setValue(value);
    else entry.textarea.value = value;
  }

  function workerSource() {
    return `
      importScripts("https://cdn.jsdelivr.net/pyodide/v0.25.1/full/pyodide.js");
      let pyodidePromise;
      const getPyodide = () => pyodidePromise || (pyodidePromise = loadPyodide());
      self.onmessage = async (event) => {
        const { id, code, stdin } = event.data;
        try {
          const py = await getPyodide();
          let stdout = "", stderr = "";
          py.setStdout({ batched: (text) => { stdout += text; } });
          py.setStderr({ batched: (text) => { stderr += text; } });
          const input = JSON.stringify(String(stdin || ""));
          const prefix = "import sys, io, builtins\\nsys.stdin = io.StringIO(" + input + ")\\nbuiltins.input = lambda prompt='': sys.stdin.readline().strip()\\n";
          py.FS.writeFile("scores.txt", "48\\n61\\n92\\n55\\n76\\n");
          py.FS.writeFile("attendance.csv", "小林,出勤\\n小周,缺勤\\n小郑,缺勤\\n");
          py.FS.writeFile("data.txt", "小林\\n小周\\n\\n小郑\\n");
          await py.runPythonAsync(prefix + code);
          self.postMessage({ id, ok: true, stdout, stderr });
        } catch (error) {
          self.postMessage({ id, ok: false, stdout: "", stderr: String(error && (error.message || error) || "运行失败") });
        }
      };
    `;
  }

  function ensurePythonWorker() {
    if (pythonWorker) return Promise.resolve(pythonWorker);
    if (!window.Worker || !window.Blob || !window.URL) return Promise.reject(new Error("当前浏览器不支持安全的代码运行器"));
    pythonWorkerUrl = URL.createObjectURL(new Blob([workerSource()], { type: "text/javascript" }));
    pythonWorker = new Worker(pythonWorkerUrl);
    pythonWorker.pending = new Map();
    pythonWorker.onmessage = (event) => {
      const pending = pythonWorker.pending.get(event.data.id);
      if (!pending) return;
      pythonWorker.pending.delete(event.data.id);
      pending.resolve(event.data);
    };
    pythonWorker.onerror = (event) => {
      pythonWorker.pending?.forEach((pending) => pending.reject(new Error(event.message || "Python 环境加载失败")));
      pythonWorker.pending?.clear();
    };
    return Promise.resolve(pythonWorker);
  }

  function runPython(code, stdin = "") {
    if (runnerActive) return Promise.reject(new Error("已有代码正在运行，请稍候"));
    runnerActive = true;
    return ensurePythonWorker().then((worker) => new Promise((resolve, reject) => {
      const id = `run-${Date.now()}-${Math.random().toString(16).slice(2)}`;
      const timer = window.setTimeout(() => {
        worker.terminate();
        pythonWorker = null;
        runnerActive = false;
        reject(new Error("运行超时：请检查是否存在死循环，或减少输入规模。"));
      }, 10000);
      worker.pending.set(id, {
        resolve: (result) => { window.clearTimeout(timer); runnerActive = false; resolve(result); },
        reject: (error) => { window.clearTimeout(timer); runnerActive = false; reject(error); },
      });
      worker.postMessage({ id, code, stdin });
    })).catch((error) => {
      runnerActive = false;
      throw error;
    });
  }

  function normalizeOutput(text) {
    return String(text || "").replace(/\r\n/g, "\n").trim();
  }

  async function handleRunPython(button) {
    const id = button.dataset.runPython;
    const output = document.getElementById(`output-${id}`);
    const status = document.getElementById(`status-${id}`);
    const stdin = document.querySelector(`[data-stdin-for="${id}"]`)?.value || "";
    const code = editorValue(id);
    button.disabled = true;
    status.textContent = "正在加载 Python 环境…";
    output.className = "run-output is-running";
    output.textContent = "首次运行会下载 Python 运行时，通常需要几秒钟。";
    try {
      const result = await runPython(code, stdin);
      const combined = [result.stdout, result.stderr ? `错误：${result.stderr}` : ""].filter(Boolean).join("\n");
      output.className = `run-output ${result.stderr ? "is-error" : "is-success"}`;
      output.textContent = combined || "程序运行结束，但没有输出。";
      status.textContent = result.stderr ? "运行完成 · 有错误" : "运行完成";
    } catch (error) {
      output.className = "run-output is-error";
      output.textContent = error.message || String(error);
      status.textContent = "无法运行";
    } finally {
      button.disabled = false;
    }
  }

  function answerChapterChoice(button) {
    const exercise = Object.values(chapterExercises).flat().find((item) => item.id === button.dataset.chapterChoice);
    if (!exercise) return;
    const selected = Number(button.dataset.option);
    const buttons = document.querySelectorAll(`[data-chapter-choice="${exercise.id}"]`);
    buttons.forEach((item) => item.classList.remove("selected", "correct", "wrong"));
    button.classList.add("selected", selected === exercise.answer ? "correct" : "wrong");
    buttons[exercise.answer]?.classList.add("correct");
    const passed = selected === exercise.answer;
    showAnswer(exercise.id, `<div class="answer-state ${passed ? "is-correct" : "is-wrong"}"><strong>${passed ? "答对了" : "再想一步"}</strong><span>${passed ? "✓" : "×"}</span></div><p>${exercise.explanation}</p>`);
    if (passed) markCompleted(exercise.id);
    else markIncomplete(exercise.id);
    showToast(passed ? "回答正确，已记录进度" : "已标出正确选项，看看解析；答对后才计入进度");
  }

  function answerChapterFill(id) {
    const exercise = Object.values(chapterExercises).flat().find((item) => item.id === id);
    const input = document.querySelector(`[data-chapter-fill="${id}"]`);
    if (!exercise || !input) return;
    const value = input.value.trim().toLowerCase().replace(/\s+/g, " ");
    const passed = exercise.answers.some((answer) => answer.toLowerCase() === value);
    input.classList.toggle("correct", passed);
    input.classList.toggle("wrong", !passed);
    showAnswer(id, `<div class="answer-state ${passed ? "is-correct" : "is-wrong"}"><strong>${passed ? "填对了" : "标准答案"}</strong><span>${passed ? "✓" : exercise.answerDisplay}</span></div><p>${exercise.explanation}</p>`);
    if (passed) markCompleted(id);
    else markIncomplete(id);
    showToast(passed ? "填空正确，已记录进度" : `答案是 ${exercise.answerDisplay}`);
  }

  function revealChapterOutput(id) {
    const exercise = Object.values(chapterExercises).flat().find((item) => item.id === id);
    if (!exercise) return;
    showAnswer(id, `<div class="reference-label">标准输出</div><pre class="expected-output">${escapeHtml(exercise.expected)}</pre><p>${exercise.explanation}</p>`);
    markCompleted(id);
  }

  function checkChapterOutput(id) {
    const exercise = Object.values(chapterExercises).flat().find((item) => item.id === id);
    const card = document.querySelector(`[data-chapter-exercise="${id}"]`);
    const output = card?.querySelector(".run-output");
    if (!exercise || !output) return;
    const actual = normalizeOutput(output.textContent);
    const expected = normalizeOutput(exercise.expected);
    const passed = actual === expected;
    showAnswer(id, `<div class="answer-state ${passed ? "is-correct" : "is-wrong"}"><strong>${passed ? "输出正确" : "输出不一致"}</strong><span>${passed ? "✓" : "×"}</span></div><p>${passed ? "很好，运行结果与标准输出一致。" : `你的输出：${escapeHtml(actual || "（没有输出）")}<br>标准输出：${escapeHtml(expected)}`}</p><p>${exercise.explanation}</p>`);
    if (passed) markCompleted(id);
    showToast(passed ? "输出正确，已记录进度" : "请对照输出和解析再检查一次");
  }

  function revealChapterCode(id) {
    const exercise = Object.values(chapterExercises).flat().find((item) => item.id === id);
    if (!exercise) return;
    showAnswer(id, `<div class="reference-label">参考实现</div>${runnerBlock(exercise.reference, "REFERENCE", exercise.stdin || "")}<p>${exercise.explanation}</p>`);
    hydrateEditors(document.getElementById(`answer-${id}`));
    markCompleted(id);
  }

  function renderChapterExercise(exercise, index) {
    const typeLabel = exercise.type === "choice" ? "选择题" : exercise.type === "fill" ? "程序填空" : exercise.type === "output" ? "输出预测" : "代码编写";
    const typeClass = exercise.type === "choice" ? "green" : exercise.type === "fill" ? "amber" : exercise.type === "output" ? "blue" : "purple";
    let body = "";
    if (exercise.type === "choice") {
      body = `<div class="choice-grid">${exercise.options.map((option, i) => `<button class="choice-button" data-chapter-choice="${exercise.id}" data-option="${i}"><span class="choice-letter">${String.fromCharCode(65 + i)}</span><span>${option}</span></button>`).join("")}</div><div class="answer-panel" id="answer-${exercise.id}"></div>`;
    } else if (exercise.type === "fill") {
      body = `${codeBlock(exercise.code, "FILL") }<div class="fill-row"><input class="fill-input" data-chapter-fill="${exercise.id}" placeholder="输入答案" autocomplete="off" /><button class="check-button" data-chapter-fill-submit="${exercise.id}">检查答案</button></div><div class="answer-panel" id="answer-${exercise.id}"></div>`;
    } else if (exercise.type === "output") {
      const editor = runnerBlock(exercise.code, "OUTPUT", exercise.stdin || "");
      body = `${editor}<div class="output-answer-actions"><button class="check-button" data-check-output="${exercise.id}">判断我的输出</button><button class="run-utility light-utility" data-reveal-output="${exercise.id}">查看标准输出</button></div><div class="answer-panel" id="answer-${exercise.id}"></div>`;
    } else {
      body = `${runnerBlock(exercise.code, "TASK", exercise.stdin || "")}<div class="coding-actions"><button class="check-button" data-reveal-chapter-code="${exercise.id}">查看参考实现 ${icon("arrow")}</button><span>先运行自己的代码，再对照解析</span></div><div class="answer-panel coding-answer" id="answer-${exercise.id}"></div>`;
    }
    return `<article class="chapter-exercise" data-chapter-exercise="${exercise.id}"><div class="exercise-top"><span class="exercise-number">${String(index + 1).padStart(2, "0")}</span><span class="quiz-type ${typeClass}">${typeLabel}</span><span class="exercise-title">${exercise.title}</span></div><h3>${exercise.prompt}</h3>${body}</article>`;
  }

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

  const navSections = [
    ["io", "02", "输入输出与变量"],
    ["types", "03", "数据类型与容器"],
    ["control", "04", "程序控制结构"],
    ["functions", "05", "函数与模块"],
    ["files", "06", "文件与异常"],
    ["gui", "07", "GUI 窗口"],
    ["ai", "08", "AI 与机器学习"],
  ];

  function renderNavigation() {
    const expanded = JSON.parse(localStorage.getItem("py-learn-expanded") || '["io"]');
    const sectionButtons = navSections.map(([key, number, title]) => {
      const topics = (deepContent[key]?.topics || []).map((topic, index) =>
        `<button class="nav-subitem" data-section="${key}" data-topic="${key}-topic-${index}">${index + 1}. ${topic.title}</button>`
      ).join("");
      return `<div class="nav-section ${expanded.includes(key) ? "expanded" : ""}" data-nav-section="${key}">
        <div class="nav-section-head">
          <button class="nav-item" data-section="${key}"><span class="nav-index">${number}</span><span>${title}</span></button>
          <button class="nav-chevron" data-toggle-nav="${key}" aria-label="展开${title}">›</button>
        </div>
        <div class="nav-sublist">${topics}</div>
      </div>`;
    });
    navList.innerHTML = `
      <button class="nav-item active" data-section="overview"><span class="nav-index">⌂</span><span>课程首页</span></button>
      <button class="nav-item" data-section="exam"><span class="nav-index">01</span><span>考试蓝图</span></button>
      <div class="nav-group-label">基础语法</div>
      ${sectionButtons.slice(0, 4).join("")}
      <div class="nav-group-label">重点应用</div>
      ${sectionButtons.slice(4).join("")}
      <button class="nav-item nav-item-quiz" data-section="quiz"><span class="nav-index">✦</span><span>章节练习</span><span class="nav-dot"></span></button>`;
  }

  renderNavigation();

  function persist() {
    localStorage.setItem("py-learn-completed", JSON.stringify([...state.completed]));
    updateProgress();
  }

  function updateProgress() {
    const total = totalExerciseCount;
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

  function setSection(section, topicId = "") {
    state.section = section;
    document.querySelectorAll(".nav-item").forEach((item) => item.classList.toggle("active", item.dataset.section === section));
    document.querySelectorAll(".nav-subitem").forEach((item) => item.classList.toggle("active", Boolean(topicId) && item.dataset.topic === topicId));
    if (navSections.some(([key]) => key === section)) {
      const expanded = new Set(JSON.parse(localStorage.getItem("py-learn-expanded") || "[]"));
      expanded.add(section);
      localStorage.setItem("py-learn-expanded", JSON.stringify([...expanded]));
      document.querySelector(`[data-nav-section="${section}"]`)?.classList.add("expanded");
    }
    const label = document.querySelector(`.nav-item[data-section="${section}"] span:not(.nav-index):not(.nav-dot)`)?.textContent || "总览";
    breadcrumbCurrent.textContent = label;
    render();
    sidebar.classList.remove("open");
    main.focus({ preventScroll: true });
    if (topicId) {
      window.setTimeout(() => document.getElementById(topicId)?.scrollIntoView({ behavior: "smooth", block: "start" }), 60);
    } else {
      window.scrollTo({ top: 0, behavior: "smooth" });
    }
  }

  function render() {
    disposeEditors();
    editorSequence = 0;
    if (state.section === "overview") renderOverview();
    else if (state.section === "exam") renderExam();
    else if (state.section === "quiz") renderQuiz();
    else renderModule(state.section);
    hydrateEditors(main);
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
            <div class="terminal-output"><span>→</span> 7 chapters loaded <span>·</span> ${totalExerciseCount} challenges waiting</div>
          </div>
        </div>
      </section>

      <section class="stat-strip">
        <div class="stat-item"><span class="stat-number">70<span>%</span></span><span class="stat-label">考试成绩占比</span></div>
        <div class="stat-divider"></div>
        <div class="stat-item"><span class="stat-number">07</span><span class="stat-label">系统学习章节</span></div>
        <div class="stat-divider"></div>
        <div class="stat-item"><span class="stat-number">${String(totalExerciseCount).padStart(2, "0")}</span><span class="stat-label">即时反馈练习</span></div>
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
          ${card.code ? lessonCode(card.code, "示例代码", sectionKey) : ""}
        </div>
      </article>`).join("");
    const topics = (lesson.topics || []).map((topic, index) => `
      <article class="topic-block" id="${sectionKey}-topic-${index}">
        <div class="topic-heading"><span class="topic-number">${String(index + 1).padStart(2, "0")}</span><h3>${topic.title}</h3></div>
        <p>${topic.body}</p>
        ${topic.points?.length ? `<ul class="topic-points">${topic.points.map((point) => `<li>${point}</li>`).join("")}</ul>` : ""}
        ${topic.code ? `<div class="topic-example-label">示例 · EXAMPLE</div>${lessonCode(topic.code, "示例代码", sectionKey)}` : ""}
      </article>`).join("");
    const practices = (chapterExercises[sectionKey] || []).map(renderChapterExercise).join("");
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
          <div class="content-card topic-content"><div class="card-heading"><span class="card-kicker">TEXTBOOK TOPICS</span><h2>知识点分解与示例</h2><p class="card-subtitle">按照侧边栏顺序学习；每个主题都配有解释、要点和可运行代码。</p></div><div class="topic-list">${topics}</div></div>
          <section class="content-card chapter-practice" id="chapter-practice"><div class="card-heading"><span class="card-kicker">PRACTICE BY CHAPTER</span><h2>本章练习</h2><p class="card-subtitle">选择、填空、输出预测和代码编写，每种题型都有即时反馈或可运行结果。</p></div><div class="chapter-practice-list">${practices}</div></section>
          <div class="content-card"><div class="card-heading"><span class="card-kicker">EXAM CHECKLIST</span><h2>这三件事必须会</h2></div><div class="key-points">${keyPoints}</div></div>
          <div class="content-card"><div class="card-heading"><span class="card-kicker">SYNTAX TABLE</span><h2>一眼速查</h2></div><div class="rule-table">${rules}</div></div>
          <div class="content-card"><div class="card-heading"><span class="card-kicker">CODE TEMPLATE</span><h2>把模板敲一遍</h2><p class="card-subtitle">在线编辑运行。首次运行需要联网加载 Python 环境；Tkinter 图形窗口不能在浏览器中弹出。</p></div>${lessonCode(section.syntax, "章节模板", sectionKey)}</div>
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
      const starter = quiz.category === "GUI 编程题"
        ? `${runnerBlock(quiz.code, "TASK", quiz.stdin || "")}<p class="runner-note">浏览器中先练习判定逻辑；Tkinter 桌面窗口请对照参考实现运行。</p>`
        : runnerBlock(quiz.code, "TASK", quiz.stdin || "");
      body = `${starter}<div class="coding-actions"><button class="check-button" data-reveal="${quiz.id}">${quiz.answerDisplay} ${icon("arrow")}</button><span>先运行自己的代码，再自查 ${quiz.checklist.length} 个得分点</span></div><div class="answer-panel coding-answer" id="answer-${quiz.id}"></div>`;
    }
    return `<article class="quiz-card ${done ? "completed" : ""}" data-quiz-card="${quiz.id}"><div class="quiz-card-top"><div class="quiz-meta"><span class="quiz-number">${String(absoluteIndex + 1).padStart(2, "0")}</span><span class="quiz-type ${typeClass}">${typeLabel}</span><span class="quiz-category">${quiz.category}</span></div><span class="completion-mark">${done ? "✓ 已完成" : `题目 ${String(visibleIndex + 1).padStart(2, "0")}`}</span></div><h2>${quiz.prompt}</h2>${body}</article>`;
  }

  function markCompleted(id) {
    state.completed.add(id);
    persist();
    document.querySelector(`[data-quiz-card="${id}"]`)?.classList.add("completed");
  }

  function markIncomplete(id) {
    state.completed.delete(id);
    persist();
    document.querySelector(`[data-quiz-card="${id}"]`)?.classList.remove("completed");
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
    if (passed) markCompleted(quiz.id);
    else markIncomplete(quiz.id);
  }

  function handleFill(id) {
    const quiz = data.quizzes.find((item) => item.id === id);
    const input = document.querySelector(`[data-fill="${id}"]`);
    const value = input.value.trim().toLowerCase().replace(/\s+/g, " ");
    const passed = quiz.answers.some((answer) => answer.toLowerCase() === value);
    input.classList.toggle("correct", passed);
    input.classList.toggle("wrong", !passed);
    showAnswer(id, `<div class="answer-state ${passed ? "is-correct" : "is-wrong"}"><strong>${passed ? "填对了" : "标准答案"}</strong><span>${passed ? "✓" : quiz.answerDisplay}</span></div><p>${quiz.explanation}</p>`);
    if (passed) markCompleted(id);
    else markIncomplete(id);
    showToast(passed ? "回答正确，已记录进度" : `答案是 ${quiz.answerDisplay}`);
  }

  function revealCoding(id) {
    const quiz = data.quizzes.find((item) => item.id === id);
    const reference = quiz.category === "GUI 编程题"
      ? `${codeBlock(quiz.reference, "REFERENCE")}`
      : runnerBlock(quiz.reference, "REFERENCE", quiz.stdin || "");
    showAnswer(id, `<div class="reference-label">参考答案</div>${reference}<div class="checklist"><strong>得分点清单</strong>${quiz.checklist.map((item) => `<label><input type="checkbox" /> <span>${item}</span></label>`).join("")}</div><p>${quiz.explanation}</p>`);
    if (quiz.category !== "GUI 编程题") hydrateEditors(document.getElementById(`answer-${id}`));
    markCompleted(id);
  }

  document.addEventListener("click", (event) => {
    const toggleButton = event.target.closest("[data-toggle-nav]");
    if (toggleButton) {
      const key = toggleButton.dataset.toggleNav;
      const section = document.querySelector(`[data-nav-section="${key}"]`);
      section?.classList.toggle("expanded");
      const expanded = [...document.querySelectorAll(".nav-section.expanded")].map((item) => item.dataset.navSection);
      localStorage.setItem("py-learn-expanded", JSON.stringify(expanded));
      return;
    }
    const topicButton = event.target.closest("[data-topic]");
    if (topicButton) {
      setSection(topicButton.dataset.section, topicButton.dataset.topic);
      return;
    }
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
      disposeEditors();
      editorSequence = 0;
      renderQuiz();
      hydrateEditors(main);
      return;
    }
    const runButton = event.target.closest("[data-run-python]");
    if (runButton) {
      handleRunPython(runButton);
      return;
    }
    const resetButton = event.target.closest("[data-reset-python]");
    if (resetButton) {
      setEditorValue(resetButton.dataset.resetPython, editorInstances.get(resetButton.dataset.resetPython)?.original || "");
      const resetOutput = document.getElementById(`output-${resetButton.dataset.resetPython}`);
      if (resetOutput) {
        resetOutput.className = "run-output";
        resetOutput.textContent = "运行结果会显示在这里。";
      }
      return;
    }
    const copyPythonButton = event.target.closest("[data-copy-python]");
    if (copyPythonButton) {
      const value = editorValue(copyPythonButton.dataset.copyPython);
      navigator.clipboard?.writeText(value).then(() => showToast("代码已复制")).catch(() => showToast("复制失败，请手动选择代码"));
      return;
    }
    const chapterChoice = event.target.closest("[data-chapter-choice]");
    if (chapterChoice) {
      answerChapterChoice(chapterChoice);
      return;
    }
    const chapterFill = event.target.closest("[data-chapter-fill-submit]");
    if (chapterFill) {
      answerChapterFill(chapterFill.dataset.chapterFillSubmit);
      return;
    }
    const outputReveal = event.target.closest("[data-reveal-output]");
    if (outputReveal) {
      revealChapterOutput(outputReveal.dataset.revealOutput);
      return;
    }
    const outputCheck = event.target.closest("[data-check-output]");
    if (outputCheck) {
      checkChapterOutput(outputCheck.dataset.checkOutput);
      return;
    }
    const codeReveal = event.target.closest("[data-reveal-chapter-code]");
    if (codeReveal) {
      revealChapterCode(codeReveal.dataset.revealChapterCode);
      return;
    }
    const copyButton = event.target.closest(".copy-code");
    if (copyButton) {
      navigator.clipboard?.writeText(copyButton.dataset.code).then(() => showToast("代码已复制")).catch(() => showToast("复制失败，请手动选择代码"));
    }
  });

  document.addEventListener("keydown", (event) => {
    if (event.key === "Enter" && event.target.matches(".fill-input")) {
      if (event.target.dataset.chapterFill) answerChapterFill(event.target.dataset.chapterFill);
      else handleFill(event.target.dataset.fill);
    }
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
