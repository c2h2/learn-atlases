# School Coding Atlas — Chinese translation guide (简体中文)

Target: mainland Simplified Chinese as used in Chinese school information-technology teaching —
《义务教育信息科技课程标准（2022年版）》, 《普通高中信息技术课程标准（2017年版2020年修订）》 and the
textbooks that follow them — and, for stage 4 algorithms and the olympiad course, the usual terms of
信息学奥赛 (NOI/CSP) books. Terms follow 全国科学技术名词审定委员会 where it has settled them.

Register by stage — the same as the English, which is written for the age:

- 学段 1（5–7 岁）: 读给孩子听的语言。短句，常用字，亲切（"我们一起来……"、"你来试试"），不用书面腔。
- 学段 2（7–11 岁）: 小学高年级课外读物的语气，清楚、活泼。
- 学段 3（11–14 岁）: 初中教材的语气。
- 学段 4（14–18 岁）: 高中教材与竞赛书的语气，准确、简洁。

Faithful to the English: never add, drop or change code, numbers, answers, conditions or
warnings. Translate meaning, not word order. Use 你 (not 您) for the reader.

**Status:** translate a lesson only once its English is written and passes `tools/check.php`.
Course overlays may be written as soon as the English course.json is complete.

## Files

```
content/zh/<course>/course.json   overlay: ONLY the translatable fields, same structure and list order
content/zh/<course>/<chapter>.md  full translation of content/en/<course>/<chapter>.md
```

`course.json` overlay keys: `title`, `full_title`, `tagline`, `summary`, `overview` (list),
`outcomes` (list), `chapters` (list of `{"title", "summary"}` in the same order), `history` (list
of `{"title", "detail"}` in the same order — no `year`, no `people`), `references` (list of
`{"note"}` — titles and authors stay as published; a book with a Chinese edition may name it in the
note). Do not copy slugs or other untranslated fields.

## Markup must stay identical

The Chinese lesson must have **exactly the same block structure** as the English one: the same
headings in the same order (with the same `{#id}`), every `:::kind` block in the same order with the
same `{#id …}`, `level=` and `check="…"`, the same nesting (solutions, hints, quiz options with
`[x]`/`[ ]`), every formula unchanged except words in `\text{…}`, every `:::widget` block with
the same type and values (translate only `caption:` and `title:`, and words in `\text{…}` of
`labels:`), references `[[…]]` unchanged (`[[target|text]]`: translate `text`), tables with the
same columns. `tools/check.php` compares numbered blocks and anchors with the English and reports
any difference as an ERROR.

**Code:**

- Python, JavaScript, HTML, CSS, SQL, C++: keep identifiers, keywords and syntax exactly. Translate
  comments, and the strings a program prints for the reader — and then **the output shown below
  the program must be changed to match**, character for character. Keep a string in English only
  if the text or an exercise depends on its exact value (e.g. counting its letters). Do not
  translate variable names into pinyin or Chinese.
