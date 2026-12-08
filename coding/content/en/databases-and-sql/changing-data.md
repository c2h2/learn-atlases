A library database is never finished. Every day new pupils join, books come back, books go out, a lost book is written off, and at the start of each year every pupil moves up a year. So far we have only *read* data. This chapter is about *changing* it: creating tables with rules that protect the data, adding rows with `INSERT`, changing them with `UPDATE` and removing them with `DELETE`.

Reading data is safe — a wrong `SELECT` gives a wrong answer, and you try again. Changing data is not: a wrong `UPDATE` can overwrite every row of a table in a fraction of a second, and there is no "undo" button unless you have arranged one. So alongside the statements themselves we learn the habits that professionals use: declare **constraints** so that the database refuses bad data, check *which* rows a change will affect before making it, check *how many* it did affect afterwards, and group related changes into **transactions** that either happen completely or not at all.

The examples use the library database. Each one starts from a fresh copy, so run the [[databases-and-sql/select-queries#sec-setup|set-up program]] before each (it deletes and rebuilds `library.db`).

## Creating tables {#sec-create}

`CREATE TABLE` gives a table its name, its columns and their data types, and the rules its data must obey. We met it briefly in [[databases-and-sql/tables-and-keys]]; here is the full picture.

::: definition Constraint {#def-constraint}
A **constraint** is a rule, declared as part of a table's definition, that every row of the table must satisfy. The DBMS checks the constraints whenever a row is inserted or changed, and refuses any change that would break one. The common constraints are:

- `PRIMARY KEY` — the column (or columns) identifying each row: unique and not empty;
- `NOT NULL` — the column must have a value;
- `UNIQUE` — no two rows may have the same value in the column;
- `CHECK (condition)` — the condition must not be false for any row;
- `REFERENCES table(column)` — a foreign key: the value must match a row of the other table;
- `DEFAULT value` — not strictly a rule, but the value used when an `INSERT` does not give one.
:::

A school's after-school clubs make a good example:

```sql
CREATE TABLE clubs (
    club_id   TEXT PRIMARY KEY,
    name      TEXT NOT NULL UNIQUE,
    day       TEXT NOT NULL CHECK (day IN ('Mon', 'Tue', 'Wed', 'Thu', 'Fri')),
    places    INTEGER NOT NULL CHECK (places BETWEEN 1 AND 40),
    room      TEXT DEFAULT 'Library'
);
```

Each constraint records a fact about the school: clubs have short codes, no two clubs share a name, clubs meet on weekdays, a club has between 1 and 40 places, and a club meets in the library unless we say otherwise.

::: example Constraints at work {#ex-constraints}
Create the `clubs` table and try to insert five clubs. Which are stored?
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
        print("ok")
    except sqlite3.IntegrityError as e:
        print("refused:", e)
for row in con.execute("SELECT * FROM clubs"):
    print(row)
```

Output:

```text
ok
ok
refused: UNIQUE constraint failed: clubs.name
refused: CHECK constraint failed: day IN ('Mon', 'Tue', 'Wed', 'Thu', 'Fri')
refused: CHECK constraint failed: places BETWEEN 1 AND 40
('CHESS', 'Chess club', 'Tue', 16, 'B12')
('CODE', 'Code club', 'Thu', 20, 'Library')
```

The code club did not give a room, so it got the default, `'Library'`. The second chess club was refused because its *name* repeats, although its key is new; the robotics club meets on a Saturday; the drama club has no places. Every refusal names the rule that was broken, which makes a helpful error message for the person typing the data.
:::
:::

Constraints are the database's version of the validation rules you met in [[working-with-data/cleaning-data]]. The difference is that a spreadsheet's validation applies only to people typing into that sheet, while a database constraint applies to *every* program and person that changes the table, for ever. A rule that matters should be a constraint.

Two more statements change the structure of tables. `DROP TABLE clubs;` deletes the table and all its data — permanently. `ALTER TABLE` changes an existing table; the form every system supports is adding a column:

```sql
ALTER TABLE loans ADD COLUMN date_due TEXT;
```

Every existing row gets the new column, empty (`NULL`) unless a `DEFAULT` is given.

## Adding rows: INSERT {#sec-insert}

`INSERT` adds new rows. The safest form names the columns it fills:

```sql
INSERT INTO students (first_name, last_name, year, form)
VALUES ('Isla', 'Brennan', 10, '10B');
```

Columns not named get their default, or `NULL`. Naming the columns means the statement still works if columns are later added to the table or reordered, and it lets the database choose the key. In SQLite, a column declared `INTEGER PRIMARY KEY` that is left out is given the next number automatically — one more than the largest key so far. Most other systems do the same with `AUTO_INCREMENT` (MySQL) or `GENERATED ALWAYS AS IDENTITY` (standard SQL). Several rows can be inserted at once by listing several bracketed rows after `VALUES`, separated by commas, as the set-up program does.

::: example A new pupil borrows a book {#ex-insert}
Isla Brennan joins 10B and immediately borrows *Atlas of Lost Cities* (book 108). Add her and her loan from Python, letting the database choose both keys.
::: solution
After an `INSERT`, the cursor's `lastrowid` holds the key the database chose. We use Isla's new key as the foreign key of her loan.

```python
import sqlite3

con = sqlite3.connect("library.db")
cur = con.execute("INSERT INTO students (first_name, last_name, year, form) VALUES (?, ?, ?, ?)",
                  ("Isla", "Brennan", 10, "10B"))
print("new student_id:", cur.lastrowid)
cur = con.execute("INSERT INTO loans (student_id, book_id, date_out) VALUES (?, ?, ?)",
                  (cur.lastrowid, 108, "2026-10-12"))
print("new loan_id:", cur.lastrowid)
con.commit()
print(con.execute("SELECT * FROM loans WHERE loan_id = ?", (cur.lastrowid,)).fetchone())
```

Output:

```text
new student_id: 9
new loan_id: 13
(13, 9, 108, '2026-10-12', None)
```

There were 8 students and 12 loans, so the new keys are 9 and 13. `date_back` was not given, so it is `NULL`: the book is out. `con.commit()` makes the changes permanent — more on this in [[#sec-transactions]]. *Atlas of Lost Cities* is no longer the never-borrowed book, so the never-borrowed-books query in [[databases-and-sql/joins#sec-outer|the chapter on joins]] would now return nothing.
:::
:::

## Changing rows: UPDATE {#sec-update}

`UPDATE` changes values in existing rows:

```sql
UPDATE table
SET column1 = value1, column2 = value2
WHERE condition;
```

The `WHERE` clause is exactly the one you know from `SELECT`; it chooses the rows to change. Every row for which it is true is changed — one row, many rows, or none. The new value may be an expression using the row's old values: `SET year = year + 1` adds one to each chosen row's year.

::: example Returning a book {#ex-update}
Amira returns *Midnight at Kestrel Bay* (loan 3) on 14 October. Record the return, and make sure that the same return cannot accidentally be recorded twice.
::: solution
```python
import sqlite3

con = sqlite3.connect("library.db")
cur = con.execute("UPDATE loans SET date_back = ? WHERE loan_id = ? AND date_back IS NULL",
                  ("2026-10-14", 3))
print("rows changed:", cur.rowcount)
cur = con.execute("UPDATE loans SET date_back = ? WHERE loan_id = ? AND date_back IS NULL",
                  ("2026-10-15", 3))
print("rows changed:", cur.rowcount)
con.commit()
print(con.execute("SELECT loan_id, date_out, date_back FROM loans WHERE loan_id = 3").fetchone())
```

Output:

```text
rows changed: 1
rows changed: 0
(3, '2026-09-14', '2026-10-14')
```

`rowcount` reports how many rows the statement changed. The first update finds loan 3 still out and changes it. The second — perhaps a volunteer scanning the same book again the next day — finds no row with `loan_id = 3 AND date_back IS NULL`, so it changes nothing and the original date survives. The extra condition makes the update safe to repeat, and the `0` tells the program to warn the volunteer.
:::
:::

::: example Working out due dates {#ex-alter-update}
Add a `date_due` column to `loans`, set it to 14 days after `date_out` for every loan, and list the loans that are still out or were returned late.
::: solution
SQLite's `date` function does date arithmetic on `YYYY-MM-DD` text: `date('2026-09-14', '+14 days')` is `'2026-09-28'`.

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

Here an `UPDATE` without `WHERE` is exactly right: we *want* every row changed, and each row's due date is calculated from its own `date_out`. Loans 2 and 4 came back late; the other five are still out (whether they are overdue depends on today's date).
:::
:::

What the `UPDATE` does to each row is the same as a loop over the rows with an `if` for the `WHERE` condition. Here is `UPDATE books SET pages = pages + 10 WHERE genre = 'Science'` written as such a loop:

::: widget tracer
code: genres = ["Science fiction", "History", "Mystery", "Science", "Fantasy", "Science"] | pages = [320, 410, 280, 150, 512, 220] | changed = 0 | for i in range(len(genres)): |     if genres[i] == "Science": |         pages[i] = pages[i] + 10 |         changed = changed + 1 | print(pages) | print("rows changed:", changed)
vars: i; changed; pages
caption: Step through and watch only positions 3 and 5 of `pages` change, and `changed` count them — that is `rowcount`. Now imagine deleting the `if` line (and moving the next two lines left): every book would gain 10 pages. That is what an `UPDATE` with a forgotten `WHERE` does.
:::

## Removing rows: DELETE {#sec-delete}

`DELETE FROM table WHERE condition;` removes every row for which the condition is true. Without `WHERE`, it removes every row of the table — the table itself remains, empty.

Two things make deleting less simple than it looks. First, deleted data is gone: if the library deletes old loans, it can no longer answer "how often has this book been borrowed?". Many systems therefore never delete business records; they mark them instead (a `date_back`, an `active` flag, a `left_school` date). Second, other rows may refer to the one being deleted. With foreign keys enforced, SQLite refuses to delete Finn (student 6), because loan 8 refers to him: the error is `FOREIGN KEY constraint failed`. Deleting Hugo (student 8), who has no loans, succeeds. [[databases-and-sql/integrity-and-privacy]] shows how a foreign key can instead be declared to delete the children too (`ON DELETE CASCADE`) — a convenience that needs great care.

::: quiz
On a fresh copy of the library, how many rows does `DELETE FROM loans WHERE date_back < '2026-10-01';` delete?
- [ ] 2
- [x] 3
- [ ] 8
- [ ] 12
::: solution
Loans 1 (returned 2026-09-12), 2 (2026-09-20) and 5 (2026-09-29) were returned before 1 October. Loans 4, 7, 9 and 11 were returned later. The five loans still out have `date_back` `NULL`, and `NULL < '2026-10-01'` is unknown, not true, so they are not deleted. That is lucky here; if the aim had been "delete everything except recent returns", the `NULL` rows would have been missed.
:::
:::

::: warning The missing WHERE
`UPDATE loans SET date_back = '2026-10-16';` was meant to record one return. Without a `WHERE` clause it marks *every* loan as returned on 16 October, overwriting the real return dates of seven loans and losing them for ever. `DELETE FROM students;` empties the whole table. Both run instantly, without a question or a warning. Professionals guard against this in three ways:

1. Write the `WHERE` clause first, as a `SELECT`, and check that it returns exactly the rows you mean.
2. After the change, check the number of rows affected (`rowcount` in Python; `changes()` in SQLite).
3. Make the change inside a transaction, so that a wrong result can be rolled back before it is committed.

Some database tools refuse an `UPDATE` or `DELETE` without `WHERE` unless you confirm it, for exactly this reason.
:::

## Transactions {#sec-transactions}

Many real changes need several statements. Returning a late book means recording the return *and* recording a fine. Moving a pupil from one club to another means removing one membership, adding another, and adjusting both clubs' places. If the program crashes, the power fails or a constraint is broken halfway through, the database must not be left with only half the change: a fine for a book that is still recorded as out, or a pupil who has left one club but not joined the other.

::: definition Transaction {#def-transaction}
A **transaction** is a sequence of database operations that is treated as one indivisible unit. It ends either with **commit**, which makes all of its changes permanent together, or with **rollback**, which undoes all of them, leaving the database exactly as it was before the transaction began.
:::

Database systems promise four properties of transactions, known by their initials as **ACID**:

- **Atomicity** — all of a transaction happens, or none of it does.
- **Consistency** — a transaction takes the database from one state that satisfies every constraint to another; if any constraint would be broken, the transaction fails.
- **Isolation** — transactions running at the same time do not see each other's half-finished changes; the result is as if they had run one after another.
- **Durability** — once a transaction is committed, its changes survive a crash or power cut. (The DBMS writes them to permanent storage, usually through a log, before reporting success.)

Atomicity is easiest to picture with a small example away from databases. A shop order asks for one of each of three items; the third is out of stock. The program below makes a copy of the stock levels first, takes one of each, and restores the copy if anything went below zero:

::: widget tracer
code: stock = [3, 1, 0] | backup = list(stock) | ok = True | for i in [0, 1, 2]: |     stock[i] = stock[i] - 1 |     if stock[i] < 0: |         ok = False | if not ok: |     stock = backup | print(stock, ok)
vars: i; stock; backup; ok
caption: Step through. After the loop, `stock` is `[2, 0, -1]` — a half-done order that left an impossible stock level. Because `ok` is false, the copy is restored and the stock ends as it began. A transaction's rollback does this for you, however many statements and tables are involved.
:::

In SQL the usual statements are `BEGIN` (start a transaction), `COMMIT` and `ROLLBACK`. Python's `sqlite3` module starts a transaction automatically before the first `INSERT`, `UPDATE` or `DELETE`, so a program only has to finish it: `con.commit()` or `con.rollback()`. Even more convenient is `with con:`, which commits if the block finishes normally and rolls back if an exception escapes from it.

::: algorithm Making a change safely {#alg-safe-change}
```text
1. Write the WHERE condition as a SELECT; check the rows it returns.
2. Start a transaction.
3. Run the INSERT, UPDATE or DELETE statements.
4. Check the number of rows each affected, and any error.
5. If everything is as expected, COMMIT; otherwise ROLLBACK.
```
:::

::: example Undoing a mistake {#ex-rollback}
A volunteer runs the `UPDATE` with the missing `WHERE` from the warning above. Show that `rollback()` undoes it, provided it has not been committed.
::: solution
```python
import sqlite3

con = sqlite3.connect("library.db")
cur = con.execute("UPDATE loans SET date_back = '2026-10-16'")      # oops: no WHERE
print("rows changed:", cur.rowcount)
print("still out:", con.execute("SELECT COUNT(*) FROM loans WHERE date_back IS NULL").fetchone()[0])
con.rollback()                                                      # undo
print("still out:", con.execute("SELECT COUNT(*) FROM loans WHERE date_back IS NULL").fetchone()[0])
```

Output:

```text
rows changed: 12
still out: 0
still out: 5
```

`rowcount` of $12$ instead of the expected $1$ is the alarm bell (step 4 of [[#alg-safe-change]]). Inside the transaction, the program sees its own change — no loans are out. After `rollback()`, the five loans are out again and the old return dates are back. Had the program called `commit()` first, the damage would have been permanent, and only a backup could repair it. The flip side: if a program changes data and ends *without* `commit()`, its changes are rolled back too — a common reason for "my INSERT worked but the data isn't there".
:::
:::

::: example Returning a late book {#ex-transaction}
Returning a late book means two changes: set the loan's `date_back` and add a row to a new `fines` table. Write a function that does both in one transaction, and show what happens when the second change breaks a constraint.
::: solution
```python
import sqlite3

con = sqlite3.connect("library.db")
con.execute("""CREATE TABLE fines (
                 fine_id INTEGER PRIMARY KEY,
                 loan_id INTEGER NOT NULL REFERENCES loans(loan_id),
                 amount  INTEGER NOT NULL CHECK (amount > 0))""")   # in pence
con.commit()

def return_late(loan_id, date, pence):
    try:
        with con:                  # one transaction: commit if all succeed, else roll back
            con.execute("UPDATE loans SET date_back = ? WHERE loan_id = ?", (date, loan_id))
            con.execute("INSERT INTO fines (loan_id, amount) VALUES (?, ?)", (loan_id, pence))
        print("loan", loan_id, "returned, fine", pence, "pence")
    except sqlite3.IntegrityError as e:
        print("loan", loan_id, "not changed:", e)

return_late(8, "2026-10-20", 50)
return_late(10, "2026-10-20", 0)
for row in con.execute("SELECT loan_id, date_back FROM loans WHERE loan_id IN (8, 10)"):
    print(row)
print(con.execute("SELECT * FROM fines").fetchall())
```

Output:

```text
loan 8 returned, fine 50 pence
loan 10 not changed: CHECK constraint failed: amount > 0
(8, '2026-10-20')
(10, None)
[(1, 8, 50)]
```

For loan 8 both statements succeed and are committed together. For loan 10, the `UPDATE` succeeds, but the fine of $0$ breaks `CHECK (amount > 0)`; the exception leaves the `with` block, which rolls back the whole transaction — including the `UPDATE` that had worked. Loan 10 is still out, and there is no fine. Without the transaction, the loan would have been marked returned with no fine recorded. Money is stored as a whole number of pence, which avoids the rounding problems of floating point.
:::
:::

::: quiz
A program runs an `INSERT` and an `UPDATE` inside `with con:`. The `UPDATE` raises an error. What is in the database afterwards?
- [ ] The inserted row, but not the update
- [ ] Neither, and the program carries on as if nothing had happened
- [x] Neither change; the error is passed on to the code around the `with` block
- [ ] Both, because the `INSERT` was already committed
::: solution
`with con:` rolls back the whole transaction when an exception leaves the block, so the `INSERT` is undone too, and the exception continues outward — which is why [[#ex-transaction]] catches it with `try … except`.
:::
:::

Isolation matters when many users share one database, as on a website. If two volunteers each read "1 copy available" and each lend it, there is a problem only if their transactions interleave. Databases prevent this with **locks**: a transaction that is changing data stops other transactions from changing — and, depending on settings, from reading — the same data until it commits. SQLite locks the whole database file while writing, which is simple and fine for one application; client–server systems lock individual rows so that thousands of transactions can run at once. [[databases-and-sql/integrity-and-privacy]] returns to concurrency.

::: history Transactions and ACID
The idea of the transaction grew out of airline reservation and banking systems of the 1960s and 1970s, where losing half of a booking or half of a money transfer was unacceptable. Jim Gray, working at IBM on System R and later at Tandem Computers, developed much of the theory and practice of transactions — logging, locking and recovery — and received the Turing Award for it in 1998. The name ACID was coined by Theo Härder and Andreas Reuter in a 1983 paper, building on Gray's description of atomicity, consistency and durability, and it has been the standard checklist for a reliable database ever since.
:::

## Where this leads {#sec-next}

You can now build and maintain a database with SQL. [[databases-and-sql/database-design]] decides *which* tables to create in the first place, and [[databases-and-sql/normalisation]] explains how a good design makes updates touch one row instead of many. [[databases-and-sql/integrity-and-privacy]] brings constraints, referential integrity, transactions and concurrency together, and adds the other half of protecting data: deciding who may change it, and keeping attackers from changing it at all.

::: summary
- `CREATE TABLE` declares columns, types and constraints: `PRIMARY KEY`, `NOT NULL`, `UNIQUE`, `CHECK`, `REFERENCES` and `DEFAULT`. The DBMS refuses any change that breaks a constraint.
- `INSERT INTO t (columns) VALUES (…)` adds rows; name the columns, and let the database choose surrogate keys (`lastrowid` in Python).
- `UPDATE t SET … WHERE …` changes every row the condition chooses; `DELETE FROM t WHERE …` removes them. Without `WHERE`, every row is affected.
- Check the rows a change will affect with a `SELECT` first, and the number it did affect (`rowcount`) afterwards.
- A transaction groups changes so that all or none happen: `COMMIT` keeps them, `ROLLBACK` undoes them. Transactions are atomic, consistent, isolated and durable (ACID).
- In Python, changes are not permanent until `con.commit()`; `with con:` commits on success and rolls back on an exception.
:::

## Exercises

::: exercise A new book {level=1}
Write an `INSERT` statement that adds the book *Tides of Glass* by H. Tanaka, a fantasy novel of 288 pages published in 2024, letting the database choose its `book_id`. What `book_id` will SQLite give it in a fresh library?
::: solution
```sql
INSERT INTO books (title, author, genre, published, pages)
VALUES ('Tides of Glass', 'H. Tanaka', 'Fantasy', 2024, 288);
```

The largest `book_id` so far is $108$, so SQLite gives it $109$.
:::
:::

::: exercise Moving up {level=1 check="6"}
At the start of a new school year, the school runs `UPDATE students SET year = year + 1 WHERE year < 12;` on a fresh library. How many rows does it change? (Enter the number of rows.)
::: solution
Pupils in Years 10 and 11 move up: Amira, Chloe and Finn (10), Ben, Ella and Hugo (11) — $6$ rows. Dev and Grace in Year 12 are unchanged. (A real school would also update `form`, and Year 12 pupils would move to Year 13 or leave — the `WHERE` clause records a decision someone has to make.)
:::
:::

::: exercise What does it do? {level=1}
Describe exactly what each statement does to a fresh library database.

1. `DELETE FROM loans WHERE student_id = 4;`
2. `DELETE FROM loans;`
3. `DROP TABLE loans;`
::: solution
1. Deletes Dev's three loans (5, 9 and 12), leaving 9 loans.
2. Deletes all 12 loans; the `loans` table still exists, empty, and new loans can be added to it.
3. Deletes the `loans` table itself, structure and data; any query mentioning `loans` now fails with `no such table: loans`.
:::
:::

::: exercise Which are stored? {level=2 check="2"}
The `clubs` table of [[#ex-constraints]] already contains the chess and code clubs. These five rows are then inserted, each in its own `try` block. How many are stored? (Enter the number of rows stored.)

```text
('ART',   'Art club', 'Fri', 25, NULL)
('ART2',  'Art club', 'Mon', 10, 'A1')
('MUSIC', 'Music',    'mon', 30, 'M1')
('CODE',  'Coding 2', 'Wed', 15, 'C2')
('BAND',  'Band',     'Wed', 40, 'M1')
```
::: solution
- `ART` is stored. Its `room` is `NULL`, *not* `'Library'`: a default is used only when the column is left out of the `INSERT`, not when `NULL` is given explicitly, and `room` has no `NOT NULL` rule.
- `ART2` is refused: the name `'Art club'` is already used (`UNIQUE`).
- `MUSIC` is refused: `'mon'` is not in the list, because text comparison is case-sensitive.
- `CODE` is refused: the key is already used.
- `BAND` is stored: `BETWEEN 1 AND 40` includes $40$.

So $2$ rows are stored.
:::
:::

::: exercise Overdue books {level=2 check="3"}
After the due dates of [[#ex-alter-update]] have been added, how many loans are overdue on 15 October 2026 — still out and due before that date? Write the query, then enter the number of loans.
::: solution
```sql
SELECT loan_id FROM loans
WHERE date_back IS NULL AND date_due < '2026-10-15';
```

Of the five loans still out, loan 3 was due on 28 September, loan 6 on 6 October and loan 8 on 12 October — all overdue. Loans 10 (due 16 October) and 12 (due 23 October) are not yet overdue. The answer is $3$.
:::
:::

::: exercise The disappearing data {level=2}
This program reports `1` row changed, but when the librarian opens the database afterwards, the change is not there. Explain, and fix it.

```python
import sqlite3

con = sqlite3.connect("library.db")
cur = con.execute("UPDATE students SET form = '10C' WHERE student_id = 1")
print(cur.rowcount)
con.close()
```
::: solution
The `UPDATE` ran inside a transaction that Python's `sqlite3` module started automatically, and the program closed the connection without committing it, so the change was rolled back. Add `con.commit()` before `con.close()`, or put the update inside `with con:`, which commits when the block ends without an error:

```python
with con:
    cur = con.execute("UPDATE students SET form = '10C' WHERE student_id = 1")
print(cur.rowcount)
con.close()
```
:::
:::

::: exercise Design a results table {level=3}
Write a `CREATE TABLE` statement for exam results. Each result records a student (who must exist in `students`), a subject, an exam series such as `'2027-06'`, a mark from 0 to 100, and a grade from 1 to 9 (or `'U'`). A student can sit each subject once per series. Then give one `INSERT` that each constraint would refuse.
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

Refused inserts (with foreign keys switched on):

- `(99, 'Maths', '2027-06', 70, '7')` — no student 99 (foreign key).
- `(1, 'Maths', '2027-06', 105, '9')` — mark out of range (`CHECK`).
- `(1, 'Maths', '2027-06', 70, 'A')` — not a valid grade (`CHECK`).
- `(1, 'Maths', '2027-06', 70, '7')` twice — the second repeats the composite key.
- `(1, 'Maths', '2027-06', NULL, '7')` — no mark (`NOT NULL`).

The grade is text because it includes `'U'`. A stricter design might also check that the grade matches the mark, but grade boundaries change every year, so that rule belongs in a separate table of boundaries rather than in a fixed `CHECK`.
:::
:::

::: exercise Moving between clubs {level=3}
A table `clubs(club_id, places_left)` has `CHECK (places_left >= 0)`, and `members(student_id, club_id)` records memberships. Write a Python function `move(student, old, new)` that moves a student from one club to another in a single transaction — delete the old membership, give the old club a place back, add the new membership, take a place from the new club — and prints whether the move happened. Test it with clubs CHESS (3 places left), CODE (1) and DRAMA (0), students 1 and 2 in CHESS, by moving student 1 to DRAMA and then to CODE.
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
        print("moved", student, "from", old, "to", new)
    except sqlite3.IntegrityError as e:
        print("move cancelled:", e)

move(1, "CHESS", "DRAMA")
move(1, "CHESS", "CODE")
print(con.execute("SELECT * FROM clubs").fetchall())
print(con.execute("SELECT * FROM members ORDER BY student_id").fetchall())
```

Output:

```text
move cancelled: CHECK constraint failed: places_left >= 0
moved 1 from CHESS to CODE
[('CHESS', 4), ('CODE', 0), ('DRAMA', 0)]
[(1, 'CODE'), (2, 'CHESS')]
```

The move to DRAMA gets three statements in before the fourth would make `places_left` equal to $-1$; the `CHECK` constraint refuses it and the transaction rolls back, so student 1 is still in CHESS and CHESS still has 3 places. The move to CODE succeeds completely. Without the transaction, the failed move would have left student 1 in DRAMA, out of CHESS, with DRAMA's places wrong — an inconsistent state that no single statement created. (A complete version would also check that the `DELETE` removed exactly one row, so that a student who was not in `old` cannot be "moved".)
:::
:::
