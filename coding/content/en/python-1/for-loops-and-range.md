In Scratch, `repeat 10` was probably the first loop you used: put some blocks inside, and they run ten times. You did not need a variable to count with, and you did not need to worry about when to stop. The loop knew.

In the last chapter we built counting loops with `while`: set up a counter, test it, add one to it. It works, but there are three places to make a mistake — forget the update, get the test slightly wrong, start from the wrong number — and the counting has nothing to do with what the loop is actually *for*. When we know in advance how many times to repeat, or we want to go through every letter of a word, Python has a neater loop: the `for` loop. This chapter shows how to count with `for` and `range`, how to loop over the characters of a string, how to avoid the most famous bug in programming — being off by one — and how to put loops inside loops to make grids and patterns.

## Repeating a fixed number of times {#sec-for-range}

::: definition The for loop with range {#def-for}
The **for loop**

```text
for variable in range(n):
    block
```

runs the indented block once for each whole number from `0` up to `n - 1`, with the **loop variable** set to that number each time. The block therefore runs `n` times. The line must end with a colon, and the block is indented, as with `if` and `while`.
:::

```python
for i in range(5):
    print("Hello number", i)
```

Output:

```text
Hello number 0
Hello number 1
Hello number 2
Hello number 3
Hello number 4
```

The block runs five times, and `i` takes the values 0, 1, 2, 3, 4. Notice that it starts at **0** and stops **before 5**, just as string indices do ([[python-1/strings]]). Scratch's `repeat 5` is `for i in range(5):` — and if you do not need the number at all, Python programmers often call the variable `_`: `for _ in range(5):`.

Compare the `while` version of the same loop:

```python
i = 0
while i < 5:
    print("Hello number", i)
    i = i + 1
```

The `for` loop does the setting up, the testing and the adding of one for us. It cannot forget the update, so it cannot turn into an infinite loop by accident.

## What range gives {#sec-range}

`range` can be given one, two or three numbers.

::: definition range {#def-range}
- `range(stop)` gives the whole numbers `0, 1, 2, …, stop - 1`.
- `range(start, stop)` gives `start, start + 1, …, stop - 1`.
- `range(start, stop, step)` starts at `start` and goes up (or down, if `step` is negative) by `step` each time, stopping **before** it reaches or passes `stop`.

In every case the `stop` value itself is **not** included.
:::

`list(range(...))` shows all the numbers at once (lists are the subject of [[python-1/lists]]):

```python
print(list(range(5)))
print(list(range(1, 6)))
print(list(range(2, 11, 2)))
print(list(range(10, 0, -3)))
print(list(range(5, 1)))
```

Output:

```text
[0, 1, 2, 3, 4]
[1, 2, 3, 4, 5]
[2, 4, 6, 8, 10]
[10, 7, 4, 1]
[]
```

The last range is empty: counting *up* from 5 to 1 gives nothing, so a loop over it would not run at all. To count down you must give a negative step.

::: theorem How many numbers in a range {#thm-range-count}
`range(start, stop)` with `start <= stop` contains exactly `stop - start` numbers. In particular `range(n)` contains `n` numbers, and `range(1, n + 1)` contains the numbers 1 to `n`.
:::

::: proof
The numbers are `start`, `start + 1`, …, `stop - 1`. Subtracting `start` from each gives `0`, `1`, …, `stop - start - 1`, which is a list of `stop - start` numbers. For `range(1, n + 1)` that is $(n + 1) - 1 = n$ numbers, from 1 to $n$.
:::

::: example A times table {#ex-times-table}
Print the 7 times table from `1 x 7` to `10 x 7`.

::: solution
```python
for n in range(1, 11):
    print(n, "x 7 =", n * 7)
```

Output:

```text
1 x 7 = 7
2 x 7 = 14
3 x 7 = 21
4 x 7 = 28
5 x 7 = 35
6 x 7 = 42
7 x 7 = 49
8 x 7 = 56
9 x 7 = 63
10 x 7 = 70
```

To include 10 we must write `range(1, 11)`: the stop value is one more than the last number we want. The loop variable `n` is used in the calculation, which is what makes each line different.
:::
:::

::: example Countdown and a famous sum {#ex-countdown}
Print a countdown from 10 to 1 on one line, and add up all the whole numbers from 1 to 100.

::: solution
```python
for count in range(10, 0, -1):
    print(count, end=" ")
print("Lift off!")

total = 0
for n in range(1, 101):
    total = total + n
print(total)
```

Output:

```text
10 9 8 7 6 5 4 3 2 1 Lift off!
5050
```

`range(10, 0, -1)` counts down and stops *before* 0, so the last number is 1. `end=" "` from [[python-1/input-and-output]] keeps the numbers on one line. The running total works just as it did with `while`: set it to 0 before the loop, add to it inside. The sum $1 + 2 + \cdots + 100 = 5050$ is the subject of a famous story about the young mathematician Carl Friedrich Gauss, who is said to have found it in his head by pairing $1 + 100$, $2 + 99$, and so on — fifty pairs of $101$.
:::
:::

::: quiz
How many times does the body of `for i in range(2, 12, 3):` run?
- [ ] 3
- [x] 4
- [ ] 10
- [ ] 12
::: solution
`i` takes the values 2, 5, 8 and 11. The next would be 14, which is past the stop value 12, so the loop runs 4 times.
:::
:::

## Off by one {#sec-off-by-one}

::: warning The off-by-one error
A loop that runs **one time too many or one time too few** is the most common bug in all of programming — common enough to have its own name, the **off-by-one error**. In Python it usually comes from forgetting that `range` stops *before* its stop value:

```python
for i in range(1, 10):
    print(i, end=" ")
print()
```

```text
1 2 3 4 5 6 7 8 9 
```

The programmer wanted 1 to 10, but 10 is missing. The fix is `range(1, 11)`. Whenever you write a range, check the **first** and **last** values the loop variable will take — those are where off-by-one errors hide.
:::

A picture helps. Think of the fence posts and the gaps between them: a fence 10 metres long with a post every metre has 10 gaps but 11 posts. Many off-by-one errors come from counting posts when you meant gaps, or the other way round. Programmers even call it the **fencepost error**.

## Looping over a string {#sec-for-string}

A `for` loop can go through things other than numbers. Given a string, it visits each character in turn.

::: definition Looping over a string {#def-for-string}
`for ch in text:` runs the block once for each character of the string `text`, from first to last, with `ch` set to that character.
:::

::: example Letters and vowels {#ex-vowels}
Print the letters of "banana" with spaces between them, and count the vowels in "programming is fun".

::: solution
```python
word = "banana"
for letter in word:
    print(letter, end=" ")
print()
vowels = 0
for letter in "programming is fun":
    if letter in "aeiou":
        vowels = vowels + 1
print("Vowels:", vowels)
```

Output:

```text
b a n a n a 
Vowels: 5
```

The first loop prints each character followed by a space. The second is a **counter** inside a `for` loop, with an `if` inside that: for each letter, `letter in "aeiou"` asks whether it is one of the five vowels. The vowels are o, a, i, i and u — five.
:::
:::

::: widget tracer
code: vowels = 0 | for letter in "code": |     if letter in "aeiou": |         vowels = vowels + 1 | print("Vowels:", vowels)
vars: letter; vowels
caption: Step through the vowel counter on the word "code". The `for` line shows which letter the loop has reached, and the `if` line shows whether it is a vowel. `vowels` only changes on the steps for "o" and "e". When there are no more letters, the loop ends and the print runs once.
:::

Sometimes you need each character's **position** as well. Then loop over the indices, with `range(len(word))`:

```python
word = "PYTHON"
for i in range(len(word)):
    print(i, word[i])
```

Output:

```text
0 P
1 Y
2 T
3 H
4 O
5 N
```

`len(word)` is 6, so `i` runs from 0 to 5 — exactly the valid indices, with no off-by-one error. When you do not need the position, `for letter in word:` is shorter and clearer.

::: example Spelling backwards {#ex-backwards}
Reverse the word "stressed".

::: solution
```python
word = "stressed"
backwards = ""
for letter in word:
    backwards = letter + backwards
print(backwards)
```

Output:

```text
desserts
```

`backwards` starts as the empty string. Each letter is put on the **front** of what we have so far: after s it is `"s"`, after t it is `"ts"`, after r it is `"rts"`, and so on, so the last letter ends up first. Writing `backwards + letter` instead would rebuild the word the right way round. This is a running total, but for strings: start empty, add on each time.
:::
:::

## Building a result step by step {#sec-accumulate}

Many `for` loops follow the same pattern: a variable holding the result so far is set up before the loop, and every iteration updates it. We have seen it with a running total (start at 0, add) and with a string (start at `""`, join). The starting value must be one that does not change the answer: 0 for adding, the empty string for joining, and **1 for multiplying**.

::: example Factorials {#ex-factorial}
The **factorial** of 5, written $5!$, is $1 \times 2 \times 3 \times 4 \times 5$. Work it out with a loop and print the result after each step.

::: solution
```python
product = 1
for n in range(1, 6):
    product = product * n
    print(n, product)
print("5! =", product)
```

Output:

```text
1 1
2 2
3 6
4 24
5 120
5! = 120
```

The printed lines are a ready-made trace table: each shows the loop variable and the result so far. If `product` started at 0 instead of 1, every multiplication would give 0 — a bug that is easy to spot in the table, because the first row would be wrong. Factorials grow very fast: $10!$ is 3628800, and $20!$ has 19 digits. They count the ways of putting things in order: 5 friends can stand in a line in $5! = 120$ different orders.
:::
:::

What happens if the body of a `for` loop changes the loop variable? Try it:

```python
for i in range(3):
    print(i)
    i = i + 10
print("after:", i)
```

Output:

```text
0
1
2
after: 12
```

The change has no effect on the next iteration: each time round, `for` simply takes the next number from the range and puts it in `i`, whatever the body did to it. (After the loop, `i` keeps the last value it was given — here the 2 plus 10.) So a `for` loop always runs exactly as many times as there are items. That is what makes it safe, and it is also why a `for` loop is the wrong tool when you need to stop early or skip ahead in a way that depends on what happens inside — that is a job for `while`, or for `break`, which works in `for` loops as well.

## for or while? {#sec-for-or-while}

Both loops repeat, and anything a `for` loop does could be done with a `while` loop. But choosing the right one makes programs shorter and safer.

::: algorithm Choosing a loop {#alg-choose-loop}
```text
if you know how many times to repeat before the loop starts
   (a number, or every character of a string, or every item of a list):
    use a for loop
otherwise (repeat until something happens: a right answer,
   valid input, a target reached):
    use a while loop
```
:::

So: printing a times table, adding the numbers 1 to 100, checking every letter of a word — `for`. A guessing game, asking until the input is valid, waiting until savings pass £200 — `while`. Asking exactly three questions is a `for` loop, even though it uses `input`:

```python
total = 0
for i in range(3):
    mark = int(input("Mark: "))
    total = total + mark
print("Average:", total / 3)
```

```text
Mark: 60
Mark: 75
Mark: 90
Average: 75.0
```

::: quiz
Which loop suits "keep rolling a dice until you get a six"?
- [ ] a `for` loop with `range(6)`
- [x] a `while` loop
- [ ] a `for` loop over the string `"123456"`
- [ ] no loop is needed
::: solution
We cannot know in advance how many rolls it will take — it could be one, or twenty — so a `while` loop is right: "while the roll is not a six, roll again". A `for` loop would roll a fixed number of times, which might be too few or too many.
:::
:::

## Loops inside loops {#sec-nested}

The body of a loop can contain another loop. For every single iteration of the **outer** loop, the **inner** loop runs all the way through.

::: example A multiplication grid {#ex-grid}
Print a 5 by 5 multiplication grid.

::: solution
```python
for row in range(1, 6):
    for col in range(1, 6):
        print(f"{row * col:4}", end="")
    print()
```

Output:

```text
   1   2   3   4   5
   2   4   6   8  10
   3   6   9  12  15
   4   8  12  16  20
   5  10  15  20  25
```

The outer loop chooses the row. For each row, the inner loop goes along the five columns, printing `row * col` in a space 4 characters wide (the format code `:4` from [[python-1/input-and-output]] lines up the columns) and staying on the same line with `end=""`. After the inner loop, `print()` — indented only once, so it belongs to the outer loop — ends the line. The inner body runs $5 \times 5 = 25$ times in all.
:::
:::

::: widget tracer
code: for row in range(1, 4): |     for col in range(1, 3): |         print(row, col, row * col)
vars: row; col
caption: Step through the nested loops and watch the two loop variables. `col` runs through 1 and 2 completely for each value of `row`, then starts again at 1 when `row` moves on. Before you finish, predict how many lines of output there will be ($3 \times 2$).
:::

A single loop with string repetition can make simple patterns too, such as a triangle:

```python
for row in range(1, 5):
    print("*" * row)
```

Output:

```text
*
**
***
****
```

That is the triangle from the exercises of [[python-1/hello-python]], now for any size by changing one number.

::: example FizzBuzz, the whole game {#ex-fizzbuzz}
Play FizzBuzz from 1 to 15: multiples of 3 are "Fizz", multiples of 5 "Buzz", multiples of both "FizzBuzz".

::: solution
```python
for n in range(1, 16):
    if n % 15 == 0:
        print("FizzBuzz")
    elif n % 3 == 0:
        print("Fizz")
    elif n % 5 == 0:
        print("Buzz")
    else:
        print(n)
```

Output:

```text
1
2
Fizz
4
Buzz
Fizz
7
8
Fizz
Buzz
11
Fizz
13
14
FizzBuzz
```

This is the decision from [[python-1/decisions-with-if]] inside a loop. A number is a multiple of both 3 and 5 exactly when it is a multiple of 15, so `n % 15 == 0` is a shorter way to write the first test. FizzBuzz is often used as a small test in programming job interviews, because it needs a loop, a decision and attention to the order of the conditions.
:::
:::

::: history
Counting loops are among the oldest features of programming languages. FORTRAN, released by IBM in 1957, had a `DO` loop that ran a group of statements for a counter going from one value to another, and BASIC, created at Dartmouth College in 1964, wrote it as `FOR I = 1 TO 10` … `NEXT I`; the keyword `for` had already been used for loops in ALGOL 58. In both, the counter *included* its last value. Python's `for` loop works differently: it takes the items one at a time from a sequence — numbers from a `range`, characters from a string, items from a list. This idea came from the teaching language ABC, on which Guido van Rossum worked before he created Python. Python's choice that `range(n)` starts at 0 and stops before `n` matches the way it counts positions in strings and lists, so `range(len(word))` gives exactly the valid indices.
:::

## Try it yourself

Write a "pattern maker". Ask the user for a size, then use loops to draw several shapes of that size:

1. a square of `#` characters;
2. a triangle of `*`, one more star on each row;
3. a triangle upside down, by counting down with a negative step;
4. a hollow square — `#` all round the edge and spaces inside. For this you need a nested loop and an `if` that decides, for each position, whether it is on the edge (first row, last row, first column or last column).

Test each with the sizes 1, 2 and 5. Sizes 1 and 2 are where off-by-one errors in the hollow square show up most clearly.

## Where this leads

The most important use of `for` is still to come: going through every item of a **list**, in [[python-1/lists]], to add up scores, find the highest mark or pick out the items that pass a test. Loops over strings grow into the text processing of [[python-2/string-processing]]. Nested loops are the heart of sorting algorithms such as [[algorithms-1/bubble-sort]], where counting how many times the inner loop runs tells us how long a sort takes.

::: summary
- `for i in range(n):` repeats the block `n` times with `i` = 0, 1, …, `n - 1` — Python's `repeat n`. It handles the counter itself and cannot forget to update it.
- `range(start, stop, step)` starts at `start`, goes up (or down) by `step` and **stops before** `stop`. `range(1, n + 1)` gives 1 to `n`; `range(a, b)` has `b - a` numbers.
- The **off-by-one error**: check the first and last values of every loop variable.
- `for ch in text:` visits each character of a string; `for i in range(len(text)):` visits each index.
- Use `for` when the number of repetitions is known before the loop starts, `while` when repeating until something happens.
- In **nested loops** the inner loop runs completely for every iteration of the outer one; the inner body runs (outer count) × (inner count) times.
:::

## Exercises

::: exercise What is in the range? {level=1}
List the numbers in `range(3, 8)`, `range(0, 20, 5)` and `range(5, 0, -1)`.

::: solution
`3, 4, 5, 6, 7` (stops before 8); `0, 5, 10, 15` (20 is not included); `5, 4, 3, 2, 1` (counts down, stops before 0).
:::
:::

::: exercise How many times? {level=1 check="4"}
How many times does the body of `for i in range(2, 12, 3):` run? (Enter the number.)

::: solution
4 times, with `i` equal to 2, 5, 8 and 11.
:::
:::

::: exercise Fix the off-by-one {level=1}
This program should print the numbers 1 to 10 but stops at 9. Fix it.

```python
for i in range(1, 10):
    print(i)
```

::: solution
`range` stops before its stop value, so it must be one more than the last number wanted: `for i in range(1, 11):`. By [[#thm-range-count]], `range(1, 11)` has $11 - 1 = 10$ numbers.
:::
:::

::: exercise Double letters {level=1}
What does this print?

```python
for letter in "abc":
    print(letter * 2)
```

::: solution
```text
aa
bb
cc
```

The loop visits a, b and c; each is repeated twice by `* 2` and printed on its own line.
:::
:::

::: exercise Sum of even numbers {level=2 check="2550"}
Use a `for` loop with a step to add up all the even numbers from 2 to 100 inclusive. (Enter the total.)

::: solution
```python
total = 0
for n in range(2, 101, 2):
    total = total + n
print(total)
```

Output:

```text
2550
```

The stop value must be 101 (or 102), not 100, or 100 would be left out. Another way is to loop over all of `range(1, 101)` with `if n % 2 == 0:` inside; the step is shorter and does half as many iterations.
:::
:::

::: exercise Counting a letter {level=2}
Write a program that asks for a sentence and counts how many times the letter "e" appears, counting capital E too. Show a run with the sentence "Every evening the bees sleep".

::: solution
```python
sentence = input("Sentence: ")
count = 0
for ch in sentence.lower():
    if ch == "e":
        count = count + 1
print(f"The letter e appears {count} times.")
```

```text
Sentence: Every evening the bees sleep
The letter e appears 9 times.
```

`sentence.lower()` turns the capital E into a small one before the loop, so one comparison catches both. (Python's `sentence.lower().count("e")` gives the same answer in one line; writing the loop yourself shows how such methods work.)
:::
:::

::: exercise A pyramid {level=3}
Write a program that prints this pyramid of 4 rows. Then make the number of rows a variable.

```text
   *
  ***
 *****
*******
```

::: solution
Row `r` (from 1 to 4) has `2 * r - 1` stars and is pushed right by `4 - r` spaces:

```python
rows = 4
for r in range(1, rows + 1):
    print(" " * (rows - r) + "*" * (2 * r - 1))
```

Output:

```text
   *
  ***
 *****
*******
```

Working out the pattern in a table first helps: row 1 has 3 spaces and 1 star, row 2 has 2 and 3, row 3 has 1 and 5, row 4 has 0 and 7. The spaces go down by one and the stars go up by two each time.
:::
:::

::: exercise Counting inner steps {level=3 check="6"}
How many lines does this program print? Write out the lines to check. (Enter the number of lines.)

```python
for i in range(4):
    for j in range(i):
        print(i, j)
```

::: solution
6. The inner loop runs `i` times: 0 times when `i` is 0, then 1, 2 and 3 times, so $0 + 1 + 2 + 3 = 6$ lines:

```text
1 0
2 0
2 1
3 0
3 1
3 2
```

When `i` is 0, `range(0)` is empty and the inner loop does nothing. Unlike the grid, where every inner loop had the same length, here the inner loop grows — the same shape as the triangle of stars, and the same counting that appears in [[algorithms-1/bubble-sort]].
:::
:::
