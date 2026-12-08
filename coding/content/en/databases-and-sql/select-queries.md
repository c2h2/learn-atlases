The librarian has questions. Which science books do we have? Which books are still out? Who has borrowed the most this term? How many pages does the average history book have? In a spreadsheet you would answer each one by filtering, sorting and writing a formula, and you would do it again next week when the data has changed. In a database you write each question once, as a **query**, and the database answers it — against today's data, in a fraction of a second, whether the table has twelve rows or twelve million.

Queries are written in **SQL** (Structured Query Language; say "S-Q-L" or "sequel"). This chapter teaches the `SELECT` statement, which asks questions of a single table: choosing columns, choosing rows with `WHERE`, sorting with `ORDER BY`, and summarising with aggregate functions, `GROUP BY` and `HAVING`. Every query runs on the library database of [[databases-and-sql/tables-and-keys]], and you can run each one yourself with Python. The ideas are the same as filtering and summarising data in [[working-with-data/asking-questions-of-data]]; what is new is a precise language for them.

## Setting up {#sec-setup}

This program creates the library database as a file, `library.db`, in the folder where you run it. Run it once before trying the queries; run it again whenever you want a fresh copy (later chapters change the data).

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
    os.remove("library.db")          # start again from a fresh copy
con = sqlite3.connect("library.db")
con.executescript(SCHEMA_AND_DATA)
con.commit()
for table in ["students", "books", "loans"]:
    n = con.execute(f"SELECT COUNT(*) FROM {table}").fetchone()[0]   # names from our own list
    print(table, n)
con.close()
```

Output:

```text
students 8
books 8
loans 12
```

`executescript` runs several SQL statements in one go. To run a query and see its result, use a small helper that prints the column names and then each row:

```python
import sqlite3

con = sqlite3.connect("library.db")

def show(sql):
    cur = con.execute(sql)
    print(" | ".join(col[0] for col in cur.description))   # column names
    for row in cur:
        print(" | ".join(str(value) for value in row))

