Rahman老师负责学校的国际象棋社和读书会，她接到任务，要用数据库代替各社团的纸质登记册。她写下了自己所知道的情况：

> *每个社团有一个名称，每周在固定的一天活动，由一位老师负责。有些老师负责不止一个社团。每个社团在一间教室活动；我们记录每间教室的容量。学生想参加多少个社团都可以，我们需要知道每个学生是什么时候加入每个社团的。*

在任何人写下 `CREATE TABLE` 之前，必须有人决定应该有*哪些*表，每张表里放什么，以及它们怎样联系起来。这就是**数据库设计**，它比任何查询都重要：好的设计使以后的每个问题都容易回答，使每次更新都只涉及一行；糟糕的设计则会在数据库使用期间一直造成[[databases-and-sql/why-databases]]中的各种异常。重新设计一个装满了数据、又有程序在使用的数据库，既缓慢又有风险，所以一开始就把设计做对是值得的。

这一章把像Rahman老师所写的这样一段描述变成表。我们找出**实体**及其属性，找出实体之间的**联系**及其**类型**（一对一、一对多或多对多），把它们画成**实体—联系图**，然后把图转换成带有主键和外键的表。唯一需要新概念的一步是多对多联系，关系数据库用**关联表**来存储它。

## 实体与属性 {#sec-entities}

