上一章我们写的类，它们的对象能够保存数据，也能改变数据。可是，如果你试着像使用 Python 自己的值那样使用这些对象，就会失望。假设我们有一个表示分数的类，它有分子 `n` 和分母 `d`。输出一个分数，得到的是 `<__main__.Fraction object at 0x7f3a…>`。问 `Fraction(1, 2) == Fraction(2, 4)` 是否成立，得到 `False`。尝试 `Fraction(1, 2) + Fraction(1, 3)`，程序会因 `TypeError` 而停止，给一个分数列表排序也是如此。Python 内置的数、字符串和列表都能做到这些事。为什么我们的不行？

它们也行——只要类告诉 Python *怎么做*。Python 中的每个 `print`、`==`、`+` 和 `<`，其实都是伪装起来的方法调用，而类可以为这些方法提供自己的版本。这一章仔细考察类里面的内容：属于每个对象的属性、由整个类共享的属性、方法以及它们怎样通过 `self` 互相配合，还有**特殊方法**，它们让你的对象像内置的值一样自然地输出、比较和计算。

## 实例属性与方法

::: definition 实例属性与方法 {#def-method}
**实例属性**是存放在某个对象上的变量，通过给 `self.name` 赋值来创建（通常在 `__init__` 中）。每个对象都有自己的一份。**方法**是在类里面定义的函数；它对某个对象调用，写成 `obj.method(…)`，并把这个对象接收为第一个参数 `self`。通过 `self`，方法可以读取和修改该对象的属性，也可以调用该对象的其他方法。
:::

好的类不只是一袋子属性：它的方法互相利用，使代码简短而正确。

::: example 一天中的时刻 {#ex-time}
编写类 `Time`，表示24小时制的一个时刻，它有几个方法，分别用来加上（或减去）若干分钟、比较两个时刻，以及把时刻显示为文字。23:50之后25分钟是几点？09:05之前10分钟是几点？
::: solution
```python
class Time:
    """24小时制的一个时刻。"""

    def __init__(self, hours, minutes):
        self.hours = hours
        self.minutes = minutes

    def total_minutes(self):
        return self.hours * 60 + self.minutes

    def add_minutes(self, extra):
        total = (self.total_minutes() + extra) % (24 * 60)
        self.hours = total // 60
        self.minutes = total % 60

    def is_before(self, other):
        return self.total_minutes() < other.total_minutes()

    def show(self):
        return f"{self.hours:02d}:{self.minutes:02d}"

start = Time(23, 50)
end = Time(23, 50)
end.add_minutes(25)
print(start.show(), "+ 25分钟 =", end.show())
print(end.is_before(start), end.total_minutes())
lesson = Time(9, 5)
lesson.add_minutes(-10)
print(lesson.show())
```

输出：

```text
23:50 + 25分钟 = 00:15
True 15
08:55
```

看看这些方法怎样分工合作。

- `total_minutes` 是一个小小的**辅助**查询：它把两个属性变成一个数，即从午夜算起的分钟数。另外三个方法都用到它，所以这个换算只写了一次。
- `add_minutes` 是命令。它调用 `self.total_minutes()`——一个方法调用*同一个对象*的另一个方法——加上额外的分钟数，再用 `% (24 * 60)` 绕回来，于是23:50加25分钟变成第二天的00:15。在这里，Python 的 `%` 得到的结果总在 $0$ 和 $1439$ 之间，即使额外的分钟数是负数也一样，所以从09:05往回退10分钟得到08:55。
- `is_before` 比较*两个* `Time` 对象：`self` 和 `other`。它对每一个都调用 `total_minutes`。
- `show` 返回 `"08:55"` 这样的字符串；格式 `02d` 会用零补足两位数字。
:::
:::

你可以在下面的跟踪器中单步执行 `add_minutes` 的计算。跟踪器不能运行类，所以两个属性以普通变量 `hours` 和 `minutes` 的形式出现，但每一行的计算都相同。

::: widget tracer
code: hours = 23 | minutes = 50 | extra = 25 | total = hours * 60 + minutes | print("minutes after midnight:", total) | total = (total + extra) % (24 * 60) | hours = total // 60 | minutes = total % 60 | print(hours, minutes)
vars: hours; minutes; extra; total
caption: add_minutes 内部对 23:50 + 25分钟 的计算。这个时刻变成午夜后1435分钟，加25得1460，% 1440 使它绕回到20——刚过午夜。什么也不要改，先预测一下：如果 extra = -1440，会怎么样？
:::

方法还使类**更容易修改**。如果有一天我们决定把 `Time` 存成一个分钟数，而不是小时和分钟，那么只有这些方法需要重写；所有使用 `add_minutes`、`is_before` 和 `show` 的程序都照常工作。这个思想正是[[object-oriented-programming/encapsulation]]的核心。

## 类属性

有时一个值不属于任何一个对象，而属于整个类：例如统计已创建了多少个对象的计数器，或者每个对象都要用到的常量。这样的值只在类上存放一份。

::: definition 类属性 {#def-class-attribute}
**类属性**是直接在类体中、在所有方法之外赋值的变量。它只有一份，存放在类上，由所有实例共享。读取时写 `ClassName.attr`（或者通过任何一个实例，写 `obj.attr`），修改时则应当通过类：`ClassName.attr = value`。
:::

::: example 编号的门票 {#ex-tickets}
学校话剧出售门票。每张票记录持票人和一个号码，号码必须按票的创建顺序依次为 $1, 2, 3, \ldots$。所有票的价格相同。这个程序输出什么？

```python
class Ticket:
    next_number = 1          # 类属性：由所有票共享
    PRICE = 4.50             # 用作常量的类属性

    def __init__(self, holder):
        self.holder = holder                 # 实例属性
        self.number = Ticket.next_number     # 实例属性
        Ticket.next_number = Ticket.next_number + 1

a = Ticket("Lea")
b = Ticket("Max")
c = Ticket("Noor")
print(a.number, b.number, c.number, Ticket.next_number)
print(a.PRICE, Ticket.PRICE)
b.PRICE = 3.00               # 只在 b 上创建了一个新的实例属性
print(a.PRICE, b.PRICE, Ticket.PRICE)
print(vars(a))
print(vars(b))
```
::: solution
输出：

```text
1 2 3 4
4.5 4.5
4.5 3.0 4.5
{'holder': 'Lea', 'number': 1}
{'holder': 'Max', 'number': 2, 'PRICE': 3.0}
```

`next_number` 存放在类上，所以每张新票看到的，都是上一张票留下的值：这些票得到 $1$、$2$ 和 $3$，计数器停在 $4$，为下一张票做好准备。相比之下，每张票的 `number` 是实例属性，在创建这张票时就固定了。

读取 `a.PRICE` 时，对象自身上没有 `PRICE`，于是 Python 到类中去找，找到 $4.50$。但是，**赋值** `b.PRICE = 3.00` 并不会改变类属性：通过对象赋值，总是*在该对象上*创建（或修改）一个属性。现在 `b` 有了自己的 `PRICE`，它只对 `b` 遮住了类中的值；`a` 和类仍然是 $4.50$。内置函数 `vars` 显示存放在对象上的属性，它证实了 `b` 多出了一个属性。这就是为什么应当通过类来修改类属性，写 `Ticket.next_number = …`，而绝不要通过 `self`。
:::
:::

这个例子说明了 Python 每次遇到 `obj.name` 时所用的规则。

::: theorem 属性查找 {#thm-lookup}
**读取** `obj.name` 时，Python 先在对象 `obj` 上存放的属性中查找；如果那里没有 `name`，就到 `obj` 的类中查找；如果那里也没有，就引发 `AttributeError`。**赋值** `obj.name = value` 时，Python 总是把 `name` 存放在对象自身上，绝不存放在类上。
:::

::: proof
这是 Python 的规定，但我们能看出它为什么合理。方法只在类中写一次，却必须能对每个对象调用；当对象没有那个名字的属性时到类中去找，正是 `obj.method` 能找到方法的原因（[[object-oriented-programming/classes-and-objects#thm-self]]）。类属性也是这样找到的。赋值则不能伸手到类里去，否则在一个玩家中设置 `self.score`，就会改变每个玩家的得分；存放在对象上，才能让每个对象的状态归它自己所有。因此，存放在对象上的属性总是优先于类中的同名属性，这就是在[[#ex-tickets]]中看到的“遮住”。
:::

::: warning 把列表用作类属性
类属性是共享的，所以*可变的*类属性也是共享的——而这通常是无意造成的：

```python
class Dog:
    tricks = []                  # 本意是每只狗一个列表

    def __init__(self, name):
        self.name = name

    def learn(self, trick):
        self.tricks.append(trick)

rex = Dog("Rex")
fido = Dog("Fido")
rex.learn("坐下")
fido.learn("打滚")
print(rex.tricks)
print(rex.tricks is fido.tricks)
```

输出：

```text
['坐下', '打滚']
True
```

`self.tricks.append(…)` 并没有给 `self.tricks` 赋值；它是*读取* `self.tricks`，根据[[#thm-lookup]]，找到的是类上那唯一的列表，然后改变了这个列表。于是 Rex 学会了 Fido 的把戏。改正的办法是在 `__init__` 中给每个对象一个自己的列表：`self.tricks = []`。类属性只用于常量和真正属于全类的计数器；凡是属于单个对象的东西，都放进 `__init__`。
:::

::: quiz
类 `Robot` 有类属性 `speed = 1`。程序运行 `r1 = Robot()`、`r2 = Robot()`、`r2.speed = 5`、`Robot.speed = 2`。现在 `r1.speed` 和 `r2.speed` 是多少？
- [ ] $1$ 和 $5$
- [x] $2$ 和 $5$
- [ ] $2$ 和 $2$
- [ ] $5$ 和 $5$
::: solution
`r2.speed = 5` 在 `r2` 上创建了一个实例属性，从此遮住了类属性。`Robot.speed = 2` 改变类属性，而 `r1` 没有自己的 `speed`，读取的仍是类属性。所以 `r1.speed` 是 $2$，`r2.speed` 是 $5$。
:::
:::

## 特殊方法

Python 计算 `len(x)` 时，并不知道你的对象有多长；它去问对象，办法是调用 `x.__len__()`。计算 `a + b` 时，它调用 `a.__add__(b)`。几乎每一种内置语法都是这样工作的，正因为如此，类才能接入这些语法。

::: definition 特殊方法 {#def-special}
**特殊方法**（也称**双下划线方法**或**魔法方法**）是名字以两个下划线开头、又以两个下划线结尾的方法，例如 `__init__`、`__str__` 或 `__eq__`。你很少直接调用它们；当对该类的对象使用相应的语法或内置函数时，Python 会替你调用。
:::

最常用的有这些：

| 你写的 | Python 调用的 | 它应当做什么 |
|---|---|---|
| `C(args)` | `__init__(self, args)` | 设置新对象的属性 |
| `str(x)`、`print(x)`、f 字符串 | `x.__str__()` | 返回给用户看的、易读的字符串 |
| `repr(x)`，以及输出列表时的各个元素 | `x.__repr__()` | 返回给程序员看的、无歧义的字符串 |
| `x == y`、`x != y` | `x.__eq__(y)` | 返回 `True` 或 `False` |
| `x < y`、`sorted`、`min`、`max` | `x.__lt__(y)` | 返回 `True` 或 `False` |
| `x + y`、`x - y`、`x * y` | `__add__`、`__sub__`、`__mul__` | 返回存有结果的**新**对象 |
| `len(x)` | `x.__len__()` | 返回 $\geq 0$ 的整数 |
| `item in x` | `x.__contains__(item)` | 返回 `True` 或 `False` |

如果类没有定义其中某个方法，而 Python 有默认做法，就采用默认做法：默认的 `__str__` 和 `__repr__` 给出 `<… object at 0x…>` 这样的文字，默认的 `__eq__` 比较**标识**，这就是为什么在[[object-oriented-programming/classes-and-objects]]中，两个内容完全相同但各自独立的玩家不相等。如果没有合理的默认做法，例如 `+`、`<` 和 `len`，使用这种语法就会引发 `TypeError`。

::: example 分数类 {#ex-fraction}
编写类 `Fraction`，它始终把分数保存为最简形式，并且分母为正；输出形如 `1/2`（整数则输出 `3` 这样的形式）；能用 `==` 和 `<` 比较；并支持 `+` 和 `*`。然后对一些分数做加法、乘法、比较和排序。
::: solution
```python
import math

class Fraction:
    """分数 n/d，始终以最简形式保存，且 d > 0。"""

    def __init__(self, n, d=1):
        if d == 0:
            raise ZeroDivisionError("分母为零")
        if d < 0:                       # 让负号留在分子上
            n, d = -n, -d
        g = math.gcd(n, d)
        self.n = n // g
        self.d = d // g

    def __str__(self):
        if self.d == 1:
            return str(self.n)
        return f"{self.n}/{self.d}"

    def __repr__(self):
        return f"Fraction({self.n}, {self.d})"

    def __eq__(self, other):
        return self.n == other.n and self.d == other.d

    def __lt__(self, other):
        return self.n * other.d < other.n * self.d

    def __add__(self, other):
        return Fraction(self.n * other.d + other.n * self.d, self.d * other.d)

    def __mul__(self, other):
        return Fraction(self.n * other.n, self.d * other.d)

half = Fraction(1, 2)
third = Fraction(2, 6)
print(half, third, half + third, half * third)
print(Fraction(3, 6) == half, Fraction(4, -8))
print(Fraction(1, 2) + Fraction(1, 2))
values = [Fraction(3, 4), half, Fraction(2, 3), third]
print(values)
print(sorted(values))
print(max(values), third < half)
print(f"{half}个比萨")
```

输出：

```text
1/2 1/3 5/6 1/6
True -1/2
1
[Fraction(3, 4), Fraction(1, 2), Fraction(2, 3), Fraction(1, 3)]
[Fraction(1, 3), Fraction(1, 2), Fraction(2, 3), Fraction(3, 4)]
3/4 True
1/2个比萨
```

关键的决定在 `__init__` 中：它除以最大公约数，并把负号移到分子上，从而保证**每一个** `Fraction` 对象都以同一种标准形式保存。`Fraction(2, 6)` 保存为 $1/3$，`Fraction(4, -8)` 保存为 $-1/2$。正因为如此，`__eq__` 只需比较分子和分母：两个分数相等，当且仅当它们的标准形式相同。

`__lt__` 使用交叉相乘：$\frac{a}{b} < \frac{c}{d}$ 当且仅当 $ad < cb$，这之所以成立，是因为两个分母都为正（这是采用标准形式的又一个理由）。`__add__` 使用 $\frac{a}{b} + \frac{c}{d} = \frac{ad + cb}{bd}$，并返回一个*新的* `Fraction`，由 `__init__` 约分，所以 $\frac{1}{2} + \frac{1}{2}$ 输出为 `1`。`+` 和 `*` 都不改变参与运算的分数，就像 `2 + 3` 不会改变 $2$ 一样。

`print` 使用 `__str__`，而输出*列表*时，每个元素用 `__repr__` 显示；按照惯例，它看起来就像能重新创建这个对象的代码。`sorted`、`max` 和 `<` 都通过 `__lt__` 工作；我们从未写过排序方法，内置的 `sorted` 却已经能给分数排序了。Python 标准库的 `fractions` 模块中有这个类的完整版本。
:::
:::

::: theorem 对象相等需要前后一致 {#thm-eq}
如果一个类定义了 `__eq__`，它的表现就应当像数的相等一样：每个对象等于它自己；由 $x = y$ 可得 $y = x$；由 $x = y$ 和 $y = z$ 可得 $x = z$。如果一个类把对象保存为**标准形式**，并比较所保存的属性，就自动具备这三条性质。
:::

::: proof
如果 `__eq__` 恰好在 `x` 保存的每个属性都等于 `y` 的对应属性时返回 `True`，那么它就从属性本身（数和字符串）的相等继承了这三条性质，而属性的相等是具备这些性质的。标准形式则使这种比较的*含义*正确：如果不约分，`Fraction(1, 2)` 和 `Fraction(2, 4)` 的属性就会不同，比较的结果是不相等，尽管它们是同一个数。有了标准形式，相等的数总有完全相同的属性。
:::

::: warning 与其他类型的值比较
上面的 `__eq__` 假定 `other` 是 `Fraction`。然而，Python 允许用 `==` 比较任意两个值，这时 `half == 0.5` 就会崩溃：

```python
import math

class Fraction:
    def __init__(self, n, d=1):
        g = math.gcd(n, d)
        self.n = n // g
        self.d = d // g

    def __eq__(self, other):
        return self.n == other.n and self.d == other.d

half = Fraction(1, 2)
print(half == Fraction(2, 4))
print(half == 0.5)
```

输出：

```text
True
Traceback (most recent call last):
  ...
AttributeError: 'float' object has no attribute 'n'
```

惯例是让 `__eq__` 以 `if not isinstance(other, Fraction): return NotImplemented` 开头。特殊值 `NotImplemented` 告诉 Python：“我不知道怎样与这个东西比较”；于是 Python 去试另一个对象的方法，如果它也无法判断，就退回到比较标识，得到的答案是 `False`，而不会崩溃。还有一个后果：定义了 `__eq__` 的类，其对象不能再放进集合，也不能用作字典的键，除非这个类还定义了 `__hash__`——为什么相等的对象必须有相等的哈希值，见[[data-structures/hash-tables]]。
:::

::: quiz
设有你的类的三个对象，Python 计算 `sorted([f, g, h])` 时调用哪个方法？
- [ ] `__eq__`
- [x] `__lt__`
- [ ] `__str__`
- [ ] `__sorted__`
::: solution
排序只需要知道，对于两个元素，一个是否排在另一个前面：`sorted` 用 `<` 比较元素，而 `<` 调用 `__lt__`。并没有 `__sorted__` 这个方法。`__eq__` 由 `==` 使用，`__str__` 只用于把对象变成文字。
:::
:::

## 把对象看作状态机

理解许多对象的最好办法，是问两个问题：*它可以处于哪些状态？* *每个方法怎样使它从一个状态转到另一个状态？* 以博物馆入口处的投币式旋转闸门为例。

::: example 旋转闸门对象 {#ex-turnstile}
旋转闸门要么锁定，要么开启。投入一枚硬币会使它开启；推开启的闸门，会放一个人进去，并重新锁定；推锁定的闸门，什么也不会发生。编写类 `Turnstile`，它还要统计硬币数和人数，并用下面的动作运行它：推、投币、推、推、投币、投币、推。
::: solution
```python
class Turnstile:
    def __init__(self):
        self.state = "锁定"
        self.coins = 0
        self.people = 0

    def coin(self):
        self.coins = self.coins + 1
        self.state = "开启"

    def push(self):
        if self.state == "开启":
            self.people = self.people + 1
            self.state = "锁定"

gate = Turnstile()
for action in ["推", "投币", "推", "推", "投币", "投币", "推"]:
    if action == "投币":
        gate.coin()
    else:
        gate.push()
    print(action, "->", gate.state)
print(gate.coins, "枚硬币，", gate.people, "人")
```

输出：

```text
推 -> 锁定
投币 -> 开启
推 -> 锁定
推 -> 锁定
投币 -> 开启
投币 -> 开启
推 -> 锁定
3 枚硬币， 2 人
```

属性 `state` 记录对象处于哪个状态，而每个方法都是一个**转移**：`coin` 总是转到 `开启`，`push` 转到 `锁定`，并且只有当闸门原来是开启的，才放人通过。一共投了三枚硬币，却只有两个人通过，因为连续投入的两枚硬币中，第二枚白费了。
:::
:::

下图把同一个对象画成有限状态机。按照与程序相同的顺序按按钮，检查你最后是否处于相同的状态；然后找一找那位付了两次钱却只通过一次的参观者。

::: widget fsm
states: 锁定; 开启
start: 锁定
transitions: 锁定,投币,开启; 锁定,推,锁定; 开启,推,锁定; 开启,投币,开启
caption: 把 Turnstile 类看作状态机：每个按钮是一次方法调用，每个箭头说明该方法怎样改变 state 属性。依次按：推、投币、推、推、投币、投币、推。连续两枚硬币暴露了这个设计的弱点——第二枚硬币被收下了，却没有多放一个人进去。你会怎样修改 coin 方法？
:::

像这样画出对象的各个状态，是设计和测试类的有力方法：每个箭头都应当对应一行代码，而每个没有箭头的“状态—方法”组合，都是方法必须处理的一种情况（在这里，处理方式就是什么也不做）。[[theory-of-computation]]专门研究这类机器，而[[object-oriented-programming/an-oop-project]]中的图书馆项目，用一个状态机来设计图书馆一本书的“一生”。

## 类方法与静态方法

还有两种方法偶尔会有用。它们都用**装饰器**标记，装饰器是紧贴在 `def` 上方、以 `@` 开头的一行。

- **类方法**用 `@classmethod` 标记，它的第一个参数接收的是类本身，而不是对象；按惯例这个参数叫 `cls`。它的主要用途是充当*另一种构造方法*：用别的方式创建对象，例如从文字 `"6/8"` 读出一个分数。
- **静态方法**用 `@staticmethod` 标记，它既不接收对象，也不接收类。它是一个普通函数，只因为与这个类有关才放在类里面，例如检查某段文字是不是有效的分数。

```python
import math

class Fraction:
    def __init__(self, n, d=1):
        g = math.gcd(n, d)
        self.n = n // g
        self.d = d // g

    def __eq__(self, other):
        if not isinstance(other, Fraction):
            return NotImplemented
        return self.n == other.n and self.d == other.d

    @classmethod
    def from_string(cls, text):
        top, bottom = text.split("/")
        return cls(int(top), int(bottom))

    @staticmethod
    def is_valid(text):
        parts = text.split("/")
        return len(parts) == 2 and all(p.strip().lstrip("-").isdigit() for p in parts)

half = Fraction(1, 2)
print(half == Fraction(2, 4), half == 0.5, half != "1/2")
print(Fraction.is_valid("3/4"), Fraction.is_valid("three/4"))
q = Fraction.from_string("6/8")
print(q.n, q.d)
```

输出：

```text
True False True
True False
3 4
```

加上前面警告中的 `NotImplemented` 检查之后，分数与浮点数或字符串比较，得到的是 `False`（用 `!=` 则得到 `True`），不再崩溃。`Fraction.from_string("6/8")` 是对类调用的，而不是对对象调用的，其中的 `cls(…)` 就是 `Fraction(…)`。你写的大多数方法都会是普通的实例方法；只有当一个方法确实不需要对象时，才使用这两种。

::: history
Smalltalk 由艾伦·凯（Alan Kay）、丹·英格尔斯（Dan Ingalls）、阿黛尔·戈德堡（Adele Goldberg）等人于20世纪70年代在施乐帕洛阿尔托研究中心开发，并以 Smalltalk-80 的名字向外界发布。在 Smalltalk 中，*一切*都是对象——数、类，甚至代码块——所有的计算都通过对象互相发送**消息**来完成。在 Smalltalk 中写 `3 + 4`，就是把带有实参 `4` 的消息 `+` 发送给对象 `3`，由 `3` 自己决定怎样回应。Python 的特殊方法是这一思想的后代：Python 中的 `3 + 4` 变成对对象 `3` 的 `__add__` 的调用。凯后来说，他认为面向对象程序设计中最重要的思想是消息传递，而不是类。
:::

## 接下来学什么

到目前为止，任何代码只要拿到了对象，就能读取和修改它的每一个属性。[[object-oriented-programming/encapsulation]]讲类怎样保护自己的数据，使 `Time` 永远不会被设成25:70，银行余额也永远不会被设成任何方法都不会产生的值。特殊方法在[[object-oriented-programming/polymorphism]]中还会出现，在那里你会发现，`len`、`+` 和 `sorted` 都是同一个重要思想的例子：代码对任何具备相应方法的对象都能工作。如果一种记录只有 `__init__`、`__repr__` 和 `__eq__` 这几个方法，Python 可以替你写出这三个：见[[data-structures/records-and-tuples]]中的数据类。

::: summary
- **实例属性**（`self.x = …`）属于一个对象；**方法**用 `self` 读取和修改这些属性，并互相调用。
- 一个供其他几个方法使用的小辅助方法，能使类保持简短，也使数据的存储方式容易修改。
- **类属性**在类体中赋值，由所有实例共享：把它用于常量和全类的计数器，并通过类名修改它。
- 读取 `obj.x` 时先看对象，再看类；赋值 `obj.x = …` 总是存放在对象上。可变的类属性由每个对象共享——这通常是个错误。
- **特殊方法**把类与 Python 的语法连接起来：`__str__` 和 `__repr__` 用于输出，`__eq__` 和 `__lt__` 用于比较和排序，`__add__` 及其同类用于算术运算，`__len__` 和 `__contains__` 用于 `len` 和 `in`。
- 以**标准形式**保存对象，使 `__eq__` 可以直接比较属性；遇到其他类型的对象则返回 `NotImplemented`。
- 对象的状态和它的方法构成一个**状态机**；`@classmethod` 提供另外的构造方法，`@staticmethod` 用来放辅助函数。
:::

## 习题

::: exercise 哪个方法？ {level=1}
设 `x`（和 `y`）是某个类的对象，对下面每一项，Python 调用哪个特殊方法：(a) `print(x)`；(b) `len(x)`；(c) `x == y`；(d) `x + y`；(e) `"cat" in x`；(f) `max([x, y])`；(g) 用 `print` 显示 `[x, y]`？
::: solution
(a) `__str__`（如果没有 `__str__`，就退而使用 `__repr__`）。(b) `__len__`。(c) `__eq__`。(d) `__add__`。(e) `__contains__`——注意它是对容器 `x` 调用的，`"cat"` 是它的实参。(f) `__lt__`（用来比较各个元素；Python 也可能使用 `__gt__`）。(g) 对列表中的每个元素调用 `__repr__`。
:::
:::

::: exercise 共享还是不共享？ {level=1 check="5"}
预测输出的四个数。（填写 `r2.speed`。）

```python
class Robot:
    count = 0
    speed = 1

    def __init__(self, name):
        self.name = name
        Robot.count = Robot.count + 1

r1 = Robot("R1")
r2 = Robot("R2")
r2.speed = 5
Robot.speed = 2
r3 = Robot("R3")
print(Robot.count, r1.speed, r2.speed, r3.speed)
```
::: solution
输出：`3 2 5 2`。一共创建了三个机器人，所以全类的 `count` 是 $3$。`r2.speed = 5` 给了 `r2` 一个自己的实例属性。把 `Robot.speed` 改为 $2$，会影响每个没有自己的 `speed` 的机器人：`r1` 和 `r3`（它是后来创建的，但这没有区别：两者都没有名为 `speed` 的实例属性）。
:::
:::

::: exercise 共享的购物篮 {level=1}
Ivy 和 Jon 各有一个购物篮，但这个程序输出 `Ivy ['苹果', '面包']`。解释这个错误并改正它。

```python
class Basket:
    items = []

    def __init__(self, owner):
        self.owner = owner

    def add(self, item):
        self.items.append(item)

a = Basket("Ivy")
b = Basket("Jon")
a.add("苹果")
b.add("面包")
print(a.owner, a.items)
```
::: solution
`items` 是**类属性**：一个由所有购物篮共享的列表。`self.items.append(item)` 找到的是那唯一的列表（[[#thm-lookup]]），并往里面添加，所以两个购物篮装的是同一个列表。把它移到 `__init__` 中，使每个购物篮都有自己的列表：

```python
    def __init__(self, owner):
        self.owner = owner
        self.items = []
```

现在程序输出 `Ivy ['苹果']`。
:::
:::

::: exercise 钱 {level=2}
金额最好以便士为单位存成整数（1英镑等于100便士），因为浮点数无法精确表示大多数小数金额。编写类 `Money`，它保存 `pence`（便士数），用 `__str__` 给出 `£3.05` 这样的文字（负的金额则形如 `-£0.45`），用 `__repr__` 给出 `Money(305)`，并有 `__add__`、`__eq__` 和 `__lt__`。把 $305$、$99$、$1250$ 和 $99$ 便士这几个价格加起来，给它们排序，并用 `==` 和 `is` 比较两个 $99$ 便士的价格。
::: solution
```python
class Money:
    def __init__(self, pence):
        self.pence = pence

    def __str__(self):
        sign = "-" if self.pence < 0 else ""
        p = abs(self.pence)
        return f"{sign}£{p // 100}.{p % 100:02d}"

    def __repr__(self):
        return f"Money({self.pence})"

    def __add__(self, other):
        return Money(self.pence + other.pence)

    def __eq__(self, other):
        if not isinstance(other, Money):
            return NotImplemented
        return self.pence == other.pence

    def __lt__(self, other):
        return self.pence < other.pence

prices = [Money(305), Money(99), Money(1250), Money(99)]
total = Money(0)
for p in prices:
    total = total + p
print(total)
print(sorted(prices))
print(prices[1] == prices[3], prices[1] is prices[3])
print(Money(-45))
```

输出：

```text
£17.53
[Money(99), Money(99), Money(305), Money(1250)]
True False
-£0.45
```

两个 $99$ 便士的价格**相等**（值相同），但不是**同一个**（它们是两个独立的对象）。负号要单独处理，因为在 Python 中 `-45 // 100` 等于 $-1$，直接用它输出会得到毫无意义的结果。
:::
:::

::: exercise 知道自己长度的播放列表 {level=2}
编写类 `Playlist`，它有一个名称和一个由 `(歌名, 秒数)` 组成的歌曲列表，有方法 `add(title, seconds)`、`__len__`（歌曲的数目）、`__contains__`（使 `"轨道" in mix` 能检查歌名）、`total_time()`，以及给出 `复习歌单：3首歌，11:43` 这种文字的 `__str__`。用时长为 $214$、$187$ 和 $302$ 秒的歌曲测试它。
::: solution
```python
class Playlist:
    def __init__(self, name):
        self.name = name
        self.songs = []          # (歌名, 秒数) 对

    def add(self, title, seconds):
        self.songs.append((title, seconds))

    def __len__(self):
        return len(self.songs)

    def __contains__(self, title):
        for t, s in self.songs:
            if t == title:
                return True
        return False

    def total_time(self):
        return sum(s for t, s in self.songs)

    def __str__(self):
        mins, secs = divmod(self.total_time(), 60)
        return f"{self.name}：{len(self)}首歌，{mins}:{secs:02d}"

mix = Playlist("复习歌单")
mix.add("静静的雨", 214)
mix.add("轨道", 187)
mix.add("漫漫长路", 302)
print(len(mix), "轨道" in mix, "风暴" in mix)
print(mix)
```

输出：

```text
3 True False
复习歌单：3首歌，11:43
```

总时长是 $703$ 秒，`divmod` 把它分成 $11$ 分 $43$ 秒。注意 `__str__` 使用了 `len(self)`，它调用的是这个类自己的 `__len__`。
:::
:::

::: exercise 分数运算 {level=2 check="7/8"}
使用[[#ex-fraction]]中的 `Fraction` 类，预测输出。（填写 `total` 的值，用分数或小数均可。）

```python
total = Fraction(0)
term = Fraction(1, 2)
for i in range(3):
    total = total + term
    term = term * Fraction(1, 2)
print(total, term)
print(Fraction(2, 3) * Fraction(9, 4), Fraction(5, 7) < Fraction(7, 10))
```
::: solution
输出：

```text
7/8 1/16
3/2 False
```

循环累加 $\frac12 + \frac14 + \frac18 = \frac78$，每次把 `term` 减半，所以 `term` 最后是 $\frac1{16}$。$\frac23 \times \frac94 = \frac{18}{12}$，以最简形式保存为 $\frac32$。至于比较，`__lt__` 检验 $5 \times 10 < 7 \times 7$，即 $50 < 49$，这不成立：$\frac57 \approx 0.714$ 比 $\frac7{10}$ 大。
:::
:::

::: exercise 向量 {level=3}
编写表示二维向量的类 `Vector`，它有 `__repr__`、`__add__`、`__sub__`、`__mul__`（乘以一个数，即 `v * 3`）、`__abs__`（长度，由内置函数 `abs` 使用）和 `__eq__`。用 $u = (3, 4)$ 和 $v = (1, -2)$ 测试。为什么 `u * 2` 可以，而 `2 * u` 会引发 `TypeError`？
::: solution
```python
import math

class Vector:
    def __init__(self, x, y):
        self.x = x
        self.y = y

    def __repr__(self):
        return f"Vector({self.x}, {self.y})"

    def __add__(self, other):
        return Vector(self.x + other.x, self.y + other.y)

    def __sub__(self, other):
        return Vector(self.x - other.x, self.y - other.y)

    def __mul__(self, k):
        return Vector(k * self.x, k * self.y)

    def __abs__(self):
        return math.hypot(self.x, self.y)

    def __eq__(self, other):
        if not isinstance(other, Vector):
            return NotImplemented
        return self.x == other.x and self.y == other.y

u = Vector(3, 4)
v = Vector(1, -2)
print(u + v, u - v, u * 2)
print(abs(u), abs(u - v))
print(u + v == Vector(4, 2), u * 2 == u + u)
```

输出：

```text
Vector(4, 2) Vector(2, 6) Vector(6, 8)
5.0 6.324555320336759
True True
```

$|u| = \sqrt{3^2 + 4^2} = 5$，$|u - v| = \sqrt{2^2 + 6^2} = \sqrt{40}$。`u * 2` 调用 `u.__mul__(2)`。但是 `2 * u` 先调用 `(2).__mul__(u)`——即**左**操作数（那个整数）的方法——而 `int` 对向量一无所知，所以返回 `NotImplemented`。接着 Python 在右操作数上寻找“反射”方法 `u.__rmul__(2)`；我们的类没有这个方法，所以结果是 `TypeError`。在类中加上 `__rmul__ = __mul__`（或者方法 `def __rmul__(self, k): return self * k`），`2 * u` 也就能用了。
:::
:::

::: exercise 交通信号灯 {level=3}
英国的交通信号灯按红灯、红黄同亮、绿灯、黄灯的顺序循环，然后回到红灯。编写类 `TrafficLight`，它有一个列出四个阶段的类属性 `ORDER`，一个记录当前位置的实例属性和一个统计变化次数的实例属性，有方法 `colour()` 和 `next()`，以及 `__str__`。创建两盏灯；让一盏变化 $10$ 次，另一盏变化 $3$ 次。它们各显示什么颜色？为什么 `ORDER` 必须是类属性，而位置必须是实例属性？
::: solution
```python
class TrafficLight:
    ORDER = ["红灯", "红黄同亮", "绿灯", "黄灯"]

    def __init__(self):
        self.position = 0
        self.changes = 0

    def colour(self):
        return TrafficLight.ORDER[self.position]

    def next(self):
        self.position = (self.position + 1) % len(TrafficLight.ORDER)
        self.changes = self.changes + 1

    def __str__(self):
        return f"变化{self.changes}次后，信号灯显示：{self.colour()}"

a = TrafficLight()
b = TrafficLight()
for i in range(10):
    a.next()
for i in range(3):
    b.next()
print(a)
print(b)
```

输出：

```text
变化10次后，信号灯显示：绿灯
变化3次后，信号灯显示：黄灯
```

变化 $10$ 次后，位置是 $10 \bmod 4 = 2$，即绿灯；变化 $3$ 次后，位置是 $3$，即黄灯。各阶段的顺序对每盏灯都相同，而且永不改变，所以只在类上存放一份。位置则因灯而异——十字路口的两盏灯必须显示不同的颜色——所以它是在 `__init__` 中设置的实例属性。这个类也是一个状态机，有四个状态，从每个状态出发各有一个转移。
:::
:::
