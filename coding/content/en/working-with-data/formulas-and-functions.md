The school fair's tuck shop sold apples, flapjacks, juice and toast, and the organisers want to know how much each item took, the total, and which item earned the most. With a calculator that is a dozen sums. Then someone finds five more flapjack sales on a scrap of paper, and every sum that involved flapjacks — and the total, and the percentages — has to be done again. In a spreadsheet you type the sums once, as **formulas**, and when the flapjack count changes from 28 to 33, every number that depends on it changes by itself, instantly and without mistakes.

This is the idea that made spreadsheets famous ([[working-with-data/spreadsheets]]). In this chapter we write formulas with cell references, use built-in **functions** — `SUM`, `AVERAGE`, `MIN`, `MAX`, `COUNT`, `COUNTIF`, `ROUND` and `IF` — and learn the one rule that confuses everyone at first: what happens to a formula when you copy it into other cells. We finish with looking up values in a table, and with the error messages a spreadsheet shows when a formula goes wrong.

The function names here are the same in Microsoft Excel, LibreOffice Calc, WPS Spreadsheets and Google Sheets, so almost everything you learn works in all of them (the one exception, `XLOOKUP`, is noted where it appears).

## Formulas {#sec-formulas}

::: definition Formula {#def-formula}
A **formula** is an instruction to calculate, typed into a cell. It always begins with `=`. It may contain numbers, **cell references**, operators and functions. The cell shows the **result** of the formula; the formula itself appears in the formula bar when the cell is selected. Whenever a cell that the formula refers to changes, the formula is **recalculated**.
:::

The arithmetic operators are almost those of Python ([[python-1/numbers-and-arithmetic]]): `+`, `-`, `*` for multiply, `/` for divide, and `^` for powers (Python uses `**`). They follow the usual order of operations: brackets first, then powers, then `*` and `/`, then `+` and `-`. So `=2+3*4` gives 14, and `=(2+3)*4` gives 20.

Here is the tuck shop sheet. The Takings in column D are formulas:

| | A | B | C | D |
|---|---|---|---|---|
| **1** | Item | Price (£) | Sold | Takings (£) |
| **2** | Apple | 0.40 | 35 | `=B2*C2` |
| **3** | Flapjack | 0.75 | 28 | `=B3*C3` |
| **4** | Juice | 0.60 | 40 | `=B4*C4` |
| **5** | Toast | 0.50 | 22 | `=B5*C5` |

The sheet does not show `=B2*C2` in cell D2; it shows the result, `14.00` (with the cells formatted to two decimal places). Cell D3 shows `21.00`, D4 `24.00` and D5 `11.00`.

::: example Why use references? {#ex-refs}
In D3 someone could type `=0.75*28` instead of `=B3*C3`. Both show 21.00. Why is the second better?

::: solution
Suppose the five extra flapjack sales are found and C3 is changed to 33. The formula `=B3*C3` is recalculated at once and shows $0.75 \times 33 = 24.75$. The formula `=0.75*28` contains copies of the numbers, not references to the cells, so it still shows 21.00 — now wrong, and nothing warns us. A formula should refer to the cells that hold its inputs, so that every number is typed only once, in one place. (As a bonus, `=B3*C3` can be copied to the other rows, as we shall see in [[#sec-copy]].)
:::
:::

::: warning Typing the formula as text
If you forget the `=` and type `B2*C2`, the cell simply holds the text "B2*C2". If you type `= B2*C2` in a cell formatted as Text, or with an apostrophe in front, the same happens. A formula that shows itself instead of a result has been stored as text: check that it starts with `=` and that the cell's format is not Text.
:::

## Functions {#sec-functions}

To add up a long column you could write `=D2+D3+D4+D5`, but for a hundred rows this is impractical. Spreadsheets have **functions** for common jobs.

::: definition Function and argument {#def-function}
A **function** is a named calculation built into the spreadsheet. It is written as its name followed by brackets containing its **arguments**, the values it works on, separated by commas: `=SUM(D2:D5)`, `=ROUND(B7,1)`. An argument can be a number, a cell reference, a range, text in double quotes or another formula.
:::

The most used functions work on a range of cells:

| function | result | for the Minutes of the survey, `D2:D13` |
|---|---|---|
| `SUM(range)` | the total of the numbers | `=SUM(D2:D13)` gives 215 |
| `AVERAGE(range)` | the mean of the numbers | `=AVERAGE(D2:D13)` gives 17.91666… |
| `MIN(range)`, `MAX(range)` | the smallest and largest number | 5 and 35 |
| `COUNT(range)` | how many cells contain numbers | 12 |
| `COUNTA(range)` | how many cells are not empty | 12 |
| `ROUND(value, places)` | the value rounded to that many decimal places | `=ROUND(AVERAGE(D2:D13),1)` gives 17.9 |

(The survey table is the one from [[working-with-data/spreadsheets#sec-table]]: IDs in column A, Year in B, Travel in C, Minutes in D and the Shed answer in E, rows 2 to 13.)

Each of these functions is a small program that loops over the cells of the range — exactly the loops you wrote in [[python-1/lists]]:

```python
minutes = [12, 25, 10, 15, 8, 30, 20, 18, 5, 35, 15, 22]
total = 0
for m in minutes:
    total = total + m
print("SUM:", total)
print("AVERAGE:", round(total / len(minutes), 1))
count = 0
for m in minutes:
    if m >= 20:
        count = count + 1
print("COUNTIF >=20:", count)
```

Output:

```text
SUM: 215
AVERAGE: 17.9
COUNTIF >=20: 5
```

The last loop is the job of `COUNTIF`, which we meet next. A spreadsheet hides the loop behind a name, which is convenient; knowing that the loop is there helps you predict what a function will do with blank cells and text.

::: example The tuck shop totals {#ex-totals}
Add a row 6 to the tuck shop sheet with the total number sold and the total takings, and find the item with the highest takings.

::: solution
In `A6` type `Total`; in `C6` type `=SUM(C2:C5)`, which gives $35 + 28 + 40 + 22 = 125$; in `D6` type `=SUM(D2:D5)`, which gives $14 + 21 + 24 + 11 = 70.00$. Below the table, `=MAX(D2:D5)` gives 24.00, the highest takings — juice. Notice that `MAX` gives the largest *value*, not the item; finding the item that goes with it is a job for a lookup (see [[#sec-lookup]]) or, in a small table, for your eyes. If C3 is changed to 33, D3 becomes 24.75, the total becomes 73.75, and `MAX` now gives 24.75: flapjacks have overtaken juice, and every formula knew it at once.
:::
:::

::: warning Blank is not zero
`AVERAGE` adds up the **numbers** in the range and divides by how many numbers there are. Empty cells and text are left out. If three pupils' journey times are 10, 20 and a blank (one pupil did not answer), `AVERAGE` gives $(10 + 20) \div 2 = 15$. If someone "fills the gap" by typing `0`, the average becomes $(10 + 20 + 0) \div 3 = 10$ — as if one pupil lived at the school gate. A missing value is not the same as zero. Leave unknown values blank (or mark them clearly, as in [[working-with-data/cleaning-data]]) and use `COUNT` to check how many numbers an average is really based on.
:::

## Counting with conditions {#sec-countif}

Many questions are of the form "how many…?": how many pupils come by bus, how many journeys are 20 minutes or more, how many said Yes. `COUNTIF` answers them without sorting or filtering.

::: definition COUNTIF {#def-countif}
`COUNTIF(range, criterion)` counts the cells in `range` that match `criterion`. The criterion is a value (`"bus"`, `9`), or a comparison written as text in double quotes: `">=20"`, `"<10"`, `"<>No"` (not equal to No). Matching text usually ignores capital letters (LibreOffice Calc has a calculation setting that can make it case-sensitive).
:::

::: example A frequency table with COUNTIF {#ex-freq}
Make a frequency table of the Travel column of the survey, and count the long journeys.

::: solution
In an empty area of the sheet, say columns G and H:

| | G | H |
|---|---|---|
| **1** | Travel | Pupils |
| **2** | walk | `=COUNTIF(C2:C13,"walk")` → 4 |
| **3** | cycle | `=COUNTIF(C2:C13,"cycle")` → 3 |
| **4** | bus | `=COUNTIF(C2:C13,"bus")` → 3 |
| **5** | car | `=COUNTIF(C2:C13,"car")` → 2 |
| **6** | Total | `=SUM(H2:H5)` → 12 |

The total, 12, equals `=COUNTA(C2:C13)`, so every answer has been counted exactly once — the same check as for the tally program of [[working-with-data/collecting-data]]. Long journeys: `=COUNTIF(D2:D13,">=20")` gives 5 (pupils 2, 6, 7, 10 and 12). Because the criterion can be a cell instead of typed text, `H2` could also be `=COUNTIF(C2:C13,G2)`, which looks up "walk" in G2; we use this in [[#sec-copy]].
:::
:::

::: widget tracer
code: minutes = [12, 25, 10, 15, 8, 30] | count = 0 | for m in minutes: |     if m >= 20: |         count = count + 1 | print(count)
vars: m; count
caption: What `=COUNTIF(D2:D7,">=20")` does, as a loop over the first six journey times. Step through and watch `count` go up only when the condition is True. Predict the result before the last step. How would you change the program to give `SUMIF` instead — the total of the long journeys?
:::

Two relatives of `COUNTIF` are just as useful: `SUMIF(range, criterion, sum_range)` adds up the values in `sum_range` on the rows where `range` matches, and `AVERAGEIF` does the same for the mean. For example, `=AVERAGEIF(C2:C13,"bus",D2:D13)` is the average journey time of the bus users: $(25 + 30 + 35) \div 3 = 30$ minutes.

::: quiz
What does `=COUNTIF(E2:E13,"<>No")` count in the survey table?
- [ ] the pupils who answered No
- [x] the pupils whose Shed answer is anything other than No
- [ ] the empty cells in column E
- [ ] nothing — `<>` is not allowed
::: solution
`<>` means "not equal to". The criterion matches every answer except No: the six Yes and the two Not sure answers, so the result is 8. (Empty cells would also be counted, since an empty cell is not equal to No — another reason to keep tables free of blank rows.)
:::
:::

## Decisions with IF {#sec-if}

A formula can choose between two results, just like an `if … else` in Python ([[python-1/decisions-with-if]]).

::: definition IF {#def-if}
`IF(condition, value_if_true, value_if_false)` gives `value_if_true` if the condition is true and `value_if_false` if it is false. The condition is a comparison using `=`, `<>`, `<`, `>`, `<=` or `>=`. Text results go in double quotes.
:::

In the survey sheet, cell `F2` could hold `=IF(D2>=20,"Long","Short")`. Pupil 1's journey is 12 minutes, so F2 shows `Short`. Note that a spreadsheet uses a single `=` for "is equal to" inside a condition — `=IF(C2="bus","Yes","No")` — where Python needs `==`.

For more than two outcomes, put one `IF` inside another: a **nested** `IF`. The second `IF` is only reached when the first condition is false — like `elif` in Python.

::: example Three journey bands {#ex-nested}
Classify each journey as Long (30 minutes or more), Medium (15 to 29) or Short (under 15). Write the formula for F2 and give the results for the twelve pupils.

::: solution
```text
=IF(D2>=30,"Long",IF(D2>=15,"Medium","Short"))
```

The first test catches 30 and over. If it is false, the journey is under 30, so the second test only needs `D2>=15` to pick out 15 to 29; anything left is under 15. The same logic in Python is an `if`, an `elif` and an `else`.

Copied down to F13 (see the next section), the results are: 12 Short, 25 Medium, 10 Short, 15 Medium, 8 Short, 30 Long, 20 Medium, 18 Medium, 5 Short, 35 Long, 15 Medium, 22 Medium — 2 Long, 6 Medium and 4 Short. The boundary values are the ones to check: 30 is Long and 15 is Medium, as the bands say. Getting `>=` and `>` the wrong way round at a boundary is the commonest `IF` bug.
:::
:::

::: widget flowchart
nodes: s,start,Start; a,decision,minutes >= 30?; l,process,band = "Long"; b,decision,minutes >= 15?; m,process,band = "Medium"; t,process,band = "Short"; o,io,Output band; e,stop,Stop
edges: s>a; a>b,No; a>l,Yes; b>t,No; b>m,Yes; l>o; m>o; t>o; o>e
vars: minutes = 22
caption: The nested IF of the example as a flowchart, for a journey of 22 minutes. Step through: the first diamond is No, the second is Yes. The flowchart shows why the second test does not need "and minutes < 30" — that path is reached only when the first answer was No. Try it in your head for 30, 15 and 14 minutes.
:::

## Copying formulas: relative and absolute references {#sec-copy}

Typing `=B2*C2`, `=B3*C3`, `=B4*C4` … for every row would be tedious. Instead, type the formula once in D2, then drag the **fill handle** (the small square at the bottom right of the selected cell) down to D5, or copy and paste. The spreadsheet does not copy the formula letter for letter: it adjusts the references, so D3 gets `=B3*C3`, D4 gets `=B4*C4`, and so on.

::: definition Relative and absolute references {#def-relative}
A **relative reference** such as `B2` describes a cell by its position relative to the formula: "two columns to the left, same row". When the formula is copied, the reference moves with it — one row down, one column across. An **absolute reference** such as `$B$2` has a `$` before the column letter and the row number; it always means that exact cell and does not change when copied. A **mixed reference** fixes only one part: `$B2` keeps the column, `B$2` keeps the row.
:::

::: theorem Copying a formula {#thm-copy}
When a formula is copied $r$ rows down and $c$ columns to the right, every relative row number in it increases by $r$ and every relative column letter moves $c$ letters on; parts marked with `$` stay as they are.
:::

::: example Percentage of the total {#ex-absolute}
The tuck shop wants each item's share of the total takings, which is in D6. The formula `=D2/D6` in E2 (formatted as a percentage) gives 20%. Copied down to E5, it shows errors. Why, and what is the fix?

::: solution
Copying `=D2/D6` one row down changes **both** references: E3 gets `=D3/D7`, E4 gets `=D4/D8`, E5 gets `=D5/D9`. Rows 7, 8 and 9 are empty, and an empty cell counts as 0, so each of these divides by zero and shows `#DIV/0!`.

The total must stay fixed while the item moves, so make it absolute: in E2 write `=D2/$D$6` and copy it down. Now E3 is `=D3/$D$6`, and so on:

| Item | Takings (£) | Share |
|---|---|---|
| Apple | 14.00 | 20.0% |
| Flapjack | 21.00 | 30.0% |
| Juice | 24.00 | 34.3% |
| Toast | 11.00 | 15.7% |

The shares add up to 100%, a good check. The rule of thumb: a reference that should change from row to row (this item) is relative; a reference to one special cell that every row needs (the total, a price, a tax rate) is absolute. In Excel and WPS, pressing F4 while the cursor is in a reference cycles through `D6`, `$D$6`, `D$6` and `$D6`; in LibreOffice Calc the key is Shift+F4. Typing the `$` signs yourself always works.
:::
:::

::: example Copying the COUNTIF {#ex-copy-countif}
The frequency table of [[#ex-freq]] has the travel types in G2:G5. Write one formula for H2 that can be copied down to H5.

::: solution
```text
=COUNTIF($C$2:$C$13,G2)
```

The range of travel answers must stay the same for every row, so it is absolute. The criterion should move to the next travel type on each row, so `G2` is relative: in H3 it becomes `G3` (cycle), in H4 `G4` (bus). Without the `$` signs, H3 would get `=COUNTIF(C3:C14,G3)`, a range shifted down by one row that misses pupil 1 and includes the empty row 14 — the counts would be slightly wrong, with no error message to warn us. Mistakes like this are why it pays to check a total against `COUNTA`.
:::
:::

::: quiz
The formula in `C3` is `=A3*$B$1+B3`. It is copied to `D5`. What does `D5` contain?
- [ ] `=A3*$B$1+B3`
- [x] `=B5*$B$1+C5`
- [ ] `=B5*$C$3+C5`
- [ ] `=A5*$B$1+B5`
::: solution
From C3 to D5 is 2 rows down and 1 column right. The relative references move: `A3` becomes `B5`, and `B3` becomes `C5`. `$B$1` is absolute and does not change.
:::
:::

## Looking things up {#sec-lookup}

Often one table needs values from another: a price list, a table of grade boundaries, a list of form tutors. A **lookup** function finds a value in one column and returns the value beside it.

Suppose a price list is in `H2:I5`, with item names in H and prices in I. To find the price of juice:

```text
=VLOOKUP("Juice",H2:I5,2,FALSE)
=XLOOKUP("Juice",H2:H5,I2:I5)
```

Both give 0.60. `VLOOKUP` (vertical lookup) searches the **first column** of the range for "Juice" and returns the value from column number 2 of the range. The last argument, `FALSE`, asks for an exact match; leave it out and `VLOOKUP` assumes the first column is sorted and may return a nearby row instead of saying the item is missing — a classic source of silent mistakes. `XLOOKUP` is newer and simpler: where to look, and where the answers are, as two separate ranges, with an exact match by default; the column being searched does not have to be the first one.

`VLOOKUP` works in every spreadsheet program. `XLOOKUP` (as of 2026) is available in Excel for Microsoft 365 and Excel 2021 and later, Google Sheets, recent versions of WPS Spreadsheets, and LibreOffice Calc from version 24.8; older programs show `#NAME?` for it. If you share a file with people who may use older software, use `VLOOKUP`. If the value is not found, both give the error `#N/A`.

## When formulas go wrong {#sec-errors}

When a formula cannot be worked out, the cell shows an error value beginning with `#`. Reading it tells you where to look.

| error | meaning | typical cause |
|---|---|---|
| `#DIV/0!` | division by zero | dividing by an empty cell, or a copied reference that has moved to an empty cell |
| `#NAME?` | an unknown name | a misspelt function (`=SUMM(…)`), text without quotes (`=IF(A2=yes,…)`), or a function the program does not have |
| `#VALUE!` | the wrong kind of value | arithmetic on text, such as `=B2*C2` where C2 holds `12 min` |
| `#REF!` | a reference to a cell that no longer exists | the row or column it referred to has been deleted |
| `#N/A` | value not available | a lookup that did not find what it was looking for |
| `####` | not an error: the column is too narrow | widen the column |

A **circular reference** is a formula that depends on itself, such as `=SUM(D2:D6)` typed in D6. The program warns you or shows an error instead of a result; move the formula outside the range it adds up.

::: warning Commas or semicolons?
In this course, arguments are separated by commas: `=IF(D2>=20,"Long","Short")`. In countries that write decimals with a comma (3,5 for three and a half), Excel, LibreOffice and WPS usually expect **semicolons** instead: `=IF(D2>=20;"Long";"Short")`. LibreOffice Calc accepts semicolons everywhere. Some language versions also translate function names (in a German Excel, `SUM` is `SUMME`). If a formula copied from a book or website is rejected, try semicolons before looking for any other mistake.
:::

::: history
In 2010 two well-known economists, Carmen Reinhart and Kenneth Rogoff, published a study suggesting that countries with very high government debt grew much more slowly. It was widely quoted by politicians arguing for cuts in public spending. In 2013 Thomas Herndon, a graduate student at the University of Massachusetts Amherst, tried to reproduce the results for a class assignment and could not. When the authors shared their spreadsheet, he and his professors, Michael Ash and Robert Pollin, found several problems — among them an `AVERAGE` formula whose range stopped a few rows short, leaving five countries out of one key calculation. The authors acknowledged that error, though they argued that it did not change their main conclusion, and economists still debate the wider question. The lesson for every spreadsheet user is simpler: formulas are easy to write and easy to get slightly wrong, and a range that misses a few rows gives no error message. Check ranges, test formulas on small cases you can work out by hand, and let other people check your work.
:::

## Try it yourself

1. Build the tuck shop sheet: items, prices and numbers sold in A1:C5, with the Takings formula in D2 copied down, totals in row 6, and the share of the takings with `$D$6` in column E.
2. Change the flapjack sales to 33. Watch every dependent cell change. Which item now has the largest share?
3. Add a column F with `=IF(E2>=25%,"Best seller","")`. (The empty quotes give an empty-looking cell.)
4. On the survey sheet from [[working-with-data/spreadsheets]], make the frequency table of [[#ex-copy-countif]] with one formula copied down, and check its total against `COUNTA`.
5. Deliberately cause each error in the table of [[#sec-errors]] — `#DIV/0!`, `#NAME?`, `#VALUE!`, `#REF!`, `#N/A` — then fix each one.

## Where this leads

[[working-with-data/charts-and-graphs]] turns the frequency table and the tuck shop totals into charts. [[working-with-data/cleaning-data]] uses `COUNTIF`, `IF` and functions such as `TRIM` to find and fix bad data, and [[working-with-data/data-in-python]] does the same calculations with loops in a Python program. Databases have the same functions under SQL names — `SUM`, `AVG`, `COUNT`, with `WHERE` playing the part of the criterion — in [[databases-and-sql/select-queries]].

::: summary
- A **formula** starts with `=`, uses cell references, operators (`+ - * / ^`) and functions, and is recalculated whenever a cell it refers to changes. Refer to cells; never retype their values.
- `SUM`, `AVERAGE`, `MIN`, `MAX`, `COUNT`, `COUNTA` and `ROUND` summarise a range; `AVERAGE` and `COUNT` ignore blank cells and text, so a blank is not a zero.
- `COUNTIF(range, criterion)` counts matching cells (`"bus"`, `">=20"`, `"<>No"`); `SUMIF` and `AVERAGEIF` add or average the matching rows.
- `IF(condition, if_true, if_false)` chooses a result; nest `IF`s for more than two outcomes, and check the boundary values.
- Copying a formula moves its **relative** references; **absolute** references (`$D$6`) stay fixed; **mixed** references (`$A2`, `B$1`) fix one part.
- `VLOOKUP(value, range, column, FALSE)` and the newer `XLOOKUP` find a value in a table.
- Error values (`#DIV/0!`, `#NAME?`, `#VALUE!`, `#REF!`, `#N/A`) say what went wrong; a formula that is wrong without an error, such as a range that is too short, is more dangerous.
:::

## Exercises

::: exercise Work it out {level=1 check="17"}
`A1` holds 5, `A2` holds 3 and `A3` holds 2. What does `=A1+A2*A3^2` show? (Enter the number.)

::: solution
Powers first: $A3^2 = 2^2 = 4$. Then multiplication: $3 \times 4 = 12$. Then addition: $5 + 12 = 17$.
:::
:::

::: exercise Choose the function {level=1}
A sheet has the daily rainfall for November (in millimetres) in `B2:B31`. Write formulas for: (a) the total rainfall; (b) the mean daily rainfall to one decimal place; (c) the wettest day's rainfall; (d) the number of dry days (rainfall 0); (e) the number of days with more than 5 mm.

::: solution
(a) `=SUM(B2:B31)` (b) `=ROUND(AVERAGE(B2:B31),1)` (c) `=MAX(B2:B31)` (d) `=COUNTIF(B2:B31,0)` (e) `=COUNTIF(B2:B31,">5")`. For (d), recording dry days as 0 rather than leaving the cells blank matters: here 0 is a real measurement, and a blank would mean "not measured".
:::
:::

::: exercise Count the Yes answers {level=1 check="6"}
In the survey table, what does `=COUNTIF(E2:E13,"yes")` give in Excel or Google Sheets? (Enter the number.)

::: solution
6. `COUNTIF` ignores capital letters when matching text, so `"yes"` matches the six cells containing `Yes` (pupils 4, 6, 7, 8, 11 and 12). Python's `==` would not: `"Yes" == "yes"` is `False`.
:::
:::

::: exercise After copying {level=2}
`E2` contains `=C2*D2-$B$1`. What does the formula become when it is copied (a) to `E7`, (b) to `F2`, (c) to `G4`?

::: solution
(a) 5 rows down: `=C7*D7-$B$1`. (b) 1 column right: `=D2*E2-$B$1`. (c) 2 columns right and 2 rows down: `=E4*F4-$B$1`. In every case `$B$1` stays the same. In (b), notice that the formula now refers to E2, the cell it was copied from — copying a formula sideways often makes no sense, which is why such formulas are normally copied only down a column.
:::
:::

::: exercise Pass or retake {level=2}
Marks out of 50 are in `B2:B9`: 34, 19, 25, 50, 24, 41, 25, 12. (a) Write a formula for C2 that shows `Pass` for 25 or more and `Retake` otherwise, and give the eight results. (b) Write a formula that counts the passes.

::: solution
(a) `=IF(B2>=25,"Pass","Retake")`, copied down to C9. Results: Pass, Retake, Pass, Pass, Retake, Pass, Pass, Retake. The two marks of exactly 25 pass, because the condition is `>=`; with `>` they would both be Retake. (b) `=COUNTIF(B2:B9,">=25")` gives 5 (or `=COUNTIF(C2:C9,"Pass")`, which also gives 5).
:::
:::

::: exercise Fix the shares {level=2}
A sheet has scores for four houses in `B2:B5` and their total in `B6`. Cell `C2` contains `=B2/B6*100`, and it shows 32.5, but when copied down C3, C4 and C5 all show `#DIV/0!`. Explain, and fix it.

::: solution
When `=B2/B6*100` is copied down, both references move: C3 gets `=B3/B7*100`, C4 `=B4/B8*100`, C5 `=B5/B9*100`. Cells B7 to B9 are empty, which counts as zero, so each formula divides by zero. The total must stay fixed: `=B2/$B$6*100` in C2, copied down. (`=B2/B$6*100` also works when copying down, since only the row needs fixing.)
:::
:::

::: exercise A times table {level=3 check="16"}
Cells `B1:F1` hold 1, 2, 3, 4, 5 and cells `A2:A6` hold 1, 2, 3, 4, 5. The formula `=$A2*B$1` is typed in `B2` and copied to every cell of `B2:F6`. What formula is in `E5`, and what does it show? (Enter the value shown.)

::: solution
From B2 to E5 is 3 rows down and 3 columns right. In `$A2` the column is fixed and the row moves: `$A5`. In `B$1` the row is fixed and the column moves: `E$1`. So `E5` contains `=$A5*E$1`. A5 holds 4 and E1 holds 4, so it shows 16. Each cell multiplies the number at the start of its row by the number at the top of its column, which fills the block with a 5 × 5 multiplication table from one formula — the classic use of mixed references.
:::
:::

::: exercise AVERAGEIF in Python {level=3 check="30"}
Write a Python program that does the job of `=AVERAGEIF(C2:C13,"bus",D2:D13)` on the survey data, using the lists below. Print the average journey time of the bus users. (Enter the average.)

```python
travel = ["walk", "bus", "car", "cycle", "walk", "bus",
          "walk", "cycle", "walk", "bus", "car", "cycle"]
minutes = [12, 25, 10, 15, 8, 30, 20, 18, 5, 35, 15, 22]
```

::: solution
```python
travel = ["walk", "bus", "car", "cycle", "walk", "bus",
          "walk", "cycle", "walk", "bus", "car", "cycle"]
minutes = [12, 25, 10, 15, 8, 30, 20, 18, 5, 35, 15, 22]
total = 0
count = 0
for i in range(len(travel)):
    if travel[i] == "bus":
        total = total + minutes[i]
        count = count + 1
print("Bus users:", count)
print("Average minutes:", total / count)
```

Output:

```text
Bus users: 3
Average minutes: 30.0
```

The loop keeps a total and a count of the matching rows only: $(25 + 30 + 35) \div 3 = 30$. If no one came by bus, `count` would be 0 and the division would give `ZeroDivisionError` — the Python version of `#DIV/0!` (`AVERAGEIF` would show that error too). A careful program checks `if count > 0:` first.
:::
:::
