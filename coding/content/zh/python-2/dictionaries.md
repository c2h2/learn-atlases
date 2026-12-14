一所学校有四个学院：Ash（白蜡树院）、Beech（山毛榉院）、Cedar（雪松院）和 Oak（橡树院），由各院的队长记录积分。用目前学过的知识，我们可能会把学院存在一个列表里，把积分存在另一个列表里，让位置一一对应：

```python
houses = ["Ash", "Beech", "Cedar", "Oak"]
points = [120, 95, 143, 110]

i = houses.index("Cedar")
print("Cedar 有", points[i], "分")
```

输出：

```text
Cedar 有 143 分
```

这样能行，但很笨拙。为了找到 Cedar 的积分，我们先在一个列表中查找名字，再用它的位置去查另一个列表。如果有人给一个列表排了序，却忘了另一个，每个学院的积分就都错了。而且我们真正的意思——“Cedar *的*积分”——被藏在了与学院毫不相干的下标后面。

我们想要的是**按名字**查找，就像在词典里查一个词的意思，或者在手机通讯录里查一个人的号码那样。Python 有一种专门为此而设的内置类型，它的名字就叫**字典**：

```python
points = {"Ash": 120, "Beech": 95, "Cedar": 143, "Oak": 110}
print("Cedar 有", points["Cedar"], "分")
```

输出：

```text
Cedar 有 143 分
```

用一个结构代替了两个，而且查找的写法说的正是它的意思。这一章讲怎样创建、修改和遍历字典，以及怎样用它完成编程中最常见的任务之一：统计各种东西出现的次数。

## 什么是字典 {#sec-what}

