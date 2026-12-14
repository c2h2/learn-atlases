十年级有两名学生都叫Sam Jones。两人都从图书馆借书，都被罚过留校，都参加同一场数学考试。如果学校的记录只写着“Sam Jones”，就没有人能分清那次留校是谁的，那个考试分数又是谁的。人们的办法是补充细节——“10A班的Sam Jones”“吹小号的那个Sam Jones”——但数据库不会猜。它需要一条规则，每一次、永远都能恰好挑出一条记录。

这条规则就是**键**。在[[databases-and-sql/why-databases]]中，我们把图书馆的电子表格拆成了三张表——`students`、`books` 和 `loans`——并用 `student_id = 1` 这样的标识符把它们连接起来。这一章把这个想法讲得更精确。我们给表的各个部分命名，为每个字段选择数据类型，然后学习把关系数据库维系在一起的三种键：**主键**，标识每一条记录；**外键**，把一条记录与另一张表中的记录联系起来；以及**复合键**，由不止一个字段组成。我们还会用Python中的SQLite，亲眼看看数据库怎样拒绝违反这些规则的数据。

## 表、记录与字段 {#sec-tables}

数据库描述的是现实世界中我们想保存其数据的事物：学生、图书、借阅、商品、患者、比赛。

::: definition 实体与属性 {#def-entity}
**实体**是要存储其数据的一类事物，例如*学生*或*图书*；每一个具体的学生或每一本具体的书是这个实体的一个*实例*。**属性**是每个实例都具有的一项性质，例如学生的名字或图书的页数。
:::

在关系数据库中，每个实体成为一张表。

::: definition 表、记录与字段 {#def-table}
**表**存储关于一个实体的数据。每条**记录**（行）存放一个实例的数据，每个**字段**（列）存放一个属性。一张表中的每条记录都有相同的字段，每个字段存放某一种数据类型的单个值，而且没有两条记录是完全相同的。
:::

不同的书和课程大纲用三套词来称呼同样的东西，全都认识会有帮助：

| 日常用语与GCSE | SQL | 关系理论 |
|---|---|---|
| 表、文件 | 表（table） | 关系（relation） |
| 记录（record） | 行（row） | 元组（tuple） |
| 字段（field） | 列（column） | 属性（attribute） |

“关系”这个词来自最后一列：在数学中，*关系*是元组的集合，而科德的洞见在于，一张数据表恰好就是这样的东西。因为关系是一个*集合*，它的各行的顺序无关紧要，两个完全相同的行就是同一行。这就是上面的定义说没有两条记录完全相同的原因，也是查询从不依赖行以某种特定顺序存储的原因，除非它明确要求某种顺序。

表的结构写成表名，后面用括号列出各个字段，并给主键（定义见下文）加下划线：

$$
\text{students}(\underline{\text{student\_id}},\ \text{first\_name},\ \text{last\_name},\ \text{year},\ \text{form})
$$

下面再次给出图书馆数据库的 `students` 表：

| student_id | first_name | last_name | year | form |
|---|---|---|---|---|
| 1 | Amira | Khan | 10 | 10A |
| 2 | Ben | Okafor | 11 | 11B |
| 3 | Chloe | Martin | 10 | 10B |
| 4 | Dev | Patel | 12 | 12A |
| 5 | Ella | Novak | 11 | 11A |
| 6 | Finn | Walsh | 10 | 10A |
| 7 | Grace | Li | 12 | 12B |
| 8 | Hugo | Silva | 11 | 11B |

它有$8$条记录和$5$个字段。每条记录是一名学生；每个字段是关于每名学生的一项事实。

::: definition 原子值 {#def-atomic}
如果一个字段值是数据库永远不需要再拆开的单个值，它就是**原子的**。如果我们有时想按姓氏排序，或者想在信的开头写“Khan女士”，那么存放 `"Amira Khan"` 的字段就不是原子的；把 `first_name`（名）和 `last_name`（姓）分开存储，每个值就成了原子值。字段也绝不能存放一个由多个值组成的*列表*，例如用 `"103, 107, 105"` 表示一名学生借过的书。
:::

什么算原子值，取决于数据怎样使用：日期通常是一个值，但对一家按区域分拣的快递公司来说，邮政编码可能要拆成两半。经验法则是：只要某个查询会需要一个值的各个部分，就把它拆开。[[databases-and-sql/normalisation]]会把“字段里不放列表”变成第一范式。

## 数据类型 {#sec-types}

每个字段都有**数据类型**，说明它存放哪一种值。选择类型是设计表的一部分：它决定哪些值是允许的，值怎样比较和排序，以及占用多少空间。在考题和其他数据库系统中，你会见到的标准SQL类型包括：

| 类型 | 存放什么 | 例子 |
|---|---|---|
| `INTEGER`（`INT`） | 整数 | `320` |
| `REAL`、`FLOAT`、`DECIMAL(p, s)` | 带小数部分的数；`DECIMAL(6, 2)` 精确存储2位小数，正是金额所需要的 | `12.99` |
| `CHAR(n)` | 恰好$n$个字符的文本 | 用 `CHAR(3)` 存放 `'10A'` |
| `VARCHAR(n)`、`TEXT` | 最多$n$个字符的文本，或任意长度的文本 | `'The Silent Orbit'` |
| `BOOLEAN` | 真或假 | `TRUE` |
| `DATE`、`TIME`、`DATETIME` | 日期和时间 | `'2026-09-02'` |

永远不会用来做算术的字段，即使只包含数字，通常也应该用文本类型。

::: example 选择数据类型 {#ex-types}
一张表记录学生的公交卡，请为每个字段选择数据类型：卡号（总是6位数字，可能以0开头）、姓氏、出生日期、电话号码、本学期乘车次数、卡是否有效，以及以英镑为单位的余额。
::: solution
| 字段 | 类型 | 理由 |
|---|---|---|
| 卡号 | `CHAR(6)` | 它是标识符，不是数量；如果当作数，`012345` 会丢掉开头的零，变成 `12345` |
| 姓氏 | `VARCHAR(40)` | 文本；40个字符是很宽裕的上限 |
| 出生日期 | `DATE` | 日期类型能正确地比较和排序，还可以做日期运算，例如算出年龄 |
| 电话号码 | `VARCHAR(20)` | 含有空格或 `+`，以 `0` 开头，而且没有人会把电话号码相加 |
| 乘车次数 | `INTEGER` | 用于算术的整数计数 |
| 是否有效 | `BOOLEAN` | 只有两个可能的值 |
| 余额 | `DECIMAL(6, 2)` | 金额：恰好两位小数，没有浮点数的舍入误差（[[data-representation]]解释了为什么在浮点数中$0.1 + 0.2$并不恰好等于$0.3$） |

对每个字段要问的问题是：“我们要拿这个值来*做*什么？”——计算、比较、排序，还是只用来显示。
:::
:::

日期值得单独说一说。SQLite没有专门的日期类型；通常的做法，也是本课程采用的做法，是把日期以国际格式 `YYYY-MM-DD`（年-月-日）存成文本。这种格式有一个有用的性质：按字母顺序给文本排序，日期就按时间顺序排好了，因为最重要的部分在最前面。`'2026-09-28' < '2026-10-01'` 作为文本和作为日期都成立；而 `'28/09/2026' < '01/10/2026'` 作为文本不成立，尽管第一个日期更早。

::: warning SQLite对类型很宽松
大多数数据库系统会拒绝类型错误的值。SQLite默认使用*类型亲和性*：声明的类型是一种偏好，而不是规则。在能够安全转换时它就转换，否则就按原样存储。

```python
import sqlite3

con = sqlite3.connect(":memory:")
con.execute("CREATE TABLE t (n INTEGER, phone TEXT)")
con.execute("INSERT INTO t VALUES (42, '07700 900123')")
con.execute("INSERT INTO t VALUES ('42', 7700900123)")
con.execute("INSERT INTO t VALUES ('forty-two', '07700900123')")
for row in con.execute("SELECT n, typeof(n), phone, typeof(phone) FROM t"):
    print(row)
```

输出：

```text
(42, 'integer', '07700 900123', 'text')
(42, 'integer', '7700900123', 'text')
('forty-two', 'text', '07700900123', 'text')
```

文本 `'42'` 被转换成了数——这很有帮助。但是，没有加引号的电话号码在到达表*之前*就已经是一个数，开头的零早就没了；而 `'forty-two'`（英文“四十二”）被当作文本存进了 `INTEGER` 列，没有任何抱怨。把表声明为 `STRICT`（在 `CREATE TABLE` 的右括号后面加上这个词，从SQLite 3.37起可用），就能让SQLite拒绝类型错误的值；这时第三条插入会失败，提示 `cannot store TEXT value in INTEGER column t.n`（不能把TEXT值存入INTEGER列t.n）。无论用哪种系统，都要给文本值加上引号，并测试你的数据库究竟存了什么。
:::

## 主键 {#sec-primary}

::: definition 主键 {#def-primary-key}
**主键**是一个字段或一组字段，它的值恰好标识表中的一条记录。它必须**唯一**（没有两条记录的值相同），**永不为空**（每条记录都有值），并且应当**稳定**（在记录存在期间不会改变）。每张表恰好有一个主键。
:::

可能有好几个字段都能标识记录。每一个这样的字段（或最小的字段组）都是一个**候选键**；设计者从中挑选一个作为主键。在 `books` 表中，`book_id` 是候选键，印在每本书封底的ISBN（国际标准书号）看起来也可以是——但图书馆常常拥有同一本书的两册，它们的ISBN相同，所以第二册一到，ISBN就不行了。

键有两种：

- **自然键**是现实世界中本来就用来标识事物的值：ISBN、汽车的车牌号、像 `GB` 这样的国家代码。
- **代理键**是由数据库编造的标识符，通常是一个不断递增的数：`student_id = 1, 2, 3, …`。它在数据库之外没有任何含义。

自然键很有吸引力，因为它们有含义，但现实世界并不整齐：人们会改名、换电子邮箱，车牌号会转让，“唯一”的编码后来发现有重复。代理键永远不需要改变，所以实践中的大多数表——以及我们图书馆中的每一张表——都使用代理键。

::: theorem 怎样的主键才是好主键 {#thm-good-key}
选作主键的字段，应当*对这张表将来可能存放的每一条记录*都保证唯一且非空，而不仅仅是对今天表中的记录，并且它的值永远不需要改变。如果没有哪个自然字段能保证具有这些性质，就添加一个代理键。
:::

::: proof
主键会作为外键被抄到其他表中（见下一节），所以如果它改变了，每一份副本都要跟着改——这正是[[databases-and-sql/why-databases#sec-anomalies|第一章]]中的更新异常。如果不能保证它唯一，将来的某条记录就可能使我们无法标识一条记录；如果它可以为空，某条记录就根本没有标识符。查看今天的数据，可以说明一个字段*不是*键（只要有一个重复的值就够了），却永远不能证明它*是*键：那需要知道这个字段的含义。代理键从构造上就是唯一、非空且不变的，因为它由DBMS生成，现实世界中的任何事情都无法改变它。
:::

::: example 哪些字段可以作键？ {#ex-candidate}
下面是一张学生表的一部分。

| id | first | last | form | email |
|---|---|---|---|---|
| 1 | Sam | Jones | 10A | sj1@school.example |
| 2 | Sam | Reed | 10B | sr@school.example |
| 3 | Ali | Jones | 10A | |
| 4 | Sam | Jones | 11C | sj2@school.example |

编写一个函数，检验给定的一组列对这些行来说*能否*作键——没有空值，也没有重复——并用它检验几种选择。然后决定用哪个候选键作主键。
::: solution
```python
def could_be_key(rows, columns):
    seen = set()
    for row in rows:
        value = tuple(row[c] for c in columns)
        if None in value or value in seen:
            return False
        seen.add(value)
    return True

students = [
    {"id": 1, "first": "Sam", "last": "Jones", "form": "10A", "email": "sj1@school.example"},
    {"id": 2, "first": "Sam", "last": "Reed",  "form": "10B", "email": "sr@school.example"},
    {"id": 3, "first": "Ali", "last": "Jones", "form": "10A", "email": None},
    {"id": 4, "first": "Sam", "last": "Jones", "form": "11C", "email": "sj2@school.example"},
]
for cols in [["id"], ["last"], ["first", "last"], ["first", "last", "form"], ["email"]]:
    print(cols, could_be_key(students, cols))
```

输出：

```text
['id'] True
['last'] False
['first', 'last'] False
['first', 'last', 'form'] True
['email'] False
```

`last` 和 `(first, last)` 不行，因为有两个Sam Jones；`email` 不行，因为Ali没有电子邮箱。`(first, last, form)` *在今天的数据上*通过了，但它是个糟糕的键：明年两个同名的学生可能被分到同一个班，而且每年九月每个学生的班级都会变。只有 `id` 能保证唯一、永不为空且稳定，所以它是主键。程序可以排除某些键；只有数据的含义才能确认某个键。
:::
:::

当你声明了主键，DBMS就会强制执行它：拒绝键值相同的第二条记录。它还会自动为主键建立索引，使按键查找记录变得很快。

## 外键 {#sec-foreign}

`loans` 表记录谁借了什么。它并不重复存储学生的姓名或图书的书名；它存放的是它们的键。

$$
\text{loans}(\underline{\text{loan\_id}},\ \text{student\_id}^{*},\ \text{book\_id}^{*},\ \text{date\_out},\ \text{date\_back})
$$

星号标出的是**外键**。

::: definition 外键 {#def-foreign-key}
**外键**是一张表中的一个字段（或一组字段），它的值是另一张表的主键值。它把每条记录与另一张表中的一条记录联系起来。存放外键的表叫作*子*表或*引用*表；它所引用的表叫作*父*表或*被引用*表。
:::

在第3次借阅中，`student_id = 1`，`book_id = 107`。要弄清楚这是什么意思，我们就*沿着键去找*：在 `students` 中，键为1的记录是Amira Khan；在 `books` 中，键为107的记录是*Midnight at Kestrel Bay*（《红隼湾的午夜》）。第3次借阅说的是“Amira在9月14日借了*Midnight at Kestrel Bay*”。外键的名字通常与它引用的主键相同，这样联系一目了然，但DBMS并不要求这样做。

下图用箭头画出了十二次借阅的外键 `student_id`：每次借阅恰好指向一名学生。

::: widget mapping
domain: L1; L2; L3; L4; L5; L6; L7; L8; L9; L10; L11; L12
codomain: Amira; Ben; Chloe; Dev; Ella; Finn; Grace; Hugo
map: L1>Amira; L2>Ben; L3>Amira; L4>Chloe; L5>Dev; L6>Ben; L7>Ella; L8>Finn; L9>Dev; L10>Amira; L11>Grace; L12>Dev
editable: false
caption: 外键 `loans.student_id` 画成了从借阅（L1–L12）指向学生的箭头。每次借阅恰好有一个箭头——一次借阅属于一名学生。几个箭头可以指向同一名学生（Amira和Dev各有三次借阅），所以读数显示这个映射不是单射；Hugo没有收到箭头，所以它也不是满射。这两个事实合在一起，就是“一名学生可以有许多次借阅，也可以没有”的含义。
:::

这种模式——每条子记录联系一个父记录，每个父记录联系任意多条子记录——叫作**一对多联系**，它是数据库中最最常见的联系。[[databases-and-sql/database-design]]会详细研究各种联系。

::: example 沿着外键查找 {#ex-follow}
利用图书馆数据库的三张表（[[databases-and-sql/why-databases#sec-anomalies|见第一章]]），列出Dev Patel借过的图书的书名，并说出哪些还在他手里。
::: solution
1. 在 `students` 中，Dev Patel的 `student_id = 4`。
2. 在 `loans` 中，`student_id = 4` 的行是第5、9和12次借阅，`book_id` 分别为102、106和104。
3. 在 `books` 中，102是*Rivers of Salt*（《盐之河》），106是*Numbers at Play*（《游戏中的数》），104是*A Short Guide to Stars*（《星空简明指南》）。
4. 第5和第9次借阅有 `date_back`；第12次没有。

Dev借过*Rivers of Salt*、*Numbers at Play*和*A Short Guide to Stars*，其中*A Short Guide to Stars*还在他手里。我们在三张表之间手工对照了各个值；在[[databases-and-sql/joins]]中，一条SQL查询就能做到同样的事。
:::
:::

外键只有指向某个东西时才有用。如果一次借阅的 `student_id = 99`，而学生99并不存在，这就是一条*孤儿*记录：没有人知道是谁借了这本书。

::: definition 参照完整性 {#def-referential-integrity}
当每个非空的外键值都与父表中某条现有记录的主键相匹配时，数据库就具有**参照完整性**。强制执行参照完整性的DBMS，会拒绝插入或修改子记录使其引用一个不存在的父记录，也会拒绝删除（或按声明的方式处理）仍有子记录的父记录。
:::

::: example 数据库说不 {#ex-constraints}
创建小型的 `students` 表和 `loans` 表，带有主键、`NOT NULL` 规则和外键，然后尝试四条插入，并报告哪些被存入了。
::: solution
SQLite只有在执行命令 `PRAGMA foreign_keys = ON` 之后才检查外键，程序每次连接时都必须发送这条命令。（大多数其他系统总是会检查。）

```python
import sqlite3

con = sqlite3.connect(":memory:")
con.execute("PRAGMA foreign_keys = ON")      # SQLite只有在要求时才检查外键
con.execute("""CREATE TABLE students (
                 student_id INTEGER PRIMARY KEY,
                 first_name TEXT NOT NULL,
                 form       TEXT NOT NULL)""")
con.execute("""CREATE TABLE loans (
                 loan_id    INTEGER PRIMARY KEY,
                 student_id INTEGER NOT NULL REFERENCES students(student_id),
                 book_id    INTEGER NOT NULL)""")
con.execute("INSERT INTO students VALUES (1, 'Amira', '10A')")
con.execute("INSERT INTO students VALUES (2, 'Ben', '11B')")
con.execute("INSERT INTO loans VALUES (1, 1, 103)")

tests = ["INSERT INTO students VALUES (2, 'Chloe', '10B')",
         "INSERT INTO students VALUES (3, NULL, '10B')",
         "INSERT INTO loans VALUES (2, 99, 101)",
         "INSERT INTO loans VALUES (3, 2, 101)"]
for sql in tests:
    try:
        con.execute(sql)
        print("已存入:", sql)
    except sqlite3.IntegrityError as e:
        print("被拒绝:", e)
```

输出：

```text
被拒绝: UNIQUE constraint failed: students.student_id
被拒绝: NOT NULL constraint failed: students.first_name
被拒绝: FOREIGN KEY constraint failed
已存入: INSERT INTO loans VALUES (3, 2, 101)
```

Chloe被拒绝，因为键2已经属于Ben（UNIQUE constraint failed：违反唯一约束）；没有名字的记录违反了 `NOT NULL`（非空约束）；学生99的借阅会成为孤儿记录（FOREIGN KEY constraint failed：违反外键约束）。只有最后一条插入，即Ben（他存在）的一次借阅，被存入了。每次拒绝都会引发 `sqlite3.IntegrityError`，程序可以捕获它并向用户报告。（在这个小例子中，`book_id` 没有声明为外键，所以图书101没有被检查；完整的图书馆数据库对两者都作了声明。）
:::
:::

::: quiz
在图书馆数据库中，如果DBMS允许的话，下列哪项修改会破坏参照完整性？
- [ ] 添加没有任何借阅的学生9
- [x] 在第8次借阅仍有 `student_id = 6` 时，删除学生6，即Finn Walsh
- [ ] 删除第8次借阅
- [ ] 添加从未被借过的图书109
::: solution
删除Finn会使第8次借阅指向一个不再存在的学生。没有子记录的父记录（新学生或新书）没有问题，而删除子记录（一次借阅）从来不会留下孤儿。
:::
:::

## 复合键 {#sec-composite}

有时没有哪个单独的字段能标识一条记录，但几个字段组合起来就可以。学生参加社团；社团成员表记录哪个学生在哪个社团，以及何时加入。

$$
\text{members}(\underline{\text{student\_id}^{*},\ \text{club\_id}^{*}},\ \text{joined})
$$

::: definition 复合键 {#def-composite-key}
**复合键**是由两个或更多字段组成的主键。其中任何单个字段都不必唯一，但它们的值的组合必须唯一，而且其中每个字段都必须非空。
:::

一名学生可以参加几个社团，所以 `student_id` 会重复；一个社团有许多成员，所以 `club_id` 会重复；但某个学生加入某个社团只有一次，所以这一对是唯一的。两个字段同时也都是外键，分别联系到 `students` 表和一张 `clubs`（社团）表。像这样专门用来把另外两张表联系起来的表叫作**关联表**，关系数据库就是用它来记录多对多联系的（[[databases-and-sql/database-design]]）。

::: example 检验复合键 {#ex-composite}
预测下面六条成员记录中哪些会被SQLite拒绝，然后用程序检验。（CHESS是国际象棋社，CODE是编程社。）

| student_id | club_id | joined |
|---|---|---|
| 1 | CHESS | 2026-09-10 |
| 1 | CODE | 2026-09-11 |
| 2 | CHESS | 2026-09-10 |
| 1 | CHESS | 2026-10-01 |
| 3 | CODE | 2026-09-12 |
| 2 | CHESS | 2026-09-30 |
::: solution
键是 `(student_id, club_id)` 这一对。第1、2、3和5行的对各不相同。第4行重复了第1行的 `(1, CHESS)`，第6行重复了第3行的 `(2, CHESS)`；它们的日期不同也没有用，因为 `joined` 不是键的一部分。预测：第4行和第6行被拒绝，存入四行。

```python
import sqlite3

con = sqlite3.connect(":memory:")
con.execute("""CREATE TABLE members (
                 student_id INTEGER,
                 club_id    TEXT,
                 joined     TEXT,
                 PRIMARY KEY (student_id, club_id))""")
rows = [(1, "CHESS", "2026-09-10"), (1, "CODE", "2026-09-11"),
        (2, "CHESS", "2026-09-10"), (1, "CHESS", "2026-10-01"),
        (3, "CODE", "2026-09-12"), (2, "CHESS", "2026-09-30")]
stored = 0
for r in rows:
    try:
        con.execute("INSERT INTO members VALUES (?, ?, ?)", r)
        stored += 1
    except sqlite3.IntegrityError:
        print("被拒绝", r)
print("已存入", stored)
```

输出：

```text
被拒绝 (1, 'CHESS', '2026-10-01')
被拒绝 (2, 'CHESS', '2026-09-30')
已存入 4
```

复合键用单独的 `PRIMARY KEY (…)` 子句声明，列出它的各个字段，因为它不属于任何一个字段。如果社团想允许学生退出后重新加入，设计就必须改变——例如把 `joined` 加入键中，或者给每条成员记录一个代理键 `membership_id`。
:::
:::

`loans` 表是否应该用复合键来代替 `loan_id`？`(student_id, book_id)` 不唯一，因为一名学生一年内可能两次借同一本书。`(student_id, book_id, date_out)` 大概是唯一的——但对键来说，“大概”还不够好，而且凡是引用借阅的表（比如逾期罚款表），都得抄入三个字段。代理键 `loan_id` 更简单。复合键对关联表来说很自然，因为在那里，这一对值*就是*所要记录的东西；在其他地方，最好用单个代理键。

::: quiz
一张表记录考试成绩：`results(student_id, subject, mark)`，字段分别是学生编号、科目和分数。每个学生每科只考一次。最好的主键是什么？
- [ ] `student_id`
- [ ] `subject`
- [x] 复合键 `(student_id, subject)`
- [ ] 复合键 `(student_id, subject, mark)`
::: solution
一名学生有许多成绩，一个科目也有许多成绩，所以单独哪个字段都不唯一，但每个学生每科只有一个成绩。加上 `mark` 仍然唯一，但不是*最小*的：`(student_id, subject)` 已经能标识记录，而键不应包含不必要的字段。如果学生可以补考，键中还需要加上考试场次。
:::
:::

::: history 为什么叫“关系”？
1970年科德（Edgar F. Codd）描述关系模型时，从数学中借用了*关系*这个词；在数学中，集合之间的关系是元组的集合——恰好就是一张没有固定行序的表。这个选择给了数据库一个数学基础：关于数据的问题可以写成对集合的运算，这些运算可以证明是正确的，也可以改写成更快的形式。科德的论文还引入了用来标识每个元组的键的概念，以及把一个关系的键放进另一个关系来联系两者的做法，也就是我们现在所说的外键。几年之后，SQL采用了*表*、*行*和*列*这些日常用词，因为它们对大多数用户来说更容易。
:::

## 接下来学什么 {#sec-next}

有了表和键，我们就可以开始提问了。[[databases-and-sql/select-queries]]用SQL从一张表中挑出行和列，[[databases-and-sql/joins]]则自动沿着外键查找，用一条查询完成[[#ex-follow]]中手工所做的事。[[databases-and-sql/changing-data]]在 `CREATE TABLE` 中声明键和其他约束，[[databases-and-sql/database-design]]决定一个新数据库需要哪些表和键。参照完整性，以及删除父记录时会发生什么，会在[[databases-and-sql/integrity-and-privacy]]中再次出现。

::: summary
- 实体是要保存其数据的一类事物；每个实体成为一张表，每个实例成为一条记录（行、元组），每个属性成为一个字段（列）。
- 字段值应当是原子的：一个值，绝不是列表；只要查询需要某个值的各个部分，就把它拆开。
- 每个字段都有数据类型；标识符和电话号码用文本，数量用数，金额用定点小数，日期用日期类型（在SQLite中用文本 `YYYY-MM-DD`）。
- 主键恰好标识一条记录：唯一、永不为空且稳定。候选键是可以选作主键的字段；代理键是编造出来的标识符。
- 外键存放另一张表的主键值，把两张表联系起来；参照完整性是指每个外键都指向一条现有的记录。
- 复合键把两个或更多字段合在一起使用；它常见于关联表，例如社团成员表。
- DBMS强制执行声明的键，拒绝违反它们的数据；在SQLite中，只有执行 `PRAGMA foreign_keys = ON` 之后才检查外键。
:::

## 习题

::: exercise 数一数字段 {level=1 check="6"}
`books` 表的结构是$\text{books}(\underline{\text{book\_id}},\ \text{title},\ \text{author},\ \text{genre},\ \text{published},\ \text{pages})$，存有$8$本书。它有多少个字段？（输入字段的个数。）
::: solution
六个：`book_id`、`title`、`author`、`genre`、`published` 和 `pages`。$8$条记录中的每一条在$6$个字段中各有一个值（可能为空），所以这张表有$48$个单元格。
:::
:::

::: exercise 说出各个键 {level=1}
对于表$\text{loans}(\underline{\text{loan\_id}},\ \text{student\_id}^{*},\ \text{book\_id}^{*},\ \text{date\_out},\ \text{date\_back})$，说出它的主键和外键，并说明每个外键引用哪张表。
::: solution
主键是 `loan_id`。`student_id` 是外键，引用 `students(student_id)`；`book_id` 是外键，引用 `books(book_id)`。
:::
:::

::: exercise 选择类型 {level=1}
为一张足球比赛表的每个字段选择合适的数据类型：比赛编号、比赛日期、主队名称、主队进球数、观众人数、票价，以及是否进行了加时赛。
::: solution
比赛编号用 `INTEGER`（代理键）；日期用 `DATE`（在SQLite中用文本 `YYYY-MM-DD`）；队名用 `VARCHAR(40)`；主队进球数用 `INTEGER`；观众人数用 `INTEGER`；票价用 `DECIMAL(5, 2)`；是否加时用 `BOOLEAN`。进球数和观众人数是用于算术的计数，所以用数；票价是金额，所以用定点小数。
:::
:::

::: exercise 不是键 {level=2}
一名学生认为 `title` 应该作 `books` 的主键，因为“我们表里每本书的书名都不一样”。给出两个理由，说明这是糟糕的选择。
::: solution
第一，今天唯一并不意味着永远唯一：图书馆可能会买同一本书的第二册，或者买另一本书名相同的书（叫*Emma*（《爱玛》）的书就有很多）。第二，书名很长，而且可能改变（改正录入错误，新版改了书名），而键会作为外键被抄到 `loans` 中，所以每次改动都要在许多地方进行。代理键 `book_id` 避免了这两个问题。
:::
:::

::: exercise 沿着键去找 {level=2}
利用图书馆的各张表，找出哪些学生借过J. Moreau的书，以及每次借阅的日期。
::: solution
J. Moreau写了图书103（*Code of the Lighthouse*，《灯塔密码》）和107（*Midnight at Kestrel Bay*，《红隼湾的午夜》）。图书103的借阅是第1次（学生1，2026-09-02）和第7次（学生5，2026-09-23）；图书107的借阅是第3次（学生1，2026-09-14）和第11次（学生7，2026-10-05）。学生1、5和7分别是Amira Khan、Ella Novak和Grace Li。所以：Amira在9月2日和14日，Ella在9月23日，Grace在10月5日。
:::
:::

::: exercise 存入了几行？ {level=2 check="3"}
一张表由 `CREATE TABLE marks (student_id INTEGER, subject TEXT, mark INTEGER, PRIMARY KEY (student_id, subject))` 创建。依次插入下面五行，每一行都放在各自的 `try` 块中：`(1, 'Maths', 7)`、`(1, 'English', 6)`、`(2, 'Maths', 7)`、`(1, 'Maths', 8)`、`(2, 'Maths', 5)`。最后表中有多少行？（输入行数。）
::: solution
键是 `(student_id, subject)`。前三对是 `(1, Maths)`、`(1, English)` 和 `(2, Maths)`，各不相同，所以都被存入。随后 `(1, Maths)` 和 `(2, Maths)` 再次出现，不管分数是多少，都会被拒绝。共存入三行。
:::
:::

::: exercise 课程表 {level=3}
学校的课程表记录每节课：哪位老师教哪个班，在哪个教室，在星期几的第几节。提出一张（或几张）带有键的表。然后假设一位老师、一间教室和一个班级在同一时间都只能在一处，找出课程表中的*所有*候选键。
::: solution
一种合理的设计是：$\text{teachers}(\underline{\text{teacher\_id}}, \dots)$（教师）、$\text{rooms}(\underline{\text{room}}, \text{capacity})$（教室）、$\text{classes}(\underline{\text{class\_id}}, \dots)$（班级）以及

$$
\text{lessons}(\underline{\text{lesson\_id}},\ \text{day},\ \text{period},\ \text{room}^{*},\ \text{teacher\_id}^{*},\ \text{class\_id}^{*})
$$

因为一间教室同一时间只能上一节课，所以 `(day, period, room)` 唯一。因为一位老师同一时间只能教一节课，所以 `(day, period, teacher_id)` 唯一。因为一个班级同一时间只能上一节课，所以 `(day, period, class_id)` 唯一。因此，除了代理键 `lesson_id` 之外，还有三个复合候选键，每一个都表达了学校的一条规则。把它们声明为 `UNIQUE` 约束（[[databases-and-sql/changing-data]]），数据库就会拒绝把教室、老师或班级重复安排——这是用键来强制执行真实规则的一个好例子。
:::
:::

::: exercise 用Python检查外键 {level=3}
编写一个函数 `orphans(loans, students)`，接收由借阅元组 `(loan_id, student_id, book_id)` 组成的列表和由学生元组 `(student_id, name)` 组成的列表，返回 `student_id` 与任何学生都不匹配的借阅的编号。用学生1、2、3和借阅 `(1, 1, 103)`、`(2, 4, 101)`、`(3, 3, 105)`、`(4, 9, 102)` 来测试。用借阅数$\ell$和学生数$s$来表示，运行时间是多少？怎样可以更快？
::: solution
```python
def orphans(loans, students):
    ids = set(sid for sid, name in students)      # 父表的主键
    return [loan_id for loan_id, sid, book_id in loans if sid not in ids]

students = [(1, "Amira"), (2, "Ben"), (3, "Chloe")]
loans = [(1, 1, 103), (2, 4, 101), (3, 3, 105), (4, 9, 102)]
print(orphans(loans, students))
```

输出：

```text
[2, 4]
```

建立集合需要$O(s)$的时间，每次成员检查平均需要$O(1)$，所以整个函数是$O(\ell + s)$。如果改为对每次借阅都在学生列表中查找一遍，就是$O(\ell \times s)$。DBMS做的是同一类事情：它为每个主键维护一个索引，所以检查一个新的外键值只需快速查找，而不必扫描整张表。
:::
:::
