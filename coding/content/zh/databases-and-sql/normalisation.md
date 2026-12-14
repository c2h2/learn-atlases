学校办公室用一张电子表格登记GCSE报考情况，它是从纸质选科表演变来的。每一行是一名学生，最后一列列出他报考的科目，以及每个科目的教师和该学生的预估等级。各列依次是学生编号、姓名、班级、班主任（tutor）和科目（subjects）：

| student_id | name | form | tutor | subjects |
|---|---|---|---|---|
| 1 | Amira Khan | 10A | Mr Hale | CS (Computer Science, Ms Rahman, 7); HI (History, Mr Owusu, 6) |
| 2 | Ben Okafor | 11B | Ms Ito | CS (Computer Science, Ms Rahman, 5); GE (Geography, Ms Adler, 6) |
| 3 | Chloe Martin | 10B | Mrs Kent | HI (History, Mr Owusu, 8); GE (Geography, Ms Adler, 7); CS (Computer Science, Ms Rahman, 6) |
| 4 | Finn Walsh | 10A | Mr Hale | GE (Geography, Ms Adler, 5) |

（CS是计算机科学，HI是历史，GE是地理。）它很容易读，却几乎无法查询。“有多少学生选了地理？”意味着要在文本里翻找。如果Rahman老师把计算机科学交给一位新教师，就得手工编辑三个单元格。而一个新科目在有人选它之前，根本无法登记。

在[[databases-and-sql/database-design]]中，我们从对实体的描述出发，*自顶向下*地设计表。**规范化**则是*自底向上*的：它从现有的数据——一张表单、一张电子表格、一份报表——出发，一步一步地拆分，直到每个事实恰好存储在一个地方。每一步都有一个精确的检验标准，叫作**范式**，并消除一种冗余。这一章把报考表格依次变为**第一范式**、**第二范式**和**第三范式**（1NF、2NF和3NF）；第三范式是设计良好的数据库的通常目标，也是GCSE、A level和高中信息技术课程所要求的。贯穿始终的关键概念是**函数依赖**：哪些值决定哪些其他的值。

## 再谈异常 {#sec-anomalies}

