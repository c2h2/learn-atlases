上一章我们写了一个函数，用 `#` 字符输出一个四行高的三角形。它能正常工作，却永远只能是四行。如果程序的一个地方需要小三角形，另一个地方需要大三角形，我们就得写 `draw_small_triangle`、`draw_big_triangle`、`draw_huge_triangle`……每一个都和其他的几乎一样。而函数本来就是为了避免这种复制才出现的。

我们想要的是，在调用函数时*告诉*它三角形要画多大：`draw_triangle(3)` 画小的，`draw_triangle(7)` 画大的。另外，我们的函数还有第二件事做不到。Python 自己的 `len("robot")` 并不输出任何东西；它算出 `5`，再把它交回来，这样我们就能把它存起来、拿它作比较或用它计算。而到目前为止，我们的函数只会输出。

这一章把两个问题都解决。**参数**让我们把值传*进*函数，**`return`** 让函数把一个值传*出来*。两者合在一起，函数就成了一台小机器：值进去，结果出来。

## 把值传进去 {#sec-parameters}

下面是带参数的三角形函数。

```python
def draw_triangle(size):
    for row in range(1, size + 1):
        print("#" * row)

draw_triangle(3)
print()
draw_triangle(5)
```

输出：

```text
#
##
###

#
##
###
####
#####
```

`def` 那一行括号里的名字 `size` 是一个属于这个函数的变量。每次调用都会给它装进一个值：第一次调用时 `size` 是 `3`，第二次是 `5`。在函数体里，`size` 的用法和其他变量完全一样。