show("SELECT title, author, pages FROM books WHERE genre = 'Science'")
```

Output:

```text
title | author | pages
A Short Guide to Stars | P. Ramos | 150
Numbers at Play | S. Mensah | 220
```

From now on we show each query in SQL and its result as a table; an empty cell in a result is a missing value, `NULL` (shown as `None` in Python). You can also type the queries into the `sqlite3` command-line program, or into a graphical tool such as DB Browser for SQLite; the results are the same.

## Choosing columns: SELECT and FROM {#sec-select}

::: definition Query {#def-query}
A **query** is a request to a database for data. An SQL `SELECT` query describes the result it wants — which table, which rows and which columns — and returns a new table, the **result set**. A query does not change the data it reads.
:::

The smallest useful query names the columns and the table:

```sql
SELECT title, author FROM books;
```

The result has the two named columns and one row for every book. `SELECT *` means "all columns", which is handy for a quick look but best avoided in programs: if someone later adds a column to the table, a program expecting six values suddenly gets seven.

SQL keywords are not case-sensitive — `select`, `SELECT` and `Select` are the same — but the convention is to write them in capitals so that they stand out from the names of tables and columns. A statement may run over several lines, and ends with a semicolon (which Python's `execute` lets you leave out).

A column in a `SELECT` list can be an **expression** calculated from each row, and `AS` gives a column a name in the result:

```sql
SELECT title, published, 2026 - published AS age
FROM books;
```

Result:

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

*Atlas of Lost Cities* has no publication year, so `2026 - published` has nothing to subtract from: arithmetic with `NULL` gives `NULL`. Missing values need care in every part of SQL, and we return to them below.

`SELECT DISTINCT` removes repeated rows from the result. `SELECT author FROM books` gives eight rows, with J. Moreau and M. Lindqvist twice each; `SELECT DISTINCT author FROM books` gives six.

## Choosing rows: WHERE {#sec-where}

`WHERE` keeps only the rows for which a condition is true.

```sql
SELECT title, author, pages
FROM books
WHERE genre = 'Science';
```

Result:

| title | author | pages |
|---|---|---|
| A Short Guide to Stars | P. Ramos | 150 |
| Numbers at Play | S. Mensah | 220 |

Text values go in **single quotes**; numbers do not. Comparisons use these operators:

| operator | meaning | example |
|---|---|---|
| `=` | equal to (one `=`, not `==` as in Python) | `year = 10` |
| `<>` or `!=` | not equal to | `genre <> 'History'` |
| `<`, `>`, `<=`, `>=` | less than, greater than, … | `pages > 300` |
| `BETWEEN a AND b` | from $a$ to $b$, *including both ends* | `pages BETWEEN 200 AND 300` |
| `IN (…)` | equal to one of a list | `form IN ('10A', '11B')` |
| `LIKE` | matches a text pattern | `title LIKE 'The %'` |
| `IS NULL`, `IS NOT NULL` | value is missing, or present | `date_back IS NULL` |

Conditions combine with `AND`, `OR` and `NOT`, exactly as in Python's `and`, `or` and `not`, with brackets to group them. As in Python, `NOT` binds most tightly, then `AND`, then `OR`.

::: example Conditions on two fields {#ex-where}
List the books with more than 300 pages, longest first, and then the pupils in forms 10A and 11B, sorted by form and then by first name.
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

`IN ('10A', '11B')` is shorthand for `form = '10A' OR form = '11B'`. Sorting is explained in the next section; here `ORDER BY form, first_name` sorts by form first and uses the first name to break ties.
:::
:::

### Patterns with LIKE

`LIKE` compares text with a pattern in which `%` stands for any run of characters (including none) and `_` stands for exactly one character.

| pattern | matches | in the library |
|---|---|---|
| `'The %'` | starts with "The " | *The Silent Orbit*, *The Glass Orchard* |
| `'%of%'` | contains "of" anywhere | *Rivers of Salt*, *Code of the Lighthouse*, *Atlas of Lost Cities* |
| `'_e%'` | second letter is "e" | Ben, Dev (in `first_name`) |
| `'science%'` | starts with "science" | Science fiction, Science (in `genre`) |

The last row shows a feature of SQLite: `LIKE` ignores the difference between capital and small letters (for the English alphabet), so `'science%'` matched `Science`. Other systems differ — PostgreSQL's `LIKE` is case-sensitive — so if case matters, say so explicitly, for example with `lower(genre) LIKE 'science%'`.

::: example A range of dates {#ex-between}
List the loans that went out from 15 to 30 September inclusive. Explain why comparing dates as text works here, and what would go wrong with dates stored as `15/09/2026`.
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

`BETWEEN` includes both ends, so the two loans on 15 September are kept. The dates are text, and text is compared character by character from the left. In `YYYY-MM-DD` form the year comes first, then the month, then the day, so the character-by-character order is the same as the order in time ([[databases-and-sql/tables-and-keys#sec-types]]). Written as `DD/MM/YYYY`, the day would be compared first: `'03/10/2026'` (3 October) would count as *between* `'01/09/2026'` and `'30/09/2026'`, because `'03'` lies between `'01'` and `'30'`. The query would still run, and would quietly give wrong answers.
:::
:::

::: example Brackets matter {#ex-precedence}
The librarian wants mystery or fantasy books with more than 400 pages. Explain why the first query gives three books and the second gives one.

```sql
SELECT title FROM books
WHERE genre = 'Mystery' OR genre = 'Fantasy' AND pages > 400;
```

```sql
SELECT title FROM books
WHERE (genre = 'Mystery' OR genre = 'Fantasy') AND pages > 400;
```
::: solution
`AND` is applied before `OR`, so the first query means `genre = 'Mystery' OR (genre = 'Fantasy' AND pages > 400)`: *every* mystery, plus long fantasy books.

| title |
|---|
| Code of the Lighthouse |
| The Glass Orchard |
| Midnight at Kestrel Bay |

The second query says what the librarian meant: the brackets make the `OR` happen first, and then only long books survive.

| title |
|---|
| The Glass Orchard |

Both queries run without an error, which is what makes this mistake dangerous. Whenever a condition mixes `AND` and `OR`, write the brackets, even where they are not needed.
:::
:::

The difference between the two conditions is clearest as a picture. Each circle is the set of books with one property; a `WHERE` condition picks out a region.

::: widget venn
sets: 3
labels: Mystery; Fantasy; Long
expr: Mystery | (Fantasy & Long)
caption: `Long` is the set of books with more than 400 pages. The shaded region is what the first query of [[#ex-precedence]] selects: all of `Mystery`, plus the part of `Fantasy` inside `Long`. Type `(Mystery | Fantasy) & Long` to see what the librarian meant. `NOT` is written with `'`: try `Long'` for "not long".
:::

### Missing values: NULL

`NULL` is not a value like `0` or `''`; it means "unknown" or "does not apply". SQL compares `NULL` by asking "could this be true?": `NULL = 2015` is neither true nor false but *unknown*, and so is `NULL = NULL` (two unknown years might or might not be equal). `WHERE` keeps a row only when its condition is definitely true, so rows where it is unknown are dropped.

::: warning Never write `= NULL`
To find the books still on loan, the natural guess is

```sql
SELECT COUNT(*) FROM loans WHERE date_back = NULL;
```

It returns `0`: for every row, `date_back = NULL` is unknown, so no row is kept. The correct test is `IS NULL`:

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

A second trap: `WHERE published < 2015 OR published >= 2015` looks as if it must be true for every book, yet it returns only seven of the eight. For *Atlas of Lost Cities* both halves are unknown. If a column can be empty, ask yourself what each condition does with the empty rows.
:::

::: quiz
How many rows does this query return?

```sql
SELECT title FROM books WHERE NOT genre = 'Science' AND published > 2014;
```
- [ ] 2
- [x] 3
- [ ] 4
- [ ] 6
::: solution
`NOT` applies only to `genre = 'Science'`. The books that are not science and were published after 2014 are *The Silent Orbit* (2015), *Code of the Lighthouse* (2018) and *Midnight at Kestrel Bay* (2021). *Atlas of Lost Cities* is not science, but its `published` is `NULL`, so `published > 2014` is unknown and the row is dropped.
:::
:::

## Sorting: ORDER BY and LIMIT {#sec-order}

The rows of a table have no guaranteed order, and neither do the rows of a result unless the query asks for one. `ORDER BY` sorts the result by one or more columns or expressions, each followed by `ASC` (ascending, the default) or `DESC` (descending). Later columns break ties in earlier ones. Text sorts alphabetically, numbers numerically, and dates written `YYYY-MM-DD` in time order. In SQLite, `NULL` counts as smaller than any value, so it comes first in ascending order (other systems may differ).

`LIMIT n` keeps only the first $n$ rows of the sorted result, which is how "top 3" questions are answered:

```sql
SELECT title, pages FROM books ORDER BY pages LIMIT 3;
```

| title | pages |
|---|---|
| A Short Guide to Stars | 150 |
| Numbers at Play | 220 |
| Code of the Lighthouse | 280 |

Without `ORDER BY`, `LIMIT 3` would return *some* three rows — in SQLite usually the first three stored, but nothing promises that.

## Summarising: aggregate functions {#sec-aggregate}

So far each row of the result has come from one row of the table. An **aggregate function** instead combines many rows into one value.

::: definition Aggregate function {#def-aggregate}
An **aggregate function** takes the values of a column over a set of rows and returns a single value. The standard ones are `COUNT(*)` (the number of rows), `COUNT(column)` (the number of non-`NULL` values in the column), `SUM`, `AVG`, `MIN` and `MAX`. Apart from `COUNT(*)`, every aggregate ignores `NULL` values.
:::

```sql
SELECT COUNT(*), COUNT(published), MIN(published), MAX(pages), AVG(pages), SUM(pages)
FROM books;
```

| COUNT(*) | COUNT(published) | MIN(published) | MAX(pages) | AVG(pages) | SUM(pages) |
|---|---|---|---|---|---|
| 8 | 7 | 2009 | 512 | 319.0 | 2552 |

There are $8$ books but only $7$ publication years. The average is $2552 / 8 = 319$ pages. With a `WHERE` clause, the aggregate is taken over the rows that pass the condition: `SELECT COUNT(*), SUM(pages), AVG(pages) FROM books WHERE genre = 'Mystery'` gives $2$, $580$ and $290.0$.

What the database does for that last query is a loop you could write yourself. Step through it and compare:

::: widget tracer
code: genres = ["Science fiction", "History", "Mystery", "Science", "Fantasy", "Science", "Mystery", "History"] | pages = [320, 410, 280, 150, 512, 220, 300, 360] | count = 0 | total = 0 | for i in range(len(genres)): |     if genres[i] == "Mystery": |         count = count + 1 |         total = total + pages[i] | print(count, total, total / count)
vars: i; count; total
caption: This loop does what `SELECT COUNT(*), SUM(pages), AVG(pages) FROM books WHERE genre = 'Mystery'` does: the `if` is the `WHERE`, `count` is `COUNT(*)`, `total` is `SUM(pages)`, and `total / count` is `AVG(pages)`. Notice that the trace table only changes at `i = 2` and `i = 6`. The SQL says *what* is wanted; the loop says *how*.
:::

## Groups: GROUP BY and HAVING {#sec-group}

"How many books are there *in each genre*?" needs one count per genre, not one for the whole table. `GROUP BY` splits the rows into groups that share a value, and the aggregate functions are then applied to each group separately, giving one result row per group.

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

The `SELECT` list of a grouped query should contain only the grouping columns and aggregates. (Asking for `title` would make no sense — which of the two history titles should the History row show? Most systems refuse such a query; SQLite quietly picks one, which is worse.)

To keep only some groups, use `HAVING`. It is like `WHERE`, but it tests a group after the aggregates have been worked out, so it may use them:

```sql
SELECT author, COUNT(*) FROM books
GROUP BY author
HAVING COUNT(*) > 1;
```

| author | COUNT(*) |
|---|---|
| J. Moreau | 2 |
| M. Lindqvist | 2 |

`WHERE` filters rows *before* grouping; `HAVING` filters groups *after*. Writing `WHERE COUNT(*) > 1` is an error (SQLite says `misuse of aggregate: COUNT()`), because when `WHERE` runs no groups exist yet.

The clauses of a `SELECT` statement are always written in a fixed order, which is *not* the order in which they take effect. Knowing the second order explains most of the rules above.

::: algorithm How a SELECT query is evaluated {#alg-select-order}
```text
SELECT columns          -- written order:   SELECT, FROM, WHERE,
FROM table                                  GROUP BY, HAVING,
WHERE row-condition                         ORDER BY, LIMIT
GROUP BY grouping-columns
HAVING group-condition
ORDER BY sort-columns
LIMIT n

