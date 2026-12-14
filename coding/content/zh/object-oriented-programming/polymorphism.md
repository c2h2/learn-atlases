某个绘图程序保存着一个图形列表，需要求出它们的总面积。如果不用类，每个图形可能是一个带有 `"kind"`（种类）键的字典，求面积的函数必须先问清楚拿到的是哪一种图形：

```python
import math

def area(shape):
    kind = shape["kind"]
    if kind == "circle":
        return math.pi * shape["r"] ** 2
    elif kind == "rectangle":
        return shape["w"] * shape["h"]
    elif kind == "triangle":
        return 0.5 * shape["base"] * shape["height"]
    else:
        raise ValueError("未知图形：" + kind)

shapes = [{"kind": "circle", "r": 1},
          {"kind": "rectangle", "w": 3, "h": 4},
          {"kind": "triangle", "base": 6, "height": 5}]
print(round(sum(area(s) for s in shapes), 2))
```

输出：

```text
30.14
```

这能行。但程序需要的不只是面积。它还需要周长、绘图、保存到文件、检查某个点是否在图形内部——而每一个这样的函数，都包含同样的 `if … elif … elif` 链。现在要增加六边形。你必须找出程序中的每一条链，给每条都加上一个分支；漏掉一条，程序就会出错，而且也许要到几个月之后，才在某个很少使用的菜单选项中出错。

对象提供了好得多的安排。不再由函数询问每个图形是什么种类，然后决定怎么做；程序只需*向图形索要*它的面积，而每种图形各以自己的方式回答。一行 `s.area()`，对圆、矩形、三角形以及尚未发明的六边形都能做出正确的事。这就是**多态**——英文名 polymorphism 源自希腊语，意思是“多种形态”——正因为有了它，上一章的继承和重写才值得拥有。在这一章里，你将看到类的层次结构中的多态、Python 中称为“鸭子类型”的更宽松的版本、把层次结构的承诺明确写出来的抽象基类，以及怎样把一串条件判断变成一组类。

## 一个调用，多种行为

