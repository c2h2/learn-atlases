Here is a short program for the start of a game. A function sets up the player's lives, and the main program then tries to show them.

```python
def set_up():
    lives = 3
    print("Inside:", lives)

set_up()
print("Outside:", lives)
```

Output:

```text
Inside: 3
Traceback (most recent call last):
  File "game.py", line 6, in <module>
    print("Outside:", lives)
                      ^^^^^
NameError: name 'lives' is not defined
```

The function clearly made a variable called `lives` and gave it the value 3 — it even printed it. Yet one line later, Python says it has never heard of `lives`. Where did it go?

The answer is one of the most useful rules in programming, although at first it feels like an obstacle. A variable created inside a function belongs to that function. It exists only while the function is running, and nothing outside can see it. The part of a program where a name can be used is called its **scope**, and this chapter is about how scope works in Python, why it is designed this way, and how to pass data in and out of functions properly instead.

## Local variables {#sec-local}

::: definition Local variable {#def-local}
A **local variable** is a variable that is given a value inside a function. It can be used only inside that function: its **scope** is the function's body. It is created when the function is called and disappears when the function returns. A function's **parameters** are local variables too: they are created at the call and given the values of the arguments.
:::

So in the game program, `lives` is local to `set_up`. When `set_up` returns, `lives` is thrown away, and the main program has no variable of that name. The fix is the one from the last chapter: the function should **return** the value, and the main program should store it.

```python
def set_up():
    lives = 3
    return lives

lives = set_up()
print("Outside:", lives)
```

Output:

```text
Outside: 3
```

There are now two variables called `lives`, one inside the function and one in the main program, and the `return` carries the value from one to the other. They happen to have the same name, but they could just as well be called `start_lives` and `lives`.

The **lifetime** of a local variable — the time it exists — is one call of the function. The next call starts again from nothing.

::: example A counter that forgets {#ex-forgets}
Ben wants a function that counts how many times it has been called. Predict the output.

```python
def count_calls():
    calls = 0
    calls = calls + 1
    print("Called", calls, "time(s)")

count_calls()
count_calls()
count_calls()
```

::: solution
Output:

```text
Called 1 time(s)
Called 1 time(s)
Called 1 time(s)
```

Every call creates a brand-new local `calls`, sets it to 0, adds 1 and prints 1. When the call ends, `calls` disappears; the next call cannot see what the last one did. A local variable has no memory between calls. (To count calls, the count must be kept outside the function and passed in and out — see [[#ex-counter-fixed]].)
:::
:::

Because each function has its own local variables, two functions can use the same name for different things without any risk of one spoiling the other.

::: example The same name in two functions {#ex-same-name}
What does this program print?

```python
def total_of_list(numbers):
    total = 0
    for n in numbers:
        total = total + n
    return total

def total_cost(price, quantity):
    total = price * quantity
    return total

a = total_of_list([4, 5, 6])
b = total_cost(2, 7)
print(a, b)
```

::: solution
Output:

```text
15 14
```

Each function has its own `total`. The one in `total_of_list` adds up to 15 and the one in `total_cost` is $2 \times 7 = 14$; neither knows the other exists. This is what makes functions safe to reuse. When you write a function, you only need to think about the names *inside* it — you do not have to check every other function in the program in case it also uses a variable called `total`, `i` or `n`.
:::
:::

## Global variables {#sec-global}

::: definition Global variable {#def-global}
A **global variable** is a variable given a value in the main program, outside every function. Its scope is the whole program: it exists from the moment it is created until the program ends, and functions can **read** it.
:::

Reading a global variable from inside a function works without any special code. This is useful for values that are fixed for the whole program, such as a tax rate or the size of a game board. By convention, such a **constant** is written in capital letters to show that it is not meant to change.

::: example Reading a global constant {#ex-constant}
A shop adds 20 % VAT to its prices. Predict the output.

```python
VAT_RATE = 0.2

def price_with_vat(price):
    return price + price * VAT_RATE

print(price_with_vat(10))
print(price_with_vat(2.5))
```

::: solution
Output:

```text
12.0
3.0
```

`VAT_RATE` is not a parameter or a local variable of `price_with_vat`, so Python looks it up in the main program and finds `0.2`. If the rate changes, only the first line needs editing. (Notice that `price + price * VAT_RATE` keeps the usual order of operations: the multiplication is done first.)
:::
:::

What happens, though, when a function *assigns* to a name that is also used outside? Python's rule is simple and strict.

::: theorem Assigning inside a function makes a local variable {#thm-assign-local}
If a function assigns a value to a name anywhere in its body (with `=`, `+=`, as a `for` loop variable, or as a parameter), that name is **local** throughout the whole function, and it is a different variable from any global with the same name. If the function only reads a name and never assigns to it, Python uses the global variable of that name.
:::

::: proof
Python decides which names are local when it first reads the definition, before the function ever runs: it looks through the body for assignments, and every assigned name is marked local for the entire body. When the function runs, a local name is looked up only among the function's own variables; any other name is looked up in the main program. The examples below show both halves of the rule in action.
:::

::: example Two variables called x {#ex-shadow}
Predict the output, then trace it.

```python
x = 5

def change():
    x = 99
    print("inside:", x)

change()
print("outside:", x)
```

::: solution
Output:

```text
inside: 99
outside: 5
```

Because `change` assigns to `x`, its `x` is local: a new variable that exists only during the call. Setting it to 99 does nothing to the global `x`. A trace table needs a column for each variable, so here there are two columns, both called `x`:

| line | global `x` | local `x` (in `change`) | output |
|---|---|---|---|
| 1 | 5 | | |
| 7 | | | call `change()` |
| 4 | | 99 | |
| 5 | | | `inside: 99` |
| — | | (gone) | return |
| 8 | 5 | | `outside: 5` |

When a local variable has the same name as a global one, we say the local variable **shadows** the global inside the function: the global is still there, but the function cannot see it behind its own variable of the same name.
:::
:::

::: quiz
What does this program print?

```python
n = 1

def show():
    print(n)

def set_n():
    n = 50

set_n()
show()
```
- [x] `1`
- [ ] `50`
- [ ] `None`
- [ ] a `NameError`
::: solution
`set_n` assigns to `n`, so its `n` is local; setting it to 50 leaves the global `n` alone, and the local one vanishes when `set_n` returns. `show` only reads `n`, so it uses the global, which is still 1.
:::
:::

## Changing a global variable: the trap {#sec-trap}

Here is where the rule surprises people. Suppose a game keeps its score in a global variable, and a function should add a point.

::: example The UnboundLocalError {#ex-unbound}
What happens when this program runs?

```python
score = 0

def add_point():
    score = score + 1

add_point()
print(score)
```

::: solution
Output:

```text
Traceback (most recent call last):
  File "game.py", line 6, in <module>
    add_point()
    ~~~~~~~~~^^
  File "game.py", line 4, in add_point
    score = score + 1
            ^^^^^
UnboundLocalError: cannot access local variable 'score' where it is not associated with a value
```

The function assigns to `score`, so by [[#thm-assign-local]] `score` is local for the whole function — including the right-hand side of `score = score + 1`. To work out `score + 1`, Python looks for the *local* `score`, which has not been given a value yet. It does not fall back on the global one. Hence the error: "cannot access local variable 'score' where it is not associated with a value". The traceback shows both places involved: the call on line 6 and the failing line 4 inside the function.
:::
:::

Python does have a way round this. Writing `global score` as the first line of the function tells Python that `score` in this function means the global variable:

```python
score = 0

def add_point():
    global score
    score = score + 1

add_point()
add_point()
print(score)
```

Output:

```text
2
```

It works, but most programmers use `global` rarely and reluctantly. When any function can change a global variable, then finding out why the score is wrong means reading *every* function in the program, because any of them might be to blame. In a ten-line program that is manageable; in a game with fifty functions it is not. The cleaner way is to pass the value in as a parameter and send the new value back with `return`.

::: example The counter, done properly {#ex-counter-fixed}
Rewrite the score program without `global`.

::: solution
```python
def add_point(score):
    return score + 1

score = 0
score = add_point(score)
score = add_point(score)
score = add_point(score)
print(score)
```

Output:

```text
3
```

Now `add_point` takes the old score as its parameter and returns the new one; the main program decides where the score is stored. Reading the main program, you can see every place where `score` changes: each line that starts `score =`. The function is also easier to test, since `add_point(4)` should always return `5`, whatever else is happening in the program.
:::
:::

::: warning Avoid changing globals from functions
If a function needs a value, pass it in as a parameter. If a function produces a value, `return` it. Reading global *constants* (written in capitals, never changed) is fine. Changing a global variable from inside a function, with `global`, makes a program hard to follow and hard to test, and is a common source of bugs that are difficult to track down. Before reaching for `global`, ask: "could I pass this in and return it instead?" — the answer is almost always yes.
:::

## Where each variable lives: the call stack {#sec-stack}

How does Python keep the local variables of different calls apart, especially when one function calls another? It keeps a stack of **frames**.

::: definition Call stack {#def-stack}
Each time a function is called, Python creates a **frame**: a small area of memory holding that call's local variables (including its parameters) and the place to return to. The frames are kept on the **call stack**, with the frame of the function running now on top. A call **pushes** a new frame onto the top; a return **pops** it off, throwing its local variables away. The main program's global variables sit at the bottom and stay there until the program ends.
:::

It is called a stack because, like a stack of plates, things are added and removed only at the top: the most recent call is always the first to finish.

::: example Frames in a shop program {#ex-frames}
Show the call stack at its fullest point while this program runs, and the output.

```python
def price(item):
    if item == "pen":
        return 1.5
    return 0.8

def order_cost(item, quantity):
    each = price(item)
    return each * quantity

bill = order_cost("pen", 4)
print(bill)
```

::: solution
Output:

```text
6.0
```

At the moment `price` is running, there are three frames:

| frame (top first) | variables |
|---|---|
| `price` | `item = "pen"` |
| `order_cost` | `item = "pen"`, `quantity = 4` (and `each` is not set yet) |
| main program | (`bill` is not set yet) |

`price` returns `1.5`; its frame is popped and `item` in it disappears. Back in `order_cost`, `each` is set to 1.5 and the function returns `6.0`; its frame is popped. Only the main program's frame is left, and `bill` is set to `6.0`. Notice that two frames each have a variable called `item`. They are separate variables that happen to hold the same string.
:::
:::

You can step through the same program in the figure. Each call is a step of its own, and the Call stack panel lists the frames, newest on top, each with its own local variables.

::: widget tracer
code: def price(item): |     if item == "pen": |         return 1.5 |     return 0.8 | | def order_cost(item, quantity): |     each = price(item) |     return each * quantity | | bill = order_cost("pen", 4) | print(bill)
table: changes
caption: The call stack of the shop program. Step through: the main program's frame is at the bottom, then `order_cost` is called, then `price`. While `price` runs, the stack is at its fullest: three frames, with an `item` in two of them — compare it with the table in [[#ex-frames]]. The last frame pushed is the first popped: `price` returns 1.5 before `order_cost` has set `each`, and `order_cost` returns 6.0 before `bill` is set. Every local variable lives in one of these frames and disappears with it.
:::

When an error happens inside a function, Python's traceback is a printout of the call stack at that moment: you saw it in [[#ex-unbound]], with the main program's line first and the line inside `add_point` below it. Reading a traceback from top to bottom follows the calls from the outside in.

::: algorithm Which variable does a name mean? {#alg-which-variable}
```text
When Python meets a name inside a function:
1. If the function assigns to the name anywhere (or it is a parameter),
   it is LOCAL: use the variable in this call's frame.
   If that variable has not been given a value yet -> UnboundLocalError.
2. Otherwise, if the function has a 'global' line for the name,
   or never assigns to it: use the GLOBAL variable of that name.
   If there is no global variable of that name -> NameError.
Outside every function, every name is global.
```
:::

(Python also knows the names of its built-in functions such as `print` and `len`; it looks there last. That is why naming your own variable `print` or `len` causes confusing errors: your variable shadows Python's function.)

::: quiz
At the deepest point of this program, how many frames are on the call stack, counting the main program?

```python
def a():
    b()

def b():
    c()

def c():
    print("deep")

a()
```
- [ ] 2
- [ ] 3
- [x] 4
- [ ] 5
::: solution
The main program calls `a`, which calls `b`, which calls `c`. While `c` is printing, the stack holds frames for `c`, `b`, `a` and the main program: 4.
:::
:::

One last point that sometimes looks like an exception to the rules. If you pass a **list** into a function and the function changes the list with a method such as `append`, the change *is* visible outside. That is not because the function reached a global variable; the parameter and the caller's variable are two names for the very same list. The chapter [[python-2/lists-in-depth]] explains exactly what is going on.

::: history
The idea that a variable can belong to one part of a program goes back to ALGOL 60, a language designed by an international committee and published in its 1960 report. ALGOL organised programs into **blocks**, each of which could declare its own variables, visible only inside the block — the ancestor of Python's local variables and of the scope rules of almost every language since. The same year, Edsger Dijkstra published a paper, "Recursive Programming", explaining how a compiler could keep the variables of each procedure call on a **stack**, so that every call, even a call of a procedure to itself, gets its own fresh set. The call stack you met in this chapter is still built that way in practically every computer today.
:::

## Try it yourself

Take this small program, which uses a global variable for the player's coins:

```python
coins = 10

def buy(cost):
    global coins
    coins = coins - cost

def find_treasure():
    global coins
    coins = coins + 25

buy(4)
find_treasure()
buy(12)
print("Coins left:", coins)
```

1. Run it and note the output (`Coins left: 19`).
2. Rewrite it with no `global` lines: each function should take the current number of coins as a parameter and return the new number.
3. Check that your version prints the same answer.
4. Add a function `can_afford(coins, cost)` that returns `True` or `False`, and use it so that a purchase is refused if there are not enough coins.

## Where this leads

From now on, every program in this course passes data into functions through parameters and gets results back with `return`. In [[python-2/lists-in-depth]] you will see that a list passed to a function can be changed by it, and when that is useful and when it is a trap. The call stack returns in [[programming-techniques/recursion]], where a function calls itself and every call needs its own frame, and in [[data-structures/stacks]], where stacks are studied as a data structure in their own right.

::: summary
- The **scope** of a variable is the part of the program where its name can be used.
- A variable assigned inside a function, and every parameter, is **local**: it exists only during one call and cannot be seen outside. Each call starts with fresh local variables.
- A variable assigned in the main program is **global**. Functions can read globals, which is fine for **constants** written in capitals.
- If a function assigns to a name anywhere, the name is local for the whole function and **shadows** any global of the same name. Using it before giving it a value causes an `UnboundLocalError`.
- `global name` lets a function change a global variable, but it makes programs hard to follow. Prefer passing values **in** as parameters and **out** with `return`.
- Python keeps each call's local variables in a **frame** on the **call stack**: a call pushes a frame, a return pops it.
:::

## Exercises

::: exercise Local or global? {level=1}
In this program, say whether each of `rate`, `hours`, `pay` and `wage` is local or global, and write the output.

```python
rate = 12

def wage(hours):
    pay = hours * rate
    return pay

print(wage(5))
```

::: solution
`rate` is global (assigned in the main program). `hours` (a parameter) and `pay` (assigned inside `wage`) are local to `wage`. `wage` itself is a global name too: the `def` line creates a global variable whose value is the function. The output is `60`.
:::
:::

::: exercise Predict the output {level=1}
What does this program print?

```python
colour = "red"

def paint():
    colour = "blue"
    print("Painting", colour)

paint()
print("The wall is", colour)
```

::: solution
```text
Painting blue
The wall is red
```

`paint` assigns to `colour`, so it has its own local `colour`, which shadows the global one and disappears at the end of the call. The global `colour` is still `"red"`.
:::
:::

::: exercise Why the error? {level=1}
Explain the error this program gives, and fix it by changing only the last two lines.

```python
def make_greeting(name):
    message = "Hi, " + name
    return message

make_greeting("Zara")
print(message)
```

::: solution
`message` is local to `make_greeting`; it disappears when the function returns, so the last line gives `NameError: name 'message' is not defined`. The function does return the string, but the call throws the returned value away. Fix:

```python
greeting = make_greeting("Zara")
print(greeting)
```

which prints `Hi, Zara`.
:::
:::

::: exercise Count the values {level=2 check="10"}
What number does this program print? (Enter the number.)

```python
n = 10

def f(n):
    n = n * 2
    return n

f(n)
f(n)
print(n)
```

::: solution
`10`. The parameter `n` of `f` is a local variable, separate from the global `n`. Each call doubles its own local copy and returns 20, but the returned value is thrown away both times, and the global `n` is never changed.
:::
:::

::: exercise Fix without global {level=2}
This program crashes with an `UnboundLocalError`. Explain why, then fix it *without* using `global`.

```python
total = 0

def add(amount):
    total = total + amount

add(5)
add(7)
print(total)
```

::: solution
`add` assigns to `total`, so `total` is local throughout `add`. On the right-hand side of `total = total + amount`, Python looks for the local `total`, which has no value yet: `UnboundLocalError`. Fix by passing the total in and returning the new total:

```python
def add(total, amount):
    return total + amount

total = 0
total = add(total, 5)
total = add(total, 7)
print(total)
```

Output:

```text
12
```
:::
:::

::: exercise A trace with two frames {level=2}
Draw a trace table for this program, with a column for each variable in each frame, and give the output.

```python
def bonus(points):
    extra = points // 10
    return extra

def final_score(points):
    b = bonus(points)
    return points + b

result = final_score(47)
print(result)
```

::: solution
Line numbers: 1–3 `bonus`, 5–7 `final_score`, 9–10 the main program.

| line | `points` (final_score) | `b` | `points` (bonus) | `extra` | `result` |
|---|---|---|---|---|---|
| 9 | 47 | | | | |
| 6 | | | 47 | | |
| 2 | | | | 4 | |
| 3 | | | (gone) | (gone) | |
| 6 | | 4 | | | |
| 7 | (gone) | (gone) | | | |
| 9 | | | | | 51 |

Output:

```text
51
```

$47 // 10$ is 4 (whole-number division), and $47 + 4 = 51$. The two parameters are both called `points` but live in different frames.
:::
:::

::: exercise What gets printed? {level=3}
Predict the output exactly, then explain each line.

```python
x = 1

def f():
    print("f sees", x)

def g():
    x = 2
    print("g sees", x)
    f()

g()
print("main sees", x)
```

::: solution
```text
g sees 2
f sees 1
main sees 1
```

`g` assigns to `x`, so it has a local `x` equal to 2 and prints it. Then `g` calls `f`. `f` never assigns to `x`, so its `x` is the **global** one, which is 1 — not `g`'s local variable, even though `f` was called from inside `g`. In Python, which variable a name means depends on where the function is *written*, not where it is called from. Finally the main program prints the global `x`, still 1.
:::
:::

::: exercise Rewriting a game {level=3}
This game program uses two globals changed by functions. Rewrite it so that no function uses `global`, and the output is the same.

```python
lives = 3
level = 1

def lose_life():
    global lives
    lives = lives - 1

def next_level():
    global level
    level = level + 1

next_level()
lose_life()
next_level()
print("Level", level, "with", lives, "lives")
```

::: solution
The original prints `Level 3 with 2 lives`. Rewritten:

```python
def lose_life(lives):
    return lives - 1

def next_level(level):
    return level + 1

lives = 3
level = 1
level = next_level(level)
lives = lose_life(lives)
level = next_level(level)
print("Level", level, "with", lives, "lives")
```

Output:

```text
Level 3 with 2 lives
```

Each function now receives what it needs and returns its result; the main program is the only place that stores `lives` and `level`, so every change is visible there. (When a game has many such values, it becomes awkward to pass them all separately; the chapter [[python-2/dictionaries]] shows how to keep them together in one dictionary and pass that.)
:::
:::