Logical order of evaluation:
1. FROM      take every row of the table
2. WHERE     keep the rows for which row-condition is true
3. GROUP BY  split the remaining rows into groups with equal grouping-columns
             (without GROUP BY but with an aggregate: all rows form one group)
4. HAVING    keep the groups for which group-condition is true
5. SELECT    work out the output columns: one row per row, or one row per group
6. ORDER BY  sort the output rows
7. LIMIT     keep the first n rows
```
:::

The DBMS is free to do the work in any way that gives the same result — using an index for `WHERE`, for instance — but the result is always as if these steps happened in this order. That is why an alias made in step 5 can be used in `ORDER BY` (step 6), and why `WHERE` (step 2) cannot test an aggregate.

::: example Busiest borrowers {#ex-group-order}
Which three students have made the most loans? Show their `student_id` and number of loans, most first, breaking ties by the smaller id.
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

Following [[#alg-select-order]]: all 12 loans are taken (1); there is no `WHERE` (2); they are grouped into seven groups, one per student who has borrowed (3); each group becomes one row with its count (5); the rows are sorted by count, largest first, with ties broken by id (6); and the first three are kept (7). Students 1 and 4 (Amira and Dev) tie on three loans; the tie-break puts Amira first. Without the tie-break, the order of Amira and Dev — and, if several pupils tied for third place, *which* one appeared — would be up to the DBMS. To show names rather than ids we need the `students` table too: that is a join, in [[databases-and-sql/joins]].
:::
:::

::: example WHERE and HAVING together {#ex-where-having}
For books with fewer than 400 pages, count the books in each genre, and then show only genres where the average length of *all* their books is over 250 pages. Write two separate queries.
::: solution
The first question filters rows before grouping, so it uses `WHERE`:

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

*The Glass Orchard* (512 pages) and *Rivers of Salt* (410) are removed before grouping, so Fantasy disappears altogether and History counts only *Atlas of Lost Cities*.

The second question filters groups by an aggregate, so it uses `HAVING`:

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

Only Science (average $185$) is removed. Notice that `HAVING` may use an aggregate, `AVG(pages)`, that is not in the `SELECT` list.
:::
:::

::: quiz
Which query lists each year group with the number of pupils in it?
- [ ] `SELECT year, COUNT(*) FROM students;`
- [x] `SELECT year, COUNT(*) FROM students GROUP BY year;`
- [ ] `SELECT year, COUNT(*) FROM students WHERE year GROUP BY COUNT(*);`
- [ ] `SELECT DISTINCT year FROM students;`
::: solution
Grouping by `year` gives one row per year with its count: 10 → 3, 11 → 3, 12 → 2. Without `GROUP BY` the whole table is one group, so the first query gives a single row. `DISTINCT` lists the years but counts nothing.
:::
:::

## Queries in programs {#sec-python}

A program usually wants the rows of a result as Python values, to calculate with or display. `fetchall()` returns a list of tuples, and the `?` placeholder lets a program put a value into a query safely — never paste values into the SQL text with `+` or an f-string, for reasons explained in [[databases-and-sql/integrity-and-privacy]].

::: example A query with a parameter {#ex-param}
Write a program that asks the database for the titles and page counts of the books in a given genre, shortest first, and then reports how many books and pages there are.
::: solution
```python
import sqlite3

