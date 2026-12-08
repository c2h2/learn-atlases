Every program we have written so far has a short memory. A quiz can keep a high score in a variable while it runs, but the moment the program ends, the variable is gone. Run it again tomorrow and the high score is back to zero. In the same way, all the data our programs used — the class's test scores, the house points, the list of votes — had to be typed into the program itself. To use different data, you had to edit the code.

Real programs are not like that. A game remembers your progress, a word processor opens the essay you wrote last week, and a school's system reads in the marks for five hundred pupils without anyone editing its code. They do it with **files**. This chapter shows how a Python program can **read** data from a text file, work through it a line at a time, **write** its results to a file so that they last after the program ends, and cope sensibly when a file it expects is not there.

## Files and where they live {#sec-files}

A variable is stored in the computer's main memory (RAM), which is fast but is cleared when the program ends, and everything is lost when the power goes off. A file is stored on longer-term storage — a hard disk, an SSD, a memory stick or a server on the internet — where it stays until someone deletes it.

::: definition File {#def-file}
A **file** is a named collection of data kept in storage, where it remains after the program that made it has ended. A **text file** holds characters arranged in **lines**; each line ends with a special **newline** character, written `"\n"` in Python. Text files usually have names ending in `.txt` (or `.csv` for data with commas between the values).
:::

The newline character is invisible when a file is shown in an editor — you just see the next line start — but it is really there, at the end of each line, and your programs will meet it. For example, a file `shopping.txt` that looks like this in an editor

```text
bread
milk
apples
cheese
```

really contains the characters `bread\nmilk\napples\ncheese\n`.

Where does Python look for the file? If you give just a name, such as `"shopping.txt"`, Python looks in the **current folder**, which is normally the folder your program is saved in. So the simplest way to work is to save your program and its data files in the same folder. (Files elsewhere can be reached with a **path** such as `"data/shopping.txt"`, which means "the file `shopping.txt` in the folder `data`".)

## Reading a file {#sec-reading}

Reading a file takes three steps: **open** it, **read** from it, and **close** it again. Python's `with` statement does the closing for us.

::: example Reading a whole file {#ex-read-all}
Read `shopping.txt` and print what it contains.

::: solution
```python
with open("shopping.txt") as f:
    text = f.read()
print(text)
print(len(text), "characters")
```

Output:

```text
bread
milk
apples
cheese

25 characters
```

`open("shopping.txt")` opens the file for reading and gives back a **file object**, which we name `f` in the `with` line. `f.read()` reads the whole file as one string. When the indented block under `with` ends, Python closes the file automatically. There is an empty line before `25 characters` because the file's text ends with a newline, and `print` adds another. The 25 characters are the 21 letters plus the 4 newlines.
:::
:::

::: definition The with statement {#def-with}
`with open(name) as f:` opens the file called `name`, makes the variable `f` refer to it, runs the indented block, and then **closes** the file — even if an error happens inside the block. Closing a file tells the computer that the program has finished with it, so that the data is properly saved and other programs can use the file.
:::

Reading the whole file at once is fine for a short file, but usually we want to deal with one line at a time. A `for` loop over a file object gives one line per turn.

::: example Numbered lines {#ex-numbered}
Print the shopping list with a number in front of each item.

::: solution
```python
with open("shopping.txt") as f:
    number = 1
    for line in f:
        item = line.strip()
        print(str(number) + ". " + item)
        number = number + 1
```

Output:

```text
1. bread
2. milk
3. apples
4. cheese
```

Each `line` includes the newline at its end: the first is `"bread\n"`. `line.strip()` removes it (along with any spaces at the ends), which is almost always the first thing to do with a line you have read.
:::
:::

::: warning The hidden newline
If you print the lines of a file without stripping them, you get a blank line after each one:

```python
with open("shopping.txt") as f:
    for line in f:
        print(line)
```

Output:

```text
bread

milk

apples

cheese

```

Each line already ends with `"\n"`, and `print` adds a second one. The same hidden character causes subtler bugs: `"milk\n" == "milk"` is `False`, so a program that checks whether `"milk"` is on the list by comparing lines will say no. Strip every line as soon as you read it.
:::

## Processing data from a file {#sec-processing}

Now we can do the job from the start of the chapter: keep the data in a file and let the program work on it. Suppose the file `scores.txt` holds one pupil per line, with a name and a score separated by a comma. Someone has accidentally left an empty line in it.

```text
Ana,14
Ben,9
Cy,20

Dee,17
```

::: algorithm Processing a data file line by line {#alg-file}
```text
1. Set up the results (totals, counters, an empty list or dictionary).
2. Open the file.
3. For each line in the file:
4.     strip the line
5.     if it is empty, skip it
6.     split it into its fields
7.     convert any fields that are numbers with int or float
8.     update the results
9. Close the file (with does this) and report the results.
```
:::

::: example Reading the scores {#ex-scores}
Read `scores.txt` into a dictionary from names to scores, then print the number of pupils, the average score and the top scorer.

::: solution
```python
scores = {}
with open("scores.txt") as f:
    for line in f:
        line = line.strip()
        if line == "":
            continue
        parts = line.split(",")
        scores[parts[0]] = int(parts[1])

print(scores)
print(len(scores), "pupils")
print("Average:", sum(scores.values()) / len(scores))
best = max(scores, key=scores.get)
print("Top scorer:", best)
```

Output:

```text
{'Ana': 14, 'Ben': 9, 'Cy': 20, 'Dee': 17}
4 pupils
Average: 15.0
Top scorer: Cy
```

The loop follows [[#alg-file]] step by step. `continue` jumps straight to the next line of the file, so the empty line is skipped instead of causing an error when we look for `parts[1]`. The scores are strings after splitting, so `int` converts them. `max(scores, key=scores.get)` finds the key whose value is largest — a shorter way of writing the "best so far" loop from [[python-2/dictionaries#ex-report]].

The program contains no data at all. Give it a file with five hundred lines, and it works just the same.
:::
:::

Once the lines have been read, the processing is ordinary Python. The figure runs the inner part of a file-reading loop on four lines held in a list — the same lines the loop would receive from a file, already stripped.

::: widget tracer
code: lines = ["12", "7", "", "30"] | total = 0 | count = 0 | for line in lines: |     if line == "": |         continue |     total = total + int(line) |     count = count + 1 | print("Total", total, "from", count, "numbers")
vars: line; total; count
table: changes
caption: Totalling the numbers in a file, one line per turn. Step through and watch what happens on the empty third line: `continue` skips the rest of the loop body, so `int("")` is never tried. Remove that check in your head: what error would `int("")` give?
:::

::: quiz
A file has three lines: `5`, `8` and `11`. What does this program print?

```python
total = 0
with open("numbers.txt") as f:
    for line in f:
        total = total + line
print(total)
```
- [ ] `24`
- [ ] `5811`
- [x] an error
- [ ] `0`
::: solution
Each `line` is a string, such as `"5\n"`, and Python cannot add a string to the number `0`: it stops with `TypeError: unsupported operand type(s) for +: 'int' and 'str'`. The fix is `total = total + int(line)`. (`int` ignores spaces and the newline at the ends, so `int("5\n")` is 5.)
:::
:::

## Writing a file {#sec-writing}

To write, open the file with a second argument that says how: `"w"` to **write** a new file, or `"a"` to **append** to the end of an existing one. Then call `f.write(text)`.

::: definition File modes {#def-modes}
`open(name)` or `open(name, "r")` opens a file for **reading**; it must already exist. `open(name, "w")` opens it for **writing**: if the file exists, its old contents are **erased**; if not, it is created. `open(name, "a")` opens it for **appending**: new text is added at the end and the old contents are kept; the file is created if needed. `f.write(s)` writes the string `s` exactly as it is — it does **not** add a newline.
:::

::: example Saving a times table {#ex-write}
Write the 7 times table to a file, one line per row, then read the file back to check it.

::: solution
```python
with open("seven.txt", "w") as f:
    for n in range(1, 6):
        f.write(str(n) + " x 7 = " + str(n * 7) + "\n")

with open("seven.txt") as f:
    print(f.read())
```

Output:

```text
1 x 7 = 7
2 x 7 = 14
3 x 7 = 21
4 x 7 = 28
5 x 7 = 35

```

`write` needs a string, so the numbers are converted with `str`, and each line ends with `"\n"` that we add ourselves. Without the `"\n"`, the file would contain one long line, `1 x 7 = 72 x 7 = 14…`. Reading the file back after writing it is a good habit: it checks that the file holds what you meant.
:::
:::

::: example A visitors' book {#ex-append}
Each time this program runs, it adds a name to the end of `visitors.txt` and then shows how many visitors there have been. What does the file contain after it has been run three times, with the names Ana, Ben and Cy?

```python
name = input("Your name: ")
with open("visitors.txt", "a") as f:
    f.write(name + "\n")

with open("visitors.txt") as f:
    count = 0
    for line in f:
        count = count + 1
print("You are visitor number", count)
```

::: solution
The three runs look like this (what the user typed follows the prompt):

```text
Your name: Ana
You are visitor number 1
```

```text
Your name: Ben
You are visitor number 2
```

```text
Your name: Cy
You are visitor number 3
```

and `visitors.txt` then contains

```text
Ana
Ben
Cy
```

Because the file is opened with `"a"`, each run adds a line at the end and keeps the old ones. This is how the program "remembers" between runs: the memory is in the file, not in a variable. If we had used `"w"`, each run would wipe the file, and every visitor would be visitor number 1.
:::
:::

::: warning "w" erases the file
Opening an existing file with `"w"` deletes everything in it *at once*, before you have written anything. If you open the file holding a whole term's marks with `"w"` by mistake, the marks are gone. Use `"a"` to add to a file, and when you are trying out a program that writes files, practise on a copy of your data, never the only one.
:::

## When the file is not there {#sec-missing}

A program that reads a file has to expect that one day the file will be missing — it was moved, renamed, or (for a high-score file) the game has never been played before. Python then stops with an error.

```python
with open("highscores.txt") as f:
    print(f.read())
```

Output:

```text
Traceback (most recent call last):
  File "game.py", line 1, in <module>
    with open("highscores.txt") as f:
         ~~~~^^^^^^^^^^^^^^^^^^
FileNotFoundError: [Errno 2] No such file or directory: 'highscores.txt'
```

An error like this, which happens while the program is running, is called an **exception**. Python lets us **catch** an exception and deal with it, instead of crashing.

::: definition try and except {#def-try}
In

```text
try:
    block that might fail
except ErrorName:
    block to run if it does
```

Python runs the `try` block. If an exception of the kind named (such as `FileNotFoundError` or `ValueError`) happens anywhere in it, Python stops the `try` block at that point and runs the `except` block instead; the program then carries on after the whole statement. If there is no exception, the `except` block is skipped.
:::

::: example A high score that survives {#ex-highscore}
Load the high score from `highscores.txt` (using 0 if the file does not exist yet), compare it with this game's score, and save the new high score.

::: solution
```python
def load_high_score():
    try:
        with open("highscores.txt") as f:
            return int(f.read())
    except FileNotFoundError:
        return 0

def save_high_score(score):
    with open("highscores.txt", "w") as f:
        f.write(str(score) + "\n")

for this_game in [40, 25, 55]:
    best = load_high_score()
    print("Scored", this_game, "- high score was", best)
    if this_game > best:
        save_high_score(this_game)
        print("New high score!")
```

Output:

```text
Scored 40 - high score was 0
New high score!
Scored 25 - high score was 40
Scored 55 - high score was 40
New high score!
```

The loop stands in for running the game three times. The first time there is no file: `open` raises `FileNotFoundError`, Python jumps to the `except` block, and `load_high_score` returns 0 instead of crashing. That game saves 40, so after that the file exists and is read normally. Using `"w"` to save is right here, because we *want* to replace the old high score. And because the file stays after the program ends, if you run the program again, the first line says the high score was 55.
:::
:::

::: quiz
The file `notes.txt` does not exist. What does this program print?

```python
print("A")
try:
    print("B")
    with open("notes.txt") as f:
        print("C")
    print("D")
except FileNotFoundError:
    print("E")
print("F")
```
- [ ] `A B C D F`
- [x] `A B E F`
- [ ] `A E F`
- [ ] `A B E`
::: solution
`A` and `B` are printed. Then `open` fails, so the rest of the `try` block — `C` and `D` — is skipped and Python jumps to the `except` block, printing `E`. After the whole `try` statement the program carries on normally and prints `F`. (Each letter is on its own line.)
:::
:::

Use `try` and `except` for problems you can **expect and deal with sensibly** — a missing file, a line that is not a number — and name the exact error you expect. A bare `except:` that catches everything also hides your own bugs, such as a misspelt variable name, and makes them very hard to find.

The same tool handles bad data inside a file. A line that should be a number but is not makes `int` raise a `ValueError`:

::: widget tracer
code: lines = ["12", "7", "seven", "30"] | total = 0 | for line in lines: |     total = total + int(line) | print("Total", total)
vars: line; total
table: changes
caption: A data file with one bad line. Step through: the first two lines are added, then `int("seven")` raises a `ValueError` and the program stops before reaching the last line or the `print`. Wrapping the conversion in `try` … `except ValueError:` would let the program skip the bad line (and perhaps report it) and carry on.
:::

::: example Skipping bad lines {#ex-bad-lines}
Total the numbers in a list of lines, skipping and reporting any that are not whole numbers.

::: solution
```python
lines = ["12", "7", "seven", "30"]
total = 0
for line in lines:
    try:
        total = total + int(line)
    except ValueError:
        print("Skipping bad line:", line)
print("Total", total)
```

Output:

```text
Skipping bad line: seven
Total 49
```

In a real program, `lines` would come from a file. When `int("seven")` fails, Python jumps to the `except` block, prints the warning, and the loop carries on with `"30"`. The chapter [[python-2/testing-your-code]] looks at checking input more carefully.
:::
:::

::: history
For the first computers, the data a program worked on came from punched cards or paper tape and was fed in again for every run. In 1956 IBM delivered the 305 RAMAC, whose 350 disk storage unit — fifty spinning metal disks, each 24 inches across — held about five million characters and let a program reach any record directly, without reading through everything before it. It was the first commercial hard disk drive. Today a memory card the size of a fingernail holds hundreds of thousands of times as much, but the idea is the same: data that outlives the program, kept in named files that any program can open.
:::

## Try it yourself

Make a "reading log" program.

1. Create a text file `books.txt` in your editor, with one line per book: `title,pages` (for example `Holes,233`). Add five books and one empty line.
2. Write a program that reads the file and prints each title with its number of pages, then the total number of pages and the longest book.
3. Ask the user for a new book and its number of pages with `input`, and append it to the file in the same format.
4. Run the program again and check that the new book is included.
5. Rename `books.txt` and run the program: make it print a friendly message instead of crashing.

## Where this leads

Files are how programs share data with people and with each other. In [[python-2/modules-and-random]] you will meet modules, including ones that read more complicated file formats for you. The `.csv` format, with values separated by commas, is studied in [[programming-techniques/data-formats]], and when the data grows to thousands of linked records it moves from files into a database: see [[databases-and-sql]]. Exceptions and `try` come back in [[programming-techniques/error-handling]].

::: summary
- Variables vanish when a program ends; **files** in storage last. A **text file** is made of lines, each ending in a newline `"\n"`.
- Open a file with `with open(name) as f:`; the file is closed automatically at the end of the block. A plain name means the file in the program's folder.
- `f.read()` reads the whole file as one string; `for line in f:` reads one line at a time. **Strip** each line to remove its newline.
- To process a data file: strip each line, skip empty ones, `split` it into fields, convert numbers with `int` or `float`, and update the results.
- `open(name, "w")` **erases** and writes; `open(name, "a")` **appends**. `f.write(s)` writes a string and adds no newline.
- A missing file raises `FileNotFoundError`, and `int` of a non-number raises `ValueError`. Catch an expected exception with `try` … `except ErrorName:`.
:::

## Exercises

::: exercise Read and count {level=1 check="4"}
`shopping.txt` contains the four lines `bread`, `milk`, `apples`, `cheese`. What does this program print? (Enter the number.)

```python
count = 0
with open("shopping.txt") as f:
    for line in f:
        count = count + 1
print(count)
```

::: solution
`4`: the loop runs once per line of the file.
:::
:::

::: exercise Which mode? {level=1}
For each job, say whether to open the file with `"r"`, `"w"` or `"a"`: (a) show the contents of a diary file; (b) add today's entry to the end of the diary; (c) save a new list of settings, replacing the old ones.

::: solution
(a) `"r"` (or no mode at all): reading. (b) `"a"`: appending keeps the old entries. (c) `"w"`: the old settings should be replaced, so erasing the file first is what we want.
:::
:::

::: exercise Fix the double spacing {level=1}
This program prints the shopping list with an empty line after each item. Why, and how can it be fixed?

```python
with open("shopping.txt") as f:
    for line in f:
        print("-", line)
```

::: solution
Each `line` ends with a newline, and `print` adds another. Strip it: `print("-", line.strip())`. The output is then

```text
- bread
- milk
- apples
- cheese
```
:::
:::

::: exercise Write then read {level=2}
What does this program print? What does `pets.txt` contain at the end?

```python
with open("pets.txt", "w") as f:
    f.write("cat")
    f.write("dog\n")
    f.write("fish\n")

with open("pets.txt", "a") as f:
    f.write("hamster\n")

with open("pets.txt") as f:
    for line in f:
        print(line.strip())
```

::: solution
```text
catdog
fish
hamster
```

`write` adds no newline, so `"cat"` and `"dog\n"` end up on the same line: the file contains `catdog\nfish\nhamster\n`. The `"a"` block adds `hamster` after the first block's text.
:::
:::

::: exercise Longest line {level=2}
Write a program that prints the longest line of `shopping.txt` (after stripping) and its length.

::: solution
```python
longest = ""
with open("shopping.txt") as f:
    for line in f:
        line = line.strip()
        if len(line) > len(longest):
            longest = line
print(longest, len(longest))
```

Output:

```text
apples 6
```

`apples` and `cheese` both have 6 letters; because the test is `>`, the first one found is kept.
:::
:::

::: exercise Count a word {level=2 check="3"}
A file `poem.txt` contains the two lines `The cat sat on the mat` and `The mat was flat`. Write a program that counts how often the word `the` appears, ignoring capitals. What is the count? (Enter the number.)

::: solution
```python
with open("poem.txt", "w") as f:
    f.write("The cat sat on the mat\n")
    f.write("The mat was flat\n")

count = 0
with open("poem.txt") as f:
    for line in f:
        for word in line.lower().split():
            if word == "the":
                count = count + 1
print(count)
```

Output:

```text
3
```

(The first three lines create the file, so that the program can be tried as it stands.) Splitting into words matters: `line.lower().count("the")` would give the same answer here, but it would also count the `the` inside words such as *there* or *other*.
:::
:::

::: exercise Safe loading {level=3}
Write a function `load_list(name)` that returns a list of the stripped, non-empty lines of the file `name`, or an empty list if the file does not exist. Show that it works for `shopping.txt` and for a file that is not there.

::: solution
```python
def load_list(name):
    items = []
    try:
        with open(name) as f:
            for line in f:
                line = line.strip()
                if line != "":
                    items.append(line)
    except FileNotFoundError:
        return []
    return items

print(load_list("shopping.txt"))
print(load_list("no_such_file.txt"))
```

Output:

```text
['bread', 'milk', 'apples', 'cheese']
[]
```
:::
:::

::: exercise Totals by house {level=3}
A file `merits.txt` has one merit per line, written `name,house`, for example `Ana,Oak`. Write a program that reads it and prints the number of merits for each house, in alphabetical order of house. Test it with the lines `Ana,Oak`, `Ben,Ash`, `Cy,Oak`, `Dee,Elm`, `Eli,Oak` and `Fay,Ash`.

::: solution
```python
with open("merits.txt", "w") as f:
    for entry in ["Ana,Oak", "Ben,Ash", "Cy,Oak", "Dee,Elm", "Eli,Oak", "Fay,Ash"]:
        f.write(entry + "\n")

counts = {}
with open("merits.txt") as f:
    for line in f:
        line = line.strip()
        if line == "":
            continue
        name, house = line.split(",")
        counts[house] = counts.get(house, 0) + 1

for house in sorted(counts):
    print(house, counts[house])
```

Output:

```text
Ash 2
Elm 1
Oak 3
```

The first block writes the test file. `name, house = line.split(",")` splits the line into a two-item list and puts the items into two variables at once; it raises a `ValueError` if a line does not have exactly one comma. The counting is the dictionary pattern of [[python-2/dictionaries#alg-count]].
:::
:::
