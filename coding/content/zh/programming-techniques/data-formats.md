班主任请你写一个程序，记录每个学生参加了哪些社团。你建好了一个漂亮的字典列表，添加了几个学生，输出了一份报告——然后关掉了程序。第二天早上，列表不见了。程序用变量保存的一切，在它停止时都会消失，所以任何值得保留的数据都必须写入文件。而且，这个文件不只是给你自己的程序用的：班主任想用电子表格打开它，学校的网站想显示社团名单。只有当文件采用大家都懂的格式时，它们才做得到。

这一章讲的就是两种这样的格式。**CSV** 存放表格——有行有列，像电子表格那样；**JSON** 存放嵌套的数据——列表里有字典，字典里又有列表，就像你已经在 Python 中构造过的那些结构。两者都是纯文本，所以你可以用任何编辑器打开它们，自己阅读。Python 为它们各准备了一个模块，`csv` 和 `json`，有了它们，保存和读取只需要几行代码。更难也更有趣的部分是：当文件中的数据与你预期的不一样时该怎么办——而对于真实的数据，大多数时候正是如此。

## 记录、字段和分隔符 {#sec-records}

程序存储的大多数数据都有同样的形状：许多条**记录**，每个事物一条（一个学生、一次读数、一笔销售），每条记录都由相同的**字段**组成（姓名、班级、分数）。把这样的数据放进文本文件，最简单的办法是每行一条记录，各个字段之间用某个选定的字符隔开。

