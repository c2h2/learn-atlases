在[[databases-and-sql/select-queries]]的末尾，我们找出了借书最多的人，可答案是 `student_id` 1和4——这不适合贴到图书馆的布告栏上。姓名在 `students` 里；借阅在 `loans` 里。把数据拆分到不同的表中是正确的决定（[[databases-and-sql/why-databases]]）：每个事实只存一次。代价是，大多数有意思的问题需要不止一张表中的事实。“*The Glass Orchard*（《玻璃果园》）在谁手里？”需要用 `books` 找到书的编号，用 `loans` 找到谁借了它，再用 `students` 把编号变成姓名。

**连接**在一条查询的执行期间把各张表重新拼在一起。它把一张表的每一行与另一张表中键值相同的行对应起来——这正是你在[[databases-and-sql/tables-and-keys#ex-follow]]中手工做过的对照，只是由数据库来完成。这一章说明内连接怎样工作，怎样连接三张表，怎样把连接与 `WHERE` 和 `GROUP BY` 结合起来，以及**左外连接**多做了什么：它加上了完全没有匹配的行。连接使SQL变得强大，也是SQL最容易给出看似正确的错误答案的地方，所以我们最后讲几种检查连接的方法。

所有查询都使用图书馆数据库；如果需要一份全新的副本，就运行[[databases-and-sql/select-queries#sec-setup|准备程序]]。

## 所有的行对 {#sec-product}

先来看一条奇怪的查询，它写了两张表，却没有条件：

```sql
SELECT COUNT(*) FROM loans, students;
```

答案是$96$。当 `FROM` 中有两张表时，数据库会把第一张表的*每一行*与第二张表的*每一行*配对：$12$次借阅$\times$ $8$名学生$= 96$个合并行。每个合并行先是 `loans` 的全部五列，后面是 `students` 的全部五列。

::: definition 笛卡尔积 {#def-product}
表$A$与表$B$的**笛卡尔积**（或**交叉连接**）是由所有行对组成的表，每一对由$A$的一行和$B$的一行构成。如果$A$有$m$行，$B$有$n$行，它们的积就有$m \times n$行，它的列是$A$的各列后面接上$B$的各列。
:::

这$96$行大多毫无意义：它们把学生1的第1次借阅依次与八名学生逐一配对。八种配对中恰好只有一种是真实的——借阅的 `student_id` 与学生的 `student_id` 相等的那一种。只保留这样的行，就得到一张有用的表。

## 内连接 {#sec-inner}

::: definition 内连接 {#def-inner-join}
表$A$与表$B$**按**某个条件的**内连接**，是它们的笛卡尔积中使该条件为真的那些行的集合。条件通常是说，一张表的外键等于另一张表的主键。用SQL写就是：

```sql
SELECT …
FROM A JOIN B ON A.key = B.key;
```

单独写 `JOIN` 就表示内连接；`INNER JOIN` 的意思相同。
:::

因为两张表都有一个叫 `student_id` 的列，查询必须说明指的是哪一个：`loans.student_id` 还是 `students.student_id`。在列名前写上表名，叫作**限定**这一列。为了少打些字，查询可以给每张表起一个简短的**别名**：

```sql
SELECT l.loan_id, s.first_name, s.last_name, l.book_id
FROM loans AS l
JOIN students AS s ON l.student_id = s.student_id
ORDER BY l.loan_id;
```

结果：

| loan_id | first_name | last_name | book_id |
|---|---|---|---|
| 1 | Amira | Khan | 103 |
| 2 | Ben | Okafor | 101 |
| 3 | Amira | Khan | 107 |
| 4 | Chloe | Martin | 105 |
| 5 | Dev | Patel | 102 |
| 6 | Ben | Okafor | 104 |
| 7 | Ella | Novak | 103 |
| 8 | Finn | Walsh | 101 |
| 9 | Dev | Patel | 106 |
| 10 | Amira | Khan | 105 |
| 11 | Grace | Li | 107 |
| 12 | Dev | Patel | 104 |

十二次借阅，十二行：每次借阅都找到了它的学生。Hugo没有出现，因为没有借阅与他匹配。内连接只保留有配对的行。

你也可能见到同一条查询的较老写法，把各张表列在 `FROM` 中，把匹配条件写在 `WHERE` 中：

```sql
SELECT l.loan_id, s.first_name
FROM loans AS l, students AS s
WHERE l.student_id = s.student_id;
```

它给出同样的结果：它就是字面意义上的“筛选后的笛卡尔积”。人们更喜欢 `JOIN … ON` 的形式，因为它把连接条件写在所属的表旁边，与用来选择行的条件分开；还因为忘写 `ON` 通常会报错，而忘写 `WHERE` 中的条件却会悄悄给出整个笛卡尔积。

数据库怎样找到匹配的行呢？最直接的方法是两层嵌套循环。

::: algorithm 嵌套循环连接 {#alg-nested-loop}
```text
过程 NESTED-LOOP-JOIN(A, B, 条件)
    对A中的每一行a
        对B中的每一行b
            如果 条件(a, b) 为真 那么
                输出合并行 (a, b)
```
它对每一对都作比较，所以对$m$行和$n$行的两张表要作$m \times n$次比较。
:::

下面是把这个算法写成的一个简短的Python程序，它把四次借阅与三名学生连接起来。每张表存成几个平行的列表，每列一个：

::: widget tracer
code: loan_ids = [1, 2, 3, 4] | loan_students = [1, 2, 1, 3] | student_ids = [1, 2, 3] | names = ["Amira", "Ben", "Chloe"] | for i in range(len(loan_ids)): |     for j in range(len(student_ids)): |         if loan_students[i] == student_ids[j]: |             print(loan_ids[i], names[j])
vars: i; j
table: changes
caption: 单步执行这个连接。外层循环依次取每次借阅（`i`）；内层循环逐个尝试每名学生（`j`），键匹配时就打印一行。数一数比较的次数——$4 \times 3 = 12$——以及匹配的次数：每次借阅恰好一次，因为每次借阅只有一名学生。
:::

对一张有$10\,000$次借阅的表和一张有$1000$名学生的表，嵌套循环连接要作一千万次比较。真实的DBMS会避免这样做：因为 `student_id` 是 `students` 的主键，上面有索引，所以对每次借阅，它可以直接查到那一名匹配的学生，就像二分查找一样。它也可能建立一张临时的查找表（*哈希连接*，就像Python字典），或者把两张表都按键排序，然后同时沿着两张表往下走（*归并连接*）。由**查询优化器**在这些方法中作出选择；无论它选哪一种，结果都相同。

::: example 哪本书在谁手里？ {#ex-three-tables}
列出每个有书未还的学生的姓名，以及书名和借出日期，最早的借阅排在最前。
::: solution
所需的数据在三张表中：姓名在 `students`，书名在 `books`，哪本书借出未还在 `loans`。`loans` 是中间的那张表——它存有指向另外两张表的外键——所以我们从它开始，按键分别连接另外两张表。

```sql
SELECT s.first_name, s.last_name, b.title, l.date_out
FROM loans AS l
JOIN students AS s ON l.student_id = s.student_id
JOIN books    AS b ON l.book_id    = b.book_id
WHERE l.date_back IS NULL
ORDER BY l.date_out;
```

| first_name | last_name | title | date_out |
|---|---|---|---|
| Amira | Khan | Midnight at Kestrel Bay | 2026-09-14 |
| Ben | Okafor | A Short Guide to Stars | 2026-09-22 |
| Finn | Walsh | The Silent Orbit | 2026-09-28 |
| Amira | Khan | The Glass Orchard | 2026-10-02 |
| Dev | Patel | A Short Guide to Stars | 2026-10-09 |

第一个连接给每次借阅找到它的学生，第二个连接给每次借阅找到它的书，`WHERE` 则保留尚未归还的五次借阅。连接三张表需要两个连接条件；一般地，$k$张表需要$k - 1$个条件才能连成一串。（同一本书104出现了两次，这并不是错误：图书馆显然有两册——这也提示我们，真实的图书馆会把*册*与*书目*分开存储。）
:::
:::

## 连接与分组 {#sec-join-group}

`GROUP BY` 和聚合函数作用于连接得到的表，与作用于单张表时完全一样：先进行连接（它是 `FROM` 的一部分，即[[databases-and-sql/select-queries#alg-select-order]]的第1步），然后是 `WHERE`、分组和其余部分。

::: example 按姓名列出借书最多的人 {#ex-join-count}
带上姓名，重做[[databases-and-sql/select-queries#ex-group-order]]：列出每个借过书的学生的借阅次数，次数多的在前，次数相同时按姓氏的字母顺序。
::: solution
```sql
SELECT s.first_name, s.last_name, COUNT(*) AS loans
FROM loans AS l
JOIN students AS s ON l.student_id = s.student_id
GROUP BY s.student_id
ORDER BY loans DESC, s.last_name;
```

| first_name | last_name | loans |
|---|---|---|
| Amira | Khan | 3 |
| Dev | Patel | 3 |
| Ben | Okafor | 2 |
| Grace | Li | 1 |
| Chloe | Martin | 1 |
| Ella | Novak | 1 |
| Finn | Walsh | 1 |

我们按 `s.student_id` 分组，而不是按姓名：两名都叫Sam Jones的学生绝不能算成一个人。同时选择 `first_name` 和 `last_name` 是允许的，因为在同一组内，它们在每一行中都相同——主键决定了它们。（SQLite和PostgreSQL接受这种写法；有些系统坚持要求每个被选择的列都出现在 `GROUP BY` 中，这时你要写 `GROUP BY s.student_id, s.first_name, s.last_name`。）
:::
:::

::: quiz
这条查询返回多少行？

```sql
SELECT b.genre, COUNT(*) FROM loans AS l
JOIN books AS b ON l.book_id = b.book_id
GROUP BY b.genre;
```
- [ ] 4
- [x] 5
- [ ] 8
- [ ] 12
::: solution
连接得到$12$行，每次借阅一行。按类别分组，每个*被借过*的类别得到一行：Mystery（4次借阅）、Science（3次）、Fantasy（2次）、Science fiction（2次）和History（1次）——共五行。碰巧五个类别全都出现了；如果某个类别的书从未被借过，它就会缺失，而这正是下一节要解决的问题。
:::
:::

## 左外连接 {#sec-outer}

图书管理员问：“*每个*学生各有多少次借阅？”[[#ex-join-count]]的查询列出了七名学生；Hugo不见了，尽管对他来说如实的答案是$0$。内连接会丢掉没有配对的行。有时这正是我们想要的；有时，缺失的行恰恰是问题的关键——“哪些书从未被借过？”“哪些顾客从未下过订单？”

::: definition 左外连接 {#def-left-join}
**左外连接** `A LEFT JOIN B ON 条件` 包含内连接的每一行，并且对$A$中每个与$B$的任何行都不匹配的行，再多加一行。在这些多加的行中，$B$的各列全都是 `NULL`。因此，*左边*的表$A$的每一行至少出现一次。
:::

```sql
SELECT s.first_name, l.loan_id
FROM students AS s
LEFT JOIN loans AS l ON l.student_id = s.student_id
WHERE s.year = 11
ORDER BY s.student_id, l.loan_id;
```

| first_name | loan_id |
|---|---|
| Ben | 2 |
| Ben | 6 |
| Ella | 7 |
| Hugo | |

现在Hugo出现了一次，所有来自 `loans` 的列都是 `NULL`。注意 `students` 写在前面——也就是左边——因为我们想保留的是它的行。还有 `RIGHT JOIN`（右外连接），它保留右边那张表的每一行；以及 `FULL OUTER JOIN`（全外连接），它保留两张表中不匹配的行；SQLite从3.39版起支持它们，不过 `RIGHT JOIN` 总可以交换两张表改写成 `LEFT JOIN`，大多数人也是这样做的。

::: widget venn
sets: 2
labels: 学生; 借阅者
expr: 学生 & 借阅者
caption: 把`学生`看作所有学生编号的集合，把`借阅者`看作在 `loans` 中出现过的编号的集合。内连接保留同时在两个集合中的学生（阴影部分）。输入`学生`，可以看到左连接，它保留每一名学生；输入 `学生 - 借阅者`，可以看到从未借过书的学生——也就是下文 `WHERE l.loan_id IS NULL` 的技巧。因为每个借阅者都是学生（参照完整性），`借阅者`中位于`学生`之外的部分是空的。这张图显示的是*哪些*行留下来，而不是有*多少*行：一名有三次借阅的学生会得到三行。
:::

使用左连接时，有两种模式会反复出现。

**找出没有匹配的行。** 左连接之后，右边的列恰好在多加的行中为 `NULL`。因此，一个在真正匹配时绝不可能为 `NULL` 的列——例如右边那张表的主键——就能告诉我们哪些行没有配对：

```sql
SELECT b.title
FROM books AS b
LEFT JOIN loans AS l ON l.book_id = b.book_id
WHERE l.loan_id IS NULL;
```

| title |
|---|
| Atlas of Lost Cities |

**把零也算进去的计数。** 要统计每个学生的借阅次数，并把Hugo的$0$包括在内，就用左连接，并对右边那张表的某一列计数：

```sql
SELECT s.first_name, COUNT(*) AS wrong, COUNT(l.loan_id) AS loans
FROM students AS s
LEFT JOIN loans AS l ON l.student_id = s.student_id
GROUP BY s.student_id;
```

| first_name | wrong | loans |
|---|---|---|
| Amira | 3 | 3 |
| Ben | 2 | 2 |
| Chloe | 1 | 1 |
| Dev | 3 | 3 |
| Ella | 1 | 1 |
| Finn | 1 | 1 |
| Grace | 1 | 1 |
| Hugo | 1 | 0 |

（`wrong` 的意思是“错误的”。）

::: warning 左连接之后的COUNT(*)
`COUNT(*)` 统计的是*行*，而Hugo有一行——左连接为他多加的那一行——所以对一个从未借过任何东西的学生，`COUNT(*)` 报告有$1$次借阅。`COUNT(l.loan_id)` 统计的是非 `NULL` 值，而Hugo的 `loan_id` 是 `NULL`，所以它正确地给出$0$。左连接之后，一定要对右边那张表的列计数，最好是它的主键。
:::

::: quiz
哪条查询会列出从未借过书的学生？
- [ ] `SELECT s.first_name FROM students AS s JOIN loans AS l ON l.student_id = s.student_id WHERE l.loan_id IS NULL;`
- [x] `SELECT s.first_name FROM students AS s LEFT JOIN loans AS l ON l.student_id = s.student_id WHERE l.loan_id IS NULL;`
- [ ] `SELECT s.first_name FROM loans AS l LEFT JOIN students AS s ON l.student_id = s.student_id WHERE s.student_id IS NULL;`
::: solution
只有从 `students` 出发的左连接，才会为没有借阅的学生保留一行，其中 `l.loan_id` 为 `NULL`；然后 `WHERE` 恰好保留这些行，得到Hugo。内连接中没有这样的行，所以第一条查询什么也不返回。第三条保留的是每次*借阅*，而每次借阅都有学生，所以 `s.student_id` 从不为 `NULL`：它也什么都不返回。哪张表放在左边，决定了保留谁的不匹配的行。
:::
:::

当你不确定哪张表该放在左边时，把这句话补充完整：“我要列出*每一个*……”：每一个学生，每一本书。那张表就写在前面。

::: example 图书及其被借次数 {#ex-book-counts}
列出每本书及其被借的次数，次数多的在前，次数相同时按书名的字母顺序。
::: solution
每本书都必须出现，包括从未被借过的，所以 `books` 放在左连接的左边，并对借阅的键计数：

```sql
SELECT b.title, COUNT(l.loan_id) AS times
FROM books AS b
LEFT JOIN loans AS l ON l.book_id = b.book_id
GROUP BY b.book_id
ORDER BY times DESC, b.title;
```

| title | times |
|---|---|
| A Short Guide to Stars | 2 |
| Code of the Lighthouse | 2 |
| Midnight at Kestrel Bay | 2 |
| The Glass Orchard | 2 |
| The Silent Orbit | 2 |
| Numbers at Play | 1 |
| Rivers of Salt | 1 |
| Atlas of Lost Cities | 0 |

左连接有$12 + 1 = 13$行——每次借阅一行，再加上没有被借过的那本书的一行——分组后得到$8$行，每本书一行。各计数加起来是$12$，即借阅的次数，这可以快速检查有没有丢失或重复计算。
:::
:::

## 检查连接 {#sec-check}

有错误的连接通常仍能运行，并返回一张看起来合理的表。最好的防范是在运行之前就知道它*应该*返回多少行。

::: theorem 按键连接的行数 {#thm-join-rows}
设子表$C$有一个外键，引用父表$P$的主键。如果外键从不为 `NULL`，并且数据库具有参照完整性，那么

1. `C JOIN P ON`（外键 = 主键）的行数恰好与$C$相同；
2. `P LEFT JOIN C ON`（同样的条件）的行数等于$C$的行数，再加上$P$中没有子记录的行的个数。
:::

::: proof
(1) 取$C$的任意一行$c$。它的外键值不是 `NULL`，并且由参照完整性可知，它等于$P$中某一行的主键。主键是唯一的，所以它*恰好*等于$P$中*一行*的键。于是$c$恰好出现在连接的一行中，而连接的每一行都含有$C$的某一行；所以连接的行数与$C$相同。
(2) 内连接的每一行都是上述这样的行，所以内连接贡献$\lvert C \rvert$行，每一行都含有一个至少有一条子记录的父记录。对每个没有出现在内连接任何行中的父记录，即每个没有子记录的父记录，左连接再多加一行。
:::

对图书馆来说：`loans JOIN students` 有$12$行；`students LEFT JOIN loans` 有$12 + 1 = 13$行（多出Hugo）；`books LEFT JOIN loans` 有$12 + 1 = 13$行（多出*Atlas of Lost Cities*）。如果沿着外键连接得到的行比子表还多，那么条件就写错了。

::: warning 连接出错的三种方式
- **缺少条件。** `FROM loans, students` 而 `WHERE` 中没有匹配条件，会返回$96$行的笛卡尔积。由它算出的合计会大八倍，却仍然看起来像是真的。
- **用错了列。** `ON loans.student_id = books.book_id` 把学生编号与图书编号作比较。在这里它什么也匹配不到（`COUNT(*)` 得到$0$），但如果这些编号碰巧有重叠，它就会悄悄匹配上错误的行。要把外键与它所引用的主键连接起来。
- **有歧义的列名。** `SELECT student_id FROM loans JOIN students ON …` 会失败，提示 `ambiguous column name: student_id`（列名有歧义），因为两张表都有这一列。这个错误信息很有帮助：限定这一列（`s.student_id`）。

检查每一个新写的连接：用[[#thm-join-rows]]预测它的行数，并看几行，确认匹配起来的值确实属于一起。
:::

::: example 程序中的连接 {#ex-join-python}
编写一个程序，对十、十一和十二年级，分别打印该年级学生有多少本书未还，然后打印哪本书在谁手里。
::: solution
这条查询连接三张表，有一个参数，即年级：

```python
import sqlite3

con = sqlite3.connect("library.db")
sql = """SELECT s.first_name, s.last_name, b.title
         FROM loans AS l
         JOIN students AS s ON l.student_id = s.student_id
         JOIN books AS b ON l.book_id = b.book_id
         WHERE l.date_back IS NULL AND s.year = ?
         ORDER BY s.last_name, b.title"""
for year in [10, 11, 12]:
    rows = con.execute(sql, (year,)).fetchall()
    print("年级", year, "未还的书:", len(rows))
    for first, last, title in rows:
        print("  ", first, last, ":", title)
```

输出：

```text
年级 10 未还的书: 3
   Amira Khan : Midnight at Kestrel Bay
   Amira Khan : The Glass Orchard
   Finn Walsh : The Silent Orbit
年级 11 未还的书: 1
   Ben Okafor : A Short Guide to Stars
年级 12 未还的书: 1
   Dev Patel : A Short Guide to Stars
```

各计数之和$3 + 1 + 1 = 5$与没有 `date_back` 的五次借阅相符，理应如此：每次这样的借阅恰好属于一名学生，而这名学生恰好在一个年级。同一段查询文本用不同的参数使用了三次，这样既安全又高效。
:::
:::

::: history 连接与查询优化器
科德1970年的关系模型中，连接是对关系的少数几种运算之一，此外还有选择行和选取列；每条SQL查询都可以翻译成这些运算的组合。当时人们担心的是速度：两张大表如果连接得不小心，就成了笛卡尔积。20世纪70年代，IBM的System R项目用第一个基于代价的**查询优化器**回答了这个问题，帕特里夏·塞林格（Patricia Selinger）和同事们在1979年描述了它。优化器估计每一步会产生多少行，并选择代价最低的连接次序，以及每个连接的最佳方法。此后几乎每个关系数据库都按同样的原理工作，所以你可以把连接写成对结果的描述，而把方法交给系统。
:::

## 接下来学什么 {#sec-next}

从现在起，几乎每条查询里都会出现连接。[[databases-and-sql/changing-data]]用同样的 `WHERE` 条件来更新和删除行，[[databases-and-sql/database-design]]决定应该有哪些表——它建立的每一张关联表，都是为了被连接而设计的。[[databases-and-sql/normalisation]]会进一步拆分表，而连接正是把各部分重新拼起来的办法。嵌套循环连接和哈希连接，是[[algorithms-2]]中研究的时间与内存之间权衡的标准例子。

::: summary
- 在 `FROM` 中列出两张表，得到它们的笛卡尔积：所有的配对，共$m \times n$行。
- 内连接保留满足条件的行对，条件通常是外键 = 主键：`FROM A JOIN B ON A.key = B.key`。没有配对的行被丢掉。
- 对两张表中都有的列名加以限定，并使用简短的别名（`loans AS l`）。
- 连接$k$张表需要$k - 1$个连接条件；从中间的那张表开始，它存有各个外键。
- `WHERE`、`GROUP BY` 和聚合函数作用于连接后的行；按键分组，不要按姓名分组。
- 左外连接还保留左边那张表中没有匹配的每一行，右边的列填 `NULL`。用 `WHERE 右表.键 IS NULL` 找出没有匹配的行，用 `COUNT(右表.键)` 进行包括零在内的计数。
- 运行连接之前先预测行数：沿着非空的外键连接，并且具有参照完整性时，内连接的每一行对应一条子记录。
:::

## 习题

::: exercise 积的大小 {level=1 check="64"}
`SELECT * FROM students, books;` 返回多少行？（输入行数。）
::: solution
没有条件，所以结果是笛卡尔积：$8$名学生$\times$ $8$本书$= 64$行。
:::
:::

::: exercise 写一个连接 {level=1}
写一条查询，列出10A班学生借过的每本书的书名，以及学生的名字。
::: solution
```sql
SELECT s.first_name, b.title
FROM loans AS l
JOIN students AS s ON l.student_id = s.student_id
JOIN books    AS b ON l.book_id    = b.book_id
WHERE s.form = '10A';
```

它返回四行：Amira借过*Code of the Lighthouse*、*Midnight at Kestrel Bay*和*The Glass Orchard*，Finn借过*The Silent Orbit*（没有 `ORDER BY` 时，行的顺序不固定）。
:::
:::

::: exercise 左连接的大小 {level=1 check="13"}
`SELECT * FROM students AS s LEFT JOIN loans AS l ON l.student_id = s.student_id;` 返回多少行？（输入行数。）
::: solution
由[[#thm-join-rows]]：每次借阅一行（$12$行），再加上每名没有借阅的学生一行（只有Hugo），所以是$13$行。
:::
:::

::: exercise 悬疑书读者 {level=2}
写一条查询，列出借过悬疑书的学生，每人只列一次，按姓氏的字母顺序排列。解释为什么需要 `DISTINCT`。
::: solution
```sql
SELECT DISTINCT s.first_name, s.last_name
FROM students AS s
JOIN loans AS l ON l.student_id = s.student_id
JOIN books AS b ON b.book_id = l.book_id
WHERE b.genre = 'Mystery'
ORDER BY s.last_name;
```

| first_name | last_name |
|---|---|
| Amira | Khan |
| Grace | Li |
| Ella | Novak |

连接对悬疑书的每次*借阅*产生一行——共四行——而Amira借过两本悬疑书，所以如果没有 `DISTINCT`，她会出现两次。
:::
:::

::: exercise 改正查询 {level=2}
这条查询本应给出每个班级及其学生的借阅次数，但给出的数大得多。找出错误并改正。正确的结果应该是什么？

```sql
SELECT s.form, COUNT(*)
FROM loans AS l, students AS s
GROUP BY s.form;
```
::: solution
没有条件把两张表联系起来，所以这是在对$96$行的笛卡尔积分组，每个班级得到$12 \times$（该班学生人数）行：有两名学生的10A班会报告$24$。加上连接条件：

```sql
SELECT s.form, COUNT(*)
FROM loans AS l
JOIN students AS s ON l.student_id = s.student_id
GROUP BY s.form
ORDER BY s.form;
```

| form | COUNT(*) |
|---|---|
| 10A | 4 |
| 10B | 1 |
| 11A | 1 |
| 11B | 2 |
| 12A | 3 |
| 12B | 1 |

各计数加起来是$12$，即借阅的次数——这可以快速检查连接是否正确。
:::
:::

::: exercise 同一作者 {level=2 check="12"}
这个自连接返回多少行？（输入行数。）

```sql
SELECT a.title, b.title
FROM books AS a JOIN books AS b ON a.author = b.author;
```
::: solution
使用两个别名，一张表可以与自身连接。每本书与同一作者的每本书配对，*包括它自己*。J. Moreau和M. Lindqvist各有$2$本书，各得到$2 \times 2 = 4$对；另外四位作者各有一本书，各得到$1$对。总数是$4 + 4 + 4 = 12$。这不是沿着外键的连接，所以[[#thm-join-rows]]不适用，行数可以超过任何一张表的大小。
:::
:::

::: exercise 同班的学生对 {level=3}
写一个自连接，列出同一个班级中每一对不同的学生，每对只列一次。解释为什么你用的条件使每一对只列出一次而不是两次，以及为什么它排除了学生与自己配成的对。
::: solution
```sql
SELECT a.first_name, b.first_name, a.form
FROM students AS a
JOIN students AS b ON a.form = b.form AND a.student_id < b.student_id;
```

| first_name | first_name | form |
|---|---|---|
| Amira | Finn | 10A |
| Ben | Hugo | 11B |

如果只有 `a.form = b.form`，Amira与Finn这一对会以(Amira, Finn)和(Finn, Amira)两种形式出现，而且每个学生还会与自己配对。要求 `a.student_id < b.student_id`，就恰好保留每一对的一种次序——编号较小的在前——并排除编号相等的情况。其他班级各只有一名学生，所以没有配对。
:::
:::

::: exercise 用ON还是WHERE？ {level=3}
图书管理员想列出*每一个*学生，以及他们目前借出未还的书的书名（没有则留空）。比较下面两条查询。哪一条是对的？它们为什么不同？

```sql
-- 查询A
SELECT s.first_name, b.title
FROM students AS s
LEFT JOIN loans AS l ON l.student_id = s.student_id AND l.date_back IS NULL
LEFT JOIN books AS b ON b.book_id = l.book_id
ORDER BY s.student_id, l.loan_id;

-- 查询B
SELECT s.first_name, b.title
FROM students AS s
LEFT JOIN loans AS l ON l.student_id = s.student_id
LEFT JOIN books AS b ON b.book_id = l.book_id
WHERE l.date_back IS NULL
ORDER BY s.student_id, l.loan_id;
```
::: solution
查询A是对的。它返回九行：

| first_name | title |
|---|---|
| Amira | Midnight at Kestrel Bay |
| Amira | The Glass Orchard |
| Ben | A Short Guide to Stars |
| Chloe | |
| Dev | A Short Guide to Stars |
| Ella | |
| Finn | The Silent Orbit |
| Grace | |
| Hugo | |

查询B只返回六行：Amira（两次）、Ben、Dev、Finn和Hugo。在A中，条件 `l.date_back IS NULL` 是*匹配*的一部分：学生已归还的借阅只是匹配不上而已，如果什么也匹配不上，左连接仍会保留这名学生，并填上 `NULL`。在B中，左连接先保留每次借阅，然后由 `WHERE` 筛选连接后的行：Chloe唯一的一行是她已归还的借阅，它的 `date_back` 不是 `NULL`，所以这一行被扔掉，Chloe就完全消失了——Ella和Grace也是如此。Hugo在B中能留下来只是碰巧：他那多加的一行在*每个*借阅列中都是 `NULL`，包括 `date_back`。规则是：使用左连接时，对右边那张表所设的、决定*什么算匹配*的条件，应当写在 `ON` 中；对右边那张表设的 `WHERE` 条件，会去掉左连接本来要保留的那些不匹配的行。
:::
:::
