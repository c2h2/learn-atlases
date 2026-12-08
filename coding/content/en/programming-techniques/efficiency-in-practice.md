You write a function that checks whether any two students in a list share the same ID number. On your class of 30 it answers instantly. The school asks you to run it on every student who has ever been registered — 8,000 records — and it takes about a second and a half. That is fine. Then the exam board wants to run it on 500,000 entries. How long will it take? Ten times longer? A hundred times? The honest answer, for the program we will look at first, is about *four thousand* times longer: well over an hour and a half. A different program, of about the same length and just as easy to write, does the same job on 500,000 entries in well under a second.

Most of the time you should not worry about speed: a clear, correct program that takes a tenth of a second is perfect. But programs meet bigger data than their authors expected, and then the difference between a good and a poor approach is not a few percent; it is the difference between a second and a day. This chapter is about efficiency **in practice**: measuring how long programs take, predicting how the time grows with the size of the input by counting operations, spotting the nested loops and hidden loops that make programs slow, and speeding them up with sets, dictionaries, caching and better algorithms. The theory behind it — Big-O notation — is the subject of [[algorithms-2/big-o-notation]]; here we build the intuition and the habits.

## Measuring time {#sec-measuring}

The direct way to find out how fast a program is, is to time it. Python's `time.perf_counter()` returns a reading from a precise clock; subtract two readings to get the time between them, in seconds.

