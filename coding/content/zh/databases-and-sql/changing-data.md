图书馆的数据库永远没有完工的时候。每天都有新学生入学，有书还回来，有书借出去，有丢失的书被注销；每年开学时，每个学生都升一级。到目前为止，我们只是*读取*数据。这一章讲的是*修改*数据：创建带有规则的表来保护数据，用 `INSERT` 添加行，用 `UPDATE` 修改行，用 `DELETE` 删除行。

读取数据是安全的——错误的 `SELECT` 给出错误的答案，你再试一次就好。修改数据却不然：错误的 `UPDATE` 能在不到一秒的时间里覆盖表中的每一行，而且没有“撤销”按钮，除非你事先作了安排。所以在学习这些语句的同时，我们也学习专业人员的习惯：声明**约束**，让数据库拒绝坏数据；在修改之前检查会影响*哪些*行；在修改之后检查实际影响了*多少*行；把相关的修改组合成**事务**，要么全部完成，要么完全不做。

例子都使用图书馆数据库。每个例子都从一份全新的副本开始，所以在运行每个例子之前，先运行[[databases-and-sql/select-queries#sec-setup|准备程序]]（它会删除并重建 `library.db`）。

## 创建表 {#sec-create}

`CREATE TABLE` 给出表的名字、它的各列及其数据类型，以及数据必须遵守的规则。我们在[[databases-and-sql/tables-and-keys]]中见过它一面；下面是它的全貌。

::: definition 约束 {#def-constraint}
**约束**是作为表定义的一部分而声明的规则，表中的每一行都必须满足它。每当插入或修改一行时，DBMS都会检查各项约束，并拒绝任何会违反约束的修改。常见的约束有：

- `PRIMARY KEY`——标识每一行的列（或几个列）：唯一且不为空；
- `NOT NULL`——这一列必须有值；
- `UNIQUE`——任何两行在这一列中的值都不能相同；
- `CHECK (条件)`——对任何一行，条件都不能为假；
- `REFERENCES 表(列)`——外键：值必须与另一张表中的某一行匹配；
- `DEFAULT 值`——严格说来不是规则，而是 `INSERT` 没有给出值时所使用的值。
:::

学校的课后社团是一个很好的例子：

```sql
CREATE TABLE clubs (
    club_id   TEXT PRIMARY KEY,
    name      TEXT NOT NULL UNIQUE,
    day       TEXT NOT NULL CHECK (day IN ('Mon', 'Tue', 'Wed', 'Thu', 'Fri')),
    places    INTEGER NOT NULL CHECK (places BETWEEN 1 AND 40),
    room      TEXT DEFAULT 'Library'
);
```

每项约束都记录了关于学校的一个事实：社团有简短的代码，没有两个社团同名，社团在周一到周五活动（`Mon` 到 `Fri` 是星期的英文缩写），一个社团有1到40个名额，除非另有说明，社团就在图书馆（Library）活动。

::: example 约束在起作用 {#ex-constraints}
创建 `clubs` 表，并尝试插入五个社团。哪些会被存入？
::: solution
```python
import sqlite3

con = sqlite3.connect(":memory:")
con.execute("""
CREATE TABLE clubs (
    club_id   TEXT PRIMARY KEY,
    name      TEXT NOT NULL UNIQUE,
    day       TEXT NOT NULL CHECK (day IN ('Mon', 'Tue', 'Wed', 'Thu', 'Fri')),
    places    INTEGER NOT NULL CHECK (places BETWEEN 1 AND 40),
    room      TEXT DEFAULT 'Library'
)""")
attempts = [
    "INSERT INTO clubs VALUES ('CHESS', 'Chess club', 'Tue', 16, 'B12')",
    "INSERT INTO clubs (club_id, name, day, places) VALUES ('CODE', 'Code club', 'Thu', 20)",
    "INSERT INTO clubs VALUES ('CHESS2', 'Chess club', 'Wed', 10, 'B12')",
    "INSERT INTO clubs VALUES ('ROBOT', 'Robotics', 'Sat', 12, 'D4')",
    "INSERT INTO clubs VALUES ('DRAMA', 'Drama', 'Mon', 0, 'Hall')",
]
for sql in attempts:
    try:
        con.execute(sql)
        print("成功")
    except sqlite3.IntegrityError as e:
        print("被拒绝:", e)
for row in con.execute("SELECT * FROM clubs"):
    print(row)
```

输出：

```text
成功
成功
被拒绝: UNIQUE constraint failed: clubs.name
被拒绝: CHECK constraint failed: day IN ('Mon', 'Tue', 'Wed', 'Thu', 'Fri')
被拒绝: CHECK constraint failed: places BETWEEN 1 AND 40
('CHESS', 'Chess club', 'Tue', 16, 'B12')
('CODE', 'Code club', 'Thu', 20, 'Library')
```

编程社（Code club）没有给出教室，所以得到了默认值 `'Library'`。第二个国际象棋社（Chess club）被拒绝，因为它的*名称*重复了，尽管它的键是新的；机器人社（Robotics）在星期六活动；戏剧社（Drama）没有名额。每次拒绝都会指出违反了哪条规则，这对录入数据的人来说是很有帮助的错误信息。
:::
:::

约束是数据库版的校验规则，你在[[working-with-data/cleaning-data]]中已经见过校验规则。区别在于，电子表格的校验只对在那张工作表中录入的人起作用，而数据库的约束对修改这张表的*每一个*程序和人都起作用，永远如此。一条重要的规则就应该写成约束。

还有两种语句可以改变表的结构。`DROP TABLE clubs;` 删除这张表及其全部数据——永久删除。`ALTER TABLE` 修改一张现有的表；每个系统都支持的形式是添加一列：

```sql
ALTER TABLE loans ADD COLUMN date_due TEXT;
```

每一个现有的行都会得到这个新列，除非给出了 `DEFAULT`，否则它是空的（`NULL`）。

## 添加行：INSERT {#sec-insert}

`INSERT` 添加新的行。最安全的形式会写出它要填入的列名：

```sql
INSERT INTO students (first_name, last_name, year, form)
VALUES ('Isla', 'Brennan', 10, '10B');
```

没有写出的列得到默认值，或者 `NULL`。写出列名意味着，即使以后给表添加了列，或者列的顺序变了，这条语句仍然有效；它还让数据库来选择键。在SQLite中，如果省略了一个声明为 `INTEGER PRIMARY KEY` 的列，它会自动得到下一个编号——比目前最大的键多一。大多数其他系统用 `AUTO_INCREMENT`（MySQL）或 `GENERATED ALWAYS AS IDENTITY`（标准SQL）做到同样的事。在 `VALUES` 后面列出几个带括号的行，用逗号隔开，就可以一次插入好几行，准备程序就是这样做的。

::: example 新同学借书 {#ex-insert}
Isla Brennan加入10B班，并马上借了*Atlas of Lost Cities*（《失落之城地图集》，图书108）。用Python添加她和她的这次借阅，让数据库来选择两个键。
::: solution
执行 `INSERT` 之后，游标的 `lastrowid` 保存着数据库所选的键。我们把Isla的新键用作她那次借阅的外键。

```python
import sqlite3

con = sqlite3.connect("library.db")
cur = con.execute("INSERT INTO students (first_name, last_name, year, form) VALUES (?, ?, ?, ?)",
                  ("Isla", "Brennan", 10, "10B"))
print("新的student_id:", cur.lastrowid)
cur = con.execute("INSERT INTO loans (student_id, book_id, date_out) VALUES (?, ?, ?)",
                  (cur.lastrowid, 108, "2026-10-12"))
print("新的loan_id:", cur.lastrowid)
con.commit()
print(con.execute("SELECT * FROM loans WHERE loan_id = ?", (cur.lastrowid,)).fetchone())
```

输出：

```text
新的student_id: 9
新的loan_id: 13
(13, 9, 108, '2026-10-12', None)
```

原来有8名学生和12次借阅，所以新的键是9和13。没有给出 `date_back`，所以它是 `NULL`：书还没有还。`con.commit()` 使修改永久生效——详见[[#sec-transactions]]。*Atlas of Lost Cities*不再是那本从未被借过的书了，所以[[databases-and-sql/joins#sec-outer|连接那一章]]中查找从未被借过的书的查询，现在什么也不会返回。
:::
:::

## 修改行：UPDATE {#sec-update}

`UPDATE` 修改现有行中的值：

```sql
UPDATE 表
SET 列1 = 值1, 列2 = 值2
WHERE 条件;
```

`WHERE` 子句与你在 `SELECT` 中学过的完全一样；它选出要修改的行。凡是使条件为真的行都会被修改——可能是一行、许多行，也可能一行也没有。新值可以是使用该行旧值的表达式：`SET year = year + 1` 使每个被选中的行的年级加一。

::: example 归还图书 {#ex-update}
Amira在10月14日归还了*Midnight at Kestrel Bay*（《红隼湾的午夜》，第3次借阅）。记录这次归还，并确保同一次归还不会被意外地记录两次。
::: solution
```python
import sqlite3

con = sqlite3.connect("library.db")
cur = con.execute("UPDATE loans SET date_back = ? WHERE loan_id = ? AND date_back IS NULL",
                  ("2026-10-14", 3))
print("修改的行数:", cur.rowcount)
cur = con.execute("UPDATE loans SET date_back = ? WHERE loan_id = ? AND date_back IS NULL",
                  ("2026-10-15", 3))
print("修改的行数:", cur.rowcount)
con.commit()
print(con.execute("SELECT loan_id, date_out, date_back FROM loans WHERE loan_id = 3").fetchone())
```

输出：

```text
修改的行数: 1
修改的行数: 0
(3, '2026-09-14', '2026-10-14')
```

`rowcount` 报告语句修改了多少行。第一次更新发现第3次借阅尚未归还，于是修改它。第二次更新——也许是志愿者第二天又扫描了同一本书——找不到满足 `loan_id = 3 AND date_back IS NULL` 的行，所以什么也不修改，原来的日期得以保留。这个附加条件使更新可以安全地重复执行，而 `0` 则告诉程序要提醒志愿者。
:::
:::

::: example 算出应还日期 {#ex-alter-update}
给 `loans` 添加一列 `date_due`（应还日期），把每次借阅的应还日期设为 `date_out` 之后14天，并列出尚未归还或者逾期归还的借阅。
::: solution
SQLite的 `date` 函数可以对 `YYYY-MM-DD` 文本做日期运算：`date('2026-09-14', '+14 days')` 的结果是 `'2026-09-28'`。

```sql
ALTER TABLE loans ADD COLUMN date_due TEXT;
UPDATE loans SET date_due = date(date_out, '+14 days');
SELECT loan_id, date_out, date_due, date_back
FROM loans
WHERE date_back IS NULL OR date_back > date_due;
```

| loan_id | date_out | date_due | date_back |
|---|---|---|---|
| 2 | 2026-09-03 | 2026-09-17 | 2026-09-20 |
| 3 | 2026-09-14 | 2026-09-28 | |
| 4 | 2026-09-15 | 2026-09-29 | 2026-10-01 |
| 6 | 2026-09-22 | 2026-10-06 | |
| 8 | 2026-09-28 | 2026-10-12 | |
| 10 | 2026-10-02 | 2026-10-16 | |
| 12 | 2026-10-09 | 2026-10-23 | |

在这里，没有 `WHERE` 的 `UPDATE` 恰恰是对的：我们*就是要*修改每一行，而每一行的应还日期由它自己的 `date_out` 算出。第2和第4次借阅还晚了；另外五次尚未归还（是否逾期取决于今天的日期）。
:::
:::

`UPDATE` 对每一行所做的事，与一个遍历各行的循环相同，其中的 `if` 对应 `WHERE` 条件。下面把 `UPDATE books SET pages = pages + 10 WHERE genre = 'Science'` 写成这样的循环：

::: widget tracer
code: genres = ["Science fiction", "History", "Mystery", "Science", "Fantasy", "Science"] | pages = [320, 410, 280, 150, 512, 220] | changed = 0 | for i in range(len(genres)): |     if genres[i] == "Science": |         pages[i] = pages[i] + 10 |         changed = changed + 1 | print(pages) | print("rows changed:", changed)
vars: i; changed; pages
caption: 单步执行，观察 `pages` 中只有位置3和5发生变化，而 `changed` 对它们计数——这就是 `rowcount`。现在想象删掉 `if` 那一行（并把后面两行左移）：每本书都会多出10页。忘了写 `WHERE` 的 `UPDATE` 做的就是这样的事。
:::

## 删除行：DELETE {#sec-delete}

`DELETE FROM 表 WHERE 条件;` 删除使条件为真的每一行。没有 `WHERE` 时，它删除表中的每一行——表本身仍然存在，只是空了。

有两件事使删除不像看上去那么简单。第一，删掉的数据就没有了：如果图书馆删除了旧的借阅，就再也无法回答“这本书被借过多少次？”。因此，许多系统从不删除业务记录，而是给它们做标记（`date_back`、表示是否有效的 `active` 标志、离校日期 `left_school`）。第二，其他行可能引用着要删除的行。在强制检查外键时，SQLite拒绝删除Finn（学生6），因为第8次借阅引用了他：错误信息是 `FOREIGN KEY constraint failed`。删除没有借阅的Hugo（学生8）则会成功。[[databases-and-sql/integrity-and-privacy]]会说明，外键也可以声明成把子记录一并删除（`ON DELETE CASCADE`，级联删除）——这种便利需要格外小心。

::: quiz
在一份全新的图书馆副本上，`DELETE FROM loans WHERE date_back < '2026-10-01';` 删除多少行？
- [ ] 2
- [x] 3
- [ ] 8
- [ ] 12
::: solution
第1次（2026-09-12归还）、第2次（2026-09-20）和第5次（2026-09-29）借阅是在10月1日之前归还的。第4、7、9和11次归还得更晚。尚未归还的五次借阅，`date_back` 是 `NULL`，而 `NULL < '2026-10-01'` 是未知，不是真，所以它们不会被删除。这里算是运气好；如果本来的目的是“除了最近归还的，全部删除”，那些 `NULL` 行就会被漏掉。
:::
:::

::: warning 漏写的WHERE
`UPDATE loans SET date_back = '2026-10-16';` 本想记录一次归还。没有 `WHERE` 子句，它会把*每一次*借阅都标记为10月16日归还，覆盖掉七次借阅真实的归还日期，使它们永远丢失。`DELETE FROM students;` 会清空整张表。两条语句都会立刻执行，既不询问，也不警告。专业人员用三种办法来防范：

1. 先写 `WHERE` 子句，把它放在 `SELECT` 里，检查它返回的是否恰好是你想要的那些行。
2. 修改之后，检查受影响的行数（Python中的 `rowcount`；SQLite中的 `changes()`）。
3. 在事务中进行修改，这样错误的结果可以在提交之前回滚。

正是出于这个原因，有些数据库工具会拒绝没有 `WHERE` 的 `UPDATE` 或 `DELETE`，除非你加以确认。
:::

## 事务 {#sec-transactions}

许多实际的修改需要好几条语句。归还一本逾期的书，意味着既要记录归还，*又*要记录罚款。把一名学生从一个社团转到另一个社团，意味着删除一条成员记录，添加另一条，并调整两个社团的名额。如果程序崩溃、断电，或者中途违反了某项约束，绝不能让数据库只留下一半的修改：有了罚款，书却仍然记录为未还；或者一名学生离开了一个社团，却没有加入另一个。

::: definition 事务 {#def-transaction}
**事务**是一系列被当作一个不可分割的整体来处理的数据库操作。它的结束方式有两种：**提交**，使它的全部修改一起永久生效；或者**回滚**，撤销全部修改，使数据库恢复到与事务开始之前完全相同的状态。
:::

数据库系统保证事务具有四个性质，按英文首字母合称**ACID**：

- **原子性**（Atomicity）——事务的全部操作都发生，或者一个也不发生。
- **一致性**（Consistency）——事务把数据库从一个满足所有约束的状态带到另一个这样的状态；如果会违反任何约束，事务就失败。
- **隔离性**（Isolation）——同时运行的事务看不到彼此未完成的修改；结果如同它们一个接一个地运行。
- **持久性**（Durability）——事务一旦提交，它的修改在崩溃或断电之后仍然保留。（DBMS在报告成功之前，会把修改写入永久性的外存，通常是通过日志来进行。）

用一个数据库之外的小例子来想象原子性最容易。一张商店订单要买三种商品各一件；第三种缺货。下面的程序先备份库存量，然后每种取走一件，如果有任何一种降到了零以下，就恢复备份：

::: widget tracer
code: stock = [3, 1, 0] | backup = list(stock) | ok = True | for i in [0, 1, 2]: |     stock[i] = stock[i] - 1 |     if stock[i] < 0: |         ok = False | if not ok: |     stock = backup | print(stock, ok)
vars: i; stock; backup; ok
caption: 单步执行。循环之后，`stock` 是 `[2, 0, -1]`——一张只完成了一半的订单，留下了不可能的库存量。因为 `ok` 为假，备份被恢复，库存最后与开始时一样。无论涉及多少条语句和多少张表，事务的回滚都会替你做到这一点。
:::

在SQL中，常用的语句是 `BEGIN`（开始一个事务）、`COMMIT`（提交）和 `ROLLBACK`（回滚）。Python的 `sqlite3` 模块会在第一条 `INSERT`、`UPDATE` 或 `DELETE` 之前自动开始一个事务，所以程序只需结束它：`con.commit()` 或 `con.rollback()`。更方便的是 `with con:`，如果代码块正常结束，它就提交；如果有异常从代码块中逸出，它就回滚。

::: algorithm 安全地进行修改 {#alg-safe-change}
```text
1. 把WHERE条件写进一条SELECT；检查它返回的行。
2. 开始一个事务。
3. 运行INSERT、UPDATE或DELETE语句。
4. 检查每条语句影响的行数，以及有无错误。
5. 如果一切如预期，就COMMIT；否则ROLLBACK。
```
:::

::: example 撤销错误 {#ex-rollback}
一名志愿者运行了上面警告中漏写 `WHERE` 的 `UPDATE`。说明只要还没有提交，`rollback()` 就能撤销它。
::: solution
```python
import sqlite3

con = sqlite3.connect("library.db")
cur = con.execute("UPDATE loans SET date_back = '2026-10-16'")      # 糟糕：没有WHERE
print("修改的行数:", cur.rowcount)
print("尚未归还:", con.execute("SELECT COUNT(*) FROM loans WHERE date_back IS NULL").fetchone()[0])
con.rollback()                                                      # 撤销
print("尚未归还:", con.execute("SELECT COUNT(*) FROM loans WHERE date_back IS NULL").fetchone()[0])
```

输出：

```text
修改的行数: 12
尚未归还: 0
尚未归还: 5
```

`rowcount` 是$12$，而不是预期的$1$，这就是警钟（[[#alg-safe-change]]的第4步）。在事务内部，程序看得到自己的修改——没有未还的借阅。执行 `rollback()` 之后，五次借阅又回到未还状态，旧的归还日期也回来了。如果程序先调用了 `commit()`，损失就是永久的，只有备份才能挽回。反过来说：如果程序修改了数据，却*没有*执行 `commit()` 就结束，它的修改也会被回滚——这是“我的INSERT成功了，可数据却不在”的常见原因。
:::
:::

::: example 归还逾期的书 {#ex-transaction}
归还逾期的书意味着两项修改：设置这次借阅的 `date_back`，并向新表 `fines`（罚款）添加一行。编写一个函数，在一个事务中完成两者，并展示第二项修改违反约束时会发生什么。
::: solution
```python
import sqlite3

con = sqlite3.connect("library.db")
con.execute("""CREATE TABLE fines (
                 fine_id INTEGER PRIMARY KEY,
                 loan_id INTEGER NOT NULL REFERENCES loans(loan_id),
                 amount  INTEGER NOT NULL CHECK (amount > 0))""")   # 以便士为单位
con.commit()

def return_late(loan_id, date, pence):
    try:
        with con:                  # 一个事务：全部成功就提交，否则回滚
            con.execute("UPDATE loans SET date_back = ? WHERE loan_id = ?", (date, loan_id))
            con.execute("INSERT INTO fines (loan_id, amount) VALUES (?, ?)", (loan_id, pence))
        print("借阅", loan_id, "已归还，罚款", pence, "便士")
    except sqlite3.IntegrityError as e:
        print("借阅", loan_id, "未修改:", e)

return_late(8, "2026-10-20", 50)
return_late(10, "2026-10-20", 0)
for row in con.execute("SELECT loan_id, date_back FROM loans WHERE loan_id IN (8, 10)"):
    print(row)
print(con.execute("SELECT * FROM fines").fetchall())
```

输出：

```text
借阅 8 已归还，罚款 50 便士
借阅 10 未修改: CHECK constraint failed: amount > 0
(8, '2026-10-20')
(10, None)
[(1, 8, 50)]
```

对第8次借阅，两条语句都成功，并一起提交。对第10次借阅，`UPDATE` 成功了，但$0$的罚款违反了 `CHECK (amount > 0)`；异常离开 `with` 代码块，使整个事务回滚——包括已经成功的 `UPDATE`。第10次借阅仍然是未还状态，也没有罚款。如果不用事务，这次借阅就会被标记为已归还，却没有记录任何罚款。金额存成便士的整数（1英镑等于100便士），避免了浮点数的舍入问题。
:::
:::

::: quiz
一个程序在 `with con:` 中运行一条 `INSERT` 和一条 `UPDATE`。`UPDATE` 引发了错误。之后数据库里有什么？
- [ ] 有插入的行，但没有更新
- [ ] 两者都没有，程序继续运行，就像什么也没发生过一样
- [x] 两项修改都没有；错误会传给 `with` 代码块外面的代码
- [ ] 两者都有，因为 `INSERT` 已经提交了
::: solution
当异常离开代码块时，`with con:` 会回滚整个事务，所以 `INSERT` 也被撤销，而异常继续向外传播——这就是[[#ex-transaction]]用 `try … except` 来捕获它的原因。
:::
:::

当许多用户共享一个数据库时，例如在网站上，隔离性就很重要。如果两名志愿者都读到“有1册可借”，然后各自把它借出，只有当他们的事务交错进行时才会出问题。数据库用**锁**来防止这种情况：正在修改数据的事务会阻止其他事务修改同样的数据，直到它提交为止——根据设置的不同，也可能阻止它们读取。SQLite在写入时锁住整个数据库文件，这很简单，对一个应用来说也没有问题；客户端—服务器型系统则锁住单个的行，使成千上万个事务可以同时运行。[[databases-and-sql/integrity-and-privacy]]会再谈并发。

::: history 事务与ACID
事务的思想来自20世纪60和70年代的航空订票系统和银行系统，在那里，丢失半个订单或半笔转账都是不可接受的。吉姆·格雷（Jim Gray）先在IBM参与System R，后来在天腾计算机公司（Tandem Computers）工作，他发展了事务的大部分理论与实践——日志、加锁和恢复——并因此获得1998年的图灵奖。ACID这个名称由特奥·黑德（Theo Härder）和安德烈亚斯·罗伊特（Andreas Reuter）在1983年的一篇论文中提出，它建立在格雷对原子性、一致性和持久性的描述之上，从此成为衡量可靠数据库的标准清单。
:::

## 接下来学什么 {#sec-next}

你现在可以用SQL建立和维护一个数据库了。[[databases-and-sql/database-design]]决定首先应该创建*哪些*表，[[databases-and-sql/normalisation]]解释好的设计怎样使更新只涉及一行而不是许多行。[[databases-and-sql/integrity-and-privacy]]把约束、参照完整性、事务和并发放在一起讲，并补上保护数据的另一半：决定谁可以修改数据，以及使攻击者根本无法修改数据。

::: summary
- `CREATE TABLE` 声明列、类型和约束：`PRIMARY KEY`、`NOT NULL`、`UNIQUE`、`CHECK`、`REFERENCES` 和 `DEFAULT`。DBMS拒绝任何违反约束的修改。
- `INSERT INTO t (各列) VALUES (…)` 添加行；写出列名，并让数据库选择代理键（Python中的 `lastrowid`）。
- `UPDATE t SET … WHERE …` 修改条件选中的每一行；`DELETE FROM t WHERE …` 删除它们。没有 `WHERE` 时，每一行都受影响。
- 先用 `SELECT` 检查一项修改会影响哪些行，之后再检查它实际影响的行数（`rowcount`）。
- 事务把各项修改组合在一起，要么全部发生，要么全不发生：`COMMIT` 保留它们，`ROLLBACK` 撤销它们。事务具有原子性、一致性、隔离性和持久性（ACID）。
- 在Python中，修改在执行 `con.commit()` 之前不是永久的；`with con:` 在成功时提交，在出现异常时回滚。
:::

## 习题

::: exercise 一本新书 {level=1}
写一条 `INSERT` 语句，添加H. Tanaka的*Tides of Glass*（《玻璃之潮》），这是一本2024年出版、共288页的奇幻小说，并让数据库选择它的 `book_id`。在一份全新的图书馆中，SQLite会给它什么 `book_id`？
::: solution
```sql
INSERT INTO books (title, author, genre, published, pages)
VALUES ('Tides of Glass', 'H. Tanaka', 'Fantasy', 2024, 288);
```

目前最大的 `book_id` 是$108$，所以SQLite给它$109$。
:::
:::

::: exercise 升年级 {level=1 check="6"}
新学年开始时，学校在一份全新的图书馆上运行 `UPDATE students SET year = year + 1 WHERE year < 12;`。它修改多少行？（输入行数。）
::: solution
十年级和十一年级的学生升级：Amira、Chloe和Finn（十年级），Ben、Ella和Hugo（十一年级）——共$6$行。十二年级的Dev和Grace不变。（真实的学校还会更新 `form`，而十二年级的学生会升入十三年级或者离校——`WHERE` 子句记录的是某个人必须作出的决定。）
:::
:::

::: exercise 它做了什么？ {level=1}
准确描述每条语句对一份全新的图书馆数据库做了什么。

1. `DELETE FROM loans WHERE student_id = 4;`
2. `DELETE FROM loans;`
3. `DROP TABLE loans;`
::: solution
1. 删除Dev的三次借阅（第5、9和12次），剩下9次借阅。
2. 删除全部12次借阅；`loans` 表仍然存在，只是空了，还可以向它添加新的借阅。
3. 删除 `loans` 表本身，包括结构和数据；现在任何提到 `loans` 的查询都会失败，提示 `no such table: loans`（没有这张表）。
:::
:::

::: exercise 哪些会被存入？ {level=2 check="2"}
[[#ex-constraints]]中的 `clubs` 表已经有了国际象棋社和编程社。然后插入下面五行，每一行都放在各自的 `try` 块中。有多少行被存入？（输入存入的行数。）

```text
('ART',   'Art club', 'Fri', 25, NULL)
('ART2',  'Art club', 'Mon', 10, 'A1')
('MUSIC', 'Music',    'mon', 30, 'M1')
('CODE',  'Coding 2', 'Wed', 15, 'C2')
('BAND',  'Band',     'Wed', 40, 'M1')
```
::: solution
- `ART` 被存入。它的 `room` 是 `NULL`，*而不是* `'Library'`：只有在 `INSERT` 中省略了这一列时才使用默认值，明确给出 `NULL` 时则不会；而 `room` 没有 `NOT NULL` 规则。
- `ART2` 被拒绝：名称 `'Art club'` 已经用过了（`UNIQUE`）。
- `MUSIC` 被拒绝：`'mon'` 不在列表中，因为文本比较区分大小写。
- `CODE` 被拒绝：这个键已经用过了。
- `BAND` 被存入：`BETWEEN 1 AND 40` 包括$40$。

所以有$2$行被存入。
:::
:::

::: exercise 逾期的书 {level=2 check="3"}
按[[#ex-alter-update]]添加了应还日期之后，在2026年10月15日，有多少次借阅已经逾期——即尚未归还，而且应还日期早于那一天？写出查询，然后输入借阅的次数。
::: solution
```sql
SELECT loan_id FROM loans
WHERE date_back IS NULL AND date_due < '2026-10-15';
```

在尚未归还的五次借阅中，第3次应于9月28日归还，第6次应于10月6日归还，第8次应于10月12日归还——都已逾期。第10次（应于10月16日归还）和第12次（应于10月23日归还）还没有逾期。答案是$3$。
:::
:::

::: exercise 消失的数据 {level=2}
这个程序报告修改了 `1` 行，可是图书管理员随后打开数据库时，却看不到这项修改。解释原因，并加以改正。

```python
import sqlite3

con = sqlite3.connect("library.db")
cur = con.execute("UPDATE students SET form = '10C' WHERE student_id = 1")
print(cur.rowcount)
con.close()
```
::: solution
`UPDATE` 是在Python的 `sqlite3` 模块自动开始的事务中运行的，而程序没有提交就关闭了连接，所以修改被回滚了。在 `con.close()` 之前加上 `con.commit()`，或者把更新放进 `with con:`，代码块没有出错地结束时它就会提交：

```python
with con:
    cur = con.execute("UPDATE students SET form = '10C' WHERE student_id = 1")
print(cur.rowcount)
con.close()
```
:::
:::

::: exercise 设计成绩表 {level=3}
为考试成绩写一条 `CREATE TABLE` 语句。每条成绩记录一名学生（必须存在于 `students` 中）、一个科目、一个考试期次（例如 `'2027-06'`）、一个0到100的分数，以及一个1到9的等级（或 `'U'`，即不予评级）。一名学生在每个期次中每科只能考一次。然后针对每项约束各给出一条会被它拒绝的 `INSERT`。
::: solution
```sql
CREATE TABLE results (
    student_id INTEGER NOT NULL REFERENCES students(student_id),
    subject    TEXT    NOT NULL,
    series     TEXT    NOT NULL,
    mark       INTEGER NOT NULL CHECK (mark BETWEEN 0 AND 100),
    grade      TEXT    NOT NULL CHECK (grade IN ('1','2','3','4','5','6','7','8','9','U')),
    PRIMARY KEY (student_id, subject, series)
);
```

被拒绝的插入（已开启外键检查）：

- `(99, 'Maths', '2027-06', 70, '7')`——没有学生99（外键）。
- `(1, 'Maths', '2027-06', 105, '9')`——分数超出范围（`CHECK`）。
- `(1, 'Maths', '2027-06', 70, 'A')`——不是有效的等级（`CHECK`）。
- `(1, 'Maths', '2027-06', 70, '7')` 插入两次——第二次重复了复合键。
- `(1, 'Maths', '2027-06', NULL, '7')`——没有分数（`NOT NULL`）。

等级用文本，因为它包括 `'U'`。更严格的设计还可以检查等级与分数是否相符，但等级分界线每年都会变，所以这条规则应当放在一张单独的分界线表里，而不是写成固定的 `CHECK`。
:::
:::

::: exercise 转社团 {level=3}
表 `clubs(club_id, places_left)` 带有 `CHECK (places_left >= 0)`，其中 `places_left` 是剩余名额；`members(student_id, club_id)` 记录成员。编写一个Python函数 `move(student, old, new)`，在单个事务中把一名学生从一个社团转到另一个社团——删除旧的成员记录，把一个名额还给旧社团，添加新的成员记录，从新社团取走一个名额——并打印是否转成了。用社团CHESS（剩3个名额）、CODE（剩1个）和DRAMA（剩0个）来测试，学生1和2在CHESS中，先把学生1转到DRAMA，再转到CODE。
::: solution
```python
import sqlite3

con = sqlite3.connect(":memory:")
con.executescript("""
CREATE TABLE clubs (club_id TEXT PRIMARY KEY,
                    places_left INTEGER NOT NULL CHECK (places_left >= 0));
CREATE TABLE members (student_id INTEGER, club_id TEXT REFERENCES clubs(club_id),
                      PRIMARY KEY (student_id, club_id));
INSERT INTO clubs VALUES ('CHESS', 3), ('CODE', 1), ('DRAMA', 0);
INSERT INTO members VALUES (1, 'CHESS'), (2, 'CHESS');
""")

def move(student, old, new):
    try:
        with con:
            con.execute("DELETE FROM members WHERE student_id = ? AND club_id = ?", (student, old))
            con.execute("UPDATE clubs SET places_left = places_left + 1 WHERE club_id = ?", (old,))
            con.execute("INSERT INTO members VALUES (?, ?)", (student, new))
            con.execute("UPDATE clubs SET places_left = places_left - 1 WHERE club_id = ?", (new,))
        print("学生", student, "已从", old, "转到", new)
    except sqlite3.IntegrityError as e:
        print("转社团已取消:", e)

move(1, "CHESS", "DRAMA")
move(1, "CHESS", "CODE")
print(con.execute("SELECT * FROM clubs").fetchall())
print(con.execute("SELECT * FROM members ORDER BY student_id").fetchall())
```

输出：

```text
转社团已取消: CHECK constraint failed: places_left >= 0
学生 1 已从 CHESS 转到 CODE
[('CHESS', 4), ('CODE', 0), ('DRAMA', 0)]
[(1, 'CODE'), (2, 'CHESS')]
```

转到DRAMA时，前三条语句都执行了，而第四条会使 `places_left` 等于$-1$；`CHECK` 约束拒绝了它，事务回滚，所以学生1仍在CHESS中，CHESS也仍有3个名额。转到CODE则完全成功。如果不用事务，失败的那次转社团就会使学生1进入DRAMA、离开CHESS，而DRAMA的名额是错的——这种不一致状态并不是哪一条语句单独造成的。（完整的版本还应检查 `DELETE` 是否恰好删除了一行，这样，不在 `old` 中的学生就不能被“转走”。）
:::
:::
