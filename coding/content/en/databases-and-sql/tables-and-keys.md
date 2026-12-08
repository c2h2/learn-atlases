There are two pupils called Sam Jones in Year 10. Both borrow books from the library, both get detentions, both sit the same maths exam. If the school's records said only "Sam Jones", nobody could tell whose detention it was, or whose exam mark. People deal with this by adding details — "Sam Jones in 10A", "the Sam Jones who plays the trumpet" — but a database cannot guess. It needs a rule that picks out exactly one record, every time, for ever.

That rule is a **key**. In [[databases-and-sql/why-databases]] we split the library spreadsheet into three tables — `students`, `books` and `loans` — and linked them with identifiers such as `student_id = 1`. This chapter makes that idea precise. We name the parts of a table, choose a data type for each field, and then study the three kinds of key that hold a relational database together: **primary keys**, which identify each record; **foreign keys**, which link a record to a record in another table; and **composite keys**, made of more than one field. We will also see the database refuse data that breaks these rules, using SQLite from Python.

## Tables, records and fields {#sec-tables}

A database describes things in the world that we want to keep data about: students, books, loans, products, patients, matches.

::: definition Entity and attribute {#def-entity}
An **entity** is a kind of thing about which data is stored, such as *student* or *book*; each individual student or book is an *instance* of the entity. An **attribute** is a property that every instance has, such as a student's first name or a book's number of pages.
:::

In a relational database each entity becomes a table.

::: definition Table, record and field {#def-table}
A **table** stores the data about one entity. Each **record** (row) holds the data about one instance, and each **field** (column) holds one attribute. Every record in a table has the same fields, each field holds a single value of one data type, and no two records are identical.
:::

Different books and syllabuses use three sets of words for the same things, and it helps to know all of them:

| everyday and GCSE | SQL | relational theory |
|---|---|---|
| table, file | table | relation |
| record | row | tuple |
| field | column | attribute |

The word "relational" comes from the last column: in mathematics a *relation* is a set of tuples, and Codd's insight was that a table of data is exactly that. Because a relation is a *set*, the order of its rows does not matter and two identical rows would be the same row. That is why the definition above says no two records are identical, and why a query never relies on rows being stored in any particular order unless it asks for one.

A table's structure is written as its name followed by its fields in brackets, with the primary key (defined below) underlined:

$$
\text{students}(\underline{\text{student\_id}},\ \text{first\_name},\ \text{last\_name},\ \text{year},\ \text{form})
$$

Here is the `students` table of the library database again:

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

It has $8$ records and $5$ fields. Each record is one pupil; each field is one fact about every pupil.

::: definition Atomic value {#def-atomic}
A field value is **atomic** if it is a single value that the database never needs to split up. A field holding `"Amira Khan"` is not atomic if we ever want to sort by surname or address a letter to "Ms Khan"; storing `first_name` and `last_name` separately makes each value atomic. A field must also never hold a *list* of values, such as `"103, 107, 105"` for the books a pupil has borrowed.
:::

What counts as atomic depends on how the data is used: a date is usually one value, but a postcode might be split into its two halves for a delivery firm that sorts by area. The rule of thumb is to split a value whenever a query will need its parts. [[databases-and-sql/normalisation]] turns "no lists in a field" into the first normal form.

## Data types {#sec-types}

Each field has a **data type** that says what kind of value it holds. Choosing the type is part of designing a table: it decides which values are allowed, how they are compared and sorted, and how much space they take. Standard SQL types you will see in exam questions and in other database systems include:

| type | holds | example |
|---|---|---|
| `INTEGER` (`INT`) | whole numbers | `320` |
| `REAL`, `FLOAT`, `DECIMAL(p, s)` | numbers with a fractional part; `DECIMAL(6, 2)` stores exactly 2 decimal places, as money needs | `12.99` |
| `CHAR(n)` | text of exactly $n$ characters | `'10A'` as `CHAR(3)` |
| `VARCHAR(n)`, `TEXT` | text of up to $n$ characters, or any length | `'The Silent Orbit'` |
| `BOOLEAN` | true or false | `TRUE` |
| `DATE`, `TIME`, `DATETIME` | dates and times | `'2026-09-02'` |

A field that will never be used in arithmetic should usually be text, even if it contains only digits.

::: example Choosing data types {#ex-types}
Choose a data type for each field of a table about pupils' bus passes: pass number (always 6 digits, may start with 0), surname, date of birth, phone number, number of journeys this term, whether the pass is valid, and the amount of credit in pounds.
::: solution
| field | type | reason |
|---|---|---|
| pass number | `CHAR(6)` | an identifier, not a quantity; as a number, `012345` would lose its leading zero and become `12345` |
| surname | `VARCHAR(40)` | text; 40 characters is a generous limit |
| date of birth | `DATE` | a date type compares and sorts correctly and allows date arithmetic such as working out an age |
| phone number | `VARCHAR(20)` | contains spaces or a `+`, starts with `0`, and nobody adds phone numbers together |
| journeys | `INTEGER` | a whole-number count used in arithmetic |
| valid | `BOOLEAN` | only two possible values |
| credit | `DECIMAL(6, 2)` | money: exactly two decimal places, without the rounding errors of floating point ([[data-representation]] explains why $0.1 + 0.2$ is not exactly $0.3$ in floating point) |

The question to ask for each field is "what will we *do* with this value?" — calculate, compare, sort, or only display it.
:::
:::

Dates deserve a note. SQLite has no separate date type; the usual practice, which this course follows, is to store a date as text in the international format `YYYY-MM-DD`. That format has a useful property: sorting the text alphabetically puts the dates in time order, because the most significant part comes first. `'2026-09-28' < '2026-10-01'` is true as text and as dates; `'28/09/2026' < '01/10/2026'` is false as text although the first date is earlier.

::: warning SQLite is relaxed about types
Most database systems refuse a value of the wrong type. SQLite, by default, uses *type affinity*: the declared type is a preference, not a rule. It converts values when it safely can and otherwise stores them as they are.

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

Output:

```text
(42, 'integer', '07700 900123', 'text')
(42, 'integer', '7700900123', 'text')
('forty-two', 'text', '07700900123', 'text')
```

The text `'42'` was converted to a number — helpful. But the phone number written without quotes was a number *before* it reached the table, so its leading zero was already gone, and `'forty-two'` was stored in an `INTEGER` column as text without complaint. Declare a table `STRICT` (add the word after the closing bracket of `CREATE TABLE`, available since SQLite 3.37) to make SQLite refuse wrong types; then the third insert fails with `cannot store TEXT value in INTEGER column t.n`. Whatever the system, quote values that are text, and test what your database actually stores.
:::

## Primary keys {#sec-primary}

::: definition Primary key {#def-primary-key}
A **primary key** is a field, or a set of fields, whose value identifies exactly one record in a table. It must be **unique** (no two records share a value), **never empty** (every record has a value), and should be **stable** (it does not change during the life of the record). Each table has exactly one primary key.
:::

Several fields might each be capable of identifying records. Each such field (or minimal set of fields) is a **candidate key**; the designer picks one of them as the primary key. In the `books` table, `book_id` is a candidate key, and so might be the ISBN printed on the back of each book — but a library often owns two copies of one book, which share an ISBN, so ISBN would fail as soon as the second copy arrived.

Keys come in two kinds:

- A **natural key** is a real-world value that already identifies things: an ISBN, a car's registration number, a country code such as `GB`.
- A **surrogate key** is an identifier invented by the database, usually a number that counts up: `student_id = 1, 2, 3, …`. It has no meaning outside the database.

Natural keys are attractive because they mean something, but the real world is untidy: people change their names and email addresses, registration numbers are transferred, and "unique" codes turn out to have duplicates. Surrogate keys never need to change, which is why most tables in practice — and every table in our library — use one.

::: theorem What makes a good primary key {#thm-good-key}
Choose as primary key a field that is guaranteed unique and non-empty *for every record the table could ever hold*, not just the records in it today, and whose value will never need to change. If no natural field is guaranteed to have these properties, add a surrogate key.
:::

::: proof
A primary key is copied into other tables as a foreign key (next section), so if it changed, every copy would have to change with it — exactly the update anomaly of [[databases-and-sql/why-databases#sec-anomalies|the first chapter]]. If it were not guaranteed unique, a future record could make it impossible to identify a record; if it could be empty, some record would have no identifier at all. Looking at today's data can show that a field is *not* a key (one repeated value is enough), but it can never prove that a field *is* one: that needs knowledge of what the field means. A surrogate key is unique, non-empty and unchanging by construction, because the DBMS generates it and nothing in the real world can alter it.
:::

::: example Which fields could be keys? {#ex-candidate}
Here is part of a table of pupils.

| id | first | last | form | email |
|---|---|---|---|---|
| 1 | Sam | Jones | 10A | sj1@school.example |
| 2 | Sam | Reed | 10B | sr@school.example |
| 3 | Ali | Jones | 10A | |
| 4 | Sam | Jones | 11C | sj2@school.example |

Write a function that tests whether a given list of columns *could* be a key for these rows — no empty values and no repeats — and use it on several choices. Then decide which candidate to make the primary key.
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

Output:

```text
['id'] True
['last'] False
['first', 'last'] False
['first', 'last', 'form'] True
['email'] False
```

`last` and `(first, last)` fail because of the two Sam Joneses; `email` fails because Ali has none. `(first, last, form)` passes *on today's data*, but it is a poor key: two pupils with the same name could be put in the same form next year, and every pupil's form changes each September. Only `id` is guaranteed unique, never empty and stable, so it is the primary key. The program can rule keys out; only the meaning of the data can rule them in.
:::
:::

When you declare a primary key, the DBMS enforces it: it refuses a second record with the same key. It also builds an index on the key automatically, which makes looking a record up by its key fast.

## Foreign keys {#sec-foreign}

The `loans` table records who borrowed what. It does not repeat the student's name or the book's title; it holds their keys.

$$
\text{loans}(\underline{\text{loan\_id}},\ \text{student\_id}^{*},\ \text{book\_id}^{*},\ \text{date\_out},\ \text{date\_back})
$$

The asterisks mark **foreign keys**.

::: definition Foreign key {#def-foreign-key}
A **foreign key** is a field (or set of fields) in one table whose values are primary-key values of another table. It links each record to one record of the other table. The table holding the foreign key is called the *child* or *referencing* table; the table it refers to is the *parent* or *referenced* table.
:::

In loan 3, `student_id = 1` and `book_id = 107`. To find out what that means we *follow the keys*: in `students` the record with key 1 is Amira Khan, and in `books` the record with key 107 is *Midnight at Kestrel Bay*. Loan 3 says "Amira borrowed *Midnight at Kestrel Bay* on 14 September". A foreign key usually has the same name as the primary key it refers to, which makes the link easy to see, but the DBMS does not require this.

The figure below shows the `student_id` foreign key of the twelve loans as arrows: each loan points to exactly one student.

::: widget mapping
domain: L1; L2; L3; L4; L5; L6; L7; L8; L9; L10; L11; L12
codomain: Amira; Ben; Chloe; Dev; Ella; Finn; Grace; Hugo
map: L1>Amira; L2>Ben; L3>Amira; L4>Chloe; L5>Dev; L6>Ben; L7>Ella; L8>Finn; L9>Dev; L10>Amira; L11>Grace; L12>Dev
editable: false
caption: The foreign key `loans.student_id` drawn as arrows from loans (L1–L12) to students. Every loan has exactly one arrow — a loan is by one student. Several arrows can arrive at the same student (Amira and Dev have three loans each), so the read-out says the map is not one-to-one, and Hugo receives no arrow, so it is not onto. Those two facts together are what "one student can have many loans, or none" means.
:::

That pattern — each child record linked to one parent, each parent linked to any number of children — is called a **one-to-many relationship**, and it is by far the most common link in a database. [[databases-and-sql/database-design]] studies relationships in detail.

::: example Following foreign keys {#ex-follow}
Using the three tables of the library database ([[databases-and-sql/why-databases#sec-anomalies|shown in the first chapter]]), list the titles of the books Dev Patel has borrowed and say which of them he still has.
::: solution
1. In `students`, Dev Patel has `student_id = 4`.
2. In `loans`, the rows with `student_id = 4` are loans 5, 9 and 12, with `book_id` 102, 106 and 104.
3. In `books`, 102 is *Rivers of Salt*, 106 is *Numbers at Play* and 104 is *A Short Guide to Stars*.
4. Loans 5 and 9 have a `date_back`; loan 12 does not.

Dev has borrowed *Rivers of Salt*, *Numbers at Play* and *A Short Guide to Stars*, and still has *A Short Guide to Stars*. We matched values by hand across three tables; in [[databases-and-sql/joins]] one SQL query does the same.
:::
:::

A foreign key is only useful if it points at something. A loan with `student_id = 99`, when there is no student 99, is an *orphan*: nobody knows who borrowed the book.

::: definition Referential integrity {#def-referential-integrity}
A database has **referential integrity** when every non-empty foreign-key value matches the primary key of an existing record in the parent table. A DBMS that enforces it refuses to insert or change a child record so that it refers to a missing parent, and refuses (or handles in a declared way) the deletion of a parent that still has children.
:::

::: example The database says no {#ex-constraints}
Create small `students` and `loans` tables with a primary key, a `NOT NULL` rule and a foreign key, then try four inserts and report which are stored.
::: solution
SQLite checks foreign keys only after the command `PRAGMA foreign_keys = ON`, which a program must send each time it connects. (Most other systems always check them.)

```python
import sqlite3

con = sqlite3.connect(":memory:")
con.execute("PRAGMA foreign_keys = ON")      # SQLite checks foreign keys only when asked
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
        print("stored: ", sql)
    except sqlite3.IntegrityError as e:
        print("refused:", e)
```

Output:

```text
refused: UNIQUE constraint failed: students.student_id
refused: NOT NULL constraint failed: students.first_name
refused: FOREIGN KEY constraint failed
stored:  INSERT INTO loans VALUES (3, 2, 101)
```

Chloe is refused because key 2 is already Ben's; the record with no first name breaks `NOT NULL`; the loan for student 99 would be an orphan. Only the last insert, a loan for Ben (who exists), is stored. Each refusal raises `sqlite3.IntegrityError`, which a program can catch and report to the user. (`book_id` was not declared as a foreign key in this small example, so book 101 is not checked; the full library database declares both.)
:::
:::

::: quiz
In the library database, which change would break referential integrity if the DBMS allowed it?
- [ ] Adding a student 9 who has no loans
- [x] Deleting student 6, Finn Walsh, while loan 8 still has `student_id = 6`
- [ ] Deleting loan 8
- [ ] Adding book 109 that has never been borrowed
::: solution
Deleting Finn would leave loan 8 pointing at a student who no longer exists. A parent with no children (a new student or book) is fine, and deleting a child record (a loan) never leaves an orphan.
:::
:::

## Composite keys {#sec-composite}

Sometimes no single field identifies a record, but a combination does. Pupils join clubs; the table of memberships records which pupil is in which club and when they joined.

$$
\text{members}(\underline{\text{student\_id}^{*},\ \text{club\_id}^{*}},\ \text{joined})
$$

::: definition Composite key {#def-composite-key}
A **composite key** is a primary key made of two or more fields. No single one of its fields need be unique, but the combination of their values must be unique, and every field in it must be non-empty.
:::

A pupil can be in several clubs, so `student_id` repeats; a club has many members, so `club_id` repeats; but a given pupil joins a given club only once, so the pair is unique. Both fields are also foreign keys, linking to `students` and to a `clubs` table. Tables like this one, whose job is to link two others, are called **link tables**, and they are how a relational database records a many-to-many relationship ([[databases-and-sql/database-design]]).

::: example Testing a composite key {#ex-composite}
Predict which of these six memberships SQLite refuses, then check with a program.

| student_id | club_id | joined |
|---|---|---|
| 1 | CHESS | 2026-09-10 |
| 1 | CODE | 2026-09-11 |
| 2 | CHESS | 2026-09-10 |
| 1 | CHESS | 2026-10-01 |
| 3 | CODE | 2026-09-12 |
| 2 | CHESS | 2026-09-30 |
::: solution
The key is the pair `(student_id, club_id)`. Rows 1, 2, 3 and 5 have different pairs. Row 4 repeats `(1, CHESS)` from row 1 and row 6 repeats `(2, CHESS)` from row 3; their different dates do not help, because `joined` is not part of the key. Prediction: rows 4 and 6 are refused, four rows are stored.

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
        print("refused", r)
print("stored", stored)
```

Output:

```text
refused (1, 'CHESS', '2026-10-01')
refused (2, 'CHESS', '2026-09-30')
stored 4
```

A composite key is declared with a separate `PRIMARY KEY (…)` clause listing its fields, because it does not belong to any one field. If the club wanted to allow a pupil to leave and rejoin, the design would have to change — for example by adding `joined` to the key, or by giving each membership a surrogate `membership_id`.
:::
:::

Should the `loans` table have a composite key instead of `loan_id`? `(student_id, book_id)` is not unique, because a pupil may borrow the same book twice in a year. `(student_id, book_id, date_out)` probably is unique — but "probably" is not good enough for a key, and three fields would have to be copied into any table that refers to a loan (say, a table of overdue fines). A surrogate `loan_id` is simpler. Composite keys are natural for link tables, where the pair *is* the thing being recorded; elsewhere, prefer a single surrogate key.

::: quiz
A table records exam results: `results(student_id, subject, mark)`. Each pupil sits each subject once. What is the best primary key?
- [ ] `student_id`
- [ ] `subject`
- [x] the composite key `(student_id, subject)`
- [ ] the composite key `(student_id, subject, mark)`
::: solution
A pupil has many results and a subject has many results, so neither field alone is unique, but each pupil has one result per subject. Adding `mark` would still be unique but not *minimal*: `(student_id, subject)` already identifies the record, and a key should contain no unnecessary fields. If pupils could resit, the key would need the exam session too.
:::
:::

::: history Why "relational"?
When Edgar F. Codd described the relational model in 1970 he borrowed the word *relation* from mathematics, where a relation between sets is a set of tuples — exactly a table without a fixed row order. That choice gave databases a mathematical foundation: questions about data could be written as operations on sets, which could be proved correct and rearranged into faster forms. Codd's paper also introduced the idea of a key that identifies each tuple and of using one relation's key inside another to link them, which is what we now call a foreign key. The everyday words *table*, *row* and *column* were adopted by SQL a few years later because they were easier for most users.
:::

## Where this leads {#sec-next}

With tables and keys in place we can start asking questions. [[databases-and-sql/select-queries]] picks rows and columns out of one table with SQL, and [[databases-and-sql/joins]] follows foreign keys automatically, doing in one query what [[#ex-follow]] did by hand. [[databases-and-sql/changing-data]] declares keys and other constraints in `CREATE TABLE`, and [[databases-and-sql/database-design]] decides which tables and keys a new database needs. Referential integrity returns, with what happens when a parent is deleted, in [[databases-and-sql/integrity-and-privacy]].

::: summary
- An entity is a kind of thing data is kept about; each entity becomes a table, each instance a record (row, tuple) and each attribute a field (column).
- Field values should be atomic: one value, never a list, split into parts whenever a query needs the parts.
- Every field has a data type; identifiers and phone numbers are text, quantities are numbers, money is a fixed-point decimal, dates are dates (text `YYYY-MM-DD` in SQLite).
- A primary key identifies exactly one record: unique, never empty and stable. Candidate keys are the fields that could be chosen; a surrogate key is an invented identifier.
- A foreign key holds primary-key values of another table and links the two; referential integrity means every foreign key points at an existing record.
- A composite key uses two or more fields together; it is typical of link tables such as club memberships.
- A DBMS enforces declared keys and refuses data that breaks them; in SQLite, foreign keys are checked only after `PRAGMA foreign_keys = ON`.
:::

## Exercises

::: exercise Counting fields {level=1 check="6"}
The `books` table is $\text{books}(\underline{\text{book\_id}},\ \text{title},\ \text{author},\ \text{genre},\ \text{published},\ \text{pages})$ and holds $8$ books. How many fields does it have? (Enter the number of fields.)
::: solution
Six: `book_id`, `title`, `author`, `genre`, `published` and `pages`. Each of the $8$ records has a value (possibly empty) in each of the $6$ fields, so the table has $48$ cells.
:::
:::

::: exercise Name the keys {level=1}
For the table $\text{loans}(\underline{\text{loan\_id}},\ \text{student\_id}^{*},\ \text{book\_id}^{*},\ \text{date\_out},\ \text{date\_back})$, name the primary key and the foreign keys, and say which table each foreign key refers to.
::: solution
The primary key is `loan_id`. `student_id` is a foreign key referring to `students(student_id)`, and `book_id` is a foreign key referring to `books(book_id)`.
:::
:::

::: exercise Pick the types {level=1}
Choose a sensible data type for each field of a table of football matches: match number, date played, home team name, home goals, attendance, ticket price, and whether extra time was played.
::: solution
Match number `INTEGER` (a surrogate key); date `DATE` (in SQLite, text `YYYY-MM-DD`); team name `VARCHAR(40)`; home goals `INTEGER`; attendance `INTEGER`; ticket price `DECIMAL(5, 2)`; extra time `BOOLEAN`. Goals and attendance are counts used in arithmetic, so they are numbers; the price is money, so a fixed-point decimal.
:::
:::

::: exercise Not a key {level=2}
A student argues that `title` should be the primary key of `books` because "every book in our table has a different title". Give two reasons why this is a poor choice.
::: solution
First, uniqueness today does not mean uniqueness for ever: the library may buy a second copy of a book, or a different book with the same title (there are many books called *Emma*). Second, titles are long and can change (a typing mistake is corrected, a new edition is renamed), and the key is copied into `loans` as a foreign key, so every change would have to be made in many places. A surrogate `book_id` avoids both problems.
:::
:::

::: exercise Following the keys {level=2}
Using the library tables, find which students have borrowed books by J. Moreau, and the date of each loan.
::: solution
J. Moreau wrote books 103 (*Code of the Lighthouse*) and 107 (*Midnight at Kestrel Bay*). The loans of book 103 are loan 1 (student 1, 2026-09-02) and loan 7 (student 5, 2026-09-23); of book 107, loan 3 (student 1, 2026-09-14) and loan 11 (student 7, 2026-10-05). Students 1, 5 and 7 are Amira Khan, Ella Novak and Grace Li. So: Amira on 2 and 14 September, Ella on 23 September and Grace on 5 October.
:::
:::

::: exercise How many are stored? {level=2 check="3"}
A table is created with `CREATE TABLE marks (student_id INTEGER, subject TEXT, mark INTEGER, PRIMARY KEY (student_id, subject))`. These five rows are inserted in order, each in its own `try` block: `(1, 'Maths', 7)`, `(1, 'English', 6)`, `(2, 'Maths', 7)`, `(1, 'Maths', 8)`, `(2, 'Maths', 5)`. How many rows end up in the table? (Enter the number of rows.)
::: solution
The key is `(student_id, subject)`. The first three pairs are `(1, Maths)`, `(1, English)` and `(2, Maths)`, all different, so they are stored. `(1, Maths)` and `(2, Maths)` then appear again and are refused, whatever the mark. Three rows are stored.
:::
:::

::: exercise A timetable {level=3}
A school timetable records lessons: which teacher teaches which class, in which room, on which day and in which period. Propose a table (or tables) with keys. Then find *all* the candidate keys of the lesson table, assuming that a teacher, a room and a class can each be in only one place at a time.
::: solution
One reasonable design: $\text{teachers}(\underline{\text{teacher\_id}}, \dots)$, $\text{rooms}(\underline{\text{room}}, \text{capacity})$, $\text{classes}(\underline{\text{class\_id}}, \dots)$ and

$$
\text{lessons}(\underline{\text{lesson\_id}},\ \text{day},\ \text{period},\ \text{room}^{*},\ \text{teacher\_id}^{*},\ \text{class\_id}^{*})
$$

Because a room holds one lesson at a time, `(day, period, room)` is unique. Because a teacher teaches one lesson at a time, `(day, period, teacher_id)` is unique. Because a class is in one lesson at a time, `(day, period, class_id)` is unique. So besides the surrogate `lesson_id`, there are three composite candidate keys, and each one expresses a rule of the school. Declaring them as `UNIQUE` constraints ([[databases-and-sql/changing-data]]) makes the database refuse a double-booked room, teacher or class — a good example of using keys to enforce real rules.
:::
:::

::: exercise Checking a foreign key in Python {level=3}
Write a function `orphans(loans, students)` that takes a list of loan tuples `(loan_id, student_id, book_id)` and a list of student tuples `(student_id, name)`, and returns the ids of the loans whose `student_id` matches no student. Test it with students 1, 2, 3 and loans `(1, 1, 103)`, `(2, 4, 101)`, `(3, 3, 105)`, `(4, 9, 102)`. What is the running time in terms of the numbers of loans $\ell$ and students $s$, and how could you make it faster?
::: solution
```python
def orphans(loans, students):
    ids = set(sid for sid, name in students)      # primary keys of the parent table
    return [loan_id for loan_id, sid, book_id in loans if sid not in ids]

students = [(1, "Amira"), (2, "Ben"), (3, "Chloe")]
loans = [(1, 1, 103), (2, 4, 101), (3, 3, 105), (4, 9, 102)]
print(orphans(loans, students))
```

Output:

```text
[2, 4]
```

Building the set takes $O(s)$ time and each membership test takes $O(1)$ on average, so the whole function is $O(\ell + s)$. Searching the list of students for each loan instead would be $O(\ell \times s)$. A DBMS does the same kind of thing: it keeps an index on each primary key, so checking a new foreign-key value is a quick look-up rather than a scan.
:::
:::
