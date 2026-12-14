You have a list of students and their marks, and you want them in order. Python's `sorted` is happy to help:

```python
students = [("Dara", 91), ("Ben", 38), ("Asha", 72), ("Eli", 47), ("Chen", 55)]
print(sorted(students))
```

Output:

```text
[('Asha', 72), ('Ben', 38), ('Chen', 55), ('Dara', 91), ('Eli', 47)]
```

Alphabetical order — `sorted` compares the pairs by their first item, the name. But you wanted them in order of *mark*. You could write your own sorting function that compares `s[1]` instead of `s`, and another for sorting by name length, and another for sorting in reverse … or you could hand `sorted` a small function that says *what to compare*, and let it do the rest. That is possible because in Python a function is a value, just like a number or a list: it can be stored in a variable, put in a list, passed to another function and returned from one.

Functions that take or return other functions are called **higher-order functions**. They let you write one general piece of code — sort, keep only some items, transform every item — and plug in the specific detail as a function. This chapter shows how to pass functions around, how to write small ones on the spot with `lambda`, how to use `map`, `filter` and `sorted` with a key, how a function can build and return a new function, and how list comprehensions give a compact way to write many of the same things.

## Functions are values {#sec-values}

When you write `def square(x): return x * x`, Python creates a function object and stores it in the variable `square`, exactly as `n = 5` stores an integer in `n`. Writing `square(4)` *calls* the function; writing `square` on its own, without brackets, just refers to it.

```python
def square(x):
    return x * x

f = square
print(f(4))
print(square)
tools = [square, abs, len]
print(tools[1](-7))
```

Output:

```text
16
<function square at 0x...>
7
```

(The number after `at` is a memory address and changes from run to run.) `f` and `square` are now two names for the same function; `tools[1]` is the built-in `abs`, and `tools[1](-7)` calls it.

