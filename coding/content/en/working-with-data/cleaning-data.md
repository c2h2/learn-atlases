All sixty survey forms have been typed into the council's spreadsheet, and the first results are in. The average journey time is 44 minutes — surprising, for a school where most people walk. `COUNTIF` finds 9 bus users, but a quick count of the paper forms finds 12. One pupil is in "Year 11", in a survey of Years 7 to 9. Something has gone wrong, and it is not the formulas: it is the data.

Real data is always messy. People mistype, skip questions, write "Bus" or "bus " or "buss", answer in different units, and fill in a form twice. A computer does exactly what it is told with whatever it is given, so mistakes in the data become mistakes in every total, average and chart — programmers say **garbage in, garbage out**. Finding and fixing these problems is called **data cleaning**, and in real projects it often takes longer than all the analysis put together. This chapter shows what dirty data looks like, a careful method for cleaning it in a spreadsheet and in Python, and how **validation** stops bad data from getting in at all.

## What dirty data looks like {#sec-dirty}

::: definition Dirty data and data cleaning {#def-clean}
Data is **dirty** if it contains values that are missing, wrong, inconsistent, duplicated or in the wrong format, so that calculations on it give misleading results. **Data cleaning** is the process of finding these problems and correcting them, or marking the values that cannot be corrected, in a careful and recorded way.
:::

Here is part of the council's spreadsheet as it was typed in. Almost every row contains at least one kind of problem that turns up in almost every real data set.

| ID | Year | Travel | Minutes | Shed |
|---|---|---|---|---|
| 1 | 8 | walk | 12 | No |
| 2 | 9 | Bus | 25 | No |
| 3 | 7 | car | | Not sure |
| 4 | 9 | cycle␣ | 15 | Yes |
| 5 | 8 | walk | 8 | no |
| 6 | 7 | bus | 300 | Yes |
| 7 | 9 | Walk | 20 | Yes |
| 4 | 9 | cycle␣ | 15 | Yes |
| 8 | 11 | buss | 18 | Yes |
| 9 | 7 | walk | -5 | No |

(The symbol ␣ marks a space at the end of a cell, which is invisible in a real spreadsheet.)

The common kinds of problem are:

- **Missing values**: a blank where an answer should be (pupil 3's minutes). Perhaps the question was skipped, perhaps the typist missed it.
- **Inconsistent entries**: the same answer written in different ways — `Bus` and `bus`, `Walk` and `walk`, `no` and `No`, `cycle` with and without a trailing space. To a person they are the same; to `COUNTIF` in some programs, to a filter, and certainly to Python, they may not be.
- **Typing mistakes**: `buss` for `bus`.
- **Duplicates**: the same record entered twice (ID 4 appears twice, with identical answers).
- **Impossible values**: values that cannot be true — a journey of −5 minutes, a pupil in Year 11 in a survey of Years 7 to 9.
- **Implausible values** (often called **outliers**): values that are possible but very unusual, such as a 300-minute (5-hour) journey to school. It might be a typing mistake for 30, or it might be true. Outliers need checking, not automatic deleting.
- **Wrong format**: `12 min` typed as text in a number column, or a date such as `03/04/2026`, which means 3 April in the UK and March 4 in the USA.

::: example Diagnosing the table {#ex-diagnose}
For each row of the table above that has a problem, say which kind of problem it is and how it would affect the results.

::: solution
| row | problem | kind | effect |
|---|---|---|---|
| ID 2, ID 7 | `Bus`, `Walk` with capitals | inconsistent | Python, and filters in some programs, treat them as separate categories; counts split |
| ID 3 | Minutes blank | missing | `AVERAGE` skips it (correctly), but if someone types 0 the average drops |
| ID 4 (twice) | `cycle␣` | inconsistent | a trailing space makes a different value, so `cycle` is counted separately from `cycle␣` |
| ID 4 (second row) | the same pupil entered twice | duplicate | this pupil counts double in every total |
| ID 5 | `no` | inconsistent | minor in a spreadsheet (`COUNTIF` usually ignores case) but breaks Python comparisons |
| ID 6 | 300 minutes | implausible | the mean journey jumps; must be checked against the paper form |
| ID 8 | Year 11 | impossible | not in the population surveyed: typing mistake or wrong form |
| ID 8 | `buss` | typing mistake | not counted as a bus user at all |
| ID 9 | −5 minutes | impossible | pulls the mean down; must be checked |

Only ID 1 is clean. That is not unusual: in real data sets, problems are the rule, not the exception.
:::
:::

## A careful method {#sec-method}

Cleaning data is a kind of editing, and careless editing can do more harm than the original mistakes: deleting a real but unusual value, "correcting" a right answer into a wrong one, or quietly removing the records that do not fit the result you hoped for. A good cleaning method is careful and **transparent** — anyone can see what was changed and why.

::: algorithm Cleaning a data set {#alg-clean}
```text
1. Keep an untouched copy of the original data. Work on a copy.
2. Look: for each column, check the smallest and largest values,
   the list of different values, and the number of blanks.
3. For each problem found, decide a rule:
     correct it    (from the original form, or an obvious typo),
     mark it       (as missing, if the true value cannot be known),
     remove it     (only duplicates, or records outside the population).
4. Apply the rules, and record every change in a cleaning log.
5. Look again, as in step 2, to check that the problems have gone
   and no new ones have appeared.
```
:::

The **cleaning log** is a list, kept on a separate sheet, of what was changed: "ID 6: Minutes 300 changed to 30 — checked against paper form", "ID 4: duplicate row removed", "ID 9: Minutes −5 marked as missing — form unreadable". It means the cleaning can be checked, repeated and, if necessary, undone.

::: theorem The golden rule of cleaning {#thm-golden}
Never change or delete a value just because it is inconvenient or unusual. Change a value only when you know the correct one; otherwise mark it as missing. Remove a record only when it should never have been in the data. Record every change.
:::

::: proof
The purpose of the data is to tell us something true about the population. A value that is surprising but real is part of that truth: removing it makes the result look neater and makes it wrong — and if the surprising values that get removed are the ones that disagree with what we expected, we have bent the data to fit our opinion. A guessed "correction" adds a value nobody measured. Marking a value as missing, on the other hand, is honest: it says we do not know, and calculations such as `AVERAGE` leave it out. A log of changes lets anyone check that these rules were followed.
:::

::: warning Fixing data until it says what you hoped
It is very tempting to remove the "odd" values — the pupil who takes 45 minutes to walk, the class with surprisingly low scores — because the results look cleaner without them. But unusual is not the same as wrong. The 45-minute walker may live far away; leaving them out makes the average journey look shorter than it is. Check unusual values against the source. If they are real, keep them, and if they strongly affect a result, say so when you report it.
:::

## Cleaning in a spreadsheet {#sec-spreadsheet}

The tools of the last two chapters are exactly the ones we need to **look** at the data.

- **Sort** each number column, smallest first and then largest first: impossible and implausible values (−5, 300) appear at the ends. Sort by ID to bring duplicate IDs next to each other.
- **Filter**: the drop-down arrow of a column lists every different value in it. Opening the Travel filter shows `bus`, `Bus`, `buss`, `car`, `cycle`, `cycle␣`, `walk`, `Walk` (some programs merge the capitalised versions) — every inconsistency at once. Ticking only `(Blanks)` shows the missing values.
- **Formulas**: `=MIN(D2:D61)` and `=MAX(D2:D61)` check the range; `=COUNTBLANK(D2:D61)` counts the missing values; `=COUNTIF($A$2:$A$61,A2)` beside each row gives 2 or more for an ID that appears more than once.

Then to **fix** the problems:

- **Find and Replace** (Ctrl+H) changes every `buss` to `bus` at once — check the option "match entire cell contents", or you will also change `busstop` into `bustop`.
- **Text functions** tidy text in a helper column: `=TRIM(C2)` removes spaces at the start and end (and doubled spaces inside), `=LOWER(C2)` turns it into lower case, and `=PROPER(C2)` capitalises the first letter of each word. `=LOWER(TRIM(C2))`, copied down, makes the whole Travel column consistent. Then copy the helper column and use **Paste Special → Values only** over the original, so the cells hold the cleaned text rather than formulas.
- **Duplicates**: Excel and WPS have **Data → Remove Duplicates**; in LibreOffice Calc, a Standard Filter with the option "No duplications" does the same job. Check first that the rows really are the same record and not two pupils with identical answers — another reason for IDs.

::: example One bad value {#ex-one-bad}
In the twelve-pupil survey of [[working-with-data/spreadsheets]], the journey times are 12, 25, 10, 15, 8, 30, 20, 18, 5, 35, 15 and 22 minutes. Suppose pupil 10's 35 was typed as 350. What happens to the mean? Would a sort have found it?

::: solution
The correct total is 215, so the mean is $215 \div 12 \approx 17.9$ minutes. With 350 instead of 35 the total is $215 - 35 + 350 = 530$, and the mean is $530 \div 12 \approx 44.2$ minutes — more than doubled by one typing mistake, which is the surprising "44 minutes" at the start of this chapter. Sorting the Minutes column, largest first, puts 350 at the top, far above the next value (30); `=MAX(D2:D13)` would show it too. Comparing with the paper form shows it should be 35.

The **median** — the middle value when the data is sorted — hardly notices: with twelve values it is the mean of the 6th and 7th, $(15 + 18) \div 2 = 16.5$, whether the largest value is 35 or 350. This is one reason the median is often used for data that may contain extreme values ([School Maths Atlas: averages and spread](/a/school/lesson.php?c=probability-and-statistics&l=averages-and-spread)).
:::
:::

::: widget regression
points: 1,12; 2,25; 3,10; 4,15; 5,8; 6,30; 7,20; 8,18; 9,5; 10,350; 11,15; 12,22
degree: 0
residuals: true
x: 0, 13
y: 0, 400
caption: The twelve journey times (pupil number across, minutes up) with the mistyped 350. With degree 0 the line is flat at the mean, about 44 minutes, and the short vertical lines show how far each value is from it: almost every pupil is far below the "average". Drag the point for pupil 10 down to 35 and watch the mean fall to about 18 minutes. One wrong value moved the mean for everyone.
:::

::: quiz
A column of heights in centimetres has `=MIN` 4.5 and `=MAX` 172. What is the most likely explanation of the 4.5?
- [x] someone gave their height in feet (4.5 feet is about 137 cm), not centimetres
- [ ] a very small pupil
- [ ] the formula is wrong
- [ ] nothing — 4.5 is a normal height
::: solution
No pupil is 4.5 cm tall, so this is a mistake — but 4.5 *feet* is a perfectly normal height for a pupil. Mixed units are a common cause of impossible values. The fix is to check the form; if it does say 4 ft 6 in, it can be converted (about 137 cm) and the change logged. If the form cannot be checked, mark the value as missing rather than guessing.
:::
:::

## Cleaning with Python {#sec-python}

Programs are good at the repetitive part of cleaning: making every text value consistent, and checking every number against a rule. Python's string methods from [[python-1/strings]] do the work of `TRIM` and `LOWER`: `s.strip()` removes spaces (and newlines) from both ends of a string, and `s.lower()` gives a lower-case copy.

::: example Making answers consistent {#ex-normalise}
Clean the Travel answers `"walk", "Bus", "car", "cycle ", "walk", "bus", "Walk", "buss", "walk"`, so that every answer is lower case with no extra spaces and `buss` becomes `bus`.

::: solution
```python
travel = ["walk", "Bus", "car", "cycle ", "walk", "bus", "Walk", "buss", "walk"]
clean = []
for t in travel:
    t = t.strip().lower()
    if t == "buss":
        t = "bus"
    clean.append(t)
print(clean)
```

Output:

```text
['walk', 'bus', 'car', 'cycle', 'walk', 'bus', 'walk', 'bus', 'walk']
```

`t.strip().lower()` first removes the spaces, then lowers the case; the result is stored back in `t`. Strings cannot be changed in place, so `t.strip()` on its own line would do nothing useful: the cleaned copy must be assigned to something. The known typing mistake is corrected with an `if`. A new list is built, and the original `travel` list is left untouched — the program's version of "work on a copy".
:::
:::

::: widget tracer
code: travel = ["Bus", "walk ", "buss"] | clean = [] | for t in travel: |     t = t.strip().lower() |     if t == "buss": |         t = "bus" |     clean.append(t) | print(clean)
vars: t; clean
caption: Step through the cleaning loop on three messy answers. Watch `t` change twice for "Bus" (lowered) and "walk " (space removed), and three times for "buss". What would `clean` hold if the line `t = t.strip().lower()` were replaced by `t.strip().lower()` with no assignment?
:::

A program can also **check** every value against a rule and report the ones that break it, without changing anything — the first step of the cleaning method. Data read from a file arrives as text (you will see why in [[working-with-data/data-in-python]]), so here the journey times are strings, and a blank answer is the empty string `""`:

```python
ids = [1, 2, 3, 4, 5, 6, 7, 8, 9]
minutes = ["12", "25", "", "15", "8", "300", "20", "18", "-5"]
for i in range(len(ids)):
    m = minutes[i]
    if m == "":
        print("Pupil", ids[i], "- missing")
    elif int(m) < 0 or int(m) > 120:
        print("Pupil", ids[i], "- impossible:", m)
```

Output:

```text
Pupil 3 - missing
Pupil 6 - impossible: 300
Pupil 9 - impossible: -5
```

The order of the tests matters: `int("")` would crash with a `ValueError`, so the blank is caught first, and `elif` is only reached when there is something to convert. The limit of 120 minutes is a **rule we chose**: no pupil should take more than two hours to get to school. Choosing such rules is a judgement, and it belongs in the cleaning log.

Finding duplicates is a job for a list of IDs already seen and the `in` operator:

```python
ids = [1, 2, 3, 4, 5, 6, 7, 4, 8, 9]
seen = []
for i in ids:
    if i in seen:
        print("Duplicate ID:", i)
    else:
        seen.append(i)
print(len(seen), "different IDs")
```

Output:

```text
Duplicate ID: 4
9 different IDs
```

## Stopping bad data getting in {#sec-validation}

Cleaning repairs problems after they happen. It is far better to stop them at the moment data is entered, when the person who knows the right answer is still there. That is the job of **validation**.

::: definition Validation and verification {#def-validation}
**Validation** is an automatic check, made when data is entered, that a value is **reasonable**: it follows the rules for that field. It rejects impossible values, but cannot tell whether a reasonable value is actually correct. **Verification** is a check that data has been **copied or entered correctly** from its source — for example, by typing it twice and comparing the two copies, or by reading it back against the original.
:::

The standard validation checks are:

| check | rule | example |
|---|---|---|
| presence check | the field must not be empty | every form must have a Year |
| type check | the value must be the right kind | Minutes must be a whole number |
| range check | the value must lie between limits | Minutes from 0 to 120; Year from 7 to 9 |
| length check | the text must have a certain number of characters | a pupil code of exactly 5 characters |
| format check | the value must match a pattern | a date as DD/MM/YYYY; a code like `P0147` |
| lookup (list) check | the value must be one of a fixed list | Travel is walk, cycle, bus, car or other |

In a spreadsheet, select the column and choose **Data → Data Validation** (called **Validity** in LibreOffice Calc). You can allow only whole numbers between 0 and 120, or only values from a list — which also gives the cell a **drop-down menu**, so nobody can type `buss` or `Bus` at all. You can write an error message ("Please enter the journey time in whole minutes, from 0 to 120") that appears when a rule is broken. Online survey forms do the same: a "number" box that refuses letters, a required question that must be answered, and multiple-choice buttons in place of typing.

::: example Choosing checks {#ex-checks}
Choose validation for each field of the travel survey: ID, Year, Travel, Minutes, Shed.

::: solution
- **ID**: presence check, type check (whole number), and a check that it is unique (a spreadsheet can do this with a custom rule using `COUNTIF`).
- **Year**: presence, type (whole number) and range check, 7 to 9 — or a lookup check with the list 7, 8, 9, which also gives a drop-down.
- **Travel**: lookup check from the list walk, cycle, bus, car, other. A drop-down removes every inconsistency of spelling and case in one go.
- **Minutes**: type check (whole number) and range check, 0 to 120. No presence check: a pupil who does not know may leave it blank, which is better than a made-up number.
- **Shed**: lookup check from Yes, No, Not sure.

With these rules, the only problems from [[#ex-diagnose]] that could still happen are the duplicate row and a wrong-but-reasonable value — which is where verification comes in.
:::
:::

The same checks in a program use a `while` loop that keeps asking until the value passes, as in [[python-1/while-loops]]:

```python
minutes = int(input("Journey time in minutes: "))
while minutes < 0 or minutes > 120:
    print("Please enter a number from 0 to 120.")
    minutes = int(input("Journey time in minutes: "))
print("Thank you:", minutes)
```

```text
Journey time in minutes: 300
Please enter a number from 0 to 120.
Journey time in minutes: -5
Please enter a number from 0 to 120.
Journey time in minutes: 25
Thank you: 25
```

(This program still crashes if someone types letters, because `int("ten")` is an error; [[python-2/testing-your-code]] shows how to make a type check that never crashes.)

::: widget flowchart
nodes: s,start,Start; a,io,Input minutes; d,decision,minutes >= 0 AND minutes <= 120?; ok,io,Output "Accepted"; bad,io,Output "Must be 0 to 120"; e,stop,Stop
edges: s>a>d; d>ok,Yes; d>bad,No; bad>a; ok>e
inputs: 300; -5; 25
caption: The range check as a flowchart, fed the inputs 300, −5 and 25. Step through: the first two values take the No arrow and loop back to the input box; only 25 is accepted. Notice that 65 would also be accepted — a range check cannot tell whether a reasonable value is the true one.
:::

::: warning Validation does not make data correct
A pupil whose journey takes 15 minutes types 51. The value passes every check: it is present, a whole number, between 0 and 120. Validation only rejects values that **cannot** be right; it cannot know what **is** right. That is why important data is also **verified** — entered twice by different people and compared, or read back to the person who gave it — and why cleaning is still needed after the most careful validation.
:::

::: history
Spreadsheets "helpfully" turn some text into dates: type `MARCH1` or `SEPT2` and Excel may change it to 1 March or 2 September. Unfortunately MARCH1 and SEPT2 were also the official names of two human genes. In 2016 Mark Ziemann, Yotam Eren and Assam El-Osta examined the supplementary spreadsheets published with thousands of genetics papers and reported that about a fifth of the papers whose files contained gene lists had gene names silently converted into dates. The problem was so widespread, and so hard to stop, that in 2020 the HUGO Gene Nomenclature Committee, which names human genes, renamed the affected genes — SEPT2 became SEPTIN2 and MARCH1 became MARCHF1 — so that spreadsheets would leave them alone. When a tool and the data disagree, sometimes it is easier to change the data. Format your columns as text before typing codes, and check what the program has done with them.
:::

## Try it yourself

1. Type the ten-row dirty table of [[#sec-dirty]] into a spreadsheet (with the trailing spaces). Use the filter drop-downs, sorting and `MIN`, `MAX` and `COUNTBLANK` to find every problem, and write a cleaning log for the changes you would make.
2. Clean the Travel column with `=LOWER(TRIM(C2))` in a helper column, then paste the values back.
3. Add data validation to a new, empty copy of the table: a drop-down list for Travel and Shed, whole numbers 7 to 9 for Year, and whole numbers 0 to 120 for Minutes, each with a helpful error message. Try to type the bad values of the dirty table and see them rejected.
4. Write a Python program that takes the Shed answers `["No", "no ", "YES", "Yes", "not sure", "Not Sure"]` and cleans them so that each is exactly `Yes`, `No` or `Not sure`. (Hint: lower-case everything first, then use `if`/`elif` to choose the tidy version.)

## Where this leads

[[working-with-data/data-in-python]] reads a whole CSV file into a program, where cleaning with `strip` and checking with `if` become the first steps of every analysis. Validation reappears in [[python-2/testing-your-code]], with normal, boundary and erroneous test data, and in databases as **constraints** that no program can break ([[databases-and-sql/changing-data]], [[databases-and-sql/integrity-and-privacy]]). For machine learning, where models learn from data, dirty or biased data produces a model that is wrong in the same ways ([[ai-and-machine-learning/ai-ethics-and-safety]]).

::: summary
- Real data is **dirty**: missing values, inconsistent entries, typing mistakes, duplicates, impossible values, implausible outliers and wrong formats. Garbage in, garbage out.
- **Clean carefully**: keep the original, look (sort, filter, `MIN`/`MAX`, `COUNTBLANK`, `COUNTIF`), decide a rule, fix, log every change, look again.
- Correct a value only when you know the right one; otherwise **mark it as missing**. Never remove values just because they are unusual.
- One bad value can wreck a mean; the median is far less affected.
- Spreadsheet tools: Find and Replace, `TRIM`, `LOWER`, `PROPER`, Remove Duplicates. Python: `strip()`, `lower()`, `if` checks, a list of IDs seen.
- **Validation** (presence, type, range, length, format, lookup) rejects unreasonable values at entry; **verification** (double entry, reading back) checks that values were copied correctly. Neither guarantees the data is true.
:::

## Exercises

::: exercise Name the problem {level=1}
A column of "Number of pets" contains: `2`, `0`, `two`, ` `, `3`, `-1`, `40`, `1`. Name the problem (if any) with each value.

::: solution
`2`, `0`, `3`, `1`: fine. `two`: wrong format — text in a number column, which `SUM` and `AVERAGE` will skip. ` ` (a space): looks blank but is a text value — a missing value disguised as text; `COUNTBLANK` may not count it. `-1`: impossible — nobody has a negative number of pets. `40`: implausible — possible (fish? a farm?) but unusual; check the source before deciding.
:::
:::

::: exercise Which check? {level=1}
Which validation check is best for each? (a) A pupil's date of birth must be a real date written DD/MM/YYYY. (b) A test mark must be between 0 and 50. (c) The "Name" box of a form must be filled in. (d) A size must be S, M, L or XL. (e) A UK mobile phone number must have 11 digits.

::: solution
(a) Format check (and a type check that it is a real date). (b) Range check. (c) Presence check. (d) Lookup (list) check — a drop-down. (e) Length check (with a type check that every character is a digit; it should be stored as text, so the leading 0 is kept).
:::
:::

::: exercise After cleaning {level=1}
What does this program print?

```python
answers = ["  Car", "car ", "CAR", "Cart"]
for a in answers:
    print("[" + a.strip().lower() + "]")
```

::: solution
```text
[car]
[car]
[car]
[cart]
```

The square brackets show exactly where each string starts and ends: `strip` has removed the spaces and `lower` the capitals, so the first three are now identical. `Cart` becomes `cart`, which is still different — perhaps a typing mistake for `car`, but a program cannot know that without a rule, and a person should check it.
:::
:::

::: exercise A mean with a mistake {level=2 check="23"}
Five pupils' journey times are 14, 9, 21, 16 and 10 minutes, but the 16 was typed as 61. What mean does the spreadsheet show? (Enter the mean.) What is the correct mean, and what is the median in each case?

::: solution
With the mistake the total is $14 + 9 + 21 + 61 + 10 = 115$, and the mean is $115 \div 5 = 23$ minutes. The correct total is $14 + 9 + 21 + 16 + 10 = 70$, so the correct mean is $70 \div 5 = 14$ minutes. Sorted, the values are 9, 10, 14, 16, 21 (correct) or 9, 10, 14, 21, 61 (with the mistake); in both, the middle value is 14, so the median is 14 either way.
:::
:::

::: exercise The cleaning that does nothing {level=2}
This program is meant to clean the names, but it prints them unchanged. Explain why, and fix it.

```python
names = [" Ava", "BEN ", "chen"]
clean = []
for n in names:
    n.strip()
    n.title()
    clean.append(n)
print(clean)
```

::: solution
It prints `[' Ava', 'BEN ', 'chen']`. String methods do not change a string — strings cannot be changed — they return a **new** string. `n.strip()` and `n.title()` each create a cleaned copy and then throw it away, because it is not stored anywhere, so `n` is appended unchanged. Fix: `n = n.strip().title()` (one line instead of the two). Then the program prints `['Ava', 'Ben', 'Chen']`.
:::
:::

::: exercise Validation rules for a club {level=2}
A chess club's membership spreadsheet has the columns Member code (like `C0042`), Age, Rating (from 100 to 3000) and Plays online (Yes/No). Describe the validation you would set up for each column, including an error message for one of them.

::: solution
- **Member code**: presence check, length check (exactly 5 characters) and format check (a `C` followed by four digits); stored as text so the zeros stay. Also unique.
- **Age**: type check (whole number) and range check — for a junior club, say 5 to 18.
- **Rating**: type check (whole number) and range check, 100 to 3000. Error message: "Rating must be a whole number from 100 to 3000. Leave it blank if the member has no rating yet."
- **Plays online**: lookup check from the list Yes, No, as a drop-down.

(Other sensible limits are fine, as long as they are stated and justified.)
:::
:::

::: exercise Count the problems {level=3 check="3"}
Write a program that checks `years = ["8", "9", "", "7", "11", "8", "6", "9"]`: a value is a problem if it is blank or not one of `"7"`, `"8"`, `"9"`. Print each problem with its position, and the number of problems. (Enter the number of problems.)

::: solution
```python
years = ["8", "9", "", "7", "11", "8", "6", "9"]
allowed = ["7", "8", "9"]
problems = 0
for i in range(len(years)):
    if years[i] == "":
        print("Position", i, "- missing")
        problems = problems + 1
    elif years[i] not in allowed:
        print("Position", i, "- not allowed:", years[i])
        problems = problems + 1
print(problems, "problems")
```

Output:

```text
Position 2 - missing
Position 4 - not allowed: 11
Position 6 - not allowed: 6
3 problems
```

There are 3 problems: the blank at position 2, and the values 11 and 6, which are not Years 7 to 9. Positions count from 0, as list indices do; a report for people might add 1, or better, print the pupil's ID. Using a list of allowed values is a lookup check; comparing strings avoids converting with `int`, so a value such as `"eight"` would also be reported as not allowed rather than crashing the program.
:::
:::

::: exercise To keep or not to keep {level=3}
A class measured how far a paper aeroplane flies, three throws each. One group's results are 4.2 m, 3.9 m and 14.1 m; the others are all between 2 m and 6 m. List three possible explanations for the 14.1, and describe what the class should do in each case. What should the report say?

::: solution
1. **A typing or reading mistake** — perhaps 4.1 m, written as 14.1. Check the notes made at the time; if they say 4.1, correct it and log the change.
2. **A measuring mistake** — for example, the tape measured to where the plane slid after landing, or a gust of wind from an open door. If the method was broken, the throw was not a fair measurement: mark it as missing (and perhaps repeat the throw), and log the reason.
3. **A real result** — a lucky throw, or this group's design really is better. If nothing was wrong with the measurement, keep it.

In every case the report should mention the unusual value and what was done with it, and if it was kept, give results with and without it (or use the median, which it hardly affects), so that readers can judge for themselves. What the class must not do is delete it simply because it looks odd.
:::
:::
