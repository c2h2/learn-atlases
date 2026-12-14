图书管理员有许多问题。我们有哪些科学类图书？哪些书还没有还？这学期谁借的书最多？历史书平均有多少页？在电子表格里，你要靠筛选、排序和写公式来逐个回答，下周数据变了还得再来一遍。在数据库里，每个问题只需写一次，写成一条**查询**，由数据库来回答——依据的是今天的数据，用时不到一秒，不管表里有十二行还是一千两百万行。

查询用**SQL**（Structured Query Language，结构化查询语言；读作“S-Q-L”或“sequel”）编写。这一章讲授 `SELECT` 语句，它对单张表提出问题：选择列，用 `WHERE` 选择行，用 `ORDER BY` 排序，并用聚合函数、`GROUP BY` 和 `HAVING` 汇总。每条查询都在[[databases-and-sql/tables-and-keys]]的图书馆数据库上运行，你可以自己用Python逐一运行。这里的思想与[[working-with-data/asking-questions-of-data]]中筛选和汇总数据时相同；新的是有了一种精确的语言来表达它们。

## 准备工作 {#sec-setup}

下面这个程序在你运行它的文件夹里创建图书馆数据库，存为文件 `library.db`。在尝试各条查询之前运行一次；以后只要想要一份全新的副本，就再运行一次（后面几章会修改数据）。

```python
import os
import sqlite3

SCHEMA_AND_DATA = """
CREATE TABLE students (
  student_id INTEGER PRIMARY KEY,
  first_name TEXT NOT NULL,
  last_name  TEXT NOT NULL,
  year       INTEGER NOT NULL,
  form       TEXT NOT NULL
);
CREATE TABLE books (
  book_id   INTEGER PRIMARY KEY,
  title     TEXT NOT NULL,
  author    TEXT NOT NULL,
  genre     TEXT NOT NULL,
  published INTEGER,
  pages     INTEGER
);
CREATE TABLE loans (
  loan_id    INTEGER PRIMARY KEY,
  student_id INTEGER NOT NULL REFERENCES students(student_id),
  book_id    INTEGER NOT NULL REFERENCES books(book_id),
  date_out   TEXT NOT NULL,
  date_back  TEXT
);
INSERT INTO students VALUES
 (1,'Amira','Khan',10,'10A'),
 (2,'Ben','Okafor',11,'11B'),
 (3,'Chloe','Martin',10,'10B'),
 (4,'Dev','Patel',12,'12A'),
 (5,'Ella','Novak',11,'11A'),
 (6,'Finn','Walsh',10,'10A'),
 (7,'Grace','Li',12,'12B'),
 (8,'Hugo','Silva',11,'11B');
INSERT INTO books VALUES
 (101,'The Silent Orbit','R. Adeyemi','Science fiction',2015,320),
 (102,'Rivers of Salt','M. Lindqvist','History',2009,410),
 (103,'Code of the Lighthouse','J. Moreau','Mystery',2018,280),
 (104,'A Short Guide to Stars','P. Ramos','Science',2021,150),
 (105,'The Glass Orchard','H. Tanaka','Fantasy',2012,512),
 (106,'Numbers at Play','S. Mensah','Science',2019,220),
 (107,'Midnight at Kestrel Bay','J. Moreau','Mystery',2021,300),
 (108,'Atlas of Lost Cities','M. Lindqvist','History',NULL,360);
INSERT INTO loans VALUES
 (1,1,103,'2026-09-02','2026-09-12'),
 (2,2,101,'2026-09-03','2026-09-20'),
 (3,1,107,'2026-09-14',NULL),
 (4,3,105,'2026-09-15','2026-10-01'),
 (5,4,102,'2026-09-15','2026-09-29'),
 (6,2,104,'2026-09-22',NULL),
 (7,5,103,'2026-09-23','2026-10-03'),
 (8,6,101,'2026-09-28',NULL),
 (9,4,106,'2026-10-01','2026-10-08'),
 (10,1,105,'2026-10-02',NULL),
 (11,7,107,'2026-10-05','2026-10-15'),
 (12,4,104,'2026-10-09',NULL);
"""

if os.path.exists("library.db"):
    os.remove("library.db")          # 从一份全新的副本重新开始
con = sqlite3.connect("library.db")
con.executescript(SCHEMA_AND_DATA)
con.commit()
for table in ["students", "books", "loans"]:
    n = con.execute(f"SELECT COUNT(*) FROM {table}").fetchone()[0]   # 表名来自我们自己的列表
    print(table, n)
con.close()
```

输出：

```text
students 8
books 8
loans 12
```

