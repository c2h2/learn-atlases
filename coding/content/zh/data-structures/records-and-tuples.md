一所学校把一次测验的成绩存放在两个列表里：一个是姓名，一个是分数，`names[i]` 得了 `marks[i]` 分。一天下午，有人想把分数从高到低排列，就写了 `marks.sort(reverse=True)`。程序仍然能运行，但从此以后，它输出的每一份报告都是错的：

```python
names = ["Ava", "Ben", "Chloe", "Dev"]
marks = [62, 48, 75, 55]
names.sort()                 # 有人给一个列表排序……（本来就是字母顺序）
marks.sort(reverse=True)     # ……又有人给另一个列表排序，从高到低
for i in range(len(names)):
    print(names[i], marks[i])
```

输出：

```text
Ava 75
Ben 62
Chloe 55
Dev 48
```

Chloe 得了 $75$ 分，程序现在却把它算在 Ava 名下。程序里没有任何地方说明 `names[2]` 和 `marks[2]` 属于同一个人；这种联系只存在于程序员的脑子里，而一行看似无害的代码就把它破坏了。像这样靠位置保持对应的列表叫做**平行数组**，它们很脆弱。

解决的办法是把一名学生的所有信息都放*在一个值里*：一条**记录**。本章介绍 Python 提供的几种建立记录的方法——元组、具名元组、字典和数据类——它们各自适合做什么，以及对本课程中每一种数据结构都很重要的一个性质：一个值在创建之后能不能改变。

## 记录与字段

