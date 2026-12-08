A guessing game asks "Guess my number". You guess 5: "Too low!" You guess 9: "Too high!" You guess 7: "Yes!". How many times should the program ask? It cannot know in advance — it depends on how lucky or clever you are. What it *does* know is the rule: **keep asking while the guess is wrong**.

In Scratch, the `repeat until < >` block kept running the blocks inside it until a condition became true, and `forever` kept going for ever. Python's version is the `while` loop. It repeats a block of code as long as a condition stays true, and it is the right tool whenever a program must repeat *until something happens*: until the guess is right, until the answer typed in makes sense, until the savings reach a target, until the player has no lives left. In this chapter we write while loops for counting, for adding up, for checking input and for games, and we learn to spot the two classic loop bugs: the loop that never starts and the loop that never stops.

## Repeating while a condition is true {#sec-while}

::: definition The while loop {#def-while}
The **while loop**

```text
while condition:
    block
```

works out the condition. If it is `True`, Python runs the indented block (the **body** of the loop) and then goes back to the `while` line to test the condition again. This repeats until the condition is `False`, and then Python carries on with the first line after the loop. Each run of the body is called an **iteration**. If the condition is `False` the very first time, the body does not run at all.
:::

::: example Five laps {#ex-laps}
What does this program print?

```python
count = 1
while count <= 5:
    print("Lap", count)
    count = count + 1
print("Race over!")
```

::: solution
Output:

```text
Lap 1
Lap 2
Lap 3
Lap 4
Lap 5
Race over!
```

`count` starts at 1. Each time round, the body prints the lap and adds 1 to `count`. After lap 5, `count` becomes 6, the test `6 <= 5` is `False`, and the loop ends. The condition is tested six times in all: five times `True` and finally once `False`.
:::
:::

This loop has the three parts that almost every counting loop needs, and it is worth learning to look for them:

1. **set up** the variable before the loop (`count = 1`);
2. **test** it in the condition (`count <= 5`);
3. **change** it inside the body (`count = count + 1`), so that the condition will eventually become false.

::: warning `while` is the opposite of Scratch's `repeat until`
Scratch's `repeat until <score = 10>` stops when the condition becomes **true**. Python's `while` keeps going while the condition is **true** and stops when it becomes false. So `repeat until <score = 10>` becomes `while score != 10:` in Python — the condition is turned round. When you translate a Scratch script, read the Python aloud as "while … keep going", and check that it means what you want. Scratch's `forever` becomes `while True:`, a loop whose condition can never be false.
:::

## Counters and running totals {#sec-totals}

Two patterns turn up in loops again and again. A **counter** is a variable that goes up by one each time something happens. A **running total** is a variable that has a new amount added to it each time round. Both start before the loop — a counter at 0 (or 1), a total at 0.

::: example Adding up 1 to 10 {#ex-total}
Add up the numbers from 1 to 10.

::: solution
```python
total = 0
n = 1
while n <= 10:
    total = total + n
    n = n + 1
print("Total:", total)
```

Output:

```text
Total: 55
```

`n` is the counter and `total` the running total. A trace table of the first few iterations shows the pattern:

| `n` (at start of iteration) | `total` after the iteration |
|---|---|
| 1 | 1 |
| 2 | 3 |
| 3 | 6 |
| 4 | 10 |
| … | … |
| 10 | 55 |

After the iteration with `n` equal to 10, `n` becomes 11 and the loop stops. The total is $1 + 2 + \cdots + 10 = 55$.
:::
:::

::: widget tracer
code: total = 0 | n = 1 | while n <= 4: |     total = total + n |     n = n + 1 | print("Total:", total)
vars: n; total
caption: The same loop, adding 1 to 4. Step through and watch the highlighted line go round: test, body, test, body … The `while` line shows whether its condition is True or False each time. Count how many times the condition is tested (one more than the number of iterations), and find the step where `n` reaches 5 and the loop ends.
:::

::: theorem The loop condition is false when the loop ends {#thm-exit}
When a `while` loop finishes (without `break`), its condition has just been tested and found `False`. So straight after `while count <= 5:` finishes, we know that `count <= 5` is false — that is, `count` is more than 5.
:::

::: proof
The only way out of the loop (apart from `break`, which comes later) is through the test on the `while` line, and Python leaves the loop only when that test gives `False`. Nothing runs between the test and the line after the loop, so the condition is still false there.
:::

This may sound too plain to be useful, but it is a powerful checking tool. If you want a loop to stop when the savings reach £200, the condition must be something that is *false* once they have: `while money < 200:`. After the loop you know for certain that `money >= 200`.

::: example Doubling your money {#ex-savings}
£100 is put in a savings account that adds 10% each year. How many years does it take to reach £200?

::: solution
```python
money = 100
years = 0
while money < 200:
    money = money * 1.1
    years = years + 1
print(f"After {years} years you have £{money:.2f}")
```

Output:

```text
After 8 years you have £214.36
```

We cannot easily know the number of years in advance, so a `while` loop is the natural choice: "keep adding a year while there is less than £200". Each year the money is multiplied by 1.1 (that adds 10%) and the counter `years` goes up. After 7 years there is about £194.87, still less than £200, so the loop runs once more. When it stops, `money < 200` is false, as [[#thm-exit]] says.
:::
:::

::: quiz
How many times does the body of this loop run?

```python
i = 0
while i < 7:
    i = i + 2
```
- [ ] 3
- [x] 4
- [ ] 7
- [ ] it never stops
::: solution
At the start of each iteration `i` is 0, 2, 4 and 6 — all less than 7 — so the body runs 4 times. After the fourth, `i` is 8, `8 < 7` is false, and the loop stops.
:::
:::

## Checking input until it is valid {#sec-validate}

In [[python-1/input-and-output]] we worried about users typing silly things. A while loop lets a program refuse to accept a bad answer.

::: algorithm Ask until valid {#alg-validate}
```text
ask for the value
while the value is not acceptable:
    explain what is wrong
    ask for the value again
use the value (it is now known to be acceptable)
```
:::

::: example A sensible age {#ex-age}
Ask for an age between 1 and 120 and keep asking until one is given.

::: solution
```python
age = int(input("Age (1 to 120): "))
while age < 1 or age > 120:
    print("That doesn't look right. Try again.")
    age = int(input("Age (1 to 120): "))
print("Thank you. Your age is", age)
```

A run where the user types 0, then 150, then 13:

```text
Age (1 to 120): 0
That doesn't look right. Try again.
Age (1 to 120): 150
That doesn't look right. Try again.
Age (1 to 120): 13
Thank you. Your age is 13
```

The condition describes a **bad** answer: too small *or* too big. As long as the answer is bad, the loop asks again. The question appears twice in the program — once before the loop and once inside it — because we need an answer to test before the first test. If the first answer is fine, the body never runs at all. (Typing a word instead of a number still crashes the program with a `ValueError`; [[python-2/testing-your-code]] shows how to deal with that too.)
:::
:::

The same pattern makes a password check or the guessing game from the start of the chapter.

::: example Guess my number {#ex-guess}
Write the guessing game for a secret number of 7, giving "too low" and "too high" hints and counting the guesses.

::: solution
```python
secret = 7
guess = int(input("Guess my number (1-10): "))
tries = 1
while guess != secret:
    if guess < secret:
        print("Too low!")
    else:
        print("Too high!")
    guess = int(input("Guess again: "))
    tries = tries + 1
print(f"Yes, it was {secret}! You took {tries} tries.")
```

```text
Guess my number (1-10): 5
Too low!
Guess again: 9
Too high!
Guess again: 7
Yes, it was 7! You took 3 tries.
```

The loop's body contains an `if … else`, which is perfectly normal — loops and decisions can be put inside each other in any combination, as long as the indentation shows what is inside what. A game with the same secret number every time gets dull; in [[python-2/modules-and-random]] the computer picks a random one.
:::
:::

## Stopping with a special value {#sec-sentinel}

Sometimes a program must read a list of numbers without knowing how many there will be. A common trick is to agree on a special value — such as 0, or the word `stop` — that means "no more". Such a value is called a **sentinel**, after a guard who watches for a signal.

::: example Adding up until zero {#ex-sentinel}
Add up numbers typed by the user until they type 0, then say how many numbers were entered and their total.

::: solution
```python
total = 0
count = 0
number = int(input("Number (0 to stop): "))
while number != 0:
    total = total + number
    count = count + 1
    number = int(input("Number (0 to stop): "))
print(f"You entered {count} numbers. Their total is {total}.")
```

```text
Number (0 to stop): 4
Number (0 to stop): 10
Number (0 to stop): -3
Number (0 to stop): 0
You entered 3 numbers. Their total is 11.
```

The sentinel 0 is not counted or added: the loop test catches it before the body runs. Here a counter and a running total work side by side. From these two you could also work out the mean, `total / count` — as long as `count` is not 0!
:::
:::

Python also has a statement that leaves a loop at once, from anywhere in its body.

::: definition break {#def-break}
`break` inside a loop ends the loop immediately; Python carries on with the first line after the loop. It is usually inside an `if`, and often used with `while True:`, a loop whose condition is always true and which therefore only ends with `break`.
:::

```python
while True:
    word = input("Type a word (or stop): ")
    if word == "stop":
        break
    print(word.upper())
print("Bye!")
```

```text
Type a word (or stop): hi
HI
Type a word (or stop): loop
LOOP
Type a word (or stop): stop
Bye!
```

This version asks the question in only one place, which some programmers prefer. Use `break` sparingly: a loop whose condition says when it stops is usually easier to read than one where you must hunt through the body for the exit.

## Loops that never stop {#sec-infinite}

If the condition of a while loop never becomes false, the loop runs for ever. This is called an **infinite loop**. The program seems to freeze, or prints the same thing over and over. Do not panic: stop it with the stop button of your editor, or by pressing **Ctrl+C** in the shell or terminal.

::: warning Forgetting to change the variable
The most common infinite loop forgets step 3, changing the variable:

```python
count = 1
while count <= 5:
    print("Lap", count)
print("Race over!")
```

`count` stays at 1 for ever, so `count <= 5` is always true and the program prints `Lap 1` endlessly. Whenever you write a `while` loop, point to the line in the body that moves the condition towards becoming false. If you cannot find one, the loop will not stop.
:::

A subtler infinite loop has a variable that changes but jumps *over* the value that would stop it:

::: widget tracer
code: count = 10 | while count != 0: |     print(count) |     count = count - 3 | print("Done")
vars: count
maxsteps: 40
caption: This loop is meant to count down to 0 in threes. Step through: `count` goes 10, 7, 4, 1, −2, … and is never exactly 0, so `count != 0` stays true for ever; the figure stops it after 40 steps. Changing the condition to `count > 0` fixes it, because a test with `>` cannot be stepped over.
:::

::: example Taking a number apart {#ex-digits}
Use a while loop with `//` and `%` to count the digits of 4728 and add them up.

::: solution
```python
n = 4728
digits = 0
total = 0
while n > 0:
    total = total + n % 10
    n = n // 10
    digits = digits + 1
print(digits, "digits, digit sum", total)
```

Output:

```text
4 digits, digit sum 21
```

| `n` at start | `n % 10` | `total` | `n` after `// 10` | `digits` |
|---|---|---|---|---|
| 4728 | 8 | 8 | 472 | 1 |
| 472 | 2 | 10 | 47 | 2 |
| 47 | 7 | 17 | 4 | 3 |
| 4 | 4 | 21 | 0 | 4 |

Each iteration takes off the last digit, as in [[python-1/numbers-and-arithmetic]]. The loop must stop: `n` gets smaller every time and cannot go below 0, so it eventually reaches 0 and `n > 0` becomes false. Asking "what gets smaller each time, and why can it not go on for ever?" is how programmers convince themselves that a loop ends.
:::
:::

::: quiz
Which of these loops stops?
- [ ] `x = 1` then `while x > 0:` with body `x = x + 1`
- [x] `x = 20` then `while x > 0:` with body `x = x - 7`
- [ ] `x = 5` then `while x != 0:` with body `x = x - 2`
- [ ] `x = 3` then `while x < 10:` with body `print(x)`
::: solution
In the second loop `x` goes 20, 13, 6, −1 and then `-1 > 0` is false, so it stops after three iterations. The first moves `x` *away* from stopping (it grows for ever); the third goes 5, 3, 1, −1, … and jumps over 0; the fourth never changes `x` at all.
:::
:::

## How fast things grow {#sec-growth}

While loops are good for answering "how long until …?" questions, where the answer is the number of times round the loop. A very old story makes a good example.

::: example Rice on a chessboard {#ex-chessboard}
A story tells of a king who offered a reward to the inventor of chess. The inventor asked for one grain of rice on the first square of the board, two on the second, four on the third, and so on, doubling each time. On which square does the *total* number of grains first pass a million?

::: solution
```python
grains = 1
square = 1
total = 1
while total < 1000000:
    square = square + 1
    grains = grains * 2
    total = total + grains
print("Square", square, "takes the total past a million:", total)
```

Output:

```text
Square 20 takes the total past a million: 1048575
```

Before the loop, square 1 holds 1 grain. Each iteration moves to the next square, doubles the grains on it and adds them to the total. The loop keeps going while the total is below a million, so when it stops we know the total has just passed it, on square 20. The board has 64 squares; change the condition to `while square < 64:` and Python prints a total of 18446744073709551615 grains — far more rice than has ever been grown. Repeated doubling grows astonishingly fast, which is why programmers care so much about it ([[algorithms-1/comparing-algorithms]]).
:::
:::

::: history
Repetition is at the heart of computing. In 1843 Ada Lovelace published notes on Charles Babbage's planned Analytical Engine, including a table of steps for computing the Bernoulli numbers; she explained how a group of operations could be repeated as a **cycle** instead of being written out again, and even how cycles could sit inside other cycles. A hundred years later, the first electronic computers did the same thing with a **jump** instruction that sent the machine back to an earlier step if a test was passed. Early languages such as FORTRAN and BASIC wrote loops with jumps (`GO TO 20`), and programs full of jumps became hard to follow. During the 1960s and 1970s programmers such as Edsger Dijkstra argued that a few clear structures — including the `while` loop, with its condition written at the top — should replace them, and almost every language since, Python included, has a `while` loop.
:::

## Try it yourself

Write a "times-table tester". The program chooses a times table (say the 7s), and asks questions starting at `1 × 7` and going up. After each answer it says "Correct!" or gives the right answer. It keeps going while the player keeps getting them right, and stops at the first wrong answer (or after `12 × 7`). At the end it prints how many the player got right in a row.

You will need a counter for the question number, a counter for the score, a condition that combines two tests with `and` (still answering correctly *and* not past 12), and an `if … else` inside the loop. Plan it with a trace table for a short game before you type it. Then test it: get every answer right, get the first one wrong, and get the fifth one wrong.

## Where this leads

When you know in advance how many times to repeat — ten laps, every letter of a word, every item in a list — a `for` loop is shorter and safer than a `while` loop; that is the next chapter, [[python-1/for-loops-and-range]]. The ideas from this chapter come back in algorithms: [[algorithms-1/binary-search]] is a while loop that halves the search area until the target is found, and [[algorithms-1/bubble-sort]] keeps passing through a list while it is still out of order.

::: summary
- `while condition:` repeats the indented body **as long as** the condition is true, testing it before every iteration. If it is false at the start, the body never runs.
- A counting loop needs three parts: **set up** the variable, **test** it, **change** it in the body.
- Counters go up by one; running totals add an amount. Both are set up before the loop.
- `while` keeps going while the condition is true — the opposite of Scratch's `repeat until`. `while True:` is like `forever`.
- Use a while loop to **ask until valid**, and to read values until a **sentinel** such as 0. `break` leaves a loop at once.
- When a loop ends, its condition is false. An **infinite loop** happens when the condition never becomes false — usually a forgotten update, or a `!=` test that is stepped over. Stop it with Ctrl+C.
:::

## Exercises

::: exercise Predict the output {level=1}
What does this print?

```python
n = 1
while n < 20:
    print(n)
    n = n * 3
```

::: solution
```text
1
3
9
```

After printing 9, `n` becomes 27, and `27 < 20` is false, so the loop stops. 27 itself is never printed, because the test comes before the print.
:::
:::

::: exercise Count the iterations {level=1 check="4"}
How many times does the body of this loop run? (Enter the number.)

```python
i = 0
while i < 7:
    i = i + 2
```

::: solution
4. `i` is 0, 2, 4 and 6 at the start of the iterations; after the fourth, `i` is 8 and the test fails.
:::
:::

::: exercise The loop that will not stop {level=1}
This program never finishes. Why, and how do you fix it?

```python
stars = 1
while stars <= 3:
    print("*" * stars)
print("Done")
```

::: solution
`stars` is never changed inside the loop, so `stars <= 3` is always true and the program prints `*` for ever. Add `stars = stars + 1` inside the body (indented). It then prints `*`, `**`, `***` and `Done`.
:::
:::

::: exercise Halving {level=2 check="6"}
Trace this program and say how many times `x` is halved. (Enter the final value of `steps`.)

```python
x = 100
steps = 0
while x > 1:
    x = x // 2
    steps = steps + 1
print(x, steps)
```

::: solution
| `x` | `steps` |
|---|---|
| 100 | 0 |
| 50 | 1 |
| 25 | 2 |
| 12 | 3 |
| 6 | 4 |
| 3 | 5 |
| 1 | 6 |

It prints `1 6`. Halving 100 six times brings it down to 1. This "how many halvings?" count is exactly what makes binary search fast ([[algorithms-1/binary-search]]).
:::
:::

::: exercise Countdown {level=2}
Write a program that asks for a starting number and counts down from it to 1, then prints `Lift off!`. What happens if the user types 0?

::: solution
```python
n = int(input("Count down from: "))
while n > 0:
    print(n)
    n = n - 1
print("Lift off!")
```

```text
Count down from: 3
3
2
1
Lift off!
```

If the user types 0, the condition `0 > 0` is false the first time, so the loop body never runs and the program prints only `Lift off!`. If the test were `n != 0` and the user typed −1, it would never stop — another reason to prefer `>`.
:::
:::

::: exercise Password attempts {level=2}
Write a program that keeps asking for a password until the user types `open sesame`, then prints how many attempts they took.

::: solution
```python
attempts = 1
password = input("Password: ")
while password != "open sesame":
    print("Wrong password.")
    attempts = attempts + 1
    password = input("Password: ")
print(f"Welcome! That took {attempts} attempts.")
```

```text
Password: open says me
Wrong password.
Password: Open Sesame
Wrong password.
Password: open sesame
Welcome! That took 3 attempts.
```

`attempts` starts at 1 because one attempt has been made before the loop. "Open Sesame" is rejected because the comparison is case-sensitive. Real systems also limit the number of attempts; you could add `and attempts < 3` to the condition and then check, after the loop, which reason made it stop.
:::
:::

::: exercise Counting in threes {level=3}
This program is meant to print 10, 7, 4, 1 and then stop. Explain what really happens, using a short trace, and fix it.

```python
count = 10
while count != 0:
    print(count)
    count = count - 3
```

::: solution
`count` takes the values 10, 7, 4, 1, −2, −5, … It is never exactly 0, so `count != 0` stays true and the loop never ends; the program prints negative numbers until it is stopped with Ctrl+C. Fix: `while count > 0:`. After printing 1, `count` becomes −2, `-2 > 0` is false, and the loop ends. A condition with `>` or `<` cannot be jumped over in the way `!=` can.
:::
:::

::: exercise Reverse the digits {level=3 check="8274"}
Write a program that uses a while loop, `//` and `%` to reverse the digits of `n = 4728`, building the answer as a number (not a string). (Enter the reversed number.)

::: solution
Take the last digit of `n` each time and put it on the end of `rev`, which shifts the digits already in `rev` one place left:

```python
n = 4728
rev = 0
while n > 0:
    rev = rev * 10 + n % 10
    n = n // 10
print(rev)
```

Output:

```text
8274
```

| `n` | `rev` |
|---|---|
| 4728 | 0 |
| 472 | 8 |
| 47 | 82 |
| 4 | 827 |
| 0 | 8274 |

Multiplying `rev` by 10 makes room for a new last digit, and adding `n % 10` puts it there. A number such as 1200 reverses to 21, because a number cannot start with zeros.
:::
:::
