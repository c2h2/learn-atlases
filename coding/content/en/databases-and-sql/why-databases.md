Imagine you volunteer in your school library, and the librarian keeps every loan in one big spreadsheet. Each row is one loan: who borrowed the book, which form they are in, the title and author of the book, and the dates it went out and came back. It works well in September. By October there are hundreds of rows, three volunteers edit the file, and strange things start to happen. Amira Khan appears as being in form 10A in some rows and 10C in others. A book that nobody has borrowed yet cannot be added at all, because every row has to be a loan. Someone deletes the row for a returned book and, with it, the only record that a pupil called Chloe exists. Nobody did anything foolish; the trouble comes from the *shape* of the data.

This chapter is about why organisations — schools, shops, banks, hospitals, games companies — keep important data in a **database** rather than in a single file or spreadsheet. We look carefully at what goes wrong when the same fact is stored many times, meet the software that manages a database, and see where databases sit behind the websites and apps you use every day. At the end you will run your first database from Python. The rest of the course then teaches the *relational* database in detail: tables and keys, the SQL language, and how to design a good database.

You already know how to keep a table of data in a spreadsheet and how to read a CSV file into Python lists from [[working-with-data/spreadsheets]] and [[working-with-data/data-in-python]]. Everything here builds on that.

## Flat files {#sec-flat}

Here is the library's spreadsheet for the first twelve loans of the term. (All the people, books and authors in this course are made up.)

| loan | student | form | title | author | out | back |
|---|---|---|---|---|---|---|
| 1 | Amira Khan | 10A | Code of the Lighthouse | J. Moreau | 2026-09-02 | 2026-09-12 |
| 2 | Ben Okafor | 11B | The Silent Orbit | R. Adeyemi | 2026-09-03 | 2026-09-20 |
| 3 | Amira Khan | 10A | Midnight at Kestrel Bay | J. Moreau | 2026-09-14 | |
| 4 | Chloe Martin | 10B | The Glass Orchard | H. Tanaka | 2026-09-15 | 2026-10-01 |
| 5 | Dev Patel | 12A | Rivers of Salt | M. Lindqvist | 2026-09-15 | 2026-09-29 |
| 6 | Ben Okafor | 11B | A Short Guide to Stars | P. Ramos | 2026-09-22 | |
| 7 | Ella Novak | 11A | Code of the Lighthouse | J. Moreau | 2026-09-23 | 2026-10-03 |
| 8 | Finn Walsh | 10A | The Silent Orbit | R. Adeyemi | 2026-09-28 | |
| 9 | Dev Patel | 12A | Numbers at Play | S. Mensah | 2026-10-01 | 2026-10-08 |
| 10 | Amira Khan | 10A | The Glass Orchard | H. Tanaka | 2026-10-02 | |
| 11 | Grace Li | 12B | Midnight at Kestrel Bay | J. Moreau | 2026-10-05 | 2026-10-15 |
| 12 | Dev Patel | 12A | A Short Guide to Stars | P. Ramos | 2026-10-09 | |

An empty "back" cell means the book is still out. Notice how much of the table is repeated: Amira's name and form appear three times, J. Moreau appears four times, and every time a book is borrowed again its title and author are typed out again.