::: definition First-class functions and higher-order functions {#def-higher-order}
A language has **first-class functions** if functions are values that can be stored in variables and data structures, passed as arguments and returned as results. A **higher-order function** is a function that takes one or more functions as arguments, returns a function, or both.
:::

Why would you want this? Look at these two functions:

```python
def all_doubled(xs):
    result = []
    for x in xs:
        result.append(x * 2)
    return result

def all_lengths(words):
    result = []
    for w in words:
        result.append(len(w))
    return result
```

They are the same function except for one expression: `x * 2` in one, `len(w)` in the other. The usual way to remove repetition is to turn the part that differs into a parameter — and here the part that differs is a *function*.

::: example A function as a parameter {#ex-apply-to-all}
Write one function `apply_to_all(f, xs)` that does the job of both, and use it with `len`, with a function of your own and with `str.upper`.
::: solution
```python
def apply_to_all(f, xs):
    """Return a new list holding f(x) for each x in xs."""
    result = []
    for x in xs:
        result.append(f(x))
    return result

def double(x):
    return x * 2

print(apply_to_all(double, [3, 1, 4]))
print(apply_to_all(len, ["map", "filter", "sorted"]))
print(apply_to_all(str.upper, ["a", "bc"]))
```

Output:

```text
[6, 2, 8]
[3, 6, 6]
['A', 'BC']
```

Inside `apply_to_all`, the parameter `f` holds whatever function was passed, and `f(x)` calls it. Notice that we pass `double`, not `double()`: we are handing over the function, not calling it. `str.upper` is the `upper` method of strings used as an ordinary function of one string.
:::
:::

::: widget tracer
code: def apply_to_all(f, xs): |     """Return a new list holding f(x) for each x in xs.""" |     result = [] |     for x in xs: |         result.append(f(x)) |     return result | | def double(x): |     return x * 2 | | print(apply_to_all(double, [3, 1, 4])) | print(apply_to_all(len, ["map", "filter", "sorted"])) | print(apply_to_all(str.upper, ["a", "bc"]))
vars: x; result
caption: The program of [[#ex-apply-to-all]]. Look at the first call: `apply_to_all(<function double>, [3, 1, 4])` — the function itself is handed over, not a number. Each time line 5 runs `f(x)`, `double` is called and its frame appears on top of the Call stack, then returns its answer to `append`. In the second and third calls `f` is the built-in `len` or `str.upper`: line 5 is the same, but the work is done inside Python, in a single step.
:::

Functions stored in a dictionary give a neat replacement for a long `if`/`elif` chain, called a **dispatch table**: look the function up by a key, then call it.

::: example A calculator with a dispatch table {#ex-dispatch}
Evaluate simple expressions such as `"6 * 7"` by looking up the operator in a dictionary of functions.
::: solution
```python
def add(a, b):
    return a + b

def subtract(a, b):
    return a - b

def multiply(a, b):
    return a * b

def divide(a, b):
    return a / b

operations = {"+": add, "-": subtract, "*": multiply, "/": divide}

for expression in ["6 * 7", "10 - 4", "9 / 2", "2 ^ 3"]:
    a, op, b = expression.split()
    if op in operations:
        print(expression, "=", operations[op](float(a), float(b)))
    else:
        print(expression, "= unknown operator", op)
```

Output:

```text
6 * 7 = 42.0
10 - 4 = 6.0
9 / 2 = 4.5
2 ^ 3 = unknown operator ^
```

Adding a new operator means adding one entry to the dictionary; the loop does not change. `operations[op]` is a function, and `operations[op](float(a), float(b))` calls it with two arguments.
:::
:::

## lambda expressions {#sec-lambda}

Small functions like `double` are often needed only once, as an argument. Giving each a name with `def` is clumsy, so Python lets you write a function as an expression, on the spot.

::: definition Lambda expression {#def-lambda}
The expression `lambda parameters: expression` creates a function without a name that takes the given parameters and returns the value of the expression. For example, `lambda x: x * 2` is a function equivalent to `double`, and `lambda a, b: a + b` is equivalent to `add`. The body must be a single expression: it cannot contain statements such as `if` blocks, loops or assignments, and it has no `return` (the value of the expression is returned automatically).
:::

So `apply_to_all(lambda x: x * 2, [3, 1, 4])` gives `[6, 2, 8]` with no `def` at all. A lambda can use a conditional *expression*, such as `lambda m: "pass" if m >= 40 else "fail"`, because that is an expression rather than a statement.

::: warning Calling instead of passing
`sorted(students, key=mark_of())` is a common slip: the brackets *call* `mark_of` with no argument, which raises `TypeError: mark_of() missing 1 required positional argument: 'student'`. And `key=student[1]` fails with `NameError`, because there is no variable `student` at that point — you have to wrap the expression in a function: `key=lambda student: student[1]`. Rule of thumb: an argument that is meant to be a function is either a function's *name* without brackets or a `lambda`.
:::

Use `lambda` for short, simple functions that are used once, right where they are needed. If a function needs a name, a docstring, several lines or testing on its own, write it with `def`. Writing `double = lambda x: x * 2` works, but style guides advise against it: if it deserves a name, `def double(x):` is clearer and shows its name in tracebacks.

## map and filter {#sec-map-filter}

Two patterns appear constantly when processing lists: *transform every item*, and *keep only some items*. Python has a built-in higher-order function for each.

::: definition map and filter {#def-map-filter}
- `map(f, xs)` applies the function `f` to each item of `xs` in turn, producing `f(xs[0])`, `f(xs[1])`, …
- `filter(p, xs)` produces only those items `x` of `xs` for which `p(x)` is true. A function like `p` that returns true or false is called a **predicate**.

Both produce their results one at a time, when asked, rather than building a list at once; wrap them in `list(…)` to get a list.
:::

```python
temps = [12.5, -3.0, 8.0, -1.5, 20.0]
print(list(map(lambda c: c * 9 / 5 + 32, temps)))
print(list(filter(lambda c: c < 0, temps)))
print(map(abs, temps))
```

Output:

```text
[54.5, 26.6, 46.4, 29.3, 68.0]
[-3.0, -1.5]
<map object at 0x...>
```

The last line shows what happens if you forget `list`: you see the `map` object, not its contents. (You can still loop over it with `for`, once.)

::: widget mapping
domain: 1; 2; 3; 4
codomain: 1; 4; 9; 16
map: 1>1; 2>4; 3>9; 4>16
then: 1>no; 4>yes; 9>no; 16>yes
target: yes; no
editable: false
caption: `map(lambda x: x * x, [1, 2, 3, 4])` sends each item to its square: the first set of arrows. The second set is the predicate `lambda y: y % 2 == 0` that `filter` would apply: only 4 and 16 are sent to "yes", so `list(filter(lambda y: y % 2 == 0, map(lambda x: x * x, [1, 2, 3, 4])))` is `[4, 16]`. Map changes every value but never the number of items; filter never changes a value but may drop some.
:::

Many questions are answered by chaining the two and then summarising with a built-in such as `sum`, `max`, `min`, `len`, `any` or `all`. Reading a chain from the inside out tells you the steps in order.

::: example Even squares {#ex-even-squares}
Find the sum of the squares of the even numbers below $20$ using `map`, `filter` and `sum`, then do the same with a loop and check they agree.
::: solution
```python
evens = filter(lambda n: n % 2 == 0, range(20))
squares = map(lambda n: n * n, evens)
print(sum(squares))

total = 0
for n in range(20):
    if n % 2 == 0:
        total = total + n * n
print(total)
```

Output:

```text
1140
1140
```

$0 + 4 + 16 + 36 + 64 + 100 + 144 + 196 + 256 + 324 = 1140$. The loop does in one pass what the chain describes as three steps — choose, transform, add up — and both are correct. Which you prefer is largely a matter of what reads best; the comprehension in [[#sec-comprehensions]] is a third way.
:::
:::

::: quiz
What is `list(filter(lambda w: len(w) > 3, map(str.upper, ["map", "list", "if", "key"])))`?
- [ ] `['map', 'list', 'if', 'key']`
- [x] `['LIST']`
- [ ] `['MAP', 'LIST', 'KEY']`
- [ ] `['list']`
::: solution
Read from the inside out. `map(str.upper, …)` gives `'MAP', 'LIST', 'IF', 'KEY'`. The filter keeps words longer than $3$ characters: only `'LIST'`. Upper-casing does not change lengths, so the order of the two steps does not matter here, but the result is upper case.
:::
:::

## Sorting with a key {#sec-sorting}

Now we can solve the problem from the start of the chapter. `sorted`, `min`, `max` and the list method `sort` all accept a keyword argument `key`: a function that is applied to each item to get the value to compare.

::: definition Sorting by a key {#def-key}
`sorted(xs, key=f)` returns a new list of the items of `xs` arranged so that `f(item)` is in increasing order; `reverse=True` gives decreasing order. The items themselves are unchanged — `f` only decides the order. `min(xs, key=f)` and `max(xs, key=f)` return the item with the smallest or largest `f(item)`. Python's sort is **stable**: items with equal keys keep their original order.
:::

::: example Ranking students {#ex-ranking}
Sort the students by mark, list the top three, and find the student with the best mark.
::: solution
```python
students = [("Dara", 91), ("Ben", 38), ("Asha", 72), ("Eli", 47), ("Chen", 55)]

def mark_of(student):
    return student[1]

print(sorted(students, key=mark_of))
print(sorted(students, key=mark_of, reverse=True)[:3])
print(max(students, key=mark_of))
```

Output:

```text
[('Ben', 38), ('Eli', 47), ('Chen', 55), ('Asha', 72), ('Dara', 91)]
[('Dara', 91), ('Asha', 72), ('Chen', 55)]
('Dara', 91)
```

`max(students, key=mark_of)` returns the whole pair, not just $91$: the key chooses *which* item is largest, and the item itself is returned. With a lambda, `mark_of` is not needed at all: `key=lambda s: s[1]`.
:::
:::

Two more tricks make keys very powerful. To compare text without regard to capital letters, use `key=str.lower`: `sorted(["eve", "Bob", "alice", "Dan"])` gives `['Bob', 'Dan', 'alice', 'eve']`, because capital letters come before small ones in character codes, but with `key=str.lower` it gives `['alice', 'Bob', 'Dan', 'eve']`. And to sort by several things at once, make the key return a **tuple**: tuples are compared item by item, so `key=lambda s: (s["form"], s["name"])` sorts by form and, within a form, by name. A minus sign in front of a number reverses just that part.

::: example Sorting by two keys {#ex-two-keys}
Sort these records by form (A before B), and within a form by mark from highest to lowest, with ties broken alphabetically by name.

```python
students = [
    {"name": "Asha", "form": "10B", "mark": 72},
    {"name": "Ben", "form": "10A", "mark": 38},
    {"name": "Chen", "form": "10B", "mark": 55},
    {"name": "Dara", "form": "10A", "mark": 91},
    {"name": "Eli", "form": "10B", "mark": 72},
]
```
::: solution
```python
for s in sorted(students, key=lambda s: (s["form"], -s["mark"], s["name"])):
    print(s["form"], s["mark"], s["name"])
```

Output:

```text
10A 91 Dara
10A 38 Ben
10B 72 Asha
10B 72 Eli
10B 55 Chen
```

The key for Asha is `("10B", -72, "Asha")`. Comparing tuples looks at the form first; only when the forms are equal does it compare $-72$ with $-55$, and $-72$ is smaller, so the higher mark comes first. Asha and Eli tie on form and mark, so their names decide.
:::
:::

::: warning sort changes the list and returns None
`names.sort()` sorts the list `names` **in place** and returns `None`; `sorted(names)` leaves `names` alone and returns a **new** sorted list. So `ranked = names.sort()` sets `ranked` to `None`, and a later `ranked[0]` fails with `TypeError: 'NoneType' object is not subscriptable`. Use `sorted` when you want a result; use `.sort()` when you want to change the list and do not need a result.
:::

## Functions that return functions {#sec-returning}

A function can also *create* a function and return it. The inner function is defined with `def` (or `lambda`) inside the outer one, each time the outer one runs.

```python
def make_multiplier(k):
    """Return a function that multiplies its argument by k."""
    def multiply(x):
        return k * x
    return multiply

double = make_multiplier(2)
triple = make_multiplier(3)
print(double(10), triple(10), make_multiplier(5)(4))
```

Output:

```text
20 30 20
```

Each call of `make_multiplier` builds a new `multiply` function. The remarkable part is that `multiply` still knows the value of `k` after `make_multiplier` has returned: `double` remembers $k = 2$ and `triple` remembers $k = 3$. A function together with the variables it remembers from where it was created is called a **closure**. Closures let you build families of functions from a template — a multiplier for any factor, a validator for any range, a greeting for any language.

::: example Composing functions {#ex-compose}
Write `compose(g, f)`, which returns the function $x \mapsto g(f(x))$ — "first $f$, then $g$". Show that the order matters, using $f(x) = x + 1$ and $g(x) = x^2$.
::: solution
```python
def compose(g, f):
    """Return the function x -> g(f(x))."""
    return lambda x: g(f(x))

add1 = lambda x: x + 1
square = lambda x: x * x
print(compose(square, add1)(3))
print(compose(add1, square)(3))
```

Output:

```text
16
10
```

`compose(square, add1)(3)` adds one first, $3 + 1 = 4$, then squares, $16$. `compose(add1, square)(3)` squares first, $9$, then adds one, $10$. Composition is not commutative — the same fact you meet with transformations in maths ([School Maths Atlas](/a/school/)).
:::
:::

::: quiz
After `f = make_multiplier(4)` and `g = make_multiplier(f(2))`, what is `g(3)`?
- [ ] $12$
- [x] $24$
- [ ] $8$
- [ ] $32$
::: solution
`f` multiplies by $4$, so `f(2)` is $8$, and `g` is a function that multiplies by $8$. Then `g(3)` is $24$. The value $8$ was worked out once, when `g` was made, and `g` remembers it.
:::
:::

## List comprehensions {#sec-comprehensions}

Python has a compact way to write the transform-and-filter pattern directly, without `map`, `filter` or `lambda`.

::: definition List comprehension {#def-comprehension}
A **list comprehension** `[expression for item in iterable if condition]` builds a new list: for each `item` in the iterable for which the condition is true, the value of the expression is added. The `if condition` part is optional.
:::

::: theorem A comprehension is a loop {#thm-comprehension}
The comprehension `result = [e for x in xs if c]`, where `e` and `c` are expressions that may use `x`, gives the same list as

```text
result ← empty list
FOR EACH x IN xs
    IF c THEN
        append e to result
    ENDIF
ENDFOR
```

and the same list as `list(map(lambda x: e, filter(lambda x: c, xs)))`.
:::

::: proof
All three visit the items of `xs` in order, test `c` for each, and for those that pass append the value of `e`, computed from the same `x`. The comprehension is defined to do exactly what the loop does. In the map–filter chain, `filter` passes on precisely the items for which `c` is true, in order, and `map` replaces each by `e`, so the resulting list holds the same values in the same order. (One small difference: inside a comprehension the variable `x` is local to the comprehension and does not exist afterwards, whereas the loop leaves `x` holding the last item.)
:::

The tracer runs the loop form, which is what a comprehension does behind the scenes.

::: widget tracer
code: words = ["loop", "if", "function", "map", "list"] | result = [] | for w in words: |     if len(w) > 3: |         result.append(w.upper()) | print(result)
vars: w; result
caption: The loop behind `[w.upper() for w in words if len(w) > 3]`. Step through: each word is tested, and only the words longer than three letters are upper-cased and appended. The comprehension says the same thing in one line, in the order "what to add, where it comes from, which ones".
:::

```python
words = ["loop", "if", "function", "map", "list"]
print([w.upper() for w in words if len(w) > 3])
print([len(w) for w in words])
print(sum([n * n for n in range(20) if n % 2 == 0]))
lengths = {w: len(w) for w in words}
print(lengths)
```

Output:

```text
['LOOP', 'FUNCTION', 'LIST']
[4, 2, 8, 3, 4]
1140
{'loop': 4, 'if': 2, 'function': 8, 'map': 3, 'list': 4}
```

The last example is a **dictionary comprehension**: `{key: value for …}`. Comprehensions are usually preferred to `map` and `filter` with a `lambda` in Python, because they read left to right and need no `lambda`. `map` is still neat when the function already has a name: `list(map(int, ["3", "14", "15"]))` gives `[3, 14, 15]`.

::: warning Clever is not the same as clear
A comprehension that fits on one line and reads like a sentence is excellent. A comprehension with two `for`s, an `if` and a conditional expression inside is a puzzle, and so is a chain of four `map`s and `filter`s. If you have to stop and work out what it does, so will everyone else; write a loop with well-named variables instead ([[programming-techniques/code-quality]]). The aim of higher-order functions is less repetition and clearer intent, not fewer lines at any cost.
:::

::: application Callbacks everywhere
Passing a function so that some other code can call it later is called a **callback**, and it is how much modern software is organised. A button in a graphical program is given the function to call when it is clicked; a web page gives the browser a function to run when data arrives from a server; a game engine calls your `update` function sixty times a second. In each case the general code (the button, the browser, the engine) is written once by someone else, and you plug in the specific behaviour as a function — exactly the idea of `sorted` with a `key`.
:::

::: history
The idea of treating functions as values comes from logic. In the 1930s the American mathematician Alonzo Church developed the **lambda calculus**, a system in which everything is a function, written with the Greek letter λ — the reason Python's keyword is `lambda`. Church used it in 1936 to show that some mathematical problems cannot be solved by any mechanical method, the same year that Alan Turing reached the result with his machines ([[theory-of-computation]]). John McCarthy borrowed Church's notation for LISP around 1958–1960, and LISP programmers have passed functions to functions ever since. Python included `lambda`, `map`, `filter` and `reduce` in version 1.0 in 1994, and list comprehensions, adapted from the functional language Haskell, arrived in Python 2.0 in 2000.
:::

## Where this leads

Sorting with a key and filtering records are everyday tools in [[working-with-data]] and in processing the CSV and JSON data of [[programming-techniques/data-formats]]. [[programming-techniques/efficiency-in-practice]] uses a higher-order function, a caching decorator, to make slow recursive functions fast. In [[object-oriented-programming/polymorphism]] you will see a related idea — one piece of code working with any object that has the right methods — and in [[algorithms-2/greedy-algorithms]] and [[algorithms-2/shortest-paths]] sorting and choosing by a key are at the heart of the algorithms. At university, functional programming languages build entire programs out of the ideas in this chapter ([Computer Science Atlas](/a/cs/)).

::: summary
- Functions are **values**: they can be stored, passed as arguments and returned. A **higher-order function** takes or returns functions.
- Pass a function by its name *without* brackets, or write a **lambda** `lambda x: expression` for a short single-use function.
- `map(f, xs)` transforms every item; `filter(p, xs)` keeps items for which the predicate is true; wrap them in `list(…)`.
- `sorted`, `min` and `max` take a `key` function; return a tuple from the key to sort by several fields, and use `reverse=True` or a minus sign for decreasing order. `.sort()` changes the list and returns `None`.
- A function can build and return a new function; a **closure** remembers the variables of the function that made it.
- A **list comprehension** `[e for x in xs if c]` is the transform-and-filter loop in one line; prefer it to `map`/`filter` with `lambda`, but prefer a plain loop to any one-liner that is hard to read.
:::

## Exercises

::: exercise Predict the output {level=1}
What do these lines print?

```python
print(list(map(lambda x: x * 2 + 1, [1, 2, 3])))
print(list(filter(lambda w: "o" in w, ["loop", "if", "for", "map"])))
print(sorted(["loop", "if", "function", "map"], key=len))
```
::: solution
Output:

```text
[3, 5, 7]
['loop', 'for']
['if', 'map', 'loop', 'function']
```

The first doubles and adds one. The second keeps the words containing the letter `o`. The third sorts by length: $2, 3, 4, 8$.
:::
:::

::: exercise Write the lambda {level=1}
Write a lambda expression for each: (a) the last character of a string; (b) whether a number is between 1 and 10 inclusive; (c) the larger of two numbers; (d) `"even"` or `"odd"` for a whole number.
::: solution
(a) `lambda s: s[-1]` (b) `lambda n: 1 <= n <= 10` (c) `lambda a, b: a if a > b else b` (the built-in `max` does the same job) (d) `lambda n: "even" if n % 2 == 0 else "odd"`. Each body is a single expression; (c) and (d) use conditional expressions, which are allowed, rather than `if` statements, which are not.
:::
:::

::: exercise Longest and shortest {level=1}
Using `max` and `min` with `key=len`, find the longest and shortest words in `["recursion", "map", "lambda", "key", "closure"]`. When two words tie, which is returned?
::: solution
```python
words = ["recursion", "map", "lambda", "key", "closure"]
print(max(words, key=len), min(words, key=len))
```

Output:

```text
recursion map
```

`map` and `key` both have $3$ letters; `min` returns the **first** of the tied items in the list, which is `map`. (The same is true of `max`.)
:::
:::

::: exercise Choose, transform, add {level=2 check="1140"}
Using one list comprehension inside `sum`, compute the sum of the squares of the even numbers from $0$ to $19$, and check it against [[#ex-even-squares]]. (Enter the sum.)
::: solution
```python
print(sum([n * n for n in range(20) if n % 2 == 0]))
```

Output:

```text
1140
```

The comprehension lists $0, 4, 16, \dots, 324$, and `sum` adds them. (The square brackets can even be left out — `sum(n * n for n in range(20) if n % 2 == 0)` — which makes a *generator expression* that hands the values to `sum` one at a time without building a list.)
:::
:::

::: exercise Find the bug {level=2}
This program should print the three highest scores, but it crashes. Explain and fix it.

```python
scores = [64, 82, 47, 91, 75]
ranked = scores.sort(reverse=True)
print(ranked[:3])
```
::: solution
It fails with `TypeError: 'NoneType' object is not subscriptable`. `scores.sort(…)` sorts `scores` in place and returns `None`, so `ranked` is `None`. Use `sorted`, which returns a new list:

```python
scores = [64, 82, 47, 91, 75]
ranked = sorted(scores, reverse=True)
print(ranked[:3])
```

Output:

```text
[91, 82, 75]
```
:::
:::

::: exercise Loops and comprehensions {level=2}
(a) Rewrite as a list comprehension:

```python
initials = []
for name in ["Asha", "ben", "Chen", "dara"]:
    if name[0].isupper():
        initials.append(name[0])
```

(b) Rewrite as a loop: `pairs = [(n, n * n) for n in range(1, 6) if n != 3]`.
::: solution
(a) `initials = [name[0] for name in ["Asha", "ben", "Chen", "dara"] if name[0].isupper()]`, which gives `['A', 'C']`.

(b)

```python
pairs = []
for n in range(1, 6):
    if n != 3:
        pairs.append((n, n * n))
print(pairs)
```

Output:

```text
[(1, 1), (2, 4), (4, 16), (5, 25)]
```

In each case the comprehension's three parts — the expression, the `for`, the `if` — map onto the three parts of the loop as in [[#thm-comprehension]].
:::
:::

::: exercise Closures {level=2}
Write `make_range_check(low, high)`, which returns a predicate that is `True` for numbers from `low` to `high` inclusive. Use it to make `valid_age` (0 to 120) and `valid_percent` (0 to 100), and use `filter` with `valid_percent` to clean the list `[55, 101, -4, 100, 0, 73.5]`.
::: solution
```python
def make_range_check(low, high):
    """Return a function that tests whether a number is in [low, high]."""
    return lambda x: low <= x <= high

valid_age = make_range_check(0, 120)
valid_percent = make_range_check(0, 100)
print(valid_age(130), valid_percent(100))
print(list(filter(valid_percent, [55, 101, -4, 100, 0, 73.5])))
```

Output:

```text
False True
[55, 100, 0, 73.5]
```

Each predicate remembers its own `low` and `high`. One general function now produces every range check a program needs ([[programming-techniques/error-handling#def-validation]]).
:::
:::

::: exercise Apply a function repeatedly {level=3 check="31"}
Write `apply_n(f, n, x)`, which applies `f` to `x` a total of `n` times: `apply_n(f, 3, x)` is `f(f(f(x)))`, and `apply_n(f, 0, x)` is `x`. What is `apply_n(lambda x: 2 * x + 1, 5, 0)`? Then write `repeated(f, n)`, which *returns the function* $x \mapsto$ `apply_n(f, n, x)`. (Enter the value of the first call.)
::: solution
```python
def apply_n(f, n, x):
    """Return f applied n times to x."""
    for _ in range(n):
        x = f(x)
    return x

def repeated(f, n):
    """Return the function that applies f n times."""
    return lambda x: apply_n(f, n, x)

print(apply_n(lambda x: 2 * x + 1, 5, 0))
add_ten = repeated(lambda x: x + 1, 10)
print(add_ten(5))
```

Output:

```text
31
15
```

Starting from $0$: $1, 3, 7, 15, 31$ — each value is one less than a power of $2$, so after $n$ steps the value is $2^n - 1$. The variable `_` is a conventional name for a loop variable that is not used.
:::
:::

::: exercise A league table {level=3}
Each team is a dictionary with keys `"team"`, `"won"`, `"drawn"` and `"lost"`. Points are $3$ per win and $1$ per draw. Write a program that prints the league table sorted by points (highest first), then by number of wins (highest first), then by team name (A to Z), for these teams:

```python
teams = [
    {"team": "Kestrels", "won": 3, "drawn": 1, "lost": 2},
    {"team": "Badgers", "won": 2, "drawn": 4, "lost": 0},
    {"team": "Otters", "won": 3, "drawn": 1, "lost": 2},
    {"team": "Foxes", "won": 4, "drawn": 0, "lost": 2},
]
```
::: solution
Write `points` as a named function, since it is used twice, and sort with a tuple key with minus signs for the "highest first" parts:

```python
teams = [
    {"team": "Kestrels", "won": 3, "drawn": 1, "lost": 2},
    {"team": "Badgers", "won": 2, "drawn": 4, "lost": 0},
    {"team": "Otters", "won": 3, "drawn": 1, "lost": 2},
    {"team": "Foxes", "won": 4, "drawn": 0, "lost": 2},
]

def points(t):
    return 3 * t["won"] + t["drawn"]

table = sorted(teams, key=lambda t: (-points(t), -t["won"], t["team"]))
for position, t in enumerate(table, start=1):
    print(position, t["team"], points(t))
```

Output:

```text
1 Foxes 12
2 Kestrels 10
3 Otters 10
4 Badgers 10
```

Foxes have $12$ points. Badgers, Kestrels and Otters all have $10$. Among them, `-t["won"]` puts *more* wins first, so Kestrels and Otters ($3$ wins each) come above Badgers ($2$ wins), and the name breaks the tie between Kestrels and Otters. `enumerate(table, start=1)` numbers the positions from $1$. A design point: sorting by `key=points, reverse=True` alone would also put Foxes first, but would leave the three teams on $10$ points in their input order (Kestrels, Badgers, Otters), because the sort is stable — so Badgers would wrongly come above Otters.
:::
:::