`genre` 列中的类别是英文：Science是科学，Science fiction是科幻，History是历史，Mystery是悬疑，Fantasy是奇幻。`executescript` 一次运行多条SQL语句。要运行一条查询并查看结果，可以用一个小小的辅助函数，它先打印列名，再打印每一行：

```python
import sqlite3

con = sqlite3.connect("library.db")

def show(sql):
    cur = con.execute(sql)
    print(" | ".join(col[0] for col in cur.description))   # 列名
    for row in cur:
        print(" | ".join(str(value) for value in row))

show("SELECT title, author, pages FROM books WHERE genre = 'Science'")
```

输出：

```text
title | author | pages
A Short Guide to Stars | P. Ramos | 150
Numbers at Play | S. Mensah | 220
```

从现在起，我们用SQL写出每条查询，并把结果显示为表格；结果中的空单元格表示缺失值 `NULL`（在Python中显示为 `None`）。你也可以把查询输入 `sqlite3` 命令行程序，或者输入DB Browser for SQLite之类的图形工具；结果是一样的。

## 选择列：SELECT和FROM {#sec-select}

::: definition 查询 {#def-query}
**查询**是向数据库索取数据的请求。SQL的 `SELECT` 查询描述它想要的结果——哪张表、哪些行、哪些列——并返回一张新表，即**结果集**。查询不会改变它所读取的数据。
:::

最小的有用查询只需写出列名和表名：

```sql
SELECT title, author FROM books;
```

结果有所指定的两列，每本书占一行。`SELECT *` 的意思是“所有列”，想快速看一眼时很方便，但在程序中最好避免：如果以后有人给表添加了一列，原来期望得到六个值的程序就会突然得到七个。

SQL关键字不区分大小写——`select`、`SELECT` 和 `Select` 是一样的——但习惯上用大写，使它们与表名和列名区别开来。一条语句可以写成好几行，以分号结束（Python的 `execute` 允许省略分号）。

`SELECT` 列表中的列可以是由每一行计算出来的**表达式**，而 `AS` 为结果中的列命名：

```sql
SELECT title, published, 2026 - published AS age
FROM books;
```

结果：

| title | published | age |
|---|---|---|
| The Silent Orbit | 2015 | 11 |
| Rivers of Salt | 2009 | 17 |
| Code of the Lighthouse | 2018 | 8 |
| A Short Guide to Stars | 2021 | 5 |
| The Glass Orchard | 2012 | 14 |
| Numbers at Play | 2019 | 7 |
| Midnight at Kestrel Bay | 2021 | 5 |
| Atlas of Lost Cities | | |

*Atlas of Lost Cities*（《失落之城地图集》）没有出版年份，所以 `2026 - published` 没有东西可减：与 `NULL` 做算术，得到的是 `NULL`。在SQL的每个部分，缺失值都需要小心对待，我们下面还会谈到它们。

`SELECT DISTINCT` 去掉结果中重复的行。`SELECT author FROM books` 得到八行，其中J. Moreau和M. Lindqvist各出现两次；`SELECT DISTINCT author FROM books` 得到六行。

## 选择行：WHERE {#sec-where}

`WHERE` 只保留使条件为真的行。

```sql
SELECT title, author, pages
FROM books
WHERE genre = 'Science';
```

结果：

| title | author | pages |
|---|---|---|
| A Short Guide to Stars | P. Ramos | 150 |
| Numbers at Play | S. Mensah | 220 |

文本值放在**单引号**里；数不加引号。比较时使用下列运算符：

| 运算符 | 含义 | 例子 |
|---|---|---|
| `=` | 等于（一个 `=`，而不是Python中的 `==`） | `year = 10` |
| `<>` 或 `!=` | 不等于 | `genre <> 'History'` |
| `<`、`>`、`<=`、`>=` | 小于、大于…… | `pages > 300` |
| `BETWEEN a AND b` | 从$a$到$b$，*包括两端* | `pages BETWEEN 200 AND 300` |
| `IN (…)` | 等于列表中的某一个 | `form IN ('10A', '11B')` |
| `LIKE` | 与文本模式匹配 | `title LIKE 'The %'` |
| `IS NULL`、`IS NOT NULL` | 值缺失，或值存在 | `date_back IS NULL` |

条件用 `AND`、`OR` 和 `NOT` 组合起来，与Python中的 `and`、`or` 和 `not` 完全一样，并用括号来分组。和Python一样，`NOT` 的优先级最高，其次是 `AND`，再次是 `OR`。

::: example 对两个字段设条件 {#ex-where}
列出超过300页的图书，最长的排在最前；然后列出10A班和11B班的学生，先按班级再按名字排序。
::: solution
```sql
SELECT title, pages
FROM books
WHERE pages > 300
ORDER BY pages DESC;
```

| title | pages |
|---|---|
| The Glass Orchard | 512 |
| Rivers of Salt | 410 |
| Atlas of Lost Cities | 360 |
| The Silent Orbit | 320 |

```sql
SELECT first_name, form
FROM students
WHERE form IN ('10A', '11B')
ORDER BY form, first_name;
```

| first_name | form |
|---|---|
| Amira | 10A |
| Finn | 10A |
| Ben | 11B |
| Hugo | 11B |

`IN ('10A', '11B')` 是 `form = '10A' OR form = '11B'` 的简写。排序在后面的小节中解释；这里的 `ORDER BY form, first_name` 先按班级排序，班级相同时再按名字排序。
:::
:::

### 用LIKE匹配模式

`LIKE` 把文本与一个模式作比较，模式中的 `%` 代表任意一串字符（也可以没有字符），`_` 恰好代表一个字符。

| 模式 | 匹配 | 在图书馆中 |
|---|---|---|
| `'The %'` | 以“The ”开头 | *The Silent Orbit*、*The Glass Orchard* |
| `'%of%'` | 任何位置含有“of” | *Rivers of Salt*、*Code of the Lighthouse*、*Atlas of Lost Cities* |
| `'_e%'` | 第二个字母是“e” | Ben、Dev（在 `first_name` 中） |
| `'science%'` | 以“science”开头 | Science fiction、Science（在 `genre` 中） |

最后一行显示了SQLite的一个特点：`LIKE` 忽略大写字母与小写字母的差别（对英文字母而言），所以 `'science%'` 匹配了 `Science`。其他系统有所不同——PostgreSQL的 `LIKE` 区分大小写——所以如果大小写很重要，就要明确写出来，例如 `lower(genre) LIKE 'science%'`。

::: example 一段日期范围 {#ex-between}
列出从9月15日到9月30日（含首尾两天）借出的借阅。解释为什么在这里把日期当作文本比较是可行的，以及如果日期存成 `15/09/2026` 这种形式会出什么问题。
::: solution
```sql
SELECT loan_id, date_out
FROM loans
WHERE date_out BETWEEN '2026-09-15' AND '2026-09-30';
```

| loan_id | date_out |
|---|---|
| 4 | 2026-09-15 |
| 5 | 2026-09-15 |
| 6 | 2026-09-22 |
| 7 | 2026-09-23 |
| 8 | 2026-09-28 |

`BETWEEN` 包括两端，所以9月15日的两次借阅被保留下来。日期是文本，而文本从左到右逐个字符比较。在 `YYYY-MM-DD` 形式中，年在最前，然后是月，然后是日，所以逐个字符比较的顺序与时间顺序相同（[[databases-and-sql/tables-and-keys#sec-types]]）。如果写成 `DD/MM/YYYY`（日/月/年），就会先比较日：`'03/10/2026'`（10月3日）会被算作*介于* `'01/09/2026'` 和 `'30/09/2026'` 之间，因为 `'03'` 位于 `'01'` 和 `'30'` 之间。查询仍然能运行，却会悄悄地给出错误的答案。
:::
:::

::: example 括号很重要 {#ex-precedence}
图书管理员想要超过400页的悬疑书或奇幻书。解释为什么第一条查询得到三本书，而第二条只得到一本。

```sql
SELECT title FROM books
WHERE genre = 'Mystery' OR genre = 'Fantasy' AND pages > 400;
```

```sql
SELECT title FROM books
WHERE (genre = 'Mystery' OR genre = 'Fantasy') AND pages > 400;
```
::: solution
`AND` 先于 `OR` 起作用，所以第一条查询的意思是 `genre = 'Mystery' OR (genre = 'Fantasy' AND pages > 400)`：*所有*悬疑书，加上长篇的奇幻书。

| title |
|---|
| Code of the Lighthouse |
| The Glass Orchard |
| Midnight at Kestrel Bay |

第二条查询表达的才是图书管理员的意思：括号使 `OR` 先进行，然后只有长篇的书留下来。

| title |
|---|
| The Glass Orchard |

两条查询运行时都不报错，这正是这种错误危险的地方。只要条件中混用了 `AND` 和 `OR`，就写上括号，哪怕并不需要。
:::
:::

用图来看，两个条件的区别最清楚。每个圆是具有某一种性质的图书的集合；一个 `WHERE` 条件挑出一个区域。

::: widget venn
sets: 3
labels: 悬疑; 奇幻; 长篇
expr: 悬疑 | (奇幻 & 长篇)
caption: `长篇`是超过400页的图书的集合。阴影区域是[[#ex-precedence]]中第一条查询所选出的：全部`悬疑`书（Mystery），加上`奇幻`书（Fantasy）中落在`长篇`里的部分。输入 `(悬疑 | 奇幻) & 长篇`，看看图书管理员想要的是什么。`NOT`（非）用 `'` 来写：试试用 `长篇'` 表示“不是长篇”。
:::

### 缺失值：NULL

`NULL` 不是像 `0` 或 `''` 那样的值；它的意思是“未知”或“不适用”。SQL在比较 `NULL` 时会问“这有可能为真吗？”：`NULL = 2015` 既不是真也不是假，而是*未知*，`NULL = NULL` 也是如此（两个未知的年份可能相等，也可能不相等）。`WHERE` 只在条件确定为真时才保留一行，所以条件为未知的行会被丢掉。

::: warning 绝不要写 `= NULL`
要找出还没有归还的书，很自然会猜测这样写：

```sql
SELECT COUNT(*) FROM loans WHERE date_back = NULL;
```

它返回 `0`：对每一行来说，`date_back = NULL` 都是未知，所以一行也没有保留。正确的检验是 `IS NULL`：

```sql
SELECT loan_id, student_id, book_id FROM loans WHERE date_back IS NULL;
```

| loan_id | student_id | book_id |
|---|---|---|
| 3 | 1 | 107 |
| 6 | 2 | 104 |
| 8 | 6 | 101 |
| 10 | 1 | 105 |
| 12 | 4 | 104 |

第二个陷阱：`WHERE published < 2015 OR published >= 2015` 看起来对每本书都一定为真，可它只返回八本中的七本。对*Atlas of Lost Cities*来说，两半条件都是未知。如果某一列可以为空，就要问问自己，每个条件会怎样对待那些空的行。
:::

::: quiz
这条查询返回多少行？

```sql
SELECT title FROM books WHERE NOT genre = 'Science' AND published > 2014;
```
- [ ] 2
- [x] 3
- [ ] 4
- [ ] 6
::: solution
`NOT` 只作用于 `genre = 'Science'`。不是科学类且在2014年之后出版的书是*The Silent Orbit*（2015）、*Code of the Lighthouse*（2018）和*Midnight at Kestrel Bay*（2021）。*Atlas of Lost Cities*不是科学类，但它的 `published` 是 `NULL`，所以 `published > 2014` 是未知，这一行被丢掉。
:::
:::

## 排序：ORDER BY和LIMIT {#sec-order}

表中的行没有保证的顺序，结果中的行也没有，除非查询要求某种顺序。`ORDER BY` 按一个或多个列或表达式对结果排序，每一个后面可以跟 `ASC`（升序，默认）或 `DESC`（降序）。前面的列相同时，由后面的列决定先后。文本按字母顺序排序，数按大小排序，写成 `YYYY-MM-DD` 的日期按时间顺序排序。在SQLite中，`NULL` 算作比任何值都小，所以升序时排在最前（其他系统可能不同）。

`LIMIT n` 只保留排序后结果的前$n$行，“前3名”之类的问题就是这样回答的：

```sql
SELECT title, pages FROM books ORDER BY pages LIMIT 3;
```

| title | pages |
|---|---|
| A Short Guide to Stars | 150 |
| Numbers at Play | 220 |
| Code of the Lighthouse | 280 |

如果没有 `ORDER BY`，`LIMIT 3` 会返回*某*三行——在SQLite中通常是最先存入的三行，但没有什么能保证这一点。

## 汇总：聚合函数 {#sec-aggregate}

到目前为止，结果中的每一行都来自表中的一行。而**聚合函数**则把许多行合并成一个值。

::: definition 聚合函数 {#def-aggregate}
**聚合函数**取一组行中某一列的值，返回单个值。标准的聚合函数有 `COUNT(*)`（行数）、`COUNT(column)`（该列中非 `NULL` 值的个数）、`SUM`（求和）、`AVG`（平均值）、`MIN`（最小值）和 `MAX`（最大值）。除了 `COUNT(*)` 之外，每个聚合函数都忽略 `NULL` 值。
:::

```sql
SELECT COUNT(*), COUNT(published), MIN(published), MAX(pages), AVG(pages), SUM(pages)
FROM books;
```

| COUNT(*) | COUNT(published) | MIN(published) | MAX(pages) | AVG(pages) | SUM(pages) |
|---|---|---|---|---|---|
| 8 | 7 | 2009 | 512 | 319.0 | 2552 |

图书有$8$本，但出版年份只有$7$个。平均页数是$2552 / 8 = 319$页。如果有 `WHERE` 子句，聚合只对符合条件的行进行：`SELECT COUNT(*), SUM(pages), AVG(pages) FROM books WHERE genre = 'Mystery'` 得到$2$、$580$和$290.0$。

数据库为最后这条查询所做的，是一个你自己就能写出来的循环。单步执行它，并作比较：

::: widget tracer
code: genres = ["Science fiction", "History", "Mystery", "Science", "Fantasy", "Science", "Mystery", "History"] | pages = [320, 410, 280, 150, 512, 220, 300, 360] | count = 0 | total = 0 | for i in range(len(genres)): |     if genres[i] == "Mystery": |         count = count + 1 |         total = total + pages[i] | print(count, total, total / count)
vars: i; count; total
caption: 这个循环所做的，与 `SELECT COUNT(*), SUM(pages), AVG(pages) FROM books WHERE genre = 'Mystery'` 相同：`if` 就是 `WHERE`，`count` 就是 `COUNT(*)`，`total` 就是 `SUM(pages)`，`total / count` 就是 `AVG(pages)`。注意跟踪表只在 `i = 2` 和 `i = 6` 时发生变化。SQL说的是*要什么*；循环说的是*怎样做*。
:::

## 分组：GROUP BY和HAVING {#sec-group}

“*每个类别*有多少本书？”需要每个类别一个计数，而不是整张表一个计数。`GROUP BY` 把行按照相同的值分成若干组，然后把聚合函数分别应用于每一组，每组得到一个结果行。

```sql
SELECT genre, COUNT(*) AS books, AVG(pages) AS avg_pages
FROM books
GROUP BY genre;
```

| genre | books | avg_pages |
|---|---|---|
| Fantasy | 1 | 512.0 |
| History | 2 | 385.0 |
| Mystery | 2 | 290.0 |
| Science | 2 | 185.0 |
| Science fiction | 1 | 320.0 |

分组查询的 `SELECT` 列表应当只包含分组所用的列和聚合函数。（要求 `title` 是没有意义的——两个历史书名中，History那一行该显示哪一个？大多数系统会拒绝这样的查询；SQLite却悄悄挑一个，这更糟。）

要只保留某些组，就用 `HAVING`。它像 `WHERE`，但它是在聚合值算出之后才对组进行检验，所以可以使用聚合值：

```sql
SELECT author, COUNT(*) FROM books
GROUP BY author
HAVING COUNT(*) > 1;
```

| author | COUNT(*) |
|---|---|
| J. Moreau | 2 |
| M. Lindqvist | 2 |

`WHERE` 在分组*之前*筛选行；`HAVING` 在分组*之后*筛选组。写 `WHERE COUNT(*) > 1` 是错误的（SQLite会报告 `misuse of aggregate: COUNT()`，即聚合函数使用不当），因为 `WHERE` 执行时还没有任何组。

`SELECT` 语句的各个子句总是按固定的顺序书写，而这*不是*它们起作用的顺序。知道了第二种顺序，就能解释上面的大部分规则。

::: algorithm SELECT查询怎样求值 {#alg-select-order}
```text
SELECT 各列              -- 书写顺序：     SELECT, FROM, WHERE,
FROM 表                                    GROUP BY, HAVING,
WHERE 行条件                               ORDER BY, LIMIT
GROUP BY 分组列
HAVING 组条件
ORDER BY 排序列
LIMIT n

逻辑上的求值顺序：
1. FROM      取出表中的每一行
2. WHERE     保留使行条件为真的行
3. GROUP BY  把剩下的行按分组列的值是否相等分成若干组
             （没有GROUP BY但有聚合函数时：所有行组成一组）
4. HAVING    保留使组条件为真的组
5. SELECT    算出输出的各列：每行得到一行，或每组得到一行
6. ORDER BY  对输出的行排序
7. LIMIT     保留前n行
```
:::

DBMS可以用任何能得到同样结果的方式来完成工作——例如用索引来处理 `WHERE`——但结果总是如同这些步骤按这个顺序发生一样。正因为如此，第5步中起的别名可以用在 `ORDER BY` 中（第6步），而 `WHERE`（第2步）不能检验聚合值。

::: example 借书最多的人 {#ex-group-order}
哪三名学生的借阅次数最多？显示他们的 `student_id` 和借阅次数，次数多的在前，次数相同时编号小的在前。
::: solution
```sql
SELECT student_id, COUNT(*) AS loans
FROM loans
GROUP BY student_id
ORDER BY loans DESC, student_id
LIMIT 3;
```

| student_id | loans |
|---|---|
| 1 | 3 |
| 4 | 3 |
| 2 | 2 |

按照[[#alg-select-order]]：取出全部12次借阅（1）；没有 `WHERE`（2）；把它们分成七组，每个借过书的学生一组（3）；每组变成一行，带有它的计数（5）；各行按计数从大到小排序，计数相同时按编号排序（6）；保留前三行（7）。学生1和4（Amira和Dev）并列，都是三次借阅；由于规定了并列时的次序，Amira排在前面。如果没有这个规定，Amira和Dev谁先谁后——以及有几名学生并列第三时，出现的是*哪一个*——就由DBMS随意决定了。要显示姓名而不是编号，我们还需要 `students` 表：那就是连接，见[[databases-and-sql/joins]]。
:::
:::

::: example 同时使用WHERE和HAVING {#ex-where-having}
对于不到400页的图书，统计每个类别的数量；然后只显示*全部*图书的平均长度超过250页的类别。写成两条单独的查询。
::: solution
第一个问题在分组之前筛选行，所以用 `WHERE`：

```sql
SELECT genre, COUNT(*) AS books
FROM books
WHERE pages < 400
GROUP BY genre
ORDER BY genre;
```

| genre | books |
|---|---|
| History | 1 |
| Mystery | 2 |
| Science | 2 |
| Science fiction | 1 |

*The Glass Orchard*（512页）和*Rivers of Salt*（410页）在分组之前就被去掉了，所以Fantasy完全消失，History只统计了*Atlas of Lost Cities*。

第二个问题按聚合值筛选组，所以用 `HAVING`：

```sql
SELECT genre, COUNT(*) AS books, SUM(pages) AS total_pages
FROM books
GROUP BY genre
HAVING AVG(pages) > 250
ORDER BY total_pages DESC;
```

| genre | books | total_pages |
|---|---|---|
| History | 2 | 770 |
| Mystery | 2 | 580 |
| Fantasy | 1 | 512 |
| Science fiction | 1 | 320 |

只有Science（平均$185$页）被去掉。注意 `HAVING` 可以使用 `SELECT` 列表中没有的聚合值 `AVG(pages)`。
:::
:::

::: quiz
哪条查询会列出每个年级及其学生人数？
- [ ] `SELECT year, COUNT(*) FROM students;`
- [x] `SELECT year, COUNT(*) FROM students GROUP BY year;`
- [ ] `SELECT year, COUNT(*) FROM students WHERE year GROUP BY COUNT(*);`
- [ ] `SELECT DISTINCT year FROM students;`
::: solution
按 `year` 分组，每个年级得到一行及其计数：10 → 3，11 → 3，12 → 2。没有 `GROUP BY` 时整张表是一组，所以第一条查询只得到一行。`DISTINCT` 列出各个年级，却什么也不统计。
:::
:::

## 在程序中使用查询 {#sec-python}

程序通常希望把结果的各行作为Python的值，用来计算或显示。`fetchall()` 返回一个元组列表，而占位符 `?` 让程序可以安全地把一个值放进查询——绝不要用 `+` 或f-string把值拼进SQL文本，原因在[[databases-and-sql/integrity-and-privacy]]中解释。

::: example 带参数的查询 {#ex-param}
编写一个程序，向数据库查询某个给定类别的图书的书名和页数，最短的在前，然后报告共有多少本书、多少页。
::: solution
```python
import sqlite3

con = sqlite3.connect("library.db")
genre = "Mystery"
rows = con.execute("SELECT title, pages FROM books WHERE genre = ? ORDER BY pages",
                   (genre,)).fetchall()
print(rows)
total = sum(pages for title, pages in rows)
print(len(rows), "本书，共", total, "页")
```

输出：

```text
[('Code of the Lighthouse', 280), ('Midnight at Kestrel Bay', 300)]
2 本书，共 580 页
```

`execute` 的第二个参数是一个由值组成的元组，每个 `?` 对应一个值；带逗号的 `(genre,)` 是只有一项的元组。值由数据库来填入，所以含有撇号的类别，例如 `Children's`（儿童读物），不会带来任何麻烦。这里的合计是在Python中计算的；`SELECT COUNT(*), SUM(pages) FROM books WHERE genre = ?` 则会让数据库来算。对大型表来说，后者通常更好，因为只有一行需要从数据库传到程序。
:::
:::

::: history SEQUEL与SQL
科德提出关系模型之后，IBM圣何塞实验室的两位研究人员钱伯林（Donald Chamberlin）和博伊斯（Raymond Boyce）着手设计一种不是数学家的人也能使用的查询语言。他们1974年的论文描述了SEQUEL，即“结构化英语查询语言”（Structured English Query Language），其中的查询读起来几乎就像一个英语句子：`SELECT title FROM books WHERE genre = 'Science'`。后来由于“SEQUEL”已经是一个注册商标，这个名字被缩短为SQL，这就是许多人至今仍把它读作“sequel”的原因。SQL于1986年由美国国家标准学会（ANSI）、1987年由国际标准化组织（ISO）定为标准，至今仍是几乎所有关系数据库的语言。每个系统都会加上自己的扩充，所以一些小细节——比如 `LIKE` 是否区分大小写——在各系统之间有所不同。
:::

## 接下来学什么 {#sec-next}

本章的每条查询都只读取一张表，所以在我们想要姓名的地方，它只能显示编号。[[databases-and-sql/joins]]通过匹配键来组合表，这样一条查询就能说出“Amira Khan有3次借阅”。[[databases-and-sql/changing-data]]从读取数据转向修改数据，你会发现 `UPDATE` 和 `DELETE` 使用的正是本章的 `WHERE` 条件。查找、排序和计数也是[[algorithms-1]]的主题；DBMS使用的是同样的算法，并替你作出选择。

::: summary
- `SELECT 各列 FROM 表` 返回一张新表；列可以是表达式，用 `AS` 命名，`DISTINCT` 去掉重复的行。
- `WHERE` 保留使条件为真的行，可用 `=`、`<>`、`<`、`>`、`BETWEEN`、`IN`、`LIKE`（`%` 代表任意一串字符，`_` 代表一个字符）、`IS NULL`，以及 `AND`、`OR`、`NOT`——只要混用了 `AND` 和 `OR`，就加上括号。
- `NULL` 表示未知：与它比较的结果是未知，所以要用 `IS NULL` 来检验；并且记住，除 `COUNT(*)` 以外的聚合函数都忽略它。
- `ORDER BY` 排序（`ASC`、`DESC`，可用几个排序列来处理并列）；`LIMIT` 保留最前面的几行；没有 `ORDER BY` 时，顺序得不到保证。
- 聚合函数 `COUNT`、`SUM`、`AVG`、`MIN`、`MAX` 汇总许多行；`GROUP BY` 使每组得到一个结果行；`HAVING` 筛选组，`WHERE` 筛选行。
- 各子句的书写顺序是SELECT、FROM、WHERE、GROUP BY、HAVING、ORDER BY、LIMIT，但起作用的顺序是FROM、WHERE、GROUP BY、HAVING、SELECT、ORDER BY、LIMIT。
- 在Python中，`con.execute(sql, values).fetchall()` 返回一个元组列表；用占位符 `?` 把值放进查询。
:::

## 习题

::: exercise 十一年级 {level=1 check="3"}
`SELECT * FROM students WHERE year = 11;` 返回多少行？（输入行数。）
::: solution
三行：Ben Okafor、Ella Novak和Hugo Silva。
:::
:::

::: exercise 写出查询 {level=1}
写出查询，分别列出：(a) 历史书的书名和作者，按书名的字母顺序排列；(b) 十二年级学生的名和姓；(c) 2021年出版的图书的书名。
::: solution
```sql
SELECT title, author FROM books WHERE genre = 'History' ORDER BY title;
SELECT first_name, last_name FROM students WHERE year = 12;
SELECT title FROM books WHERE published = 2021;
```

(a) 得到*Atlas of Lost Cities*（M. Lindqvist），然后是*Rivers of Salt*（M. Lindqvist）；(b) 得到Dev Patel和Grace Li；(c) 得到*A Short Guide to Stars*和*Midnight at Kestrel Bay*。
:::
:::

::: exercise 已归还的图书 {level=1 check="7"}
`SELECT COUNT(*) FROM loans WHERE date_back IS NOT NULL;` 返回哪个数？（输入这个数。）
::: solution
共有$12$次借阅，其中$5$次尚未归还（`date_back` 是 `NULL`），所以已归还的有$12 - 5 = 7$次。
:::
:::

::: exercise 找出错误 {level=2}
这条查询本想列出10A班和10B班的学生，却列出了全部八名学生。解释原因，并加以改正。

```sql
SELECT first_name, form FROM students WHERE form = '10A' OR '10B';
```
::: solution
`OR` 连接的是两个*条件*，而单独一个 `'10B'` 并没有与 `form` 作比较。SQLite把文本 `'10B'` 转换成数，当作真假值来看待——它以 `10` 开头，所以变成$10$，算作真。于是条件对每一行都为真。（其他系统则会报错。）改正的办法是两次都与 `form` 比较，或者使用 `IN`：

```sql
SELECT first_name, form FROM students WHERE form = '10A' OR form = '10B';
SELECT first_name, form FROM students WHERE form IN ('10A', '10B');
```

两条查询都返回Amira（10A）、Chloe（10B）和Finn（10A）。
:::
:::

::: exercise 写过几本书的作者 {level=2 check="2"}
这条查询返回多少行？（输入行数。）

```sql
SELECT author, COUNT(*) FROM books GROUP BY author HAVING COUNT(*) > 1;
```
::: solution
六位作者分别有$1, 2, 2, 1, 1, 1$本书（R. Adeyemi、M. Lindqvist、J. Moreau、P. Ramos、H. Tanaka、S. Mensah）。只有J. Moreau和M. Lindqvist有不止一本，所以结果有$2$行。
:::
:::

::: exercise 每月的借阅 {level=2}
`substr(date_out, 1, 7)` 给出像 `'2026-09-14'` 这样的日期的前七个字符，即 `'2026-09'`。写一条查询，统计每个月的借阅次数，并预测它的结果。
::: solution
```sql
SELECT substr(date_out, 1, 7) AS month, COUNT(*) AS loans
FROM loans
GROUP BY month;
```

| month | loans |
|---|---|
| 2026-09 | 8 |
| 2026-10 | 4 |

第1–8次借阅在九月借出，第9–12次在十月借出。SQLite允许按 `SELECT` 列表中的别名分组；在其他系统中，要写 `GROUP BY substr(date_out, 1, 7)`。因为日期存成 `YYYY-MM-DD` 的形式，前七个字符就是年和月，而且各组按时间顺序排列。
:::
:::

::: exercise 平均年份 {level=3}
`SELECT AVG(published) FROM books;` 返回 `2016.42857142857`。准确解释这个数是怎样计算出来的，以及为什么它*不是*各年份之和除以$8$。然后写一条查询，使它的结果表明用到了$7$个年份。
::: solution
`AVG` 忽略 `NULL`，所以*Atlas of Lost Cities*被完全排除在外。七个已知的年份加起来是$2015 + 2009 + 2018 + 2021 + 2012 + 2019 + 2021 = 14\,115$，而$14\,115 / 7 = 2016.428\ldots$。如果除以$8$，就等于把缺失的年份当作$0$，得到毫无意义的$1764.4$。查询

```sql
SELECT SUM(published), COUNT(published), COUNT(*) FROM books;
```

返回 `14115`、`7` 和 `8`：已知年份之和、已知年份的个数，以及图书的本数。一般地，$\texttt{AVG}(c) = \texttt{SUM}(c) / \texttt{COUNT}(c)$，而绝不是$/\,\texttt{COUNT}(*)$。
:::
:::

::: exercise 用Python实现GROUP BY {level=3}
编写一个Python程序，在由 `(genre, pages)` 对组成的列表上，不使用数据库，完成下面这条查询的工作：

```sql
SELECT genre, COUNT(*), MAX(pages) FROM books GROUP BY genre ORDER BY MAX(pages) DESC;
```

并检查它的结果是否与数据库相同。
::: hint
用一个字典，从每个类别对应到一个列表 `[数量, 最大值]`。用 `key` 函数对字典的各项排序。
:::
::: solution
```python
books = [("Science fiction", 320), ("History", 410), ("Mystery", 280), ("Science", 150),
         ("Fantasy", 512), ("Science", 220), ("Mystery", 300), ("History", 360)]

groups = {}
for genre, pages in books:
    if genre not in groups:
        groups[genre] = [0, pages]          # [数量, 最大页数]
    groups[genre][0] += 1
    groups[genre][1] = max(groups[genre][1], pages)

for genre, (count, longest) in sorted(groups.items(), key=lambda item: -item[1][1]):
    print(genre, count, longest)
```

输出：

```text
Fantasy 1 512
History 2 410
Science fiction 1 320
Mystery 2 300
Science 2 220
```

数据库以同样的顺序给出同样的五行。这个程序显示了 `GROUP BY` 的代价：把所有行扫描一遍，并为每一组维护一份不断更新的汇总。DBMS也是这样做的（或者先按类别给行排序）；区别在于，你写了七行逻辑，而SQL只说明你要什么。
:::
:::
