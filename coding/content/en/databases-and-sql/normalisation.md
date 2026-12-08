The school office keeps GCSE entries in a spreadsheet that grew out of the paper option forms. Each row is one pupil, and the last column lists their subjects, with each subject's teacher and the pupil's predicted grade:

| student_id | name | form | tutor | subjects |
|---|---|---|---|---|
| 1 | Amira Khan | 10A | Mr Hale | CS (Computer Science, Ms Rahman, 7); HI (History, Mr Owusu, 6) |
| 2 | Ben Okafor | 11B | Ms Ito | CS (Computer Science, Ms Rahman, 5); GE (Geography, Ms Adler, 6) |
| 3 | Chloe Martin | 10B | Mrs Kent | HI (History, Mr Owusu, 8); GE (Geography, Ms Adler, 7); CS (Computer Science, Ms Rahman, 6) |
| 4 | Finn Walsh | 10A | Mr Hale | GE (Geography, Ms Adler, 5) |

It is easy to read and almost impossible to query. "How many pupils take Geography?" means hunting through text. If Ms Rahman hands Computer Science to a new teacher, three cells must be edited by hand. And a new subject cannot be recorded until someone chooses it.

In [[databases-and-sql/database-design]] we designed tables *top-down*, from a description of the entities. **Normalisation** works *bottom-up*: it starts from the data as it is — a form, a spreadsheet, a report — and splits it, step by step, until every fact is stored in exactly one place. Each step has a precise test, called a **normal form**, and removes one kind of redundancy. This chapter takes the entries spreadsheet through **first**, **second** and **third normal form** (1NF, 2NF and 3NF), which is the standard target for a well-designed database and what GCSE, A level and 高中信息技术 courses expect. The key idea throughout is the **functional dependency**: which values determine which others.

## Anomalies again {#sec-anomalies}

