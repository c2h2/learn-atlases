一个班刚做完一次拼写测验，老师把成绩输入到了一个列表里：

```python
scores = [14, 18, 9, 20, 15, 11, 17]
```

凭着在[[python-1/lists]]中学到的知识，你已经能用 `append` 添加一个成绩，遍历这个列表，求出总分或最高分。但老师想知道的更多。最好的三个成绩是多少？成绩按顺序排起来是什么样子？哪些成绩是最先输入的，哪些是最后输入的？有没有满分20分？如果我们复制这个列表，在副本上试着改一改，原来的列表会不会安然无恙？

只要知道了合适的工具，每个问题都只需一两行代码。这一章补上我们第一次学列表时跳过的部分：取出列表一部分的**切片**，最有用的**列表方法**，用 **`in`** 判断成员，用来表示网格和表格的**列表的列表**，还有一个重要的意外——当两个变量指向*同一个*列表时会发生什么。

## 从两头数的下标，以及切片 {#sec-slices}

还记得吗，列表的元素从0开始编号。Python 还允许你用负数从**末尾**开始数：`scores[-1]` 是最后一个元素，`scores[-2]` 是它前面的一个，依此类推。

| 元素 | 14 | 18 | 9 | 20 | 15 | 11 | 17 |
|---|---|---|---|---|---|---|---|
| 下标 | 0 | 1 | 2 | 3 | 4 | 5 | 6 |
| 负下标 | −7 | −6 | −5 | −4 | −3 | −2 | −1 |

所以 `scores[0]` 是14，`scores[6]` 和 `scores[-1]` 都是17，`scores[-2]` 是11。有了负下标，取最后一个元素时就不用写 `scores[len(scores) - 1]` 了。

要一次取出几个元素，我们使用**切片**。你在[[python-1/strings]]中见过字符串的切片；列表的切片用法完全一样。