::: example Timing two duplicate checkers {#ex-timing}
Time two functions that check a list for duplicates — one compares every pair of items, the other remembers the items it has seen in a set — on lists of $1000$, $2000$, $4000$ and $8000$ different numbers.
::: solution
```python
import random
import time

def has_duplicates_slow(items):
    """Return True if any value appears twice (compares every pair)."""
    for i in range(len(items)):
        for j in range(i + 1, len(items)):
            if items[i] == items[j]:
                return True
    return False

def has_duplicates_fast(items):
    """Return True if any value appears twice (remembers values in a set)."""
    seen = set()
    for item in items:
        if item in seen:
            return True
        seen.add(item)
    return False

random.seed(1)
for n in [1000, 2000, 4000, 8000]:
    ids = random.sample(range(10 ** 9), n)       # n different numbers: the worst case
    start = time.perf_counter()
    has_duplicates_slow(ids)
    slow = time.perf_counter() - start
    start = time.perf_counter()
    has_duplicates_fast(ids)
    fast = time.perf_counter() - start
    print(n, f"{slow:.3f}", f"{fast:.5f}")
```

Output (one run on one computer; your times will be different):

```text
1000 0.024 0.00013
2000 0.090 0.00028
4000 0.384 0.00041
8000 1.439 0.00143
```

Look at how the times *grow*, not at the times themselves. Each time $n$ doubles, the slow version takes about **four** times as long ($0.024 \to 0.090 \to 0.384 \to 1.439$). The fast version takes roughly **twice** as long (the smallest times are noisy). The lists contain no duplicates, which is the worst case for both: neither can stop early.
:::
:::

Timings are useful but untidy. They depend on the computer, on what else it is doing, and on luck: run the same program twice and the times differ a little. Good practice is to time several runs and take the smallest (the `timeit` module does this automatically), to time *growing* inputs rather than one size, and to compare versions on the same machine in the same run. The most informative experiment is the one above: **double the input and see what happens to the time.**

## Counting operations {#sec-counting}

To predict times instead of just measuring them, count the basic operations the program performs — comparisons, additions, list look-ups — as a formula in $n$, the size of the input. Each operation takes roughly constant time, so the count tells us how the time grows.

::: example Counting comparisons {#ex-count-pairs}
How many times does `has_duplicates_slow` compare two items on a list of $n$ different numbers? Check your formula with a counter.
::: solution
When `i` is $0$, `j` runs from $1$ to $n - 1$: $n - 1$ comparisons. When `i` is $1$: $n - 2$. And so on, down to $0$ when `i` is $n - 1$. The total is

$$
(n-1) + (n-2) + \dots + 1 + 0 = \frac{n(n-1)}{2}.
$$

```python
def count_pair_checks(n):
    checks = 0
    for i in range(n):
        for j in range(i + 1, n):
            checks = checks + 1
    return checks

for n in [10, 100, 1000, 2000]:
    print(n, count_pair_checks(n), n * (n - 1) // 2)
```

Output:

```text
10 45 45
100 4950 4950
1000 499500 499500
2000 1999000 1999000
```

For large $n$ the count is close to $n^2/2$. Doubling $n$ multiplies $n^2$ by $4$, which is exactly the factor of four in the timings. For $n = 500\,000$ the count is about $1.25 \times 10^{11}$, roughly $4000$ times the count for $8000$ — so the slow version would take about $4000 \times 1.4$ s, around an hour and a half.
:::
:::

The fast version makes one pass through the list, doing a set look-up and a set insertion for each item: about $2n$ operations. Its time grows in proportion to $n$.

::: definition Growth rate {#def-growth}
The **growth rate** (or **time complexity**) of an algorithm describes how the number of basic operations grows as the input size $n$ grows, ignoring constant factors. An algorithm is **linear**, written $O(n)$, if the count grows in proportion to $n$; **quadratic**, $O(n^2)$, if it grows in proportion to $n^2$; **logarithmic**, $O(\log n)$, if it grows like $\log_2 n$, the number of times $n$ can be halved; and **constant**, $O(1)$, if it does not depend on $n$ at all.
:::

::: theorem The doubling rule {#thm-doubling}
When the input size doubles, the running time of an $O(1)$ algorithm stays about the same, of an $O(\log n)$ algorithm increases by about a constant amount, of an $O(n)$ algorithm about doubles, and of an $O(n^2)$ algorithm about quadruples. More generally, an $O(n^k)$ algorithm takes about $2^k$ times as long.
:::

::: proof
If the time is about $c \cdot n^k$ for some constant $c$, then with input $2n$ it is $c \cdot (2n)^k = 2^k \cdot c \cdot n^k$, which is $2^k$ times the original. For $k = 0, 1, 2$ this gives the factors $1$, $2$ and $4$. If the time is about $c \log_2 n$, then $c \log_2(2n) = c(\log_2 n + 1) = c \log_2 n + c$: a fixed increase of $c$, whatever $n$ is.
:::

The doubling rule works in both directions: it predicts how long a bigger input will take, and from two timed runs it tells you the growth rate of a program you have not analysed. Use the figure to see how differently the growth rates behave.

::: widget plot
f: x; x*log(x, 2); x^2/2
x: 1, 64
y: 0, 600
labels: $n$; $n \log_2 n$; $n^2/2$
caption: Operation counts for a linear algorithm, an $n \log n$ algorithm (a good sort) and the pair-comparing quadratic one. For small $n$ the differences hardly matter. By $n = 64$ the quadratic count is already $2048$, off the top of the graph — and at $n = 1\,000\,000$ it is half a trillion, against twenty million for $n \log_2 n$.
:::

::: quiz
A program takes 2 seconds on 10,000 items and 8 seconds on 20,000 items. About how long will it take on 80,000 items?
- [ ] 16 seconds
- [ ] 32 seconds
- [x] 128 seconds
- [ ] 64 seconds
::: solution
Doubling the input multiplied the time by $4$, so the program is quadratic. From $20\,000$ to $80\,000$ is two more doublings: $8 \times 4 \times 4 = 128$ seconds. A linear program would have gone from $8$ to $32$ seconds.
:::
:::

## Hidden loops {#sec-hidden}

A nested loop is easy to see. More dangerous is a loop you cannot see, inside a built-in operation. Many innocent-looking operations on lists look at every item:

| operation | what it does | cost for a list of $n$ |
|---|---|---|
| `x in xs` | checks items one by one until it finds `x` | up to $n$ comparisons |
| `xs.index(x)`, `xs.count(x)`, `xs.remove(x)` | search through the list | up to $n$ |
| `xs.insert(0, x)`, `xs.pop(0)` | shift every other item along | $n$ moves |
| `min(xs)`, `max(xs)`, `sum(xs)` | look at every item | $n$ |
| `sorted(xs)` | sorts | about $n \log_2 n$ comparisons |
| `xs[i]`, `xs.append(x)`, `xs.pop()` | go straight to a position, or to the end | constant |

None of these is slow *on its own*. The trouble starts when one of them sits inside a loop that runs $n$ times: the result is $n \times n$ work, a quadratic program that looks linear.

::: example Checking against a list {#ex-banned}
A game must check each of $20\,000$ new usernames against a list of $20\,000$ banned names. Compare looking each name up in the list with looking it up in a set.
::: solution
```python
import time

names = ["user" + str(i) for i in range(20000)]
banned_list = ["user" + str(i) for i in range(0, 40000, 2)]
banned_set = set(banned_list)

start = time.perf_counter()
count = 0
for name in names:
    if name in banned_list:
        count = count + 1
print("list:", count, f"{time.perf_counter() - start:.3f} s")

start = time.perf_counter()
count = 0
for name in names:
    if name in banned_set:
        count = count + 1
print("set: ", count, f"{time.perf_counter() - start:.3f} s")
```

Output (one run; times vary):

```text
list: 10000 3.935 s
set:  10000 0.004 s
```

The loops are identical; only the type of `banned` differs. With a list, each `in` scans up to $20\,000$ names, and the name is missing half the time, so it scans them *all*: hundreds of millions of string comparisons in total. With a set, each `in` takes about the same short time however large the set is. Both find the same $10\,000$ banned names; one is about a thousand times faster.
:::
:::

::: warning Building lists with `not in`
A common pattern for removing repeats is

```text
unique = []
for x in items:
    if x not in unique:
        unique.append(x)
```

It is correct and keeps the original order, but `x not in unique` is a hidden loop over a growing list, so the whole thing is quadratic. Keep a set alongside the list for the membership test (`seen = set()`; `if x not in seen: seen.add(x); unique.append(x)`), or, if order does not matter, write `set(items)`. Similarly, `xs.pop(0)` in a loop to process a queue is quadratic; `collections.deque` has a `popleft` that takes constant time ([[data-structures/queues]]).
:::

## Sets and dictionaries {#sec-sets}

Why is `x in some_set` fast? A set (and a dictionary, which is a set of keys each with a value) is stored as a **hash table** ([[data-structures/hash-tables]]). A **hash function** turns the value into a number that says where in a table to put it, so looking it up later means computing the same number and going straight there, instead of searching. On average a look-up, insertion or deletion takes **constant** time, $O(1)$, whatever the size of the set.

That gives a general recipe for speeding up programs: **if a loop repeatedly searches a list, put the items in a set or dictionary once, before the loop.** Building the set costs one pass, $O(n)$; after that each search is $O(1)$.

::: example Finding pairs that add up to a total {#ex-pairs}
A shop wants every pair of prices in a list that add up to exactly £20 (for a "two for £20" offer). Write a quadratic version and a linear version.
::: solution
The quadratic version tries every pair. The linear version walks through the list once, and for each price `p` asks: have I already seen the price that would complete the pair, `20 - p`? A set of the prices seen so far answers that in constant time.

```python
def pairs_slow(prices, target):
    """Return the pairs of prices (in list order) that add up to target."""
    found = []
    for i in range(len(prices)):
        for j in range(i + 1, len(prices)):
            if prices[i] + prices[j] == target:
                found.append((prices[i], prices[j]))
    return found

def pairs_fast(prices, target):
    """The same pairs, using a set of the prices seen so far."""
    found = []
    seen = set()
    for p in prices:
        if target - p in seen:
            found.append((target - p, p))
        seen.add(p)
    return found

prices = [12, 7, 3, 18, 5, 9, 15, 1, 8, 11]
print(pairs_slow(prices, 20))
print(pairs_fast(prices, 20))
```

Output:

```text
[(12, 8), (5, 15), (9, 11)]
[(5, 15), (12, 8), (9, 11)]
```

The same three pairs, found in a different order: the fast version reports a pair when it reaches the *second* price of the pair. The slow version makes $10 \times 9 / 2 = 45$ checks; the fast one makes $10$ look-ups. (If the same price can appear twice, the problem needs a little more care — a dictionary of counts instead of a set.)
:::
:::

Dictionaries do the same for **counting** and **grouping**. Counting how often each word appears in a text with `text_words.count(w)` for each distinct word is quadratic; one pass that adds one to `counts[w]` in a dictionary is linear ([[python-2/dictionaries]]).

## Caching: remembering answers {#sec-caching}

Some programs are slow not because of a bad loop but because they compute the same thing again and again. The recursive Fibonacci function of [[programming-techniques/recursion#sec-fibonacci]] is the classic case: `fib(32)` makes over seven million calls, because `fib(30)`, `fib(29)` and the rest are recomputed many times over.

::: definition Memoisation {#def-memo}
**Memoisation** (or **caching**) is storing the result of a function call the first time it is computed, in a dictionary keyed by the arguments, and returning the stored result whenever the function is called again with the same arguments. It is correct only for **pure** functions — functions whose result depends only on their arguments and that have no side effects ([[programming-techniques/structured-programming#def-interface]]).
:::

::: example Fibonacci with a memory {#ex-memo}
Memoise `fib` by hand with a dictionary, and then with Python's `functools.cache`. Compare the times for `fib(32)`.
::: solution
```python
import time
from functools import cache

def fib(n):
    if n < 2:
        return n
    return fib(n - 1) + fib(n - 2)

memo = {}

def fib_memo(n):
    if n in memo:
        return memo[n]
    if n < 2:
        result = n
    else:
        result = fib_memo(n - 1) + fib_memo(n - 2)
    memo[n] = result
    return result

@cache
def fib_cached(n):
    if n < 2:
        return n
    return fib_cached(n - 1) + fib_cached(n - 2)

for f in [fib, fib_memo, fib_cached]:
    start = time.perf_counter()
    answer = f(32)
    print(f.__name__, answer, f"{time.perf_counter() - start:.4f} s")
```

Output (one run; times vary):

```text
fib 2178309 0.7785 s
fib_memo 2178309 0.0000 s
fib_cached 2178309 0.0001 s
```

With the memo, each value from `fib_memo(0)` to `fib_memo(32)` is computed once and then looked up, so there are only $63$ calls instead of over $7$ million: the exponential algorithm has become linear. The line `@cache` is a **decorator**: it is shorthand for `fib_cached = cache(fib_cached)`, where `cache` is a higher-order function ([[programming-techniques/higher-order-functions]]) that takes a function and returns a memoised version of it. Notice that the recursive calls inside `fib_cached` go to the memoised version too, which is why it works.
:::
:::

Caching trades **memory for time**: the dictionary grows with every new argument. That is usually a good trade, but a cache of every call of a function with millions of different arguments can fill the memory; `functools.lru_cache(maxsize=1000)` keeps only the most recently used results. Turning a recursive definition with repeated sub-problems into a cache or a table is the heart of **dynamic programming** ([[algorithms-2/dynamic-programming]]).

## Better algorithms {#sec-algorithms}

Sets and caches are tools for the programs you have. Sometimes the bigger win is a different algorithm. The classic example is searching: in a sorted list, **binary search** looks at the middle item and throws away the half that cannot contain the target, so it needs at most about $\log_2 n$ looks — $20$ for a million items — where a linear search may need $n$ ([[algorithms-1]]).

::: widget searcher
list: 3; 7; 12; 18; 23; 31; 38; 45; 52; 60; 67; 74; 81; 88; 95; 99
target: 88
method: both
caption: Linear search and binary search for the same target in a sorted list of 16 numbers. Count the looks each one needs: linear search walks from the start, while binary search halves the remaining range each time and needs at most 5 looks here ($2^4 = 16$). Try a target that is not in the list, and one near the start where linear search wins.
:::

Similarly, sorting by comparing every pair (as bubble sort roughly does) is $O(n^2)$, while merge sort and Python's built-in `sorted` are $O(n \log n)$ ([[algorithms-2/divide-and-conquer]]). And sorting can itself be a speed-up: after sorting, equal items are next to each other, so duplicates can be found with one pass comparing neighbours — $O(n \log n)$ in total, much better than comparing all pairs.

::: algorithm Making a program faster {#alg-speed-up}
```text
1. Make it correct and clear first, with tests.
2. Measure: time it on realistic, growing inputs. Is it actually too slow? If not, stop.
3. Find where the time goes: time the parts, or use a profiler (python3 -m cProfile prog.py).
4. In the slow part, look for:
     nested loops over the data                → can one loop and a set/dictionary replace them?
     a search (in, index, count) inside a loop → build a set or dictionary once, before the loop
     the same pure computation repeated        → cache the results
     work done again on every pass of a loop   → move it out of the loop
     a quadratic algorithm (pairs, simple sorts) → is there an O(n log n) or O(n) algorithm?
5. Change one thing, run the tests, and measure again.
```
:::

Step 3 matters more than it seems: programmers are notoriously bad at guessing where the time goes, and a profiler, which counts the calls and time spent in every function, often shows that $90\%$ of the time is spent in one small part of the program.

::: warning Do not optimise too early
Faster code is often longer and harder to read. A clever optimisation in a part of the program that takes $1\%$ of the time saves at most $1\%$, and costs clarity for ever. Make the program correct and clear, measure, and optimise only what the measurements show to be slow — keeping the tests, so that a faster program is still a correct one. The exception is the choice of data structure and algorithm when you *know* the data will be large: choosing a set instead of a list for membership tests costs nothing in clarity and is never a waste.
:::

::: history
Donald Knuth gave the warning above its famous form in his 1974 paper "Structured Programming with go to Statements": programmers waste enormous amounts of time worrying about the speed of non-critical parts of their programs, and *premature optimisation is the root of all evil* — in context, he went on to say that the critical few percent of the code do deserve attention, once they have been found by measurement. The word **memoisation** was coined by the British researcher Donald Michie in a 1968 paper on "memo functions", functions that remember their earlier results. The study of how running time grows with input size had become a central part of computer science by the 1970s, and Knuth's multi-volume *The Art of Computer Programming*, begun in the 1960s, analyses the exact number of operations of hundreds of algorithms.
:::

## Where this leads

This chapter gave the practical side of efficiency. [[algorithms-2/big-o-notation]] makes growth rates precise, with best, average and worst cases and the rules for combining them. [[data-structures/hash-tables]] explains how sets and dictionaries achieve their constant-time look-ups, and [[algorithms-2/divide-and-conquer]], [[algorithms-2/quicksort]] and [[algorithms-2/dynamic-programming]] are collections of better algorithms. Some problems, it turns out, have no known efficient algorithm at all; [[algorithms-2/intractable-problems]] explores what to do then.

::: summary
- Time programs with `time.perf_counter()` on **growing** inputs; compare versions on the same machine and expect some noise.
- Count basic operations as a formula in $n$: comparing every pair takes $n(n-1)/2$ steps, **quadratic**; one pass is **linear**.
- **Doubling rule**: doubling $n$ doubles a linear time and quadruples a quadratic one; use it to predict times and to recognise growth rates.
- Beware **hidden loops**: `in`, `index`, `count`, `remove`, `insert(0, …)` and `pop(0)` on a list look at every item. Inside another loop they make a program quadratic.
- **Sets and dictionaries** find items in about constant time: build one before a loop that searches.
- **Memoisation** (a dictionary or `@cache`) makes repeated pure computations cheap, trading memory for time.
- Better **algorithms** — binary search, $O(n \log n)$ sorting — can beat any amount of fine-tuning. But make code correct and clear first, measure, and optimise only what is slow.
:::

## Exercises

::: exercise Count the steps {level=1 check="45"}
How many times does the line `steps = steps + 1` run? (Enter the number.)

```python
steps = 0
for i in range(10):
    for j in range(i + 1, 10):
        steps = steps + 1
print(steps)
```
::: solution
For `i` $= 0, 1, \dots, 9$, the inner loop runs $9, 8, \dots, 0$ times, so the total is $9 + 8 + \dots + 1 + 0 = 10 \times 9 / 2 = 45$. The program prints `45`.
:::
:::

::: exercise Linear or quadratic? {level=1}
For each function, say whether its running time on a list of length $n$ grows linearly or quadratically, and why.

(a) `def total(xs): return sum(xs)`
(b) `def all_pairs(xs): return [(a, b) for a in xs for b in xs]`
(c) `def first_repeat(xs):` with a loop over `xs` that checks `if x in xs[:i]` (a slice of the items before position `i`)
(d) `def count_evens(xs):` with one loop that adds one for each even item
::: solution
(a) Linear: `sum` looks at each item once. (b) Quadratic: the comprehension has two `for`s over the same list, making $n^2$ pairs. (c) Quadratic: `xs[:i]` copies $i$ items and `in` searches them, inside a loop over $i$ — two hidden loops. (d) Linear: one pass with constant work per item.
:::
:::

::: exercise Predict the time {level=1 check="8"}
A quadratic program takes $0.5$ seconds on $1000$ items. Using the doubling rule, roughly how many seconds will it take on $4000$ items? (Enter the number of seconds.)
::: solution
$4000$ is two doublings of $1000$. Each doubling multiplies a quadratic time by $4$: $0.5 \times 4 \times 4 = 8$ seconds. Equivalently, the time scales with $n^2$, and $(4000/1000)^2 = 16$.
:::
:::

::: exercise Faster common items {level=2 check="200"}
`a` holds the multiples of $3$ below $3000$ and `b` the multiples of $5$ below $3000$. A program finds how many numbers are in both with a loop over `a` that checks `if x in b`. How many comparisons might `in` make in total, at most? Rewrite it with a set, and find how many numbers are common. (Enter the number of common numbers.)
::: solution
`a` has $1000$ items and `b` has $600$, so at most $1000 \times 600 = 600\,000$ comparisons (most numbers are *not* in `b`, so most searches scan all of it).

```python
a = list(range(0, 3000, 3))
b = list(range(0, 3000, 5))
b_set = set(b)
common = 0
for x in a:
    if x in b_set:
        common = common + 1
print(len(a), len(b), common)
```

Output:

```text
1000 600 200
```

The common numbers are the multiples of $15$ from $0$ to $2985$: $200$ of them. With the set, the loop does $1000$ constant-time look-ups after one pass of $600$ to build the set. (`len(set(a) & set(b))` gives the same answer in one line.)
:::
:::

::: exercise Ways up the stairs {level=2 check="1346269"}
You can climb a staircase one or two steps at a time. The number of ways to climb $n$ steps is $W(n) = W(n-1) + W(n-2)$ (the last move is one step or two), with $W(0) = W(1) = 1$. Write $W$ recursively with `@cache`, and find $W(30)$. Why would the version without the cache be slow? (Enter $W(30)$.)
::: solution
```python
from functools import cache

@cache
def ways(n):
    """Return the number of ways to climb n steps, 1 or 2 at a time."""
    if n <= 1:
        return 1
    return ways(n - 1) + ways(n - 2)

print(ways(10), ways(30))
```

Output:

```text
89 1346269
```

$W(30) = 1\,346\,269$. Without the cache the function has the same call tree as `fib`, so the number of calls grows exponentially — over two million calls for $n = 30$ — because $W(28)$, $W(27)$ and the rest are recomputed many times. With the cache, each $W(k)$ is computed once.
:::
:::

::: exercise A hidden quadratic {level=2}
This function removes repeated names while keeping the first appearance of each, but it is slow for $100\,000$ names. Explain why, and rewrite it to run in linear time while keeping the order.

```python
def unique_names(names):
    result = []
    for name in names:
        if name not in result:
            result.append(name)
    return result
```
::: solution
`name not in result` searches the list `result`, which grows as unique names are added; with many distinct names that is up to $n$ comparisons per name, $O(n^2)$ in total. Keep a set of the names already seen for the membership test, and the list for the order:

```python
def unique_names(names):
    """Return the names without repeats, in order of first appearance."""
    seen = set()
    result = []
    for name in names:
        if name not in seen:
            seen.add(name)
            result.append(name)
    return result

print(unique_names(["Asha", "Ben", "Asha", "Chen", "Ben", "Dara"]))
```

Output:

```text
['Asha', 'Ben', 'Chen', 'Dara']
```

The behaviour is unchanged (the same tests pass), but each step is now constant time. Python also offers `list(dict.fromkeys(names))`, which does the same because dictionaries keep their keys in insertion order.
:::
:::

::: exercise Work moved out of the loop {level=2}
This program is slow for large lists. Find the work that is repeated on every pass of the loop, and move it out. How many times is `max` called before and after?

```python
def above_half_of_best(scores):
    result = []
    for s in scores:
        if s > max(scores) / 2:
            result.append(s)
    return result
```
::: solution
`max(scores)` scans the whole list, and it is called once per score — $n$ calls of $n$ steps, quadratic — although the answer never changes. Compute it once:

```python
def above_half_of_best(scores):
    """Return the scores greater than half the best score."""
    threshold = max(scores) / 2
    result = []
    for s in scores:
        if s > threshold:
            result.append(s)
    return result

print(above_half_of_best([40, 90, 46, 20, 70]))
```

Output:

```text
[90, 46, 70]
```

Before: `max` is called $n$ times; after: once. The program is now linear. (The best score is $90$, so the threshold is $45$.)
:::
:::

::: exercise Duplicates by sorting {level=3}
Write `has_duplicates_sorted(items)`, which sorts a copy of the list and then compares each item with its neighbour. What is its growth rate? Check that it agrees with `has_duplicates_fast` from [[#ex-timing]] on $1000$ random lists, and say when you might prefer it to the set version.
::: solution
```python
import random

def has_duplicates_sorted(items):
    """Return True if any value appears twice (sorts, then checks neighbours)."""
    ordered = sorted(items)
    for i in range(len(ordered) - 1):
        if ordered[i] == ordered[i + 1]:
            return True
    return False

def has_duplicates_fast(items):
    seen = set()
    for item in items:
        if item in seen:
            return True
        seen.add(item)
    return False

random.seed(2)
agree = True
for trial in range(1000):
    xs = [random.randint(1, 50) for _ in range(random.randint(0, 12))]
    if has_duplicates_sorted(xs) != has_duplicates_fast(xs):
        agree = False
print(agree)
```

Output:

```text
True
```

Sorting takes $O(n \log n)$ and the neighbour scan $O(n)$, so the whole function is $O(n \log n)$: slower than the set version's $O(n)$ for large $n$, but far faster than comparing all pairs. It is useful when the items cannot go in a set — sets need *hashable* items, so a list of lists cannot be put in one, but it can be sorted — or when the sorted list is wanted anyway. The random lists are short and use values from $1$ to $50$, so both outcomes (duplicates and none) occur often in the test.
:::
:::

::: exercise A full speed-up {level=3 check="499500"}
A program checks whether a list of $n$ different numbers contains two numbers that add up to $0$, by testing every pair. (a) For $n = 1000$, how many pairs does it test when there is no such pair? (b) Using [[#ex-pairs]], write a linear version. (c) If the pair version takes $0.04$ s for $n = 1000$, estimate its time for $n = 100\,000$, and explain why the linear version would take well under a second. (Enter the answer to (a).)
::: solution
(a) $1000 \times 999 / 2 = 499\,500$ pairs.

(b)

```python
def has_zero_pair(numbers):
    """Return True if two different items of numbers add up to 0."""
    seen = set()
    for x in numbers:
        if -x in seen:
            return True
        seen.add(x)
    return False

print(has_zero_pair([3, -7, 12, 5, 7]), has_zero_pair([3, 8, -2, 6]))
```

Output:

```text
True False
```

(c) $100\,000$ is $100$ times $1000$, so a quadratic time is multiplied by $100^2 = 10\,000$: about $0.04 \times 10\,000 = 400$ seconds, nearly seven minutes. The linear version does about $100\,000$ set look-ups and insertions; at well under a microsecond each, that is a small fraction of a second. (Only $0$ itself would need care: as written, a single $0$ is not reported, because $-0$ is not yet in `seen` when $0$ is checked — which matches "two different items".)
:::
:::