con = sqlite3.connect("library.db")
genre = "Mystery"
rows = con.execute("SELECT title, pages FROM books WHERE genre = ? ORDER BY pages",
                   (genre,)).fetchall()
print(rows)
total = sum(pages for title, pages in rows)
print(len(rows), "books,", total, "pages")
```

Output:

```text
[('Code of the Lighthouse', 280), ('Midnight at Kestrel Bay', 300)]
2 books, 580 pages
```

The second argument of `execute` is a tuple of values, one for each `?`; `(genre,)` with its comma is a tuple of one item. The database fills the value in, so a genre containing an apostrophe, such as `Children's`, causes no trouble. Here the totals were calculated in Python; `SELECT COUNT(*), SUM(pages) FROM books WHERE genre = ?` would let the database do it. For large tables that is usually better, because only one row has to travel from the database to the program.
:::
:::

::: history SEQUEL and SQL
After Codd proposed the relational model, two researchers at IBM's San José laboratory, Donald Chamberlin and Raymond Boyce, set out to design a query language that people who were not mathematicians could use. Their 1974 paper described SEQUEL, the "Structured English Query Language", in which a query reads almost like an English sentence: `SELECT title FROM books WHERE genre = 'Science'`. The name was later shortened to SQL because "SEQUEL" was already a trademark, which is why many people still say "sequel". SQL was standardised by ANSI in 1986 and by ISO in 1987, and is still the language of almost every relational database. Each system adds its own extras, so small details — like whether `LIKE` cares about capital letters — vary between them.
:::

