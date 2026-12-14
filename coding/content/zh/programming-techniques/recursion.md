打开你电脑上存放学校作业的文件夹。里面有一些文件，还有一些文件夹；那些文件夹里又有文件和文件夹，如此下去，想有多深就有多深。现在假设你想数一数一共有多少个文件。只对最上层的文件夹做一次循环是不够的，因为它找到的东西中有些是文件夹，也需要去数，而它们里面又有自己的文件夹。循环要嵌套多少层才够？事先没法知道。

有一个巧妙的办法。要数出一个文件夹中的文件：先数直接放在里面的文件，再对里面的每个文件夹，用完全相同的方法*数出那个文件夹中的文件*，然后把结果加起来。这个方法用到了它自己，只不过用在一个更小的文件夹上。因为每个文件夹都比装着它的文件夹小，这个过程最终一定会到达里面不再有文件夹的文件夹，于是就停下来。

调用自己的函数是**递归**的。凡是由同类的更小的东西组成的东西，用递归来处理都很自然：文件夹里的文件夹，列表里的列表，树的分枝，以及能拆成自身的更小版本的问题。在这一章里，我们将看到递归函数怎样编写，计算机怎样记住所有未完成的调用，怎样证明递归函数是正确的，以及什么时候用循环是更好的选择。

## 调用自己的函数 {#sec-definition}

最简单的例子来自数学，那里有许多定义本来就是递归的。整数$n$的**阶乘**是$n! = n \times (n-1) \times \dots \times 2 \times 1$，并规定$0! = 1$。换个角度看：$5! = 5 \times 4!$，$4! = 4 \times 3!$，依此类推。所以