::: definition 切片 {#def-slice}
**切片** `items[start:stop]` 是一个新列表，包含 `items` 中从下标 `start` 开始、**直到但不包括**下标 `stop` 的元素。如果省略 `start`，切片从列表开头开始；如果省略 `stop`，就一直到末尾。还可以写第三个数：`items[start:stop:step]`，表示每隔 `step` 个位置取一个元素。取切片从不改变原来的列表。
:::

::: example 给成绩切片 {#ex-slices}
预测每一行输出。

```python
scores = [14, 18, 9, 20, 15, 11, 17]
print(scores[1:4])
print(scores[:3])
print(scores[4:])
print(scores[-2:])
print(scores[::2])
print(scores[::-1])
print(scores)
```

::: solution
输出：

```text
[18, 9, 20]
[14, 18, 9]
[15, 11, 17]
[11, 17]
[14, 9, 15, 17]
[17, 11, 15, 20, 9, 18, 14]
[14, 18, 9, 20, 15, 11, 17]
```

- `scores[1:4]` 取下标1、2和3——它在4*之前*停下。
- `scores[:3]` 是前三个元素，`scores[4:]` 是从下标4到末尾的全部元素。
- `scores[-2:]` 从倒数第二个开始：最后两个元素。
- `scores[::2]` 从下标0开始，每隔一个取一个（下标0、2、4、6）。
- `scores[::-1]` 倒着走完整个列表，所以结果是反过来的列表。
- 最后一行说明，这些切片都没有改变 `scores`。
:::
:::

::: theorem 切片中有多少个元素 {#thm-slice-length}
如果 `0 <= start <= stop <= len(items)`，那么切片 `items[start:stop]` 恰好包含 `stop - start` 个元素。特别地，`items[:n]` 是前 `n` 个元素，`items[n:]` 是其余的全部元素，所以两者合起来就是整个列表。
:::

::: proof
切片包含的元素，下标是 `start`、`start + 1`、……、`stop - 1`。数一数：从 `start` 到 `stop - 1`，共有 `(stop - 1) - start + 1 = stop - start` 个整数。切片 `items[:n]` 包含下标0到 `n - 1`，`items[n:]` 包含从 `n` 到末尾的下标，所以每个下标恰好在其中一个切片里。
:::

这条“直到但不包括”的规则和 `range(start, stop)` 的一样，理由也一样：长度用一次简单的减法就能算出来，在某一点切开时也不需要 `+ 1` 或 `- 1`。切片还很宽容。`scores[5:100]` 得到 `[11, 17]`——切片到列表末尾就停下——而单独写 `scores[100]` 则会引起 `IndexError`（下标错误）。

::: quiz
设 `letters = ["a", "b", "c", "d", "e"]`，`letters[1:3]` 是什么？
- [ ] `["a", "b", "c"]`
- [x] `["b", "c"]`
- [ ] `["b", "c", "d"]`
- [ ] `["c", "d"]`
::: solution
切片从下标1（`"b"`）开始，在下标3*之前*停下，所以有$3 - 1 = 2$个元素：`["b", "c"]`。
:::
:::

## 列表的方法 {#sec-methods}

**方法**是属于某个值的函数，用一个点来调用：`scores.append(12)`。你已经用过 `append` 和 `remove`。下面是你最常用到的列表方法和函数。表中的 `items` 是任意一个列表。

| 代码 | 作用 | 返回 |
|---|---|---|
| `items.append(x)` | 把 `x` 添加到末尾 | `None` |
| `items.insert(i, x)` | 把 `x` 放在下标 `i` 处，后面的元素依次后移 | `None` |
| `items.pop()` | 删除最后一个元素 | 被删除的元素 |
| `items.pop(i)` | 删除下标 `i` 处的元素 | 被删除的元素 |
| `items.remove(x)` | 删除第一个等于 `x` 的元素（没有则出错） | `None` |
| `items.index(x)` | 找出第一个 `x` 的下标（没有则出错） | 一个数 |
| `items.count(x)` | 数出有多少个元素等于 `x` | 一个数 |
| `items.sort()` | 把列表从小到大排好；`items.sort(reverse=True)` 则从大到小 | `None` |
| `items.reverse()` | 把顺序反过来 | `None` |
| `len(items)`、`sum(items)`、`min(items)`、`max(items)` | 长度、总和、最小值、最大值 | 一个数 |
| `sorted(items)` | 生成一个**新的**排好序的列表，`items` 不变 | 一个新列表 |

看最后一列。`append`、`sort` 和 `reverse` 这样的方法**就地修改列表**，并返回 `None`；它们不会交回一个新列表。`sorted` 正好相反：它不动原来的列表，返回一个排好序的副本。

::: example 最好的三个成绩 {#ex-top-three}
找出最好的三个成绩、最低的成绩，以及排好序的成绩，同时不丢失输入时的顺序。

::: solution
```python
scores = [14, 18, 9, 20, 15, 11, 17]
in_order = sorted(scores)
print("排好序：", in_order)
print("最低分：", in_order[0])
best = sorted(scores, reverse=True)
print("前三名：", best[:3])
print("输入顺序：", scores)
```

输出：

```text
排好序： [9, 11, 14, 15, 17, 18, 20]
最低分： 9
前三名： [20, 18, 17]
输入顺序： [14, 18, 9, 20, 15, 11, 17]
```

`sorted` 每次都给出一个新列表，所以 `scores` 没有变——这在这里很有用，因为输入的顺序可能很重要（它也许和另一个列表中名字的顺序相对应）。先从大到小排序，再切出前三个，是得到“前三名”的简洁办法。
:::
:::

::: warning sort() 交回的是 None
因为 `sort` 就地修改列表并返回 `None`，下面这一行是个错误：

```python
scores = [14, 18, 9]
scores = scores.sort()
print(scores)
```

输出：

```text
None
```

列表*确实*排好序了，但接着 `scores` 被设为 `sort()` 返回的值，也就是 `None`，排好序的列表就丢了。应当单独写一行 `scores.sort()`（给列表本身排序），或者写 `ordered = sorted(scores)`（得到一个排好序的副本）。`append`、`insert`、`remove` 和 `reverse` 也是一样：绝不要写 `items = items.append(x)`。
:::

::: example 小卖部前的队伍 {#ex-queue}
逐行跟踪这个列表，然后与输出核对。

```python
queue = ["小艾", "小贝", "小凯"]
queue.append("小德")
queue.insert(1, "小伊")
print(queue)
served = queue.pop(0)
print(served, "买好了")
queue.remove("小凯")
print(queue)
print("小贝的位置是", queue.index("小贝"))
print(len(queue), "人在排队")
```

::: solution
输出：

```text
['小艾', '小伊', '小贝', '小凯', '小德']
小艾 买好了
['小伊', '小贝', '小德']
小贝的位置是 1
3 人在排队
```

`append` 把小德加到末尾。`insert(1, "小伊")` 把小伊放在下标1处——就在小艾后面——并让她后面的每个人都后移一位。`pop(0)` 删除并返回第一个人，也就是小艾。`remove("小凯")` 把小凯去掉（也许小凯等得不耐烦，走了）。最后小贝在下标1处，排在小伊后面。Python 输出字符串列表时使用单引号；列表就是这样显示的。
:::
:::

## 它在列表里吗？ {#sec-in}

运算符 `in` 和 `not in` 检查一个值是否在列表中。它们给出 `True` 或 `False`，所以用在 `if` 和 `while` 的条件里。

```python
scores = [14, 18, 9, 20, 15, 11, 17]
print(20 in scores)
print(13 in scores)
print(13 not in scores)
```

输出：

```text
True
False
True
```

为了回答 `13 in scores`，Python 从头开始逐个检查元素，直到找到13或到达末尾。这就是**顺序查找**（也叫线性查找），和你自己用 `for` 循环能写出的方法一样。对一个班的名单来说它很快，但对有一百万个元素的列表，每次检查都可能要作一百万次比较。下图展示了这个思想；旁边更快的**二分查找**只适用于排好序的列表，你会在[[algorithms-1]]中学习它。

::: widget searcher
list: 14; 18; 9; 20; 15; 11; 17
target: 13
method: linear
caption: 这就是 `13 in scores` 在幕后做的事：依次检查每个元素。单步运行，数一数检查了多少次。找一个不存在的元素代价最大，因为必须检查完每个元素，Python 才能回答 `False`。把目标改成14（马上就找到），再改成17（最后才找到）。
:::

::: example 去掉重复 {#ex-no-duplicates}
一位老师输入了交作业的学生的名字，但有些名字输入了两次。编写一个函数，返回一个新列表，其中每个名字只出现一次，并按第一次出现的顺序排列。

::: solution
```python
def without_duplicates(names):
    result = []
    for name in names:
        if name not in result:
            result.append(name)
    return result

handed_in = ["小凯", "小林", "小凯", "小迈", "小林", "小凯"]
print(without_duplicates(handed_in))
print(handed_in)
```

输出：

```text
['小凯', '小林', '小迈']
['小凯', '小林', '小凯', '小迈', '小林', '小凯']
```

函数建立一个新列表，只有当一个名字还不在（`not in`）新列表中时，才把它加进去。原来的列表没有改变。这种模式——从空列表开始，遍历旧列表，把想保留的元素用 `append` 加进去——非常常见，值得给它起个名字。
:::
:::

::: algorithm 用循环建立新列表 {#alg-build}
```text
1. result <- 一个空列表
2. 对于旧列表中的每个元素：
3.     如果这个元素应当保留（或修改）：
4.         把它（或修改后的它）添加到 result
5. 返回 result
```
:::

## 列表与函数：两个名字，一个列表 {#sec-alias}

本章开头说过的那个意外来了。先试着预测输出，再往下读。

```python
a = [1, 2, 3]
b = a
b.append(4)
print("a:", a)
print("b:", b)
```

输出：

```text
a: [1, 2, 3, 4]
b: [1, 2, 3, 4]
```

我们只往 `b` 里添加了元素，可是 `a` 也变了。`b = a` 这一行**没有**复制列表。它让 `b` 成为*同一个*列表的第二个名字。内存中只有一个列表，上面贴着两个标签。

::: definition 别名 {#def-alias}
当两个变量指向同一个列表时，它们互为**别名**。把一个变量赋值给另一个时（`b = a`）会这样，把列表传给函数时也会这样（形参和实参指向同一个列表）。通过其中一个名字对列表所作的任何修改——用 `append`、`sort`、`items[i] = …` 等等——通过另一个名字也能看到。
:::

要得到一个可以放心修改的独立列表，就要制作一个**副本**：`b = a.copy()`、`b = list(a)` 或 `b = a[:]`（整个列表的切片），都会生成一个元素相同的新列表。

::: example 副本还是别名？ {#ex-copy}
预测输出。

```python
original = [5, 3, 8]
alias = original
copy = original.copy()
alias[0] = 99
copy.append(1)
print(original)
print(alias)
print(copy)
```

::: solution
输出：

```text
[99, 3, 8]
[99, 3, 8]
[5, 3, 8, 1]
```

`alias` 和 `original` 是同一个列表，所以把 `alias[0]` 设为99，`original` 显示的内容也变了。`copy` 是另一个列表，只是开始时元素相同；往它里面添加元素，不影响另外两个。
:::
:::

别名在函数中最要紧。当你把列表传给函数时，函数的参数就是你的列表的别名。如果函数修改了这个列表，你的列表就变了。

::: example 修改实参的函数 {#ex-mutate}
比较这两个函数。程序输出什么？

```python
def add_bonus(marks):
    for i in range(len(marks)):
        marks[i] = marks[i] + 5

def with_bonus(marks):
    new = []
    for m in marks:
        new.append(m + 5)
    return new

test = [60, 72, 45]
better = with_bonus(test)
print(test, better)
add_bonus(test)
print(test)
```

::: solution
输出：

```text
[60, 72, 45] [65, 77, 50]
[65, 77, 50]
```

`with_bonus` 建立并返回一个**新**列表（就是[[#alg-build]]的模式）；`test` 没有被碰过。`add_bonus` 什么也不返回，但它修改了传给它的列表中的每个元素——而那个列表*就是* `test`，所以现在 `test` 本身存的就是新分数。

两种写法都有用。就地修改省去了复制一个很长的列表；返回新列表则更安全，因为调用者的数据绝不会出乎意料地被改变。不管选哪一种，都要让人一看就明白：会修改实参的函数通常应当返回 `None`（像 `sort` 那样），而且它的名字应当说明它对列表做了什么。
:::
:::

这和[[python-2/scope]]中讲的怎么统一起来呢？给参数赋值（`marks = [0, 0, 0]`）只是让局部的名字指向别的地方，调用者根本察觉不到。但*修改列表本身*（`marks[i] = …`、`marks.append(…)`）改变的是两个名字共用的那一个列表。

::: warning 用 = 不会复制列表
`b = a` 从来不会复制列表。如果你想修改一个列表而保留原来的，就先用 `a.copy()`、`list(a)` 或 `a[:]` 复制它。另外，如果一个函数的任务只是根据列表*算出*某个结果，它就不应该修改传给它的列表——新建一个列表，或者只读取它。
:::

## 列表的列表 {#sec-grids}

列表的元素本身也可以是列表。要存储一个**网格**（棋盘、座位表、图像的像素）或一个**表格**（每个学生一行，每次测验一列），这是很自然的方式。

```python
board = [
    ["X", "O", "X"],
    [" ", "X", "O"],
    ["O", " ", "X"],
]
print(board[0])
print(board[1][2])
print(board[2][0])
```

输出：

```text
['X', 'O', 'X']
O
O
```

`board[1]` 是第二行，也就是列表 `[" ", "X", "O"]`，而 `board[1][2]` 是这一行中下标为2的元素，即 `"O"`。把 `board[row][column]` 读作“先选行，再选列”。（Python 允许写在方括号里的列表占好几行，这样网格就能一目了然。）

::: example 输出棋盘 {#ex-board}
编写一个函数，整齐地输出一个井字棋棋盘，然后检查从左上到右下的对角线是否全是 `X`。

::: solution
```python
def show(board):
    for row in board:
        print(" | ".join(row))

board = [
    ["X", "O", "X"],
    [" ", "X", "O"],
    ["O", " ", "X"],
]
show(board)
diagonal = [board[0][0], board[1][1], board[2][2]]
print(diagonal == ["X", "X", "X"])
```

输出：

```text
X | O | X
  | X | O
O |   | X
True
```

循环 `for row in board` 每次给出一行（一个含三个字符串的列表）。`" | ".join(row)` 把这三个字符串连接起来，中间放上 `" | "`；你会在[[python-2/string-processing]]中正式学习 `join`。对角线上的格子，就是行号等于列号的那些格子。
:::
:::

要访问网格的每一个格子，就用循环套循环：外层循环走过各行，内层循环走过一行中的各个元素。

::: example 每个学生的总分 {#ex-table}
三个学生各参加了三次测验。输出每个学生的总分和全班的总分。

::: solution
```python
results = [
    [12, 15, 9],
    [18, 17, 20],
    [7, 11, 14],
]
grand_total = 0
for r in range(len(results)):
    row_total = 0
    for mark in results[r]:
        row_total = row_total + mark
    print("学生", r + 1, "总分", row_total)
    grand_total = grand_total + row_total
print("全班总分", grand_total)
```

输出：

```text
学生 1 总分 36
学生 2 总分 55
学生 3 总分 32
全班总分 123
```

每一行开始时，`row_total` 都重新设为0；`grand_total` 只在两个循环之前设为0一次。在嵌套循环中，最要留心的就是把这些起始值放在正确的地方。（`sum(results[r])` 也能求出一行的总和，不过循环能让人看清过程。）
:::
:::

::: widget tracer
code: results = [[12, 15, 9], [18, 17, 20], [7, 11, 14]] | grand_total = 0 | for row in results: |     row_total = 0 |     for mark in row: |         row_total = row_total + mark |     print(row_total) |     grand_total = grand_total + row_total | print("Class total", grand_total)
vars: row; mark; row_total; grand_total
table: changes
caption: 学生成绩表，逐行单步运行。观察 `row` 依次取到每个内层列表，而 `mark` 走过其中的三个数。`row_total` 什么时候变回0？`grand_total` 改变了多少次？试着在 `print` 那一行运行之前，预测每个要输出的数。（最后一行的 `Class total` 是“全班总分”。）
:::

::: quiz
设 `grid = [[1, 2, 3], [4, 5, 6]]`，`grid[1][0] + grid[0][2]` 是多少？
- [ ] 3
- [ ] 5
- [x] 7
- [ ] 9
::: solution
`grid[1]` 是 `[4, 5, 6]`，所以 `grid[1][0]` 是4。`grid[0]` 是 `[1, 2, 3]`，所以 `grid[0][2]` 是3。和是7。
:::
:::

::: history
自1958年以来，列表一直处于编程的核心。那一年，麻省理工学院的约翰·麦卡锡（John McCarthy）设计了 **Lisp**——*LISt Processor*（列表处理器）的缩写——在这种语言中，数据和程序本身都写成列表。Lisp 引入了许多后来被 Python 采用的思想，包括能随着程序运行而变长变短的列表，以及在列表不再需要时自动清理内存。Python 自己的列表，连同下标、切片和方法，在1991年的第一个公开版本中就已经有了。
:::

## 自己试一试

编写一个简短的“班级点名册”程序。

1. 从一个含五个名字的列表开始，用拼音或英文书写，顺序随意。
2. 编写函数 `add_pupil(names, name)`，只有当名字还不在列表中时才添加它。
3. 用 `sorted` 按字母顺序输出这些名字，并检查原来的顺序没有变。
4. 用排好序的列表的下标0和−1，输出按字母顺序排在第一和最后的名字。
5. 用列表的列表做一张座位表，两行，每行三个名字，输出时每行占一行。然后通过给两个格子赋值，交换两个学生的座位。

## 接下来学什么

列表是 Python 中干活最多的工具。在[[python-2/dictionaries]]中，你会学到存储许多值的第二种方式：按名字而不是按位置查找。[[python-2/string-processing]]用 `split` 把一行文字变成列表，再用 `join` 把它变回来。在[[algorithms-1]]中，你会亲手写出 `in` 和 `sort` 替你执行的查找和排序算法；在[[data-structures/arrays-and-lists]]中，你会看到列表在内存中怎样存储，以及为什么有些操作比另一些快。

::: summary
- 负下标从末尾开始数：`items[-1]` 是最后一个元素。
- **切片** `items[start:stop]` 是一个新列表，包含从 `start` 开始、直到但不包括 `stop` 的元素；它有 `stop - start` 个元素。`items[::-1]` 是反过来的列表。
- `append`、`insert`、`pop`、`remove`、`sort` 和 `reverse` **就地修改列表**；其中大多数返回 `None`。`sorted(items)` 返回一个新的排好序的列表。
- `x in items` 和 `x not in items` 通过**顺序查找**判断成员。
- 要筛选或修改一个列表而不破坏它，就在循环中建立一个新列表并返回它。
- `b = a` 产生的是**别名**，不是副本。传给函数的列表由函数和调用者共用，所以函数所作的修改在外面也能看到。用 `a.copy()`、`list(a)` 或 `a[:]` 复制。
- **列表的列表**存储网格或表格；`grid[row][col]` 选出一个格子，嵌套循环可以访问所有格子。
:::

## 习题

::: exercise 切片 {level=1}
设 `days = ["周一", "周二", "周三", "周四", "周五", "周六", "周日"]`，写出能得到下列结果的切片：(a) 周一到周五的工作日；(b) 周末；(c) 周二、周三和周四；(d) 从周一开始每隔一天取一天。

::: solution
(a) `days[:5]` 或 `days[0:5]`；(b) `days[5:]` 或 `days[-2:]`；(c) `days[1:4]`；(d) `days[::2]`，也就是 `['周一', '周三', '周五', '周日']`。
:::
:::

::: exercise 预测列表 {level=1}
这个程序输出什么？

```python
pets = ["猫", "狗"]
pets.append("鱼")
pets.insert(0, "仓鼠")
pets.remove("狗")
print(pets)
print(pets.pop())
print(pets)
```

::: solution
```text
['仓鼠', '猫', '鱼']
鱼
['仓鼠', '猫']
```

`append` 之后，列表是 `['猫', '狗', '鱼']`；`insert(0, …)` 之后，是 `['仓鼠', '猫', '狗', '鱼']`；`remove` 之后，是 `['仓鼠', '猫', '鱼']`。`pop()` 删除并返回最后一个元素。
:::
:::

::: exercise 数一数 {level=1 check="3"}
`[2, 7, 2, 9, 2, 7].count(2)` 返回什么？（填写这个数。）

::: solution
`3`：值2出现在下标0、2和4处。
:::
:::

::: exercise 丢失的列表 {level=2}
这个程序应该按字母顺序输出名字，却输出了 `None`。解释原因，并用两种不同的方法改正。

```python
names = ["Zoe", "Adam", "Maya"]
names = names.sort()
print(names)
```

::: solution
`sort()` 就地给列表排序并返回 `None`，接着这个 `None` 被存进了 `names`。改法一：就地排序，不要赋值——先 `names.sort()`，再 `print(names)`。改法二：使用返回新列表的 `sorted`——`print(sorted(names))`。两种改法都输出 `['Adam', 'Maya', 'Zoe']`。
:::
:::

::: exercise 别名谜题 {level=2 check="4"}
最后 `x` 有多少个元素？（填写这个数。）

```python
x = [1, 2]
y = x
z = x.copy()
y.append(3)
z.append(4)
x.append(5)
print(len(x))
```

::: solution
`y` 是 `x` 的别名，所以 `y.append(3)` 加到了 `x` 里。`z` 是副本，所以 `z.append(4)` 没有加到 `x` 里。然后是 `x.append(5)`。所以 `x` 是 `[1, 2, 3, 5]`，有**4**个元素。
:::
:::

::: exercise 只留下及格的 {level=2}
编写函数 `passes(marks, pass_mark)`，返回一个新列表，只包含大于或等于 `pass_mark` 的分数，并且不改变 `marks`。用 `[35, 62, 40, 18, 77]` 和及格线40测试它。

::: solution
```python
def passes(marks, pass_mark):
    result = []
    for m in marks:
        if m >= pass_mark:
            result.append(m)
    return result

marks = [35, 62, 40, 18, 77]
print(passes(marks, 40))
print(marks)
```

输出：

```text
[62, 40, 77]
[35, 62, 40, 18, 77]
```

这就是[[#alg-build]]。输出的第二行说明原来的列表没有变。注意，因为用的是 `>=`，所以40包括在内。
:::
:::

::: exercise 各列的总和 {level=3}
使用[[#ex-table]]中的 `results` 表，编写代码输出每次**测验**（每一列）的总分，结果应为 `37`、`43` 和 `43`。

::: solution
```python
results = [
    [12, 15, 9],
    [18, 17, 20],
    [7, 11, 14],
]
for col in range(3):
    total = 0
    for row in results:
        total = total + row[col]
    print("测验", col + 1, "总分", total)
```

输出：

```text
测验 1 总分 37
测验 2 总分 43
测验 3 总分 43
```

现在外层循环走过各列，内层循环走过各行，每次取出该行中下标为 `col` 的元素。$12 + 18 + 7 = 37$，$15 + 17 + 11 = 43$，$9 + 20 + 14 = 43$。
:::
:::

::: exercise 令人意外的函数 {level=3}
预测输出，并解释为什么两个列表的表现不同。

```python
def reset(items):
    items = []

def clear(items):
    items.clear()

a = [1, 2, 3]
b = [4, 5, 6]
reset(a)
clear(b)
print(a, b)
```

::: solution
```text
[1, 2, 3] []
```

在 `reset` 中，`items = []` 这一行让局部的名字 `items` 指向一个全新的空列表。这是给局部变量赋值：调用者的列表 `a` 完全没有被碰到，而新列表在函数返回时就被丢弃了。在 `clear` 中，`items.clear()` 是一次方法调用，它清空了 `items` 所指向的列表——那正是 `b` 所指向的列表。改变*一个名字指向什么*，是函数自己的私事；改变*列表本身*，则是大家共享的。
:::
:::
