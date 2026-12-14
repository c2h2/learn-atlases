你正在为一个冒险游戏设计角色。游戏中有战士、弓箭手和巫师，继承似乎是理所当然的工具：`class Warrior(Character)`、`class Archer(Character)`、`class Wizard(Character)`。后来设计师们加了一条规则：任何角色都可以拾起任何武器——剑、弓或魔杖——而一次攻击造成多少伤害由武器决定。如果只用继承，你就需要 `SwordWarrior`、`BowWarrior`、`WandWarrior`、`SwordArcher` 等等：三种角色和三种武器，一共九个类。再加上三种盔甲，就是二十七个。更糟的是，战士丢下剑、拾起弓时，就得在游戏中途*改变自己的类*，而这是任何对象都做不到的。

出路在于注意到，角色并不是一种武器。角色**有一件**武器——它本身是一个对象，保存在角色的一个属性中，随时可以换成另一件。像这样用其他对象来构成对象，称为**组合**，它至少与继承同样重要。在这一章里，你将看到怎样用部件拼成对象，称为聚合与组合的两种“有一个”关系有什么区别，为什么组合常常是比继承更好的选择，组合怎样使对象在程序运行时改变自己的行为，以及对象怎样包含同类的其他对象，从而形成树。

## 对象里面的对象

任何属性都可以引用一个对象，包括你自己写的类的对象。组合所需要的就只有这一点。