::: definition Flat file {#def-flat-file}
A **flat file** stores data as a single table: one record per line or row, every record with the same fields, and no links to any other table. A CSV file and a one-sheet spreadsheet are flat files. Because there is only one table, every fact that the records need has to be written inside each record that needs it.
:::

Flat files are not bad. A list of quiz scores, a log of temperature readings from a sensor, or a class register with one row per pupil is naturally a single table, and a flat file is the simplest way to keep it. The trouble starts when one table describes *several different kinds of thing at once* — here, students, books and loans — so that facts about one student or one book are copied into every row that mentions them.

::: definition Data redundancy and data inconsistency {#def-redundancy}
**Data redundancy** means that the same fact is stored more than once. **Data inconsistency** means that two stored copies of the same fact disagree, so the data contradicts itself and nobody can tell which copy is right. Redundancy is what makes inconsistency possible: a fact stored exactly once cannot disagree with itself.
:::

Redundancy wastes some space, but space is cheap. The real cost is that every copy must be kept in step for ever, by every person and every program that changes the data. Sooner or later one copy is missed.

::: example Spotting redundancy with a program {#ex-count-copies}
Write a Python program that reads the student and book columns of the twelve loans into a list of tuples and reports, for each student, their form and how many rows store that fact.
::: solution
We build two dictionaries: one remembers each student's form, the other counts the rows that mention the student.

```python
loans = [
    ("Amira Khan",   "10A", "Code of the Lighthouse",  "J. Moreau"),
    ("Ben Okafor",   "11B", "The Silent Orbit",        "R. Adeyemi"),
    ("Amira Khan",   "10A", "Midnight at Kestrel Bay", "J. Moreau"),
    ("Chloe Martin", "10B", "The Glass Orchard",       "H. Tanaka"),
    ("Dev Patel",    "12A", "Rivers of Salt",          "M. Lindqvist"),
    ("Ben Okafor",   "11B", "A Short Guide to Stars",  "P. Ramos"),
    ("Ella Novak",   "11A", "Code of the Lighthouse",  "J. Moreau"),
    ("Finn Walsh",   "10A", "The Silent Orbit",        "R. Adeyemi"),
    ("Dev Patel",    "12A", "Numbers at Play",         "S. Mensah"),
    ("Amira Khan",   "10A", "The Glass Orchard",       "H. Tanaka"),
    ("Grace Li",     "12B", "Midnight at Kestrel Bay", "J. Moreau"),
    ("Dev Patel",    "12A", "A Short Guide to Stars",  "P. Ramos"),
]

form_of = {}            # each student's form, counted once
times_stored = {}       # how many rows repeat that fact
for name, form, title, author in loans:
    form_of[name] = form
    times_stored[name] = times_stored.get(name, 0) + 1

for name in form_of:
    print(name, form_of[name], "copies:", times_stored[name])
print("facts:", len(form_of), "rows:", len(loans))
```

Output:

```text
Amira Khan 10A copies: 3
Ben Okafor 11B copies: 2
Chloe Martin 10B copies: 1
Dev Patel 12A copies: 3
Ella Novak 11A copies: 1
Finn Walsh 10A copies: 1
Grace Li 12B copies: 1
facts: 7 rows: 12
```

There are only $7$ facts of the form "student X is in form Y", but the file stores $12$ copies of them. With twelve loans that hardly matters. A real school library might record $15$ loans per student per year for $1000$ students: then each student's form is stored about $15$ times, and the whole school's forms about $15\,000$ times instead of $1000$.
:::
:::

## Three kinds of anomaly {#sec-anomalies}

When the same fact lives in several rows, three everyday operations — changing data, adding data and removing data — each have a way of going wrong. These are called **anomalies**, and we will meet them again in [[databases-and-sql/normalisation]], where we learn to design them away.

::: example An update that goes wrong {#ex-update-anomaly}
At half-term Amira moves from 10A to 10C. A volunteer writes a short program to change her form, using two parallel lists for the name and form columns. Predict its output.

```python
names = ["Amira", "Ben", "Amira", "Chloe", "Amira"]
forms = ["10A", "11B", "10A", "10B", "10A"]
for i in range(len(names)):
    if names[i] == "Amira":
        forms[i] = "10C"
        break
print(forms)
```
::: solution
The loop finds Amira at position $0$, changes that form to `"10C"`, and then `break` stops the loop, so positions $2$ and $4$ are never looked at.

Output:

```text
['10C', '11B', '10A', '10B', '10A']
```

Now the data is inconsistent: one row says Amira is in 10C and two say 10A. A report of "pupils in 10A" will still list her, and a letter home might go to the wrong form tutor. The programmer probably copied the `break` from a search loop, where stopping at the first match is correct. With a flat file, "change Amira's form" really means "change *every* copy of Amira's form", and forgetting one copy — in code or by hand — is an **update anomaly**.
:::
:::

Step through the program yourself and watch the loop stop early:

::: widget tracer
code: names = ["Amira", "Ben", "Amira", "Chloe", "Amira"] | forms = ["10A", "11B", "10A", "10B", "10A"] | for i in range(len(names)): |     if names[i] == "Amira": |         forms[i] = "10C" |         break | print(forms)
vars: i; forms
caption: Press Step and watch `i` and `forms`. The loop stops at `i = 0`, leaving two old copies of Amira's form behind. Which line would you delete to fix the program — and why is that still a fragile fix?
:::

Deleting `break` fixes this program, but the design is still fragile: every program that ever changes a form must remember to change all copies, and a person editing the spreadsheet by hand must find every row. The fix that lasts is to store the fact once.

::: example Adding and removing data {#ex-insert-delete}
Using the library spreadsheet above, explain what goes wrong in each case.

1. The library buys a new book, *Atlas of Lost Cities* by M. Lindqvist, and wants to record it before anyone borrows it.
2. A new pupil, Hugo Silva in 11B, joins the school and gets a library card.
3. Chloe returns *The Glass Orchard* and a volunteer, tidying up, deletes row 4 because the loan is finished.
4. Row 5 is deleted for the same reason.
::: solution
1. Every row in this file is a *loan*. To record the book we would have to make up a loan with an empty student and empty dates, which is misleading (reports would count it as a loan) and easy to forget. Not being able to record one thing without inventing another is an **insertion anomaly**.
2. The same problem from the other side: Hugo can only appear once he has borrowed something.
3. Row 4 is the only row that mentions Chloe Martin, so deleting it also deletes the fact that she is a pupil in 10B. Losing facts you wanted to keep while deleting something else is a **deletion anomaly**. (*The Glass Orchard* survives only because Amira borrowed it too, in row 10.)
4. Row 5 is the only row that mentions *Rivers of Salt*, so the library loses the record that it owns this book and who wrote it.
:::
:::

All three anomalies have the same cause. The table mixes facts about students, facts about books and facts about loans, so the three kinds of fact cannot be added, changed or removed independently. That points to the cure.

::: theorem One fact, one place {#thm-one-fact}
Store each fact exactly once, in a table about the kind of thing it describes, and refer to it from elsewhere by an identifier. Then an update changes one copy, a new thing can be added on its own, and deleting one thing does not delete facts about another.
:::

::: proof
If a fact is stored in exactly one place, there is no second copy to disagree with, so an update cannot leave the data inconsistent. If students, books and loans are kept in separate tables, a student or a book is a row of its own and needs no loan in order to exist, so there are no insertion anomalies; and deleting a loan row removes only the loan, because the student and book rows are elsewhere. Loans still need to say *which* student borrowed *which* book, and they do that by holding the student's and the book's identifiers — short codes such as `1` or `103` — rather than copies of their details.
:::

For the library this gives three tables: `students` (one row per pupil), `books` (one row per book) and `loans` (one row per loan, holding a student number and a book number). Here they are, filled with the same data:

**students**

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

**books**

| book_id | title | author | genre | published | pages |
|---|---|---|---|---|---|
| 101 | The Silent Orbit | R. Adeyemi | Science fiction | 2015 | 320 |
| 102 | Rivers of Salt | M. Lindqvist | History | 2009 | 410 |
| 103 | Code of the Lighthouse | J. Moreau | Mystery | 2018 | 280 |
| 104 | A Short Guide to Stars | P. Ramos | Science | 2021 | 150 |
| 105 | The Glass Orchard | H. Tanaka | Fantasy | 2012 | 512 |
| 106 | Numbers at Play | S. Mensah | Science | 2019 | 220 |
| 107 | Midnight at Kestrel Bay | J. Moreau | Mystery | 2021 | 300 |
| 108 | Atlas of Lost Cities | M. Lindqvist | History | | 360 |

**loans**

| loan_id | student_id | book_id | date_out | date_back |
|---|---|---|---|---|
| 1 | 1 | 103 | 2026-09-02 | 2026-09-12 |
| 2 | 2 | 101 | 2026-09-03 | 2026-09-20 |
| 3 | 1 | 107 | 2026-09-14 | |
| 4 | 3 | 105 | 2026-09-15 | 2026-10-01 |
| 5 | 4 | 102 | 2026-09-15 | 2026-09-29 |
| 6 | 2 | 104 | 2026-09-22 | |
| 7 | 5 | 103 | 2026-09-23 | 2026-10-03 |
| 8 | 6 | 101 | 2026-09-28 | |
| 9 | 4 | 106 | 2026-10-01 | 2026-10-08 |
| 10 | 1 | 105 | 2026-10-02 | |
| 11 | 7 | 107 | 2026-10-05 | 2026-10-15 |
| 12 | 4 | 104 | 2026-10-09 | |

Amira's form now appears once, in the `students` table. Hugo exists although he has borrowed nothing, and so does *Atlas of Lost Cities* (its publication year is not known yet, so that cell is empty). Deleting loan 4 would remove only the loan. The price is that answering "who has *The Glass Orchard*?" now means looking in two tables and matching numbers — book 105, then the student ids in `loans`, then the names in `students`. Doing that matching for us, quickly and reliably, is one of the jobs of a database system. This set of three tables is the **library database** that we use throughout the course.

::: quiz
In the three-table design, Amira moves from 10A to 10C. How many cells must change?
- [x] One: the `form` cell in Amira's row of `students`
- [ ] Three: one for each of her loans
- [ ] Four: her row in `students` and her three loans
- [ ] None: the `loans` table works it out
::: solution
Her form is stored only in `students`. The `loans` table refers to her by `student_id = 1`, which does not change when she changes form, so none of her loans needs editing.
:::
:::

## Databases and database management systems {#sec-dbms}

::: definition Database {#def-database}
A **database** is an organised, persistent collection of related data, structured so that it can be searched, updated and shared. *Persistent* means that the data outlives any one program run: it is kept in storage and is still there tomorrow.
:::

A folder of spreadsheets could be called a database in this loose sense. What makes the databases in this course different is the software that looks after them.

::: definition Database management system {#def-dbms}
A **database management system (DBMS)** is software that stores a database and controls all access to it. Programs and people do not read or write the data files directly; they send requests to the DBMS, usually written in the query language **SQL**, and the DBMS carries them out.
:::

Putting one program in charge of the data lets it provide services that would be hard to get right in every application separately:

- **Storage and fast searching.** The DBMS decides how the data is laid out on disk and keeps **indexes** — sorted lists of key values with the position of each record — so that it can find one record among millions without reading them all.
- **A query language.** You say *what* you want ("the names of students with a book still out"), not *how* to find it; the DBMS works out an efficient way.
- **Data integrity.** The DBMS enforces rules you declare: a field must not be empty, a number must be positive, a loan must refer to a student who exists. Data that breaks a rule is rejected before it is stored.
- **Sharing.** Many users and programs can read and change the data at the same moment, and the DBMS makes sure that two people booking the last seat on a coach do not both get it.
- **Security.** Users log in and are given permissions: a pupil may see their own loans, a librarian may change any loan, only an administrator may delete a table.
- **Recovery.** Changes are grouped into **transactions** that happen completely or not at all, even if the power fails halfway through, and backups let the data be restored after a disaster.
- **Data independence.** Programs depend on the *logical* structure (tables and fields), not on how the files are stored, so the DBMS can reorganise storage or add an index without breaking any program.

The searching point is worth seeing. If a table holds student records in the order they were added, finding student 1144 means checking records one at a time — a **linear search**. An index keeps the ids in order, so the DBMS can use a **binary search**, halving the part still to look through at every step.

::: widget searcher
list: 1003; 1008; 1015; 1021; 1027; 1034; 1040; 1046; 1052; 1059; 1063; 1070; 1077; 1081; 1088; 1094; 1102; 1109; 1113; 1120; 1126; 1131; 1138; 1144; 1150; 1157; 1163; 1169; 1175; 1182; 1190
target: 1144
method: both
caption: An index on `student_id` is a sorted list like this one. Run both searches for 1144 and compare the number of checks; then try 1003 and an id that is not there, such as 1100. With a million records a binary search needs at most 20 checks, a linear search up to a million.
:::

Real DBMSs use a tree-shaped index (a *B-tree*) rather than a single sorted list, so that inserting a new key does not mean shifting a million others, but the idea — keep keys in order and throw away most of them at each step — is the same. Binary search is taught in [[algorithms-1]].

::: warning "It's in the database, so it must be right"
A DBMS stops data that breaks the rules you have *declared* — a missing name, a loan for a student who does not exist. It cannot know that a pupil's date of birth was typed as 2011 instead of 2012, or that a book was shelved under the wrong genre. Rules catch impossible data, not wrong-but-possible data. Validation at the point of entry ([[working-with-data/cleaning-data]]), careful design and people who check matter as much as the software.
:::

## Kinds of database system {#sec-kinds}

Most databases you will meet are **relational**: the data is held in tables like the three above, linked by identifiers, and queried with SQL. The relational model has dominated business computing since the 1980s because it is simple to understand, has a solid mathematical basis, and lets one design answer many questions nobody thought of when it was built. Widely used relational systems include PostgreSQL, MySQL, Microsoft SQL Server, Oracle Database and SQLite.

They come in two shapes:

- A **client–server DBMS** runs as a separate program, often on its own computer. Many applications connect to it over a network, send it SQL, and receive results. This suits a bank or a large website, where thousands of users share one database.
- An **embedded DBMS** is a library inside the application itself, storing the whole database in one ordinary file. **SQLite** works this way. It is in every Android and iPhone, in web browsers and in Python's standard library — which is why this course uses it: you can try every query with nothing to install.

There are also **non-relational** (often called *NoSQL*) systems that store documents, key–value pairs or graphs instead of tables. They suit particular jobs, such as storing millions of web-page sessions or a social network's connections, and the course mentions them only in passing; the ideas of keys, consistency and integrity carry over.

::: example Your first database {#ex-first-db}
Write a Python program that creates a database in memory, stores three students in a table, changes Amira's form, and prints every student.
::: solution
Python's `sqlite3` module talks to SQLite. `connect(":memory:")` creates a temporary database that disappears when the program ends; `connect("library.db")` would create (or open) a file instead.

```python
import sqlite3

con = sqlite3.connect(":memory:")        # a new, empty database held in memory
con.execute("CREATE TABLE students (student_id INTEGER PRIMARY KEY, name TEXT, form TEXT)")
con.executemany("INSERT INTO students VALUES (?, ?, ?)",
                [(1, "Amira Khan", "10A"), (2, "Ben Okafor", "11B"), (3, "Chloe Martin", "10B")])
con.execute("UPDATE students SET form = '10C' WHERE name = 'Amira Khan'")
for row in con.execute("SELECT name, form FROM students"):
    print(row)
con.close()
```

Output:

```text
('Amira Khan', '10C')
('Ben Okafor', '11B')
('Chloe Martin', '10B')
```

Four SQL statements did all the work: `CREATE TABLE` made a table with three fields, `INSERT` added rows (the `?` marks are filled in from the Python tuples — [[databases-and-sql/integrity-and-privacy]] explains why this is the safe way to put values into SQL), `UPDATE … WHERE` changed every row matching the condition, and `SELECT` asked for two columns of every row. Each result row arrives as a Python tuple. Notice that the `UPDATE` did not need a loop and could not forget a copy: we said *which* rows, and the DBMS changed all of them. The following chapters teach each statement properly.
:::
:::

## Databases behind websites and apps {#sec-web}

Almost every website or app that remembers anything — your messages, your basket, your scores, your timetable — keeps it in a database on a server. The usual arrangement has three layers, or **tiers**:

1. The **client**: a web browser or phone app that shows pages and sends requests.
2. The **application server**: a program (written in Python, JavaScript, Java, PHP …) that receives each request, decides what data it needs, and builds the reply.
3. The **database server**: the DBMS, which the application talks to in SQL.

The browser never talks to the database directly. That matters for security: the application checks who you are and what you are allowed to see before it asks the database anything.

::: example Renewing a library book online {#ex-web-request}
Ben logs in to the school library website and clicks "Renew" next to *A Short Guide to Stars*. Describe the steps between his click and the page that says "Renewed until 20 October".
::: solution
1. The browser sends a request to the web server: "renew loan 6", together with a session cookie that shows Ben has logged in.
2. The application checks the cookie and finds that the session belongs to student 2.
3. It asks the database for loan 6: `SELECT student_id, book_id, date_back FROM loans WHERE loan_id = 6`. It checks that the loan belongs to student 2 (otherwise anyone could renew anyone's books) and that the book has not been returned.
4. It may check another rule — for example that nobody else has reserved book 104 — with a second query.
5. It tells the database to change the due date with an `UPDATE` statement. The DBMS checks its own integrity rules and stores the change permanently.
6. The application builds an HTML page with the new date and sends it back to the browser.

Ben sees one click and one page. Behind it there are several queries, each answered in a fraction of a millisecond because the DBMS uses an index on `loan_id`. Notice that step 3 is the application's job, not the database's: the database stores the data, but the program decides who may do what. ([[databases-and-sql/integrity-and-privacy]] returns to this.)
:::
:::

::: quiz
Which of these jobs does a DBMS do for the applications that use it? (Choose all that apply.)
- [x] Rejects a new loan whose `student_id` does not match any student
- [x] Lets two librarians update different loans at the same moment without losing either change
- [ ] Notices that a pupil's name was spelled wrongly when it was typed in
- [x] Finds one record among millions quickly by using an index
::: solution
Integrity rules, sharing and indexes are all DBMS services. A misspelt name is wrong-but-possible data: no declared rule is broken, so the DBMS stores it without complaint.
:::
:::

::: application Where databases are
A supermarket's tills, stock control and online orders share one database of products and prices. A hospital keeps appointments, test results and prescriptions in databases with strict permissions. A game stores each player's progress and the high-score table in a database on its servers, and a phone keeps your contacts and messages in SQLite files. Public data such as weather records and census results is published from databases, often as CSV files you can analyse with the skills of [[working-with-data]].
:::

::: history From files to the relational model
The first commercial computers in the 1950s kept data in files on magnetic tape, each file written for one program. In the early 1960s Charles Bachman designed the Integrated Data Store at General Electric, one of the first database management systems, in which records were linked by pointers that programs followed one at a time; he received the Turing Award for this work in 1973. In 1970 Edgar F. Codd, a mathematician at IBM, published "A Relational Model of Data for Large Shared Data Banks". His idea was that data should be presented as plain tables, and that users should ask for data by describing it, without knowing how it is stored or following pointers. Many people at first doubted that this could be made efficient. IBM's research prototype System R and the language SQL showed that it could, and commercial relational systems followed from 1979 onwards. Codd received the Turing Award in 1981.
:::

## Where this leads {#sec-next}

[[databases-and-sql/tables-and-keys]] makes the three-table library precise: records, fields, data types, and the **keys** that identify rows and link tables. [[databases-and-sql/select-queries]] and [[databases-and-sql/joins]] teach the SQL that answers questions such as "who has *The Glass Orchard*?" by matching the tables up again, and [[databases-and-sql/changing-data]] covers `INSERT`, `UPDATE` and `DELETE`. The anomalies of this chapter return in [[databases-and-sql/normalisation]], which gives a step-by-step method for splitting a table so that each fact is stored once, and [[databases-and-sql/integrity-and-privacy]] looks again at the DBMS services listed above.

::: summary
- A flat file keeps all the data in one table; it is fine for one kind of thing, but when it mixes several kinds of thing it stores the same facts many times.
- Data redundancy (repeated facts) makes data inconsistency (copies that disagree) possible.
- Mixed tables suffer update anomalies (a copy is missed), insertion anomalies (one thing cannot be added without another) and deletion anomalies (removing one thing removes facts about another).
- The cure is to store each fact once, in a table about the thing it describes, and to refer to it by an identifier.
- A DBMS stores the database and controls all access to it: storage and indexes, a query language, integrity rules, sharing between users, security, recovery and data independence.
- Most databases are relational and are queried with SQL; SQLite is an embedded relational DBMS built into Python.
- Websites and apps reach their database through an application server, which decides who may see and change what.
:::

## Exercises

::: exercise Counting copies {level=1 check="4"}
In the library spreadsheet at the start of the chapter, in how many rows is the author J. Moreau stored? (Enter the number of rows.)
::: solution
Rows 1, 3, 7 and 11 — four rows. *Code of the Lighthouse* is borrowed twice (rows 1 and 7) and *Midnight at Kestrel Bay* twice (rows 3 and 11), and each row repeats the author.
:::
:::

::: exercise Name the anomaly {level=1}
A sports club keeps one spreadsheet with a row per match played: player name, player's phone number, team name, coach's name, date and score. Name the anomaly in each case.

1. The club cannot record a new team's coach until the team has played a match.
2. The coach of the under-14 team changes, and the new coach's name is typed into some rows but not others.
3. The only match a player ever played is deleted because the score was wrong, and the club loses her phone number.
::: solution
1. An insertion anomaly: a fact about a team cannot be added without a match.
2. An update anomaly: some copies of "the coach of the under-14s" were missed, so the data is now inconsistent.
3. A deletion anomaly: removing a match removed the only copy of a fact about a player.
:::
:::

::: exercise Database or flat file? {level=1}
For each situation, say whether a single flat file is enough or a database is the better choice, with one reason.

1. A science class records the temperature of a beaker every minute for an hour.
2. A dentist's practice keeps patients, dentists, appointments and treatments, used by four receptionists at once.
3. You keep a list of the books you have read this year.
::: solution
1. A flat file: there is one kind of thing (a reading) and nothing is repeated.
2. A database: several kinds of related thing would be repeated in a single table, and several people change the data at the same time, which a DBMS is designed to handle safely.
3. A flat file (or one spreadsheet) is enough for one person and one kind of thing — though if you started recording authors' details too, you would begin to repeat facts.
:::
:::

::: exercise Predict the output {level=2}
A volunteer removed the `break` from [[#ex-update-anomaly]] but wrote the name differently. Predict the output and explain it.

```python
names = ["Amira Khan", "Ben Okafor", "Amira Khan", "Chloe Martin"]
forms = ["10A", "11B", "10A", "10B"]
for i in range(len(names)):
    if names[i] == "amira khan":
        forms[i] = "10C"
print(forms)
```
::: solution
```text
['10A', '11B', '10A', '10B']
```

Nothing changes. String comparison in Python is case-sensitive, so `"Amira Khan" == "amira khan"` is `False` for every row. The program runs without an error, which makes this kind of bug easy to miss: always check that an update changed the number of rows you expected. (SQL databases report this number too — see [[databases-and-sql/changing-data]].)
:::
:::

::: exercise Fix the update {level=2}
Rewrite the program of [[#ex-update-anomaly]] so that it changes every copy of Amira's form and prints how many rows it changed. Show the output.
::: solution
```python
names = ["Amira", "Ben", "Amira", "Chloe", "Amira"]
forms = ["10A", "11B", "10A", "10B", "10A"]
changed = 0
for i in range(len(names)):
    if names[i] == "Amira":
        forms[i] = "10C"
        changed += 1
print(forms, changed)
```

Output:

```text
['10C', '11B', '10C', '10B', '10C'] 3
```

This program is correct, but the design still relies on every future program doing the same. Storing the form once (in a `students` table) removes the need.
:::
:::

::: exercise A big school {level=2 check="18000"}
A school of $1200$ students uses a flat file of loans in which every row repeats the student's form. Each student borrows $15$ books in a year, and every row is kept. At the start of the next year every student moves to a new form. How many cells must be changed in the flat file? (Enter the number of cells.) How many would change in the three-table design?
::: solution
Each student has $15$ rows, each holding a copy of the form: $1200 \times 15 = 18\,000$ cells. In the three-table design the form is stored once per student, in `students`, so $1200$ cells change and the `loans` table is untouched. (Whether the old loans *should* still show the old form is a design question — if the library needs history, it should store it deliberately, not by accident.)
:::
:::

::: exercise Finding inconsistencies {level=3}
Write a Python program that takes a list of `(name, form)` pairs taken from a flat file and prints every student who appears with more than one form, with the forms found. Test it on

```python
rows = [
    ("Amira Khan", "10A"), ("Ben Okafor", "11B"), ("Amira Khan", "10C"),
    ("Chloe Martin", "10B"), ("Ben Okafor", "11B"), ("Amira Khan", "10A"),
    ("Dev Patel", "12A"), ("Chloe Martin", "10D"),
]
```
::: hint
Use a dictionary from each name to the *set* of forms seen with it.
:::
::: solution
```python
rows = [
    ("Amira Khan", "10A"), ("Ben Okafor", "11B"), ("Amira Khan", "10C"),
    ("Chloe Martin", "10B"), ("Ben Okafor", "11B"), ("Amira Khan", "10A"),
    ("Dev Patel", "12A"), ("Chloe Martin", "10D"),
]
forms_seen = {}
for name, form in rows:
    forms_seen.setdefault(name, set()).add(form)
for name, forms in forms_seen.items():
    if len(forms) > 1:
        print(name, "has", len(forms), "different forms:", sorted(forms))
```

Output:

```text
Amira Khan has 2 different forms: ['10A', '10C']
Chloe Martin has 2 different forms: ['10B', '10D']
```

`setdefault(name, set())` returns the set for `name`, creating an empty one the first time. A set ignores repeats, so Ben's two identical rows count as one form. A program like this can *detect* inconsistency after the event; a database design that stores each form once *prevents* it.
:::
:::

::: exercise Design the split {level=3}
A cinema keeps one table with a row per ticket sold: ticket number, film title, film length, film age rating, screen number, screen capacity, show date and time, seat, and price. Describe the anomalies this table can suffer, and propose a set of tables in which each fact is stored once. Say what each table is about and which identifiers link them.
::: solution
Facts about a film (length, rating) are repeated for every ticket for that film; facts about a screen (capacity) are repeated for every ticket sold in it; facts about a showing (film, screen, date and time) are repeated for every ticket for that showing.

- Update anomaly: changing a film's age rating must change every ticket row for it.
- Insertion anomaly: a film or a showing cannot be added until a ticket is sold.
- Deletion anomaly: refunding the only ticket for a showing deletes the showing; deleting the last tickets for a film deletes its length and rating.

A better design:

- `films(film_id, title, length, rating)` — one row per film.
- `screens(screen_no, capacity)` — one row per screen.
- `showings(showing_id, film_id, screen_no, date, time)` — one row per showing, linked to a film and a screen by their identifiers.
- `tickets(ticket_no, showing_id, seat, price)` — one row per ticket, linked to its showing.

The ticket no longer stores the film or the screen directly: it reaches them through its showing. [[databases-and-sql/database-design]] turns this kind of reasoning into a method.
:::
:::