[[databases-and-sql/why-databases#sec-anomalies|第一章]]指出了当一张表存储关于几种事物的事实时会出的三种问题。它们正是规范化存在的理由，所以这里给出它们的一般形式。

::: definition 更新异常、插入异常与删除异常 {#def-anomalies}
一张表
- 有**更新异常**，如果修改一个事实需要修改好几行，以致只改其中一部分就会使数据不一致；
- 有**插入异常**，如果不同时记录一个不相干的事实（或编造一个占位值），就无法记录某个事实；
- 有**删除异常**，如果删除一个事实时，也会删掉一个只存储在同一行中的不相干的事实。
:::

报考表三种异常都有。Rahman老师的姓名在每条计算机科学报考中都存了一次（更新异常）。一个新科目，比如由Dube老师教的音乐，在有学生选它之前无法添加（插入异常）。如果Finn放弃地理，他那一行就失去了唯一的科目；如果删掉这一行，学校就忘记了他在10A班、班主任是Hale老师（删除异常）。每一种范式都会消除这些异常的一个原因。

## 第一范式 {#sec-1nf}

::: definition 第一范式 {#def-1nf}
如果一张表的每个字段都存放单个原子值（没有列表或重复组，包括 `subject1`、`subject2` 这样的编号列），每一行都有相同的列，并且表有主键，因而没有两行完全相同，那么它就属于**第一范式（1NF）**。
:::

`subjects` 列存放的是列表，所以报考表连1NF都不是；它是*未规范化*的（UNF）。要改正它，就让列表中的每一项自成一行，重复写出学生的详细信息，并把每一项拆成单独的字段：

| student_id | name | form | tutor | subject | subject_name | teacher | grade |
|---|---|---|---|---|---|---|---|
| 1 | Amira Khan | 10A | Mr Hale | CS | Computer Science | Ms Rahman | 7 |
| 1 | Amira Khan | 10A | Mr Hale | HI | History | Mr Owusu | 6 |
| 2 | Ben Okafor | 11B | Ms Ito | CS | Computer Science | Ms Rahman | 5 |
| 2 | Ben Okafor | 11B | Ms Ito | GE | Geography | Ms Adler | 6 |
| 3 | Chloe Martin | 10B | Mrs Kent | HI | History | Mr Owusu | 8 |
| 3 | Chloe Martin | 10B | Mrs Kent | GE | Geography | Ms Adler | 7 |
| 3 | Chloe Martin | 10B | Mrs Kent | CS | Computer Science | Ms Rahman | 6 |
| 4 | Finn Walsh | 10A | Mr Hale | GE | Geography | Ms Adler | 5 |

`student_id` 不再唯一（Chloe有三行），`subject` 也不唯一，但每个学生每科只报考一次，所以复合键 `(student_id, subject)` 标识了每一行。用表的记法写出来：

$$
\text{entries}(\underline{\text{student\_id},\ \text{subject}},\ \text{name},\ \text{form},\ \text{tutor},\ \text{subject\_name},\ \text{teacher},\ \text{grade})
$$

这张表可以查询了——`SELECT COUNT(*) FROM entries WHERE subject = 'GE'` 得到$3$——但它比以前*更加*重复：Amira的姓名、班级和班主任现在存了两次，Chloe的存了三次。1NF使数据可用；2NF和3NF则消除重复。

## 函数依赖 {#sec-fd}

要决定怎样拆分这张表，我们需要精确地说明哪些事实决定哪些事实。

::: definition 函数依赖 {#def-fd}
在一张表中，如果任何两行只要在列集$X$上的值相同，就必定在列集$Y$上的值也相同，那么就说$X$**函数决定**$Y$，记作$X \to Y$。我们说$Y$**函数依赖**于$X$。$X$称为**决定因素**。
:::

*必定*这个词很重要：函数依赖是关于这张表每一种可能状态的规则，它来自数据的含义——学校的规则——而不是来自今天碰巧在表里的那些行。对报考表，学校告诉我们：

- $\text{student\_id} \to \text{name},\ \text{form}$——一名学生有一个姓名，在一个班级；
- $\text{form} \to \text{tutor}$——每个班级有一位班主任；
- $\text{subject} \to \text{subject\_name},\ \text{teacher}$——每个科目有一个名称，并且（在这所小学校里）有一位教师；
- $\text{student\_id},\ \text{subject} \to \text{grade}$——一名学生在每个科目上有一个预估等级。

用这种语言来说，主键就是函数决定其他每一列的最小列集。各个依赖可以画成箭头。从某一列出发沿着箭头走，就能看到它直接或通过其他列所决定的一切：

::: widget graph
nodes: 学生编号; 姓名; 班级; 班主任; 科目; 科目名称; 教师; 等级; 学生编号+科目
edges: 学生编号>姓名; 学生编号>班级; 班级>班主任; 科目>科目名称; 科目>教师; 学生编号+科目>等级; 学生编号+科目>学生编号; 学生编号+科目>科目
algorithm: bfs
start: 学生编号
caption: 1NF报考表的函数依赖；箭头$X \to Y$表示“$X$决定$Y$”。从`学生编号`开始运行搜索：它直接到达`姓名`和`班级`，并通过`班级`到达`班主任`——这就是学生编号所决定的一切。然后从`学生编号+科目`（主键）开始：它到达每一列。等级是唯一需要*整个*键的列；这一观察就是第二范式的全部内容。
:::

我们可以用一个小程序，拿数据来检验所提出的依赖。它不能*证明*一个依赖——只有数据的含义才能——但一个反例就足以*推翻*一个依赖。

::: example 用Python检验依赖 {#ex-fd-python}
编写一个函数 `holds(rows, lhs, rhs)`，检查依赖$\text{lhs} \to \text{rhs}$在一个行的列表中是否成立，并在1NF报考表上检验学校的各个依赖。
::: solution
对左边各列的每个值，函数记住第一次与它一起出现的右边的值。如果同一个左边的值后来又与不同的右边的值一起出现，依赖就不成立。

```python
rows = [
    # student_id, name, form, tutor, subject, subject_name, teacher, grade
    (1, "Amira Khan",   "10A", "Mr Hale",  "CS", "Computer Science", "Ms Rahman", 7),
    (1, "Amira Khan",   "10A", "Mr Hale",  "HI", "History",          "Mr Owusu",  6),
    (2, "Ben Okafor",   "11B", "Ms Ito",   "CS", "Computer Science", "Ms Rahman", 5),
    (2, "Ben Okafor",   "11B", "Ms Ito",   "GE", "Geography",        "Ms Adler",  6),
    (3, "Chloe Martin", "10B", "Mrs Kent", "HI", "History",          "Mr Owusu",  8),
    (3, "Chloe Martin", "10B", "Mrs Kent", "GE", "Geography",        "Ms Adler",  7),
    (3, "Chloe Martin", "10B", "Mrs Kent", "CS", "Computer Science", "Ms Rahman", 6),
    (4, "Finn Walsh",   "10A", "Mr Hale",  "GE", "Geography",        "Ms Adler",  5),
]
COLS = ["student_id", "name", "form", "tutor", "subject", "subject_name", "teacher", "grade"]

def holds(rows, lhs, rhs):
    """lhs -> rhs在这些行中成立吗？（lhs和rhs是列名的列表）"""
    seen = {}
    for row in rows:
        left = tuple(row[COLS.index(c)] for c in lhs)
        right = tuple(row[COLS.index(c)] for c in rhs)
        if seen.setdefault(left, right) != right:
            return False
    return True

tests = [(["student_id"], ["name", "form"]), (["form"], ["tutor"]),
         (["subject"], ["teacher"]), (["student_id"], ["grade"]),
         (["student_id", "subject"], ["grade"]), (["grade"], ["subject"])]
for lhs, rhs in tests:
    print(lhs, "->", rhs, holds(rows, lhs, rhs))
```

输出：

```text
['student_id'] -> ['name', 'form'] True
['form'] -> ['tutor'] True
['subject'] -> ['teacher'] True
['student_id'] -> ['grade'] False
['student_id', 'subject'] -> ['grade'] True
['grade'] -> ['subject'] False
```

`seen.setdefault(left, right)` 在 `left` 第一次出现时存入 `right`，并且每次都返回所存的值，所以这个比较把后面的每一行都与第一次出现的那行核对。学校的四个依赖都成立。单独的 `student_id` 不能决定 `grade`——Amira有一个7和一个6——所以键需要两列。对$n$行，程序的运行时间是$O(n)$，它像 `GROUP BY` 一样使用字典。
:::
:::

::: warning 数据中的依赖并不是规则
运行 `holds(rows, ["name"], ["student_id"])`，它返回 `True`：在这八行中，每个姓名都对应一个编号。但明年可能有两名都叫Sam Jones的学生入学，所以$\text{name} \to \text{student\_id}$*不是*规则，建立在它之上的设计会失效。同样，`holds(rows, ["teacher"], ["subject"])` 今天是 `True`，只是因为每位教师碰巧只教一个科目。依赖来自向了解规则的人提问（“一个班级可以有两位班主任吗？”“一个科目可以有两位教师吗？”）；数据只能说明所提出的依赖是假的。
:::

## 第二范式 {#sec-2nf}

再看看那些箭头。`name` 和 `form` 只依赖于 `student_id`，`subject_name` 和 `teacher` 只依赖于 `subject`。每一个都只依赖于复合键的*一部分*。这就是它们重复的原因：Amira的每个科目都会重复一次她的姓名，因为表的每一行描述的是*（学生，科目）*对，而她的姓名只与她自己有关。

::: definition 部分依赖与第二范式 {#def-2nf}
**部分依赖**是指一个非主键列只依赖于复合主键的一部分。如果一张表属于1NF，并且没有部分依赖，即每个非主键列都依赖于*整个*主键，那么它就属于**第二范式（2NF）**。
:::

要达到2NF，就把每一组部分依赖的列移到一张新表中，以它们所依赖的那一部分键作为新表的键，并把这部分键作为外键保留在原来的表中：

$$
\begin{aligned}
&\text{students}(\underline{\text{student\_id}},\ \text{name},\ \text{form},\ \text{tutor}) \\
&\text{subjects}(\underline{\text{subject}},\ \text{subject\_name},\ \text{teacher}) \\
&\text{entries}(\underline{\text{student\_id}^{*},\ \text{subject}^{*}},\ \text{grade})
\end{aligned}
$$

`tutor` 随 `form` 一起进入 `students`，因为它依赖于 `student_id`（通过 `form`）。`grade` 是唯一需要整个键的列，留在 `entries` 中。现在每个学生的姓名只存一次，每个科目的教师只存一次，而且在有人选修之前就可以把新科目加入 `subjects`。

::: theorem 单列的键自动满足2NF {#thm-2nf-single}
属于1NF且主键是单独一列的表，自动属于2NF。
:::

::: proof
部分依赖是对主键的*真子部分*的依赖——即依赖于它的某些列，但不是全部列。只有一列的键，除了空集之外没有真子部分；而一个依赖于空集的列在每一行中的值都相同，这种情况可以忽略（它是常量，不是数据）。所以不存在部分依赖，这张表属于2NF。
:::

所以，只有对带有复合键的表才需要检查2NF——这是代理键受欢迎的原因之一。但是，代理键并不能使一张表变得设计良好；它只是把问题推到了第三范式，下一节会说明这一点。

## 第三范式 {#sec-3nf}

新的 `students` 表属于2NF，但它仍然重复了一个事实：Hale老师既被存为Amira的班主任，又被存为Finn的班主任，因为他们都在10A班。如果10A班换了班主任，就必须修改两行；如果Amira和Finn都离校，学校就忘记了谁是10A班的班主任。麻烦来自$\text{student\_id} \to \text{form} \to \text{tutor}$这条链：`tutor` 只是*通过*另一个非主键列才依赖于键。

::: definition 传递依赖与第三范式 {#def-3nf}
**传递依赖**是指一个非主键列依赖于另一个非主键列（因而只是间接地依赖于键，如$\text{key} \to A \to B$）。如果一张表属于2NF，并且没有传递依赖，即每个非主键列都依赖于键、依赖于整个键、而且只依赖于键，那么它就属于**第三范式（3NF）**。
:::

要达到3NF，就把传递依赖的列移到一张新表中，以它们的决定因素作为新表的键，并把决定因素作为外键保留下来：

$$
\begin{aligned}
&\text{forms}(\underline{\text{form}},\ \text{tutor}) \\
&\text{students}(\underline{\text{student\_id}},\ \text{name},\ \text{form}^{*}) \\
&\text{subjects}(\underline{\text{subject}},\ \text{subject\_name},\ \text{teacher}) \\
&\text{entries}(\underline{\text{student\_id}^{*},\ \text{subject}^{*}},\ \text{grade})
\end{aligned}
$$

检查每张表：在 `forms` 中，`tutor` 依赖于键 `form`。在 `students` 中，`name` 和 `form` 都依赖于 `student_id`，两者之间谁也不决定谁。在 `subjects` 中，两列都依赖于 `subject`（我们假定单凭科目名称并不能决定教师）。在 `entries` 中，`grade` 依赖于整个键。每张表都属于3NF，每个事实都只存了一次。

::: algorithm 规范化到第三范式 {#alg-normalise}
```text
1. 1NF：让每一项自成一行，以消除列表和重复组；
   拆分非原子的字段；选择主键（常常是复合键）。
2. 根据数据的含义，列出各个函数依赖。
3. 2NF：对复合键中决定了某些非主键列的每一部分，
   把那些列移到一张以这一部分为键的新表中；
   把这一部分作为外键保留在原来的表中。
4. 3NF：对决定了其他非主键列的每个（或每组）
   非主键列，把被决定的列移到一张以决定因素为键
   的新表中；把决定因素作为外键保留下来。
5. 检查：每张表都有键；每个非主键列都依赖于键、
   依赖于整个键、而且只依赖于键。
```
:::

::: example 规范化社团登记册 {#ex-register}
在[[databases-and-sql/database-design#ex-clubs-design]]中的社团数据库出现之前，各个社团在一张共享的电子表格里保存登记册，每个成员一行：

$$
\text{register}(\underline{\text{club\_id},\ \text{student\_id}},\ \text{club\_name},\ \text{teacher\_id},\ \text{teacher\_name},\ \text{student\_name},\ \text{joined})
$$

每个社团有一个名称和一位教师；一位教师有一个姓名；一名学生有一个姓名；加入日期属于学生在某个社团中的成员身份。用[[#alg-normalise]]把这份登记册规范化到3NF。
::: solution
1. *1NF。*每个字段都是原子的，并且 `(club_id, student_id)` 是键，所以登记册属于1NF。
2. *依赖。*$\text{club\_id} \to \text{club\_name},\ \text{teacher\_id}$；$\text{teacher\_id} \to \text{teacher\_name}$；$\text{student\_id} \to \text{student\_name}$；$\text{club\_id},\ \text{student\_id} \to \text{joined}$。
3. *2NF。*`club_name`、`teacher_id` 和（通过 `teacher_id`）`teacher_name` 只依赖于 `club_id`；`student_name` 只依赖于 `student_id`。把它们移出去，得到

$$
\begin{aligned}
&\text{clubs}(\underline{\text{club\_id}},\ \text{club\_name},\ \text{teacher\_id},\ \text{teacher\_name}) \\
&\text{students}(\underline{\text{student\_id}},\ \text{student\_name}) \\
&\text{register}(\underline{\text{club\_id}^{*},\ \text{student\_id}^{*}},\ \text{joined})
\end{aligned}
$$

4. *3NF。*在 `clubs` 中，$\text{club\_id} \to \text{teacher\_id} \to \text{teacher\_name}$是传递依赖。把教师的姓名移出去：

$$
\begin{aligned}
&\text{teachers}(\underline{\text{teacher\_id}},\ \text{teacher\_name}) \\
&\text{clubs}(\underline{\text{club\_id}},\ \text{club\_name},\ \text{teacher\_id}^{*})
\end{aligned}
$$

5. *检查。*共四张表——`teachers`、`clubs`、`students` 和 `register`——每张表中的每个非主键列都依赖于键、依赖于整个键、而且只依赖于键。

除了登记册没有记录的教室之外，这与从Rahman老师的描述出发、自顶向下得到的设计完全一致，其中 `register` 扮演了关联表 `memberships` 的角色。自底向上的规范化与自顶向下的ER设计应当一致，拿其中一个来核对另一个，是发现两者中错误的好办法。
:::
:::

::: example 什么也没有丢失 {#ex-lossless}
在SQLite中用学校的数据创建四张3NF的表，并说明一个连接就能准确地重建原来的1NF表。
::: solution
```sql
CREATE TABLE forms (
    form  TEXT PRIMARY KEY,
    tutor TEXT NOT NULL
);
CREATE TABLE students (
    student_id INTEGER PRIMARY KEY,
    name       TEXT NOT NULL,
    form       TEXT NOT NULL REFERENCES forms(form)
);
CREATE TABLE subjects (
    subject      TEXT PRIMARY KEY,
    subject_name TEXT NOT NULL,
    teacher      TEXT NOT NULL
);
CREATE TABLE entries (
    student_id INTEGER REFERENCES students(student_id),
    subject    TEXT    REFERENCES subjects(subject),
    grade      INTEGER,
    PRIMARY KEY (student_id, subject)
);
INSERT INTO forms VALUES ('10A', 'Mr Hale'), ('10B', 'Mrs Kent'), ('11B', 'Ms Ito');
INSERT INTO students VALUES (1, 'Amira Khan', '10A'), (2, 'Ben Okafor', '11B'),
                            (3, 'Chloe Martin', '10B'), (4, 'Finn Walsh', '10A');
INSERT INTO subjects VALUES ('CS', 'Computer Science', 'Ms Rahman'),
                            ('HI', 'History', 'Mr Owusu'), ('GE', 'Geography', 'Ms Adler');
INSERT INTO entries VALUES (1, 'CS', 7), (1, 'HI', 6), (2, 'CS', 5), (2, 'GE', 6),
                           (3, 'HI', 8), (3, 'GE', 7), (3, 'CS', 6), (4, 'GE', 5);

SELECT s.student_id, s.name, s.form, f.tutor, e.subject, j.subject_name, j.teacher, e.grade
FROM entries AS e
JOIN students AS s ON s.student_id = e.student_id
JOIN forms    AS f ON f.form       = s.form
JOIN subjects AS j ON j.subject    = e.subject
ORDER BY s.student_id, e.subject;
```

| student_id | name | form | tutor | subject | subject_name | teacher | grade |
|---|---|---|---|---|---|---|---|
| 1 | Amira Khan | 10A | Mr Hale | CS | Computer Science | Ms Rahman | 7 |
| 1 | Amira Khan | 10A | Mr Hale | HI | History | Mr Owusu | 6 |
| 2 | Ben Okafor | 11B | Ms Ito | CS | Computer Science | Ms Rahman | 5 |
| 2 | Ben Okafor | 11B | Ms Ito | GE | Geography | Ms Adler | 6 |
| 3 | Chloe Martin | 10B | Mrs Kent | CS | Computer Science | Ms Rahman | 6 |
| 3 | Chloe Martin | 10B | Mrs Kent | GE | Geography | Ms Adler | 7 |
| 3 | Chloe Martin | 10B | Mrs Kent | HI | History | Mr Owusu | 8 |
| 4 | Finn Walsh | 10A | Mr Hale | GE | Geography | Ms Adler | 5 |

这与1NF表是同样的八行（只是排序略有不同）。每次拆分都是沿着一个函数依赖进行的，每张新表的键都作为外键保留在它所来自的表中，所以按这些键连接，就能准确地重建每一行——没有丢失任何行，而且由[[databases-and-sql/joins#thm-join-rows]]可知，也没有重复任何行。具有这种性质的拆分叫作**无损**的。存储的数据从$8 \times 8 = 64$个单元格减少到$6 + 12 + 9 + 24 = 51$个，但真正的收获是，每个事实现在都有唯一的归宿。
:::
:::

::: example 计算一次修改的工作量 {#ex-change-cost}
Rahman老师把计算机科学交给了Dube老师。在1NF表中必须修改多少个单元格？在3NF设计中呢？如果学校在还没有人选修之前，增加由Ito老师教的音乐，两种情况下各会怎样？
::: solution
在1NF表中，每个计算机科学的行——Amira、Ben和Chloe的——`teacher` 都是 `Ms Rahman`，所以要修改$3$个单元格；在一所有150名学生选修计算机科学的真实学校里，就是150个。在3NF中只修改一个单元格：`subjects` 中 `CS` 的 `teacher`：

```sql
UPDATE subjects SET teacher = 'Mr Dube' WHERE subject = 'CS';
```

增加音乐：在1NF表中，不编造一名学生就不可能做到，因为 `student_id` 是键的一部分，不能为空。在3NF中只需一行：`INSERT INTO subjects VALUES ('MU', 'Music', 'Ms Ito');`，而 `entries` 在有人选修之前不受影响。
:::
:::

::: quiz
表$\text{books}(\underline{\text{book\_id}},\ \text{title},\ \text{publisher},\ \text{publisher\_city})$的键是单独一列，各列是图书编号、书名、出版社和出版社所在城市。每家出版社只在一个城市。它属于哪种范式？
- [ ] 不属于1NF
- [ ] 属于1NF但不属于2NF
- [x] 属于2NF但不属于3NF
- [ ] 属于3NF
::: solution
由于键是单独一列，它自动属于2NF（[[#thm-2nf-single]]）。但$\text{book\_id} \to \text{publisher} \to \text{publisher\_city}$是传递依赖，所以它不属于3NF：同一家出版社的每本书都重复存储了城市。把城市移到$\text{publishers}(\underline{\text{publisher}},\ \text{city})$中。
:::
:::

::: quiz
表$\text{results}(\underline{\text{student\_id},\ \text{exam\_id}},\ \text{mark},\ \text{exam\_date})$记录分数，其中 `exam_id` 是考试编号，`exam_date` 是考试日期。每场考试在一个日期举行。有什么问题？
- [x] `exam_date` 只依赖于 `exam_id`，即键的一部分：这是部分依赖，所以这张表不属于2NF
- [ ] `mark` 依赖于 `exam_date`：这是传递依赖
- [ ] 键应该只是 `student_id`
- [ ] 没有问题；它属于3NF
::: solution
$\text{exam\_id} \to \text{exam\_date}$，而 `exam_id` 只是复合键的一部分，所以每个参加考试的学生都会重复存储一遍考试日期。把它移到$\text{exams}(\underline{\text{exam\_id}},\ \text{exam\_date})$中。
:::
:::

## 何时停下 {#sec-stop}

大多数设计到第三范式就停下了，中学和大多数大学课程也是如此。还有更高的范式。**BC范式**（Boyce–Codd范式，BCNF）比3NF稍微严格一些：*每个*决定因素都必须是候选键，只有在带有互相重叠的复合候选键的不寻常的表中，这才有区别。第四和第五范式处理更少见的冗余，涉及几个互相独立的多对多联系。细心的ER设计（[[databases-and-sql/database-design]]）得出的表通常已经属于3NF，这时规范化就是一种检查，而不是一种方法。

规范化得超出事实的需要，也是错误的。“因为有好几名学生都叫Sam”就把 `first_name` 拆到单独的一张表里，并没有消除任何冗余——两个Sam同名，并不是同一个事实存了两次——只会使每条查询更长。要沿着真正的依赖来规范化，而不是沿着重复的*值*。

最后，设计者有时会故意**反规范化**：他们存储一个复制来的或计算出来的值，例如每个社团的成员人数，这样，一个每天要显示它几百万次的页面就不必每次都去数行。这是有意的权衡，用更难、更有风险的更新换来更简单、更快的读取；只有在实际测量出性能问题时才这样做，并且要由程序或数据库本身来保证副本正确。出于同样的原因，大型报表数据库（数据仓库）常常是反规范化的，因为它们的数据是批量装入的，之后只被读取。

::: history 范式
在1970年的论文中，科德（Codd）就已经要求关系只含有简单的原子值——也就是现在所说的第一范式。在1971年报告、1972年发表的《数据库关系模型的进一步规范化》中，他定义了第二范式和第三范式，以及它们所依据的函数依赖。1974年，他与博伊斯（Raymond Boyce，SQL的设计者之一）定义了更强的形式，即现在所说的BC范式；罗纳德·费金（Ronald Fagin）在1977年定义了第四范式。每个非主属性都必须依赖于“键、整个键、而且只依赖于键”这句好记的总结，是由威廉·肯特（William Kent）1983年的文章《关系数据库理论中五种范式的简明指南》推广开来的。
:::

## 接下来学什么 {#sec-next}

规范化的设计把每个事实只存一次，所以数据库自己就能保证它正确：[[databases-and-sql/integrity-and-privacy]]把保护规范化数据库的约束、外键和事务放在一起讲，并讨论谁可以查看每张表。规范化也是连接无处不在的原因（[[databases-and-sql/joins]]）：数据拆分得越细致，查询就越常需要把它重新拼起来。函数依赖就是数学意义上的函数（[中小学数学图谱：函数与图像](/a/school/lesson.php?c=functions-and-graphs&l=functions)）——决定因素的每个值恰好对应依赖列的一个值。

::: summary
- 更新异常、插入异常和删除异常，来自把关于不同事物的事实存放在一张表中；规范化通过拆分表来消除它们。
- 1NF：原子值，没有重复组，有主键——让列表中的每一项自成一行。
- 函数依赖$X \to Y$是指，在$X$上相同的行在$Y$上也必定相同；依赖来自数据的含义，数据只能推翻它们。
- 2NF：属于1NF且没有部分依赖——每个非主键列都依赖于整个键。键是单独一列的表自动属于2NF。
- 3NF：属于2NF且没有传递依赖——没有哪个非主键列依赖于另一个非主键列。
- 每次拆分都把被决定的列移到一张以决定因素为键的新表中，而决定因素作为外键留在原处；按它连接就能重建原来的各行（无损拆分）。
- 大多数设计到3NF就停下；沿着真正的依赖而不是重复的值来规范化；只有针对测量出的性能问题，才有意地反规范化。
:::

## 习题

::: exercise 是第一范式吗？ {level=1}
下列哪些表属于1NF？对每个答案加以解释。（这些表记录宠物：`owner_id` 是主人编号，`owner_name` 是主人姓名，`pet_names` 是宠物名字。）

1. $\text{pets}(\underline{\text{owner\_id}},\ \text{owner\_name},\ \text{pet\_names})$，其中 `pet_names` 的值形如 `'Biscuit, Luna'`。
2. $\text{pets}(\underline{\text{owner\_id}},\ \text{owner\_name},\ \text{pet1},\ \text{pet2},\ \text{pet3})$。
3. $\text{pets}(\underline{\text{pet\_id}},\ \text{pet\_name},\ \text{owner\_id})$。
::: solution
1. 不属于1NF：`pet_names` 存放的是列表。
2. 不属于1NF：`pet1`、`pet2`、`pet3` 是重复组——把列表分散到编号的列中，而且最多只能有三只宠物。
3. 属于1NF：每个字段都是原子的，`pet_id` 是键。有两只宠物的主人占两行，而主人的详细信息应当放在单独的 `owners` 表中。
:::
:::

::: exercise 找出部分依赖 {level=1}
在$\text{lessons}(\underline{\text{pupil\_id},\ \text{instrument}},\ \text{pupil\_name},\ \text{teacher},\ \text{lesson\_length})$中，每个学生对所学的每种乐器（`instrument`）有一位教师和一个课时长度（`lesson_length`）。哪一列造成了部分依赖？2NF设计是什么？
::: solution
`pupil_name` 只依赖于 `pupil_id`。`teacher` 和 `lesson_length` 依赖于整个键（Grace的小提琴教师与钢琴教师不是同一个人）。2NF：$\text{pupils}(\underline{\text{pupil\_id}},\ \text{pupil\_name})$和$\text{lessons}(\underline{\text{pupil\_id}^{*},\ \text{instrument}},\ \text{teacher},\ \text{lesson\_length})$。
:::
:::

::: exercise 多少个单元格？ {level=1 check="3"}
在1NF报考表中，Hale老师把姓名从Mr Hale改为Mr Hale-Morgan。必须修改多少个单元格？（输入单元格的个数。）
::: solution
`tutor` 在Amira的两行和Finn的一行中是 `Mr Hale`：共$3$个单元格。在3NF中只是 `forms` 中的$1$个单元格。
:::
:::

::: exercise 规范化订单 {level=2}
一家商店把订单记录在一张表中：

$$
\text{orders}(\underline{\text{order\_id},\ \text{product\_id}},\ \text{order\_date},\ \text{customer\_id},\ \text{customer\_name},\ \text{customer\_town},\ \text{product\_name},\ \text{price},\ \text{quantity})
$$

每张订单由一位顾客在一个日期下单；每种商品有一个名称和一个当前价格；数量（`quantity`）是每张订单中每种商品的数量。规范化到3NF，并写出2NF阶段。
::: solution
依赖：$\text{order\_id} \to \text{order\_date},\ \text{customer\_id}$；$\text{customer\_id} \to \text{customer\_name},\ \text{customer\_town}$；$\text{product\_id} \to \text{product\_name},\ \text{price}$；$\text{order\_id},\ \text{product\_id} \to \text{quantity}$。

2NF（消除部分依赖）：

- $\text{orders}(\underline{\text{order\_id}},\ \text{order\_date},\ \text{customer\_id},\ \text{customer\_name},\ \text{customer\_town})$
- $\text{products}(\underline{\text{product\_id}},\ \text{product\_name},\ \text{price})$
- $\text{order\_lines}(\underline{\text{order\_id}^{*},\ \text{product\_id}^{*}},\ \text{quantity})$

3NF（消除传递依赖$\text{order\_id} \to \text{customer\_id} \to \text{customer\_name}, \text{customer\_town}$）：

- $\text{customers}(\underline{\text{customer\_id}},\ \text{customer\_name},\ \text{customer\_town})$
- $\text{orders}(\underline{\text{order\_id}},\ \text{order\_date},\ \text{customer\_id}^{*})$
- $\text{products}$和$\text{order\_lines}$同上。

真实的商店还会在 `order_lines` 中存储*实付*价格，因为 `products` 中的当前价格会变，而旧订单必须保留当时收取的价格。这不是冗余：一张订单的实付价格与今天的价格是不同的事实。
:::
:::

::: exercise 预测程序 {level=2}
利用[[#ex-fd-python]]中的函数 `holds` 和各行数据，预测下面程序的输出：

```python
print(holds(rows, ["tutor"], ["form"]), holds(rows, ["form"], ["name"]),
      holds(rows, ["subject_name"], ["subject"]))
```
::: solution
```text
True False True
```

每位班主任都只与一个班级一起出现（Mr Hale与10A，Ms Ito与11B，Mrs Kent与10B），所以第一个是 `True`。班级10A既与Amira一起出现，又与Finn一起出现，所以第二个是 `False`。每个科目名称只与一个代码一起出现，所以第三个是 `True`。第一个和第三个是不是*规则*，要去问学校：“一位班主任可以带两个班吗？”
:::
:::

::: exercise 用SQL检查依赖 {level=2}
在图书馆的 `books` 表上写一条SQL查询，返回每个出现了不止一种类别的作者——换句话说，这条查询不返回任何行，当且仅当$\text{author} \to \text{genre}$在数据中成立。运行它。图书馆应该把$\text{author} \to \text{genre}$当作规则吗？
::: solution
```sql
SELECT author, COUNT(DISTINCT genre)
FROM books
GROUP BY author
HAVING COUNT(DISTINCT genre) > 1;
```

`COUNT(DISTINCT genre)` 统计每位作者的组中不同类别的个数。在图书馆的数据上，这条查询不返回任何行：J. Moreau的两本书都是悬疑类，M. Lindqvist的两本都是历史类。但这只是今天数据中的巧合，不是规则——一位作者完全可以既写一本悬疑小说，又写一本科幻小说——所以设计绝不能依赖它，`genre` 理应留作 `books` 的一列。把同一条查询中的角色对调，作个比较：`GROUP BY genre HAVING COUNT(DISTINCT author) > 1` 返回 `Science`，这就推翻了$\text{genre} \to \text{author}$。
:::
:::

::: exercise 图书馆属于3NF吗？ {level=3}
图书馆的 `students` 表是$\text{students}(\underline{\text{student\_id}},\ \text{first\_name},\ \text{last\_name},\ \text{year},\ \text{form})$，而在这所学校里，班级名称以年级开头（10A在十年级）。这张表属于3NF吗？如果不属于，把它规范化，并讨论你会不会这样做。
::: solution
键是单独一列，所以这张表属于2NF。但$\text{form} \to \text{year}$：10A班的每个学生都在十年级。所以$\text{student\_id} \to \text{form} \to \text{year}$是传递依赖，这张表不属于3NF。一名学生可能被记录为10A班、十一年级——这是设计所允许的不一致。3NF设计是

- $\text{forms}(\underline{\text{form}},\ \text{year})$
- $\text{students}(\underline{\text{student\_id}},\ \text{first\_name},\ \text{last\_name},\ \text{form}^{*})$

于是“十年级的学生”就变成一个连接（或者 `WHERE form LIKE '10%'`，它依赖于命名的约定）。要不要作这项改动，需要判断。如果班级每年都改名，而许多查询又需要年级，那么把 `year` 保留在 `students` 中是一种合理的、有意的反规范化——但这时应当用一项 `CHECK` 来防止不一致，例如 `CHECK (form LIKE year || '%')`。`forms` 表也为班主任提供了一个自然的归宿，而图书馆目前还没有记录班主任。
:::
:::

::: exercise 图书馆的第一张电子表格 {level=3}
把[[databases-and-sql/why-databases]]开头的图书馆电子表格规范化到3NF，它的各列是 `loan`（借阅号）、`student`（学生）、`form`（班级）、`title`（书名）、`author`（作者）、`out`（借出）、`back`（归还）。说明你所假定的依赖，并把你的结果与本课程使用的图书馆数据库作比较。
::: solution
首先是1NF：如果我们想按姓氏排序，`student` 就不是原子的，所以把它拆成名和姓；每一行是一次借阅，键是 `loan`。因为图书只用书名来标识，所以要为学生和图书引入代理键（书名和姓名都不能保证唯一）。

依赖：$\text{loan} \to \text{student\_id},\ \text{book\_id},\ \text{out},\ \text{back}$；$\text{student\_id} \to \text{first\_name},\ \text{last\_name},\ \text{form}$；$\text{book\_id} \to \text{title},\ \text{author}$。

键 `loan` 是单独一列，所以1NF就已经给出了2NF。3NF这一步消除通过 `student_id` 和 `book_id` 的传递依赖：

- $\text{students}(\underline{\text{student\_id}},\ \text{first\_name},\ \text{last\_name},\ \text{form})$
- $\text{books}(\underline{\text{book\_id}},\ \text{title},\ \text{author})$
- $\text{loans}(\underline{\text{loan\_id}},\ \text{student\_id}^{*},\ \text{book\_id}^{*},\ \text{date\_out},\ \text{date\_back})$

这正是本课程的图书馆数据库（它还给学生加上了 `year`，给图书加上了 `genre`、`published` 和 `pages`）。由本章其余内容还可以再走两步：$\text{form} \to \text{year}$（上一道习题），以及如果图书可以有几位作者，就采用[[databases-and-sql/database-design#ex-authors]]中的 `authors` 和 `book_authors` 表。
:::
:::
