一家小电影院请你编写它的订票系统。经理是这样告诉你的：

> *广场电影院有两个放映厅。每个放映厅有若干排座位，标为 A、B、C 等等，每排的座位数相同。我们放映电影；每部电影有片名、片长和适看年龄分级。一个场次是指在某一天的某个时间、在某个放映厅放映某部电影。顾客为某个场次预订一个或多个座位，而每个场次的每个座位只能被预订一次。每笔预订都有一个预订号和一个价格：成人票每张9英镑，儿童票每张6英镑。我需要能查看任何场次还有多少空座，以及某一天的票房收入。*

你已经知道怎样编写类、保护类的数据、建立层次结构，以及用部件组合成对象。但应当从哪里**开始**呢？那段话中的哪些东西应当成为类，哪些应当成为属性，“预订”这个方法又应当放进哪个类？两位程序员拿到同样的描述，做出的设计今天可能都能用，但到了明年，在测试、改错和扩展的难易程度上却可能有天壤之别。

这一章讲的就是这一步：把对问题的描述变成一组相互协作的类。没有哪个公式能产生唯一正确的设计，但有一些可靠的技巧——从描述的名词中找出候选类，画类图，把每项职责分配给拥有所需信息的类——也有评判设计的明确标准。我们将自始至终把它们用在这家电影院上。

## 从描述到类

一段好的问题描述，字里行间已经包含了设计的大部分内容。系统必须记住的东西往往以**名词**出现；它必须做的事则以**动词**出现。这一观察给出了第一种粗略的方法。

