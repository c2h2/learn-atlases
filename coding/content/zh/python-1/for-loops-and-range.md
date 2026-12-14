在 Scratch 里，`重复执行 (10) 次` 大概是你用过的第一个循环：把一些积木放进去，它们就执行十次。你不需要用变量来计数，也不用操心什么时候停止。循环自己知道。

上一章我们用 `while` 编写了计数循环：设置计数器，检验它，给它加一。这样可行，但有三个地方可能出错——忘记更新，检验条件写得稍有偏差，从错误的数开始——而且计数与循环真正*要做*的事毫无关系。当我们事先知道要重复多少次，或者想依次处理一个单词的每个字母时，Python 有一种更简洁的循环：`for` 循环。本章介绍怎样用 `for` 和 `range` 计数，怎样遍历字符串中的字符，怎样避免编程中最有名的错误——“差一”，以及怎样在循环中套循环来制作网格和图案。

## 重复固定的次数 {#sec-for-range}

::: definition 使用 range 的 for 循环 {#def-for}
**for 循环**

```text
for 变量 in range(n):
    语句块
```

对从 `0` 到 `n - 1` 的每个整数，各执行一次缩进的语句块，每次都把**循环变量**设为这个数。因此，语句块执行 `n` 次。这一行必须以冒号结尾，语句块要缩进，与 `if` 和 `while` 一样。
:::

```python
for i in range(5):
    print("你好，编号", i)
```

输出：

```text
你好，编号 0
你好，编号 1
你好，编号 2
你好，编号 3
你好，编号 4
```

语句块执行五次，`i` 依次取值0、1、2、3、4。注意，它从 **0** 开始，**在5之前**停止，与字符串的下标一样（[[python-1/strings]]）。Scratch 的 `重复执行 (5) 次` 就是 `for i in range(5):`——如果完全不需要用到这个数，Python 程序员常把变量命名为 `_`：`for _ in range(5):`。

比较一下同一个循环的 `while` 版本：

```python
i = 0
while i < 5:
    print("你好，编号", i)
    i = i + 1
```

`for` 循环替我们完成了设置、检验和加一。它不会忘记更新，所以不会意外变成无限循环。

## range 给出什么 {#sec-range}

可以给 `range` 一个、两个或三个数。

::: definition range {#def-range}
- `range(stop)` 给出整数 `0, 1, 2, …, stop - 1`。
- `range(start, stop)` 给出 `start, start + 1, …, stop - 1`。
- `range(start, stop, step)` 从 `start` 开始，每次增加 `step`（如果 `step` 是负数，就是减少），在到达或越过 `stop` **之前**停止。

在每种情况下，`stop` 这个值本身都**不**包括在内。
:::

`list(range(...))` 可以一次显示所有的数（列表是 [[python-1/lists]] 的主题）：

```python
print(list(range(5)))
print(list(range(1, 6)))
print(list(range(2, 11, 2)))
print(list(range(10, 0, -3)))
print(list(range(5, 1)))
```

输出：

```text
[0, 1, 2, 3, 4]
[1, 2, 3, 4, 5]
[2, 4, 6, 8, 10]
[10, 7, 4, 1]
[]
```

最后一个 range 是空的：从5出发*向上*数到1，什么也得不到，所以遍历它的循环一次也不会执行。要倒着数，必须给出负数步长。

::: theorem 一个 range 中有多少个数 {#thm-range-count}
当 `start <= stop` 时，`range(start, stop)` 恰好包含 `stop - start` 个数。特别地，`range(n)` 包含 `n` 个数，`range(1, n + 1)` 包含从1到 `n` 的数。
:::

::: proof
这些数是 `start`、`start + 1`、……、`stop - 1`。每个数都减去 `start`，得到 `0`、`1`、……、`stop - start - 1`，共有 `stop - start` 个数。对于 `range(1, n + 1)`，就是 $(n + 1) - 1 = n$ 个数，从1到 $n$。
:::

::: example 乘法表 {#ex-times-table}
输出7的乘法表，从 `1 x 7` 到 `10 x 7`。

::: solution
```python
for n in range(1, 11):
    print(n, "x 7 =", n * 7)
```

输出：

```text
1 x 7 = 7
2 x 7 = 14
3 x 7 = 21
4 x 7 = 28
5 x 7 = 35
6 x 7 = 42
7 x 7 = 49
8 x 7 = 56
9 x 7 = 63
10 x 7 = 70
```

要把10包括进来，必须写 `range(1, 11)`：终止值要比我们想要的最后一个数大一。循环变量 `n` 用在了计算里，所以每一行才各不相同。
:::
:::

::: example 倒计时与一个著名的和 {#ex-countdown}
在一行里输出从10到1的倒计时，并求从1到100的所有整数之和。

::: solution
```python
for count in range(10, 0, -1):
    print(count, end=" ")
print("发射！")

total = 0
for n in range(1, 101):
    total = total + n
print(total)
```

输出：

```text
10 9 8 7 6 5 4 3 2 1 发射！
5050
```

`range(10, 0, -1)` 倒着数，在零*之前*停止，所以最后一个数是1。[[python-1/input-and-output]] 中的 `end=" "` 使这些数留在同一行。累加和的做法与用 `while` 时完全一样：循环之前把它设为0，在循环里面往上加。$1 + 2 + \cdots + 100 = 5050$ 这个和，是关于少年数学家卡尔·弗里德里希·高斯（Carl Friedrich Gauss）的一个著名故事的主角：据说他用配对的方法心算出了它，$1 + 100$，$2 + 99$，等等——一共五十对，每对都是 $101$。
:::
:::

::: quiz
`for i in range(2, 12, 3):` 的循环体执行几次？
- [ ] 3
- [x] 4
- [ ] 10
- [ ] 12
::: solution
`i` 依次取值2、5、8和11。下一个将是14，已经超过终止值12，所以循环执行4次。
:::
:::

## 差一 {#sec-off-by-one}

::: warning “差一”错误
循环**多执行一次或少执行一次**，是所有编程中最常见的错误——常见到有了自己的名字：**“差一”错误**（off-by-one error）。在 Python 中，它通常是因为忘记了 `range` 在终止值*之前*就停止：

```python
for i in range(1, 10):
    print(i, end=" ")
print()
```

```text
1 2 3 4 5 6 7 8 9 
```

程序员想要1到10，但缺了10。改正的办法是 `range(1, 11)`。每次写 range 时，都要检查循环变量会取到的**第一个**值和**最后一个**值——“差一”错误就藏在那里。
:::

有一幅画面很有帮助。想一想栅栏的柱子以及柱子之间的间隔：一道10米长的栅栏，每隔1米有一根柱子，共有10个间隔，却有11根柱子。许多“差一”错误，就是因为本想数间隔，却数了柱子，或者反过来。程序员甚至把它叫作**栅栏柱错误**，也就是数学课上的“植树问题”。

## 遍历字符串 {#sec-for-string}

`for` 循环不仅可以依次处理数，还可以处理别的东西。给它一个字符串，它就依次访问每个字符。

::: definition 遍历字符串 {#def-for-string}
`for ch in text:` 对字符串 `text` 的每个字符各执行一次语句块，从第一个到最后一个，每次都把 `ch` 设为这个字符。
:::

::: example 字母与元音 {#ex-vowels}
输出“banana”的各个字母，字母之间用空格隔开，并数出“programming is fun”中元音字母（a、e、i、o、u）的个数。

::: solution
```python
word = "banana"
for letter in word:
    print(letter, end=" ")
print()
vowels = 0
for letter in "programming is fun":
    if letter in "aeiou":
        vowels = vowels + 1
print("元音个数：", vowels)
```

输出：

```text
b a n a n a 
元音个数： 5
```

第一个循环输出每个字符，后面跟着一个空格。第二个循环是 `for` 循环里的**计数器**，其中又有一个 `if`：对每个字母，`letter in "aeiou"` 判断它是不是五个元音字母之一。这些元音是 o、a、i、i 和 u——共五个。
:::
:::

::: widget tracer
code: vowels = 0 | for letter in "code": |     if letter in "aeiou": |         vowels = vowels + 1 | print("Vowels:", vowels)
vars: letter; vowels
caption: 用单词“code”单步执行这个数元音的程序。`for` 行显示循环到了哪个字母，`if` 行显示它是不是元音。只有在处理“o”和“e”的那几步，`vowels` 才会改变。当没有更多字母时，循环结束，`print` 执行一次。
:::

有时你还需要知道每个字符的**位置**。这时就用 `range(len(word))` 遍历下标：

```python
word = "PYTHON"
for i in range(len(word)):
    print(i, word[i])
```

输出：

```text
0 P
1 Y
2 T
3 H
4 O
5 N
```

`len(word)` 是6，所以 `i` 从0到5——恰好是全部有效的下标，没有“差一”错误。不需要位置时，`for letter in word:` 更短，也更清楚。

::: example 倒着拼写 {#ex-backwards}
把单词“stressed”（有压力的）倒过来。

::: solution
```python
word = "stressed"
backwards = ""
for letter in word:
    backwards = letter + backwards
print(backwards)
```

输出：

```text
desserts
```

（倒过来恰好也是一个单词：desserts，甜点。）`backwards` 一开始是空字符串。每个字母都放到已有内容的**前面**：处理完 s 是 `"s"`，处理完 t 是 `"ts"`，处理完 r 是 `"rts"`，依此类推，所以最后一个字母跑到了最前面。如果改写成 `backwards + letter`，就会按原来的顺序重新拼出这个单词。这就是累加和，只不过对象是字符串：从空开始，每次往上加。
:::
:::

## 一步一步地构造结果 {#sec-accumulate}

许多 `for` 循环都遵循同样的模式：在循环之前设置一个变量，存放到目前为止的结果，每次迭代都更新它。我们已经见过累加和（从0开始，相加）和字符串（从 `""` 开始，连接）的例子。初始值必须是不会改变答案的值：相加用0，连接用空字符串，而**相乘用1**。

::: example 阶乘 {#ex-factorial}
5的**阶乘**写作 $5!$，等于 $1 \times 2 \times 3 \times 4 \times 5$。用循环计算它，并在每一步之后输出结果。

::: solution
```python
product = 1
for n in range(1, 6):
    product = product * n
    print(n, product)
print("5! =", product)
```

输出：

```text
1 1
2 2
3 6
4 24
5 120
5! = 120
```

输出的各行就是一张现成的跟踪表：每行显示循环变量和到目前为止的结果。如果 `product` 从0而不是从1开始，每次相乘都会得到0——这个错误在表中很容易发现，因为第一行就不对。阶乘增长得非常快：$10!$ 是3628800，$20!$ 有19位数字。阶乘数出了把一些东西排成一列的方法数：5个朋友站成一排，有 $5! = 120$ 种不同的顺序。
:::
:::

如果 `for` 循环的循环体改变了循环变量，会怎么样？试一试：

```python
for i in range(3):
    print(i)
    i = i + 10
print("之后：", i)
```

输出：

```text
0
1
2
之后： 12
```

这个改变对下一次迭代没有影响：每次循环时，不管循环体对 `i` 做了什么，`for` 都只是从 range 中取出下一个数，放进 `i`。（循环结束后，`i` 保留它最后得到的值——这里是2加10。）所以，`for` 循环执行的次数总是恰好等于其中元素的个数。这正是它可靠的原因；也正因为如此，如果你需要根据循环里面发生的事提前停止或跳过一些步骤，`for` 循环就不是合适的工具——那是 `while` 的工作，或者用 `break`，它在 `for` 循环中同样有效。

## 用 for 还是 while？ {#sec-for-or-while}

两种循环都能重复，而且凡是 `for` 循环能做的事，都可以用 `while` 循环来做。但选对了，程序会更短、更可靠。

::: algorithm 选择循环 {#alg-choose-loop}
```text
如果在循环开始之前就知道要重复多少次
   （一个确定的数，或字符串的每个字符，或列表的每个元素）：
    使用 for 循环
否则（一直重复到某件事发生：回答正确、
   输入有效、达到目标）：
    使用 while 循环
```
:::

所以：输出乘法表，把1到100的数相加，检查单词的每个字母——用 `for`。猜数游戏，一直询问到输入有效，一直等到存款超过200英镑——用 `while`。恰好问三个问题，要用 `for` 循环，尽管其中用到了 `input`：

```python
total = 0
for i in range(3):
    mark = int(input("成绩： "))
    total = total + mark
print("平均分：", total / 3)
```

```text
成绩： 60
成绩： 75
成绩： 90
平均分： 75.0
```

::: quiz
“不断掷骰子，直到掷出六点”适合用哪种循环？
- [ ] 使用 `range(6)` 的 `for` 循环
- [x] `while` 循环
- [ ] 遍历字符串 `"123456"` 的 `for` 循环
- [ ] 不需要循环
::: solution
我们事先无法知道要掷多少次——可能一次，也可能二十次——所以 `while` 循环是正确的选择：“只要掷出的不是六点，就再掷一次”。`for` 循环会掷固定的次数，可能太少，也可能太多。
:::
:::

## 循环里面的循环 {#sec-nested}

循环的循环体里可以包含另一个循环。**外层**循环每迭代一次，**内层**循环就从头到尾执行一遍。

::: example 乘法网格 {#ex-grid}
输出一个5乘5的乘法网格。

::: solution
```python
for row in range(1, 6):
    for col in range(1, 6):
        print(f"{row * col:4}", end="")
    print()
```

输出：

```text
   1   2   3   4   5
   2   4   6   8  10
   3   6   9  12  15
   4   8  12  16  20
   5  10  15  20  25
```

外层循环选定行。对每一行，内层循环沿着五列走过去，以4个字符的宽度输出 `row * col`（用 [[python-1/input-and-output]] 中的格式代码 `:4` 使各列对齐），并用 `end=""` 留在同一行。内层循环结束后，`print()`——它只缩进一层，所以属于外层循环——结束这一行。内层的循环体一共执行 $5 \times 5 = 25$ 次。
:::
:::

::: widget tracer
code: for row in range(1, 4): |     for col in range(1, 3): |         print(row, col, row * col)
vars: row; col
caption: 单步执行这个嵌套循环，观察两个循环变量。对于 `row` 的每个值，`col` 都完整地走过1和2；当 `row` 移到下一个值时，`col` 又从1开始。走完之前，先预测会有几行输出（$3 \times 2$）。
:::

单个循环配上字符串的重复，也能画出简单的图案，例如三角形：

```python
for row in range(1, 5):
    print("*" * row)
```

输出：

```text
*
**
***
****
```

这就是 [[python-1/hello-python]] 习题中的三角形，现在只要改变一个数，就能得到任意大小的三角形。

::: example 完整的 FizzBuzz 游戏 {#ex-fizzbuzz}
从1到15玩 FizzBuzz：3的倍数是“Fizz”，5的倍数是“Buzz”，同时是两者的倍数则是“FizzBuzz”。

::: solution
```python
for n in range(1, 16):
    if n % 15 == 0:
        print("FizzBuzz")
    elif n % 3 == 0:
        print("Fizz")
    elif n % 5 == 0:
        print("Buzz")
    else:
        print(n)
```

输出：

```text
1
2
Fizz
4
Buzz
Fizz
7
8
Fizz
Buzz
11
Fizz
13
14
FizzBuzz
```

这就是把 [[python-1/decisions-with-if]] 中的判断放进了循环。当且仅当一个数是15的倍数时，它同时是3和5的倍数，所以 `n % 15 == 0` 是第一个检验条件的更短写法。FizzBuzz 常被用作编程职位面试中的小测试，因为它需要一个循环、一个判断，还要注意条件的顺序。
:::
:::

::: history
计数循环是编程语言中最古老的功能之一。IBM 于1957年发布的 FORTRAN 有一种 `DO` 循环，让计数器从一个值变到另一个值，每次执行一组语句；1964年在达特茅斯学院诞生的 BASIC 把它写成 `FOR I = 1 TO 10` …… `NEXT I`；而关键字 `for` 在 ALGOL 58 中就已经用于循环了。在前两种语言中，计数器都*包括*最后一个值。Python 的 `for` 循环则不同：它从一个序列中一个一个地取出元素——从 `range` 中取数，从字符串中取字符，从列表中取元素。这个思想来自教学语言 ABC，吉多·范罗苏姆（Guido van Rossum）在创造 Python 之前曾参与它的开发。Python 规定 `range(n)` 从0开始、在 `n` 之前停止，这与它给字符串和列表的位置编号的方式一致，所以 `range(len(word))` 恰好给出所有有效的下标。
:::

## 自己试一试

编写一个“图案制作器”。询问用户想要的大小，然后用循环画出几种这样大小的图形：

1. 由 `#` 字符组成的正方形；
2. 由 `*` 组成的三角形，每行多一颗星；
3. 倒过来的三角形，用负数步长倒着数；
4. 空心正方形——四周是 `#`，里面是空格。为此你需要一个嵌套循环，以及一个 `if`，判断每个位置是不是在边上（第一行、最后一行、第一列或最后一列）。

每种图形都用大小1、2和5来测试。空心正方形中的“差一”错误，在大小为1和2时暴露得最清楚。

## 接下来学什么

`for` 最重要的用途还在后面：在 [[python-1/lists]] 中依次处理**列表**的每个元素，求得分总和，找出最高成绩，或者挑出通过检验的元素。对字符串的循环，会发展成 [[python-2/string-processing]] 中的文本处理。嵌套循环是 [[algorithms-1/bubble-sort]] 等排序算法的核心，在那里，数一数内层循环执行了多少次，就知道排序要花多长时间。

::: summary
- `for i in range(n):` 把语句块重复执行 `n` 次，`i` 依次为0、1、……、`n - 1`——相当于 Scratch 的 `重复执行 (n) 次`。它自己管理计数器，不会忘记更新。
- `range(start, stop, step)` 从 `start` 开始，每次增加（或减少）`step`，并**在 `stop` 之前停止**。`range(1, n + 1)` 给出1到 `n`；`range(a, b)` 有 `b - a` 个数。
- **“差一”错误**：检查每个循环变量的第一个值和最后一个值。
- `for ch in text:` 访问字符串的每个字符；`for i in range(len(text)):` 访问每个下标。
- 循环开始之前就知道重复次数时，用 `for`；一直重复到某件事发生时，用 `while`。
- 在**嵌套循环**中，外层循环每迭代一次，内层循环就完整执行一遍；内层循环体执行（外层次数）×（内层次数）次。
:::

## 习题

::: exercise range 里有什么？ {level=1}
列出 `range(3, 8)`、`range(0, 20, 5)` 和 `range(5, 0, -1)` 中的数。

::: solution
`3, 4, 5, 6, 7`（在8之前停止）；`0, 5, 10, 15`（不包括20）；`5, 4, 3, 2, 1`（倒着数，在0之前停止）。
:::
:::

::: exercise 几次？ {level=1 check="4"}
`for i in range(2, 12, 3):` 的循环体执行几次？（输入这个数。）

::: solution
4次，`i` 依次等于2、5、8和11。
:::
:::

::: exercise 改正“差一” {level=1}
这个程序本应输出1到10，却停在了9。请改正。

```python
for i in range(1, 10):
    print(i)
```

::: solution
`range` 在终止值之前停止，所以终止值必须比想要的最后一个数大一：`for i in range(1, 11):`。根据 [[#thm-range-count]]，`range(1, 11)` 有 $11 - 1 = 10$ 个数。
:::
:::

::: exercise 双写字母 {level=1}
下面的程序输出什么？

```python
for letter in "abc":
    print(letter * 2)
```

::: solution
```text
aa
bb
cc
```

循环依次访问 a、b 和 c；每个字母都被 `* 2` 重复两次，并单独输出在一行。
:::
:::

::: exercise 偶数之和 {level=2 check="2550"}
用带步长的 `for` 循环，求从2到100（包括100）的所有偶数之和。（输入总和。）

::: solution
```python
total = 0
for n in range(2, 101, 2):
    total = total + n
print(total)
```

输出：

```text
2550
```

终止值必须是101（或102），不能是100，否则就会漏掉100。另一种方法是遍历整个 `range(1, 101)`，在里面写 `if n % 2 == 0:`；使用步长更短，迭代次数也只有一半。
:::
:::

::: exercise 数字母 {level=2}
编写程序，询问一个英文句子，数出字母“e”出现了几次，大写的 E 也要计算在内。给出句子“Every evening the bees sleep”（蜜蜂每天晚上都睡觉）的运行结果。

::: solution
```python
sentence = input("句子： ")
count = 0
for ch in sentence.lower():
    if ch == "e":
        count = count + 1
print(f"字母 e 出现了 {count} 次。")
```

```text
句子： Every evening the bees sleep
字母 e 出现了 9 次。
```

`sentence.lower()` 在循环之前把大写 E 变成小写，所以一次比较就能把两种都找出来。（Python 的 `sentence.lower().count("e")` 用一行就能得到同样的答案；自己写循环，可以看清这类方法是怎样工作的。）
:::
:::

::: exercise 金字塔 {level=3}
编写程序，输出这个4行的金字塔。然后把行数改成一个变量。

```text
   *
  ***
 *****
*******
```

::: solution
第 `r` 行（从1到4）有 `2 * r - 1` 颗星，并用 `4 - r` 个空格向右推：

```python
rows = 4
for r in range(1, rows + 1):
    print(" " * (rows - r) + "*" * (2 * r - 1))
```

输出：

```text
   *
  ***
 *****
*******
```

先用表格找出规律很有帮助：第1行有3个空格和1颗星，第2行是2和3，第3行是1和5，第4行是0和7。每次空格减少一个，星号增加两个。
:::
:::

::: exercise 数内层的步数 {level=3 check="6"}
这个程序输出多少行？把各行写出来检查。（输入行数。）

```python
for i in range(4):
    for j in range(i):
        print(i, j)
```

::: solution
6行。内层循环执行 `i` 次：`i` 为0时执行0次，然后是1次、2次和3次，所以共有 $0 + 1 + 2 + 3 = 6$ 行：

```text
1 0
2 0
2 1
3 0
3 1
3 2
```

当 `i` 是0时，`range(0)` 是空的，内层循环什么也不做。在乘法网格中，每次内层循环的长度都一样；而这里内层循环越来越长——形状与星号三角形相同，计数方法也与 [[algorithms-1/bubble-sort]] 中出现的相同。
:::
:::
