At the end of [[databases-and-sql/select-queries]] we found the busiest borrowers, but the answer came out as `student_id` 1 and 4 — not something to pin on the library noticeboard. The names are in `students`; the loans are in `loans`. Splitting the data into separate tables was the right decision ([[databases-and-sql/why-databases]]): each fact is stored once. The price is that most interesting questions need facts from more than one table. "Who has *The Glass Orchard*?" needs `books` to find the book's id, `loans` to find who borrowed it, and `students` to turn an id into a name.

A **join** puts the tables back together for the length of one query. It matches each row of one table with the rows of another that share a key value — the same matching you did by hand in [[databases-and-sql/tables-and-keys#ex-follow]], done by the database. This chapter shows how an inner join works, how to join three tables, how to combine joins with `WHERE` and `GROUP BY`, and what a **left outer join** adds: the rows that have no match at all. Joins are where SQL becomes powerful, and also where it most easily gives a wrong answer that looks right, so we finish with ways to check a join.

All queries use the library database; run the [[databases-and-sql/select-queries#sec-setup|set-up program]] if you need a fresh copy.

## Every pair of rows {#sec-product}

Start with a strange query that names two tables and no condition:

```sql
SELECT COUNT(*) FROM loans, students;
```

The answer is $96$. With two tables in `FROM`, the database pairs *every* row of the first with *every* row of the second: $12$ loans $\times$ $8$ students $= 96$ combined rows. Each combined row has all five columns of `loans` followed by all five of `students`.

::: definition Cartesian product {#def-product}
The **Cartesian product** (or **cross join**) of tables $A$ and $B$ is the table of all pairs consisting of one row of $A$ and one row of $B$. If $A$ has $m$ rows and $B$ has $n$ rows, their product has $m \times n$ rows, and its columns are the columns of $A$ followed by those of $B$.
:::

Most of these $96$ rows are nonsense: they pair loan 1, made by student 1, with each of the eight students in turn. Exactly one of the eight pairings is true — the one where the loan's `student_id` equals the student's `student_id`. Keeping only those rows gives a useful table.

## Inner joins {#sec-inner}

::: definition Inner join {#def-inner-join}
The **inner join** of tables $A$ and $B$ **on** a condition is the set of rows of their Cartesian product for which the condition is true. Usually the condition says that a foreign key of one table equals the primary key of the other. In SQL:

```sql
SELECT …
FROM A JOIN B ON A.key = B.key;
```

`JOIN` on its own means an inner join; `INNER JOIN` means the same.
:::

Because both tables have a column called `student_id`, the query must say which one it means: `loans.student_id` or `students.student_id`. Writing the table name before a column is called **qualifying** the column. To save typing, a query can give each table a short **alias**:

```sql
SELECT l.loan_id, s.first_name, s.last_name, l.book_id
FROM loans AS l
JOIN students AS s ON l.student_id = s.student_id
ORDER BY l.loan_id;
```

Result:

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

Twelve loans, twelve rows: each loan has found its student. Hugo does not appear, because no loan matches him. An inner join keeps only rows that have a partner.

You may also meet the older way of writing the same query, with the tables listed in `FROM` and the matching condition in `WHERE`:

```sql
SELECT l.loan_id, s.first_name
FROM loans AS l, students AS s
WHERE l.student_id = s.student_id;
```

It gives the same result: it is literally "the Cartesian product, filtered". The `JOIN … ON` form is preferred because it keeps the join condition next to the table it belongs to, separate from the conditions that choose rows, and because forgetting `ON` usually gives an error, while forgetting the condition in `WHERE` silently gives the full product.

How does a database find the matching rows? The most direct method is two nested loops.

::: algorithm Nested-loop join {#alg-nested-loop}
```text
procedure NESTED-LOOP-JOIN(A, B, condition)
    for each row a in A
        for each row b in B
            if condition(a, b) is true then
                output the combined row (a, b)
```
It compares every pair, so it takes $m \times n$ comparisons for tables of $m$ and $n$ rows.
:::

Here is that algorithm as a short Python program, joining four loans to three students. Each table is stored as parallel lists, one per column:

::: widget tracer
code: loan_ids = [1, 2, 3, 4] | loan_students = [1, 2, 1, 3] | student_ids = [1, 2, 3] | names = ["Amira", "Ben", "Chloe"] | for i in range(len(loan_ids)): |     for j in range(len(student_ids)): |         if loan_students[i] == student_ids[j]: |             print(loan_ids[i], names[j])
vars: i; j
table: changes
caption: Step through the join. The outer loop takes each loan in turn (`i`); the inner loop tries every student (`j`) and prints a row when the keys match. Count the comparisons — $4 \times 3 = 12$ — and the matches: exactly one per loan, because each loan has one student.
:::

For a table of $10\,000$ loans and $1000$ students, a nested-loop join would make ten million comparisons. A real DBMS avoids this: because `student_id` is the primary key of `students`, there is an index on it, so for each loan it can look up the one matching student directly, as in a binary search. It may instead build a temporary lookup table (a *hash join*, like a Python dictionary) or sort both tables by the key and walk along them together (a *merge join*). The **query optimiser** chooses among these; the result is the same whichever it picks.

::: example Who has which book? {#ex-three-tables}
List the name of each student who has a book out, with the title and the date it went out, oldest loan first.
::: solution
The data needed is in three tables: names in `students`, titles in `books`, and which-book-is-out in `loans`. `loans` is the table in the middle — it holds a foreign key to each of the others — so we start from it and join each of the other tables on its key.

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

The first join gives every loan its student, the second gives every loan its book, and `WHERE` keeps the five loans not yet returned. Joining three tables needs two join conditions; in general, $k$ tables need $k - 1$ conditions to link them in a chain. (That the same book, 104, appears twice is not a mistake: the library evidently owns two copies — a hint that a real library would store *copies* separately from *titles*.)
:::
:::

## Joins with groups {#sec-join-group}

`GROUP BY` and the aggregate functions work on the joined table exactly as they did on a single table: the join happens first (it is part of `FROM`, step 1 of [[databases-and-sql/select-queries#alg-select-order]]), then `WHERE`, grouping and the rest.

::: example Busiest borrowers by name {#ex-join-count}
Repeat [[databases-and-sql/select-queries#ex-group-order]] with names: the number of loans of each student who has borrowed, most first, ties in order of surname.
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

We group by `s.student_id`, not by name: two pupils called Sam Jones must not be counted as one. Selecting `first_name` and `last_name` alongside is allowed because, within a group, they are the same in every row — the primary key determines them. (SQLite and PostgreSQL accept this; some systems insist that every selected column appear in `GROUP BY`, so you would write `GROUP BY s.student_id, s.first_name, s.last_name`.)
:::
:::

::: quiz
How many rows does this query return?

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
The join gives $12$ rows, one per loan. Grouping by genre gives one row for each genre that has *been borrowed*: Mystery (4 loans), Science (3), Fantasy (2), Science fiction (2) and History (1) — five rows. All five genres happen to appear; a genre whose books had never been borrowed would be missing, which is the problem the next section solves.
:::
:::

## Left outer joins {#sec-outer}

The librarian asks: "How many loans has *each* student made?" The query of [[#ex-join-count]] lists seven students; Hugo is missing, though the honest answer for him is $0$. An inner join drops rows without a partner. Sometimes that is what we want; sometimes the missing rows are the whole point — "which books have never been borrowed?", "which customers have never ordered?".

::: definition Left outer join {#def-left-join}
The **left outer join** `A LEFT JOIN B ON condition` contains every row of the inner join, plus one extra row for each row of $A$ that matches no row of $B$. In those extra rows the columns of $B$ are all `NULL`. So every row of the *left* table $A$ appears at least once.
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

Hugo now appears once, with `NULL` in every column that comes from `loans`. Notice that `students` is written first — on the left — because it is the table whose rows we want to keep. There is also a `RIGHT JOIN`, which keeps every row of the right-hand table, and a `FULL OUTER JOIN`, which keeps unmatched rows of both; SQLite supports them from version 3.39, but a `RIGHT JOIN` can always be written as a `LEFT JOIN` with the tables swapped, and most people do.

::: widget venn
sets: 2
labels: Students; Borrowers
expr: Students & Borrowers
caption: Think of `Students` as the set of all student ids and `Borrowers` as the ids that appear in `loans`. The inner join keeps the students in both sets (shaded). Type `Students` to see the left join, which keeps every student, and `Students - Borrowers` for the students who have never borrowed — the `WHERE l.loan_id IS NULL` trick below. Because every borrower is a student (referential integrity), the part of `Borrowers` outside `Students` is empty. The picture shows *which* rows survive, but not *how many*: a student with three loans gives three rows.
:::

Two patterns with left joins come up again and again.

**Finding rows with no match.** After a left join, the right-hand columns are `NULL` exactly in the extra rows. A column that can never be `NULL` in a real match — such as the right-hand table's primary key — therefore tells us which rows had no partner:

```sql
SELECT b.title
FROM books AS b
LEFT JOIN loans AS l ON l.book_id = b.book_id
WHERE l.loan_id IS NULL;
```

| title |
|---|
| Atlas of Lost Cities |

**Counting including zeros.** To count each student's loans with Hugo's $0$ included, left-join and count a column from the right-hand table:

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

::: warning COUNT(*) after a left join
`COUNT(*)` counts *rows*, and Hugo has one row — the extra row the left join added for him — so `COUNT(*)` reports $1$ loan for a pupil who has never borrowed anything. `COUNT(l.loan_id)` counts non-`NULL` values, and Hugo's `loan_id` is `NULL`, so it correctly gives $0$. After a left join, always count a column of the right-hand table, preferably its primary key.
:::

::: quiz
Which query lists the students who have never borrowed a book?
- [ ] `SELECT s.first_name FROM students AS s JOIN loans AS l ON l.student_id = s.student_id WHERE l.loan_id IS NULL;`
- [x] `SELECT s.first_name FROM students AS s LEFT JOIN loans AS l ON l.student_id = s.student_id WHERE l.loan_id IS NULL;`
- [ ] `SELECT s.first_name FROM loans AS l LEFT JOIN students AS s ON l.student_id = s.student_id WHERE s.student_id IS NULL;`
::: solution
Only the left join from `students` keeps a row for a student with no loans, with `NULL` in `l.loan_id`; the `WHERE` then keeps exactly those rows, giving Hugo. The inner join has no such rows, so the first query returns nothing. The third keeps every *loan*, and because every loan has a student, `s.student_id` is never `NULL`: it returns nothing either. Which table goes on the left decides whose unmatched rows are kept.
:::
:::

When you are unsure which table belongs on the left, finish the sentence "I want *every* … listed": every student, every book. That table goes first.

::: example Books and how often they have been borrowed {#ex-book-counts}
List every book with the number of times it has been borrowed, most borrowed first, ties in order of title.
::: solution
Every book must appear, including those never borrowed, so `books` goes on the left of a left join, and we count the loans' key:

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

The left join has $12 + 1 = 13$ rows — one per loan, plus one for the unborrowed book — and grouping gives $8$ rows, one per book. The counts add up to $12$, the number of loans, which is a quick check that nothing has been lost or doubled.
:::
:::

## Checking a join {#sec-check}

A join with a mistake in it usually still runs and returns a table that looks reasonable. The best defence is to know, before running it, how many rows it *should* return.

::: theorem Rows in a key join {#thm-join-rows}
Let a child table $C$ have a foreign key referring to the primary key of a parent table $P$. If the foreign key is never `NULL` and the database has referential integrity, then

1. `C JOIN P ON` (foreign key = primary key) has exactly as many rows as $C$;
2. `P LEFT JOIN C ON` (the same condition) has as many rows as $C$, plus one for each row of $P$ that has no children.
:::

::: proof
(1) Take any row $c$ of $C$. Its foreign-key value is not `NULL` and, by referential integrity, equals the primary key of some row of $P$. Primary keys are unique, so it equals the key of *exactly one* row of $P$. So $c$ appears in exactly one row of the join, and every row of the join contains some row of $C$; the join has as many rows as $C$.
(2) Each row of the inner join is one of these, so the inner join contributes $\lvert C \rvert$ rows, each containing a parent with at least one child. The left join adds one row for each parent that appears in no row of the inner join, that is, for each parent with no children.
:::

For the library: `loans JOIN students` has $12$ rows; `students LEFT JOIN loans` has $12 + 1 = 13$ (Hugo); `books LEFT JOIN loans` has $12 + 1 = 13$ (*Atlas of Lost Cities*). If a join along a foreign key gives more rows than the child table, the condition is wrong.

::: warning Three ways a join goes wrong
- **A missing condition.** `FROM loans, students` with no matching condition in `WHERE` returns the $96$-row Cartesian product. Totals calculated from it are eight times too large and still look plausible.
- **The wrong columns.** `ON loans.student_id = books.book_id` compares a student number with a book number. Here it matches nothing (`COUNT(*)` gives $0$), but if the numbers happened to overlap it would match the wrong rows silently. Join a foreign key to the primary key it refers to.
- **An ambiguous name.** `SELECT student_id FROM loans JOIN students ON …` fails with `ambiguous column name: student_id`, because both tables have one. This error is helpful: qualify the column (`s.student_id`).

Check every new join by predicting its row count with [[#thm-join-rows]], and by looking at a few rows to see that the matched values belong together.
:::

::: example A join inside a program {#ex-join-python}
Write a program that, for each of Years 10, 11 and 12, prints how many books students in that year have out, followed by who has which book.
::: solution
The query joins three tables and has one parameter, the year:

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
    print("Year", year, "books out:", len(rows))
    for first, last, title in rows:
        print("  ", first, last, ":", title)
```

Output:

```text
Year 10 books out: 3
   Amira Khan : Midnight at Kestrel Bay
   Amira Khan : The Glass Orchard
   Finn Walsh : The Silent Orbit
Year 11 books out: 1
   Ben Okafor : A Short Guide to Stars
Year 12 books out: 1
   Dev Patel : A Short Guide to Stars
```

The counts $3 + 1 + 1 = 5$ agree with the five loans with no `date_back`, as they should: each such loan belongs to exactly one student, who is in exactly one year. The same query text is used three times with different parameters, which is both safe and efficient.
:::
:::

::: history Joins and the query optimiser
Codd's relational model of 1970 included the join as one of a small set of operations on relations, together with selecting rows and choosing columns; every SQL query can be translated into a combination of these. The worry at the time was speed: a careless join of two large tables is a Cartesian product. IBM's System R project in the 1970s answered it with the first cost-based **query optimiser**, described by Patricia Selinger and colleagues in 1979. The optimiser estimates how many rows each step will produce and chooses the cheapest order of joins and the best method for each. Almost every relational database since then works on the same principle, which is why you can write a join as a description of the result and leave the method to the system.
:::

## Where this leads {#sec-next}

Joins appear in almost every query from now on. [[databases-and-sql/changing-data]] uses the same `WHERE` conditions to update and delete rows, and [[databases-and-sql/database-design]] decides which tables there should be — every link table it creates is designed to be joined. [[databases-and-sql/normalisation]] splits tables further, and joins are what put the pieces back together. The nested-loop and hash joins are standard examples of the trade-off between time and memory studied in [[algorithms-2]].

::: summary
- Listing two tables in `FROM` gives their Cartesian product: every pairing, $m \times n$ rows.
- An inner join keeps the pairs that satisfy a condition, usually foreign key = primary key: `FROM A JOIN B ON A.key = B.key`. Rows with no partner are dropped.
- Qualify column names that occur in both tables, and use short aliases (`loans AS l`).
- Joining $k$ tables needs $k - 1$ join conditions; start from the table in the middle, which holds the foreign keys.
- `WHERE`, `GROUP BY` and the aggregates work on the joined rows; group by a key, not a name.
- A left outer join also keeps each left-hand row without a match, with `NULL`s on the right. Use `WHERE right.key IS NULL` to find rows with no match and `COUNT(right.key)` to count including zeros.
- Predict the number of rows before running a join: along a non-null foreign key with referential integrity, the inner join has one row per child row.
:::

## Exercises

::: exercise Product size {level=1 check="64"}
How many rows does `SELECT * FROM students, books;` return? (Enter the number of rows.)
::: solution
There is no condition, so the result is the Cartesian product: $8$ students $\times$ $8$ books $= 64$ rows.
:::
:::

::: exercise Write a join {level=1}
Write a query that lists the title of every book borrowed by a student in form 10A, with the student's first name.
::: solution
```sql
SELECT s.first_name, b.title
FROM loans AS l
JOIN students AS s ON l.student_id = s.student_id
JOIN books    AS b ON l.book_id    = b.book_id
WHERE s.form = '10A';
```

It returns four rows: Amira with *Code of the Lighthouse*, *Midnight at Kestrel Bay* and *The Glass Orchard*, and Finn with *The Silent Orbit* (the order of rows is not fixed without `ORDER BY`).
:::
:::

::: exercise Left join size {level=1 check="13"}
How many rows does `SELECT * FROM students AS s LEFT JOIN loans AS l ON l.student_id = s.student_id;` return? (Enter the number of rows.)
::: solution
By [[#thm-join-rows]]: one row per loan ($12$) plus one for each student with no loans (only Hugo), so $13$.
:::
:::

::: exercise Mystery readers {level=2}
Write a query that lists, once each and in order of surname, the students who have borrowed a mystery book. Explain why `DISTINCT` is needed.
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

The join produces one row per *loan* of a mystery book — four rows — and Amira has borrowed two mysteries, so without `DISTINCT` she would appear twice.
:::
:::

::: exercise Fix the query {level=2}
This query should give each form with the number of loans made by its students, but it gives far too many. Find the mistake and fix it. What should the correct result be?

```sql
SELECT s.form, COUNT(*)
FROM loans AS l, students AS s
GROUP BY s.form;
```
::: solution
There is no condition linking the two tables, so this groups the $96$-row Cartesian product, and each form gets $12 \times$ (number of students in it) rows: 10A, with two students, would report $24$. Add the join condition:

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

The counts add up to $12$, the number of loans — a quick check that the join is right.
:::
:::

::: exercise Same author {level=2 check="12"}
How many rows does this self-join return? (Enter the number of rows.)

```sql
SELECT a.title, b.title
FROM books AS a JOIN books AS b ON a.author = b.author;
```
::: solution
A table can be joined to itself using two aliases. Each book is paired with every book by the same author, *including itself*. J. Moreau and M. Lindqvist have $2$ books each, giving $2 \times 2 = 4$ pairs each; the other four authors have one book each, giving $1$ pair each. Total $4 + 4 + 4 = 12$. This is not a join along a foreign key, so [[#thm-join-rows]] does not apply, and the row count can exceed either table's size.
:::
:::

::: exercise Pairs in the same form {level=3}
Write a self-join that lists every pair of different students in the same form, each pair once. Explain why the condition you use lists each pair once rather than twice, and why it leaves out pairs of a student with themself.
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

With only `a.form = b.form`, the pair Amira–Finn would appear as (Amira, Finn) and as (Finn, Amira), and each student would be paired with themself. Requiring `a.student_id < b.student_id` keeps exactly one order of each pair — the one with the smaller id first — and excludes equal ids. The other forms have one student each, so they give no pairs.
:::
:::

::: exercise ON or WHERE? {level=3}
The librarian wants *every* student listed, with the title of any book they currently have out (blank if none). Compare the two queries below. Which is right, and why do they differ?

```sql
-- Query A
SELECT s.first_name, b.title
FROM students AS s
LEFT JOIN loans AS l ON l.student_id = s.student_id AND l.date_back IS NULL
LEFT JOIN books AS b ON b.book_id = l.book_id
ORDER BY s.student_id, l.loan_id;

-- Query B
SELECT s.first_name, b.title
FROM students AS s
LEFT JOIN loans AS l ON l.student_id = s.student_id
LEFT JOIN books AS b ON b.book_id = l.book_id
WHERE l.date_back IS NULL
ORDER BY s.student_id, l.loan_id;
```
::: solution
Query A is right. It returns nine rows:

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

Query B returns only six: Amira (twice), Ben, Dev, Finn and Hugo. In A, the condition `l.date_back IS NULL` is part of the *matching*: a student's returned loans simply fail to match, and if nothing matches, the left join still keeps the student with `NULL`s. In B, the left join first keeps every loan, and then `WHERE` filters the joined rows: Chloe's only row is her returned loan, whose `date_back` is not `NULL`, so the row is thrown away and Chloe disappears altogether — and so do Ella and Grace. Hugo survives B only by accident: his extra row has `NULL` in *every* loan column, including `date_back`. The rule: with a left join, conditions on the right-hand table that decide *what counts as a match* belong in `ON`; a `WHERE` condition on the right-hand table removes the unmatched rows the left join was meant to keep.
:::
:::
