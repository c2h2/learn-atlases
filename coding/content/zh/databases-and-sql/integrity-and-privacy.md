图书馆数据库现在存有全校每个学生的姓名、班级和阅读记录。这使它很有用——也使它成为需要好好照管的东西。它可能在四个方面出问题。数据可能变得*错误*：一个不存在的学生的借阅，一本在借出之前就归还的书。数据可能*丢失*：磁盘坏了，运行了一条粗心的 `DELETE`，大楼被水淹了。数据可能*被不该看的人看到*：志愿者翻看同学的阅读记录，攻击者复制了整张表。数据还可能*被用在学生从未同意过的地方*。

这一章把数据库和管理数据库的人防范上述每种问题的办法集中起来讲。**完整性**使数据保持正确，靠的是验证、约束、参照完整性和事务——以及在许多用户同时修改同样的数据时的小心处理。**安全**使数据远离不该接触它的人，靠的是访问控制，以及对程序来说，能够挫败**SQL注入**的参数化查询。**备份**使数据不致丢失。而**数据保护法律**则首先规定了机构可以收集和保存关于人的哪些信息。所有例子都在你自己的图书馆数据库副本上运行，或者在内存中创建的小型数据库上运行。

## 保持数据正确 {#sec-integrity}

::: definition 数据完整性 {#def-integrity}
**数据完整性**是指数据在其整个生命期内的准确性、完备性和一致性。关系DBMS强制执行三种完整性：

- **实体完整性**——每一行都有唯一且不为 `NULL` 的主键；
- **参照完整性**——每个外键都引用一个现有的行（[[databases-and-sql/tables-and-keys#def-referential-integrity]]）；
- **域完整性**——每个值的类型都正确，并且满足该列的规则（`NOT NULL`、`CHECK`、`UNIQUE`）。
:::

[[databases-and-sql/changing-data#sec-create|“修改数据”一章]]中的约束，就是声明这些完整性的办法。但DBMS只能检查它被告知的东西，而且只能检查数据是否*可能*，不能检查它是否*真实*。有两种日常技术在数据到达数据库之前就起作用：

- **验证**（validation）检查数据是否*合理*：是否存在，类型是否正确，是否在范围内，格式是否正确（班级必须形如 `10A`，日期必须是真实的日期）。验证可以由收集数据的程序来做，再由数据库的约束做一遍。它无法分辨本想输入“10A”却输入了“10B”。
- **核对**（verification）检查数据是否*与来源一致*：录入两遍并作比较（重复录入，就像设置新密码时那样），或者把它读给提供数据的人听（“你的出生日期是2011年3月4日吗？”）。它能抓住验证抓不住的错误。

### 删除父行时会发生什么

参照完整性说，借阅不能指向不存在的学生。那么，当有人删除一个仍有借阅的学生时，应该发生什么呢？数据库猜不出来，所以设计者要为每个外键声明一个**参照动作**：

| 动作 | 删除父行时 |
|---|---|
| `ON DELETE RESTRICT`（或默认的 `NO ACTION`） | 只要还有子行，就拒绝删除 |
| `ON DELETE CASCADE` | 把子行也一并删除（级联删除） |
| `ON DELETE SET NULL` | 保留子行，把它们的外键设为 `NULL` |

当父行的键改变时，还有相应的 `ON UPDATE`——这又是一个选择永不改变的键的理由。

::: example 限制还是级联？ {#ex-cascade}
学生的借阅是图书馆必须保存的记录，而他们的社团成员记录在离校之后就没有意义了。据此声明外键，并尝试删除两名学生。
::: solution
```python
import sqlite3

con = sqlite3.connect(":memory:")
con.execute("PRAGMA foreign_keys = ON")
con.executescript("""
CREATE TABLE students (student_id INTEGER PRIMARY KEY, name TEXT NOT NULL);
CREATE TABLE loans (
    loan_id    INTEGER PRIMARY KEY,
    student_id INTEGER NOT NULL REFERENCES students(student_id) ON DELETE RESTRICT);
CREATE TABLE memberships (
    student_id INTEGER REFERENCES students(student_id) ON DELETE CASCADE,
    club_id    TEXT,
    PRIMARY KEY (student_id, club_id));
INSERT INTO students VALUES (1, 'Amira'), (2, 'Ben');
INSERT INTO loans VALUES (1, 1);
INSERT INTO memberships VALUES (1, 'CHESS'), (2, 'CHESS'), (2, 'CODE');
""")
for sid in [1, 2]:
    try:
        with con:
            con.execute("DELETE FROM students WHERE student_id = ?", (sid,))
        print("已删除学生", sid)
    except sqlite3.IntegrityError as e:
        print("学生", sid, "未删除:", e)
print(con.execute("SELECT * FROM memberships").fetchall())
```

输出：

```text
学生 1 未删除: FOREIGN KEY constraint failed
已删除学生 2
[(1, 'CHESS')]
```

Amira有一次借阅，`RESTRICT` 保护了它：对她的删除被拒绝，她的成员记录也保留下来。Ben没有借阅，所以可以删除，而 `CASCADE` 把他的两条成员记录一起删掉；只剩下Amira的国际象棋社成员记录。选择哪种动作是一个设计决定，取决于数据的*含义*。
:::
:::

::: warning 级联的范围比你想的更远
`ON DELETE CASCADE` 很方便，也很危险：如果 `loans` 从 `students` 级联，而 `fines` 又从 `loans` 级联，那么删除一名学生就会悄悄删除他的借阅以及这些借阅上的每一笔罚款——而这些历史记录是图书馆必须保存的。级联可以一环接一环地穿过许多张表，一条错误的 `DELETE` 就可能删掉几千行。只对离开父行就真正没有意义的子行使用 `CASCADE`，其他地方最好都用 `RESTRICT`（再加上有意进行的清理）。
:::

### 许多用户同时使用

由许多用户共享的数据库，必须应付同一时刻发生的修改。经典的失败是**丢失更新**。两名学生同时预订参观博物馆活动的最后一个名额。每个人的程序都*读取*名额数（1），看到它是正数，然后*写回*少一个的数（0）。两个预订都成功了；活动超额预订了，而且两次更新中有一次丢失了——第二次更新在没有看到第一次更新的情况下就覆盖了它。

::: widget tracer
code: places = 1 | a_seen = places | b_seen = places | if a_seen > 0: |     places = a_seen - 1 |     print("A booked") | if b_seen > 0: |     places = b_seen - 1 |     print("B booked") | print("places left:", places)
vars: places; a_seen; b_seen
caption: 两个用户的程序交错执行：两者都在对方写入之前读取了 `places`。单步执行，观察两个 `if` 条件用的都是过时的副本。两名学生都被告知预订成功，可是 `places` 最后是0，而不是−1——数据库甚至根本不知道有人要了两个名额。现在想象第二次读取发生在第一次写入*之后*：第二个用户就会看到0，并被拒绝。
:::

::: example 丢失更新及其改正 {#ex-lost-update}
用连到同一个SQLite文件的两个连接演示丢失更新，然后改正它。
::: solution
`isolation_level=None` 使每个连接立即提交每一条语句，就像两个不同的用户在同一时刻点击。

```python
import sqlite3

setup = sqlite3.connect("trip.db")
setup.execute("DROP TABLE IF EXISTS trips")
setup.execute("CREATE TABLE trips (trip_id TEXT PRIMARY KEY, places INTEGER CHECK (places >= 0))")
setup.execute("INSERT INTO trips VALUES ('MUSEUM', 1)")
setup.commit()

a = sqlite3.connect("trip.db", isolation_level=None)     # 两个用户，各自立即提交
b = sqlite3.connect("trip.db", isolation_level=None)     # 每一条语句

# 不安全：先读取，在Python中作决定，再写回
a_seen = a.execute("SELECT places FROM trips WHERE trip_id = 'MUSEUM'").fetchone()[0]
b_seen = b.execute("SELECT places FROM trips WHERE trip_id = 'MUSEUM'").fetchone()[0]
if a_seen > 0:
    a.execute("UPDATE trips SET places = ? WHERE trip_id = 'MUSEUM'", (a_seen - 1,))
    print("A 预订成功")
if b_seen > 0:
    b.execute("UPDATE trips SET places = ? WHERE trip_id = 'MUSEUM'", (b_seen - 1,))
    print("B 预订成功")
print("剩余名额:", a.execute("SELECT places FROM trips").fetchone()[0])

# 安全：用一条语句同时完成检查和修改
a.execute("UPDATE trips SET places = 1")
for user, con in [("A", a), ("B", b)]:
    cur = con.execute("UPDATE trips SET places = places - 1 "
                      "WHERE trip_id = 'MUSEUM' AND places > 0")
    print(user, "预订成功" if cur.rowcount == 1 else "被告知名额已满")
print("剩余名额:", a.execute("SELECT places FROM trips").fetchone()[0])
```

输出：

```text
A 预订成功
B 预订成功
剩余名额: 0
A 预订成功
B 被告知名额已满
剩余名额: 0
```

在不安全的版本中，决定是在Python中根据一个可能已经过时的值作出的。在安全的版本中，检查（`places > 0`）和修改（`places - 1`）是同一条SQL语句，DBMS在持有锁的情况下把它作为一个原子步骤来执行，所以第二个用户的语句看得到第一个的结果，匹配不到任何行。`rowcount` 告诉每个程序发生的是哪一种情况。当检查和修改需要好几条语句时，把它们放进一个事务就能达到同样的效果，这样DBMS的锁会把其他用户挡在外面，直到事务提交为止（[[databases-and-sql/changing-data#sec-transactions]]）。
:::
:::

无论事务内部发生什么，每个事务都会经过几种状态。DBMS的任务是确保每个事务恰好结束在两个地方之一：**已提交**（保留全部修改）或**已中止**（一项也不保留）。

::: widget fsm
states: A=活动; P=部分提交; C=已提交; F=失败; X=已中止
start: A
accept: C
transitions: A,读,A; A,写,A; A,结束,P; A,出错,F; P,提交,C; P,出错,F; F,回滚,X
input: 读 写 写 结束 提交
caption: 事务的一生。在读写期间，它一直处于*活动*状态；执行完最后一条语句时，它是*部分提交*的——已经做完，但修改还没有安全地写入磁盘。只有写入之后，它才变成*已提交*。单步执行这串输入，然后用按钮试试 `读 写 出错 回滚`：在提交之前的任何一点失败，都会通向*已中止*，每项修改都被撤销。从“已提交”和“已中止”都没有向外的箭头。
:::

## 谁可以查看和修改什么 {#sec-access}

学校的数据库由许多需求不同的人使用：学生、图书馆志愿者、图书管理员、教师、办公室人员、信息技术人员。他们中的大多数人只应看到一部分数据，能修改的就更少了。

::: definition 最小权限 {#def-least-privilege}
**最小权限原则**是说，每个用户和每个程序都只应得到完成其工作所需要的访问权限，而不应更多。访问权限是针对特定的表（或列、视图）和特定的操作授予的：读取（`SELECT`）、添加（`INSERT`）、修改（`UPDATE`）或删除（`DELETE`）。
:::

PostgreSQL和MySQL之类的客户端—服务器型系统有用户账户和**角色**（权限的组合），用SQL语句 `GRANT`（授予）和 `REVOKE`（收回）来管理。用标准SQL写就是：

```sql
CREATE ROLE volunteer;
GRANT SELECT ON books TO volunteer;
GRANT SELECT, INSERT, UPDATE ON loans TO volunteer;
REVOKE UPDATE ON loans FROM volunteer;
```

这样，志愿者（volunteer）可以查询图书和记录借阅，但不能修改借阅，而且完全不能读取 `students` 表。SQLite没有用户账户：SQLite数据库就是一个文件，谁能打开这个文件，谁就可以对它做任何事。它依靠操作系统的文件权限，并依靠应用程序来核实是谁在请求——这就是[[databases-and-sql/why-databases#ex-web-request]]中的应用服务器在续借之前要检查第6次借阅是否属于Ben的原因。

**视图**是一条存储起来的查询，可以像表一样使用。要只让人们看到所需的列和行，这是一种巧妙的办法：

::: example 给志愿者的视图 {#ex-view}
整理归还图书的志愿者需要看到哪些书借出未还、从什么时候开始，但不需要看到是谁借的。创建一个隐藏借书人的视图。
::: solution
```python
import sqlite3

con = sqlite3.connect("library.db")
con.execute("""CREATE VIEW shelf_view AS
               SELECT b.title, l.date_out, l.date_back IS NULL AS still_out
               FROM loans AS l JOIN books AS b ON b.book_id = l.book_id""")
con.commit()
for row in con.execute("SELECT * FROM shelf_view WHERE still_out = 1 ORDER BY date_out"):
    print(row)
```

输出：

```text
('Midnight at Kestrel Bay', '2026-09-14', 1)
('A Short Guide to Stars', '2026-09-22', 1)
('The Silent Orbit', '2026-09-28', 1)
('The Glass Orchard', '2026-10-02', 1)
('A Short Guide to Stars', '2026-10-09', 1)
```

这个视图里根本没有学生的列。在有权限管理的系统中，会授予志愿者对 `shelf_view` 的 `SELECT` 权限，而对 `loans` 和 `students` 则什么也不授予。视图不存储自己的数据：对它的每次查询都会在当前数据上运行底层的连接，所以它永远不会过时。`l.date_back IS NULL` 是把条件当作值来使用——`1` 表示真，`0` 表示假。
:::
:::

## SQL注入 {#sec-injection}

程序构造的SQL语句会包含用户输入的值：要查找的姓氏、书名、口令。如果程序构造语句的方式是*把用户的文本直接拼进SQL*，这段文本就可能改变语句的结构。这就是**SQL注入**，多年来它一直是严重数据泄露最常见的原因之一。

::: definition SQL注入 {#def-sql-injection}
**SQL注入**是程序中的一种缺陷：程序把不可信的输入直接插入SQL语句的文本，使得含有SQL语法（引号、关键字、运算符）的输入被当作语句的一部分来运行，而不是被当作一个值。它可能使用户能够读取、修改或删除本不该接触的数据。
:::

下面用我们自己的一个小程序来展示这种缺陷，它查找的是我们自己的图书馆副本。函数在运行之前会先显示它所构造的SQL。

::: example 拼接输入怎样出错 {#ex-injection}
用三个姓氏运行这个不安全的查找：`Khan`、`O'Brien` 和 `x' OR '1'='1`。
::: solution
```python
import sqlite3

con = sqlite3.connect("library.db")

def find_unsafe(surname):
    sql = "SELECT first_name, last_name, form FROM students WHERE last_name = '" + surname + "'"
    print(sql)
    return con.execute(sql).fetchall()

for typed in ["Khan", "O'Brien", "x' OR '1'='1"]:
    try:
        print("行数:", len(find_unsafe(typed)))
    except sqlite3.Error as e:
        print("错误:", e)
```

输出：

```text
SELECT first_name, last_name, form FROM students WHERE last_name = 'Khan'
行数: 1
SELECT first_name, last_name, form FROM students WHERE last_name = 'O'Brien'
错误: near "Brien": syntax error
SELECT first_name, last_name, form FROM students WHERE last_name = 'x' OR '1'='1'
行数: 8
```

`Khan` 没有问题。`O'Brien`——一个普通的爱尔兰姓氏——使程序出错：它的撇号让引号中的文本提前结束，SQLite无法理解 `Brien'`。第三个输入是按照引号的位置精心拼写的：条件变成 `last_name = 'x' OR '1'='1'`，由于 `'1'='1'` 对每一行都为真，查找返回了全部八名学生。一个本来只用来查找一名学生的搜索框，列出了整个学校。在登录表单中，同样的错误可能让人不用口令就能进入；换用其他输入，数据可能被修改或删除。要记住的不是这个特定的输入，而是其中的道理：**用户的文本变成了程序的一部分**。
:::
:::

防御的办法简单而彻底：绝不要通过拼接值来构造SQL。要使用**参数化查询**（也叫*预编译语句*），其中SQL含有占位符，而值则另外发送。

::: theorem 参数化查询能防止注入 {#thm-parameters}
如果用户提供的每个值都作为绑定到占位符（Python的 `sqlite3` 中的 `?`）的参数到达DBMS，那么任何输入都不能改变SQL语句的结构；它只能改变被比较或被存储的值。
:::

::: proof
使用占位符时，首先到达DBMS的*只是语句的文本*，其中每个值将要出现的位置上是 `?`；DBMS随即对它进行**语法分析**——弄清它的结构：哪张表，哪些列，哪些条件，用什么运算符连接。结构在那一刻就固定下来了，这时还没有看到用户的任何值。随后，值作为数据另外提供，每个值只用在它的占位符所在的位置，作为一个完整的值。由于值从不会作为SQL进行语法分析，其中的引号、关键字和运算符只是字符串中的字符。不管用户输入什么，语句始终是“找出 `last_name` 等于这一个字符串的行”。
:::

::: example 安全的查找 {#ex-safe}
用占位符改写这个查找，并运行同样的三个输入。
::: solution
```python
import sqlite3

con = sqlite3.connect("library.db")

def find(surname):
    sql = "SELECT first_name, last_name, form FROM students WHERE last_name = ?"
    return con.execute(sql, (surname,)).fetchall()

for typed in ["Khan", "O'Brien", "x' OR '1'='1"]:
    print(repr(typed), "->", find(typed))
```

输出：

```text
'Khan' -> [('Amira', 'Khan', '10A')]
"O'Brien" -> []
"x' OR '1'='1" -> []
```

和以前一样找到了Amira。`O'Brien` 不再引起错误：它只是一个没有匹配的姓氏。第三个输入现在是一个谁也不会有的奇怪姓氏，所以什么也找不到。这个程序比不安全的版本更短，反复运行时更快，而且对每个输入都正确——这就是从[[databases-and-sql/select-queries#sec-python|SELECT查询那一章]]开始，本课程的每个例子都使用 `?` 的原因。
:::
:::

::: warning 不要试图自己“清理”输入
人们很容易想到，去掉输入中的引号或者把引号写成两个，就能解决注入。自己动手写转义很容易出错——还有其他字符和编码需要考虑，而且程序中任何一处漏了一次调用，漏洞就又打开了——它还会弄坏O'Brien这样的正当姓名。每个值、每一次都要使用参数。对输入进行验证（班级必须形如 `10A`）仍然值得做，作为第二层防护；最小权限是第三层：搜索页面的数据库账户如果只能对 `books` 执行 `SELECT`，那么即使有错误漏过去，也无法删除任何东西。占位符只能代表*值*；如果程序必须在运行时选择表名或列名，就应当从程序中一个固定的列表里挑选，绝不能取自用户。
:::

## 备份与恢复 {#sec-backups}

完整性规则和事务能防止坏的修改，却防不住磁盘损坏、笔记本电脑被盗、把每个文件都加密的勒索软件，或者一条在有人发现它有错之前就已经提交的 `UPDATE`。对于这些情况，唯一的补救办法是**备份**：定期制作并保存在别处的数据副本。

- **完全备份**复制所有内容；**增量备份**只复制自上一次备份以来发生变化的内容，它更快，但恢复时需要每一份增量。
- 备份应当**异地**存放（或者放在云服务的另一个区域），这样，一场火灾或一次勒索软件攻击就不能把数据和它的副本一起毁掉。一条常见的经验法则是*3-2-1*：三份副本，存放在两种不同的存储介质上，其中一份在异地。
- 备份必须**一致**：在事务正在写入时复制数据库文件，可能只抓到半个事务。DBMS为此提供了自己的备份工具。
- 从未**在测试中恢复过**的备份只是一个希望，而不是备份。各机构会演练恢复，并事先决定自己能承受丢失多少最近的数据，以及能承受多长时间没有系统可用。

::: example 用Python备份SQLite {#ex-backup}
为 `library.db` 制作一份一致的备份，并检查这份副本是否完好。
::: solution
```python
import sqlite3

live = sqlite3.connect("library.db")
copy = sqlite3.connect("library-backup-2026-10-20.db")
live.backup(copy)                       # 一份一致的副本，即使数据库正在使用中
copy.close()

check = sqlite3.connect("library-backup-2026-10-20.db")
print(check.execute("PRAGMA integrity_check").fetchone()[0])
print("备份中有", check.execute("SELECT COUNT(*) FROM loans").fetchone()[0], "次借阅")
```

输出：

```text
ok
备份中有 12 次借阅
```

`backup` 利用SQLite自己的锁，一页一页地复制数据库，所以副本是一份一致的快照。`PRAGMA integrity_check` 让SQLite检查副本的内部结构（`ok` 表示没有问题），而数一数行数，可以快速检验数据是不是真的在那里。真实的系统会按计划定时运行它，用日期给每份副本命名，保留好几代副本，并把副本送到异地。注意，备份也是个人数据：必须像正在使用的数据库一样小心保护，并在不再需要时删除。
:::
:::

## 数据保护 {#sec-law}

到目前为止，我们问的是怎样使数据保持正确和安全。还有一个不同的问题应当排在前面：我们究竟*应不应该*持有这些数据？个人数据——关于一个可识别的在世的人的任何信息——在大多数国家都受到法律保护。在英国，它受英国GDPR和《2018年数据保护法》的约束；在欧盟，受《通用数据保护条例》（GDPR）的约束；在中国，受《中华人民共和国个人信息保护法》的约束，该法自2021年11月1日起施行。细节有所不同，但核心原则是相似的。英国GDPR（截至2026年）要求个人数据：

1. **以合法、公平和透明的方式处理**——告诉人们收集什么、为什么收集，并且使用它有合法的理由；
2. **为特定目的而收集**，不用于不相干的目的（*目的限制*）——图书馆的记录是用来管理图书馆的，不是用来做营销的；
3. **充分、相关，并且限于必要的范围**（*数据最小化*）——图书馆需要学生的姓名和班级，不需要家庭住址或出生日期；
4. **准确**，并及时更新；
5. **保存时间不超过必要的期限**（*存储限制*）——学生离校之后，不需要把借阅历史再保存好多年；
6. **安全保存**（*完整性与保密性*）——这正是这一整章的主题；

而且机构必须能够证明自己遵守了这些原则（*问责*）。人们对自己的数据也享有权利，包括有权查看机构持有自己的哪些数据（*数据主体访问请求*，通常要在一个月内答复），有权要求更正错误，在某些情况下还有权要求删除数据。严重的数据泄露，通常必须在机构获知后72小时内向监管机构报告——在英国，监管机构是信息专员办公室。

数据库有助于履行这些义务：查询可以找出所持有的关于某个人的全部数据，以答复数据主体访问请求；`CHECK` 或验证规则有助于准确性；视图和权限有助于保密；定期删除有助于存储限制。当机构想要的是统计数字而不是个人信息时——例如每本书被借的次数——它可以保留**汇总**的或**匿名化**的数据，并删除背后的个人记录。

::: example 保留统计，不保留历史 {#ex-retention}
学年结束时，图书馆想保留每本书被借的次数，并删除已归还借阅的记录，因为这些记录说明了谁读过什么。在一个事务中完成两者。
::: solution
```python
import sqlite3

con = sqlite3.connect("library.db")
con.execute("""CREATE TABLE IF NOT EXISTS loan_stats (
                 book_id INTEGER, school_year TEXT, times INTEGER,
                 PRIMARY KEY (book_id, school_year))""")
with con:
    con.execute("""INSERT INTO loan_stats (book_id, school_year, times)
                   SELECT book_id, '2026-27', COUNT(*) FROM loans
                   WHERE date_back IS NOT NULL
                   GROUP BY book_id""")
    cur = con.execute("DELETE FROM loans WHERE date_back IS NOT NULL")
    print("删除的借阅:", cur.rowcount)
print(con.execute("SELECT * FROM loan_stats ORDER BY book_id").fetchall())
print("保留的借阅:", con.execute("SELECT COUNT(*) FROM loans").fetchone()[0])
```

输出：

```text
删除的借阅: 7
[(101, '2026-27', 1), (102, '2026-27', 1), (103, '2026-27', 2), (105, '2026-27', 1), (106, '2026-27', 1), (107, '2026-27', 1)]
保留的借阅: 5
```

`INSERT … SELECT` 插入一条查询的结果：在这里，每本书一行，带有它已归还的借阅次数。事务保证统计数字被保存，*当且仅当*个人记录被删除——绝不会出现删除了记录却没有汇总的情况。尚未归还的五次借阅被保留下来，因为仍然需要它们。统计数字中没有学生编号，所以不再是个人数据。（旧的备份中仍然含有已删除的借阅，直到备份也到期为止，所以数据保存策略必须把备份也包括在内。）
:::
:::

::: quiz
一所学校的图书馆系统要求学生填写家庭住址、电话号码和出生日期，“说不定会有用”。这最明显地违反了哪项原则？
- [ ] 准确
- [x] 数据最小化
- [ ] 存储限制
- [ ] 问责
::: solution
图书馆借书并不需要这些详细信息，所以收集它们违反了数据最小化：只收集所说明的目的所必需的数据。“说不定有用”式的收集，还会在数据库万一泄露时加重危害。
:::
:::

::: quiz
哪项措施可以防范SQL注入？
- [ ] 把数据库服务器藏在防火墙后面
- [ ] 去掉用户输入的所有内容中的撇号
- [x] 把用户提供的每个值都作为参数，通过占位符传入
- [ ] 每天做备份
::: solution
参数使值永远不会被当作SQL进行语法分析（[[#thm-parameters]]）。防火墙没有用，因为注入的文本是通过应用程序到达的，而应用程序获准与数据库对话。去掉撇号会弄坏真实的姓名，而且很容易出错。备份有助于事后恢复，却不能阻止攻击。
:::
:::

::: history 数据保护法律
20世纪60和70年代，各机构开始在计算机上保存关于人的记录，各国政府也开始对此加以规范。德国黑森州在1970年通过了最早的数据保护法之一。英国的第一部《数据保护法》于1984年通过，欧盟1995年的《数据保护指令》则为各成员国制定了共同的规则。《通用数据保护条例》取代了该指令，于2018年5月25日开始适用，对严重违规处以高额罚款；英国的《2018年数据保护法》在同一天生效，英国脱离欧盟之后，该条例作为英国GDPR继续保留在英国法律中。中国的《个人信息保护法》于2021年11月1日起施行。它们所依据的各项原则——公平、目的限制、最小化、安全——早在第一个关系数据库建成之前就已经在讨论了。
:::

## 接下来学什么 {#sec-next}

这一章为本课程画上了句号：你现在能够设计数据库、把它规范化、用SQL查询和修改它，并解释怎样使它保持正确、安全和合法。安全方面的思想——威胁、防御、加密和身份验证——在[[networks-and-security]]中进一步展开，数据的伦理与法律则在[[computing-and-society]]中展开。想更多地了解事务、并发控制和恢复，可以看计算机科学图谱中大学程度的讲解。最重要的是练习：为你关心的东西设计一个小型数据库——体育联赛、游戏收藏、社团——并使它保持第三范式。

::: summary
- 数据完整性是指数据正确、完备且一致；DBMS通过键和约束强制执行实体完整性、参照完整性和域完整性。
- 验证检查数据是否合理；核对检查数据是否与来源一致。单靠哪一个都不能抓住所有错误。
- 外键的参照动作决定了删除父行时会发生什么：`RESTRICT` 拒绝删除，`CASCADE` 删除子行，`SET NULL` 解除联系。要少用级联。
- 如果程序把读取、决定和写入分开进行，同时使用的多个用户就可能丢失更新；要把检查和修改写成一条语句，或者放在一个事务中，并检查 `rowcount`。
- 最小权限：利用权限（`GRANT`、`REVOKE`）和视图，只给每个用户和程序所需要的访问权限。
- 当输入被拼进SQL文本时，就会发生SQL注入；参数化查询（占位符 `?`）能彻底防止它。绝不要通过拼接字符串，用用户的输入来构造SQL。
- 定期进行一致的、异地的备份，并测试恢复。
- 数据保护法律要求个人数据的处理合法、公平、透明，目的受限，数据最小化，准确，保存不超过必要的期限，并且安全；它还赋予人们对自己数据的权利。
:::

## 习题

::: exercise 验证还是核对？ {level=1}
把下列每项检查归为验证或核对：(a) 表单拒绝满分100分中的105分；(b) 新用户把口令输入两遍；(c) 日期字段拒绝2月31日；(d) 办公室人员在电话里把家长的电话号码读给对方听；(e) 某个字段不能留空。
::: solution
(a) 验证（范围检查）。(b) 核对（重复录入）。(c) 验证（格式或存在性检查）。(d) 核对（与来源对照）。(e) 验证（必填检查）。
:::
:::

::: exercise 级联之后 {level=1 check="4"}
一张 `memberships` 表在 `student_id` 上声明了 `ON DELETE CASCADE`，共有7行，其中3行属于学生5。学生5被删除了。`memberships` 中还剩多少行？（输入行数。）
::: solution
级联把学生5的3条成员记录与该学生一起删除：剩下$7 - 3 = 4$行。
:::
:::

::: exercise 说出原则的名称 {level=1}
下列每种情况违反了哪项数据保护原则？(a) 一个社团保存着十年前离校的学生的电子邮箱地址。(b) 图书馆的借阅记录被卖给一家书店做广告。(c) 一名学生的班级在九月变了，数据库里却仍是去年的班级。
::: solution
(a) 存储限制——数据的保存时间超过了必要的期限。(b) 目的限制（以及合法、公平和透明）——为管理图书馆而收集的数据被用于不相干的目的。(c) 准确——个人数据必须及时更新。
:::
:::

::: exercise 使它安全 {level=2}
改写这个函数，使它不受SQL注入影响，并且仍能找到*包含*所输入文本的书名。用 `of` 和 `Kestrel` 来测试。

```python
def search_titles(text):
    sql = "SELECT title FROM books WHERE title LIKE '%" + text + "%' ORDER BY title"
    return [title for (title,) in con.execute(sql)]
```
::: solution
`%` 号是*值*的一部分，所以应当放进参数，而不是放进SQL：

```python
import sqlite3

con = sqlite3.connect("library.db")

def search_titles(text):
    sql = "SELECT title FROM books WHERE title LIKE ? ORDER BY title"
    return [title for (title,) in con.execute(sql, ("%" + text + "%",))]

print(search_titles("of"))
print(search_titles("Kestrel"))
```

输出：

```text
['Atlas of Lost Cities', 'Code of the Lighthouse', 'Rivers of Salt']
['Midnight at Kestrel Bay']
```

用户的文本再也不能改变查询的结构了。（用户仍然可以输入 `%` 或 `_`，`LIKE` 会把它们当作通配符——在这里没有危害，因为那只会扩大对书名的查找范围。）
:::
:::

::: exercise 三个用户，两个名额 {level=2 check="3"}
一次活动有2个名额。三名学生的程序各自运行[[#ex-lost-update]]中不安全的“读取—决定—写入”预订过程，而且三次读取都发生在任何一次写入之前。有多少名学生被告知预订成功？（输入这个数。）之后数据库显示还有多少个名额？
::: solution
三个程序都读到$2$，都看到一个正数，三名学生都被告知预订成功：$3$名。每个程序都写入$2 - 1 = 1$，所以数据库显示还剩$1$个名额——尽管一次只有两个名额的活动已经被三名学生预订了。如果用安全的单条语句更新，前两名会成功（剩下$0$个），第三名会被拒绝。
:::
:::

::: exercise 图书馆的角色 {level=2}
图书馆要换用客户端—服务器型DBMS。按照最小权限原则，为三种角色——*学生*（通过网站）、*志愿者*和*图书管理员*——提出对表 `students`、`books` 和 `loans` 的权限方案，并说明必须防止每种角色做什么。
::: solution
一种合理的答案：

- *学生*（通过网站自己的数据库账户）：对 `books` 有 `SELECT` 权限，对 `loans` 的一个视图也有 `SELECT` 权限，应用程序把该视图筛选为登录学生自己的借阅；除自己的姓名之外，不能访问 `students`。绝不能看到其他学生的借阅。
- *志愿者*：对 `books` 和 `shelf_view`（[[#ex-view]]）有 `SELECT` 权限，对 `loans` 有 `INSERT` 权限（借出），并且只能 `UPDATE` 其中的 `date_back`（归还）。绝不能读取具名学生的阅读历史，也不能删除任何东西。
- *图书管理员*：对三张表都有 `SELECT`、`INSERT` 和 `UPDATE` 权限；对 `loans` 的 `DELETE` 只能作为每年数据清理工作的一部分。绝不能删除表（那是数据库管理员的事）。

像 `GRANT UPDATE (date_back) ON loans TO volunteer` 这样按列授权是标准SQL。尤其是网站的账户，应当拥有最少的权限，因为它最容易受到攻击。
:::
:::

::: exercise 安全的预订函数 {level=3}
为带有 `CHECK (places >= 0)` 的表 `trips(trip_id, places)` 和带有复合主键的表 `bookings(trip_id, student_id)` 编写一个函数 `book(student, trip)`。它必须在一个事务中占用一个名额并记录预订，拒绝已满的活动，并拒绝已经预订过的学生——拒绝时名额数保持不变。用一次有2个名额的活动来测试，依次由学生1、1、2、3预订。
::: solution
```python
import sqlite3

con = sqlite3.connect(":memory:")
con.executescript("""
CREATE TABLE trips (trip_id TEXT PRIMARY KEY, places INTEGER NOT NULL CHECK (places >= 0));
CREATE TABLE bookings (trip_id TEXT REFERENCES trips(trip_id), student_id INTEGER,
                       PRIMARY KEY (trip_id, student_id));
INSERT INTO trips VALUES ('MUSEUM', 2);
""")

def book(student, trip):
    try:
        with con:
            cur = con.execute("UPDATE trips SET places = places - 1 "
                              "WHERE trip_id = ? AND places > 0", (trip,))
            if cur.rowcount != 1:
                raise ValueError("活动已满或不存在")
            con.execute("INSERT INTO bookings VALUES (?, ?)", (trip, student))
        return "预订成功"
    except (sqlite3.IntegrityError, ValueError) as e:
        return "被拒绝: " + str(e)

for s in [1, 1, 2, 3]:
    print(s, book(s, "MUSEUM"))
print("剩余名额:", con.execute("SELECT places FROM trips").fetchone()[0])
```

输出：

```text
1 预订成功
1 被拒绝: UNIQUE constraint failed: bookings.trip_id, bookings.student_id
2 预订成功
3 被拒绝: 活动已满或不存在
剩余名额: 0
```

学生1的第二次尝试先占用了一个名额，然后因复合键而失败；异常使整个事务回滚，所以名额被还了回来——正因为如此，学生2仍然能够预订。学生3发现没有名额：`UPDATE` 匹配不到任何行，`rowcount` 是$0$，而在 `with con:` 内引发异常会使事务回滚（没有什么需要撤销，但模式是一样的）。检查和修改是同一条 `UPDATE`，所以同一时刻预订的两名学生不可能都拿到最后一个名额。
:::
:::

::: exercise 隐私评估 {level=3}
学校想增加一项“阅读推荐”功能，根据每个学生借过的书来推荐图书。运用本章的数据保护原则和技术，写一份简短的评估：需要哪些数据，应当怎样保护，应当保存多久，以及应当告诉学生（和家长）什么。
::: solution
一份好的评估会包括下面这些要点。

- *目的与透明*：这是借阅数据的一个新用途，所以在开始之前，必须用学生能懂的语言，清楚地告诉学生和家长使用了什么、为什么使用；还应当有简单的退出办法。
- *最小化*：推荐需要的是学生借过的书，而不是他们的姓名、班级或任何其他详细信息；推荐程序可以通过视图，只使用 `student_id` 和 `book_id`。
- *安全与最小权限*：推荐程序只得到对该视图的 `SELECT` 权限，别无其他；学生只能看到给自己的推荐，由应用程序来保证；所有查询都使用参数。
- *存储限制*：阅读历史只在需要的期限内保存——例如当前学年和上一学年——然后像[[#ex-retention]]那样归并为匿名的统计数字；备份也遵循同样的时间安排。
- *准确与权利*：学生可以查看所持有的关于自己的数据，更正它，并要求删除自己的历史；推荐只是建议，绝不用来评判学生。
- *敏感性*：一个人读什么书，可能透露出他的健康、信仰或家庭情况，所以这些数据值得格外小心，推荐内容也不应让其他学生看到。

没有唯一正确的答案；重要的是对每一项数据权衡利益与风险，并把所作的决定写下来（问责）。
:::
:::