::: definition 字典 {#def-dictionary}
**字典**是一组**键值对**。每个**键**对应一个**值**，所有的键各不相同。字典写在花括号里，每个键和它的值之间用冒号，各对之间用逗号：`{"Ash": 120, "Oak": 110}`。用方括号查找一个键的值：`points["Oak"]` 是 `110`。`{}` 是一个空字典。
:::

列表就像一排编了号的储物柜：你按位置0、1、2……来找东西。字典就像一排贴着名字标签的储物柜：你按标签来找东西，标签可以是单词、数或其他合适的东西。键所起的作用，相当于列表中下标的作用。

::: widget mapping
domain: Ash; Beech; Cedar; Oak; Elm
codomain: 95; 110; 120; 143
map: Ash>120; Beech>95; Cedar>143; Oak>110; Elm>110
editable: false
caption: 字典就是一组从键（左）指向值（右）的箭头：这里的字典是 `{"Ash": 120, "Beech": 95, "Cedar": 143, "Oak": 110, "Elm": 110}`。每个键恰好有一个箭头——一个键不能有两个值——但两个键可以共用一个值，就像 Oak 和 Elm 那样。查找 `points["Oak"]`，就是从 Oak 出发沿着箭头走。
:::

### 查找不存在的键

查找字典中没有的键是一个错误，就像在只有五个元素的列表中取下标10一样。

```python
points = {"Ash": 120, "Beech": 95, "Cedar": 143, "Oak": 110}
print(points["Elm"])
```

输出：

```text
Traceback (most recent call last):
  File "houses.py", line 2, in <module>
    print(points["Elm"])
          ~~~~~~^^^^^^^
KeyError: 'Elm'
```

有两种办法避免 `KeyError`（键错误）。一是先用 `in` 检查，对字典来说，它问的是“这是其中一个**键**吗？”——二是使用方法 `get`，它不会出错，而是返回一个默认值。

::: example 安全的查找 {#ex-safe}
预测输出。

```python
points = {"Ash": 120, "Beech": 95, "Cedar": 143, "Oak": 110}
print("Oak" in points)
print("Elm" in points)
print(120 in points)
print(points.get("Oak", 0))
print(points.get("Elm", 0))
print(points.get("Elm"))
```

::: solution
输出：

```text
True
False
False
110
0
None
```

`in` 只看键，所以尽管120是其中一个值，`120 in points` 仍然是 `False`。如果键存在，`points.get("Elm", 0)` 返回它的值；如果不存在，返回第二个实参0。如果没有第二个实参，键不存在时 `get` 返回 `None`。
:::
:::

::: warning 键必须完全一致
键的比较是一字不差的，所以 `"oak"`、`"Oak"` 和 `"Oak "`（带一个空格）是三个不同的键。如果由用户输入要查找的名字，而你确信某个键存在，却得到 `KeyError`，原因往往是大小写不同或多了一个空格。把文字用作键之前先整理一下——变成小写，去掉两端的空格——这会在[[python-2/string-processing]]中讲到。还要记住，`"7"`（字符串）和 `7`（数）是不同的键。
:::

## 添加、修改和删除 {#sec-change}

用来查找值的方括号写法，也可以用来设定值。如果键是新的，就**添加**这一对；如果键已经存在，它的值就被**替换**。字典中永远不会有两个相同的键。

::: example 一周中的学院积分 {#ex-update}
逐行跟踪这个字典。

```python
points = {"Ash": 120, "Beech": 95}
points["Cedar"] = 143
points["Beech"] = 100
points["Ash"] = points["Ash"] + 15
points["Oak"] = 110
print(points)
print(len(points), "个学院")
removed = points.pop("Beech")
print("删除了 Beech，它的积分是", removed)
print(points)
```

::: solution
输出：

```text
{'Ash': 135, 'Beech': 100, 'Cedar': 143, 'Oak': 110}
4 个学院
删除了 Beech，它的积分是 100
{'Ash': 135, 'Cedar': 143, 'Oak': 110}
```

第2行添加一个新键 Cedar。第3行*替换* Beech 的值：95变成100。第4行读取 Ash 的值（120），加15，再把135存回同一个键下——这就是字典版的 `x = x + 15`。第5行添加 Oak。`len` 数出有多少对。`pop(key)` 删除一对并返回它的值。Python 输出字典时，键按最初添加的顺序排列。
:::
:::

::: theorem 给键赋值，不是添加就是替换 {#thm-assign}
执行 `d[key] = value` 之后，字典 `d` 恰好包含 `key` 一次，它对应 `value`。如果 `key` 原来就在 `d` 中，它的旧值就丢失了；否则字典比原来多一对。
:::

::: proof
这就是 Python 对字典遵循的规则：它先查找 `key`；如果找到，就覆盖它的值，如果没找到，就添加新的一对。无论哪种情况，之后这个键都只出现一次，因为 Python 从不把同一个键存两次。
:::

## 遍历字典 {#sec-loops}

对字典使用 `for` 循环，会按添加的顺序走过它的**键**。如果还想得到值，可以逐个查找，也可以遍历 `items()`，它把键和值一起给出来。

| 循环 | 每一轮给你什么 |
|---|---|
| `for key in d:` | 每个键 |
| `for value in d.values():` | 每个值 |
| `for key, value in d.items():` | 每个键和它的值，分别放在两个变量中 |
| `for key in sorted(d):` | 每个键，按排好的顺序 |

::: example 学院积分报告 {#ex-report}
输出每个学院和它的积分，然后输出总分，最后输出获胜的学院。

::: solution
```python
points = {"Ash": 135, "Beech": 100, "Cedar": 143, "Oak": 110}

total = 0
for house, score in points.items():
    print(house, score)
    total = total + score
print("总分：", total)

best = ""
best_score = -1
for house in points:
    if points[house] > best_score:
        best = house
        best_score = points[house]
print("冠军：", best, "得分", best_score)
```

输出：

```text
Ash 135
Beech 100
Cedar 143
Oak 110
总分： 488
冠军： Cedar 得分 143
```

第一个循环用 `items()` 得到一对一对的键和值。第二个循环是[[python-2/parameters-and-return#ex-trace]]中“目前为止最大的”那个模式，但它除了记住最大的值，还记住了这个值的*键*。（`sum(points.values())` 也能求出总分。）
:::
:::

::: quiz
设 `ages = {"Ana": 12, "Ben": 13, "Cy": 12}`，`for x in ages: print(x)` 输出什么？
- [x] 分三行输出 `Ana`、`Ben`、`Cy`
- [ ] 分三行输出 `12`、`13`、`12`
- [ ] 分三行输出 `Ana 12`、`Ben 13`、`Cy 12`
- [ ] 出错，因为字典没有顺序
::: solution
对字典使用 `for` 循环，会按添加的顺序给出它的键。要得到年龄，用 `ages.values()`；两者都要，用 `ages.items()`。在 Python 3.7及以后的版本中，字典确实会保持添加键的顺序。
:::
:::

## 用字典计数 {#sec-counting}

一个班投票选择年终联欢会的主题。选票以列表的形式送来（`space` 是太空，`jungle` 是丛林，`pirates` 是海盗）：

```python
votes = ["space", "jungle", "space", "pirates", "jungle", "space"]
```

每个主题得了多少票？我们不想为每个可能的主题单独写一个计数变量——我们甚至可能事先不知道有哪些主题。字典能漂亮地解决这个问题：把每个主题用作键，把它的票数用作值，出现新主题时就添加新键。

::: algorithm 用字典计数 {#alg-count}
```text
1. counts <- 一个空字典
2. 对于数据中的每一项 item：
3.     如果 item 已经是 counts 中的键：
4.         把 counts[item] 加 1
5.     否则：
6.         把 counts[item] 设为 1
7. 现在 counts 中存着每一项出现的次数
```
:::

::: example 统计选票 {#ex-votes}
统计选票，并跟踪字典增长的过程。

::: solution
```python
votes = ["space", "jungle", "space", "pirates", "jungle", "space"]
counts = {}
for theme in votes:
    if theme in counts:
        counts[theme] = counts[theme] + 1
    else:
        counts[theme] = 1
print(counts)
```

输出：

```text
{'space': 3, 'jungle': 2, 'pirates': 1}
```

| `theme` | 已经是键了吗？ | 之后的 `counts` |
|---|---|---|
| space | 否 | `{'space': 1}` |
| jungle | 否 | `{'space': 1, 'jungle': 1}` |
| space | 是 | `{'space': 2, 'jungle': 1}` |
| pirates | 否 | `{'space': 2, 'jungle': 1, 'pirates': 1}` |
| jungle | 是 | `{'space': 2, 'jungle': 2, 'pirates': 1}` |
| space | 是 | `{'space': 3, 'jungle': 2, 'pirates': 1}` |
:::
:::

::: widget tracer
code: votes = ["space", "jungle", "space", "pirates", "jungle", "space"] | counts = {} | for theme in votes: |     if theme in counts: |         counts[theme] = counts[theme] + 1 |     else: |         counts[theme] = 1 | print(counts)
vars: theme; counts
table: changes
caption: [[#ex-votes]]中的计票程序，每次运行一行。每一轮，第4行都问 `theme` 是否已经是键：新主题走 `else`，以计数1添加进去；以前见过的主题，计数增加。把跟踪表的每一行与例子中的表核对。为什么键始终保持 space、jungle、pirates 的顺序？
:::

`if`–`else` 可以用 `get` 缩短：`counts[theme] = counts.get(theme, 0) + 1` 的意思是“取出目前的计数，如果这个主题是新的就取0，然后加1”。两种写法做的是同一件事；你觉得哪种清楚就用哪种。

::: example 每个字母用了多少次？ {#ex-letters}
统计短语 `"banana bandana"`（香蕉头巾）中的字母（忽略空格），并按字母顺序输出。

::: solution
```python
phrase = "banana bandana"
counts = {}
for ch in phrase:
    if ch != " ":
        counts[ch] = counts.get(ch, 0) + 1

for letter in sorted(counts):
    print(letter, counts[letter])
```

输出：

```text
a 6
b 2
d 1
n 4
```

遍历字符串，每次得到一个字符。`sorted(counts)` 按字母顺序给出各个键。像这样的字母计数，是破解简单密码的关键，你会在[[python-2/string-processing]]中看到：在英语文本中，`e` 通常是最常见的字母。
:::
:::

如果要统计的是小的整数——比如1到6的骰子点数——那么用普通列表来存计数器也行，把这个数用作下标。第二个图单步展示的就是这种写法。字典则能对**任何**种类的键做同样的事：单词、名字、颜色。

::: widget tracer
code: rolls = [3, 6, 2, 6, 6, 1, 3] | counts = [0, 0, 0, 0, 0, 0, 0] | for r in rolls: |     counts[r] = counts[r] + 1 | for face in range(1, 7): |     print(face, counts[face])
vars: r; counts
table: changes
caption: 用列表统计掷骰子的结果：`counts[r]` 是点数 `r` 的计数器（下标为0的元素从不使用）。单步运行第一个循环，观察每次有一个计数器增加。这样做行得通，只是因为点数就是1到6这几个数；要统计单词或名字，键必须是字符串，而这正是字典的用途。
:::

## 字典里可以放什么 {#sec-what-can}

**值**可以是任何东西：数、字符串、`True`/`False`、列表，甚至是其他字典。**键**的限制多一些。它们必须是不能被改变的值，例如字符串、数和布尔值。列表不能作键，因为列表存进去以后还可能改变，那样 Python 就再也找不到它了。

```python
seats = {[1, 2]: "Ana"}
```

输出：

```text
Traceback (most recent call last):
  File "seats.py", line 1, in <module>
    seats = {[1, 2]: "Ana"}
            ^^^^^^^^^^^^^^^
TypeError: cannot use 'list' as a dict key (unhashable type: 'list')
```

（较早版本的 Python 只输出 `TypeError: unhashable type: 'list'`。“hashable”即“可哈希的”，下面会解释。）

值为列表的字典，用来把东西分组非常方便。

::: example 列表的字典 {#ex-dict-lists}
存储每个学生的测验分数，给一个学生添加一个新分数，然后输出每个学生的平均分，保留一位小数。

::: solution
```python
marks = {
    "Ana": [14, 17, 15],
    "Ben": [9, 12],
    "Cy": [20, 18, 19],
}
marks["Ben"].append(16)

for name, their_marks in marks.items():
    average = sum(their_marks) / len(their_marks)
    print(name, their_marks, round(average, 1))
```

输出：

```text
Ana [14, 17, 15] 15.3
Ben [9, 12, 16] 12.3
Cy [20, 18, 19] 19.0
```

`marks["Ben"]` 是一个列表，所以 `marks["Ben"].append(16)` 就地往 Ben 的列表里添加元素——字典本身不需要更新，因为它指向的仍然是同一个列表。每个平均分等于总分除以分数的个数。
:::
:::

反过来的安排，也就是**字典的列表**，是存储**记录**的自然方式：每个学生、每本书或每件商品对应一个字典，各个字典的键都相同。

::: example 一列记录 {#ex-records}
输出一个小图书馆中没有借出的书的书名。

::: solution
```python
books = [
    {"title": "霍比特人", "year": 1937, "on_loan": True},
    {"title": "玛蒂尔达", "year": 1988, "on_loan": False},
    {"title": "洞", "year": 1998, "on_loan": False},
]
for book in books:
    if not book["on_loan"]:
        print(book["title"], "(" + str(book["year"]) + ")")
```

输出：

```text
玛蒂尔达 (1988)
洞 (1998)
```

列表的每个元素都是一个字典，所以 `book["title"]` 读取一条记录的一个字段。电子表格或数据库中的表可以直接对应到这种形式：每行一个字典，每列一个键。你会在[[databases-and-sql]]中学习数据库。
:::
:::

### 用列表还是字典？

列表和字典都能存许多值，那么该怎样选择呢？问问自己，你打算怎样*找到*这些东西。

- 如果这些值构成一个**序列**——第一、第二、第三——你多半是按顺序走过它们，或者位置本身就有意义（队伍的次序、第三次测验），就用**列表**。
- 如果每个值都属于一个**名字或标签**，你多半想要的是“*这一个*的值”，就用**字典**。学院积分、电话号码、库存量、译文和计数都属于这一类。
- 如果各项的顺序很重要，*而且*你又想按名字查找，那么可以两者兼用：用名字的列表保存顺序，用字典来查找。

像本章开头的 `points[houses.index(name)]` 这样的代码，就是一个有用的警示信号。靠位置对应来保持同步的两个列表，几乎总是换成一个字典更好。

::: quiz
下面哪一种最适合用字典，而不是列表？
- [ ] 一个游戏的各次得分，按得分的先后顺序
- [x] 每个国家的首都，用来回答“秘鲁的首都是哪里？”
- [ ] 一份食谱的步骤，按顺序
- [ ] 队伍中接下来的十个人
::: solution
每个国家（键）有一个首都（值），而这个问题是按键查找值。另外三种都是序列，每一项的位置很重要，所以列表是自然的选择。
:::
:::

## 为什么按键查找很快 {#sec-hashing}

要在列表中检查 `13 in scores`，Python 可能不得不查看每一个元素。字典不是这样查找的。存储一个键时，Python 根据键本身算出一个数，叫作它的**哈希值**，并用这个数决定把这一对放在内存的什么地方。以后查找这个键时，它算出同样的哈希值，直接去那个地方。所以，在有一百万对的字典中找一个键，所花的时间和在只有十对的字典中差不多。

::: intuition 有规则的图书馆
想象一个图书馆，每本书都放在按书名第一个字母编号的书架上：*Matilda*（《玛蒂尔达》）在 M 架，*Holes*（《洞》）在 H 架。找一本书时，你不必搜遍整个图书馆，而是直接走到一个书架前。哈希值就是“第一个字母”的更聪明的版本：对整个键进行计算，把键均匀地分散到许多书架上。这也是键不能改变的原因。如果你能在存储之后改变一个键，它的哈希值就会改变，Python 就会到错误的书架上去找。
:::

::: history
通过计算一个东西应当在哪里来找到它，而不是去搜索它，这个思想叫作**哈希**（也叫散列）。人们通常把它归功于 IBM 的工程师汉斯·彼得·卢恩（Hans Peter Luhn），他在1953年的一份 IBM 内部备忘录中描述了这个思想。Python 的字典从1991年的第一个公开版本起就有，它们就是**哈希表**；数据库、网页浏览器以及几乎每一个需要按名字快速查找东西的程序，内部的查找表也都是哈希表。
:::

## 自己试一试

编写一个小小的英语—西班牙语词典程序。

1. 创建一个字典，以至少六个英语单词为键，以它们的西班牙语译文为值（例如 `"cat": "gato"`，意思都是“猫”）。
2. 编写函数 `translate(word, vocab)`，返回译文；如果单词不在字典中，返回字符串 `"?"`。使用 `get`。
3. 逐词翻译列表 `["the", "cat", "is", "black"]`（这句话的意思是“猫是黑色的”；你的字典里需要有 `"the"`、`"is"` 和 `"black"`，否则会出现一些 `?`）。
4. 自己选一个单词列表，数一数其中有多少个单词无法翻译。
5. 加分项：遍历 `items()`，创建第二个字典，从西班牙语查回英语。

## 接下来学什么

几乎每一个超过一页的 Python 程序都会用到字典。在[[python-2/string-processing]]中，你会统计一段文字中的单词，并用一个字母字典制作密码；在[[python-2/files]]中，你会用从文件读取的数据建立字典。哈希表究竟怎样工作——以及当两个键落到同一个书架上时会发生什么——是[[data-structures/hash-tables]]的主题。

::: summary
- **字典**存储**键值对**，写作 `{key: value, …}`。用 `d[key]` 查找一个值。
- 键不存在时会引起 `KeyError`。用 `key in d` 检查（它只看键），或者使用 `d.get(key, default)`。
- `d[key] = value` **添加**新的一对，或**替换**旧的值；键从不重复。`d.pop(key)` 删除一对；`len(d)` 数出有多少对。
- `for key in d` 按添加的顺序遍历各个键；`d.items()` 同时给出键和值；`d.values()` 给出值；`sorted(d)` 按顺序给出键。
- 要**计数**：从 `{}` 开始，对每一项执行 `counts[item] = counts.get(item, 0) + 1`。
- 键必须是不可改变的值，例如字符串和数；值可以是任何东西，包括列表。字典的列表可以存储记录。
- 字典使用**哈希**，所以无论字典多大，按键查找都很快。
:::

## 习题

::: exercise 预测输出 {level=1}
这个程序输出什么？

```python
pets = {"旺旺": "狗", "咪咪": "猫"}
pets["泡泡"] = "鱼"
pets["旺旺"] = "小狗"
print(pets["旺旺"], len(pets))
print("猫" in pets)
```

::: solution
```text
小狗 3
False
```

`pets["旺旺"] = "小狗"` 替换了旺旺的值；共有三个键。`"猫"` 是值，不是键，所以 `in` 给出 `False`。
:::
:::

::: exercise 带默认值的查找 {level=1 check="0"}
设 `stock = {"苹果": 12, "梨": 0}`，`stock.get("李子", 0) + stock.get("梨", 5)` 是多少？（填写这个数。）

::: solution
`"李子"` 不存在，所以第一个 `get` 给出默认值0。`"梨"` 存在，值为0，所以第二个给出0——只有键不存在时才会用到默认值5。和是**0**。
:::
:::

::: exercise 改正 KeyError {level=1}
这个程序以 `KeyError: 'Max'` 停止。改写最后一行，使它输出 `Max 有 0 分`，而不是崩溃。

```python
points = {"Lin": 5, "Kai": 3}
print("Max 有", points["Max"], "分")
```

::: solution
```python
print("Max 有", points.get("Max", 0), "分")
```

对不存在的键，`get` 返回默认值0。用 `if "Max" in points:` 检查，再加上 `else`，也可以。
:::
:::

::: exercise 统计单词 {level=2 check="3"}
用字典统计 `["to", "be", "or", "not", "to", "be", "to"]` 中每个单词出现的次数。`"to"` 出现了多少次？（填写这个数。）

::: solution
```python
words = ["to", "be", "or", "not", "to", "be", "to"]
counts = {}
for w in words:
    counts[w] = counts.get(w, 0) + 1
print(counts)
```

输出：

```text
{'to': 3, 'be': 2, 'or': 1, 'not': 1}
```

`"to"` 出现了**3**次。
:::
:::

::: exercise 最大的值 {level=2}
编写函数 `most_common(counts)`，接收一个像[[#ex-votes]]中那样的计数字典，返回计数最大的键。用 `{"space": 3, "jungle": 2, "pirates": 1}` 测试它。

::: solution
```python
def most_common(counts):
    best = None
    best_count = 0
    for key, n in counts.items():
        if n > best_count:
            best = key
            best_count = n
    return best

print(most_common({"space": 3, "jungle": 2, "pirates": 1}))
```

输出：

```text
space
```

如果有两个键并列最多，这个版本返回先出现的那个，因为只有当后面的键的计数严格更大时，它才会替换 `best`。
:::
:::

::: exercise 交换键和值 {level=2}
编写一个函数，接收 `{"cat": "gato", "dog": "perro"}` 这样的字典，返回一个方向相反的新字典 `{"gato": "cat", "perro": "dog"}`。如果两个键的值相同，会出什么问题？

::: solution
```python
def reverse_dict(d):
    result = {}
    for key, value in d.items():
        result[value] = key
    return result

print(reverse_dict({"cat": "gato", "dog": "perro"}))
```

输出：

```text
{'gato': 'cat', 'perro': 'dog'}
```

如果两个键共用一个值——比如 `{"Oak": 110, "Elm": 110}`——两者都会想成为新字典中的键 `110`。一个键只能出现一次，所以第二个会替换第一个，得到的 `{110: "Elm"}` 就丢掉了 Oak。（回想那幅映射图：不是一对一的函数无法反过来。）
:::
:::

::: exercise 每人的最高分 {level=3}
已知 `marks = {"Ana": [14, 17, 15], "Ben": [9, 12, 16], "Cy": [20, 18, 19]}`，编写代码建立一个**新**字典，从每个名字对应到该学生的最高分，然后按字母顺序输出最高分不低于17的学生的名字。

::: solution
```python
marks = {"Ana": [14, 17, 15], "Ben": [9, 12, 16], "Cy": [20, 18, 19]}
best = {}
for name, their_marks in marks.items():
    best[name] = max(their_marks)
print(best)
for name in sorted(best):
    if best[name] >= 17:
        print(name)
```

输出：

```text
{'Ana': 17, 'Ben': 16, 'Cy': 20}
Ana
Cy
```
:::
:::

::: exercise 背包游戏 {level=3}
一个游戏用字典保存玩家的背包，从物品名称对应到拥有的数量。编写函数 `pick_up(inventory, item)`，把 `item` 增加一个（如果是新物品，就从1开始）；再编写函数 `use(inventory, item)`，减少一个，数量变成0时删除这个键；如果玩家没有这件物品，就返回 `False`，什么也不改变。用下面的顺序测试：捡起药水两次、钥匙一次，使用药水，使用钥匙，再使用一次钥匙。

::: solution
```python
def pick_up(inventory, item):
    inventory[item] = inventory.get(item, 0) + 1

def use(inventory, item):
    if item not in inventory:
        return False
    inventory[item] = inventory[item] - 1
    if inventory[item] == 0:
        inventory.pop(item)
    return True

bag = {}
pick_up(bag, "药水")
pick_up(bag, "药水")
pick_up(bag, "钥匙")
print(bag)
print(use(bag, "药水"), bag)
print(use(bag, "钥匙"), bag)
print(use(bag, "钥匙"), bag)
```

输出：

```text
{'药水': 2, '钥匙': 1}
True {'药水': 1, '钥匙': 1}
True {'药水': 1}
False {'药水': 1}
```

和列表一样，传给函数的字典由函数和调用者共用，所以 `pick_up` 和 `use` 直接修改 `bag` 本身，不需要返回它。`use` 返回 `True` 或 `False`，说明是否成功，这样游戏就可以告诉玩家“你没有钥匙！”。
:::
:::