## Where this leads {#sec-next}

Every query in this chapter read a single table, so it could only show ids where we wanted names. [[databases-and-sql/joins]] combines tables by matching keys, so that one query can say "Amira Khan has 3 loans". [[databases-and-sql/changing-data]] moves from reading data to changing it, and you will find that `UPDATE` and `DELETE` use exactly the `WHERE` conditions of this chapter. Searching, sorting and counting are also the subject of [[algorithms-1]]; a DBMS uses the same algorithms, chosen for you.

::: summary
- `SELECT columns FROM table` returns a new table; columns can be expressions, named with `AS`, and `DISTINCT` removes repeated rows.
- `WHERE` keeps rows for which a condition is true, using `=`, `<>`, `<`, `>`, `BETWEEN`, `IN`, `LIKE` (`%` any run, `_` one character), `IS NULL`, and `AND`, `OR`, `NOT` — with brackets whenever `AND` and `OR` are mixed.
- `NULL` means unknown: comparisons with it are unknown, so test with `IS NULL`, and remember that aggregates other than `COUNT(*)` ignore it.
- `ORDER BY` sorts (`ASC`, `DESC`, several keys for ties); `LIMIT` keeps the first rows; without `ORDER BY` the order is not guaranteed.
- Aggregates `COUNT`, `SUM`, `AVG`, `MIN`, `MAX` summarise many rows; `GROUP BY` gives one result row per group; `HAVING` filters groups, `WHERE` filters rows.
- Clauses are written SELECT, FROM, WHERE, GROUP BY, HAVING, ORDER BY, LIMIT but take effect in the order FROM, WHERE, GROUP BY, HAVING, SELECT, ORDER BY, LIMIT.
- In Python, `con.execute(sql, values).fetchall()` returns a list of tuples; put values into a query with `?` placeholders.
:::

