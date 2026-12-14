下面是一个银行账户类，它的 `withdraw` 方法很谨慎，不允许余额降到零以下：

```python
class Account:
    def __init__(self, owner, balance):
        self.owner = owner
        self.balance = balance

    def withdraw(self, amount):
        if amount <= self.balance:
            self.balance = self.balance - amount

acc = Account("Kofi", 100)
acc.withdraw(250)            # 被拒绝，理应如此
acc.balance = acc.balance - 250   # ……但没有什么能阻止这一行
print(acc.balance)
```

输出：

```text
-150
```

这个方法尽到了职责，但它所执行的规则有多牢固，取决于整个程序中最薄弱的那一行代码。任何拿到这个对象的代码，都可以直接修改 `balance`，改成什么都行。同样的事也会发生在被人设成25:70的 `Time`、分母被改成 $0$ 的 `Fraction`，或者生命值被设成 $-12$ 的游戏角色身上。这些对象现在所处的状态，是它们自己的任何方法都绝不会产生的；而错误要过很久才在别的地方暴露出来，表现为一个错误的答案或一次崩溃，很难追查到源头。

**封装**就是解决办法。对象的数据保存在它的*内部*，外面的代码只能通过类选择提供的方法接触这些数据。这些方法检查每一次改变，所以对象的数据在它的整个生命期内始终有效。这一章讲 Python 怎样支持封装——约定的私有属性、对错误输入引发异常的方法，以及特性（property）——还要讲为什么精心选择的接口也能使程序容易修改得多。

## 不变量与接口

每个有用的类都有一些规则，它的数据必须始终遵守。银行余额绝不为负。时刻的小时数从 $0$ 到 $23$，分钟数从 $0$ 到 $59$。分数的分母为正，并且与分子没有大于1的公因数。这样的规则有一个名称。

