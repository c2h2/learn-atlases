下面是一个游戏开头部分的小程序。一个函数设定玩家的生命数，然后主程序想把它显示出来。

```python
def set_up():
    lives = 3
    print("里面：", lives)

set_up()
print("外面：", lives)
```

输出：

```text
里面： 3
Traceback (most recent call last):
  File "game.py", line 6, in <module>
    print("外面：", lives)
                    ^^^^^
NameError: name 'lives' is not defined
```

函数明明创建了一个叫 `lives` 的变量，并给它赋了值3——它甚至还把它输出了。可是仅仅过了一行，Python 就说自己从没听说过 `lives`。它去哪儿了？

答案是编程中最有用的规则之一，尽管一开始它让人觉得碍手碍脚。在函数内部创建的变量属于那个函数。它只在函数运行期间存在，外面的任何东西都看不到它。程序中可以使用某个名字的那一部分，叫作这个名字的**作用域**。这一章就讲作用域在 Python 中怎样起作用、为什么这样设计，以及应该怎样正确地把数据传进和传出函数。

## 局部变量 {#sec-local}

::: definition 局部变量 {#def-local}
**局部变量**是在函数内部被赋值的变量。它只能在那个函数里使用：它的**作用域**就是函数体。函数被调用时它被创建，函数返回时它就消失。函数的**参数**也是局部变量：它们在调用时被创建，并得到实参的值。
:::

所以在那个游戏程序里，`lives` 是 `set_up` 的局部变量。`set_up` 返回时，`lives` 被丢弃，主程序里没有叫这个名字的变量。改正的办法就是上一章的办法：函数应当**返回**这个值，由主程序把它存起来。

```python
def set_up():
    lives = 3
    return lives

lives = set_up()
print("外面：", lives)
```

输出：

```text
外面： 3
```

现在有两个叫 `lives` 的变量，一个在函数里面，一个在主程序中，`return` 把值从前一个带到后一个。它们碰巧名字相同，但完全可以叫作 `start_lives` 和 `lives`。

局部变量的**生存期**——它存在的时间——就是函数的一次调用。下一次调用又从一无所有开始。

::: example 健忘的计数器 {#ex-forgets}
小斌想要一个能数出自己被调用了多少次的函数。预测输出。

```python
def count_calls():
    calls = 0
    calls = calls + 1
    print("调用了", calls, "次")

count_calls()
count_calls()
count_calls()
```

::: solution
输出：

```text
调用了 1 次
调用了 1 次
调用了 1 次
```

每次调用都创建一个全新的局部变量 `calls`，把它设为0，加1，然后输出1。调用结束时，`calls` 就消失了；下一次调用看不到上一次做了什么。局部变量在两次调用之间没有记忆。（要数调用次数，必须把计数保存在函数外面，再传进去、传出来——见[[#ex-counter-fixed]]。）
:::
:::

因为每个函数都有自己的局部变量，所以两个函数可以用同一个名字表示不同的东西，而绝不会互相破坏。

::: example 两个函数中的同一个名字 {#ex-same-name}
这个程序输出什么？

```python
def total_of_list(numbers):
    total = 0
    for n in numbers:
        total = total + n
    return total

def total_cost(price, quantity):
    total = price * quantity
    return total

a = total_of_list([4, 5, 6])
b = total_cost(2, 7)
print(a, b)
```

::: solution
输出：

```text
15 14
```

每个函数都有自己的 `total`。`total_of_list` 中的那个累加到15，`total_cost` 中的那个是$2 \times 7 = 14$；谁也不知道另一个的存在。正因为如此，函数才能放心地反复使用。编写一个函数时，你只需要考虑它*里面*的名字——不必去检查程序中其他每一个函数，看它们是不是也用了叫 `total`、`i` 或 `n` 的变量。
:::
:::

## 全局变量 {#sec-global}

::: definition 全局变量 {#def-global}
**全局变量**是在主程序中、所有函数之外被赋值的变量。它的作用域是整个程序：从创建的那一刻起，一直存在到程序结束，而且函数可以**读取**它。
:::

在函数内部读取全局变量，不需要任何特别的代码。对于在整个程序中固定不变的值，例如税率或棋盘的大小，这很有用。按照惯例，这样的**常量**用大写字母书写，表示它不应当被改变。

::: example 读取全局常量 {#ex-constant}
一家商店要在价格上加20 %的增值税（VAT）。预测输出。

```python
VAT_RATE = 0.2

def price_with_vat(price):
    return price + price * VAT_RATE

print(price_with_vat(10))
print(price_with_vat(2.5))
```

::: solution
输出：

```text
12.0
3.0
```

`VAT_RATE` 不是 `price_with_vat` 的参数，也不是它的局部变量，所以 Python 到主程序里查找，找到了 `0.2`。如果税率改变，只需要修改第一行。（注意，`price + price * VAT_RATE` 遵守通常的运算顺序：先做乘法。）
:::
:::

可是，如果函数给一个外面也在使用的名字*赋值*，会发生什么？Python 的规则简单而严格。

::: theorem 在函数内部赋值会产生局部变量 {#thm-assign-local}
如果函数在函数体的任何地方给某个名字赋值（用 `=`、`+=`、作为 `for` 循环变量，或作为参数），那么这个名字在整个函数中都是**局部**的，它和同名的全局变量是两个不同的变量。如果函数只读取某个名字而从不给它赋值，Python 就使用叫这个名字的全局变量。
:::

::: proof
Python 在第一次读到定义时，也就是在函数运行之前，就决定了哪些名字是局部的：它在函数体中查找赋值，凡是被赋值的名字，都在整个函数体中标记为局部。函数运行时，局部的名字只在函数自己的变量中查找；其他名字则到主程序中查找。下面的例子分别展示了这条规则的两个部分。
:::

::: example 两个叫 x 的变量 {#ex-shadow}
先预测输出，再跟踪程序。

```python
x = 5

def change():
    x = 99
    print("里面：", x)

change()
print("外面：", x)
```

::: solution
输出：

```text
里面： 99
外面： 5
```

因为 `change` 给 `x` 赋值，所以它的 `x` 是局部的：一个只在调用期间存在的新变量。把它设为99，对全局的 `x` 毫无影响。跟踪表需要为每个变量设一列，所以这里有两列，都叫 `x`：

| 行 | 全局 `x` | 局部 `x`（在 `change` 中） | 输出 |
|---|---|---|---|
| 1 | 5 | | |
| 7 | | | 调用 `change()` |
| 4 | | 99 | |
| 5 | | | `里面： 99` |
| — | | （消失） | 返回 |
| 8 | 5 | | `外面： 5` |

当局部变量与全局变量同名时，我们说在函数内部，局部变量**遮蔽**了全局变量：全局变量仍然在那里，但函数被自己的同名变量挡住了视线，看不到它。
:::
:::

::: quiz
这个程序输出什么？

```python
n = 1

def show():
    print(n)

def set_n():
    n = 50

set_n()
show()
```
- [x] `1`
- [ ] `50`
- [ ] `None`
- [ ] 一个 `NameError`
::: solution
`set_n` 给 `n` 赋值，所以它的 `n` 是局部的；把它设为50，不会影响全局的 `n`，而且 `set_n` 返回时这个局部变量就消失了。`show` 只读取 `n`，所以使用全局的那个，它仍然是1。
:::
:::

## 修改全局变量：一个陷阱 {#sec-trap}

这条规则让人意外的地方就在这里。假设一个游戏把得分保存在全局变量中，并想用一个函数来加一分。

::: example UnboundLocalError 错误 {#ex-unbound}
运行这个程序会发生什么？

```python
score = 0

def add_point():
    score = score + 1

add_point()
print(score)
```

::: solution
输出：

```text
Traceback (most recent call last):
  File "game.py", line 6, in <module>
    add_point()
    ~~~~~~~~~^^
  File "game.py", line 4, in add_point
    score = score + 1
            ^^^^^
UnboundLocalError: cannot access local variable 'score' where it is not associated with a value
```

函数给 `score` 赋值，所以根据[[#thm-assign-local]]，`score` 在整个函数中都是局部的——包括 `score = score + 1` 的右边。为了计算 `score + 1`，Python 查找*局部的* `score`，而它还没有被赋过值。Python 不会退回去使用全局的那个。于是就有了这条错误信息，意思是“无法访问局部变量 'score'，因为它还没有与任何值关联”。错误追踪信息显示了涉及的两个地方：第6行的调用，以及函数内部出错的第4行。
:::
:::

Python 确实有一种绕过这个问题的办法。把 `global score` 写成函数的第一行，就是告诉 Python：这个函数中的 `score` 指的是全局变量：

```python
score = 0

def add_point():
    global score
    score = score + 1

add_point()
add_point()
print(score)
```

输出：

```text
2
```

这样能行，但大多数程序员很少用 `global`，能不用就不用。如果任何函数都能修改全局变量，那么要弄清得分为什么不对，就得读完程序中的*每一个*函数，因为任何一个都可能是罪魁祸首。在十行的程序里，这还应付得来；在有五十个函数的游戏里就不行了。更干净的办法是把值作为参数传进去，再用 `return` 把新值送回来。

::: example 正确的计数器 {#ex-counter-fixed}
不用 `global` 改写这个得分程序。

::: solution
```python
def add_point(score):
    return score + 1

score = 0
score = add_point(score)
score = add_point(score)
score = add_point(score)
print(score)
```

输出：

```text
3
```

现在 `add_point` 以旧的得分为参数，返回新的得分；得分存在哪里由主程序决定。读主程序，你就能看到 `score` 改变的每一个地方：每一行以 `score =` 开头的代码。这个函数也更容易测试，因为不管程序中其他地方发生了什么，`add_point(4)` 总应该返回 `5`。
:::
:::

::: warning 避免在函数中修改全局变量
如果函数需要一个值，就把它作为参数传进去。如果函数产生一个值，就用 `return` 返回它。读取全局*常量*（用大写字母书写，永不改变）没有问题。在函数内部用 `global` 修改全局变量，会使程序难以读懂、难以测试，而且常常带来很难追查的错误。在使用 `global` 之前，先问自己：“我能不能改成传进去、再返回来？”——答案几乎总是“能”。
:::

## 每个变量住在哪里：调用栈 {#sec-stack}

Python 怎样把不同调用的局部变量分开，特别是当一个函数调用另一个函数的时候？它维护着由**栈帧**组成的一个栈。

::: definition 调用栈 {#def-stack}
每次调用函数时，Python 都会创建一个**栈帧**：一小块内存，保存这次调用的局部变量（包括参数）和返回的位置。这些栈帧存放在**调用栈**上，当前正在运行的函数的栈帧在最上面。调用会把一个新的栈帧**压入**栈顶；返回会把它**弹出**，并丢弃其中的局部变量。主程序的全局变量在最底部，一直留到程序结束。
:::

它之所以叫“栈”，是因为就像一摞盘子，东西只能在最上面放上去或拿走：最近一次的调用总是最先结束。

::: example 商店程序中的栈帧 {#ex-frames}
写出这个程序运行过程中调用栈最满时的样子，以及程序的输出。（程序中的 `"pen"` 是“钢笔”。）

```python
def price(item):
    if item == "pen":
        return 1.5
    return 0.8

def order_cost(item, quantity):
    each = price(item)
    return each * quantity

bill = order_cost("pen", 4)
print(bill)
```

::: solution
输出：

```text
6.0
```

在 `price` 运行的那一刻，有三个栈帧：

| 栈帧（最上面的在前） | 变量 |
|---|---|
| `price` | `item = "pen"` |
| `order_cost` | `item = "pen"`、`quantity = 4`（`each` 还没有值） |
| 主程序 | （`bill` 还没有值） |

`price` 返回 `1.5`；它的栈帧被弹出，里面的 `item` 也随之消失。回到 `order_cost`，`each` 被设为1.5，函数返回 `6.0`；它的栈帧被弹出。只剩下主程序的栈帧，`bill` 被设为 `6.0`。注意，有两个栈帧各有一个叫 `item` 的变量。它们是两个独立的变量，只是碰巧存着同一个字符串。
:::
:::

你可以在图中单步运行同一个程序。每次调用单独算一步，“调用栈”面板列出各个栈帧，最新的在最上面，每个栈帧都有自己的局部变量。

::: widget tracer
code: def price(item): |     if item == "pen": |         return 1.5 |     return 0.8 | | def order_cost(item, quantity): |     each = price(item) |     return each * quantity | | bill = order_cost("pen", 4) | print(bill)
table: changes
caption: 商店程序的调用栈。单步运行：主程序的栈帧在最底部，然后调用 `order_cost`，再调用 `price`。`price` 运行时，栈最满：三个栈帧，其中两个里都有 `item`——把它和[[#ex-frames]]中的表对照。最后压入的栈帧最先弹出：`price` 返回1.5，之后 `order_cost` 才给 `each` 赋值；`order_cost` 返回6.0，之后 `bill` 才得到值。每个局部变量都住在其中一个栈帧里，并随它一起消失。
:::

当函数内部发生错误时，Python 的错误追踪信息（traceback）就是那一刻的调用栈的打印结果：你在[[#ex-unbound]]中见过它，先是主程序的那一行，下面是 `add_point` 内部的那一行。从上到下阅读错误追踪信息，就是沿着调用从外向里走。

::: algorithm 一个名字指的是哪个变量？ {#alg-which-variable}
```text
当 Python 在函数内部遇到一个名字时：
1. 如果函数在任何地方给这个名字赋值（或者它是参数），
   它就是局部的：使用这次调用的栈帧中的变量。
   如果那个变量还没有被赋过值 -> UnboundLocalError。
2. 否则，如果函数中有针对这个名字的 global 行，
   或者从不给它赋值：使用叫这个名字的全局变量。
   如果没有叫这个名字的全局变量 -> NameError。
在所有函数之外，每个名字都是全局的。
```
:::

（Python 也认识它的内置函数的名字，例如 `print` 和 `len`；它最后才到那里查找。所以，如果你把自己的变量命名为 `print` 或 `len`，就会引起莫名其妙的错误：你的变量遮蔽了 Python 的函数。）

::: quiz
在这个程序调用最深的时刻，调用栈上有多少个栈帧（把主程序也算上）？

```python
def a():
    b()

def b():
    c()

def c():
    print("深处")

a()
```
- [ ] 2
- [ ] 3
- [x] 4
- [ ] 5
::: solution
主程序调用 `a`，`a` 调用 `b`，`b` 调用 `c`。`c` 正在输出时，栈中有 `c`、`b`、`a` 和主程序的栈帧：共4个。
:::
:::

最后还有一点，有时看起来像是规则的例外。如果你把一个**列表**传进函数，而函数用 `append` 之类的方法修改了这个列表，那么在外面*能*看到这个变化。这并不是因为函数碰到了全局变量，而是因为参数和调用者的变量是同一个列表的两个名字。[[python-2/lists-in-depth]]这一章会准确解释这是怎么回事。

::: history
变量可以属于程序的某一部分，这个思想可以追溯到 ALGOL 60。这种语言由一个国际委员会设计，在1960年的报告中发布。ALGOL 把程序组织成**分程序**（block），每个分程序都可以声明自己的变量，只在分程序内部可见——这是 Python 局部变量的祖先，也是此后几乎所有语言作用域规则的祖先。同一年，艾兹赫尔·迪杰斯特拉（Edsger Dijkstra）发表了论文《递归程序设计》（Recursive Programming），说明编译器怎样把每次过程调用的变量保存在一个**栈**中，使每次调用，即使是过程调用自己，都能得到一套属于自己的全新变量。直到今天，几乎每一台计算机里的调用栈仍然是这样构造的，这就是你在本章中遇到的调用栈。
:::

## 自己试一试

看这个小程序，它用一个全局变量保存玩家的金币：

```python
coins = 10

def buy(cost):
    global coins
    coins = coins - cost

def find_treasure():
    global coins
    coins = coins + 25

buy(4)
find_treasure()
buy(12)
print("剩余金币：", coins)
```

1. 运行它，记下输出（`剩余金币： 19`）。
2. 不用任何 `global` 行改写它：每个函数都应当以当前的金币数为参数，并返回新的金币数。
3. 检查你的版本输出的答案相同。
4. 增加一个返回 `True` 或 `False` 的函数 `can_afford(coins, cost)`，并使用它，使金币不够时拒绝购买。

## 接下来学什么

从现在起，本课程的每个程序都通过参数把数据传进函数，用 `return` 取回结果。在[[python-2/lists-in-depth]]中，你会看到传给函数的列表可以被函数修改，以及这在什么时候有用、什么时候是陷阱。调用栈会在[[programming-techniques/recursion]]中再次出现，在那里函数调用自己，每次调用都需要自己的栈帧；它还会在[[data-structures/stacks]]中出现，在那里栈本身就是要研究的数据结构。

::: summary
- 变量的**作用域**是程序中可以使用它的名字的那一部分。
- 在函数内部赋值的变量，以及每一个参数，都是**局部**的：它只在一次调用期间存在，在外面看不到。每次调用都从全新的局部变量开始。
- 在主程序中赋值的变量是**全局**的。函数可以读取全局变量，对于用大写字母书写的**常量**来说，这没有问题。
- 如果函数在任何地方给某个名字赋值，这个名字在整个函数中就是局部的，并**遮蔽**同名的全局变量。在给它赋值之前使用它，会引起 `UnboundLocalError`。
- `global name` 让函数可以修改全局变量，但会使程序难以读懂。最好把值作为参数传**进去**，用 `return` 传**出来**。
- Python 把每次调用的局部变量保存在**调用栈**上的一个**栈帧**中：调用压入一个栈帧，返回弹出它。
:::

## 习题

::: exercise 局部还是全局？ {level=1}
在这个程序中，说出 `rate`、`hours`、`pay` 和 `wage` 各是局部的还是全局的，并写出输出。

```python
rate = 12

def wage(hours):
    pay = hours * rate
    return pay

print(wage(5))
```

::: solution
`rate` 是全局的（在主程序中赋值）。`hours`（参数）和 `pay`（在 `wage` 内部赋值）是 `wage` 的局部变量。`wage` 本身也是一个全局的名字：`def` 行创建了一个全局变量，它的值就是这个函数。输出是 `60`。
:::
:::

::: exercise 预测输出 {level=1}
这个程序输出什么？

```python
colour = "红色"

def paint():
    colour = "蓝色"
    print("正在刷", colour)

paint()
print("墙是", colour)
```

::: solution
```text
正在刷 蓝色
墙是 红色
```

`paint` 给 `colour` 赋值，所以它有自己的局部变量 `colour`，遮蔽了全局的那个，并在调用结束时消失。全局的 `colour` 仍然是 `"红色"`。
:::
:::

::: exercise 为什么出错？ {level=1}
解释这个程序给出的错误，并且只修改最后两行来改正它。

```python
def make_greeting(name):
    message = "你好，" + name
    return message

make_greeting("小莎")
print(message)
```

::: solution
`message` 是 `make_greeting` 的局部变量；函数返回时它就消失了，所以最后一行给出 `NameError: name 'message' is not defined`。函数确实返回了这个字符串，但这次调用把返回的值丢掉了。改正：

```python
greeting = make_greeting("小莎")
print(greeting)
```

它输出 `你好，小莎`。
:::
:::

::: exercise 数值变了吗 {level=2 check="10"}
这个程序输出什么数？（填写这个数。）

```python
n = 10

def f(n):
    n = n * 2
    return n

f(n)
f(n)
print(n)
```

::: solution
`10`。`f` 的参数 `n` 是局部变量，与全局的 `n` 是分开的。每次调用都把自己的局部副本加倍并返回20，但两次返回的值都被丢掉了，而全局的 `n` 从未改变。
:::
:::

::: exercise 不用 global 来改正 {level=2}
这个程序因 `UnboundLocalError` 而崩溃。解释原因，然后*不用* `global` 改正它。

```python
total = 0

def add(amount):
    total = total + amount

add(5)
add(7)
print(total)
```

::: solution
`add` 给 `total` 赋值，所以 `total` 在整个 `add` 中都是局部的。在 `total = total + amount` 的右边，Python 查找局部的 `total`，而它还没有值：`UnboundLocalError`。改正的办法是把总和传进去，再返回新的总和：

```python
def add(total, amount):
    return total + amount

total = 0
total = add(total, 5)
total = add(total, 7)
print(total)
```

输出：

```text
12
```
:::
:::

::: exercise 有两个栈帧的跟踪 {level=2}
为这个程序画一个跟踪表，每个栈帧中的每个变量各占一列，并给出输出。

```python
def bonus(points):
    extra = points // 10
    return extra

def final_score(points):
    b = bonus(points)
    return points + b

result = final_score(47)
print(result)
```

::: solution
行号：第1–3行是 `bonus`，第5–7行是 `final_score`，第9–10行是主程序。

| 行 | `points`（final_score） | `b` | `points`（bonus） | `extra` | `result` |
|---|---|---|---|---|---|
| 9 | 47 | | | | |
| 6 | | | 47 | | |
| 2 | | | | 4 | |
| 3 | | | （消失） | （消失） | |
| 6 | | 4 | | | |
| 7 | （消失） | （消失） | | | |
| 9 | | | | | 51 |

输出：

```text
51
```

$47 // 10$等于4（整除），而$47 + 4 = 51$。两个参数都叫 `points`，但住在不同的栈帧里。
:::
:::

::: exercise 会输出什么？ {level=3}
准确预测输出，然后解释每一行。

```python
x = 1

def f():
    print("f 看到", x)

def g():
    x = 2
    print("g 看到", x)
    f()

g()
print("主程序看到", x)
```

::: solution
```text
g 看到 2
f 看到 1
主程序看到 1
```

`g` 给 `x` 赋值，所以它有一个等于2的局部变量 `x`，并把它输出。然后 `g` 调用 `f`。`f` 从不给 `x` 赋值，所以它的 `x` 是**全局**的那个，也就是1——而不是 `g` 的局部变量，尽管 `f` 是从 `g` 内部调用的。在 Python 中，一个名字指的是哪个变量，取决于函数*写*在哪里，而不是从哪里被调用。最后，主程序输出全局的 `x`，仍然是1。
:::
:::

::: exercise 改写一个游戏 {level=3}
这个游戏程序用了两个会被函数修改的全局变量。改写它，使任何函数都不使用 `global`，而输出不变。

```python
lives = 3
level = 1

def lose_life():
    global lives
    lives = lives - 1

def next_level():
    global level
    level = level + 1

next_level()
lose_life()
next_level()
print("第", level, "关，还有", lives, "条命")
```

::: solution
原来的程序输出 `第 3 关，还有 2 条命`。改写后：

```python
def lose_life(lives):
    return lives - 1

def next_level(level):
    return level + 1

lives = 3
level = 1
level = next_level(level)
lives = lose_life(lives)
level = next_level(level)
print("第", level, "关，还有", lives, "条命")
```

输出：

```text
第 3 关，还有 2 条命
```

现在每个函数都接收它需要的东西，并返回它的结果；主程序是唯一保存 `lives` 和 `level` 的地方，所以每一次改变都能在那里看到。（当一个游戏有很多这样的值时，把它们一个个分开传递就很麻烦了；[[python-2/dictionaries]]这一章会讲怎样把它们一起放进一个字典，再传递这个字典。）
:::
:::