- Scratch scripts (```text fences of block names): use the block names of the Chinese Scratch 3.0
  interface — `当绿旗被点击`, `移动 (10) 步`, `右转 ↻ (15) 度`, `左转 ↺ (15) 度`, `重复执行 (10) 次`,
  `重复执行`, `如果 <> 那么`, `如果 <> 那么 … 否则`, `等待 (1) 秒`, `说 (你好！) (2) 秒`,
  `将 [我的变量] 设为 (0)`, `将 [我的变量] 增加 (1)`, `广播 [消息1]`, `当接收到 [消息1]`,
  `克隆 [自己]`, `当作为克隆体启动时`, `碰到 [鼠标指针] ?`, `按下 [空格] 键?`, `询问 [] 并等待`, `回答`,
  `在 (1) 和 (10) 之间取随机数`, `停止 [全部脚本]`. Check any other block against the Chinese Scratch
  editor wording; when unsure, keep the structure and give the English name in brackets once.
- Robot and turtle instruction lists: translate plain-word instructions (`forward 2` → `前进 2`,
  `turn right` → `右转`) only when they are plain words in the English; Python `turtle` code stays
  code.

## Typography

- Full-width punctuation in Chinese sentences: ，。；：？！（）“”、
- Numbers and inline formulas sit directly next to Chinese characters, without spaces. Code in
  backticks keeps a half-width space on each side only where the English source has one.
- Bold `**…**` for the defined term, as in the English.
- People: Chinese name with the Latin name in brackets on first mention — 艾达·洛夫莱斯（Ada Lovelace）,
  巴贝奇（Babbage）, 布尔（Boole）, 图灵（Turing）, 冯·诺依曼（von Neumann）, 香农（Shannon）,
  格蕾丝·霍珀（Grace Hopper）, 西摩·帕珀特（Seymour Papert）, 吉多·范罗苏姆（Guido van Rossum）,
  蒂姆·伯纳斯-李（Tim Berners-Lee）, 米切尔·雷斯尼克（Mitchel Resnick）, 迪杰斯特拉（Dijkstra）,
  高德纳（Knuth）, 霍尔（Hoare）, 约翰·麦卡锡（John McCarthy）, 雅卡尔（Jacquard）. Chinese people by
  their Chinese name. Products keep their names: Scratch, Python, micro:bit, Raspberry Pi（树莓派）.
- Book titles in 《》; Chinese editions by their published Chinese title.

## Terminology (use consistently)

| English | 中文 |
|---|---|
| algorithm / instruction / sequence / step | 算法 / 指令 / 顺序（序列） / 步骤 |
| bug / debug / debugging | 错误（程序缺陷，bug） / 调试 / 调试 |
| loop / repeat / forever / nested loop | 循环 / 重复 / 一直重复（重复执行） / 嵌套循环 |
| condition / selection / if … else | 条件 / 分支（选择结构） / 如果……否则 |
| sequence, selection, iteration | 顺序结构、分支结构、循环结构 |
| event / script / sprite / stage / costume / backdrop | 事件 / 脚本 / 角色 / 舞台 / 造型 / 背景 |
| broadcast / clone | 广播 / 克隆（克隆体） |
| variable / value / assignment / constant | 变量 / 值 / 赋值 / 常量 |
| data type / integer / float / string / Boolean | 数据类型 / 整数 / 浮点数 / 字符串 / 布尔值 |
| list / array / dictionary / tuple / record | 列表 / 数组 / 字典 / 元组 / 记录 |
| function / procedure / parameter / argument / return value | 函数 / 过程 / 参数（形参） / 实参 / 返回值 |
| scope / local / global variable | 作用域 / 局部变量 / 全局变量 |
| input / output / process / storage | 输入 / 输出 / 处理 / 存储 |
| decomposition / abstraction / pattern recognition | 分解 / 抽象 / 模式识别 |
| computational thinking | 计算思维 |
| flowchart / pseudocode / trace table | 流程图 / 伪代码 / 跟踪表（追踪表） |
| syntax error / runtime error / logic error | 语法错误 / 运行时错误 / 逻辑错误 |
| linear search / binary search | 顺序查找（线性查找） / 二分查找 |
| bubble / insertion / selection / merge / quick sort | 冒泡排序 / 插入排序 / 选择排序 / 归并排序 / 快速排序 |
| time complexity / Big-O | 时间复杂度 / 大 O 记号 |
| recursion / base case | 递归 / 递归出口（基本情况） |
| stack / queue / linked list / hash table / tree / binary search tree / graph | 栈 / 队列 / 链表 / 哈希表（散列表） / 树 / 二叉搜索树 / 图 |
| greedy / dynamic programming / divide and conquer | 贪心 / 动态规划 / 分治 |
| prefix sum / two pointers / brute force | 前缀和 / 双指针 / 暴力枚举 |
| bit / byte / binary / denary (decimal) / hexadecimal | 比特（位） / 字节 / 二进制 / 十进制 / 十六进制 |
| pixel / resolution / colour depth / sample rate | 像素 / 分辨率 / 颜色深度（色深） / 采样频率 |
| compression / lossless / lossy / run-length encoding | 压缩 / 无损 / 有损 / 行程编码（游程编码） |
| character set / ASCII / Unicode | 字符集 / ASCII / Unicode（统一码） |
| two’s complement / overflow | 补码 / 溢出 |
| CPU / memory (RAM) / storage / fetch–decode–execute | 中央处理器（CPU） / 内存 / 外存（存储器） / 取指—译码—执行 |
| logic gate / AND / OR / NOT / truth table | 逻辑门 / 与 / 或 / 非 / 真值表 |
| operating system / application / compiler / interpreter | 操作系统 / 应用软件 / 编译器 / 解释器 |
| network / LAN / WAN / router / switch / packet / protocol | 网络 / 局域网 / 广域网 / 路由器 / 交换机 / 数据包（分组） / 协议 |
| IP address / domain name / DNS / server / client | IP 地址 / 域名 / 域名系统（DNS） / 服务器 / 客户端 |
| World Wide Web / browser / web page / link / search engine | 万维网 / 浏览器 / 网页 / 链接 / 搜索引擎 |
| encryption / key / cipher / Caesar cipher | 加密 / 密钥 / 密码（密码算法） / 凯撒密码 |
| malware / phishing / firewall / two-factor authentication | 恶意软件 / 网络钓鱼 / 防火墙 / 双重身份验证 |
| microcontroller / sensor / LED / actuator | 微控制器 / 传感器 / 发光二极管（LED） / 执行器 |
| spreadsheet / cell / formula / chart | 电子表格 / 单元格 / 公式 / 图表 |
| database / table / record / field / primary key / foreign key / query | 数据库 / 表 / 记录 / 字段 / 主键 / 外键 / 查询 |
| artificial intelligence / machine learning / training data / model / classifier | 人工智能 / 机器学习 / 训练数据 / 模型 / 分类器 |
| neural network / large language model / bias | 神经网络 / 大语言模型 / 偏差（偏见） |
| finite state machine / regular expression / Turing machine / halting problem | 有限状态机 / 正则表达式 / 图灵机 / 停机问题 |
| object / class / attribute / method / inheritance / polymorphism / encapsulation | 对象 / 类 / 属性 / 方法 / 继承 / 多态 / 封装 |
| version control / requirements / testing / evaluation | 版本控制 / 需求 / 测试 / 评价 |
| digital footprint / privacy / password / cyberbullying / copyright | 数字足迹 / 隐私 / 密码（口令） / 网络欺凌 / 版权 |
| trusted adult | 信任的大人 |
| Key takeaways | 要点回顾 |

"Password" in everyday online-safety lessons is 密码; where a lesson also discusses ciphers,
use 口令 for passwords and 密码 for ciphers, as the English distinguishes them.

## Check

```
cd /var/www/f.g77k.com/a/coding
bash tools/check.sh <course>          # both languages; or php tools/check.php --lang=zh <course>
```

Fix every ERROR; "looks untranslated" warnings must be gone except for code-only paragraphs.