::: definition 组合与关联 {#def-composition}
**关联**是两个类之间的一种关系，其中一个类的对象保存着对另一个类的对象的引用（或以其他方式使用它们）。如果这种关系是“**有一个**”——一个对象由其他对象构成，这些对象是它的**部件**，保存在它的属性中——就称为一般意义上的**对象组合**。整体提供自己的接口，并通过调用部件的方法来完成自己的一部分工作，这称为**委托**。
:::

::: example 播放列表中的歌曲 {#ex-playlist}
编写类 `Song`（歌名、演唱者、以秒为单位的时长）和保存 `Song` 对象的类 `Playlist`，后者有几个方法，分别用来添加歌曲、求歌曲的数目和总时长、列出某位演唱者的歌曲，以及找出最长的歌曲。把三首歌放进学习用的播放列表，并把其中一首也放进健身用的播放列表，然后改变这首歌的时长。
::: solution
```python
class Song:
    def __init__(self, title, artist, seconds):
        self.title = title
        self.artist = artist
        self.seconds = seconds

    def __str__(self):
        return f"{self.title}（{self.artist}）{self.seconds // 60}:{self.seconds % 60:02d}"

class Playlist:
    def __init__(self, name):
        self.name = name
        self._songs = []                 # Playlist “有” Song

    def add(self, song):
        self._songs.append(song)

    def __len__(self):
        return len(self._songs)          # 委托给列表

    def total_seconds(self):
        return sum(s.seconds for s in self._songs)

    def by_artist(self, artist):
        return [s.title for s in self._songs if s.artist == artist]

    def longest(self):
        return max(self._songs, key=lambda s: s.seconds)

rain = Song("静静的雨", "Mira Vale", 214)
orbit = Song("轨道", "灯笼乐队", 187)
road = Song("漫漫长路", "Mira Vale", 302)
study = Playlist("学习")
gym = Playlist("健身")
for s in [rain, orbit, road]:
    study.add(s)
gym.add(orbit)
print(len(study), study.total_seconds(), study.by_artist("Mira Vale"))
print("最长的是：", study.longest())
orbit.seconds = 190                      # 一个 Song 对象，在两个播放列表中
print(study.total_seconds(), gym.total_seconds())
```

输出：

```text
3 703 ['静静的雨', '漫漫长路']
最长的是： 漫漫长路（Mira Vale）5:02
706 190
```

每个类都照管自己的数据。`Song` 知道怎样输出自己；`Playlist` 知道怎样管理一批歌曲，它向每首歌询问 `seconds` 和 `artist`，而不是自己保存这些数据。`Playlist.__len__` **委托**给里面的列表：播放列表通过询问自己的部件来回答问题。

最后一行表明，播放列表保存的是对歌曲的**引用**，而不是副本（[[object-oriented-programming/classes-and-objects#def-reference]]）。只有一个 `orbit` 对象，两个播放列表都引用它；把它延长 $3$ 秒，两个总时长都会改变。在这里，这正是我们想要的——它们是同一首歌——但这是一个需要有意识地作出的决定，下一节会加以解释。
:::
:::

组合还使程序的形状与问题的形状相吻合。学校有班级，班级有学生，学生有课程表，课程表有课。这些都可以各成一个类，每个对象保存对自己部件的引用。在类图中，关联画成两个方框之间的一条线，两端各标上**多重性**，说明有多少个对象参与：`1`、`0..1`、`*`（任意多个，包括零个）或 `1..*`（至少一个）。

```text
+------------+ 1           * +------------+
|  Playlist  |---------------|    Song    |
+------------+               +------------+
| name       |               | title      |
| add()      |               | artist     |
| longest()  |               | seconds    |
+------------+               +------------+
```

从两个方向读这条线：一个播放列表保存任意多首歌曲。（严格地说，正如上面的例子所示，一首歌也可以在几个播放列表中，所以播放列表那一端也应当是 `*`；类图应当说明程序实际上允许什么。）

## 聚合与组合

当一个对象把另一个对象作为部件时，有一个重要的问题：**部件归谁所有**？它是独立存在、也许会被共享，就像同时在几个播放列表中的一首歌，还是只属于这一个整体、离开整体就没有意义，就像订单中的一行行明细？类图语言 UML 给这两种情况各取了一个名称。

::: definition 聚合与组合（严格意义） {#def-aggregation}
**聚合**是一种“有一个”关系，其中的部件独立于整体而存在：它们可以先于整体创建，可以与其他整体共享，也可以在整体消失后继续存在。例如球队和它的球员，播放列表和它的歌曲。**组合**在严格的 UML 意义上，是整体独占其部件的“有一个”关系：每个部件恰好属于一个整体，通常由整体创建，整体消失后部件就没有意义了。例如订单和它的明细行，房子和它的房间。在类图中，聚合在线的整体一端画空心菱形，组合则画实心菱形。
:::

```text
+--------+ <>----------- +--------+        +--------+ <#>----------- +-----------+
|  Team  | 0..*     0..* | Player |        | Order  | 1          1..* | OrderLine |
+--------+               +--------+        +--------+                 +-----------+
    聚合（空心菱形 <>）                        组合（实心菱形 <#>）
```

在 Python 中，区别体现在**由谁创建部件**，以及**对部件的引用会不会泄漏出去**。聚合的整体通常接收在别处创建的部件（`team.sign(player)`）。组合的整体通常在自己的方法里面自己创建部件，并且绝不把它们交出去让别人修改。

::: example 订单和它的明细行 {#ex-order}
商店的 `Order`（订单）由若干 `OrderLine`（明细行）构成，每行有一种商品、以便士为单位的单价和数量。明细行只作为订单的部件而存在，所以由 `Order.add` 创建它们；`Order` 外面的代码从不创建 `OrderLine`。编写这两个类，并编写方法，求订单的总额以及金额最大的明细行的商品。Rosa 订购了 $6$ 支铅笔，每支 $45$ 便士；一把尺子，$120$ 便士；一个计算器，$899$ 便士；$4$ 块橡皮，每块 $30$ 便士。
::: solution
```python
class OrderLine:
    def __init__(self, product, unit_pence, quantity):
        self.product = product
        self.unit_pence = unit_pence
        self.quantity = quantity

    def total(self):
        return self.unit_pence * self.quantity

class Order:
    def __init__(self, customer):
        self.customer = customer
        self._lines = []

    def add(self, product, unit_pence, quantity=1):
        self._lines.append(OrderLine(product, unit_pence, quantity))

    def total(self):
        return sum(line.total() for line in self._lines)

    def biggest_line(self):
        return max(self._lines, key=lambda line: line.total()).product

o = Order("Rosa")
o.add("铅笔", 45, 6)
o.add("尺子", 120)
o.add("计算器", 899)
o.add("橡皮", 30, 4)
print(o.total(), o.biggest_line())
```

输出：

```text
1409 计算器
```

各行的金额合计为 $270 + 120 + 899 + 120 = 1409$ 便士。整个 `Order` 采用委托：它的总额是每行所报金额之和，而每行计算自己的金额。由于订单自己创建明细行，并把它们保存在私有列表中，任何一行都不可能与别的订单共享，也不可能从外面被改变——这正是严格意义上的组合。如果订单被删除，它的明细行也随之消失，因为没有别的东西引用它们。
:::
:::

在下图中，每个球员属于一支球队，每支球队有几名球员：从球员到球队是多对一的关系。由于这种关系是聚合，球员可以**转到**另一支球队——拖动一个箭头——而不必销毁后重新创建。

::: widget mapping
domain: Ama; Bea; Cyd; Dev; Eli
codomain: 红队; 蓝队; 绿队
map: Ama>红队; Bea>蓝队; Cyd>红队; Dev>绿队; Eli>蓝队
caption: 球员（左）和他们各自效力的球队（右）。每个球员属于一支球队，但一支球队有几名球员，所以这个映射不是单射。把 Dev 转到红队：绿队就没有球员了——映射不再是满射——但每个球员对象仍然存在。在聚合中，部件在整体消失后继续存在；如果是严格的组合，解散一支球队就会连它的球员一起销毁。
:::

::: warning 共享的默认列表
这是 Python 中最常见的错误之一，而且恰恰出现在类保存一批部件的时候：

```python
class Team:
    def __init__(self, name, players=[]):
        self.name = name
        self.players = players

    def sign(self, player):
        self.players.append(player)

reds = Team("红队")
blues = Team("蓝队")
reds.sign("Ama")
blues.sign("Bea")
print(reds.players, blues.players, reds.players is blues.players)
```

输出：

```text
['Ama', 'Bea'] ['Ama', 'Bea'] True
```

默认值只在执行 `def` 那一行时创建**一次**，而不是每次调用函数时都创建。因此，凡是创建时没有给出球员列表的球队，都共享同一个列表；为一支球队签下球员，就等于为所有球队签下了他。标准的改法是用 `None` 作默认值，并在方法里面创建新列表：

```python
    def __init__(self, name, players=None):
        self.name = name
        self.players = [] if players is None else list(players)
```

其中的 `list(players)` 还会为传入的列表制作一份**副本**，使球队拥有自己的列表，调用者以后对原列表所作的改变不会渗透进来。这与[[object-oriented-programming/attributes-and-methods]]中的类属性，是同一个“共享可变对象”的问题。
:::

::: quiz
下面哪一项最适合描述为严格意义上的**组合**（部件属于一个整体，离开整体就没有意义），而不是聚合？
- [ ] 学校和它的教师
- [x] 一局国际象棋和其中记录的各步棋
- [ ] 图书馆和它的读者
- [ ] 购物篮和里面的商品
::: solution
一步记录下来的棋（“第1步，马从 g1 走到 f3”）是某一局特定棋局的一部分，离开它就没有意义：这是组合。教师和读者独立存在，可以转到另一所学校或另一个图书馆；商品无论有没有人放进购物篮，都存在于商店的目录中（购物篮通常保存的是引用商品的*明细行*——对明细行是组合，对商品是聚合）。真实的设计常常在一个类中把两者混合使用。
:::
:::

## 有一个，还是是一个？

[[object-oriented-programming/inheritance]]给出了检验的办法：“是一个”用继承，“有一个”用组合。这个检验之所以重要，是因为两者给出的保证大不相同。子类继承基类的**整个**接口，不管它想不想要。把一个对象作为私有部件保存的类，则**只**公开它自己选择编写的方法。

::: example 实现栈的两种方式 {#ex-stack}
比较两种栈：一种继承自 `list`，另一种里面保存着一个列表。它们各允许做什么？
::: solution
用继承的版本：

```python
class Stack(list):
    def push(self, item):
        self.append(item)

s = Stack()
s.push("A")
s.push("B")
s.insert(0, "Z")          # 允许：Stack 是一个列表……
s.sort(reverse=True)      # ……所以这也允许
print(s.pop(), s)
```

输出：

```text
A ['Z', 'B']
```

`B` 是最后压入的，`pop` 却返回了 `A`：栈唯一的承诺，即后进先出，被它从 `list` 继承来的方法破坏了。用组合的版本：

```python
class Stack:
    def __init__(self):
        self._items = []             # Stack “有一个”列表

    def push(self, item):
        self._items.append(item)

    def pop(self):
        if not self._items:
            raise IndexError("从空栈弹出")
        return self._items.pop()

    def peek(self):
        return self._items[-1]

    def __len__(self):
        return len(self._items)

s = Stack()
s.push("A")
s.push("B")
print(s.pop(), len(s))
s.insert(0, "Z")
```

输出：

```text
B 1
Traceback (most recent call last):
  ...
AttributeError: 'Stack' object has no attribute 'insert'
```

用组合实现的栈恰好提供四种操作，每一种都委托给里面的列表，除此之外什么也没有；没有办法在中间插入。那个列表是实现的细节（[[object-oriented-programming/encapsulation]]），可以换成链表，而使用栈的代码一点也不用改。用继承实现的栈则通不过替换检验：栈做不到（也不应当做到）列表所承诺的一切，所以它不是列表。
:::
:::

::: theorem 组合使接口处于掌控之中 {#thm-composition}
如果类 `W` 在私有属性中保存着类 `P` 的一个对象，并且 `W` 外面的代码只使用 `W` 的公有方法，那么对这个部件所进行的操作，就只有 `W` 的方法中所写的那些。特别地，`P` 的接口发生变化（给 `P` 增加新方法），绝不会改变 `W` 外面的代码能对该部件做的事。
:::

::: proof
`W` 外面的代码只能通过 `W` 的方法接触到这个部件，因为保存它的属性是私有的（按照约定，外面的代码不去碰它；同样的假设见[[object-oriented-programming/encapsulation#thm-invariant]]）。所以，对部件的每个操作都写在 `W` 的某个方法里面。以后给 `P` 增加的方法，不会被 `W` 已有的任何方法调用，所以它不会给外面的代码增加任何能做的事。采用继承（`class W(P)`）时情况正好相反：`P` 的每个公有方法，包括以后增加的，都自动成为 `W` 的公有方法。
:::

这就是为什么《设计模式》的作者们建议：**优先使用对象组合，而不是类继承**。这并不是禁止继承——能通过替换检验的“是一个”关系，例如[[object-oriented-programming/polymorphism]]中的图形，正是继承的用武之地。它是一种默认的选择：拿不准时，就用组合。

## 通过更换部件来改变行为

组合还有第二个很大的优点：部件可以**在程序运行时更换**。与多态结合起来，这使对象不必改变自己的类，就能改变自己的行为。

::: example 角色与武器 {#ex-weapons}
编写武器类 `Sword`（剑：距离不超过 $1$ 时伤害为 $12$，否则为 $0$）、`Bow`（弓：距离不超过 $10$ 时伤害为 $7$，每射一次用掉一支箭，箭用完后就没有伤害）和 `Wand`（魔杖：任何距离的伤害都是 $9$），每个类都有方法 `damage(distance)`。`Character` 有名字和一件武器，它的 `attack` 委托给武器。让 Kai 用剑攻击，换成只有一支箭的弓，然后再换成魔杖。
::: solution
```python
class Sword:
    def damage(self, distance):
        return 12 if distance <= 1 else 0

class Bow:
    def __init__(self, arrows):
        self.arrows = arrows

    def damage(self, distance):
        if self.arrows == 0:
            return 0
        self.arrows -= 1
        return 7 if distance <= 10 else 0

class Wand:
    def damage(self, distance):
        return 9

class Character:
    def __init__(self, name, weapon):
        self.name = name
        self.weapon = weapon            # Character “有一件”武器

    def attack(self, distance):
        dmg = self.weapon.damage(distance)    # 委托给武器
        return f"{self.name}（{type(self.weapon).__name__}），距离{distance}：{dmg}"

kai = Character("Kai", Sword())
print(kai.attack(1))
print(kai.attack(5))
kai.weapon = Bow(arrows=1)             # 在运行时改变行为
print(kai.attack(5))
print(kai.attack(5))
kai.weapon = Wand()
print(kai.attack(30))
```

输出：

```text
Kai（Sword），距离1：12
Kai（Sword），距离5：0
Kai（Bow），距离5：7
Kai（Bow），距离5：0
Kai（Wand），距离30：9
```

Kai 自始至终是同一个 `Character` 对象；改变的只是部件。`attack` 从不询问拿的是哪种武器：鸭子类型（[[object-oriented-programming/polymorphism]]）会选择正确的 `damage` 方法。弓保存着自己的状态，即箭的数目，所以第二次射击没有效果。增加一种新武器，只需一个带有 `damage` 方法的新类，而 `Character` 不用改。这种安排——对象把自己某一方面的行为委托给一个可更换的部件——称为**策略模式**。
:::
:::

数一数类的个数，就能看出随着程序变大，这一点为什么重要。

::: theorem 把独立的选择组合起来 {#thm-count}
如果一个对象结合了 $k$ 个独立的选择，各有 $n_1, n_2, \ldots, n_k$ 个选项，那么给每种搭配都设一个子类，需要 $n_1 \times n_2 \times \cdots \times n_k$ 个类；而让每个选择对应一个部件来组合成对象，只需 $n_1 + n_2 + \cdots + n_k$ 个部件类（外加整体的类）。
:::

::: proof
采用继承时，选项的每种搭配都是一个不同的类，由乘法原理，共有 $n_1 \times n_2 \times \cdots \times n_k$ 种搭配。采用组合时，整体为每个选择保存一个部件；对第 $i$ 个选择，每个选项需要一个类，共 $n_i$ 个类；创建对象时把选定的部件放在一起，就能得到任何一种搭配。总数是 $n_1 + \cdots + n_k$。
:::

对三种角色和三种武器来说，是 $9$ 个类与 $6$ 个类之比；加上三种盔甲，是 $27$ 与 $9$ 之比；再加上四种坐骑（无、马、龙、船），就是 $108$ 与 $13$ 之比。乘积的增长比和快得多。

::: quiz
在[[#ex-weapons]]中，Kai 用弓（只有一支箭）射了两次，然后程序再次运行 `kai.weapon = Bow(arrows=1)`，并在距离 $5$ 处攻击。造成多少伤害？
- [ ] $0$，因为 Kai 已经用掉了他的箭
- [x] $7$，因为新的弓是另一个对象，有自己的箭
- [ ] $12$，因为 Kai 仍然是一开始拿着剑的那个角色
- [ ] 出错，因为角色的武器不能更换两次
::: solution
`Bow(arrows=1)` 创建了一个带有一支箭的**新的**弓对象；那把空弓只是不再被引用而已。Kai 的攻击委托给 `kai.weapon` 现在所引用的对象，所以伤害是 $7$。Kai 自己的类以及除 `weapon` 以外的属性都没有改变——而这正是关键：更换部件就能改变行为。
:::
:::

## 由部件构成的部件

部件自己也可以有部件，依此类推。有时部件甚至可以与整体是**同一种**东西：文件夹里有文件，*也有别的文件夹*；菜单里有菜品，*也有子菜单*；机构里有人员，*也有部门*。让“叶子”类和“容器”类具有同样的方法，代码就能对它们一视同仁——这是多态与组合的结合，称为**组合模式**（composite pattern）。

::: example 文件夹的大小 {#ex-folders}
`File`（文件）有名称和以 KB 为单位的大小。`Folder`（文件夹）有名称和一个内容列表，每一项是 `File` 或 `Folder`。给两个类都编写方法 `size()` 和 `count_files()`，求下图所示的 home 文件夹的大小，以及其中的文件数。
::: solution
```python
class File:
    def __init__(self, name, size):
        self.name = name
        self.size_kb = size

    def size(self):
        return self.size_kb

    def count_files(self):
        return 1

class Folder:
    def __init__(self, name, contents):
        self.name = name
        self.contents = contents          # File 和 Folder 对象

    def size(self):
        return sum(item.size() for item in self.contents)

    def count_files(self):
        return sum(item.count_files() for item in self.contents)

photos = Folder("photos", [File("beach.jpg", 2400), File("cat.jpg", 1800)])
school = Folder("school", [File("essay.docx", 45),
                           Folder("maths", [File("graphs.py", 3), File("notes.txt", 2)])])
home = Folder("home", [photos, school, File("todo.txt", 1)])
print(home.size(), home.count_files())
print(school.size(), photos.count_files())
```

输出：

```text
4251 6
50 2
```

`Folder.size` 向每一项询问大小，并不知道它是文件还是文件夹。文件立刻回答；文件夹则询问*它自己的*各项，如此逐层向下。这是通过对象进行的递归：文件是递归出口，而只要文件夹中每一项的大小都正确，文件夹的大小就正确（[[programming-techniques/recursion]]）。home 中有 $6$ 个文件，共 $2400 + 1800 + 45 + 3 + 2 + 1 = 4251$ KB。
:::
:::

::: widget graph
nodes: home@3,3; photos@1,2; school@3.5,2; todo.txt@5.5,2; beach.jpg@0.3,1; cat.jpg@1.7,1; essay.docx@2.8,1; maths@4.2,1; graphs.py@3.6,0; notes.txt@4.8,0
edges: home>photos; home>school; home>todo.txt; photos>beach.jpg; photos>cat.jpg; school>essay.docx; school>maths; maths>graphs.py; maths>notes.txt
algorithm: dfs
start: home
caption: 把例子中的文件夹画成一棵由对象组成的树；每个箭头从整体指向它的一个部件。从 home 开始单步执行深度优先搜索：它访问对象的顺序，与调用 size() 的顺序相同，先一直走到 photos 的最底层，然后才开始 school。哪些对象回答 size() 时不必调用别的对象？
:::

::: history
优先使用组合的建议，出自埃里希·伽玛（Erich Gamma）、理查德·赫尔姆（Richard Helm）、拉尔夫·约翰逊（Ralph Johnson）和约翰·弗利西德斯（John Vlissides）于1994年出版的《设计模式：可复用面向对象软件的基础》——这四位作者常被称为“四人组”（Gang of Four）。书中整理了有经验的程序员不断重新发现的23种设计，给每一种取了名称，并提出了两条原则：“针对接口编程，而不是针对实现编程”和“优先使用对象组合，而不是类继承”。本章的策略模式和组合模式，就是那23种中的两种。“模式”这一思想本身，借自建筑师克里斯托弗·亚历山大（Christopher Alexander），他在1977年出版的《建筑模式语言》中，描述了城镇和建筑设计中反复出现的解决方案。
:::

## 接下来学什么

现在，把程序设计成一组类所需要的工具，你都已经有了：封装用来保护每个类的数据，继承和多态用于“是一个”的家族，组合用于“有一个”的结构。[[object-oriented-programming/designing-with-classes]]讲怎样把它们用在一起——从问题描述中找出类，画出带有关联、聚合和组合的类图，并评判一个设计。然后，[[object-oriented-programming/an-oop-project]]会构建一个完整的图书馆系统，其中图书馆*有*书和读者，读者*有*借阅记录。[[#ex-folders]]中的文件夹树，就是[[data-structures/trees]]意义上的树，由引用其他结点对象的结点对象构成；链表也是如此（[[data-structures/linked-lists]]）。

::: summary
- **组合**（广义）用保存在属性中的其他对象来构成对象——这是一种**“有一个”**关系。整体把工作**委托**给部件。
- **聚合**：部件独立存在，可以共享（球队的球员）。**组合**（严格意义）：整体拥有自己的部件，通常由它创建，部件与它同生共灭（订单的明细行）。在 UML 中分别用空心菱形和实心菱形表示。
- 属性保存的是引用，所以改变一个共享的部件，对每个保存它的整体都有影响。绝不要使用 `players=[]` 这样的可变默认值；应使用 `None`，并创建新列表。
- 关系是“有一个”时，优先使用组合：用组合实现的类只公开自己编写的方法，而子类会继承基类的整个接口（`Stack(list)` 允许 `insert`）。
- 部件可以**在程序运行时更换**，从而改变对象的行为（策略模式）；$k$ 个独立的选择需要 $n_1 + \cdots + n_k$ 个部件类，而不是 $n_1 \times \cdots \times n_k$ 个子类。
- 如果容器的部件可以是同一种容器，就形成一棵树；让叶子和容器具有同样的方法，`size()` 这样的递归调用就能在整棵树上工作（组合模式）。
:::

## 习题

::: exercise 汽车和它的发动机 {level=1}
预测输出。

```python
class Engine:
    def __init__(self, power):
        self.power = power
        self.running = False

    def start(self):
        self.running = True

class Car:
    def __init__(self, model, power):
        self.model = model
        self.engine = Engine(power)

    def start(self):
        self.engine.start()

    def describe(self):
        state = "运转中" if self.engine.running else "已熄火"
        return f"{self.model}，{self.engine.power} kW，{state}"

a = Car("两厢车", 70)
b = Car("旅行车", 110)
b.start()
b.engine.power = 120
print(a.describe())
print(b.describe())
print(a.engine is b.engine)
```
::: solution
输出：

```text
两厢车，70 kW，已熄火
旅行车，120 kW，运转中
False
```

每个 `Car` 都在 `__init__` 中创建自己的 `Engine`，所以两台发动机是两个独立的对象；启动和调校 `b` 的发动机不影响 `a` 的。`Car.start` 委托给发动机。（从外面写 `b.engine.power = 120`，是越过汽车伸手到它的部件里去，这样做行得通，但绕过了汽车可能想做的检查；用方法 `b.tune(120)` 封装得更好。）
:::
:::

::: exercise 聚合还是组合？ {level=1}
对下面每个“有一个”关系，说明聚合与严格意义的组合哪个更合适，并说明理由：(a) 书和它的各章；(b)（学校里的）班级和它的学生；(c) 银行账户和它的交易历史；(d) 停车场和里面的汽车；(e) 多边形和它的顶点；(f) 群聊和它的成员。
::: solution
(a) 组合：一章属于一本书，离开它就没有意义。(b) 聚合：学生独立存在，而且还属于别的团体。(c) 组合：每笔记录下来的交易都属于那个账户的历史。(d) 聚合：汽车来来往往，没有停车场也照样存在。(e) 通常是组合：这些顶点确定了这个多边形；如果它们是共享的点对象，改变其中一个就会使别的图形变形。(f) 聚合：人可以属于许多群聊，某个群聊消失后，人仍然存在。有些情形两种说法都有道理；重要的是决定由谁创建并拥有部件，然后编写与这个决定一致的代码。
:::
:::

::: exercise 找出错误 {level=1}
类 `Classroom` 的开头是 `def __init__(self, room, pupils=[]): self.room = room; self.pupils = pupils`。创建两个教室时都没有给出学生列表，结果往其中一个教室添加学生，两个教室里都出现了这名学生。解释这个错误并改正它。
::: solution
默认列表 `[]` 只在执行 `def` 语句时创建一次，凡是没有传入 `pupils` 的调用，得到的都是同一个列表对象。因此两个教室共享一个列表。改正如下：

```python
    def __init__(self, room, pupils=None):
        self.room = room
        self.pupils = [] if pupils is None else list(pupils)
```

现在每个教室都得到一个新列表，而传入的列表会被复制，使教室拥有自己的列表。
:::
:::

::: exercise 数一数类 {level=2 check="60"}
某赛车游戏让玩家从 $4$ 种车、$5$ 种发动机和 $3$ 套轮胎中各选一种。(a) 如果每种搭配设一个子类，需要多少个类？(b) 用组合的设计需要多少个部件类？(c) 哪种设计允许玩家在进站时更换轮胎？为什么？（填写 (a) 的答案。）
::: solution
(a) $4 \times 5 \times 3 = 60$ 个类。(b) 由[[#thm-count]]，需要 $4 + 5 + 3 = 12$ 个部件类（如果把车作为整体，则是 $5 + 3 = 8$ 个部件类，外加 $4$ 个车类）。(c) 用组合的设计：车对象在一个属性中保存着一个轮胎对象，进站时把它换成另一个（`car.tyres = Wet()`）。在用继承的设计中，轮胎是车的*类*的一部分，而对象不能在程序运行时改变自己的类。
:::
:::

::: exercise 用组合实现队列 {level=2}
编写类 `Queue`，它在私有属性中保存一个 `collections.deque`（一种类似列表的对象，`append` 和 `popleft` 都很快），并且只提供 `enqueue`（入队）、`dequeue`（出队，队列为空时引发 `IndexError`）、`is_empty` 和 `__len__`。让 Ana、Ben 和 Cal 入队；出队两次；让 Dee 入队；然后让剩下的全部出队。为什么这比 `class Queue(deque)` 更好？
::: solution
```python
from collections import deque

class Queue:
    """先进先出。只提供这四种操作。"""
    def __init__(self):
        self._items = deque()

    def enqueue(self, item):
        self._items.append(item)

    def dequeue(self):
        if not self._items:
            raise IndexError("从空队列出队")
        return self._items.popleft()

    def is_empty(self):
        return len(self._items) == 0

    def __len__(self):
        return len(self._items)

q = Queue()
for name in ["Ana", "Ben", "Cal"]:
    q.enqueue(name)
print(q.dequeue(), q.dequeue(), len(q))
q.enqueue("Dee")
rest = []
while not q.is_empty():
    rest.append(q.dequeue())
print(rest)
```

输出：

```text
Ana Ben 1
['Cal', 'Dee']
```

`deque` 还有 `appendleft`、`pop`、`rotate`、下标访问等等；`Queue(deque)` 会把它们全部继承下来，于是调用者就能插队。组合只公开先进先出的操作（[[#thm-composition]]），而且以后可以把 deque 换成循环数组（[[data-structures/queues]]），不会有任何调用者察觉。
:::
:::

::: exercise 订单总额 {level=2 check="1409"}
使用[[#ex-order]]中的 `Order` 和 `OrderLine` 类，执行 `o.add("铅笔", 45, 6)`、`o.add("尺子", 120)`、`o.add("计算器", 899)` 和 `o.add("橡皮", 30, 4)` 之后，`o.total()` 返回什么？然后给 `Order` 增加方法 `remove(product)`，删除该商品的所有明细行，并说明为什么它应当放在 `Order` 中，而不是放在 `OrderLine` 中。（填写删除之前以便士为单位的总额。）
::: solution
$6 \times 45 + 120 + 899 + 4 \times 30 = 270 + 120 + 899 + 120 = 1409$ 便士。

```python
    def remove(self, product):
        self._lines = [line for line in self._lines if line.product != product]
```

删除一行改变的是明细行的*集合*，而只有订单才保存这个集合；一行并不知道自己在哪个订单中，也不知道还有哪些别的行。一般地，方法应当属于拥有它所改变的数据的那个类。
:::
:::

::: exercise 由菜单组成的菜单 {level=3}
某咖啡馆的菜单包含菜品和分区，而分区又可以包含菜品和更多的分区。编写类 `Dish`（菜品：名称、价格）和 `Section`（分区：标题、项目列表），两者都有 `count()`（菜品的数目）、`cheapest()`（最低价格）和 `lines(indent)`（由用于输出的文字行组成的列表，分区标题用大写字母，每深一层多缩进两个空格）。输出一份英文菜单：主菜 Mains（素咖喱 Veg curry £7.50，鱼肉派 Fish pie £8.25），甜点 Desserts（苹果酥 Apple crumble £3.95，以及一个“冰淇淋”分区 Ice cream，内有香草 Vanilla £2.10和芒果 Mango £2.40），还有直接放在最顶层的小圆面包 Bread roll £0.80。
::: solution
```python
class Dish:
    def __init__(self, name, price):
        self.name = name
        self.price = price

    def count(self):
        return 1

    def cheapest(self):
        return self.price

    def lines(self, indent=0):
        return [" " * indent + f"{self.name} £{self.price:.2f}"]

class Section:
    def __init__(self, title, items):
        self.title = title
        self.items = items            # Dish 和 Section 对象

    def count(self):
        return sum(i.count() for i in self.items)

    def cheapest(self):
        return min(i.cheapest() for i in self.items)

    def lines(self, indent=0):
        out = [" " * indent + self.title.upper()]
        for i in self.items:
            out.extend(i.lines(indent + 2))
        return out

menu = Section("Menu", [
    Section("Mains", [Dish("Veg curry", 7.50), Dish("Fish pie", 8.25)]),
    Section("Desserts", [Dish("Apple crumble", 3.95),
                         Section("Ice cream", [Dish("Vanilla", 2.10), Dish("Mango", 2.40)])]),
    Dish("Bread roll", 0.80)])
print("\n".join(menu.lines()))
print(menu.count(), menu.cheapest())
```

输出：

```text
MENU
  MAINS
    Veg curry £7.50
    Fish pie £8.25
  DESSERTS
    Apple crumble £3.95
    ICE CREAM
      Vanilla £2.10
      Mango £2.40
  Bread roll £0.80
6 0.8
```

`Section` 的每个方法都把各项的答案合并起来，不管它们是哪一种；每个 `Dish` 则直接回答。缩进的加深，是靠在递归中向下传递 `indent + 2` 实现的。对**空的**分区调用 `cheapest` 会崩溃，因为对空序列求 `min` 是错误的：考虑周到的版本会规定空分区意味着什么（也许干脆拒绝创建它）。
:::
:::

::: exercise 更换动力装置 {level=3}
`Car` 有名称、已行驶的里程和一个**动力装置**，动力装置有方法 `cost_pence(km)`（以便士为单位的费用）。编写 `PetrolEngine(litres_per_100km, pence_per_litre)`（汽油发动机：每100 km 油耗的升数，每升价格）和 `ElectricMotor(kwh_per_100km, pence_per_kwh)`（电动机：每100 km 电耗的千瓦时数，每千瓦时价格），以及 `Car.drive(km)`，它增加里程，并通过委托返回费用。一辆货车每 $100$ km 耗油 $8$ 升，每升 $145$ 便士；行驶 $250$ km 后，把它改装成电动的，每 $100$ km 耗电 $20$ kWh，每 kWh 为 $28$ 便士，再行驶 $250$ km。比较两次的费用，并解释为什么这个设计不需要用 `if` 判断动力装置的种类。
::: solution
```python
class PetrolEngine:
    def __init__(self, litres_per_100km, pence_per_litre):
        self.l100 = litres_per_100km
        self.ppl = pence_per_litre

    def cost_pence(self, km):
        return km / 100 * self.l100 * self.ppl

class ElectricMotor:
    def __init__(self, kwh_per_100km, pence_per_kwh):
        self.k100 = kwh_per_100km
        self.ppk = pence_per_kwh

    def cost_pence(self, km):
        return km / 100 * self.k100 * self.ppk

class Car:
    def __init__(self, name, power_unit):
        self.name = name
        self.power_unit = power_unit
        self.km = 0

    def drive(self, km):
        self.km += km
        return self.power_unit.cost_pence(km)

van = Car("货车", PetrolEngine(8, 145))
print(round(van.drive(250)))
van.power_unit = ElectricMotor(20, 28)      # 改装成电动的
print(round(van.drive(250)), van.km)
```

输出：

```text
2900
1400 500
```

汽油：$2.5 \times 8 \times 145 = 2900$ 便士；电：$2.5 \times 20 \times 28 = 1400$ 便士（这些价格是虚构的）。货车自始至终是同一个对象，它的里程从 $250$ km 接着累计到 $500$ km，因为更换的只是部件。`Car.drive` 对它所保存的动力装置调用 `cost_pence`，而每个类提供自己的公式：这是通过部件实现的多态。混合动力装置或氢动力装置，只不过是又一个带有 `cost_pence` 方法的类。
:::
:::
