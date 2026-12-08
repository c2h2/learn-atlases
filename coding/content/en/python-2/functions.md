Here is a program that prints the words of a short song about a robot. Look at its shape before you read the words.

```python
print("A robot rolled out of the shed,")
print("with lights that flashed both green and red.")
print()
print("Beep beep, whirr and clank,")
print("oil my gears and fill my tank!")
print()
print("It swept the floor and fed the cat,")
print("then tidied every pen and hat.")
print()
print("Beep beep, whirr and clank,")
print("oil my gears and fill my tank!")
print()
print("At night it switched its motor off")
print("and gave a tiny metal cough.")
print()
print("Beep beep, whirr and clank,")
print("oil my gears and fill my tank!")
```

The chorus — the two lines starting "Beep beep" and the empty line after them — is typed out three times. That is tiring to type, but it is worse than tiring. Suppose you decide the chorus should say "fizz and clank" instead. You must find and change every copy, and if you miss one, the song is wrong in a way that is hard to spot. In a program of a thousand lines with a calculation copied into twenty places, this kind of mistake is one of the commonest causes of bugs.

Python lets us write the chorus **once**, give it a name, and then use that name wherever the chorus is needed:

```python
def chorus():
    print("Beep beep, whirr and clank,")
    print("oil my gears and fill my tank!")
    print()

print("A robot rolled out of the shed,")
print("with lights that flashed both green and red.")
print()
chorus()
print("It swept the floor and fed the cat,")
print("then tidied every pen and hat.")
print()
chorus()
print("At night it switched its motor off")
print("and gave a tiny metal cough.")
print()
chorus()
```

Output:

```text
A robot rolled out of the shed,
with lights that flashed both green and red.

Beep beep, whirr and clank,
oil my gears and fill my tank!

It swept the floor and fed the cat,
then tidied every pen and hat.

Beep beep, whirr and clank,
oil my gears and fill my tank!

At night it switched its motor off
and gave a tiny metal cough.

Beep beep, whirr and clank,
oil my gears and fill my tank!

```

The output is the same as before (with one extra empty line at the very end, because the last chorus now finishes with `print()` as well). But now the chorus lives in one place. Change it there, and all three choruses change. The named piece of code is called a **function**, and this chapter is about writing your own. In Scratch, the same idea is a **My Blocks** block: you define what it does once, then use it like any other block.

## What a function is {#sec-what}

You have been using functions since your first Python program. `print`, `input`, `len`, `int` and `range` are all functions that come with Python: each is a piece of code someone else wrote, with a name, which you run by writing the name followed by brackets. Now you will write functions of your own.

