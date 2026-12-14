老师请三名学生描述一个算法，把从1到 `n` 的整数加起来。第一名学生写了一个 Python 程序。第二名学生搭了一个 Scratch 脚本。第三名学生写了一段话：“从一开始，不断加上下一个数，直到加到他们给你的那个数，然后说出你得到了什么。”三个人都对，但他们很难检查彼此的成果：第二名学生不懂 Python，第一名学生觉得截图里的 Scratch 脚本很难看懂，而那段话还留下了一些疑问——`n` 本身要不要加？如果 `n` 是0怎么办？

程序员经常遇到这个问题。不同的团队使用不同的语言；在动手写代码之前，大家要先就想法达成一致；考试出的题目，要让学过不同语言的学生都能回答。所以，有两种写下算法的标准方式，它们像程序一样精确，又不依赖任何一种语言：**伪代码**，看上去像一种简化了的编程语言；**流程图**，把各个步骤画成用箭头连接的方框。这一章教你这两种方式，并说明怎样把它们变成 Python，以及怎样变回来。在本课程余下的部分，每个算法都会先用伪代码写出来。

## 伪代码 {#sec-pseudocode}

::: definition 伪代码 {#def-pseudocode}
**伪代码**是书写算法的一种方式，它使用结构清楚、含义精确的语句，看上去像编程语言，但是写给人看的，而不是让计算机运行的。它用关键字表示顺序、分支和循环，并省略只属于某一种语言的细节。
:::

因为伪代码不由计算机运行，所以没有唯一“正确”的伪代码。但保持一致很重要，英国的各个考试委员会就公布了各自的版本。本课程使用的风格接近 AQA 考试局 GCSE 考试大纲中的风格，[[algorithms-2]] 也使用这种风格。下面的表格列出了它的全部内容，以及与每一行对应的 Python。

| 伪代码 | 含义 | Python |
|---|---|---|
| `total ← 0` | 赋值：把0存入 `total` | `total = 0` |
| `OUTPUT "你好", name` | 显示值 | `print("你好", name)` |
| `name ← USERINPUT` | 读取用户输入的值 | `name = input()` |
| `a = b`, `a ≠ b`, `a < b`, `a ≤ b`, `a > b`, `a ≥ b` | 比较，得到真或假 | `a == b`, `a != b`, `a < b`, `a <= b`, `a > b`, `a >= b` |
| `AND`, `OR`, `NOT` | 组合条件 | `and`, `or`, `not` |
| `a DIV b`, `a MOD b` | 整除和求余数 | `a // b`, `a % b` |
| `IF … THEN … ELSE IF … ELSE … ENDIF` | 分支 | `if … elif … else` |
| `WHILE condition … ENDWHILE` | 条件为真时重复（在开头检验） | `while condition:` |
| `REPEAT … UNTIL condition` | 重复直到条件为真（在末尾检验） | 没有直接对应的写法（见 [[#ex-repeat]]） |
| `FOR i ← 1 TO 5 … ENDFOR` | 从1数到5，**包括5** | `for i in range(1, 6):` |
| `scores ← [56, 71, 48]` | 列表（数组） | `scores = [56, 71, 48]` |
| `scores[0]`, `LEN(scores)` | 第一个元素；元素的个数 | `scores[0]`, `len(scores)` |

有两点需要注意。第一，伪代码用 `←` 表示赋值，把 `=` 留给比较，这正是数学家使用 `=` 的方式。看到 `x ← x + 1` 时，把它读成“`x` 变成 `x + 1`”。第二，伪代码的 `FOR` 循环**两端都包括**：`FOR i ← 1 TO 5` 执行时，`i` 依次等于1、2、3、4和5。Python 的 `range` 在第二个数*之前*停止，所以同样的循环是 `range(1, 6)`。列表从0开始编号，和 Python 一样。

有些考试委员会不用关键字 `ENDIF`，而写成 `END IF`；有些用 `print` 和 `input` 代替 `OUTPUT` 和 `USERINPUT`。只要伪代码清楚而一致，任何阅卷人都会接受；重要的是，每条语句只能有一种含义。

::: example 用伪代码求最大的元素 {#ex-largest-pseudo}
用伪代码写出 [[algorithms-1/what-makes-an-algorithm#alg-largest]]（找出列表中最大的元素），然后把它翻译成 Python。
::: solution
```text
scores ← [56, 71, 48, 93, 67, 88]
largest ← scores[0]
FOR i ← 1 TO LEN(scores) - 1
    IF scores[i] > largest THEN
        largest ← scores[i]
    ENDIF
ENDFOR
OUTPUT largest
```

列表有6个元素，位置是0到5。位置0已用来给 `largest` 赋初值，所以循环访问位置1到 `LEN(scores) - 1` = 5，两端都包括。在 Python 中，循环必须在5这个值*之后*停止，所以写成 `range(1, len(scores))`：

```python
scores = [56, 71, 48, 93, 67, 88]
largest = scores[0]
for i in range(1, len(scores)):
    if scores[i] > largest:
        largest = scores[i]
print(largest)
```

输出：

```text
93
```

与上一章的版本相比，这个版本没有把第一个元素和它自己比较：6个元素只比较5次。每一行伪代码变成一行 Python，只有 `ENDIF` 和 `ENDFOR` 除外，Python 用缩进来代替它们。
:::
:::

::: warning 翻译 FOR 循环时差一
`FOR i ← 1 TO 10` 执行十次，`i` 从1到10。如果翻译成 `for i in range(1, 10):`，就只执行九次，到9就停了——程序运行时没有错误信息，却悄悄地算错了。规则是：**`range` 的第二个数，比伪代码循环的最后一个值大1**。所以 `FOR i ← 0 TO n - 1` 变成 `range(0, n)`（或 `range(n)`），而 `FOR i ← 1 TO n` 变成 `range(1, n + 1)`。
:::

::: quiz
`FOR k ← 3 TO 7` 的循环体执行多少次？
- [ ] 4
- [x] 5
- [ ] 7
- [ ] 10
::: solution
`k` 依次取3、4、5、6和7——五个值，因为伪代码的 `FOR` 循环两端都包括。一般地，`FOR k ← a TO b` 执行 $b - a + 1$ 次。在 Python 中，同样的循环是 `for k in range(3, 8):`。
:::
:::

### WHILE 与 REPEAT

`WHILE` 在每次执行循环体*之前*检验条件，所以如果条件一开始就为假，循环体一次也不执行。`REPEAT … UNTIL` 在每次执行*之后*检验条件，所以循环体总是至少执行一次，而且当条件变为**真**时循环停止——与 `WHILE` 正好相反。

::: example 翻译 REPEAT 循环 {#ex-repeat}
一个猜数游戏不断请玩家猜数，直到玩家猜中秘密数字37，然后说出一共猜了多少次。它的伪代码如下：

```text
secret ← 37
attempts ← 0
REPEAT
    guess ← USERINPUT
    attempts ← attempts + 1
    IF guess < secret THEN
        OUTPUT "大一点"
    ELSE IF guess > secret THEN
        OUTPUT "小一点"
    ENDIF
UNTIL guess = secret
OUTPUT "猜对了，共猜", attempts, "次"
```

把它翻译成 Python，并给出玩家依次猜50、25、37时的一次运行。
::: solution
Python 没有 `REPEAT … UNTIL`。通常的翻译方法是使用 `while` 循环，它的条件与 `UNTIL` 的条件**相反**——“重复直到 `guess = secret`”的意思就是“当 `guess != secret` 时继续”。为了保证循环体第一次能够执行，我们给 `guess` 一个不可能是秘密数字的初始值。

```python
secret = 37
attempts = 0
guess = 0
while guess != secret:
    guess = int(input("猜一个数："))
    attempts = attempts + 1
    if guess < secret:
        print("大一点")
    elif guess > secret:
        print("小一点")
print("猜对了，共猜", attempts, "次")
```

一次运行（`猜一个数：` 后面的数是玩家输入的）：

```text
猜一个数：50
小一点
猜一个数：25
大一点
猜一个数：37
猜对了，共猜 3 次
```

`USERINPUT` 得到的是文本，所以 Python 版本需要用 `int(...)` 把回答转换成数字，然后才能比较——这样的细节，伪代码可以省略。
:::
:::

你可以单步执行同一个程序，三次猜测已经替你输入好了。

::: widget tracer
code: secret = 37 | attempts = 0 | guess = 0 | while guess != secret: |     guess = int(input("Guess: ")) |     attempts = attempts + 1 |     if guess < secret: |         print("Higher") |     elif guess > secret: |         print("Lower") | print("Correct in", attempts, "guesses")
inputs: 50; 25; 37
vars: guess; attempts
caption: [[#ex-repeat]] 中的猜数游戏（图中是英文版程序），已输入猜测50、25和37。注意 `while` 那一行：每次猜测之前都要检验它的条件，第二次猜测之后条件仍然为真（25不是37）。第三次猜测之后条件为假，循环结束，执行最后一行。条件一共检验了多少次？
:::

## 流程图 {#sec-flowcharts}

伪代码很紧凑，也接近程序。**流程图**则把同一个算法画成图，使其中的各条*路径*——在哪里分支，在哪里绕回来——一目了然。

::: definition 流程图 {#def-flowchart}
**流程图**是表示算法的一种图，每个步骤画成一个框，箭头（**流程线**）表示接下来是哪一步。每个框的形状表示这一步属于哪一类：

| 形状 | 名称 | 用途 |
|---|---|---|
| 圆角矩形（或椭圆） | **起止框** | `开始`和`停止`（或`结束`） |
| 矩形 | **处理框** | 计算或赋值，例如 `total ← total + i` |
| 平行四边形 | **输入/输出框** | 读取一个值或显示一个值 |
| 菱形 | **判断框** | 一个“是/否”问题，引出两个箭头，分别标上“是”和“否” |
| 两侧有双竖线的矩形 | **子程序框** | 在别处定义的一个步骤，例如“给列表排序” |

一个流程图恰好有一个`开始`，从它出发的每条路径都必须到达一个`停止`。
:::

画在纸上的流程图使用真正的形状。在纯文本中，我们可以用括号来示意：`( )` 表示起止框，`[ ]` 表示处理框，`/ /` 表示输入和输出，`< >` 表示判断框。下面是把从1到 `n` 的数加起来的流程图。

```text
          ( 开始 )
              |
         / 输入 n /
              |
         [ total ← 0 ]
              |
          [ i ← 1 ]
              |
              v
   +----> < i ≤ n ? > --- 否 ---> / 输出 total / ---> ( 停止 )
   |          |
   |          是
   |          |
   |   [ total ← total + i ]
   |          |
   |     [ i ← i + 1 ]
   |          |
   +----------+
```

往*上*回到判断框的那个箭头就是循环：每转一圈，都要再问一次 `i ≤ n ?`，只有“否”箭头通向外面。这与 `WHILE` 循环的形状相同，由此可以得到一条读懂任何流程图的规则。

::: theorem 流程图中的基本结构 {#thm-shapes}
在流程图中：

- **顺序结构**是用单个箭头依次连接起来的一串框。
- **分支结构**是一个判断框，它的“是”路径和“否”路径都*向前*走，并在下方重新汇合。
- **循环结构**是一个判断框，其中一条路径*往回*通向前面的某个框，使一些框可以再次被访问。如果判断在重复的框之前，它就是 `WHILE` 循环；如果判断在重复的框之后，它就是 `REPEAT … UNTIL` 循环。
:::

同一个流程图也可以画成由方框组成的网络。在下图中，每个框是一个节点，每个箭头是一条边；所有的框都画得一样，但路径是相同的。

::: widget graph
nodes: 开始@0,4; 输入 n@1,4; total ← 0@2,4; i ← 1@3,4; i ≤ n ?@4,4; total ← total + i@4,2; i ← i + 1@3,2; 输出 total@6,4; 停止@7,4
edges: 开始>输入 n; 输入 n>total ← 0; total ← 0>i ← 1; i ← 1>i ≤ n ?; i ≤ n ?>total ← total + i; total ← total + i>i ← i + 1; i ← i + 1>i ≤ n ?; i ≤ n ?>输出 total; 输出 total>停止
caption: 把1到 `n` 相加的流程图，画成网络。判断框 `i ≤ n ?` 引出两个箭头：向下到 `total ← total + i`（是），向右到`输出 total`（否）。取 `n = 2`，用手指沿着箭头走：到达“停止”之前，你经过判断框多少次？（三次：两次回答“是”，一次回答“否”。）找出由三个框组成的环——这个环就是循环。
:::

::: example 从流程图到伪代码和 Python {#ex-flow-to-code}
把上面的流程图变成伪代码和 Python，并用 `n = 5` 运行。
::: solution
从上往下读这些框：一个输入，两个赋值，然后是一个判断，它在重复的框*之前*，并有箭头回到它——这是 `WHILE` 循环。

```text
n ← USERINPUT
total ← 0
i ← 1
WHILE i ≤ n
    total ← total + i
    i ← i + 1
ENDWHILE
OUTPUT total
```

```python
n = int(input("输入 n："))
total = 0
i = 1
while i <= n:
    total = total + i
    i = i + 1
print("总和：", total)
```

```text
输入 n：5
总和： 15
```

$1 + 2 + 3 + 4 + 5 = 15$。而且，第三名学生留下的疑问，现在由算法本身作出了回答：`n` 包括在内（条件是 `i ≤ n`，不是 `i < n`）；当 `n = 0` 时，循环体一次也不执行，所以输出是0。
:::
:::

::: quiz
在流程图中，步骤 `OUTPUT "太冷了"` 应该放在哪种形状里？
- [ ] 矩形
- [ ] 菱形
- [x] 平行四边形
- [ ] 圆角矩形
::: solution
显示一个值是输出，输入和输出步骤都放在**平行四边形**里。矩形用于计算之类的处理，菱形用于判断，圆角矩形只用于“开始”和“停止”。
:::
:::

## 用伪代码、流程图还是代码？ {#sec-choosing}

三者描述的是同一个算法，各有所长。

- **流程图**最适合用来看清整体的形状——哪里有判断，哪些路径绕回去——也适合向不会编程的人解释算法。一旦算法超过十几步，流程图就变得难画也难读。
- **伪代码**很紧凑，能容纳大的算法，而且非常接近真正的代码，所以在考试、教科书和设计文档中，通常用它来写算法。本课程的每个算法都用伪代码给出。
- **代码**能真正运行和测试——这是算法可行的最终证明。但它包含一些细节（例如 `int(input())`），当我们只想思考方法时，这些细节会碍事。

双向翻译是一种值得练习的技能，因为考题会考，也因为把别人的代码写成伪代码，是理解那段代码的好办法。

伪代码应该写得多详细？要详细到程序员能把每一行变成代码，而不必自己作任何决定——但也不要更多。如果排序不是这个算法的重点，“给列表排序”写成一行就可以，就像流程图可以使用子程序框一样。“算出答案”则永远不行，因为它恰恰隐藏了算法应该描述的东西。一个有用的检验方法是，把你的伪代码交给一位朋友，请他用真实的数照着做。凡是他不得不停下来问你是什么意思的地方，伪代码就需要再加一行。凡是他读到的内容只在 Python 中才重要，比如把文本转换成数字，就可以省略。

::: algorithm 把伪代码翻译成 Python {#alg-translate}
1. 把每个赋值 `x ← e` 变成 `x = e`，把每个 `OUTPUT` 变成 `print(...)`。
2. 把每个 `USERINPUT` 变成 `input()`；如果需要数字，就在外面套上 `int(...)` 或 `float(...)`。
3. 把 `IF … THEN`、`ELSE IF`、`ELSE` 变成 `if …:`、`elif …:`、`else:`，并把其中的步骤缩进。
4. 把 `WHILE c` 变成 `while c:`；把 `REPEAT … UNTIL c` 变成条件为 `not c` 的 `while` 循环，并保证循环体第一次能够执行。
5. 把 `FOR i ← a TO b` 变成 `for i in range(a, b + 1):`。
6. 把条件中的 `=` 换成 `==`，`≠` 换成 `!=`，`≤` 换成 `<=`，`≥` 换成 `>=`，`DIV` 换成 `//`，`MOD` 换成 `%`。
7. 删去 `END…` 各行：Python 用缩进表示一个代码块在哪里结束。
:::

::: example 从 Python 到伪代码 {#ex-code-to-pseudo}
用伪代码写出这个程序，并说出它输出什么。

```python
n = 10
total = 0
for i in range(1, n + 1):
    if i % 2 == 0:
        total = total + i
print(total)
```
::: solution
把 [[#alg-translate]] 倒过来执行：

```text
n ← 10
total ← 0
FOR i ← 1 TO n
    IF i MOD 2 = 0 THEN
        total ← total + i
    ENDIF
ENDFOR
OUTPUT total
```

程序把1到10的偶数加起来：$2 + 4 + 6 + 8 + 10 = 30$。

输出：

```text
30
```

注意三处变化：`range(1, n + 1)` 变成了 `1 TO n`，`%` 变成了 `MOD`，`==` 变成了单个 `=`，因为在伪代码中 `=` 总是表示比较。
:::
:::

::: example 画一个带判断的流程图 {#ex-flow-decision}
一个恒温器程序读取温度。如果温度低于18，就输出“打开加热”，否则输出“关闭加热”。画出流程图，并写出伪代码。
::: solution
```text
          ( 开始 )
              |
         / 输入 temp /
              |
         < temp < 18 ? > --- 否 ---> / 输出 "关闭加热" / ---+
              |                                             |
              是                                            |
              |                                             |
       / 输出 "打开加热" /                                  |
              |                                             |
              +<--------------------------------------------+
              |
          ( 停止 )
```

判断框的两条路径都*向前*走，并在“停止”之前重新汇合，所以根据 [[#thm-shapes]]，这是分支结构，而不是循环结构。

```text
temp ← USERINPUT
IF temp < 18 THEN
    OUTPUT "打开加热"
ELSE
    OUTPUT "关闭加热"
ENDIF
```

真正的恒温器大约每分钟就重复一次这个过程；要表示这一点，流程图需要从汇合处画一个箭头往上回到`输入 temp`——用一个循环套住这个分支——而且只有关掉恒温器时才会到达“停止”。
:::
:::

::: history
用方框和箭头来画过程，比计算机还要古老。1921年，美国工程师弗兰克·吉尔布雷思和莉莲·吉尔布雷思（Frank and Lillian Gilbreth）夫妇提出了“流程程序图”，用来记录工厂和办公室里工作的步骤。在设计第一批存储程序计算机时，赫尔曼·戈德斯坦（Herman Goldstine）和约翰·冯·诺依曼（John von Neumann）在1947年写了一份关于规划程序的报告，其中使用了流图，用方框表示操作和判断；在此后的三十年里，流程图成了规划程序的标准方法。伪代码则是与编程语言一起成长起来的：教科书和期刊需要一种发表算法的方式，让使用任何语言的读者都能看懂。
:::

## 接下来 {#sec-leads}

从现在起，本课程的每个算法都先用这种风格的伪代码给出，然后用 Python 编程实现，并手工跟踪。第一个是 [[algorithms-1/linear-search]]，它是最短的有用算法之一。流程图会在 [[algorithms-1/tracing-algorithms]] 中再次出现，那时我们要跟着一个不是自己写的算法走，弄清它做什么。在 [[algorithms-2]] 中，同样的伪代码会增加 `FUNCTION … ENDFUNCTION`，用于写成函数的算法。

::: summary
- **伪代码**用精确的、不依赖具体语言的语句描述算法。在本课程中：`←` 表示赋值，还有 `OUTPUT`、`USERINPUT`、`IF … THEN … ELSE … ENDIF`、`WHILE … ENDWHILE`、`REPEAT … UNTIL`、`FOR i ← a TO b … ENDFOR`，列表从0开始编号。
- 伪代码的 `FOR i ← a TO b` 既包括 `a` 也包括 `b`；在 Python 中它是 `range(a, b + 1)`。忘记 `+ 1` 是经典的差一错误。
- `WHILE` 在循环体之前检验（循环体可能执行零次）；`REPEAT … UNTIL` 在循环体之后检验（至少执行一次），当条件变为真时停止。
- **流程图**用标准的形状画出算法：起止框、处理框、输入/输出框、判断框和子程序框，用箭头连接。
- 在流程图中，分支结构是一个判断框，它的各条路径在前方重新汇合；循环结构是一个判断框，它有一条路径绕回上面。
- 在伪代码、流程图和 Python 之间双向翻译，是一项核心技能：每种形式都能显示出别的形式所隐藏的东西。
:::

## 习题

::: exercise 预测输出 {level=1 check="7"}
这段伪代码输出什么？填入输出的第一个数。

```text
x ← 5
y ← x * 2
x ← y - 3
OUTPUT x, y
```
::: solution
`x` 是5，然后 `y` 变成10，然后 `x` 变成 $10 - 3 = 7$。输出是 `7 10`，所以第一个数是**7**。用 Python 写：

```python
x = 5
y = x * 2
x = y - 3
print(x, y)
```

```text
7 10
```

赋值 `x ← y - 3` 替换了 `x` 原来的值，5就没有了。
:::
:::

::: exercise 说出形状 {level=1}
下面每个步骤应该用流程图的哪种形状？

1. `name ← USERINPUT`
2. `average ← total / count`
3. `列表是空的吗？`
4. `停止`
::: solution
1. 平行四边形（输入）。
2. 矩形（处理）。
3. 菱形（判断），引出“是”和“否”两个箭头。
4. 圆角矩形（起止框）。
:::
:::

::: exercise 数循环的次数 {level=1 check="5"}
`FOR i ← 2 TO 6` 的循环体执行多少次？用 Python 写出同样的循环。
::: solution
`i` 依次取2、3、4、5、6：**5**次（$6 - 2 + 1$）。用 Python 写：`for i in range(2, 7):`——`range` 的第二个数比最后一个值大1。
:::
:::

::: exercise 乘法表 {level=2}
写出伪代码，输出7的乘法表，从 `7 x 1 = 7` 到 `7 x 10 = 70`，每行一个。然后把它翻译成 Python，并写出输出的前三行和最后一行。
::: solution
```text
FOR i ← 1 TO 10
    OUTPUT 7, "x", i, "=", 7 * i
ENDFOR
```

```python
for i in range(1, 11):
    print(7, "x", i, "=", 7 * i)
```

输出（前三行和最后一行）：

```text
7 x 1 = 7
7 x 2 = 14
7 x 3 = 21
...
7 x 10 = 70
```

`range` 在11处停止，这样10才会包括在内。
:::
:::

::: exercise 存钱 {level=2 check="5"}
把这段伪代码翻译成 Python 并运行。需要多少年？（填入年数。）

```text
balance ← 100
years ← 0
WHILE balance < 150
    balance ← balance + balance DIV 10
    years ← years + 1
ENDWHILE
OUTPUT years, balance
```
::: solution
```python
balance = 100
years = 0
while balance < 150:
    balance = balance + balance // 10
    years = years + 1
print(years, balance)
```

输出：

```text
5 160
```

余额的变化是100 → 110 → 121 → 133 → 146 → 160（每年增加十分之一，由 `DIV` 向下取整）。**5**年之后它不再低于150，所以循环停止。`DIV` 变成了 `//`。
:::
:::

::: exercise 从流程图到伪代码 {level=2}
写出这个流程图的伪代码，并说出它包含分支、循环，还是两者都有。

```text
        ( 开始 )
            |
       [ count ← 10 ]
            |
            v
   +--> / 输出 count /
   |        |
   |  [ count ← count - 1 ]
   |        |
   |  < count = 0 ? > --- 是 ---> / 输出 "发射" / ---> ( 停止 )
   |        |
   |        否
   |        |
   +--------+
```
::: solution
判断框在重复的框*之后*，而且回答“否”时绕回上面，所以根据 [[#thm-shapes]]，这是一个 `REPEAT … UNTIL` 循环，当 `count = 0` 为真时停止：

```text
count ← 10
REPEAT
    OUTPUT count
    count ← count - 1
UNTIL count = 0
OUTPUT "发射"
```

它只包含**循环结构**：唯一的判断就是循环的检验，没有另外的分支。它输出10、9……1，然后是 `发射`。
:::
:::

::: exercise 找出翻译中的错误 {level=3}
一名学生把下面这段应该输出总分的伪代码翻译成了 Python。程序打印158，而不是245。找出错误，解释它，并改正它。

```text
scores ← [56, 71, 31, 87]
total ← 0
FOR i ← 0 TO LEN(scores) - 1
    total ← total + scores[i]
ENDFOR
OUTPUT total
```

```python
scores = [56, 71, 31, 87]
total = 0
for i in range(0, len(scores) - 1):
    total = total + scores[i]
print(total)
```
::: solution
伪代码的循环从0到 `LEN(scores) - 1` = 3，**两端都包括**，访问全部四个元素。Python 的 `range(0, len(scores) - 1)` 就是 `range(0, 3)`，它在3之前停止，所以 `scores[3]`（87）从来没有被加上：得到 $56 + 71 + 31 = 158$，而不是 $245$。`range` 的第二个数必须比最后一个值大1：

```python
scores = [56, 71, 31, 87]
total = 0
for i in range(0, len(scores)):
    total = total + scores[i]
print(total)
```

```text
245
```

这个错误不会给出错误信息，所以才这么常见：只有把答案与手工算出的总和核对，才能发现它。
:::
:::

::: exercise WHILE 还是 REPEAT？ {level=3}
下面两段伪代码看上去很像。

```text
n ← 0                          n ← 0
WHILE n > 0                    REPEAT
    OUTPUT n                       OUTPUT n
    n ← n - 1                      n ← n - 1
ENDWHILE                       UNTIL n ≤ 0
```

1. 当 `n` 从3开始时，它们各输出什么？当 `n` 从0开始时呢？
2. 把 `REPEAT` 版本翻译成 Python，使它对每个起始值的行为都完全相同。
::: solution
1. 从3开始时，两者都输出3、2、1：`WHILE` 循环在 `n > 0` 为假时停止，`REPEAT` 循环在 `n ≤ 0` 为真时停止，这发生在同一时刻。从0开始时，它们就不同了。`WHILE` 循环先检验，发现 `0 > 0` 为假，**什么也不输出**。`REPEAT` 循环先执行循环体再检验，所以它输出**0**，把 `n` 设为−1，然后因为 `−1 ≤ 0` 而停止。
2. 循环体必须在任何检验之前执行一次。一种办法是使用一个开始时为真的标志：

```python
n = 0
first = True
while first or not (n <= 0):
    first = False
    print(n)
    n = n - 1
```

```text
0
```

当 `n = 3` 时，这个版本打印3、2、1，与伪代码相同。另一种常用的办法是使用 `while True:`，并在循环体末尾写上 `if n <= 0: break`。不管用哪种办法，`UNTIL` 后面的条件都要反过来，因为 `UNTIL` 在条件为真时停止，而 `while` 在条件为假时停止。
:::
:::