## Exercises

::: exercise Year 11 {level=1 check="3"}
How many rows does `SELECT * FROM students WHERE year = 11;` return? (Enter the number of rows.)
::: solution
Three: Ben Okafor, Ella Novak and Hugo Silva.
:::
:::

::: exercise Write the query {level=1}
Write queries to list (a) the titles and authors of the history books in alphabetical order of title; (b) the first and last names of students in Year 12; (c) the titles of books published in 2021.
::: solution
```sql
SELECT title, author FROM books WHERE genre = 'History' ORDER BY title;
SELECT first_name, last_name FROM students WHERE year = 12;
SELECT title FROM books WHERE published = 2021;
```

(a) gives *Atlas of Lost Cities* (M. Lindqvist) then *Rivers of Salt* (M. Lindqvist); (b) gives Dev Patel and Grace Li; (c) gives *A Short Guide to Stars* and *Midnight at Kestrel Bay*.
:::
:::

::: exercise Returned books {level=1 check="7"}
What number does `SELECT COUNT(*) FROM loans WHERE date_back IS NOT NULL;` return? (Enter the number.)
::: solution
$12$ loans, of which $5$ are still out (`date_back` is `NULL`), so $12 - 5 = 7$ have been returned.
:::
:::

::: exercise Find the bug {level=2}
This query was meant to list the pupils in forms 10A and 10B, but it lists all eight pupils. Explain why, and fix it.

```sql
SELECT first_name, form FROM students WHERE form = '10A' OR '10B';
```
::: solution
`OR` joins two *conditions*, and `'10B'` on its own is not a comparison with `form`. SQLite treats the text `'10B'` as a truth value by converting it to a number — it starts with `10`, so it becomes $10$, which counts as true. The condition is therefore true for every row. (Other systems report an error instead.) The fix is to compare `form` both times, or to use `IN`:

