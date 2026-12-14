一家电影院的票价是：12岁以下儿童4英镑，65岁及以上的人5英镑，其他人8英镑。科米写了一个计算票价的函数，试了一下，结果正常：

```python
def ticket_price(age):
    if age < 12:
        return 4
    elif age > 65:
        return 5
    else:
        return 8

print(ticket_price(7))
print(ticket_price(30))
print(ticket_price(80))
```

输出：

```text
4
8
5
```

一个儿童、一个成人、一个老人：三个票价都对，所以程序完成了——是吗？电影院开业第一天，一位65岁的顾客被收了8英镑，而不是5英镑。再看看第二个条件：当 `age` 恰好是65时，`age > 65` 为假。规则说的是“65岁*及以上*”，所以应当写成 `age >= 65`。

科米确实测试了她的程序。问题在于，她选的测试不可能发现这个错误：7、30和80都稳稳地落在各自的组内。错误藏在两组之间的**边缘**，只有*正好在*边缘上的测试才能抓住它。这一章讲的就是有意识地测试：选择有可能找出错误的测试数据，自动检查结果、使每次修改之后都能重新运行测试，以及让程序在用户输入意料之外的内容时也能应付自如。

## 测试是为了什么 {#sec-why}

::: definition 测试 {#def-testing}
**测试**就是用选定的输入运行程序（或一个函数），把它实际做的事与它**应当**做的事——也就是**预期结果**——相比较。预期结果要事先根据规格说明得出，而不是从程序中得出。一个**测试用例**是一个输入连同它的预期结果。**测试计划**是一列测试用例，经过选择，覆盖程序必须处理的各种输入。
:::

这个定义中有两个词最重要。**事先**：如果你先运行程序，再判断它的答案看起来对不对，你往往就会相信它，连同错误一起相信。**规格说明**：预期结果来自程序*应当*做什么——在这里就是电影院的票价表——而不是来自阅读代码。

任何一组测试都不能证明程序没有错误，因为可能的输入通常太多，不可能全部试一遍。好的测试所能做的，是用尽可能少的用例找出尽可能多的错误。正如计算机科学家艾兹赫尔·迪杰斯特拉（Edsger Dijkstra）所说，测试可以表明错误存在，却永远不能表明错误不存在。正因为如此，精心选择测试用例才这么重要。

## 选择测试数据 {#sec-data}

考试机构和程序员把测试数据分成几类。每一类能找出不同种类的错误。

::: definition 正常数据、边界数据和错误数据 {#def-test-data}
- **正常数据**是典型的、合理的输入，程序应当接受并处理：例如年龄30。
- **边界数据**是位于一个范围或一个组的边缘上，以及紧挨着每个边缘两侧的输入：年龄11和12，64和65。有些课程大纲把允许范围最两端的值（例如0和120）叫作**极端数据**。
- **错误数据**是程序应当拒绝、或者不崩溃地处理的输入：年龄 `-5`、`200`，或者单词 `twelve`（十二）。有些课程大纲把它再分成**无效**数据（类型正确但超出范围，例如 `-5`）和**错误**数据（类型完全不对，例如 `twelve`）。
:::

为什么要测边界？因为条件中最常见的失误，就是把 `<=` 写成 `<`（或把 `>=` 写成 `>`），以及在 `range` 的末尾差了一——正是你在[[python-1/for-loops-and-range]]中见过的“差一”错误。这样的失误，每一个都只在*一个*值处改变程序的行为，那就是边界，而正常数据从不接近它。

::: example 电影院的测试计划 {#ex-plan}
为 `ticket_price` 写一个测试计划，用它测试科米的版本，并改正它发现的错误。

::: solution
票价在12岁和65岁处改变，所以我们在每个改变点的两侧都测试，再加上每组一个正常值，以及合理的最小年龄。

| 测试 | 年龄 | 种类 | 预期 | 科米的结果 | 通过？ |
|---|---|---|---|---|---|
| 1 | 7 | 正常（儿童） | 4 | 4 | 是 |
| 2 | 30 | 正常（成人） | 8 | 8 | 是 |
| 3 | 80 | 正常（老人） | 5 | 5 | 是 |
| 4 | 11 | 边界：最大的儿童 | 4 | 4 | 是 |
| 5 | 12 | 边界：最小的成人 | 8 | 8 | 是 |
| 6 | 64 | 边界：最大的成人 | 8 | 8 | 是 |
| 7 | 65 | 边界：最年轻的老人 | 5 | **8** | **否** |
| 8 | 0 | 极端：婴儿 | 4 | 4 | 是 |

测试7没有通过。改正的办法是把 `age > 65` 改成 `age >= 65`；再把整个计划运行一遍，所有测试都通过了。改正之后重新运行*全部*测试，而不只是没通过的那一个，这很重要：一次改正可能会弄坏原来正常的东西。
:::
:::

::: algorithm 选择边界测试 {#alg-boundary}
```text
对于程序行为发生改变的每一处
（if 或 while 中的每个比较，范围的每一端）：
1. 找出发生改变的那个确切的值。
2. 测试这个值，以及紧挨在它下面和上面的值。
   （对整数：减 1 和加 1。对小数：相差一小步。）
3. 还要测试允许的最小值和最大值，
   以及刚刚超出它们的值。
4. 运行之前，写下每个测试的预期结果。
```
:::

::: quiz
一个游戏接受1到10的关卡编号。要检查界限，哪一组测试最好？
- [ ] 3、5、7
- [ ] 1、10
- [x] 0、1、10、11
- [ ] −100、100
::: solution
0和11刚刚超出允许的范围，应当被拒绝；1和10是范围内最两端的值，应当被接受。像把 `level <= 10` 误写成 `level < 10` 这样的错误，只有在10处才会暴露。3、5和7是正常数据——有用，但不能发现边缘处的错误。
:::
:::

## 用 assert 自动检查结果 {#sec-assert}

手工执行测试计划——输入每个数据，读出每个输出，再与表格对照——很慢，而且只要看错一行，就可能放过一个错误。更糟的是，每次修改程序之后，都应当把整个计划重新执行一遍。所以程序员让计算机来做检查。

::: definition assert 语句 {#def-assert}
语句 `assert condition` 检查 `condition` 是否为 `True`。如果是，什么也不发生，程序继续运行。如果是 `False`，程序以 `AssertionError`（断言错误）停止，并显示没有通过检查的那一行。`assert condition, message` 还会显示 `message`。
:::

用 `assert` 编写的测试，把函数的**返回值**与预期结果比较。负责计算的函数应当用 `return` 返回结果而不是输出它（[[python-2/parameters-and-return#thm-print-vs-return]]），这就是一个重要的理由：返回的值可以自动检查。

::: example 把科米的测试写成代码 {#ex-assert}
把[[#ex-plan]]的测试计划写成一个测试函数，并用它测试科米原来的版本。

::: solution
```python
def ticket_price(age):
    if age < 12:
        return 4
    elif age > 65:
        return 5
    else:
        return 8

def test_ticket_price():
    assert ticket_price(7) == 4
    assert ticket_price(30) == 8
    assert ticket_price(80) == 5
    assert ticket_price(11) == 4
    assert ticket_price(12) == 8
    assert ticket_price(64) == 8
    assert ticket_price(65) == 5, "65 岁应当算老人"
    assert ticket_price(0) == 4
    print("全部测试通过")

test_ticket_price()
```

输出：

```text
Traceback (most recent call last):
  File "cinema.py", line 20, in <module>
    test_ticket_price()
    ~~~~~~~~~~~~~~~~~^^
  File "cinema.py", line 16, in test_ticket_price
    assert ticket_price(65) == 5, "65 岁应当算老人"
           ^^^^^^^^^^^^^^^^^^^^^
AssertionError: 65 岁应当算老人
```

前六个检查悄无声息地通过了。第七个没有通过，Python 直接指出了它，并附上我们写的信息。把 `ticket_price` 中的 `>` 改成 `>=`，再运行这个文件，输出是

```text
全部测试通过
```

从此以后，无论谁修改 `ticket_price`——比如增加学生票价——只要运行 `test_ticket_price()`，不到一秒钟就知道有没有弄坏什么。
:::
:::

::: algorithm 编写自动测试 {#alg-tests}
```text
1. 在被测试的函数旁边，写一个名为 test_<名字> 的函数。
2. 对于测试计划中的每个用例，加一行：
       assert <名字>(<输入>) == <预期结果>
3. 以 print("全部测试通过") 结尾。
4. 写完函数之后、每次修改之后，都运行测试。
5. 发现新的错误时，先添加一个能暴露它的测试，
   然后改正错误，并检查新的测试通过了。
```
:::

第5步是一个值得养成的习惯：你改正过的每一个错误都有一个测试，它就再也不能悄悄地溜回来了。

::: warning 用 == 测试小数
浮点数只能存储有限位的二进制数字，所以许多小数并不精确：

```python
print(0.1 + 0.2)
print(0.1 + 0.2 == 0.3)
```

输出：

```text
0.30000000000000004
False
```

所以，即使函数是对的，`assert add_up([0.1, 0.2]) == 0.3` 也可能不通过。当结果是浮点数时，要测试它是否*足够接近*：`assert abs(result - 0.3) < 0.000001`，或者使用 `round(result, 2) == 0.3`。金额通常最好以最小货币单位（例如“分”）的整数来存储。小数为什么会这样，在[[data-representation]]中有解释。
:::

## 验证输入 {#sec-validation}

测试检查的是*我们的*代码对不对。但程序还会遇到它无法控制的数据：用户输入的任何内容，文件中的任何内容。好的程序会在使用这些数据之前先检查它们。

::: definition 输入验证 {#def-validation}
**验证**就是在程序使用输入之前，检查它是否合理、是否符合预期的形式；如果不符合，就重新询问（或报告问题）。常见的检查有：**存在性检查**（确实输入了内容）、**类型检查**（例如它是整数）、**范围检查**（它在界限之内）、**长度检查**（它的字符数正确）和**格式检查**（它符合某种模式，例如邮政编码）。验证不能判断数据是不是*真的*——只能判断它是不是*合理的*：仍然可能有人输入错误的年龄。
:::

如果没有验证会怎样？下图运行一个只用一行询问年龄的程序，给它的输入是 `twelve`。

::: widget tracer
code: age = int(input("Age: ")) | print("Next year you will be", age + 1)
inputs: twelve
table: none
caption: 没有验证时的错误数据。单步运行：`input` 返回字符串“twelve”，`int` 无法把它变成数，所以程序还没到第二行就以 `ValueError` 停止了。用户绝不应当仅仅因为输入了一个单词，就看到这样的崩溃。
:::

::: example 一直询问，直到回答有效 {#ex-validate}
编写函数 `get_age()`，不断询问，直到用户输入一个0到120的整数，然后把它以 `int` 的形式返回。

::: solution
```python
def get_age():
    while True:
        text = input("年龄：").strip()
        if not text.isdigit():
            print("请输入一个整数，例如 12。")
        elif int(text) > 120:
            print("这个年龄太大了，请检查。")
        else:
            return int(text)

age = get_age()
print("你明年的年龄是", age + 1)
```

一次运行，用户输入的内容跟在每个提示信息后面：

```text
年龄：twelve
请输入一个整数，例如 12。
年龄：
请输入一个整数，例如 12。
年龄：150
这个年龄太大了，请检查。
年龄：12
你明年的年龄是 13
```

只有当文字非空且每个字符都是数字时，`text.isdigit()` 才为 `True`，所以它一次完成了存在性检查和类型检查：它拒绝 `twelve`、空的回答，也拒绝 `-5`（`-` 不是数字），所以负的年龄不可能通过。只有在知道文字全是数字之后，我们才调用 `int`，所以转换不会失败。接下来是范围检查。`while True` 使程序不断询问，直到 `return` 结束函数。
:::
:::

::: example 一个检查，适用于各种范围 {#ex-get-number}
同样的任务也可以用你在[[python-2/files]]中学过的 `try` 和 `except` 完成：尝试转换，如果引发 `ValueError`，就再问一次。编写函数 `get_number(prompt, low, high)`，用这种办法并同时检查范围，然后把它用在一个选项为1到4的菜单中。

::: solution
```python
def get_number(prompt, low, high):
    while True:
        try:
            n = int(input(prompt))
        except ValueError:
            print("这不是整数。")
            continue
        if low <= n <= high:
            return n
        print("可选的范围是", low, "到", high)

choice = get_number("选项 (1-4)：", 1, 4)
print("你选择了", choice)
```

一次运行，用户输入的内容跟在每个提示信息后面：

```text
选项 (1-4)：abc
这不是整数。
选项 (1-4)：-3
可选的范围是 1 到 4
选项 (1-4)：4
你选择了 4
```

`int("abc")` 引发 `ValueError`，所以输出信息，然后 `continue` 回到循环的开头。与 `isdigit` 不同，`int` 乐于接受 `"-3"`（以及带空格的 `" 12"`），所以拒绝−3的是范围检查。最后一个输入4是边界值：它被接受了，本应如此。
:::
:::

因为 `low` 和 `high` 是参数，所以同一个函数既可以用于年龄（0到120），也可以用于菜单选项（1到4）或关卡（1到10）。跟踪器不能运行 `try`，所以下图省略了类型检查，单独运行 `get_number` 中检查范围的部分，用它询问一个1到10的关卡：

::: widget tracer
code: def get_number(prompt, low, high): |     n = int(input(prompt)) |     while n < low or n > high: |         print("Please choose from", low, "to", high) |         n = int(input(prompt)) |     return n | | level = get_number("Level (1-10): ", 1, 10) | print("Starting level", level)
inputs: 0; 11; 10
table: changes
caption: 函数内部用 `while` 循环进行的范围检查，输入依次是0、11和10——边界测试数据。这次调用把 `low` 设为1，把 `high` 设为10；“调用栈”面板把它们和 `n` 显示在一起。单步运行，观察条件：0和11被拒绝，10被接受并返回。如果把条件写成 `n < low or n >= high`，哪个输入会被错误地拒绝？
:::

::: quiz
依次给[[#ex-validate]]中的 `get_age` 输入 `"7.5"`、`"007"` 和 `"121"`。会发生什么？
- [ ] 它返回7.5
- [x] 它拒绝7.5，返回7
- [ ] 它拒绝全部三个，并再次询问
- [ ] 它在 `"007"` 处崩溃
::: solution
因为有小数点，`"7.5".isdigit()` 是 `False`，所以它被拒绝。`"007"` 全是数字；`int("007")` 是7，在范围之内，所以函数返回7，根本不会读取 `"121"`。`007` *应不应当*被接受，是规格说明要回答的问题——测试计划正是会促使你去思考这类事情。
:::
:::

::: history
1979年，格伦福德·迈尔斯（Glenford Myers）出版了《软件测试的艺术》（*The Art of Software Testing*），这是最早专门讲测试的书之一。书中主张，测试*找出*错误才算成功，而不是程序通过了才算成功；书中还给出了系统地选择测试数据的方法，包括把输入划分成应当同样对待的若干组，以及在各组之间的边缘处测试——也就是本章所讲的**边界值分析**。把测试写成代码、每次修改之后都运行，这种思想在20世纪90年代末和21世纪头十年广泛流传；从2001年的2.1版起，Python 的标准库就带有一个测试模块 `unittest`。
:::

## 自己试一试

使用[[python-2/modules-and-random]]中石头、剪刀、布游戏的 `winner(a, b)` 函数（或者现在就写出来：对玩家出的 `a` 和计算机出的 `b`，它返回 `"draw"`（平局）、`"player"`（玩家胜）或 `"computer"`（计算机胜））。

1. 写一个测试计划，包含出招的全部九种组合，以及每种组合的预期结果。
2. 把它变成含有九行 `assert` 的 `test_winner()`，并运行它。
3. 故意弄坏 `winner`（交换两个结果），检查有一个测试不通过，然后改正它。
4. 编写 `get_move()`，询问玩家出什么，并不断询问，直到回答经过 `strip()` 和 `lower()` 处理之后是三种出招（`rock`、`paper`、`scissors`）之一。用正常的、类似边界的（`"ROCK "`）和错误的（`"lizard"`、空的）输入手工测试它。

## 接下来学什么

从现在起，测试和验证是你编写的每个程序的一部分。[[programming-techniques/testing-and-validation]]会讲得更深入——测试整个程序，按照考试（例如英国的 GCSE 和 A-level 试卷）要求的方式编写测试计划，以及使用测试工具——[[programming-techniques/debugging-strategies]]则讲测试发现错误之后该怎么办。验证和它的局限会在[[networks-and-security]]中再次出现，在那里，检查每一项输入是网站抵御攻击的主要手段之一。

::: summary
- **测试**把程序所做的事与**预期结果**相比较，预期结果要事先根据规格说明得出。测试可以表明错误存在，不能证明没有错误。
- 选择**正常**数据、**边界**数据（每个边缘处和紧挨着它的两侧）和**错误**数据。边界测试能抓住正常数据会漏掉的 `<` 与 `<=` 混淆以及“差一”错误。
- 如果条件为假，`assert condition` 就以 `AssertionError` 停止。由若干 `assert` 行组成的 `test_…` 函数，能自动检查一个函数的返回值；每次修改之后都要运行它。
- 改正一个错误时，先为它添加一个测试。比较浮点数时允许有微小误差，不要用 `==`。
- **验证**在使用输入之前先检查它：存在性、类型、范围、长度和格式检查。在 `while` 循环中反复询问，直到输入有效；使用 `isdigit` 或 `try`/`except ValueError`，使错误的回答绝不会让程序崩溃。
:::

## 习题

::: exercise 测试数据的种类 {level=1}
一个程序要求输入0到50的测验分数。把下面每个输入归为正常、边界或错误数据：(a) 27；(b) 50；(c) 51；(d) `"fifty"`；(e) 0；(f) −1。

::: solution
(a) 正常；(b) 边界（允许的最大值）；(c) 边界，刚刚超出——它应当被拒绝，所以也是错误（无效）数据；(d) 错误（类型不对）；(e) 边界（允许的最小值）；(f) 边界，刚刚超出，应当被拒绝。刚刚超出界限的输入，既是边界测试，又是无效数据；重要的是它们得到了测试。
:::
:::

::: exercise 通过还是不通过？ {level=1}
下面哪些 `assert` 行不会通过？

```python
assert len("hello") == 5
assert 7 // 2 == 3.5
assert "cat" in ["cat", "dog"]
assert sorted([3, 1, 2]) == [1, 2, 3]
```

::: solution
只有第二行不通过：`7 // 2` 是整除，得到 `3`，不是 `3.5`。它不通过时，程序在那一行以 `AssertionError` 停止，后面的行不再检查。其他三行都为真。
:::
:::

::: exercise 数一数边界测试 {level=1 check="6"}
游乐园的一个项目只允许身高120厘米到195厘米（包括两端，按整厘米计）的人乘坐。按照[[#alg-boundary]]，有多少个边界测试值？（填写这个数。）

::: solution
对两个界限中的每一个，都测试界限本身以及紧挨在它下面和上面的值：119、120、121和194、195、196。共**6**个值。
:::
:::

::: exercise 用测试找出错误 {level=2}
对于有效的百分数，也就是0到100（包括两端）的整数，这个函数应当返回 `True`。编写边界处的测试，并用它们找出错误。

```python
def valid_percent(p):
    return 0 < p <= 100
```

::: solution
```python
def valid_percent(p):
    return 0 < p <= 100

def test_valid_percent():
    assert valid_percent(-1) == False
    assert valid_percent(0) == True
    assert valid_percent(1) == True
    assert valid_percent(99) == True
    assert valid_percent(100) == True
    assert valid_percent(101) == False
    print("全部测试通过")

test_valid_percent()
```

测试 `valid_percent(0) == True` 以 `AssertionError` 失败：0是有效的百分数，但 `0 < 0` 为假。改正的办法是 `0 <= p <= 100`；这样输出就是 `全部测试通过`。注意，像50这样的正常值不可能发现这个错误。
:::
:::

::: exercise 测试处理列表的函数 {level=2}
为 `largest(numbers)` 编写一个测试函数，它应当返回一个非空列表中最大的数。测试中要包括只有一个元素的列表、最大值在最前面的列表、最大值在最后面的列表，以及全是负数的列表。用你的测试检查下面这个版本：

```python
def largest(numbers):
    best = 0
    for n in numbers:
        if n > best:
            best = n
    return best
```

::: solution
```python
def largest(numbers):
    best = 0
    for n in numbers:
        if n > best:
            best = n
    return best

def test_largest():
    assert largest([5]) == 5
    assert largest([9, 2, 4]) == 9
    assert largest([2, 4, 9]) == 9
    assert largest([-3, -1, -7]) == -1
    print("全部测试通过")

test_largest()
```

负数的测试没有通过：`best` 从0开始，而没有哪个负数大于0，所以函数返回0。改正的办法是从第一个元素开始：`best = numbers[0]`。这是一个典型的错误，全是正数的“正常”列表永远暴露不了它；不寻常的情况才能发现它。
:::
:::

::: exercise 长度检查 {level=2}
编写 `valid_username(name)`，如果用户名的长度为3到12个字符，并且只由字母和数字组成，就返回 `True`（使用 `isalnum()`，它与 `isdigit` 类似，但也允许字母）。然后编写至少六个 `assert` 测试，其中包括边界。

::: solution
```python
def valid_username(name):
    return 3 <= len(name) <= 12 and name.isalnum()

def test_valid_username():
    assert valid_username("ab") == False
    assert valid_username("abc") == True
    assert valid_username("abcdefghijkl") == True
    assert valid_username("abcdefghijklm") == False
    assert valid_username("sam_99") == False
    assert valid_username("Sam99") == True
    assert valid_username("") == False
    print("全部测试通过")

test_valid_username()
```

输出：

```text
全部测试通过
```

边界测试是长度2、3、12和13。`"sam_99"` 检查格式规则（下划线既不是字母也不是数字），空字符串检查存在性。
:::
:::

::: exercise 验证菜单选项 {level=3}
使用本章的 `get_number`，如果用户依次输入 `five`、`0`、` 4`（前面有一个空格）和 `2`，调用 `get_number("选项 (1-4)：", 1, 4)` 会怎样？写出屏幕上显示的全部内容。

::: solution
```text
选项 (1-4)：five
这不是整数。
选项 (1-4)：0
可选的范围是 1 到 4
选项 (1-4)： 4
```

然后函数返回4。`int("five")` 引发 `ValueError`，所以输出第一条信息，`continue` 使程序再次询问。`0` 可以转换，但没有通过范围检查。`" 4"` 转换成4（`int` 忽略两端的空格）并通过范围检查，所以函数立刻返回，根本不会读取 `2`。
:::
:::

::: exercise 测试先行 {level=3}
现在请你重新编写[[python-2/parameters-and-return#ex-grade]]中的 `grade(mark)`，但这次要测试先行。在编写函数*之前*先写出 `test_grade()`，对每个等级界限（80、60、40）使用边界数据，然后编写 `grade` 并运行测试。你的边界测试最少需要多少行 `assert`？

::: solution
三个界限中的每一个都需要在两侧各测试一次（分数为整数时）：79和80，59和60，39和40。最少是6个测试；再加上极端值0和100，就是8个。

```python
def test_grade():
    assert grade(0) == "继续努力"
    assert grade(39) == "继续努力"
    assert grade(40) == "及格"
    assert grade(59) == "及格"
    assert grade(60) == "良好"
    assert grade(79) == "良好"
    assert grade(80) == "优秀"
    assert grade(100) == "优秀"
    print("全部测试通过")

def grade(mark):
    if mark >= 80:
        return "优秀"
    if mark >= 60:
        return "良好"
    if mark >= 40:
        return "及格"
    return "继续努力"

test_grade()
```

输出：

```text
全部测试通过
```

可以先写 `test_grade`，因为 Python 只要求在测试*运行*时 `grade` 已经存在，而不要求在定义测试时就存在。先写测试，会迫使你在被“怎样做”分心之前，先准确地决定函数应当做什么——在80分处会怎样？
:::
:::
