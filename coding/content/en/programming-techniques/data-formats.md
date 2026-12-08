Your form tutor asks you to write a program that records which clubs each student goes to. You build a lovely list of dictionaries, add a few students, print a report — and close the program. Next morning the list is gone. Everything a program holds in variables disappears when it stops, so any data worth keeping must be written to a file. And the file is not only for your own program: the tutor wants to open it in a spreadsheet, and the school's website wants to show the club lists. They can only do that if the file is in a format they all understand.

This chapter is about two such formats. **CSV** stores a table — rows and columns, like a spreadsheet — and **JSON** stores nested data — lists inside dictionaries inside lists, like the structures you already build in Python. Both are plain text, so you can open them in any editor and read them yourself. Python has a module for each, `csv` and `json`, and with them saving and loading takes a few lines. The harder and more interesting part is what happens when the data in a file is not what you expected, which, with real data, is most of the time.

## Records, fields and delimiters {#sec-records}

Most data that programs store has the same shape: many **records**, one per thing (a student, a reading, a sale), each made of the same **fields** (name, form, mark). The simplest way to put such data in a text file is one record per line, with the fields separated by a chosen character.

::: definition CSV {#def-csv}
A **CSV file** (comma-separated values) is a text file holding a table. Each line is one **record** (row); within a line, the **fields** (columns) are separated by a comma, the **delimiter**. Usually the first line is a **header row** giving the name of each field. A field that itself contains a comma, a double quote or a line break is enclosed in double quotes, and a double quote inside such a field is written twice (`""`).
:::

Here is a CSV file of marks:

```text
name,form,mark
Asha,10B,72
Ben,10A,38
"Chen, Li",10B,55
```

The quotes around `Chen, Li` tell a reader that the comma inside them is part of the name, not a delimiter. That rule is the reason not to read CSV with `line.split(",")`:

```python
line = '"Chen, Li",10B,55'
print(line.split(","))
```

Output:

```text
['"Chen', ' Li"', '10B', '55']
```

Four fields instead of three, with stray quotes. Splitting correctly needs a reader that remembers whether it is inside quotes. Step through one in the tracer.

::: widget tracer
code: line = '"Chen, Li",10B,55' | fields = [] | field = "" | inside = False | for ch in line: |     if ch == '"': |         inside = not inside |     elif ch == "," and not inside: |         fields.append(field) |         field = "" |     else: |         field = field + ch | print(fields + [field])
vars: ch; inside; field; fields
caption: A CSV splitter that understands quotes. `inside` switches on at the first quote and off at the second, so the comma in "Chen, Li" is added to the field instead of ending it. Step until `ch` is that comma and watch which branch runs. Then imagine deleting `and not inside`: you would get the four wrong fields of `split`. Real CSV readers also handle doubled quotes and line breaks inside fields — one more reason to use the `csv` module.
:::

## The csv module {#sec-csv}

Python's `csv` module does all of this correctly. Writing is done with `csv.writer`, whose `writerow` method takes a list of fields and writes one correctly quoted line (`writerows` writes a list of such lists).

::: example Writing a CSV file {#ex-csv-write}
Write the marks table, including a name with a comma in it, to `marks.csv`, then display the file.
::: solution
```python
import csv

students = [
    ["name", "form", "mark"],
    ["Asha", "10B", 72],
    ["Ben", "10A", 38],
    ["Chen, Li", "10B", 55],
]

with open("marks.csv", "w", newline="") as f:
    writer = csv.writer(f)
    writer.writerows(students)

with open("marks.csv") as f:
    print(f.read(), end="")
```

Output:

```text
name,form,mark
Asha,10B,72
Ben,10A,38
"Chen, Li",10B,55
```

The writer added the quotes around `Chen, Li` by itself, and turned the numbers into text. The argument `newline=""` should always be given when opening a file for the `csv` module: the module writes its own line endings, and without it some systems (Windows in particular) end up with a blank line after every row.
:::
:::

Reading is the reverse: `csv.reader` turns each line into a list of strings. More convenient is `csv.DictReader`, which uses the header row to turn each line into a dictionary, so that you can write `row["mark"]` instead of remembering that the mark is field number 2.

::: example Reading with DictReader {#ex-csv-read}
Read `marks.csv` and print each student's form and the mean mark.
::: solution
```python
import csv

with open("marks.csv", newline="") as f:
    total = 0
    count = 0
    for row in csv.DictReader(f):
        total = total + int(row["mark"])
        count = count + 1
        print(row["name"], "is in", row["form"])
print("mean mark:", round(total / count, 1))
```

Output:

```text
Asha is in 10B
Ben is in 10A
Chen, Li is in 10B
mean mark: 55.0
```

Each `row` is a dictionary such as `{'name': 'Asha', 'form': '10B', 'mark': '72'}`. The comma in Chen's name was handled for us. Notice `int(row["mark"])`: see the warning below.
:::
:::

::: warning Everything in a CSV file is text
A CSV file has no idea which fields are numbers. When you read it back, *every* field is a string: `row["mark"]` is `'72'`, not `72`. Forgetting this gives errors such as `TypeError: can only concatenate str (not "int") to str` for `row["mark"] + 5`, or — worse, because there is no error — wrong answers: `"9" > "10"` is `True`, because strings are compared letter by letter, and `max` of the strings `"72"`, `"38"`, `"100"` is `"72"`. Convert each field to the type you need (`int`, `float`) as soon as you read it, and be ready for the conversion to fail ([[#sec-messy]]).
:::

There is also `csv.DictWriter`, which writes dictionaries: you give it the list of field names, call `writeheader()` once, and then `writerow(d)` for each dictionary. Many spreadsheets use other delimiters, such as a semicolon in countries where the comma is the decimal point; `csv.reader(f, delimiter=";")` reads those.

::: quiz
A CSV file has the line `"Smith, Jo",11C,"said ""hi""",64`. How many fields does it contain, and what is the third?
- [ ] $5$ fields; the third is `said`
- [x] $4$ fields; the third is `said "hi"`
- [ ] $4$ fields; the third is `"said ""hi"""`
- [ ] $6$ fields; the third is `""hi""`
::: solution
The quoted field `"Smith, Jo"` contains a comma but is one field. The third field is quoted too, and inside it each `""` stands for one double quote, so its value is `said "hi"`. The four fields are `Smith, Jo`, `11C`, `said "hi"` and `64`.
:::
:::

## JSON: nested data as text {#sec-json}

A table is fine when every record has the same flat fields. But much data is **nested**: a club has a list of members; each member has a list of languages they know; an online order has a customer, a delivery address and a list of items, each with its own fields. Squeezing that into rows and columns is awkward. JSON writes it down directly.

::: definition JSON {#def-json}
**JSON** (JavaScript Object Notation) is a text format for data built from:

- **objects**: unordered collections of `"key": value` pairs in curly brackets, with keys that are strings in double quotes;
- **arrays**: ordered lists of values in square brackets;
- **strings** in double quotes, **numbers**, the literals `true`, `false` and `null`.

Objects and arrays can contain one another to any depth. Commas separate items; there is no comma after the last one.
:::

JSON maps almost exactly onto Python's own types, which is why it is so convenient:

| JSON | Python |
|---|---|
| object `{"a": 1}` | dictionary `{"a": 1}` |
| array `[1, 2]` | list `[1, 2]` |
| string `"hi"` | `str` |
| number `3`, `2.5` | `int`, `float` |
| `true`, `false` | `True`, `False` |
| `null` | `None` |

The `json` module converts in both directions. `json.dumps(value)` ("dump to string") turns a Python value into JSON text, and `json.loads(text)` turns JSON text back into a Python value. `json.dump(value, f)` and `json.load(f)` do the same with an open file.

::: example A club as JSON {#ex-json-dump}
Store a club, with a list of members each with a list of languages, as JSON text, laid out for people to read.
::: solution
```python
import json

club = {
    "name": "Coding Club",
    "room": "C12",
    "members": [
        {"name": "Asha", "year": 10, "languages": ["Python", "Scratch"]},
        {"name": "Ben", "year": 11, "languages": []},
    ],
    "meets_weekly": True,
    "leader": None,
}

print(json.dumps(club, indent=2))
```

Output:

```text
{
  "name": "Coding Club",
  "room": "C12",
  "members": [
    {
      "name": "Asha",
      "year": 10,
      "languages": [
        "Python",
        "Scratch"
      ]
    },
    {
      "name": "Ben",
      "year": 11,
      "languages": []
    }
  ],
  "meets_weekly": true,
  "leader": null
}
```

`indent=2` puts each item on its own line, indented two spaces per level; without it the whole thing is one long line, which is smaller but harder to read. Note that `True` became `true` and `None` became `null`. Unlike a CSV file, the numbers stay numbers: `json.loads` will give back `10`, not `'10'`.
:::
:::

JSON data is a **tree**: the outer object is the root, and each object or array has its values as children. Drawing it as one shows how deep the nesting goes and what path leads to each value.

::: widget graph
nodes: club@4,4; name@0,3; room@1,3; members@4,3; meets weekly@6,3; leader@7,3; member 0@2.5,2; member 1@5.5,2; Asha@1,1; year 10@2,1; languages 0@3.5,1; Ben@4.5,1; year 11@5.5,1; languages 1@6.5,1; Python@3,0; Scratch@4,0
edges: club-name; club-room; club-members; club-meets weekly; club-leader; members-member 0; members-member 1; member 0-Asha; member 0-year 10; member 0-languages 0; member 1-Ben; member 1-year 11; member 1-languages 1; languages 0-Python; languages 0-Scratch
algorithm: dfs
start: club
caption: The club data as a tree. Each object or array is a node whose children are its values. The path from the root to "Scratch" — club, members, member 0, languages — is exactly the chain of indexes `club["members"][0]["languages"][1]`. Step through the depth-first search: it visits the values in the same order as the indented JSON text above.
:::

To reach a value, follow the path with one index per level: `club["members"][0]["languages"][1]` is `"Scratch"`. Because nested data is defined in terms of smaller nested data, functions that process all of it are often recursive ([[programming-techniques/recursion]]).

::: warning JSON is stricter than Python
JSON looks like Python but is not the same. Keys and strings need **double** quotes (`{'name': 'Asha'}` is not JSON). There are no trailing commas, no comments, and the literals are `true`, `false`, `null`. Keys must be strings: `json.dumps({7: "seven"})` silently turns the key into `"7"`. And there are no tuples: a tuple is written as an array and comes back as a list. So a value does not always survive a round trip unchanged:

```python
import json

data = {"scores": (3, 4), 7: "seven", "ok": True}
text = json.dumps(data)
print(text)
back = json.loads(text)
print(back)
print(back == data)
```

Output:

```text
{"scores": [3, 4], "7": "seven", "ok": true}
{'scores': [3, 4], '7': 'seven', 'ok': True}
False
```
:::

## Choosing a format {#sec-choosing}

Both formats are text, both are understood by almost every language and tool, and both are easy to produce from Python. They suit different shapes of data.

| | CSV | JSON |
|---|---|---|
| shape | one flat table: rows of the same fields | any nesting of objects and arrays |
| types | everything is text | strings, numbers, true/false, null |
| opens in a spreadsheet | yes, directly | not directly |
| size | small: field names once, in the header | larger: keys repeated in every object |
| typical use | exports from spreadsheets and databases, data sets, logs | settings files, saved game states, data exchanged by web services |

A rule of thumb: if the data would sit naturally in a spreadsheet with one row per thing, use CSV. If records contain lists or sub-records, or different records have different fields, use JSON. Databases are a third option once data is large, shared by many users or must be searched quickly ([[databases-and-sql]]).

::: example Converting CSV to JSON {#ex-convert}
A CSV file of marks has the columns `name`, `form` and `mark`. Convert it into a JSON file that groups the students by form, with the marks stored as numbers, then read the JSON back and report the number of students and best mark in each form.
::: solution
The grouped data is a dictionary from form to a list of student dictionaries — nested, so JSON is the natural format.

```python
import csv
import json

with open("marks.csv", "w", newline="") as f:
    f.write("name,form,mark\nAsha,10B,72\nBen,10A,38\nChen,10B,55\nDara,10A,91\nEli,10B,47\n")

forms = {}
with open("marks.csv", newline="") as f:
    for row in csv.DictReader(f):
        form = row["form"]
        if form not in forms:
            forms[form] = []
        forms[form].append({"name": row["name"], "mark": int(row["mark"])})

with open("forms.json", "w") as f:
    json.dump(forms, f, indent=2)

with open("forms.json") as f:
    loaded = json.load(f)
for form in loaded:
    best = 0
    for student in loaded[form]:
        best = max(best, student["mark"])
    print(form, len(loaded[form]), "students, best", best)
```

Output:

```text
10B 3 students, best 72
10A 2 students, best 91
```

The first three lines only create a sample file to work on. The file `forms.json` begins `{"10B": [{"name": "Asha", "mark": 72}, …` (spread over several lines by `indent=2`). Because the mark was converted with `int` before saving, it is a JSON number and comes back as an `int`: no conversion is needed after `json.load`. The forms appear in the order they were first met in the CSV file, because Python dictionaries keep insertion order.
:::
:::

## Missing and malformed data {#sec-messy}

Real files are untidy. Fields are left blank, lines are cut short, someone types `lots` where a number belongs, a JSON file is half-written when the program that was saving it crashed. A program that reads data must decide, for each kind of problem, whether to skip the record, fill in a value, or stop — and it must never silently treat bad data as good. The tools are those of [[programming-techniques/error-handling]]: validation and narrow `try`/`except` blocks.

::: algorithm Loading records safely {#alg-load-safely}
```text
FUNCTION LoadRecords(file)
    good ← empty list ; problems ← empty list
    FOR EACH row IN file (with its line number)
        IF a required field is missing or empty THEN
            add "line n: missing field" to problems
        ELSE
            TRY to convert each field to its type
            IF a conversion fails THEN
                add "line n: bad value" to problems
            ELSE
                add the converted row to good
            ENDIF
        ENDIF
    ENDFOR
    RETURN good, problems
ENDFUNCTION
```
:::

Returning the problems rather than printing them leaves the caller free to decide: show them to the user, write them to a log, or refuse the whole file if there are too many.

::: example Rainfall readings with gaps {#ex-rain}
A weather club's file has columns `station`, `date` and `rain_mm`. Some readings are missing, one says `lots`, and one line has only two fields. Load the valid readings with the rain as a number, and report every bad line with its line number.
::: solution
`csv.DictReader` fills in `None` for fields missing at the end of a short line, and an empty string for a field that is present but blank; `reader.line_num` is the line number in the file.

```python
import csv

with open("readings.csv", "w", newline="") as f:
    f.write("station,date,rain_mm\n")
    f.write("Hilltop,2026-03-01,4.2\n")
    f.write("Hilltop,2026-03-02,\n")
    f.write("Riverside,2026-03-01,7.5\n")
    f.write("Riverside,2026-03-02,lots\n")
    f.write("Riverside,2026-03-03\n")
    f.write("Hilltop,2026-03-03,0\n")

def load_readings(filename):
    """Return (good, problems): valid rows as dictionaries, and messages for bad rows."""
    good = []
    problems = []
    with open(filename, newline="") as f:
        reader = csv.DictReader(f)
        for row in reader:
            line = reader.line_num
            rain = row["rain_mm"]
            if rain is None:
                problems.append("line " + str(line) + ": too few fields")
            elif rain == "":
                problems.append("line " + str(line) + ": missing rain_mm")
            else:
                try:
                    row["rain_mm"] = float(rain)
                except ValueError:
                    problems.append("line " + str(line) + ": rain_mm is not a number: " + rain)
                else:
                    good.append(row)
    return good, problems

good, problems = load_readings("readings.csv")
for row in good:
    print(row)
for p in problems:
    print(p)
```

Output:

```text
{'station': 'Hilltop', 'date': '2026-03-01', 'rain_mm': 4.2}
{'station': 'Riverside', 'date': '2026-03-01', 'rain_mm': 7.5}
{'station': 'Hilltop', 'date': '2026-03-03', 'rain_mm': 0.0}
line 3: missing rain_mm
line 5: rain_mm is not a number: lots
line 6: too few fields
```

Notice the distinction between a reading of `0` (valid: it did not rain) and a missing reading. Filling every gap with $0$ would make the averages wrong without anyone noticing: missing is not the same as zero. This program keeps the two apart, so the person analysing the data can decide what a gap means.
:::
:::

A JSON file is either valid or it is not: if any character is wrong, `json.loads` or `json.load` raises `json.JSONDecodeError` (a kind of `ValueError`), whose message gives the line and column where reading failed:

```python
import json

for text in ['{"name": "Asha", "year": 10}', "{'name': 'Asha'}", '{"year": 10']:
    try:
        print(json.loads(text))
    except json.JSONDecodeError as err:
        print("not valid JSON:", err)
```

Output:

```text
{'name': 'Asha', 'year': 10}
not valid JSON: Expecting property name enclosed in double quotes: line 1 column 2 (char 1)
not valid JSON: Expecting ',' delimiter: line 1 column 12 (char 11)
```

Valid JSON can still contain the wrong data — a missing key, a string where a number should be — so after loading, check what you rely on: `"year" in record`, `isinstance(record["year"], int)`. And when your own program saves JSON, a crash halfway through can leave a broken file. Careful programs write to a temporary file first and rename it over the old one only once writing has finished, so there is always one complete copy.

::: quiz
A CSV file of test results has a blank in the `score` column for a student who was absent. What should a program that computes the class mean usually do with that row?
- [ ] Treat the blank as $0$.
- [ ] Stop with an error and report nothing.
- [x] Leave the row out of the mean and report that one score was missing.
- [ ] Replace the blank with the mean of the other scores and say nothing.
::: solution
An absent student did not score $0$, so counting the blank as $0$ lowers the mean wrongly. Stopping throws away all the good data. Leaving the row out of the calculation, and saying so, gives the right mean of the scores we have and lets a person decide what to do about the gap. (Filling gaps with an estimate is sometimes done in statistics, but never silently.)
:::
:::

::: history
Comma-separated data is older than personal computers: by the 1970s programs on mainframe computers already read lists of values separated by commas, and later spreadsheets and databases used such files to exchange tables. But for decades there was no single written standard, and programs disagreed about quotes and line breaks. In 2005 Yakov Shafranovich wrote RFC 4180, which describes the common format — commas, optional header, double quotes around special fields, doubled quotes inside them. JSON came from Douglas Crockford, who in the early 2000s noticed that the way JavaScript writes objects and arrays made a simple, language-independent data format, and published it on a one-page website. It was described in RFC 4627 in 2006, standardised as ECMA-404 in 2013, and is defined today by RFC 8259 (2017). Its simplicity — the grammar fits on a business card — is a large part of why it replaced more complicated formats for web data.
:::

## Where this leads

Data stored in files is the input to everything in [[working-with-data]] and the starting point for the projects in [[software-projects]]. When data grows large or many users must change it at once, files give way to databases ([[databases-and-sql/why-databases]]), and JSON is the usual way web services send data to each other across the network ([[networks-advanced/the-web-and-http]]). In [[programming-techniques/higher-order-functions]] you will see compact ways to filter and sort the records you have loaded, and in [[programming-techniques/testing-and-validation]] how to test a loader with deliberately broken files.

::: summary
- **CSV** stores one flat table as text: one record per line, fields separated by commas, a header row, and double quotes around fields containing commas, quotes or line breaks.
- Use the `csv` module, not `split(",")`: `csv.writer`, `csv.reader`, `csv.DictReader`, `csv.DictWriter`, and always `newline=""` when opening the file.
- Every field read from CSV is a **string**: convert with `int` or `float` straight away.
- **JSON** stores nested objects, arrays, strings, numbers, `true`/`false` and `null`; it maps onto Python dictionaries, lists, `str`, `int`/`float`, `True`/`False` and `None`. Use `json.dump`/`json.load` (files) and `json.dumps`/`json.loads` (strings).
- JSON is strict: double quotes, no trailing commas, string keys only; tuples come back as lists.
- Choose CSV for flat tables and spreadsheets, JSON for nested data and settings.
- Real data has gaps and errors: validate each record, convert inside narrow `try` blocks, report problems with line numbers, and never treat missing as zero.
:::

## Exercises

::: exercise Quoting by hand {level=1}
Write the CSV line that `csv.writer` produces for the record `["Ng, Amy", "10C", "She said \"yes\"", 81]`. How many fields does it have?
::: solution
```text
"Ng, Amy",10C,"She said ""yes""",81
```

Four fields. The first is quoted because it contains a comma; the third because it contains double quotes, each of which is doubled. Running `csv.writer` on the record confirms this exact line.
:::
:::

::: exercise From JSON to Python {level=1}
What does `json.loads('{"open": true, "visits": [3, 0, null], "rate": 2.5}')` return? Give the type of each value.
::: solution
```text
{'open': True, 'visits': [3, 0, None], 'rate': 2.5}
```

A `dict` whose `"open"` is the `bool` `True`, whose `"visits"` is a `list` of two `int`s and `None`, and whose `"rate"` is the `float` $2.5$.
:::
:::

::: exercise Why does it fail? {level=1}
A student reads `marks.csv` with `csv.DictReader` and writes `if row["mark"] > 50:`. What happens, and how should the line be written?
::: solution
`row["mark"]` is a string such as `'72'`, and comparing a string with an integer raises `TypeError: '>' not supported between instances of 'str' and 'int'`. Write `if int(row["mark"]) > 50:` — or, better, convert once when the row is read and store the number. (If the student had written `row["mark"] > "50"` there would be no error, but the comparison would be alphabetical: `"9" > "50"` is `True` and `"100" > "50"` is `False`.)
:::
:::

::: exercise Total of a column {level=2 check="25.2"}
Write a program that creates `sales.csv` with header `item,price,qty` and the rows `pen,1.20,5`, `pad,3.50,2`, `ruler,0.80,4` and `bag,9.00,1`, then reads it with `csv.DictReader` and prints the total takings $\sum \text{price} \times \text{qty}$, rounded to 2 decimal places. (Enter the total.)
::: solution
```python
import csv

with open("sales.csv", "w", newline="") as f:
    writer = csv.writer(f)
    writer.writerow(["item", "price", "qty"])
    writer.writerows([["pen", "1.20", 5], ["pad", "3.50", 2], ["ruler", "0.80", 4], ["bag", "9.00", 1]])

total = 0
with open("sales.csv", newline="") as f:
    for row in csv.DictReader(f):
        total = total + float(row["price"]) * int(row["qty"])
print(round(total, 2))
```

Output:

```text
25.2
```

$1.20 \times 5 + 3.50 \times 2 + 0.80 \times 4 + 9.00 \times 1 = 6 + 7 + 3.2 + 9 = 25.2$. The prices are written as strings so that `1.20` keeps its two decimal places in the file; they are converted with `float` and the quantities with `int` as each row is read. The `round` matters: floating-point arithmetic can leave a tiny error such as `25.200000000000003` ([[data-representation]]).
:::
:::

::: exercise Only the last row survives {level=2}
This program should save every score, but the file ends up with only one line. Explain why and fix it.

```python
import csv

scores = [["Asha", 72], ["Ben", 38], ["Chen", 55]]
for record in scores:
    with open("scores.csv", "w", newline="") as f:
        csv.writer(f).writerow(record)
```
::: solution
Opening a file with mode `"w"` **empties** it. The file is opened afresh on every pass of the loop, so each record wipes out the one before, and only `Chen,55` remains. Open the file once, outside the loop:

```python
import csv

scores = [["Asha", 72], ["Ben", 38], ["Chen", 55]]
with open("scores.csv", "w", newline="") as f:
    writer = csv.writer(f)
    for record in scores:
        writer.writerow(record)

with open("scores.csv") as f:
    print(f.read(), end="")
```

Output:

```text
Asha,72
Ben,38
Chen,55
```

(Mode `"a"`, append, would also keep the earlier lines, but opening once is clearer and faster.)
:::
:::

::: exercise Round trip {level=2}
Predict the three lines printed, then run the program to check.

```python
import json

game = {"level": 3, "position": (4, 7), "inventory": {"keys": 2}, 1: "first"}
saved = json.dumps(game)
restored = json.loads(saved)
print(restored["position"])
print(list(restored.keys()))
print(restored == game)
```
::: solution
Output:

```text
[4, 7]
['level', 'position', 'inventory', '1']
False
```

The tuple `(4, 7)` comes back as the list `[4, 7]`, and the integer key `1` comes back as the string `'1'`, so the restored dictionary is not equal to the original. A program that saves its state as JSON should use only lists, string keys and the JSON types, or convert back carefully after loading.
:::
:::

::: exercise Count the bad rows {level=2 check="2"}
Using [[#alg-load-safely]], write a loader for a CSV file with columns `name,age` that accepts a row only if the age is a whole number from $11$ to $18$. How many rows of this file are rejected? (Enter the number.)

```text
name,age
Asha,14
Ben,fourteen
Chen,16
Dara,
Eli,17
```
::: solution
```python
import csv

with open("ages.csv", "w", newline="") as f:
    f.write("name,age\nAsha,14\nBen,fourteen\nChen,16\nDara,\nEli,17\n")

def load_ages(filename):
    good = []
    problems = []
    with open(filename, newline="") as f:
        reader = csv.DictReader(f)
        for row in reader:
            where = "line " + str(reader.line_num)
            try:
                age = int(row["age"])
            except (ValueError, TypeError):
                problems.append(where + ": age is not a whole number")
                continue
            if 11 <= age <= 18:
                good.append((row["name"], age))
            else:
                problems.append(where + ": age out of range")
    return good, problems

good, problems = load_ages("ages.csv")
print(good)
print(problems)
```

Output:

```text
[('Asha', 14), ('Chen', 16), ('Eli', 17)]
['line 3: age is not a whole number', 'line 5: age is not a whole number']
```

**2** rows are rejected: `fourteen` and the blank. Catching `TypeError` as well covers a row with the field missing altogether, where `row["age"]` is `None`. (An `except` clause can name several types in brackets.)
:::
:::

::: exercise Totals in nested JSON {level=3 check="57"}
A shop's stock is stored as nested JSON: each value is either a number (a count of items) or an object of further categories. Write a recursive function `count_stock(data)` that returns the total number of items, and run it on

```text
{"stationery": {"pens": {"blue": 12, "red": 8}, "pads": 15},
 "bags": {"small": 4, "large": {"black": 6, "grey": 0}},
 "badges": 12}
```

(Enter the total.)
::: solution
```python
import json

text = """{"stationery": {"pens": {"blue": 12, "red": 8}, "pads": 15},
 "bags": {"small": 4, "large": {"black": 6, "grey": 0}},
 "badges": 12}"""

def count_stock(data):
    """Return the sum of all numbers in nested dictionaries of numbers."""
    if isinstance(data, dict):
        total = 0
        for key in data:
            total = total + count_stock(data[key])
        return total
    return data

stock = json.loads(text)
print(count_stock(stock))
print(count_stock(stock["bags"]))
```

Output:

```text
57
10
```

Base case: a number is its own total. Recursive case: an object's total is the sum of its values' totals. $12 + 8 + 15 + 4 + 6 + 0 + 12 = 57$. By induction on the depth of nesting ([[programming-techniques/recursion#thm-induction]]), the function is right for any depth.
:::
:::

::: exercise Saving a to-do list {level=3}
Write two functions for a to-do list stored in `todo.json` as a list of objects with keys `"task"` (a string) and `"done"` (`true`/`false`). `load_todos(filename)` returns the list, or an empty list if the file does not exist; if the file is not valid JSON, it raises `ValueError` with a message naming the file. `save_todos(todos, filename)` writes the list with `indent=2`. Test: load from a missing file, add two tasks, mark one done, save, load again and print the tasks that are not done.
::: solution
```python
import json

def load_todos(filename):
    """Return the list of to-dos saved in filename ([] if there is no file).

    Raises ValueError if the file exists but is not valid JSON.
    """
    try:
        with open(filename) as f:
            return json.load(f)
    except FileNotFoundError:
        return []
    except json.JSONDecodeError as err:
        raise ValueError(filename + " is not valid JSON: " + str(err))

def save_todos(todos, filename):
    """Write the list of to-dos to filename as JSON."""
    with open(filename, "w") as f:
        json.dump(todos, f, indent=2)

todos = load_todos("todo_test.json")
print("loaded", len(todos), "tasks")
todos.append({"task": "revise recursion", "done": False})
todos.append({"task": "pack PE kit", "done": False})
todos[1]["done"] = True
save_todos(todos, "todo_test.json")

for item in load_todos("todo_test.json"):
    if not item["done"]:
        print("still to do:", item["task"])
```

Output (on the first run, when the file does not yet exist):

```text
loaded 0 tasks
still to do: revise recursion
```

A missing file is a normal situation — the first run of the program — so it is handled by returning an empty list. A corrupted file is not normal: returning `[]` there would make the next save overwrite the user's tasks with nothing, so the function raises a clear error instead and lets the caller decide (perhaps by keeping a backup). On a second run the program finds the saved file and reports `loaded 2 tasks`.
:::
:::