::: definition CSV {#def-csv}
**CSV 文件**（comma-separated values，逗号分隔值）是存放一张表格的文本文件。每一行是一条**记录**（表格的一行）；在一行之内，各个**字段**（表格的列）用逗号隔开，逗号就是**分隔符**。第一行通常是**表头**，给出每个字段的名称。如果一个字段本身含有逗号、双引号或换行，就用双引号把它括起来，而这种字段内部的双引号要写两次（`""`）。
:::

下面是一个存放分数的 CSV 文件：

```text
name,form,mark
Asha,10B,72
Ben,10A,38
"Chen, Li",10B,55
```

`Chen, Li` 两边的引号告诉读取程序：里面的逗号是名字的一部分，不是分隔符。正是因为有这条规则，才不要用 `line.split(",")` 来读 CSV：

```python
line = '"Chen, Li",10B,55'
print(line.split(","))
```

输出：

```text
['"Chen', ' Li"', '10B', '55']
```

得到的是四个字段而不是三个，还带着多余的引号。要正确地拆分，读取程序必须记住自己是不是在引号里面。在跟踪器中单步运行一个这样的程序。

::: widget tracer
code: line = '"Chen, Li",10B,55' | fields = [] | field = "" | inside = False | for ch in line: |     if ch == '"': |         inside = not inside |     elif ch == "," and not inside: |         fields.append(field) |         field = "" |     else: |         field = field + ch | print(fields + [field])
vars: ch; inside; field; fields
caption: 一个懂得引号的 CSV 拆分程序。`inside` 在遇到第一个引号时打开，在遇到第二个引号时关闭，所以“Chen, Li”中的逗号被加到字段里，而没有结束这个字段。单步运行到 `ch` 是那个逗号为止，看看运行的是哪个分支。然后想象删掉 `and not inside`：你就会得到 `split` 给出的那四个错误的字段。真正的 CSV 读取程序还要处理写了两次的引号和字段内部的换行——这又是一个使用 `csv` 模块的理由。
:::

## csv 模块 {#sec-csv}

Python 的 `csv` 模块能正确地完成这一切。写入用的是 `csv.writer`，它的 `writerow` 方法接收一个字段列表，写出一行引号正确的内容（`writerows` 写出由这样的列表组成的列表）。

::: example 写入 CSV 文件 {#ex-csv-write}
把分数表（其中有一个名字带有逗号）写入 `marks.csv`，然后显示这个文件。
::: solution
```python
import csv

students = [
    ["name", "form", "mark"],
    ["Asha", "10B", 72],
    ["Ben", "10A", 38],
    ["Chen, Li", "10B", 55],
]

with open("marks.csv", "w", newline="") as f:
    writer = csv.writer(f)
    writer.writerows(students)

with open("marks.csv") as f:
    print(f.read(), end="")
```

输出：

```text
name,form,mark
Asha,10B,72
Ben,10A,38
"Chen, Li",10B,55
```

写入器自己在 `Chen, Li` 两边加上了引号，并把数变成了文字。为 `csv` 模块打开文件时，总是应当给出参数 `newline=""`：这个模块会写入自己的行结束符，如果不给这个参数，有些系统（特别是 Windows）会在每一行后面多出一个空行。
:::
:::

读取则相反：`csv.reader` 把每一行变成一个字符串列表。更方便的是 `csv.DictReader`，它利用表头把每一行变成一个字典，这样你就可以写 `row["mark"]`，而不必记住分数是第2号字段。

::: example 用 DictReader 读取 {#ex-csv-read}
读取 `marks.csv`，输出每个学生的班级以及平均分。
::: solution
```python
import csv

with open("marks.csv", newline="") as f:
    total = 0
    count = 0
    for row in csv.DictReader(f):
        total = total + int(row["mark"])
        count = count + 1
        print(row["name"], "所在班级：", row["form"])
print("平均分：", round(total / count, 1))
```

输出：

```text
Asha 所在班级： 10B
Ben 所在班级： 10A
Chen, Li 所在班级： 10B
平均分： 55.0
```

每个 `row` 都是一个字典，例如 `{'name': 'Asha', 'form': '10B', 'mark': '72'}`。Chen 的名字中的逗号已经替我们处理好了。注意 `int(row["mark"])`：见下面的警告。
:::
:::

::: warning CSV 文件中的一切都是文字
CSV 文件并不知道哪些字段是数。读回来的时候，*每个*字段都是字符串：`row["mark"]` 是 `'72'`，不是 `72`。忘了这一点，就会出现错误，例如 `row["mark"] + 5` 得到 `TypeError: can only concatenate str (not "int") to str`；更糟的是，也可能没有报错，却给出错误的答案：`"9" > "10"` 是 `True`，因为字符串是逐个字符比较的，而字符串 `"72"`、`"38"`、`"100"` 的 `max` 是 `"72"`。一读到字段就把它转换成你需要的类型（`int`、`float`），并准备好应对转换失败（[[#sec-messy]]）。
:::

还有 `csv.DictWriter`，它用来写入字典：给它一个字段名列表，调用一次 `writeheader()`，然后对每个字典调用 `writerow(d)`。许多电子表格使用别的分隔符，例如在用逗号作小数点的国家使用分号；`csv.reader(f, delimiter=";")` 可以读取这样的文件。

::: quiz
一个 CSV 文件中有一行 `"Smith, Jo",11C,"said ""hi""",64`。它有多少个字段？第三个是什么？
- [ ] $5$个字段；第三个是 `said`
- [x] $4$个字段；第三个是 `said "hi"`
- [ ] $4$个字段；第三个是 `"said ""hi"""`
- [ ] $6$个字段；第三个是 `""hi""`
::: solution
带引号的字段 `"Smith, Jo"` 含有逗号，但它是一个字段。第三个字段也带引号，里面每个 `""` 代表一个双引号，所以它的值是 `said "hi"`。四个字段是 `Smith, Jo`、`11C`、`said "hi"` 和 `64`。
:::
:::

## JSON：用文本表示嵌套的数据 {#sec-json}

当每条记录都有同样的、扁平的字段时，用表格就很好。但许多数据是**嵌套**的：一个社团有一个成员列表；每个成员又有一个会用的语言的列表；一份网上订单有顾客、收货地址和商品列表，其中每一项又有自己的字段。硬把这些塞进行和列里很别扭。JSON 则把它直接写下来。

::: definition JSON {#def-json}
**JSON**（JavaScript Object Notation，JavaScript 对象表示法）是一种文本格式，表示由以下几种东西构成的数据：

- **对象**：放在花括号里的、没有次序的一组 `"key": value`（键: 值）对，其中的键是用双引号括起来的字符串；
- **数组**：放在方括号里的、有次序的一列值；
- 用双引号括起来的**字符串**、**数**，以及字面量 `true`、`false` 和 `null`。

对象和数组可以互相包含，嵌套多深都行。各项之间用逗号隔开；最后一项后面没有逗号。
:::

JSON 与 Python 自己的类型几乎完全对应，所以用起来才这么方便：

| JSON | Python |
|---|---|
| 对象 `{"a": 1}` | 字典 `{"a": 1}` |
| 数组 `[1, 2]` | 列表 `[1, 2]` |
| 字符串 `"hi"` | `str` |
| 数 `3`、`2.5` | `int`、`float` |
| `true`、`false` | `True`、`False` |
| `null` | `None` |

`json` 模块可以双向转换。`json.dumps(value)`（“转存为字符串”）把一个 Python 值变成 JSON 文本，`json.loads(text)` 把 JSON 文本变回 Python 值。`json.dump(value, f)` 和 `json.load(f)` 对一个已打开的文件做同样的事。

::: example 用 JSON 表示一个社团 {#ex-json-dump}
把一个社团存成 JSON 文本，其中有一个成员列表，每个成员又有一个语言列表；排版要便于人阅读。
::: solution
```python
import json

club = {
    "name": "Coding Club",
    "room": "C12",
    "members": [
        {"name": "Asha", "year": 10, "languages": ["Python", "Scratch"]},
        {"name": "Ben", "year": 11, "languages": []},
    ],
    "meets_weekly": True,
    "leader": None,
}

print(json.dumps(club, indent=2))
```

输出：

```text
{
  "name": "Coding Club",
  "room": "C12",
  "members": [
    {
      "name": "Asha",
      "year": 10,
      "languages": [
        "Python",
        "Scratch"
      ]
    },
    {
      "name": "Ben",
      "year": 11,
      "languages": []
    }
  ],
  "meets_weekly": true,
  "leader": null
}
```

`indent=2` 让每一项单独占一行，每深一层就多缩进两个空格；不写它，整个内容就是长长的一行，更小但更难读。注意，`True` 变成了 `true`，`None` 变成了 `null`。与 CSV 文件不同，数仍然是数：`json.loads` 会还给你 `10`，而不是 `'10'`。
:::
:::

JSON 数据是一棵**树**：最外层的对象是根，每个对象或数组的各个值是它的子结点。把它画成树，就能看出嵌套有多深，以及沿哪条路径能到达每个值。

::: widget graph
nodes: club@4,4; name@0,3; room@1,3; members@4,3; meets weekly@6,3; leader@7,3; member 0@2.5,2; member 1@5.5,2; Asha@1,1; year 10@2,1; languages 0@3.5,1; Ben@4.5,1; year 11@5.5,1; languages 1@6.5,1; Python@3,0; Scratch@4,0
edges: club-name; club-room; club-members; club-meets weekly; club-leader; members-member 0; members-member 1; member 0-Asha; member 0-year 10; member 0-languages 0; member 1-Ben; member 1-year 11; member 1-languages 1; languages 0-Python; languages 0-Scratch
algorithm: dfs
start: club
caption: 画成树的社团数据（结点沿用上面程序中的英文键名）。每个对象或数组是一个结点，它的子结点就是它的各个值。从根到“Scratch”的路径——club（社团）、members（成员）、member 0（0号成员）、languages（语言）——正好就是一连串索引 `club["members"][0]["languages"][1]`。单步运行深度优先搜索：它访问各个值的次序，与上面带缩进的 JSON 文本中的次序相同。
:::

要取得一个值，就沿着路径走，每一层用一个索引：`club["members"][0]["languages"][1]` 就是 `"Scratch"`。因为嵌套的数据是用更小的嵌套数据来定义的，所以处理全部数据的函数常常是递归的（[[programming-techniques/recursion]]）。

::: warning JSON 比 Python 更严格
JSON 看起来像 Python，但并不一样。键和字符串需要用**双**引号（`{'name': 'Asha'}` 不是 JSON）。末尾不能有多余的逗号，不能有注释，字面量是 `true`、`false`、`null`。键必须是字符串：`json.dumps({7: "seven"})` 会悄悄地把键变成 `"7"`。而且没有元组：元组会写成数组，读回来就是列表。所以，一个值经过一次往返，不一定能保持原样：

```python
import json

data = {"scores": (3, 4), 7: "seven", "ok": True}
text = json.dumps(data)
print(text)
back = json.loads(text)
print(back)
print(back == data)
```

输出：

```text
{"scores": [3, 4], "7": "seven", "ok": true}
{'scores': [3, 4], '7': 'seven', 'ok': True}
False
```
:::

## 选择格式 {#sec-choosing}

两种格式都是文本，几乎每种语言和工具都懂，也都很容易用 Python 生成。它们适合不同形状的数据。

| | CSV | JSON |
|---|---|---|
| 形状 | 一张扁平的表：各行的字段相同 | 对象和数组的任意嵌套 |
| 类型 | 一切都是文字 | 字符串、数、true/false、null |
| 能用电子表格打开吗 | 能，直接打开 | 不能直接打开 |
| 大小 | 小：字段名只在表头出现一次 | 较大：每个对象中都要重复键名 |
| 典型用途 | 从电子表格和数据库导出的数据、数据集、日志 | 设置文件、保存的游戏状态、网络服务交换的数据 |

一条经验法则：如果数据放进电子表格很自然，每个事物一行，就用 CSV。如果记录中含有列表或子记录，或者不同的记录有不同的字段，就用 JSON。当数据量很大、由许多用户共享或必须快速查找时，数据库是第三种选择（[[databases-and-sql]]）。

::: example 把 CSV 转换成 JSON {#ex-convert}
一个存放分数的 CSV 文件有 `name`、`form` 和 `mark` 三列。把它转换成一个 JSON 文件，其中学生按班级分组，分数以数的形式存放；然后把 JSON 读回来，报告每个班的学生人数和最高分。
::: solution
分组之后的数据是一个字典，从班级对应到学生字典的列表——它是嵌套的，所以 JSON 是自然的格式。

```python
import csv
import json

with open("marks.csv", "w", newline="") as f:
    f.write("name,form,mark\nAsha,10B,72\nBen,10A,38\nChen,10B,55\nDara,10A,91\nEli,10B,47\n")

forms = {}
with open("marks.csv", newline="") as f:
    for row in csv.DictReader(f):
        form = row["form"]
        if form not in forms:
            forms[form] = []
        forms[form].append({"name": row["name"], "mark": int(row["mark"])})

with open("forms.json", "w") as f:
    json.dump(forms, f, indent=2)

with open("forms.json") as f:
    loaded = json.load(f)
for form in loaded:
    best = 0
    for student in loaded[form]:
        best = max(best, student["mark"])
    print(form, len(loaded[form]), "名学生，最高分", best)
```

输出：

```text
10B 3 名学生，最高分 72
10A 2 名学生，最高分 91
```

开头写文件的几行只是为了创建一个供我们使用的示例文件。文件 `forms.json` 的开头是 `{"10B": [{"name": "Asha", "mark": 72}, …`（由于 `indent=2`，它分成了好几行）。因为分数在保存之前已经用 `int` 转换过，所以它是 JSON 中的数，读回来就是 `int`：在 `json.load` 之后不需要再转换。各个班级按它们在 CSV 文件中首次出现的次序排列，因为 Python 的字典会保持插入的次序。
:::
:::

## 缺失的数据和格式不对的数据 {#sec-messy}

真实的文件并不整洁。有的字段空着，有的行被截断，有人在该填数的地方输入了 `lots`（很多），还有的 JSON 文件因为保存它的程序崩溃了而只写了一半。读取数据的程序必须为每一种问题决定：是跳过这条记录，填入一个值，还是停下来——而且绝不能悄悄地把坏数据当成好数据。所用的工具就是[[programming-techniques/error-handling]]中的那些：验证，以及窄的 `try`/`except` 块。

::: algorithm 安全地读取记录 {#alg-load-safely}
```text
FUNCTION LoadRecords(file)
    good ← 空列表 ; problems ← 空列表
    FOR EACH row IN file（连同它的行号）
        IF 缺少某个必需的字段，或该字段为空 THEN
            把“第 n 行：缺少字段”加入 problems
        ELSE
            TRY 把每个字段转换成它的类型
            IF 某次转换失败 THEN
                把“第 n 行：值不对”加入 problems
            ELSE
                把转换后的行加入 good
            ENDIF
        ENDIF
    ENDFOR
    RETURN good, problems
ENDFUNCTION
```
:::

把问题返回而不是输出，调用者就可以自由决定：显示给用户看，写进日志，或者在问题太多时拒绝整个文件。

::: example 有缺口的降雨量读数 {#ex-rain}
一个气象社团的文件有 `station`（观测站）、`date`（日期）和 `rain_mm`（降雨量，毫米）三列。有的读数缺失，有一个写的是 `lots`，还有一行只有两个字段。读取有效的读数，其中降雨量要以数的形式存放，并报告每个坏行及其行号。
::: solution
对于过短的行末尾缺少的字段，`csv.DictReader` 会填入 `None`；对于存在但空着的字段，则是空字符串；`reader.line_num` 是文件中的行号。

```python
import csv

with open("readings.csv", "w", newline="") as f:
    f.write("station,date,rain_mm\n")
    f.write("Hilltop,2026-03-01,4.2\n")
    f.write("Hilltop,2026-03-02,\n")
    f.write("Riverside,2026-03-01,7.5\n")
    f.write("Riverside,2026-03-02,lots\n")
    f.write("Riverside,2026-03-03\n")
    f.write("Hilltop,2026-03-03,0\n")

def load_readings(filename):
    """返回 (good, problems)：由有效行组成的字典列表，以及坏行的说明。"""
    good = []
    problems = []
    with open(filename, newline="") as f:
        reader = csv.DictReader(f)
        for row in reader:
            line = reader.line_num
            rain = row["rain_mm"]
            if rain is None:
                problems.append("第 " + str(line) + " 行：字段太少")
            elif rain == "":
                problems.append("第 " + str(line) + " 行：缺少 rain_mm")
            else:
                try:
                    row["rain_mm"] = float(rain)
                except ValueError:
                    problems.append("第 " + str(line) + " 行：rain_mm 不是数：" + rain)
                else:
                    good.append(row)
    return good, problems

good, problems = load_readings("readings.csv")
for row in good:
    print(row)
for p in problems:
    print(p)
```

输出：

```text
{'station': 'Hilltop', 'date': '2026-03-01', 'rain_mm': 4.2}
{'station': 'Riverside', 'date': '2026-03-01', 'rain_mm': 7.5}
{'station': 'Hilltop', 'date': '2026-03-03', 'rain_mm': 0.0}
第 3 行：缺少 rain_mm
第 5 行：rain_mm 不是数：lots
第 6 行：字段太少
```

注意读数 `0`（有效：那天没有下雨）与读数缺失的区别。如果把每个缺口都填上$0$，平均值就会出错，而且谁也不会注意到：缺失并不等于零。这个程序把两者分开，所以分析数据的人可以决定缺口意味着什么。
:::
:::

一个 JSON 文件要么有效，要么无效：只要有一个字符不对，`json.loads` 或 `json.load` 就会引发 `json.JSONDecodeError`（`ValueError` 的一种），它的信息给出读取失败处的行号和列号：

```python
import json

for text in ['{"name": "Asha", "year": 10}', "{'name': 'Asha'}", '{"year": 10']:
    try:
        print(json.loads(text))
    except json.JSONDecodeError as err:
        print("不是有效的 JSON：", err)
```

输出：

```text
{'name': 'Asha', 'year': 10}
不是有效的 JSON： Expecting property name enclosed in double quotes: line 1 column 2 (char 1)
不是有效的 JSON： Expecting ',' delimiter: line 1 column 12 (char 11)
```

有效的 JSON 仍然可能含有错误的数据——缺少某个键，或者该是数的地方是字符串——所以读取之后，要检查你所依赖的东西：`"year" in record`、`isinstance(record["year"], int)`。另外，当你自己的程序保存 JSON 时，如果中途崩溃，就可能留下一个损坏的文件。细心的程序会先写入一个临时文件，等全部写完之后，才把它改名、覆盖旧文件，这样始终有一份完整的副本。

::: quiz
在一个存放测验成绩的 CSV 文件中，一名缺考学生的 `score` 列是空的。计算全班平均分的程序通常应当怎样处理这一行？
- [ ] 把空白当作$0$。
- [ ] 报错停止，什么也不报告。
- [x] 计算平均分时不包括这一行，并报告缺少一个分数。
- [ ] 用其他分数的平均值代替空白，什么也不说。
::: solution
缺考的学生并不是考了$0$分，所以把空白算作$0$会错误地拉低平均分。停下来则会丢掉所有好的数据。计算时不包括这一行，并说明这一点，就能得到现有分数的正确平均值，并让人来决定怎样处理这个缺口。（在统计中，有时会用估计值填补缺口，但绝不会悄悄地这样做。）
:::
:::

::: history
用逗号分隔的数据比个人计算机还要古老：到20世纪70年代，大型计算机上的程序已经在读取用逗号隔开的一列列值，后来电子表格和数据库也用这样的文件来交换表格。但几十年间一直没有统一的书面标准，各个程序对引号和换行的处理也不一致。2005年，雅科夫·沙夫拉诺维奇（Yakov Shafranovich）撰写了 RFC 4180，描述了通用的格式——逗号、可有可无的表头、特殊字段两边的双引号，以及里面写两次的双引号。JSON 则出自道格拉斯·克罗克福德（Douglas Crockford）：21世纪初，他注意到 JavaScript 书写对象和数组的方式可以成为一种简单的、不依赖于语言的数据格式，并在一个只有一页的网站上发布了它。2006年的 RFC 4627 描述了它，2013年它成为标准 ECMA-404，如今则由 RFC 8259（2017年）定义。它很简单——整套语法写得进一张名片——这在很大程度上解释了它为什么取代了更复杂的格式，成为网络数据的通用格式。
:::

## 接下来学什么

存放在文件中的数据是[[working-with-data]]中一切工作的输入，也是[[software-projects]]中各个项目的起点。当数据变得很大，或者许多用户必须同时修改它时，文件就要让位给数据库（[[databases-and-sql/why-databases]]）；而网络服务之间通过网络互相发送数据时，通常使用 JSON（[[networks-advanced/the-web-and-http]]）。在[[programming-techniques/higher-order-functions]]中，你会看到对读入的记录进行筛选和排序的简洁方法；在[[programming-techniques/testing-and-validation]]中，你会看到怎样用故意弄坏的文件来测试读取程序。

::: summary
- **CSV** 用文本存放一张扁平的表：每行一条记录，字段之间用逗号隔开，有一行表头，含有逗号、引号或换行的字段两边加双引号。
- 使用 `csv` 模块，不要用 `split(",")`：`csv.writer`、`csv.reader`、`csv.DictReader`、`csv.DictWriter`，并且打开文件时总是给出 `newline=""`。
- 从 CSV 读到的每个字段都是**字符串**：要立刻用 `int` 或 `float` 转换。
- **JSON** 存放嵌套的对象、数组、字符串、数、`true`/`false` 和 `null`；它们对应 Python 的字典、列表、`str`、`int`/`float`、`True`/`False` 和 `None`。对文件使用 `json.dump`/`json.load`，对字符串使用 `json.dumps`/`json.loads`。
- JSON 很严格：用双引号，末尾没有多余的逗号，键只能是字符串；元组读回来会变成列表。
- 扁平的表和电子表格选 CSV，嵌套的数据和设置选 JSON。
- 真实的数据有缺口、有错误：要验证每条记录，在窄的 `try` 块中转换，连同行号一起报告问题，绝不要把缺失当作零。
:::

## 习题

::: exercise 手工加引号 {level=1}
写出 `csv.writer` 为记录 `["Ng, Amy", "10C", "She said \"yes\"", 81]` 生成的 CSV 行。它有多少个字段？
::: solution
```text
"Ng, Amy",10C,"She said ""yes""",81
```

四个字段。第一个加了引号，因为它含有逗号；第三个加了引号，因为它含有双引号，而其中每个双引号都写了两次。对这条记录运行 `csv.writer`，得到的正是这一行。
:::
:::

::: exercise 从 JSON 到 Python {level=1}
`json.loads('{"open": true, "visits": [3, 0, null], "rate": 2.5}')` 返回什么？给出每个值的类型。
::: solution
```text
{'open': True, 'visits': [3, 0, None], 'rate': 2.5}
```

是一个 `dict`，其中 `"open"` 的值是 `bool` 类型的 `True`，`"visits"` 的值是由两个 `int` 和一个 `None` 组成的 `list`，`"rate"` 的值是 `float` 类型的$2.5$。
:::
:::

::: exercise 为什么会失败？ {level=1}
一名学生用 `csv.DictReader` 读取 `marks.csv`，并写了 `if row["mark"] > 50:`。会发生什么？这一行应当怎样写？
::: solution
`row["mark"]` 是字符串，例如 `'72'`，而把字符串与整数比较会引发 `TypeError: '>' not supported between instances of 'str' and 'int'`。应当写成 `if int(row["mark"]) > 50:`——更好的做法是，在读取这一行时就转换一次，把数存起来。（如果这名学生写的是 `row["mark"] > "50"`，就不会报错，但比较的是字符的先后次序：`"9" > "50"` 是 `True`，而 `"100" > "50"` 是 `False`。）
:::
:::

::: exercise 一列的总计 {level=2 check="25.2"}
编写一个程序，创建 `sales.csv`，表头是 `item,price,qty`，各行是 `pen,1.20,5`、`pad,3.50,2`、`ruler,0.80,4` 和 `bag,9.00,1`，然后用 `csv.DictReader` 读取它，并输出总收入$\sum \text{单价} \times \text{数量}$，四舍五入到2位小数。（填写总收入。）
::: solution
```python
import csv

with open("sales.csv", "w", newline="") as f:
    writer = csv.writer(f)
    writer.writerow(["item", "price", "qty"])
    writer.writerows([["pen", "1.20", 5], ["pad", "3.50", 2], ["ruler", "0.80", 4], ["bag", "9.00", 1]])

total = 0
with open("sales.csv", newline="") as f:
    for row in csv.DictReader(f):
        total = total + float(row["price"]) * int(row["qty"])
print(round(total, 2))
```

输出：

```text
25.2
```

$1.20 \times 5 + 3.50 \times 2 + 0.80 \times 4 + 9.00 \times 1 = 6 + 7 + 3.2 + 9 = 25.2$。单价写成字符串，这样 `1.20` 在文件中就能保留两位小数；读取每一行时，单价用 `float` 转换，数量用 `int` 转换。`round` 很重要：浮点运算可能留下微小的误差，例如 `25.200000000000003`（[[data-representation]]）。
:::
:::

::: exercise 只有最后一行幸存 {level=2}
这个程序本应保存每一个分数，可是文件里最后只有一行。解释原因并改正它。

```python
import csv

scores = [["Asha", 72], ["Ben", 38], ["Chen", 55]]
for record in scores:
    with open("scores.csv", "w", newline="") as f:
        csv.writer(f).writerow(record)
```
::: solution
用 `"w"` 模式打开文件会把它**清空**。每循环一次，文件就重新打开一次，所以每条记录都会抹掉前一条，最后只剩下 `Chen,55`。应当在循环外面只打开一次文件：

```python
import csv

scores = [["Asha", 72], ["Ben", 38], ["Chen", 55]]
with open("scores.csv", "w", newline="") as f:
    writer = csv.writer(f)
    for record in scores:
        writer.writerow(record)

with open("scores.csv") as f:
    print(f.read(), end="")
```

输出：

```text
Asha,72
Ben,38
Chen,55
```

（`"a"` 模式，也就是追加，同样能保留前面的行，但只打开一次更清楚，也更快。）
:::
:::

::: exercise 往返一次 {level=2}
预测输出的三行，然后运行程序来检查。

```python
import json

game = {"level": 3, "position": (4, 7), "inventory": {"keys": 2}, 1: "first"}
saved = json.dumps(game)
restored = json.loads(saved)
print(restored["position"])
print(list(restored.keys()))
print(restored == game)
```
::: solution
输出：

```text
[4, 7]
['level', 'position', 'inventory', '1']
False
```

元组 `(4, 7)` 读回来变成了列表 `[4, 7]`，整数键 `1` 读回来变成了字符串 `'1'`，所以恢复后的字典与原来的不相等。把自己的状态保存成 JSON 的程序，应当只使用列表、字符串键和 JSON 的类型，或者在读取之后仔细地转换回来。
:::
:::

::: exercise 数一数坏行 {level=2 check="2"}
用[[#alg-load-safely]]，为一个有 `name,age` 两列的 CSV 文件编写读取程序，只有当年龄是从$11$到$18$的整数时才接受这一行。下面这个文件有多少行被拒绝？（填写这个数。）

```text
name,age
Asha,14
Ben,fourteen
Chen,16
Dara,
Eli,17
```
::: solution
```python
import csv

with open("ages.csv", "w", newline="") as f:
    f.write("name,age\nAsha,14\nBen,fourteen\nChen,16\nDara,\nEli,17\n")

def load_ages(filename):
    good = []
    problems = []
    with open(filename, newline="") as f:
        reader = csv.DictReader(f)
        for row in reader:
            where = "第 " + str(reader.line_num) + " 行"
            try:
                age = int(row["age"])
            except (ValueError, TypeError):
                problems.append(where + "：年龄不是整数")
                continue
            if 11 <= age <= 18:
                good.append((row["name"], age))
            else:
                problems.append(where + "：年龄超出范围")
    return good, problems

good, problems = load_ages("ages.csv")
print(good)
print(problems)
```

输出：

```text
[('Asha', 14), ('Chen', 16), ('Eli', 17)]
['第 3 行：年龄不是整数', '第 5 行：年龄不是整数']
```

有**2**行被拒绝：`fourteen` 和空白。同时捕获 `TypeError`，是为了应付完全缺少这个字段的行，这时 `row["age"]` 是 `None`。（一个 `except` 子句可以在括号中写明几种类型。）
:::
:::

::: exercise 嵌套 JSON 中的总数 {level=3 check="57"}
一家商店的库存用嵌套的 JSON 存放：每个值要么是一个数（商品的件数），要么是一个含有更细类别的对象。编写递归函数 `count_stock(data)`，返回商品的总件数，并对下面的数据运行它：

```text
{"stationery": {"pens": {"blue": 12, "red": 8}, "pads": 15},
 "bags": {"small": 4, "large": {"black": 6, "grey": 0}},
 "badges": 12}
```

（填写总件数。）
::: solution
```python
import json

text = """{"stationery": {"pens": {"blue": 12, "red": 8}, "pads": 15},
 "bags": {"small": 4, "large": {"black": 6, "grey": 0}},
 "badges": 12}"""

def count_stock(data):
    """返回由数构成的嵌套字典中所有数的和。"""
    if isinstance(data, dict):
        total = 0
        for key in data:
            total = total + count_stock(data[key])
        return total
    return data

stock = json.loads(text)
print(count_stock(stock))
print(count_stock(stock["bags"]))
```

输出：

```text
57
10
```

递归出口：一个数的总数就是它自己。递归情况：一个对象的总数，是它的各个值的总数之和。$12 + 8 + 15 + 4 + 6 + 0 + 12 = 57$。对嵌套的深度用归纳法（[[programming-techniques/recursion#thm-induction]]）可知，无论嵌套多深，这个函数都是对的。
:::
:::

::: exercise 保存待办事项列表 {level=3}
为一个存放在 `todo.json` 中的待办事项列表编写两个函数；文件中是一个对象列表，每个对象有键 `"task"`（事项，字符串）和 `"done"`（是否完成，`true`/`false`）。`load_todos(filename)` 返回这个列表，如果文件不存在，就返回空列表；如果文件不是有效的 JSON，就引发 `ValueError`，信息中要写明文件名。`save_todos(todos, filename)` 用 `indent=2` 写入列表。测试：从一个不存在的文件读取，添加两个事项，把其中一个标为已完成，保存，再次读取，并输出尚未完成的事项。
::: solution
```python
import json

def load_todos(filename):
    """返回保存在 filename 中的待办事项列表（没有文件时返回 []）。

    如果文件存在但不是有效的 JSON，就引发 ValueError。
    """
    try:
        with open(filename) as f:
            return json.load(f)
    except FileNotFoundError:
        return []
    except json.JSONDecodeError as err:
        raise ValueError(filename + " 不是有效的 JSON：" + str(err))

def save_todos(todos, filename):
    """把待办事项列表以 JSON 形式写入 filename。"""
    with open(filename, "w") as f:
        json.dump(todos, f, indent=2)

todos = load_todos("todo_test.json")
print("读取了", len(todos), "个事项")
todos.append({"task": "复习递归", "done": False})
todos.append({"task": "收拾运动服", "done": False})
todos[1]["done"] = True
save_todos(todos, "todo_test.json")

for item in load_todos("todo_test.json"):
    if not item["done"]:
        print("还要做：", item["task"])
```

输出（第一次运行，这时文件还不存在）：

```text
读取了 0 个事项
还要做： 复习递归
```

文件不存在是正常情况——程序第一次运行时就是这样——所以处理的办法是返回空列表。文件损坏则不正常：如果这时返回 `[]`，下一次保存就会用空列表覆盖用户的事项，所以函数改为引发一个清楚的错误，让调用者来决定（也许是保留一份备份）。第二次运行时，程序会找到保存的文件，并报告 `读取了 2 个事项`。
:::
:::
