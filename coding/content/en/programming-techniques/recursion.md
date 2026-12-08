Open the folder on your computer where you keep your school work. Inside are some files and some more folders; inside those folders are more files and more folders, and so on, as deep as you like. Now suppose you want to count every file. A loop over the top folder is not enough, because some of the things it finds are folders that need counting too, and they contain folders of their own. How deep do the loops need to go? You cannot know in advance.

There is a neat way out. To count the files in a folder: count the files directly inside it, and for each folder inside it, *count the files in that folder* — by the very same method — and add the results. The method uses itself, on a smaller folder. Because every folder is smaller than the one containing it, the process must eventually reach folders with no folders inside, and then it stops.

A function that calls itself is **recursive**. Recursion is the natural way to handle anything that is made of smaller things of the same kind: folders in folders, lists inside lists, branches of a tree, a problem that splits into smaller copies of itself. In this chapter we see how recursive functions are written, how the computer keeps track of all the unfinished calls, how to prove that a recursive function is correct, and when a loop is the better choice.

## Functions that call themselves {#sec-definition}

The simplest examples come from mathematics, where many definitions are already recursive. The **factorial** of a whole number $n$ is $n! = n \times (n-1) \times \dots \times 2 \times 1$, with $0! = 1$. Look at it another way: $5! = 5 \times 4!$, and $4! = 4 \times 3!$, and so on. So