::: definition 类不变量 {#def-invariant}
**类不变量**是关于对象属性的一个条件：对该类的每个对象，从它被创建的那一刻起，只要没有它的方法正执行到一半，这个条件就必须成立。
:::

“没有方法正执行到一半”这句话很重要：当 `withdraw` 正在更新几个属性时，不变量可以暂时被破坏，只要方法结束时它重新成立就行。类外面的代码只会在两次方法调用*之间*看到对象，所以它看到的总是不变量成立的样子。

为了作出这种保证，类必须控制每一次改变。办法是公布一个接口，而把其他一切都藏起来。

::: definition 接口、封装与信息隐藏 {#def-encapsulation}
类的**接口**（或**公有接口**）是打算供类外面的代码使用的那些方法和属性，连同它们各自承诺要做的事。其余部分——存放数据的属性和各种辅助方法——是**实现**。**封装**是指把数据与处理数据的方法捆绑在一起，并且只允许通过接口访问数据。**信息隐藏**是它背后的设计原则：类外面的代码只应依赖类的接口，绝不应依赖它的实现方式。
:::

日常生活中可以拿汽车作比较。它的接口是方向盘、踏板和仪表盘；它的实现是发动机、变速箱和电子设备。只使用接口的司机能开任何一辆汽车，而制造商把汽油发动机换成电动机，司机也不必重新学习什么。一边开车一边伸手到发动机里去的司机，也许能开得更快，但很可能会弄坏什么东西。

## Python 中的私有属性

许多语言，例如 Java 和 C++，有关键字 `private`：声明为私有的属性在类外面根本不能使用，任何这样的尝试都会被编译器拒绝。Python 没有这样的关键字，它有的是一种每个 Python 程序员都遵守的约定。

::: definition 约定的私有 {#def-private}
在 Python 中，名字以**一个下划线**开头的属性或方法，例如 `_balance`，是**约定为私有**的：它是实现的一部分，类外面的代码不应使用它。Python 并不阻止访问；下划线是写给其他程序员（以及编辑器和检查工具）看的信息。开头没有下划线的名字属于公有接口。
:::

有人用一句话来概括它：“我们都是自觉自愿的成年人。”Python 相信程序员会尊重下划线，作为回报，也允许他们在确有必要时有意打破规则，例如在测试或调试的时候。在实践中，这个约定效果很好，因为违反它是看得见的：在别人的代码中出现 `acc._balance = 5` 这样的一行，在代码审查时就是明显的警示信号。

::: example 更安全的银行账户 {#ex-account}
改写 `Account`，把余额存放在私有属性 `_balance` 中，检查开户余额，并让 `deposit` 和 `withdraw` 用引发 `ValueError` 的方式拒绝无效的金额。展示程序试图取出 $-5$ 或超过余额的金额，或者以 $-20$ 开户时，会发生什么。
::: solution
```python
class Account:
    """余额永不为负的银行账户。"""

    def __init__(self, owner, balance=0):
        if balance < 0:
            raise ValueError("开户余额不能为负")
        self.owner = owner
        self._balance = balance

    def balance(self):
        return self._balance

    def deposit(self, amount):
        if amount <= 0:
            raise ValueError("存款金额必须为正")
        self._balance = self._balance + amount

    def withdraw(self, amount):
        if amount <= 0:
            raise ValueError("取款金额必须为正")
        if amount > self._balance:
            raise ValueError(f"余额不足：余额为{self._balance}")
        self._balance = self._balance - amount

acc = Account("Kofi", 100)
acc.deposit(40)
acc.withdraw(30)
print(acc.balance())
for bad in [-5, 500]:
    try:
        acc.withdraw(bad)
    except ValueError as e:
        print("已拒绝：", e)
print(acc.balance())
try:
    Account("Lin", -20)
except ValueError as e:
    print("已拒绝：", e)
```

输出：

```text
110
已拒绝： 取款金额必须为正
已拒绝： 余额不足：余额为110
110
已拒绝： 开户余额不能为负
```

不变量是“余额永不为负”。构造方法通过拒绝负的开户余额来建立它。`deposit` 保持它，因为给一个非负数加上正的金额，得到的还是非负数。`withdraw` 通过拒绝任何超过余额的金额来保持它。余额可以通过调用方法 `balance()` 来*读取*，但没有任何公有方法能把它设成任意的值。

请注意，这里选择的是**引发异常**，而不是像第一个版本那样悄悄忽略错误的请求。无声的拒绝会让调用者以为取款已经成功。异常则使程序恰好停在出错的地方，并给出解释错误的信息，除非调用者有意用 `try` 和 `except` 捕获它（[[programming-techniques/error-handling]]）。还要注意，取出 $-5$ 也被拒绝了：如果没有这项检查，取出负的金额反而会*增加*钱，这是一个经典的漏洞。
:::
:::

Python 确实还有一种额外的机制。以**两个**下划线开头（结尾至多一个下划线）的名字，例如 `__code`，在类里面会自动改名为 `_ClassName__code`。这称为**名称改写**（name mangling）：

```python
class Safe:
    def __init__(self, code):
        self.__code = code

    def open(self, guess):
        return guess == self.__code

s = Safe("4821")
print(s.open("1234"), s.open("4821"))
print(vars(s))
print(s._Safe__code)
print(s.__code)
```

输出：

```text
False True
{'_Safe__code': '4821'}
4821
Traceback (most recent call last):
  ...
AttributeError: 'Safe' object has no attribute '__code'
```

在类里面，`self.__code` 正常工作。在类外面，`s.__code` 会出错，但 `vars(s)` 显示出真正的名字，而 `s._Safe__code` 立刻就能访问到它。

::: warning 私有不等于保密
无论一个还是两个下划线，都不能使数据安全。名称改写的目的，是防止一个类与它的子类（[[object-oriented-programming/inheritance]]）的属性名发生*意外的*冲突，而不是隐藏什么：正如例子所示，任何人都能读取 `_Safe__code`。即使在真正有 `private` 关键字的语言中，在同一个程序里运行的代码，通常也能用其他手段拿到私有数据。封装保护程序免受**失误**之害，而不能抵御攻击者。密码之类的秘密要用别的办法保护：绝不以明文存储，并把它们放在不受信任的代码无法到达的系统上（[[networks-and-security]]）。
:::

## 为什么不变量有保证

封装之所以值得花力气，是因为它把一条关于*整个程序*的规则（“任何地方的代码都绝不会使余额为负”），变成了一条关于*一个类*的规则，而你只要读几个短小的方法就能检查它。

::: theorem 保持不变量的方法使不变量得到保证 {#thm-invariant}
设一个类的数据只由它自己的方法改变，构造方法使不变量成立，并且每个方法只要开始时对象的不变量成立，结束时（无论是返回还是引发异常）不变量就仍然成立。那么，无论怎样使用这些方法，对该类的每个对象，在方法调用之间的每个时刻，不变量都成立。
:::

::: proof
对某个特定对象上已经进行的方法调用次数用归纳法。**奠基**：经过 $0$ 次调用，对象刚刚创建，构造方法已使不变量成立。**归纳步骤**：假设经过 $k$ 次调用后不变量成立。第 $(k+1)$ 次调用开始时，对象的不变量成立，所以由假设，它结束时不变量仍然成立。因为只有这个类的方法才改变数据，所以在两次调用之间，没有别的东西能改变这个对象。因此经过 $k + 1$ 次调用后不变量成立。由归纳法，经过任意多次调用后它都成立。
:::

这个证明清楚地说明了保证从何而来，因而也说明了它会怎样失效。如果类外面的任何代码写入 `_balance`，“只由它自己的方法改变”这个假设就不成立，定理也就什么都不能说明。如果有任何一个方法会破坏不变量——包括在改变了一些属性、尚未改变另一些属性*之后*引发异常——归纳步骤就不成立。这就是为什么[[#ex-account]]中的每个方法，都在改变任何东西*之前*检查一切：这样，异常发生后对象仍保持原样。

::: quiz
类 `Counter` 的不变量是 $0 \le$ `value` $\le$ `limit`。它的方法有 `up`（如果 `value < limit` 就加 $1$）、`down`（如果 `value > 0` 就减 $1$）和 `set_to(n)`（把 `value` 设为 `n`）。类的哪一部分可能破坏不变量？
- [ ] `up`
- [ ] `down`
- [x] `set_to`
- [ ] 都不会
::: solution
`up` 只在 `value` 小于 `limit` 时才增加它，所以之后它至多等于 `limit`；`down` 只在它大于 $0$ 时才减小它。两者都保持不变量。对上限为 $3$ 的计数器调用 `set_to(10)`，会把 `value` 设为 $10$——不变量被破坏了；而根据[[#thm-invariant]]的证明，只要有一个坏方法，就足以使整个类失去保证。`set_to` 必须检查 $0 \le n \le$ `limit`，否则就引发 `ValueError`。
:::
:::

## 取值方法、设值方法与特性

类外面的代码常常有正当的理由读取某个属性，或者把它改成一个可由类检查的新值。传统的办法，也就是 Java 和许多考题采用的办法，是为每个属性配一对方法：**取值方法**（getter，也称*访问器*），例如 `get_balance()`；**设值方法**（setter，也称*修改器*），例如 `set_celsius(value)`，它在保存新值之前先进行检查。

Python 提供了更简洁的办法。**特性**（property）对使用它的代码来说就像一个属性，但读取它或给它赋值时，实际上是在调用方法。

::: definition 特性 {#def-property}
**特性**是由方法来计算其值的属性。在 Python 中，用 `@property` 装饰的方法在每次读取该属性时运行；用 `@name.setter` 装饰的、同名的第二个方法，在每次给该属性赋值时运行。没有设值方法的特性是**只读**的：给它赋值会引发 `AttributeError`。
:::

::: example 不能低于绝对零度的温度 {#ex-temperature}
编写类 `Temperature`，它以摄氏度保存温度，并拒绝任何低于绝对零度（$-273.15\,°\text{C}$）的值。它还应允许用华氏度读取和设置温度，换算公式是 $F = \frac{9}{5}C + 32$。
::: solution
```python
class Temperature:
    ABSOLUTE_ZERO = -273.15

    def __init__(self, celsius):
        self.celsius = celsius          # 经过下面的设值方法

    @property
    def celsius(self):
        return self._celsius

    @celsius.setter
    def celsius(self, value):
        if value < Temperature.ABSOLUTE_ZERO:
            raise ValueError(f"{value} °C 低于绝对零度")
        self._celsius = value

    @property
    def fahrenheit(self):
        return self._celsius * 9 / 5 + 32

    @fahrenheit.setter
    def fahrenheit(self, value):
        self.celsius = (value - 32) * 5 / 9

t = Temperature(20)
print(t.celsius, t.fahrenheit)
t.fahrenheit = 212
print(t.celsius, t.fahrenheit)
t.celsius = -40
print(t.celsius, t.fahrenheit)
try:
    t.celsius = -300
except ValueError as e:
    print("已拒绝：", e)
try:
    Temperature(-500)
except ValueError as e:
    print("已拒绝：", e)
print(t.celsius)
```

输出：

```text
20 68.0
100.0 212.0
-40 -40.0
已拒绝： -300 °C 低于绝对零度
已拒绝： -500 °C 低于绝对零度
-40
```

使用这个类的代码写 `t.celsius = -40`，就好像 `celsius` 是普通属性一样，但每次赋值都要经过设值方法，由它进行检查。值本身存放在私有属性 `_celsius` 中。连 `__init__` 也通过这个特性赋值，所以检查只写一次，而且构造方法也无法绕过它：`Temperature(-500)` 被拒绝了。

`fahrenheit` 根本没有存储。每次读取时，它都由 `_celsius` **计算**出来；它的设值方法先换算，再把值交给 `celsius` 的设值方法，由后者检查。所以只有一个存储的值，也只有一条规则，两种温标永远不会互相矛盾。（$-40$ 正是两种温标读数相同的温度。）
:::
:::

没有设值方法的特性使属性成为只读的。有了

```python
class Account:
    def __init__(self, owner, balance=0):
        self.owner = owner
        self._balance = balance

    @property
    def balance(self):
        return self._balance

acc = Account("Kofi", 100)
print(acc.balance)
acc.balance = 1000000
```

输出：

```text
100
Traceback (most recent call last):
  ...
AttributeError: property 'balance' of 'Account' object has no setter
```

外面的代码就可以写 `acc.balance` 来读取余额，但要改变它，只能通过 `deposit` 和 `withdraw`。（较早版本的 Python 把这条信息写作 `can't set attribute`。）

特性还有一个不太起眼的好处。一个类可以先使用普通的公有属性 `self.celsius = celsius`，以后需要检查时，再把它变成特性——而使用这个类的代码一行也不必改，因为两种情况下 `t.celsius` 的写法相同。这就是为什么 Python 程序员不会像 Java 中常见的那样，“以防万一”地编写取值方法和设值方法：普通属性以后随时可以变成特性。

::: warning 调用自己的设值方法
在特性的取值方法和设值方法里面，所存储的值必须使用与特性**不同**的名字，按惯例是加一个下划线：

```python
    @property
    def kmh(self):
        return self.kmh          # 应当是 self._kmh

    @kmh.setter
    def kmh(self, value):
        ...
        self.kmh = value         # 应当是 self._kmh
```

设值方法里面的 `self.kmh = value` 又会调用设值方法，后者再次调用它，如此下去，直到 Python 放弃，报告 `RecursionError: maximum recursion depth exceeded`（超过最大递归深度）。取值方法也有同样的问题。特性是公开的名字；带下划线的属性才是数据真正存放的地方。
:::

## 隐藏表示方式

当类的内部必须改变时，信息隐藏的回报最大。在[[object-oriented-programming/attributes-and-methods#ex-time]]中，类 `Time` 存储 `hours` 和 `minutes`，而几乎每个方法都先把它们换算成午夜后的分钟数。假设我们决定改为只存储那一个数。如果别的代码直接读取 `t.hours` 和 `t.minutes`，它们就全都会出错。如果它们只使用接口，就什么都不会出错——而且特性让我们连 `hours` 和 `minutes` 也能保留在接口中，只是由存储改为计算。

::: example 改变 `Time` 存储数据的方式 {#ex-time-mins}
改写 `Time`，让它只存储一个私有属性 `_mins`，即午夜后的分钟数，同时仍然可以读取 `hours` 和 `minutes`，并增加一项拒绝不可能的时刻的检查。运行与之前相同的测试。
::: solution
```python
class Time:
    """一天中的时刻，以午夜后的分钟数（0 到 1439）存储。"""

    def __init__(self, hours, minutes):
        if not (0 <= hours < 24 and 0 <= minutes < 60):
            raise ValueError(f"没有这样的时刻：{hours}:{minutes}")
        self._mins = hours * 60 + minutes

    @property
    def hours(self):
        return self._mins // 60

    @property
    def minutes(self):
        return self._mins % 60

    def add_minutes(self, extra):
        self._mins = (self._mins + extra) % (24 * 60)

    def is_before(self, other):
        return self._mins < other._mins

    def __str__(self):
        return f"{self.hours:02d}:{self.minutes:02d}"

start = Time(23, 50)
end = Time(23, 50)
end.add_minutes(25)
print(start, "+ 25分钟 =", end)
print(end.is_before(start), end.hours, end.minutes)
try:
    Time(25, 70)
except ValueError as e:
    print("已拒绝：", e)
```

输出：

```text
23:50 + 25分钟 = 00:15
True 0 15
已拒绝： 没有这样的时刻：25:70
```

现在不变量是 $0 \le$ `_mins` $\le 1439$。构造方法通过检查实参来建立它，`add_minutes` 则保持它，因为 `% (24 * 60)` 的结果总在这个范围内（[[#thm-invariant]]）。由于 `hours` 和 `minutes` 是只读特性，外面的代码再也不能把它们设成 $25$ 和 $70$。有几个方法变成了只有一行。而且表示方式还可以再改——比如改成秒——对使用 `Time` 的代码毫无影响。

有一个细节：`is_before` 读取了 `other._mins`，即*另一个*对象的私有属性。这没有问题，因为 `other` 也是 `Time`，而且这段代码就在 `Time` 类里面。“私有”是指对类私有，而不是对某一个对象私有。
:::
:::

同样的原则说明了为什么[[data-structures]]中的各种数据结构，是作为**抽象数据类型**来介绍的：栈由 `push`、`pop` 和 `peek` 定义，使用栈的程序不应关心里面是 Python 列表、固定大小的数组，还是一串链接起来的结点（[[data-structures/stacks]]）。有界栈最多存放固定数目的元素，它展示了封装怎样保护不变量。

::: example 有界栈 {#ex-bounded}
编写一个栈类，它存放的元素永远不超过固定的数目，因此它的不变量是 $0 \le$ 元素个数 $\le$ 容量。把四个元素压入容量为 $3$ 的栈，弹出一个，然后看看代码越过接口时会发生什么。
::: solution
```python
class BoundedStack:
    """最多存放 `capacity` 个元素的栈。"""

    def __init__(self, capacity):
        if capacity < 1:
            raise ValueError("容量至少为1")
        self._items = []
        self._capacity = capacity

    def push(self, item):
        if len(self._items) == self._capacity:
            raise OverflowError("栈已满")
        self._items.append(item)

    def pop(self):
        if not self._items:
            raise IndexError("从空栈弹出")
        return self._items.pop()

    def __len__(self):
        return len(self._items)

s = BoundedStack(3)
for x in ["A", "B", "C", "D"]:
    try:
        s.push(x)
    except OverflowError as e:
        print("已拒绝", x + "：", e)
print(s.pop(), len(s))
s._items.extend(["X", "Y", "Z"])      # 伸手到里面去，就破坏了规则
print(len(s))
```

输出：

```text
已拒绝 D： 栈已满
C 2
5
```

通过接口使用时，栈拒绝了第四个元素。最后两行展示了下划线所警告的事：越过接口、伸手到 `_items` 里去的代码，能让容量为三的栈装进五个元素，于是类的保证不复存在：定理中“只有类自己的方法才改变数据”的假设被破坏了。
:::
:::

你可以在下图中亲自试试这个接口。

::: widget stackqueue
kind: stack
capacity: 3
values: A; B; C; D; E
caption: 只能通过接口看到的有界栈：压入、弹出和查看栈顶。无论你怎样按按钮，栈中的元素都不会多于3个，也不会少于0个——向满栈压入和从空栈弹出都会被拒绝。这个保证之所以成立，是因为没有哪个按钮能伸手到里面去。
:::

有多个状态的对象，也可以用同样的方法保护。门可以是打开的、关上的或锁住的，而只有某些变化是合理的：不先开锁，就不能打开锁住的门；门正敞开着，就不能上锁。如果 `Door` 类的方法 `open`、`close`、`lock` 和 `unlock` 都检查当前状态，并对图中没有的任何变化引发异常，它就永远不会陷入荒谬的局面。

::: widget fsm
states: 打开; 关上; 锁住
start: 关上
transitions: 关上,开门,打开; 打开,关门,关上; 关上,上锁,锁住; 锁住,开锁,关上
caption: Door 对象的各个状态，以及每个状态下允许的方法调用（开门 open、关门 close、上锁 lock、开锁 unlock）。先按“上锁”，再按“开门”：没有对应的箭头，所以机器卡住了——在类中，这个方法调用会引发异常，门仍然是锁住的。哪个状态从另外两个状态出发，都只需一次方法调用就能到达？
:::

::: quiz
假设使用某个类的代码只使用公有接口，那么对这个类的下列改动中，哪些可以在**不**修改任何使用它的代码的情况下进行？
- [x] 把私有属性 `_items` 改名为 `_data`
- [x] 把一个存储的属性换成能计算出相同值的特性
- [ ] 把公有方法 `withdraw` 改名为 `take_out`
- [ ] 让 `deposit` 对它以前接受的金额引发异常
::: solution
前两项只改变实现：外面的代码从不提到 `_items`，而读取特性与读取属性的写法完全一样。后两项改变了**接口**——方法的名字，或者它承诺接受什么——所以使用它的代码也必须改变。这就是为什么类的接口应当慎重选择、很少改动，而它的实现可以自由改变。
:::
:::

::: history
信息隐藏的思想是戴维·帕纳斯（David Parnas）于1972年在《ACM 通讯》（*Communications of the ACM*）上的论文《论将系统分解为模块的准则》中提出的。帕纳斯比较了把同一个程序分成若干部分的两种方法。通常的方法是处理过程的每一步成为一个部分；他的方法则是每个**可能改变的设计决定**（例如数据怎样存储）成为一个部分，并把这个决定藏在一小组操作后面。当程序必须修改时，第一种设计几乎每个部分都要改；第二种只需改一个部分。像本章这样带有私有数据和公有接口的类，是把帕纳斯的原则付诸实践的最常用的方式。
:::

## 接下来学什么

封装是你在后面每一章都要依靠的思想之一。在[[object-oriented-programming/inheritance]]中，当一个类**扩展**另一个类时，子类必须保持基类的不变量。在[[object-oriented-programming/polymorphism]]中，代码只针对接口编写，因此任何提供该接口的对象都可以使用。而在[[object-oriented-programming/designing-with-classes]]中，每个类把什么保留为私有、在接口中承诺什么，是最主要的设计决定。通过公有接口测试类，是[[programming-techniques/testing-and-validation]]以及[[object-oriented-programming/an-oop-project]]中的项目所讨论的内容。

::: summary
- **类不变量**是每个对象的数据在方法调用之间必须始终满足的规则：余额 $\ge 0$，分钟数 $< 60$。
- **封装**把数据保存在对象内部，只允许通过**公有接口**改变它；**信息隐藏**是指外面的代码只依赖这个接口。
- 在 Python 中，开头的一个下划线（如 `_balance`）把属性标记为**约定的私有**；两个下划线会触发**名称改写**，它能避免名字冲突，但并不提供安全性。
- 如果构造方法建立了不变量，而每个方法都保持它，那么对调用次数用**归纳法**可知，它始终成立。改变任何东西之前，先检查一切。
- 用**引发异常**（如 `ValueError`）的方式报告无效的请求，而不要忽略它们。
- **特性**（`@property`、`@x.setter`）看起来像属性，却会运行方法；它可以检查新值、由其他值计算出值，也可以是只读的。
- 隐藏**表示方式**，使类可以改变存储数据的方法，而不会破坏使用它的代码。
:::

## 习题

::: exercise 看出约定 {level=1}
类 `Player` 的属性有 `name`、`_score`、`__password_hash` 和 `lives`，方法有 `add_points`、`_recalculate_rank` 和 `__str__`。(a) 哪些是打算供类外面的代码使用的？(b) 哪个名字会被改写？改写成什么？(c) 一位同学在主程序中写了 `p._score = 999`，“因为这样能行”。你会怎么说？
::: solution
(a) `name`、`lives`、`add_points` 和 `__str__`（特殊方法，输出时 Python 会替你调用它）。(b) `__password_hash`，它变成 `_Player__password_hash`；`__str__` 不会被改写，因为它*结尾*也有两个下划线。(c) 它能行，只是因为 Python 信任程序员；它绕过了 `add_points` 所做的检查，因此可能破坏类的不变量；而且如果类改变了存储得分的方式，它就不再管用。应当使用接口；如果接口确实缺少需要的东西，就给类增加一个方法。
:::
:::

::: exercise 预测温度 {level=1 check="95"}
设 `Temperature` 类有一个带检查的 `celsius` 特性和一个**只读**的 `fahrenheit` 特性（没有设值方法）。预测下面的代码输出什么，以及最后一行会发生什么。（填写输出的第一个数。）

```python
t = Temperature(25)
t.celsius = t.celsius + 10
print(t.fahrenheit)
try:
    t.celsius = -280
except ValueError:
    print("已拒绝")
print(t.celsius)
t.fahrenheit = 50
```
::: solution
输出：

```text
95.0
已拒绝
35
```

然后程序停止，并报告 `AttributeError: property 'fahrenheit' of 'Temperature' object has no setter`。$35\,°\text{C}$ 就是 $35 \times \frac95 + 32 = 95\,°\text{F}$。把温度设为 $-280$ 的尝试被设值方法拒绝，温度仍然是 $35$，因为检查是在存储任何东西之前进行的。
:::
:::

::: exercise 哪些方法保持不变量？ {level=1}
固定容量的类 `Queue` 的不变量是 $0 \le$ `len(self._items)` $\le$ `self._capacity`。对下面每个方法，说明它是否保持不变量，并说明理由：(a) `enqueue(x)`，只有队列未满时才追加 `x`，否则引发 `OverflowError`；(b) `dequeue()`，删除并返回第一个元素，如果队列为空则引发 `IndexError`；(c) `extend(items)`，追加一个列表中的所有元素；(d) `clear()`，清空列表。
::: solution
(a) 保持：只有当长度小于容量时才增加一个元素，所以之后长度至多等于容量；引发异常时，什么也没有改变。(b) 保持：只有在有元素时才删除，所以长度始终 $\ge 0$。(c) 破坏：足够长的列表会使长度超过容量。它必须在追加任何元素*之前*检查 `len(self._items) + len(items) <= self._capacity`——否则可能加入了一部分元素后才失败，留下只完成了一半的改变。(d) 保持：长度 $0$ 满足两个不等式（容量至少为 $0$）。
:::
:::

::: exercise 测验得分 {level=2}
编写表示测验得分的类 `Score`，测验的满分是固定的。`marks` 必须是特性，如果值不是 `int`，它的设值方法就引发 `TypeError`；如果值不在 $0$ 和满分之间，就引发 `ValueError`。再添加一个只读特性 `percentage`，即百分比，保留一位小数。用满分 $40$ 的测验来测试：先设为 $31$ 分，再试 $41$、$-1$ 和 $30.5$。
::: solution
```python
class Score:
    """满分固定的一次测验得分。"""

    def __init__(self, out_of):
        if out_of <= 0:
            raise ValueError("满分必须为正")
        self._out_of = out_of
        self._marks = 0

    @property
    def marks(self):
        return self._marks

    @marks.setter
    def marks(self, value):
        if not isinstance(value, int):
            raise TypeError("得分必须是整数")
        if not 0 <= value <= self._out_of:
            raise ValueError(f"得分必须在0和{self._out_of}之间")
        self._marks = value

    @property
    def percentage(self):
        return round(100 * self._marks / self._out_of, 1)

s = Score(40)
s.marks = 31
print(s.marks, s.percentage)
for bad in [41, -1, 30.5]:
    try:
        s.marks = bad
    except (ValueError, TypeError) as e:
        print(type(e).__name__, e)
print(s.marks)
```

输出：

```text
31 77.5
ValueError 得分必须在0和40之间
ValueError 得分必须在0和40之间
TypeError 得分必须是整数
31
```

每个被拒绝的值都使得分保持为 $31$。两种异常类型说明了所犯的是*哪一类*错误：值的种类不对（`TypeError`），或者种类对但超出了允许的范围（`ValueError`）；这遵循了 Python 自己的惯例。
:::
:::

::: exercise 找出错误 {level=2}
用这个类创建 `Speed(50)` 时，程序因 `RecursionError` 而崩溃。解释原因并改正它。

```python
class Speed:
    def __init__(self, kmh):
        self.kmh = kmh

    @property
    def kmh(self):
        return self.kmh

    @kmh.setter
    def kmh(self, value):
        if value < 0:
            raise ValueError("速度不能为负")
        self.kmh = value
```
::: solution
`__init__` 中的 `self.kmh = kmh` 调用设值方法。设值方法的最后一行 `self.kmh = value`，又是给*特性* `kmh` 赋值，所以再次调用设值方法，后者又再次调用它，没完没了，直到达到 Python 的递归限制。取值方法也有同样的毛病。所存储的值需要另一个名字：把 `return self.kmh` 换成 `return self._kmh`，把 `self.kmh = value` 换成 `self._kmh = value`。`__init__` 仍应写 `self.kmh = kmh`，使初始值也经过检查。
:::
:::

::: exercise 有规则的矩形 {level=2}
改写[[object-oriented-programming/classes-and-objects#ex-rectangle]]中的 `Rectangle` 类，使 `width` 和 `height` 成为拒绝非正值的特性，使 `area` 成为只读特性。解释为什么 `scale(factor)` 也必须检查 `factor`，以及它应当按什么顺序做事。
::: solution
```python
class Rectangle:
    def __init__(self, width, height):
        self.width = width
        self.height = height

    @property
    def width(self):
        return self._width

    @width.setter
    def width(self, value):
        if value <= 0:
            raise ValueError("宽必须为正")
        self._width = value

    @property
    def height(self):
        return self._height

    @height.setter
    def height(self, value):
        if value <= 0:
            raise ValueError("高必须为正")
        self._height = value

    @property
    def area(self):
        return self._width * self._height

    def scale(self, factor):
        if factor <= 0:
            raise ValueError("倍数必须为正")
        self._width = self._width * factor
        self._height = self._height * factor

r = Rectangle(3, 4)
r.scale(2)
print(r.width, r.height, r.area)
try:
    r.height = 0
except ValueError as e:
    print("已拒绝：", e)
try:
    r.scale(-1)
except ValueError as e:
    print("已拒绝：", e)
print(r.width, r.height, r.area)
```

输出：

```text
6 8 48
已拒绝： 高必须为正
已拒绝： 倍数必须为正
6 8 48
```

`scale` 直接改变 `_width` 和 `_height`，绕过了设值方法，所以它必须自己保护不变量：负的倍数会使两条边都变成负数。它在改变任何一条边**之前**检查 `factor`。如果它先放大了宽，然后才发现问题，矩形就会只放大了一半，不变量也可能被破坏（[[#thm-invariant]]）。（写 `self.width = self.width * factor` 也可以，这样会经过设值方法，但如果高的设值方法失败，宽仍然已经改变了。）
:::
:::

::: exercise 两种日志，一个接口 {level=3}
某气象站每天记录几千个读数，但只需要它们的个数、平均值和最大值。编写两个具有**相同接口**的类——`record(x)`、`count()`、`average()` 和 `highest()`——其中 `LogA` 把每个读数都保存在列表中，`LogB` 只保存累计的个数、总和与最大值。展示程序使用其中任何一个，输出都相同。每种设计的代价是什么？有什么事是 `LogA` 能做而 `LogB` 永远做不到的？
::: solution
```python
class LogA:
    """保存每个读数。"""
    def __init__(self):
        self._readings = []

    def record(self, x):
        self._readings.append(x)

    def count(self):
        return len(self._readings)

    def average(self):
        return sum(self._readings) / len(self._readings)

    def highest(self):
        return max(self._readings)

class LogB:
    """只保存累计的汇总值。"""
    def __init__(self):
        self._count = 0
        self._total = 0
        self._highest = None

    def record(self, x):
        self._count += 1
        self._total += x
        if self._highest is None or x > self._highest:
            self._highest = x

    def count(self):
        return self._count

    def average(self):
        return self._total / self._count

    def highest(self):
        return self._highest

for log in [LogA(), LogB()]:
    for x in [12.5, 15.0, 17.5, 14.0]:
        log.record(x)
    print(type(log).__name__, log.count(), log.average(), log.highest())
```

输出：

```text
LogA 4 14.75 17.5
LogB 4 14.75 17.5
```

循环只使用接口，所以它分辨不出这两个类。`LogA` 占用的内存与读数个数 $n$ 成正比，`average` 和 `highest` 每次都需要 $O(n)$ 时间；`LogB` 占用固定大小的内存，用 $O(1)$ 时间就能给出答案。但 `LogA` 保留了信息：以后可以给它添加 `median()`（中位数）或“最近一小时的读数”，而 `LogB` 永远做不到，因为它已经把读数扔掉了。由于表示方式是隐藏的，程序可以先用其中一个，再换成另一个，而不必改变别的任何东西。
:::
:::

::: exercise 证明它 {level=3}
类 `Counter` 有私有属性 `_value` 和 `_limit`，不变量是 $0 \le$ `_value` $\le$ `_limit`。它的构造方法拒绝负的上限，并把 `_value` 设为 $0$；`up()` 只在 `_value < _limit` 时加 $1$；`down()` 只在 `_value > 0` 时减 $1$；`set_to(n)` 则不作检查就把 `_value` 设为 `n`。(a) 用[[#thm-invariant]]证明，**没有** `set_to` 的版本保持不变量。(b) 用一个上限为 $3$ 的计数器说明，`set_to` 使证明不再成立。(c) 改正 `set_to`。（假设类外面没有代码接触这些私有属性。）
::: solution
(a) 构造方法使 `_value` $= 0$，`_limit` $\ge 0$，所以 $0 \le 0 \le$ `_limit`：不变量在开始时成立。假设在调用 `up` 之前它成立。如果 `_value < _limit`，那么加 $1$ 之后 `_value` $\le$ `_limit`（因为都是整数），而且仍然 $\ge 0$；否则什么也不改变。在调用 `down` 之前：如果 `_value > 0`，那么减 $1$ 之后它 $\ge 0$，而且仍然 $\le$ `_limit`；否则什么也不改变。两个方法都不改变 `_limit`。所以每个方法都保持不变量，由定理（对调用次数归纳）可知，它永远成立。

(b) 运行 `c = Counter(3)`，再调用四次 `up` 和一次 `down`，得到 `c.value == 2`——第四次 `up` 因已达到上限而被忽略。但接着 `c.set_to(10)` 使 `_value` 为 $10 > 3$，输出 `c.value` 得到 `10`。`set_to` 不保持不变量，所以归纳步骤不成立，保证也就失去了。

(c) 先检查，再改变：

```python
    def set_to(self, n):
        if not 0 <= n <= self._limit:
            raise ValueError(f"值必须在0和{self._limit}之间")
        self._value = n
```

现在三个方法都保持不变量，(a) 中的证明可以推广到整个类。
:::
:::
