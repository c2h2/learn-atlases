Three students are asked to describe an algorithm that adds up the whole numbers from 1 to `n`. The first writes a Python program. The second builds a Scratch script. The third writes a paragraph: "You start at one and keep adding the next number on until you get to the number they gave you, and then you say what you've got." All three are right, but they cannot easily check each other's work: the second student does not know Python, the first finds the Scratch script hard to read from a screenshot, and the paragraph leaves questions — do you add `n` itself? What if `n` is 0?

Programmers meet this problem all the time. Teams use different languages; an idea has to be agreed before anyone writes code; an exam has to set questions that students who learnt different languages can all answer. So there are two standard ways of writing an algorithm down that are precise like a program but not tied to any one language: **pseudocode**, which looks like a simplified programming language, and **flowcharts**, which draw the steps as boxes joined by arrows. This chapter teaches both, and shows how to turn each of them into Python and back. Every algorithm in the rest of the course is written in pseudocode first.

## Pseudocode {#sec-pseudocode}

::: definition Pseudocode {#def-pseudocode}
**Pseudocode** is a way of writing an algorithm in structured, precise statements that look like a programming language but are meant to be read by people, not run by a computer. It uses keywords for sequence, selection and iteration, and leaves out details that belong to one particular language.
:::

Because pseudocode is not run by a computer, there is no single "correct" pseudocode. But being consistent matters, and the exam boards in England publish their own versions. In this course we use a style close to the one in AQA's GCSE specification, which is also used in [[algorithms-2]]. Here is all of it in one table, with the Python that matches each line.

| pseudocode | meaning | Python |
|---|---|---|
| `total ← 0` | assignment: store 0 in `total` | `total = 0` |
| `OUTPUT "Hi", name` | display values | `print("Hi", name)` |
| `name ← USERINPUT` | read a value typed by the user | `name = input()` |
| `a = b`, `a ≠ b`, `a < b`, `a ≤ b`, `a > b`, `a ≥ b` | comparisons, giving true or false | `a == b`, `a != b`, `a < b`, `a <= b`, `a > b`, `a >= b` |
| `AND`, `OR`, `NOT` | combining conditions | `and`, `or`, `not` |
| `a DIV b`, `a MOD b` | whole-number division and remainder | `a // b`, `a % b` |
| `IF … THEN … ELSE IF … ELSE … ENDIF` | selection | `if … elif … else` |
| `WHILE condition … ENDWHILE` | repeat while true (tested at the start) | `while condition:` |
| `REPEAT … UNTIL condition` | repeat until true (tested at the end) | no direct equivalent (see [[#ex-repeat]]) |
| `FOR i ← 1 TO 5 … ENDFOR` | count from 1 to 5, **including 5** | `for i in range(1, 6):` |
| `scores ← [56, 71, 48]` | a list (array) | `scores = [56, 71, 48]` |
| `scores[0]`, `LEN(scores)` | the first item; the number of items | `scores[0]`, `len(scores)` |

Two points need care. First, pseudocode uses `←` for assignment and keeps `=` for comparison, which is how mathematicians use `=`. When you see `x ← x + 1` read it as "`x` becomes `x + 1`". Second, a pseudocode `FOR` loop includes **both** ends: `FOR i ← 1 TO 5` runs with `i` = 1, 2, 3, 4 and 5. Python's `range` stops *before* its second number, so the same loop is `range(1, 6)`. Lists are numbered from 0, as in Python.

Instead of the keyword `ENDIF` some exam boards write `END IF`, and some use `print` and `input` instead of `OUTPUT` and `USERINPUT`. Any examiner accepts pseudocode that is clear and consistent; what matters is that each statement can mean only one thing.

::: example The largest item in pseudocode {#ex-largest-pseudo}
Write [[algorithms-1/what-makes-an-algorithm#alg-largest]] (find the largest item of a list) in pseudocode, then translate it into Python.
::: solution
```text
scores ← [56, 71, 48, 93, 67, 88]
largest ← scores[0]
FOR i ← 1 TO LEN(scores) - 1
    IF scores[i] > largest THEN
        largest ← scores[i]
    ENDIF
ENDFOR
OUTPUT largest
```

The list has 6 items, at positions 0 to 5. Position 0 is used to start `largest`, so the loop visits positions 1 to `LEN(scores) - 1` = 5, both included. In Python the loop must stop *after* 5, so it becomes `range(1, len(scores))`:

```python
scores = [56, 71, 48, 93, 67, 88]
largest = scores[0]
for i in range(1, len(scores)):
    if scores[i] > largest:
        largest = scores[i]
print(largest)
```

Output:

```text
93
```

Compared with the version in the last chapter, this one does not compare the first item with itself: it makes 5 comparisons for 6 items. Each pseudocode line becomes one Python line, except `ENDIF` and `ENDFOR`, which Python shows with indentation instead.
:::
:::

::: warning Off by one when translating FOR loops
`FOR i ← 1 TO 10` runs ten times, with `i` from 1 to 10. Translated as `for i in range(1, 10):` it runs only nine times, stopping at 9 — the program runs without an error message and is quietly wrong. The rule is: **the second number of `range` is one more than the last value of the pseudocode loop**. So `FOR i ← 0 TO n - 1` becomes `range(0, n)` (or `range(n)`), and `FOR i ← 1 TO n` becomes `range(1, n + 1)`.
:::

::: quiz
How many times does the body of `FOR k ← 3 TO 7` run?
- [ ] 4
- [x] 5
- [ ] 7
- [ ] 10
::: solution
`k` takes the values 3, 4, 5, 6 and 7 — five values, because a pseudocode `FOR` loop includes both ends. In general `FOR k ← a TO b` runs $b - a + 1$ times. In Python the same loop is `for k in range(3, 8):`.
:::
:::

### WHILE and REPEAT

`WHILE` tests its condition *before* each run of the body, so if the condition is false at the start the body never runs at all. `REPEAT … UNTIL` tests its condition *after* each run, so the body always runs at least once, and the loop stops when the condition becomes **true** — the opposite way round from `WHILE`.

::: example Translating a REPEAT loop {#ex-repeat}
A guessing game keeps asking for a guess until the player finds the secret number, 37, and then says how many guesses were needed. Here it is in pseudocode:

```text
secret ← 37
attempts ← 0
REPEAT
    guess ← USERINPUT
    attempts ← attempts + 1
    IF guess < secret THEN
        OUTPUT "Higher"
    ELSE IF guess > secret THEN
        OUTPUT "Lower"
    ENDIF
UNTIL guess = secret
OUTPUT "Correct in", attempts, "guesses"
```

Translate it into Python and show a run in which the player guesses 50, 25 and then 37.
::: solution
Python has no `REPEAT … UNTIL`. The usual translation is a `while` loop whose condition is the **opposite** of the `UNTIL` condition — "repeat until `guess = secret`" means "keep going while `guess != secret`". To make sure the body runs the first time, we give `guess` a starting value that cannot be the secret.

```python
secret = 37
attempts = 0
guess = 0
while guess != secret:
    guess = int(input("Guess: "))
    attempts = attempts + 1
    if guess < secret:
        print("Higher")
    elif guess > secret:
        print("Lower")
print("Correct in", attempts, "guesses")
```

A run (the numbers after `Guess:` are typed by the player):

```text
Guess: 50
Lower
Guess: 25
Higher
Guess: 37
Correct in 3 guesses
```

`USERINPUT` gives text, so the Python version needs `int(...)` to turn the answer into a number before comparing it — a detail pseudocode is allowed to leave out.
:::
:::

You can step through the same program with the three guesses typed in for you.

::: widget tracer
code: secret = 37 | attempts = 0 | guess = 0 | while guess != secret: |     guess = int(input("Guess: ")) |     attempts = attempts + 1 |     if guess < secret: |         print("Higher") |     elif guess > secret: |         print("Lower") | print("Correct in", attempts, "guesses")
inputs: 50; 25; 37
vars: guess; attempts
caption: The guessing game of [[#ex-repeat]] with the guesses 50, 25 and 37 typed in. Watch the `while` line: its condition is checked before each guess, and it is still true after the second guess (25 is not 37). After the third guess it is false, the loop ends and the last line runs. How many times is the condition checked in total?
:::

## Flowcharts {#sec-flowcharts}

Pseudocode is compact and close to a program. A **flowchart** shows the same algorithm as a picture, which makes the *paths* through it — where it branches, where it loops back — easy to see at a glance.

::: definition Flowchart {#def-flowchart}
A **flowchart** is a diagram of an algorithm in which each step is drawn as a box and arrows (**flow lines**) show which step comes next. The shape of each box shows what kind of step it is:

| shape | name | used for |
|---|---|---|
| rounded rectangle (oval) | **terminator** | `Start` and `Stop` (or `End`) |
| rectangle | **process** | a calculation or assignment, such as `total ← total + i` |
| parallelogram | **input / output** | reading a value or displaying one |
| diamond | **decision** | a yes/no question, with two arrows out, labelled Yes and No |
| rectangle with double side lines | **subroutine** | a step defined somewhere else, such as "sort the list" |

A flowchart has exactly one `Start`, and every path from it must reach a `Stop`.
:::

A flowchart drawn on paper uses the real shapes. In plain text we can suggest them with brackets: `( )` for terminators, `[ ]` for processes, `/ /` for input and output and `< >` for decisions. Here is a flowchart for adding up the numbers from 1 to `n`.

```text
          ( Start )
              |
         / INPUT n /
              |
         [ total ← 0 ]
              |
          [ i ← 1 ]
              |
              v
   +----> < i ≤ n ? > --- No ---> / OUTPUT total / ---> ( Stop )
   |          |
   |         Yes
   |          |
   |   [ total ← total + i ]
   |          |
   |     [ i ← i + 1 ]
   |          |
   +----------+
```

The arrow that goes back *up* to the decision is the loop: every time round, the question `i ≤ n ?` is asked again, and only the No arrow leads out. This is the same shape as a `WHILE` loop, and it gives a rule for reading any flowchart.

::: theorem The building blocks in a flowchart {#thm-shapes}
In a flowchart:

- **Sequence** is a chain of boxes joined by single arrows.
- **Selection** is a decision whose Yes and No paths go *forwards* and join up again further down.
- **Iteration** is a decision with one path that leads *back up* to an earlier box, so that some boxes can be visited again. If the decision comes before the repeated boxes, it is a `WHILE` loop; if it comes after them, it is a `REPEAT … UNTIL` loop.
:::

The same flowchart can be drawn as a network of boxes. In the figure below each box is a node and each arrow an edge; the shapes are all drawn alike, but the paths are the same.

::: widget graph
nodes: Start@0,4; INPUT n@1,4; total ← 0@2,4; i ← 1@3,4; i ≤ n ?@4,4; total ← total + i@4,2; i ← i + 1@3,2; OUTPUT total@6,4; Stop@7,4
edges: Start>INPUT n; INPUT n>total ← 0; total ← 0>i ← 1; i ← 1>i ≤ n ?; i ≤ n ?>total ← total + i; total ← total + i>i ← i + 1; i ← i + 1>i ≤ n ?; i ≤ n ?>OUTPUT total; OUTPUT total>Stop
caption: The flowchart for adding 1 to `n` as a network. The decision `i ≤ n ?` has two arrows out: down to `total ← total + i` (Yes) and right to `OUTPUT total` (No). Follow the arrows with your finger for `n = 2`: how many times do you pass through the decision before you reach Stop? (Three: twice answering Yes, once No.) Find the cycle of three boxes — that cycle is the loop.
:::

::: example From flowchart to pseudocode and Python {#ex-flow-to-code}
Turn the flowchart above into pseudocode and into Python, and run it with `n = 5`.
::: solution
Reading the boxes from the top: an input, two assignments, then a decision with an arrow back up *before* the repeated boxes — a `WHILE` loop.

```text
n ← USERINPUT
total ← 0
i ← 1
WHILE i ≤ n
    total ← total + i
    i ← i + 1
ENDWHILE
OUTPUT total
```

```python
n = int(input("Enter n: "))
total = 0
i = 1
while i <= n:
    total = total + i
    i = i + 1
print("Total:", total)
```

```text
Enter n: 5
Total: 15
```

$1 + 2 + 3 + 4 + 5 = 15$. And the questions the third student left open are now answered by the algorithm itself: `n` is included (the test is `i ≤ n`, not `i < n`), and for `n = 0` the loop body never runs, so the output is 0.
:::
:::

::: quiz
In a flowchart, which shape holds the step `OUTPUT "Too cold"`?
- [ ] Rectangle
- [ ] Diamond
- [x] Parallelogram
- [ ] Rounded rectangle
::: solution
Displaying a value is output, and input and output steps go in a **parallelogram**. A rectangle is for processes such as calculations, a diamond for decisions, and a rounded rectangle only for Start and Stop.
:::
:::

## Pseudocode, flowchart or code? {#sec-choosing}

All three describe the same algorithm, and each has its strengths.

- **Flowcharts** are best for seeing the overall shape — where the decisions are, which paths loop back — and for explaining an algorithm to someone who does not program. They become hard to draw and read once an algorithm has more than a dozen steps.
- **Pseudocode** is compact, fits big algorithms, and is very close to real code, so it is the usual way to write algorithms in exams, textbooks and design documents. Every algorithm in this course is given in pseudocode.
- **Code** can actually be run and tested — the final proof that an algorithm works. But it contains details (such as `int(input())`) that get in the way when we are only thinking about the method.

Translating in both directions is a skill worth practising, because exam questions ask for it and because writing pseudocode from someone else's code is a good way to understand that code.

How much detail should pseudocode have? Enough that a programmer could turn each line into code without having to make any decisions of their own — but no more. "Sort the list" is fine as one line if sorting is not the point of the algorithm, in the same way that a flowchart can use a subroutine box. "Work out the answer" is never fine, because it hides the very thing the algorithm is supposed to describe. A useful test is to hand your pseudocode to a friend and ask them to follow it with real numbers. Wherever they have to stop and ask you what you meant, the pseudocode needs another line. Wherever they are reading something that only matters in Python, such as converting text to a number, you can leave it out.

::: algorithm Translating pseudocode into Python {#alg-translate}
1. Turn each assignment `x ← e` into `x = e`, and each `OUTPUT` into `print(...)`.
2. Turn each `USERINPUT` into `input()`, wrapped in `int(...)` or `float(...)` if a number is needed.
3. Turn `IF … THEN`, `ELSE IF`, `ELSE` into `if …:`, `elif …:`, `else:`, and indent the steps inside them.
4. Turn `WHILE c` into `while c:`; turn `REPEAT … UNTIL c` into a `while` loop on `not c`, making sure the body runs the first time.
5. Turn `FOR i ← a TO b` into `for i in range(a, b + 1):`.
6. Replace `=` in conditions by `==`, `≠` by `!=`, `≤` by `<=`, `≥` by `>=`, `DIV` by `//` and `MOD` by `%`.
7. Delete the `END…` lines: Python uses indentation to show where a block ends.
:::

::: example From Python to pseudocode {#ex-code-to-pseudo}
Write this program in pseudocode, and say what it outputs.

```python
n = 10
total = 0
for i in range(1, n + 1):
    if i % 2 == 0:
        total = total + i
print(total)
```
::: solution
Running [[#alg-translate]] backwards:

```text
n ← 10
total ← 0
FOR i ← 1 TO n
    IF i MOD 2 = 0 THEN
        total ← total + i
    ENDIF
ENDFOR
OUTPUT total
```

The program adds up the even numbers from 1 to 10: $2 + 4 + 6 + 8 + 10 = 30$.

Output:

```text
30
```

Notice the three changes in the loop line: `range(1, n + 1)` became `1 TO n`, `%` became `MOD`, and `==` became a single `=`, because in pseudocode `=` is always a comparison.
:::
:::

::: example Drawing a flowchart with a decision {#ex-flow-decision}
A thermostat program reads a temperature. If it is below 18 it outputs "Heating on", otherwise "Heating off". Draw the flowchart and write the pseudocode.
::: solution
```text
          ( Start )
              |
        / INPUT temp /
              |
         < temp < 18 ? > --- No ---> / OUTPUT "Heating off" / ---+
              |                                                  |
             Yes                                                 |
              |                                                  |
     / OUTPUT "Heating on" /                                     |
              |                                                  |
              +<-------------------------------------------------+
              |
           ( Stop )
```

The decision's two paths go *forwards* and join again before `Stop`, so by [[#thm-shapes]] this is selection, not iteration.

```text
temp ← USERINPUT
IF temp < 18 THEN
    OUTPUT "Heating on"
ELSE
    OUTPUT "Heating off"
ENDIF
```

A real thermostat repeats this every minute or so; to show that, the flowchart would need an arrow from the join back up to `INPUT temp` — a loop around the selection — and the `Stop` would only be reached when the thermostat is switched off.
:::
:::

::: history
Drawing processes as boxes and arrows is older than computers. In 1921 the American engineers Frank and Lillian Gilbreth presented "process charts" for recording the steps of work in factories and offices. When the first stored-program computers were being designed, Herman Goldstine and John von Neumann wrote a report in 1947 on planning programs, using flow diagrams with boxes for operations and decisions, and flowcharts became the standard way to plan programs for the next thirty years. Pseudocode grew up alongside programming languages: textbooks and journals needed a way to publish algorithms that readers using any language could follow.
:::

## Where this leads {#sec-leads}

From now on each algorithm in the course is given in pseudocode in this style, then programmed in Python and traced by hand. The first is [[algorithms-1/linear-search]], one of the shortest useful algorithms there is. Flowcharts return in [[algorithms-1/tracing-algorithms]], where we follow an algorithm we did not write and work out what it does. In [[algorithms-2]] the same pseudocode gains `FUNCTION … ENDFUNCTION` for algorithms that are written as functions.

::: summary
- **Pseudocode** describes an algorithm in precise, language-free statements. In this course: `←` for assignment, `OUTPUT`, `USERINPUT`, `IF … THEN … ELSE … ENDIF`, `WHILE … ENDWHILE`, `REPEAT … UNTIL`, `FOR i ← a TO b … ENDFOR`, lists numbered from 0.
- A pseudocode `FOR i ← a TO b` includes both `a` and `b`; in Python it is `range(a, b + 1)`. Forgetting the `+ 1` is a classic off-by-one bug.
- `WHILE` tests before the body (it may run zero times); `REPEAT … UNTIL` tests after (it runs at least once) and stops when the condition becomes true.
- A **flowchart** draws an algorithm with standard shapes: terminator, process, input/output, decision and subroutine, joined by arrows.
- In a flowchart, selection is a decision whose paths rejoin further on; iteration is a decision with a path that loops back up.
- Translating between pseudocode, flowcharts and Python, in both directions, is a core skill: each form shows something the others hide.
:::

## Exercises

::: exercise Predict the output {level=1 check="7"}
What does this pseudocode output? Enter the first number output.

```text
x ← 5
y ← x * 2
x ← y - 3
OUTPUT x, y
```
::: solution
`x` is 5, then `y` becomes 10, then `x` becomes $10 - 3 = 7$. The output is `7 10`, so the first number is **7**. In Python:

```python
x = 5
y = x * 2
x = y - 3
print(x, y)
```

```text
7 10
```

The assignment `x ← y - 3` replaces the old value of `x`; the 5 is gone.
:::
:::

::: exercise Name the shapes {level=1}
Which flowchart shape would you use for each step?

1. `name ← USERINPUT`
2. `average ← total / count`
3. `Is the list empty?`
4. `Stop`
::: solution
1. Parallelogram (input).
2. Rectangle (process).
3. Diamond (decision), with Yes and No arrows out.
4. Rounded rectangle (terminator).
:::
:::

::: exercise Counting loop runs {level=1 check="5"}
How many times does the body of `FOR i ← 2 TO 6` run? Write the same loop in Python.
::: solution
`i` takes the values 2, 3, 4, 5, 6: **5** times ($6 - 2 + 1$). In Python: `for i in range(2, 7):` — the second number of `range` is one more than the last value.
:::
:::

::: exercise A times table {level=2}
Write pseudocode that outputs the 7 times table from `7 x 1 = 7` to `7 x 10 = 70`, one line each. Then translate it into Python and show the first three and last lines of output.
::: solution
```text
FOR i ← 1 TO 10
    OUTPUT 7, "x", i, "=", 7 * i
ENDFOR
```

```python
for i in range(1, 11):
    print(7, "x", i, "=", 7 * i)
```

Output (first three and last lines):

```text
7 x 1 = 7
7 x 2 = 14
7 x 3 = 21
...
7 x 10 = 70
```

The `range` stops at 11 so that 10 is included.
:::
:::

::: exercise Saving up {level=2 check="5"}
Translate this pseudocode into Python and run it. How many years does it take? (Enter the number of years.)

```text
balance ← 100
years ← 0
WHILE balance < 150
    balance ← balance + balance DIV 10
    years ← years + 1
ENDWHILE
OUTPUT years, balance
```
::: solution
```python
balance = 100
years = 0
while balance < 150:
    balance = balance + balance // 10
    years = years + 1
print(years, balance)
```

Output:

```text
5 160
```

The balance goes 100 → 110 → 121 → 133 → 146 → 160 (each year it gains a tenth, rounded down by `DIV`). After **5** years it is no longer below 150, so the loop stops. `DIV` became `//`.
:::
:::

::: exercise From flowchart to pseudocode {level=2}
Write the pseudocode for this flowchart, and say whether it contains selection, iteration or both.

```text
        ( Start )
            |
       [ count ← 10 ]
            |
            v
   +--> / OUTPUT count /
   |        |
   |  [ count ← count - 1 ]
   |        |
   |  < count = 0 ? > --- Yes ---> / OUTPUT "Lift off" / ---> ( Stop )
   |        |
   |        No
   |        |
   +--------+
```
::: solution
The decision comes *after* the repeated boxes and the loop goes back up on No, so by [[#thm-shapes]] this is a `REPEAT … UNTIL` loop that stops when `count = 0` is true:

```text
count ← 10
REPEAT
    OUTPUT count
    count ← count - 1
UNTIL count = 0
OUTPUT "Lift off"
```

It contains **iteration** only: the single decision is the loop test, and there is no separate selection. It outputs 10, 9, …, 1 and then `Lift off`.
:::
:::

::: exercise Find the translation bug {level=3}
A student translated this pseudocode, which should output the total of the scores, into Python. The program prints 158 instead of 245. Find the bug, explain it, and fix it.

```text
scores ← [56, 71, 31, 87]
total ← 0
FOR i ← 0 TO LEN(scores) - 1
    total ← total + scores[i]
ENDFOR
OUTPUT total
```

```python
scores = [56, 71, 31, 87]
total = 0
for i in range(0, len(scores) - 1):
    total = total + scores[i]
print(total)
```
::: solution
The pseudocode loop runs from 0 to `LEN(scores) - 1` = 3 **inclusive**, visiting all four items. The Python `range(0, len(scores) - 1)` is `range(0, 3)`, which stops before 3, so `scores[3]` (87) is never added: $56 + 71 + 31 = 158$ instead of $245$. The second number of `range` must be one more than the last value:

```python
scores = [56, 71, 31, 87]
total = 0
for i in range(0, len(scores)):
    total = total + scores[i]
print(total)
```

```text
245
```

This bug gives no error message, which is why it is so common: only checking the answer against a total worked out by hand reveals it.
:::
:::

::: exercise WHILE or REPEAT? {level=3}
These two pieces of pseudocode look alike.

```text
n ← 0                          n ← 0
WHILE n > 0                    REPEAT
    OUTPUT n                       OUTPUT n
    n ← n - 1                      n ← n - 1
ENDWHILE                       UNTIL n ≤ 0
```

1. What does each one output when `n` starts at 3? And when `n` starts at 0?
2. Translate the `REPEAT` version into Python so that it behaves exactly the same for every starting value.
::: solution
1. Starting at 3, both output 3, 2, 1: the `WHILE` loop stops when `n > 0` is false, the `REPEAT` loop when `n ≤ 0` is true, which happens at the same moment. Starting at 0 they differ. The `WHILE` loop tests first, finds `0 > 0` false, and outputs **nothing**. The `REPEAT` loop runs its body before testing, so it outputs **0**, sets `n` to −1, and then stops because `−1 ≤ 0`.
2. The body must run once before any test. One way is a flag that is true at the start:

```python
n = 0
first = True
while first or not (n <= 0):
    first = False
    print(n)
    n = n - 1
```

```text
0
```

With `n = 3` this version prints 3, 2, 1, the same as the pseudocode. Another common way is `while True:` with `if n <= 0: break` at the end of the body. Either way, the condition after `UNTIL` has to be turned round, because `UNTIL` stops when it is true and `while` stops when it is false.
:::
:::