::: definition 形参与实参 {#def-parameter}
**参数**（也叫**形参**）是写在函数 `def` 行括号里的变量，例如 `def draw_triangle(size):` 中的 `size`。**实参**是调用函数时写在括号里的值，例如 `draw_triangle(3)` 中的 `3`。调用函数时，先把每个形参设为对应的实参，然后才运行函数体。
:::

有一个好记的区分办法：*形参*是定义里写着的空盒子；*实参*是调用时你放进盒子里的东西。人们常常把这两个词混用，平时说话这样也没关系，但读错误信息时，知道哪个是哪个会很有帮助。

实参不一定是直接写出来的数。它可以是变量、算式或字符串——任何有值的东西都行。Python 先算出这个值，再把它交给函数。

::: example 叫着名字打招呼 {#ex-greet}
预测输出。

```python
def greet(name):
    print("你好，" + name + "！")
    print("欢迎来到编程社团。")

greet("小雨")
friend = "小明"
greet(friend)
greet("王" + "老师")
```

::: solution
输出：

```text
你好，小雨！
欢迎来到编程社团。
你好，小明！
欢迎来到编程社团。
你好，王老师！
欢迎来到编程社团。
```

第一次调用时，`name` 是 `"小雨"`。第二次的实参是变量 `friend`，传进去的是它的值 `"小明"`——在函数里面它叫 `name`，不叫 `friend`，这没有关系：函数不在乎这个值在外面叫什么。第三次，Python 先把两个字符串连接成 `"王老师"`，再把它传进去。
:::
:::

### 多个参数

函数可以有多个参数，用逗号隔开。实参和形参**按顺序**对应：第一个实参对第一个形参，第二个对第二个，依此类推。

::: example 任意大小的方框 {#ex-box}
编写函数 `draw_box(width, height, symbol)`，用字符 `symbol` 画一个长方形，然后用 `*` 画一个宽6高2的方框，用 `@` 画一个宽3高3的方框。

::: solution
```python
def draw_box(width, height, symbol):
    for row in range(height):
        print(symbol * width)

draw_box(6, 2, "*")
print()
draw_box(3, 3, "@")
```

输出：

```text
******
******

@@@
@@@
@@@
```

在调用 `draw_box(6, 2, "*")` 中，`width` 得到 `6`，`height` 得到 `2`，`symbol` 得到 `"*"`。如果把前两个实参对调，写成 `draw_box(2, 6, "*")`，就会得到一个又高又瘦的方框：六行高、两个字符宽。Python 不知道我们*本来想要*什么顺序；它只按照我们写的顺序去做。
:::
:::

::: warning 实参的个数不对
调用时，每个形参都必须对应一个实参。太少或太多，Python 都会以 `TypeError`（类型错误）停止，并指出问题：

```text
>>> draw_box(6, 2)
TypeError: draw_box() missing 1 required positional argument: 'symbol'
>>> draw_triangle(3, 4)
TypeError: draw_triangle() takes 1 positional argument but 2 were given
```

第一条的意思是“缺少1个必需的位置实参”，第二条的意思是“接受1个位置实参，却给了2个”。“positional”（位置）的意思是“按位置对应”。看到这种错误时，把调用和 `def` 行对照着数一数。
:::

## 用 return 取回一个值 {#sec-return}

到目前为止，我们的函数都是*做*某件事（输出）。许多有用的函数则是*算出*某个结果。想想 `len`：你给它一个字符串，它交回一个数，然后你想怎么用就怎么用——输出它、存起来、给它加1。要写出这样的函数，我们使用 `return`。

::: definition 返回值 {#def-return}
语句 `return value` 结束一个函数，并把 `value` 送回调用这个函数的地方。这个值就是这次调用的**返回值**：调用 `f(…)` 可以用在表达式里，也可以存入变量，就好像那里原本写的就是这个值一样。如果函数运行到函数体的末尾都没有遇到 `return`，它交回的是特殊值 `None`，意思是“没有值”。
:::

::: example 长方形的面积 {#ex-area}
编写一个返回长方形面积的函数，并用它求两个房间的总面积：一个是4米乘3米，另一个是5米乘2.5米。

::: solution
```python
def area(length, width):
    return length * width

kitchen = area(4, 3)
hall = area(5, 2.5)
print("厨房：", kitchen)
print("客厅：", hall)
print("总面积：", kitchen + hall)
print("厨房的两倍：", 2 * area(4, 3))
```

输出：

```text
厨房： 12
客厅： 12.5
总面积： 24.5
厨房的两倍： 24
```

看 `kitchen = area(4, 3)` 这一行。Python 以 `length = 4`、`width = 3` 调用 `area`，函数体算出 `12`，`return` 把它送回来。于是调用 `area(4, 3)` 被*替换*成 `12`，这一行就变成了 `kitchen = 12`。在最后一行，调用直接用在算式里，根本没有用到变量：`2 * area(4, 3)` 变成 `2 * 12`。

注意，`area` 本身什么也不输出。怎样处理每个答案，由主程序决定。
:::
:::

凡是能用值的地方都能用返回值：在 `print` 中，在 `if` 的条件中，作为另一次调用的实参，甚至作为*同一个*函数的实参。

::: example 调用里面套调用 {#ex-nested}
这个程序输出什么？先算里面的调用。

```python
def square(n):
    return n * n

def add(a, b):
    return a + b

print(square(3))
print(add(square(3), square(4)))
print(square(add(1, 2)))
print(square(square(2)))
```

::: solution
输出：

```text
9
25
9
16
```

就像算术中的括号一样，Python 从里往外算。在第二行输出中，它调用 `square(3)` 得到 `9`，调用 `square(4)` 得到 `16`，然后调用 `add(9, 16)`，返回 `25`。在第三行，`add(1, 2)` 得 `3`，`square(3)` 得 `9`。在最后一行，`square(2)` 是 `4`，`square(4)` 是 `16`。
:::
:::

### return 会结束函数

`return` 同时做两件事：交回一个值，**并且**停止函数。一旦某个 `return` 运行了，它后面的行都会被跳过。

::: theorem return 使函数停止 {#thm-return-stops}
一旦运行了 `return` 语句，函数就结束：函数体中其余的部分不再运行，即使这个 `return` 在循环或 `if` 里面也一样。Python 带着返回的值直接回到调用处。
:::

::: proof
Python 就是这样定义 `return` 的。你可以在 `return` 后面放一个 `print` 来检验：它永远不会输出。下一个例子有意利用了这条规则。
:::

这使得 `return` 在 `if` 语句里特别有用。函数可以检查几种情况，一知道答案就返回。

::: example 从分数到等级 {#ex-grade}
一次测验满分100分。80分及以上是“优秀”，60–79分是“良好”，40–59分是“及格”，40分以下是“继续努力”。编写一个返回等级的函数 `grade(mark)`，并用91、80、79、52和35这几个分数测试它。

::: solution
```python
def grade(mark):
    if mark >= 80:
        return "优秀"
    if mark >= 60:
        return "良好"
    if mark >= 40:
        return "及格"
    return "继续努力"

for m in [91, 80, 79, 52, 35]:
    print(m, grade(m))
```

输出：

```text
91 优秀
80 优秀
79 良好
52 及格
35 继续努力
```

分数是91时，第一个条件为真，所以函数返回 `"优秀"` 并停止：其他的 `if` 行根本不会去看。分数是79时，第一个条件不成立，第二个成立，所以返回 `"良好"`。因为每个 `return` 都会结束函数，我们不需要 `elif` 或 `else`：当 Python 到达第二个 `if` 时，我们已经知道分数低于80。只有所有条件都不成立，才会到达最后一行。

这些测试分数不是随便挑的。80和79分别位于一个边界的两侧，如果把 `>=` 误写成 `>`，这里就会暴露出来。怎样选择测试数据，[[python-2/testing-your-code]]中会讲得更多。
:::
:::

要想象 `grade` 这样的函数，一个好办法是把它看成一台机器，有一个输入口和一个输出口：每个输入产生**恰好一个**输出，不过不同的输入可以产生相同的输出。数学家把它画成从输入指向输出的箭头，“函数”这个词就是从那里来的。

::: widget mapping
domain: 35; 52; 79; 80; 91
codomain: 继续努力; 及格; 良好; 优秀
map: 35>继续努力; 52>及格; 79>良好; 80>优秀; 91>优秀
editable: false
caption: 把 `grade` 函数画成箭头，从我们测试的分数指向它返回的等级。每个分数恰好引出一个箭头——对给定的输入，函数总是给出一个答案——但有两个分数（80和91）共用一个输出。图中的检查结果（“不是单射”）用数学语言说的是同一件事：你不一定总能从等级倒推出分数。
:::

## 返回与输出 {#sec-return-vs-print}

这是本章最重要的概念，也是最常被弄混的概念。比较两个看起来几乎一样的函数。

```python
def double_print(n):
    print(n * 2)

def double_return(n):
    return n * 2
```

单独调用时，两者看上去做的是同一件事——至少在交互式命令行里是这样。可是一旦我们想*使用*答案，区别就出现了。

::: example 我的答案去哪儿了？ {#ex-none}
预测这个程序的输出。

```python
def double_print(n):
    print(n * 2)

def double_return(n):
    return n * 2

a = double_print(5)
b = double_return(5)
print("a 是", a)
print("b 是", b)
print(b + 1)
```

::: solution
输出：

```text
10
a 是 None
b 是 10
11
```

输出的第一行 `10` 来自 `double_print` 的*内部*，就在第7行调用它的那一刻。这个函数输出了答案，然后没有遇到 `return` 就到了函数体的末尾，所以这次调用交回 `None`，`a` 就是 `None`。`double_return` 什么也不输出；对它的调用被替换成 `10`，所以 `b` 是 `10`，`b + 1` 是 `11`。

如果我们试着运行 `print(a + 1)`，Python 会以 `TypeError: unsupported operand type(s) for +: 'NoneType' and 'int'` 停止——它没法给“没有值”加1。
:::
:::

::: theorem 输出不等于返回 {#thm-print-vs-return}
`print` 把一个值显示在屏幕上给**人**看；之后程序无法再使用它。`return` 把一个值交回给**程序**，程序可以存储它、检验它或用它计算，而屏幕上什么也不显示。只输出的函数返回 `None`。
:::

::: proof
`print` 本身就是一个函数，它的工作是显示它的实参；它返回 `None`。已经输出的值只是屏幕上的一些字符。相反，返回的值会在发出调用的表达式中替换那个调用，就像我们在[[#ex-area]]中看到的那样，所以程序可以继续使用它。
:::

函数应该用哪一种呢？有一条实用的经验法则：**负责计算的函数应当返回结果**，而由主程序（或者专门负责显示的函数）来输出。这样，同一个 `area` 函数既可以用来输出答案，也可以用来把十个房间的面积加起来，还可以用来比较两个房间——而一个只会输出的函数，永远只能输出。

::: warning 里面 print，外面 None
有一种非常常见的错误：函数本应以 `return answer` 结尾，却写成了 `print(answer)`。单独测试这个函数时，程序好像没有问题，因为答案出现在屏幕上；只有当程序的其他部分想使用结果、却得到 `None` 时，它才会出错。如果你在本该看到一个值的地方看到了 `None`，或者看到提到 `'NoneType'` 的 `TypeError`，就检查一下函数有没有返回答案。
:::

::: quiz
这个程序输出什么？

```python
def half(x):
    print(x / 2)

result = half(10)
print(result)
```
- [ ] 先输出 `5.0`，再输出 `5.0`
- [x] 先输出 `5.0`，再输出 `None`
- [ ] 只输出 `5.0`
- [ ] 只输出 `None`
::: solution
调用 `half(10)` 在函数内部输出 `5.0`。这个函数没有 `return`，所以交回 `None`，最后一行输出 `None`。要让 `result` 存的是 `5.0`，函数应当以 `return x / 2` 结尾。
:::
:::

## 设计函数 {#sec-design}

编写一个负责计算的函数时，在写函数体之前先决定三件事：它的**名字**、它的**输入**（参数）和它的**输出**（返回什么）。

::: algorithm 编写函数 {#alg-write-function}
```text
1. 名字：选一个能说明函数交回什么或做什么的名字。
2. 输入：列出它需要的值；每一个都成为一个参数。
3. 输出：决定它返回什么（数、字符串、True/False……）。
4. 例子：在写函数体之前，先写两三个调用和你预期的结果，
   其中包括一个棘手的。
5. 函数体：写出函数体；确保每一条路径都以 return 结束。
6. 测试：运行你的示例调用，与预期的结果比较。
```
:::

::: example 温度换算 {#ex-convert}
编写一个函数，用公式$F = \frac{9}{5}C + 32$把摄氏温度换算成华氏温度，并为0、20、37和100 °C输出一张小小的换算表。

::: solution
名字：`celsius_to_fahrenheit`。输入：温度 `c`。输出：华氏温度，是一个数。我们知道的例子：水在0 °C = 32 °F结冰，在100 °C = 212 °F沸腾。

```python
def celsius_to_fahrenheit(c):
    return c * 9 / 5 + 32

for c in [0, 20, 37, 100]:
    f = celsius_to_fahrenheit(c)
    print(c, "C =", round(f, 1), "F")
```

输出：

```text
0 C = 32.0 F
20 C = 68.0 F
37 C = 98.6 F
100 C = 212.0 F
```

两个已知的例子结果都对，这让我们对公式有了一些信心。函数返回的是没有取舍过的数；是主程序决定在显示时保留一位小数。另一个程序可以使用同一个函数，并保留全部小数位。
:::
:::

这样一个函数的图象，把所有输入和对应的输出一次全都画了出来。直线上的每一个点就是一次调用。

::: widget plot
f: 9/5*x + 32
x: -50, 110
points: 0,32; 20,68; 37,98.6; 100,212
labels: \text{celsius\_to\_fahrenheit}(c)
caption: 函数 `celsius_to_fahrenheit` 的图象，标出了表中的四次调用。把鼠标移到直线上，读出其他换算结果：多少摄氏度是50 °F？（在左边找到$-40$：只有在这个温度，两种温标给出相同的数。）
:::

::: example 真还是假 {#ex-bool}
编写函数 `is_even(n)`，当 `n` 是偶数时返回 `True`，否则返回 `False`，并用它只输出一个列表中的偶数。

::: solution
一个整数除以2余数为0时是偶数，所以比较 `n % 2 == 0` 的结果本身就是我们要的 `True`/`False` 值。我们可以直接返回它。

```python
def is_even(n):
    return n % 2 == 0

numbers = [3, 8, 15, 22, 0, 41]
for n in numbers:
    if is_even(n):
        print(n, "是偶数")
```

输出：

```text
8 是偶数
22 是偶数
0 是偶数
```

返回 `True` 或 `False` 的函数可以直接用在 `if` 中：`if is_even(n):` 读起来几乎就像一句英语（“如果 n 是偶数”）。给这类函数起名时，常用 `is_`（是）或 `has_`（有）开头。
:::
:::

::: example 一步一步跟踪一次调用 {#ex-trace}
用一个表跟踪这个程序，列出函数内部各个变量在每一行的值。

```python
def largest(a, b, c):
    biggest = a
    if b > biggest:
        biggest = b
    if c > biggest:
        biggest = c
    return biggest

top = largest(7, 12, 9)
print(top)
```

::: solution
第9行的调用设定 `a = 7`、`b = 12`、`c = 9`，然后运行函数体。

| 行 | `a` | `b` | `c` | `biggest` | 说明 |
|---|---|---|---|---|---|
| 9 | 7 | 12 | 9 | | 调用：设定参数 |
| 2 | | | | 7 | |
| 3 | | | | | `12 > 7` 为 `True` |
| 4 | | | | 12 | |
| 5 | | | | | `9 > 12` 为 `False` |
| 7 | | | | | 返回12 |
| 9 | | | | | `top` = 12 |

输出：

```text
12
```

函数用 `biggest` 保存“目前为止最大的”，每当发现更大的就更新它——和[[python-1/lists]]中求列表最大值的思想一样。Python 也有内置的 `max(7, 12, 9)` 可以做这件事；自己写一遍，能看清它是怎样工作的。
:::
:::

::: widget tracer
code: def largest(a, b, c): |     biggest = a |     if b > biggest: |         biggest = b |     if c > biggest: |         biggest = c |     return biggest | | top = largest(7, 12, 9) | print(top)
table: changes
caption: [[#ex-trace]]中的程序，行号相同。单步运行，把每一步和表对照：第9行的调用设定三个参数，“调用栈”面板显示 `largest` 的栈帧和其中的局部变量，`return` 把12交回第9行，在那里它成为 `top`。然后这个栈帧就消失了——`a`、`b`、`c` 和 `biggest` 不再存在。在头脑中把实参换成 `largest(7, 5, 9)`：哪些 `if` 行的条件会为真？
:::

::: quiz
下面哪些写法正确使用了 `area(3, 4)`（来自[[#ex-area]]）返回的值，在面积大于10时输出 `"大房间"`？选出所有可行的。
- [x] `if area(3, 4) > 10: print("大房间")`
- [x] 先 `a = area(3, 4)`，再 `if a > 10: print("大房间")`
- [ ] `if area > 10: print("大房间")`
- [ ] 先 `area(3, 4)`，再 `if area(3, 4) > 10 print("大房间")`
::: solution
前两种可行：调用被替换成 `12`，再与10比较。第三种拿*函数本身*（没有括号，没有实参）与10比较，会产生 `TypeError`。最后一种在条件后面少了冒号，所以是 `SyntaxError`（语法错误）——而且它的第一行算出了面积，却又把它丢掉了。
:::
:::

::: history
“函数”（function）这个词是从数学来到编程中的。在数学里，早在计算机出现以前，它就表示把每个输入变成一个输出的规则——$f(x) = x^2$。早期的编程语言把这个思想和写法一起借了过来。在 IBM 于1958年发布的 FORTRAN II 中，程序员可以编写自己的 `FUNCTION`（函数）和 `SUBROUTINE`（子程序）定义，带有参数和 `RETURN` 语句，并在不同程序中反复使用。你在这一章遇到的区别——交回一个值的函数，与只是做某件事的例程——从一开始就有：在 FORTRAN 中，`FUNCTION` 返回一个值，而 `SUBROUTINE` 不返回。Python 对两者都用 `def`，没有 `return` 的函数交回 `None`。
:::

## 自己试一试

编写一个小小的“商店收银”程序。

1. 编写 `price_with_discount(price, percent)`，返回减去百分之 `percent` 以后的价格。手算检查 `price_with_discount(20, 10)` 是 `18.0`。
2. 编写 `total(prices)`，接收一个价格列表，用循环（而不是内置的 `sum`）求出它们的和并返回。
3. 编写 `receipt_line(item, price)`，**输出**小票上的一行，例如 `铅笔 .... 0.8`。
4. 在主程序中，保存三种商品和它们的价格的列表，为每种商品输出一行小票，然后输出总价，以及打九折（减去10 %）以后的总价。

你的哪些函数返回一个值，哪些只是输出？能不能把 `receipt_line` 改成以字符串的形式返回这一行？这样改了以后，你能多做些什么？

## 接下来学什么

参数和返回值是函数与程序其他部分交流的方式。在[[python-2/scope]]中，我们会看到为什么这是*唯一*干净的方式：在函数内部创建的变量属于这个函数，函数返回时它们就消失了。从那以后，每一章都会用到以列表、字典和字符串为实参并返回结果的函数；[[python-2/testing-your-code]]会讲怎样把返回值与你预期的答案比较，从而自动检查函数。在[[programming-techniques/higher-order-functions]]中，你甚至会把函数本身作为实参来传递。

::: summary
- **参数**（形参）是 `def` 行括号里的变量；**实参**是调用时传入的值。实参与形参**按顺序**对应，个数必须相符，否则 Python 会报 `TypeError`。
- `return value` 把一个值送回调用者。调用被替换成这个值，所以可以把它存储、输出、比较，或传给另一个函数。
- `return` 还会立刻**结束**函数，因此在 `if` 语句里很方便。
- 没有 `return` 的函数交回 `None`。
- **输出不等于返回**：`print` 把值显示给人看；`return` 把值交给程序。负责计算的函数通常应当返回答案，把输出留给主程序。
- 编写函数之前，先决定它的名字、输入和输出，并写几个示例调用和你预期的结果。
:::

## 习题

::: exercise 形参与实参 {level=1}
说出这个程序中的形参和实参，并写出输出。

```python
def repeat(word, times):
    print(word * times)

repeat("哈", 3)
repeat("-", 10)
```

::: solution
形参是 `word` 和 `times`（在 `def` 行中）。第一次调用的实参是 `"哈"` 和 `3`，第二次是 `"-"` 和 `10`。

```text
哈哈哈
----------
```
:::
:::

::: exercise 预测这个值 {level=1 check="17"}
输出什么？（填写这个数。）

```python
def f(x):
    return 3 * x + 2

print(f(5))
```

::: solution
`f(5)` 返回$3 \times 5 + 2 = 17$，然后输出它：`17`。
:::
:::

::: exercise 写反了的实参 {level=1}
下面的函数要根据以米为单位的距离和以秒为单位的时间求速度。一名跑步者10秒跑了50米，小山调用了 `speed(10, 50)`，得到 `0.2`。哪里出了问题？正确的调用和结果是什么？

```python
def speed(distance, time):
    return distance / time
```

::: solution
实参按顺序与形参对应，所以 `speed(10, 50)` 设定 `distance = 10`、`time = 50`，返回 `10 / 50 = 0.2`。正确的调用是 `speed(50, 10)`，返回 `5.0`（米每秒）。
:::
:::

::: exercise 要返回，不要输出 {level=2}
这个程序应该输出 `总和是 30`，却输出了别的内容。找出错误并改正。

```python
def add_up(a, b, c):
    print(a + b + c)

total = add_up(5, 10, 15)
print("总和是", total)
```

::: solution
它输出

```text
30
总和是 None
```

`add_up` 输出了和，而没有返回它，所以调用交回 `None`。把 `print(a + b + c)` 换成 `return a + b + c`；这样程序就只输出 `总和是 30`。
:::
:::

::: exercise 嵌套调用 {level=2 check="22"}
这个程序输出什么数？（填写这个数。）

```python
def inc(n):
    return n + 1

def triple(n):
    return 3 * n

print(triple(inc(6)) + inc(triple(0)))
```

::: solution
从里往外算。`inc(6)` 是7，所以 `triple(7)` 是21。`triple(0)` 是0，所以 `inc(0)` 是1。总和是$21 + 1 = 22$。
:::
:::

::: exercise 编写函数：是青少年吗？ {level=2}
编写函数 `is_teenager(age)`，年龄在13到19岁之间（包括13和19）时返回 `True`，否则返回 `False`。用12、13、19和20测试它。

::: solution
```python
def is_teenager(age):
    return 13 <= age <= 19

for a in [12, 13, 19, 20]:
    print(a, is_teenager(a))
```

输出：

```text
12 False
13 True
19 True
20 False
```

`13 <= age <= 19` 是一个链式比较，Python 把它理解为 `13 <= age and age <= 19`。这四个测试值正好位于两个边界的两侧。
:::
:::

::: exercise return 后面的行 {level=3}
这个程序输出什么？解释为什么其中一个 `print` 行永远不会运行。

```python
def check(n):
    if n > 10:
        return "大"
        print("这个数很大")
    return "小"

print(check(50))
print(check(5))
```

::: solution
```text
大
小
```

对 `check(50)`，条件为真，所以 `return "大"` 运行，函数立刻结束；它下面的 `print` 永远到达不了——不只是这次调用，任何一次调用都是这样。对 `check(5)`，条件为假，Python 跳过整个 `if` 代码块，到达 `return "小"`。在同一个代码块中，紧跟在 `return` 后面的行永远不会运行；有些编辑器会把它显示成灰色，提示这是“无法到达的代码”。
:::
:::

::: exercise 会计数的函数 {level=3 check="5"}
编写函数 `count_vowels(word)`，返回英文单词 `word` 的字母中有多少个元音字母（a、e、i、o、u，大小写都算）。`count_vowels("Education")` 返回什么？（填写这个数。）

::: solution
```python
def count_vowels(word):
    count = 0
    for letter in word.lower():
        if letter in "aeiou":
            count = count + 1
    return count

print(count_vowels("Education"))
print(count_vowels("rhythm"))
print(count_vowels("AEIOU"))
```

输出：

```text
5
0
5
```

*Education* 中的元音字母是 E、u、a、i 和 o，所以答案是**5**。另外两次调用检查的是我们对答案有把握的情况：一个完全没有元音字母的单词，和一个全由大写元音字母组成的单词。`word.lower()` 先把单词变成小写，这样大写的元音字母也会计入；当字母是这五个字符之一时，`letter in "aeiou"` 为 `True`。
:::
:::
