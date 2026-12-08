Suppose you want to write a board game in Python. Before anyone can move, somebody has to roll a dice — and a program that always rolls a 4 would make a very dull game. We need the computer to pick a number from 1 to 6 that the players cannot predict. How could we write that ourselves? It turns out to be surprisingly hard: a computer follows instructions exactly, and exact instructions give the same answer every time.

Fortunately we do not have to. Python comes with hundreds of ready-made tools, written and tested by other programmers, grouped into **modules**. One of them, `random`, produces unpredictable-looking numbers; another, `math`, has square roots, $\pi$ and much more. In this chapter you will learn to **import** modules and use them, use random numbers in games and **simulations** that run an experiment thousands of times in a second, and finally put your own functions into a module so that several programs can share them.

## Importing a module {#sec-import}

::: definition Module {#def-module}
A **module** is a file of Python code — functions, and sometimes variables — that other programs can use. The statement `import name` loads the module `name`; after that, its contents are used with a dot: `name.something`. Python's **standard library** is the large collection of modules that comes with every installation of Python.
:::

Here is the `math` module at work.

```python
import math

print(math.pi)
print(math.sqrt(144))
print(math.floor(7.8), math.ceil(7.2))
print(round(math.pi * 3 ** 2, 2))
```

Output:

```text
3.141592653589793
12.0
7 8
28.27
```

`math.pi` is a variable holding $\pi$ to as many digits as a float can store. `math.sqrt` is the square root (it always gives a float). `math.floor` rounds down to a whole number and `math.ceil` rounds up. The last line is the area of a circle of radius 3, $\pi r^2$, rounded to 2 decimal places.

The dot is important: it says *which* `sqrt` we mean — the one that lives in `math`. That keeps names from clashing: a program can have its own `sqrt` function, or a variable called `pi`, without spoiling the module's.

There are two other forms of `import` you will see often.

| form | then write | use it when |
|---|---|---|
| `import math` | `math.sqrt(2)` | usually: it is clear where every name comes from |
| `from math import sqrt, pi` | `sqrt(2)`, `pi` | you use one or two names a lot |
| `import random as rnd` | `rnd.randint(1, 6)` | a module's name is long (you choose the short name) |

How do you find out what a module contains? Python's documentation at docs.python.org lists every function of every standard module, with examples. In the shell, `help(math.sqrt)` shows a short description of one function, and `help(math)` describes the whole module. You do not need to learn the modules by heart; experienced programmers look things up all the time. What matters is knowing that a tool probably exists before you spend an afternoon writing your own — if a job sounds common (dates and times, random numbers, statistics, reading a spreadsheet file), search the standard library first.

::: example Distance across a field {#ex-pythagoras}
A football pitch is 100 m long and 64 m wide. How far is it from one corner to the opposite corner, to the nearest tenth of a metre?

::: solution
By Pythagoras' theorem, the diagonal is $\sqrt{100^2 + 64^2}$.

```python
from math import sqrt

def diagonal(length, width):
    return sqrt(length ** 2 + width ** 2)

print(round(diagonal(100, 64), 1))
print(diagonal(3, 4))
```

Output:

```text
118.7
5.0
```

The second line tests the function on the famous 3–4–5 triangle, where we know the answer. (Pythagoras' theorem is in the [School Maths Atlas](/a/school/).)
:::
:::

::: warning Do not name your file after a module
If you save your own program as `random.py` or `math.py`, then `import random` in that folder imports **your file** instead of Python's module, and you get baffling errors such as `AttributeError: module 'random' has no attribute 'randint'`. Give your programs names that are not the names of modules: `dice_game.py`, not `random.py`.
:::

## Random numbers {#sec-random}

The `random` module gives a program chance. These are the functions you will use most:

| function | gives |
|---|---|
| `random.randint(a, b)` | a whole number from `a` to `b`, **both included**, each equally likely |
| `random.choice(items)` | one item of a list (or a character of a string), chosen at random |
| `random.shuffle(items)` | nothing: it shuffles the list **in place** |
| `random.random()` | a float from 0 up to (but not including) 1 |

::: theorem randint includes both ends {#thm-randint}
`random.randint(a, b)` can return any whole number $n$ with $a \le n \le b$, and each of these $b - a + 1$ values is equally likely, with probability $\frac{1}{b - a + 1}$. So `random.randint(1, 6)` behaves like a fair dice.
:::

::: proof
This is how `randint` is defined in Python's documentation. You can check it experimentally: run it many thousands of times and count each result, as in [[#ex-fair-dice]]. Each of the six counts comes out close to one sixth of the total, and no value outside 1 to 6 ever appears.
:::

::: warning randint and range disagree
`range(1, 6)` stops *before* 6, but `random.randint(1, 6)` *includes* 6. Writing `random.randint(0, len(items))` to pick a random index is a classic bug: about once in every `len(items) + 1` runs it gives an index one past the end and crashes with an `IndexError`. To choose an item at random, use `random.choice(items)`, which cannot go wrong.
:::

::: example A game turn {#ex-turn}
Roll two dice, pick a random event card, and shuffle the order of the players.

::: solution
```python
import random

die1 = random.randint(1, 6)
die2 = random.randint(1, 6)
print("You rolled", die1, "and", die2, "- move", die1 + die2, "squares")

cards = ["Go back 3", "Roll again", "Swap places", "Miss a turn"]
print("Event:", random.choice(cards))

players = ["Ana", "Ben", "Cy", "Dee"]
random.shuffle(players)
print("Order of play:", players)
```

One run gave:

```text
You rolled 3 and 6 - move 9 squares
Event: Miss a turn
Order of play: ['Cy', 'Dee', 'Ana', 'Ben']
```

Your output will almost certainly be different — that is the point. Notice that `shuffle` changes the list itself and returns `None`, like `sort`; writing `players = random.shuffle(players)` would lose the list.
:::
:::

### A guessing game

With `randint` and a `while` loop we can write the classic first game.

```python
import random

secret = random.randint(1, 100)
tries = 0
guess = 0
while guess != secret:
    guess = int(input("Guess a number from 1 to 100: "))
    tries = tries + 1
    if guess < secret:
        print("Too low")
    elif guess > secret:
        print("Too high")
print("Got it in", tries, "tries!")
```

A sample run (the secret number was 80; what the player typed follows each colon):

```text
Guess a number from 1 to 100: 50
Too low
Guess a number from 1 to 100: 75
Too low
Guess a number from 1 to 100: 88
Too high
Guess a number from 1 to 100: 81
Too high
Guess a number from 1 to 100: 78
Too low
Guess a number from 1 to 100: 80
Got it in 6 tries!
```

The player's strategy — always guessing about halfway between what is known to be too low and too high — is the **binary search** idea from [[python-2/lists-in-depth#sec-in]]. With it, any number from 1 to 100 can be found in at most 7 guesses.

::: quiz
Which call could give the result 10?
- [x] `random.randint(1, 10)`
- [ ] `random.choice(range(1, 10))`
- [ ] `random.randint(0, 9)`
- [ ] `int(random.random() * 10)`
::: solution
Only `randint(1, 10)`, which includes both ends. `range(1, 10)` stops at 9; `randint(0, 9)` gives 0 to 9; and `random.random()` is always less than 1, so `random.random() * 10` is less than 10, and `int` of it is at most 9.
:::
:::

## How random is random? {#sec-pseudo}

A computer follows exact instructions, so how can it produce numbers that nobody can predict? The honest answer is that `random` does not: it produces numbers that only *look* random.

::: definition Pseudo-random numbers and seeds {#def-pseudo}
**Pseudo-random numbers** are produced by a fixed calculation that turns one number into the next, chosen so that the results pass statistical tests for randomness: all values come up about equally often, with no pattern that is easy to spot. The starting number is the **seed**. The same seed always gives the same sequence. Python seeds `random` from the computer's clock and other changing sources when a program starts, so each run is different; `random.seed(n)` sets the seed yourself.
:::

::: example The same "random" numbers twice {#ex-seed}
Show that setting the same seed twice gives the same rolls.

::: solution
```python
import random

random.seed(7)
first = []
for i in range(10):
    first.append(random.randint(1, 6))

random.seed(7)
second = []
for i in range(10):
    second.append(random.randint(1, 6))

print(first)
print(second)
print(first == second)
```

Output:

```text
[3, 2, 4, 6, 1, 1, 5, 1, 3, 5]
[3, 2, 4, 6, 1, 1, 5, 1, 3, 5]
True
```

You will get exactly these numbers too, with the same version of Python, because the seed fixes the whole sequence. That is very useful when testing: a bug that appears only with certain random numbers can be made to happen every time. Games use a fresh seed so that each game is different.
:::
:::

::: quiz
A program starts with `random.seed(42)` and then prints `random.randint(1, 100)` three times. You run it on Monday and again on Tuesday, with the same version of Python. What happens?
- [ ] different numbers each day, because the clock has changed
- [x] the same three numbers both days
- [ ] the same number printed three times
- [ ] an error, because 42 is not between 1 and 100
::: solution
The seed fixes the whole sequence, so both runs print the same three numbers (which are usually different from each other). The seed can be any whole number; it is not a value in the range the program asks for. Without the `seed` line, Python would seed from the clock and other changing sources, and the two days would differ.
:::
:::

Pseudo-random numbers are perfectly good for games and simulations. They are **not** good enough for secrets such as passwords or security codes, because someone who works out the seed can work out every number. For those, Python has a separate module, `secrets`, which uses unpredictable data collected by the operating system.

## Simulations {#sec-simulation}

A **simulation** uses a program to imitate something from the real world — dice, coin tosses, the spread of a rumour, queues at a supermarket — by running it many times with random numbers and counting what happens. It lets us answer questions that would take far too long, cost too much, or be too dangerous to test for real.

::: algorithm Running a simulation {#alg-simulate}
```text
1. Decide what one trial is (roll a dice, play one game ...).
2. Decide what to record from each trial.
3. Set up counters (often a dictionary).
4. Repeat the trial many times (thousands), recording each result.
5. Turn the counts into fractions: count / number of trials.
6. Compare with what you expected, and try more trials if unsure.
```
:::

::: example Is the dice fair? {#ex-fair-dice}
Roll a simulated dice 6000 times and count each face.

::: solution
```python
import random

random.seed(2026)
counts = {}
for trial in range(6000):
    roll = random.randint(1, 6)
    counts[roll] = counts.get(roll, 0) + 1

for face in range(1, 7):
    print(face, counts[face], round(counts[face] / 6000, 3))
```

Output:

```text
1 1020 0.17
2 974 0.162
3 1067 0.178
4 1011 0.169
5 964 0.161
6 964 0.161
```

A fair dice should show each face $\frac16$ of the time, about 1000 times out of 6000, a fraction of about 0.167. The counts are close but not exactly 1000; real dice behave the same way. With 600 000 rolls the fractions would be much closer to 0.167. The seed is set only so that you can check these exact numbers; remove it to get a fresh experiment each run.
:::
:::

The figure shows the probabilities the simulation is trying to measure: six equal bars.

::: widget distribution
dist: discreteuniform
params: a=1, b=6
caption: The theoretical probabilities of a fair dice, `random.randint(1, 6)`: each face has probability $\frac16 \approx 0.167$. Compare with the fractions from the 6000 simulated rolls above, which wobble around 0.167. Change $b$ to 10 to see `randint(1, 10)`, where each value has probability 0.1.
:::

::: example Two dice {#ex-two-dice}
In many board games you move by the **total** of two dice. Which totals are most common? Simulate 3600 throws.

::: solution
```python
import random

random.seed(1)
counts = {}
for trial in range(3600):
    total = random.randint(1, 6) + random.randint(1, 6)
    counts[total] = counts.get(total, 0) + 1

for total in range(2, 13):
    print(total, "#" * (counts[total] // 20), counts[total])
```

Output:

```text
2 #### 98
3 ######### 189
4 ############## 296
5 #################### 418
6 ######################### 508
7 ############################# 590
8 ######################### 511
9 #################### 403
10 ############## 289
11 ######### 195
12 ##### 103
```

Each row draws a bar of one `#` for every 20 throws. The shape is a triangle: 7 is the most common total and 2 and 12 the rarest. That is because there are six ways to make 7 (1+6, 2+5, 3+4, 4+3, 5+2, 6+1) but only one way to make 2 (1+1). Out of 36 equally likely pairs, 7 should come up $\frac{6}{36} = \frac16$ of the time — about 600 times in 3600 — and the simulation gave 590. The simulation and the counting agree, which gives us confidence in both.
:::
:::

Simulations can even estimate numbers. Throw random points at a square with a quarter-circle drawn inside it: the fraction that land inside the quarter-circle is close to $\frac{\pi}{4}$, so four times that fraction estimates $\pi$. This kind of method is called a **Monte Carlo** method, after the casino.

::: widget montecarlo
mode: pi
n: 1000
caption: Random points in a square: the fraction inside the quarter-circle, times 4, estimates $\pi$. Run it several times with 1000 points and see how much the estimate wobbles; then use many more points. The error shrinks as the number of points grows, but slowly — 100 times as many points makes the typical error only about 10 times smaller.
:::

## Writing your own module {#sec-own}

Any Python file can be imported as a module. If you have written useful functions — a Caesar cipher, a tidy-name function, a dice roller — you can keep them in one file and import them into every program that needs them, instead of copying them.

::: example A module of game tools {#ex-own-module}
Make a module `gametools.py` with two functions, and use it from another program in the same folder.

::: solution
The file `gametools.py`:

```python
import random

def roll(sides):
    """Return a random roll of a dice with the given number of sides."""
    return random.randint(1, sides)

def roll_many(count, sides):
    """Return a list of count rolls."""
    rolls = []
    for i in range(count):
        rolls.append(roll(sides))
    return rolls
```

The file `game.py`, saved in the same folder:

```python
import random
import gametools

random.seed(3)
print(gametools.roll(20))
print(gametools.roll_many(5, 6))
```

Output of `game.py`:

```text
8
[5, 5, 2, 3, 5]
```

`import gametools` runs `gametools.py` once, which defines the two functions, and from then on they are used with the module's name and a dot, exactly like `math.sqrt`. The string in triple quotes at the top of each function is a **docstring**: a description of what the function does. Typing `help(gametools.roll)` in the shell displays it. (Seeding `random` in `game.py` affects `gametools` too, because both use the same `random` module.)
:::
:::

When a module contains test code as well as functions, it is usual to put the test code under the line `if __name__ == "__main__":`. That code then runs when you run the module itself, but not when another program imports it. You will see this line in many programs.

::: history
Before computers could make random numbers themselves, scientists who needed them used printed tables. In 1955 the RAND Corporation published a whole book of them, *A Million Random Digits with 100,000 Normal Deviates*, produced with an electronic roulette wheel. Programs soon began to calculate pseudo-random numbers instead, and the quality of the calculation turned out to matter: some early methods produced numbers with hidden patterns that spoilt the results of simulations. In 1998 Makoto Matsumoto and Takuji Nishimura published the **Mersenne Twister**, a method whose sequence of numbers only starts to repeat after $2^{19937} - 1$ steps, and which passes very demanding statistical tests. It is the method Python's `random` module uses.
:::

## Try it yourself

Write a "rock, paper, scissors" game against the computer.

1. Use `random.choice(["rock", "paper", "scissors"])` for the computer's move.
2. Write a function `winner(a, b)` that returns `"draw"`, `"player"` or `"computer"`, and test it on all nine pairs before using it.
3. Play five rounds with `input` and keep the score in a dictionary.
4. Put `winner` in a module `rps.py`, and import it into your game.
5. Simulation: let two computer players play 3000 rounds against each other with random moves, and count how often each result happens. What fraction of games should be draws?

## Where this leads

Modules are how all serious Python programs are built: from the standard library, from libraries that other people share, and from your own files. In [[python-2/testing-your-code]] you will test functions such as `winner` automatically. Simulation returns in [[ai-and-machine-learning]], where random starting points and random samples are part of how models learn; the probability behind the dice is in the [School Maths Atlas](/a/school/). And [[programming-techniques/code-quality]] shows how to organise a larger program into several modules.

::: summary
- A **module** is a file of Python code that other programs can use. `import math` loads it; then write `math.sqrt(2)`. `from math import sqrt` and `import random as rnd` are other forms.
- `math` has `pi`, `sqrt`, `floor`, `ceil` and many more. Never name your own file after a module.
- `random.randint(a, b)` includes **both** `a` and `b`; `random.choice(items)` picks an item; `random.shuffle(items)` shuffles in place; `random.random()` gives a float in $[0, 1)$.
- Python's random numbers are **pseudo-random**: a calculation started from a **seed**. `random.seed(n)` repeats a sequence exactly, which helps testing. For secrets, use the `secrets` module.
- A **simulation** repeats a random trial thousands of times and counts the results; fractions of counts estimate probabilities.
- Any `.py` file in the same folder can be imported as your own module; docstrings describe its functions.
:::

## Exercises

::: exercise Import and use {level=1}
Write a program that imports `math` and prints the square root of 2 rounded to 3 decimal places, and the value of $2\pi$ rounded to 2 decimal places.

::: solution
```python
import math

print(round(math.sqrt(2), 3))
print(round(2 * math.pi, 2))
```

Output:

```text
1.414
6.28
```
:::
:::

::: exercise How many values? {level=1 check="11"}
How many different values can `random.randint(5, 15)` return? (Enter the number.)

::: solution
All whole numbers from 5 to 15 inclusive: $15 - 5 + 1 = 11$.
:::
:::

::: exercise Spot the bug {level=1}
This line is meant to pick a random name, but it sometimes crashes. Why? Rewrite it.

```python
names = ["Ana", "Ben", "Cy"]
pick = names[random.randint(0, 3)]
```

::: solution
`randint(0, 3)` can return 3, but the indexes of a three-item list are 0, 1 and 2, so `names[3]` raises `IndexError`, about one time in four. Use `random.randint(0, 2)`, or better, `pick = random.choice(names)`.
:::
:::

::: exercise Floor and ceiling {level=2}
A coach holds 52 passengers. Write a function `coaches_needed(people)` that returns how many coaches are needed, using `math.ceil`. How many are needed for 52, 53 and 200 people?

::: solution
```python
import math

def coaches_needed(people):
    return math.ceil(people / 52)

for p in [52, 53, 200]:
    print(p, coaches_needed(p))
```

Output:

```text
52 1
53 2
200 4
```

$200 / 52 \approx 3.85$, and you cannot hire 0.85 of a coach, so round **up** to 4. `math.floor` would give 3 and leave 44 people behind.
:::
:::

::: exercise Coin tosses {level=2}
Write a simulation that tosses a coin (with `random.choice(["H", "T"])`) 1000 times and prints how many heads and tails there were. Use `random.seed(10)` so that you can compare with the answer.

::: solution
```python
import random

random.seed(10)
counts = {"H": 0, "T": 0}
for i in range(1000):
    side = random.choice(["H", "T"])
    counts[side] = counts[side] + 1
print(counts)
```

Output:

```text
{'H': 493, 'T': 507}
```

Close to 500 each, as expected for a fair coin; a different seed gives slightly different counts. Starting the dictionary with both keys at 0 means `get` is not needed.
:::
:::

::: exercise Shuffled quiz {level=2}
Write a function `shuffled_copy(items)` that returns a shuffled **copy** of a list, leaving the original in its order. Why can you not just `return random.shuffle(items)`?

::: solution
```python
import random

def shuffled_copy(items):
    copy = items.copy()
    random.shuffle(copy)
    return copy

random.seed(4)
questions = ["Q1", "Q2", "Q3", "Q4", "Q5"]
print(shuffled_copy(questions))
print(questions)
```

Output:

```text
['Q4', 'Q5', 'Q1', 'Q3', 'Q2']
['Q1', 'Q2', 'Q3', 'Q4', 'Q5']
```

`random.shuffle` shuffles the list in place and returns `None`, so `return random.shuffle(items)` would return `None` — and it would also shuffle the caller's list, because `items` is an alias for it. Copying first protects the original.
:::
:::

::: exercise Doubles {level=3}
Simulate 6000 throws of two dice and count how often both dice show the same number (a "double"). What fraction would you expect, and why? Use `random.seed(3)`.

::: solution
```python
import random

random.seed(3)
doubles = 0
for i in range(6000):
    if random.randint(1, 6) == random.randint(1, 6):
        doubles = doubles + 1
print(doubles, round(doubles / 6000, 3))
```

Output:

```text
980 0.163
```

Whatever the first dice shows, the second matches it with probability $\frac16$, so we expect about $6000 \times \frac16 = 1000$ doubles, a fraction of about 0.167. The simulation's 980 is close; another seed gives a slightly different count, a little above or below 1000. Notice the program calls `randint` twice in one comparison — two separate dice.
:::
:::

::: exercise First to six {level=3}
On average, how many rolls of a dice does it take to get the first 6? Write a function `rolls_until_six()` that rolls until a 6 appears and returns how many rolls it took, run it 10 000 times, and print the average. Use `random.seed(5)`.

::: solution
```python
import random

def rolls_until_six():
    rolls = 0
    while True:
        rolls = rolls + 1
        if random.randint(1, 6) == 6:
            return rolls

random.seed(5)
total = 0
for game in range(10000):
    total = total + rolls_until_six()
print(total / 10000)
```

Output:

```text
6.0179
```

The average is very close to 6. That fits a neat fact from probability: if something happens with probability $\frac16$ on each try, it takes 6 tries on average. `while True:` loops for ever, but the `return` inside it ends the function — and the loop — as soon as a 6 appears.
:::
:::