回忆[[databases-and-sql/tables-and-keys#def-entity]]：**实体**是我们要存储其数据的一类事物，**属性**是每个实例都具有的性质。在书面描述中，实体通常以名词的形式出现，它们有自己的性质，并且有许多实例；属性则以描述其中某个实例的名词的形式出现。

一个有用的检验是：*它有自己的属性吗？我们需要存储好几个这样的东西吗？*教室有容量，而且教室有许多间，所以*教室*是实体。星期几没有什么需要我们记录的，所以*活动日*是社团的属性，而不是实体。

::: example 找出实体 {#ex-entities}
列出Rahman老师的描述中的实体及其属性，并为每个实体选择主键。
::: solution
| 实体 | 属性 | 主键 |
|---|---|---|
| 社团 | 名称、活动日 | `club_id`（简短的代码，例如 `CHESS`） |
| 教师 | 姓名 | `teacher_id`（教工代码，例如 `TRA`） |
| 教室 | 容量 | `room`（教室的编号，例如 `B12`） |
| 学生 | 姓名、班级 | `student_id` |

“名称”或“姓名”属于好几个实体，但社团的名称和教师的姓名是不同的属性。教室编号和教工代码是学校已经在使用而且很少改变的自然键；社团则给一个简短的代码。“每个学生是什么时候加入每个社团的”不是学生的属性（参加三个社团的学生有三个不同的加入时间），也不是社团的属性（每个成员的加入时间都不同）。它描述的是一名学生与一个社团的*配对*。记住这个想法：它是下文多对多联系的线索。
:::
:::

## 联系及其类型 {#sec-relationships}

::: definition 联系与联系类型 {#def-relationship}
**联系**是两个实体的实例之间的关联，例如“一位教师*负责*一个社团”。它的**类型**（也称*基数*）说明每个实体有多少个实例可以与另一个实体的一个实例相联系：

- **一对一（1:1）**：每个A至多与一个B联系，每个B也至多与一个A联系；
- **一对多（1:M）**：每个A可以与许多B联系，但每个B至多与一个A联系；
- **多对多（M:N）**：每个A可以与许多B联系，每个B也可以与许多A联系。
:::

要确定联系的类型，就把问题问两遍，从每一边各问一次。“一位教师可以负责多少个社团？”——好几个。“一个社团由多少位教师负责？”——一位。所以教师与社团是一对多。只问两个问题中的一个，是设计错误最常见的来源。

| 联系 | 从左边看 | 从右边看 | 类型 |
|---|---|---|---|
| 教师*负责*社团 | 一位教师负责许多社团 | 一个社团由一位教师负责 | 1:M |
| 教室*供*社团*使用* | 一间教室供许多社团使用 | 一个社团在一间教室活动 | 1:M |
| 学生*加入*社团 | 一名学生加入许多社团 | 一个社团有许多学生 | M:N |
| 学生*拥有*储物柜 | 一名学生有一个储物柜 | 一个储物柜属于一名学生 | 1:1 |

（储物柜并没有出现在Rahman老师的描述中；放在这里是作为1:1的例子。）联系的类型是关于*现实世界*的事实，必须由描述来告诉你；如果描述没有说，就去问。如果学校决定社团可以由两位教师共同负责，教师与社团就会变成多对多，设计也要随之改变。

::: quiz
在一家商店的数据库中，每张订单由一位顾客下单，一位顾客可以下许多订单。每张订单包含许多商品，每种商品可以出现在许多订单中。顾客与订单、订单与商品分别是什么类型的联系？
- [ ] 1:M和1:M
- [x] 1:M和M:N
- [ ] M:N和1:M
- [ ] 1:1和M:N
::: solution
顾客与订单：一位顾客有许多订单，一张订单有一位顾客——一对多。订单与商品：一张订单有许多商品，一种商品在许多订单中——多对多。（于是，每张订单中每种商品的数量属于它们之间的联系，就像社团例子中的加入日期一样。）
:::
:::

## 实体—联系图 {#sec-erd}

**实体—联系图**（ER图，也叫E-R图）把实体画成方框，把联系画成方框之间的连线。联系的类型标在每条线的两端。中学课程大纲和业界最常用的记号是**鸦爪**记号：普通的一端表示“一”，分成三叉、像鸟爪一样的一端表示“多”。在纯文本中，我们用 `<` 或 `>` 来画鸦爪，它在“多”的一边指向方框。图中TEACHER是教师，CLUB是社团，ROOM是教室，STUDENT是学生；runs表示“负责”，meets in表示“在……活动”，joined by表示“由……加入”：

```text
  ┌─────────┐ runs ┌──────┐ meets in ┌──────┐
  │ TEACHER │─────<│ CLUB │>─────────│ ROOM │
  └─────────┘      └──────┘          └──────┘
                       ∨
                       │  joined by
                       ∧
                  ┌─────────┐
                  │ STUDENT │
                  └─────────┘
```

沿着每条线来读：一位教师负责许多社团；许多社团在一间教室活动；CLUB与STUDENT之间的线*两端*都有鸦爪，所以是多对多。一对一联系的两端都没有鸦爪。更完整的记号还会标出每一边是*可选的*（画一个圆圈：学生可以不参加任何社团）还是*必须的*（画一条短竖线：每个社团必须有一位教师）；这个阶段的考题通常只问联系的类型。

ER图是有意画得很小的：它显示结构，省去属性，这样整个数据库可以放在一页纸上，并且可以与永远不会写SQL的人讨论。Rahman老师看了上面的图，可能会说“不对——一个社团可以在不同的日子用两间教室”，现在改正它，比表建好之后再改要便宜得多。

## 多对多联系 {#sec-many-to-many}

一对多联系的存储方式与图书馆中完全一样：“多”那一边的表得到一个指向“一”那一边的外键。每个社团有一位教师，所以 `clubs` 得到一个 `teacher_id` 列；每个社团有一间教室，所以它得到一个 `room` 列。负责两个社团的教师，她的键只是出现在 `clubs` 的两行中。

多对多联系不能这样存储。

::: theorem 多对多联系需要自己的表 {#thm-link-table}
实体A与B之间的多对多联系，不可能用A的表或B的表中的外键来存储，而又不破坏原子性或造成数据重复。它存储在一张单独的**关联表**（也叫*连接表*或*中间表*）中，每个相联系的对占一行，把A的主键和B的主键作为外键保存。这两个外键合在一起，通常构成关联表的复合主键。
:::

::: proof
假设我们试图在 `students` 表中放一个指向社团的外键。参加三个社团的学生需要三个社团键。一个字段只能存放一个原子值（[[databases-and-sql/tables-and-keys#def-atomic]]），所以我们只能在以下几种办法中选择：在一个字段里放列表（`'CHESS, CODE, BOOKS'`，它不是原子的，也无法用来连接）；用几个字段（`club1`、`club2`、`club3`，这使每个学生最多只能参加三个社团，并使“谁在CHESS？”变成在三列中查找）；或者每个社团在 `students` 中占一行（这会重复学生的姓名和班级——冗余）。由对称性，在 `clubs` 中放外键也会出现同样的问题，因为每个社团有许多学生。在关联表中，每个配对自成一行：参加三个社团的学生有三行，每行有一个原子的社团键，而学生的详细信息留在 `students` 中，只存一次。因为一名学生加入某个社团至多一次，所以（`student_id`，`club_id`）这一对是唯一的，可以作主键。
:::

关联表还有一个作用：*联系*的属性就放在那里。加入日期描述的是某个学生在某个社团中的成员身份，所以它放在关联表中，紧挨着它所属的那一对：

$$
\text{memberships}(\underline{\text{student\_id}^{*},\ \text{club\_id}^{*}},\ \text{joined})
$$

在ER图中，多对多的连线被一个新的实体MEMBERSHIP（成员记录）代替，它与原来的两个实体各有一个一对多联系：

```text
  ┌─────────┐      ┌────────────┐      ┌──────┐
  │ STUDENT │─────<│ MEMBERSHIP │>─────│ CLUB │
  └─────────┘      └────────────┘      └──────┘
```

一名学生有许多条成员记录；一个社团有许多条成员记录；每条成员记录属于一名学生和一个社团。每个关系设计最后都是这样：只有一对多联系（以及偶尔的一对一联系），每个都存成“多”那一边的外键。

::: warning 字段里的列表和编号的列
有两种设计总是出现在初次尝试中，因为它们看起来像纸质登记册：

| student_id | name | clubs |
|---|---|---|
| 1 | Amira Khan | CHESS, CODE |

| student_id | name | club1 | club2 | club3 |
|---|---|---|---|---|
| 1 | Amira Khan | CHESS | CODE | |

在第一种设计中，`WHERE clubs = 'CODE'` 找不到Amira，`LIKE '%CODE%'` 又会匹配一个叫 `CODEBREAKERS` 的社团，而且数据库无法检查 `CODE` 是不是真实存在的社团。在第二种设计中，第四个社团需要新的一列，“谁在CHESS？”需要写 `club1 = 'CHESS' OR club2 = 'CHESS' OR club3 = 'CHESS'`，而且没有地方放加入日期。两者都是没有被分解的多对多联系。只要你发现自己在写列表或者给列编号，就建立一张关联表。
:::

## 从图到表 {#sec-mapping}

ER图一旦正确，各张表几乎可以机械地得出。

::: algorithm 把ER图变成表 {#alg-er-to-tables}
```text
1. 为每个实体创建一张表。把实体的属性作为列，
   并选择一个主键。
2. 为每个多对多联系创建一张关联表，把两个实体的
   主键作为外键保存，再加上联系本身的属性。
   它的主键通常就是这一对外键。
3. 对每个一对多联系，在“多”那一边的表中添加
   一个外键，引用“一”那一边的主键。
4. 对每个一对一联系，在两张表之一中添加一个外键，
   并声明为UNIQUE（或者，如果这两个实体总是一起
   创建，就把它们合并成一张表）。
5. 为描述中的各条规则添加NOT NULL、UNIQUE和
   CHECK约束。
6. 安排创建各张表的顺序，使每张表都在它的外键
   所引用的表之后创建。
```
:::

第6步是一个图上的排序问题。从每张被引用的表（父表）向每张引用它的表画一个箭头；然后，任何使所有箭头都指向后方的顺序都可以。这就是**拓扑排序**：

::: widget graph
nodes: 教师; 教室; 学生; 社团; 成员记录
edges: 教师>社团; 教室>社团; 社团>成员记录; 学生>成员记录
algorithm: topo
caption: 每个箭头从父表指向一张带有引用它的外键的表。单步执行拓扑排序：只有当一张表所引用的每张表都已经取出时，才能取出这张表。教师、教室和学生可以按任意顺序创建，但社团必须等教师和教室，而成员记录必须排在最后。删除全部数据时必须按相反的顺序进行——先子表后父表。
:::

::: example 社团数据库 {#ex-clubs-design}
对Rahman老师的社团执行[[#alg-er-to-tables]]，添加少量数据，并写一条查询，列出每个社团及其负责教师和成员人数。
::: solution
第1–3步得到五张表：每个实体一张，学生与社团之间的关联表 `memberships`，以及对应两个一对多联系的外键，即 `clubs` 中的 `teacher_id` 和 `room`。按拓扑顺序：

```sql
PRAGMA foreign_keys = ON;
CREATE TABLE teachers (
    teacher_id TEXT PRIMARY KEY,
    name       TEXT NOT NULL
);
CREATE TABLE rooms (
    room     TEXT PRIMARY KEY,
    capacity INTEGER NOT NULL CHECK (capacity > 0)
);
CREATE TABLE students (
    student_id INTEGER PRIMARY KEY,
    name       TEXT NOT NULL,
    form       TEXT NOT NULL
);
CREATE TABLE clubs (
    club_id    TEXT PRIMARY KEY,
    name       TEXT NOT NULL,
    day        TEXT NOT NULL,
    teacher_id TEXT NOT NULL REFERENCES teachers(teacher_id),
    room       TEXT NOT NULL REFERENCES rooms(room)
);
CREATE TABLE memberships (
    student_id INTEGER REFERENCES students(student_id),
    club_id    TEXT    REFERENCES clubs(club_id),
    joined     TEXT NOT NULL,
    PRIMARY KEY (student_id, club_id)
);
INSERT INTO teachers VALUES ('TRA', 'Ms Rahman'), ('TOW', 'Mr Owusu'), ('TKE', 'Mrs Kent');
INSERT INTO rooms VALUES ('B12', 30), ('LIB', 40), ('D4', 20);
INSERT INTO students VALUES (1, 'Amira Khan', '10A'), (2, 'Ben Okafor', '11B'),
                            (3, 'Chloe Martin', '10B'), (4, 'Dev Patel', '12A');
INSERT INTO clubs VALUES ('CHESS', 'Chess club', 'Tue', 'TRA', 'B12'),
                         ('CODE',  'Code club',  'Thu', 'TOW', 'D4'),
                         ('BOOKS', 'Book group', 'Mon', 'TRA', 'LIB');
INSERT INTO memberships VALUES (1, 'CHESS', '2026-09-10'), (1, 'CODE', '2026-09-11'),
                               (2, 'CHESS', '2026-09-10'), (3, 'BOOKS', '2026-09-15'),
                               (4, 'CODE', '2026-09-11'), (3, 'CODE', '2026-09-18');
```

`clubs` 中的 `teacher_id` 是 `NOT NULL`，因为描述中说每个社团都*由*一位老师*负责*。现在来写查询：把社团与它们的教师连接起来，再与成员记录作左连接，这样没有成员的社团仍会出现，人数为$0$（[[databases-and-sql/joins#sec-outer]]）：

```sql
SELECT c.name, t.name AS teacher, COUNT(m.student_id) AS members
FROM clubs AS c
JOIN teachers AS t ON t.teacher_id = c.teacher_id
LEFT JOIN memberships AS m ON m.club_id = c.club_id
GROUP BY c.club_id
ORDER BY members DESC, c.name;
```

| name | teacher | members |
|---|---|---|
| Code club | Mr Owusu | 3 |
| Chess club | Ms Rahman | 2 |
| Book group | Ms Rahman | 1 |

Rahman老师出现了两次，因为她负责两个社团——这正是一对多联系在起作用——但她的姓名只存了一次。Kent老师没有负责任何社团，这条查询也没有用到教室容量；两者都存储了下来，因为描述中要求这样做。
:::
:::

::: example 通过关联表查询 {#ex-link-query}
利用社团数据库，把每条成员记录列成社团名称、学生姓名和加入日期，先按社团再按学生排序。
::: solution
关联表在中间，对每一边都有一个外键，所以我们从它开始，向两边连接——与[[databases-and-sql/joins#ex-three-tables]]中的 `loans` 是同样的形状。

```sql
SELECT c.name AS club, s.name AS student, m.joined
FROM memberships AS m
JOIN students AS s ON s.student_id = m.student_id
JOIN clubs    AS c ON c.club_id    = m.club_id
ORDER BY c.name, s.name;
```

| club | student | joined |
|---|---|---|
| Book group | Chloe Martin | 2026-09-15 |
| Chess club | Amira Khan | 2026-09-10 |
| Chess club | Ben Okafor | 2026-09-10 |
| Code club | Amira Khan | 2026-09-11 |
| Code club | Chloe Martin | 2026-09-18 |
| Code club | Dev Patel | 2026-09-11 |

有六行，因为有六条成员记录（[[databases-and-sql/joins#thm-join-rows]]：每条子记录一行）。从学生那一边看，同一张表加上 `WHERE s.name = 'Amira Khan'`，就回答了“Amira参加了哪些社团？”——多对多联系可以从任一方向来读。
:::
:::

用设计的眼光回头看图书馆，`loans` 表原来也是一张关联表：它把学生和图书联系起来，两者是多对多的联系（一名学生借许多书；一本书被许多学生借）。它的属性 `date_out` 和 `date_back` 描述一次借书。它用的是代理键 `loan_id`，而不是复合键 `(student_id, book_id)`，因为同一名学生可以两次借同一本书——这一*对*不是唯一的，但每次*借阅*是唯一的。

::: example 有几位作者的书 {#ex-authors}
图书馆的 `books` 表把作者存成文本。一旦一本书有两位作者，这就行不通了：*Maps of the Deep Sea*（《深海地图集》）的作者依次是S. Mensah、P. Ramos和L. Okoye。重新设计数据库的这一部分，并按正确的顺序列出每本书的作者。
::: solution
图书与作者是多对多的：一本书可以有几位作者，一位作者可以写几本书。所以作者成为一个独立的实体，并用一张关联表记录谁写了什么。封面上各姓名的顺序是*配对*的属性（P. Ramos是一本书的第一作者，又是另一本书的第二作者），所以它放在关联表中。

```sql
CREATE TABLE books (
    book_id INTEGER PRIMARY KEY,
    title   TEXT NOT NULL
);
CREATE TABLE authors (
    author_id INTEGER PRIMARY KEY,
    name      TEXT NOT NULL
);
CREATE TABLE book_authors (
    book_id   INTEGER REFERENCES books(book_id),
    author_id INTEGER REFERENCES authors(author_id),
    position  INTEGER NOT NULL,          -- 1 = 署名第一的作者
    PRIMARY KEY (book_id, author_id)
);
INSERT INTO books VALUES (104, 'A Short Guide to Stars'), (106, 'Numbers at Play'),
                         (109, 'Maps of the Deep Sea');
INSERT INTO authors VALUES (1, 'P. Ramos'), (2, 'S. Mensah'), (3, 'L. Okoye');
INSERT INTO book_authors VALUES (104, 1, 1), (106, 2, 1),
                                (109, 2, 1), (109, 1, 2), (109, 3, 3);
```

```sql
SELECT b.title, a.name
FROM books AS b
JOIN book_authors AS ba ON ba.book_id = b.book_id
JOIN authors AS a ON a.author_id = ba.author_id
ORDER BY b.title, ba.position;
```

| title | name |
|---|---|
| A Short Guide to Stars | P. Ramos |
| Maps of the Deep Sea | S. Mensah |
| Maps of the Deep Sea | P. Ramos |
| Maps of the Deep Sea | L. Okoye |
| Numbers at Play | S. Mensah |

现在按作者对关联表分组，就能正确统计每位作者的图书数量——P. Ramos和S. Mensah各有两本——而文本列对合著的书做不到这一点。这里只显示了图书馆的部分列；在完整的设计中，`books` 仍保留它的类别、年份和页数。
:::
:::

## 检查设计 {#sec-check}

当一个设计能够回答它所要回答的问题，而且每个事实都有唯一的归宿时，它就完成了。在动手建立之前，先检验它：

- **逐个过一遍问题。** 对用户会提出的每个问题（“Owusu老师负责哪些社团？”“教室D4够编程社用吗？”），说出查询要连接哪些表。如果某个问题无法回答，就说明缺少了什么。
- **逐个过一遍修改。** 对每种日常修改（一名学生加入社团，一位教师离职，一个社团换教室），数一数有多少行会改变。如果一项简单的修改涉及许多行，就说明某个事实存了不止一次。
- **从两边检查每个联系的类型**，要与了解真实规则的人一起检查。
- **寻找隐藏的列表和编号的列**（见上面的警告），以及属于某一对而不是某一个实体的属性。

[[databases-and-sql/normalisation]]会把第二项检查变成一种精确的方法。

::: quiz
一所学校把课程安排存放在一张表中，列为 `lesson_id`、`teacher_id`、`teacher_name`、`room`、`day` 和 `period`。这显示了哪种设计缺陷？
- [x] 教师的姓名依赖于 `teacher_id`，所以它在该教师所教的每节课中都重复出现
- [ ] `lesson_id` 应该是复合键
- [ ] `room` 应该是一张关联表
- [ ] 没有缺陷：每节课都需要有教师的姓名
::: solution
`teacher_name` 是关于教师的事实，不是关于一节课的事实，所以它应当放在 `teachers` 表中，只存一次，并通过外键 `teacher_id` 找到。按现在的设计，一位改了姓名的教师必须在她的每一节课中都更新一遍——这就是更新异常。
:::
:::

::: history 实体—联系模型
科德1970年的关系模型说明了数据应当怎样*存储*，但对于该创建哪些表，几乎没有给设计者什么指导。1976年，当时在麻省理工学院的陈品山（Peter Chen）发表了《实体—联系模型：迈向数据的统一视图》，用实体、联系和属性来描述世界，配以由方框和连线组成的图，并说明了这样的模型怎样转换成表。陈品山最初的图把联系画成菱形，并在连线旁写上 `1`、`M` 和 `N` 来表示类型；本章使用的鸦爪记号不久之后由其他设计者提出，并成为业界最常见的风格。陈品山的论文成为计算机科学中被引用最多的论文之一，而ER建模至今仍是设计数据库时通常的第一步。
:::

## 接下来学什么 {#sec-next}

[[databases-and-sql/normalisation]]从相反的方向来做设计：它从一张大表出发，不断拆分，直到每个事实只存一次，并且给好的设计所具有的性质起了精确的名称（第一、第二和第三范式）。两种方法殊途同归——细心的ER设计得出的结果，通常已经是规范化的。[[databases-and-sql/integrity-and-privacy]]补充说明了删除父行时会发生什么，以及应该允许谁查看每张表。用来给各表排序的拓扑排序在[[algorithms-2]]中学习。

::: summary
- 设计从描述开始：找出实体（有自己的属性、有许多实例的事物）、它们的属性，并为每个实体选择一个主键。
- 从两边提问，确定每个联系的类型：一对一、一对多或多对多。
- ER图把实体画成方框，把联系画成连线；鸦爪标出“多”的一端。
- 一对多联系存成“多”那一边的表中的外键。
- 多对多联系需要一张关联表，把两个主键都作为外键保存，通常合成一个复合键；联系的属性（加入日期、作者的署名次序）放在关联表中。
- 绝不要在字段里存放列表，也不要使用编号的列：它们是没有被分解的多对多联系。
- 先创建父表，再创建子表（拓扑顺序）；在建立之前，用要回答的问题和日常的修改来检验设计。
:::

## 习题

::: exercise 联系的类型 {level=1}
说出下列每个联系的类型：(a) 国家与首都；(b) 母亲与孩子（生物学意义上的）；(c) 电影与演员；(d) 足球俱乐部与球员，假定一名球员同一时间只在一个俱乐部注册；(e) 在患者可以看任何一位医生的诊所里，医生与患者。
::: solution
(a) 1:1——每个国家有一个首都，每个首都属于一个国家。(b) 1:M——一位母亲可以有许多孩子；一个孩子有一位生母。(c) M:N——一部电影有许多演员；一名演员出演许多电影。(d) 1:M——一个俱乐部有许多球员；一名球员在一个俱乐部注册。(e) M:N——一位医生看许多患者，一位患者可以看许多医生（每次预约把两者各一个联系起来，所以可以用关联表 `appointments` 来记录）。
:::
:::

::: exercise 数一数表 {level=1 check="5"}
一个设计有三个实体——A、B和C——其中A与B是一对多联系，B与C是多对多联系，A与C是多对多联系。[[#alg-er-to-tables]]会产生多少张表？（输入表的张数。）
::: solution
每个实体一张表（3张），每个多对多联系一张关联表（2张）：$3 + 2 = 5$。一对多联系A与B只是给B的表加上一个外键，而不是增加一张新表。
:::
:::

::: exercise 画出图来 {level=1}
一家电影院有几个影厅。每个场次是在某个时间、某个影厅放映某一部影片；一部影片有许多场次。用鸦爪记号画出ER图（用文本画即可），并列出各个外键。
::: solution
```text
  ┌──────┐      ┌─────────┐      ┌────────┐
  │ FILM │─────<│ SHOWING │>─────│ SCREEN │
  └──────┘      └─────────┘      └────────┘
```

（FILM是影片，SHOWING是场次，SCREEN是影厅。）一部影片有许多场次；一个影厅有许多场次；每个场次是在一个影厅放映一部影片。`showings` 有两个外键：引用 `films` 的 `film_id` 和引用 `screens` 的 `screen_no`。（影片与影厅实际上是多对多的，而SHOWING是它们的关联实体，时间是配对的属性。）
:::
:::

::: exercise 改正设计 {level=2}
一个音乐培训机构把学生的乐器课存放在一张表中：

| pupil_id | pupil_name | instruments |
|---|---|---|
| 1 | Grace Li | violin, piano |
| 2 | Finn Walsh | drums |

（violin是小提琴，piano是钢琴，drums是架子鼓。）每个学生学习一种或几种乐器，每种乐器都跟某一位固定的教师学，而一位教师可以教几种乐器。提出一组带有键的表。
::: solution
`instruments` 字段存放了一个列表：学生与乐器是多对多的，而教师取决于配对（Grace的小提琴教师和钢琴教师不是同一个人）。一种设计是：

- $\text{pupils}(\underline{\text{pupil\_id}},\ \text{name})$
- $\text{instruments}(\underline{\text{instrument\_id}},\ \text{name})$
- $\text{teachers}(\underline{\text{teacher\_id}},\ \text{name})$
- $\text{tuition}(\underline{\text{pupil\_id}^{*},\ \text{instrument\_id}^{*}},\ \text{teacher\_id}^{*})$

`tuition`（授课）是学生与乐器之间的关联表，教师是配对的属性（一个外键）。Grace在 `tuition` 中有两行，每种乐器一行。
:::
:::

::: exercise 谁参加了两个社团？ {level=2}
利用[[#ex-clubs-design]]中的社团数据库，写一条查询，列出参加了不止一个社团的学生的姓名，以及社团的个数。预测结果。
::: solution
```sql
SELECT s.name, COUNT(*) AS clubs
FROM memberships AS m
JOIN students AS s ON s.student_id = m.student_id
GROUP BY s.student_id
HAVING COUNT(*) > 1;
```

| name | clubs |
|---|---|
| Amira Khan | 2 |
| Chloe Martin | 2 |

Amira在CHESS和CODE中；Chloe在BOOKS和CODE中；Ben和Dev各参加一个社团。
:::
:::

::: exercise 创建的顺序 {level=2}
一家商店的数据库有表 `customers`（顾客）、`products`（商品）、`orders`（订单，有一个指向 `customers` 的外键）和 `order_lines`（订单明细，有指向 `orders` 和 `products` 的外键）。在强制检查外键的情况下，给出一个可以创建各表的顺序，以及一个可以删除其中数据的顺序。
::: solution
先创建父表再创建子表：例如 `customers`、`products`、`orders`、`order_lines`（`products` 也可以排在第三或第一）。按相反的顺序删除：先 `order_lines`，再 `orders`，然后是 `customers` 和 `products`——否则，DBMS会拒绝删除仍被剩余子行引用的行。
:::
:::

::: exercise 一对一联系 {level=3}
每个十一年级学生可以借用一个储物柜，每个储物柜至多借给一名学生。有些储物柜根本没有借出。说明怎样用外键来存储这个联系，它放在哪张表里，以及是哪项约束使它成为一对一而不是一对多。为什么不干脆把储物柜的详细信息加到 `students` 表里？
::: solution
在 `lockers`（储物柜）中放一个可以为空的外键：

```sql
CREATE TABLE lockers (
    locker_no  TEXT PRIMARY KEY,
    corridor   TEXT NOT NULL,
    student_id INTEGER UNIQUE REFERENCES students(student_id)
);
```

单靠外键，会允许一名学生拥有许多储物柜（一对多）。`student_id` 上的 `UNIQUE` 使每个学生编号至多出现一次，这就成了一对一；`NULL` 是允许的（几个 `NULL` 并不违反 `UNIQUE`），所以没有借出的储物柜只是没有学生而已。把外键放在 `lockers` 而不是 `students` 中，就不必在七至十年级以及十二、十三年级学生的每一行中都留出它，在那些行里它永远是空的。把储物柜合并到 `students` 中，会丢失没有借出的储物柜（它们所在的走廊和编号无处存放）——这是插入异常——而且学生一离校，储物柜的详细信息就会随之消失。
:::
:::

::: exercise 从零开始设计 {level=3}
根据下面的描述，为一所学校的体育比赛设计数据库：*学校有几支队伍，每支队伍属于一个运动项目和一个年龄组，由一位教师担任教练。每场赛事是在某一天由我们的一支队伍与一所对手学校进行的比赛；我们记录比分。学生可以在几支队伍中打比赛，对每场赛事，我们记录有哪些学生上场。*给出各表及其键，并指出每个多对多联系和它的关联表。
::: solution
实体：教师、队伍、赛事、学生，以及（可选的）对手学校。

- $\text{teachers}(\underline{\text{teacher\_id}},\ \text{name})$
- $\text{teams}(\underline{\text{team\_id}},\ \text{sport},\ \text{age\_group},\ \text{coach\_id}^{*})$——`coach_id` 引用 `teachers`（一位教师执教许多队伍）。
- $\text{schools}(\underline{\text{school\_id}},\ \text{name})$
- $\text{fixtures}(\underline{\text{fixture\_id}},\ \text{team\_id}^{*},\ \text{school\_id}^{*},\ \text{date},\ \text{our\_score},\ \text{their\_score})$——一支队伍参加许多场赛事；一所对手学校出现在许多场赛事中。
- $\text{students}(\underline{\text{student\_id}},\ \text{name},\ \text{form})$
- $\text{squad}(\underline{\text{student\_id}^{*},\ \text{team\_id}^{*}})$——学生与队伍之间的关联表（多对多）。
- $\text{appearances}(\underline{\text{fixture\_id}^{*},\ \text{student\_id}^{*}})$——赛事与学生之间的关联表（多对多：一场赛事有许多队员上场，一名学生参加许多场赛事）。

两个多对多联系是学生与队伍、学生与赛事。更严格的设计会要求每次上场的都是该赛事所属队伍的成员；这条规则涉及三张表，要由应用程序来执行（或者用一个包含 `team_id`、指向 `squad` 的复合外键），这说明并不是每条规则都能整齐地写进单独一项约束。
:::
:::
