The council's travel survey ([[working-with-data/collecting-data]]) came back: a pile of sixty paper forms. Now the questions start. Who has the longest journey? How many Year 9 pupils said they would use a bike shed? Do the bus users live further away than the walkers? With paper, each question means going through the whole pile again, and by the third time someone has miscounted. What we need is a way to put the answers into a table once, and then rearrange and count them as often as we like, in seconds and without mistakes. That is what a **spreadsheet** is for.

Spreadsheets are among the most widely used programs ever written. Shops use them for stock, clubs for membership lists, scientists for measurements, teachers for marks and families for budgets. In this chapter we learn how a spreadsheet is organised, how to set out a table of data so that it is easy to work with, the different kinds of value a cell can hold, and the two most useful tools for answering simple questions: **sorting** and **filtering**. The next chapter adds formulas, which make the spreadsheet calculate for us.

Everything here works in any of the common spreadsheet programs — Microsoft Excel, LibreOffice Calc (free), WPS Spreadsheets, Google Sheets and Apple Numbers. Menus differ a little between them (and between versions), so if a command is not where this chapter says, look for a menu called **Data**.

## Rows, columns and cells {#sec-grid}

::: definition Spreadsheet, cell and cell reference {#def-cell}
A **spreadsheet** is a grid of **cells** arranged in **rows**, numbered 1, 2, 3, … down the side, and **columns**, lettered A, B, C, … across the top (after Z come AA, AB, …). Each cell is named by its column letter followed by its row number: this name is its **cell reference**, such as `B3` for the cell in column B, row 3. A rectangle of cells is a **range**, written as its top-left and bottom-right cells separated by a colon: `A2:A13` is the twelve cells from A2 down to A13, and `B2:D4` is a block of 3 columns by 3 rows.
:::

One grid is called a **worksheet** (or sheet), and a file can hold several sheets, shown as tabs at the bottom of the window; the whole file is a **workbook**. The cell you have clicked on is the **active cell**; its reference appears in the **name box** at the top left, and its contents in the **formula bar** above the grid. You move between cells with the mouse, the arrow keys, Tab (one cell right) and Enter (one cell down).

Cell references matter because, as you will see in [[working-with-data/formulas-and-functions]], formulas refer to cells by name: "add up `D2:D13`" means "add up whatever is in those twelve cells", and if one of them changes, the total changes too.

::: quiz
How many cells are in the range `B2:D5`?
- [ ] 6
- [ ] 9
- [x] 12
- [ ] 20
::: solution
Columns B, C and D are 3 columns; rows 2, 3, 4 and 5 are 4 rows. $3 \times 4 = 12$ cells. A common slip is to subtract (5 − 2 = 3 rows), forgetting that both end rows are included.
:::
:::

## Setting out a table {#sec-table}

A spreadsheet will hold anything typed into its cells, in any arrangement. But data set out in a regular way is far easier to sort, filter, calculate with and later read into a program or a database. The standard layout uses two ideas.

::: definition Record and field {#def-record}
A **record** is all the data about one thing — one pupil's survey answers, one book in a library, one day's weather. A **field** is one item of data that every record has — the year group, the title, the temperature. In a data table each **row** is a record and each **column** is a field; the first row holds the **field names** (column headings).
:::

::: theorem Rules for a data table {#thm-tidy}
1. One **row per record** and one **column per field**, with the field names in row 1.
2. Each column holds **one kind of value** (all numbers, or all text, or all dates).
3. **Units** go in the heading ("Minutes", "Height (cm)"), not in the cells — type `12`, not `12 min`.
4. **No blank rows or columns** inside the table, and nothing else (notes, totals) touching it.
5. Every record has a **unique ID** if there is any chance two records look alike.
:::

::: proof
The spreadsheet's tools rely on these rules. Sorting and filtering find "the table" by looking for the block of filled cells around the active cell, so a blank row cuts the table in two and a note beside it is swept into it. A column that mixes `12`, `12 min` and `twelve` cannot be added up, because only the first is a number. Headings in row 1 let the tools label the columns and keep them out of the sort. And a unique ID is the only way to tell apart two pupils who gave identical answers, or to spot that one form was typed in twice.
:::

Here are the first twelve survey forms, entered following these rules:

| | A | B | C | D | E |
|---|---|---|---|---|---|
| **1** | ID | Year | Travel | Minutes | Shed |
| **2** | 1 | 8 | walk | 12 | No |
| **3** | 2 | 9 | bus | 25 | No |
| **4** | 3 | 7 | car | 10 | Not sure |
| **5** | 4 | 9 | cycle | 15 | Yes |
| **6** | 5 | 8 | walk | 8 | No |
| **7** | 6 | 7 | bus | 30 | Yes |
| **8** | 7 | 9 | walk | 20 | Yes |
| **9** | 8 | 8 | cycle | 18 | Yes |
| **10** | 9 | 7 | walk | 5 | No |
| **11** | 10 | 9 | bus | 35 | Not sure |
| **12** | 11 | 8 | car | 15 | Yes |
| **13** | 12 | 9 | cycle | 22 | Yes |

"Shed" holds the answer to "Would you use a bike shed at school?". The table has 12 records and 5 fields; the data fills `A1:E13`, with the headings in `A1:E1`.

::: example Tidying a table {#ex-tidy}
Another council member typed some forms like this. List what breaks the rules of [[#thm-tidy]], and say how to fix it.

| | A | B | C |
|---|---|---|---|
| **1** | Year 8 | | |
| **2** | walk | 12 min | No |
| **3** | cycle | 18 mins | Yes |
| **4** | | | |
| **5** | Year 9 | | |
| **6** | bus | 25 | No |
| **7** | Total: 3 | | |

::: solution
- **No field names** in row 1; row 1 is used for a group heading instead. Add a header row: ID, Year, Travel, Minutes, Shed.
- **The year is not a field.** It appears as a heading above a group of rows, so after sorting by minutes nobody would know which pupil was in which year. Give every record its own Year cell.
- **Units in the cells**: `12 min` and `18 mins` are text, not numbers, and cannot be added; `25` is a number. Type numbers only, and put "Minutes" in the heading.
- **A blank row** (row 4) splits the table into two, so a sort or filter would only see one part.
- **A total inside the table** (row 7) would be sorted along with the data and counted as a record. Totals belong in a separate area, or on another sheet.
- **No IDs**, so a form typed twice could not be found.

After tidying, the three records become three rows of the same shape as the table above.
:::
:::

## What a cell can hold {#sec-values}

Each cell holds one value, and the spreadsheet decides what *kind* of value it is from what you type:

- **Numbers**: `12`, `3.5`, `-4`. By default they are lined up on the right of the cell.
- **Text**: `walk`, `Not sure`, and anything that is not recognisably a number. By default it is lined up on the left.
- **Dates and times**: `03/11/2026`, `14:30`. Behind the scenes these are stored as numbers (a count of days since a starting date, with the time of day as a fraction), which is how a spreadsheet can work out the number of days between two dates.
- **Formulas**, which begin with `=` and calculate a value — the subject of the next chapter.

The alignment is a useful clue. In the Minutes column every value should sit on the right. A value on the left, such as `12 min`, is text, and it will be quietly left out of totals and averages.

::: warning Numbers that are really text — and text that becomes a number
Spreadsheets guess, and sometimes guess wrong. Type a phone number such as `07700900123` and the leading zero vanishes, because the spreadsheet stores the *number* 7700900123. Type `3/4` meaning "three quarters" and you may get the date 3 April (or 4 March, depending on the country settings). Type `1-2` for a score and you may get a date again. Codes that are labels, not quantities — phone numbers, product codes, IDs with leading zeros — should be stored as **text**: format the column as Text before typing, or type an apostrophe first (`'07700900123`). The opposite mistake is just as common: a number that arrived as text (left-aligned, often from a copied web page or a CSV file) will sort and add up wrongly. Check the alignment of every number column.
:::

### Formatting changes how a value looks, not what it is

You can **format** cells: bold headings, colours, borders, column widths, and **number formats** such as two decimal places, a currency sign, a percentage or a date style. Formatting makes a table easier to read — freeze the header row (**View → Freeze**) so the headings stay visible as you scroll, and make the headings bold.

But a number format only changes how a value is *displayed*. The value in the cell is unchanged.

::: example What you see and what is stored {#ex-format}
Cells `A1` and `A2` each contain `1.46`, and `A3` contains a formula that adds them up. All three cells are formatted to show one decimal place. What does the sheet show?

::: solution
`A1` and `A2` each show `1.5`, but they still hold 1.46. The sum is $1.46 + 1.46 = 2.92$, which is shown to one decimal place as `2.9`. A reader adding up the numbers on the screen gets $1.5 + 1.5 = 3.0$ and thinks the spreadsheet has made a mistake. It has not: it calculates with the stored values, which is right, and only the display is rounded. If the rounded values are what you really want to work with (for example, money to the nearest penny), you must change the values themselves with the `ROUND` function of the next chapter — a number format will not do it.
:::
:::

## Sorting {#sec-sort}

**Sorting** puts the rows of a table in order of one column: numbers from smallest to largest (**ascending**) or largest to smallest (**descending**), text in alphabetical order (A to Z) or reverse, dates from earliest to latest. To sort a table, click any cell in it, choose **Data → Sort**, choose the column to sort by and the direction, and make sure the option saying the data has a header row is ticked, so that the headings stay at the top.

::: example Who has the longest journey? {#ex-sort-minutes}
Sort the survey table by Minutes, largest first. Which three pupils have the longest journeys, and how do they travel?

::: solution
After **Data → Sort** by Minutes, descending:

| ID | Year | Travel | Minutes | Shed |
|---|---|---|---|---|
| 10 | 9 | bus | 35 | Not sure |
| 6 | 7 | bus | 30 | Yes |
| 2 | 9 | bus | 25 | No |
| 12 | 9 | cycle | 22 | Yes |
| 7 | 9 | walk | 20 | Yes |
| 8 | 8 | cycle | 18 | Yes |
| 4 | 9 | cycle | 15 | Yes |
| 11 | 8 | car | 15 | Yes |
| 1 | 8 | walk | 12 | No |
| 3 | 7 | car | 10 | Not sure |
| 5 | 8 | walk | 8 | No |
| 9 | 7 | walk | 5 | No |

The three longest journeys — 35, 30 and 25 minutes — are pupils 10, 6 and 2, and all three come by bus. Each row has moved as a whole: pupil 10's year, travel and answer are still beside their 35 minutes. Pupils 4 and 11 both took 15 minutes; their order relative to each other depends on the program, and if it matters we add a second sort key, as in the next example.
:::
:::

::: warning Sorting one column on its own
If you select **only** the Minutes column and sort it, some programs will do exactly that: the minutes are put in order, but the other columns stay where they were. Now pupil 9's 5 minutes sits beside pupil 1's year and answer — every record is scrambled, and nothing on the screen tells you. Most programs warn you ("Expand the selection?"); always choose to expand, or click a single cell in the table before sorting so the whole table is used. If it does happen, **Undo** at once (Ctrl+Z). This is one reason for the ID column: after a correct sort, you can always sort by ID to get back the original order and check that each ID still has the right answers.
:::

### Sorting by more than one column

Often one column has many equal values. Sorting by Year gives all the Year 7 pupils together, but in no useful order inside the group. A **multi-level sort** uses a second column to break ties: in the Sort dialog, add a level ("then by").

::: example Year, then minutes {#ex-two-keys}
Sort the table by Year (ascending), then by Minutes (ascending). Write down the IDs in the new order.

::: solution
| ID | Year | Travel | Minutes | Shed |
|---|---|---|---|---|
| 9 | 7 | walk | 5 | No |
| 3 | 7 | car | 10 | Not sure |
| 6 | 7 | bus | 30 | Yes |
| 5 | 8 | walk | 8 | No |
| 1 | 8 | walk | 12 | No |
| 11 | 8 | car | 15 | Yes |
| 8 | 8 | cycle | 18 | Yes |
| 4 | 9 | cycle | 15 | Yes |
| 7 | 9 | walk | 20 | Yes |
| 12 | 9 | cycle | 22 | Yes |
| 2 | 9 | bus | 25 | No |
| 10 | 9 | bus | 35 | Not sure |

The IDs in order are 9, 3, 6, 5, 1, 11, 8, 4, 7, 12, 2, 10. The rows are grouped by year (three in Year 7, four in Year 8, five in Year 9), and within each year the journeys go from shortest to longest. The second key only matters for rows with the same first key: pupil 4 (15 minutes) comes after pupil 8 (18 minutes) because 4 is in Year 9 and 8 in Year 8.
:::
:::

How does a spreadsheet put a column in order? It uses a **sorting algorithm**: a precise method of comparing values and moving them until the whole list is in order. Real spreadsheet programs use fast methods, but the idea can be seen with a simpler one.

::: widget sorter
list: 12; 25; 10; 15; 8; 30; 20; 18; 5; 35; 15; 22
algorithm: insertion
caption: The Minutes column of the survey as bars, sorted by insertion sort: each value in turn is taken out and slid left past the larger values until it fits. Step through and count the comparisons. When the spreadsheet sorts the table, every move of a bar would carry the whole row with it. Try the other algorithms on the same column: they all reach the same order, with different amounts of work.
:::

Text is sorted letter by letter, like a dictionary, so `bus` comes before `car` before `cycle` before `walk`. Spreadsheets usually ignore capital letters when sorting, but text that *looks* like numbers is still sorted as text: `10` comes before `9`, because the character `1` comes before `9`. If a column of numbers sorts strangely, check whether some of them are stored as text. (You will meet sorting algorithms properly in [[algorithms-1/bubble-sort]].)

## Filtering {#sec-filter}

Sorting rearranges all the rows. **Filtering** hides the rows that do not match a condition, so you see only the records you are interested in. Click a cell in the table and choose **Data → Filter** (called AutoFilter in some versions). A small arrow appears in every heading; click one to choose which values to show — tick `Yes` in the Shed column, for example — or to set a condition on numbers, such as "greater than or equal to 20". The row numbers of the remaining rows usually change colour, and the status bar may say how many records are shown: the hidden rows are still there, just not displayed.

::: definition Filter {#def-filter}
A **filter** shows only the records that satisfy a condition on one or more fields and hides the others, without deleting or changing any data. Conditions on **different** columns must **all** be true for a row to be shown (they are combined with AND). Ticking several values in the **same** column shows rows with **any** of them (OR).
:::

::: example Year 9 and would use a shed {#ex-filter}
Filter the survey table to show only Year 9 pupils who said Yes to the bike shed. How many rows are shown? Then remove the Year filter: how many rows now?

::: solution
Set the Year filter to `9` and the Shed filter to `Yes`. Three rows are shown: pupils 4, 7 and 12. Five pupils are in Year 9 (IDs 2, 4, 7, 10 and 12), but pupils 2 and 10 answered No and Not sure, so they are hidden.

With only the Shed filter left, six rows are shown: pupils 4, 6, 7, 8, 11 and 12 — everyone who said Yes, in any year. A filter on two columns asks for rows that pass *both* conditions, so it always shows the same number of rows or fewer than either filter alone.
:::
:::

::: widget venn
sets: 2
labels: Year 9; Said Yes
expr: Year 9 & Said Yes
caption: Each pupil is a point in one region. Filters on two columns show the shaded overlap: Year 9 AND said Yes — 3 pupils in the survey. Type `Year 9 | Said Yes` to shade the rows you would get with OR instead (8 pupils: 5 in Year 9 plus 6 who said Yes, minus the 3 counted twice). Most spreadsheet filters cannot do OR between two different columns; a formula or a program can.
:::

Inside a spreadsheet, a filter is a sequence of tests: for every row, check each condition, and show the row only if all of them are true. A program does exactly the same. Here the survey's columns are kept as parallel lists ([[python-1/lists]]), and a loop "filters" them:

```python
ids = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12]
years = [8, 9, 7, 9, 8, 7, 9, 8, 7, 9, 8, 9]
sheds = ["No", "No", "Not sure", "Yes", "No", "Yes",
         "Yes", "Yes", "No", "Not sure", "Yes", "Yes"]
shown = 0
for i in range(len(ids)):
    if years[i] == 9 and sheds[i] == "Yes":
        print("Row for pupil", ids[i])
        shown = shown + 1
print(shown, "of", len(ids), "rows shown")
```

Output:

```text
Row for pupil 4
Row for pupil 7
Row for pupil 12
3 of 12 rows shown
```

::: widget tracer
code: ids = [1, 2, 3, 4, 5, 6] | years = [8, 9, 7, 9, 8, 7] | sheds = ["No", "No", "Not sure", "Yes", "No", "Yes"] | for i in range(len(ids)): |     if years[i] == 9 and sheds[i] == "Yes": |         print("Row for pupil", ids[i])
vars: i
caption: The filter on the first six rows. Step through and watch the `if` line: for each value of `i` it tests both conditions. Pupil 2 is in Year 9 but answered No, so `and` makes the whole condition False. Which is the only row printed? Change `and` to `or` in your head: which rows would be printed then?
:::

Combining sorting and filtering answers many questions: filter to the bus users, then sort by Minutes to see their range of journey times; filter to Year 7, then sort by Travel to see the mix of travel types. When you have finished, remember to **clear the filters** — a forgotten filter makes the sheet look as if records are missing.

::: quiz
A filter shows Travel = `bus` **and** Minutes ≥ 20. Which pupils from the survey table are shown?
- [ ] 2, 6, 7, 10, 12
- [x] 2, 6, 10
- [ ] 2, 10
- [ ] 6, 7, 12
::: solution
The bus users are pupils 2 (25 minutes), 6 (30) and 10 (35); all three took at least 20 minutes, so all three are shown. Pupils 7 and 12 took 20 or more minutes but walk and cycle, so the Travel condition hides them. The first list is the pupils with journeys of 20 minutes or more, whatever their travel: it ignores the Travel condition.
:::
:::

## Saving and sharing data {#sec-files}

A workbook is usually saved in the program's own format: **.xlsx** for Excel (which the other programs can also open), **.ods** (OpenDocument Spreadsheet) for LibreOffice. These keep everything: several sheets, formulas, formatting, charts. For moving *data* between programs there is a much simpler format that nearly every program in the world can read.

::: definition CSV file {#def-csv}
A **CSV file** (comma-separated values) is a plain text file holding one table: one line per row, with the values in each row separated by commas. The first line usually holds the field names.
:::

The survey table saved as CSV (**File → Save As**, choosing CSV) begins like this:

```text
ID,Year,Travel,Minutes,Shed
1,8,walk,12,No
2,9,bus,25,No
3,7,car,10,Not sure
4,9,cycle,15,Yes
```

You can open it in any text editor and read it. What it does **not** keep: formatting, colours, column widths, charts, extra sheets, and formulas (only their current values are saved). That is exactly why it is useful: it is pure data, with nothing that only one program understands. Weather services, governments and scientists publish data as CSV files, and in [[working-with-data/data-in-python]] you will read one with a Python program.

::: example Reading a CSV by eye {#ex-csv}
Here is a CSV file from a class's reading log. How many records and fields does it have, and what kind of data is each field?

```text
Pupil,Books,Pages,Favourite genre
P01,3,540,fantasy
P02,1,120,sport
P03,4,610,fantasy
```

::: solution
The first line holds the field names, so there are **3 records** (P01, P02, P03) and **4 fields**. Pupil is an ID — text, a label. Books is quantitative discrete (counted). Pages is quantitative discrete too. Favourite genre is qualitative. Opened in a spreadsheet, the four fields would land in columns A to D and the records in rows 2 to 4, with the Books and Pages values right-aligned as numbers. Notice that the field name "Favourite genre" contains a space but no comma; a value containing a comma would need quotation marks around it, a detail we deal with in [[working-with-data/data-in-python]].
:::
:::

::: history
In 1978 **Dan Bricklin**, a student at Harvard Business School, watched a lecturer work through a business plan on a blackboard grid of rows and columns, and saw how much rubbing out and recalculating every change caused. He imagined an "electronic blackboard" in which changing one number would update every number that depended on it. With his friend **Bob Frankston**, who wrote much of the program, he turned the idea into **VisiCalc**, released in 1979 for the Apple II. It was the first spreadsheet program for a personal computer, and many businesses bought an Apple II just to run it — the first "killer application". Lotus 1-2-3 (1983) took over on the IBM PC, and Microsoft's **Excel** (1985) later became the most widely used; free programs such as LibreOffice Calc and online ones such as Google Sheets followed. The grid of lettered columns and numbered rows, cell references like `B3` and recalculation when a value changes all go back to VisiCalc.
:::

## Try it yourself

1. Open a spreadsheet program and type in the twelve-row survey table from [[#sec-table]], with the headings in row 1. Check that the Year and Minutes values are right-aligned.
2. Make the headings bold and freeze the top row.
3. Sort by Travel (A to Z), then by Minutes (largest first) within each travel type. Which walker has the longest journey?
4. Sort by ID to restore the original order, and check one row against the table above.
5. Turn on filters. Show only the pupils who said Yes or Not sure, and count them. Then add a filter for Minutes ≥ 15. How many rows are left?
6. Save the sheet as a CSV file, then open the CSV file in a text editor (such as Notepad or TextEdit) and look at it.

If you planned your own survey in [[working-with-data/collecting-data]], set up the empty table for its answers now: one column per question, an ID column first, units in the headings.

## Where this leads

Next, [[working-with-data/formulas-and-functions]] makes the spreadsheet calculate: totals, averages, counts and decisions that update themselves. [[working-with-data/cleaning-data]] uses sorting and filtering to find the mistakes in a table, and [[working-with-data/data-in-python]] reads a CSV file like the one above into a program. When one table is no longer enough — pupils, clubs and the clubs each pupil belongs to — the data moves into a database ([[databases-and-sql/why-databases]]), where filtering becomes the `WHERE` clause of an SQL query and sorting becomes `ORDER BY`.

::: summary
- A **spreadsheet** is a grid of **cells** in lettered **columns** and numbered **rows**; `B3` is a **cell reference**, `A2:A13` a **range**.
- In a data table, each **row is a record**, each **column is a field**, field names go in row 1, each column holds one kind of value, units go in the heading, and there are no blank rows.
- Cells hold numbers (right-aligned), text (left-aligned), dates and formulas. Store codes such as phone numbers as text; watch for numbers stored as text.
- **Formatting** changes how a value looks, not the value itself.
- **Sorting** puts rows in order of one or more columns; always sort the whole table, never one column alone.
- **Filtering** hides rows that do not match; conditions on different columns are combined with AND.
- A **CSV file** is plain text, one row per line, values separated by commas — data without formatting or formulas, readable by almost any program.
:::

## Exercises

::: exercise Cell references {level=1}
In the survey table of [[#sec-table]], what is in cell `C4`? In `D11`? Which cell holds pupil 8's answer to the Shed question? Which range holds all the Minutes values (not the heading)?

::: solution
`C4` is in column C (Travel), row 4 (pupil 3): `car`. `D11` is Minutes for row 11 (pupil 10): `35`. Pupil 8 is in row 9, and Shed is column E, so the answer is in `E9` (it is `Yes`). The Minutes values are `D2:D13`.
:::
:::

::: exercise Counting cells {level=1 check="40"}
How many cells are in the range `C3:G10`? (Enter the number.)

::: solution
Columns C, D, E, F, G are 5 columns; rows 3 to 10 are $10 - 3 + 1 = 8$ rows. $5 \times 8 = 40$ cells.
:::
:::

::: exercise Left or right? {level=1}
These values were typed into empty cells with no special formatting. Which will be stored as numbers and which as text: `45`, `45 kg`, `3.75`, `-2`, `Year 8`, `007`?

::: solution
Numbers: `45`, `3.75`, `-2`. Text: `45 kg` and `Year 8` (they contain letters). `007` is stored as the **number** 7 — the leading zeros are lost — so if it is a code (a locker or ID number) the column should be formatted as text first, or the value typed as `'007`.
:::
:::

::: exercise A filter's result {level=2 check="7"}
In the survey table, how many rows does a filter show if it ticks both `walk` and `cycle` in the Travel column? (Enter the number of rows.)

::: solution
Ticking two values in the **same** column shows rows with either of them (OR). The walkers are pupils 1, 5, 7 and 9 (4 rows) and the cyclists are pupils 4, 8 and 12 (3 rows). No pupil can be in both, because each row has only one Travel value, so the filter shows $4 + 3 = 7$ rows.
:::
:::

::: exercise The scrambled sheet {level=2}
Leo selected column D (Minutes) of the survey table and sorted it from largest to smallest, choosing "Continue with the current selection" when the program warned him. Describe what row 2 of the sheet now says, and explain why this is a problem. How could he have spotted it if he had saved and closed the file?

::: solution
Only column D was sorted, so `D2` now holds the largest value, 35, while `A2:C2` and `E2` still hold pupil 1's data. Row 2 now claims that pupil 1, in Year 8, walks to school and takes 35 minutes — a record that is false, though it looks perfectly normal. Every row is mixed up in the same way. If he notices straight away, Undo fixes it. Once the file is saved and closed, Undo is gone; he could only spot it by checking rows against the original paper forms (the ID column tells him which form each row came from). Keeping an untouched copy of the original data, before any sorting or cleaning, is good practice for exactly this reason.
:::
:::

::: exercise Ordering text {level=2}
A column of house names contains `Oak`, `elm`, `Ash`, `10 Mill Lane` and `9 Mill Lane`. In what order does a spreadsheet sort them A to Z (ignoring capital letters)? Why might the order of the last two surprise someone?

::: solution
Text is compared one character at a time, and digits come before letters, so the order is `10 Mill Lane`, `9 Mill Lane`, `Ash`, `elm`, `Oak`. `10 Mill Lane` comes before `9 Mill Lane` because their first characters, `1` and `9`, are compared, and `1` comes first — the spreadsheet does not see the numbers 10 and 9, just text. (Python's `sorted` would put the same two first too, but would also put the capitalised `Ash` and `Oak` before `elm`, because Python does not ignore capital letters.)
:::
:::

::: exercise Write the filter {level=3}
Write a Python program using the parallel lists `ids`, `years` and `sheds` from [[#sec-filter]], plus `minutes = [12, 25, 10, 15, 8, 30, 20, 18, 5, 35, 15, 22]`, that prints the IDs of pupils who said Yes **and** have a journey of 20 minutes or more, followed by how many there are.

::: solution
```python
ids = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12]
sheds = ["No", "No", "Not sure", "Yes", "No", "Yes",
         "Yes", "Yes", "No", "Not sure", "Yes", "Yes"]
minutes = [12, 25, 10, 15, 8, 30, 20, 18, 5, 35, 15, 22]
count = 0
for i in range(len(ids)):
    if sheds[i] == "Yes" and minutes[i] >= 20:
        print(ids[i])
        count = count + 1
print(count, "pupils")
```

Output:

```text
6
7
12
3 pupils
```

(`years` is not needed for this question, so it was left out.) Pupil 7's journey is exactly 20 minutes, which passes `>= 20`; with `> 20` only pupils 6 and 12 would be printed — the kind of boundary detail worth checking in any filter.
:::
:::

::: exercise Design a table {level=3}
A school library wants a spreadsheet of its loans: who borrowed which book, when, when it is due back, and whether it has been returned. Design the table: list the column headings in order, say what kind of value each holds, and point out two places where following the rules of [[#thm-tidy]] avoids a problem later.

::: solution
One good design: `Loan ID` (text or number, unique), `Pupil ID` (text, such as `P0147` — stored as text so that leading zeros survive), `Book ID` (text), `Date out` (date), `Date due` (date), `Returned` (text: Yes/No). One row per loan.

- Using **IDs** for pupils and books rather than names avoids problems when two pupils share a name or a title is spelt differently, and keeps personal data to a minimum ([[working-with-data/collecting-data#thm-privacy]]).
- Storing dates as **real dates** in their own columns (not text such as "next Friday") means the sheet can be sorted by due date and later used to calculate how many days a book is overdue.
- **One kind of value per column**: Returned holds only Yes or No, so a filter can show every book still out; writing notes such as "lost?" in it would break that.

(When the same pupil borrows many books, their details would be repeated on every row; a database splits pupils, books and loans into separate tables to avoid this — see [[databases-and-sql/why-databases]].)
:::
:::
