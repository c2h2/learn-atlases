The library database now holds the names, forms and reading history of every pupil in the school. That makes it useful — and it makes it something to look after. Four different things can go wrong with it. The data can become *wrong*: a loan for a pupil who does not exist, a book returned before it was borrowed. It can be *lost*: a disk fails, a careless `DELETE` runs, the building floods. It can be *seen by the wrong people*: a volunteer browsing classmates' reading, an attacker copying the whole table. And it can be *used in ways the pupils never agreed to*.

This chapter brings together the ways databases and the people who run them guard against each of these. **Integrity** keeps data correct, with validation, constraints, referential integrity and transactions — and with care when many users change the same data at once. **Security** keeps data from the wrong people, with access control and, for programs, parameterised queries that defeat **SQL injection**. **Backups** keep data from being lost. And **data protection law** sets out what organisations may collect and keep about people in the first place. All examples run on your own copy of the library database, or on small databases created in memory.

## Keeping data correct {#sec-integrity}

::: definition Data integrity {#def-integrity}
**Data integrity** is the accuracy, completeness and consistency of data over its whole life. A relational DBMS enforces three kinds of integrity:

- **entity integrity** — every row has a primary key that is unique and not `NULL`;
- **referential integrity** — every foreign key refers to an existing row ([[databases-and-sql/tables-and-keys#def-referential-integrity]]);
- **domain integrity** — every value is of the right type and satisfies the column's rules (`NOT NULL`, `CHECK`, `UNIQUE`).
:::

The constraints of [[databases-and-sql/changing-data#sec-create|Changing data]] are how these are declared. But a DBMS can only check what it has been told, and only that data is *possible*, not that it is *true*. Two everyday techniques work before data reaches the database:

- **Validation** checks that data is *reasonable*: present, of the right type, in range, in the right format (a form must look like `10A`, a date must be a real date). Validation can be done by the program that collects the data and again by the database's constraints. It cannot tell that "10B" was typed where "10A" was meant.
- **Verification** checks that data is *the same as its source*: typing it twice and comparing (double entry, as with a new password), or reading it back to the person it came from ("Is your date of birth 4 March 2011?"). It catches the mistakes validation cannot.

### What happens when a parent row is deleted

Referential integrity says a loan must not point at a missing student. So what should happen when someone deletes a student who still has loans? The database cannot guess, so the designer declares a **referential action** on each foreign key:

| action | when the parent row is deleted |
|---|---|
| `ON DELETE RESTRICT` (or `NO ACTION`, the default) | refuse the deletion while child rows exist |
| `ON DELETE CASCADE` | delete the child rows too |
| `ON DELETE SET NULL` | keep the child rows, setting their foreign key to `NULL` |

There is a matching `ON UPDATE` for when a parent's key changes — one more reason to choose keys that never change.

::: example Restrict or cascade? {#ex-cascade}
A pupil's loans are records the library must keep, but their club memberships mean nothing once they have left. Declare the foreign keys accordingly and try deleting two pupils.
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
        print("deleted student", sid)
    except sqlite3.IntegrityError as e:
        print("student", sid, "not deleted:", e)
print(con.execute("SELECT * FROM memberships").fetchall())
```

Output:

```text
student 1 not deleted: FOREIGN KEY constraint failed
deleted student 2
[(1, 'CHESS')]
```

Amira has a loan, and `RESTRICT` protects it: her deletion is refused, and her membership stays. Ben has no loans, so he can be deleted, and `CASCADE` removes his two memberships with him; only Amira's chess membership is left. The choice of action is a design decision about what the data *means*.
:::
:::

::: warning Cascades go further than you think
`ON DELETE CASCADE` is convenient, and dangerous: if `loans` cascaded from `students`, and `fines` cascaded from `loans`, deleting one student would silently delete their loans and every fine on them — history the library is required to keep. Cascades can chain through many tables, and a single mistaken `DELETE` can remove thousands of rows. Use `CASCADE` only for child rows that genuinely have no meaning without their parent, and prefer `RESTRICT` (with a deliberate clean-up) everywhere else.
:::

### Many users at once

A database shared by many users must cope with changes that happen at the same moment. The classic failure is the **lost update**. Two pupils book the last place on a museum trip at the same time. Each one's program *reads* the number of places (1), sees that it is positive, and *writes* back one less (0). Both bookings succeed; the trip is overbooked, and one of the two updates has been lost — the second overwrote the first without seeing it.

::: widget tracer
code: places = 1 | a_seen = places | b_seen = places | if a_seen > 0: |     places = a_seen - 1 |     print("A booked") | if b_seen > 0: |     places = b_seen - 1 |     print("B booked") | print("places left:", places)
vars: places; a_seen; b_seen
caption: Two users' programs interleaved: both read `places` before either writes. Step through and watch both `if` conditions use a stale copy. Both pupils are told they are booked, yet `places` ends at 0, not −1 — the database never even saw that it was asked for two places. Now imagine the second read happening *after* the first write: the second user would see 0 and be refused.
:::

::: example A lost update, and the fix {#ex-lost-update}
Show the lost update with two connections to the same SQLite file, then fix it.
::: solution
`isolation_level=None` makes each connection commit every statement at once, like two separate users clicking at the same moment.

```python
import sqlite3

setup = sqlite3.connect("trip.db")
setup.execute("DROP TABLE IF EXISTS trips")
setup.execute("CREATE TABLE trips (trip_id TEXT PRIMARY KEY, places INTEGER CHECK (places >= 0))")
setup.execute("INSERT INTO trips VALUES ('MUSEUM', 1)")
setup.commit()

a = sqlite3.connect("trip.db", isolation_level=None)     # two users, each committing
b = sqlite3.connect("trip.db", isolation_level=None)     # every statement at once

# Unsafe: read, decide in Python, then write back
a_seen = a.execute("SELECT places FROM trips WHERE trip_id = 'MUSEUM'").fetchone()[0]
b_seen = b.execute("SELECT places FROM trips WHERE trip_id = 'MUSEUM'").fetchone()[0]
if a_seen > 0:
    a.execute("UPDATE trips SET places = ? WHERE trip_id = 'MUSEUM'", (a_seen - 1,))
    print("A booked")
if b_seen > 0:
    b.execute("UPDATE trips SET places = ? WHERE trip_id = 'MUSEUM'", (b_seen - 1,))
    print("B booked")
print("places left:", a.execute("SELECT places FROM trips").fetchone()[0])

# Safe: one statement that checks and changes together
a.execute("UPDATE trips SET places = 1")
for user, con in [("A", a), ("B", b)]:
    cur = con.execute("UPDATE trips SET places = places - 1 "
                      "WHERE trip_id = 'MUSEUM' AND places > 0")
    print(user, "booked" if cur.rowcount == 1 else "is told the trip is full")
print("places left:", a.execute("SELECT places FROM trips").fetchone()[0])
```

Output:

```text
A booked
B booked
places left: 0
A booked
B is told the trip is full
places left: 0
```

In the unsafe version, the decision is made in Python on a value that may already be out of date. In the safe version, the check (`places > 0`) and the change (`places - 1`) are one SQL statement, which the DBMS carries out as a single atomic step while holding a lock, so the second user's statement sees the first one's result and matches no row. `rowcount` tells each program which happened. When the check and the change need several statements, the same effect is achieved by putting them in one transaction, so that the DBMS's locks keep other users out until it commits ([[databases-and-sql/changing-data#sec-transactions]]).
:::
:::

Every transaction moves through a few states, whatever happens inside it. The DBMS's job is to make sure each one ends in exactly one of two places: **committed** (all of its changes kept) or **aborted** (none of them).

::: widget fsm
states: A=Active; P=Partially committed; C=Committed; F=Failed; X=Aborted
start: A
accept: C
transitions: A,read,A; A,write,A; A,end,P; A,error,F; P,commit,C; P,error,F; F,rollback,X
input: read write write end commit
caption: The life of a transaction. It stays *Active* while it reads and writes; at its last statement it is *Partially committed* — finished, but its changes are not yet safely on disk. Only when they are does it become *Committed*. Step through the input, then use the buttons to try `read write error rollback`: a failure at any point before commit leads to *Aborted*, with every change undone. There is no arrow out of Committed or Aborted.
:::

## Who may see and change what {#sec-access}

A school's database is used by many people with different needs: pupils, library volunteers, librarians, teachers, the office, the IT technician. Most of them should see only part of the data, and change even less.

::: definition Least privilege {#def-least-privilege}
The **principle of least privilege** says that every user and every program should be given only the access they need to do their job, and no more. Access is granted on specific tables (or columns, or views) and for specific operations: reading (`SELECT`), adding (`INSERT`), changing (`UPDATE`) or deleting (`DELETE`).
:::

Client–server systems such as PostgreSQL and MySQL have user accounts and **roles** (groups of permissions), managed with the SQL statements `GRANT` and `REVOKE`. In standard SQL:

```sql
CREATE ROLE volunteer;
GRANT SELECT ON books TO volunteer;
GRANT SELECT, INSERT, UPDATE ON loans TO volunteer;
REVOKE UPDATE ON loans FROM volunteer;
```

A volunteer can then look up books and record loans but not change them, and cannot read the `students` table at all. SQLite has no user accounts: a SQLite database is a file, and whoever can open the file can do anything to it. It relies on the operating system's file permissions, and on the application to check who is asking — which is why the application server in [[databases-and-sql/why-databases#ex-web-request]] checked that loan 6 belonged to Ben before renewing it.

A **view** is a stored query that can be used like a table. It is a neat way to give people only the columns and rows they need:

::: example A view for volunteers {#ex-view}
Volunteers shelving returned books need to see which titles are out and since when, but not who borrowed them. Create a view that hides the borrower.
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

Output:

```text
('Midnight at Kestrel Bay', '2026-09-14', 1)
('A Short Guide to Stars', '2026-09-22', 1)
('The Silent Orbit', '2026-09-28', 1)
('The Glass Orchard', '2026-10-02', 1)
('A Short Guide to Stars', '2026-10-09', 1)
```

The view contains no student columns at all. In a system with permissions, volunteers would be granted `SELECT` on `shelf_view` and nothing on `loans` or `students`. A view stores no data of its own: each query on it runs the underlying join on the current data, so it is never out of date. `l.date_back IS NULL` is a condition used as a value — `1` for true, `0` for false.
:::
:::

## SQL injection {#sec-injection}

Programs build SQL statements that include values typed by users: a surname to search for, a book title, a password. If a program builds the statement by *pasting the user's text into the SQL*, the text can change the statement's structure. This is **SQL injection**, for many years one of the most common causes of serious data breaches.

::: definition SQL injection {#def-sql-injection}
**SQL injection** is a flaw in a program that inserts untrusted input directly into the text of an SQL statement, so that input containing SQL syntax (quotes, keywords, operators) is run as part of the statement rather than treated as a value. It can let a user read, change or delete data they should not be able to.
:::

Here is the flaw in a small program of our own, searching our own copy of the library. The function shows the SQL it builds before running it.

::: example How pasting input goes wrong {#ex-injection}
Run the unsafe search for three surnames: `Khan`, `O'Brien` and `x' OR '1'='1`.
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
        print("rows:", len(find_unsafe(typed)))
    except sqlite3.Error as e:
        print("error:", e)
```

Output:

```text
SELECT first_name, last_name, form FROM students WHERE last_name = 'Khan'
rows: 1
SELECT first_name, last_name, form FROM students WHERE last_name = 'O'Brien'
error: near "Brien": syntax error
SELECT first_name, last_name, form FROM students WHERE last_name = 'x' OR '1'='1'
rows: 8
```

`Khan` works. `O'Brien` — an ordinary Irish surname — breaks the program: its apostrophe ends the quoted text early, and SQLite cannot make sense of `Brien'`. The third input was typed to fit the quotes exactly: the condition becomes `last_name = 'x' OR '1'='1'`, and since `'1'='1'` is true for every row, the search returns all eight pupils. A search box meant to find one pupil has listed the whole school. In a login form, the same mistake can let someone in without a password; with other inputs, data can be changed or deleted. The lesson is not the particular input but the principle: **the user's text became part of the program**.
:::
:::

The defence is simple and complete: never build SQL by pasting values into it. Use **parameterised queries** (also called *prepared statements*), in which the SQL contains placeholders and the values are sent separately.

::: theorem Parameterised queries prevent injection {#thm-parameters}
If every value supplied by a user reaches the DBMS as a parameter bound to a placeholder (`?` in Python's `sqlite3`), then no input can change the structure of the SQL statement; it can only change the value that is compared or stored.
:::

::: proof
With a placeholder, the DBMS receives the statement text *first*, with `?` where each value will go, and **parses** it — works out its structure: which table, which columns, which conditions joined by which operators. The structure is fixed at that moment, before any user value has been seen. The values are then supplied separately, as data, and each is used only where its placeholder stands, as one complete value. Since a value is never parsed as SQL, quotes, keywords and operators inside it are just characters in a string. Whatever the user types, the statement remains "find rows whose `last_name` equals this one string".
:::

::: example The safe search {#ex-safe}
Rewrite the search with a placeholder and run the same three inputs.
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

Output:

```text
'Khan' -> [('Amira', 'Khan', '10A')]
"O'Brien" -> []
"x' OR '1'='1" -> []
```

Amira is found as before. `O'Brien` no longer causes an error: it is simply a surname with no match. The third input is now a strange surname that nobody has, so it finds nothing. The program is shorter than the unsafe one, faster when run repeatedly, and correct for every input — which is why every example in this course has used `?` since [[databases-and-sql/select-queries#sec-python|the chapter on SELECT queries]].
:::
:::

::: warning Do not try to "clean" the input yourself
It is tempting to fix injection by removing or doubling quotes in the input. Home-made escaping is easy to get wrong — there are other characters and encodings to think of, and one forgotten call anywhere in a program reopens the hole — and it still mangles legitimate names like O'Brien. Use parameters for every value, every time. Validation of input (a form must look like `10A`) is still worth doing, as a second layer, and least privilege is a third: a search page's database account that can only `SELECT` from `books` cannot delete anything, even if a mistake slips through. Placeholders stand for *values* only; if a program must choose a table or column name at run time, it should pick it from a fixed list in the program, never take it from the user.
:::

## Backups and recovery {#sec-backups}

Integrity rules and transactions protect against bad changes, but not against a failed disk, a stolen laptop, ransomware that encrypts every file, or an `UPDATE` that was committed before anyone noticed it was wrong. For those, the only remedy is a **backup**: a copy of the data, taken regularly and kept somewhere else.

- A **full backup** copies everything; an **incremental backup** copies only what changed since the previous backup, which is quicker but needs every increment to restore.
- Backups should be kept **off-site** (or in a different cloud region), so that one fire or one ransomware attack cannot destroy both the data and its copies. A common rule of thumb is *3-2-1*: three copies, on two different kinds of storage, one of them off-site.
- A backup must be **consistent**: copying a database file while transactions are writing to it can capture half a transaction. DBMSs provide their own backup tools for this.
- A backup that has never been **restored in a test** is a hope, not a backup. Organisations practise restoring, and decide in advance how much recent data they could afford to lose and how long they could be without the system.

::: example Backing up SQLite from Python {#ex-backup}
Make a consistent backup of `library.db` and check that the copy is sound.
::: solution
```python
import sqlite3

live = sqlite3.connect("library.db")
copy = sqlite3.connect("library-backup-2026-10-20.db")
live.backup(copy)                       # a consistent copy, even while the database is in use
copy.close()

check = sqlite3.connect("library-backup-2026-10-20.db")
print(check.execute("PRAGMA integrity_check").fetchone()[0])
print(check.execute("SELECT COUNT(*) FROM loans").fetchone()[0], "loans in the backup")
```

Output:

```text
ok
12 loans in the backup
```

`backup` copies the database page by page using SQLite's own locking, so the copy is a consistent snapshot. `PRAGMA integrity_check` asks SQLite to check the copy's internal structure, and counting rows is a quick test that the data is really there. A real system would run this on a schedule, name each copy by date, keep several generations, and send copies off-site. Note that a backup is also personal data: it must be protected as carefully as the live database, and deleted when it is no longer needed.
:::
:::

## Data protection {#sec-law}

So far we have asked how to keep data correct and safe. A different question comes first: *should* we hold this data at all? Personal data — any information about an identifiable living person — is protected by law in most countries. In the UK it is governed by the UK GDPR and the Data Protection Act 2018; in the European Union by the General Data Protection Regulation (GDPR); in China by the Personal Information Protection Law (个人信息保护法), in force since 1 November 2021. The details differ, but the core principles are similar. The UK GDPR (as of 2026) requires that personal data be:

1. **processed lawfully, fairly and transparently** — people are told what is collected and why, and there is a lawful reason to use it;
2. **collected for specified purposes** and not used for unrelated ones (*purpose limitation*) — library records are for running the library, not for marketing;
3. **adequate, relevant and limited to what is necessary** (*data minimisation*) — the library needs a pupil's name and form, not their home address or date of birth;
4. **accurate** and kept up to date;
5. **kept no longer than necessary** (*storage limitation*) — a loan history need not be kept for years after a pupil leaves;
6. **kept secure** (*integrity and confidentiality*) — the subject of this whole chapter;

and the organisation must be able to show that it follows these principles (*accountability*). People also have rights over their data, including the right to see what is held about them (a *subject access request*, normally answered within one month), to have mistakes corrected, and in some cases to have data erased. A serious breach must usually be reported to the regulator — in the UK, the Information Commissioner's Office — within 72 hours of the organisation becoming aware of it.

Databases help with these duties: queries can find everything held about one person for a subject access request; a `CHECK` or validation rule supports accuracy; views and permissions support confidentiality; and scheduled deletion supports storage limitation. When an organisation wants statistics rather than individuals — how often each book is borrowed — it can keep **aggregated** or **anonymised** data and delete the personal records behind it.

::: example Keeping statistics, not histories {#ex-retention}
At the end of the school year, the library wants to keep the number of times each book was borrowed and delete the records of returned loans, which say who read what. Do both in one transaction.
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
    print("loans deleted:", cur.rowcount)
print(con.execute("SELECT * FROM loan_stats ORDER BY book_id").fetchall())
print("loans kept:", con.execute("SELECT COUNT(*) FROM loans").fetchone()[0])
```

Output:

```text
loans deleted: 7
[(101, '2026-27', 1), (102, '2026-27', 1), (103, '2026-27', 2), (105, '2026-27', 1), (106, '2026-27', 1), (107, '2026-27', 1)]
loans kept: 5
```

`INSERT … SELECT` inserts the result of a query: here, one row per book with its count of returned loans. The transaction guarantees that the statistics are saved *if and only if* the personal records are deleted — never the deletion without the summary. The five loans still out are kept, because they are still needed. The statistics contain no student ids, so they are no longer personal data. (Old backups still contain the deleted loans until they too expire, which is why a retention policy must cover backups as well.)
:::
:::

::: quiz
A school's library system asks pupils for their home address, phone number and date of birth "in case it's useful". Which principle does this most clearly break?
- [ ] Accuracy
- [x] Data minimisation
- [ ] Storage limitation
- [ ] Accountability
::: solution
The library has no need for these details to lend books, so collecting them breaks data minimisation: collect only what is necessary for the stated purpose. Collecting data "in case" also increases the harm if the database is ever breached.
:::
:::

::: quiz
Which measure protects against SQL injection?
- [ ] Hiding the database server behind a firewall
- [ ] Removing apostrophes from everything users type
- [x] Passing every user-supplied value as a parameter with a placeholder
- [ ] Making daily backups
::: solution
Parameters keep values from ever being parsed as SQL ([[#thm-parameters]]). A firewall does not help, because the injected text arrives through the application, which is allowed to talk to the database. Removing apostrophes breaks real names and is easy to get wrong. Backups help to recover afterwards, but do not prevent the attack.
:::
:::

::: history Data protection law
As organisations began to keep records about people on computers in the 1960s and 1970s, governments began to regulate them. The German state of Hesse passed one of the first data protection laws in 1970. The UK's first Data Protection Act was passed in 1984, and the European Union's Data Protection Directive of 1995 set common rules across its member states. The General Data Protection Regulation replaced the directive and began to apply on 25 May 2018, with large fines for serious breaches; the UK's Data Protection Act 2018 came into force on the same day and, after the UK left the EU, the regulation continues in UK law as the UK GDPR. China's Personal Information Protection Law took effect on 1 November 2021. All of them build on principles — fairness, purpose limitation, minimisation, security — that were already being discussed before the first relational database was built.
:::

## Where this leads {#sec-next}

This chapter completes the course: you can now design a database, normalise it, query and change it in SQL, and explain how it is kept correct, safe and lawful. Security ideas — threats, defences, encryption and authentication — are developed further in [[networks-and-security]], and the ethics and law of data in [[computing-and-society]]. For more on transactions, concurrency control and recovery, the university-level treatment is in the Computer Science Atlas. Most of all, practise: design a small database for something you care about — a sports league, a game collection, a club — and keep it in third normal form.

::: summary
- Data integrity means correct, complete and consistent data; a DBMS enforces entity, referential and domain integrity through keys and constraints.
- Validation checks that data is reasonable; verification checks that it matches its source. Neither alone catches every mistake.
- A foreign key's referential action decides what happens when its parent is deleted: `RESTRICT` refuses, `CASCADE` deletes the children, `SET NULL` unlinks them. Use cascades sparingly.
- Concurrent users can lose updates if a program reads, decides and writes separately; make the check and the change one statement, or one transaction, and test `rowcount`.
- Least privilege: give each user and program only the access it needs, with permissions (`GRANT`, `REVOKE`) and views.
- SQL injection happens when input is pasted into SQL text; parameterised queries (`?` placeholders) prevent it completely. Never build SQL from user input by string joining.
- Back up regularly, consistently and off-site, and test restoring.
- Data protection law requires personal data to be lawful, fair and transparent, purpose-limited, minimal, accurate, kept no longer than necessary and secure, and gives people rights over it.
:::

## Exercises

::: exercise Validation or verification? {level=1}
Classify each check as validation or verification: (a) a form refuses a mark of 105 out of 100; (b) a new user types their password twice; (c) a date field refuses 31 February; (d) the office reads a parent's phone number back to them over the phone; (e) a field must not be left empty.
::: solution
(a) Validation (range check). (b) Verification (double entry). (c) Validation (format/existence check). (d) Verification (checking against the source). (e) Validation (presence check).
:::
:::

::: exercise After the cascade {level=1 check="4"}
A `memberships` table with `ON DELETE CASCADE` on `student_id` holds 7 rows, 3 of which belong to student 5. Student 5 is deleted. How many rows remain in `memberships`? (Enter the number of rows.)
::: solution
The cascade deletes student 5's 3 memberships along with the student: $7 - 3 = 4$ rows remain.
:::
:::

::: exercise Name the principle {level=1}
Which data protection principle does each situation break? (a) A club keeps the email addresses of pupils who left ten years ago. (b) Library loan records are sold to a bookshop for advertising. (c) A pupil's form was changed in September but the database still shows last year's.
::: solution
(a) Storage limitation — data kept longer than necessary. (b) Purpose limitation (and lawfulness, fairness and transparency) — data collected to run the library used for an unrelated purpose. (c) Accuracy — personal data must be kept up to date.
:::
:::

::: exercise Make it safe {level=2}
Rewrite this function so that it cannot be affected by SQL injection, and so that it still finds titles *containing* the text typed. Test it with `of` and `Kestrel`.

```python
def search_titles(text):
    sql = "SELECT title FROM books WHERE title LIKE '%" + text + "%' ORDER BY title"
    return [title for (title,) in con.execute(sql)]
```
::: solution
The `%` signs are part of the *value*, so they go into the parameter, not into the SQL:

```python
import sqlite3

con = sqlite3.connect("library.db")

def search_titles(text):
    sql = "SELECT title FROM books WHERE title LIKE ? ORDER BY title"
    return [title for (title,) in con.execute(sql, ("%" + text + "%",))]

print(search_titles("of"))
print(search_titles("Kestrel"))
```

Output:

```text
['Atlas of Lost Cities', 'Code of the Lighthouse', 'Rivers of Salt']
['Midnight at Kestrel Bay']
```

The user's text can no longer change the query's structure. (A user can still type `%` or `_`, which `LIKE` treats as wildcards — harmless here, since it only widens a search over book titles.)
:::
:::

::: exercise Three users, two places {level=2 check="3"}
A trip has 2 places. Three pupils' programs each run the unsafe read–decide–write booking of [[#ex-lost-update]], and all three reads happen before any of the writes. How many pupils are told they are booked? (Enter the number.) How many places does the database show afterwards?
::: solution
All three read $2$, all three see a positive number and all three are told they are booked: $3$. Each writes $2 - 1 = 1$, so the database shows $1$ place left — although three pupils were booked onto a trip with two places. With the safe single-statement update, the first two would succeed (leaving $0$) and the third would be refused.
:::
:::

::: exercise Roles for the library {level=2}
The library is moving to a client–server DBMS. Propose permissions for three roles — *pupil* (through the website), *volunteer* and *librarian* — on the tables `students`, `books` and `loans`, following least privilege, and say what each role must be prevented from doing.
::: solution
One reasonable answer:

- *Pupil* (through the website's own database account): `SELECT` on `books`, and on a view of `loans` that the application filters to the logged-in pupil's own loans; no access to `students` beyond their own name. Must not see other pupils' loans.
- *Volunteer*: `SELECT` on `books` and on `shelf_view` ([[#ex-view]]), `INSERT` on `loans` (lending) and `UPDATE` of `date_back` only (returns). Must not read the reading history of named pupils or delete anything.
- *Librarian*: `SELECT`, `INSERT` and `UPDATE` on all three tables; `DELETE` on `loans` only as part of the yearly retention job. Must not drop tables (that is for the database administrator).

Column-level grants such as `GRANT UPDATE (date_back) ON loans TO volunteer` are standard SQL. The website's account in particular should have the fewest rights, because it is the one most exposed to attack.
:::
:::

::: exercise A safe booking function {level=3}
Write a function `book(student, trip)` for tables `trips(trip_id, places)` with `CHECK (places >= 0)` and `bookings(trip_id, student_id)` with a composite primary key. It must take a place and record the booking in one transaction, refuse a full trip, and refuse a pupil who is already booked — leaving the number of places unchanged when it refuses. Test it with a trip of 2 places and students 1, 1, 2, 3 in that order.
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
                raise ValueError("trip full or unknown")
            con.execute("INSERT INTO bookings VALUES (?, ?)", (trip, student))
        return "booked"
    except (sqlite3.IntegrityError, ValueError) as e:
        return "refused: " + str(e)

for s in [1, 1, 2, 3]:
    print(s, book(s, "MUSEUM"))
print(con.execute("SELECT places FROM trips").fetchone()[0], "places left")
```

Output:

```text
1 booked
1 refused: UNIQUE constraint failed: bookings.trip_id, bookings.student_id
2 booked
3 refused: trip full or unknown
0 places left
```

The second attempt by student 1 takes a place and then fails on the composite key; the exception rolls back the whole transaction, so the place is given back — which is why student 2 can still book. Student 3 finds no places: the `UPDATE` matches no row, `rowcount` is $0$, and raising an exception inside `with con:` rolls back (there is nothing to undo, but the pattern is the same). The check and the change are a single `UPDATE`, so two pupils booking at the same moment cannot both take the last place.
:::
:::

::: exercise A privacy review {level=3}
The school wants to add a "reading recommendations" feature that suggests books based on what each pupil has borrowed. Write a short review, using the data protection principles and the techniques of this chapter: what data is needed, how it should be protected, how long it should be kept, and what pupils (and parents) should be told.
::: solution
A good review covers points such as these.

- *Purpose and transparency*: this is a new purpose for loan data, so pupils and parents must be told clearly what is used and why, in language a pupil can understand, before it starts; there should be a simple way to opt out.
- *Minimisation*: recommendations need the books a pupil has borrowed, not their name, form or any other details; the recommendation program can work with `student_id` and `book_id` only, through a view.
- *Security and least privilege*: the recommendation program gets `SELECT` on that view and nothing else; pupils see only their own recommendations, which the application enforces; all queries use parameters.
- *Storage limitation*: reading histories are kept only as long as needed — for example, the current and previous school year — and then reduced to anonymous statistics as in [[#ex-retention]]; backups follow the same schedule.
- *Accuracy and rights*: pupils can see what is held about them, correct it, and ask for their history to be removed; a recommendation is a suggestion, never used to judge a pupil.
- *Sensitivity*: what someone reads can reveal things about their health, beliefs or family, so the data deserves extra care, and recommendations should not be visible to other pupils.

There is no single right answer; what matters is weighing the benefit against the risk for each piece of data, and writing the decisions down (accountability).
:::
:::
