某学校的软件保存学生和教师的记录。为两者各写一个类，你很快就会发现它们有许多共同之处。两者都有姓名和电子邮件地址；都需要一个描述此人的方法，以及一个求出姓名首字母缩写的方法。学生还有班级和成绩列表；教师还有任教科目。把 `name`、`email`、`describe` 和 `initials` 写两遍很乏味，但真正的问题在后面：当学校决定每个人还需要一个电话号码，或者首字母缩写要加上句点时，两个类都得修改——还有后勤人员的类、访客的类，等等。迟早有人会漏掉一个。

我们想要的，是把共同的部分只写**一次**，然后说“学生是一种人，另外还有这些东西”。这正是**继承**所提供的。在这一章里，你将定义从基类继承属性和方法的子类，用新的属性和方法扩展它们，重写方法来改变它们的行为，同时仍用 `super()` 复用原来的方法，并建立类的层次结构。同样重要的是，你还会学到一种检验，它告诉你什么时候继承才是合适的工具——因为继承也是面向对象程序设计中最常被滥用的特性。

## 子类

::: definition 基类与子类 {#def-subclass}
如果类 `S` **继承**自类 `B`，就称 `S` 为 `B` 的**子类**（也称*派生类*），称 `B` 为 `S` 的**基类**（也称*超类*或*父类*）。在 Python 中写成 `class S(B):`。`S` 的每个对象都拥有 `B` 的所有方法，不必重新编写；子类可以通过增加属性和方法来**扩展** `B`，也可以通过定义自己的同名版本来**重写** `B` 的方法。
:::

::: example 学校里的人 {#ex-school}
编写基类 `Person`，它有姓名、电子邮件地址以及方法 `describe` 和 `initials`；再编写子类 `Student`（有班级和成绩列表）和 `Teacher`（有任教科目），它们各以自己的方式描述自己。每种对象能使用哪些方法？
::: solution
```python
class Person:
    def __init__(self, name, email):
        self.name = name
        self.email = email

    def describe(self):
        return f"{self.name} <{self.email}>"

    def initials(self):
        return "".join(part[0] for part in self.name.split())

class Student(Person):
    def __init__(self, name, email, form):
        super().__init__(name, email)     # 让 Person 设置 name 和 email
        self.form = form
        self.marks = []

    def add_mark(self, mark):
        self.marks.append(mark)

    def describe(self):                   # 重写，并复用基类的版本
        return super().describe() + f"，{self.form}班"

class Teacher(Person):
    def __init__(self, name, email, subject):
        super().__init__(name, email)
        self.subject = subject

    def describe(self):
        return super().describe() + f"，教{self.subject}"

people = [Student("Mia Lopez", "mia@school.example", "10B"),
          Teacher("Omar Haddad", "oh@school.example", "物理"),
          Person("Ines Kim", "ines@school.example")]
for p in people:
    print(p.initials(), "|", p.describe())
mia = people[0]
mia.add_mark(72)
print(mia.marks, mia.name)
print(isinstance(mia, Student), isinstance(mia, Person), isinstance(mia, Teacher))
print(issubclass(Student, Person), issubclass(Person, Student))
print(Student.__mro__)
```

输出：

```text
ML | Mia Lopez <mia@school.example>，10B班
OH | Omar Haddad <oh@school.example>，教物理
IK | Ines Kim <ines@school.example>
[72] Mia Lopez
True True False
True False
(<class '__main__.Student'>, <class '__main__.Person'>, <class 'object'>)
```

这里有许多值得注意的地方。

- **继承来的方法。** `initials` 只写在 `Person` 中，但 `Mia` 和 `Omar` 都能调用它。只要修改一次，每一种人都随之改变。
- **扩展。** `Student` 增加了 `Person` 所没有的属性 `marks` 和方法 `add_mark`。普通的 `Person` 没有 `add_mark`；继承只向下起作用。
- **构造方法与 `super()`。** `Student.__init__` 必须设置学生自己的属性，但不应重复 `Person.__init__` 的工作。`super().__init__(name, email)` 对同一个对象调用基类的 `__init__`，由它设置 `self.name` 和 `self.email`；然后子类再加上 `self.form` 和 `self.marks`。
- **重写。** `Student` 和 `Teacher` 各自定义了自己的 `describe`，对它们的对象来说，它取代了 `Person` 的版本。两者都先调用 `super().describe()`，即基类的版本，再补充一点内容，所以描述中共同的部分仍然只写了一次。
- **“是一个”检查。** `isinstance(mia, Person)` 为 `True`：学生*是一个*人，凡是需要人的地方都可以用学生。`issubclass` 对两个类问同样的问题。
- **方法解析顺序。** `Student.__mro__` 按顺序列出 Python 在学生对象上查找方法时搜索的各个类：先是 `Student`，然后是 `Person`，最后是 `object`。每个 Python 类归根到底都继承自内置类 `object`，它提供了我们在[[object-oriented-programming/attributes-and-methods]]中见过的 `__str__`、`__repr__` 和 `__eq__` 等方法的默认版本。
:::
:::

在类图中，继承画成带空心三角形的箭头，从子类指向基类，可以读作“是一个”：

```text
              +--------------------+
              |       Person       |
              +--------------------+
              | name, email        |
              | describe()         |
              | initials()         |
              +--------------------+
                 ^              ^
                / \            / \
                 |              |
     +-----------+------+  +----+---------------+
     |     Student      |  |      Teacher       |
     +------------------+  +--------------------+
     | form, marks      |  | subject            |
     | add_mark()       |  | describe()         |
     | describe()       |  +--------------------+
     +------------------+
```

子类的方框只列出**新增或重写**的内容；其余一切都来自基类。

## Python 怎样找到方法

对某个对象调用方法时，Python 必须决定运行*哪个*版本：是子类自己的，还是从上面某一层继承来的。规则很短，一旦掌握，你就能预测任何层次结构的行为。

::: algorithm 单继承下的方法查找 {#alg-lookup}
设 `obj` 是类 `C` 的实例，查找 `obj.name` 的步骤是：
```text
1. 如果 name 是存放在 obj 自身上的属性，就使用它。
2. 否则，令 K ← C。
3. REPEAT
       IF name 在类 K 的类体中有定义 THEN
           使用这个定义，并停止
       ENDIF
       K ← K 的基类
   UNTIL K 超出 object（层次结构的顶端）
4. 引发 AttributeError。
```
:::

第3步中依次访问的类，就是方法解析顺序 `C.__mro__`。它有两个推论值得仔细叙述。

::: theorem 重写与 `self` {#thm-override}
(a) 如果子类定义了与基类中某个方法同名的方法，那么对子类的对象调用该方法时，运行的是子类的版本，**即使这个调用出自写在基类中的代码**，例如继承来的方法中的 `self.method()`。(b) 在类 `K` 中，`super().method()` 会跳过 `K`，从方法解析顺序中排在 `K` 之后的类开始查找。
:::

::: proof
(a) 在调用 `self.method()` 中，无论进行调用的代码写在哪个类里，`self` 都是实际的对象——子类的一个实例。[[#alg-lookup]]从对象自己的类，也就是子类开始查找，在到达基类之前就找到了那里的重写版本。(b) `super()` 产生一个对象，它在 `self` 上进行同样的查找，但从 `K` 之后开始；所以它找到的是 `K` *上方*最近的定义，也就是被 `K` 重写的那个基类版本（或者基类继承来的版本）。
:::

(a) 这一部分正是继承强大的原因，也是最常使人感到意外的地方。基类可以调用一个以后才由子类来填充的方法。

::: example 有三层类的游戏 {#ex-game}
在某个游戏中，每个 `Character`（角色）都有名字、生命值、值为 $5$ 的 `attack_power`（攻击力）、一个 `take_damage`（受伤）方法和一个 `report`（报告）方法。`Enemy`（敌人）是还会 `growl`（咆哮）的角色。`Goblin`（哥布林）是攻击力为 $8$ 的敌人。`Dragon`（龙）也是敌人，攻击力是普通角色的四倍，它的鳞片使受到的所有伤害减半。`Hero`（英雄）就是普通的角色。预测输出，并说出每次调用运行的是哪个类的方法。

```python
class Character:
    def __init__(self, name, health):
        self.name = name
        self.health = health

    def attack_power(self):
        return 5

    def take_damage(self, amount):
        self.health = max(0, self.health - amount)

    def report(self):
        return f"{self.name}：生命值{self.health}，攻击力{self.attack_power()}"

class Enemy(Character):
    def growl(self):
        return f"{self.name}在咆哮"

class Goblin(Enemy):
    def attack_power(self):
        return 8

class Dragon(Enemy):
    def attack_power(self):
        return super().attack_power() * 4

    def take_damage(self, amount):
        super().take_damage(amount // 2)      # 厚厚的鳞片使所有伤害减半

class Hero(Character):
    pass

hero = Hero("Ash", 50)
gob = Goblin("Grik", 20)
drag = Dragon("Vex", 100)
drag.take_damage(hero.attack_power() * 3)
hero.take_damage(gob.attack_power() + drag.attack_power())
gob.take_damage(25)
for c in [hero, gob, drag]:
    print(c.report())
print(drag.growl())
print([cls.__name__ for cls in Dragon.__mro__])
```
::: solution
输出：

```text
Ash：生命值22，攻击力5
Grik：生命值0，攻击力8
Vex：生命值93，攻击力20
Vex在咆哮
['Dragon', 'Enemy', 'Character', 'object']
```

跟着查找的过程走一遍。

| 调用 | 查找顺序 | 运行的方法 | 结果 |
|---|---|---|---|
| `hero.attack_power()` | Hero、Character | `Character.attack_power` | $5$ |
| `drag.take_damage(15)` | Dragon | `Dragon.take_damage`，它调用 `Character.take_damage(7)` | Vex：$100 - 7 = 93$ |
| `gob.attack_power()` | Goblin | `Goblin.attack_power` | $8$ |
| `drag.attack_power()` | Dragon | `Dragon.attack_power`；`super()` 找到 `Character.attack_power`（Enemy 没有） | $5 \times 4 = 20$ |
| `hero.take_damage(28)` | Hero、Character | `Character.take_damage` | Ash：$50 - 28 = 22$ |
| `gob.take_damage(25)` | Goblin、Enemy、Character | `Character.take_damage` | Grik：$\max(0, -5) = 0$ |
| `c.report()` | ……、Character | `Character.report` | 如输出所示 |
| `drag.growl()` | Dragon、Enemy | `Enemy.growl` | `Vex在咆哮` |

关键的一行在 `report` 里面，它只在 `Character` 中写了一次。它调用 `self.attack_power()`。对哥布林来说，`self` 是 `Goblin`，所以根据[[#thm-override]](a)，查找从 `Goblin` 开始，找到了重写的方法：报告中写的是 `攻击力8`。对龙来说，报告中写的是 `攻击力20`。基类并不需要知道哥布林或龙的存在。还要注意，`Dragon.attack_power` 调用 `super().attack_power()`，由于 `Enemy` 没有定义这个方法，查找继续进行到 `Character`（规则的 (b) 部分）。
:::
:::

下图画出了[[#ex-game]]的层次结构，从每个类画一个箭头指向它的基类。从 `Dragon` 开始运行广度优先搜索，会沿着箭头向上走，访问各个类的顺序与 Python 查找方法的顺序完全一致。

::: widget graph
nodes: object@3,4; Character@3,3; Hero@1,2; Enemy@5,2; Goblin@4,1; Dragon@6,1
edges: Character>object; Hero>Character; Enemy>Character; Goblin>Enemy; Dragon>Enemy
algorithm: bfs
start: Dragon
caption: 一个类的层次结构，每个箭头从子类指向它的基类（“是一个”）。从 Dragon 开始单步执行搜索：它依次访问 Dragon、Enemy、Character、object——这就是方法解析顺序。把起点改为 Hero 或 Goblin。注意 Hero 和 Goblin 从不互相访问：一个类只从它上方的类继承，绝不从它的兄弟类继承。
:::

::: warning 忘了调用基类的构造方法
如果子类定义了自己的 `__init__`，Python 就**只**运行它；基类的 `__init__` 不会自动调用。

```python
class Person:
    def __init__(self, name):
        self.name = name

class Student(Person):
    def __init__(self, name, form):
        self.form = form          # 忘了 super().__init__(name)

s = Student("Mia", "10B")
print(s.form)
print(s.name)
```

输出：

```text
10B
Traceback (most recent call last):
  ...
AttributeError: 'Student' object has no attribute 'name'
```

这个学生从未得到 `name`，因为创建它的代码在 `Person.__init__` 中，而那段代码根本没有运行。每个子类的 `__init__` 都应当调用 `super().__init__(…)`，并传入基类需要的实参，通常把它写在第一行。（像上面的 `Hero` 那样完全没有定义 `__init__` 的子类，直接继承基类的 `__init__`。）
:::

::: quiz
`Goblin` 重写了 `attack_power`，而 `Character.report` 调用 `self.attack_power()`。`Goblin("Grik", 20).report()` 显示的攻击力是多少？
- [ ] $5$，因为 `report` 写在 `Character` 中，所以它调用 `Character.attack_power`
- [x] $8$，因为 `self` 是哥布林，所以查找从 `Goblin` 开始
- [ ] 它会引发错误，因为 `Goblin` 中没有定义 `report`
- [ ] $40$，因为两个版本都会运行
::: solution
运行哪个版本的 `self.attack_power()`，并不取决于方法*写*在哪里，而取决于实际对象的类。`self` 是 `Goblin`，查找从 `Goblin` 开始，重写的方法返回 $8$（[[#thm-override]]）。`report` 本身则是从 `Goblin` 向上查找，直到 `Character` 才找到的。
:::
:::

## 类的层次结构

真实的程序常常有更深的层次结构。Python 自己的异常就构成了一个：`ZeroDivisionError` 是 `ArithmeticError` 的子类，后者是 `Exception` 的子类，`Exception` 又是 `BaseException` 的子类。这就是为什么 `except ArithmeticError:` 也能捕获除以零的错误，为什么 `except Exception:` 几乎能捕获一切——`except` 子句捕获所写的类*及其所有子类*，因为 `ZeroDivisionError` **是一个** `ArithmeticError`。你可以用同样的方法定义自己的异常。

::: example 一族异常 {#ex-exceptions}
图书馆程序可能以几种方式出错：读者可能已经借满了三本书，或者要借的书不在书架上。为每种情况定义一个异常类，两者都继承自同一个 `LibraryError`，并展示一段调用代码，它对其中一种作特别处理，而用单独一个 `except` 处理图书馆的其他所有问题。

```python
class LibraryError(Exception):
    """图书馆程序中所有问题的基类。"""

class LoanLimitError(LibraryError):
    pass

class NotOnShelfError(LibraryError):
    pass

def lend(title, loans, shelf):
    if len(loans) >= 3:
        raise LoanLimitError("已经借了3本书")
    if title not in shelf:
        raise NotOnShelfError(f"{title!r}不在书架上")
    shelf.remove(title)
    loans.append(title)

shelf = ["沙丘", "爱玛", "艾凡赫", "吉姆", "米德尔马契"]
loans = []
for title in ["沙丘", "宠儿", "爱玛", "吉姆", "艾凡赫"]:
    try:
        lend(title, loans, shelf)
        print("借出", title)
    except NotOnShelfError as e:
        print("抱歉：", e)
    except LibraryError as e:
        print("拒绝：", e, "-", type(e).__name__)
print(loans, issubclass(LoanLimitError, Exception))
```
::: solution
输出：

```text
借出 沙丘
抱歉： '宠儿'不在书架上
借出 爱玛
借出 吉姆
拒绝： 已经借了3本书 - LoanLimitError
['沙丘', '爱玛', '吉姆'] True
```

这些异常类的类体中，除了文档字符串或 `pass`，不需要任何东西：它们需要的一切（保存信息、输出信息）都继承自 `Exception`。Python 按顺序尝试各个 `except` 子句，使用第一个满足“这个异常**是一个**该类的实例”的子句。`'宠儿'` 引发 `NotOnShelfError`，由第一个子句捕获。最后一次请求引发 `LoanLimitError`；它不是 `NotOnShelfError`，但它是 `LibraryError`，所以由第二个子句捕获。程序以后的版本可以增加 `MemberSuspendedError(LibraryError)`，这段调用代码不作任何修改就能正确处理它。[[object-oriented-programming/an-oop-project]]中的项目用的正是这种模式。
:::
:::

下图先把三个游戏对象按类归类，再按基类归类。每个对象恰好属于一个类，每个类恰好有一个基类，所以这两步都是函数（映射）；沿着一个箭头再接着走下一个箭头，就能看出在基类这一层，每个对象*是什么*。

::: widget mapping
domain: ash; grik; vex
codomain: Hero; Goblin; Dragon
map: ash>Hero; grik>Goblin; vex>Dragon
then: Hero>Character; Goblin>Enemy; Dragon>Enemy
target: Character; Enemy
caption: 对象（左）是它们的类（中）的实例，而每个类是其基类（右）的子类。复合箭头表明 grik 和 vex 都是 Enemy 对象，所以为敌人编写的代码对两者都能工作。把 grik 的箭头拖到 Dragon：右边什么变了，什么没变？
:::

当各个类确实共享行为，而子类确实是特殊情况时，层次结构才值得建立。有两个习惯有助于使它保持健康。

1. **把每个属性和方法放得尽可能高，但不要过高。** `name` 属于 `Person`，因为每个人都有姓名；`marks` 属于 `Student`，因为只有学生才有成绩。如果基类中的某个方法只对一部分子类有意义，就说明层次结构有问题。
2. **让层次结构保持浅。** 两三层很常见；五六层就很难看懂，因为要理解一个类，就得读它的所有祖先。

Python 还允许**多重继承** `class C(A, B):`，即一个类有不止一个基类。这时方法解析顺序把两者都包括在内，其顺序由 Python 计算，使每个类都排在它的基类之前。多重继承用于小小的“混入”（mixin）类，每个混入类增加一种能力；但它使程序难以推断得多，许多语言，包括 Java，都不允许普通的类使用它。在本课程中你用不到它。

## 什么时候适合用继承

继承是一种很强的关系。子类继承*一切*——每个方法，包括将来添加到基类中的方法——而使用基类的代码会在不知情的情况下拿到子类的对象。所以，值得有一种检验来判断继承是否合适。

第一种检验就在字面上：继承描述的是**“是一个”**关系。学生*是一个*人；哥布林*是一个*敌人；`ZeroDivisionError` *是一个* `ArithmeticError`。汽车*有一个*发动机，但它*不是*发动机，所以，尽管汽车可能会用到发动机的某些方法，写 `class Car(Engine)` 仍然是错误的。“有一个”关系要用**组合**来建立：汽车对象把一个发动机对象作为属性保存（[[object-oriented-programming/composition]]）。

然而，单凭字面可能会产生误导。芭芭拉·利斯科夫（Barbara Liskov）给出了精确的说法。

::: theorem 里氏替换原则 {#thm-lsp}
如果凡是用类 `B` 的对象能正确工作的程序，改用类 `S` 的对象后仍能正确工作，那么 `B` 的子类 `S` 就是对继承的**正确**使用。特别地，重写的方法至少必须接受基类方法所接受的一切，并且必须遵守基类方法就其结果和对象状态所作的每一项承诺。
:::

这是一条设计规则，而不是 Python 会检查的东西：子类违反了它，Python 照样会运行。下面的经典例子说明，日常语言中的“是一个”仍然可能通不过检验。

::: example 正方形是矩形吗？ {#ex-square}
在数学中，每个正方形都是矩形，所以写 `class Square(Rectangle)` 似乎很自然。`Rectangle` 有 `set_width` 和 `set_height`；为了使正方形始终是正方形，`Square` 重写了这两个方法，使每个方法都同时设置两条边。下面有一个为矩形编写的函数。对每个类，它返回什么？

```python
class Rectangle:
    def __init__(self, width, height):
        self.width = width
        self.height = height

    def set_width(self, w):
        self.width = w

    def set_height(self, h):
        self.height = h

    def area(self):
        return self.width * self.height

class Square(Rectangle):
    def __init__(self, side):
        super().__init__(side, side)

    def set_width(self, w):       # 使各边保持相等
        self.width = w
        self.height = w

    def set_height(self, h):
        self.width = h
        self.height = h

def stretch(rect):
    """把任意矩形变成宽 5、高 4，并返回它的面积。"""
    rect.set_width(5)
    rect.set_height(4)
    return rect.area()

print(stretch(Rectangle(1, 1)))
print(stretch(Square(1)))
```
::: solution
输出：

```text
20
16
```

对矩形来说，把宽设为 $5$、高设为 $4$，面积是 $20$，正如函数的文档字符串所承诺的那样。对正方形来说，`set_height(4)` 又把宽改回了 $4$，所以面积是 $16$。这个函数对每个 `Rectangle` 都正确，对 `Square` 却是错的，所以 `Square` 违反了替换原则：`Rectangle.set_width` 承诺“宽改变，而高不变”，`Square.set_width` 却没有遵守这个承诺。

问题不在正方形，而在**可变的**矩形。正方形是两条边永远不能分别设置的矩形，而如果 `Rectangle` 类的接口包括单独改变一条边，它所描述的就是正方形做不到的事。有两种好的改法：一是让图形不可变（没有设值方法；“改变”一个图形就是创建一个新图形），这时 `Square(Rectangle)` 就没有问题；二是给两个类一个共同的基类 `Shape`，其中只有两者都支持的方法，例如 `area` 和 `perimeter`，让 `Square` 和 `Rectangle` 成为兄弟，而不是父子。
:::
:::

第二个通不过检验的继承例子在实践中很常见：`class Stack(list)`。它省去了编写 `push` 和 `pop` 的工夫，但也继承了 `insert`、`sort`、下标访问以及几十个其他列表方法，所以拿到“栈”的代码可以改变它的中间部分，这个栈也就无法再承诺后进先出的行为。栈*使用*列表；它并不是列表。[[object-oriented-programming/composition]]会介绍更好的设计。

::: quiz
下面哪一对最适合使用继承（子类，基类）？
- [ ] `Wheel`（车轮）, `Bicycle`（自行车）
- [x] `ElectricCar`（电动汽车）, `Car`（汽车）
- [ ] `Car`（汽车）, `Engine`（发动机）
- [ ] `Playlist`（播放列表）, `Song`（歌曲）
::: solution
电动汽车*是一种*汽车：能对汽车做的一切事情（驾驶它、停放它、查它的牌照），都能对电动汽车做，而电动汽车还增加了电池电量之类的东西。车轮是自行车的*一部分*，汽车*有一个*发动机，播放列表*包含*歌曲：这些都是“有一个”关系，应当用组合来描述。一个有用的检查方法是把句子大声说出来：“每个 `ElectricCar` 都是一个 `Car`”是对的；“每个 `Car` 都是一个 `Engine`”则不对。
:::
:::

::: history
继承是 Simula 67 的思想之一：在这种语言中，一个类可以声明为另一个类的“前缀”，这样第二个类一开始就拥有第一个类中的一切。Smalltalk 把类的层次结构放在中心位置：每个类，包括数和布尔值，都位于同一棵以类 `Object` 为根的树中，就像每个 Python 类都在 `object` 下面一样。到20世纪80年代，继承常常仅仅被用来复用代码，结果造成了脆弱的程序。1987年，芭芭拉·利斯科夫在 OOPSLA 会议上作了题为《数据抽象与层次》的主题演讲，主张凡是需要超类型的地方，都必须能够使用它的子类型；后来她与周以真（Jeannette Wing）一起给出了这一思想的精确形式，它也就被称为里氏替换原则。利斯科夫因在数据抽象和程序设计语言方面的工作，获得了2008年的图灵奖。
:::

## 接下来学什么

重写只是故事的一半。另一半是*使用*层次结构的代码：一个循环遍历由各种角色组成的列表，对每个角色调用 `report()`，而不关心它是哪一种。这就是**多态**，即[[object-oriented-programming/polymorphism]]的主题；那里还会讲到抽象基类，它使基类能够坚持要求每个子类都提供某些方法。然后，[[object-oriented-programming/composition]]给出在“有一个”关系中代替继承的办法，以及在两者之间作选择的指导。Python 的异常层次结构会再次出现在[[programming-techniques/error-handling]]中。

::: summary
- `class S(B):` 使 `S` 成为**基类** `B` 的**子类**：`S` 继承 `B` 的每个方法，可以用新的属性和方法来**扩展**它，也可以**重写**方法。
- 子类的 `__init__` 应当调用 `super().__init__(…)`，否则基类的属性永远不会被创建。在重写的方法中，`super().method()` 调用基类的版本。
- Python 查找方法时，先搜索对象的类，再搜索它的基类，依此类推，直到 `object`——这就是**方法解析顺序**（`C.__mro__`）。
- 即使调用 `self.method()` 写在基类中，运行的也是重写的方法，因为查找从实际对象的类开始。
- 对 `B` 及其所有子类的对象，`isinstance(obj, B)` 都为真；`except B:` 也捕获它的所有子类。
- 只对**“是一个”**关系使用继承，并检查是否符合**里氏替换原则**：凡是用 `B` 能工作的程序，用 `S` 也必须能工作。正方形与矩形、栈与列表是经典的反例。
- 用从子类指向基类的空心三角形箭头画继承；让层次结构保持浅，并把每个特性放在它应在的最高位置。
:::

## 习题

::: exercise 动物的叫声 {level=1}
预测输出。

```python
class Animal:
    def __init__(self, name):
        self.name = name

    def sound(self):
        return "……"

    def speak(self):
        return self.name + "说：" + self.sound()

class Cow(Animal):
    def sound(self):
        return "哞"

class Fish(Animal):
    pass

for a in [Cow("Daisy"), Fish("Nemo"), Animal("Thing")]:
    print(a.speak())
```
::: solution
输出：

```text
Daisy说：哞
Nemo说：……
Thing说：……
```

三个对象使用的都是继承来的 `speak`。在它里面，对奶牛来说 `self.sound()` 找到 `Cow.sound`，因为查找从对象自己的类开始；`Fish` 没有重写 `sound`，所以鱼使用 `Animal.sound`。
:::
:::

::: exercise 是一个，还是有一个？ {level=1}
对下面每一对，说出它们的关系是“是一个”（可能适合继承）还是“有一个”（使用组合）：(a) `Manager`（经理）和 `Employee`（员工）；(b) `Library`（图书馆）和 `Book`（书）；(c) `Triangle`（三角形）和 `Shape`（图形）；(d) `Keyboard`（键盘）和 `Computer`（计算机）；(e) `PremiumMember`（高级会员）和 `Member`（会员）；(f) `Classroom`（教室）和 `Desk`（课桌）。
::: solution
(a) 经理*是一个*员工：`Manager(Employee)`。(b) 图书馆*有*书。(c) 三角形*是一个*图形：`Triangle(Shape)`。(d) 计算机*有一个*键盘。(e) 高级会员*是一个*会员：`PremiumMember(Member)`——前提是普通会员能做的一切，高级会员也都能做。(f) 教室*有*课桌。对于“是一个”的情形，替换原则是最后一道检查：能对员工做的任何事，对经理也必须行得通。
:::
:::

::: exercise 找出错误 {level=1}
这个程序在最后一行因 `AttributeError: 'Student' object has no attribute 'name'` 而崩溃。解释原因并改正它。

```python
class Person:
    def __init__(self, name):
        self.name = name

class Student(Person):
    def __init__(self, name, form):
        self.form = form

s = Student("Mia", "10B")
print(s.name)
```
::: solution
`Student` 定义了自己的 `__init__`，所以 Python 只运行它，而 `Person.__init__`——唯一设置 `self.name` 的代码——从未运行。在 `Student.__init__` 的第一行加上 `super().__init__(name)`。这样程序就输出 `Mia`。
:::
:::

::: exercise 储蓄账户 {level=2}
设 `Account` 类有只读特性 `balance`，以及带检查的 `deposit` 和 `withdraw` 方法（如[[object-oriented-programming/encapsulation]]所述）。编写子类 `SavingsAccount`，它有利率 `rate`（默认为 $0.03$）、一个把当前余额的利息存入账户的方法 `add_interest()`，以及一个最多允许取款两次的 `withdraw`（指每月两次——你不必处理月份）。用 $200$ 开户，加上利息，取出 $50$ 和 $20$，然后试着取出 $10$。余额是多少？
::: solution
```python
class Account:
    def __init__(self, owner, balance=0):
        self.owner = owner
        self._balance = balance

    @property
    def balance(self):
        return self._balance

    def deposit(self, amount):
        if amount <= 0:
            raise ValueError("存款金额必须为正")
        self._balance += amount

    def withdraw(self, amount):
        if amount <= 0:
            raise ValueError("取款金额必须为正")
        if amount > self._balance:
            raise ValueError("余额不足")
        self._balance -= amount

class SavingsAccount(Account):
    def __init__(self, owner, balance=0, rate=0.03):
        super().__init__(owner, balance)
        self.rate = rate
        self.withdrawals_this_month = 0

    def add_interest(self):
        self.deposit(round(self._balance * self.rate, 2))

    def withdraw(self, amount):
        if self.withdrawals_this_month >= 2:
            raise ValueError("每月只能取款2次")
        super().withdraw(amount)
        self.withdrawals_this_month += 1

s = SavingsAccount("Zara", 200)
s.add_interest()
s.withdraw(50)
s.withdraw(20)
try:
    s.withdraw(10)
except ValueError as e:
    print("已拒绝：", e)
print(s.balance, s.withdrawals_this_month)
```

输出：

```text
已拒绝： 每月只能取款2次
136.0 2
```

$200$ 按 $3\%$ 计算的利息是 $6$，余额成为 $206$；两次取款后剩下 $136$。重写的 `withdraw` 加上自己的检查，然后调用 `super().withdraw(amount)`，所以基类的检查（金额为正、余额足够）仍然有效。它只在基类的方法成功**之后**才计入这次取款；如果基类引发了异常，计数就保持不变。

`SavingsAccount` 能通过替换检验吗？需要 `Account` 并取款三次的程序，遇到储蓄账户就会失败。这是否可以接受，取决于 `Account.withdraw` 承诺了什么：如果它的文档说，它可能因账户规则方面的原因而拒绝取款，子类就遵守了承诺；如果它承诺只要余额足够就会成功，子类就违背了承诺。
:::
:::

::: exercise 谁调用了谁？ {level=2}
预测输出的四行。对每一行，列出运行了哪些方法。

```python
class A:
    def f(self):
        return "A.f"
    def g(self):
        return "A.g 调用 " + self.f()

class B(A):
    def f(self):
        return "B.f"

class C(B):
    def g(self):
        return "C.g 然后 " + super().g()

print(A().g())
print(B().g())
print(C().g())
print(C().f())
```
::: solution
输出：

```text
A.g 调用 A.f
A.g 调用 B.f
C.g 然后 A.g 调用 B.f
B.f
```

第1行：运行 `A.g`，然后运行 `self.f()`，其中 `self` 是 `A`：即 `A.f`。第2行：`B` 没有 `g`，所以运行 `A.g`，但 `self` 是 `B`，所以 `self.f()` 找到 `B.f`。第3行：运行 `C.g`；`super().g()` 从排在 `C` 之后的类开始查找，即先 `B` 后 `A`，找到 `A.g`；在它里面，`self` 仍然是那个 `C` 对象，`self.f()` 先查 `C`，再查 `B`，找到 `B.f`。第4行：`C` 没有 `f`，所以是 `B.f`。
:::
:::

::: exercise isinstance 练习 {level=2 check="4"}
设有 `class Vehicle`、`class Car(Vehicle)`、`class Van(Vehicle)` 和 `class ElectricCar(Car)`，并且 `e = ElectricCar()`，`v = Van()`。下面有几个为 `True`？（填写个数。）

`isinstance(e, Car)`、`isinstance(e, Vehicle)`、`isinstance(e, Van)`、`isinstance(v, Car)`、`type(e) == Car`、`issubclass(ElectricCar, Vehicle)`、`issubclass(Vehicle, Car)`、`isinstance(v, object)`
::: solution
有 $4$ 个为真：`isinstance(e, Car)`、`isinstance(e, Vehicle)`、`issubclass(ElectricCar, Vehicle)` 和 `isinstance(v, object)`。为假的有：`e` 不是 Van（厢式货车）；`v` 不是 Car（兄弟类之间没有关系）；`type(e) == Car` 为假，因为 `type` 给出**确切的**类，即 `ElectricCar`——这就是为什么 `isinstance` 通常是更好的检验；`Vehicle` 也不是 `Car` 的子类（正好相反）。对由这八个检验组成的列表运行 `print`，得到 `[True, True, False, False, False, True, False, True]`。
:::
:::

::: exercise 修补正方形与矩形 {level=3}
重新设计[[#ex-square]]中的图形，使替换原则成立。编写基类 `Shape`，它有方法 `area()`、`perimeter()` 和 `describe()`（它使用另外两个方法，并且只写在 `Shape` 中），再编写子类 `Rectangle`、`Square` 和 `Circle`，它们**没有**设值方法。解释为什么原来的设计通不过检验，而你的设计能通过。
::: solution
```python
import math

class Shape:
    def area(self):
        raise NotImplementedError

    def perimeter(self):
        raise NotImplementedError

    def describe(self):
        return f"{type(self).__name__}：面积 {self.area():.2f}，周长 {self.perimeter():.2f}"

class Rectangle(Shape):
    def __init__(self, width, height):
        self._width = width
        self._height = height

    def area(self):
        return self._width * self._height

    def perimeter(self):
        return 2 * (self._width + self._height)

class Square(Shape):
    def __init__(self, side):
        self._side = side

    def area(self):
        return self._side ** 2

    def perimeter(self):
        return 4 * self._side

class Circle(Shape):
    def __init__(self, radius):
        self._radius = radius

    def area(self):
        return math.pi * self._radius ** 2

    def perimeter(self):
        return 2 * math.pi * self._radius

for s in [Rectangle(5, 4), Square(4), Circle(1)]:
    print(s.describe())
```

输出：

```text
Rectangle：面积 20.00，周长 18.00
Square：面积 16.00，周长 16.00
Circle：面积 3.14，周长 6.28
```

`Shape` 只承诺每个图形都能做到的事：报告自己的面积和周长。`Square` 不再继承一个它无法遵守的承诺（“可以只改变宽而不改变高”），因为没有任何一个类有设值方法，而且 `Square` 是 `Rectangle` 的兄弟，而不是它的孩子。任何为 `Shape` 编写的程序都只使用 `area`、`perimeter` 和 `describe`，每个子类都正确地提供了它们，所以每个子类都可以拿来替换。基类的方法引发 `NotImplementedError`，表明它们必须被重写；[[object-oriented-programming/polymorphism]]会介绍用抽象基类实现的更严格的办法。（不可变的 `Square(Rectangle)`，只需调用 `super().__init__(side, side)`，也能通过检验。）
:::
:::

::: exercise 过桥费 {level=3}
某收费桥对每辆车收取2.50英镑的基本费用；摩托车收基本费用的一半；货车收基本费用，外加从第三根车轴起每根1.75英镑。编写类 `Vehicle`，它有车牌号、`toll()` 方法和给出 `Car AB12 CDE：£2.50` 这种文字的 `__str__`（只在 `Vehicle` 中写一次），再编写子类 `Car`（汽车）、`Motorbike`（摩托车）和 `Lorry`（货车，它还保存车轴数）。每个重写的 `toll` 都必须使用 `super().toll()`，而不是重复写2.50英镑。求一辆汽车、一辆摩托车、一辆五轴货车、另一辆汽车和一辆两轴货车的总费用。
::: solution
```python
class Vehicle:
    BASE_TOLL = 2.50

    def __init__(self, reg):
        self.reg = reg

    def toll(self):
        return Vehicle.BASE_TOLL

    def __str__(self):
        return f"{type(self).__name__} {self.reg}：£{self.toll():.2f}"

class Motorbike(Vehicle):
    def toll(self):
        return super().toll() / 2

class Car(Vehicle):
    pass

class Lorry(Vehicle):
    def __init__(self, reg, axles):
        super().__init__(reg)
        self.axles = axles

    def toll(self):
        return super().toll() + 1.75 * (self.axles - 2)

traffic = [Car("AB12 CDE"), Motorbike("MC07 BKE"), Lorry("LR19 HGV", 5), Car("XY70 ZZZ"), Lorry("LR21 TRK", 2)]
total = 0
for v in traffic:
    print(v)
    total += v.toll()
print(f"合计：£{total:.2f}")
```

输出：

```text
Car AB12 CDE：£2.50
Motorbike MC07 BKE：£1.25
Lorry LR19 HGV：£7.75
Car XY70 ZZZ：£2.50
Lorry LR21 TRK：£2.50
合计：£16.50
```

五轴货车付 $2.50 + 3 \times 1.75 = 7.75$。因为每个子类都建立在 `super().toll()` 之上，提高基本费用只需改一个数，所有价格都会随之变化。`__str__` 只写了一次，并使用 `type(self).__name__` 和 `self.toll()`，所以对每个子类都显示正确的类名和价格。（处理真实的钱时，应像[[object-oriented-programming/attributes-and-methods]]中那样，以便士为单位存成整数；这里使用浮点数只是为了使例子简短。）
:::
:::
