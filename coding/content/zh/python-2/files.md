到目前为止，我们写的每个程序记性都很短。一个测验程序运行时，可以把最高分存在变量里，但程序一结束，变量就没了。明天再运行，最高分又回到零。同样，我们的程序用到的所有数据——全班的测验成绩、学院积分、选票列表——都只能直接写在程序里。想用不同的数据，就得修改代码。

真正的程序不是这样的。游戏记得你的进度，文字处理软件能打开你上周写的作文，学校的系统能读入五百名学生的成绩，而不需要任何人去改它的代码。它们靠的是**文件**。这一章讲 Python 程序怎样从文本文件中**读取**数据，怎样一行一行地处理它，怎样把结果**写入**文件，使它们在程序结束后依然存在，以及当预期的文件不存在时怎样妥善应对。

## 文件以及它们住在哪里 {#sec-files}

变量存储在计算机的主存（内存，RAM）中，它速度很快，但程序结束时就会被清除，断电时一切都会丢失。文件存储在能长期保存的外存上——硬盘、固态硬盘、U盘或互联网上的服务器——它会一直留在那里，直到有人删除它。

::: definition 文件 {#def-file}
**文件**是保存在外存中的一组有名字的数据，创建它的程序结束以后，它依然存在。**文本文件**存放的是排成**行**的字符；每一行以一个特殊的**换行符**结尾，在 Python 中写作 `"\n"`。文本文件的名字通常以 `.txt` 结尾（如果数据的各个值之间用逗号隔开，则以 `.csv` 结尾）。
:::

在编辑器中查看文件时，换行符是看不见的——你只看到下一行开始了——但它确实在那里，在每一行的末尾，你的程序会碰到它。例如，有一个文件 `shopping.txt`（购物清单：面包、牛奶、苹果、奶酪），在编辑器里看是这样的

```text
bread
milk
apples
cheese
```

它实际包含的字符是 `bread\nmilk\napples\ncheese\n`。

Python 到哪里去找文件呢？如果你只给出名字，例如 `"shopping.txt"`，Python 就在**当前文件夹**中查找，通常就是保存你的程序的那个文件夹。所以最简单的做法，是把程序和它的数据文件保存在同一个文件夹里。（其他地方的文件可以用**路径**来访问，例如 `"data/shopping.txt"`，意思是“文件夹 `data` 中的文件 `shopping.txt`”。）

## 读取文件 {#sec-reading}

读取文件分三步：**打开**它，从中**读取**，再把它**关闭**。Python 的 `with` 语句会替我们完成关闭。

::: example 读取整个文件 {#ex-read-all}
读取 `shopping.txt`，并输出它的内容。

::: solution
```python
with open("shopping.txt") as f:
    text = f.read()
print(text)
print(len(text), "个字符")
```

输出：

```text
bread
milk
apples
cheese

25 个字符
```

`open("shopping.txt")` 打开文件以供读取，并交回一个**文件对象**，我们在 `with` 行中给它起名为 `f`。`f.read()` 把整个文件读成一个字符串。`with` 下面缩进的代码块结束时，Python 会自动关闭文件。`25 个字符` 之前有一个空行，因为文件的文字以换行符结尾，而 `print` 又加了一个。这25个字符是21个字母加上4个换行符。
:::
:::

::: definition with 语句 {#def-with}
`with open(name) as f:` 打开名为 `name` 的文件，让变量 `f` 指向它，运行缩进的代码块，然后**关闭**文件——即使代码块内部发生错误也会关闭。关闭文件就是告诉计算机，程序已经用完了它，这样数据就会妥善保存，其他程序也可以使用这个文件。
:::

对很短的文件，一次读完没有问题，但我们通常希望每次处理一行。对文件对象使用 `for` 循环，每一轮给出一行。

::: example 给各行编号 {#ex-numbered}
输出购物清单，在每一项前面加上编号。

::: solution
```python
with open("shopping.txt") as f:
    number = 1
    for line in f:
        item = line.strip()
        print(str(number) + ". " + item)
        number = number + 1
```

输出：

```text
1. bread
2. milk
3. apples
4. cheese
```

每个 `line` 都包含末尾的换行符：第一个是 `"bread\n"`。`line.strip()` 会去掉它（以及两端的空格），读到一行后，几乎总是首先要做这件事。
:::
:::

::: warning 隐藏的换行符
如果输出文件的各行而不去掉换行符，每一行后面都会多出一个空行：

```python
with open("shopping.txt") as f:
    for line in f:
        print(line)
```

输出：

```text
bread

milk

apples

cheese

```

每一行本来就以 `"\n"` 结尾，`print` 又加了一个。同一个隐藏的字符还会引起更隐蔽的错误：`"milk\n" == "milk"` 是 `False`，所以一个靠比较各行来检查清单上有没有 `"milk"` 的程序，会回答说没有。每读到一行，就立刻用 `strip` 处理它。
:::

## 处理文件中的数据 {#sec-processing}

现在我们可以完成本章开头提到的任务了：把数据放在文件里，让程序去处理。假设文件 `scores.txt` 每行记录一名学生，名字和得分用逗号隔开。有人不小心在里面留了一个空行。

```text
Ana,14
Ben,9
Cy,20

Dee,17
```

::: algorithm 逐行处理数据文件 {#alg-file}
```text
1. 准备好存放结果的变量（总和、计数器、空列表或空字典）。
2. 打开文件。
3. 对于文件中的每一行：
4.     去掉这一行两端的空白
5.     如果它是空的，就跳过
6.     把它拆分成各个字段
7.     用 int 或 float 转换其中是数的字段
8.     更新结果
9. 关闭文件（with 会完成这一步），并报告结果。
```
:::

::: example 读取成绩 {#ex-scores}
把 `scores.txt` 读入一个从名字对应到得分的字典，然后输出学生人数、平均分和得分最高的人。

::: solution
```python
scores = {}
with open("scores.txt") as f:
    for line in f:
        line = line.strip()
        if line == "":
            continue
        parts = line.split(",")
        scores[parts[0]] = int(parts[1])

print(scores)
print(len(scores), "名学生")
print("平均分：", sum(scores.values()) / len(scores))
best = max(scores, key=scores.get)
print("最高分：", best)
```

输出：

```text
{'Ana': 14, 'Ben': 9, 'Cy': 20, 'Dee': 17}
4 名学生
平均分： 15.0
最高分： Cy
```

循环一步一步地遵循[[#alg-file]]。`continue` 直接跳到文件的下一行，所以空行被跳过，而不会在我们取 `parts[1]` 时引起错误。拆分之后得分是字符串，所以用 `int` 转换。`max(scores, key=scores.get)` 找出值最大的那个键——这是[[python-2/dictionaries#ex-report]]中“目前为止最好的”循环的一种更短的写法。

这个程序里完全没有数据。给它一个有五百行的文件，它照样能工作。
:::
:::

各行一旦读进来，处理起来就是普通的 Python 代码。下图对存在列表中的四行运行读文件循环的内层部分——这些行和循环从文件中得到的一样，只是已经去掉了换行符。

::: widget tracer
code: lines = ["12", "7", "", "30"] | total = 0 | count = 0 | for line in lines: |     if line == "": |         continue |     total = total + int(line) |     count = count + 1 | print("Total", total, "from", count, "numbers")
vars: line; total; count
table: changes
caption: 求文件中各数的总和，每一轮处理一行。单步运行，观察在空的第三行会发生什么：`continue` 跳过循环体的其余部分，所以从来不会去尝试 `int("")`。在头脑中去掉这个检查：`int("")` 会引起什么错误？
:::

::: quiz
一个文件有三行：`5`、`8` 和 `11`。这个程序输出什么？

```python
total = 0
with open("numbers.txt") as f:
    for line in f:
        total = total + line
print(total)
```
- [ ] `24`
- [ ] `5811`
- [x] 出错
- [ ] `0`
::: solution
每个 `line` 都是字符串，例如 `"5\n"`，而 Python 不能把字符串加到数 `0` 上：它以 `TypeError: unsupported operand type(s) for +: 'int' and 'str'` 停止。改正的办法是 `total = total + int(line)`。（`int` 会忽略两端的空格和换行符，所以 `int("5\n")` 是5。）
:::
:::

## 写入文件 {#sec-writing}

要写入文件，打开时就要加上第二个实参，说明方式：`"w"` 表示**写入**一个新文件，`"a"` 表示在已有文件的末尾**追加**。然后调用 `f.write(text)`。

::: definition 文件模式 {#def-modes}
`open(name)` 或 `open(name, "r")` 打开文件以供**读取**；文件必须已经存在。`open(name, "w")` 打开文件以供**写入**：如果文件存在，旧内容会被**清除**；如果不存在，就创建它。`open(name, "a")` 打开文件以供**追加**：新文字加在末尾，旧内容保留；需要时会创建文件。`f.write(s)` 把字符串 `s` 原样写入——它**不会**添加换行符。
:::

::: example 保存乘法表 {#ex-write}
把7的乘法表写入文件，每行一个算式，然后读回文件来检查。

::: solution
```python
with open("seven.txt", "w") as f:
    for n in range(1, 6):
        f.write(str(n) + " x 7 = " + str(n * 7) + "\n")

with open("seven.txt") as f:
    print(f.read())
```

输出：

```text
1 x 7 = 7
2 x 7 = 14
3 x 7 = 21
4 x 7 = 28
5 x 7 = 35

```

`write` 需要字符串，所以数要用 `str` 转换，而且每一行末尾的 `"\n"` 都是我们自己加上的。如果没有 `"\n"`，文件里就只有长长的一行：`1 x 7 = 72 x 7 = 14…`。写完之后把文件读回来看看，是个好习惯：这样可以检查文件中的内容是不是你想要的。
:::
:::

::: example 访客登记簿 {#ex-append}
这个程序每运行一次，就把一个名字添加到 `visitors.txt` 的末尾，然后显示一共有过多少位访客。用 Ana、Ben 和 Cy 这三个名字运行三次以后，文件里有什么？

```python
name = input("你的名字：")
with open("visitors.txt", "a") as f:
    f.write(name + "\n")

with open("visitors.txt") as f:
    count = 0
    for line in f:
        count = count + 1
print("你的访客编号是", count)
```

::: solution
三次运行的情况如下（用户输入的内容跟在提示信息后面）：

```text
你的名字：Ana
你的访客编号是 1
```

```text
你的名字：Ben
你的访客编号是 2
```

```text
你的名字：Cy
你的访客编号是 3
```

此后 `visitors.txt` 的内容是

```text
Ana
Ben
Cy
```

因为文件是用 `"a"` 打开的，所以每次运行都在末尾添加一行，并保留原有的行。程序就是这样在两次运行之间“记住”东西的：记忆在文件里，而不在变量里。如果用的是 `"w"`，每次运行都会清空文件，每位访客的编号都会是1。
:::
:::

::: warning "w" 会清除文件
用 `"w"` 打开一个已有的文件，会*立刻*删除其中的全部内容，哪怕你还什么都没写。如果你不小心用 `"w"` 打开了存有整个学期成绩的文件，成绩就没了。要往文件里添加内容，用 `"a"`；试验会写文件的程序时，要用数据的副本来练习，绝不要用唯一的那一份。
:::

## 文件不存在的时候 {#sec-missing}

读取文件的程序必须预料到，总有一天文件会不见——它被移走了、改了名，或者（对于最高分文件）这个游戏还从来没有人玩过。这时 Python 会出错并停止。

```python
with open("highscores.txt") as f:
    print(f.read())
```

输出：

```text
Traceback (most recent call last):
  File "game.py", line 1, in <module>
    with open("highscores.txt") as f:
         ~~~~^^^^^^^^^^^^^^^^^^
FileNotFoundError: [Errno 2] No such file or directory: 'highscores.txt'
```

（最后一行的意思是“文件未找到错误：没有这样的文件或目录”。）像这样在程序运行过程中发生的错误，叫作**异常**。Python 允许我们**捕获**异常并处理它，而不是让程序崩溃。

::: definition try 与 except {#def-try}
在

```text
try:
    可能失败的代码块
except 错误名:
    失败时运行的代码块
```

中，Python 运行 `try` 代码块。如果其中任何地方发生了所指明的那种异常（例如 `FileNotFoundError` 或 `ValueError`），Python 就在那里停止 `try` 代码块，转而运行 `except` 代码块；然后程序从整个语句之后继续执行。如果没有发生异常，`except` 代码块就被跳过。
:::

::: example 不会丢失的最高分 {#ex-highscore}
从 `highscores.txt` 读取最高分（如果文件还不存在，就用0），把它与这次游戏的得分比较，并保存新的最高分。

::: solution
```python
def load_high_score():
    try:
        with open("highscores.txt") as f:
            return int(f.read())
    except FileNotFoundError:
        return 0

def save_high_score(score):
    with open("highscores.txt", "w") as f:
        f.write(str(score) + "\n")

for this_game in [40, 25, 55]:
    best = load_high_score()
    print("得分", this_game, "，此前最高分", best)
    if this_game > best:
        save_high_score(this_game)
        print("新的最高分！")
```

输出：

```text
得分 40 ，此前最高分 0
新的最高分！
得分 25 ，此前最高分 40
得分 55 ，此前最高分 40
新的最高分！
```

这个循环代表把游戏运行三次。第一次没有文件：`open` 引发 `FileNotFoundError`，Python 跳到 `except` 代码块，`load_high_score` 返回0，而不是崩溃。那次游戏保存了40，所以此后文件就存在了，可以正常读取。这里用 `"w"` 保存是对的，因为我们*就是想*替换旧的最高分。而且因为程序结束后文件仍然存在，所以如果再运行一次这个程序，第一行会说此前最高分是55。
:::
:::

::: quiz
文件 `notes.txt` 不存在。这个程序输出什么？

```python
print("A")
try:
    print("B")
    with open("notes.txt") as f:
        print("C")
    print("D")
except FileNotFoundError:
    print("E")
print("F")
```
- [ ] `A B C D F`
- [x] `A B E F`
- [ ] `A E F`
- [ ] `A B E`
::: solution
先输出 `A` 和 `B`。然后 `open` 失败，所以 `try` 代码块的其余部分——`C` 和 `D`——被跳过，Python 跳到 `except` 代码块，输出 `E`。整个 `try` 语句之后，程序正常继续，输出 `F`。（每个字母各占一行。）
:::
:::

把 `try` 和 `except` 用在你能**预料到、并能妥善处理**的问题上——缺少文件、某一行不是数——并且写明你预料的是哪一种错误。光写一个 `except:` 会捕获一切，也会掩盖你自己的错误，例如拼错的变量名，使它们很难被发现。

同样的工具也能处理文件里的坏数据。本该是数却不是数的一行，会使 `int` 引发 `ValueError`（值错误）：

::: widget tracer
code: lines = ["12", "7", "seven", "30"] | total = 0 | for line in lines: |     total = total + int(line) | print("Total", total)
vars: line; total
table: changes
caption: 有一行坏数据的数据文件。单步运行：前两行加上了，然后 `int("seven")` 引发 `ValueError`，程序还没到最后一行数据和 `print` 就停止了。把转换放进 `try` … `except ValueError:` 中，程序就可以跳过坏的那一行（也许还报告一下），然后继续。
:::

::: example 跳过坏的行 {#ex-bad-lines}
求一个行列表中各数的总和，跳过并报告所有不是整数的行。

::: solution
```python
lines = ["12", "7", "seven", "30"]
total = 0
for line in lines:
    try:
        total = total + int(line)
    except ValueError:
        print("跳过坏的行：", line)
print("总和", total)
```

输出：

```text
跳过坏的行： seven
总和 49
```

在真正的程序里，`lines` 会来自一个文件。当 `int("seven")` 失败时，Python 跳到 `except` 代码块，输出警告，然后循环带着 `"30"` 继续。[[python-2/testing-your-code]]这一章会更仔细地讲怎样检查输入。
:::
:::

::: history
对最早的计算机来说，程序所处理的数据来自穿孔卡片或纸带，每次运行都要重新送入。1956年，IBM 交付了305 RAMAC，它的350磁盘存储单元有五十张旋转的金属磁盘，每张直径24英寸（约61厘米），大约能存五百万个字符，而且程序可以直接找到任何一条记录，不必先读完它前面的所有内容。它是第一个商用硬盘驱动器。今天，一张指甲盖大小的存储卡，容量是它的几十万倍，但思想是一样的：比程序活得更久的数据，保存在任何程序都能打开的、有名字的文件里。
:::

## 自己试一试

制作一个“阅读记录”程序。

1. 在编辑器中创建文本文件 `books.txt`，每本书占一行：`title,pages`，也就是“书名,页数”（例如 `Holes,233`）。添加五本书和一个空行。
2. 编写程序读取这个文件，输出每本书的书名和页数，然后输出总页数和最厚的书。
3. 用 `input` 向用户询问一本新书和它的页数，并以同样的格式追加到文件中。
4. 再运行一次程序，检查新书是否包括在内。
5. 给 `books.txt` 改个名字，再运行程序：让它输出一条友好的信息，而不是崩溃。

## 接下来学什么

文件是程序与人、程序与程序之间共享数据的方式。在[[python-2/modules-and-random]]中，你会认识模块，其中有些模块能替你读取更复杂的文件格式。用逗号分隔各个值的 `.csv` 格式，在[[programming-techniques/data-formats]]中学习；当数据增长到成千上万条互相关联的记录时，就要从文件搬进数据库：见[[databases-and-sql]]。异常和 `try` 会在[[programming-techniques/error-handling]]中再次出现。

::: summary
- 程序结束时变量就消失了；外存中的**文件**会保留下来。**文本文件**由行组成，每行以换行符 `"\n"` 结尾。
- 用 `with open(name) as f:` 打开文件；代码块结束时文件会自动关闭。只写名字，表示程序所在文件夹中的文件。
- `f.read()` 把整个文件读成一个字符串；`for line in f:` 每次读一行。对每一行使用 **`strip`**，去掉它的换行符。
- 处理数据文件：对每一行去掉两端空白，跳过空行，用 `split` 拆分成字段，用 `int` 或 `float` 转换数，再更新结果。
- `open(name, "w")` 先**清除**再写入；`open(name, "a")` **追加**。`f.write(s)` 写入一个字符串，不添加换行符。
- 文件不存在会引发 `FileNotFoundError`，对不是数的内容使用 `int` 会引发 `ValueError`。用 `try` … `except ErrorName:` 捕获预料之中的异常。
:::

## 习题

::: exercise 读取并计数 {level=1 check="4"}
`shopping.txt` 包含四行：`bread`、`milk`、`apples`、`cheese`。这个程序输出什么？（填写这个数。）

```python
count = 0
with open("shopping.txt") as f:
    for line in f:
        count = count + 1
print(count)
```

::: solution
`4`：文件有多少行，循环就运行多少次。
:::
:::

::: exercise 用哪种模式？ {level=1}
对下面每项任务，说出应当用 `"r"`、`"w"` 还是 `"a"` 打开文件：(a) 显示一个日记文件的内容；(b) 把今天的日记加到日记的末尾；(c) 保存一组新的设置，替换旧的设置。

::: solution
(a) `"r"`（或者根本不写模式）：读取。(b) `"a"`：追加会保留旧的日记。(c) `"w"`：旧的设置应当被替换，所以先清除文件正是我们想要的。
:::
:::

::: exercise 改正多余的空行 {level=1}
这个程序输出购物清单时，每一项后面都有一个空行。为什么？怎样改正？

```python
with open("shopping.txt") as f:
    for line in f:
        print("-", line)
```

::: solution
每个 `line` 都以换行符结尾，`print` 又加了一个。用 `strip` 去掉它：`print("-", line.strip())`。这样输出就是

```text
- bread
- milk
- apples
- cheese
```
:::
:::

::: exercise 先写后读 {level=2}
这个程序输出什么？最后 `pets.txt` 的内容是什么？

```python
with open("pets.txt", "w") as f:
    f.write("cat")
    f.write("dog\n")
    f.write("fish\n")

with open("pets.txt", "a") as f:
    f.write("hamster\n")

with open("pets.txt") as f:
    for line in f:
        print(line.strip())
```

::: solution
```text
catdog
fish
hamster
```

`write` 不添加换行符，所以 `"cat"` 和 `"dog\n"` 落在了同一行：文件的内容是 `catdog\nfish\nhamster\n`。用 `"a"` 的代码块把 `hamster` 加在第一个代码块写入的文字之后。
:::
:::

::: exercise 最长的一行 {level=2}
编写程序，输出 `shopping.txt` 中最长的一行（去掉两端空白之后）和它的长度。

::: solution
```python
longest = ""
with open("shopping.txt") as f:
    for line in f:
        line = line.strip()
        if len(line) > len(longest):
            longest = line
print(longest, len(longest))
```

输出：

```text
apples 6
```

`apples` 和 `cheese` 都有6个字母；因为判断用的是 `>`，所以保留了先找到的那个。
:::
:::

::: exercise 数一个单词 {level=2 check="3"}
文件 `poem.txt` 包含两行：`The cat sat on the mat` 和 `The mat was flat`。编写程序，数出单词 `the` 出现的次数，忽略大小写。结果是多少？（填写这个数。）

::: solution
```python
with open("poem.txt", "w") as f:
    f.write("The cat sat on the mat\n")
    f.write("The mat was flat\n")

count = 0
with open("poem.txt") as f:
    for line in f:
        for word in line.lower().split():
            if word == "the":
                count = count + 1
print(count)
```

输出：

```text
3
```

（前三行创建文件，这样程序可以直接拿来试验。）拆分成单词很重要：在这里，`line.lower().count("the")` 会给出同样的答案，但它也会把 *there* 或 *other* 这类单词里面的 `the` 算进去。
:::
:::

::: exercise 安全地读取 {level=3}
编写函数 `load_list(name)`，返回文件 `name` 中去掉两端空白后所有非空行的列表；如果文件不存在，返回空列表。说明它对 `shopping.txt` 和一个不存在的文件都有效。

::: solution
```python
def load_list(name):
    items = []
    try:
        with open(name) as f:
            for line in f:
                line = line.strip()
                if line != "":
                    items.append(line)
    except FileNotFoundError:
        return []
    return items

print(load_list("shopping.txt"))
print(load_list("no_such_file.txt"))
```

输出：

```text
['bread', 'milk', 'apples', 'cheese']
[]
```
:::
:::

::: exercise 各学院的总数 {level=3}
文件 `merits.txt` 每行记录一次表扬，写作 `name,house`（名字,学院），例如 `Ana,Oak`。编写程序读取它，按学院名的字母顺序输出每个学院得到表扬的次数。用 `Ana,Oak`、`Ben,Ash`、`Cy,Oak`、`Dee,Elm`、`Eli,Oak` 和 `Fay,Ash` 这几行测试它。

::: solution
```python
with open("merits.txt", "w") as f:
    for entry in ["Ana,Oak", "Ben,Ash", "Cy,Oak", "Dee,Elm", "Eli,Oak", "Fay,Ash"]:
        f.write(entry + "\n")

counts = {}
with open("merits.txt") as f:
    for line in f:
        line = line.strip()
        if line == "":
            continue
        name, house = line.split(",")
        counts[house] = counts.get(house, 0) + 1

for house in sorted(counts):
    print(house, counts[house])
```

输出：

```text
Ash 2
Elm 1
Oak 3
```

第一个代码块写出测试用的文件。`name, house = line.split(",")` 把一行拆成含两个元素的列表，并一次把它们放进两个变量；如果某一行不是恰好有一个逗号，它会引发 `ValueError`。计数用的是[[python-2/dictionaries#alg-count]]的字典模式。
:::
:::
