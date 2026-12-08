In Scratch, making a sprite talk takes two blocks: you drag out `when green flag clicked`, snap `say Hello! for 2 seconds` underneath, and click the flag. In Python you type one line instead:

```python
print("Hello!")
```

Output:

```text
Hello!
```

That is a complete Python program. There are no blocks to drag and no sprite, just a line of text that the computer reads and carries out. This chapter is about that change: from snapping blocks together to typing instructions. We will see what Python is, write and run our first programs with `print`, meet the two places where Python code is typed (the **editor** and the **shell**), and find out what happens when a line is typed wrongly — because that will happen to you, and to every programmer, many times a day.

## From blocks to typed code {#sec-blocks-to-text}

Everything you learnt in Scratch still counts. A Scratch script is a list of instructions that runs from top to bottom, and so is a Python program. The difference is how the instructions are written down.

::: definition Programming language {#def-language}
A **programming language** is a set of words, symbols and rules for writing instructions that a computer can carry out. A **program** is a list of instructions written in a programming language. In a **block-based language** such as Scratch, instructions are blocks that snap together; in a **text-based language** such as Python, they are typed as lines of text.
:::

Typed code has some real advantages. A text program can be as long as you like and still fit on a screen, because each instruction takes one line instead of a coloured block. You can copy it into an email, search it for a word, or print it out. And nearly all the software in the world — apps, websites, games, the programs that run in cars and washing machines — is written in text-based languages, so this is the way most programmers work.

Python in particular was designed to be readable: its programs look a little like English, and they are short. That is why many schools choose it as a first typed language, and why scientists, website builders, data analysts and games makers all use it.

::: definition Interpreter {#def-interpreter}
The computer's processor cannot understand Python directly. A program called the **Python interpreter** reads your program one line at a time, works out what each line means and carries it out before moving on to the next. Running a program means handing it to the interpreter.
:::

You do not need to know how the interpreter works inside. What matters is the picture of it reading **line by line, from the top**. When you click the green flag in Scratch, the blocks under it run in order; when you run a Python program, its lines run in order. This is called **sequence**, and it is the first rule of how programs behave.

::: theorem Python runs lines in order {#thm-sequence}
When a Python program runs, its lines are carried out one after another, from the first line to the last. Each line finishes before the next one starts. (Later chapters show how `if` and loops change this order on purpose.)
:::

::: example Order matters {#ex-order}
What does this program print?

```python
print("Put the bread in the toaster.")
print("Wait for it to pop up.")
print("Spread the butter.")
```

::: solution
Output:

```text
Put the bread in the toaster.
Wait for it to pop up.
Spread the butter.
```

The lines appear in exactly the order they are written. If we swapped the first and third lines, the computer would happily tell us to spread the butter before the bread had been toasted. It does not know what toast is; it only follows the order we give it. Getting the order right is our job.
:::
:::

## Printing with print {#sec-print}

The instruction we will use more than any other in this course is `print`. It shows a message in the output area of the screen.

::: definition The print function {#def-print}
`print(...)` is a **function** that displays the values in its brackets and then moves to a new line. Text to be printed must be inside quotation marks, like `"Hello!"`; a piece of text in quotes is called a **string**. Several values separated by commas are printed on one line with a space between them. `print()` with nothing in the brackets prints an empty line.
:::

Look carefully at the parts of `print("Hello!")`:

- `print` is the name of the function, written in lower-case letters;
- the round brackets `(` and `)` hold what we want printed;
- the quotation marks `"` show where the string starts and ends — they are not printed themselves.

You may use double quotes `"Hello!"` or single quotes `'Hello!'`, as long as both ends match. This course uses double quotes.

::: example A talking robot {#ex-robot}
Predict the output of this program before reading the answer.

```python
# My first Python program
print("Hello! My name is Robo.")
print("I can count:", 1, 2, 3)
print()
print("7 times 6 is", 7 * 6)
print("7 * 6")
```

::: solution
Output:

```text
Hello! My name is Robo.
I can count: 1 2 3

7 times 6 is 42
7 * 6
```

Line by line:

1. The first line starts with `#`, so it is a **comment**: a note for people reading the code. Python ignores everything from `#` to the end of the line, so it prints nothing.
2. The string is printed without its quotes.
3. Four values separated by commas: a string and three numbers. `print` puts a space between each pair.
4. `print()` with nothing inside prints an empty line.
5. `7 * 6` is not in quotes, so Python works it out first (the `*` sign means multiply) and prints `42`.
6. `"7 * 6"` *is* in quotes, so it is just text: Python prints the five characters exactly as they are, with no calculating.
:::
:::

The last two lines show the most important idea in this chapter: **quotes mean "print exactly this text"; no quotes mean "work this out"**. Numbers do not need quotes, and Python can calculate with them: `+` adds, `-` subtracts, `*` multiplies and `/` divides. The next chapters say much more about this.

::: widget tracer
code: # My first program | print("Hello! My name is Robo.") | print("I can count:", 1, 2, 3) | print() | print("7 times 6 is", 7 * 6) | print("7 * 6")
table: none
caption: Step through the robot program one line at a time. The highlighted line is the one Python is about to carry out, and the output grows by one line at each `print`. Notice that the comment line is skipped, that `print()` adds an empty line, and that only the line without quotes does any arithmetic.
:::

::: example A name badge {#ex-badge}
Write a program that prints this badge:

```text
+------------------+
|  HELLO, MY NAME  |
|      IS ALEX     |
+------------------+
```

::: solution
Each line of the picture is one `print`, with the line copied exactly inside the quotes, spaces included:

```python
print("+------------------+")
print("|  HELLO, MY NAME  |")
print("|      IS ALEX     |")
print("+------------------+")
```

Output:

```text
+------------------+
|  HELLO, MY NAME  |
|      IS ALEX     |
+------------------+
```

Spaces inside quotes are part of the string and are printed, so they can be used to line things up. Pictures made of characters like this are called **ASCII art**. Try putting your own name on the badge; you will need to change the spaces so the right-hand edge still lines up.
:::
:::

::: example Python as a calculator {#ex-calculator}
How many minutes are there in a day, and how many seconds?

::: solution
```python
print("Minutes in a day:", 24 * 60)
print("Seconds in a day:", 24 * 60 * 60)
print("Days in 10 years (ignoring leap days):", 365 * 10)
```

Output:

```text
Minutes in a day: 1440
Seconds in a day: 86400
Days in 10 years (ignoring leap days): 3650
```

Each `print` has a string, to say what the number means, then a comma, then a calculation. Labelling numbers like this is a good habit: `86400` on its own does not tell the reader anything.
:::
:::

::: quiz
What does `print("3 + 4")` display?
- [ ] `7`
- [x] `3 + 4`
- [ ] `"3 + 4"`
- [ ] an error
::: solution
The calculation is inside quotation marks, so it is a string: just five characters of text. `print` shows the text without the quotes and does no arithmetic. To print `7`, leave the quotes out: `print(3 + 4)`.
:::
:::

## The editor and the shell {#sec-editor-shell}

There are two ways to give Python instructions, and you will use both.

::: definition Shell and editor {#def-shell}
The **Python shell** (also called the **interactive** window) runs each line the moment you press Enter and shows the result straight away. Its prompt is `>>>`. The **editor** is where you type a whole program, save it as a file whose name ends in `.py`, and then run all of it at once.
:::

In the shell, Python works like a calculator that talks back. If you type an expression, the shell shows its value even without `print`:

```console
>>> 2 + 3
5
>>> print("Hi")
Hi
>>> "Hi"
'Hi'
>>> 10 / 4
2.5
```

When you type `"Hi"` on its own, the shell shows `'Hi'` *with* quotes, to tell you that the value is a string. `print` shows it without quotes, which is what a user of your program should see.

The shell is perfect for trying out one idea: "what does `10 / 4` give?". But nothing you type there is kept. Real programs are written in the editor and saved, so that they can be run again, changed and shared. When you run a file, only `print` produces output: a line such as `5 * 8` on its own is worked out and then thrown away.

Many editors exist. Python comes with one called **IDLE**; another popular one for beginners is **Thonny**; and many schools use an online editor in the web browser. They all have a place to type a program, a way to run it (often a green ▶ button or the F5 key) and an area where output appears. Whichever you use, the process is the same.

::: algorithm Write, run, check {#alg-write-run-check}
```text
1. Type a few lines of the program in the editor.
2. Save the file with a name ending in .py, such as hello.py.
3. Run it.
4. Compare the output with what you expected.
5. If they differ, find out why, change the program, and go back to step 3.
6. When it works, add the next few lines and go back to step 2.
```
:::

The key words in this algorithm are **a few lines**. Beginners often type a whole page of code before running it, then face ten mistakes at once. Running after every few lines means that when something goes wrong, it is almost certainly in the lines you just added.

::: example Running a file from a terminal {#ex-terminal}
Programmers sometimes run Python from a **terminal**, a window where you type commands. If the robot program is saved as `robot.py`, what do you type, and what do you see?

::: solution
```console
$ python3 robot.py
Hello! My name is Robo.
I can count: 1 2 3

7 times 6 is 42
7 * 6
```

The `$` is the terminal's prompt; you type `python3 robot.py` and press Enter. (On Windows the command is often `python` or `py` instead of `python3`.) The output is exactly what the editor's run button would show, because it is the same interpreter running the same file. You do not need a terminal for this course, but it is useful to recognise one.
:::
:::

::: quiz
You type the line `5 * 8` into a saved file and run it. What appears?
- [ ] `40`
- [ ] `5 * 8`
- [x] nothing
- [ ] an error message
::: solution
In a file, Python works out `5 * 8` and then throws the answer away, because nothing asked for it to be shown. Only the shell displays the value of an expression automatically. To see `40` when running a file, write `print(5 * 8)`.
:::
:::

## When Python does not understand {#sec-first-errors}

Python is exact. It never guesses what you meant. Type one character wrongly and it stops with an **error message**. That sounds harsh, but the message is help: it tells you which line the problem is on and what kind of problem it is.

::: example Three first mistakes {#ex-first-errors}
Each of these one-line programs has a mistake. What does Python say?

```python
print("Hello)
```

```python
Print("Hello")
```

```python
print("Hello"
```

::: solution
The first is missing its closing quotation mark:

```text
  File "hello.py", line 1
    print("Hello)
          ^
SyntaxError: unterminated string literal (detected at line 1)
```

The second spells `print` with a capital P. Python treats `print` and `Print` as completely different names, and it knows no `Print`:

```text
Traceback (most recent call last):
  File "hello.py", line 1, in <module>
    Print("Hello")
    ^^^^^
NameError: name 'Print' is not defined. Did you mean: 'print'?
```

The third is missing its closing bracket:

```text
  File "hello.py", line 1
    print("Hello"
         ^
SyntaxError: '(' was never closed
```

Read each message from the bottom up. The last line names the kind of error and says what went wrong in words; the lines above give the line number and show the line, with `^` marks pointing near the problem. (The `File` line shows where you saved the program, so yours will look a little different, and the exact wording varies slightly between versions of Python. These messages are from Python 3.14.)
:::
:::

A **SyntaxError** means the line is not correctly formed Python, like a sentence with its full stop in the wrong place. Python checks the whole file for syntax errors *before* running any of it, so if there is one, nothing is printed at all. A **NameError** is different: the line is well formed, but it uses a name Python does not know, and Python only finds that out when it reaches the line. Any lines before it have already run. The last chapter of this course, [[python-1/finding-errors]], is all about errors; for now, the rule is to read the message and look at the line it points to.

::: warning Quotes and capitals
Two mistakes catch nearly every beginner. First, **capital letters matter**: `print`, `Print` and `PRINT` are three different names, and only the first is Python's. Second, **only straight quotes work**. Word processors and some websites turn `"` into curly "smart quotes" `“ ”`, and Python rejects them with `SyntaxError: invalid character '“' (U+201C)`. Always type code in a code editor, never in a word processor, and be careful when copying code from a document.
:::

::: example Spot the difference {#ex-countdown-bugs}
This program should print a countdown, but it has three mistakes. Find them all.

```python
print("Countdown!)
Print(3)
print(2
print(1)
print("Lift off!")
```

::: solution
Line 1 is missing the closing `"`; line 2 has a capital P; line 3 is missing its `)`. Running the program shows only one error at a time. First Python reports the unterminated string on line 1. After that is fixed, it reports `'(' was never closed` on line 3 — the other syntax error, found before anything runs. Only once both syntax errors are fixed does the program start to run: it prints `Countdown!` and then stops at line 2 with `NameError: name 'Print' is not defined`. The corrected program is

```python
print("Countdown!")
print(3)
print(2)
print(1)
print("Lift off!")
```

Output:

```text
Countdown!
3
2
1
Lift off!
```

Fixing one error and running again is normal. It is often quicker than trying to spot everything at once, and the messages guide you.
:::
:::

## Making code readable {#sec-readable}

Programs are read by people as well as computers — by your teacher, by a friend helping you, and most often by you, a week later, when you have forgotten what you were thinking. Two habits help from the very first day.

**Comments.** A line, or the end of a line, that starts with `#` is ignored by Python. Use comments to say what a part of the program is for:

```python
# Greeting for the school open day
print("Welcome to our computing room!")
print("Robots are on the left.")   # the floor robots are on the tables by the window
```

Output:

```text
Welcome to our computing room!
Robots are on the left.
```

A comment that repeats what a line already says (`# print hello`) adds nothing; say *why*, or what a group of lines achieves.

**Spacing.** Python does not mind spaces inside a line, so `print("Hi")` and `print( "Hi" )` both work, but the usual style is no spaces just inside the brackets. Spaces *at the start* of a line are different: they mean something in Python, and an unexpected one gives an `IndentationError`. Start every line of your first programs at the left edge. In [[python-1/decisions-with-if]] you will meet the places where indenting a line is required.

::: history
Python was created by Guido van Rossum, a Dutch programmer, who started writing it over the Christmas holidays of 1989 at the CWI research institute in Amsterdam, as a hobby project. He had worked on an earlier teaching language called ABC and wanted a language that was just as readable but more practical. Version 0.9.0 was released in February 1991. The name has nothing to do with snakes: van Rossum was reading the scripts of the British comedy series *Monty Python's Flying Circus* and wanted a name that was short and a little mysterious. Python 3.0, released in December 2008, made `print` a function with brackets; in the older Python 2 you wrote `print "Hello"`, and you will still see that form in old books and websites. It does not work in Python 3.
:::

## Try it yourself

Make an "about me" card program. It should:

1. start with a comment giving the program's name and your first name;
2. print a border line made of characters such as `*` or `=`;
3. print three facts about you, one per line — a favourite food, a hobby, a place you would like to visit;
4. print a calculation with a label, for example your age in months (`"I am about", 12 * 12, "months old"`);
5. print the border again.

Run it after every two or three lines. Then make a deliberate mistake — remove a quotation mark, or capitalise `print` — run it, and read the error message carefully, so that you recognise it when it happens by accident.

## Where this leads

Our programs so far always print the same thing. In [[python-1/variables-and-values]] we give values names, so that a program can remember a score or a name and use it again; [[python-1/numbers-and-arithmetic]] looks at calculating properly; and [[python-1/strings]] shows what can be done with text. If you have used the turtle in [[turtle-graphics]], you have already met Python — the turtle module is part of it, and everything in this course works alongside it.

::: summary
- **Python** is a text-based programming language. A program is a list of instructions typed as lines of text, and the **interpreter** carries them out **in order, from the top**.
- `print(...)` displays values. Text goes inside **quotation marks** and is called a **string**; commas separate several values, which are printed with spaces between them; `print()` prints an empty line.
- Quotes mean "print exactly this text"; without quotes Python **works the value out**: `print(7 * 6)` shows `42`, `print("7 * 6")` shows `7 * 6`.
- The **shell** (`>>>`) runs one line at a time and shows values straight away; the **editor** holds a whole program saved as a `.py` file. In a file, only `print` shows anything.
- Write a few lines, run, check, repeat.
- Python is exact: capitals matter and only straight quotes work. Error messages give the line number and the kind of error; read them from the bottom up.
- `#` starts a **comment**, a note for people that Python ignores.
:::

## Exercises

::: exercise Predict the output {level=1}
Write down exactly what this program prints, then check by running it.

```python
print("Snack", "time")
print("2 + 2")
print(2 + 2)
```

::: solution
```text
Snack time
2 + 2
4
```

The comma in the first line puts one space between the two strings. The second line is a string, printed as it is; the third has no quotes, so Python adds the numbers.
:::
:::

::: exercise Fix the greeting {level=1}
This program stops with `SyntaxError: unterminated string literal`. What is wrong, and what is the fixed line?

```python
print("Good morning)
```

::: solution
The string has an opening quotation mark but no closing one, so Python reads to the end of the line looking for it. The fixed line is `print("Good morning")`, which prints `Good morning`.
:::
:::

::: exercise Count the lines {level=1 check="6"}
How many lines of output, including empty ones, does this program produce? (Enter the number of lines.)

```python
print("Ready")
print()
print("Steady")
print()
print()
print("Go!")
```

::: solution
Six: every `print` produces exactly one line, and `print()` produces an empty one.

```text
Ready

Steady


Go!
```
:::
:::

::: exercise A triangle of stars {level=2}
Write a program that prints this triangle, then change it to make a triangle with six rows.

```text
*
**
***
****
```

::: solution
```python
print("*")
print("**")
print("***")
print("****")
```

For six rows, add `print("*****")` and `print("******")`. Typing the same thing again and again like this is tiring; in [[python-1/for-loops-and-range]] a loop of two lines will print a triangle of any size.
:::
:::

::: exercise Text or sum? {level=2}
Explain why these two lines print different things, and write down both outputs.

```python
print("10 - 3 =", 10 - 3)
print("10 - 3 = 10 - 3")
```

::: solution
```text
10 - 3 = 7
10 - 3 = 10 - 3
```

The first line has two values: the string `"10 - 3 ="` and the calculation `10 - 3`, which is outside the quotes and so is worked out to `7`. The second line is one long string; everything inside the quotes is text, so nothing is calculated.
:::
:::

::: exercise Shell and file {level=2}
Sam types this into a file called `calc.py` and runs it. Only one number appears. Which one, and why? What would appear if Sam typed the same two lines into the shell instead?

```python
5 * 8
print(5 * 8)
```

::: solution
Running the file prints just `40`, once, from the second line. The first line is worked out but its value is thrown away, because in a file nothing is displayed unless you ask with `print`. In the shell, both lines show `40`: the shell automatically shows the value of an expression typed at the `>>>` prompt, and the `print` line prints it too.
:::
:::

::: exercise Seconds in a week {level=3 check="604800"}
Write a program that prints, with labels, the number of hours in a week, the number of minutes in a week and the number of seconds in a week, using `*` rather than working the numbers out yourself. (Enter the number of seconds in a week.)

::: solution
```python
print("Hours in a week:", 7 * 24)
print("Minutes in a week:", 7 * 24 * 60)
print("Seconds in a week:", 7 * 24 * 60 * 60)
```

Output:

```text
Hours in a week: 168
Minutes in a week: 10080
Seconds in a week: 604800
```

Letting Python do the arithmetic avoids mistakes, and the program shows *how* the answer was found: anyone reading `7 * 24 * 60 * 60` can see where it came from.
:::
:::

::: exercise Which error comes first? {level=3}
This program has two mistakes. Python reports only one of them when you first run it. Which one, and does anything get printed before the message? Explain.

```python
print("Line one")
Print("Line two")
print("Line three"
```

::: solution
Python first reports `SyntaxError: '(' was never closed` on line 3, and **nothing** is printed — not even `Line one`. Syntax errors are found when Python reads the whole file, before it runs any line. Once the bracket is added, the program starts to run: it prints `Line one` and then stops at line 2 with `NameError: name 'Print' is not defined. Did you mean: 'print'?`, because a misspelt name is only noticed when that line is reached. After fixing `Print` to `print`, all three lines are printed. So the order is: syntax errors first (nothing runs), then errors that happen while the program runs.
:::
:::