$$
n! = \begin{cases} 1 & \text{if } n = 0, \\ n \times (n-1)! & \text{if } n \ge 1. \end{cases}
$$ {#eq-factorial}

This definition of $n!$ uses $(n-1)!$, a factorial of a *smaller* number, and it has a separate answer for the smallest case. Translated line by line into Python:

```python
def factorial(n):
    """Return n! for a whole number n >= 0."""
    if n == 0:
        return 1
    return n * factorial(n - 1)

print(factorial(5))
```

Output:

```text
120
```

::: definition Recursive function, base case, recursive case {#def-recursion}
A **recursive function** is a function whose body contains a call to itself. Its body has two kinds of branch:

- a **base case**: an input small enough to answer directly, without a recursive call;
- a **recursive case**: the input is reduced to one or more *smaller* inputs, the function is called on them, and their answers are combined into the answer for the original input.

Every chain of recursive calls must reach a base case after finitely many steps. We say the recursion must make **progress** towards the base case.
:::

In `factorial`, the base case is `n == 0` and the recursive case reduces $n$ to $n - 1$. Since $n$ goes down by one each time and starts at a whole number $n \ge 0$, it must reach $0$.

::: example Counting what is in a box {#ex-count-items}
A desk drawer is modelled as a Python list. Each item is either a string (a thing) or another list (a box, which may contain things and further boxes). Write a recursive function that counts the things, and test it on `["pen", ["ruler", "rubber", ["clip", "clip"]], [], "phone"]`.
::: solution
For each item: if it is a list, count what is inside it with the same function; otherwise it is one thing. The built-in `isinstance(x, list)` tells us whether `x` is a list.

```python
def count_items(box):
    """Return the number of non-list items in box, at any depth."""
    total = 0
    for thing in box:
        if isinstance(thing, list):
            total = total + count_items(thing)
        else:
            total = total + 1
    return total

desk = ["pen", ["ruler", "rubber", ["clip", "clip"]], [], "phone"]
print(count_items(desk))
```

Output:

```text
6
```

Where is the base case? There is no `if` that returns without recursing — but a box containing no lists, such as `[]` or `["clip", "clip"]`, makes no recursive call, because the loop never takes the first branch. Every recursive call is on a box *inside* the current one, which is smaller, so the calls must reach such boxes. This is exactly the file-counting method of the introduction.
:::
:::

## The call stack {#sec-call-stack}

When `factorial(3)` runs, it calls `factorial(2)` and must *wait* for the answer before it can multiply by $3$. Meanwhile `factorial(2)` calls `factorial(1)` and waits, and so on. Several calls of the same function are unfinished at once, each with its own value of `n`. How does Python keep them apart?

Every function call gets its own **stack frame**: a record holding that call's parameters and local variables and the place in the caller to return to. The frames are kept on the **call stack** ([[data-structures/stacks]]): a call pushes a new frame on top, and a `return` pops the top frame and hands its value to the frame below, which carries on from where it stopped. Only the top frame is running; all the frames beneath it are waiting.

We can make this visible by printing a line, indented by the depth of the call, each time a call starts and each time it returns:

```python
def factorial(n, depth=0):
    pad = "    " * depth
    print(pad + "factorial(" + str(n) + ") called")
    if n == 0:
        result = 1
    else:
        result = n * factorial(n - 1, depth + 1)
    print(pad + "factorial(" + str(n) + ") returns " + str(result))
    return result

factorial(3)
```

Output:

```text
factorial(3) called
    factorial(2) called
        factorial(1) called
            factorial(0) called
            factorial(0) returns 1
        factorial(1) returns 1
    factorial(2) returns 2
factorial(3) returns 6
```

The output has two halves. On the way **down** (the *winding* phase), each call makes a smaller call and waits; four frames pile up. On the way **up** (the *unwinding* phase), the base case returns $1$, and each waiting call finishes its multiplication in turn: $1 \times 1 = 1$, $2 \times 1 = 2$, $3 \times 2 = 6$. The multiplications happen in the opposite order to the calls — last in, first out.

::: widget tracer
code: def factorial(n, depth=0): |     pad = "    " * depth |     print(pad + "factorial(" + str(n) + ") called") |     if n == 0: |         result = 1 |     else: |         result = n * factorial(n - 1, depth + 1) |     print(pad + "factorial(" + str(n) + ") returns " + str(result)) |     return result | | factorial(3)
vars: n; depth; result
table: changes
caption: The program above, run by the tracer. Watch the Call stack panel: each call of `factorial` pushes a new frame with its own `n`, and the calls on line 7 wait with no `result` yet. The stack is highest — four `factorial` frames above the main program — when the base case runs. Then each `return` pops the top frame and hands its value to line 7 of the frame below, which finishes its multiplication. Match each step to a line of the printed output.
:::

::: example A call stack diagram {#ex-stack-diagram}
Draw the call stack at its highest point for `to_binary(13)`, where

```python
def to_binary(n):
    """Return the binary digits of a whole number n >= 0, as a string."""
    if n < 2:
        return str(n)
    return to_binary(n // 2) + str(n % 2)

print(to_binary(13), to_binary(40))
```

and say what each frame returns.
::: solution
$13 // 2 = 6$, $6 // 2 = 3$, $3 // 2 = 1$, and $1 < 2$ is a base case. At the highest point the stack holds four frames (top first):

| frame | `n` | waiting to compute | returns |
|---|---|---|---|
| top | 1 | (base case) | `"1"` |
| | 3 | `to_binary(1) + "1"` | `"11"` |
| | 6 | `to_binary(3) + "0"` | `"110"` |
| bottom | 13 | `to_binary(6) + "1"` | `"1101"` |

Output:

```text
1101 101000
```

Each frame adds the *last* binary digit of its own `n` (the remainder) after the digits of `n // 2`, which is why the remainders, read during unwinding, come out in the right order — the reverse of the order in which they were found ([[data-representation]]).
:::
:::

::: example Before and after the recursive call {#ex-mystery}
Predict the output of `mystery(3)`.

```python
def mystery(n):
    if n > 0:
        print(n, end=" ")
        mystery(n - 1)
        print(n, end=" ")

mystery(3)
print()
```
::: solution
The first `print` runs *before* the recursive call, so on the way down: $3, 2, 1$. `mystery(0)` does nothing. The second `print` runs *after* the recursive call returns, so on the way up, in reverse: $1, 2, 3$.

Output:

```text
3 2 1 1 2 3 
```

A rule worth remembering: work done before the recursive call happens in the order of the calls; work done after it happens in reverse order.
:::
:::

::: quiz
How many frames for `factorial` are on the call stack at the moment `factorial(5)` reaches its base case?
- [ ] $5$
- [x] $6$
- [ ] $1$
- [ ] $120$
::: solution
The calls are `factorial(5)`, `(4)`, `(3)`, `(2)`, `(1)` and `(0)`: six frames, all unfinished until `factorial(0)` returns. In general `factorial(n)` needs $n + 1$ frames, so its memory use grows in proportion to $n$.
:::
:::

## Why recursion works: proof by induction {#sec-induction}

Tracing a recursive call all the way down is useful for small inputs, but it is not how to *convince yourself* that a recursive function is correct for every input. The right tool is **mathematical induction**, and it matches recursion perfectly.

::: theorem Correctness of a recursive function {#thm-induction}
Suppose a recursive function $f$ on whole numbers satisfies:

1. **(Base)** $f$ gives the correct answer for every base case;
2. **(Step)** for every other input $n$, $f$ calls itself only on smaller whole numbers, and *if* those calls return correct answers, then $f$ combines them into the correct answer for $n$.

Then $f(n)$ returns the correct answer for every whole number $n$ it accepts. The same holds for inputs such as lists or strings, with "smaller" meaning shorter or less deeply nested.
:::

::: proof
Suppose some input gives a wrong answer, and let $n$ be the *smallest* such input. It is not a base case, by (Base). So $f(n)$ calls itself only on inputs smaller than $n$, and since $n$ was the smallest input with a wrong answer, those calls all return correct answers. But then (Step) says $f(n)$ is correct — a contradiction. So no input gives a wrong answer. The same argument shows that $f(n)$ finishes: if some input ran for ever, the smallest such input would only call smaller inputs, which all finish.
:::

The theorem turns the frightening question "what do all those nested calls do?" into two small questions that you check once. In particular, in the step you are allowed to **trust** that the recursive call does its job. This is sometimes called the *recursive leap of faith*, but it is not faith: it is induction.

::: example Proving factorial correct {#ex-prove-factorial}
Use [[#thm-induction]] to prove that `factorial(n)` returns $n!$ for every whole number $n \ge 0$.
::: solution
**Base.** For $n = 0$ the function returns $1$, and $0! = 1$. Correct.

**Step.** Let $n \ge 1$. The function calls `factorial(n - 1)`, a smaller whole number $\ge 0$. Assume that call returns $(n-1)!$. The function then returns $n \times (n-1)! = n \times (n-1) \times \dots \times 1 = n!$. Correct.

By the theorem, `factorial(n)` returns $n!$ for every $n \ge 0$. Notice that we never traced a single call: we checked the base case and one step.
:::
:::

This gives a checklist for writing any recursive function, which is the same three questions as the proof.

::: algorithm Writing a recursive function {#alg-write-recursive}
```text
1. Base case:   For which smallest inputs is the answer obvious? Return it directly.
2. Reduction:   How can a larger input be made smaller (n - 1, n // 2, the rest of a list,
                the inside of a box)? Check that repeated reduction always reaches a base case.
3. Combination: Assuming the recursive call returns the right answer for the smaller input,
                how do you build the answer for the whole input?
Then test on the base case and on one or two inputs just above it.
```
:::

::: example A palindrome checker {#ex-palindrome}
Use [[#alg-write-recursive]] to write `is_palindrome(word)`, which returns whether a word reads the same backwards.
::: solution
**Base case:** a word of length $0$ or $1$ is a palindrome. **Reduction:** remove the first and last letters, giving `word[1:-1]`, two characters shorter, so lengths keep falling until they are $0$ or $1$. **Combination:** the word is a palindrome exactly when its first and last letters are equal *and* the middle part is a palindrome; if the ends differ we can answer `False` at once.

```python
def is_palindrome(word):
    """Return True if word reads the same forwards and backwards."""
    if len(word) <= 1:
        return True
    if word[0] != word[-1]:
        return False
    return is_palindrome(word[1:-1])

print(is_palindrome("racecar"), is_palindrome("level"), is_palindrome("recursion"))
```

Output:

```text
True True False
```

The second `if` is a second base case: a word whose ends differ is answered without recursing. Functions often have more than one base case; what matters is that every chain of calls reaches one of them.
:::
:::

::: warning Missing or unreachable base cases
If the base case is missing, or the reduction can jump *past* it, the calls never stop. Python does not let the call stack grow for ever: by default it allows about $1000$ frames, and then raises `RecursionError`.

```python
def countdown(n):
    if n == 0:
        print("Lift off!")
    else:
        print(n)
        countdown(n - 2)

countdown(4)
countdown(3)
```

Output:

```text
4
2
Lift off!
3
1
-1
-3
...
RecursionError: maximum recursion depth exceeded
```

`countdown(4)` works, because $4, 2, 0$ hits the base case. `countdown(3)` goes $3, 1, -1, \dots$ and steps *over* $0$. The fix is a base case that cannot be missed, such as `if n <= 0:`. When you see `RecursionError`, ask the two questions of [[#alg-write-recursive]]: is there a base case, and does every reduction get closer to it?
:::

## Many calls: the Fibonacci numbers {#sec-fibonacci}

Some recursive functions call themselves more than once. The Fibonacci numbers $0, 1, 1, 2, 3, 5, 8, 13, \dots$ are defined by $F_0 = 0$, $F_1 = 1$ and $F_n = F_{n-1} + F_{n-2}$ for $n \ge 2$, and the definition becomes a function at once:

```python
def fib(n):
    """Return the nth Fibonacci number, n >= 0."""
    if n < 2:
        return n
    return fib(n - 1) + fib(n - 2)

print([fib(n) for n in range(10)])
```

Output:

```text
[0, 1, 1, 2, 3, 5, 8, 13, 21, 34]
```

(The square brackets around a `for` build a list of the results; this *list comprehension* is explained in [[programming-techniques/higher-order-functions]].) By [[#thm-induction]] the function is correct: both base cases are right, and if `fib(n - 1)` and `fib(n - 2)` are correct, their sum is $F_n$. But it is *slow*, and the reason is easiest to see in a picture of all the calls.

::: widget graph
nodes: fib(4)@4,3; fib(3)@2,2; fib(2) b@6,2; fib(2) a@1,1; fib(1) a@3,1; fib(1) b@0,0; fib(0) a@2,0; fib(1) c@5,1; fib(0) b@7,1
edges: fib(4)-fib(3); fib(4)-fib(2) b; fib(3)-fib(2) a; fib(3)-fib(1) a; fib(2) a-fib(1) b; fib(2) a-fib(0) a; fib(2) b-fib(1) c; fib(2) b-fib(0) b
algorithm: dfs
start: fib(4)
caption: The **call tree** of `fib(4)`: each node is one call, and its children are the calls it makes. Step through the depth-first search and you follow the program exactly: calls start in the order they are discovered and return in the order they finish. `fib(2)` is computed twice (marked a and b) and `fib(1)` three times. There are $9$ calls to produce the answer $3$.
:::

Counting the calls tells the story. If $C(n)$ is the number of calls made by `fib(n)`, then $C(0) = C(1) = 1$ and $C(n) = 1 + C(n-1) + C(n-2)$. That gives $1, 1, 3, 5, 9, 15, 25, 41, 67, 109, 177$ for $n = 0$ to $10$; $C(20) = 21\,891$ and $C(30) = 2\,692\,537$. The number of calls grows like the Fibonacci numbers themselves, roughly multiplying by $1.6$ every time $n$ goes up by one: **exponential** growth. The same small values are recomputed again and again. A loop that keeps the last two numbers does the job with $n$ additions, and [[programming-techniques/efficiency-in-practice]] shows how to keep the recursive version but remember answers already computed.

::: quiz
How many calls does `fib(5)` make in total, including the first one?
- [ ] $5$
- [ ] $9$
- [x] $15$
- [ ] $8$
::: solution
$C(5) = 1 + C(4) + C(3) = 1 + 9 + 5 = 15$. You can check it by drawing the call tree: the tree of `fib(4)` (9 calls) and the tree of `fib(3)` (5 calls) hang below the root.
:::
:::

## Recursion or a loop? {#sec-recursion-or-loop}

Anything a recursive function computes can also be computed with loops (and, if necessary, a stack of your own). So which should you use?

::: example The same sum, two ways {#ex-sum-two-ways}
Write the sum $1 + 2 + \dots + n$ recursively and with a loop, and try both on $n = 100$ and $n = 5000$.
::: solution
```python
def total(n):
    if n == 0:
        return 0
    return n + total(n - 1)

def total_loop(n):
    result = 0
    for k in range(1, n + 1):
        result = result + k
    return result

print(total(100), total_loop(100))
print(total_loop(5000))
print(total(5000))
```

Output:

```text
5050 5050
12502500
Traceback (most recent call last):
  ...
RecursionError: maximum recursion depth exceeded
```

Both are correct, but the recursive version needs one frame per number, and $5000$ frames are more than Python allows. The loop uses a fixed amount of memory however large $n$ is.
:::
:::

The comparison generalises:

| | recursion | iteration |
|---|---|---|
| fits naturally | data or problems that nest or branch: folders, nested lists, trees, divide and conquer | a straight walk through a range or a sequence |
| memory | one stack frame per unfinished call; depth limited (about 1000 in Python) | usually fixed |
| speed | each call has some overhead; repeated sub-calls can be very costly | usually a little faster |
| correctness argument | induction, matching the code's shape | a loop invariant ([[algorithms-1]]) |

Use a loop when the problem is a simple repetition — counting, summing, walking along a list. Use recursion when the *data* or the *problem* is recursive: when a loop would need an unknown number of nested loops (the folders of the introduction), or when a problem splits into smaller copies of itself, as in merge sort and quicksort ([[algorithms-2/divide-and-conquer]], [[algorithms-2/quicksort]]). In those cases the recursive version is shorter, clearer and far easier to prove correct, and its depth is usually small: a balanced split of a million items is only about $20$ levels deep.

::: example Fast powers by halving {#ex-fast-power}
Compute $x^n$ using $x^n = (x^{n/2})^2$ for even $n$ and $x^n = (x^{(n-1)/2})^2 \times x$ for odd $n$. How deep does the recursion go for $2^{10}$?
::: solution
**Base:** $x^0 = 1$. **Reduction:** $n$ becomes $n // 2$, so it reaches $0$. **Combination:** square the half-power, and multiply by $x$ once more if $n$ is odd.

```python
def power(x, n):
    """Return x to the power n, for a whole number n >= 0."""
    if n == 0:
        return 1
    half = power(x, n // 2)
    if n % 2 == 0:
        return half * half
    return half * half * x

print(power(2, 10), power(3, 13))
```

Output:

```text
1024 1594323
```

`power(2, 10)` calls `power(2, 5)`, then `(2, 2)`, `(2, 1)`, `(2, 0)`: five calls deep, against ten multiplications for the loop `x * x * …`. Because $n$ halves each time, the depth grows like $\log_2 n$; $x^{1\,000\,000}$ needs only about $21$ calls. Note that the function calls itself only *once* and stores the result in `half`: writing `power(x, n // 2) * power(x, n // 2)` would be correct but would double the work at every level, wiping out the gain.
:::
:::

::: history
Recursive definitions are old in mathematics — the Fibonacci rule is from Leonardo of Pisa's *Liber Abaci* of 1202, and induction was used by Pascal and others in the seventeenth century — but recursion in programming arrived in 1960. That year John McCarthy published "Recursive functions of symbolic expressions and their computation by machine", describing LISP, a language built around recursive functions, and the report on ALGOL 60 allowed procedures to call themselves. Making this work needed a call stack in which each call has its own frame, an idea developed for ALGOL compilers by Edsger Dijkstra among others. Some early machines and languages, including the first versions of FORTRAN, had no such stack and could not run recursive programs at all. The Tower of Hanoi puzzle in the exercises was published by the French mathematician Édouard Lucas in 1883; it has become the classic example of a problem that is hard to solve with loops and short to solve recursively.
:::

## Where this leads

Recursion is everywhere in what follows. [[programming-techniques/debugging-strategies]] shows how to read the long tracebacks that recursive programs produce. [[programming-techniques/efficiency-in-practice]] rescues the slow Fibonacci function with caching. In [[data-structures/trees]] and [[data-structures/binary-search-trees]] nearly every operation is recursive, because a tree is made of smaller trees; [[algorithms-2/divide-and-conquer]] builds merge sort and binary search this way, [[algorithms-2/tree-traversal]] and [[algorithms-2/graph-search]] use recursion and explicit stacks side by side, and [[algorithms-2/dynamic-programming]] turns recursive definitions with repeated sub-problems into fast tables.

::: summary
- A **recursive function** calls itself. It needs a **base case** answered directly and a **recursive case** that reduces the input to smaller inputs and combines their answers.
- Every chain of calls must make **progress** to a base case; otherwise Python raises `RecursionError` after about $1000$ frames.
- Each call has its own **stack frame**; calls push frames and returns pop them, so work after the recursive call happens in reverse order.
- A recursive function is proved correct by **induction**: check the base cases, then check one step assuming the smaller calls are correct.
- Functions that call themselves more than once can repeat work exponentially, as `fib` does; halving the input, as in fast powers, gives very shallow recursion.
- Use loops for straight repetition; use recursion for nested or branching data and divide-and-conquer problems.
:::

## Exercises

::: exercise Sum of digits {level=1 check="10"}
Write a recursive function `digit_sum(n)` that returns the sum of the decimal digits of a whole number $n \ge 0$, using `n % 10` (the last digit) and `n // 10` (the rest). Say what its base case is, and find `digit_sum(2026)`. (Enter the value.)
::: solution
**Base case:** a number below $10$ is a single digit, so its digit sum is the number itself. **Recursive case:** the last digit plus the digit sum of the rest.

```python
def digit_sum(n):
    if n < 10:
        return n
    return n % 10 + digit_sum(n // 10)

print(digit_sum(2026))
```

Output:

```text
10
```

$6 + \text{digit\_sum}(202) = 6 + 2 + \text{digit\_sum}(20) = 6 + 2 + 0 + 2 = 10$.
:::
:::

::: exercise Predict the output {level=1}
What does `echo("abc")` print?

```python
def echo(s):
    if s == "":
        return
    echo(s[1:])
    print(s[0], end="")

echo("abc")
print()
```
::: solution
The `print` comes *after* the recursive call, so the letters are printed during unwinding, in reverse order of the calls: the call on `"c"` prints first, then `"bc"` prints `b`, then `"abc"` prints `a`.

Output:

```text
cba
```

The function prints a string backwards.
:::
:::

::: exercise Spot the problem {level=1}
Each function is meant to return $1 + 2 + \dots + n$ for $n \ge 1$. Say what is wrong with each.

(a) `def s(n): return n + s(n - 1)`
(b) `def s(n): return 1 if n == 1 else n + s(n)`
(c) `def s(n): return 0 if n == 0 else n + s(n + 1)`
::: solution
(a) There is no base case: the calls go $n, n-1, \dots, 0, -1, \dots$ until `RecursionError`. (b) The base case is right but there is no progress: `s(n)` calls `s(n)` with the same argument for ever. (c) The base case exists but the reduction moves *away* from it ($n + 1$), so it is never reached. Each breaks one part of [[#alg-write-recursive]].
:::
:::

::: exercise How deep? {level=2 check="5"}
For the function `power` of [[#ex-fast-power]], list the calls made by `power(3, 13)` and give the largest number of `power` frames on the call stack at once. (Enter that number.)
::: solution
$n$ goes $13 \to 6 \to 3 \to 1 \to 0$, so the calls are `power(3, 13)`, `power(3, 6)`, `power(3, 3)`, `power(3, 1)` and `power(3, 0)`, all on the stack together when the base case is reached: **5** frames. Unwinding: `power(3, 0)` returns $1$; `power(3, 1)` returns $1 \cdot 1 \cdot 3 = 3$; `power(3, 3)` returns $3 \cdot 3 \cdot 3 = 27$; `power(3, 6)` returns $27 \cdot 27 = 729$; `power(3, 13)` returns $729 \cdot 729 \cdot 3 = 1\,594\,323$, which matches the output in the example.
:::
:::

::: exercise Count the calls {level=2 check="25"}
Using $C(n) = 1 + C(n-1) + C(n-2)$ with $C(0) = C(1) = 1$, find how many calls `fib(6)` makes. Then check your answer by adding a global counter to `fib` and running it. (Enter the number of calls.)
::: solution
$C(2) = 3$, $C(3) = 5$, $C(4) = 9$, $C(5) = 15$, $C(6) = 1 + 15 + 9 = 25$.

```python
calls = 0

def fib(n):
    global calls
    calls = calls + 1
    if n < 2:
        return n
    return fib(n - 1) + fib(n - 2)

print(fib(6), calls)
```

Output:

```text
8 25
```

(A global counter is acceptable here because it is a temporary measuring tool, not part of the program's design.) $25$ calls to compute $F_6 = 8$; a loop needs $5$ additions.
:::
:::

::: exercise Write it recursively {level=2}
Write a recursive function `largest(xs)` that returns the largest number in a non-empty list without using `max`. Use the idea: the largest of a list is the larger of its first element and the largest of the rest. Prove it correct by induction on the length of the list.
::: solution
```python
def largest(xs):
    """Return the largest item of a non-empty list of numbers."""
    if len(xs) == 1:
        return xs[0]
    rest = largest(xs[1:])
    if xs[0] > rest:
        return xs[0]
    return rest

print(largest([4, 17, 9, 17, 2]), largest([-5]), largest([-3, -8, -1]))
```

Output:

```text
17 -5 -1
```

**Base:** a list of length $1$ has its only element as its largest, which is returned. **Step:** for length $k \ge 2$, the call is on `xs[1:]`, of length $k - 1 \ge 1$, so the precondition holds; assume it returns the largest of the rest. The largest of the whole list is either the first element or the largest of the rest, whichever is bigger, and that is what is returned. By induction the function is correct for every non-empty list. (Slicing copies the list, so this version is slow for long lists; it shows the idea rather than the best way to find a maximum.)
:::
:::

::: exercise Deepest box {level=2 check="3"}
Write a recursive function `depth(box)` that returns how deeply boxes are nested in a list like the desk of [[#ex-count-items]]: a list with no lists inside has depth $1$, and otherwise the depth is $1$ more than the deepest list inside. What is the depth of the desk `["pen", ["ruler", "rubber", ["clip", "clip"]], [], "phone"]`? (Enter the depth.)
::: solution
```python
def depth(box):
    """Return the nesting depth of a list (a list with no lists inside has depth 1)."""
    deepest = 0
    for thing in box:
        if isinstance(thing, list):
            deepest = max(deepest, depth(thing))
    return 1 + deepest

desk = ["pen", ["ruler", "rubber", ["clip", "clip"]], [], "phone"]
print(depth(desk), depth([]), depth([[[[]]]]))
```

Output:

```text
3 1 4
```

The desk contains a box containing a box: depth $3$. The base case is again hidden in the loop: a list with no lists inside makes no recursive calls and returns $1 + 0 = 1$.
:::
:::

::: exercise The Tower of Hanoi {level=3 check="31"}
Three pegs; $n$ discs of different sizes start on peg A, largest at the bottom. Move them all to peg C, one disc at a time, never putting a larger disc on a smaller one. To move $n$ discs from A to C: move $n - 1$ discs from A to B (using C as the spare), move the largest disc from A to C, then move the $n - 1$ discs from B to C (using A). Write `hanoi(n, source, target, spare)` that prints every move and returns the number of moves. How many moves are needed for $5$ discs? Prove by induction that $n$ discs take $2^n - 1$ moves. (Enter the number of moves for 5 discs.)
::: solution
```python
def hanoi(n, source, target, spare):
    """Print the moves for n discs from source to target; return how many."""
    if n == 0:
        return 0
    moves = hanoi(n - 1, source, spare, target)
    print("move disc", n, "from", source, "to", target)
    moves = moves + 1
    moves = moves + hanoi(n - 1, spare, target, source)
    return moves

print(hanoi(2, "A", "C", "B"))
```

Output:

```text
move disc 1 from A to B
move disc 2 from A to C
move disc 1 from B to C
3
```

For $5$ discs the function prints $31$ moves and returns `31`.

**Proof.** Let $M(n)$ be the number of moves. $M(0) = 0 = 2^0 - 1$. For $n \ge 1$, $M(n) = M(n-1) + 1 + M(n-1) = 2M(n-1) + 1$. Assuming $M(n-1) = 2^{n-1} - 1$, we get $M(n) = 2(2^{n-1} - 1) + 1 = 2^n - 1$. So $M(5) = 31$. With $64$ discs — the number in Lucas's legend — that is $2^{64} - 1 \approx 1.8 \times 10^{19}$ moves: at one move a second, about $585$ billion years.
:::
:::

::: exercise Recursion to loop {level=3}
Rewrite `to_binary` from [[#ex-stack-diagram]] without recursion, using a `while` loop. Check that both versions agree for every $n$ from $0$ to $1000$. Which version do you find clearer, and why?
::: solution
```python
def to_binary(n):
    if n < 2:
        return str(n)
    return to_binary(n // 2) + str(n % 2)

def to_binary_loop(n):
    if n == 0:
        return "0"
    digits = ""
    while n > 0:
        digits = str(n % 2) + digits
        n = n // 2
    return digits

ok = True
for n in range(1001):
    if to_binary(n) != to_binary_loop(n):
        ok = False
print(ok, to_binary_loop(13))
```

Output:

```text
True 1101
```

The loop finds the remainders from the last digit to the first, so it must put each new digit at the **front** (`str(n % 2) + digits`); the recursive version gets this order for free from unwinding. The loop also needs a special case for $0$. Many people find the recursive version clearer because it says what binary *is* ("the digits of `n // 2`, then the last digit"); the loop is better for very large numbers only in theory, since even a 300-digit number has only about 1000 binary digits. Either answer is fine with a reason.
:::
:::
