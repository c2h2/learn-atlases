Here is a recipe for pancakes, as a grandparent might say it: "Mix some flour with an egg and enough milk to make a batter. Heat a pan, pour some in, and flip it when it looks ready." A person who has cooked before can follow this. But how much is *some* flour? What does *ready* look like? Someone who has never seen a pancake would be stuck, and a computer, which has no experience at all, could not even start.

Now a different job. A teacher has the scores of a class in a list — `56, 71, 48, 93, 67, 88` — and wants the highest. You can see at a glance that it is 93. But a computer cannot "see at a glance", and the list might have 3,000 scores instead of six. To get a computer to do the job we must say *exactly* what to do, step by step, in a way that works for any list, short or long. A set of steps like that is called an **algorithm**, and this course is about some of the most useful algorithms ever found: ways of searching for an item and ways of putting items in order.

In this first chapter we pin down what counts as an algorithm and what does not, meet the three building blocks every algorithm is made from, and learn two ways of thinking — decomposition and abstraction — that help us invent algorithms of our own. You met these ideas with cards and guessing games in Clever Algorithms; now we make them precise, and from now on every algorithm also becomes a Python program.

## What is an algorithm? {#sec-what}

::: definition Algorithm {#def-algorithm}
An **algorithm** is a finite sequence of precise steps that solves a problem. It takes some **input** (the data it starts with), follows its steps, and produces an **output** (the answer). Every step must be clear enough that anyone — or any machine — following it does exactly the same thing, and the algorithm must **stop** after a finite number of steps, whatever the input.
:::

An algorithm is not the same as a program. The algorithm is the *idea* — the method — and a program is that idea written in one particular programming language. The method "look at each score in turn and remember the biggest so far" is an algorithm; the Python code below is one program that carries it out. You could write the same algorithm in Scratch, in JavaScript or in English, and it would still be the same algorithm.

When we check whether a set of instructions really is an algorithm, we ask five questions.

| question | what it means | pancake recipe |
|---|---|---|
| **Input** — what does it start with? | the data the steps work on | flour, egg, milk |
| **Output** — what does it produce? | the result, which must be described | pancakes |
| **Precise** — is every step clear? | no step can be understood in two ways | no: "some flour", "looks ready" |
| **Finite** — does it always stop? | it cannot run for ever on any input | probably, if the cook is sensible |
| **Correct** — does it give the right answer? | for *every* valid input, not just the example | hard to say: "right" is not defined |

The recipe fails the precision test, so it is not an algorithm, although it is perfectly good for a person. That is the difference between instructions for people and instructions for machines: people fill gaps with common sense, machines cannot.

Here is the algorithm for the teacher's problem, written as numbered steps.

::: algorithm Finding the largest item {#alg-largest}
**Input:** a list of numbers with at least one item. **Output:** the largest number in the list.

1. Set `largest` to the first item of the list.
2. For each item in the list, in turn:
   1. If the item is greater than `largest`, set `largest` to the item.
3. Output `largest`.
:::

Every step is precise; the algorithm stops, because the list has a fixed number of items and step 2 visits each item once; and it is correct, because after step 2 has looked at some of the items, `largest` always holds the biggest of those items — so after it has looked at all of them, `largest` holds the biggest of the whole list.

::: example The largest score in Python {#ex-largest}
Turn [[#alg-largest]] into a Python program and run it on the scores `56, 71, 48, 93, 67, 88`.
::: solution
Each step of the algorithm becomes one or two lines of Python.

```python
scores = [56, 71, 48, 93, 67, 88]
largest = scores[0]
for score in scores:
    if score > largest:
        largest = score
print("Highest score:", largest)
```

Output:

```text
Highest score: 93
```

Step 1 is the line `largest = scores[0]`, step 2 is the `for` loop with the `if` inside it, and step 3 is the `print`. The input is the list `scores`, and the output is the line printed. If you change the list to 3,000 scores, the program does not change at all — that is the point of an algorithm.
:::
:::

Watch the algorithm at work. The tracer runs the program one line at a time; the variables and a trace table update as it goes.

::: widget tracer
code: scores = [56, 71, 48, 93, 67, 88] | largest = scores[0] | for score in scores: |     if score > largest: |         largest = score | print("Highest score:", largest)
vars: score; largest
caption: Step through and watch `largest`. It starts at 56, changes to 71, then to 93, and then stays at 93, because 67 and 88 are not greater than 93. Count how many times the `if` line runs: once for every score, so six times. Notice that the first comparison is 56 with itself — harmless, but one comparison more than we need.
:::

::: example Algorithm or not? {#ex-algorithm-or-not}
Which of these sets of instructions are algorithms? For each one that is not, say which test it fails.

1. "Start with `x = 0`. Keep adding 2 to `x` until `x` equals 7. Then output `x`."
2. "To find the area of a rectangle, multiply its length by its width and output the result."
3. "Pick a good number between 1 and 100."
4. "Count the vowels in a word: set `count` to 0; for each letter of the word, if the letter is a, e, i, o or u, add 1 to `count`; output `count`."
::: solution
1. **Not an algorithm**: it never stops. `x` goes 0, 2, 4, 6, 8, 10, … and steps over 7, so "until `x` equals 7" is never true. It fails the *finite* test.
2. **An algorithm.** Input: length and width. Output: the area. One precise step, and it stops.
3. **Not an algorithm**: "good" is not precise. Two people would pick different numbers, and neither could say which is right. It fails the *precise* test (and there is no clear output to check).
4. **An algorithm.** Input: a word. Output: a count. Each step is exact, and it stops after the last letter. (It counts only lower-case vowels; that is a choice the algorithm states, not a lack of precision.)
:::
:::

## The three building blocks {#sec-blocks}

However complicated an algorithm is, it is built from just three kinds of step. You have used all three in Python already.

::: definition Sequence, selection and iteration {#def-constructs}
- **Sequence**: steps are carried out one after another, in the order they are written.
- **Selection**: a condition is tested, and *which* steps run next depends on whether it is true or false. In Python: `if`, `elif` and `else`.
- **Iteration**: a group of steps is repeated, either a fixed number of times or while a condition stays true. In Python: `for` and `while` loops. One run through the repeated steps is called an **iteration**.
:::

In 1966 two Italian computer scientists, Corrado Böhm and Giuseppe Jacopini, proved that these three are *enough*: any algorithm that a computer can carry out can be written using only sequence, selection and iteration. Programming languages have many more features, but they are there for convenience; underneath, everything is made of these three.

::: example Spotting the building blocks {#ex-blocks}
A cinema charges £4 for under-16s, £5 for people aged 65 or over and £9 for everyone else. This program works out the cost for a group. Label each part as sequence, selection or iteration, and give the output.

```python
ages = [8, 15, 42, 67, 12]
total = 0
for age in ages:
    if age < 16:
        price = 4
    elif age >= 65:
        price = 5
    else:
        price = 9
    total = total + price
print("Total cost: £" + str(total))
```
::: solution
- The whole program is a **sequence**: set up the list, set `total` to 0, run the loop, print. Inside the loop, choosing the price and then adding it to the total is also a sequence — the order matters, because we must know the price before we add it.
- `for age in ages:` is **iteration**: its body runs once for each of the five ages.
- The `if` / `elif` / `else` is **selection**: exactly one of the three prices is chosen for each person.

The prices are 4 (age 8), 4 (15), 9 (42), 5 (67) and 4 (12), which add up to 26.

Output:

```text
Total cost: £26
```

The building blocks **nest**: here a selection sits inside an iteration, which sits inside a sequence. Most interesting algorithms are made by nesting the three blocks in this way.
:::
:::

::: quiz
In [[#alg-largest]], which building block is step 2.1 ("If the item is greater than `largest`, set `largest` to the item")?
- [ ] Sequence
- [x] Selection
- [ ] Iteration
- [ ] None of them: it is an output step
::: solution
Step 2.1 tests a condition and does something only when it is true, so it is **selection**. It sits *inside* step 2, which is iteration (it repeats for each item), and steps 1, 2 and 3 together form a sequence.
:::
:::

::: warning Working on one example is not the same as correct
A very common way to write the "largest" algorithm is to start with `largest = 0` instead of `largest = scores[0]`. With test scores this seems fine. But try it on temperatures in winter:

```python
temps = [-3, -7, -1, -5]
largest = 0
for t in temps:
    if t > largest:
        largest = t
print("Warmest:", largest)
```

Output:

```text
Warmest: 0
```

The warmest temperature was −1, but the program says 0 — a value that is not even in the list. No temperature is greater than 0, so `largest` never changes. The program ran without any error message; it was simply wrong. An algorithm is correct only if it works for *every* valid input, so test it on awkward cases on purpose: negative numbers, a list with one item, all the items equal, the largest item first or last.
:::

## Designing algorithms: decomposition {#sec-decomposition}

Finding the largest item is a small problem. Real problems are bigger: "write a program that runs the school sports day results", "make a quiz game". Nobody can write such a thing in one go. The first tool for designing algorithms is to break the problem into pieces.

::: definition Decomposition {#def-decomposition}
**Decomposition** means breaking a problem into smaller sub-problems, each of which is easier to understand and solve on its own. If a sub-problem is still too big, it is broken down again, until every piece is small enough to write as a short algorithm.
:::

The pieces can then be solved one at a time, tested one at a time, and even shared out between different people. The result is often drawn as a tree, with the whole problem at the top and the smallest pieces at the bottom.

::: example Decomposing a class report {#ex-decompose}
A teacher wants a program that reads the test scores of a class and prints a report: the mean score, the highest score, and how many students passed (50 or more). Decompose the problem.
::: solution
The whole problem, *produce the class report*, splits into three parts:

1. **Get the scores** — read them from the user or a file, and store them in a list.
2. **Work out the results**, which itself splits into three sub-problems:
   - the mean: add up the scores and divide by how many there are;
   - the highest score: [[#alg-largest]];
   - the number of passes: count the scores that are 50 or more.
3. **Print the report** — set out the three results neatly.

Each of the five smallest pieces is a short algorithm that you can already write. "Count the scores that are 50 or more" is a loop with a counter:

```python
scores = [56, 71, 48, 93, 67, 88, 50, 39]
passes = 0
for score in scores:
    if score >= 50:
        passes = passes + 1
print(passes, "passed")
```

Output:

```text
6 passed
```

Notice that the score of exactly 50 counts as a pass — the problem said "50 or more", which is `>=`, not `>`.
:::
:::

::: widget graph
nodes: Class report@2,2; Get scores@0,1; Work out results@2,1; Print report@4,1; Mean@1,0; Highest@2,0; Passes@3,0
edges: Class report>Get scores; Class report>Work out results; Class report>Print report; Work out results>Mean; Work out results>Highest; Work out results>Passes
caption: The decomposition of [[#ex-decompose]] as a tree. Each arrow points from a problem to one of its sub-problems. The bottom row holds pieces small enough to write directly. Drag the boxes around if you like; the shape of the tree — one big job, three parts, three smaller jobs — is what matters.
:::

## Designing algorithms: abstraction {#sec-abstraction}

The second tool is to throw away detail that does not matter.

::: definition Abstraction {#def-abstraction}
**Abstraction** means removing the details of a problem that do not affect the solution, and keeping only what is needed. The simplified version is called a **model** of the problem.
:::

A map of an underground railway is a famous abstraction. It shows the stations, which lines join them and where to change trains; it leaves out the real distances, the bends of the tunnels and the streets above, because a passenger planning a journey does not need them. A different traveller — someone walking between stations — would need a different abstraction.

Abstraction is also what makes an algorithm reusable. [[#alg-largest]] does not care whether the numbers are test scores, temperatures, heights or prices: it only needs to be able to compare two items and say which is bigger. Every algorithm in this course is like that. A sorting algorithm that can put numbers in order can put names in alphabetical order too, because names can also be compared.

::: example Abstracting a guessing game {#ex-abstract}
In Clever Algorithms you played *guess my number*: one player thinks of a number from 1 to 100, the other guesses, and the first says "higher", "lower" or "correct". Describe the game as an abstract problem, and say what details have been thrown away.
::: solution
The abstract problem is: *there is an unknown whole number between 1 and 100; we may ask "is it bigger than, smaller than or equal to $g$?" for any $g$; find the number with as few questions as possible.*

Thrown away: who the players are, whether they speak or write, how long they take to answer, even that it is a game at all. Kept: the range of possible numbers, the three possible answers to a question, and the goal of asking few questions.

The pay-off is that the same model fits other problems: finding a word in a dictionary by opening it at a page and deciding whether to go forwards or backwards, or finding the first broken version of a program among 100 saved versions. One algorithm — guess the middle, throw away half — solves them all. It is called **binary search**, and it is the subject of [[algorithms-1/binary-search]].
:::
:::

::: quiz
A satnav plans a car journey. Which detail would a good abstraction of the road network **leave out**?
- [ ] Which roads join which junctions
- [ ] How long each road is
- [x] The colour of the houses along each road
- [ ] Which roads are one-way
::: solution
To find a short route, the satnav needs the junctions, the roads between them, their lengths (or travel times) and their directions. The colour of the houses makes no difference to the route, so the model leaves it out. Abstraction is always relative to a purpose: a tourist guide to pretty streets might keep the colours.
:::
:::

## Does it stop? {#sec-stop}

The last test in our list, *finite*, deserves a closer look, because loops make it easy to fail. A `for` loop over a list always stops: there are only so many items. A `while` loop stops only if its condition eventually becomes false — and that is something we have to check.

::: example A loop that halves {#ex-halving}
How many times does the body of this loop run? Explain why it must stop for any positive starting value of `n`.

```python
n = 100
steps = 0
while n > 0:
    n = n // 2
    steps = steps + 1
print(steps)
```
::: solution
`n // 2` halves `n` and rounds down. Starting from 100, `n` takes the values 50, 25, 12, 6, 3, 1, 0 — seven halvings — and then `n > 0` is false.

Output:

```text
7
```

It must stop because `n` is a whole number that gets *strictly smaller* every time round (half of a positive whole number, rounded down, is always less than the number), and it can never go below 0. A whole number cannot keep getting smaller for ever without passing 0, so the condition `n > 0` must become false. This "something gets smaller every time and cannot go below a limit" argument is the standard way to show that a loop stops. Halving is also the secret of binary search: even a number as big as a million can be halved only about 20 times before it reaches 0.
:::
:::

::: example An ancient algorithm {#ex-euclid}
More than 2,000 years ago, the Greek mathematician Euclid described a way to find the **highest common factor** of two whole numbers: *while the two numbers are different, subtract the smaller from the larger; when they are equal, that number is the answer.* Run it on 252 and 105.
::: solution
```python
a = 252
b = 105
while a != b:
    if a > b:
        a = a - b
    else:
        b = b - a
    print(a, b)
print("Answer:", a)
```

Output:

```text
147 105
42 105
42 63
42 21
21 21
Answer: 21
```

Check: $252 = 12 \times 21$ and $105 = 5 \times 21$, and 12 and 5 have no common factor, so 21 is the highest common factor. All three building blocks appear: a sequence of assignments, a `while` loop (iteration) and an `if` / `else` (selection). The loop stops because, for positive whole numbers, the larger one gets smaller every time and neither ever drops below 1. (Euclid's algorithm in this form needs positive inputs; with a 0 it would never stop — check why.)
:::
:::

::: history
The word *algorithm* comes from the name of Muhammad ibn Musa al-Khwarizmi, a mathematician who worked in Baghdad in the ninth century. His book on calculating with the Hindu–Arabic numerals 1, 2, 3, … was translated into Latin, where his name became *Algoritmi*, and "algorism" came to mean doing arithmetic step by step with written digits. (Another of his books gave us the word *algebra*.) The idea is older than the word: Euclid's method for the highest common factor, in his *Elements* of around 300 BC, is one of the oldest algorithms still in daily use — a version of it runs inside the software that keeps internet connections secure.
:::

## Where this leads {#sec-leads}

Writing algorithms as numbered English steps works for small problems, but English is long-winded and can still be vague. In [[algorithms-1/pseudocode-and-flowcharts]] we learn the two standard ways programmers describe algorithms precisely without tying them to one language. Then come the classic algorithms: [[algorithms-1/linear-search]] and [[algorithms-1/binary-search]] for finding an item, and three ways of sorting, starting with [[algorithms-1/bubble-sort]]. The question "is it correct?" returns in every chapter, and the question "how much work does it do?" gets a chapter of its own, [[algorithms-1/comparing-algorithms]].

::: summary
- An **algorithm** is a finite sequence of precise steps that turns an input into an output and always stops. A program is an algorithm written in a particular language.
- To test a set of instructions, ask: what are the input and output? Is every step precise? Does it always stop? Is it correct for every valid input?
- Every algorithm is built from **sequence**, **selection** (`if`) and **iteration** (loops), usually nested inside each other.
- **Decomposition** breaks a big problem into smaller sub-problems until each one is easy to solve.
- **Abstraction** removes details that do not matter, leaving a model; it lets one algorithm solve many problems.
- A `while` loop stops only if its condition eventually becomes false: look for something that gets smaller every time and cannot go below a limit.
- Test algorithms on awkward inputs on purpose — negative numbers, one item, equal items — because working on one example does not prove an algorithm correct.
:::

## Exercises

::: exercise Algorithm or not? {level=1}
For each set of instructions, say whether it is an algorithm. If not, say which test (input/output, precise, finite) it fails.

1. "Wash your hair: lather, rinse, repeat."
2. "To convert a temperature from Celsius to Fahrenheit, multiply it by 9, divide by 5 and add 32."
3. "Add up some of the numbers in the list."
::: solution
1. **Not an algorithm**: "repeat" has no stopping rule, so taken literally it never ends — it fails the *finite* test. (A person knows to stop after once or twice; a machine would not.)
2. **An algorithm**: input a Celsius temperature, output the Fahrenheit value, three precise steps, and it stops. For example 20 °C gives $20 \times 9 / 5 + 32 = 68$ °F.
3. **Not an algorithm**: "some of" is not precise — which numbers? It fails the *precise* test, and the output cannot be checked.
:::
:::

::: exercise Name the building blocks {level=1}
Say whether each line uses sequence, selection or iteration.

1. `while password != "open sesame":`
2. `if temperature > 30:`
3. `for letter in word:`
4. Three assignment lines one after another, with no `if` or loop.
::: solution
1. Iteration (a `while` loop: the body repeats while the condition is true).
2. Selection (the next step depends on the condition).
3. Iteration (a `for` loop: the body runs once for each letter).
4. Sequence (the lines run once each, in order).
:::
:::

::: exercise Predict the output {level=1 check="4"}
What does this program print? Then enter the value of `count` at the end.

```python
x = 1
count = 0
while x < 50:
    x = x * 3
    count = count + 1
print(x, count)
```
::: solution
`x` goes 1 → 3 → 9 → 27 → 81. After the fourth iteration `x` is 81, and `81 < 50` is false, so the loop stops.

Output:

```text
81 4
```

`count` is **4**. Notice that the final value of `x` is bigger than 50: the loop tests the condition only at the top, so the last iteration can overshoot.
:::
:::

::: exercise Count the passes {level=2}
Write numbered steps (like [[#alg-largest]]) for an algorithm that counts how many numbers in a list are 50 or more, then write it in Python and test it on `56, 71, 48, 93, 67, 88, 50, 39`.
::: solution
**Input:** a list of numbers. **Output:** how many of them are at least 50.

1. Set `passes` to 0.
2. For each number in the list, in turn:
   1. If the number is greater than or equal to 50, add 1 to `passes`.
3. Output `passes`.

```python
scores = [56, 71, 48, 93, 67, 88, 50, 39]
passes = 0
for score in scores:
    if score >= 50:
        passes = passes + 1
print(passes, "passed")
```

Output:

```text
6 passed
```

The six passes are 56, 71, 93, 67, 88 and 50. A good test list includes the boundary value 50 itself; with `>` instead of `>=` the program would print 5.
:::
:::

::: exercise Find and fix the bug {level=2}
This program should print the coldest (smallest) temperature, but for this list it prints `Coldest: 0`. Explain the bug and fix it.

```python
temps = [3, 7, 1, 5]
smallest = 0
for t in temps:
    if t < smallest:
        smallest = t
print("Coldest:", smallest)
```
::: solution
`smallest` starts at 0, which is smaller than every temperature in the list, so the condition `t < smallest` is never true and `smallest` stays 0 — a value not even in the list. This is the mirror image of the warning in this chapter. The fix is to start with an item that really is in the list:

```python
temps = [3, 7, 1, 5]
smallest = temps[0]
for t in temps:
    if t < smallest:
        smallest = t
print("Coldest:", smallest)
```

Output:

```text
Coldest: 1
```

Now the program also works for negative temperatures: on `[-3, -7, -1, -5]` it prints `Coldest: -7`. Starting with the first item works for every list that has at least one item.
:::
:::

::: exercise Decompose sports day {level=2}
A school wants a program for sports day. Each race has up to eight runners. The program should record each runner's name and time, show the winner of each race, and at the end show which of the four houses (teams) scored the most points (8 points for first place, 7 for second, and so on). Decompose the problem into at least three levels, as a list or a tree.
::: solution
One good decomposition (others are possible):

- **Run sports day**
  - **Record a race**
    - read each runner's name, house and time
    - check the times are sensible (positive numbers)
  - **Find the result of a race**
    - put the runners in order of time, fastest first
    - give points: 8 for first, 7 for second, …
    - show the winner
  - **Keep house totals**
    - add each runner's points to their house's total
  - **Show the final result**
    - find the house with the most points
    - print the table of houses and points

Each bottom-level piece is a short algorithm. "Put the runners in order of time" is a sorting problem, and "find the house with the most points" is [[#alg-largest]] again — decomposition often shows that a big problem is made of small problems that are already solved.
:::
:::

::: exercise Euclid by hand {level=3 check="6"}
Use Euclid's subtraction method from [[#ex-euclid]] on 84 and 30. Write the pair of numbers after each subtraction. How many subtractions are needed? (Enter the number of subtractions.)
::: solution
| step | a | b |
|---|---|---|
| start | 84 | 30 |
| 1 | 54 | 30 |
| 2 | 24 | 30 |
| 3 | 24 | 6 |
| 4 | 18 | 6 |
| 5 | 12 | 6 |
| 6 | 6 | 6 |

After **6** subtractions both numbers are 6, so the highest common factor of 84 and 30 is 6. Check: $84 = 14 \times 6$, $30 = 5 \times 6$, and 14 and 5 share no factor. The program of [[#ex-euclid]] with `a = 84` and `b = 30` prints the same six pairs.
:::
:::

::: exercise Will it stop? {level=3}
This program is meant to count down in twos to 0.

```python
n = int(input("Start: "))
while n != 0:
    print(n)
    n = n - 2
print("Lift off!")
```

1. For which starting values does it stop?
2. What happens for the others?
3. Change the comparison so that it stops for every whole number typed in, and explain why your version always stops.
::: solution
1. It stops when the start is an **even number that is 0 or more**: for 6 it prints 6, 4, 2 and then `n` is 0.
2. For an odd start such as 7, `n` goes 7, 5, 3, 1, −1, −3, … and steps over 0, so `n != 0` is always true and the loop never ends. For a negative even start such as −4, `n` goes −4, −6, … away from 0, and again never stops. The instructions fail the *finite* test for these inputs, so as written they are not an algorithm for "count down to 0".
3. Change `!=` to `>`: `while n > 0:`. Now the loop runs only while `n` is positive. Each time round `n` gets smaller by 2, and a whole number cannot keep getting smaller while staying above 0, so the condition must become false. For 7 it prints 7, 5, 3, 1 and stops; for −4 it prints nothing and goes straight to `Lift off!`. A test with `>` or `<` cannot be stepped over, which is why it is safer than `!=` in a loop condition.
:::
:::
