学校的气象站每小时保存一次读数：一天24行，一年8,760行。学生会的上学方式调查每学期都要重做一次，每次都有一个新文件，每个文件都需要做同样的二十项计算。这些用电子表格都能做到，但每学期都得有人记住要选中哪些单元格、复制哪些公式、设置哪些筛选，而每学期都有可能出现少选了一行的区域。**程序**则每次都以同样的顺序执行同样的步骤，不管文件是十二行还是一千二百万行，而且程序本身就是一份书面记录，准确地说明了做过什么。

在这一章里，我们编写Python程序来读取CSV文件（[[working-with-data/spreadsheets#def-csv]]）并据此计算：总和、平均数、最大值和最小值、各类别的计数，以及需要把几列结合起来才能回答的问题。一切都只用你在[[python-1]]中学过的内容——字符串、列表、`for` 循环和 `if`——再加上两个新工具：把程序与文件连接起来的 `open`，以及把一行切成各个值的字符串方法 `split`。读取文件在[[python-2/files]]中有更完整的讲解；这里我们只学处理数据所需要的部分。

## 打开文件 {#sec-open}

把这个四行的CSV文件保存为 `travel.csv`，放在与你的Python程序**相同的文件夹**里。（在电子表格中：**文件 → 另存为**，选CSV。或者用任何纯文本编辑器输入，包括你写Python的那个编辑器。）

```text
Name,Travel,Minutes
Ava,walk,12
Ben,bus,25
Chen,cycle,15
```

::: definition 读取文本文件 {#def-open}
`open("travel.csv")` 打开程序运行所在文件夹中叫这个名字的文件，准备读取。写成 `with open("travel.csv") as file:`，就会在下面缩进的代码块里用 `file` 这个名字表示打开的文件，并在代码块结束时自动关闭它。在代码块内，`for line in file:` 对文件的每一行依次执行一次，`line` 就是那一行，是一个**字符串**——包括末尾那个看不见的换行符 `\n`。
:::

```python
with open("travel.csv") as file:
    for line in file:
        print(line)
```

输出：

```text
Name,Travel,Minutes

Ava,walk,12

Ben,bus,25

Chen,cycle,15

```

文件的每一行都输出了，但每行后面都多了一个空行。原因在于换行符：每个 `line` 的末尾已经有一个 `\n`，`print` 又加上了第二个。你在[[working-with-data/cleaning-data]]中见过的字符串方法 `strip()` 会把它去掉，连同两端的所有空格。

如果文件不在Python查找的地方——放在了别的文件夹，或者文件名打错了——程序就会停下来，错误信息的最后一行是：

```text
FileNotFoundError: [Errno 2] No such file or directory: 'survy.csv'
```

（意思是“没有这个文件或目录”。）检查拼写（包括 `.csv`），并确认文件与程序在同一个文件夹里。大多数面向初学者的编辑器，例如Thonny和IDLE，都在程序保存的文件夹里运行程序。

::: warning 用文字处理软件打开CSV文件
CSV文件是纯文本。如果你在Word之类的文字处理软件里输入它并照常保存，文件里就会充满格式代码，Python无法把它当作CSV来读；如果你在电子表格中打开CSV文件，又把它存成 `.xlsx`，它就不再是CSV文件了。请用电子表格的**另存为 → CSV**，或者用纯文本编辑器（你的Python编辑器、记事本、纯文本模式的“文本编辑”）来创建和编辑CSV文件。如果é或中这样的字符显示成乱码，说明文件是用另一种文本编码保存的：用 `open("travel.csv", encoding="utf-8")` 打开它，并在软件提供选项时把CSV文件存成“CSV UTF-8”。
:::

## 把一行切成各个值 {#sec-split}

像 `"Ava,walk,12"` 这样的一行是一个字符串。要分别使用它的三个值，我们就在逗号处把它切开。

::: definition split {#def-split}
对于字符串 `s`，`s.split(",")` 返回一个**列表**，其中是 `s` 在逗号之间的各个片段：`"Ava,walk,12".split(",")` 是 `["Ava", "walk", "12"]`。每个片段都是字符串，即使它看起来像数。两个相邻的逗号会得到一个空字符串：`"3,car,,Yes".split(",")` 是 `["3", "car", "", "Yes"]`。
:::

```python
with open("travel.csv") as file:
    for line in file:
        line = line.strip()
        values = line.split(",")
        print(values)
```

输出：

```text
['Name', 'Travel', 'Minutes']
['Ava', 'walk', '12']
['Ben', 'bus', '25']
['Chen', 'cycle', '15']
```

现在每条记录是一个列表，各个字段是它的元素：`values[0]` 是姓名，`values[1]` 是上学方式，`values[2]` 是分钟数。输出中的引号提醒我们，`'12'` 是一个**字符串**。要用它计算，就必须先转换：整数用 `int(values[2])`，小数用 `float(values[2])`（[[python-1/strings]]）。

::: theorem 文件里的一切都是文本 {#thm-text}
从文本文件读取的每个值都是字符串。程序在对数做算术之前，必须用 `int` 或 `float` 转换每个数；像 `values[1] == "9"` 这样的比较，必须与字符串比较。
:::

::: proof
文本文件是一串字符；它没有保存哪些字符本来表示数的任何信息。`split` 只是把字符串切成更小的字符串。两个字符串相加是把它们连接起来（`"12" + "25"` 是 `"1225"`），字符串与数相加是 `TypeError`，而拿字符串 `"9"` 与数 `9` 比较得到 `False`，因为不同类型的值永远不相等。所以必须由知道每一列含义的程序来进行转换。
:::

::: widget tracer
code: lines = ["ID,Travel,Minutes", "1,walk,12", "2,bus,25", "3,car,10"] | total = 0 | for i in range(1, len(lines)): |     values = lines[i].split(",") |     total = total + int(values[2]) | print("Total minutes:", total)
vars: i; values; total
caption: 一个小CSV文件的各行，存放在列表里以便观察。循环从索引1开始，跳过标题行。单步执行，观察每一行的 `values` 怎样变成由三个字符串组成的列表，以及 `int(values[2])` 怎样把分钟数变成数再加上去。如果循环从0开始，会出现什么错误？
:::

## 读取整张表 {#sec-table}

完整的调查文件 `survey.csv` 存放着[[working-with-data/spreadsheets]]中的十二条记录：

```text
ID,Year,Travel,Minutes,Shed
1,8,walk,12,No
2,9,bus,25,No
3,7,car,10,Not sure
4,9,cycle,15,Yes
5,8,walk,8,No
6,7,bus,30,Yes
7,9,walk,20,Yes
8,8,cycle,18,Yes
9,7,walk,5,No
10,9,bus,35,Not sure
11,8,car,15,Yes
12,9,cycle,22,Yes
```

第一行是标题行。`file.readline()` 从文件中读取一行；在循环之前调用一次，它就会读取（在这里是丢弃）标题行，于是循环从第一条记录开始。保存数据的一种清楚的方式是每列用一个列表——也就是[[python-1/lists]]中的**平行列表**：每个列表的第0项属于第一名学生，第1项属于第二名，依此类推。

::: algorithm 把CSV文件读入各列的列表 {#alg-read}
```text
为你需要的每一列建立一个空列表
打开文件
读取标题行
对文件中余下的每一行：
    去掉两端的空白，并在逗号处切开
    把每个值转换成正确的类型
    把每个值追加到它那一列的列表
现在各列表存放着各列，顺序都相同
```
:::

::: widget flowchart
nodes: s,start,开始; a,process,建立空列表; b,process,打开文件; c,io,读取标题行; d,decision,还有下一行吗？; e,io,读取这一行; f,process,去掉空白并切开; g,process,转换并追加各个值; h,process,用列表进行计算; o,io,输出结果; z,stop,结束
edges: s>a>b>c>d; d>e,是; e>f>g; g>d; d>h,否; h>o>z
caption: 把读取算法画成流程图。循环对每条记录执行一次；标题行只在循环开始之前读取一次。所有的计算都在循环之后进行，那时每个值都已在列表中——与电子表格的顺序相同：先有数据，后有公式。
:::

```python
ids = []
travel = []
minutes = []
with open("survey.csv") as file:
    header = file.readline()
    for line in file:
        values = line.strip().split(",")
        ids.append(int(values[0]))
        travel.append(values[2])
        minutes.append(int(values[3]))
print("记录数：", len(ids))
print("分钟数：", minutes)
```

输出：

```text
记录数： 12
分钟数： [12, 25, 10, 15, 8, 30, 20, 18, 5, 35, 15, 22]
```

`line.strip().split(",")` 在一行里完成两件事：先去掉换行符，再切开。我们只保留想要的三列；Year和Shed只是没有追加到任何地方。分钟数现在是数了，可以做算术了。

::: example 概括性统计量 {#ex-summary}
读取 `survey.csv`，输出路上时间的总和与平均数，以及最长和最短的时间，后两者都附上学生的ID。

::: solution
```python
ids = []
minutes = []
with open("survey.csv") as file:
    file.readline()
    for line in file:
        values = line.strip().split(",")
        ids.append(int(values[0]))
        minutes.append(int(values[3]))

total = sum(minutes)
print(f"总和：{total}分钟")
print(f"平均数：{total / len(minutes):.1f}分钟")
longest = 0
for i in range(len(minutes)):
    if minutes[i] > minutes[longest]:
        longest = i
print(f"最长：{minutes[longest]}分钟（学生{ids[longest]}）")
shortest = 0
for i in range(len(minutes)):
    if minutes[i] < minutes[shortest]:
        shortest = i
print(f"最短：{minutes[shortest]}分钟（学生{ids[shortest]}）")
```

输出：

```text
总和：215分钟
平均数：17.9分钟
最长：35分钟（学生10）
最短：5分钟（学生9）
```

这些答案与[[working-with-data/formulas-and-functions]]中 `=SUM`、`=AVERAGE`、`=MAX` 和 `=MIN` 的结果相同——这是对程序是否正确的有用检验。寻找最长和最短的循环记住的是目前最好的那一个的**索引**，就像[[python-1/lists]]中找最暖和的一天的程序那样，这样就能输出对应的ID：这是单靠 `MAX` 无法告诉你的。（调用 `file.readline()` 时没有保存结果，因为我们不需要标题行。）
:::
:::

::: example 把两列结合起来 {#ex-combine}
哪些坐公交车的人对自行车棚的问题**没有**回答Yes？直接读取文件，输出他们的ID和回答。

::: solution
```python
with open("survey.csv") as file:
    file.readline()
    for line in file:
        values = line.strip().split(",")
        if values[2] == "bus" and values[4] != "Yes":
            print("学生", values[0], "坐公交车，回答是", values[4])
```

输出：

```text
学生 2 坐公交车，回答是 No
学生 10 坐公交车，回答是 Not sure
```

这是对两列的筛选（[[working-with-data/spreadsheets#def-filter]]），写成一个带 `and` 的 `if`。不需要转换任何东西，因为我们只是拿字符串与字符串比较。如果一个问题只需要把文件从头到尾读一遍，就可以在读取循环内部回答它，完全不用建立列表。
:::
:::

::: quiz
文件中有一行是 `"7,9,walk,20,Yes\n"`。执行 `values = line.strip().split(",")` 之后，`values[3] + values[3]` 是什么？
- [ ] `40`
- [x] `"2020"`
- [ ] `"20,20"`
- [ ] 一个 `TypeError`
::: solution
`values[3]` 是字符串 `"20"`，对两个字符串用 `+` 会把它们连接起来：`"2020"`。要把数相加，先要转换：`int(values[3]) + int(values[3])` 是40。如果把字符串与数相加，例如 `values[3] + 1`，就会得到 `TypeError`。
:::
:::

## 统计各类别的数量 {#sec-categories}

`COUNTIF` 需要你告诉它要数哪些类别。程序则可以一边读取一边发现类别：用一个列表存放目前见过的类别，再用一个平行列表存放它们的计数。遇到新类别时，先以计数0把它加进去；然后把它的计数加1。列表方法 `xs.index(v)` 给出第一个等于 `v` 的元素的位置，这就告诉我们该增加哪个计数。

::: example 由文件得到频数表 {#ex-freq}
在事先不知道有哪些方式的情况下，统计每种上学方式有多少名学生。

::: solution
```python
categories = []
counts = []
with open("survey.csv") as file:
    file.readline()
    for line in file:
        travel = line.strip().split(",")[2]
        if travel not in categories:
            categories.append(travel)
            counts.append(0)
        position = categories.index(travel)
        counts[position] = counts[position] + 1
for i in range(len(categories)):
    print(f"{categories[i]:<6}{counts[i]:3}")
print("合计：", sum(counts))
```

输出：

```text
walk    4
bus     3
car     2
cycle   3
合计： 12
```

`travel not in categories` 与 `in` 相反：当值还不在列表中时，它是 `True`。各类别按照在文件中首次出现的顺序排列（walk在第1行，bus在第2行，car在第3行，cycle在第4行）。合计12等于记录数，所以每条记录都被数了一次。如果文件中含有 `Bus` 或 `buss`，它们会作为额外的类别出现，计数为1——所以这个程序也是*发现*不一致条目的好办法。在[[python-2/dictionaries]]中，你会学到一种更整洁的方式，把每个类别和它的计数放在一起。
:::
:::

## 杂乱的文件 {#sec-messy}

真实的文件带有[[working-with-data/cleaning-data]]中的各种问题：不一致的文本、缺失值，而且末尾常常有一个空行。下面是 `raw.csv`：

```text
ID,Year,Travel,Minutes,Shed
1,8,walk,12,No
2,9,Bus,25,No
3,7,car,,Not sure
4,9,cycle ,15,Yes
5,8, Walk,8,no

```

[[#sec-table]]中那个简单的读取程序会在它上面崩溃，停在3号学生空白的路上时间处，错误信息的最后一行是

```text
ValueError: invalid literal for int() with base 10: ''
```

因为 `int("")` 没有可转换的数。读取真实数据的程序必须预料到这样的问题，并有意识地逐一处理。

::: example 读取杂乱的文件 {#ex-messy}
读取 `raw.csv` 而不崩溃：跳过空行，让上学方式的回答一致，排除缺失的路上时间，但要数出有多少个。输出清洗后的上学方式列表、路上的时间、缺失的个数和平均数。

::: solution
```python
travel = []
minutes = []
missing = 0
with open("raw.csv") as file:
    file.readline()
    for line in file:
        line = line.strip()
        if line != "":
            values = line.split(",")
            travel.append(values[2].strip().lower())
            if values[3] == "":
                missing = missing + 1
            else:
                minutes.append(int(values[3]))
print("上学方式：", travel)
print("分钟数：", minutes)
print("缺失的路上时间个数：", missing)
print(f"{len(minutes)}个时间的平均数：{sum(minutes) / len(minutes):.1f}")
```

输出：

```text
上学方式： ['walk', 'bus', 'car', 'cycle', 'walk']
分钟数： [12, 25, 15, 8]
缺失的路上时间个数： 1
4个时间的平均数：15.0
```

这里处理了三个问题：跳过空行（`if line != ""`），对每个上学方式的回答去掉空格并变成小写，对缺失的路上时间进行计数，而不是让程序崩溃或把它当作0。输出说明了平均数是根据多少个值算出的——是4个，不是5个——这才是诚实的报告。
:::
:::

::: quiz
文件中有一行是 `"8,7,car,,No"`。程序执行 `values = line.split(",")`，然后执行 `int(values[3])`。会发生什么？
- [ ] 得到0
- [x] 出现 `ValueError`，因为 `values[3]` 是空字符串
- [ ] 出现 `IndexError`，因为只有四个值
- [ ] 得到 `None`
::: solution
切开后得到五个值 `['8', '7', 'car', '', 'No']`，所以 `values[3]` 是存在的——它是两个逗号之间的空字符串。`int("")` 无法转换它，会引发 `ValueError`。Python绝不会悄悄地把缺失值变成0；程序必须先检验是不是 `""`，就像[[#ex-messy]]中那样。
:::
:::

::: warning 值里面的逗号
`split(",")` 在**每个**逗号处切开。如果一个值本身含有逗号，例如姓名 `Lee, Sam`，CSV文件会把它放在双引号里：`"Lee, Sam",Leeds,14`。切开这一行会得到四个片段 `['"Lee', ' Sam"', 'Leeds', '14']`，姓名之后的每一列都错了一位。Python内置的 `csv` 模块能理解这些引号：

```python
import csv
with open("quoted.csv") as file:
    reader = csv.reader(file)
    for row in reader:
        print(row)
```

```text
['Name', 'Town', 'Score']
['Lee, Sam', 'Leeds', '14']
['Ava Brown', 'York', '17']
```

`csv.reader` 把每一行作为列表给出，与 `split` 完全一样，但能正确处理引号（值仍然是字符串）。对于你自己制作的、值中没有逗号的文件，用 `split` 就可以；对于来自别处的文件，请用 `csv`。模块和 `import` 在[[python-2/modules-and-random]]中讲解。
:::

## 把结果写入文件 {#sec-write}

程序也可以**写**文件，这样它的结果就能保存、打印或在电子表格中打开。`open("summary.txt", "w")` 打开一个文件用来写入——文件不存在就创建它，已经存在就**替换其中的全部内容**——而 `file.write(text)` 把文本写进去。与 `print` 不同，`write` 不会加上换行符，所以我们自己加上 `"\n"`。

```python
minutes = [12, 25, 10, 15, 8, 30, 20, 18, 5, 35, 15, 22]
with open("summary.txt", "w") as out:
    out.write("学生人数：" + str(len(minutes)) + "\n")
    out.write(f"平均分钟数：{sum(minutes) / len(minutes):.1f}\n")
print("摘要已写入。")
```

输出（在屏幕上）：

```text
摘要已写入。
```

而新文件 `summary.txt` 的内容是：

```text
学生人数：12
平均分钟数：17.9
```

`write` 需要字符串，所以 `len` 给出的数要用 `str` 转换（或者放进f字符串里）。把用逗号隔开的值一行行写进去，就创建了一个电子表格可以打开的CSV文件——程序可以为图表准备数据。小心文件名：对原始数据文件使用 `"w"` 会把它清空。一定要把结果写到新文件里。

::: history
美国1880年的人口普查靠人工统计花了大约八年，而人口增长得如此之快，以致1890年的普查有可能要花十年以上——到下一次普查开始时还没数完。曾参与1880年普查工作的**赫尔曼·何乐礼**（Herman Hollerith）为1890年的普查制造了电动**制表机**。每个人的回答以打孔的形式记录在一张卡片上，一人一张——这就是一条记录，各字段在固定的位置上。机器用金属探针读取孔洞，探针接通电路，推动计数盘前进，还有一个分类箱可以按任何字段把卡片分开。1890年的基本人口总数几个月内就出来了，整个普查的处理也比上一次快得多、便宜得多。何乐礼的公司后来成为IBM的一部分，而在接下来的大半个世纪里，穿孔卡片存放着全世界的商业数据。一次读取一条记录，把它切分成字段，计数并排序——这一章的程序所做的，正是他的机器所做的事。
:::

## 自己试一试

1. 制作 `survey.csv`（把上面的十二条记录复制到你的Python编辑器里，用这个名字保存），并用它运行本章的每个程序。
2. 在文件中为一名新学生加上第十三行，再次运行这些程序。哪些答案变了？你需要修改程序吗？
3. 写一个程序，输出每种上学方式（walk、cycle、bus、car）路上时间的平均数。用手算检验其中一个。
4. 从电子表格中把你自己的一张表导出为CSV——你在[[working-with-data/collecting-data]]中计划的调查，或者一张成绩表——并写一个程序，输出其中一列的总和、平均数、最大值和最小值，以及另一列的频数表。
5. 写一个程序，读取 `survey.csv` 并写出一个新的CSV文件 `long.csv`，其中包含标题行，以及路上花20分钟或更多的那些行。在电子表格中打开 `long.csv` 进行检查。

## 接下来学什么

下一章[[working-with-data/asking-questions-of-data]]把这些程序用在一项完整的探究中。[[python-2/files]]更深入地讲解文件的读写，包括用 `try` 和 `except` 处理文件不存在的情况；[[python-2/dictionaries]]让统计类别的程序短得多。[[programming-techniques/data-formats]]把CSV与JSON及其他格式进行比较。当数据变得太大，或者彼此关联得太多，一个文件装不下时，就要搬进数据库，用SQL查询（[[databases-and-sql/select-queries]]）——Python也能执行这些查询。数据科学家使用 `pandas` 之类的库，一行代码就能把整个CSV文件读成一张表，但它们执行的步骤与你在这里写的一样。

::: summary
- `with open("file.csv") as file:` 打开一个文件用来读取；`for line in file:` 把每一行作为以 `\n` 结尾的字符串给出。
- `line.strip()` 去掉换行符和空格；`line.split(",")` 把它切成由字符串组成的列表。
- **从文件读取的一切都是文本**：计算之前先用 `int` 或 `float` 转换数。
- 在循环之前用 `file.readline()` 跳过标题行；每一列存放在自己的列表里（平行列表）。
- 总和、平均数、最大值和最小值（及其位置）、用 `if` 计数，以及用类别列表和 `index` 制作频数表——与电子表格函数做的工作相同，只是写成了循环。
- 真实的文件需要小心对待：空行、不一致的文本、缺失值。有意识地逐一处理，并报告结果是根据多少个值得出的。
- 含有逗号的值需要用 `csv` 模块。`open(name, "w")` 写一个新文件——并会替换任何同名的文件。
:::

## 练习

::: exercise 切开 {level=1 check="4"}
`"3,bus,,Yes".split(",")` 是什么？它的长度是多少？（填写长度。）

::: solution
`['3', 'bus', '', 'Yes']`，长度是4。两个相邻的逗号之间有一个空字符串——缺失值切开之后就是这个样子。每一项都是字符串，包括 `'3'`。
:::
:::

::: exercise 多出来的空行 {level=1}
解释为什么 `for line in file:` 里面的 `print(line)` 会在文件的每一行后面多输出一个空行，并给出两种改正方法。

::: solution
从文件读取的每一行都以换行符 `\n` 结尾，而 `print` 会在输出的内容末尾再加一个换行，所以每一行后面都跟着一个空行。改正方法：`print(line.strip())`，去掉文件中的换行符；或者 `print(line, end="")`，让 `print` 不再加上自己的换行。
:::
:::

::: exercise TypeError {level=1}
这个程序停下来并显示 `TypeError: unsupported operand type(s) for +: 'int' and 'str'`（意思是 `+` 不支持int和str这两种类型相加）。找出错误并改正它。

```python
total = 0
with open("survey.csv") as file:
    file.readline()
    for line in file:
        values = line.strip().split(",")
        total = total + values[3]
print(total)
```

::: solution
`values[3]` 是字符串，例如 `"12"`，而 `total` 是整数，所以 `total + values[3]` 试图把一个数与一个字符串相加，Python拒绝这样做。进行转换：`total = total + int(values[3])`。这样程序就输出 `215`。
:::
:::

::: exercise 有多少人回答Yes？ {level=2 check="6"}
写一个程序，读取 `survey.csv`，输出有多少名学生对Shed问题回答Yes，以及总共有多少条记录。（填写回答Yes的人数。）

::: solution
```python
yes = 0
rows = 0
with open("survey.csv") as file:
    file.readline()
    for line in file:
        values = line.strip().split(",")
        rows = rows + 1
        if values[4] == "Yes":
            yes = yes + 1
print(f"{rows}人中有{yes}人回答Yes")
```

输出：

```text
12人中有6人回答Yes
```

`values[4]` 是第五列，即Shed。比较的对象是字符串 `"Yes"`；因为对整行用了 `.strip()`，最后一个值后面没有换行符——如果不用它，`values[4]` 就会是 `"Yes\n"`，什么都匹配不上。
:::
:::

::: exercise 九年级的路上时间 {level=2 check="23.4"}
写一个程序，读取 `survey.csv`，输出九年级学生路上时间的平均数，保留一位小数。（填写平均数。）

::: solution
```python
total = 0
count = 0
with open("survey.csv") as file:
    file.readline()
    for line in file:
        values = line.strip().split(",")
        if values[1] == "9":
            total = total + int(values[3])
            count = count + 1
print(f"九年级：{count}名学生，平均{total / count:.1f}分钟")
```

输出：

```text
九年级：5名学生，平均23.4分钟
```

年级是作为字符串 `"9"` 来比较的（[[#thm-text]]）；`values[1] == 9` 永远不会为真。九年级的路上时间是25、15、20、35和22分钟：$117 \div 5 = 23.4$。这就是程序版的 `=AVERAGEIF(B2:B13,9,D2:D13)`。
:::
:::

::: exercise 标题行混进来了 {level=2}
这个程序停下来并显示 `ValueError: invalid literal for int() with base 10: 'Minutes'`。解释这条信息，并改正程序。

```python
minutes = []
with open("survey.csv") as file:
    for line in file:
        values = line.strip().split(",")
        minutes.append(int(values[3]))
print(sum(minutes))
```

::: solution
循环从文件的第一行开始，也就是标题行 `ID,Year,Travel,Minutes,Shed`。它的第四个值是文本 `"Minutes"`，而 `int("Minutes")` 无法转换——错误信息引出了它无法转换的那个字符串，这就是线索。改正：在循环之前用 `file.readline()` 读取标题行。这样程序就输出 `215`。
:::
:::

::: exercise 一周的天气 {level=3}
`weather.csv` 的内容是（Date是日期，MaxTemp是最高气温）：

```text
Date,MaxTemp
2026-03-01,9.5
2026-03-02,12.0
2026-03-03,15.5
2026-03-04,17.0
2026-03-05,14.5
2026-03-06,16.0
2026-03-07,11.0
```

写一个程序，输出最高气温的平均数（保留一位小数）、最暖和的一天及其气温，以及高于15 °C的天数。

::: solution
```python
dates = []
temps = []
with open("weather.csv") as file:
    file.readline()
    for line in file:
        values = line.strip().split(",")
        dates.append(values[0])
        temps.append(float(values[1]))
warmest = 0
above = 0
for i in range(len(temps)):
    if temps[i] > temps[warmest]:
        warmest = i
    if temps[i] > 15:
        above = above + 1
print(f"平均数：{sum(temps) / len(temps):.1f} °C")
print(f"最暖和：{temps[warmest]} °C，{dates[warmest]}")
print("高于15 °C的天数：", above)
```

输出：

```text
平均数：13.6 °C
最暖和：17.0 °C，2026-03-04
高于15 °C的天数： 3
```

气温带有小数，所以用 `float` 而不是 `int` 转换（`int("9.5")` 是错误的）。一个循环做两件事：记住最暖和那天的索引，以及数出高于15的天数。总和是95.5，$95.5 \div 7 \approx 13.6$。高于15 °C的是3月3日、4日和6日。
:::
:::

::: exercise 各种回答的份额 {level=3}
写一个程序，读取 `survey.csv`，输出Shed各种回答的频数表，并给出每种回答占总数的百分比，保留一位小数；程序中不要列出可能的回答。

::: solution
```python
answers = []
counts = []
with open("survey.csv") as file:
    file.readline()
    for line in file:
        shed = line.strip().split(",")[4]
        if shed not in answers:
            answers.append(shed)
            counts.append(0)
        counts[answers.index(shed)] = counts[answers.index(shed)] + 1
total = sum(counts)
for i in range(len(answers)):
    print(f"{answers[i]:<9}{counts[i]:3}{counts[i] / total * 100:6.1f}%")
```

输出：

```text
No         4  33.3%
Not sure   2  16.7%
Yes        6  50.0%
```

百分比需要总数，而总数要在读完整个文件之后才知道——所以在读取之后用第二个循环来输出它们。检验：$4 + 2 + 6 = 12$，$33.3 + 16.7 + 50.0 = 100$。各回答按照在文件中首次出现的顺序排列（No在第1行，Not sure在第3行，Yes在第4行）。值“Not sure”含有空格但没有逗号，所以 `split(",")` 会让它保持完整。
:::
:::
