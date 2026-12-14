The school's weather station saves a reading every hour: 24 lines a day, 8,760 a year. The council's travel survey is going to be repeated every term, with a new file each time, and the same twenty calculations will be needed on each one. A spreadsheet can do all of this, but every term someone must remember which cells to select, which formulas to copy and which filters to set, and every term there is a chance of a range that stops a row short. A **program** does the same steps in the same order every time, on a file of twelve lines or twelve million, and the program itself is a written record of exactly what was done.

In this chapter we write Python programs that read a CSV file ([[working-with-data/spreadsheets#def-csv]]) and calculate from it: totals, means, largest and smallest values, counts of categories, and answers to questions that combine several columns. Everything uses what you know from [[python-1]] — strings, lists, `for` loops and `if` — plus two new tools: `open`, which connects a program to a file, and the string method `split`, which cuts a line into its values. Reading files is covered more fully in [[python-2/files]]; here we learn just what we need for data.

## Opening a file {#sec-open}

Save this four-line CSV file as `travel.csv`, in the **same folder** as your Python program. (In a spreadsheet: **File → Save As**, CSV. Or type it in any plain-text editor, including the one you write Python in.)

```text
Name,Travel,Minutes
Ava,walk,12
Ben,bus,25
Chen,cycle,15
```

::: definition Reading a text file {#def-open}
`open("travel.csv")` opens the file with that name, in the folder the program runs from, for reading. Written as `with open("travel.csv") as file:`, it gives the open file the name `file` for the indented block below, and closes it automatically when the block ends. Inside the block, `for line in file:` runs once for each line of the file, in order, with `line` set to that line as a **string** — including the invisible newline character `\n` at its end.
:::

```python
with open("travel.csv") as file:
    for line in file:
        print(line)
```

Output:

```text
Name,Travel,Minutes

Ava,walk,12

Ben,bus,25

Chen,cycle,15

```

Every line of the file is printed, but with a blank line after each. The reason is the newline character: each `line` already ends with `\n`, and `print` adds a second one. The string method `strip()`, which you met in [[working-with-data/cleaning-data]], removes it, together with any spaces at either end.

If the file is not where Python is looking — a different folder, or a typing mistake in the name — the program stops with an error whose last line reads:

```text
FileNotFoundError: [Errno 2] No such file or directory: 'survy.csv'
```

Check the spelling (including `.csv`) and that the file is in the same folder as the program. Most editors for beginners, such as Thonny and IDLE, run the program from the folder it is saved in.

::: warning Opening a CSV file in a word processor
A CSV file is plain text. If you type it in a word processor such as Word and save it normally, the file is full of formatting codes that Python cannot read as CSV; if you open a CSV file in a spreadsheet and save it again as `.xlsx`, it is no longer a CSV file. Create and edit CSV files with a spreadsheet's **Save As → CSV**, or with a plain-text editor (your Python editor, Notepad, TextEdit in plain-text mode). If letters such as é or 中 come out garbled, the file was saved in a different text encoding: open it with `open("travel.csv", encoding="utf-8")` and save CSV files as "CSV UTF-8" where the program offers it.
:::

## Splitting lines into values {#sec-split}

A line such as `"Ava,walk,12"` is one string. To use its three values separately we cut it at the commas.

::: definition split {#def-split}
For a string `s`, `s.split(",")` returns a **list** of the pieces of `s` between the commas: `"Ava,walk,12".split(",")` is `["Ava", "walk", "12"]`. Every piece is a string, even if it looks like a number. Two commas next to each other give an empty string: `"3,car,,Yes".split(",")` is `["3", "car", "", "Yes"]`.
:::

```python
with open("travel.csv") as file:
    for line in file:
        line = line.strip()
        values = line.split(",")
        print(values)
```

Output:

```text
['Name', 'Travel', 'Minutes']
['Ava', 'walk', '12']
['Ben', 'bus', '25']
['Chen', 'cycle', '15']
```

Now each record is a list, and the fields are its items: `values[0]` is the name, `values[1]` the travel and `values[2]` the minutes. The quotes in the output are a reminder that `'12'` is a **string**. To calculate with it we must convert it, with `int(values[2])` for whole numbers or `float(values[2])` for decimals ([[python-1/strings]]).

::: theorem Everything in a file is text {#thm-text}
Every value read from a text file is a string. A program must convert each number with `int` or `float` before doing arithmetic on it, and comparisons such as `values[1] == "9"` must compare with a string.
:::

::: proof
A text file is a sequence of characters; it stores no information about which characters were meant as numbers. `split` only cuts the string into smaller strings. Adding two strings joins them (`"12" + "25"` is `"1225"`), adding a string to a number is a `TypeError`, and comparing the string `"9"` with the number `9` gives `False`, because a string is never equal to a number. So the program, which knows what each column means, must do the converting.
:::

::: widget tracer
code: lines = ["ID,Travel,Minutes", "1,walk,12", "2,bus,25", "3,car,10"] | total = 0 | for i in range(1, len(lines)): |     values = lines[i].split(",") |     total = total + int(values[2]) | print("Total minutes:", total)
vars: i; values; total
caption: The lines of a small CSV file, kept in a list so we can watch them. The loop starts at index 1, which skips the header line. Step through and watch `values` become a list of three strings for each line, and `int(values[2])` turn the minutes into a number before it is added. What error would appear if the loop started at 0?
:::

## Reading a whole table {#sec-table}

The full survey file, `survey.csv`, holds the twelve records of [[working-with-data/spreadsheets]]:

```text
ID,Year,Travel,Minutes,Shed
1,8,walk,12,No
2,9,bus,25,No
3,7,car,10,Not sure
4,9,cycle,15,Yes
5,8,walk,8,No
6,7,bus,30,Yes
7,9,walk,20,Yes
8,8,cycle,18,Yes
9,7,walk,5,No
10,9,bus,35,Not sure
11,8,car,15,Yes
12,9,cycle,22,Yes
```

The first line is the header. `file.readline()` reads one line from the file; called once before the loop, it reads (and here throws away) the header, so the loop starts at the first record. A clear way to keep the data is one list per column — **parallel lists**, as in [[python-1/lists]]: item 0 of every list belongs to the first pupil, item 1 to the second, and so on.

::: algorithm Reading a CSV file into column lists {#alg-read}
```text
make an empty list for each column you need
open the file
read the header line
for each remaining line of the file:
    strip the line and split it at the commas
    convert each value to the right type
    append each value to its column's list
the lists now hold the columns, in the same order
```
:::

::: widget flowchart
nodes: s,start,Start; a,process,Make empty lists; b,process,Open the file; c,io,Read the header line; d,decision,Another line?; e,io,Read the line; f,process,Strip and split it; g,process,Convert and append the values; h,process,Calculate from the lists; o,io,Output the results; z,stop,Stop
edges: s>a>b>c>d; d>e,Yes; e>f>g; g>d; d>h,No; h>o>z
caption: The reading algorithm as a flowchart. The loop runs once per record; the header is read once, before the loop starts. All the calculating happens after the loop, when every value is in a list — the same order as in a spreadsheet: first the data, then the formulas.
:::

```python
ids = []
travel = []
minutes = []
with open("survey.csv") as file:
    header = file.readline()
    for line in file:
        values = line.strip().split(",")
        ids.append(int(values[0]))
        travel.append(values[2])
        minutes.append(int(values[3]))
print("Records:", len(ids))
print("Minutes:", minutes)
```

Output:

```text
Records: 12
Minutes: [12, 25, 10, 15, 8, 30, 20, 18, 5, 35, 15, 22]
```

`line.strip().split(",")` does both jobs in one line: strip the newline, then split. Only the three columns we want are kept; Year and Shed are simply not appended anywhere. The minutes are now numbers, ready for arithmetic.

::: example Summary statistics {#ex-summary}
Read `survey.csv` and print the total and mean journey time and the longest and shortest journeys, each with the pupil's ID.

::: solution
```python
ids = []
minutes = []
with open("survey.csv") as file:
    file.readline()
    for line in file:
        values = line.strip().split(",")
        ids.append(int(values[0]))
        minutes.append(int(values[3]))

total = sum(minutes)
print(f"Total: {total} minutes")
print(f"Mean: {total / len(minutes):.1f} minutes")
longest = 0
for i in range(len(minutes)):
    if minutes[i] > minutes[longest]:
        longest = i
print(f"Longest: {minutes[longest]} minutes (pupil {ids[longest]})")
shortest = 0
for i in range(len(minutes)):
    if minutes[i] < minutes[shortest]:
        shortest = i
print(f"Shortest: {minutes[shortest]} minutes (pupil {ids[shortest]})")
```

Output:

```text
Total: 215 minutes
Mean: 17.9 minutes
Longest: 35 minutes (pupil 10)
Shortest: 5 minutes (pupil 9)
```

These are the same answers as `=SUM`, `=AVERAGE`, `=MAX` and `=MIN` in [[working-with-data/formulas-and-functions]] — a useful check that the program is right. The loops that find the longest and shortest keep the **index** of the best so far, as in the warmest-day program of [[python-1/lists]], so that the matching ID can be printed: something `MAX` alone cannot tell you. (`file.readline()` is called without storing the result, since we do not need the header.)
:::
:::

::: example Combining two columns {#ex-combine}
Which bus users did **not** answer Yes to the bike shed question? Print their IDs and answers, reading the file directly.

::: solution
```python
with open("survey.csv") as file:
    file.readline()
    for line in file:
        values = line.strip().split(",")
        if values[2] == "bus" and values[4] != "Yes":
            print("Pupil", values[0], "takes the bus and answered", values[4])
```

Output:

```text
Pupil 2 takes the bus and answered No
Pupil 10 takes the bus and answered Not sure
```

This is a filter on two columns ([[working-with-data/spreadsheets#def-filter]]), written as one `if` with `and`. Nothing needs converting, because we only compare strings with strings. When a question needs only one pass through the file, it can be answered inside the reading loop without building lists at all.
:::
:::

::: quiz
A file line is `"7,9,walk,20,Yes\n"`. After `values = line.strip().split(",")`, what is `values[3] + values[3]`?
- [ ] `40`
- [x] `"2020"`
- [ ] `"20,20"`
- [ ] a `TypeError`
::: solution
`values[3]` is the string `"20"`, and `+` on two strings joins them: `"2020"`. To add the numbers, convert first: `int(values[3]) + int(values[3])` is 40. Adding a string to a number, such as `values[3] + 1`, would be a `TypeError`.
:::
:::

## Counting categories {#sec-categories}

`COUNTIF` needs to be told which categories to count. A program can discover them as it reads: keep a list of the categories seen so far and a parallel list of their counts. When a new category appears, add it with a count of 0; then add 1 to its count. The list method `xs.index(v)` gives the position of the first item equal to `v`, which tells us which count to increase.

::: example A frequency table from a file {#ex-freq}
Count how many pupils use each kind of travel, without knowing the kinds in advance.

::: solution
```python
categories = []
counts = []
with open("survey.csv") as file:
    file.readline()
    for line in file:
        travel = line.strip().split(",")[2]
        if travel not in categories:
            categories.append(travel)
            counts.append(0)
        position = categories.index(travel)
        counts[position] = counts[position] + 1
for i in range(len(categories)):
    print(f"{categories[i]:<6}{counts[i]:3}")
print("Total:", sum(counts))
```

Output:

```text
walk    4
bus     3
car     2
cycle   3
Total: 12
```

`travel not in categories` is the opposite of `in`: it is `True` when the value is not yet in the list. The categories appear in the order they were first met in the file (walk in row 1, bus in row 2, car in row 3, cycle in row 4). The total, 12, equals the number of records, so each was counted once. If the file contained `Bus` or `buss`, they would appear as extra categories with a count of 1 — which makes this program a good way to *find* inconsistent entries, too. In [[python-2/dictionaries]] you will meet a tidier way to keep each category together with its count.
:::
:::

## Messy files {#sec-messy}

Real files have the problems of [[working-with-data/cleaning-data]]: inconsistent text, missing values, and often a blank line at the end. Here is `raw.csv`:

```text
ID,Year,Travel,Minutes,Shed
1,8,walk,12,No
2,9,Bus,25,No
3,7,car,,Not sure
4,9,cycle ,15,Yes
5,8, Walk,8,no

```

The simple reading program from [[#sec-table]] crashes on it, at pupil 3's blank journey time, with the last line of the error being

```text
ValueError: invalid literal for int() with base 10: ''
```

because `int("")` has no number to convert. A program that reads real data must expect such problems and deal with each one deliberately.

::: example Reading a messy file {#ex-messy}
Read `raw.csv` without crashing: skip blank lines, make the travel answers consistent, and leave out missing journey times but count them. Print the cleaned travel list, the journey times, the number missing and the mean.

::: solution
```python
travel = []
minutes = []
missing = 0
with open("raw.csv") as file:
    file.readline()
    for line in file:
        line = line.strip()
        if line != "":
            values = line.split(",")
            travel.append(values[2].strip().lower())
            if values[3] == "":
                missing = missing + 1
            else:
                minutes.append(int(values[3]))
print("Travel:", travel)
print("Minutes:", minutes)
print("Missing journey times:", missing)
print(f"Mean of {len(minutes)} times: {sum(minutes) / len(minutes):.1f}")
```

Output:

```text
Travel: ['walk', 'bus', 'car', 'cycle', 'walk']
Minutes: [12, 25, 15, 8]
Missing journey times: 1
Mean of 4 times: 15.0
```

Three problems are handled: a blank line is skipped (`if line != ""`), each travel answer is stripped and lowered, and a missing journey time is counted instead of crashing the program or being treated as 0. The output says how many values the mean is based on — 4, not 5 — which is the honest thing to report.
:::
:::

::: quiz
A line of a file is `"8,7,car,,No"`. The program runs `values = line.split(",")` and then `int(values[3])`. What happens?
- [ ] it gives 0
- [x] a `ValueError`, because `values[3]` is the empty string
- [ ] an `IndexError`, because there are only four values
- [ ] it gives `None`
::: solution
Splitting gives five values, `['8', '7', 'car', '', 'No']`, so `values[3]` exists — it is the empty string between the two commas. `int("")` cannot convert it and raises a `ValueError`. Python never quietly turns a missing value into 0; a program must test for `""` first, as in [[#ex-messy]].
:::
:::

::: warning Commas inside values
`split(",")` cuts at **every** comma. If a value itself contains a comma, such as the name `Lee, Sam`, CSV files put it in double quotes: `"Lee, Sam",Leeds,14`. Splitting that line gives four pieces, `['"Lee', ' Sam"', 'Leeds', '14']`, and every column after the name is shifted by one. Python's built-in `csv` module understands the quotes:

```python
import csv
with open("quoted.csv") as file:
    reader = csv.reader(file)
    for row in reader:
        print(row)
```

```text
['Name', 'Town', 'Score']
['Lee, Sam', 'Leeds', '14']
['Ava Brown', 'York', '17']
```

`csv.reader` gives each row as a list, exactly like `split`, but handles quotes correctly (the values are still strings). For files you made yourself with no commas in the values, `split` is fine; for files from elsewhere, use `csv`. Modules and `import` are explained in [[python-2/modules-and-random]].
:::

## Writing results to a file {#sec-write}

A program can also **write** a file, so that its results can be kept, printed or opened in a spreadsheet. `open("summary.txt", "w")` opens a file for writing — creating it, or **replacing everything in it** if it already exists — and `file.write(text)` adds text to it. Unlike `print`, `write` does not add a newline, so we add `"\n"` ourselves.

```python
minutes = [12, 25, 10, 15, 8, 30, 20, 18, 5, 35, 15, 22]
with open("summary.txt", "w") as out:
    out.write("Pupils: " + str(len(minutes)) + "\n")
    out.write(f"Mean minutes: {sum(minutes) / len(minutes):.1f}\n")
print("Summary written.")
```

Output (on the screen):

```text
Summary written.
```

and the new file `summary.txt` contains:

```text
Pupils: 12
Mean minutes: 17.9
```

`write` needs a string, so the number from `len` is converted with `str` (or put in an f-string). Writing lines of values separated by commas creates a CSV file that a spreadsheet can open — the program can prepare data for a chart. Be careful with the name: `"w"` on your original data file would wipe it. Always write results to a new file.

::: history
The United States census of 1880 took about eight years to count by hand, and the population was growing so fast that the 1890 census threatened to take longer than ten years — still being counted when the next one began. **Herman Hollerith**, who had worked on the 1880 census, built an electric **tabulating machine** for 1890. Each person's answers were recorded as holes punched in a card, one card per person — a record, with fields in fixed positions. The machine read the holes with metal pins that completed electric circuits and advanced counting dials, and a sorting box could separate the cards by any field. The basic population total for 1890 was ready within a few months, and the whole census was processed far faster and more cheaply than the one before. Hollerith's company later became part of IBM, and punched cards held the world's business data for most of the next century. Reading records one at a time, splitting them into fields, counting and sorting — the program in this chapter does what his machine did.
:::

## Try it yourself

1. Make `survey.csv` (copy the twelve records above into your Python editor and save them with that name) and run every program in this chapter on it.
2. Add a line for a thirteenth pupil at the end of the file, and run the programs again. Which answers change? Did you need to change any program?
3. Write a program that prints the mean journey time for each travel type (walk, cycle, bus, car). Check one of them by hand.
4. Export a table of your own from a spreadsheet as CSV — the survey you planned in [[working-with-data/collecting-data]], or a table of marks — and write a program that prints the total, mean, largest and smallest of one column, and a frequency table of another.
5. Write a program that reads `survey.csv` and writes a new CSV file, `long.csv`, containing the header and only the rows with journeys of 20 minutes or more. Open `long.csv` in a spreadsheet to check it.

## Where this leads

The next chapter, [[working-with-data/asking-questions-of-data]], uses these programs in a complete investigation. [[python-2/files]] covers reading and writing files in more depth, including handling a missing file with `try` and `except`, and [[python-2/dictionaries]] makes counting categories much shorter. [[programming-techniques/data-formats]] compares CSV with JSON and other formats. When the data grows too large or too linked for one file, it moves into a database, queried with SQL ([[databases-and-sql/select-queries]]) — and Python can run those queries too. Data scientists use libraries such as `pandas`, which read a whole CSV file into a table in one line, but they do the same steps you have written here.

::: summary
- `with open("file.csv") as file:` opens a file for reading; `for line in file:` gives each line as a string ending in `\n`.
- `line.strip()` removes the newline and spaces; `line.split(",")` cuts it into a list of strings.
- **Everything read from a file is text**: convert numbers with `int` or `float` before calculating.
- Skip the header with `file.readline()` before the loop; keep each column in its own list (parallel lists).
- Totals, means, largest and smallest (with their position), counts with `if`, and frequency tables with a categories list and `index` — the same jobs as spreadsheet functions, written as loops.
- Real files need care: blank lines, inconsistent text, missing values. Handle each deliberately, and report how many values a result is based on.
- Values containing commas need the `csv` module. `open(name, "w")` writes a new file — and replaces any file of that name.
:::

## Exercises

::: exercise Splitting {level=1 check="4"}
What is `"3,bus,,Yes".split(",")`, and what is its length? (Enter the length.)

::: solution
`['3', 'bus', '', 'Yes']`, with length 4. The two commas next to each other have an empty string between them — this is how a missing value looks after splitting. Every item is a string, including `'3'`.
:::
:::

::: exercise Double spacing {level=1}
Explain why `print(line)` inside `for line in file:` prints a blank line after every line of the file, and give two ways to fix it.

::: solution
Every line read from a file ends with the newline character `\n`, and `print` adds another newline at the end of what it prints, so each line is followed by an empty one. Fixes: `print(line.strip())`, which removes the file's newline, or `print(line, end="")`, which stops `print` adding its own.
:::
:::

::: exercise The TypeError {level=1}
This program stops with `TypeError: unsupported operand type(s) for +: 'int' and 'str'`. Find the bug and fix it.

```python
total = 0
with open("survey.csv") as file:
    file.readline()
    for line in file:
        values = line.strip().split(",")
        total = total + values[3]
print(total)
```

::: solution
`values[3]` is a string, such as `"12"`, and `total` is an integer, so `total + values[3]` tries to add a number and a string, which Python refuses. Convert it: `total = total + int(values[3])`. The program then prints `215`.
:::
:::

::: exercise How many said Yes? {level=2 check="6"}
Write a program that reads `survey.csv` and prints how many pupils answered Yes to the Shed question, out of how many records. (Enter the number of Yes answers.)

::: solution
```python
yes = 0
rows = 0
with open("survey.csv") as file:
    file.readline()
    for line in file:
        values = line.strip().split(",")
        rows = rows + 1
        if values[4] == "Yes":
            yes = yes + 1
print(yes, "of", rows, "said Yes")
```

Output:

```text
6 of 12 said Yes
```

`values[4]` is the fifth column, Shed. The comparison is with the string `"Yes"`; with the `.strip()` on the line, the last value has no newline attached — without it, `values[4]` would be `"Yes\n"` and nothing would match.
:::
:::

::: exercise Year 9 journeys {level=2 check="23.4"}
Write a program that reads `survey.csv` and prints the mean journey time of the Year 9 pupils, to one decimal place. (Enter the mean.)

::: solution
```python
total = 0
count = 0
with open("survey.csv") as file:
    file.readline()
    for line in file:
        values = line.strip().split(",")
        if values[1] == "9":
            total = total + int(values[3])
            count = count + 1
print(f"Year 9: {count} pupils, mean {total / count:.1f} minutes")
```

Output:

```text
Year 9: 5 pupils, mean 23.4 minutes
```

The year is compared as the string `"9"` ([[#thm-text]]); `values[1] == 9` would never be true. The Year 9 journeys are 25, 15, 20, 35 and 22 minutes: $117 \div 5 = 23.4$. This is `=AVERAGEIF(B2:B13,9,D2:D13)` as a program.
:::
:::

::: exercise The header gets in {level=2}
This program stops with `ValueError: invalid literal for int() with base 10: 'Minutes'`. Explain the message and fix the program.

```python
minutes = []
with open("survey.csv") as file:
    for line in file:
        values = line.strip().split(",")
        minutes.append(int(values[3]))
print(sum(minutes))
```

::: solution
The loop starts at the very first line of the file, the header `ID,Year,Travel,Minutes,Shed`. Its fourth value is the text `"Minutes"`, and `int("Minutes")` cannot be converted — the message quotes the string it could not convert, which is the clue. Fix: read the header before the loop with `file.readline()`. The program then prints `215`.
:::
:::

::: exercise A week of weather {level=3}
`weather.csv` contains:

```text
Date,MaxTemp
2026-03-01,9.5
2026-03-02,12.0
2026-03-03,15.5
2026-03-04,17.0
2026-03-05,14.5
2026-03-06,16.0
2026-03-07,11.0
```

Write a program that prints the mean maximum temperature to one decimal place, the warmest day with its temperature, and the number of days above 15 °C.

::: solution
```python
dates = []
temps = []
with open("weather.csv") as file:
    file.readline()
    for line in file:
        values = line.strip().split(",")
        dates.append(values[0])
        temps.append(float(values[1]))
warmest = 0
above = 0
for i in range(len(temps)):
    if temps[i] > temps[warmest]:
        warmest = i
    if temps[i] > 15:
        above = above + 1
print(f"Mean: {sum(temps) / len(temps):.1f} °C")
print(f"Warmest: {temps[warmest]} °C on {dates[warmest]}")
print("Days above 15 °C:", above)
```

Output:

```text
Mean: 13.6 °C
Warmest: 17.0 °C on 2026-03-04
Days above 15 °C: 3
```

The temperatures have decimals, so they are converted with `float`, not `int` (`int("9.5")` is an error). One loop does two jobs: tracking the warmest index and counting the days above 15. The total is 95.5 and $95.5 \div 7 \approx 13.6$. The days above 15 °C are 3, 4 and 6 March.
:::
:::

::: exercise Shares of the answers {level=3}
Write a program that reads `survey.csv` and prints a frequency table of the Shed answers, with each answer's percentage of the total to one decimal place, without listing the possible answers in the program.

::: solution
```python
answers = []
counts = []
with open("survey.csv") as file:
    file.readline()
    for line in file:
        shed = line.strip().split(",")[4]
        if shed not in answers:
            answers.append(shed)
            counts.append(0)
        counts[answers.index(shed)] = counts[answers.index(shed)] + 1
total = sum(counts)
for i in range(len(answers)):
    print(f"{answers[i]:<9}{counts[i]:3}{counts[i] / total * 100:6.1f}%")
```

Output:

```text
No         4  33.3%
Not sure   2  16.7%
Yes        6  50.0%
```

The percentages need the total, which is only known after the whole file has been read — so they are printed in a second loop, after reading. Check: $4 + 2 + 6 = 12$ and $33.3 + 16.7 + 50.0 = 100$. The answers appear in the order first met in the file (No in row 1, Not sure in row 3, Yes in row 4). The value "Not sure" contains a space but no comma, so `split(",")` keeps it whole.
:::
:::
