A school keeps the results of a test in two lists: one of names and one of marks, so that `names[i]` got `marks[i]`. One afternoon somebody wants the marks in order, best first, and writes `marks.sort(reverse=True)`. The program still runs, but every report it prints from then on is wrong:

```python
names = ["Ava", "Ben", "Chloe", "Dev"]
marks = [62, 48, 75, 55]
names.sort()                 # someone sorts one list... (already alphabetical)
marks.sort(reverse=True)     # ...and someone sorts the other, best first
for i in range(len(names)):
    print(names[i], marks[i])
```

Output:

```text
Ava 75
Ben 62
Chloe 55
Dev 48
```

Chloe scored $75$, but the program now credits Ava with it. Nothing in the program says that `names[2]` and `marks[2]` belong together; the link exists only in the programmer's head, and one innocent line broke it. Lists like these, kept in step by position, are called **parallel arrays**, and they are fragile.

The cure is to keep everything about one pupil *in one value*: a **record**. This chapter looks at the ways Python offers to build records — tuples, named tuples, dictionaries and dataclasses — at what each is good for, and at one property that matters for every data structure in this course: whether a value can be changed after it is made.

## Records and fields

::: definition Record and field {#def-record}
A **record** is a single value made of a fixed collection of named parts, called **fields**, which may be of different types. A record describes one thing — one pupil, one book, one point on a map — and each field holds one fact about it.
:::

A record and an array are both made of parts, but they are opposites in two ways. An array's elements are all of the *same* type and are picked out by a *number* computed at run time (`marks[i]`); there can be any number of them. A record's fields may be of *different* types, are picked out by a *name* written in the program (`pupil.mark`), and there is a fixed set of them. A table in a database or a spreadsheet combines the two: each row is a record, and the table is an array of rows.

Exam boards and textbooks write record types in pseudocode by listing the fields and their types. In the style used in this course:

```text
RECORD Pupil
    name : String
    form : String
    mark : Integer
ENDRECORD

ava ← Pupil("Ava", "10B", 62)
OUTPUT ava.mark          // 62
ava.mark ← ava.mark + 3
```

The dot picks out a field: `ava.mark` is "the `mark` field of the record `ava`". Python has several ways to write this, and we take them in turn.

## Tuples

You have already used the simplest one. A **tuple** is a sequence of values written in round brackets, such as `(3, 4)` or `("Ava", "10B", 62)`. Like a list it keeps its items in order and allows indexing, but unlike a list it can never be changed.

::: definition Mutable and immutable {#def-mutable}
A value is **mutable** if it can be changed in place after it has been created, and **immutable** if it cannot. Lists, dictionaries and sets are mutable. Numbers, strings and tuples are immutable: operations on them produce *new* values and leave the old ones untouched.
:::

Tuples are Python's natural lightweight record: a fixed number of fields, in a fixed order, which may have different types. The parentheses are often optional, and a tuple can be **unpacked** into separate variables in one assignment.

::: example Returning two values {#ex-tuple}
Write a function that returns both the smallest and the largest value of a list, and use tuples to store a book record.
::: solution
A function can only return one value, but that value can be a tuple.

```python
def min_max(values):
    smallest, largest = values[0], values[0]
    for v in values[1:]:
        if v < smallest:
            smallest = v
        if v > largest:
            largest = v
    return smallest, largest          # one tuple holding two values

result = min_max([7, 3, 9, 4])
print(result, type(result).__name__)
low, high = min_max([7, 3, 9, 4])     # unpack the tuple into two names
print(low, high)

book = ("The Glass Lighthouse", "M. Okafor", 2019)
title, author, year = book
print(title, "was published in", year)
print(book[1])
book[2] = 2020
```

Output:

```text
(3, 9) tuple
3 9
The Glass Lighthouse was published in 2019
M. Okafor
Traceback (most recent call last):
  ...
TypeError: 'tuple' object does not support item assignment
```

The last line shows immutability at work: a tuple's fields cannot be reassigned. To "change" the year we must build a new tuple, `book = (book[0], book[1], 2020)`.
:::
:::

The same unpacking explains the familiar swap `a, b = b, a`. The right-hand side builds the tuple `(b, a)` from the *old* values first; only then are its two parts assigned to `a` and `b`.

Tuples have one weakness as records: the fields have no names. In a long program, `book[2]` says nothing about what it is, and if someone later adds a field in the middle — the publisher, say — every index after it silently changes meaning. Tuples are best for small records whose meaning is obvious from the position: coordinates `(x, y)`, a colour `(red, green, blue)`, a pair `(name, mark)` used for a few lines.

## Named tuples

A **named tuple** is a tuple whose fields also have names. You first define a new type by giving it a name and a list of field names; then you can make records of that type and read the fields either by name or by position.

```python
from collections import namedtuple

Book = namedtuple("Book", ["title", "author", "year"])

b = Book("The Glass Lighthouse", "M. Okafor", 2019)
print(b)
print(b.title, b.year)
print(b[2])                       # still a tuple: positions work too
b2 = b._replace(year=2020)        # a new record; b is unchanged
print(b2.year, b.year)
```

Output:

```text
Book(title='The Glass Lighthouse', author='M. Okafor', year=2019)
The Glass Lighthouse 2019
2019
2020 2019
```

A named tuple keeps everything good about a tuple — it is small, fast and immutable, and it unpacks — and adds readable field names and a helpful printed form. Since it is immutable, `_replace` does not change `b`; it returns a new record with one field different. (The leading underscore is only there so that the method name cannot clash with a field name.)

## Dictionaries as records

A dictionary maps keys to values ([[python-2/dictionaries]]), so a dictionary whose keys are field names works as a record:

```python
pupil = {"name": "Ava", "form": "10B", "mark": 62}
print(pupil["name"], pupil["mark"])
pupil["mark"] = 65                # dictionaries are mutable
pupil["makr"] = 70                # a typo: Python quietly adds a new field
print(pupil)
print(pupil.get("email", "no email"))
```

Output:

```text
Ava 62
{'name': 'Ava', 'form': '10B', 'mark': 65, 'makr': 70}
no email
```

Dictionary records are flexible: they are mutable, fields can be added or left out, and they are exactly what the `json` module reads and writes ([[programming-techniques/data-formats]]), so data arriving from a file or from the web often comes in this form. The flexibility is also the danger shown on the fourth line. There is no fixed list of fields, so a misspelt key does not cause an error: it creates a field nobody will ever read, and the real mark stays $65$. Reading a misspelt key, `pupil["makr"]` on a record without it, does raise a `KeyError` — but only when that line runs, perhaps months later.

## Dataclasses

For records that appear throughout a program, Python's best tool is the **dataclass**. You write a small class that lists the fields and their types, and Python generates the rest: a constructor, a readable printed form, and an equality test that compares field by field.

```python
from dataclasses import dataclass

@dataclass
class Pupil:
    name: str
    form: str
    mark: int = 0                  # a default value

a = Pupil("Ava", "10B", 62)
b = Pupil("Ben", "10C")
print(a)
print(b.mark)
a.mark += 3                        # fields can be changed
print(a.mark)
print(a == Pupil("Ava", "10B", 65))
```

Output:

```text
Pupil(name='Ava', form='10B', mark=62)
0
65
True
```

The line `@dataclass` before the class is a *decorator*: it tells Python to add the generated methods. The annotations `str` and `int` document the intended type of each field; Python does not enforce them when the program runs, but editors and checking tools do, and they make the record type read almost exactly like the pseudocode `RECORD Pupil … ENDRECORD`. Classes and objects in general are the subject of [[object-oriented-programming]]; here a class is used only as a record type.

A dataclass is mutable by default. Writing `@dataclass(frozen=True)` makes its records immutable, like named tuples:

```python
from dataclasses import dataclass

@dataclass(frozen=True)
class Point:
    x: int
    y: int

p = Point(3, 4)
visited = {p, Point(0, 0)}        # frozen records can go in a set
print(Point(3, 4) in visited)
p.x = 5
```

Output:

```text
True
Traceback (most recent call last):
  ...
dataclasses.FrozenInstanceError: cannot assign to field 'x'
```

Why could the frozen points be put in a set? That is the subject of the next section.

## Why immutability matters

Whether a record is mutable matters in two situations: when two names refer to the same record, and when a record is used as a key.

### Shared references

In Python, a variable holds a *reference* to a value, not the value itself ([[data-structures/arrays-and-lists]]). Assigning one variable to another copies the reference, so both names then refer to the same record.

::: example Two names, one record {#ex-alias}
Predict the output.

```python
a = {"name": "Ava", "mark": 62}
b = a                      # b is another name for the same record
c = dict(a)                # c is a copy
b["mark"] = 99
print(a["mark"], b["mark"], c["mark"])
```
::: solution
`a` and `b` refer to one dictionary; `c` refers to a new dictionary with the same contents. Changing the record through `b` is visible through `a`, but not through `c`.

```text
99 99 62
```

With an immutable record this surprise cannot happen: no one can change it in place, so it does not matter how many names refer to it. Any "change" builds a new record, which only the name it is assigned to sees.
:::
:::

That is the main argument for immutable records: they are **safe to share**. A function that receives a named tuple can be sure that no other part of the program will change it behind its back, and it cannot accidentally change the caller's data either. Mutable records are the right choice when a record really does change over time — a player's score, a bank account's balance — and is updated in many small steps; building a new record for every step would be clumsy.

::: warning Copying a list does not copy the records in it
`list(pupils)`, `pupils.copy()` and `pupils[:]` make a new list, but it holds references to the **same** record objects. This is called a **shallow copy**. Changing a record through one list changes it in the other; only adding or removing whole records affects one list alone. To copy the records too, build new ones (`[dict(p) for p in pupils]`) or use `copy.deepcopy`. With immutable records the question never arises, which is one more reason to prefer them when nothing needs to change.
:::

### Hashable values

Dictionaries and sets find their keys extremely quickly — in about one step, however many keys there are. [[data-structures/hash-tables]] explains how: each key is turned into a number, its **hash**, which says where in the table to look. For that to work, a key's hash must never change while it is in the table; if a key could be changed in place, it would be filed in the wrong place and never found again.

::: theorem Only hashable values can be keys {#thm-hashable}
A value can be a dictionary key or a set member only if it is **hashable**: its hash can be computed and never changes. In Python, numbers, strings, tuples whose items are all hashable, named tuples of hashable values and frozen dataclasses are hashable. Lists, dictionaries, sets and ordinary (mutable) dataclasses are not, and trying to use one as a key raises `TypeError: unhashable type`.
:::

A tuple is hashable only if everything inside it is, because immutability of the tuple does not reach inside the objects it refers to:

```python
team = ("Reds", ["Ava", "Ben"])     # a tuple holding a list
team[1].append("Chloe")             # the tuple cannot change, the list can
print(team)
try:
    print(hash(team))
except TypeError as e:
    print("TypeError:", e)
```

Output:

```text
('Reds', ['Ava', 'Ben', 'Chloe'])
TypeError: unhashable type: 'list'
```

Tuples as keys are extremely useful: a dictionary keyed by `(row, column)` stores a sparse grid, a set of `(x, y)` points records where a robot has been (Exercise 8), and a dictionary keyed by `(from_station, to_station)` stores the distances in a timetable.

::: quiz
Which of these can be used as a key in a Python dictionary? Select all that apply.
- [x] `(3, 4)`
- [ ] `[3, 4]`
- [x] `("Ava", (10, "B"))`
- [ ] `("Ava", ["10B"])`
- [x] `"10B"`
::: solution
Strings and tuples of hashable values are hashable. A list is not, and neither is a tuple that contains a list: its hash would depend on the list's contents, which could change.
:::
:::

## Choosing a record type

Each of the four ways of building a record has its place. The figure sorts them by two properties: whether the record is **mutable**, and whether its fields have **names**.

::: widget venn
sets: 2
expr: named - mutable
labels: named; mutable
caption: Place each record type in a region. Plain tuples are immutable with unnamed fields (outside both circles). Lists used as records are mutable with unnamed fields (mutable only). Dictionaries and ordinary dataclasses have named fields and are mutable (the overlap). Named tuples and frozen dataclasses have named fields and are immutable (the shaded region, named − mutable). The shaded region is usually the safest choice for data that does not change. Type mutable - named to see where the list sits.
:::

| | fields by | mutable? | hashable? | good for |
|---|---|---|---|---|
| tuple | position | no | if its items are | small, obvious records; returning several values; dictionary keys |
| named tuple | name or position | no | if its items are | readable immutable records; rows read from a file |
| dictionary | key (any string) | yes | no | flexible data from JSON or the web; fields that vary |
| dataclass | name | yes, or no with `frozen=True` | only if frozen | the main record types of a program |

As a rule of thumb: start with a dataclass for a record type you will use in many places, freeze it unless records really change, use a tuple or named tuple for small fixed groups, and keep dictionaries for data whose fields are not known in advance.

## Arrays of records

Most real data is a collection of records of one type: a class list, a library catalogue, a table of fixtures. In Python that is a list of records, and the parallel-array bug from the start of the chapter disappears, because each record carries all its fields with it wherever it moves.

Before the full program, here is the core idea on a small scale, with each record stored as a two-element list `[name, mark]` (the program tracer below cannot run classes, so it uses lists). Watch how `best` refers to a whole record, so the name and the mark can never come apart.

::: widget tracer
code: pupils = [["Ava", 62], ["Ben", 48], ["Chloe", 75], ["Dev", 55]] | best = pupils[0] | for p in pupils: |     if p[1] > best[1]: |         best = p | print(best[0], best[1])
vars: p; best
caption: Finding the record with the highest mark. Step through and watch best: it changes from Ava's record to Chloe's, and the comparison on line 4 only ever looks at field 1, the mark. Why is it enough to start with best = pupils[0] instead of a mark of 0? (Think about a test in which every mark is negative.)
:::

::: algorithm Find the record with the largest field {#alg-max-record}
```text
FUNCTION MaxBy(records, field)
    best ← records[0]
    FOR EACH r IN records
        IF r.field > best.field THEN
            best ← r
        ENDIF
    ENDFOR
    RETURN best
ENDFUNCTION
```
The list must not be empty. One pass, one comparison per record: $O(n)$.
:::

::: example A class list {#ex-class-list}
Store four pupils as dataclass records. Find the top mark and who got it, print the class best first, and work out the average mark of each form.
::: solution
```python
from dataclasses import dataclass

@dataclass
class Pupil:
    name: str
    form: str
    mark: int

pupils = [
    Pupil("Ava", "10B", 62),
    Pupil("Ben", "10C", 48),
    Pupil("Chloe", "10B", 75),
    Pupil("Dev", "10C", 55),
]

# the best mark, and who got it
best = pupils[0]
for p in pupils:
    if p.mark > best.mark:
        best = p
print("Top:", best.name, best.mark)

# best first; ties (none here) would keep their original order
for p in sorted(pupils, key=lambda p: p.mark, reverse=True):
    print(f"{p.name:6}{p.form:5}{p.mark}")

# the average mark of each form
totals = {}
counts = {}
for p in pupils:
    totals[p.form] = totals.get(p.form, 0) + p.mark
    counts[p.form] = counts.get(p.form, 0) + 1
for form in sorted(totals):
    print(form, totals[form] / counts[form])
```

Output:

```text
Top: Chloe 75
Chloe 10B  75
Ava   10B  62
Dev   10C  55
Ben   10C  48
10B 68.5
10C 51.5
```

The first part is [[#alg-max-record]]. Sorting uses a **key function** ([[programming-techniques/higher-order-functions]]): `sorted` compares the records by `p.mark` but moves whole records, so names and marks stay together. The averages use two dictionaries keyed by form: $(62 + 75)/2 = 68.5$ and $(48 + 55)/2 = 51.5$.
:::
:::

::: example From parallel arrays to records {#ex-zip}
Repair the program at the start of the chapter: turn the parallel lists into a list of `(name, mark)` tuples and sort it best first.
::: solution
`zip` walks along both lists at once and pairs up the items at the same position, which is exactly the link the parallel lists were relying on.

```python
names = ["Ava", "Ben", "Chloe", "Dev"]
marks = [62, 48, 75, 55]
records = list(zip(names, marks))
records.sort(key=lambda r: r[1], reverse=True)
for name, mark in records:
    print(name, mark)
```

Output:

```text
Chloe 75
Ava 62
Dev 55
Ben 48
```

Once the records exist, every name moves with its mark. The `for name, mark in records` line unpacks each tuple as it goes.
:::
:::

How are records laid out in memory? In a language like C, a record (a `struct`) is a block in which the fields sit one after another at fixed offsets: if a pupil record has a 20-byte name, a 4-byte form and a 4-byte mark, then the mark is always $24$ bytes from the start of the record. An array of such records is one long block, and the address of `pupils[i].mark` is $b + i \times 28 + 24$ — the array rule of [[data-structures/arrays-and-lists#thm-address]] with the record's size as the element size, plus the field's offset. Python's records are objects reached by references, so the list holds references and each record lives elsewhere, but the idea is the same: finding a field by name takes constant time.

::: quiz
A list `pupils` holds dataclass records (not frozen). After `backup = list(pupils)`, the program runs `pupils[0].mark = 0`. What is `backup[0].mark` now?
- [ ] the old mark, because `backup` is a copy
- [x] `0`, because both lists refer to the same record objects
- [ ] an error, because `backup` cannot be changed
::: solution
`list(pupils)` is a shallow copy: a new list holding the same references. `pupils[0]` and `backup[0]` are the same object, so the change is seen through both. Had the program replaced the record, `pupils[0] = Pupil(...)`, `backup` would still hold the old one.
:::
:::

::: history
Business computing gave records their central place. COBOL, designed in 1959 by a committee of computer makers and users and shaped by Grace Hopper's earlier FLOW-MATIC language, described a file as a series of records, each divided into named fields with given sizes, in a separate DATA DIVISION of the program — so that the layout of a payroll record could be read and checked by people who were not programmers. Later languages kept the idea under other names: *records* in Pascal, *structures* (`struct`) in C. Python added named tuples to its standard library in version 2.6 (2008), and dataclasses, proposed by Eric V. Smith, in Python 3.7 (2018).
:::

## Where this leads

Records are the building blocks of the structures that follow. A **node** of a linked list ([[data-structures/linked-lists]]) is a record with two fields: a value and a reference to the next node. A node of a tree ([[data-structures/trees]]) is a record with a value and references to its children. Hash tables ([[data-structures/hash-tables]]) explain why keys must be hashable, and they store records keyed by one of their fields. In the next chapter, [[data-structures/stacks]], we return to sequences and restrict a list so that it can only be changed at one end. Records with behaviour of their own — methods that check and update their fields — are the subject of [[object-oriented-programming]], and tables of records stored on disk and searched by field are the subject of [[databases-and-sql]].

::: summary
- A **record** groups a fixed set of named **fields**, possibly of different types, that describe one thing; an array of records replaces fragile **parallel arrays**.
- **Tuples** are immutable records with fields by position; they unpack (`x, y = point`) and let a function return several values.
- **Named tuples** add field names to tuples; **dictionaries** are flexible mutable records but silently accept misspelt keys; **dataclasses** declare the fields of a record type clearly, and `frozen=True` makes them immutable.
- **Immutable** values cannot change in place, so they are safe to share between parts of a program; mutable records suit data that genuinely changes.
- Copying a list of records is a **shallow copy**: both lists share the same record objects.
- Only **hashable** values (numbers, strings, tuples of hashable values, frozen dataclasses) can be dictionary keys or set members.
:::

## Exercises

::: exercise Swap and update {level=1}
What does this program print?

```python
a, b = 3, 7
a, b = b, a + b
print(a, b)
```
::: solution
The right-hand side is evaluated first, using the old values: `(7, 3 + 7)`, that is `(7, 10)`. Then `a` becomes $7$ and `b` becomes $10$. It prints `7 10`.
:::
:::

::: exercise A named tuple {level=1 check="13"}
What number does this program print? (Enter the number.)

```python
from collections import namedtuple
Point = namedtuple("Point", ["x", "y"])
p = Point(3, 4)
q = p._replace(x=10)
print(p.x + q.x)
```
::: solution
`_replace` returns a new point `Point(x=10, y=4)` and leaves `p` unchanged, so `p.x` is still $3$. The program prints $3 + 10 = 13$.
:::
:::

::: exercise Record or array? {level=1}
For each collection, say whether it is better stored as a record (fixed named fields) or as an array (any number of items of one kind), and suggest a Python type. (a) The title, director, year and running time of one film. (b) The running times of all the films in a festival. (c) The red, green and blue values of one colour. (d) The colours of all the pixels in one row of an image.
::: solution
(a) A record: four fields of different types describing one film; a dataclass, or a named tuple if it will not change. (b) An array: any number of values of one kind; a list of numbers. (c) A record, but a very small one whose positions are standard: a tuple `(r, g, b)` is the usual choice. (d) An array of records: a list of `(r, g, b)` tuples.
:::
:::

::: exercise Shallow copy {level=2}
Predict the output, then explain it.

```python
pupils = [{"name": "Ava", "mark": 62}, {"name": "Ben", "mark": 48}]
backup = list(pupils)          # a copy of the list...
pupils[0]["mark"] = 0
pupils.append({"name": "Chloe", "mark": 75})
print(len(backup), backup[0]["mark"])
```
::: solution
It prints `2 0`. `list(pupils)` makes a new list containing references to the same two dictionaries. Changing Ava's mark changes the one dictionary both lists refer to, so `backup[0]["mark"]` is `0`. Appending Chloe changes only the list `pupils`; `backup` still has two items. To make a backup that is safe from both kinds of change, copy the records too: `backup = [dict(p) for p in pupils]`.
:::
:::

::: exercise Who passed? {level=2}
`results` is a list of `(name, mark)` tuples. Write a function `passed(records, pass_mark)` that returns a list of the **names** of the pupils whose mark is at least `pass_mark`, best mark first. Test it on `[("Ava", 62), ("Ben", 48), ("Chloe", 75), ("Dev", 55), ("Eli", 50)]` with a pass mark of $50$.
::: solution
```python
results = [("Ava", 62), ("Ben", 48), ("Chloe", 75), ("Dev", 55), ("Eli", 50)]

def passed(records, pass_mark):
    good = [r for r in records if r[1] >= pass_mark]
    good.sort(key=lambda r: r[1], reverse=True)
    return [name for name, mark in good]

print(passed(results, 50))
```

Output:

```text
['Chloe', 'Ava', 'Dev', 'Eli']
```

Eli, with exactly $50$, passes because the test is `>=`: a boundary case worth testing on purpose ([[python-2/testing-your-code]]). The function filters first and then sorts the shorter list, and returns new lists, leaving `results` unchanged.
:::
:::

::: exercise Find the bug {level=2}
A programmer stores the bookings of a sports hall as a list of tuples `(day, hour, club)`. To move the Chess club's booking from hour $16$ to hour $17$ they write

```python
bookings = [("Mon", 16, "Chess"), ("Tue", 15, "Judo")]
for b in bookings:
    if b[2] == "Chess":
        b[1] = 17
```

What happens, and how should it be written?
::: solution
The program stops with `TypeError: 'tuple' object does not support item assignment`, because tuples are immutable. There are two good fixes. Keep the tuples immutable and **replace** the record in the list:

```python
for i in range(len(bookings)):
    day, hour, club = bookings[i]
    if club == "Chess":
        bookings[i] = (day, 17, club)
```

Or, if bookings change often, make the record type mutable, for example a dataclass `Booking` with fields `day`, `hour` and `club`, and write `b.hour = 17`. Note that rebinding the loop variable, `b = (b[0], 17, b[2])`, would *not* work: it changes what `b` refers to but not what the list holds.
:::
:::

::: exercise Typos in records {level=3}
Run this program and explain the output. Then explain how `slots=True` changes things.

```python
from dataclasses import dataclass

@dataclass
class Pupil:
    name: str
    mark: int

p = Pupil("Ava", 62)
p.makr = 70                  # typo
print(p)

@dataclass(slots=True)
class SafePupil:
    name: str
    mark: int

q = SafePupil("Ava", 62)
try:
    q.makr = 70
except AttributeError as e:
    print("AttributeError:", e)
```
::: solution
Output:

```text
Pupil(name='Ava', mark=62)
AttributeError: 'SafePupil' object has no attribute 'makr' and no __dict__ for setting new attributes
```

An ordinary Python object keeps its attributes in a hidden dictionary, so — exactly like a dictionary record — assigning to a misspelt name quietly creates a new attribute. Worse, the printed form only shows the declared fields, so the stray `makr` does not even appear, and the mark stays $62$. With `slots=True` (Python 3.10 and later), the object stores exactly the declared fields in fixed places, like a C `struct`, and has no dictionary for new attributes; the typo is reported immediately, at the line that made it. (The precise wording of the error message differs slightly between Python versions.) Slotted records also use less memory, which matters when a program holds millions of them.
:::
:::

::: exercise Where has the robot been? {level=3 check="8"}
A robot starts at $(0, 0)$ and moves one square at a time: `N` adds $1$ to $y$, `S` subtracts $1$, `E` adds $1$ to $x$, `W` subtracts $1$. Write a function that returns the number of **different** squares the robot visits, counting the start, using a set of `(x, y)` tuples. How many different squares does the route `NNESSWWN` visit? (Enter the number.)
::: solution
```python
def squares_visited(moves):
    x, y = 0, 0
    seen = {(x, y)}                      # a set of (x, y) tuples
    step = {"N": (0, 1), "S": (0, -1), "E": (1, 0), "W": (-1, 0)}
    for m in moves:
        dx, dy = step[m]
        x, y = x + dx, y + dy
        seen.add((x, y))
    return len(seen)

print(squares_visited("NNESSWWN"))
print(squares_visited("NESW"))
```

Output:

```text
8
4
```

The route `NNESSWWN` passes through $(0,1)$, $(0,2)$, $(1,2)$, $(1,1)$, $(1,0)$, back to $(0,0)$, then $(-1,0)$ and $(-1,1)$: $8$ different squares out of $9$ positions, since the start is visited twice. The set stores each square once. This works only because tuples of numbers are hashable; a list `[x, y]` could not be put in a set. Each `add` and each membership test takes about one step on average ([[data-structures/hash-tables]]), so the function is $O(n)$ for a route of $n$ moves, whereas keeping the squares in a list and checking `in` before adding would be $O(n^2)$.
:::
:::