::: definition 多态 {#def-polymorphism}
**多态**是指同一段代码能够处理不同类的对象，而每个对象以自己的方式响应同一个方法调用。运行哪个方法，是**在程序运行时**根据实际对象的类来选择的——这称为**动态分派**（或*后期绑定*）。
:::

::: example 知道自己面积的图形 {#ex-shapes}
改写绘图程序，使每种图形都成为 `Shape` 的子类，各有自己的 `area` 方法，并且 `Shape` 有一个对所有图形都适用的 `describe` 方法。求出总面积和最大的图形。
::: solution
```python
import math

class Shape:
    def area(self):
        raise NotImplementedError

    def describe(self):
        return f"{type(self).__name__}，面积为 {self.area():.2f}"

class Circle(Shape):
    def __init__(self, r):
        self.r = r

    def area(self):
        return math.pi * self.r ** 2

class Rectangle(Shape):
    def __init__(self, w, h):
        self.w = w
        self.h = h

    def area(self):
        return self.w * self.h

class Triangle(Shape):
    def __init__(self, base, height):
        self.base = base
        self.height = height

    def area(self):
        return 0.5 * self.base * self.height

shapes = [Circle(1), Rectangle(3, 4), Triangle(6, 5)]
for s in shapes:
    print(s.describe())
print(round(sum(s.area() for s in shapes), 2))
biggest = max(shapes, key=lambda s: s.area())
print("最大的是：", type(biggest).__name__)
```

输出：

```text
Circle，面积为 3.14
Rectangle，面积为 12.00
Triangle，面积为 15.00
30.14
最大的是： Triangle
```

`if` 链消失了。每个类带着自己的公式，公式就在它所使用的属性旁边。循环、`sum` 和 `max` 都写 `s.area()`，从不询问 `s` 是哪种图形。循环到达圆时，Python 从 `Circle` 开始查找 `area`，运行圆的公式；对矩形则从 `Rectangle` 开始查找（[[object-oriented-programming/inheritance#alg-lookup]]）。`describe` 只在 `Shape` 中写了一次，它调用 `self.area()`，所以对每种图形也都适用。现在，增加六边形只需写一个新类 `Hexagon(Shape)`，带上它自己的 `area`；已有的代码一行也不用改。
:::
:::

下图把动态分派表示为一个映射：对列表中的每个对象，程序调用 `s.area()` 时运行的是哪段代码。程序中的同一行，被送往三个不同的方法。

::: widget mapping
domain: shapes[0]; shapes[1]; shapes[2]
codomain: Circle.area; Rectangle.area; Triangle.area; Shape.area
map: shapes[0]>Circle.area; shapes[1]>Rectangle.area; shapes[2]>Triangle.area
editable: false
caption: 对列表中的每个对象调用 s.area()，以及动态分派所选择的方法——它在程序运行时由每个对象的类决定。Shape.area 只会引发 NotImplementedError，它永远不会被用到，因为每个子类都重写了它。如果增加第四个图形，即一个没有自己的 area 方法的 Hexagon，它的箭头会指向哪个方法？
:::

多态也说明了为什么[[object-oriented-programming/inheritance#thm-override]]中的重写规则如此重要。只写*一次*的代码，无论是在基类中，还是在使用基类的函数中，都会自动对每个子类采用正确的行为——包括别人多年以后编写的子类。

::: theorem 针对接口编写的代码对扩展开放 {#thm-open}
设 `f` 是一段只通过基类 `B` 的方法来使用对象的代码。如果增加 `B` 的一个新子类 `S`，并且 `S` 满足替换原则（[[object-oriented-programming/inheritance#thm-lsp]]），那么 `f` 不作任何修改就能对 `S` 的对象正确工作。
:::

::: proof
`f` 对对象进行的每个操作，都是对 `B` 的某个方法的调用。对于 `S` 的对象，动态分派会运行每个方法在 `S` 中的版本（它自己的，或者继承来的）。由替换原则，其中每个版本都接受 `B` 的版本所接受的一切，并遵守 `B` 的版本所作的承诺。`f` 只依赖这些承诺，因为它没有使用对象的其他任何东西，所以 `f` 的每一步都按 `f` 所期望的那样进行，因而 `f` 对 `S` 是正确的。在整个论证中，没有任何地方需要改写 `f`。
:::

这常被概括为**开闭原则**：设计良好的模块对扩展是*开放*的（可以增加新种类的对象），而对修改是*封闭*的（不需要改动已经能用的代码）。本章开头的 `if` 链则正好相反：每增加一个新种类，都不得不修改已有的代码。

## 鸭子类型

Python 把多态又向前推进了一步。它在调用方法之前，从不检查对象是否属于某个特定的类；它只在调用的那一刻检查对象是否*具有*这个方法。所以，这些类甚至不需要有共同的基类。

::: definition 鸭子类型 {#def-duck}
**鸭子类型**是多态的一种风格：无论对象属于什么类，只要它提供了代码所用到的方法，代码就能处理它。这个名称来自一句俗语：“如果它走起路来像鸭子，叫起来也像鸭子，那么它就是鸭子。”如果对象缺少代码所调用的某个方法，执行到那次调用时就会出现 `AttributeError`（或 `TypeError`）。
:::

::: example 三种会说话的东西 {#ex-duck}
编写函数 `chorus(things)`，它请每个东西 `speak`（说话）；用一只鸭子、一个机器人和一段录音来调用它，它们没有共同的基类（除了 `object`）。如果传入一个字符串，会发生什么？
::: solution
```python
class Duck:
    def speak(self):
        return "嘎嘎"

class Robot:
    def __init__(self, model):
        self.model = model

    def speak(self):
        return f"哔。我是{self.model}"

class Recording:
    def __init__(self, words):
        self.words = words

    def speak(self):
        return " ".join(self.words)

def chorus(things):
    for t in things:
        print("-", t.speak())

chorus([Duck(), Robot("RX-2"), Recording(["又见面了", "你好"])])
chorus(["一个字符串"])
```

输出：

```text
- 嘎嘎
- 哔。我是RX-2
- 又见面了 你好
Traceback (most recent call last):
  ...
AttributeError: 'str' object has no attribute 'speak'
```

`chorus` 不关心这些东西是什么，只关心每个东西都有 `speak` 方法。这三个类互不相关，函数却对它们全都适用。字符串没有 `speak`，而且要等循环到达它时，错误才会出现。这就是鸭子类型的代价：更严格的语言在程序运行之前就会拒绝的错误，在这里要到执行那一行时才会发现——这就是为什么测试（[[programming-techniques/testing-and-validation]]）在 Python 中如此重要。
:::
:::

从写第一个 Python 程序开始，你就一直在依靠鸭子类型。`len` 对字符串、列表、字典，以及[[object-oriented-programming/attributes-and-methods]]中的播放列表都适用，因为它只是对拿到的东西调用 `__len__`。`+` 能把数相加、把字符串连接、把列表连接，因为每个类都提供了自己的 `__add__`。就连 `print` 也采用鸭子类型：它的 `file` 实参可以是任何具有 `write` 方法的对象。

```python
class Recorder:
    """任何具有 write 方法的东西都可以代替文件。"""
    def __init__(self):
        self.pieces = []

    def write(self, text):
        self.pieces.append(text)

rec = Recorder()
print("你好", "世界", file=rec)
print(42, file=rec)
print(rec.pieces)
print(len("abc"), len([1, 2]), len({"x": 1}), 2 + 3, "2" + "3", [2] + [3])
```

输出：

```text
['你好', ' ', '世界', '\n', '42', '\n']
3 2 1 5 23 [2, 3]
```

`print` 早在我们的 `Recorder` 类之前就写好了，却能与它配合，对每段文字、每个分隔符和换行符调用 `write`。这个技巧在测试中确实有用：要检查一个函数输出了什么，就把一个记录器传给它，来代替屏幕。

同样的思想，使 Python 的查找和排序对任何能用 `<` 比较其对象的类型都适用。例如，二分查找除了要求能说出两个元素中哪个在前，对元素别无所求；它用在数、单词以及[[object-oriented-programming/attributes-and-methods#ex-fraction]]中的 `Fraction` 对象上，做法完全相同。请在下图中用单词试一试。

::: widget searcher
list: ant; bee; cat; cow; deer; duck; eel; fox; goat; hare; lynx; mole; newt; owl; pig; rat; seal; yak
target: newt
method: both
caption: 在按字母顺序排列的英语动物单词中进行顺序查找和二分查找。所用的算法与用于数的算法完全相同：二分查找只会问目标排在中间元素之前还是之后，所以对任何可以比较的元素都适用。把目标改成一个不在列表中的单词，例如 emu（鸸鹋）。
:::

::: quiz
函数 `total_length(items)` 返回 `sum(len(x) for x in items)`。它对哪些列表能正常工作？
- [x] `["ab", [1, 2, 3], {"k": 0}]`
- [x] 一个由播放列表对象组成的列表，它们的类定义了 `__len__`
- [ ] `[12, 345]`
- [ ] `[3.5]`
::: solution
`len` 调用 `__len__`，所以任何具有该方法的对象都适用：一个字符串（长度 $2$）、一个列表（$3$）和一个字典（$1$）合计得 $6$；我们自己的类的对象也适用。整数和浮点数没有 `__len__`，所以 `len(12)` 会引发 `TypeError: object of type 'int' has no len()`。鸭子类型不要求各元素属于同一个类，只要求它们有这个方法。
:::
:::

## 抽象基类

在[[#ex-shapes]]中，`Shape.area` 引发 `NotImplementedError`。这表明了意图——“每个子类都必须重写它”——但只有在调用这个方法时才起作用。忘了重写的子类不会被发现，直到也许很久以后，有人向它索要面积。Python 的标准模块 `abc` 让类可以声明这一意图，使它更早得到检查。

::: definition 抽象类与抽象方法 {#def-abstract}
**抽象方法**是在基类中声明、但没有可用实现的方法，每个具体的子类都必须重写它。**抽象类**是至少有一个抽象方法的类；它描述一个接口，自身不能实例化。重写了所有抽象方法的子类是**具体的**。在 Python 中，抽象类继承自 `ABC`，并用装饰器 `@abstractmethod` 标记它的抽象方法，两者都来自模块 `abc`。
:::

::: example 抽象的 `Shape` {#ex-abstract}
把 `Shape` 写成抽象类，它有抽象方法 `area` 和 `perimeter`，以及具体方法 `describe`。编写完整的 `Circle`，再编写一个忘了 `perimeter` 的 `Square`，然后试着创建 `Shape`、`Circle` 和 `Square` 各一个。
::: solution
```python
from abc import ABC, abstractmethod
import math

class Shape(ABC):
    @abstractmethod
    def area(self):
        """返回图形的面积。"""

    @abstractmethod
    def perimeter(self):
        """返回绕图形一周的长度。"""

    def describe(self):
        return f"{type(self).__name__}：面积 {self.area():.2f}，周长 {self.perimeter():.2f}"

class Circle(Shape):
    def __init__(self, r):
        self.r = r

    def area(self):
        return math.pi * self.r ** 2

    def perimeter(self):
        return 2 * math.pi * self.r

class Square(Shape):
    def __init__(self, side):
        self.side = side

    def area(self):
        return self.side ** 2
    # 忘了 perimeter！

print(Circle(2).describe())
for make in [lambda: Shape(), lambda: Square(3)]:
    try:
        make()
    except TypeError as e:
        print("TypeError:", e)
```

输出：

```text
Circle：面积 12.57，周长 12.57
TypeError: Can't instantiate abstract class Shape without an implementation for abstract methods 'area', 'perimeter'
TypeError: Can't instantiate abstract class Square without an implementation for abstract method 'perimeter'
```

（信息的措辞因 Python 版本而异，大意是：抽象类缺少某些抽象方法的实现，不能实例化。）抽象方法有文档字符串，但没有代码：文档字符串就足以构成合法的函数体，而且它说明了每个子类必须提供什么。`Shape()` 被拒绝——不存在一个不属于任何具体种类的图形。不完整的 `Square` 是**在创建对象时**被拒绝的，而不是等到最终调用那个缺少的方法时，所以第一次测试就会暴露错误。`describe` 是普通方法；抽象类既能要求子类提供行为，也能自己提供共享的行为。（半径为 $2$ 的圆，面积和周长都是 $4\pi$；这只是半径取 $2$ 时的巧合。）
:::
:::

抽象类就是 Python 版的、某些语言中所说的**接口**：一份有名字的方法清单，类承诺提供其中的方法。在类图中，抽象类和抽象方法用*斜体*书写，或者标上 `{abstract}`。Python 自己的标准库在 `collections.abc` 中定义了许多抽象基类——`Sequence`、`Mapping`、`Iterable` 等——它们分别描述了“表现得像列表”“表现得像字典”或“可以遍历”是什么意思。

什么时候应当使用抽象基类，而不是单纯的鸭子类型？如果你设计的是一族打算由你或别人来扩展的类，并且希望尽早发现缺少的方法，希望用代码把接口记录下来，就使用抽象基类：例如绘图程序中的图形、银行中的各种账户、游戏中的各种玩家。如果只是一个接受“任何具有 `write` 方法的东西”的函数，鸭子类型更轻便，而且完全够用。

::: warning 重写的方法必须保持相同的接口
只有每个类都**以相同的形式**响应调用，多态才能起作用。下面的 `Rectangle.area` 多了一个参数：

```python
import math

class Shape:
    def area(self):
        raise NotImplementedError

class Circle(Shape):
    def __init__(self, r):
        self.r = r

    def area(self):
        return math.pi * self.r ** 2

class Rectangle(Shape):
    def __init__(self, w, h):
        self.w = w
        self.h = h

    def area(self, units):
        return f"{self.w * self.h} {units}"

for s in [Circle(1), Rectangle(2, 3)]:
    print(s.area())
```

输出：

```text
3.141592653589793
Traceback (most recent call last):
  ...
TypeError: Rectangle.area() missing 1 required positional argument: 'units'
```

循环对每个图形都以同样的方式调用 `s.area()`，多态的代码必须如此。矩形的版本却要求一个基类从未提到的实参，而且别的版本返回数，它返回的却是字符串。这两点都违反了替换原则。重写的方法应当与它所重写的方法接受相同的参数（可以增加*可选的*参数），并返回同一种结果。
:::

## 用多态代替条件判断

不使用类而逐渐变大的程序，往往会在好几个地方出现同样的 `if … elif` 链，检验同一个“种类”字段。每一条这样的链都表明，有一族类正等着你去编写。

::: algorithm 用多态代替条件判断 {#alg-replace}
```text
1. 找出条件所检验的那个字段（"kind"、"type"、"role"）。
2. 创建一个基类（如果没有合理的默认行为，就用抽象类），
   并为该字段的每个值创建一个子类。
3. 对每个含有检验该字段的条件链的函数：
       a. 在基类中增加一个用途相同的方法；
       b. 把每个分支的代码移到对应子类的这个方法中；
       c. 用对这个方法的一次调用代替整条链。
4. 改写创建数据的代码，使它创建相应子类的对象，
   而不是把种类存放在字段中。
5. 每一步之后都运行测试：行为绝不能改变。
```
:::

::: example 学校的通知 {#ex-messages}
某学校用三种方式向家长发送消息：电子邮件（免费）、短信（4便士，这种廉价服务只能容纳前16个字符）和信件（85便士）。下面是使用条件判断的版本。请用多态改写它，然后在不修改 `send_all` 的情况下增加应用通知（免费）。

```python
def send_all(contacts, message):
    total = 0
    for kind, address in contacts:
        if kind == "email":
            print(f"发邮件给 {address}：{message}")
            total += 0
        elif kind == "text":
            print(f"发短信给 {address}：{message[:16]}")
            total += 4
        elif kind == "letter":
            print(f"寄信到 {address}")
            total += 85
    return total

contacts = [("email", "sam@home.example"), ("text", "07700 900123"), ("letter", "磨坊巷4号")]
print("费用：", send_all(contacts, "学校家长会定于本周四下午六点举行，请准时参加"), "便士")
```
::: solution
按照[[#alg-replace]]：字段是 `kind`；子类是 `Email`、`Text` 和 `Letter`；条件链中包含两种行为，即发送和计费，所以基类有两个方法。

```python
class Contact:
    def __init__(self, address):
        self.address = address

    def send(self, message):
        raise NotImplementedError

    def cost(self):
        return 0

class Email(Contact):
    def send(self, message):
        print(f"发邮件给 {self.address}：{message}")

class Text(Contact):
    def send(self, message):
        print(f"发短信给 {self.address}：{message[:16]}")

    def cost(self):
        return 4

class Letter(Contact):
    def send(self, message):
        print(f"寄信到 {self.address}")

    def cost(self):
        return 85

class AppMessage(Contact):          # 后来增加的：别的什么都不用改
    def send(self, message):
        print(f"发应用通知给 {self.address}：{message}")

def send_all(contacts, message):
    total = 0
    for c in contacts:
        c.send(message)
        total += c.cost()
    return total

contacts = [Email("sam@home.example"), Text("07700 900123"),
            Letter("磨坊巷4号"), AppMessage("用户5521")]
print("费用：", send_all(contacts, "学校家长会定于本周四下午六点举行，请准时参加"), "便士")
```

输出：

```text
发邮件给 sam@home.example：学校家长会定于本周四下午六点举行，请准时参加
发短信给 07700 900123：学校家长会定于本周四下午六点举行
寄信到 磨坊巷4号
发应用通知给 用户5521：学校家长会定于本周四下午六点举行，请准时参加
费用： 89 便士
```

前三行和总费用，与条件判断版本对前三个联系人的输出完全一致（$0 + 4 + 85 = 89$ 便士），这正是第5步所要求的。`send_all` 不再提到任何一种联系方式。`cost` 在基类中有合理的默认值 $0$，所以免费的渠道不必重写它；而 `send` 没有合理的默认行为。增加 `AppMessage` 只需要写一个类：这就是[[#thm-open]]的实际应用。在条件判断的版本中，则必须修改 `send_all`——以及程序中其他每一个对 `kind` 使用条件链的函数。
:::
:::

并不是每个 `if` 都应当变成类。对*值*的条件——“如果余额小于零”“如果得分超过100”——是普通的逻辑。真正要留意的信号，是对事物*种类*的条件，而且在好几个地方重复出现。

::: quiz
某游戏的 `move`、`attack` 和 `draw` 函数中都有 `if enemy.kind == "goblin": … elif enemy.kind == "dragon": …`。现在要增加一种新敌人：巨魔（troll）。如果采用多态设计，必须修改多少个已有的函数？
- [x] 一个也不用
- [ ] 一个
- [ ] 三个
- [ ] 每种敌人一个
::: solution
采用多态时，`move`、`attack` 和 `draw` 成为基类 `Enemy` 的方法，在 `Goblin` 和 `Dragon` 中重写，游戏则调用 `enemy.move()` 等。增加巨魔只需编写一个新类 `Troll(Enemy)`，带上它自己的版本；已有的代码都不改变。采用条件判断的设计时，三个函数都需要增加一个新分支。
:::
:::

::: history
*多态*一词由克里斯托弗·斯特雷奇（Christopher Strachey）引入程序设计领域。他在1967年的讲义《程序设计语言的基本概念》中，区分了**特设多态**与**参数多态**：前者指同一个名字（例如 `+`）对不同类型代表不同的操作，后者指同一段代码对许多类型的值统一地起作用。1985年，卢卡·卡尔代利（Luca Cardelli）和彼得·韦格纳（Peter Wegner）在综述《论对类型、数据抽象与多态的理解》中，加入了面向对象语言所依托的那一种，即**子类型多态**：为某个类型编写的代码，对它的所有子类型都适用。这三种 Python 都有：用特殊方法进行的运算符重载（特设多态）；`len` 和 `sorted` 这样对任何合适的值都适用的函数（接近参数多态）；类的层次结构中的重写（子类型多态）——而鸭子类型又放宽了最后一种，使得根本不需要共同的基类。
:::

## 接下来学什么

多态使由许多类组成的程序变得易于管理：每个类对自己的行为负责，而协调它们的代码只与它们的接口打交道。[[object-oriented-programming/composition]]把多态与“对象里面保存其他对象”结合起来：*有一件*武器的游戏角色，可以调用 `weapon.damage()`，而不必知道自己拿的是哪一件；换一件武器，行为也就变了。[[object-oriented-programming/designing-with-classes]]利用接口来决定类与类之间应当怎样依赖。再往后，抽象数据类型（[[data-structures]]）正是这种意义上的接口，而《设计模式》一书中的“策略”模式和“组合”模式，都是用多态构建的。

::: summary
- **多态**是指同一个调用，例如 `s.area()`，对不同类的对象都适用，而每个对象以自己的方式响应；**动态分派**在程序运行时根据对象的类选择方法。
- 针对基类接口编写的代码，对遵守替换原则的新子类不作修改就能工作：**对扩展开放，对修改封闭**。
- **鸭子类型**：Python 只要求对象具有所调用的方法，不要求它属于某个特定的类。`len`、`+`、`print(file=…)`、`sorted` 和查找都是这样工作的。缺少的方法只有在调用时才会发现。
- **抽象基类**（`ABC`、`@abstractmethod`）不能实例化；没有重写全部抽象方法的子类，在创建对象时会被拒绝。
- 重写的方法必须接受同样的实参，并返回同一种结果，否则多态的代码就会出错。
- 反复出现的 `if kind == …` 链是一个信号，提示你**用多态代替条件判断**：每个种类一个子类，每条链一个方法。
:::

## 习题

::: exercise 乐队 {level=1}
预测输出。

```python
class Instrument:
    def play(self):
        return "..."

    def perform(self, times):
        return " ".join([self.play()] * times)

class Drum(Instrument):
    def play(self):
        return "boom"

class Bell(Instrument):
    def play(self):
        return "ding"

    def perform(self, times):
        return super().perform(times).upper()

band = [Drum(), Bell(), Instrument()]
for b in band:
    print(b.perform(2))
```
::: solution
输出：

```text
boom boom
DING DING
... ...
```

鼓继承了 `perform`，它调用 `self.play()`，后者分派到 `Drum.play`。铃重写了 `perform`，先调用基类的版本（它会调用 `Bell.play`），再把结果变成大写。普通的乐器则两个方法都用基类的。
:::
:::

::: exercise 它会嘎嘎叫吗？ {level=1}
有函数 `def show_all(items): for x in items: print(x.describe())`。它能完整输出下面哪些列表？对其余的列表，它停在哪里？(a) 由三个不同类的对象组成的列表，每个对象都有 `describe` 方法；(b) `[Circle(1), "circle"]`，其中 `Circle` 有 `describe`；(c) 空列表；(d) 一个对象列表，这些对象的类有方法 `Describe`（大写的 D）。
::: solution
(a) 能完整输出：鸭子类型只需要有这个方法。(b) 它输出圆的描述，然后在第二个元素处停止，报告 `AttributeError: 'str' object has no attribute 'describe'`。(c) 它什么也不输出，正常结束——方法从未被调用，所以没有什么会出错。(d) 它在第一个元素处因 `AttributeError` 而停止，因为 Python 的名字区分大小写：`Describe` 是另一个方法。情形 (b) 和 (d) 中的错误，只有运行到那一行时才会发现。
:::
:::

::: exercise 哪些可以创建？ {level=1 check="2"}
`Animal` 是抽象基类，有抽象方法 `sound` 和 `move`。`Bird(Animal)` 定义了 `sound` 和 `move`；`Fish(Animal)` 只定义了 `move`；`Penguin(Bird)` 只定义了 `move`；`Shark(Fish)` 定义了 `sound`。`Animal()`、`Bird()`、`Fish()`、`Penguin()`、`Shark()` 中哪些会成功？（填写有多少个**失败**。）
::: solution
`Animal()` 失败：它是抽象的。`Bird()` 成功：两个方法都有定义。`Fish()` 失败：`sound` 仍然是抽象的。`Penguin()` 成功：它重写了 `move`，并继承了 `Bird` 的 `sound`。`Shark()` 成功：它从 `Fish` 得到 `move`，并自己定义了 `sound`。所以有**2**个失败。只要每个抽象方法都在类的继承链中的某处被重写，这个类就是具体的。
:::
:::

::: exercise 工资单 {level=2 check="8300"}
编写抽象类 `Employee`（员工），它有姓名、抽象方法 `monthly_pay()`（月工资）和具体方法 `payslip()`（工资条）。编写子类 `Salaried`（年薪除以 $12$）、`Hourly`（时薪 × 小时数，但当月超过 $160$ 小时的部分按时薪的 $1.5$ 倍支付）和 `Commission`（`Salaried` 的子类，再加上当月销售额的 $5\%$ 作为提成）。求下列员工的月工资总额：Ada，年薪30000英镑；Bo，时薪12英镑，工作170小时；Cy，提成制，年薪18000英镑，销售额20000英镑；Di，时薪15英镑，工作80小时。（填写以英镑为单位的总额。）
::: solution
```python
from abc import ABC, abstractmethod

class Employee(ABC):
    def __init__(self, name):
        self.name = name

    @abstractmethod
    def monthly_pay(self):
        """一个月的工资，以英镑为单位。"""

    def payslip(self):
        return f"{self.name}：£{self.monthly_pay():.2f}"

class Salaried(Employee):
    def __init__(self, name, salary):
        super().__init__(name)
        self.salary = salary

    def monthly_pay(self):
        return self.salary / 12

class Hourly(Employee):
    def __init__(self, name, rate, hours):
        super().__init__(name)
        self.rate = rate
        self.hours = hours

    def monthly_pay(self):
        normal = min(self.hours, 160)
        extra = max(0, self.hours - 160)
        return normal * self.rate + extra * self.rate * 1.5

class Commission(Salaried):
    def __init__(self, name, salary, sales):
        super().__init__(name, salary)
        self.sales = sales

    def monthly_pay(self):
        return super().monthly_pay() + 0.05 * self.sales

staff = [Salaried("Ada", 30000), Hourly("Bo", 12.0, 170),
         Commission("Cy", 18000, 20000), Hourly("Di", 15.0, 80)]
for e in staff:
    print(e.payslip())
print(f"合计：£{sum(e.monthly_pay() for e in staff):.2f}")
```

输出：

```text
Ada：£2500.00
Bo：£2100.00
Cy：£2500.00
Di：£1200.00
合计：£8300.00
```

Bo：$160 \times 12 + 10 \times 18 = 1920 + 180 = 2100$。Cy：$18000 / 12 + 0.05 \times 20000 = 1500 + 1000 = 2500$。`Commission.monthly_pay` 通过 `super()` 复用了年薪制的计算。循环和求总额的代码从不询问遇到的是哪种员工。
:::
:::

::: exercise 重构折扣 {level=2}
某商店的结账程序中有下面这个函数。用多态改写它，使得增加一种新顾客时不必修改 `price_for`，并检验对一篮40英镑的商品，你的版本对每种顾客给出的价格都与原来相同。

```python
def price_for(customer_kind, basket_total):
    if customer_kind == "standard":
        return basket_total
    elif customer_kind == "student":
        return basket_total * 0.9
    elif customer_kind == "member":
        return max(0, basket_total - 5)
```
::: solution
```python
class Customer:
    def price(self, total):
        return total

class Student(Customer):
    def price(self, total):
        return total * 0.9

class Member(Customer):
    def price(self, total):
        return max(0, total - 5)

def price_for(customer, basket_total):
    return customer.price(basket_total)

for c in [Customer(), Student(), Member()]:
    print(type(c).__name__, price_for(c, 40))
```

输出：

```text
Customer 40
Student 36.0
Member 35
```

原来的函数对三种顾客分别给出 $40$、$36.0$ 和 $35$，数值相同。`price_for` 现在只是一次调用，甚至可以去掉。优惠 $20\%$ 的 `Staff`（员工）顾客，只需一个新类，它的 `price` 方法返回 `total * 0.8`。这里的基类 `Customer` 不是抽象的，因为“普通顾客”是一种真实的顾客，有合理的默认行为。
:::
:::

::: exercise 没有列表的序列 {level=2}
编写类 `Squares`，它的对象代表平方数 $0, 1, 4, \ldots, (n-1)^2$，但并不存储它们：给它编写 `__len__` 和 `__getitem__(i)`，后者返回 $i^2$，并在下标超出 $0$ 到 $n - 1$ 时引发 `IndexError`。展示 `len`、下标访问、`for` 循环、`list`、`in`、`sum` 和 `max` 对它都适用。这些你一个也没有写，为什么它们都能用？
::: solution
```python
class Squares:
    """平方数 0, 1, 4, 9, ... 直到 (n-1) 的平方，但不存储它们。"""
    def __init__(self, n):
        self.n = n

    def __len__(self):
        return self.n

    def __getitem__(self, i):
        if not 0 <= i < self.n:
            raise IndexError("下标超出范围")
        return i * i

sq = Squares(6)
print(len(sq), sq[4])
print(" ".join(str(x) for x in sq))
print(list(sq), 16 in sq, 17 in sq, sum(sq), max(sq))
```

输出：

```text
6 16
0 1 4 9 16 25
[0, 1, 4, 9, 16, 25] True False 55 25
```

这是 Python 自身机制中的鸭子类型。如果对象没有用于循环的特殊方法，`for` 就退而用 $0, 1, 2, \ldots$ 调用 `__getitem__`，直到它引发 `IndexError`——所以，结束循环的正是 `__getitem__` 中的那项检查。`list`、`in`、`sum` 和 `max` 都以同样的方式遍历它们的实参，所以也都能用。这个对象表现得像由六个数组成的列表，却只存储了一个数 $6$。（现代的代码更常提供 `__iter__`，但思想是一样的。）
:::
:::

::: exercise 找出错误 {level=3}
在某个绘图程序中，所有图形都重写了 `area()`，但循环 `for s in shapes: print(s.area())` 遇到矩形时崩溃，报告 `TypeError: Rectangle.area() missing 1 required positional argument: 'units'`。`Rectangle` 的作者解释说，他希望输出面积时带上 `"cm²"` 之类的单位。说明这个类违反了哪条原则，并给出两种既能满足作者的要求、又不破坏多态的办法。
::: solution
`Rectangle.area(self, units)` 要求一个 `Shape.area(self)` 并不要求的实参，而且别的版本返回数，它却返回字符串。为 `Shape` 编写的代码——那个循环——无法正确地调用它，所以 `Rectangle` 违反了**里氏替换原则**（[[object-oriented-programming/inheritance#thm-lsp]]），也就破坏了多态。

改法1：让 `area()` 保持没有参数并返回数，把格式化放进基类中一个单独的方法，供所有图形使用：`def area_text(self, units): return f"{self.area()} {units}"`。改法2：如果确实需要参数，就让它在每个类中都是**可选的**，并有相同的默认值，例如 `def area(self, scale=1)`，这样原来的调用 `s.area()` 在任何地方都仍然有效。改法1更清爽：一个方法应当只做一件事，而计算面积和把面积格式化以便显示，是两件事。
:::
:::

::: exercise 表达式树 {level=3 check="39"}
算术表达式，例如 $7 \times (2 + 3) + 4$，可以存成一棵由对象组成的树：`Num(7)` 表示一个数，`Add(left, right)` 和 `Mul(left, right)` 表示运算，而它们的操作数本身也是表达式。给每个类编写两个方法：`evaluate()`（求值）和 `show()`（返回带有全部括号的表达式）。建立上面的表达式，输出它和它的值，然后对 `Mul(e, e)` 求值。解释多态与递归怎样一起工作。（填写 $7 \times (2 + 3) + 4$ 的值。）
::: solution
```python
class Num:
    def __init__(self, value):
        self.value = value

    def evaluate(self):
        return self.value

    def show(self):
        return str(self.value)

class Add:
    def __init__(self, left, right):
        self.left = left
        self.right = right

    def evaluate(self):
        return self.left.evaluate() + self.right.evaluate()

    def show(self):
        return f"({self.left.show()} + {self.right.show()})"

class Mul:
    def __init__(self, left, right):
        self.left = left
        self.right = right

    def evaluate(self):
        return self.left.evaluate() * self.right.evaluate()

    def show(self):
        return f"({self.left.show()} * {self.right.show()})"

e = Add(Mul(Num(7), Add(Num(2), Num(3))), Num(4))
print(e.show(), "=", e.evaluate())
f = Mul(e, e)
print(f.evaluate())
```

输出：

```text
((7 * (2 + 3)) + 4) = 39
1521
```

`Add.evaluate` 对它的两个操作数调用 `evaluate`，并不知道它们各是数、和还是积：动态分派为每个操作数选择正确的方法。调用沿着树递归地向下进行，直到到达 `Num` 对象，它们就是**递归出口**——直接给出答案。正确性的论证是对树的高度用归纳法（[[programming-techniques/recursion]]）：`Num` 能正确求值；如果 `Add` 或 `Mul` 的两个操作数都能正确求值，这个运算也能正确求值。$e = 7 \times 5 + 4 = 39$，$f = 39^2 = 1521$。增加减法只需一个新类 `Sub`；`Add`、`Mul` 和 `Num` 都不用改。编译器和计算器正是这样表示表达式的。
:::
:::
