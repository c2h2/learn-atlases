假设你想用 Python 写一个棋盘游戏。在任何人走棋之前，得先有人掷骰子——而一个总是掷出4的程序，会让游戏无聊透顶。我们需要计算机从1到6中选一个玩家无法预测的数。我们自己该怎样写出这样的功能呢？事实证明，这出奇地难：计算机严格地执行指令，而严格的指令每次都给出同样的答案。

幸好我们不必自己写。Python 自带了成百上千个现成的工具，由其他程序员编写并测试，归类成一个个**模块**。其中一个叫 `random`，能产生看起来无法预测的数；另一个叫 `math`，有平方根、$\pi$以及更多东西。在这一章里，你将学习**导入**并使用模块，在游戏和**模拟**中使用随机数——模拟可以在一秒之内把一个实验运行几千次——最后把你自己的函数放进一个模块，让几个程序都能共用它们。

## 导入模块 {#sec-import}

::: definition 模块 {#def-module}
**模块**是一个 Python 代码文件——里面有函数，有时还有变量——其他程序可以使用它。语句 `import name` 加载模块 `name`；此后，用一个点来使用其中的内容：`name.something`。Python 的**标准库**是随每一份 Python 一起安装的一大批模块。
:::

来看 `math` 模块怎样工作。

```python
import math

print(math.pi)
print(math.sqrt(144))
print(math.floor(7.8), math.ceil(7.2))
print(round(math.pi * 3 ** 2, 2))
```

输出：

```text
3.141592653589793
12.0
7 8
28.27
```

`math.pi` 是一个变量，保存着$\pi$，位数多到浮点数所能存储的极限。`math.sqrt` 是平方根（它总是给出浮点数）。`math.floor` 向下取整，`math.ceil` 向上取整。最后一行是半径为3的圆的面积$\pi r^2$，保留两位小数。

这个点很重要：它说明我们指的是*哪一个* `sqrt`——住在 `math` 里的那个。这样名字就不会冲突：程序可以有自己的 `sqrt` 函数，或者一个叫 `pi` 的变量，而不会破坏模块中的同名内容。

你还会经常见到另外两种 `import` 形式。

| 形式 | 然后这样写 | 什么时候用 |
|---|---|---|
| `import math` | `math.sqrt(2)` | 通常用这种：每个名字来自哪里都很清楚 |
| `from math import sqrt, pi` | `sqrt(2)`、`pi` | 有一两个名字要用很多次 |
| `import random as rnd` | `rnd.randint(1, 6)` | 模块的名字很长（短名字由你来定） |

怎样知道一个模块里有什么呢？Python 的官方文档在 docs.python.org，列出了每个标准模块的每个函数，并附有例子。在交互式命令行中，`help(math.sqrt)` 显示一个函数的简短说明，`help(math)` 介绍整个模块。你不需要把模块背下来；有经验的程序员也一直在查资料。重要的是，在花一下午自己写工具之前，先想到很可能已经有现成的了——如果一项任务听上去很常见（日期和时间、随机数、统计、读取电子表格文件），就先到标准库里找一找。

::: example 穿过球场的距离 {#ex-pythagoras}
一个足球场长100米、宽64米。从一个角到对面的角有多远？精确到十分之一米。

::: solution
根据勾股定理，对角线长为$\sqrt{100^2 + 64^2}$。

```python
from math import sqrt

def diagonal(length, width):
    return sqrt(length ** 2 + width ** 2)

print(round(diagonal(100, 64), 1))
print(diagonal(3, 4))
```

输出：

```text
118.7
5.0
```

第二行用著名的“勾三股四弦五”三角形测试这个函数，因为我们知道它的答案。（勾股定理在[中小学数学图谱](/a/school/)中讲解。）
:::
:::

::: warning 不要用模块的名字给文件命名
如果你把自己的程序保存为 `random.py` 或 `math.py`，那么在那个文件夹中，`import random` 导入的是**你的文件**，而不是 Python 的模块，你会得到莫名其妙的错误，例如 `AttributeError: module 'random' has no attribute 'randint'`。给程序起名时，要避开模块的名字：用 `dice_game.py`，而不是 `random.py`。
:::

## 随机数 {#sec-random}

`random` 模块给程序带来了偶然性。下面是你最常用到的函数：

| 函数 | 给出什么 |
|---|---|
| `random.randint(a, b)` | 从 `a` 到 `b` 的一个整数，**两端都包括**，每个数的可能性相同 |
| `random.choice(items)` | 随机选出列表的一个元素（或字符串的一个字符） |
| `random.shuffle(items)` | 什么也不给出：它**就地**打乱列表 |
| `random.random()` | 从0到1（不包括1）的一个浮点数 |

::: theorem randint 包括两端 {#thm-randint}
`random.randint(a, b)` 可以返回满足$a \le n \le b$的任何整数$n$，这$b - a + 1$个值的可能性相同，概率都是$\frac{1}{b - a + 1}$。所以 `random.randint(1, 6)` 就像一枚公平的骰子。
:::

::: proof
Python 的文档就是这样定义 `randint` 的。你可以用实验来检验：运行它成千上万次，统计每个结果，就像[[#ex-fair-dice]]那样。六个计数都接近总数的六分之一，而且从不出现1到6以外的值。
:::

::: warning randint 和 range 不一致
`range(1, 6)` 在6*之前*停下，但 `random.randint(1, 6)` *包括*6。用 `random.randint(0, len(items))` 来选取随机下标，是一个经典的错误：平均每运行 `len(items) + 1` 次，就有一次给出超过末尾一位的下标，程序以 `IndexError` 崩溃。要随机选一个元素，就用 `random.choice(items)`，它不会出错。
:::

::: example 游戏的一个回合 {#ex-turn}
掷两枚骰子，随机抽一张事件卡，并打乱玩家的顺序。

::: solution
```python
import random

die1 = random.randint(1, 6)
die2 = random.randint(1, 6)
print("你掷出了", die1, "和", die2, "，前进", die1 + die2, "格")

cards = ["后退 3 格", "再掷一次", "交换位置", "停一回合"]
print("事件：", random.choice(cards))

players = ["Ana", "Ben", "Cy", "Dee"]
random.shuffle(players)
print("出场顺序：", players)
```

某一次运行的结果是：

```text
你掷出了 3 和 6 ，前进 9 格
事件： 停一回合
出场顺序： ['Cy', 'Dee', 'Ana', 'Ben']
```

你的输出几乎肯定会不同——这正是我们想要的。注意，`shuffle` 修改的是列表本身，并像 `sort` 一样返回 `None`；如果写成 `players = random.shuffle(players)`，列表就丢了。
:::
:::

### 猜数游戏

有了 `randint` 和 `while` 循环，我们就能写出那个经典的入门游戏。

```python
import random

secret = random.randint(1, 100)
tries = 0
guess = 0
while guess != secret:
    guess = int(input("猜一个 1 到 100 的数："))
    tries = tries + 1
    if guess < secret:
        print("太小了")
    elif guess > secret:
        print("太大了")
print("你用了", tries, "次就猜中了！")
```

一次运行的例子（秘密数是80；玩家输入的内容跟在每个冒号后面）：

```text
猜一个 1 到 100 的数：50
太小了
猜一个 1 到 100 的数：75
太小了
猜一个 1 到 100 的数：88
太大了
猜一个 1 到 100 的数：81
太大了
猜一个 1 到 100 的数：78
太小了
猜一个 1 到 100 的数：80
你用了 6 次就猜中了！
```

这位玩家的策略——总是猜已知太小的数和已知太大的数之间大约正中的数——就是[[python-2/lists-in-depth#sec-in]]中提到的**二分查找**思想。用这种办法，1到100中的任何一个数，最多猜7次就能找到。

::: quiz
哪一个调用可能给出结果10？
- [x] `random.randint(1, 10)`
- [ ] `random.choice(range(1, 10))`
- [ ] `random.randint(0, 9)`
- [ ] `int(random.random() * 10)`
::: solution
只有 `randint(1, 10)`，它包括两端。`range(1, 10)` 到9就停了；`randint(0, 9)` 给出0到9；而 `random.random()` 总是小于1，所以 `random.random() * 10` 小于10，再用 `int` 取整，最大是9。
:::
:::

## 随机数有多随机？ {#sec-pseudo}

计算机严格执行指令，它怎么能产生谁也预测不了的数呢？老实说，`random` 并不能：它产生的数只是*看起来*随机。

::: definition 伪随机数与种子 {#def-pseudo}
**伪随机数**由一个固定的计算过程产生，它把一个数变成下一个数。这个过程经过精心选择，使结果能通过随机性的统计检验：各个值出现的次数大致相同，也没有容易看出的规律。起始的那个数叫作**种子**。同样的种子总是给出同样的序列。程序启动时，Python 用计算机的时钟和其他不断变化的来源为 `random` 设定种子，所以每次运行都不同；`random.seed(n)` 则由你自己设定种子。
:::

::: example 同样的“随机”数出现两次 {#ex-seed}
说明两次设定同样的种子，会掷出同样的点数。

::: solution
```python
import random

random.seed(7)
first = []
for i in range(10):
    first.append(random.randint(1, 6))

random.seed(7)
second = []
for i in range(10):
    second.append(random.randint(1, 6))

print(first)
print(second)
print(first == second)
```

输出：

```text
[3, 2, 4, 6, 1, 1, 5, 1, 3, 5]
[3, 2, 4, 6, 1, 1, 5, 1, 3, 5]
True
```

使用同样版本的 Python，你得到的也正是这些数，因为种子决定了整个序列。这在测试时非常有用：一个只在某些随机数下才出现的错误，可以让它每次都出现。游戏则使用新的种子，使每一局都不同。
:::
:::

::: quiz
一个程序以 `random.seed(42)` 开头，然后输出三次 `random.randint(1, 100)`。你星期一运行一次，星期二用同样版本的 Python 再运行一次。会怎么样？
- [ ] 两天的数不同，因为时钟变了
- [x] 两天得到同样的三个数
- [ ] 同一个数输出三次
- [ ] 出错，因为42不在1和100之间
::: solution
种子决定了整个序列，所以两次运行输出同样的三个数（这三个数彼此之间通常不同）。种子可以是任何整数；它不是程序所要求的范围内的值。如果没有 `seed` 那一行，Python 就会用时钟和其他不断变化的来源设定种子，两天的结果就会不同。
:::
:::

伪随机数用于游戏和模拟完全没有问题。但对于密码或安全码这样的秘密，它**不**够好，因为只要有人推算出种子，就能推算出每一个数。为此，Python 有一个单独的模块 `secrets`，它使用由操作系统收集的不可预测的数据。

## 模拟 {#sec-simulation}

**模拟**就是用程序模仿现实世界中的事物——骰子、抛硬币、谣言的传播、超市里的排队——用随机数把它运行许多次，并统计发生了什么。有些问题如果真的去试验，会花太长时间、太多钱，或者太危险，模拟让我们也能回答它们。

::: algorithm 运行模拟 {#alg-simulate}
```text
1. 确定一次试验是什么（掷一次骰子、玩一局游戏……）。
2. 确定每次试验要记录什么。
3. 准备好计数器（常用字典）。
4. 重复试验许多次（几千次），记录每次的结果。
5. 把计数变成比例：计数 / 试验次数。
6. 与你的预期比较；如果没有把握，就增加试验次数。
```
:::

::: example 这枚骰子公平吗？ {#ex-fair-dice}
模拟掷骰子6000次，统计每个点数出现的次数。

::: solution
```python
import random

random.seed(2026)
counts = {}
for trial in range(6000):
    roll = random.randint(1, 6)
    counts[roll] = counts.get(roll, 0) + 1

for face in range(1, 7):
    print(face, counts[face], round(counts[face] / 6000, 3))
```

输出：

```text
1 1020 0.17
2 974 0.162
3 1067 0.178
4 1011 0.169
5 964 0.161
6 964 0.161
```

公平的骰子，每个点数出现的比例应当是$\frac16$，也就是6000次中大约1000次，约为0.167。这些计数很接近1000，但不恰好等于1000；真正的骰子也是这样。如果掷600 000次，这些比例会更接近0.167。设定种子只是为了让你能核对这些具体的数；去掉它，每次运行就是一次新的实验。
:::
:::

下图显示了模拟想要测量的概率：六根一样高的条形。

::: widget distribution
dist: discreteuniform
params: a=1, b=6
caption: 公平骰子 `random.randint(1, 6)` 的理论概率：每个点数的概率都是$\frac16 \approx 0.167$。与上面模拟掷6000次得到的比例相比较，那些比例在0.167附近摆动。把$b$改成10，看看 `randint(1, 10)`，其中每个值的概率是0.1。
:::

::: example 两枚骰子 {#ex-two-dice}
在许多棋盘游戏中，你按两枚骰子的**点数之和**走棋。哪些和最常见？模拟掷3600次。

::: solution
```python
import random

random.seed(1)
counts = {}
for trial in range(3600):
    total = random.randint(1, 6) + random.randint(1, 6)
    counts[total] = counts.get(total, 0) + 1

for total in range(2, 13):
    print(total, "#" * (counts[total] // 20), counts[total])
```

输出：

```text
2 #### 98
3 ######### 189
4 ############## 296
5 #################### 418
6 ######################### 508
7 ############################# 590
8 ######################### 511
9 #################### 403
10 ############## 289
11 ######### 195
12 ##### 103
```

每一行画一根横条，每20次用一个 `#` 表示。整体形状是个三角形：7是最常见的和，2和12最少见。这是因为得到7有六种方式（1+6、2+5、3+4、4+3、5+2、6+1），而得到2只有一种方式（1+1）。在36种可能性相同的组合中，7出现的比例应当是$\frac{6}{36} = \frac16$——3600次中大约600次——而模拟得到了590次。模拟和计数推理的结果一致，这让我们对两者都更有信心。
:::
:::

模拟甚至可以估算数值。在一个正方形里画一个四分之一圆，然后往正方形里随机投点：落在四分之一圆内的点所占的比例接近$\frac{\pi}{4}$，所以这个比例的四倍就是$\pi$的估计值。这类方法叫作**蒙特卡罗**方法，得名于那座赌场。

::: widget montecarlo
mode: pi
n: 1000
caption: 正方形中的随机点：落在四分之一圆内的比例乘以4，就是$\pi$的估计值。用1000个点运行几次，看看估计值摆动多大；然后使用多得多的点。误差随点数的增加而减小，但减小得很慢——点数增加到100倍，典型误差只缩小到大约原来的十分之一。
:::

## 编写自己的模块 {#sec-own}

任何 Python 文件都可以作为模块导入。如果你写了一些有用的函数——凯撒密码、整理名字的函数、掷骰子的函数——你可以把它们放在一个文件里，在每个需要它们的程序中导入，而不必到处复制。

::: example 一个游戏工具模块 {#ex-own-module}
制作一个含有两个函数的模块 `gametools.py`，并在同一文件夹的另一个程序中使用它。

::: solution
文件 `gametools.py`：

```python
import random

def roll(sides):
    """返回掷一枚 sides 面骰子的随机点数。"""
    return random.randint(1, sides)

def roll_many(count, sides):
    """返回由 count 次点数组成的列表。"""
    rolls = []
    for i in range(count):
        rolls.append(roll(sides))
    return rolls
```

文件 `game.py`，保存在同一文件夹中：

```python
import random
import gametools

random.seed(3)
print(gametools.roll(20))
print(gametools.roll_many(5, 6))
```

`game.py` 的输出：

```text
8
[5, 5, 2, 3, 5]
```

`import gametools` 把 `gametools.py` 运行一次，从而定义了这两个函数；此后，用模块名加一个点来使用它们，和 `math.sqrt` 完全一样。每个函数开头用三引号括起来的字符串是**文档字符串**（docstring）：说明这个函数做什么。在交互式命令行中输入 `help(gametools.roll)`，就会显示它。（在 `game.py` 中为 `random` 设定种子，对 `gametools` 也有效，因为两者使用的是同一个 `random` 模块。）
:::
:::

如果一个模块除了函数还包含测试代码，通常把测试代码放在 `if __name__ == "__main__":` 这一行下面。这样，直接运行这个模块时，测试代码会运行；而当别的程序导入它时，测试代码不会运行。你会在许多程序中见到这一行。

::: history
在计算机能自己产生随机数以前，需要随机数的科学家使用印好的数表。1955年，兰德公司（RAND Corporation）出版了一整本这样的数：《一百万个随机数字与十万个正态偏差》（*A Million Random Digits with 100,000 Normal Deviates*），它们是用一台电子轮盘产生的。不久，程序开始改为计算伪随机数，而人们发现，计算方法的质量非常重要：一些早期方法产生的数带有隐藏的规律，破坏了模拟的结果。1998年，松本真（Makoto Matsumoto）和西村拓士（Takuji Nishimura）发表了**梅森旋转算法**（Mersenne Twister），它产生的数列要经过$2^{19937} - 1$步之后才开始重复，而且能通过非常严格的统计检验。Python 的 `random` 模块用的就是这种方法。
:::

## 自己试一试

编写一个和计算机对战的“石头、剪刀、布”游戏。

1. 用 `random.choice(["rock", "paper", "scissors"])` 决定计算机出什么（`rock` 是石头，`paper` 是布，`scissors` 是剪刀）。
2. 编写函数 `winner(a, b)`，返回 `"draw"`（平局）、`"player"`（玩家胜）或 `"computer"`（计算机胜），并在使用之前用全部九种组合测试它。
3. 用 `input` 玩五轮，把得分保存在字典里。
4. 把 `winner` 放进模块 `rps.py`，再导入到你的游戏中。
5. 模拟：让两个计算机玩家随机出招，互相对战3000轮，统计每种结果出现的次数。平局应当占多大比例？

## 接下来学什么

所有正式的 Python 程序都是用模块搭建的：来自标准库的、来自别人分享的库的，以及来自你自己的文件的。在[[python-2/testing-your-code]]中，你会自动测试 `winner` 这样的函数。模拟会在[[ai-and-machine-learning]]中再次出现，在那里，随机的起点和随机的样本是模型学习方式的一部分；骰子背后的概率知识在[中小学数学图谱](/a/school/)中。而[[programming-techniques/code-quality]]会讲怎样把更大的程序组织成几个模块。

::: summary
- **模块**是其他程序可以使用的 Python 代码文件。`import math` 加载它；然后写 `math.sqrt(2)`。`from math import sqrt` 和 `import random as rnd` 是另外的形式。
- `math` 中有 `pi`、`sqrt`、`floor`、`ceil` 等许多内容。绝不要用模块的名字给自己的文件命名。
- `random.randint(a, b)` **同时**包括 `a` 和 `b`；`random.choice(items)` 选出一个元素；`random.shuffle(items)` 就地打乱；`random.random()` 给出$[0, 1)$中的一个浮点数。
- Python 的随机数是**伪随机**的：由一个**种子**开始计算得到。`random.seed(n)` 能准确地重现一个序列，这对测试有帮助。对于秘密信息，使用 `secrets` 模块。
- **模拟**把一个随机试验重复几千次并统计结果；计数所占的比例可以估计概率。
- 同一文件夹中的任何 `.py` 文件都可以作为你自己的模块导入；文档字符串说明其中的函数。
:::

## 习题

::: exercise 导入并使用 {level=1}
编写程序，导入 `math`，输出2的平方根（保留三位小数）和$2\pi$的值（保留两位小数）。

::: solution
```python
import math

print(round(math.sqrt(2), 3))
print(round(2 * math.pi, 2))
```

输出：

```text
1.414
6.28
```
:::
:::

::: exercise 有多少个值？ {level=1 check="11"}
`random.randint(5, 15)` 可以返回多少个不同的值？（填写这个数。）

::: solution
从5到15（包括两端）的所有整数：$15 - 5 + 1 = 11$。
:::
:::

::: exercise 找出错误 {level=1}
这段代码本来要随机选一个名字，但有时会崩溃。为什么？改写它。

```python
names = ["Ana", "Ben", "Cy"]
pick = names[random.randint(0, 3)]
```

::: solution
`randint(0, 3)` 可能返回3，但含三个元素的列表的下标是0、1和2，所以 `names[3]` 会引发 `IndexError`，大约每四次有一次。应使用 `random.randint(0, 2)`，或者更好的办法是 `pick = random.choice(names)`。
:::
:::

::: exercise 向下取整与向上取整 {level=2}
一辆大巴能坐52名乘客。用 `math.ceil` 编写函数 `coaches_needed(people)`，返回需要多少辆大巴。52人、53人和200人各需要多少辆？

::: solution
```python
import math

def coaches_needed(people):
    return math.ceil(people / 52)

for p in [52, 53, 200]:
    print(p, coaches_needed(p))
```

输出：

```text
52 1
53 2
200 4
```

$200 / 52 \approx 3.85$，而你没法租0.85辆大巴，所以要**向上**取整为4。`math.floor` 会得到3，那样就会丢下44个人。
:::
:::

::: exercise 抛硬币 {level=2}
编写一个模拟，抛硬币1000次（用 `random.choice(["H", "T"])`，`H` 表示正面，`T` 表示反面），输出正面和反面各有多少次。使用 `random.seed(10)`，以便与答案比较。

::: solution
```python
import random

random.seed(10)
counts = {"H": 0, "T": 0}
for i in range(1000):
    side = random.choice(["H", "T"])
    counts[side] = counts[side] + 1
print(counts)
```

输出：

```text
{'H': 493, 'T': 507}
```

两者都接近500，公平的硬币正应如此；换一个种子，计数会稍有不同。字典一开始就有两个值为0的键，所以不需要用 `get`。
:::
:::

::: exercise 打乱的测验题 {level=2}
编写函数 `shuffled_copy(items)`，返回一个列表打乱后的**副本**，原列表的顺序保持不变。为什么不能直接写 `return random.shuffle(items)`？

::: solution
```python
import random

def shuffled_copy(items):
    copy = items.copy()
    random.shuffle(copy)
    return copy

random.seed(4)
questions = ["Q1", "Q2", "Q3", "Q4", "Q5"]
print(shuffled_copy(questions))
print(questions)
```

输出：

```text
['Q4', 'Q5', 'Q1', 'Q3', 'Q2']
['Q1', 'Q2', 'Q3', 'Q4', 'Q5']
```

`random.shuffle` 就地打乱列表并返回 `None`，所以 `return random.shuffle(items)` 会返回 `None`——而且它还会打乱调用者的列表，因为 `items` 是那个列表的别名。先复制，就保护了原来的列表。
:::
:::

::: exercise 两枚点数相同 {level=3}
模拟掷两枚骰子6000次，统计两枚骰子点数相同（“对子”）的次数。你预期的比例是多少？为什么？使用 `random.seed(3)`。

::: solution
```python
import random

random.seed(3)
doubles = 0
for i in range(6000):
    if random.randint(1, 6) == random.randint(1, 6):
        doubles = doubles + 1
print(doubles, round(doubles / 6000, 3))
```

输出：

```text
980 0.163
```

无论第一枚骰子掷出什么，第二枚与它相同的概率都是$\frac16$，所以我们预期大约有$6000 \times \frac16 = 1000$个对子，比例约为0.167。模拟得到的980很接近；换一个种子，计数会稍有不同，比1000略多或略少。注意，程序在一次比较中调用了两次 `randint`——这是两枚独立的骰子。
:::
:::

::: exercise 第一个6 {level=3}
平均要掷多少次骰子，才能掷出第一个6？编写函数 `rolls_until_six()`，不断掷骰子直到出现6，并返回掷了多少次；运行它10 000次，输出平均值。使用 `random.seed(5)`。

::: solution
```python
import random

def rolls_until_six():
    rolls = 0
    while True:
        rolls = rolls + 1
        if random.randint(1, 6) == 6:
            return rolls

random.seed(5)
total = 0
for game in range(10000):
    total = total + rolls_until_six()
print(total / 10000)
```

输出：

```text
6.0179
```

平均值非常接近6。这符合概率论中一个巧妙的事实：如果某件事每次尝试发生的概率是$\frac16$，那么平均要尝试6次它才会发生。`while True:` 会永远循环，但里面的 `return` 一旦掷出6就会结束函数——也就结束了循环。
:::
:::