::: definition Function {#def-function}
A **function** is a named block of code that does one job. **Defining** a function means writing it down with `def`, its name, a pair of brackets and a colon, followed by its **body**: the indented lines that do the job. **Calling** a function means writing its name followed by brackets, such as `chorus()`; this makes Python run the body.
:::

Here are the parts of a definition, labelled:

```text
def chorus():                              <- the header: def, name, (), colon
    print("Beep beep, whirr and clank,")   <- the body: every line indented
    print("oil my gears and fill my tank!")   by the same amount (4 spaces)
    print()
                                           <- the body ends where the
print("A robot rolled out of the shed,")      indentation stops
```

The rules are the same ones you met for `if` and `for` in [[python-1/decisions-with-if]] and [[python-1/for-loops-and-range]]: a line ending in a colon is followed by an indented block, and the block ends at the first line that is no longer indented. Python's convention is four spaces of indentation; most editors insert them when you press Tab.

Function names follow the same rules as variable names. They may contain letters, digits and underscores, may not start with a digit, and may not contain spaces. The usual style in Python is lower-case words joined by underscores, such as `show_menu` or `draw_border`. A good function name is usually a verb or a verb phrase that says what the function *does*: `print_scores` tells you more than `scores` or `stuff`.

::: example Defining is not running {#ex-define-not-run}
What does this program print?

```python
def greet():
    print("Hello from inside greet!")

print("Start")
print("End")
```

::: solution
Output:

```text
Start
End
```

The message inside `greet` never appears. The `def` statement only tells Python "here is a function called `greet`, and this is what it does". Python remembers the body but does not run it. Nothing in the program ever *calls* `greet()`, so its body never runs. A function definition is like writing a recipe in a notebook: writing the recipe does not bake a cake.
:::
:::

## Calling a function {#sec-calling}

When Python reaches a call such as `chorus()`, it does three things: it remembers where it was, it jumps to the first line of the function's body and runs the whole body, and then it comes back to the line just after the call and carries on.

::: theorem What happens when a function is called {#thm-call}
When a program calls a function, Python pauses at the call, runs every line of the function's body from the top, and then returns to the place it was called from and continues with the next line. Each call runs the body again, from the start.
:::

::: proof
This is how the Python interpreter is built: before jumping into the body, it records the place it came from, and when the body ends it goes back there. You can see it for yourself with `print` lines before, inside and after a call, as in the next example.
:::

::: example Following the jumps {#ex-jumps}
Predict the output, then check.

```python
def middle():
    print("2. inside the function")
    print("3. still inside")

print("1. before the call")
middle()
print("4. back after the first call")
middle()
print("5. the end")
```

::: solution
Output:

```text
1. before the call
2. inside the function
3. still inside
4. back after the first call
2. inside the function
3. still inside
5. the end
```

Python skips over the definition (lines 1–3), then runs line 5. At line 6 it jumps into `middle`, prints lines 2 and 3, and comes back to line 7. At line 8 it jumps in again and runs the whole body a second time, and finally runs line 9. Numbering the messages like this is a useful trick when you are unsure of the order in which a program runs.
:::
:::

::: warning Forgetting the brackets
Writing the name of a function without brackets does **not** call it. In a program file, the line

```python
chorus
```

does nothing at all: Python looks up the name, finds a function, and throws it away. In the shell it shows something like `<function chorus at 0x7f3a1c2b4040>`, which is Python's way of saying "that is a function" — the number is a memory address and is different every time. To run a function you need the brackets, even when there is nothing to put inside them: `chorus()`.
:::

The order of a program matters too. A function must be defined before the line that calls it is *run*. Python reads a program from the top, and until it has reached a `def`, the name does not exist.

::: example Calling too early {#ex-too-early}
What happens when this program runs?

```python
print("Get ready...")
cheer()

def cheer():
    print("Hip hip hooray!")
```

::: solution
Output:

```text
Get ready...
Traceback (most recent call last):
  File "cheer.py", line 2, in <module>
    cheer()
    ^^^^^
NameError: name 'cheer' is not defined
```

The first line runs, then Python reaches the call on line 2. It has not yet seen the `def` on line 4, so it does not know any `cheer`, and it stops with a `NameError`. The fix is to move the definition above the call. That is why most programs put all their function definitions at the top and the "main" instructions underneath.
:::
:::

::: quiz
How many times does this program print `Ping`?

```python
def ping():
    print("Ping")

ping()
ping
ping()
```
- [ ] 1
- [x] 2
- [ ] 3
- [ ] 4, because the definition prints it too
::: solution
Two. The definition does not run the body. The two lines `ping()` call it, so `Ping` is printed twice. The middle line `ping` has no brackets, so it does not call the function and prints nothing.
:::
:::

## Functions that use loops, decisions and other functions {#sec-inside}

The body of a function can contain anything a program can: variables, `if` statements, loops — and calls to other functions. And a function can be called from inside a loop, so that it runs many times.

::: example A function with a loop {#ex-loop-inside}
Write a function `draw_triangle` that prints a triangle of `#` characters four rows high, and call it twice.

::: solution
```python
def draw_triangle():
    for row in range(1, 5):
        print("#" * row)

draw_triangle()
print("----")
draw_triangle()
```

Output:

```text
#
##
###
####
----
#
##
###
####
```

Each call runs the whole loop again, from `row = 1`. The variable `row` belongs to the function; the chapter [[python-2/scope]] explains what that means.
:::
:::

::: example Functions calling functions {#ex-nested-calls}
A program prints a small banner for a school fair. Predict the output.

```python
def line():
    print("+" + "-" * 18 + "+")

def title():
    print("|   SCHOOL  FAIR   |")

def banner():
    line()
    title()
    line()

banner()
print("Saturday, 10 a.m.")
```

::: solution
Output:

```text
+------------------+
|   SCHOOL  FAIR   |
+------------------+
Saturday, 10 a.m.
```

The call `banner()` jumps into `banner`. Its first line calls `line`, so Python jumps again, prints the border, and comes back into `banner`. Then it calls `title`, comes back, calls `line` a second time, comes back, reaches the end of `banner`, and returns to the main program, which prints the date. Every call comes back to exactly where it was made, however deep the calls go.

Notice that `line` is written once but used twice. If the fair moves and the banner needs to be wider, there are only two places to change: the border in `line` and the text in `title`.
:::
:::

The figure below is a **structure chart** of the banner program: each box is a function, and an arrow from one box to another means "calls". Charts like this are drawn before writing a program, to plan how it splits up.

::: widget graph
nodes: main program@1,0; banner@1,1; line@0,2; title@2,2
edges: main program>banner; banner>line; banner>title
caption: The structure chart of the banner program. The main program calls `banner`, and `banner` calls `line` (twice) and `title`. Drag the boxes around; a chart is about *who calls whom*, not where the boxes sit. For a bigger program, the top of the chart is the whole job and each level down splits it into smaller jobs.
:::

::: example A menu shown again and again {#ex-menu-loop}
A program offers a menu three times in a row. Write the menu as a function and call it from a loop.

::: solution
```python
def show_menu():
    print("1. Play")
    print("2. Scores")
    print("3. Quit")

for turn in range(3):
    print("Turn", turn + 1)
    show_menu()
```

Output:

```text
Turn 1
1. Play
2. Scores
3. Quit
Turn 2
1. Play
2. Scores
3. Quit
Turn 3
1. Play
2. Scores
3. Quit
```

The loop runs three times and calls `show_menu` each time, so its body runs three times. In a real game the loop would ask the player for a choice after showing the menu; here we only show the menu.
:::
:::

::: quiz
How many lines does this program print?

```python
def two():
    print("a")
    print("b")

def six():
    two()
    two()
    two()

six()
two()
```
- [ ] 2
- [ ] 6
- [x] 8
- [ ] 12
::: solution
`six()` calls `two()` three times, and each call prints two lines, so that is 6 lines. Then the main program calls `two()` once more, for 2 more lines. Total: 8.
:::
:::

## Breaking a problem into functions {#sec-decompose}

Functions are not only a way to avoid typing the same thing twice. They are the main way programmers **organise** a program. Faced with a big job, you split it into smaller jobs, give each one a name, and write a function for each. Then each piece is small enough to write, check and understand on its own. This idea has a name.

::: definition Decomposition {#def-decomposition}
**Decomposition** means breaking a problem into smaller parts, each of which is easier to solve. In a program, each part usually becomes a function with a clear name and a single job. If a part is still too big, it is broken down again.
:::

::: algorithm Planning a program with functions {#alg-plan}
```text
1. Write the whole task in one sentence.
2. List the main steps needed to do it, in order.
3. Give each step a short name that says what it does (a verb).
4. For each step: if you can see how to write it in a few lines,
       make it a function;
   otherwise break it into smaller steps and repeat from 3.
5. Write the main program as a list of calls to those functions.
6. Write and test the functions one at a time, smallest first.
```
:::

::: example Planning a quiz program {#ex-plan-quiz}
Plan a program that welcomes a player, explains the rules of a times-tables quiz, and says goodbye. Write it as functions, with the main program at the bottom.

::: solution
The task in one sentence: *welcome the player, explain the rules, and say goodbye*. That gives three steps, and we name each with a verb.

```python
def welcome():
    print("=" * 26)
    print("  TIMES TABLES CHALLENGE")
    print("=" * 26)

def explain_rules():
    print("You will get 10 questions.")
    print("Type your answer and press Enter.")
    print("Each right answer scores 1 point.")

def say_goodbye():
    print("Thanks for playing!")

# main program
welcome()
explain_rules()
# (the questions will go here)
say_goodbye()
```

Output:

```text
==========================
  TIMES TABLES CHALLENGE
==========================
You will get 10 questions.
Type your answer and press Enter.
Each right answer scores 1 point.
Thanks for playing!
```

Read the main program: four lines, and you can tell what the whole program does without reading any of the function bodies. That is the point of good names. The comment marks where the next piece will go — a function `ask_questions` — which we can write and test separately later. To ask questions with different numbers each time, the function will need to be *given* values; that is the subject of [[python-2/parameters-and-return]].
:::
:::

Splitting a program like this has several benefits, and it is worth knowing them by name, because you will meet them again in every later course.

- **Readability.** A main program made of well-named calls reads like a summary of what the program does.
- **Reuse.** Code written once can be called from many places — and copied into other programs.
- **Easier fixing.** If the welcome message is wrong, you know exactly which function to look at. A bug in one small function is easier to find than a bug somewhere in 200 lines.
- **Testing in pieces.** Each function can be run and checked on its own before it is used. The chapter [[python-2/testing-your-code]] does this properly.
- **Sharing the work.** In a team, different people can write different functions at the same time, as long as they agree on what each one does.

::: warning Indentation decides what is inside
Everything indented under `def` belongs to the function; the first line that is not indented is back in the main program. Compare

```python
def bye():
    print("Bye")
    print("See you soon")
```

with

```python
def bye():
    print("Bye")
print("See you soon")
```

In the second, `See you soon` is not part of `bye`. It is printed once, straight away, when Python reaches that line — and calling `bye()` prints only `Bye`. If a function prints less than you expect, or something is printed at an odd moment, check the indentation first.
:::

## Looking at functions with a trace {#sec-trace}

When you trace a program with functions, follow the jumps: write down each line as it runs, and when you meet a call, follow it into the body and back. The numbered-message trick in [[#ex-jumps]] is one way; another is a table with one row per line that runs.

::: example Tracing a program with calls {#ex-trace}
Trace this program: list the line numbers in the order they run, and show the output.

```python
def stars():
    print("***")

def frame():
    stars()
    print("*o*")
    stars()

frame()
```

::: solution
The lines are numbered 1 to 9 (line 3 and line 8 are empty). Python reads the definitions on lines 1 and 4 without running their bodies, then reaches line 9.

| step | line | what happens | output |
|---|---|---|---|
| 1 | 9 | call `frame()` — jump to line 5 | |
| 2 | 5 | call `stars()` — jump to line 2 | |
| 3 | 2 | print | `***` |
| 4 | — | end of `stars`, back to `frame` | |
| 5 | 6 | print | `*o*` |
| 6 | 7 | call `stars()` — jump to line 2 | |
| 7 | 2 | print | `***` |
| 8 | — | end of `stars`, back to `frame`; end of `frame`, back to line 9; end of program | |

Output:

```text
***
*o*
***
```
:::
:::

When the body of a function is only a few lines, it can help to picture what the program would look like with each call replaced by the body it runs. The program in [[#ex-trace]] behaves exactly like `print("***")`, `print("*o*")`, `print("***")`. The figure runs that program exactly as written, so you can check the table above step by step.

::: widget tracer
code: def stars(): |     print("***") | | def frame(): |     stars() |     print("*o*") |     stars() | | frame()
table: changes
caption: The program of [[#ex-trace]], with the same line numbers. Steps 1 and 2 only define `stars` and `frame`; nothing is printed until line 9 calls `frame()`. Watch the Call stack panel: it grows to `frame` with `stars` on top while a star line is printed, and shrinks back when `stars` returns. After the first return `frame` carries on with line 6; after the second it has nothing left to do, so it returns too and the program ends.
:::

::: history
The idea of the function is almost as old as the stored-program computer. On EDSAC, the computer that began working at the University of Cambridge in 1949, programmers soon found they were writing the same pieces of code — printing a number, working out a square root — again and again. David Wheeler devised a way to jump into a shared piece of code and come back to the place it was called from, later called the "Wheeler jump", and in 1951 Maurice Wilkes, Wheeler and Stanley Gill published a book, *The Preparation of Programs for an Electronic Digital Computer*, describing EDSAC's library of these **subroutines**. Every function you write today, and every library you import, descends from that idea: write a job once, carefully, and then reuse it.
:::

## Try it yourself

Write a program that prints a birthday card. Plan it first with [[#alg-plan]]:

1. a function `border` that prints a row of `~` characters;
2. a function `cake` that draws a small cake with characters (a row of candles `i i i`, and two or three rows for the cake);
3. a function `message` that prints a greeting;
4. a function `card` that calls `border`, `cake`, `message` and `border` again;
5. a main program that just calls `card()`.

Then change the border character and check that both borders change. Finally, call `card()` twice from a `for` loop and check that you get two complete cards.

## Where this leads

Every function in this chapter does exactly the same thing each time it is called. In [[python-2/parameters-and-return]] you give functions **parameters**, so that a call such as `draw_triangle(7)` can say *how big*, and **return values**, so that a function can work something out and hand the answer back. [[python-2/scope]] then explains why a variable made inside a function cannot be seen outside it. In [[programming-techniques]] these ideas grow into the habits professional programmers use to structure large programs.

::: summary
- A **function** is a named block of code that does one job. Define it with `def name():` followed by an indented **body**.
- Defining a function does **not** run it. Python runs the body only when the function is **called**, with its name and brackets: `name()`.
- At a call, Python jumps into the body, runs all of it, and comes back to the line after the call. Each call runs the body again from the start.
- A function must be defined before the call is reached, or Python gives a `NameError`. Put definitions at the top and the main program at the bottom.
- A function's body can contain loops, decisions and calls to other functions; calls can be made from inside loops.
- **Decomposition**: split a big job into smaller named jobs, each a function. A **structure chart** shows which function calls which.
- Functions make programs easier to read, reuse, fix, test and share. Indentation decides what is inside a function.
:::

## Exercises

::: exercise Predict the output {level=1}
Write down exactly what this program prints.

```python
def hello():
    print("Hello!")

print("One")
hello()
print("Two")
hello()
```

::: solution
```text
One
Hello!
Two
Hello!
```

The definition prints nothing. Each call to `hello()` prints `Hello!` at the point where the call is made.
:::
:::

::: exercise Count the calls {level=1 check="5"}
How many times is the word `beep` printed? (Enter the number.)

```python
def beep():
    print("beep")

def beep_twice():
    beep()
    beep()

beep()
beep_twice()
beep_twice()
```

::: solution
Five: once from the direct call `beep()`, and twice from each of the two calls to `beep_twice()`, so $1 + 2 + 2 = 5$.
:::
:::

::: exercise Fix the program {level=1}
This program should print `Welcome!` and then `Have fun!`, but it stops with an error. What is the error, and how do you fix it?

```python
welcome()

def welcome():
    print("Welcome!")

print("Have fun!")
```

::: solution
Python runs line 1 before it has reached the `def` on line 3, so it reports `NameError: name 'welcome' is not defined` and prints nothing. Move the definition to the top:

```python
def welcome():
    print("Welcome!")

welcome()
print("Have fun!")
```

Output:

```text
Welcome!
Have fun!
```
:::
:::

::: exercise Too much inside {level=2}
Mia wants this program to print the two rules and then `Good luck!`. Run it in your head carefully: what does it actually print, and what should Mia change?

```python
def rules():
    print("Rule 1: be kind")
    print("Rule 2: have fun")
print("Good luck!")
```

::: solution
It prints only

```text
Good luck!
```

The function `rules` is defined but never called, so the two rules never appear. `Good luck!` is not indented, so it is part of the main program and runs once. Mia needs to add a call `rules()` before the `print("Good luck!")` line:

```python
def rules():
    print("Rule 1: be kind")
    print("Rule 2: have fun")

rules()
print("Good luck!")
```

Output:

```text
Rule 1: be kind
Rule 2: have fun
Good luck!
```
:::
:::

::: exercise A function in a loop {level=2 check="12"}
How many lines does this program print? (Enter the number of lines.)

```python
def square():
    for i in range(3):
        print("[][][]")
    print()

for n in range(3):
    square()
```

::: solution
Each call to `square` prints three rows of `[][][]` and one empty line: 4 lines. The main loop calls it 3 times, so there are $3 \times 4 = 12$ lines.
:::
:::

::: exercise Decompose a recipe {level=2}
A program should print the instructions for making a cheese sandwich: get the ingredients (bread, butter, cheese), make it (butter the bread, add the cheese, close the sandwich, cut it in half), and serve it. Plan it as three functions and a main program, then write it.

::: solution
One good plan: `list_ingredients`, `make_sandwich`, `serve`.

```python
def list_ingredients():
    print("You need: 2 slices of bread, butter, cheese.")

def make_sandwich():
    print("1. Butter both slices of bread.")
    print("2. Put the cheese on one slice.")
    print("3. Put the other slice on top.")
    print("4. Cut it in half.")

def serve():
    print("Put it on a plate. Enjoy!")

list_ingredients()
make_sandwich()
serve()
```

Output:

```text
You need: 2 slices of bread, butter, cheese.
1. Butter both slices of bread.
2. Put the cheese on one slice.
3. Put the other slice on top.
4. Cut it in half.
Put it on a plate. Enjoy!
```

Other names and other splits are fine, as long as each function does one clear job and its name says what that job is.
:::
:::

::: exercise Order of the jumps {level=3}
Without running it, write down the output of this program. Then run it to check.

```python
def a():
    print("a starts")
    b()
    print("a ends")

def b():
    print("b")

def c():
    a()
    b()

c()
print("done")
```

::: solution
```text
a starts
b
a ends
b
done
```

`c` calls `a`. Inside `a`, the first line prints `a starts`, then `a` calls `b`, which prints `b` and returns *into `a`*, which prints `a ends` and returns into `c`. Then `c` calls `b` again, which prints `b`. `c` ends and the main program prints `done`. Notice that `a` calls `b` even though `b` is defined *below* `a`: that is fine, because by the time `c()` actually runs, all three `def` lines have been read.
:::
:::

::: exercise Shorter song {level=3}
The program below prints a counting song. Rewrite it using two functions, so that no line of text is typed more than once in your program, and check that the output is unchanged.

```python
print("One little duck went out to play,")
print("over the hills and far away.")
print("Quack, quack, quack!")
print()
print("Two little ducks went out to play,")
print("over the hills and far away.")
print("Quack, quack, quack!")
print()
print("Three little ducks went out to play,")
print("over the hills and far away.")
print("Quack, quack, quack!")
print()
```

::: solution
The last three lines of every verse are the same, so they make one function. The first line is different each time; one way to avoid repeating it is to keep the words in a list and loop over them.

```python
def ending():
    print("over the hills and far away.")
    print("Quack, quack, quack!")
    print()

def song():
    for words in ["One little duck", "Two little ducks", "Three little ducks"]:
        print(words, "went out to play,")
        ending()

song()
```

Output:

```text
One little duck went out to play,
over the hills and far away.
Quack, quack, quack!

Two little ducks went out to play,
over the hills and far away.
Quack, quack, quack!

Three little ducks went out to play,
over the hills and far away.
Quack, quack, quack!

```

`print(words, "went out to play,")` puts a space between the two strings, so the lines come out exactly as before. In the next chapter a function will be able to take the words as a **parameter**, `verse("Two little ducks")`, which is neater still.
:::
:::