[[databases-and-sql/why-databases#sec-anomalies|The first chapter]] named three things that go wrong when one table stores facts about several kinds of thing. They are the reason normalisation exists, so here they are in their general form.

::: definition Update, insertion and deletion anomalies {#def-anomalies}
A table has
- an **update anomaly** if changing one fact requires changing several rows, so that changing only some of them leaves the data inconsistent;
- an **insertion anomaly** if a fact cannot be recorded without also recording an unrelated fact (or inventing a placeholder);
- a **deletion anomaly** if deleting one fact also deletes an unrelated fact that was stored only in the same row.
:::

The entries table has all three. Ms Rahman's name is stored once per Computer Science entry (update anomaly). A new subject, say Music with Mr Dube, cannot be added until some pupil takes it (insertion anomaly). If Finn drops Geography, his row loses its only subject, and if the row is deleted the school forgets that he is in 10A with Mr Hale as tutor (deletion anomaly). Each normal form removes a cause of these anomalies.

## First normal form {#sec-1nf}

::: definition First normal form {#def-1nf}
A table is in **first normal form (1NF)** if every field holds a single atomic value (no lists or repeating groups, including numbered columns such as `subject1`, `subject2`), every row has the same columns, and the table has a primary key, so that no two rows are identical.
:::

The `subjects` column holds a list, so the entries table is not even in 1NF; it is *unnormalised* (UNF). To fix it, give each item of the list its own row, repeating the pupil's details, and split each item into separate fields:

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

`student_id` is no longer unique (Chloe has three rows), and neither is `subject`, but each pupil takes each subject once, so the composite key `(student_id, subject)` identifies every row. In table notation:

$$
\text{entries}(\underline{\text{student\_id},\ \text{subject}},\ \text{name},\ \text{form},\ \text{tutor},\ \text{subject\_name},\ \text{teacher},\ \text{grade})
$$

This table can be queried — `SELECT COUNT(*) FROM entries WHERE subject = 'GE'` gives $3$ — but it is *more* repetitive than before: Amira's name, form and tutor are now stored twice, Chloe's three times. 1NF makes the data usable; 2NF and 3NF remove the repetition.

## Functional dependencies {#sec-fd}

To decide how to split the table, we need to say precisely which facts determine which.

::: definition Functional dependency {#def-fd}
In a table, a set of columns $X$ **functionally determines** a set of columns $Y$, written $X \to Y$, if any two rows that agree on the values of $X$ must also agree on the values of $Y$. We say $Y$ is **functionally dependent** on $X$. $X$ is called the **determinant**.
:::

The word *must* matters: a functional dependency is a rule about every possible state of the table, which comes from the meaning of the data — the school's rules — not from the rows that happen to be there today. In the entries table, the school tells us:

- $\text{student\_id} \to \text{name},\ \text{form}$ — a pupil has one name and is in one form;
- $\text{form} \to \text{tutor}$ — each form has one tutor;
- $\text{subject} \to \text{subject\_name},\ \text{teacher}$ — each subject has one name and (in this small school) one teacher;
- $\text{student\_id},\ \text{subject} \to \text{grade}$ — a pupil has one predicted grade in each subject.

A primary key, in this language, is a minimal set of columns that functionally determines every other column. The dependencies can be drawn as arrows. Following the arrows from a column shows everything it determines, directly or through other columns:

::: widget graph
nodes: StudentID; Name; Form; Tutor; Subject; SubjectName; Teacher; Grade; StudentID+Subject
edges: StudentID>Name; StudentID>Form; Form>Tutor; Subject>SubjectName; Subject>Teacher; StudentID+Subject>Grade; StudentID+Subject>StudentID; StudentID+Subject>Subject
algorithm: bfs
start: StudentID
caption: The functional dependencies of the 1NF entries table; an arrow $X \to Y$ means "$X$ determines $Y$". Run the search from `StudentID`: it reaches `Name` and `Form` directly and `Tutor` through `Form` — everything a student id determines. Then start from `StudentID+Subject` (the key): it reaches every column. Grade is the only column that needs the *whole* key; that observation is the whole of second normal form.
:::

We can test a proposed dependency against data with a short program. It cannot *prove* a dependency — only the meaning of the data can — but one counterexample is enough to *disprove* one.

::: example Testing dependencies with Python {#ex-fd-python}
Write a function `holds(rows, lhs, rhs)` that checks whether the dependency $\text{lhs} \to \text{rhs}$ holds in a list of rows, and test the school's dependencies on the 1NF entries table.
::: solution
The function remembers, for each value of the left-hand columns, the right-hand values it first saw with it. If the same left-hand value ever appears with different right-hand values, the dependency fails.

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
    """Does lhs -> rhs hold in these rows? (lhs, rhs are lists of column names)"""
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

Output:

```text
['student_id'] -> ['name', 'form'] True
['form'] -> ['tutor'] True
['subject'] -> ['teacher'] True
['student_id'] -> ['grade'] False
['student_id', 'subject'] -> ['grade'] True
['grade'] -> ['subject'] False
```

`seen.setdefault(left, right)` stores `right` the first time `left` appears and returns the stored value every time, so the comparison checks each later row against the first. The school's four dependencies hold. `student_id` alone does not determine `grade` — Amira has a 7 and a 6 — which is why the key needs both columns. The program runs in $O(n)$ time for $n$ rows, using a dictionary just as `GROUP BY` does.
:::
:::

::: warning A dependency in the data is not a rule
Run `holds(rows, ["name"], ["student_id"])` and it returns `True`: in these eight rows, each name goes with one id. But two pupils called Sam Jones may join next year, so $\text{name} \to \text{student\_id}$ is *not* a rule, and a design built on it would break. Likewise `holds(rows, ["teacher"], ["subject"])` is `True` today only because each teacher happens to teach one subject. Dependencies come from asking the people who know the rules ("can a form have two tutors?", "can a subject have two teachers?"); data can only show that a proposed dependency is false.
:::

## Second normal form {#sec-2nf}

Look at the arrows again. `name` and `form` depend on `student_id` alone, and `subject_name` and `teacher` depend on `subject` alone. Each depends on only *part* of the composite key. That is why they repeat: Amira's name is repeated once for each of her subjects, because the table's rows are about *(pupil, subject)* pairs while her name is about her alone.

::: definition Partial dependency and second normal form {#def-2nf}
A **partial dependency** is a dependency of a non-key column on only part of a composite primary key. A table is in **second normal form (2NF)** if it is in 1NF and has no partial dependencies: every non-key column depends on the *whole* primary key.
:::

To reach 2NF, move each group of partially dependent columns into a new table whose key is the part of the key they depend on, and keep that part in the original table as a foreign key:

$$
\begin{aligned}
&\text{students}(\underline{\text{student\_id}},\ \text{name},\ \text{form},\ \text{tutor}) \\
&\text{subjects}(\underline{\text{subject}},\ \text{subject\_name},\ \text{teacher}) \\
&\text{entries}(\underline{\text{student\_id}^{*},\ \text{subject}^{*}},\ \text{grade})
\end{aligned}
$$

`tutor` went with `form` into `students`, because it depends on `student_id` (through `form`). `grade`, the only column that needs the whole key, stays in `entries`. Now each pupil's name is stored once, each subject's teacher is stored once, and a new subject can be added to `subjects` before anyone takes it.

::: theorem Single-column keys give 2NF for free {#thm-2nf-single}
A table in 1NF whose primary key is a single column is automatically in 2NF.
:::

::: proof
A partial dependency is a dependency on a *proper part* of the primary key — some, but not all, of its columns. A key of one column has no proper part except the empty set, and a column that depended on the empty set would have the same value in every row, which we can ignore (it is a constant, not data). So there is no partial dependency, and the table is in 2NF.
:::

So 2NF only needs checking for tables with composite keys — which is one reason surrogate keys are popular. But a surrogate key does not make a table well designed; it only moves the problem into third normal form, as the next section shows.

## Third normal form {#sec-3nf}

The new `students` table is in 2NF, but it still repeats a fact: Mr Hale is stored as tutor for both Amira and Finn, because they are both in 10A. If 10A gets a new tutor, two rows must change, and if Amira and Finn both leave, the school forgets who tutors 10A. The trouble is the chain $\text{student\_id} \to \text{form} \to \text{tutor}$: `tutor` depends on the key only *through* another non-key column.

::: definition Transitive dependency and third normal form {#def-3nf}
A **transitive dependency** is a dependency of a non-key column on another non-key column (and so on the key only indirectly, as in $\text{key} \to A \to B$). A table is in **third normal form (3NF)** if it is in 2NF and has no transitive dependencies: every non-key column depends on the key, the whole key, and nothing but the key.
:::

To reach 3NF, move the transitively dependent columns into a new table whose key is their determinant, and keep the determinant as a foreign key:

$$
\begin{aligned}
&\text{forms}(\underline{\text{form}},\ \text{tutor}) \\
&\text{students}(\underline{\text{student\_id}},\ \text{name},\ \text{form}^{*}) \\
&\text{subjects}(\underline{\text{subject}},\ \text{subject\_name},\ \text{teacher}) \\
&\text{entries}(\underline{\text{student\_id}^{*},\ \text{subject}^{*}},\ \text{grade})
\end{aligned}
$$

Check each table: in `forms`, `tutor` depends on `form`, the key. In `students`, `name` and `form` depend on `student_id`, and neither determines the other. In `subjects`, both columns depend on `subject` (we assume a subject name does not determine the teacher on its own). In `entries`, `grade` depends on the whole key. Every table is in 3NF, and every fact is stored once.

::: algorithm Normalising to third normal form {#alg-normalise}
```text
1. 1NF: remove lists and repeating groups by giving each item its own
   row; split non-atomic fields; choose a primary key (often composite).
2. List the functional dependencies, from the meaning of the data.
3. 2NF: for each part of a composite key that determines some non-key
   columns, move those columns to a new table keyed by that part;
   keep the part in the original table as a foreign key.
4. 3NF: for each non-key column (or columns) that determines other
   non-key columns, move the dependent columns to a new table keyed
   by the determinant; keep the determinant as a foreign key.
5. Check: every table has a key; every non-key column depends on the
   key, the whole key and nothing but the key.
```
:::

::: example Normalising a club register {#ex-register}
Before the clubs database of [[databases-and-sql/database-design#ex-clubs-design]] existed, each club kept a register in a shared spreadsheet, one row per member:

$$
\text{register}(\underline{\text{club\_id},\ \text{student\_id}},\ \text{club\_name},\ \text{teacher\_id},\ \text{teacher\_name},\ \text{student\_name},\ \text{joined})
$$

Each club has one name and one teacher; a teacher has one name; a student has one name; the joining date belongs to a student's membership of a club. Normalise the register to 3NF with [[#alg-normalise]].
::: solution
1. *1NF.* Every field is atomic and `(club_id, student_id)` is a key, so the register is in 1NF.
2. *Dependencies.* $\text{club\_id} \to \text{club\_name},\ \text{teacher\_id}$; $\text{teacher\_id} \to \text{teacher\_name}$; $\text{student\_id} \to \text{student\_name}$; $\text{club\_id},\ \text{student\_id} \to \text{joined}$.
3. *2NF.* `club_name`, `teacher_id` and (through `teacher_id`) `teacher_name` depend only on `club_id`; `student_name` depends only on `student_id`. Moving them out gives

$$
\begin{aligned}
&\text{clubs}(\underline{\text{club\_id}},\ \text{club\_name},\ \text{teacher\_id},\ \text{teacher\_name}) \\
&\text{students}(\underline{\text{student\_id}},\ \text{student\_name}) \\
&\text{register}(\underline{\text{club\_id}^{*},\ \text{student\_id}^{*}},\ \text{joined})
\end{aligned}
$$

4. *3NF.* In `clubs`, $\text{club\_id} \to \text{teacher\_id} \to \text{teacher\_name}$ is transitive. Move the teacher's name out:

$$
\begin{aligned}
&\text{teachers}(\underline{\text{teacher\_id}},\ \text{teacher\_name}) \\
&\text{clubs}(\underline{\text{club\_id}},\ \text{club\_name},\ \text{teacher\_id}^{*})
\end{aligned}
$$

5. *Check.* Four tables — `teachers`, `clubs`, `students` and `register` — each with every non-key column depending on the key, the whole key and nothing but the key.

Apart from the room, which the register did not record, this is exactly the design reached top-down from Ms Rahman's description, with `register` playing the part of the `memberships` link table. Bottom-up normalisation and top-down ER design should agree, and checking one against the other is a good way to catch mistakes in either.
:::
:::

::: example Nothing has been lost {#ex-lossless}
Create the four 3NF tables in SQLite with the school's data, and show that a join reconstructs the original 1NF table exactly.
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

The same eight rows as the 1NF table (sorted slightly differently). Every split was along a functional dependency, and each new table's key is kept as a foreign key in the table it came from, so joining on those keys rebuilds each row exactly — no rows lost and, by [[databases-and-sql/joins#thm-join-rows]], none duplicated. A split with this property is called **lossless**. The stored data shrank from $8 \times 8 = 64$ cells to $6 + 12 + 9 + 24 = 51$, but the real gain is that each fact now has one home.
:::
:::

::: example Counting the work of a change {#ex-change-cost}
Ms Rahman hands Computer Science to Mr Dube. How many cells must change in the 1NF table, and in the 3NF design? And what happens in each when the school adds Music, taught by Ms Ito, before anyone has chosen it?
::: solution
In the 1NF table, `teacher` is `Ms Rahman` in every Computer Science row — Amira's, Ben's and Chloe's — so $3$ cells change; in a real school with 150 Computer Science pupils, 150. In 3NF, one cell changes: the `teacher` of `CS` in `subjects`:

```sql
UPDATE subjects SET teacher = 'Mr Dube' WHERE subject = 'CS';
```

Adding Music: in the 1NF table it is impossible without inventing a pupil, because `student_id` is part of the key and cannot be empty. In 3NF it is one row, `INSERT INTO subjects VALUES ('MU', 'Music', 'Ms Ito');`, and `entries` is untouched until someone chooses it.
:::
:::

::: quiz
The table $\text{books}(\underline{\text{book\_id}},\ \text{title},\ \text{publisher},\ \text{publisher\_city})$ has a single-column key. Each publisher is based in one city. Which normal form is it in?
- [ ] Not in 1NF
- [ ] 1NF but not 2NF
- [x] 2NF but not 3NF
- [ ] 3NF
::: solution
With a single-column key it is automatically in 2NF ([[#thm-2nf-single]]). But $\text{book\_id} \to \text{publisher} \to \text{publisher\_city}$ is a transitive dependency, so it is not in 3NF: every book from the same publisher repeats the city. Move the city to $\text{publishers}(\underline{\text{publisher}},\ \text{city})$.
:::
:::

::: quiz
A table $\text{results}(\underline{\text{student\_id},\ \text{exam\_id}},\ \text{mark},\ \text{exam\_date})$ records marks. Each exam is held on one date. What is wrong?
- [x] `exam_date` depends only on `exam_id`, part of the key: a partial dependency, so the table is not in 2NF
- [ ] `mark` depends on `exam_date`: a transitive dependency
- [ ] The key should be `student_id` alone
- [ ] Nothing; it is in 3NF
::: solution
$\text{exam\_id} \to \text{exam\_date}$, and `exam_id` is only part of the composite key, so the exam's date is repeated for every student who sat it. Move it to $\text{exams}(\underline{\text{exam\_id}},\ \text{exam\_date})$.
:::
:::

## When to stop {#sec-stop}

Third normal form is where most designs stop, and where school and most university courses stop too. There are further normal forms. **Boyce–Codd normal form** (BCNF) tightens 3NF slightly: *every* determinant must be a candidate key, which matters only in unusual tables with overlapping composite candidate keys. Fourth and fifth normal forms deal with rarer kinds of redundancy involving several independent many-to-many relationships. A careful ER design ([[databases-and-sql/database-design]]) usually produces tables that are already in 3NF, and normalisation is then a check rather than a method.

Normalising further than the facts require is also a mistake. Splitting `first_name` into a separate table "because several pupils are called Sam" removes no redundancy — two Sams sharing a name are not one fact stored twice — and only makes every query longer. Normalise along real dependencies, not along repeated *values*.

Finally, designers sometimes **denormalise** on purpose: they store a copied or calculated value, such as the number of members of each club, so that a page that shows it millions of times a day does not have to count rows every time. That is a deliberate trade of simpler, faster reading for harder, riskier updates, and it is made only for a measured performance problem, with the copy kept correct by the program or by the database itself. Large reporting databases (data warehouses) are often denormalised for the same reason, because they are loaded in bulk and then only read.

::: history Normal forms
In his 1970 paper Codd already required relations to have only simple, atomic values — what is now called first normal form. In "Further Normalization of the Data Base Relational Model", presented in 1971 and published in 1972, he defined second and third normal form and the functional dependencies they are based on. In 1974 he and Raymond Boyce (one of the designers of SQL) defined the stronger form now called Boyce–Codd normal form, and Ronald Fagin defined fourth normal form in 1977. The memorable summary that every non-key attribute must depend on "the key, the whole key, and nothing but the key" was popularised by William Kent's 1983 article "A Simple Guide to Five Normal Forms in Relational Database Theory".
:::

## Where this leads {#sec-next}

A normalised design stores each fact once, so the database itself can keep it right: [[databases-and-sql/integrity-and-privacy]] brings together the constraints, foreign keys and transactions that protect a normalised database, and looks at who may see each table. Normalisation is also the reason joins are everywhere ([[databases-and-sql/joins]]): the more carefully data is split, the more often a query must put it back together. Functional dependencies are functions in the mathematical sense ([School Maths Atlas: functions and graphs](/a/school/lesson.php?c=functions-and-graphs&l=functions)) — each value of the determinant maps to exactly one value of the dependent columns.

::: summary
- Update, insertion and deletion anomalies come from storing facts about different things in one table; normalisation removes them by splitting tables.
- 1NF: atomic values, no repeating groups, a primary key — give each list item its own row.
- A functional dependency $X \to Y$ means rows that agree on $X$ must agree on $Y$; dependencies come from the meaning of the data, and data can only disprove them.
- 2NF: 1NF and no partial dependencies — every non-key column depends on the whole key. A table with a single-column key is automatically in 2NF.
- 3NF: 2NF and no transitive dependencies — no non-key column depends on another non-key column.
- Each split moves dependent columns to a new table keyed by their determinant, which stays behind as a foreign key; joining on it rebuilds the original rows (a lossless split).
- Stop at 3NF in most designs; normalise along real dependencies, not repeated values; denormalise only deliberately, for measured performance.
:::

## Exercises

::: exercise First normal form? {level=1}
Which of these tables are in 1NF? Explain each answer.

1. $\text{pets}(\underline{\text{owner\_id}},\ \text{owner\_name},\ \text{pet\_names})$ with `pet_names` such as `'Biscuit, Luna'`.
2. $\text{pets}(\underline{\text{owner\_id}},\ \text{owner\_name},\ \text{pet1},\ \text{pet2},\ \text{pet3})$.
3. $\text{pets}(\underline{\text{pet\_id}},\ \text{pet\_name},\ \text{owner\_id})$.
::: solution
1. Not in 1NF: `pet_names` holds a list.
2. Not in 1NF: `pet1`, `pet2`, `pet3` are a repeating group — a list spread over numbered columns, limited to three pets.
3. In 1NF: every field is atomic and `pet_id` is a key. An owner with two pets has two rows, and owner details belong in a separate `owners` table.
:::
:::

::: exercise Spot the partial dependency {level=1}
In $\text{lessons}(\underline{\text{pupil\_id},\ \text{instrument}},\ \text{pupil\_name},\ \text{teacher},\ \text{lesson\_length})$, each pupil has one teacher and one lesson length for each instrument they learn. Which column causes a partial dependency, and what is the 2NF design?
::: solution
`pupil_name` depends on `pupil_id` alone. `teacher` and `lesson_length` depend on the whole key (Grace's violin teacher differs from her piano teacher). 2NF: $\text{pupils}(\underline{\text{pupil\_id}},\ \text{pupil\_name})$ and $\text{lessons}(\underline{\text{pupil\_id}^{*},\ \text{instrument}},\ \text{teacher},\ \text{lesson\_length})$.
:::
:::

::: exercise How many cells? {level=1 check="3"}
In the 1NF entries table, Mr Hale changes his name to Mr Hale-Morgan. How many cells must change? (Enter the number of cells.)
::: solution
`tutor` is `Mr Hale` in Amira's two rows and Finn's one row: $3$ cells. In 3NF it is $1$ cell, in `forms`.
:::
:::

::: exercise Normalise an order form {level=2}
A shop records orders in one table:

$$
\text{orders}(\underline{\text{order\_id},\ \text{product\_id}},\ \text{order\_date},\ \text{customer\_id},\ \text{customer\_name},\ \text{customer\_town},\ \text{product\_name},\ \text{price},\ \text{quantity})
$$

Each order is placed by one customer on one date; each product has one name and one current price; the quantity is per product per order. Normalise to 3NF, showing the 2NF stage.
::: solution
Dependencies: $\text{order\_id} \to \text{order\_date},\ \text{customer\_id}$; $\text{customer\_id} \to \text{customer\_name},\ \text{customer\_town}$; $\text{product\_id} \to \text{product\_name},\ \text{price}$; $\text{order\_id},\ \text{product\_id} \to \text{quantity}$.

2NF (remove partial dependencies):

- $\text{orders}(\underline{\text{order\_id}},\ \text{order\_date},\ \text{customer\_id},\ \text{customer\_name},\ \text{customer\_town})$
- $\text{products}(\underline{\text{product\_id}},\ \text{product\_name},\ \text{price})$
- $\text{order\_lines}(\underline{\text{order\_id}^{*},\ \text{product\_id}^{*}},\ \text{quantity})$

3NF (remove the transitive dependency $\text{order\_id} \to \text{customer\_id} \to \text{customer\_name}, \text{customer\_town}$):

- $\text{customers}(\underline{\text{customer\_id}},\ \text{customer\_name},\ \text{customer\_town})$
- $\text{orders}(\underline{\text{order\_id}},\ \text{order\_date},\ \text{customer\_id}^{*})$
- $\text{products}$ and $\text{order\_lines}$ as above.

A real shop would also store the price *paid* in `order_lines`, because the current price in `products` changes and old orders must keep the price charged at the time. That is not a redundancy: the price paid on an order and today's price are different facts.
:::
:::

::: exercise Predict the program {level=2}
Using the function `holds` and the rows of [[#ex-fd-python]], predict the output of

```python
print(holds(rows, ["tutor"], ["form"]), holds(rows, ["form"], ["name"]),
      holds(rows, ["subject_name"], ["subject"]))
```
::: solution
```text
True False True
```

Each tutor appears with one form (Mr Hale with 10A, Ms Ito with 11B, Mrs Kent with 10B), so the first is `True`. Form 10A appears with Amira and with Finn, so the second is `False`. Each subject name appears with one code, so the third is `True`. Whether the first and third are *rules* is a question for the school: "can a tutor have two forms?"
:::
:::

::: exercise Checking a dependency in SQL {level=2}
Write an SQL query on the library's `books` table that returns every author who appears with more than one genre — in other words, a query that returns no rows exactly when $\text{author} \to \text{genre}$ holds in the data. Run it. Should the library treat $\text{author} \to \text{genre}$ as a rule?
::: solution
```sql
SELECT author, COUNT(DISTINCT genre)
FROM books
GROUP BY author
HAVING COUNT(DISTINCT genre) > 1;
```

`COUNT(DISTINCT genre)` counts the different genres in each author's group. On the library data the query returns no rows: J. Moreau's two books are both mysteries and M. Lindqvist's are both history. But this is a coincidence of today's data, not a rule — an author can perfectly well write a mystery and a science fiction novel — so the design must not rely on it, and genre rightly stays a column of `books`. Compare the same query with the roles reversed, `GROUP BY genre HAVING COUNT(DISTINCT author) > 1`: it returns `Science`, which disproves $\text{genre} \to \text{author}$.
:::
:::

::: exercise Is the library in 3NF? {level=3}
The library's `students` table is $\text{students}(\underline{\text{student\_id}},\ \text{first\_name},\ \text{last\_name},\ \text{year},\ \text{form})$, and in this school a form's name begins with its year (10A is in Year 10). Is the table in 3NF? If not, normalise it, and discuss whether you would.
::: solution
The key is a single column, so the table is in 2NF. But $\text{form} \to \text{year}$: every pupil in 10A is in Year 10. So $\text{student\_id} \to \text{form} \to \text{year}$ is a transitive dependency and the table is not in 3NF. A pupil could be recorded in form 10A and Year 11 — an inconsistency the design permits. The 3NF design is

- $\text{forms}(\underline{\text{form}},\ \text{year})$
- $\text{students}(\underline{\text{student\_id}},\ \text{first\_name},\ \text{last\_name},\ \text{form}^{*})$

and "pupils in Year 10" becomes a join (or `WHERE form LIKE '10%'`, which relies on the naming convention). Whether to make the change is a judgement. If forms are renamed every year and the year is needed in many queries, keeping `year` in `students` is a reasonable, deliberate denormalisation — but then a `CHECK` such as `CHECK (form LIKE year || '%')` should guard against inconsistency. A `forms` table also gives a natural home for the tutor, which the library does not yet record.
:::
:::

::: exercise The library's first spreadsheet {level=3}
Normalise the library spreadsheet at the start of [[databases-and-sql/why-databases]] — columns `loan`, `student`, `form`, `title`, `author`, `out`, `back` — to 3NF. State the dependencies you assume, and compare your result with the library database used in this course.
::: solution
First, 1NF: `student` is not atomic if we want to sort by surname, so split it into first and last names; each row is one loan, with key `loan`. Because books are identified only by title, introduce surrogate keys for students and books (titles and names are not guaranteed unique).

Dependencies: $\text{loan} \to \text{student\_id},\ \text{book\_id},\ \text{out},\ \text{back}$; $\text{student\_id} \to \text{first\_name},\ \text{last\_name},\ \text{form}$; $\text{book\_id} \to \text{title},\ \text{author}$.

The key `loan` is a single column, so 1NF already gives 2NF. The 3NF step removes the transitive dependencies through `student_id` and `book_id`:

- $\text{students}(\underline{\text{student\_id}},\ \text{first\_name},\ \text{last\_name},\ \text{form})$
- $\text{books}(\underline{\text{book\_id}},\ \text{title},\ \text{author})$
- $\text{loans}(\underline{\text{loan\_id}},\ \text{student\_id}^{*},\ \text{book\_id}^{*},\ \text{date\_out},\ \text{date\_back})$

This is exactly the library database of the course (which adds `year` to students and `genre`, `published` and `pages` to books). Two further steps would follow from the rest of this chapter: $\text{form} \to \text{year}$ (the previous exercise), and, if books can have several authors, the `authors` and `book_authors` tables of [[databases-and-sql/database-design#ex-authors]].
:::
:::
