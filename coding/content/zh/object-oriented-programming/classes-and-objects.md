你正在编写一个供两人或多人玩的问答游戏。每个玩家有名字、得分和若干条命，程序要能加分、扣命，并判断某人是否出局。用你已经学过的知识，很自然的设计是：每个玩家用一个字典表示，玩家身上可能发生的每件事用一个函数表示：

```python
players = [
    {"name": "Asha", "score": 0, "lives": 3},
    {"name": "Ben", "score": 0, "lives": 3},
]

def add_points(player, points):
    player["score"] = player["score"] + points

def lose_life(player):
    player["lives"] = player["lives"] - 1

add_points(players[0], 10)
lose_life(players[1])
players[1]["scroe"] = 50          # 打字打错了：却不报错！
for p in players:
    print(p)
```

输出：

```text
{'name': 'Asha', 'score': 10, 'lives': 3}
{'name': 'Ben', 'score': 0, 'lives': 2, 'scroe': 50}
```

这样能行，但看看是什么把它维系在一起的。数据（字典）和对数据的操作（函数）是互相分开的东西，只是靠习惯才彼此一致。没有任何地方规定一个玩家必须有哪些键；键名拼错了，就会悄悄地多出一个新键；而在一个几千行的程序里，修改玩家得分的代码可能出现在任何地方。随着游戏变大——加入道具、队伍、高分榜——这些松散的约定就会成为错误的主要来源。

**面向对象程序设计**（object-oriented programming，OOP）解决这个问题的办法，是把数据和操作捆绑成一个东西，即**对象**，并把同一种对象的描述集中写在一个地方，即它的**类**。这一章讲怎样在 Python 中定义类，怎样由类创建对象，以及创建对象时究竟发生了什么。学完之后，你就能改写上面的游戏，让每个玩家都成为一个 `Player` 对象，它知道自己的得分，也知道怎样改变得分。

## 对象：数据与行为合在一起