::: algorithm 名词与动词分析 {#alg-nouns}
```text
1. 在描述中的每个名词和名词短语下面画线。
2. 对每一个，判断它是什么：
     - 在系统之外（使用系统的人或事物）            -> 舍去
     - 描述别的东西的单个值                        -> 属性
     - 已经列出的某个东西的另一种说法              -> 合并
     - 可以由其他数据算出来的东西                  -> 方法
     - 既有自己的数据又有自己的行为的东西          -> 候选类
3. 在每个动词下面画线；系统必须执行的每个动词都是候选方法。
   把它放进主要使用其数据的那个类。
4. 记录剩下的各个类之间的关系：“有一个”（关联、聚合或组合）
   或“是一个”（继承），并注明多重性。
5. 对照描述检查结果：每项需求都能满足吗？
```
:::

这个方法只是一个起点——自然语言不是程序设计语言，同一个东西也常常用不同的词来描述——但它能确保不遗漏任何东西，并使每个决定的理由清清楚楚。

::: example 为电影院找出类 {#ex-nouns}
把[[#alg-nouns]]用于经理的描述。
::: solution
**名词**（第1步）：电影院（广场电影院）、放映厅、排、座位、电影、片名、片长、年龄分级、场次、时间、日期、顾客、预订、预订号、价格、成人票、儿童票、票房收入、经理。

**分类**（第2步）：

| 名词 | 决定 | 理由 |
|---|---|---|
| 经理 | 舍去 | 是系统的使用者，不是系统要存储的东西 |
| 顾客 | （暂时）舍去 | 描述从未说明要存储顾客的什么信息；如果需要顾客账户，再重新考虑 |
| 片名、片长、年龄分级 | `Film` 的属性 | 描述一部电影的单个值 |
| 时间、日期 | `Showing` 的属性 | 说明场次在什么时候 |
| 预订号、价格 | `Booking` 的属性 / 方法 | 价格可以由票**计算**出来 |
| 排 | 并入座位 | 排只是座位标号“B4”的一部分 |
| 成人票、儿童票 | `Booking` 的属性 | 每种各有几张；目前只是数 |
| 票房收入 | `Cinema` 的方法 | 把各笔预订的价格相加就能得到 |
| 座位 | `Screen` 的属性（标号的列表） | 在这里，座位没有自己的行为 |
| 电影院、放映厅、电影、场次、预订 | **类** | 各有自己的数据，也各有要做的事 |

**动词**（第3步）：为场次*预订*座位；*查看有多少空座*；*查看*某一天的*票房收入*。预订座位和检查座位，用到的都是某个场次已被占用的座位的列表，所以它们属于 `Showing`。求票房收入需要当天的所有场次，而只有电影院才知道它们，所以它属于 `Cinema`。

**关系**（第4步）：电影院有放映厅，也有场次；场次有一部电影和一个放映厅，也有若干预订；预订针对一个场次。目前还没有出现“是一个”关系——这很正常。初学者常常首先去寻找继承；而大多数真实的设计主要是由“有一个”构成的。

**检查**（第5步）：现在描述中的每句话都有相应的类、属性或方法——除了“每个场次的每个座位只能被预订一次”，它不是一个东西，而是一条**规则**。规则要变成由方法守护的**不变量**（[[object-oriented-programming/encapsulation]]）：`Showing.book` 必须拒绝已经被占用的座位。
:::
:::

请注意有多少名词*没有*成为类。把每个名词都变成类，是面向对象设计中初学者最常犯的错误：这样得到的程序充满了微小的类（`Title`、`Row`、`Price`），它们除了保存一个值之外什么也不做。候选者只有在拥有几项应当放在一起的数据，**并且**有自己的行为时，才值得成为一个类。如果以后的需求给了它行为——比如座位可以标记为轮椅席位，或标记为损坏——到那时再把它从属性提升为类也不迟。

## 类图

分析的结果最好记录成**类图**，它表明各个类、它们的主要属性和方法，以及它们之间的关系，而不包含任何代码。这种记法的每一部分，你在前面几章都已经见过；这里把它们汇总在一起。

::: definition 类图 {#def-class-diagram}
**类图**（在统一建模语言 UML 中）把每个类画成分为三格的方框——类名、属性、方法——用 `+` 表示公有成员，用 `-` 表示私有成员，并把类之间的关系画成线：

- **关联**：一条普通的线，两端各有一个**多重性**，说明另一端的一个对象与这一端的多少个对象相联系：`1`、`0..1`、`*`（零个或多个）、`1..*`（一个或多个），或 `2..4` 这样的范围；
- **聚合**：在整体一端带空心菱形的线；
- **组合**：在整体一端带实心菱形的线；
- **继承**：带空心三角形、指向基类的线；
- 关联线上可以加箭头，表示**导航性**：哪个类保存着对另一个类的引用。
:::

::: example 电影院的类图 {#ex-diagram}
为[[#ex-nouns]]中找出的类画出类图，并读出它说明了有多少对象相互联系。
::: solution
用纯文本画，以 `<#>` 表示实心菱形（组合），以 `<>` 表示空心菱形（聚合）：

```text
 +----------------------+ 1        1..* +------------------------+
 |        Cinema        |<#>------------|         Screen         |
 +----------------------+               +------------------------+
 | - name : str         |               | - number : int         |
 +----------------------+               | - seats : list of str  |
 | + add_showing(s)     |               +------------------------+
 | + takings(day) : int |                     1 |
 +----------------------+                       |
        1 <>                                    |
          |                                     |
        * |                                   * |
 +---------------------------+ *          1 +------------------+
 |          Showing          |------------->|       Film       |
 +---------------------------+              +------------------+
 | - day : str               |              | - title : str    |
 | - time : str              |              | - minutes : int  |
 | - taken : set of str      |              | - rating : str   |
 +---------------------------+              +------------------+
 | + free_seats() : list     |
 | + book(seats, tickets)    |
 +---------------------------+
        1 <#>
          |
        * |
 +---------------------------+
 |          Booking          |
 +---------------------------+
 | - ref : int               |
 | - seats : list of str     |
 | - tickets : dict          |
 +---------------------------+
 | + price() : int           |
 +---------------------------+
```

（从 `Screen` 向下连到 `Showing` 的那条没有标注的线是一个关联：每个场次在一个放映厅，一个放映厅有许多场次。）

读图：

- 电影院由一个或多个放映厅**组合**而成（实心菱形，`1..*`）：放映厅随电影院一起创建，不会转到另一家电影院。
- 电影院**聚合**了任意多个场次（空心菱形，`*`）：场次会随着时间增加和删除。
- 每个场次恰好放映一部电影，而一部电影可以有许多场次（`*` 对 `1`）。箭头表示场次知道自己的电影，而电影不知道自己的场次——这是有意的选择，因为没有任何需求用得到它，而双向的联系更难保持一致。
- 每个场次有任意多笔预订，每笔预订恰好属于一个场次（组合）：离开场次，预订就没有意义。
:::
:::

这个图很小，可以拿着它与描述逐句对照，而这正是它的主要用途。它也是编写代码的计划。下图表明哪些类**使用**哪些类：有序对 $(X, Y)$ 的意思是，$X$ 中的代码提到了 $Y$。

::: widget relation
set: Cinema; Showing; Booking; Film; Screen
pairs: Cinema,Screen; Cinema,Showing; Cinema,Booking; Showing,Film; Showing,Screen; Showing,Booking; Booking,Showing
name: U
caption: 电影院各个类之间的关系“X 使用 Y”，画成矩阵和有向图。它不是对称的（Showing 使用 Film，而 Film 什么也不使用）。Showing 和 Booking 互相使用——这是双向的联系，对该关系的反对称性检查会报告它。看看传递闭包：Cinema 直接或间接地依赖其他每个类，而 Film 不依赖任何类。把 Booking,Showing 关掉，哪个性质改变了？
:::

## 从类图到代码

类图确定之后，编写代码主要就是翻译：每个方框变成一个类，每个属性在 `__init__` 中创建，每个关联变成一个保存引用的属性（对 `*` 则是引用的列表），每个方法写在类图所放的那个类中。

::: example 实现电影院 {#ex-cinema}
实现[[#ex-diagram]]的设计。为1号厅周六晚场预订三个座位（一名成人，两名儿童），为2号厅的下午场预订一个成人座位；显示晚场剩下的空座；试着预订一个已被占用的座位；并求出周六的票房收入。
::: solution
```python
class Film:
    def __init__(self, title, minutes, rating):
        self.title = title
        self.minutes = minutes
        self.rating = rating

class Screen:
    def __init__(self, number, rows, seats_per_row):
        self.number = number
        self.seats = [r + str(n) for r in rows for n in range(1, seats_per_row + 1)]

class Booking:
    PRICES = {"adult": 900, "child": 600}      # 单位：便士
    _next_ref = 1

    def __init__(self, showing, seats, tickets):
        self.ref = Booking._next_ref
        Booking._next_ref += 1
        self.showing = showing
        self.seats = seats
        self.tickets = tickets                  # 例如 {"adult": 2, "child": 1}

    def price(self):
        return sum(Booking.PRICES[kind] * n for kind, n in self.tickets.items())

class Showing:
    def __init__(self, film, screen, day, time):
        self.film = film
        self.screen = screen
        self.day = day
        self.time = time
        self._taken = set()
        self.bookings = []

    def free_seats(self):
        return [s for s in self.screen.seats if s not in self._taken]

    def book(self, seats, tickets):
        if sum(tickets.values()) != len(seats):
            raise ValueError("每个座位必须对应一张票")
        for s in seats:
            if s not in self.screen.seats or s in self._taken:
                raise ValueError(f"座位 {s} 不可预订")
        self._taken.update(seats)
        booking = Booking(self, seats, tickets)
        self.bookings.append(booking)
        return booking

class Cinema:
    def __init__(self, name):
        self.name = name
        self.showings = []

    def add_showing(self, showing):
        self.showings.append(showing)

    def takings(self, day):
        return sum(b.price() for sh in self.showings if sh.day == day
                   for b in sh.bookings)

cinema = Cinema("广场电影院")
s1 = Screen(1, "AB", 4)
s2 = Screen(2, "ABC", 5)
film = Film("彗星骑士", 104, "PG")
evening = Showing(film, s1, "周六", "19:30")
matinee = Showing(film, s2, "周六", "14:00")
cinema.add_showing(evening)
cinema.add_showing(matinee)
b1 = evening.book(["A1", "A2", "A3"], {"adult": 1, "child": 2})
b2 = matinee.book(["C5"], {"adult": 1})
print(b1.ref, b1.price(), b2.ref, b2.price())
print(len(evening.free_seats()), evening.free_seats()[:3])
try:
    evening.book(["A3", "A4"], {"adult": 2})
except ValueError as e:
    print("已拒绝：", e)
print(cinema.takings("周六"))
```

输出：

```text
1 2100 2 900
5 ['A4', 'B1', 'B2']
已拒绝： 座位 A3 不可预订
3000
```

1号厅有 A、B 两排，每排4个座位：一共8个，其中3个已被预订，剩下5个。第一笔预订的价格是 $900 + 2 \times 600 = 2100$ 便士，第二笔是 $900$ 便士，所以票房收入是 $3000$ 便士。被拒绝的那笔预订表明，描述中的规则是作为不变量来执行的：`book` 在占用任何座位之前，先检查**每个**座位，所以如果请求中只有一部分座位空着，就什么也不改变（[[object-oriented-programming/encapsulation#thm-invariant]]）。预订号来自一个类属性，就像[[object-oriented-programming/attributes-and-methods#ex-tickets]]中那样。

编写各个类的顺序也很重要。`Film`、`Screen` 和 `Booking` 不使用其他类的方法，所以每一个都可以单独编写和测试；`Showing` 需要它们，而 `Cinema` 需要 `Showing`。
:::
:::

最后这句话说的是一种通用的技巧：按照这样的顺序编写和测试各个类，使每个类所依赖的一切都已经能用。对依赖关系进行拓扑排序，就能得到这样的顺序。

::: widget graph
nodes: Film@0,2; Screen@0,1; Booking@0,0; Showing@2,1; Cinema@4,1
edges: Film>Showing; Screen>Showing; Booking>Showing; Showing>Cinema; Booking>Cinema
algorithm: topo
start: Film
caption: 箭头 X → Y 的意思是“Y 依靠 X 能正常工作”，所以应当先编写 X 并进行单元测试。拓扑排序按照不违反任何箭头的顺序列出各个类——这就是建造这家电影院的一种稳妥顺序。哪些类可以交给三位不同的程序员同时编写？
:::

## 让每个类只做一件事

电影院的设计把 `book` 放在 `Showing` 中，而不是放在 `Cinema` 或 `Booking` 中。为什么？决定每项行为应当由哪个类负责，是面向对象设计的核心，而几条原则就能回答大多数这样的问题。

::: definition 职责、内聚与耦合 {#def-cohesion}
类的**职责**是它所知道的东西（它的数据）和它所做的事（它的方法）。如果一个类的所有职责都紧密相关——它只做一件事——就说它具有高**内聚**。如果一个类依赖另一个类的细节，就说这两个类是**耦合**的；**低耦合**是指每个类尽可能少地使用其他类，理想情况下只使用它们的公有接口。
:::

::: theorem 分配职责的准则 {#thm-guidelines}
1. **单一职责。** 每个类应当只有一件工作，因而只有一个需要修改的理由。
2. **信息专家。** 把一项职责交给拥有完成它所需信息的类。
3. **命令，而不要询问。** 不要向对象索要数据再据此作决定，而应告诉对象你想要什么，让它自己决定。
4. **只和邻居说话。** 方法应当调用 `self`、它的参数、它所创建的对象以及它自己的属性的方法——而不应调用通过 `a.b.c.do()` 这样的长链才能到达的对象的方法。
:::

它们是准则，而不是定律，而且它们背后的理由比规则本身更重要。每一条都使知识集中在一个地方。如果判断场次是否满座的规则写在 `Showing` 中，那么修改它（比如说，要为轮椅使用者留出两个座位）就只需修改一个类中的一个方法。如果程序中到处都有代码自己计算 `len(showing.screen.seats) - len(showing.taken)`，那么每一处都必须找出来修改。低耦合和高内聚使程序**容易修改**，而所有成功的程序都免不了被修改。

::: example 把方法移到数据所在的地方 {#ex-move}
在电影院程序的这个早期版本中，`Cinema` 伸手到场次和它的放映厅里面，来判断场次是否满座。它有什么问题？应当怎样修改？

```python
class Screen:
    def __init__(self, seats):
        self.seats = seats

class Showing:
    def __init__(self, screen):
        self.screen = screen
        self.taken = set()

class Cinema:
    def __init__(self):
        self.showings = []

    def is_full(self, showing):                     # 先索要数据，再作决定
        return len(showing.taken) == len(showing.screen.seats)

    def seats_left(self, showing):
        return len(showing.screen.seats) - len(showing.taken)

screen = Screen(["A1", "A2", "A3"])
sh = Showing(screen)
sh.taken.update(["A1", "A3"])
c = Cinema()
print(c.is_full(sh), c.seats_left(sh))
```
::: solution
输出：

```text
False 1
```

答案是对的，但这个设计违反了三条准则。`Cinema.is_full` 只使用场次的数据——没有用到电影院自己的任何数据——所以**信息专家**是 `Showing`。它向场次**询问**内部数据，而不是命令它。而且 `showing.screen.seats` 越过场次，到达了场次*自己的*邻居，即放映厅，所以 `Cinema` 现在依赖于另外两个类的属性名。此外，`taken` 是公有的，所以任何代码都可以不经过 `book` 中的检查就往里面添加座位。改正的办法是把行为移到数据所在的地方：

```python
class Screen:
    def __init__(self, seats):
        self.seats = seats

    def capacity(self):
        return len(self.seats)

class Showing:
    def __init__(self, screen):
        self.screen = screen
        self._taken = set()

    def take(self, seat):
        self._taken.add(seat)

    def seats_left(self):                            # 数据就在这里
        return self.screen.capacity() - len(self._taken)

    def is_full(self):
        return self.seats_left() == 0

screen = Screen(["A1", "A2", "A3"])
sh = Showing(screen)
sh.take("A1")
sh.take("A3")
print(sh.is_full(), sh.seats_left())
sh.take("A2")
print(sh.is_full(), sh.seats_left())
```

输出：

```text
False 1
True 0
```

现在每个类都只和自己的邻居说话：电影院会调用 `sh.is_full()`，场次调用 `self.screen.capacity()`，而只有 `Screen` 知道它的座位存放在列表中。`is_full` 是用 `seats_left` 写成的，所以规则只存在一份。（真正的 `take` 会像[[#ex-cinema]]中的 `book` 那样检查座位。）
:::
:::

::: warning 什么都做的类
与高内聚相反的，是单独一个庞大的类——常常叫作 `System`、`Manager` 或 `Controller`——它把所有数据都存在字典里，包含了每一个方法，而其他的“类”只是没有方法的光秃秃的记录。它看起来是面向对象的，因为用了 `class` 关键字，但它其实就是[[object-oriented-programming/classes-and-objects]]开头的那个程序，只不过多了一级缩进。它的迹象有：一个类有几十个方法，涉及互不相关的工作；方法接收另一个对象，只是为了读取它的属性；其他类有属性却没有方法。治疗的办法就是[[#ex-move]]的做法：把每个方法移到它所使用的数据所在的类，直到每个类都有一小组前后一致的职责。
:::

::: quiz
`Library` 类有方法 `fine_for(loan, today)`，它读取 `loan.due_date` 和 `loan.returned_date`，而没有用到图书馆自己的任何东西。根据信息专家准则，这个方法应当放在哪里？
- [ ] 应当留在 `Library` 中，因为罚款是由图书馆收取的
- [x] 放在 `Loan` 中，写成 `loan.fine(today)`，因为借阅记录拥有所需的信息
- [ ] 放在新类 `FineCalculator` 中
- [ ] 放在主程序中，写成一个函数
::: solution
这个方法只使用借阅记录的数据，所以 `Loan` 是信息专家，而 `loan.fine(today)` 正是“命令，而不要询问”的形式。图书馆仍然可以把各条借阅记录的罚款*加起来*——这需要图书馆的借阅记录列表——办法是向每条借阅记录询问它的罚款。如果罚款规则变得复杂，而且会独立地改变（单一职责准则），单独设一个 `FineCalculator` 类也有道理，但它不应当是首选。
:::
:::

## CRC 卡与评判设计

在画任何图之前，许多团队用 **CRC 卡**来探索设计：每个候选类一张卡片，顶上写类名（**C**lass），左边写职责（**R**esponsibilities），右边写协作者（**C**ollaborators），即与它一起工作的类。然后团队表演一个情景——“一位顾客为晚场预订两个座位”——每个对象做自己那部分工作时，就把卡片传来传去。写得太满的卡片，或者从来没有人拿起的卡片，会立刻暴露出问题。

| Showing | |
|---|---|
| **职责** | **协作者** |
| 知道自己的电影、放映厅、日期和时间 | Film |
| 知道哪些座位已被占用 | Screen |
| 列出空座 | Booking |
| 预订座位，拒绝已被占用的座位 | |
| 保存自己的各笔预订 | |

有了设计之后，用下面这些问题来评判它。

1. **完整性。** 描述中的每项需求都能满足吗？用类图把每个情景走一遍。
2. **内聚。** 每个类的工作能否用一句话说清，而不用“和”字把两件事连起来？（“一个 `Showing` 负责管理某部电影一次放映的座位与预订”算是通过。）
3. **耦合。** 每个类是否只使用少数几个其他类的公有接口？数一数图上的箭头；找一找有没有 `a.b.c` 这样的长链。
4. **不变量。** 描述中的每条规则是否恰好由一个类来守护？
5. **变化。** 挑一个可能发生的变化——第三个放映厅、学生票、在线支付——数一数它涉及几个类。好的设计通常把每个变化限制在一两个类之内。
6. **简洁。** 有没有哪个类、属性或关系是任何需求都不需要的？去掉它。设计完成的标志，不是没有什么可以再增加，而是没有什么可以再去掉。

::: quiz
电影院想增加学生票，工作日每张6.50英镑。在[[#ex-cinema]]的设计中，必须修改几个类？
- [x] 一个：`Booking`，它保存各种票价，并计算一笔预订的价格
- [ ] 两个：`Booking` 和 `Showing`
- [ ] 全部五个
- [ ] 一个也不用：票价存放在各个类之外
::: solution
票价存放在 `Booking.PRICES` 中，只有 `Booking.price` 使用它，所以只有 `Booking` 需要修改——不过，“工作日”意味着价格现在取决于场次的日期，而预订可以通过它的 `showing` 属性得到这个日期。如果票的规则不断增加，可以给每种票各设一个带有 `price(day)` 方法的类（[[object-oriented-programming/polymorphism]]），使 `Booking` 保持小巧；第8道习题做的正是这件事。
:::
:::

::: history
本章的几种技巧有明确的来源。拉塞尔·阿博特（Russell Abbott）1983年在《ACM 通讯》（*Communications of the ACM*）上发表论文《用非形式化的英语描述进行程序设计》，讲述了怎样从非形式化的英语描述的名词和动词中，导出程序的数据类型和操作。肯特·贝克（Kent Beck）和沃德·坎宁安（Ward Cunningham）1989年在 OOPSLA 会议上的论文《面向对象思维的教学实验室》中介绍了 CRC 卡，用它来引导程序员以对象而不是过程的方式思考。20世纪90年代初，面向对象设计有许多互相竞争的图形记法；格雷迪·布奇（Grady Booch）、詹姆斯·朗博（James Rumbaugh）和伊瓦尔·雅各布森（Ivar Jacobson）把他们各自的记法合并成统一建模语言（UML），对象管理组织（Object Management Group）于1997年把它采纳为标准。如今的考试机构和教科书，仍然使用像本章中这样简化了的 UML 类图。
:::

## 接下来学什么

下一章[[object-oriented-programming/an-oop-project]]取一份完整的描述——某学校图书馆的借阅系统——走过本章的每一个步骤，然后继续进行实现和测试，每次一个类。围绕设计的更大的过程，从收集需求到评价成品，是[[software-projects]]的主题，尤其是[[software-projects/requirements-and-analysis]]和[[software-projects/design]]。数据库的设计采用非常相似的方法，只是以实体代替类，并使用带有多重性的联系（[[databases-and-sql]]）。

::: summary
- **名词与动词分析**从问题描述中找出候选的类、属性和方法：舍去系统之外的名词，把单个的值变成属性，合并同义词，把可以推导出来的东西写成计算，只把既有数据*又*有行为的东西保留为类。
- 描述中的规则（“每个座位只能被预订一次”）变成由某一个类的方法守护的**不变量**。
- **类图**表明各个类及其属性和方法，以及它们之间的关系：带有**多重性**（`1`、`0..1`、`*`、`1..*`）的关联线，空心菱形表示聚合，实心菱形表示组合，空心三角形表示继承。
- 逐个类地把类图翻译成代码，编写和测试的顺序要使每个类所依赖的类都已经能用。
- 让每个类有**单一的职责**（高**内聚**），保持低**耦合**，把每个方法放在拥有所需信息的类中（**信息专家**），**命令，而不要询问**，并避免 `a.b.c.do()` 这样的长链。
- **CRC 卡**通过表演情景来探索设计；用完整性、内聚、耦合、不变量、可能的变化会波及多远以及简洁性来评判设计。
:::

## 习题

::: exercise 宠物诊所的名词 {level=1}
对下面的描述进行名词与动词分析，列出候选类，并为每个类写出两个属性和一个方法：“*某宠物诊所登记宠物。每只宠物有名字、物种和一位主人，主人有姓名和电话号码。兽医记录每次就诊的日期、原因和费用。接待员可以列出某只宠物的各次就诊，并查出某位主人总共花了多少钱。*”
::: solution
名词：诊所、宠物、名字、物种、主人、电话号码、兽医、就诊、日期、原因、费用、接待员、总额。舍去*兽医*和*接待员*（系统的使用者）。*名字*、*物种*、*电话号码*、*日期*、*原因*和*费用*是属性；*总额*是计算出来的。候选类有：

- `Pet`（宠物）：`name`、`species`（以及对主人的引用和就诊列表）；方法 `visits()` 或 `add_visit(visit)`。
- `Owner`（主人）：`name`、`phone`；方法 `total_spent()`，把他所有宠物的各次就诊费用加起来。
- `Visit`（就诊）：`date`、`reason`、`cost`；用于列出就诊情况的方法 `__str__`。
- `Surgery`（诊所）：宠物列表和主人列表；方法 `register(pet)`。

一位主人有一只或多只宠物（`1` 对 `1..*`）；一只宠物有任意多次就诊（组合）。`total_spent` 应当放在 `Owner` 中，因为能够到达所有相关宠物的对象是主人。
:::
:::

::: exercise 读懂多重性 {level=1}
某类图中有 `Teacher 1 —— 0..* TutorGroup` 和 `TutorGroup 1 —— 1..30 Student`（教师、辅导小组、学生）。(a) 辅导小组可以没有教师吗？(b) 教师可以没有辅导小组吗？(c) 如果一位教师有 $3$ 个小组，他通过辅导小组最多能负责多少名学生？(d) 一名学生可以在两个辅导小组中吗？
::: solution
(a) 不可以：每个辅导小组恰好有 `1` 位教师。(b) 可以：`0..*` 允许零个。(c) $3 \times 30 = 90$。(d) 不可以：第二条线在辅导小组一端的 `1` 表示，每名学生恰好与一个辅导小组相联系。
:::
:::

::: exercise 该放在哪里？ {level=1}
在电影院的设计中，下面每个方法应当属于哪个类？(a) `running_time_text()`，给出“1小时44分”；(b) `seat_exists(label)`，判断座位是否存在；(c) `refund(booking_ref)`，取消一笔预订并释放它的座位；(d) `showings_of(film_title, day)`，某部电影某天的各个场次。
::: solution
(a) `Film`：它有 `minutes`。(b) `Screen`：它知道自己的座位。(c) `Showing`：这笔预订的座位必须从场次的已占用集合中删除，预订本身必须从场次的列表中删除——两者都是场次的数据。（电影院可以提供一个方便的方法，先找到正确的场次，再调用它的方法。）(d) `Cinema`：只有电影院知道所有的场次。
:::
:::

::: exercise 停车场的 CRC 卡 {level=2}
“*某多层停车场有若干层，每层有编了号的车位。汽车进入时，道闸发出一张记有进入时间的停车票。离开时，司机按每小时1.50英镑付费，不足一小时按一小时计，每天最多12英镑。*”为 `CarPark`（停车场）、`Level`（楼层）和 `Ticket`（停车票）写出 CRC 卡（用表格表示），并表演情景“一辆汽车在09:10进入，在11:40离开”。司机付多少钱？由哪个类计算？
::: solution
| CarPark | |
|---|---|
| 知道自己的各个楼层；发出停车票；统计空车位 | Level、Ticket |

| Level | |
|---|---|
| 知道自己的编号和车位；找出一个空车位；把车位标记为占用或空闲 | — |

| Ticket | |
|---|---|
| 知道进入时间和车位；根据离开时间计算费用 | — |

情景：停车场向各个楼层询问空车位，把它标记为占用，并创建进入时间为09:10的 `Ticket`。离开时，停车场把离开时间告诉停车票；停车票算出时长为2小时30分，不足一小时按一小时计，即3小时，所以费用是 $3 \times £1.50 = £4.50$（低于12英镑的上限）。然后停车场让楼层释放该车位。费用由 `Ticket` 计算，因为它保存着进入时间——它是信息专家。
:::
:::

::: exercise 设计中的坏味道 {level=2}
下面是某学校作业系统的一部分。指出三个设计问题，并说明每个问题你会怎样改正。

```python
class HomeworkSystem:
    def __init__(self):
        self.students = {}        # 姓名 -> {"form": ..., "submitted": [...]}
        self.tasks = {}           # 标题 -> {"due": ..., "subject": ...}

    def submit(self, name, title, day): ...
    def is_late(self, name, title, day): ...
    def tasks_for_subject(self, subject): ...
    def student_report(self, name): ...
    def send_reminder_emails(self): ...
    def print_timetable(self): ...
```
::: solution
1. **一个类什么都做**（低内聚）：提交、迟交规则、报告、电子邮件和课程表是互不相关的工作。应当拆分成 `Student`、`Task`、`Submission` 等类，再加上一个单独的 `Reminder`（提醒）服务。
2. **数据放在字典中**，而不是对象中：`self.students[name]["submitted"]` 完全没有类所提供的保护；键名拼错了也不会有任何提示。应当把 `Student` 和 `Task` 写成有属性和方法的类。
3. **行为离开了它的数据**：`is_late` 需要作业的截止日期和提交的日期，所以它属于 `Submission`（它可以引用自己的 `Task`）：`submission.is_late()`。同样，`student_report` 属于 `Student`。而 `print_timetable` 与作业毫无关系；它根本不该放在这个类中。
:::
:::

::: exercise 选课 {level=2 check="5"}
实现类图 `Course 0..* —— 0..* Student`，其中 `Course`（课程）有名称和容量，`Student` 有姓名和课程列表。`Course.enrol(student)` 在学生已经选了这门课或课程已满时返回 `False`，否则**在两端**都记录这一联系，并返回 `True`。设有机器人课（容量为2）和戏剧课（容量为3），让 Ali、Bea、Cam 和 Dot 依次每人先选机器人课、再选戏剧课，最后再试着让 Ali 选一次戏剧课。九次调用中有几次返回 `True`？（填写次数。）
::: solution
```python
class Student:
    def __init__(self, name):
        self.name = name
        self.courses = []

class Course:
    def __init__(self, title, capacity):
        self.title = title
        self.capacity = capacity
        self._students = []

    def enrol(self, student):
        if student in self._students:
            return False
        if len(self._students) >= self.capacity:
            return False
        self._students.append(student)
        student.courses.append(self)
        return True

    def names(self):
        return [s.name for s in self._students]

robotics = Course("机器人", 2)
drama = Course("戏剧", 3)
pupils = [Student(n) for n in ["Ali", "Bea", "Cam", "Dot"]]
results = []
for p in pupils:
    results.append(robotics.enrol(p))
    results.append(drama.enrol(p))
results.append(drama.enrol(pupils[0]))
print(results)
print(robotics.names(), drama.names())
print([c.title for c in pupils[0].courses], len(pupils[3].courses))
print(results.count(True))
```

输出：

```text
[True, True, True, True, False, True, False, False, False]
['Ali', 'Bea'] ['Ali', 'Bea', 'Cam']
['机器人', '戏剧'] 0
5
```

Ali 和 Bea 选了之后，机器人课就满了；Ali、Bea 和 Cam 选了之后，戏剧课也满了；所以 Dot 一门也没选上，而 Ali 第二次选戏剧课被拒绝：共有 $5$ 次成功。双向关联必须在两端保持一致；把两处更新放在**同一个**方法 `enrol` 中进行，就能保证课程的名单上有某个学生，当且仅当这个学生的列表中有该课程。如果别处的代码可以直接往 `student.courses` 中追加，这个保证就不复存在——这也是 `_students` 开头要加下划线的又一个理由。
:::
:::

::: exercise 编写顺序 {level=3 check="4"}
某游戏的各个类之间有如下依赖关系（“X 需要 Y”是指 Y 必须先能用，才能测试 X）：`Game` 需要 `Level` 和 `Player`；`Level` 需要 `Tile` 和 `Enemy`；`Enemy` 需要 `Sprite`；`Player` 需要 `Sprite` 和 `Inventory`；`Inventory` 需要 `Item`。(a) 给出一种顺序，按照它可以逐个编写并测试这些类。(b) 假设在每一“轮”中，任意多名程序员各编写一个类，该类所依赖的类都已完成。完成全部八个类，最少需要几轮？（填写轮数。）
::: solution
(a) 一种可行的顺序：`Tile`、`Sprite`、`Item`、`Enemy`、`Inventory`、`Level`、`Player`、`Game`。每个类都出现在它所需要的一切之后：这就是对依赖关系的拓扑排序，与电影院的那幅图一样。

(b) 第1轮：什么都不需要的类——`Tile`、`Sprite`、`Item`。第2轮：`Enemy`（需要 `Sprite`）和 `Inventory`（需要 `Item`）。第3轮：`Level`（需要 `Tile`、`Enemy`）和 `Player`（需要 `Sprite`、`Inventory`）。第4轮：`Game`。所以需要**4**轮。

不可能更少，因为有这样一条链：`Item` → `Inventory` → `Player` → `Game`。这四个类中的每一个都必须等待前一个完成，所以它们需要四个不同的轮次。一般地，轮数等于**最长的**依赖链上类的个数，而不是类的总数。这又是保持低耦合的一个理由：依赖链短，团队就能并行工作。
:::
:::

::: exercise 票的种类 {level=3 check="5280"}
扩展电影院程序，增加学生票：周一至周四6.50英镑，周五至周日9英镑。不要往 `Booking.PRICES` 中添加，而要编写抽象类 `Ticket`，它有抽象方法 `price(day)`，以及子类 `Adult`（成人）、`Child`（儿童）和 `Student`（学生）。`Booking` 保存日期、`Ticket` 对象的列表，以及顾客是否为会员（会员整笔预订优惠 $10\%$，并向下取整到整便士）。求下面三笔预订的总额：周六的一笔家庭预订（两名成人，一名儿童）；周二由会员为两名学生和一名成人所作的预订；周日的一张学生票。（填写以便士为单位的总额。）
::: solution
```python
from abc import ABC, abstractmethod

class Ticket(ABC):
    @abstractmethod
    def price(self, day):
        """指定日期的票价，单位为便士。"""

class Adult(Ticket):
    def price(self, day):
        return 900

class Child(Ticket):
    def price(self, day):
        return 600

class Student(Ticket):
    def price(self, day):
        return 650 if day in ("周一", "周二", "周三", "周四") else 900

class Booking:
    def __init__(self, day, tickets, member=False):
        self.day = day
        self.tickets = tickets
        self.member = member

    def price(self):
        total = sum(t.price(self.day) for t in self.tickets)
        if self.member:
            total = total * 90 // 100
        return total

family = Booking("周六", [Adult(), Adult(), Child()])
friends = Booking("周二", [Student(), Student(), Adult()], member=True)
weekend = Booking("周日", [Student()])
for b in [family, friends, weekend]:
    print(b.day, b.price())
print(sum(b.price() for b in [family, friends, weekend]))
```

输出：

```text
周六 2400
周二 1980
周日 900
5280
```

$2 \times 900 + 600 = 2400$；$(650 + 650 + 900) \times 0.9 = 1980$；$900$；总额为 $5280$ 便士。每个票类都是自己价格的信息专家；预订则是会员优惠的专家，因为优惠适用于整笔预订。增加一种新票（比如老年票）只需一个新类，而 `Booking` 不用改（[[object-oriented-programming/polymorphism#thm-open]]）。使用以便士为单位的整数和 `* 90 // 100`，能使计算保持精确。
:::
:::
