Ms Rahman, who runs the school's chess club and book group, has been asked to replace the clubs' paper registers with a database. She writes down what she knows:

> *Each club has a name, meets on one day of the week, and is run by one teacher. Some teachers run more than one club. Each club meets in one room; we record each room's capacity. Students can join as many clubs as they like, and we need to know when each student joined each club.*

Before anyone writes `CREATE TABLE`, someone has to decide *which* tables there should be, what goes in each, and how they link. That is **database design**, and it matters more than any query: a good design makes every later question easy to answer and every update touch one row; a poor one causes the anomalies of [[databases-and-sql/why-databases]] for as long as the database is used. Redesigning a database that is full of data and used by running programs is slow and risky, so it pays to get the design right at the start.

This chapter turns a description like Ms Rahman's into tables. We find the **entities** and their attributes, find the **relationships** between them and their **degree** (one-to-one, one-to-many or many-to-many), draw them as an **entity–relationship diagram**, and then translate the diagram into tables with primary and foreign keys. The one step that needs a new idea is the many-to-many relationship, which a relational database stores with a **link table**.

## Entities and attributes {#sec-entities}

Recall from [[databases-and-sql/tables-and-keys#def-entity]] that an **entity** is a kind of thing we store data about, and an **attribute** is a property each instance has. In a written description, entities usually appear as nouns that have properties of their own and of which there are many instances; attributes appear as nouns that describe one of them.

A useful test: *does it have attributes of its own, and do we need to store several of them?* A room has a capacity, and there are many rooms, so *room* is an entity. A day of the week has nothing we need to record, so *day* is an attribute of a club, not an entity.

::: example Finding the entities {#ex-entities}
List the entities in Ms Rahman's description, with their attributes, and choose a primary key for each.
::: solution
| entity | attributes | primary key |
|---|---|---|
| Club | name, day | `club_id` (a short code such as `CHESS`) |
| Teacher | name | `teacher_id` (the staff code, such as `TRA`) |
| Room | capacity | `room` (the room's label, such as `B12`) |
| Student | name, form | `student_id` |

"Name" belongs to several entities, but a club's name and a teacher's name are different attributes. Room labels and staff codes are natural keys that the school already uses and rarely changes; clubs get a short code. "When each student joined each club" is not an attribute of a student (a student who is in three clubs joined at three different times) or of a club (each member joined at a different time). It describes the *pairing* of a student and a club. Hold on to that thought: it is the clue to the many-to-many relationship below.
:::
:::

## Relationships and their degree {#sec-relationships}

::: definition Relationship and degree {#def-relationship}
A **relationship** is an association between instances of two entities, such as "a teacher *runs* a club". Its **degree** (or *cardinality*) says how many instances of each entity can be linked to one instance of the other:

- **one-to-one (1:1)**: each A is linked to at most one B, and each B to at most one A;
- **one-to-many (1:M)**: each A can be linked to many Bs, but each B to at most one A;
- **many-to-many (M:N)**: each A can be linked to many Bs, and each B to many As.
:::

To find the degree, ask the question twice, once from each side. "How many clubs can one teacher run?" — several. "How many teachers run one club?" — one. So teacher–club is one-to-many. Asking only one of the two questions is the most common source of design mistakes.

| relationship | from the left | from the right | degree |
|---|---|---|---|
| teacher *runs* club | a teacher runs many clubs | a club is run by one teacher | 1:M |
| room *hosts* club | a room hosts many clubs | a club meets in one room | 1:M |
| student *joins* club | a student joins many clubs | a club has many students | M:N |
| student *has* locker | a student has one locker | a locker belongs to one student | 1:1 |

(The locker is not in Ms Rahman's description; it is there as an example of 1:1.) The degree is a fact about the *real world*, and the description must tell you; when it does not, ask. If the school decided that clubs could be run by two teachers together, teacher–club would become many-to-many, and the design would change.

::: quiz
In a shop's database, each order is placed by one customer, and a customer can place many orders. Each order contains many products, and each product can appear in many orders. What are the degrees of customer–order and order–product?
- [ ] 1:M and 1:M
- [x] 1:M and M:N
- [ ] M:N and 1:M
- [ ] 1:1 and M:N
::: solution
Customer–order: a customer has many orders, an order has one customer — one-to-many. Order–product: an order has many products and a product is in many orders — many-to-many. (The quantity of each product in each order then belongs to the link between them, just like the joining date in the clubs example.)
:::
:::

## Entity–relationship diagrams {#sec-erd}

An **entity–relationship diagram** (ER diagram) shows the entities as boxes and the relationships as lines between them. The degree is shown at the ends of each line. The notation most used in school syllabuses and in industry is **crow's foot** notation: a plain end means "one", and an end that splits into three prongs, like a bird's foot, means "many". In plain text we draw the crow's foot as `<` or `>`, pointing into the box on the "many" side:

```text
  ┌─────────┐ runs ┌──────┐ meets in ┌──────┐
  │ TEACHER │─────<│ CLUB │>─────────│ ROOM │
  └─────────┘      └──────┘          └──────┘
                       ∨
                       │  joined by
                       ∧
                  ┌─────────┐
                  │ STUDENT │
                  └─────────┘
```

Read it along each line: one teacher runs many clubs; many clubs meet in one room; the line between CLUB and STUDENT has a crow's foot at *both* ends, so it is many-to-many. A one-to-one relationship has no crow's foot at either end. Fuller versions of the notation also mark whether each side is *optional* (a circle: a student may belong to no clubs) or *mandatory* (a bar: every club must have a teacher); exam questions at this level usually ask only for the degree.

An ER diagram is deliberately small: it shows the structure and leaves out the attributes, so that a whole database fits on a page and can be discussed with people who will never write SQL. Ms Rahman can look at the diagram above and say "no — a club can meet in two rooms on different days", which is far cheaper to fix now than after the tables are built.

## Many-to-many relationships {#sec-many-to-many}

One-to-many relationships are stored exactly as in the library: the table on the "many" side gets a foreign key to the "one" side. Each club has one teacher, so `clubs` gets a `teacher_id` column; each club has one room, so it gets a `room` column. A teacher who runs two clubs simply has her key in two rows of `clubs`.

Many-to-many relationships cannot be stored this way.

::: theorem A many-to-many relationship needs its own table {#thm-link-table}
A many-to-many relationship between entities A and B cannot be stored by a foreign key in A's table or in B's table without breaking atomicity or repeating data. It is stored in a separate **link table** (also called a *junction* or *associative* table) with one row for each linked pair, holding the primary key of A and the primary key of B as foreign keys. Together, these two foreign keys usually form the link table's composite primary key.
:::

::: proof
Suppose we tried to put a foreign key to clubs in the `students` table. A student who belongs to three clubs needs three club keys. One field can hold one atomic value ([[databases-and-sql/tables-and-keys#def-atomic]]), so we would have to choose between a list in one field (`'CHESS, CODE, BOOKS'`, which is not atomic and cannot be joined on), several fields (`club1`, `club2`, `club3`, which limits every student to three clubs and makes "who is in CHESS?" a search through three columns), or one `students` row per club (which repeats the student's name and form — redundancy). By symmetry, the same problems arise for a foreign key in `clubs`, since each club has many students. In a link table, each pairing is a row of its own: a student in three clubs has three rows, each with one atomic club key, and the student's details stay in `students`, stored once. Because a student joins a given club at most once, the pair (`student_id`, `club_id`) is unique and can be the primary key.
:::

The link table does one more job: it is where attributes of the *relationship* live. The joining date describes one student's membership of one club, so it goes in the link table, beside the pair it belongs to:

$$
\text{memberships}(\underline{\text{student\_id}^{*},\ \text{club\_id}^{*}},\ \text{joined})
$$

In the ER diagram, the many-to-many line is replaced by a new entity, MEMBERSHIP, with a one-to-many relationship to each of the original two:

```text
  ┌─────────┐      ┌────────────┐      ┌──────┐
  │ STUDENT │─────<│ MEMBERSHIP │>─────│ CLUB │
  └─────────┘      └────────────┘      └──────┘
```

One student has many memberships; one club has many memberships; each membership belongs to one student and one club. Every relational design ends up like this: only one-to-many (and the occasional one-to-one) relationships, each stored as a foreign key on the "many" side.

::: warning Lists in a field and numbered columns
Two designs keep appearing in first attempts, because they look like a paper register:

| student_id | name | clubs |
|---|---|---|
| 1 | Amira Khan | CHESS, CODE |

| student_id | name | club1 | club2 | club3 |
|---|---|---|---|---|
| 1 | Amira Khan | CHESS | CODE | |

In the first, `WHERE clubs = 'CODE'` does not find Amira, `LIKE '%CODE%'` would also match a club called `CODEBREAKERS`, and the database cannot check that `CODE` is a real club. In the second, a fourth club needs a new column, "who is in CHESS?" needs `club1 = 'CHESS' OR club2 = 'CHESS' OR club3 = 'CHESS'`, and there is nowhere to put the joining date. Both are a many-to-many relationship that has not been resolved. Whenever you find yourself writing a list or numbering columns, make a link table.
:::

## From diagram to tables {#sec-mapping}

Once the ER diagram is right, the tables follow almost mechanically.

::: algorithm Turning an ER diagram into tables {#alg-er-to-tables}
```text
1. For each entity, create a table. Give it the entity's attributes
   as columns and choose a primary key.
2. For each many-to-many relationship, create a link table holding
   the primary keys of both entities as foreign keys, plus any
   attributes of the relationship. Its primary key is usually the
   pair of foreign keys.
3. For each one-to-many relationship, add to the table on the "many"
   side a foreign key referring to the primary key of the "one" side.
4. For each one-to-one relationship, add a foreign key to one of
   the two tables and declare it UNIQUE (or, if the two entities
   are always created together, merge them into one table).
5. Add NOT NULL, UNIQUE and CHECK constraints for the rules
   in the description.
6. Create the tables in an order in which every table is created
   after the tables its foreign keys refer to.
```
:::

Step 6 is an ordering problem on a graph. Draw an arrow from each referenced (parent) table to each table that refers to it; then any order in which every arrow points forwards will do. That is a **topological sort**:

::: widget graph
nodes: Teacher; Room; Student; Club; Membership
edges: Teacher>Club; Room>Club; Club>Membership; Student>Membership
algorithm: topo
caption: Each arrow goes from a parent table to a table with a foreign key referring to it. Step through the topological sort: a table is taken only when every table it refers to has been taken already. Teacher, Room and Student can be created in any order, but Club must wait for Teacher and Room, and Membership must come last. Deleting all the data must go in the reverse order — children before parents.
:::

::: example The clubs database {#ex-clubs-design}
Carry out [[#alg-er-to-tables]] for Ms Rahman's clubs, add a little data, and write a query that lists each club with its teacher and its number of members.
::: solution
Steps 1–3 give five tables: one per entity, the `memberships` link table for student–club, and foreign keys `teacher_id` and `room` in `clubs` for the two one-to-many relationships. In topological order:

```sql
PRAGMA foreign_keys = ON;
CREATE TABLE teachers (
    teacher_id TEXT PRIMARY KEY,
    name       TEXT NOT NULL
);
CREATE TABLE rooms (
    room     TEXT PRIMARY KEY,
    capacity INTEGER NOT NULL CHECK (capacity > 0)
);
CREATE TABLE students (
    student_id INTEGER PRIMARY KEY,
    name       TEXT NOT NULL,
    form       TEXT NOT NULL
);
CREATE TABLE clubs (
    club_id    TEXT PRIMARY KEY,
    name       TEXT NOT NULL,
    day        TEXT NOT NULL,
    teacher_id TEXT NOT NULL REFERENCES teachers(teacher_id),
    room       TEXT NOT NULL REFERENCES rooms(room)
);
CREATE TABLE memberships (
    student_id INTEGER REFERENCES students(student_id),
    club_id    TEXT    REFERENCES clubs(club_id),
    joined     TEXT NOT NULL,
    PRIMARY KEY (student_id, club_id)
);
INSERT INTO teachers VALUES ('TRA', 'Ms Rahman'), ('TOW', 'Mr Owusu'), ('TKE', 'Mrs Kent');
INSERT INTO rooms VALUES ('B12', 30), ('LIB', 40), ('D4', 20);
INSERT INTO students VALUES (1, 'Amira Khan', '10A'), (2, 'Ben Okafor', '11B'),
                            (3, 'Chloe Martin', '10B'), (4, 'Dev Patel', '12A');
INSERT INTO clubs VALUES ('CHESS', 'Chess club', 'Tue', 'TRA', 'B12'),
                         ('CODE',  'Code club',  'Thu', 'TOW', 'D4'),
                         ('BOOKS', 'Book group', 'Mon', 'TRA', 'LIB');
INSERT INTO memberships VALUES (1, 'CHESS', '2026-09-10'), (1, 'CODE', '2026-09-11'),
                               (2, 'CHESS', '2026-09-10'), (3, 'BOOKS', '2026-09-15'),
                               (4, 'CODE', '2026-09-11'), (3, 'CODE', '2026-09-18');
```

`teacher_id` in `clubs` is `NOT NULL` because the description says every club *is run by* a teacher. Now the query: clubs joined to their teachers, and left-joined to memberships so that a club with no members would still appear with $0$ ([[databases-and-sql/joins#sec-outer]]):

```sql
SELECT c.name, t.name AS teacher, COUNT(m.student_id) AS members
FROM clubs AS c
JOIN teachers AS t ON t.teacher_id = c.teacher_id
LEFT JOIN memberships AS m ON m.club_id = c.club_id
GROUP BY c.club_id
ORDER BY members DESC, c.name;
```

| name | teacher | members |
|---|---|---|
| Code club | Mr Owusu | 3 |
| Chess club | Ms Rahman | 2 |
| Book group | Ms Rahman | 1 |

Ms Rahman appears twice because she runs two clubs — the one-to-many relationship at work — but her name is stored once. Mrs Kent runs no clubs, and the room capacities are not used by this query; both are stored because the description asked for them.
:::
:::

::: example Querying through a link table {#ex-link-query}
Using the clubs database, list every membership as club name, student name and date joined, sorted by club and then student.
::: solution
The link table is in the middle, with a foreign key to each side, so we start from it and join both ways — the same shape as `loans` in [[databases-and-sql/joins#ex-three-tables]].

```sql
SELECT c.name AS club, s.name AS student, m.joined
FROM memberships AS m
JOIN students AS s ON s.student_id = m.student_id
JOIN clubs    AS c ON c.club_id    = m.club_id
ORDER BY c.name, s.name;
```

| club | student | joined |
|---|---|---|
| Book group | Chloe Martin | 2026-09-15 |
| Chess club | Amira Khan | 2026-09-10 |
| Chess club | Ben Okafor | 2026-09-10 |
| Code club | Amira Khan | 2026-09-11 |
| Code club | Chloe Martin | 2026-09-18 |
| Code club | Dev Patel | 2026-09-11 |

There are six rows because there are six memberships ([[databases-and-sql/joins#thm-join-rows]]: one row per child row). Seen from the student side, the same table answers "which clubs is Amira in?" with `WHERE s.name = 'Amira Khan'` — a many-to-many relationship can be read in either direction.
:::
:::

Looking back at the library with design eyes, the `loans` table turns out to be a link table too: it links students and books, which are related many-to-many (a student borrows many books; a book is borrowed by many students). Its attributes, `date_out` and `date_back`, describe one borrowing. It has a surrogate key, `loan_id`, rather than the composite key `(student_id, book_id)`, because the same student can borrow the same book twice — the *pair* is not unique, but each *loan* is.

::: example Books with several authors {#ex-authors}
The library's `books` table stores the author as text. That fails as soon as a book has two authors: *Maps of the Deep Sea* is by S. Mensah, P. Ramos and L. Okoye, in that order. Redesign this part of the database and list each book's authors in the right order.
::: solution
Book–author is many-to-many: a book can have several authors, and an author writes several books. So authors become an entity of their own, and a link table records who wrote what. The order of the names on the cover is an attribute of the *pairing* (P. Ramos is first author of one book and second of another), so it goes in the link table.

```sql
CREATE TABLE books (
    book_id INTEGER PRIMARY KEY,
    title   TEXT NOT NULL
);
CREATE TABLE authors (
    author_id INTEGER PRIMARY KEY,
    name      TEXT NOT NULL
);
CREATE TABLE book_authors (
    book_id   INTEGER REFERENCES books(book_id),
    author_id INTEGER REFERENCES authors(author_id),
    position  INTEGER NOT NULL,          -- 1 = first-named author
    PRIMARY KEY (book_id, author_id)
);
INSERT INTO books VALUES (104, 'A Short Guide to Stars'), (106, 'Numbers at Play'),
                         (109, 'Maps of the Deep Sea');
INSERT INTO authors VALUES (1, 'P. Ramos'), (2, 'S. Mensah'), (3, 'L. Okoye');
INSERT INTO book_authors VALUES (104, 1, 1), (106, 2, 1),
                                (109, 2, 1), (109, 1, 2), (109, 3, 3);
```

```sql
SELECT b.title, a.name
FROM books AS b
JOIN book_authors AS ba ON ba.book_id = b.book_id
JOIN authors AS a ON a.author_id = ba.author_id
ORDER BY b.title, ba.position;
```

| title | name |
|---|---|
| A Short Guide to Stars | P. Ramos |
| Maps of the Deep Sea | S. Mensah |
| Maps of the Deep Sea | P. Ramos |
| Maps of the Deep Sea | L. Okoye |
| Numbers at Play | S. Mensah |

Grouping the link table by author now counts books per author correctly — P. Ramos and S. Mensah have two each — which the text column could not do for co-written books. Only some of the library's columns are shown here; in the full design, `books` keeps its genre, year and pages.
:::
:::

## Checking a design {#sec-check}

A design is finished when it can answer the questions it is for and when every fact has one home. Before building it, test it:

- **Walk through the questions.** For each question the users will ask ("which clubs does Mr Owusu run?", "is room D4 big enough for the code club?"), name the tables the query will join. If a question cannot be answered, something is missing.
- **Walk through the changes.** For each everyday change (a student joins a club, a teacher leaves, a club moves room), count the rows that change. If a simple change touches many rows, a fact is stored more than once.
- **Check the degree of every relationship from both sides**, with the people who know the real rules.
- **Look for hidden lists and numbered columns** (the warning above), and for attributes that belong to a pair rather than to one entity.

[[databases-and-sql/normalisation]] turns the second check into a precise method.

::: quiz
A school stores lessons in a table with columns `lesson_id`, `teacher_id`, `teacher_name`, `room`, `day` and `period`. Which design flaw does this show?
- [x] The teacher's name depends on `teacher_id`, so it is repeated in every lesson that teacher teaches
- [ ] `lesson_id` should be a composite key
- [ ] `room` should be a link table
- [ ] Nothing: every lesson needs its teacher's name
::: solution
`teacher_name` is a fact about a teacher, not about a lesson, so it belongs in a `teachers` table, stored once and reached through the foreign key `teacher_id`. As it stands, a teacher who changes her name must be updated in every one of her lessons — an update anomaly.
:::
:::

::: history The entity–relationship model
Codd's relational model of 1970 said how data should be *stored*, but gave designers little guidance about which tables to create. In 1976 Peter Chen, then at MIT, published "The Entity-Relationship Model — Toward a Unified View of Data", which described the world in terms of entities, relationships and attributes, with diagrams of boxes and lines, and showed how such a model could be translated into tables. Chen's original diagrams drew relationships as diamonds and wrote the degrees as `1`, `M` and `N` beside the lines; the crow's-foot notation used in this chapter came from other designers soon afterwards and became the most common style in industry. Chen's paper became one of the most cited in computer science, and ER modelling is still the usual first step in designing a database.
:::

## Where this leads {#sec-next}

[[databases-and-sql/normalisation]] approaches design from the opposite direction: it starts from one big table and splits it until each fact is stored once, and it gives precise names (first, second and third normal form) to the properties a good design has. The two methods meet in the middle — a careful ER design usually comes out already normalised. [[databases-and-sql/integrity-and-privacy]] adds what happens when a parent row is deleted, and who should be allowed to see each table. The topological sort used to order the tables is studied in [[algorithms-2]].

::: summary
- Design starts from a description: find the entities (things with attributes of their own, many instances), their attributes and a primary key for each.
- Find each relationship's degree by asking from both sides: one-to-one, one-to-many or many-to-many.
- An ER diagram shows entities as boxes and relationships as lines; a crow's foot marks the "many" end.
- A one-to-many relationship is stored as a foreign key in the table on the "many" side.
- A many-to-many relationship needs a link table holding both primary keys as foreign keys, usually as a composite key; attributes of the relationship (a joining date, an author's position) go in the link table.
- Never store a list in a field or use numbered columns: they are an unresolved many-to-many relationship.
- Create parent tables before child tables (a topological order), and test a design against its questions and its everyday changes before building it.
:::

## Exercises

::: exercise Degrees {level=1}
State the degree of each relationship: (a) country–capital city; (b) mother–child (biological); (c) film–actor; (d) football club–player, if a player is registered with one club at a time; (e) doctor–patient at a practice where patients may see any doctor.
::: solution
(a) 1:1 — each country has one capital and each capital belongs to one country. (b) 1:M — a mother can have many children; a child has one biological mother. (c) M:N — a film has many actors; an actor appears in many films. (d) 1:M — a club has many players; a player is registered with one club. (e) M:N — a doctor sees many patients and a patient may see many doctors (each appointment links one of each, so an `appointments` link table would record them).
:::
:::

::: exercise Count the tables {level=1 check="5"}
A design has three entities — A, B and C — with relationships A–B one-to-many, B–C many-to-many and A–C many-to-many. How many tables does [[#alg-er-to-tables]] produce? (Enter the number of tables.)
::: solution
One table per entity (3) and one link table per many-to-many relationship (2): $3 + 2 = 5$. The one-to-many relationship A–B adds a foreign key to B's table, not a new table.
:::
:::

::: exercise Draw the diagram {level=1}
A cinema has several screens. Each showing is of one film on one screen at one time; a film has many showings. Draw an ER diagram in crow's-foot notation (text is fine) and list the foreign keys.
::: solution
```text
  ┌──────┐      ┌─────────┐      ┌────────┐
  │ FILM │─────<│ SHOWING │>─────│ SCREEN │
  └──────┘      └─────────┘      └────────┘
```

A film has many showings; a screen has many showings; each showing is of one film on one screen. `showings` has two foreign keys: `film_id` referring to `films` and `screen_no` referring to `screens`. (Film–screen is, in effect, many-to-many, and SHOWING is its link entity, with the time as an attribute of the pairing.)
:::
:::

::: exercise Fix the design {level=2}
A music service stores pupils' instrument lessons in one table:

| pupil_id | pupil_name | instruments |
|---|---|---|
| 1 | Grace Li | violin, piano |
| 2 | Finn Walsh | drums |

Each pupil learns one or more instruments, each with a particular teacher, and a teacher may teach several instruments. Propose a set of tables, with keys.
::: solution
The `instruments` field holds a list: pupil–instrument is many-to-many, and the teacher depends on the pairing (Grace's violin teacher and piano teacher differ). A design:

- $\text{pupils}(\underline{\text{pupil\_id}},\ \text{name})$
- $\text{instruments}(\underline{\text{instrument\_id}},\ \text{name})$
- $\text{teachers}(\underline{\text{teacher\_id}},\ \text{name})$
- $\text{tuition}(\underline{\text{pupil\_id}^{*},\ \text{instrument\_id}^{*}},\ \text{teacher\_id}^{*})$

`tuition` is the link table for pupil–instrument, with the teacher as an attribute of the pairing (a foreign key). Grace has two rows in `tuition`, one per instrument.
:::
:::

::: exercise Who is in two clubs? {level=2}
Using the clubs database of [[#ex-clubs-design]], write a query that lists the names of students who belong to more than one club, with the number of clubs. Predict the result.
::: solution
```sql
SELECT s.name, COUNT(*) AS clubs
FROM memberships AS m
JOIN students AS s ON s.student_id = m.student_id
GROUP BY s.student_id
HAVING COUNT(*) > 1;
```

| name | clubs |
|---|---|
| Amira Khan | 2 |
| Chloe Martin | 2 |

Amira is in CHESS and CODE; Chloe in BOOKS and CODE; Ben and Dev are in one club each.
:::
:::

::: exercise Creation order {level=2}
A shop's database has tables `customers`, `products`, `orders` (with a foreign key to `customers`) and `order_lines` (with foreign keys to `orders` and `products`). Give an order in which the tables can be created, and an order in which their data can be deleted, with foreign keys enforced.
::: solution
Create parents before children: for example `customers`, `products`, `orders`, `order_lines` (`products` could also come third, or first). Delete in the reverse order: `order_lines`, then `orders`, then `customers` and `products` — otherwise the DBMS refuses to delete a row that a remaining child row still refers to.
:::
:::

::: exercise A one-to-one relationship {level=3}
Every Year 11 pupil may borrow one locker, and each locker is lent to at most one pupil. Some lockers are not lent at all. Show how to store this relationship with a foreign key, say which table it goes in, and which constraint makes it one-to-one rather than one-to-many. Why not simply add the locker's details to the `students` table?
::: solution
Put a nullable foreign key in `lockers`:

```sql
CREATE TABLE lockers (
    locker_no  TEXT PRIMARY KEY,
    corridor   TEXT NOT NULL,
    student_id INTEGER UNIQUE REFERENCES students(student_id)
);
```

The foreign key alone would allow one student to have many lockers (one-to-many). `UNIQUE` on `student_id` allows each student id at most once, which makes it one-to-one; `NULL` is allowed (and several `NULL`s do not break `UNIQUE`), so an unlent locker simply has no student. Putting the foreign key in `lockers` rather than `students` keeps it out of every row for Years 7–10 and 12–13, where it would always be empty. Merging lockers into `students` would lose the lockers that are not lent (their corridor and number have nowhere to live) — an insertion anomaly — and would mean a locker's details vanish when its pupil leaves.
:::
:::

::: exercise A design from scratch {level=3}
Design a database for a school's sports fixtures from this description: *The school has several teams, each in one sport and one age group, with one teacher as coach. Each fixture is a match on a date against an opposing school, played by one of our teams; we record the score. Students can play in several teams, and for each fixture we record which students played.* Give the tables with keys, and identify every many-to-many relationship and its link table.
::: solution
Entities: teacher, team, fixture, student, and (optionally) opposing school.

- $\text{teachers}(\underline{\text{teacher\_id}},\ \text{name})$
- $\text{teams}(\underline{\text{team\_id}},\ \text{sport},\ \text{age\_group},\ \text{coach\_id}^{*})$ — `coach_id` refers to `teachers` (one teacher coaches many teams).
- $\text{schools}(\underline{\text{school\_id}},\ \text{name})$
- $\text{fixtures}(\underline{\text{fixture\_id}},\ \text{team\_id}^{*},\ \text{school\_id}^{*},\ \text{date},\ \text{our\_score},\ \text{their\_score})$ — a team plays many fixtures; an opposing school appears in many fixtures.
- $\text{students}(\underline{\text{student\_id}},\ \text{name},\ \text{form})$
- $\text{squad}(\underline{\text{student\_id}^{*},\ \text{team\_id}^{*}})$ — link table for student–team (many-to-many).
- $\text{appearances}(\underline{\text{fixture\_id}^{*},\ \text{student\_id}^{*}})$ — link table for fixture–student (many-to-many: a fixture has many players and a student plays in many fixtures).

The two many-to-many relationships are student–team and student–fixture. A stricter design would require every appearance to be by a member of the fixture's team; that rule involves three tables and is enforced by the application (or by a composite foreign key to `squad` including `team_id`), which shows that not every rule fits neatly into a single constraint.
:::
:::