::: definition 对象 {#def-object}
**对象**是正在运行的程序中的一个值，它具有

- **状态**：它所保存的数据，存放在有名字的**属性**中（玩家的 `name`、`score` 和 `lives`）；
- **行为**：它能执行的操作，称为**方法**（`add_points`、`lose_life`）；
- **标识**：它是某一个特定的东西，与其他任何对象都不同，哪怕另一个对象保存着完全相同的数据。
:::

从写第一个 Python 程序开始，你就一直在使用对象，因为在 Python 中*每一个*值都是对象。字符串有 `upper` 和 `count` 等方法；列表有 `append` 和 `sort`。`numbers.append(4)` 中的点，意思是“请对象 `numbers` 执行它的 `append` 方法”。每个对象还属于某种**类型**，类型决定了它有哪些方法：

```python
word = "hello"
numbers = [3, 1, 2]
print(type(word), type(numbers), type(42))
print(word.upper(), word.count("l"))
numbers.sort()
numbers.append(4)
print(numbers)
print(isinstance(42, int), isinstance(word, list))
```

输出：

```text
<class 'str'> <class 'list'> <class 'int'>
HELLO 2
[1, 2, 3, 4]
True False
```

Python 把每个值的类型显示为一个**类**（class）：`str`、`list` 和 `int` 都是语言内置的类。字符串 `"hello"` 是 `str` 类的对象；列表 `[3, 1, 2]` 是 `list` 类的对象。请注意这里有两种方法。`word.upper()` 交回一个新值，而 `word` 保持不变；`numbers.sort()` 则改变列表对象本身，什么也不交回。在我们自己的类中，也会遇到同样的两种方法。

用对象来思考是很自然的，因为世界上到处都是既有特征又有能力的事物。银行账户有余额，也能接受存款。游戏里的角色有位置，也能移动。图书馆的书有书名和应还日期，也能借出和归还。面向对象程序设计所增添的，是一种把这样的事物作为*整体*描述给计算机的方法，而不是把它们写成零散的变量和函数。

## 定义类

::: definition 类与实例 {#def-class}
**类**是对一种对象的描述：这种对象每一个都有哪些属性，能执行哪些方法。由类创建的对象称为该类的**实例**，创建实例的过程称为**实例化**。一个类可以有任意多个实例。
:::

常见的比喻是蓝图和按蓝图建造的房子，或者饼干模具和饼干。蓝图规定每座房子都有一扇前门和三间卧室；每座房子则是一座独立的建筑，有自己的门，可以漆成自己的颜色。同样，类 `Player` 规定每个玩家都有名字、得分和命数，而每个 `Player` 对象都有自己的一份。

下面把问答游戏的玩家写成类：

```python
class Player:
    """问答游戏中的一个玩家。"""

    def __init__(self, name):
        self.name = name
        self.score = 0
        self.lives = 3

    def add_points(self, points):
        self.score = self.score + points

    def lose_life(self):
        self.lives = self.lives - 1

    def is_out(self):
        return self.lives == 0

asha = Player("Asha")
ben = Player("Ben")
asha.add_points(10)
ben.lose_life()
ben.lose_life()
print(asha.name, asha.score, asha.lives)
print(ben.name, ben.score, ben.lives, ben.is_out())
print(type(asha))
```

输出：

```text
Asha 10 3
Ben 0 1 False
<class '__main__.Player'>
```

我们来逐行读懂它。

- `class Player:` 开始类的定义。按照惯例，类名采用**单词首字母大写**的写法（`Player`、`BankAccount`），而变量和函数用 `lower_case_with_underscores`（小写加下划线）的写法。下面所有缩进的内容都属于这个类。紧接在下面的字符串是描述这个类的**文档字符串**，与函数的文档字符串一样。
- 类里面的每个 `def` 定义一个**方法**：属于这个类的函数。每个方法的第一个参数都叫 `self`，它就是这个方法正在处理的对象。
- `__init__`（两边各有两个下划线，英语中读作“dunder init”）是一个特殊方法，每当创建新对象时，Python 会自动调用它。它的任务是给新对象设置最初的属性。它常被称为**构造方法**，不过严格地说，它是对 Python 已经创建好的对象进行*初始化*。
- `self.name = name` *在对象上*创建一个名为 `name` 的属性，并把实参存进去。右边的 `name` 只是参数，是一个局部变量，`__init__` 结束时就消失了；`self.name` 则与对象同生共存。
- `asha = Player("Asha")` **像调用函数那样调用类**。它创建一个新的 `Player` 对象，对它运行 `__init__`，其中 `name` 等于 `"Asha"`，然后交回完成的对象，我们把它存入变量 `asha`。
- `asha.add_points(10)` 对对象 `asha` 调用方法 `add_points`。在方法内部，`self` *就是* `asha`，所以 `self.score` 就是 Asha 的得分。
- `print(type(asha))` 表明 `asha` 是我们的类 `Player` 的实例，这个类定义在主程序（`__main__`）中；这与 `"hello"` 是 `str` 的实例是一个道理。

创建对象总是遵循同样的几个步骤，值得准确地记住它们，因为面向对象程序中许多初学者的错误，都来自对这个过程的错误想象。

::: algorithm 创建对象 {#alg-create}
当 Python 计算 `ClassName(arg1, arg2, …)` 时：
```text
1. 创建一个属于类 ClassName 的、新的空对象。
2. 调用 ClassName.__init__(新对象, arg1, arg2, …)，
   因此在 __init__ 内部，self 就是这个新对象。
3. __init__ 创建各个属性：self.attr ← 值。
4. __init__ 结束后，整个表达式
   ClassName(arg1, arg2, …) 的值就是这个新对象。
```
:::

注意，你从来不用自己传递 `self`：Python 在第2步会提供它。这就是为什么 `__init__` 有两个参数，而 `Player("Asha")` 只有一个实参。还要注意，`__init__` 不用 `return` 返回任何东西；对象是第4步的结果，而不是返回值。

类不一定要有 `__init__` 方法，甚至可以一个方法也没有。最小的类是

```python
class Empty:
    pass

e = Empty()
print(e)
```

输出：

```text
<__main__.Empty object at 0x73cdbff1cad0>
```

那个十六进制数是对象恰好存放在内存中的位置，所以每次运行程序都会不同。只要一个类没有说明怎样输出它的对象，得到的就是这种没什么用的显示；在[[object-oriented-programming/attributes-and-methods]]中，我们会教自己的类把自己好好地输出出来。

::: example 矩形类 {#ex-rectangle}
编写类 `Rectangle`，它的对象有 `width`（宽）和 `height`（高），并有方法 `area`（面积）、`perimeter`（周长）、`scale(factor)`（把矩形放大）和 `is_square`（是否为正方形）。创建一个 $3 \times 4$ 的矩形和一个 $5 \times 5$ 的矩形，把每个方法都试一试。
::: solution
```python
class Rectangle:
    def __init__(self, width, height):
        self.width = width
        self.height = height

    def area(self):
        return self.width * self.height

    def perimeter(self):
        return 2 * (self.width + self.height)

    def scale(self, factor):
        self.width = self.width * factor
        self.height = self.height * factor

    def is_square(self):
        return self.width == self.height

r = Rectangle(3, 4)
s = Rectangle(5, 5)
print(r.area(), r.perimeter(), r.is_square())
r.scale(2)
print(r.width, r.height, r.area())
print(s.area(), s.is_square())
print(r.area() + s.area())
```

输出：

```text
12 14 False
6 8 48
25 True
73
```

这些方法分成两种，正是我们在字符串和列表中见过的两种。`area`、`perimeter` 和 `is_square` 是**查询**：它们用 `return` 返回由属性算出的答案，不改变任何东西。`scale` 是**命令**：它改变对象的属性，什么也不返回。执行 `r.scale(2)` 之后，矩形 `r` 是 $6 \times 8$，面积变成 $48$；正方形 `s` 完全不受影响，因为 `scale` 只改变调用它的那个对象。让每个方法明确地属于其中一种，类用起来就容易得多：查询可以想调用多少次就调用多少次，不必担心它会改变什么。
:::
:::

## 每个对象保存自己的数据

关于对象，最重要的一点是：属性属于*对象*，而不属于类。`asha.score` 和 `ben.score` 是两个独立的变量，只是碰巧同名，就像按同一张蓝图建造的两座房子各有自己的前门。方法运行时，`self` 告诉它该用*哪个*对象的属性。

::: theorem 方法调用把对象作为 self 传入 {#thm-self}
设 `obj` 是类 `C` 的对象，那么调用 `obj.method(a, b)` 与 `C.method(obj, a, b)` 的作用完全相同：点前面的对象成为第一个实参，即 `self`。因此，方法中的每个 `self.attr` 读取或修改的都是 `obj` 的属性，而不是其他任何对象的属性。
:::

::: proof
Python 计算 `obj.method` 时，发现 `method` 不是存放在对象自身上的属性，于是到对象的类 `C` 中去找，在那里找到函数 `method`，并产生一个**绑定方法**：也就是已经把 `obj` 附为第一个实参的函数。用 `(a, b)` 调用这个绑定方法，就是用 `(obj, a, b)` 调用那个函数。在函数内部，参数 `self` 是 `obj` 的一个名字，所以 `self.attr` 的意思就是 `obj.attr`。整个过程从未提到这个类的其他对象，所以它们不会受影响（除非 `obj` 自己保存着对其中某个对象的引用）。
:::

你可以直接验证这条规则：`Player.add_points(asha, 5)` 给 Asha 的得分加 $5$，与 `asha.add_points(5)` 完全一样。实际编程中没有人这样写，但看过一次就能明白，为什么每个方法都需要参数 `self`，又为什么你从来不用自己传递它。

::: example 跟踪表中的两个对象 {#ex-trace}
预测这个程序的输出。请使用跟踪表，为每个对象的属性各设一列。

```python
class Player:
    def __init__(self, name):
        self.name = name
        self.score = 0

    def add_points(self, points):
        self.score = self.score + points

p = Player("Asha")
q = Player("Ben")
p.add_points(4)
q.add_points(7)
p.add_points(q.score)
q = p
q.add_points(2)
print(p.score, q.score)
```
::: solution
这里有两个 `Player` 对象，分别称为 Asha 对象和 Ben 对象。我们跟踪它们的得分，以及每个*变量*引用哪个对象。

| 代码行 | `p` 引用 | `q` 引用 | Asha 的 `score` | Ben 的 `score` |
|---|---|---|---|---|
| `p = Player("Asha")` | Asha | | 0 | |
| `q = Player("Ben")` | Asha | Ben | 0 | 0 |
| `p.add_points(4)` | Asha | Ben | 4 | 0 |
| `q.add_points(7)` | Asha | Ben | 4 | 7 |
| `p.add_points(q.score)` | Asha | Ben | 11 | 7 |
| `q = p` | Asha | **Asha** | 11 | 7 |
| `q.add_points(2)` | Asha | Asha | 13 | 7 |

输出：

```text
13 13
```

`q = p` 这一行**不会**把 Asha 的得分复制给 Ben。它让变量 `q` 引用与 `p` 相同的对象。从此以后，`p` 和 `q` 是同一个对象的两个名字，所以 `q.add_points(2)` 改变的得分，也正是 `p.score` 读到的得分。Ben 对象仍然存在，得分为 $7$，但已经没有变量引用它，程序再也无法找到它；Python 最终会回收它占用的内存。
:::
:::

::: warning 忘了写 `self`
初写类时，大多数错误来自两个小疏忽。第一个是在 `__init__` 中把 `self.count = 0` 写成了 `count = 0`：

```python
class Counter:
    def __init__(self):
        count = 0

    def increase(self):
        self.count = self.count + 1

c = Counter()
c.increase()
```

输出：

```text
Traceback (most recent call last):
  ...
AttributeError: 'Counter' object has no attribute 'count'
```

没有 `self.`，`count` 就是 `__init__` 的一个普通局部变量，`__init__` 一结束它就消失了；对象根本没有得到这个属性。第二个疏忽是在参数表中漏掉 `self`，写成 `def increase():`。这时 `c.increase()` 会出错：`TypeError: Counter.increase() takes 0 positional arguments but 1 was given`（接受0个位置实参，却给了1个）——给的那“1个”就是 Python 自动作为 `self` 传入的对象。只要看到这两种信息之一，先检查各处的 `self`。
:::

::: quiz
类 `Lamp` 有 `__init__(self, colour)`。哪一行能正确地创建一盏新灯？
- [ ] `lamp = Lamp(self, "red")`
- [x] `lamp = Lamp("red")`
- [ ] `lamp = Lamp.__init__("red")`
- [ ] `lamp = Lamp`
::: solution
调用类时，只写 `self` *之后*的那些实参；Python 会创建对象，并自己把它作为 `self` 传入（[[#alg-create]]）。自己传递 `self` 会引发 `TypeError`（而且在方法之外根本没有变量 `self`）。直接调用 `__init__` 并不会创建对象。不带括号的 `lamp = Lamp` 只是让 `lamp` 成为这个*类*的另一个名字——根本没有创建对象。
:::
:::

## 名字与对象

上面的跟踪表揭示了一件让许多程序员初次遇到时感到困惑的事：变量并不*装着*对象，而是**引用**对象。像 `q = p` 这样的赋值，复制的是引用，而不是对象。列表也是如此（见[[python-2/lists-in-depth]]），而现在这一点更加重要，因为我们自己定义的类的对象，通常会被它们的方法改变。

::: definition 引用、别名与标识 {#def-reference}
变量保存的是对某个对象的**引用**：一种找到该对象的途径。引用同一个对象的两个变量互为**别名**；通过一个别名对对象所作的改变，通过另一个别名也能看到。Python 的运算符 `is` 检验**标识**：当且仅当 `a` 和 `b` 引用同一个对象时，`a is b` 为 `True`。
:::

::: example 别名、孪生对象与函数 {#ex-alias}
预测这个程序输出什么。哪些变量引用同一个对象？哪些函数改变了 Asha 的得分？
::: solution
```python
class Player:
    def __init__(self, name):
        self.name = name
        self.score = 0
        self.lives = 3

    def add_points(self, points):
        self.score = self.score + points

asha = Player("Asha")
asha.add_points(10)
Player.add_points(asha, 5)
print(asha.score)
leader = asha
leader.add_points(1)
twin = Player("Asha")
print(asha.score, leader.score, twin.score)
print(asha is leader, asha is twin, asha == twin)

def reward(p):
    p.add_points(100)

def replace(p):
    p = Player("Zed")
    p.add_points(1)

reward(asha)
replace(asha)
print(asha.name, asha.score)
```

输出：

```text
15
16 16 0
True False False
Asha 116
```

逐行来看：`Player.add_points(asha, 5)` 与 `asha.add_points(5)` 相同（[[#thm-self]]），所以得分是 $15$。`leader = asha` 产生一个别名，因此通过 `leader` 加一分，Asha 的得分就变成 $16$。`twin` 是*另一个*对象，只是名字碰巧相同；它有自己的得分 $0$。所以 `asha is leader` 为 `True`，而 `asha is twin` 为 `False`。

也许有点意外，`asha == twin` 也是 `False`，尽管两者都是名叫 Asha 的玩家。如果类没有另作说明，`==` 就退回到比较标识：只有当两个对象是同一个对象时，它们才“相等”。两个同名的不同玩家该不该算相等，是一个设计上的决定；在[[object-oriented-programming/attributes-and-methods]]中，你会看到类怎样自己作出这个决定。

最后两个调用展示了对象怎样传给函数。参数只是实参所引用对象的又一个别名。`reward(asha)` 通过别名 `p` 改变了对象，所以 Asha 得到 $100$ 分。`replace(asha)` 让 `p` 引用一个全新的、名叫 Zed 的玩家，改变的是*那个*对象；Asha 的对象原封不动，所以结果是 `Asha 116`。函数可以改变传给它的对象，但把参数重新绑定到另一个对象上，在函数外面没有任何影响。
:::
:::

下图把变量画在左边，对象画在右边。每个变量恰好引用一个对象，所以这些箭头构成从名字到对象的一个函数（映射）——当两个箭头指向同一个对象时，这两个名字就互为别名。

::: widget mapping
domain: asha; ben; leader; twin
codomain: 对象1 (Asha); 对象2 (Ben); 对象3 (Asha)
map: asha>对象1 (Asha); ben>对象2 (Ben); leader>对象1 (Asha); twin>对象3 (Asha)
caption: 执行 leader = asha 和 twin = Player("Asha") 之后，变量（左）引用 Player 对象（右）。这个映射不是单射：asha 和 leader 都指向对象1，所以它们互为别名，通过其中一个所作的改变，通过另一个也能看到。twin 引用的是另一个数据相同的独立对象。拖动从 leader 出发的箭头，看看换成一个新对象会有什么不同；怎样才能使这个映射成为单射？
:::

程序跟踪器不能运行类，但列表也是对象，行为完全相同。单步执行这个程序，观察哪些名字会一起变化。

::: widget tracer
code: team = ["Asha", "Ben"] | squad = team | backup = list(team) | squad.append("Cai") | print(team) | print(backup) | backup.append("Dev") | print(squad) | print(len(team), len(backup))
vars: team; squad; backup
caption: squad = team 产生一个别名：一个列表对象有两个名字，所以通过 squad 追加元素也会改变 team。list(team) 建立一个元素相同的新列表对象，所以 backup 从此各走各的路。单步执行之前，先预测最后一行的两个数。
:::

有时你确实想要一个对象的独立副本。标准模块 `copy` 提供了 `copy.copy(obj)`，它创建一个属性相同的新对象；还提供了 `copy.deepcopy(obj)`，它把属性所引用的每个对象也一并复制。不过大多数时候，更清爽的做法是用类重新创建一个对象：`Player(asha.name)`。

::: quiz
执行 `a = Rectangle(2, 3)`、`b = a`、`c = Rectangle(2, 3)` 和 `b.scale(10)` 之后，`c.area()` 是多少？
- [x] $6$
- [ ] $600$
- [ ] $60$
- [ ] 出错，因为 `c` 和 `a` 是同一个矩形
::: solution
`b` 是 `a` 的别名，所以通过 `b` 放大，会把那一个对象变成 $20 \times 30$ 的矩形；`a.area()` 和 `b.area()` 都是 $600$。`c` 是另一次调用类创建的，所以它是另一个对象，只是一开始的数值相同；它仍然是 $2 \times 3$，面积为 $6$。
:::
:::

## 纸上的类

在考试和设计文档中，类常常用伪代码来写，或者画成图，而不用某种具体的语言。本课程的伪代码沿用本图谱中其他算法的写法：关键字大写，用 `←` 表示赋值，属性列在类的开头。构造方法是一个名为 `New` 的过程。

```text
CLASS Player
    PRIVATE name : String
    PRIVATE score : Integer
    PRIVATE lives : Integer

    PUBLIC PROCEDURE New(givenName)
        name ← givenName
        score ← 0
        lives ← 3
    ENDPROCEDURE

    PUBLIC PROCEDURE AddPoints(points)
        score ← score + points
    ENDPROCEDURE

    PUBLIC FUNCTION IsOut()
        RETURN lives = 0
    ENDFUNCTION
ENDCLASS

asha ← NEW Player("Asha")
asha.AddPoints(10)
```

在伪代码的类中，属性不写 `self.`；方法里的 `score` 意思就是“这个对象的得分”，也就是 Python 中用 `self.score` 明确写出来的意思。`PRIVATE`（私有）和 `PUBLIC`（公有）说明类外面的代码能不能直接使用某个属性或方法；它们是[[object-oriented-programming/encapsulation]]的主题。

同一个类也可以画成**类图**：一个分成三格的方框，分别写类名、属性和方法。减号标记私有的成员，加号标记公有的成员。

```text
+----------------------------+
|           Player           |
+----------------------------+
| - name : str               |
| - score : int              |
| - lives : int              |
+----------------------------+
| + __init__(name : str)     |
| + add_points(points : int) |
| + lose_life()              |
| + is_out() : bool          |
+----------------------------+
```

这种记法来自统一建模语言（Unified Modeling Language，UML）。类图省去了方法的代码，只表明每个类*是什么*：当你决定一个较大程序中的各个类怎样配合时，需要的正是这些信息，你会在[[object-oriented-programming/designing-with-classes]]中这样做。

::: example 能互相转账的银行账户 {#ex-accounts}
编写类 `BankAccount`，它有户主、余额（除非另外给出金额，否则从 $0$ 开始）和一个历史记录列表。给它编写方法 `deposit`（存入）、`withdraw`（取出；如果钱不够就拒绝，并返回 `False`）和 `transfer_to(other, amount)`（转账）。Ana 开始时有 $50$，Raj 什么也没有。Ana 转给 Raj $30$；Raj 试图转回 $45$；Raj 存入 $20$；Raj 再试一次刚才的转账。
::: solution
```python
class BankAccount:
    def __init__(self, owner, balance=0):
        self.owner = owner
        self.balance = balance
        self.history = []

    def deposit(self, amount):
        self.balance = self.balance + amount
        self.history.append(("存入", amount))

    def withdraw(self, amount):
        if amount > self.balance:
            self.history.append(("拒绝", amount))
            return False
        self.balance = self.balance - amount
        self.history.append(("取出", amount))
        return True

    def transfer_to(self, other, amount):
        if self.withdraw(amount):
            other.deposit(amount)
            return True
        return False

ana = BankAccount("Ana", 50)
raj = BankAccount("Raj")
ana.transfer_to(raj, 30)
raj.transfer_to(ana, 45)
raj.deposit(20)
raj.transfer_to(ana, 45)
print(ana.balance, raj.balance)
print(raj.history)
```

输出：

```text
65 5
[('存入', 30), ('拒绝', 45), ('存入', 20), ('取出', 45)]
```

这里出现了三个新想法。`__init__` 的参数可以有默认值，所以 `BankAccount("Raj")` 从 $0$ 开始。一个方法可以通过 `self` 调用同一个对象的另一个方法：`transfer_to` 就用了 `self.withdraw`。一个方法还可以**同时处理两个对象**：在 `transfer_to` 中，`self` 是付款的账户，`other` 是收款的账户，而 `other.deposit(amount)` 是请另一个对象自己更新自己，而不是伸手进去直接改它的余额。每个账户保存自己的历史记录，所以 Raj 的列表记下了那次被拒绝的尝试；Ana 的列表则只会记录她自己取出的 $30$ 和存入的 $45$，于是她的余额是 $50 - 30 + 45 = 65$。
:::
:::

把它与本章开头的字典版本比较一下。关于账户的一切——它保存什么，以及它能以哪些方式改变——现在都写在同一个地方，也就是类中。如果某个错误使余额不对了，修改 `balance` 的方法总共只有三个，而且你知道它们在哪里。这一点比任何语法都更能说明类的用途。

有一点需要老实说明。Python 并不阻止类外面的代码写 `raj.balance = 1000000`，也不阻止它创建一个拼错的属性，例如 `raj.balanse`；对象像字典一样，可以接受新的属性。类给了你一个放置规则的明确地方，而[[object-oriented-programming/encapsulation]]会讲怎样让类外面的代码遵守这些规则。

::: history
面向对象程序设计起源于模拟。20世纪60年代初，奥斯陆挪威计算中心的达尔（Ole-Johan Dahl）和奈加特（Kristen Nygaard）设计了一种名为 Simula 的语言，用来模拟顾客排队、港口交通之类的系统；在这些系统中，许多相似的事物各有自己的状态，并独立地活动。他们在1967年的修订版 Simula 67 引入了**类**和**对象**这两个词，引入了由类创建、各自拥有一份变量的对象，还引入了子类。这些思想通过 Smalltalk、C++ 和 Java 传播到几乎所有广泛使用的语言，其中也包括 Python——从1991年第一次公开发布起，类就是 Python 语言的一部分。达尔和奈加特因这项工作获得了2001年的图灵奖，这是计算机领域的最高荣誉。
:::

## 接下来学什么

下一章[[object-oriented-programming/attributes-and-methods]]会更仔细地考察类里面可以放什么：由该类所有对象共享的属性、互相调用的方法，以及一些特殊方法，它们让你的对象可以用 `print` 输出、用 `==` 比较，甚至用 `+` 相加。之后，[[object-oriented-programming/encapsulation]]保护对象的数据，使它不会被改坏。类也是构建[[data-structures]]中各种数据结构的自然方式：栈、队列、链表的结点和树的结点，每一种都是一个小小的类（[[data-structures/stacks]]、[[data-structures/linked-lists]]）。

::: summary
- **对象**有状态（属性）、行为（方法）和标识。在 Python 中每个值都是对象，它的类型就是它的类。
- **类**描述一种对象；调用类，例如 `Player("Asha")`，会创建一个新的**实例**，对它运行 `__init__`，然后把它交回。
- `__init__` 用 `self.attr = value` 创建对象最初的属性；在那里只写 `attr = value`，得到的是一个会消失的局部变量。
- 每个方法的第一个参数都是 `self`，即调用该方法的对象：`obj.m(a)` 的意思是 `C.m(obj, a)`。每个对象保存自己的属性。
- 方法通常是**查询**（返回答案，不改变任何东西）或**命令**（改变对象）。
- 变量保存的是**引用**：`b = a` 产生别名，而不是副本；`is` 检验两个名字是否引用同一个对象。函数可以改变传给它的对象。
- 类在伪代码中用 `CLASS … ENDCLASS` 书写，在**类图**中画成分为三格的方框。
:::

## 习题

::: exercise 两盏灯 {level=1}
预测输出，然后运行程序检验。

```python
class Lamp:
    def __init__(self, colour):
        self.colour = colour
        self.on = False

    def switch(self):
        self.on = not self.on

a = Lamp("红")
b = Lamp("蓝")
a.switch()
b.switch()
a.switch()
b.colour = "绿"
print(a.colour, a.on)
print(b.colour, b.on)
```
::: solution
输出：

```text
红 False
绿 True
```

灯 `a` 的开关按了两次，先开后关，所以最后是 `False`。灯 `b` 的开关按了一次，所以是亮的，而它的颜色属性被直接改成了 `"绿"`。两盏灯的属性完全独立：对 `b` 所做的任何事都不影响 `a`。
:::
:::

::: exercise 术语 {level=1}
某程序有 `rex = Dog("Rex", 4)`，接着是 `rex.bark()`，其中类 `Dog` 有 `def __init__(self, name, age)` 和 `def bark(self)`。请指出：(a) 类；(b) 对象，以及引用它的变量；(c) 对象将拥有的属性（假设 `__init__` 把两个参数都存了下来）；(d) 一个方法；(e) `bark` 运行时 `self` 的值；(f) `__init__` 接收了几个实参。
::: solution
(a) `Dog`。(b) 对象是由 `Dog("Rex", 4)` 创建的新的 `Dog` 实例；变量 `rex` 引用它。(c) `name` 和 `age`，通常存为 `self.name` 和 `self.age`。(d) `bark`（还有 `__init__`，它是一个特殊方法）。(e) `rex` 所引用的对象。(f) 三个：作为 `self` 的新对象、`"Rex"` 和 `4`——你写了其中两个，`self` 由 Python 提供。
:::
:::

::: exercise 找出错误 {level=1}
这个程序因 `TypeError: Pet() takes no arguments`（`Pet()` 不接受实参）而停止。解释原因并改正它。

```python
class Pet:
    def _init_(self, name, kind):
        self.name = name
        self.kind = kind

    def describe(self):
        return self.name + "是一只" + self.kind

rex = Pet("Rex", "狗")
print(rex.describe())
```
::: solution
方法名拼成了 `_init_`，两边各只有**一个**下划线。只有当方法名恰好是 `__init__`、两边各有两个下划线时，Python 才会自动调用它；`_init_` 只是一个没有人调用的普通方法。所以这个类没有自己的初始化方法，而 Python 默认的初始化方法不接受实参——于是就有了那条信息。把它改名为 `__init__`，程序就会输出 `Rex是一只狗`。
:::
:::

::: exercise 你正在读的一本书 {level=2}
编写类 `Book`，它有属性 `title`（书名）、`author`（作者）、`pages`（页数）和 `pages_read`（已读页数，从 $0$ 开始），以及方法 `read(n)`（再读 $n$ 页，但绝不超过全书页数）、`is_finished()`（是否读完）和 `progress()`（已读的百分比，四舍五入为整数）。用一本240页的书来测试：读 $100$ 页，输出进度，然后再读 $200$ 页。
::: solution
```python
class Book:
    def __init__(self, title, author, pages):
        self.title = title
        self.author = author
        self.pages = pages
        self.pages_read = 0

    def read(self, n):
        self.pages_read = min(self.pages, self.pages_read + n)

    def is_finished(self):
        return self.pages_read == self.pages

    def progress(self):
        return round(100 * self.pages_read / self.pages)

b = Book("寂静轨道", "J. Okafor", 240)
b.read(100)
print(b.progress(), b.is_finished())
b.read(200)
print(b.pages_read, b.progress(), b.is_finished())
```

输出：

```text
42 False
240 100 True
```

$100/240$ 是 $41.7\%$，四舍五入得 $42$。第二次 `read` 本来会使页数达到 $300$，但 `min` 把它限制在 $240$。`pages_read` 在 `__init__` 中设置，却不是参数：对象可以有调用者从未提供的属性。
:::
:::

::: exercise 计数器 {level=2 check="3"}
预测输出的三个数。（填写 `x.n` 的值。）

```python
class Tally:
    def __init__(self):
        self.n = 0

    def click(self):
        self.n = self.n + 1

x = Tally()
y = Tally()
z = x
x.click()
y.click()
z.click()
y = z
y.click()
print(x.n, y.n, z.n)
```
::: solution
输出：`3 3 3`。这里有两个 `Tally` 对象；`x` 和 `z` 引用第一个。第一个对象通过 `x` 和 `z` 各按了一次（计数为 $2$）；第二个对象通过 `y` 按了一次。然后 `y = z` 让 `y` 也引用第一个对象，最后一次按动使它变成 $3$。现在三个变量都引用第一个对象，所以都输出 $3$。计数为 $1$ 的第二个对象再也找不到了。
:::
:::

::: exercise 温度计日志 {level=2}
编写类 `Thermometer`，创建时给出地点名称，并保存一个读数列表，有方法 `record(temp)`（记录）、`average()`（平均值）和 `highest()`（最高值）。为花园创建一个，读数为 $12.5, 15.0, 17.5, 14.0$；为棚屋创建一个，读数为 $9.0$ 和 $11.0$。输出花园的地点、平均值和最高值，以及棚屋的地点、平均值和读数个数。
::: solution
```python
class Thermometer:
    def __init__(self, place):
        self.place = place
        self.readings = []

    def record(self, temp):
        self.readings.append(temp)

    def average(self):
        return sum(self.readings) / len(self.readings)

    def highest(self):
        return max(self.readings)

garden = Thermometer("花园")
shed = Thermometer("棚屋")
for t in [12.5, 15.0, 17.5, 14.0]:
    garden.record(t)
shed.record(9.0)
shed.record(11.0)
print(garden.place, garden.average(), garden.highest())
print(shed.place, shed.average(), len(shed.readings))
```

输出：

```text
花园 14.75 17.5
棚屋 10.0 2
```

每个对象都得到**自己的**空列表，因为每创建一个新温度计，`__init__` 中的 `self.readings = []` 都会重新运行一次。（对没有读数的温度计调用 `average` 会除以零；考虑周到的版本会检查这种情况，[[object-oriented-programming/encapsulation]]会讨论这一点。）
:::
:::

::: exercise 改变还是替换？ {level=2 check="3"}
预测输出。（填写所输出的列表的长度。）

```python
class Box:
    def __init__(self, items):
        self.items = items

def add_one(box):
    box.items.append(1)

def new_box(box):
    box = Box([])
    box.items.append(2)

b = Box([0])
add_one(b)
new_box(b)
add_one(b)
print(b.items, len(b.items))
```
::: solution
输出：`[0, 1, 1] 3`。每次调用 `add_one`，都通过别名 `box` 改变了 `b` 所引用的对象。`new_box` 把它的参数重新绑定到一个全新的 `Box`，并把 $2$ 放进这个新盒子，函数结束时新盒子就被丢弃了；`b` 不受影响。
:::
:::

::: exercise 点与中点 {level=3 check="10"}
编写类 `Point`，它有属性 `x` 和 `y`，以及两个以**另一个点**为实参的方法：`distance_to(other)`，求直线距离；`midpoint(other)`，返回一个位于两点正中间的**新** `Point`。用 $A(1, 2)$ 和 $B(7, 10)$ 测试，并检验中点到两点的距离相等。（填写距离 $AB$。）
::: hint
距离是 $\sqrt{(x_1 - x_2)^2 + (y_1 - y_2)^2}$。方法可以创建并返回自己所在类的对象。
:::
::: solution
```python
import math

class Point:
    def __init__(self, x, y):
        self.x = x
        self.y = y

    def distance_to(self, other):
        return math.sqrt((self.x - other.x) ** 2 + (self.y - other.y) ** 2)

    def midpoint(self, other):
        return Point((self.x + other.x) / 2, (self.y + other.y) / 2)

a = Point(1, 2)
b = Point(7, 10)
m = a.midpoint(b)
print(a.distance_to(b))
print(m.x, m.y)
print(m.distance_to(a) == m.distance_to(b))
```

输出：

```text
10.0
4.0 6.0
True
```

$AB = \sqrt{6^2 + 8^2} = \sqrt{100} = 10$。在 `distance_to` 中，`self` 是 $A$，`other` 是 $B$；这个方法读取了两者的属性。`midpoint` 是一个查询，不改变任何一个点：它建立并返回第三个 `Point`，即 $(4, 6)$。对于点、分数、日期这样小巧的“值”类，返回新对象而不是改变已有对象，是常见的做法。
:::
:::

::: exercise 设计一个类 {level=3}
学校运动会要记录赛跑成绩。每场比赛有一个名称（例如“九年级100米”）、一个参赛者名单，比赛结束后还有以秒为单位的成绩。编写类 `Race`，它有方法 `add_runner(name)`（添加参赛者）、`record_time(name, seconds)`（记录成绩）、`winner()`（用时最少者的名字）和 `results()`（由 `(名字, 成绩)` 对组成的列表，最快的在前）。说明你选择了哪些属性，以及为什么 `winner` 必须能应付还没有成绩的参赛者。用四名参赛者测试，其中一名没有跑完。
::: solution
一种好的设计是：把参赛者存在列表中（以保留报名的顺序），把成绩存在从名字到秒数的字典中，这样没有成绩的参赛者只是没有对应的条目而已。

```python
class Race:
    def __init__(self, name):
        self.name = name
        self.runners = []
        self.times = {}

    def add_runner(self, runner):
        self.runners.append(runner)

    def record_time(self, runner, seconds):
        if runner in self.runners:
            self.times[runner] = seconds

    def results(self):
        return sorted(self.times.items(), key=lambda pair: pair[1])

    def winner(self):
        finished = self.results()
        if not finished:
            return None
        return finished[0][0]

race = Race("九年级100米")
for r in ["Ola", "Priya", "Sam", "Tom"]:
    race.add_runner(r)
race.record_time("Ola", 13.8)
race.record_time("Priya", 13.1)
race.record_time("Tom", 14.2)
print(race.winner())
print(race.results())
print(len(race.runners), len(race.times))
```

输出：

```text
Priya
[('Priya', 13.1), ('Ola', 13.8), ('Tom', 14.2)]
4 3
```

Sam 没有跑完，所以他没有成绩，也不出现在结果中，但他仍然是四名参赛者之一。`winner` 使用 `results`，而不是把排序重写一遍；如果还没有人跑完，它返回 `None`，而不是在空列表上崩溃。`record_time` 会忽略从未报名的名字；在[[object-oriented-programming/encapsulation]]中，你会看到怎样用异常报告这种错误，而不是悄悄地忽略它。其他设计也是可行的——例如单独设一个带有 `time` 属性的 `Runner` 类，[[object-oriented-programming/composition]]会在这个思路上展开。
:::
:::
