window.PY_DATA = {
  meta: {
    title: "计算思维与人工智能（Python语言程序与设计）",
    semester: "2026 秋季学期",
    sourceNote: "题型与分值口径以复习讲义为准；PPT 中的程序填空题量存在差异，因此不在本站推算卷面总分。",
  },
  sections: {
    io: {
      eyebrow: "02 / FOUNDATIONS",
      title: "输入输出与变量",
      summary: "先把数据接住，再把结果说清楚。input、eval、print 和赋值是读懂后续代码的第一组钥匙。",
      tags: ["input()", "eval()", "print()", "赋值"],
      keyPoints: [
        ["input() 的返回值", "始终是字符串；需要数值时，可用 eval(input(...)) 或显式类型转换。"],
        ["赋值方向", "等号右侧的值被存入左侧变量，代码按自上而下顺序执行，后一次赋值会覆盖前一次。"],
        ["变量命名", "不能以数字开头，不能含空格，不能使用关键字；Python 标识符区分大小写。"],
      ],
      syntax: `name = input("请输入姓名：")
age = eval(input("请输入年龄："))
print("{} 同学今年 {} 岁".format(name, age))`,
      pitfalls: ["把 input() 读到的数字当成 int 使用", "把 ==（比较）写成 =（赋值）", "变量尚未赋值就直接调用"],
    },
    types: {
      eyebrow: "03 / DATA SHAPES",
      title: "数据类型",
      summary: "数据类型决定你能对它做什么。字符串、数字、序列、集合和字典，是考试代码的主要积木。",
      tags: ["str", "int / float", "list", "set", "dict"],
      keyPoints: [
        ["字符串", "索引从 0 开始，切片是左闭右开；常考 split、replace、strip、format。"],
        ["序列", "str、tuple、list 都有顺序；元组不可变，列表可增删改。"],
        ["集合与字典", "集合去重且无序；字典用 key 查 value，get() 可为缺失键提供默认值。"],
      ],
      syntax: `text = "python"
print(text[1:4])        # yth
items = [3, 1, 2]
items.append(4)
scores = {"math": 92}
print(scores.get("python", 0))`,
      pitfalls: ["切片结束位置不包含", "{} 是空字典，不是空集合", "list.sort() 原地修改，sorted(list) 返回新列表"],
    },
    control: {
      eyebrow: "04 / PROGRAM FLOW",
      title: "程序控制结构",
      summary: "顺序是默认路线，分支负责选择，循环负责重复。把缩进和边界看清，程序填空就能稳住。",
      tags: ["if / elif / else", "for", "while", "break / continue"],
      keyPoints: [
        ["分支", "条件最终应得到布尔值；同一缩进层级决定语句属于哪个分支。"],
        ["for + range", "range(n) 生成 0 到 n-1；range(start, stop, step) 的 stop 仍不包含。"],
        ["循环控制", "continue 跳过本轮，break 直接结束整个循环；while True 通常要配合 break。"],
      ],
      syntax: `total = 0
for number in range(1, 6):
    if number % 2 == 0:
        continue
    total += number
print(total)  # 9`,
      pitfalls: ["range() 的结束值不包含", "忘记更新 while 条件相关变量导致死循环", "continue 与 break 的作用范围混淆"],
    },
    functions: {
      eyebrow: "05 / REUSABLE LOGIC",
      title: "函数",
      summary: "把重复逻辑封装起来，用参数接收变化，用 return 把结果交还给调用者。",
      tags: ["def", "形参 / 实参", "return", "*args / **kwargs"],
      keyPoints: [
        ["四种基本形态", "无参数/无返回值、有参数/无返回值、无参数/有返回值、有参数/有返回值。"],
        ["形参与实参", "形参写在函数定义中，实参写在函数调用中；调用时按规则传递。"],
        ["作用域", "函数内部变量默认是局部变量；需要修改全局变量时才使用 global。"],
      ],
      syntax: `def average(a, b, c=0):
    return (a + b + c) / 3

result = average(90, 80, c=70)
print(result)`,
      pitfalls: ["有返回值时忘记用变量接收", "command= 后误写成 command=函数名()", "可变长参数不放在参数列表最后"],
    },
    files: {
      eyebrow: "06 / FILE WORKFLOW",
      title: "文件读写",
      summary: "期末编程题的稳定得分区：打开、处理、关闭。txt 和 csv 都可以先当作文本文件来处理。",
      tags: ["open()", "read()", "readlines()", "write()", "close()"],
      keyPoints: [
        ["打开", "open(path, mode, encoding)；r 只读，w 覆盖写，a 追加写。"],
        ["读取", "read() 返回一个字符串，readlines() 返回按行组成的列表，for line in file 可逐行处理。"],
        ["写入与关闭", "write() 不会自动换行；w 会覆盖原内容，a 会追加；写入完成后要 close()。"],
      ],
      syntax: `with open("attendance.csv", "r", encoding="utf-8") as f:
    lines = f.readlines()

with open("absent.txt", "w", encoding="utf-8") as out:
    for line in lines:
        out.write(line.strip() + "\\n")`,
      pitfalls: ["忘记 encoding 导致中文乱码", "使用 w 模式误覆盖原文件", "write() 不自动换行", "路径中的反斜杠触发转义"],
    },
    gui: {
      eyebrow: "07 / VISUAL INTERACTION",
      title: "GUI 窗口",
      summary: "GUI 题目重在模板熟练度：创建根窗体、放置控件、绑定回调、启动主循环。",
      tags: ["tkinter", "Tk()", "Entry", "Button", "Label"],
      keyPoints: [
        ["根窗体", "导入 tkinter，创建 root = Tk()，设置 title 和 geometry，最后 mainloop()。"],
        ["控件", "常用 Button、Entry、Label、Text、Radiobutton、Checkbutton；题目无特别要求时可使用 pack。"],
        ["交互", "Entry 用 get() 读取、delete() 清空；Button 用 command=函数名 绑定事件。"],
      ],
      syntax: `import tkinter as tk

root = tk.Tk()
root.title("体温筛查")
root.geometry("500x500")
entry = tk.Entry(root)
entry.pack(pady=16)
label = tk.Label(root, text="请输入体温")
label.pack()
root.mainloop()`,
      pitfalls: ["geometry 使用小写字母 x", "command 传函数名而不是函数调用", "控件创建后忘记布局", "忘记 mainloop()"],
    },
    ai: {
      eyebrow: "08 / BONUS READING",
      title: "AI 与机器学习",
      summary: "这部分主要作为选择题与科普阅读：记住概念之间的关系，不必把它当成另一门专业课。",
      tags: ["AI", "Machine Learning", "训练集 / 测试集", "Prompt"],
      keyPoints: [
        ["机器学习", "从数据中学习模型，用于预测或决策；常见任务有分类、聚类和回归。"],
        ["数据集", "训练集用于学习模型，测试集用于评估泛化能力；训练集与测试集混淆会造成过拟合风险。"],
        ["Prompt", "优秀提示词要准确、具体、简洁、避免歧义，并给出清晰的角色、目标和约束。"],
      ],
      syntax: `# 机器学习流程（记忆版）
导入数据
→ 数据清洗与预处理
→ 特征提取
→ 分离特征与目标
→ 模型训练与评估`,
      pitfalls: ["把监督学习和无监督学习混淆", "把测试集当作训练集继续拟合", "Prompt 只写一句模糊目标而没有约束"],
    },
  },
  quizzes: [
    {
      id: "mc-01",
      type: "choice",
      category: "输入输出",
      prompt: "运行 `x = input()` 后，变量 x 的数据类型默认是？",
      options: ["int", "str", "float", "bool"],
      answer: 1,
      explanation: "input() 从控制台读取文本，返回值始终是字符串。需要数值时再用 eval() 或 int()/float() 转换。",
    },
    {
      id: "mc-02",
      type: "choice",
      category: "字符串",
      prompt: "表达式 `\"Python\"[1:4]` 的结果是？",
      options: ["Pyt", "yth", "ytho", "hon"],
      answer: 1,
      explanation: "切片遵循左闭右开规则，取索引 1、2、3，对应 y、t、h。",
    },
    {
      id: "mc-03",
      type: "choice",
      category: "集合",
      prompt: "创建一个空集合，最合适的写法是？",
      options: ["{}", "[]", "set()", "()"],
      answer: 2,
      explanation: "{} 创建的是空字典；空集合必须调用 set()。",
    },
    {
      id: "mc-04",
      type: "choice",
      category: "字典",
      prompt: "若 `d = {\"a\": 1}`，下列表达式不会因键不存在而报错的是？",
      options: ["d[\"b\"]", "d.get(\"b\", 0)", "del d[\"b\"]", "d.pop(\"b\")"],
      answer: 1,
      explanation: "get(key, default) 在键不存在时返回默认值；方括号访问和删除不存在的键会触发异常。",
    },
    {
      id: "mc-05",
      type: "choice",
      category: "循环",
      prompt: "`list(range(2, 8, 2))` 的结果是？",
      options: ["[2, 4, 6]", "[2, 4, 6, 8]", "[0, 2, 4, 6]", "[2, 3, 4, 5, 6, 7]"],
      answer: 0,
      explanation: "range 的 stop 不包含，2 到 8 之前按步长 2 取值，因此是 2、4、6。",
    },
    {
      id: "mc-06",
      type: "choice",
      category: "函数",
      prompt: "要得到函数 `f()` 的返回值，通常需要？",
      options: ["用变量接收函数调用结果", "把函数名写成字符串", "把 return 写在函数外", "使用 print 替代 return"],
      answer: 0,
      explanation: "有返回值的函数调用应使用变量接收，例如 `result = f()`；print 只负责显示，不会替代 return。",
    },
    {
      id: "mc-07",
      type: "choice",
      category: "文件",
      prompt: "以追加模式打开文本文件，应使用哪一个模式？",
      options: ["r", "w", "a", "x"],
      answer: 2,
      explanation: "a 表示 append，会把新内容写到文件末尾；w 会覆盖原有内容。",
    },
    {
      id: "mc-08",
      type: "choice",
      category: "AI 阅读",
      prompt: "机器学习中，通常用于评估模型泛化能力的是？",
      options: ["只使用训练集", "测试集", "Prompt 模板", "代码缩进"],
      answer: 1,
      explanation: "训练集用于学习参数，测试集用于模拟未知数据并评估泛化能力。",
    },
    {
      id: "fill-01",
      type: "fill",
      category: "输入输出",
      prompt: "补全代码，让用户输入一个可以参与数值运算的表达式：",
      code: `score = ______(input("请输入分数："))`,
      answers: ["eval"],
      answerDisplay: "eval",
      explanation: "input() 的结果是字符串，eval() 可以把输入的数字表达式还原为可计算的对象。",
    },
    {
      id: "fill-02",
      type: "fill",
      category: "列表",
      prompt: "补全代码，把元素 x 添加到列表 ls 的末尾：",
      code: `ls = [1, 2, 3]
ls.______(x)`,
      answers: ["append"],
      answerDisplay: "append",
      explanation: "append(x) 会把一个元素追加到列表尾部；insert(i, x) 则用于指定位置插入。",
    },
    {
      id: "code-01",
      type: "coding",
      category: "GUI 编程题",
      prompt: "制作 500×500 的体温筛查窗口：输入体温后，低于 37.3℃ 显示“体温正常，可以通行”，否则显示“体温异常，请进行二次复核”。",
      code: `# 浏览器先运行逻辑；完整 Tkinter 窗口见右侧参考实现
def check_temperature(value):
    # 在这里补充判断并返回提示文字
    pass

for value in [36.8, 37.3, 38.0]:
    print(value, check_temperature(value))`,
      answerDisplay: "参考解法",
      reference: `import tkinter as tk

def check_temperature():
    temperature = float(entry.get())
    if temperature < 37.3:
        result.config(text="体温正常，可以通行")
    else:
        result.config(text="体温异常，请进行二次复核")

root = tk.Tk()
root.title("体温筛查")
root.geometry("500x500")
entry = tk.Entry(root)
entry.pack(pady=20)
button = tk.Button(root, text="开始检测", command=check_temperature)
button.pack()
result = tk.Label(root, text="等待输入")
result.pack(pady=20)
root.mainloop()`,
      checklist: ["root = Tk()、title()、geometry()", "Entry.get() 读取输入并转成 float", "按钮 command 绑定函数名", "用 Label.config/configure 更新结果", "mainloop() 启动事件循环"],
      explanation: "GUI 题可以按“根窗体 → 输入控件 → 事件函数 → 输出控件 → 主循环”的顺序搭建。先让模板跑起来，再补充判断逻辑。",
    },
    {
      id: "code-02",
      type: "coding",
      category: "文件编程题",
      prompt: "读取 attendance.csv，筛选缺勤人员，写入 absent.txt，并输出缺勤人数与姓名。",
      code: `absent = []
with open("attendance.csv", "r", encoding="utf-8") as f:
    for line in f:
        name, status = line.strip().split(",")
        # 补充筛选条件
        pass

print("缺勤人数：", len(absent))
print("缺勤名单：", absent)`,
      answerDisplay: "参考解法",
      reference: `absent = []

with open("attendance.csv", "r", encoding="utf-8") as f:
    for line in f:
        name, status = line.strip().split(",")
        if status == "缺勤":
            absent.append(name)

with open("absent.txt", "w", encoding="utf-8") as out:
    for name in absent:
        out.write(name + "\\n")

print("缺勤人数：", len(absent))
print("缺勤名单：", absent)`,
      checklist: ["open() 指定正确路径、模式和 encoding", "strip() 去掉行尾换行", "split(',') 拆分 csv 字段", "使用列表保存缺勤姓名", "写入后关闭文件或使用 with"],
      explanation: "文件题的得分点集中在打开、逐行读取、字符串清理、条件判断、写入和输出统计。使用 with 可以自动完成关闭文件。",
    },
    {
      id: "mc-09",
      type: "choice",
      category: "变量",
      prompt: "下列哪个标识符可以作为 Python 变量名？",
      options: ["2score", "class", "score_2", "my score"],
      answer: 2,
      explanation: "变量名不能以数字开头、不能使用关键字、不能含空格；下划线是合法字符。",
    },
    {
      id: "mc-10",
      type: "choice",
      category: "字符串",
      prompt: "表达式 `\" a,b \".strip().split(\",\")` 的结果是？",
      options: ["[' a', 'b ']", "['a', 'b']", "['a,b']", "('a', 'b')"],
      answer: 1,
      explanation: "strip 先去掉两端空白，再用逗号切分字符串，得到两个字符串组成的列表。",
    },
    {
      id: "mc-11",
      type: "choice",
      category: "列表",
      prompt: "关于 `append()` 和 `extend()`，正确的是？",
      options: ["二者都会返回新列表", "append 一次加入一个对象，extend 逐项加入可迭代对象", "extend 只能加入数字", "append 会自动排序"],
      answer: 1,
      explanation: "append(x) 把 x 作为一个整体加入；extend(iterable) 会把 iterable 中的元素逐个加入。",
    },
    {
      id: "mc-12",
      type: "choice",
      category: "循环",
      prompt: "执行 `for i in range(3): print(i, end=' ')` 输出的是？",
      options: ["0 1 2 ", "1 2 3 ", "0 1 2 3 ", "3 2 1 "],
      answer: 0,
      explanation: "range(3) 产生 0、1、2，end=' ' 让它们在同一行并以空格分隔。",
    },
    {
      id: "mc-13",
      type: "choice",
      category: "函数",
      prompt: "函数中没有写 return 语句时，调用结果默认是？",
      options: ["0", "False", "空字符串", "None"],
      answer: 3,
      explanation: "Python 函数如果没有显式 return，执行完会隐式返回 None。",
    },
    {
      id: "mc-14",
      type: "choice",
      category: "文件",
      prompt: "下面哪种方式能在处理结束后自动关闭文件？",
      options: ["with open(...) as f:", "open(...).close = False", "只调用 read()", "使用 print()"],
      answer: 0,
      explanation: "with 语句会在代码块结束时自动调用文件对象的关闭逻辑，是最推荐的写法。",
    },
    {
      id: "mc-15",
      type: "choice",
      category: "GUI 编程",
      prompt: "Tkinter 中按钮点击后执行函数 check，正确的绑定写法是？",
      options: ["command=check", "command=check()", "onclick=check", "bind=check()"],
      answer: 0,
      explanation: "command 接收函数对象，写 check 而不是 check()，这样点击时才会调用函数。",
    },
    {
      id: "mc-16",
      type: "choice",
      category: "AI 阅读",
      prompt: "没有标签、目标是把相似样本分组，最符合哪类学习任务？",
      options: ["监督学习分类", "监督学习回归", "无监督学习聚类", "强化学习控制"],
      answer: 2,
      explanation: "聚类不需要人工标签，算法根据样本相似度自动形成若干组，属于无监督学习。",
    },
    {
      id: "fill-03",
      type: "fill",
      category: "循环",
      prompt: "补全代码，计算 1 到 100 的累加和：",
      code: `total = 0
for i in ______(1, 101):
    total += i`,
      answers: ["range"],
      answerDisplay: "range",
      explanation: "range(1, 101) 产生 1 到 100；结束值 101 不包含。",
    },
    {
      id: "fill-04",
      type: "fill",
      category: "函数",
      prompt: "补全代码，让函数把计算结果交给调用者：",
      code: `def double(x):
    ______ x * 2`,
      answers: ["return"],
      answerDisplay: "return",
      explanation: "return 会把值返回给调用者；如果只写 print，函数结果不能继续参与后续计算。",
    },
    {
      id: "fill-05",
      type: "fill",
      category: "文件",
      prompt: "补全代码，逐行去掉行尾换行和空白：",
      code: `for line in f:
    clean = line.______()`,
      answers: ["strip"],
      answerDisplay: "strip",
      explanation: "strip() 会移除字符串两端的空白字符，包括从文件读到的换行符。",
    },
    {
      id: "fill-06",
      type: "fill",
      category: "GUI 编程",
      prompt: "补全代码，启动 Tkinter 窗口的事件循环：",
      code: `import tkinter as tk
root = tk.Tk()
root.______()`,
      answers: ["mainloop"],
      answerDisplay: "mainloop",
      explanation: "mainloop() 启动事件循环，窗口才能持续响应按钮、键盘等用户操作。",
    },
  ],
};