::: definition 记录与字段 {#def-record}
**记录**是由一组固定的、有名字的部分组成的单个值，这些部分叫做**字段**，可以是不同的类型。一条记录描述一个事物——一名学生、一本书、地图上的一个点——每个字段存放关于它的一项事实。
:::

记录和数组都由若干部分组成，但它们在两个方面正好相反。数组的元素都是*同一种*类型，用程序运行时计算出来的*数字*来选取（`marks[i]`），而且可以有任意多个。记录的字段可以是*不同的*类型，用写在程序里的*名字*来选取（`pupil.mark`），而且字段的集合是固定的。数据库或电子表格中的表把两者结合在一起：每一行是一条记录，而整张表是由行组成的数组。

考试机构和教科书在伪代码中写记录类型时，会列出各个字段及其类型。按本课程使用的风格，写法如下：

```text
RECORD Pupil
    name : String
    form : String
    mark : Integer
ENDRECORD

ava ← Pupil("Ava", "10B", 62)
OUTPUT ava.mark          // 62
ava.mark ← ava.mark + 3
```

圆点用来选取字段：`ava.mark` 就是“记录 `ava` 的 `mark` 字段”。Python 有好几种写法，我们依次来看。

## 元组

最简单的一种你已经用过了。**元组**是写在圆括号里的一串值，比如 `(3, 4)` 或 `("Ava", "10B", 62)`。它像列表一样让元素保持顺序，也可以用下标访问，但与列表不同的是，它永远不能改变。

::: definition 可变与不可变 {#def-mutable}
如果一个值在创建之后可以就地改变，它就是**可变的**；如果不能，它就是**不可变的**。列表、字典和集合是可变的。数字、字符串和元组是不可变的：对它们的操作会产生*新的*值，而原来的值保持不动。
:::

元组是 Python 中天然的轻量级记录：字段个数固定，顺序固定，类型可以不同。括号往往可以省略，而且可以用一次赋值把元组**解包**到几个单独的变量中。

::: example 返回两个值 {#ex-tuple}
编写一个函数，同时返回列表的最小值和最大值，并用元组存储一条图书记录。
::: solution
函数只能返回一个值，但这个值可以是一个元组。

```python
def min_max(values):
    smallest, largest = values[0], values[0]
    for v in values[1:]:
        if v < smallest:
            smallest = v
        if v > largest:
            largest = v
    return smallest, largest          # 一个元组，装着两个值

result = min_max([7, 3, 9, 4])
print(result, type(result).__name__)
low, high = min_max([7, 3, 9, 4])     # 把元组解包到两个名字
print(low, high)

book = ("玻璃灯塔", "M. Okafor", 2019)
title, author, year = book
print(title, "出版于", year)
print(book[1])
book[2] = 2020
```

输出：

```text
(3, 9) tuple
3 9
玻璃灯塔 出版于 2019
M. Okafor
Traceback (most recent call last):
  ...
TypeError: 'tuple' object does not support item assignment
```

最后一行显示了不可变性的作用：元组的字段不能重新赋值。要“改变”年份，就必须建立一个新元组：`book = (book[0], book[1], 2020)`。
:::
:::

同样的解包也解释了大家熟悉的交换写法 `a, b = b, a`。右边先用*旧的*值建立元组 `(b, a)`，然后才把它的两个部分分别赋给 `a` 和 `b`。

元组作为记录有一个弱点：字段没有名字。在一个很长的程序里，`book[2]` 完全看不出它是什么；如果以后有人在中间加了一个字段——比如出版社——它后面的每个下标的含义都会悄悄改变。元组最适合用于从位置就能看出含义的小记录：坐标 `(x, y)`、颜色 `(red, green, blue)`、只在几行代码里使用的一对 `(name, mark)`。

## 具名元组

**具名元组**是字段还带有名字的元组。你先给出类型名和字段名列表，定义一个新类型；然后就可以创建这种类型的记录，并按名字或按位置读取字段。

```python
from collections import namedtuple

Book = namedtuple("Book", ["title", "author", "year"])

b = Book("玻璃灯塔", "M. Okafor", 2019)
print(b)
print(b.title, b.year)
print(b[2])                       # 仍然是元组：按位置也可以
b2 = b._replace(year=2020)        # 一条新记录；b 不变
print(b2.year, b.year)
```

输出：

```text
Book(title='玻璃灯塔', author='M. Okafor', year=2019)
玻璃灯塔 2019
2019
2020 2019
```

具名元组保留了元组的所有优点——小巧、快速、不可变、可以解包——又增加了易读的字段名和清楚的输出形式。因为它是不可变的，`_replace` 并不改变 `b`，而是返回一条有一个字段不同的新记录。（开头的下划线只是为了让这个方法名不会与字段名冲突。）

## 把字典用作记录

字典把键映射到值（[[python-2/dictionaries]]），所以以字段名为键的字典就可以当作记录使用：

```python
pupil = {"name": "Ava", "form": "10B", "mark": 62}
print(pupil["name"], pupil["mark"])
pupil["mark"] = 65                # 字典是可变的
pupil["makr"] = 70                # 拼写错误：Python 悄悄添加了一个新字段
print(pupil)
print(pupil.get("email", "没有邮箱"))
```

输出：

```text
Ava 62
{'name': 'Ava', 'form': '10B', 'mark': 65, 'makr': 70}
没有邮箱
```

用字典作记录很灵活：它是可变的，字段可以添加也可以省略，而且它正是 `json` 模块读写的形式（[[programming-techniques/data-formats]]），所以来自文件或网络的数据常常就是这个样子。这种灵活性也带来了第四行所显示的危险。字段没有固定的清单，所以拼错的键不会引起错误：它会创建一个永远没有人读取的字段，而真正的分数仍是 $65$。读取拼错的键，比如对没有这个键的记录使用 `pupil["makr"]`，确实会引发 `KeyError`——但只有运行到那一行时才会发生，也许是几个月以后。

## 数据类

对于在整个程序中到处出现的记录，Python 最好的工具是**数据类**。你写一个小小的类，列出各个字段及其类型，其余的由 Python 生成：构造方法、易读的输出形式，以及逐个字段比较的相等判断。

```python
from dataclasses import dataclass

@dataclass
class Pupil:
    name: str
    form: str
    mark: int = 0                  # 默认值

a = Pupil("Ava", "10B", 62)
b = Pupil("Ben", "10C")
print(a)
print(b.mark)
a.mark += 3                        # 字段可以改变
print(a.mark)
print(a == Pupil("Ava", "10B", 65))
```

输出：

```text
Pupil(name='Ava', form='10B', mark=62)
0
65
True
```

类前面的 `@dataclass` 这一行是一个*装饰器*：它让 Python 加上自动生成的方法。注解 `str` 和 `int` 说明每个字段应当是什么类型；程序运行时 Python 并不强制执行它们，但编辑器和检查工具会，而且它们让这个记录类型读起来几乎与伪代码 `RECORD Pupil … ENDRECORD` 一样。一般的类和对象是[[object-oriented-programming]]的主题；在这里，类只用作记录类型。

数据类默认是可变的。写成 `@dataclass(frozen=True)`，它的记录就像具名元组一样不可变：

```python
from dataclasses import dataclass

@dataclass(frozen=True)
class Point:
    x: int
    y: int

p = Point(3, 4)
visited = {p, Point(0, 0)}        # 冻结的记录可以放进集合
print(Point(3, 4) in visited)
p.x = 5
```

输出：

```text
True
Traceback (most recent call last):
  ...
dataclasses.FrozenInstanceError: cannot assign to field 'x'
```

为什么冻结的点可以放进集合？这正是下一节的主题。

## 为什么不可变性很重要

记录是否可变，在两种情形下很重要：两个名字指向同一条记录时，以及把记录用作键时。

### 共享的引用

在 Python 中，变量存放的是指向值的*引用*，而不是值本身（[[data-structures/arrays-and-lists]]）。把一个变量赋给另一个变量，复制的是引用，所以两个名字随后指向同一条记录。

::: example 两个名字，一条记录 {#ex-alias}
预测输出。

```python
a = {"name": "Ava", "mark": 62}
b = a                      # b 是同一条记录的另一个名字
c = dict(a)                # c 是一份副本
b["mark"] = 99
print(a["mark"], b["mark"], c["mark"])
```
::: solution
`a` 和 `b` 指向同一个字典；`c` 指向内容相同的一个新字典。通过 `b` 改变记录，从 `a` 也能看到，但从 `c` 看不到。

```text
99 99 62
```

对不可变的记录，这种意外不会发生：谁也不能就地改变它，所以有多少个名字指向它都没有关系。任何“改变”都会建立一条新记录，只有被赋值的那个名字才能看到它。
:::
:::

这就是支持不可变记录的主要理由：它们可以**安全地共享**。接收具名元组的函数可以确信，程序的其他部分不会在它背后改变这条记录，它自己也不会不小心改变调用者的数据。当一条记录确实会随时间变化——玩家的得分、银行账户的余额——并且分许多小步更新时，可变的记录是正确的选择；每一步都建立一条新记录会很笨拙。

::: warning 复制列表并不会复制其中的记录
`list(pupils)`、`pupils.copy()` 和 `pupils[:]` 会建立一个新列表，但它存放的是指向**同一批**记录对象的引用。这叫做**浅拷贝**。通过一个列表改变某条记录，在另一个列表中它也会改变；只有添加或删除整条记录时，才只影响一个列表。要把记录也一起复制，就建立新的记录（`[dict(p) for p in pupils]`），或者使用 `copy.deepcopy`。如果记录是不可变的，这个问题根本不会出现，这也是在不需要改变数据时优先选用不可变记录的又一个理由。
:::

### 可哈希的值

字典和集合查找键的速度极快——无论有多少个键，大约只要一步。[[data-structures/hash-tables]]解释了其中的原理：每个键被转换成一个数，即它的**哈希值**，这个数说明应当到表中的哪个地方去找。要让这种办法行得通，键在表中时，它的哈希值就绝不能改变；如果键可以就地改变，它就会待在错误的位置上，再也找不到了。

::: theorem 只有可哈希的值才能作键 {#thm-hashable}
一个值只有是**可哈希的**，才能作为字典的键或集合的元素：它的哈希值可以计算出来，并且永远不变。在 Python 中，数字、字符串、所有元素都可哈希的元组、由可哈希的值组成的具名元组，以及冻结的数据类，都是可哈希的。列表、字典、集合和普通的（可变的）数据类不是，试图把它们用作键会引发 `TypeError: unhashable type`。
:::

元组只有在里面的每样东西都可哈希时才是可哈希的，因为元组的不可变性管不到它所指向的对象的内部：

```python
team = ("红队", ["Ava", "Ben"])     # 一个装着列表的元组
team[1].append("Chloe")             # 元组不能变，列表可以
print(team)
try:
    print(hash(team))
except TypeError as e:
    print("TypeError:", e)
```

输出：

```text
('红队', ['Ava', 'Ben', 'Chloe'])
TypeError: unhashable type: 'list'
```

用元组作键非常有用：以 `(row, column)` 为键的字典可以存储稀疏的网格，由 `(x, y)` 点组成的集合可以记录机器人到过哪里（习题8），以 `(from_station, to_station)` 为键的字典可以存储时刻表中的距离。

::: quiz
下面哪些可以用作 Python 字典的键？选出所有正确的选项。
- [x] `(3, 4)`
- [ ] `[3, 4]`
- [x] `("Ava", (10, "B"))`
- [ ] `("Ava", ["10B"])`
- [x] `"10B"`
::: solution
字符串和由可哈希的值组成的元组是可哈希的。列表不是，包含列表的元组也不是：它的哈希值会依赖于列表的内容，而内容可能改变。
:::
:::

## 选择记录类型

建立记录的四种方法各有用武之地。下图按两个性质给它们分类：记录是否**可变**，以及它的字段是否有**名字**。

::: widget venn
sets: 2
expr: 有名字 - 可变
labels: 有名字; 可变
caption: 把每种记录类型放进一个区域。普通元组不可变，字段没有名字（在两个圆之外）。用作记录的列表可变，字段没有名字（只在“可变”中）。字典和普通的数据类字段有名字，而且可变（重叠部分）。具名元组和冻结的数据类字段有名字，而且不可变（阴影区域，有名字 − 可变）。对不会改变的数据，阴影区域通常是最安全的选择。输入“可变 - 有名字”，看看列表在哪里。
:::

| | 选取字段的方式 | 可变吗？ | 可哈希吗？ | 适合 |
|---|---|---|---|---|
| 元组 | 位置 | 否 | 元素都可哈希时是 | 含义明显的小记录；返回多个值；字典的键 |
| 具名元组 | 名字或位置 | 否 | 元素都可哈希时是 | 易读的不可变记录；从文件读取的行 |
| 字典 | 键（任意字符串） | 是 | 否 | 来自 JSON 或网络的灵活数据；字段会变化的数据 |
| 数据类 | 名字 | 是；用 `frozen=True` 时否 | 仅在冻结时是 | 程序中主要的记录类型 |

一条经验法则：对会在许多地方使用的记录类型，从数据类开始，并且除非记录确实会改变，否则就把它冻结；对固定的小组合，使用元组或具名元组；把字典留给事先不知道有哪些字段的数据。

## 记录的数组

大多数真实的数据是同一种类型的许多条记录：班级名单、图书馆目录、赛程表。在 Python 中，这就是一个由记录组成的列表；本章开头的平行数组错误也随之消失，因为每条记录无论移动到哪里，都带着自己的全部字段。

在看完整的程序之前，先在小规模上看看核心思想，这里每条记录都存为普通的元组 `(name, mark)`（下面的程序跟踪器不能运行类，所以用元组）。观察 `best` 怎样指向一整条记录，这样姓名和分数就永远不会分开。

::: widget tracer
code: pupils = [("Ava", 62), ("Ben", 48), ("Chloe", 75), ("Dev", 55)] | best = pupils[0] | for p in pupils: |     if p[1] > best[1]: |         best = p | print(best[0], best[1])
vars: p; best
caption: 找出分数最高的记录。单步执行并观察 best：它从 Ava 的记录变成 Chloe 的记录，而第4行的比较始终只看字段1，也就是分数。为什么用 best = pupils[0] 开始就可以，而不用从分数0开始？（想一想每个分数都是负数的测验。）
:::

::: algorithm 找出某字段最大的记录 {#alg-max-record}
```text
FUNCTION MaxBy(records, field)
    best ← records[0]
    FOR EACH r IN records
        IF r.field > best.field THEN
            best ← r
        ENDIF
    ENDFOR
    RETURN best
ENDFUNCTION
```
列表不能是空的。走一遍，每条记录比较一次：$O(n)$。
:::

::: example 班级名单 {#ex-class-list}
用数据类记录存储四名学生。找出最高分以及谁得了最高分，按分数从高到低输出全班，并算出每个班的平均分。
::: solution
```python
from dataclasses import dataclass

@dataclass
class Pupil:
    name: str
    form: str
    mark: int

pupils = [
    Pupil("Ava", "10B", 62),
    Pupil("Ben", "10C", 48),
    Pupil("Chloe", "10B", 75),
    Pupil("Dev", "10C", 55),
]

# 最高分，以及谁得了最高分
best = pupils[0]
for p in pupils:
    if p.mark > best.mark:
        best = p
print("最高分：", best.name, best.mark)

# 从高到低；同分的（这里没有）会保持原来的顺序
for p in sorted(pupils, key=lambda p: p.mark, reverse=True):
    print(f"{p.name:6}{p.form:5}{p.mark}")

# 每个班的平均分
totals = {}
counts = {}
for p in pupils:
    totals[p.form] = totals.get(p.form, 0) + p.mark
    counts[p.form] = counts.get(p.form, 0) + 1
for form in sorted(totals):
    print(form, totals[form] / counts[form])
```

输出：

```text
最高分： Chloe 75
Chloe 10B  75
Ava   10B  62
Dev   10C  55
Ben   10C  48
10B 68.5
10C 51.5
```

第一部分就是[[#alg-max-record]]。排序使用了**键函数**（[[programming-techniques/higher-order-functions]]）：`sorted` 按 `p.mark` 比较记录，但移动的是整条记录，所以姓名和分数始终在一起。求平均分用了两个以班级为键的字典：$(62 + 75)/2 = 68.5$，$(48 + 55)/2 = 51.5$。
:::
:::

::: example 从平行数组到记录 {#ex-zip}
修好本章开头的程序：把平行的列表变成由 `(name, mark)` 元组组成的列表，并按分数从高到低排序。
::: solution
`zip` 同时沿着两个列表前进，把相同位置上的元素配成对，这正是平行列表所依赖的那种联系。

```python
names = ["Ava", "Ben", "Chloe", "Dev"]
marks = [62, 48, 75, 55]
records = list(zip(names, marks))
records.sort(key=lambda r: r[1], reverse=True)
for name, mark in records:
    print(name, mark)
```

输出：

```text
Chloe 75
Ava 62
Dev 55
Ben 48
```

一旦有了记录，每个姓名就都跟着自己的分数一起移动。`for name, mark in records` 这一行在循环的过程中把每个元组解包。
:::
:::

记录在内存中是怎样摆放的？在 C 这样的语言中，记录（`struct`）是一块内存，各字段一个接一个地排在固定的偏移量处：如果一条学生记录有20字节的姓名、4字节的班级和4字节的分数，那么分数总是在距记录开头 $24$ 个字节的地方。由这样的记录组成的数组是一长块内存，`pupils[i].mark` 的地址是 $b + i \times 28 + 24$——也就是[[data-structures/arrays-and-lists#thm-address]]中的数组规则，以记录的大小作为元素的大小，再加上字段的偏移量。Python 的记录是通过引用访问的对象，所以列表存放的是引用，每条记录都在别处，但思想是一样的：按名字找到一个字段花费常数时间。

::: quiz
列表 `pupils` 存放着数据类记录（没有冻结）。在 `backup = list(pupils)` 之后，程序运行 `pupils[0].mark = 0`。现在 `backup[0].mark` 是什么？
- [ ] 原来的分数，因为 `backup` 是一份副本
- [x] `0`，因为两个列表指向同一批记录对象
- [ ] 出错，因为 `backup` 不能改变
::: solution
`list(pupils)` 是浅拷贝：一个存放着相同引用的新列表。`pupils[0]` 和 `backup[0]` 是同一个对象，所以从两边都能看到这个改变。如果程序是把记录替换掉，即 `pupils[0] = Pupil(...)`，`backup` 里就仍然是旧的那条。
:::
:::

::: history
商业计算使记录有了核心地位。COBOL 语言由计算机制造商和用户组成的委员会在1959年设计，并受到格蕾丝·霍珀（Grace Hopper）更早的 FLOW-MATIC 语言的影响。它把文件描述为一系列记录，每条记录又分成有名字、有规定大小的字段，写在程序中单独的数据部（DATA DIVISION）里——这样，不是程序员的人也能阅读和检查工资记录的格式。后来的语言用别的名称保留了这一思想：Pascal 中的*记录*，C 中的*结构体*（`struct`）。Python 在2.6版（2008年）的标准库中加入了具名元组，在 Python 3.7（2018年）中加入了由埃里克·史密斯（Eric V. Smith）提议的数据类。
:::

## 接下来学什么

记录是后面各种结构的基本构件。链表（[[data-structures/linked-lists]]）的**结点**是有两个字段的记录：一个值，以及指向下一个结点的引用。树（[[data-structures/trees]]）的结点是含有一个值和若干指向子结点的引用的记录。哈希表（[[data-structures/hash-tables]]）解释了键为什么必须是可哈希的，并且以记录的某个字段为键来存储记录。在下一章[[data-structures/stacks]]中，我们回到序列，并规定列表只能在一端改变。带有自己行为的记录——有检查和更新字段的方法——是[[object-oriented-programming]]的主题；而存放在磁盘上、按字段查找的记录表，是[[databases-and-sql]]的主题。

::: summary
- **记录**把一组固定的、有名字的**字段**组合在一起，字段的类型可以不同，共同描述一个事物；记录的数组可以取代脆弱的**平行数组**。
- **元组**是按位置选取字段的不可变记录；它可以解包（`x, y = point`），并让函数返回多个值。
- **具名元组**给元组加上字段名；**字典**是灵活的可变记录，但会悄悄接受拼错的键；**数据类**清楚地声明一种记录类型的字段，`frozen=True` 使它不可变。
- **不可变**的值不能就地改变，所以可以在程序的各部分之间安全地共享；可变的记录适合确实会变化的数据。
- 复制由记录组成的列表是**浅拷贝**：两个列表共享同一批记录对象。
- 只有**可哈希**的值（数字、字符串、由可哈希的值组成的元组、冻结的数据类）才能作字典的键或集合的元素。
:::

## 习题

::: exercise 交换并更新 {level=1}
这个程序输出什么？

```python
a, b = 3, 7
a, b = b, a + b
print(a, b)
```
::: solution
先用旧的值计算右边：`(7, 3 + 7)`，即 `(7, 10)`。然后 `a` 变成 $7$，`b` 变成 $10$。它输出 `7 10`。
:::
:::

::: exercise 一个具名元组 {level=1 check="13"}
这个程序输出什么数？（填写这个数。）

```python
from collections import namedtuple
Point = namedtuple("Point", ["x", "y"])
p = Point(3, 4)
q = p._replace(x=10)
print(p.x + q.x)
```
::: solution
`_replace` 返回一个新的点 `Point(x=10, y=4)`，而 `p` 保持不变，所以 `p.x` 仍然是 $3$。程序输出 $3 + 10 = 13$。
:::
:::

::: exercise 记录还是数组？ {level=1}
对下面每组数据，说说它更适合存为记录（固定的、有名字的字段）还是数组（任意多个同类元素），并建议一种 Python 类型。(a) 一部电影的片名、导演、年份和片长。(b) 一个电影节上所有电影的片长。(c) 一种颜色的红、绿、蓝三个值。(d) 一幅图像的一行中所有像素的颜色。
::: solution
(a) 记录：四个不同类型的字段，描述一部电影；用数据类，如果不会改变，也可以用具名元组。(b) 数组：任意多个同类的值；用由数字组成的列表。(c) 记录，不过是很小的记录，而且各个位置的含义是约定俗成的：通常选用元组 `(r, g, b)`。(d) 记录的数组：由 `(r, g, b)` 元组组成的列表。
:::
:::

::: exercise 浅拷贝 {level=2}
预测输出，然后加以解释。

```python
pupils = [{"name": "Ava", "mark": 62}, {"name": "Ben", "mark": 48}]
backup = list(pupils)          # 列表的一份副本……
pupils[0]["mark"] = 0
pupils.append({"name": "Chloe", "mark": 75})
print(len(backup), backup[0]["mark"])
```
::: solution
它输出 `2 0`。`list(pupils)` 建立一个新列表，其中的引用指向同样的两个字典。改变 Ava 的分数，改变的是两个列表都指向的那一个字典，所以 `backup[0]["mark"]` 是 `0`。追加 Chloe 只改变列表 `pupils`；`backup` 仍然只有两个元素。要得到一份不受这两种改变影响的备份，就要把记录也复制下来：`backup = [dict(p) for p in pupils]`。
:::
:::

::: exercise 谁及格了？ {level=2}
`results` 是由 `(name, mark)` 元组组成的列表。编写函数 `passed(records, pass_mark)`，返回分数不低于 `pass_mark` 的学生的**姓名**列表，分数最高的在最前面。用 `[("Ava", 62), ("Ben", 48), ("Chloe", 75), ("Dev", 55), ("Eli", 50)]` 测试它，及格分数为 $50$。
::: solution
```python
results = [("Ava", 62), ("Ben", 48), ("Chloe", 75), ("Dev", 55), ("Eli", 50)]

def passed(records, pass_mark):
    good = [r for r in records if r[1] >= pass_mark]
    good.sort(key=lambda r: r[1], reverse=True)
    return [name for name, mark in good]

print(passed(results, 50))
```

输出：

```text
['Chloe', 'Ava', 'Dev', 'Eli']
```

Eli 正好得 $50$ 分，他及格了，因为条件用的是 `>=`：这是一个值得特意测试的边界情况（[[python-2/testing-your-code]]）。这个函数先筛选，再给较短的列表排序，并且返回的是新列表，`results` 保持不变。
:::
:::

::: exercise 找出错误 {level=2}
一位程序员把体育馆的预订存为由元组 `(day, hour, club)` 组成的列表。为了把象棋社的预订从 $16$ 点改到 $17$ 点，他写了

```python
bookings = [("周一", 16, "象棋"), ("周二", 15, "柔道")]
for b in bookings:
    if b[2] == "象棋":
        b[1] = 17
```

会发生什么？应该怎样写？
::: solution
程序停下来，报告 `TypeError: 'tuple' object does not support item assignment`，因为元组是不可变的。有两种好的改法。一种是让元组保持不可变，在列表中**替换**这条记录：

```python
for i in range(len(bookings)):
    day, hour, club = bookings[i]
    if club == "象棋":
        bookings[i] = (day, 17, club)
```

另一种是，如果预订经常变动，就使用可变的记录类型，例如带有字段 `day`、`hour` 和 `club` 的数据类 `Booking`，并写成 `b.hour = 17`。注意，给循环变量重新赋值，即 `b = (b[0], 17, b[2])`，是*不行的*：它改变的是 `b` 指向什么，而不是列表里存放的内容。
:::
:::

::: exercise 记录中的拼写错误 {level=3}
运行这个程序并解释输出。然后解释 `slots=True` 使情况发生了什么变化。

```python
from dataclasses import dataclass

@dataclass
class Pupil:
    name: str
    mark: int

p = Pupil("Ava", 62)
p.makr = 70                  # 拼写错误
print(p)

@dataclass(slots=True)
class SafePupil:
    name: str
    mark: int

q = SafePupil("Ava", 62)
try:
    q.makr = 70
except AttributeError as e:
    print("AttributeError:", e)
```
::: solution
输出：

```text
Pupil(name='Ava', mark=62)
AttributeError: 'SafePupil' object has no attribute 'makr' and no __dict__ for setting new attributes
```

普通的 Python 对象把属性保存在一个隐藏的字典里，所以——与用字典作记录时完全一样——给拼错的名字赋值，会悄悄创建一个新属性。更糟的是，输出的形式只显示声明过的字段，所以多出来的 `makr` 根本不会出现，而分数仍然是 $62$。使用 `slots=True`（Python 3.10及以后的版本）时，对象只在固定的位置存放声明过的字段，就像 C 的 `struct` 一样，没有存放新属性的字典；拼写错误会立刻在出错的那一行报告出来。（错误信息的确切措辞在不同的 Python 版本中略有不同。）带 slots 的记录使用的内存也更少，当程序存有几百万条记录时，这一点很重要。
:::
:::

::: exercise 机器人到过哪里？ {level=3 check="8"}
一个机器人从 $(0, 0)$ 出发，每次移动一格：`N` 使 $y$ 加 $1$，`S` 使它减 $1$，`E` 使 $x$ 加 $1$，`W` 使它减 $1$。编写一个函数，用由 `(x, y)` 元组组成的集合，返回机器人到过的**不同**格子的个数，起点也算在内。路线 `NNESSWWN` 到过多少个不同的格子？（填写数字。）
::: solution
```python
def squares_visited(moves):
    x, y = 0, 0
    seen = {(x, y)}                      # 由 (x, y) 元组组成的集合
    step = {"N": (0, 1), "S": (0, -1), "E": (1, 0), "W": (-1, 0)}
    for m in moves:
        dx, dy = step[m]
        x, y = x + dx, y + dy
        seen.add((x, y))
    return len(seen)

print(squares_visited("NNESSWWN"))
print(squares_visited("NESW"))
```

输出：

```text
8
4
```

路线 `NNESSWWN` 经过 $(0,1)$、$(0,2)$、$(1,2)$、$(1,1)$、$(1,0)$，回到 $(0,0)$，再到 $(-1,0)$ 和 $(-1,1)$：$9$ 个位置中有 $8$ 个不同的格子，因为起点到过两次。集合对每个格子只存一次。这种办法之所以可行，完全是因为由数字组成的元组是可哈希的；列表 `[x, y]` 不能放进集合。每次 `add` 和每次判断是否在集合中，平均大约花一步（[[data-structures/hash-tables]]），所以对有 $n$ 次移动的路线，这个函数是 $O(n)$；而如果把格子保存在列表里，每次添加之前用 `in` 检查，就会是 $O(n^2)$。
:::
:::