$$
n! = \begin{cases} 1 & \text{如果 } n = 0, \\ n \times (n-1)! & \text{如果 } n \ge 1. \end{cases}
$$ {#eq-factorial}

$n!$的这个定义用到了$(n-1)!$，也就是一个*更小*的数的阶乘，并且对最小的情况单独给出了答案。把它逐行译成 Python：

```python
def factorial(n):
    """返回 n!，n 是大于或等于 0 的整数。"""
    if n == 0:
        return 1
    return n * factorial(n - 1)

print(factorial(5))
```

输出：

```text
120
```

::: definition 递归函数、递归出口、递归情况 {#def-recursion}
**递归函数**是函数体中含有对自身的调用的函数。它的函数体有两种分支：

- **递归出口**（又叫基本情况）：输入足够小，可以直接回答，不需要递归调用；
- **递归情况**：把输入化为一个或多个*更小*的输入，对它们调用这个函数，再把它们的答案组合成原来输入的答案。

每一串递归调用都必须在有限步之后到达递归出口。我们说，递归必须朝着递归出口**取得进展**。
:::

在 `factorial` 中，递归出口是 `n == 0`，递归情况把$n$化为$n - 1$。因为$n$每次减一，又是从一个$n \ge 0$的整数开始的，所以一定会到达$0$。

::: example 数一数盒子里有什么 {#ex-count-items}
用一个 Python 列表表示书桌的抽屉。每一项要么是一个字符串（一件东西），要么是另一个列表（一个盒子，里面可能有东西，也可能还有盒子）。编写一个递归函数来数出有多少件东西，并用 `["pen", ["ruler", "rubber", ["clip", "clip"]], [], "phone"]` 测试它。
::: solution
对每一项：如果它是列表，就用同一个函数数出里面有多少东西；否则它就是一件东西。内置函数 `isinstance(x, list)` 告诉我们 `x` 是不是列表。

```python
def count_items(box):
    """返回 box 中各层里不是列表的项一共有多少个。"""
    total = 0
    for thing in box:
        if isinstance(thing, list):
            total = total + count_items(thing)
        else:
            total = total + 1
    return total

desk = ["pen", ["ruler", "rubber", ["clip", "clip"]], [], "phone"]
print(count_items(desk))
```

输出：

```text
6
```

递归出口在哪里？这里没有哪个 `if` 不经递归就返回——但是，如果一个盒子里没有列表，例如 `[]` 或 `["clip", "clip"]`，就不会产生递归调用，因为循环从不进入第一个分支。每次递归调用处理的都是当前盒子*里面*的盒子，它更小，所以这些调用一定会到达那样的盒子。这正是本章开头数文件的方法。
:::
:::

## 调用栈 {#sec-call-stack}

当 `factorial(3)` 运行时，它调用 `factorial(2)`，并且必须*等待*答案，才能乘以$3$。与此同时，`factorial(2)` 调用 `factorial(1)` 并等待，依此类推。同一个函数有好几次调用同时处于未完成状态，每一次都有自己的 `n` 值。Python 怎样把它们区分开呢？

每次函数调用都会得到自己的**栈帧**：它是一份记录，存放这次调用的参数和局部变量，以及返回时要回到调用者的什么位置。这些栈帧放在**调用栈**（[[data-structures/stacks]]）中：一次调用把一个新的栈帧压入栈顶，一次 `return` 弹出栈顶的栈帧，并把它的值交给下面的栈帧，后者从刚才停下的地方继续运行。只有栈顶的栈帧在运行；它下面的所有栈帧都在等待。

我们可以让这个过程看得见：每当一次调用开始、每当它返回时，都输出一行，并按调用的深度缩进（`called` 表示“被调用”，`returns` 表示“返回”）：

```python
def factorial(n, depth=0):
    pad = "    " * depth
    print(pad + "factorial(" + str(n) + ") called")
    if n == 0:
        result = 1
    else:
        result = n * factorial(n - 1, depth + 1)
    print(pad + "factorial(" + str(n) + ") returns " + str(result))
    return result

factorial(3)
```

输出：

```text
factorial(3) called
    factorial(2) called
        factorial(1) called
            factorial(0) called
            factorial(0) returns 1
        factorial(1) returns 1
    factorial(2) returns 2
factorial(3) returns 6
```

输出分为两半。在**向下**的路上（*递进*阶段），每次调用都发出一次更小的调用，然后等待；四个栈帧堆了起来。在**向上**的路上（*回归*阶段），递归出口返回$1$，然后每个等待中的调用依次完成自己的乘法：$1 \times 1 = 1$，$2 \times 1 = 2$，$3 \times 2 = 6$。乘法发生的次序与调用的次序相反——后进先出。

::: widget tracer
code: def factorial(n, depth=0): |     pad = "    " * depth |     print(pad + "factorial(" + str(n) + ") called") |     if n == 0: |         result = 1 |     else: |         result = n * factorial(n - 1, depth + 1) |     print(pad + "factorial(" + str(n) + ") returns " + str(result)) |     return result | | factorial(3)
vars: n; depth; result
table: changes
caption: 由跟踪器运行的上面那个程序。观察“调用栈”面板：`factorial` 的每次调用都压入一个带有自己的 `n` 的新栈帧，而停在第7行的那些调用正在等待，还没有 `result`。当递归出口运行时，栈最高——主程序之上有四个 `factorial` 栈帧。然后每个 `return` 弹出栈顶的栈帧，把它的值交给下面那个栈帧的第7行，由它完成自己的乘法。把每一步与输出中的一行对应起来。
:::

::: example 调用栈图 {#ex-stack-diagram}
画出 `to_binary(13)` 的调用栈在最高时的样子，其中

```python
def to_binary(n):
    """以字符串形式返回整数 n（n >= 0）的二进制各位数字。"""
    if n < 2:
        return str(n)
    return to_binary(n // 2) + str(n % 2)

print(to_binary(13), to_binary(40))
```

并说出每个栈帧返回什么。
::: solution
$13 // 2 = 6$，$6 // 2 = 3$，$3 // 2 = 1$，而$1 < 2$是递归出口。在最高点，栈中有四个栈帧（栈顶在最前）：

| 栈帧 | `n` | 等待计算 | 返回 |
|---|---|---|---|
| 栈顶 | 1 | （递归出口） | `"1"` |
| | 3 | `to_binary(1) + "1"` | `"11"` |
| | 6 | `to_binary(3) + "0"` | `"110"` |
| 栈底 | 13 | `to_binary(6) + "1"` | `"1101"` |

输出：

```text
1101 101000
```

每个栈帧都把自己的 `n` 的*最后*一个二进制数字（也就是余数）接在 `n // 2` 的各位数字后面，所以在回归阶段读出的余数，次序恰好是对的——与求出它们的次序相反（[[data-representation]]）。
:::
:::

::: example 递归调用之前与之后 {#ex-mystery}
预测 `mystery(3)` 的输出。

```python
def mystery(n):
    if n > 0:
        print(n, end=" ")
        mystery(n - 1)
        print(n, end=" ")

mystery(3)
print()
```
::: solution
第一个 `print` 在递归调用*之前*运行，所以在向下的路上输出：$3, 2, 1$。`mystery(0)` 什么也不做。第二个 `print` 在递归调用返回*之后*运行，所以在向上的路上按相反的次序输出：$1, 2, 3$。

输出：

```text
3 2 1 1 2 3 
```

有一条值得记住的规律：在递归调用之前做的事，按调用的次序发生；在它之后做的事，按相反的次序发生。
:::
:::

::: quiz
当 `factorial(5)` 到达递归出口的那一刻，调用栈上有多少个 `factorial` 的栈帧？
- [ ] $5$
- [x] $6$
- [ ] $1$
- [ ] $120$
::: solution
这些调用是 `factorial(5)`、`(4)`、`(3)`、`(2)`、`(1)` 和 `(0)`：六个栈帧，在 `factorial(0)` 返回之前全都没有完成。一般地，`factorial(n)` 需要$n + 1$个栈帧，所以它使用的内存与$n$成比例地增长。
:::
:::

## 递归为什么可行：用归纳法证明 {#sec-induction}

对于小的输入，把递归调用一路跟踪到底是有用的，但要*使自己确信*递归函数对每个输入都正确，就不能靠这个办法了。合适的工具是**数学归纳法**，它与递归配合得天衣无缝。

::: theorem 递归函数的正确性 {#thm-induction}
设整数上的递归函数$f$满足：

1. **（基础）** 对每个递归出口的情况，$f$都给出正确答案；
2. **（递推）** 对其他每个输入$n$，$f$只对更小的整数调用自身，并且*如果*那些调用返回正确答案，那么$f$就把它们组合成$n$的正确答案。

那么，对于它接受的每个整数$n$，$f(n)$都返回正确答案。对于列表、字符串之类的输入，同样的结论也成立，这时“更小”的意思是更短，或者嵌套得更浅。
:::

::: proof
假设有某个输入得到错误的答案，设$n$是这样的输入中*最小*的一个。由（基础）可知，它不是递归出口的情况。所以$f(n)$只对小于$n$的输入调用自身，而$n$是答案错误的最小输入，因此那些调用都返回正确答案。但这样一来，（递推）就说明$f(n)$是正确的——矛盾。所以没有任何输入得到错误的答案。同样的论证说明$f(n)$一定会结束：如果有某个输入会永远运行下去，那么这样的输入中最小的一个只会调用更小的输入，而那些调用全都会结束。
:::

这个定理把“那么多嵌套的调用究竟在做什么？”这个吓人的问题，变成了两个只需各检查一次的小问题。特别是在递推一步中，你可以**信任**递归调用会完成它的工作。这有时被称为*递归的信念之跃*，但它并不是信念：它就是归纳法。

::: example 证明 factorial 正确 {#ex-prove-factorial}
用[[#thm-induction]]证明：对每个整数$n \ge 0$，`factorial(n)` 都返回$n!$。
::: solution
**基础。** 当$n = 0$时，函数返回$1$，而$0! = 1$。正确。

**递推。** 设$n \ge 1$。函数调用 `factorial(n - 1)`，这是一个更小的整数，且$\ge 0$。假设这次调用返回$(n-1)!$。那么函数返回$n \times (n-1)! = n \times (n-1) \times \dots \times 1 = n!$。正确。

由定理可知，对每个$n \ge 0$，`factorial(n)` 都返回$n!$。注意，我们连一次调用也没有跟踪：只检查了递归出口和一步递推。
:::
:::

由此得到一份编写任何递归函数都适用的检查清单，它与证明中的三个问题是一样的。

::: algorithm 编写递归函数 {#alg-write-recursive}
```text
1. 递归出口：对哪些最小的输入，答案是显而易见的？直接返回它。
2. 缩小规模：怎样把较大的输入变小（n - 1、n // 2、列表的其余部分、
             盒子里面的东西）？检查反复缩小之后总会到达递归出口。
3. 组合答案：假设递归调用对较小的输入返回正确答案，
             怎样由它得出整个输入的答案？
然后用递归出口的情况，以及刚刚比它大的一两个输入来测试。
```
:::

::: example 回文检查器 {#ex-palindrome}
用[[#alg-write-recursive]]编写 `is_palindrome(word)`，它返回一个单词倒着读是不是和正着读一样（这样的单词叫作回文）。
::: solution
**递归出口：** 长度为$0$或$1$的单词是回文。**缩小规模：** 去掉首尾两个字母，得到 `word[1:-1]`，它短了两个字符，所以长度不断减小，直到变成$0$或$1$。**组合答案：** 当且仅当首尾两个字母相同，*并且*中间部分是回文时，这个单词才是回文；如果首尾不同，就可以立刻回答 `False`。

```python
def is_palindrome(word):
    """如果 word 正着读和倒着读一样，就返回 True。"""
    if len(word) <= 1:
        return True
    if word[0] != word[-1]:
        return False
    return is_palindrome(word[1:-1])

print(is_palindrome("racecar"), is_palindrome("level"), is_palindrome("recursion"))
```

输出：

```text
True True False
```

第二个 `if` 是第二个递归出口：首尾不同的单词不经递归就得到了回答。函数常常有不止一个递归出口；重要的是，每一串调用都会到达其中的一个。
:::
:::

::: warning 缺少递归出口，或者到不了递归出口
如果缺少递归出口，或者缩小规模时可能*越过*它，调用就永远不会停止。Python 不允许调用栈无限增长：默认情况下，它允许大约$1000$个栈帧，超过之后就引发 `RecursionError`。

```python
def countdown(n):
    if n == 0:
        print("发射！")
    else:
        print(n)
        countdown(n - 2)

countdown(4)
countdown(3)
```

输出：

```text
4
2
发射！
3
1
-1
-3
...
RecursionError: maximum recursion depth exceeded
```

`countdown(4)` 能正常工作，因为$4, 2, 0$碰到了递归出口。`countdown(3)` 则是$3, 1, -1, \dots$，*跨过*了$0$。改正的办法是使用一个不可能错过的递归出口，例如 `if n <= 0:`。看到 `RecursionError` 时，就问[[#alg-write-recursive]]中的两个问题：有没有递归出口？每次缩小规模是不是都更接近它？
:::

## 许多次调用：斐波那契数 {#sec-fibonacci}

有些递归函数会不止一次地调用自身。斐波那契数$0, 1, 1, 2, 3, 5, 8, 13, \dots$的定义是$F_0 = 0$，$F_1 = 1$，并且当$n \ge 2$时$F_n = F_{n-1} + F_{n-2}$，这个定义立刻就能变成一个函数：

```python
def fib(n):
    """返回第 n 个斐波那契数，n >= 0。"""
    if n < 2:
        return n
    return fib(n - 1) + fib(n - 2)

print([fib(n) for n in range(10)])
```

输出：

```text
[0, 1, 1, 2, 3, 5, 8, 13, 21, 34]
```

（在 `for` 外面加上方括号，就会把各个结果组成一个列表；这种*列表推导式*在[[programming-techniques/higher-order-functions]]中讲解。）由[[#thm-induction]]可知，这个函数是正确的：两个递归出口都对，而如果 `fib(n - 1)` 和 `fib(n - 2)` 正确，它们的和就是$F_n$。但是它很*慢*，从一张画出全部调用的图中最容易看出原因。

::: widget graph
nodes: fib(4)@4,3; fib(3)@2,2; fib(2) b@6,2; fib(2) a@1,1; fib(1) a@3,1; fib(1) b@0,0; fib(0) a@2,0; fib(1) c@5,1; fib(0) b@7,1
edges: fib(4)-fib(3); fib(4)-fib(2) b; fib(3)-fib(2) a; fib(3)-fib(1) a; fib(2) a-fib(1) b; fib(2) a-fib(0) a; fib(2) b-fib(1) c; fib(2) b-fib(0) b
algorithm: dfs
start: fib(4)
caption: `fib(4)` 的**调用树**：每个结点是一次调用，它的子结点是它发出的各次调用。单步运行深度优先搜索，你所走的路线与程序完全一致：各次调用按被发现的次序开始，按完成的次序返回。`fib(2)` 被计算了两次（标为 a 和 b），`fib(1)` 被计算了三次。为了得到答案$3$，一共用了$9$次调用。
:::

数一数调用次数就清楚了。设$C(n)$是 `fib(n)` 产生的调用次数，那么$C(0) = C(1) = 1$，$C(n) = 1 + C(n-1) + C(n-2)$。由此得到，当$n$从$0$到$10$时，次数是$1, 1, 3, 5, 9, 15, 25, 41, 67, 109, 177$；$C(20) = 21\,891$，$C(30) = 2\,692\,537$。调用次数像斐波那契数本身那样增长，$n$每增加一，大约就乘以$1.6$：这是**指数**增长。同样的那些小数值被一遍又一遍地重新计算。一个只保存最后两个数的循环，用$n$次加法就能完成任务，而[[programming-techniques/efficiency-in-practice]]会讲怎样保留递归的写法，同时记住已经算过的答案。

::: quiz
`fib(5)` 一共产生多少次调用（包括第一次）？
- [ ] $5$
- [ ] $9$
- [x] $15$
- [ ] $8$
::: solution
$C(5) = 1 + C(4) + C(3) = 1 + 9 + 5 = 15$。你可以画出调用树来验证：根的下面挂着 `fib(4)` 的树（9次调用）和 `fib(3)` 的树（5次调用）。
:::
:::

## 用递归还是用循环？ {#sec-recursion-or-loop}

凡是递归函数能计算的东西，用循环（必要时再加一个你自己的栈）也都能计算。那么应当用哪一种呢？

::: example 同一个和，两种求法 {#ex-sum-two-ways}
分别用递归和循环求$1 + 2 + \dots + n$的和，并用$n = 100$和$n = 5000$试一试这两种写法。
::: solution
```python
def total(n):
    if n == 0:
        return 0
    return n + total(n - 1)

def total_loop(n):
    result = 0
    for k in range(1, n + 1):
        result = result + k
    return result

print(total(100), total_loop(100))
print(total_loop(5000))
print(total(5000))
```

输出：

```text
5050 5050
12502500
Traceback (most recent call last):
  ...
RecursionError: maximum recursion depth exceeded
```

两个都正确，但递归版本每个数都需要一个栈帧，而$5000$个栈帧超过了 Python 允许的数量。无论$n$多大，循环使用的内存都是固定的。
:::
:::

这种比较可以推广：

| | 递归 | 循环 |
|---|---|---|
| 适合什么 | 层层嵌套或有分支的数据或问题：文件夹、嵌套列表、树、分治 | 从头到尾走过一个范围或一个序列 |
| 内存 | 每次未完成的调用占一个栈帧；深度有限（Python 中约为1000） | 通常是固定的 |
| 速度 | 每次调用都有一些额外开销；重复的子调用可能代价极高 | 通常稍快一些 |
| 正确性的论证 | 归纳法，与代码的形状一致 | 循环不变式（[[algorithms-1]]） |

当问题只是简单的重复——计数、求和、沿着列表走一遍——时，用循环。当*数据*或*问题*本身是递归的时，用递归：例如用循环需要嵌套的层数无法事先知道（本章开头的文件夹），或者一个问题会拆成自身的更小版本，就像归并排序和快速排序那样（[[algorithms-2/divide-and-conquer]]、[[algorithms-2/quicksort]]）。在这些情况下，递归版本更短、更清楚，也远远更容易证明正确，而且它的深度通常很小：把一百万个元素均匀地对半拆分，也只有大约$20$层深。

::: example 用减半法快速求幂 {#ex-fast-power}
计算$x^n$：当$n$为偶数时用$x^n = (x^{n/2})^2$，当$n$为奇数时用$x^n = (x^{(n-1)/2})^2 \times x$。求$2^{10}$时，递归有多深？
::: solution
**递归出口：** $x^0 = 1$。**缩小规模：** $n$变成$n // 2$，所以会到达$0$。**组合答案：** 把“半次幂”平方，如果$n$是奇数，再乘一次$x$。

```python
def power(x, n):
    """返回 x 的 n 次幂，n 是大于或等于 0 的整数。"""
    if n == 0:
        return 1
    half = power(x, n // 2)
    if n % 2 == 0:
        return half * half
    return half * half * x

print(power(2, 10), power(3, 13))
```

输出：

```text
1024 1594323
```

`power(2, 10)` 调用 `power(2, 5)`，然后是 `(2, 2)`、`(2, 1)`、`(2, 0)`：调用有五层深，而用循环计算 `x * x * …` 需要十次乘法。因为$n$每次减半，所以深度像$\log_2 n$那样增长；$x^{1\,000\,000}$只需要大约$21$次调用。注意，函数只调用自身*一次*，并把结果存放在 `half` 中：如果写成 `power(x, n // 2) * power(x, n // 2)`，结果也正确，但每一层的工作量都会加倍，好处就全没了。
:::
:::

::: history
递归的定义在数学中由来已久——斐波那契数的规则出自比萨的列奥纳多（Leonardo of Pisa）1202年的《计算之书》（*Liber Abaci*），而帕斯卡（Pascal）等人在17世纪就使用了归纳法——但程序设计中的递归出现在1960年。那一年，约翰·麦卡锡（John McCarthy）发表了《符号表达式的递归函数及其机器计算》，描述了围绕递归函数建立的语言 LISP；同年关于 ALGOL 60 的报告也允许过程调用自身。要实现这一点，就需要一个调用栈，其中每次调用都有自己的栈帧；艾兹赫尔·迪杰斯特拉（Edsger Dijkstra）等人为 ALGOL 编译器发展了这个思想。一些早期的机器和语言，包括最初几版的 FORTRAN，没有这样的栈，根本不能运行递归程序。习题中的汉诺塔谜题，是法国数学家爱德华·卢卡斯（Édouard Lucas）在1883年发表的；它已经成为“用循环很难解决、用递归几行就能解决”的经典例子。
:::

## 接下来学什么

在后面的内容中，递归无处不在。[[programming-techniques/debugging-strategies]]讲怎样阅读递归程序产生的冗长的回溯信息。[[programming-techniques/efficiency-in-practice]]用缓存拯救缓慢的斐波那契函数。在[[data-structures/trees]]和[[data-structures/binary-search-trees]]中，几乎每种操作都是递归的，因为树是由更小的树组成的；[[algorithms-2/divide-and-conquer]]用这种方式构造归并排序和二分查找，[[algorithms-2/tree-traversal]]和[[algorithms-2/graph-search]]把递归与显式的栈放在一起使用，而[[algorithms-2/dynamic-programming]]把含有重复子问题的递归定义变成快速的表格计算。

::: summary
- **递归函数**调用自身。它需要一个直接回答的**递归出口**，以及一个把输入化为更小的输入、再把它们的答案组合起来的**递归情况**。
- 每一串调用都必须朝着递归出口**取得进展**；否则，在大约$1000$个栈帧之后，Python 会引发 `RecursionError`。
- 每次调用都有自己的**栈帧**；调用时压入栈帧，返回时弹出栈帧，所以递归调用之后的工作按相反的次序进行。
- 用**归纳法**证明递归函数正确：先检查递归出口，再假设较小的调用正确，检查一步递推。
- 不止一次调用自身的函数，可能会像 `fib` 那样指数级地重复工作；而像快速求幂那样把输入减半，递归就非常浅。
- 简单的重复用循环；嵌套或有分支的数据以及分治问题用递归。
:::

## 习题

::: exercise 各位数字之和 {level=1 check="10"}
编写递归函数 `digit_sum(n)`，返回整数$n \ge 0$的十进制各位数字之和，使用 `n % 10`（最后一位数字）和 `n // 10`（其余部分）。说出它的递归出口是什么，并求出 `digit_sum(2026)`。（填写这个值。）
::: solution
**递归出口：** 小于$10$的数只有一位数字，所以它的各位数字之和就是它本身。**递归情况：** 最后一位数字，加上其余部分的各位数字之和。

```python
def digit_sum(n):
    if n < 10:
        return n
    return n % 10 + digit_sum(n // 10)

print(digit_sum(2026))
```

输出：

```text
10
```

$6 + \text{digit\_sum}(202) = 6 + 2 + \text{digit\_sum}(20) = 6 + 2 + 0 + 2 = 10$。
:::
:::

::: exercise 预测输出 {level=1}
`echo("abc")` 输出什么？

```python
def echo(s):
    if s == "":
        return
    echo(s[1:])
    print(s[0], end="")

echo("abc")
print()
```
::: solution
`print` 在递归调用*之后*，所以各个字母是在回归阶段输出的，次序与调用的次序相反：先由对 `"c"` 的调用输出，然后 `"bc"` 输出 `b`，再后来 `"abc"` 输出 `a`。

输出：

```text
cba
```

这个函数把一个字符串倒过来输出。
:::
:::

::: exercise 找出问题 {level=1}
下面每个函数都想在$n \ge 1$时返回$1 + 2 + \dots + n$。说出每个函数错在哪里。

(a) `def s(n): return n + s(n - 1)`
(b) `def s(n): return 1 if n == 1 else n + s(n)`
(c) `def s(n): return 0 if n == 0 else n + s(n + 1)`
::: solution
(a) 没有递归出口：调用依次是$n, n-1, \dots, 0, -1, \dots$，直到出现 `RecursionError`。(b) 递归出口是对的，但没有取得进展：`s(n)` 永远用同一个实参调用 `s(n)`。(c) 有递归出口，但缩小规模这一步却*远离*了它（$n + 1$），所以永远到不了。三个函数各自违反了[[#alg-write-recursive]]中的一条。
:::
:::

::: exercise 有多深？ {level=2 check="5"}
对[[#ex-fast-power]]中的函数 `power`，列出 `power(3, 13)` 产生的各次调用，并给出调用栈上同时存在的 `power` 栈帧最多有多少个。（填写这个数。）
::: solution
$n$依次是$13 \to 6 \to 3 \to 1 \to 0$，所以各次调用是 `power(3, 13)`、`power(3, 6)`、`power(3, 3)`、`power(3, 1)` 和 `power(3, 0)`，到达递归出口时它们全都在栈上：**5**个栈帧。回归阶段：`power(3, 0)` 返回$1$；`power(3, 1)` 返回$1 \cdot 1 \cdot 3 = 3$；`power(3, 3)` 返回$3 \cdot 3 \cdot 3 = 27$；`power(3, 6)` 返回$27 \cdot 27 = 729$；`power(3, 13)` 返回$729 \cdot 729 \cdot 3 = 1\,594\,323$，与例题中的输出一致。
:::
:::

::: exercise 数一数调用次数 {level=2 check="25"}
利用$C(n) = 1 + C(n-1) + C(n-2)$和$C(0) = C(1) = 1$，求出 `fib(6)` 产生多少次调用。然后给 `fib` 加一个全局计数器并运行它，检查你的答案。（填写调用次数。）
::: solution
$C(2) = 3$，$C(3) = 5$，$C(4) = 9$，$C(5) = 15$，$C(6) = 1 + 15 + 9 = 25$。

```python
calls = 0

def fib(n):
    global calls
    calls = calls + 1
    if n < 2:
        return n
    return fib(n - 1) + fib(n - 2)

print(fib(6), calls)
```

输出：

```text
8 25
```

（在这里使用全局计数器是可以接受的，因为它只是临时的测量工具，不是程序设计的一部分。）为了算出$F_6 = 8$用了$25$次调用；用循环只需要$5$次加法。
:::
:::

::: exercise 用递归来写 {level=2}
编写递归函数 `largest(xs)`，返回一个非空列表中最大的数，不使用 `max`。思路是：一个列表的最大值，是它的第一个元素与其余部分的最大值中较大的一个。对列表的长度用归纳法，证明它是正确的。
::: solution
```python
def largest(xs):
    """返回一个非空数字列表中最大的一项。"""
    if len(xs) == 1:
        return xs[0]
    rest = largest(xs[1:])
    if xs[0] > rest:
        return xs[0]
    return rest

print(largest([4, 17, 9, 17, 2]), largest([-5]), largest([-3, -8, -1]))
```

输出：

```text
17 -5 -1
```

**基础：** 长度为$1$的列表，最大值就是它唯一的元素，函数返回的正是它。**递推：** 当长度$k \ge 2$时，递归调用处理的是 `xs[1:]`，长度为$k - 1 \ge 1$，所以前置条件成立；假设它返回其余部分的最大值。整个列表的最大值，要么是第一个元素，要么是其余部分的最大值，取两者中较大的，而函数返回的正是它。由归纳法，函数对每个非空列表都正确。（切片会复制列表，所以对于长列表，这个版本很慢；它展示的是思路，而不是求最大值的最佳方法。）
:::
:::

::: exercise 最深的盒子 {level=2 check="3"}
编写递归函数 `depth(box)`，返回像[[#ex-count-items]]中的抽屉那样的列表里，盒子嵌套了多少层：里面没有列表的列表，深度为$1$；否则，深度比里面最深的列表多$1$。抽屉 `["pen", ["ruler", "rubber", ["clip", "clip"]], [], "phone"]` 的深度是多少？（填写深度。）
::: solution
```python
def depth(box):
    """返回列表的嵌套深度（里面没有列表的列表，深度为 1）。"""
    deepest = 0
    for thing in box:
        if isinstance(thing, list):
            deepest = max(deepest, depth(thing))
    return 1 + deepest

desk = ["pen", ["ruler", "rubber", ["clip", "clip"]], [], "phone"]
print(depth(desk), depth([]), depth([[[[]]]]))
```

输出：

```text
3 1 4
```

抽屉里有一个盒子，这个盒子里又有一个盒子：深度是$3$。递归出口同样藏在循环里：里面没有列表的列表不产生递归调用，返回$1 + 0 = 1$。
:::
:::

::: exercise 汉诺塔 {level=3 check="31"}
有三根柱子；$n$个大小不同的圆盘开始时都在柱子 A 上，最大的在最下面。把它们全部移到柱子 C 上，每次移动一个圆盘，并且绝不能把大圆盘放在小圆盘上面。要把$n$个圆盘从 A 移到 C：先把$n - 1$个圆盘从 A 移到 B（用 C 作备用柱），把最大的圆盘从 A 移到 C，再把那$n - 1$个圆盘从 B 移到 C（用 A 作备用柱）。编写 `hanoi(n, source, target, spare)`，输出每一步移动，并返回移动的步数。移动$5$个圆盘需要多少步？用归纳法证明，移动$n$个圆盘需要$2^n - 1$步。（填写5个圆盘的步数。）
::: solution
```python
def hanoi(n, source, target, spare):
    """输出把 n 个圆盘从 source 移到 target 的各步；返回步数。"""
    if n == 0:
        return 0
    moves = hanoi(n - 1, source, spare, target)
    print("把圆盘", n, "从", source, "移到", target)
    moves = moves + 1
    moves = moves + hanoi(n - 1, spare, target, source)
    return moves

print(hanoi(2, "A", "C", "B"))
```

输出：

```text
把圆盘 1 从 A 移到 B
把圆盘 2 从 A 移到 C
把圆盘 1 从 B 移到 C
3
```

对于$5$个圆盘，函数输出$31$步移动，并返回 `31`。

**证明。** 设$M(n)$是移动的步数。$M(0) = 0 = 2^0 - 1$。当$n \ge 1$时，$M(n) = M(n-1) + 1 + M(n-1) = 2M(n-1) + 1$。假设$M(n-1) = 2^{n-1} - 1$，就得到$M(n) = 2(2^{n-1} - 1) + 1 = 2^n - 1$。所以$M(5) = 31$。如果有$64$个圆盘——卢卡斯讲的传说中的数目——那就是$2^{64} - 1 \approx 1.8 \times 10^{19}$步：每秒移动一步，大约需要$5850$亿年。
:::
:::

::: exercise 把递归改成循环 {level=3}
不用递归，而用 `while` 循环改写[[#ex-stack-diagram]]中的 `to_binary`。检查对于从$0$到$1000$的每个$n$，两个版本的结果都一致。你觉得哪个版本更清楚？为什么？
::: solution
```python
def to_binary(n):
    if n < 2:
        return str(n)
    return to_binary(n // 2) + str(n % 2)

def to_binary_loop(n):
    if n == 0:
        return "0"
    digits = ""
    while n > 0:
        digits = str(n % 2) + digits
        n = n // 2
    return digits

ok = True
for n in range(1001):
    if to_binary(n) != to_binary_loop(n):
        ok = False
print(ok, to_binary_loop(13))
```

输出：

```text
True 1101
```

循环是从最后一位到第一位依次求出余数的，所以必须把每个新数字放在**前面**（`str(n % 2) + digits`）；递归版本在回归阶段自然就得到了这个次序。循环还需要对$0$作特殊处理。许多人觉得递归版本更清楚，因为它说出了二进制*是*什么（“先是 `n // 2` 的各位数字，然后是最后一位”）；对于非常大的数，循环只在理论上更好，因为即使是一个300位的数，也只有大约1000个二进制位。只要说得出理由，选哪个都可以。
:::
:::
