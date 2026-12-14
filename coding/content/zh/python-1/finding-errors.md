下面这个程序本应数出单词“education”（教育）中的元音字母。一共有五个：e、u、a、i 和 o。

```python
word = "education"
for letter in word:
    vowels = 0
    if letter in "aeiou":
        vowels = vowels + 1
print("元音个数：", vowels)
```

输出：

```text
元音个数： 0
```

没有错误信息，也没有崩溃——只有一个错误的答案，而且给得信心十足。这六行中有某个地方没有按我们的意思去做，而计算机无法告诉我们是哪里，因为它不知道我们的意思。找出它，是我们的任务。

从初学者到写了三十年软件的人，每个程序员都要花很大一部分时间来查找和改正错误。程序中的错误叫作 **bug**，去除它们叫作**调试**。这并不表示你不擅长编程；这*就是*编程。本章把你在本课程中学过的有关错误的内容汇集在一起：三种错误，怎样读懂 Python 的错误信息，你最常遇到的信息，以及一套冷静的、一步一步的方法，用来追查那些根本不给出信息的错误——包括上面这一个。

## 三种错误 {#sec-kinds}

::: definition 语法错误、运行时错误和逻辑错误 {#def-error-kinds}
- **语法错误**是指某一行不是正确的 Python 写法——缺少冒号、括号或引号，关键字拼错，缩进不对。Python 在运行之前会检查整个程序，所以语法错误会使程序**在执行任何一行之前**就停止。
- **运行时错误**发生在程序运行过程中：某一行的写法正确，但它要求做不可能的事，例如除以零，使用没有值的名字，或者连接字符串与数。程序**停在那一行**；它前面的各行已经执行过了。
- **逻辑错误**是程序所做的事不对：它一直运行到结束，没有任何信息，但结果是**错的**。逻辑错误最难找，因为 Python 看不见它们。
:::

数元音的程序有一个逻辑错误。缺少冒号是语法错误，`print(10 / 0)` 则是运行时错误。知道自己面对的是哪一种，就知道该从哪里入手：对于前两种，Python 会指出是哪一行；对于第三种，你必须自己调查。

::: quiz
一个程序输出了三行正确的内容，然后停下来，报告 `ZeroDivisionError: division by zero`。这是哪种错误？
- [ ] 语法错误
- [x] 运行时错误
- [ ] 逻辑错误
- [ ] 不可能是错误，因为已经有一些输出了
::: solution
程序已经开始运行，并产生了一些输出，所以不是语法错误（语法错误会在执行任何内容之前使程序停止）。然后它停在除以零的那一行，并给出错误信息：这是运行时错误。逻辑错误则不会给出任何信息。
:::
:::

## 读懂错误信息 {#sec-traceback}

发生运行时错误时，Python 会输出一段**回溯信息**（traceback）。下面就是一个例子：

```python
names = ["艾娃", "小本", "小陈"]
for i in range(4):
    print(names[i])
```

```text
艾娃
小本
小陈
Traceback (most recent call last):
  File "names.py", line 3, in <module>
    print(names[i])
          ~~~~~^^^
IndexError: list index out of range
```

::: algorithm 阅读回溯信息 {#alg-traceback}
```text
1. 先读最后一行。冒号前面是错误的种类
   （IndexError）；冒号后面用文字说明哪里出了错。
2. 读它上面的“File ..., line N”那一行：错误发生在第 N 行。
3. 看抄录下来的那一行代码，以及它下面的 ^ 或 ~ 标记，
   它们指向这一行中出错的部分。
4. 问自己：在那一刻，这一行中各变量的值是什么？
5. 找出它们为什么是这些值。原因可能在更前面的某一行。
```
:::

对于这段回溯信息：第3行的 `names[i]` 处发生了 `IndexError`（下标错误）。这个列表有3个元素，所以下标是0、1和2（[[python-1/lists#thm-list-index]]）。从输出可以看到，`艾娃`、`小本` 和 `小陈` 都输出了，所以循环是在第四次、`i` 为3时出错的。第5步把我们带到第2行：`range(4)` 多给了一个值。改正的办法是 `range(3)`——更好的是 `range(len(names))`，最好的是 `for name in names:`，它不可能超出末尾。

语法错误看上去稍有不同：没有“Traceback”那一行，只有文件、行号、带 `^` 标记的那一行代码以及错误信息。Python 对位置的猜测通常是对的，但有时真正的错误在它所报告的那一行的**前一行**——第1行打开却从未闭合的括号，可能到第2行才被发现。

## 你最常遇到的信息 {#sec-messages}

在短小的程序中，大多数错误都逃不出这几条信息。下面是 Python 3.14 的原文；更早的版本意思相同，只是用词略少一些。

| 信息 | 种类 | 常见原因 | 例子 |
|---|---|---|---|
| `SyntaxError: expected ':'` | 语法 | `if`、`elif`、`else`、`while`、`for` 后面缺少冒号 | `if age >= 13` |
| `SyntaxError: unterminated string literal` | 语法 | 缺少右引号 | `print("Hello)` |
| `SyntaxError: '(' was never closed` | 语法 | 缺少右括号 | `total = (3 + 4 * 2` |
| `SyntaxError: invalid syntax. Maybe you meant '==' …` | 语法 | 在条件中用了 `=` | `elif x = 4:` |
| `IndentationError: expected an indented block …` | 语法 | 冒号后面的语句块没有缩进 | `for` 行后面跟着没有缩进的一行 |
| `IndentationError: unindent does not match …` | 语法 | 同一语句块中各行的缩进不一致 | 一行4个空格，下一行2个空格 |
| `NameError: name '…' is not defined` | 运行时 | 名字拼错，或者在赋值之前就使用 | `print(scor)` |
| `TypeError: can only concatenate str (not "int") to str` | 运行时 | 用 `+` 连接字符串与数 | `"命数： " + lives` |
| `ValueError: invalid literal for int() …` | 运行时 | 给 `int` 的文字不是整数 | `int("ten")` |
| `IndexError: list index out of range` | 运行时 | 下标太大（常常是差一） | 对有3个元素的列表写 `names[3]` |
| `ZeroDivisionError: division by zero` | 运行时 | 除以一个值为0的变量 | 求空列表的平均数 |
| `AttributeError: … has no attribute '…'` | 运行时 | 方法名拼错，或者这种类型没有这个方法 | `word.uper()`、`names.add("艾娃")` |

Python 常常会附上一个有帮助的猜测：`NameError: name 'scor' is not defined. Did you mean: 'score'?`，或者对于拼错的关键字，`SyntaxError: invalid syntax. Did you mean 'while'?`。要把整条信息读完——它是在帮助你。

::: example 两个语法错误 {#ex-syntax}
找出并改正错误。

```python
age = 15
if age >= 13
    print("青少年")
for i in range(3):
print(i)
```

::: solution
Python 一次只报告一个错误。首先：

```text
  File "teen.py", line 2
    if age >= 13
                ^
SyntaxError: expected ':'
```

加上冒号之后，它报告第二个：

```text
  File "teen.py", line 5
    print(i)
    ^^^^^
IndentationError: expected an indented block after 'for' statement on line 4
```

改正后：

```python
age = 15
if age >= 13:
    print("青少年")
for i in range(3):
    print(i)
```

输出：

```text
青少年
0
1
2
```

每个以冒号结尾的行，后面都必须有一个缩进的语句块。短小程序中的大多数语法错误，不是缺少冒号、引号或括号，就是缩进问题——先检查这些。
:::
:::

::: example 空列表引起的运行时错误 {#ex-runtime}
这个程序对一般的得分列表没有问题，但遇到空列表就会崩溃。解释原因并改正。

```python
scores = []
total = 0
for s in scores:
    total = total + s
print("平均分：", total / len(scores))
```

::: solution
```text
Traceback (most recent call last):
  File "average.py", line 5, in <module>
    print("平均分：", total / len(scores))
                      ~~~~~~^~~~~~~~~~~~~
ZeroDivisionError: division by zero
```

没有得分时，`len(scores)` 是0，而任何数都不能除以0。这一行是正确的 Python 代码——只有遇到这种特殊的数据，问题才会出现，这正是运行时错误的典型特点。改正的办法是先决定程序在这种情况下应该做什么，并首先检查这种情况：

```python
if len(scores) == 0:
    print("还没有得分。")
else:
    print("平均分：", total / len(scores))
```

用空的输入、零以及其他“边界”值来测试，能赶在用户之前发现这类运行时错误。
:::
:::

## 查找逻辑错误 {#sec-logic}

逻辑错误不给出任何信息，所以我们必须自己找到它。每种方法背后的思想都是一样的：**把程序实际所做的与它应该做的，一步一步地比较，直到找到第一个不同的地方。**错误就在那里。

::: algorithm 调试逻辑错误 {#alg-debug}
```text
1. 重现：找一个会得到错误答案的小输入，
   并用手算出正确答案。
2. 看内部：用这个输入跟踪程序，可以用跟踪表，
   也可以加几行 print 来显示变量。
3. 把每一步与你预期的比较，找出第一个不同的步骤。
   错误就在那一行，或者就在它前面。
4. 只改一处，用同样的输入再运行一次，检查答案。
5. 再用其他输入测试，确保这次改正没有弄坏别的地方。
```
:::

### 方法1：跟踪表

回到数元音的程序。输入越小，跟踪表越短，所以我们用单词“code”来试，它有2个元音字母。

::: widget tracer
code: word = "code" | for letter in word: |     vowels = 0 |     if letter in "aeiou": |         vowels = vowels + 1 | print("Vowels:", vowels)
vars: letter; vowels
caption: 用“code”单步执行这个有错误的数元音程序，在跟踪表中观察 `vowels`：先是0，在“o”之后变成1，到下一个字母又回到0，在“e”之后又变成1。输出的答案是1，而不是2。第一个出错的步骤，就是 `vowels` 掉回0的那一步——而造成这一点的是 `vowels = 0` 这一行，它每次循环都会执行。
:::

跟踪表把问题清楚地显示了出来：**每次**迭代开始时，`vowels` 都被设回0，所以它永远不可能超过1，而最后的答案只说明了最后一个字母是不是元音。“education”以 n 结尾，所以输出0。设置初值的那一行应该放在循环*之前*——设置一次，改变多次，如 [[python-1/while-loops]] 所说：

```python
word = "education"
vowels = 0
for letter in word:
    if letter in "aeiou":
        vowels = vowels + 1
print("元音个数：", vowels)
```

输出：

```text
元音个数： 5
```

### 方法2：输出变量

对于很长的循环，在纸上画跟踪表太慢了。可以换个办法，让程序告诉你它在做什么：在循环里临时加一个显示变量的 `print`。

```python
word = "education"
for letter in word:
    vowels = 0
    if letter in "aeiou":
        vowels = vowels + 1
    print("DEBUG letter:", letter, "vowels:", vowels)
print("元音个数：", vowels)
```

输出：

```text
DEBUG letter: e vowels: 1
DEBUG letter: d vowels: 0
DEBUG letter: u vowels: 1
DEBUG letter: c vowels: 0
DEBUG letter: a vowels: 1
DEBUG letter: t vowels: 0
DEBUG letter: i vowels: 1
DEBUG letter: o vowels: 1
DEBUG letter: n vowels: 0
元音个数： 0
```

处理完 d 之后，`vowels` 回到了0，尽管我们已经数过 e：计数被丢掉了。调试用的输出行要以 `DEBUG`（调试）之类的标记开头，并写上变量名，这样既容易读，事后也容易找到并删除。这就相当于在 Scratch 舞台上观察变量的显示框。

::: example 错误的平均数 {#ex-average}
这个程序对满分10分的得分输出了平均数10.0——很可疑，因为大多数得分都低于10。找出错误。

```python
scores = [8, 9, 7, 10, 6]
total = 0
for s in scores:
    total = total + s
average = total / 4
print("平均分：", average)
```

::: solution
输出：

```text
平均分： 10.0
```

**重现并预期：**得分加起来是40，一共有5个，所以平均数应该是8.0。**看内部：**在循环之后输出 `total`，显示40，这是对的，所以循环没有问题，错误一定在后面。**比较：**第5行除以4，但有5个得分。有人为四个得分的列表写了这个程序，后来又加了一个得分。**改正：**`average = total / len(scores)`，它输出 `平均分： 8.0`，而且不管有多少个得分，都是正确的。直接写在代码里的数，例如这个4，是错误的常见来源；应该让程序把它们算出来。
:::
:::

### 方法3：大声讲解

许多程序员在桌上放一个小玩具——按照传统是一只橡皮鸭——遇到困难时，就把程序一行一行地讲给它听：“这一行把 `vowels` 设为0。然后对每个字母……哦。”准确地说出每一行做什么，会迫使你去读自己**写**的内容，而不是自己**想**写的内容；常常讲到一半，错误就自己现身了。朋友比鸭子更管用；请人帮忙完全没有问题，而把问题讲清楚，正是求助的最好方式。

::: warning 不要随意乱改
程序不正常时，人们很容易随便改点什么——什么都行——再运行一次，碰碰运气。这很少奏效，而且常常在旧错误之上又添新错误。一次只改一处，并且只有在你有理由认为它就是原因时才改。如果某处改动没有用，在尝试下一个想法之前，先把它**改回去**。程序正常之后，要再做一遍测试：改正了一处，可能会弄坏另一处。
:::

## 首先要检查的常见逻辑错误 {#sec-common}

短小程序中的大多数逻辑错误，不外乎那么几种。程序给出错误答案时，先检查这些。

- **差一：**`range` 停得早了一步或晚了一步，或者下标大了一（[[python-1/for-loops-and-range#sec-off-by-one]]）。
- **边界处的比较写错：**该用 `>=` 的地方用了 `>`。要恰好用边界值来测试。
- **在循环里面设置初值：**计数器或累加和在循环里面、而不是在循环之前设为0，就像数元音的程序那样。
- **缺少括号：**把 `(a + b + c) / 3` 写成了 `a + b + c / 3`。
- **忘记转换输入：**`input` 返回字符串，所以 `"7" != 7` 是 `True`，`"12" + "3"` 是 `"123"`。
- **条件的顺序：**在 `if … elif` 中，较宽松的条件放在前面，截住了本该由后面分支处理的情况。
- **缩进的位置不对：**本应在循环之后执行一次的行放进了循环里，或者反过来。

::: quiz
一个程序应该数出 `[40, 39, 65, 40, 90]` 中40分及以上的成绩个数。它输出2。哪一行最可能有错？
- [ ] `count = 0`
- [ ] `for m in marks:`
- [x] `if m > 40:`
- [ ] `print(count)`
::: solution
40分及以上的成绩有四个（40、65、40和90），而程序只找到2个：两个40被漏掉了。这直接指向边界：对于恰好40，`m > 40` 为假。条件应该是 `m >= 40`。正是因为选择的测试数据包含了边界值，错误才显现出来。
:::
:::

::: example 每种各一个 {#ex-three-bugs}
这个程序应该输出三个价格（以英镑为单位）的总和与平均数。它包含一个语法错误、一个运行时错误和一个逻辑错误。按照 Python 揭示它们的顺序，找出并改正。

```python
prices = [2.50, 1.20, 3.00]
total = 0
for p in prices
    total = total + p
average = total / 2
print("总计：£" + total)
print("平均：", average)
```

::: solution
**第一次运行**——一个语法错误，什么都还没有执行：

```text
  File "prices.py", line 3
    for p in prices
                   ^
SyntaxError: expected ':'
```

加上冒号。**第二次运行**——第6行出现一个运行时错误：

```text
Traceback (most recent call last):
  File "prices.py", line 6, in <module>
    print("总计：£" + total)
          ~~~~~~~~~~^~~~~~~
TypeError: can only concatenate str (not "float") to str
```

`total` 是浮点数，不能用 `+` 与字符串连接。改用 f-string。**第三个**——没有信息，但用手算核对答案，就发现了逻辑错误：有3个价格，第5行却除以2。改正后的程序：

```python
prices = [2.50, 1.20, 3.00]
total = 0
for p in prices:
    total = total + p
average = total / len(prices)
print(f"总计：£{total:.2f}")
print(f"平均：£{average:.2f}")
```

输出：

```text
总计：£6.70
平均：£2.23
```

之所以能找到逻辑错误，只是因为我们算出了预期的答案 $6.70 \div 3 \approx 2.23$，并作了比较。这三个错误 Python 一个也没有替我们改正，但它直接指出了其中两个的位置。
:::
:::

::: history
早在计算机出现之前，工程师就把故障叫作“bug”（虫子）——托马斯·爱迪生（Thomas Edison）在19世纪70年代的书信中就用过这个词。最有名的计算机 bug 是一只真正的虫子：1947年9月9日，操作哈佛 Mark II 计算机的团队发现一只飞蛾卡在一个继电器里，他们把它取出来，用胶带贴在工作日志上，并写道：“首次发现真正的虫子（First actual case of bug being found）。”格蕾丝·霍珀（Grace Hopper）参与过 Mark II 的工作，后来又编写了最早的一批编译器；她很喜欢讲这个故事，那一页日志现在保存在史密森学会的美国国家历史博物馆。几年之后，在剑桥大学，莫里斯·威尔克斯（Maurice Wilkes）为 EDSAC 计算机编写程序；他后来回忆说，有一刻他忽然意识到，自己余生的很大一部分时间都将用来查找自己程序中的错误。从那以后，每个程序员都有过同样的发现。
:::

## 接下来学什么

现在，你已经拥有了初级程序员的全套工具：输出、变量、数、字符串、输入、判断、循环、列表——以及一套改正错误的方法。下一门课程 [[python-2]] 增加了函数，它把程序分成有名字的小块，每一块都可以单独测试；其中的 [[python-2/testing-your-code]] 一章介绍怎样选择测试数据，以及怎样自动检查程序。[[algorithms-1/tracing-algorithms]] 用跟踪表来理解和修复不熟悉的算法；面向年龄更大的学生，[[programming-techniques/debugging-strategies]] 会讲到调试器、断言，以及用减半的方法查找错误。

::: summary
- **语法错误**使程序在运行之前就停止；**运行时错误**使程序停在出错的那一行；**逻辑错误**给出错误答案，却没有任何信息。
- **从下往上**读回溯信息：先看错误的种类和哪里出了错，再看行号以及这一行中被标记的部分。原因可能在更前面的某一行。
- 熟悉常见的信息：`SyntaxError`、`IndentationError`、`NameError`、`TypeError`、`ValueError`、`IndexError`、`ZeroDivisionError`、`AttributeError`。
- 要找出逻辑错误：用小的输入重现它，用手算出正确答案，用**跟踪表**或**调试输出**查看内部，找出第一个不同的步骤。
- 把代码一行一行地大声讲解出来。一次只改一处，没有用的改动要改回去。
- 先检查最常见的几种：差一，边界，在循环里面设置初值，括号，没有转换的输入，条件的顺序，缩进。
:::

## 习题

::: exercise 哪一种？ {level=1}
说出下面各项是语法错误、运行时错误还是逻辑错误。
(a) `print("Hi"` (b) `print(10 / 0)` (c) 一个本应从1加到10的程序，用了 `range(1, 10)`，输出45 (d) `int("five")` (e) `while x > 0` 后面没有冒号。

::: solution
(a) 语法错误——括号一直没有闭合。(b) 运行时错误——`ZeroDivisionError`。(c) 逻辑错误——它运行时没有任何抱怨，但得到45而不是55，因为 `range(1, 10)` 停在9。(d) 运行时错误——`ValueError`。(e) 语法错误——`expected ':'`。
:::
:::

::: exercise 阅读回溯信息 {level=1}
哪里出了错？在哪一行？最可能的改正办法是什么？

```text
Traceback (most recent call last):
  File "game.py", line 4, in <module>
    print("得分： " + score)
          ~~~~~~~~~~^~~~~~~
TypeError: can only concatenate str (not "int") to str
```

::: solution
在第4行，程序试图用 `+` 连接字符串 `"得分： "` 与 `score` 中的整数，这是不允许的。改正：`print("得分：", score)`、`print("得分： " + str(score))` 或 `print(f"得分： {score}")`。
:::
:::

::: exercise 改正语法 {level=1}
找出全部三个语法错误，并写出改正后的程序。

```python
name = input("名字： )
if name == "萨姆"
    print("嗨，萨姆！")
else:
print("你好，陌生人")
```

::: solution
第1行的提示语缺少右引号；第2行缺少冒号；第5行在 `else:` 下面没有缩进。改正后：

```python
name = input("名字： ")
if name == "萨姆":
    print("嗨，萨姆！")
else:
    print("你好，陌生人")
```
:::
:::

::: exercise 太小的总和 {level=2 check="2"}
这个程序输出什么？解释错误并改正。（输入有错误的程序所输出的数。）

```python
nums = [3, 5, 2]
for n in nums:
    total = 0
    total = total + n
print("总和：", total)
```

::: solution
它输出 `总和： 2`。`total = 0` 在循环里面，所以每次迭代开始时都会被重新设置，最后的值就只是最后一个数2。把 `total = 0` 移到 `for` 行的上面；程序就会输出 `总和： 10`。
:::
:::

::: exercise 边界错误 {level=2 check="2"}
这个程序应该数出40分及以上的成绩个数。用 `[40, 39, 65, 40, 90]` 跟踪它，说出它输出什么，并加以改正。（输入有错误的程序所输出的内容。）

```python
marks = [40, 39, 65, 40, 90]
count = 0
for m in marks:
    if m > 40:
        count = count + 1
print(count)
```

::: solution
| `m` | `m > 40`？ | `count` |
|---|---|---|
| 40 | False | 0 |
| 39 | False | 0 |
| 65 | True | 1 |
| 40 | False | 1 |
| 90 | True | 2 |

它输出 `2`，但有四个成绩在40分及以上。“40分及以上”是 `m >= 40`；这样改正之后，它输出 `4`。
:::
:::

::: exercise 奇怪的乘法表 {level=2}
这个程序应该输出7的乘法表，从 `1 x 7 = 7` 到 `12 x 7 = 84`。它运行时没有报错，但输出从 `1 x 7 = 8` 开始，到 `11 x 7 = 18` 结束。找出两个逻辑错误。

```python
table = 7
for n in range(1, 12):
    print(n, "x", table, "=", n + table)
```

::: solution
计算时用了 `+` 而不是 `*`，所以输出的是 `n + 7`。而 `range(1, 12)` 停在11，这是“差一”错误。改正后：

```python
table = 7
for n in range(1, 13):
    print(n, "x", table, "=", n * table)
```

它输出十二行，从 `1 x 7 = 7` 到 `12 x 7 = 84`。把输出的第一行和最后一行与你预期的相比较，往往就足以发现这两类错误。
:::
:::

::: exercise 永不结束的游戏 {level=3}
在这个猜数游戏中，玩家输入了正确答案7，但程序永远不停地说“错了”。用你所知道的有关 `input` 的知识解释原因，并加以改正。

```python
secret = 7
guess = input("猜一猜： ")
while guess != secret:
    guess = input("错了，再猜一次： ")
print("猜对了！")
```

::: solution
`input` 返回字符串，所以 `guess` 是 `"7"`，而 `secret` 是整数 `7`。字符串永远不等于数——`"7" != 7` 是 `True`——所以循环条件永远为真。没有错误信息，因为比较字符串与数是允许的；只不过结果总是“不相等”。这是一个逻辑错误。把两处输入都加以转换，就能改正：

```python
secret = 7
guess = int(input("猜一猜： "))
while guess != secret:
    guess = int(input("错了，再猜一次： "))
print("猜对了！")
```

加一行调试输出，例如 `print("DEBUG", repr(guess), repr(secret))`，就会显示 `'7' 7`：一个值有引号，另一个没有，真相就大白了。
:::
:::

::: exercise 调试你自己的程序 {level=3}
拿出你在本课程中写过的一个能正常运行的程序。请一位朋友在里面放入**一个**小错误，不告诉你在哪里——把 `>=` 改成 `>`，把某一行移进或移出循环，改变一个 range，或者删去一处类型转换。然后用 [[#alg-debug]] 中的方法找到它：选择一个输入，用手算出正确答案，用跟踪表或调试输出找出第一个不同的步骤。按顺序写下你尝试过的做法。交换角色，再做一次。

::: solution
答案各不相同。一份好的记录是这样的：“输入 `[3, 8, 5]`，预期最大值是8，得到5。在循环里加上 `print('DEBUG', x, largest)`。输出显示 `largest` 在8之后变成了5，所以是比较写错了：写成了 `if x < largest:`，而不是 `>`。改回来，再次运行：8。用 `[8, 3, 5]` 和 `[-2, -9]` 测试：8和 −2，都正确。”重要的是，每一步都以证据为依据——也就是程序实际做了什么——而不是靠猜测，并且改正之后用不止一个输入进行了测试。
:::
:::
