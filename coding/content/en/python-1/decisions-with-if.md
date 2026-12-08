A theme park ride has a sign: *You must be at least 120 cm tall and have a ticket.* The person at the gate makes a decision for every visitor — yes or no — by checking two facts. A cinema works out a ticket price from your age: free for small children, a lower price for under-16s and over-65s, full price for everyone else. A quiz says "Correct!" or "Not quite" depending on your answer.

In Scratch you made decisions with the `if < > then` and `if < > then … else` blocks, with a pointed condition such as `<(score) > 10>` in the slot. Python makes decisions in the same way, with the keywords `if`, `elif` and `else`. In this chapter we learn how to write conditions that are true or false, how to choose between two or more paths, how to combine conditions with `and`, `or` and `not`, and why the spaces at the start of a line suddenly matter.

## True or false {#sec-boolean}

A decision depends on a question with a yes-or-no answer. In Python, such answers are values of their own.

::: definition Boolean values and comparisons {#def-boolean}
A **Boolean** value (type `bool`) is either `True` or `False` (with capital letters). A **comparison** compares two values and gives a Boolean:

| operator | meaning | example | value |
|---|---|---|---|
| `==` | is equal to | `5 == 5.0` | `True` |
| `!=` | is not equal to | `4 != 4` | `False` |
| `<` | is less than | `7 < 3` | `False` |
| `>` | is greater than | `7 > 3` | `True` |
| `<=` | is less than or equal to | `10 <= 10` | `True` |
| `>=` | is greater than or equal to | `10 >= 11` | `False` |

A **condition** is any expression whose value is `True` or `False`.
:::

You can try comparisons in the shell, or print them:

```python
print(7 > 3)
print("cat" == "Cat")
x = 3 < 4
print(x, type(x))
```

Output:

```text
True
False
True <class 'bool'>
```

`"cat" == "Cat"` is `False` because capital and small letters are different characters. A Boolean can be stored in a variable like any other value. Strings can also be compared with `<` and `>`, which works like alphabetical order for words in the same case: `"apple" < "banana"` is `True`. But all capital letters come before all small letters, so `"Zebra" < "apple"` is also `True`, and the string `"10"` is less than `"9"` because the character 1 comes before 9. Compare numbers as numbers, not as strings.

::: warning One equals sign or two?
`=` and `==` are completely different. `x = 5` is assignment: "x becomes 5". `x == 5` is a question: "is x equal to 5?". Writing `=` in a condition is an error:

```python
x = 5
if x = 5:
    print("five")
```

```text
  File "five.py", line 2
    if x = 5:
       ^^^^^
SyntaxError: invalid syntax. Maybe you meant '==' or ':=' instead of '='?
```

Python's message tells you what you probably meant. (`:=` is an advanced kind of assignment that we do not use in this course.) Read `==` aloud as "equals?", with a question mark, and the difference stays clear.
:::

## Doing something only if {#sec-if}

::: definition The if statement {#def-if}
The **if statement**

```text
if condition:
    block
```

works out the condition. If it is `True`, Python runs the **block** — the lines indented underneath — and then carries on after it. If it is `False`, Python skips the block. The line with `if` must end with a **colon** `:`, and every line of the block must be indented by the same amount, usually four spaces.
:::

::: example A weather reminder {#ex-weather}
What does this program print when the user types 30, and when they type 18?

```python
temperature = int(input("Temperature in °C: "))
if temperature > 25:
    print("It's hot! Take some water.")
    print("And a sun hat.")
print("Have a good day.")
```

::: solution
For 30:

```text
Temperature in °C: 30
It's hot! Take some water.
And a sun hat.
Have a good day.
```

For 18:

```text
Temperature in °C: 18
Have a good day.
```

The two indented lines form the block, so they run together or not at all. The last line is not indented, so it is *after* the `if`, not inside it, and runs every time. In Scratch, the indented lines are the blocks you would put inside the `if` block's mouth, and the last line is the block snapped underneath it.
:::
:::

Indentation is how Python knows which lines belong to the `if`. In Scratch the shape of the block showed what was inside; in Python, the spaces do. Most editors indent automatically after you type a line ending in `:` and press Enter, and the Tab key usually inserts four spaces. Missing indentation is an error:

```text
  File "five.py", line 3
    print("five")
    ^^^^^
IndentationError: expected an indented block after 'if' statement on line 2
```

## Two paths: else {#sec-else}

Often we want one thing to happen if the condition is true and something else if it is false.

::: definition if … else {#def-else}
In

```text
if condition:
    block_1
else:
    block_2
```

exactly one of the two blocks runs: `block_1` if the condition is `True`, `block_2` if it is `False`. `else` has no condition of its own, ends with a colon, and lines up with its `if`.
:::

::: example Odd or even {#ex-odd-even}
Write a program that says whether a whole number is odd or even.

::: solution
```python
number = int(input("Whole number: "))
if number % 2 == 0:
    print(number, "is even")
else:
    print(number, "is odd")
```

```text
Whole number: 14
14 is even
```

```text
Whole number: 7
7 is odd
```

The condition uses the remainder from [[python-1/numbers-and-arithmetic]]: an even number leaves remainder 0 when divided by 2. Every whole number is either even or odd, so `if … else` covers every case with no gaps.
:::
:::

The coach problem from [[python-1/numbers-and-arithmetic]] becomes much more readable with an `if`:

```python
students = int(input("Students: "))
seats = 52
coaches = students // seats
if students % seats > 0:
    coaches = coaches + 1
print("Coaches needed:", coaches)
```

```text
Students: 130
Coaches needed: 3
```

"Fill as many coaches as possible; if anyone is left over, add one more coach." With 104 students the remainder is 0 and the program says 2.

::: quiz
What does this print?

```python
n = 10
if n > 10:
    print("big")
else:
    print("small")
print("done")
```
- [ ] `big` then `done`
- [x] `small` then `done`
- [ ] only `done`
- [ ] `big`, `small` and `done`
::: solution
`10 > 10` is `False` (ten is not *greater* than ten), so the `else` block runs and prints `small`. `print("done")` is not indented, so it runs whichever way the decision went. If the condition were `n >= 10`, the output would be `big` then `done`.
:::
:::

## Many paths: elif {#sec-elif}

Sometimes there are more than two cases. A test result might be graded A, B, C or "not yet". Python's `elif` — short for "else if" — adds more conditions.

::: definition if … elif … else {#def-elif}
In

```text
if condition_1:
    block_1
elif condition_2:
    block_2
elif condition_3:
    block_3
else:
    block_else
```

Python tests the conditions **in order, from the top**. As soon as one is `True`, it runs that block and **skips all the rest**. If none is `True`, it runs the `else` block. There may be any number of `elif` parts, and the `else` part may be left out (then nothing runs if every condition is false).
:::

::: theorem At most one branch runs {#thm-one-branch}
In an `if … elif … else` statement, exactly one block runs. Without the `else`, at most one block runs. A condition is only tested if all the conditions above it were `False`.
:::

::: example Grade boundaries {#ex-grades}
Marks of 80 or more get an A, 65–79 a B, 50–64 a C, and anything below 50 "Not yet". Write the program and check it on the marks 92, 65, 64 and 12.

::: solution
```python
mark = int(input("Mark out of 100: "))
if mark >= 80:
    grade = "A"
elif mark >= 65:
    grade = "B"
elif mark >= 50:
    grade = "C"
else:
    grade = "Not yet"
print("Grade:", grade)
```

| mark | `>= 80`? | `>= 65`? | `>= 50`? | grade |
|---|---|---|---|---|
| 92 | True | (not tested) | (not tested) | A |
| 65 | False | True | (not tested) | B |
| 64 | False | False | True | C |
| 12 | False | False | False | Not yet |

The second condition is `mark >= 65`, not `mark >= 65 and mark < 80`: by the time it is tested, we already know the mark is below 80, because otherwise the first branch would have run. The test values were chosen on purpose. 65 and 64 sit either side of a **boundary**, which is exactly where a mistake such as `>` instead of `>=` would show up.
:::
:::

::: widget tracer
code: mark = int(input("Mark out of 100: ")) | if mark >= 80: |     grade = "A" | elif mark >= 65: |     grade = "B" | elif mark >= 50: |     grade = "C" | else: |     grade = "Not yet" | print("Grade:", grade)
inputs: 64
vars: mark; grade
caption: The figure types in 64. Step through and watch the highlighted line jump: each `if` or `elif` line shows whether its condition is True or False, and the first True one sends Python into its block and then straight past every other branch to the `print`. Which lines are never highlighted at all?
:::

::: warning The order of the conditions matters
Here is the grade program with the conditions in the opposite order:

```python
if mark >= 50:
    grade = "C"
elif mark >= 65:
    grade = "B"
elif mark >= 80:
    grade = "A"
else:
    grade = "Not yet"
```

Now a mark of 92 gets a C. The first condition, `92 >= 50`, is true, so the first block runs and the others are never tested. Every mark of 50 or more is a C, and the A and B branches can never run at all. With `elif`, put the **strictest** condition first, or write each condition so that it cannot overlap the others.
:::

## Combining conditions: and, or, not {#sec-and-or}

The theme park rule needs two facts at once. Python joins conditions with three **logical operators**.

::: definition and, or, not {#def-logic}
For conditions `a` and `b`:

- `a and b` is `True` only when **both** `a` and `b` are `True`;
- `a or b` is `True` when **at least one** of them is `True` (including both);
- `not a` is `True` when `a` is `False`, and `False` when `a` is `True`.
:::

The whole behaviour of `and` and `or` fits in a **truth table**, listing every combination:

| `a` | `b` | `a and b` | `a or b` |
|---|---|---|---|
| False | False | False | False |
| False | True | False | True |
| True | False | False | True |
| True | True | True | True |

::: widget gates
circuit: Q = A AND B
labels: A=At least 120 cm; B=Has a ticket; Q=Can ride
caption: The ride rule as a logic gate. Tap the two switches to try all four combinations: the lamp only lights when both are on, which is what `and` means. The table underneath is the same as the `a and b` column above. Imagine the sign said "or" instead: in which rows would the lamp change?
:::

::: example The ride and the cinema {#ex-and-or}
Write the theme park check, and the cinema prices: under 5 free, under 16 or 65 and over £4, everyone else £7.

::: solution
```python
height = int(input("Height in cm: "))
ticket = input("Ticket? (yes/no) ")
if height >= 120 and ticket == "yes":
    print("Enjoy the ride!")
else:
    print("Sorry, not this time.")
```

```text
Height in cm: 130
Ticket? (yes/no) no
Sorry, not this time.
```

```python
age = int(input("Age: "))
if age < 5:
    price = 0
elif age < 16 or age >= 65:
    price = 4
else:
    price = 7
print(f"Ticket: £{price}")
```

Testing every group: ages 3, 12, 16, 40 and 65 give £0, £4, £7, £7 and £4. Age 16 is a boundary: `16 < 16` is false and `16 >= 65` is false, so 16-year-olds pay full price, as the rule says. Note that each side of `and` and `or` is a complete comparison.
:::
:::

::: warning `or` needs a full comparison on each side
This program says green is a primary colour:

```python
colour = "green"
if colour == "red" or "blue":
    print("Primary colour!")
```

```text
Primary colour!
```

In English, "if the colour is red or blue" makes sense. Python reads it as `(colour == "red") or ("blue")`. The first part is `False`; the second part is the string `"blue"` on its own, and Python treats any non-empty string as true. So the condition is always true. Write a full comparison on each side: `if colour == "red" or colour == "blue":`.
:::

Conditions can be combined further, with brackets to make the meaning clear. A year is a **leap year** if it is divisible by 4, except that century years are not, except that years divisible by 400 are:

```python
year = int(input("Year: "))
if year % 4 == 0 and (year % 100 != 0 or year % 400 == 0):
    print(year, "is a leap year")
else:
    print(year, "is not a leap year")
```

For 1900, 2000, 2024 and 2026 this says: not a leap year, a leap year, a leap year, not a leap year. 1900 is divisible by 100 but not by 400; 2000 is divisible by 400.

::: quiz
For `age = 15` and `member = False`, which condition is `True`?
- [ ] `age >= 16 and member`
- [x] `age < 16 or member`
- [ ] `not (age < 16)`
- [ ] `age >= 16 or member`
::: solution
`age < 16` is `True`, so `age < 16 or member` is `True` (one true side is enough for `or`). The first needs both sides true; `not (age < 16)` is `not True`, which is `False`; and in the last, both sides are `False`.
:::
:::

## Decisions inside decisions {#sec-nested}

The block of an `if` can contain another `if`. This is called **nesting**, and each level is indented four more spaces.

```python
age = 13
has_permission = True
if age >= 13:
    if has_permission:
        print("You can join the club.")
    else:
        print("Ask a parent or carer first.")
else:
    print("The club is for ages 13 and up.")
```

Output:

```text
You can join the club.
```

The inner `if` is only reached when the outer condition is true. Notice `if has_permission:` — since `has_permission` is already `True` or `False`, there is no need to write `== True`. Nesting is useful when the second question only makes sense after the first is answered, but deep nesting is hard to read; often `and` or `elif` says the same thing more flatly.

::: algorithm Planning a decision {#alg-decision}
```text
1. List every case the program must handle, and what it should do in each.
2. Find the boundaries between cases (16, 65, 120 cm ...) and decide
   which side each boundary value belongs to: < or <=?
3. Write the most specific or strictest condition first,
   then elif for each other case, and else for "everything else".
4. Test with one value from inside each case
   and with the values on and next to every boundary.
```
:::

::: example FizzBuzz for one number {#ex-fizzbuzz}
In the counting game FizzBuzz, you say "Fizz" for a multiple of 3, "Buzz" for a multiple of 5, "FizzBuzz" for a multiple of both, and the number itself otherwise. Write a program for one number.

::: solution
```python
n = int(input("Number: "))
if n % 3 == 0 and n % 5 == 0:
    print("FizzBuzz")
elif n % 3 == 0:
    print("Fizz")
elif n % 5 == 0:
    print("Buzz")
else:
    print(n)
```

For 15, 9, 10 and 7 it prints `FizzBuzz`, `Fizz`, `Buzz` and `7`. The "both" case must come first: if `n % 3 == 0` were tested first, 15 would print `Fizz` and never reach the FizzBuzz branch. This is the ordering warning again, in a famous form. With a loop ([[python-1/for-loops-and-range]]) the program will play the whole game.
:::
:::

::: history
The values `True` and `False` are called Boolean after George Boole, an English mathematician who worked in Cork, Ireland. In his book *An Investigation of the Laws of Thought*, published in 1854, he showed how reasoning with "and", "or" and "not" could be written and calculated like algebra. For eighty years it seemed a piece of pure mathematics. Then in 1937 Claude Shannon, a student at MIT, showed in his master's thesis that circuits of electrical switches behave exactly according to Boole's algebra — the idea behind the logic gates that every computer is built from, which you can explore in [[logic-and-decisions]] and [[computer-hardware]].
:::

## Try it yourself

Build a "which animal are you?" quiz with three questions, such as "Do you prefer day or night?", "Land or water?" and "Big or small?". Store each answer in a variable, cleaned with `.strip().lower()`. Then use `if`, `elif` and `and` to choose an animal for each combination — an owl for night, land and small; a whale for day, water and big; and so on — with an `else` for any answers the program does not understand.

Before writing any code, plan it with the algorithm above. How many combinations of answers are there? (Two choices for each of three questions gives $2 \times 2 \times 2 = 8$.) Will you give every combination its own animal, or group some together? Write the plan as a table, then turn each row into a branch. Finally, test every one of the eight combinations and at least one silly answer, and tick them off in your table. If one combination gives the wrong animal, look at the order of your conditions first: an earlier, looser condition may be catching it.

For an extra challenge, keep a score instead of a single decision: start `night_points = 0` and add 1 for every "night-like" answer, then choose the animal by comparing the total with a boundary. This is how many online personality quizzes really work.

## Where this leads

With decisions, programs can react to their input. In [[python-1/while-loops]] a condition decides whether to repeat, so that a program can keep asking until the answer is valid or keep playing until the player runs out of lives. Conditions also filter data: [[python-1/lists]] counts the items that pass a test. The logic of `and`, `or` and `not` is explored with truth tables and logic gates in [[logic-and-decisions]], and choosing good test values at the boundaries is a large part of [[python-2/testing-your-code]].

::: summary
- A **condition** is `True` or `False`. Comparisons: `==`, `!=`, `<`, `>`, `<=`, `>=`. Do not confuse `==` (equals?) with `=` (becomes).
- `if condition:` runs the indented block only when the condition is true. The colon and the **indentation** (four spaces) are required; unindented lines after the block always run.
- `else:` gives a second path; exactly one of the two blocks runs.
- `elif` adds more cases. Conditions are tested **from the top**, and only the first true one runs — so the order matters.
- `and` needs both sides true, `or` at least one, `not` flips. Each side must be a full comparison: `colour == "red" or colour == "blue"`.
- Plan the cases and boundaries first, and test values on and next to each boundary.
:::

## Exercises

::: exercise True or False? {level=1}
Give the value of each: `3 == 3.0`, `"a" < "b"`, `10 != 10`, `not (5 > 2)`, `"Yes" == "yes"`.

::: solution
`True`, `True`, `False`, `False`, `False`. The integer 3 and the float 3.0 are equal in value; `a` comes before `b`; 10 is equal to 10, so "not equal" is false; `5 > 2` is true, so `not` makes it false; and capital Y differs from small y.
:::
:::

::: exercise Predict the output {level=1}
What does this program print when the user types 7? And 15?

```python
n = int(input("Number: "))
if n > 10:
    print("More than ten")
    print("Big number!")
else:
    print("Ten or less")
print("Thanks")
```

::: solution
For 7: `Ten or less` then `Thanks`. For 15: `More than ten`, `Big number!` then `Thanks`. Both indented lines belong to the `if` block; `Thanks` is outside the `if … else` and is printed every time.
:::
:::

::: exercise Three mistakes {level=1}
Find and fix the three mistakes in this program.

```python
score = int(input("Score: "))
if score = 100
print("Perfect!")
```

::: solution
Line 2 uses `=` instead of `==`, and is missing the colon at the end. Line 3 must be indented to be inside the `if`. Fixed:

```python
score = int(input("Score: "))
if score == 100:
    print("Perfect!")
```
:::
:::

::: exercise The primary colour bug {level=2}
Explain why this program prints "Primary colour!" for green, and fix it so it only does so for red, yellow and blue.

```python
colour = "green"
if colour == "red" or "blue":
    print("Primary colour!")
```

::: solution
Python reads the condition as `(colour == "red") or "blue"`. The right-hand side is just the string `"blue"`, which counts as true because it is not empty, so the whole condition is always true. Fix:

```python
if colour == "red" or colour == "yellow" or colour == "blue":
    print("Primary colour!")
```

(Another way, which [[python-1/lists]] explains: `if colour in ["red", "yellow", "blue"]:`.)
:::
:::

::: exercise Which grade? {level=2}
In the grade program of [[#ex-grades]], what grade do the marks 80, 79, 50 and 49 get? What would 80 get if the first condition were `mark > 80`?

::: solution
80 gets A (`80 >= 80` is true), 79 gets B, 50 gets C, 49 gets "Not yet". With `mark > 80`, a mark of exactly 80 would fail the first test and get a B — a boundary bug that only the test value 80 itself would reveal.
:::
:::

::: exercise Delivery charge {level=2 check="36.99"}
An online shop charges delivery of £3.99 on orders under £20, £1.99 on orders from £20 up to (but not including) £50, and nothing on orders of £50 or more. Members never pay delivery. Write a program that asks for the order total and whether the customer is a member, and prints the delivery charge and the amount to pay. How much does a non-member pay in total for a £35 order? (Enter the amount in pounds.)

::: solution
```python
total = float(input("Order total in £: "))
member = input("Member? (yes/no) ")
if member == "yes" or total >= 50:
    delivery = 0
elif total >= 20:
    delivery = 1.99
else:
    delivery = 3.99
print(f"Delivery: £{delivery:.2f}")
print(f"To pay: £{total + delivery:.2f}")
```

```text
Order total in £: 35
Member? (yes/no) no
Delivery: £1.99
To pay: £36.99
```

The free cases come first, joined with `or`. When the `elif` is tested we already know the total is under £50, so `total >= 20` is enough. Test values worth trying: 19.99, 20, 49.99, 50, and a member with a small order.
:::
:::

::: exercise Largest of three {level=3}
Without using `max`, write a program that asks for three numbers and prints the largest. Test it on (4, 9, 2), (7, 7, 3), (1, 2, 3) and (5, 5, 5).

::: solution
```python
a = int(input("First: "))
b = int(input("Second: "))
c = int(input("Third: "))
if a >= b and a >= c:
    largest = a
elif b >= c:
    largest = b
else:
    largest = c
print("Largest:", largest)
```

The four tests give 9, 7, 3 and 5. If `a` is at least as big as both others, it is the largest. Otherwise one of `b` and `c` is bigger than `a`, so the largest is whichever of those two is bigger — that is why the `elif` only needs to compare `b` with `c`. Ties are handled too: for (7, 7, 3) the first condition is true, because `7 >= 7`, and for (5, 5, 5) every comparison is true, so the first branch runs and prints 5. A good set of tests always includes equal values, because they are where `>` and `>=` behave differently.
:::
:::

::: exercise A quiz question {level=3}
Write a program that asks "What is the capital of France?" and accepts `Paris` however the user types it — `paris`, `PARIS`, or with spaces around it. If the answer is wrong, it should say what the right answer was. Hint: use the string methods from [[python-1/strings]].

::: solution
```python
answer = input("What is the capital of France? ")
if answer.strip().lower() == "paris":
    print("Correct!")
else:
    print("Not quite: it is Paris.")
```

```text
What is the capital of France?   PARIS 
Correct!
```

`strip()` removes spaces at both ends and `lower()` makes every letter small, so all the variations become `"paris"` before the comparison. Cleaning input like this before comparing it is a common and useful habit.
:::
:::