```sql
SELECT first_name, form FROM students WHERE form = '10A' OR form = '10B';
SELECT first_name, form FROM students WHERE form IN ('10A', '10B');
```

Both return Amira (10A), Chloe (10B) and Finn (10A).
:::
:::

::: exercise Authors with several books {level=2 check="2"}
How many rows does this query return? (Enter the number of rows.)

```sql
SELECT author, COUNT(*) FROM books GROUP BY author HAVING COUNT(*) > 1;
```
::: solution
The six authors have $1, 2, 2, 1, 1, 1$ books (R. Adeyemi, M. Lindqvist, J. Moreau, P. Ramos, H. Tanaka, S. Mensah). Only J. Moreau and M. Lindqvist have more than one, so the result has $2$ rows.
:::
:::

::: exercise Loans per month {level=2}
`substr(date_out, 1, 7)` gives the first seven characters of a date such as `'2026-09-14'`, that is `'2026-09'`. Write a query that counts the loans made in each month, and predict its result.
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

Loans 1–8 went out in September and loans 9–12 in October. SQLite allows grouping by an alias from the `SELECT` list; in other systems write `GROUP BY substr(date_out, 1, 7)`. Because the dates are stored as `YYYY-MM-DD`, the first seven characters are the year and month, and the groups sort in time order.
:::
:::

::: exercise The average year {level=3}
`SELECT AVG(published) FROM books;` returns `2016.42857142857`. Explain exactly how this number is calculated, and why it is *not* the sum of the years divided by $8$. Then write a query whose result shows that $7$ years were used.
::: solution
`AVG` ignores `NULL`, so *Atlas of Lost Cities* is left out entirely. The seven known years add up to $2015 + 2009 + 2018 + 2021 + 2012 + 2019 + 2021 = 14\,115$, and $14\,115 / 7 = 2016.428\ldots$ Dividing by $8$ would treat the missing year as if it were $0$, giving the meaningless $1764.4$. The query

```sql
SELECT SUM(published), COUNT(published), COUNT(*) FROM books;
```

returns `14115`, `7` and `8`: the sum and count of the known years, and the number of books. In general, $\texttt{AVG}(c) = \texttt{SUM}(c) / \texttt{COUNT}(c)$, never $/\,\texttt{COUNT}(*)$.
:::
:::

::: exercise GROUP BY in Python {level=3}
Write a Python program that does the work of

```sql
SELECT genre, COUNT(*), MAX(pages) FROM books GROUP BY genre ORDER BY MAX(pages) DESC;
```

on a list of `(genre, pages)` pairs, without using the database, and check that it gives the same result as the database.
::: hint
Keep a dictionary from each genre to a list `[count, largest]`. Sort the dictionary's items with a `key` function.
:::
::: solution
```python
books = [("Science fiction", 320), ("History", 410), ("Mystery", 280), ("Science", 150),
         ("Fantasy", 512), ("Science", 220), ("Mystery", 300), ("History", 360)]

groups = {}
for genre, pages in books:
    if genre not in groups:
        groups[genre] = [0, pages]          # [count, max pages]
    groups[genre][0] += 1
    groups[genre][1] = max(groups[genre][1], pages)

for genre, (count, longest) in sorted(groups.items(), key=lambda item: -item[1][1]):
    print(genre, count, longest)
```

Output:

```text
Fantasy 1 512
History 2 410
Science fiction 1 320
Mystery 2 300
Science 2 220
```

The database gives the same five rows in the same order. The program shows what `GROUP BY` costs: one pass over the rows, keeping a running summary per group. A DBMS does this too (or sorts the rows by genre first); the difference is that you wrote seven lines of logic, while the SQL says only what you want.
:::
:::
