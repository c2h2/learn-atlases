A school keeps the ID numbers of everyone who has signed up for a trip in a Python list, and before printing the coach list someone wants to check that nobody has been entered twice. Here are two ways to do it. The first compares every ID with every later ID. The second walks through the list once, remembering the IDs it has already seen in a set.

```python
def has_duplicate(items):
    """Return True if some value appears twice in items."""
    comparisons = 0
    n = len(items)
    for i in range(n):
        for j in range(i + 1, n):
            comparisons += 1
            if items[i] == items[j]:
                return True, comparisons
    return False, comparisons

for n in [10, 100, 1000, 2000]:
    ids = list(range(n))          # n different ID numbers: the worst case
    print(n, has_duplicate(ids))
```

Output:

```text
10 (False, 45)
100 (False, 4950)
1000 (False, 499500)
2000 (False, 1999000)
```

```python
def has_duplicate_set(items):
    seen = set()
    steps = 0
    for x in items:
        steps += 1
        if x in seen:
            return True, steps
        seen.add(x)
    return False, steps

for n in [10, 100, 1000, 2000]:
    print(n, has_duplicate_set(list(range(n))))
```

Output:

```text
10 (False, 10)
100 (False, 100)
1000 (False, 1000)
2000 (False, 2000)
```

Both functions are correct. For ten students the difference hardly matters. But look at what happens when the list doubles from $1000$ to $2000$: the first function's work goes from about half a million comparisons to about two million — it *quadruples* — while the second function's work simply doubles. For a national exam board checking two million candidate numbers, the first method needs about two million million comparisons and the second about two million steps. No faster computer closes a gap like that.

In [[algorithms-1/comparing-algorithms]] you counted steps for searches and sorts and saw that some algorithms scale better than others. This chapter makes that idea precise. We will learn to describe *how the cost of an algorithm grows* as its input grows, using **Big-O notation**, the shared language in which programmers, textbooks and exam boards talk about efficiency. Every algorithm in the rest of this course will be analysed with it.

## Counting steps

The time a program takes depends on many things that have nothing to do with the algorithm: the speed of the processor, the programming language, what else the computer is doing, even the temperature of the chip. If we want to compare *algorithms* rather than computers, we need a measure that ignores all of that. The standard choice is to count the steps the algorithm performs.

::: definition Time complexity {#def-time-complexity}
Choose a **basic operation** of an algorithm — an operation that takes a fixed amount of time, such as one comparison, one assignment or one arithmetic operation — and let the **size of the input** $n$ be a natural measure of how big the input is (the length of a list, the number of vertices of a graph, the number of digits of a number). The **time complexity** of the algorithm is the function $T(n)$ giving the number of basic operations it performs on an input of size $n$. When different inputs of the same size need different numbers of steps, we usually take the largest: the **worst case**.
:::

For `has_duplicate` the basic operation is the comparison `items[i] == items[j]`. In the worst case (no duplicates) the outer loop runs with $i = 0, 1, \dots, n-1$ and the inner loop then does $n - 1 - i$ comparisons, so

$$
T(n) = (n-1) + (n-2) + \dots + 1 + 0 = \frac{n(n-1)}{2}.
$$ {#eq-pairs}

For $n = 1000$ this gives $1000 \times 999 / 2 = 499\,500$, exactly what the program printed. For `has_duplicate_set` the basic operation is one pass of the loop (one membership test and one insertion into the set), and $T(n) = n$.

Counting exactly is useful when it is easy, but it quickly becomes fiddly, and the fine detail rarely matters. Whether a loop does $n(n-1)/2$ comparisons or $n^2/2 + 3$, the important fact is the same: doubling $n$ roughly quadruples the work. What we want is a way to say "grows like $n^2$" precisely while throwing away the detail. That is what Big-O does.

## Big-O notation

::: definition Big-O {#def-big-o}
Let $f(n)$ and $g(n)$ be functions of $n$ with positive values. We say $f(n)$ **is $O(g(n))$** ("$f$ is big-O of $g$", or "$f$ is of order $g$") if there are positive constants $c$ and $n_0$ such that

$$
f(n) \le c \cdot g(n) \quad \text{for every } n \ge n_0.
$$

In words: from some point onwards, $f$ is never more than a fixed multiple of $g$. An algorithm **has time complexity $O(g(n))$** if its worst-case step count $T(n)$ is $O(g(n))$.
:::

Two features of the definition do all the work. The constant $c$ means we ignore constant factors: $5n$ and $n$ are both $O(n)$, because the first is at most $5$ times the second. The threshold $n_0$ means we ignore small inputs: we only care what happens for large $n$, where efficiency matters.

::: example A Big-O proof from the definition {#ex-bigo-proof}
Show that $f(n) = 3n^2 + 5n + 2$ is $O(n^2)$ by finding suitable constants $c$ and $n_0$.
::: solution
We need $3n^2 + 5n + 2 \le c\,n^2$ for all large $n$. Try $c = 4$. Then the inequality becomes $3n^2 + 5n + 2 \le 4n^2$, that is, $5n + 2 \le n^2$. Checking small values:

| $n$ | $3n^2 + 5n + 2$ | $4n^2$ | holds? |
|---|---|---|---|
| $5$ | $102$ | $100$ | no |
| $6$ | $140$ | $144$ | yes |
| $7$ | $184$ | $196$ | yes |

It holds from $n = 6$ on, and it keeps holding: if $n \ge 6$ then $n^2 = n \cdot n \ge 6n = 5n + n \ge 5n + 6 > 5n + 2$. So $c = 4$ and $n_0 = 6$ work, and $3n^2 + 5n + 2$ is $O(n^2)$.

Other choices also work. With $c = 10$ we can take $n_0 = 1$, because $3n^2 + 5n + 2 \le 3n^2 + 5n^2 + 2n^2 = 10n^2$ for every $n \ge 1$. The definition only asks that *some* pair of constants exists.
:::
:::

Proving every Big-O claim from the definition would be slow. In practice we use a handful of rules, each of which follows quickly from the definition.

::: theorem Rules for Big-O {#thm-bigo-rules}
For positive functions of $n$:

1. **Constant factors can be dropped.** If $k > 0$ is a constant, $k \cdot f(n)$ is $O(f(n))$.
2. **Only the dominant term matters.** In a sum, keep the fastest-growing term: if $g(n) \le f(n)$ for large $n$, then $f(n) + g(n)$ is $O(f(n))$. In particular a polynomial $a_k n^k + \dots + a_1 n + a_0$ with $a_k > 0$ is $O(n^k)$.
3. **Sequence adds.** If one part of a program is $O(f(n))$ and the next part is $O(g(n))$, the two together are $O(f(n) + g(n))$, which by rule 2 is the larger of the two.
4. **Nesting multiplies.** If a loop runs $O(f(n))$ times and its body costs $O(g(n))$ each time, the loop costs $O(f(n) \cdot g(n))$.
:::

::: proof
1. Take $c = k$ and $n_0 = 1$.
2. If $g(n) \le f(n)$ for $n \ge n_0$, then $f(n) + g(n) \le 2 f(n)$ for $n \ge n_0$; take $c = 2$. For a polynomial, each lower term $a_i n^i$ is at most $\lvert a_i\rvert n^k$ for $n \ge 1$, so the whole polynomial is at most $(\lvert a_k\rvert + \dots + \lvert a_0\rvert)\, n^k$.
3. If the first part takes at most $c_1 f(n)$ steps and the second at most $c_2 g(n)$, together they take at most $\max(c_1, c_2)\,(f(n) + g(n))$.
4. If the loop runs at most $c_1 f(n)$ times and each run costs at most $c_2 g(n)$, the total is at most $c_1 c_2\, f(n) g(n)$.
:::

With these rules, $499\,500$-style exact counts become one-line answers: $n(n-1)/2 = \tfrac12 n^2 - \tfrac12 n$ is $O(n^2)$ by rules 1 and 2, so `has_duplicate` is an $O(n^2)$ algorithm, and `has_duplicate_set` is $O(n)$.

::: warning Big-O is not a step count
"The algorithm is $O(n^2)$" does **not** mean it performs exactly $n^2$ steps, nor that it is slower than every $O(n)$ algorithm for every input. It says that, for large enough $n$, the step count is at most a constant times $n^2$. An $O(n)$ algorithm that does $1000n$ steps is slower than an $O(n^2)$ algorithm that does $n^2$ steps for every $n$ below $1000$. Big-O tells you who wins *eventually*; for small inputs, constants can decide. (Use the figure below to see where the lines cross.)
:::

::: widget plot
f: c*x; x^2
x: 0, 300
y: 0, 30000
sliders: c=100:1:250:1
labels: c \cdot n \text{ steps}; n^2 \text{ steps}
caption: An $O(n)$ algorithm costing $c \cdot n$ steps against an $O(n^2)$ algorithm costing $n^2$ steps. The curves cross at $n = c$: below it the quadratic algorithm does less work, beyond it the linear one wins and the gap widens without limit. Drag $c$ to make the constant larger or smaller and watch the crossing point move — but notice that, whatever $c$ you choose, the parabola overtakes the line in the end.
:::

### Big-Omega and Big-Theta

Big-O gives an **upper bound**. Strictly speaking it is true, though unhelpful, to say that `has_duplicate_set` is $O(n^2)$ — it never takes more than a multiple of $n^2$ steps. To say that a bound is *tight*, computer scientists use two companion notations. $f(n)$ is $\Omega(g(n))$ ("big-Omega") if $f(n) \ge c \cdot g(n)$ for some $c > 0$ and all large $n$: a lower bound. And $f(n)$ is $\Theta(g(n))$ ("big-Theta") if it is both $O(g(n))$ and $\Omega(g(n))$: it grows at exactly the rate of $g$, up to constant factors. So $n(n-1)/2$ is $\Theta(n^2)$.

In school exams and everyday conversation, people say "Big-O" and mean the tight bound: when someone says "bubble sort is $O(n^2)$" they mean it really does grow like $n^2$ in the worst case, not merely that it is no worse. We follow that habit in this course, and always give the smallest Big-O we can justify.

::: quiz
Which of these statements are true?
- [x] $7n + 20$ is $O(n)$.
- [x] $7n + 20$ is $O(n^2)$.
- [ ] $n^2$ is $O(7n + 20)$.
- [x] $n^3 + 1000n^2$ is $O(n^3)$.
::: solution
$7n + 20 \le 27n$ for $n \ge 1$, so it is $O(n)$, and since $n \le n^2$ for $n \ge 1$ it is also $O(n^2)$ — true but not tight. $n^2$ is *not* $O(7n+20)$: for any constant $c$, $n^2 > c(7n + 20)$ once $n$ is large enough (for instance once $n > 27c$). And $n^3 + 1000n^2 \le 2n^3$ as soon as $n \ge 1000$, so it is $O(n^3)$: the $1000$ makes the threshold $n_0$ large but does not change the order.
:::
:::

## The common complexity classes

A small number of growth rates turn up again and again. It is worth knowing them by name, knowing a typical algorithm for each, and having a feeling for how big they get.

| Big-O | name | typical example |
|---|---|---|
| $O(1)$ | constant | reading `xs[i]` from a list; looking up a key in a dictionary (on average) |
| $O(\log n)$ | logarithmic | binary search in a sorted list |
| $O(n)$ | linear | linear search; adding up a list |
| $O(n \log n)$ | linearithmic ("n log n") | merge sort; Python's `sorted` |
| $O(n^2)$ | quadratic | bubble sort, insertion sort; comparing every pair |
| $O(n^3)$ | cubic | checking every triple; multiplying two $n \times n$ matrices the school way |
| $O(2^n)$ | exponential | trying every subset of $n$ items |
| $O(n!)$ | factorial | trying every order of $n$ items |

The table below shows the values of the most common ones. It was computed by this short program:

```python
import math
print(f"{'n':>6} {'log2 n':>7} {'n log2 n':>9} {'n^2':>9} {'n^3':>11} {'2^n':>8}")
for n in [10, 20, 50, 100, 1000]:
    two = 2 ** n
    two_s = str(two) if two < 10**7 else f"{two:.1e}"
    print(f"{n:>6} {math.log2(n):>7.1f} {n*math.log2(n):>9.0f} {n*n:>9} {n**3:>11} {two_s:>8}")
```

Output:

```text
     n  log2 n  n log2 n       n^2         n^3      2^n
    10     3.3        33       100        1000     1024
    20     4.3        86       400        8000  1048576
    50     5.6       282      2500      125000  1.1e+15
   100     6.6       664     10000     1000000  1.3e+30
  1000    10.0      9966   1000000  1000000000 1.1e+301
```

The last column is the one to stare at. A computer doing a billion simple steps a second needs about $1.1 \times 10^{15} / 10^9 \approx 1.1 \times 10^6$ seconds — about thirteen days — for $2^{50}$ steps, and $2^{100}$ steps would take far longer than the age of the universe. By contrast, the $\log_2 n$ column barely moves: a binary search of a sorted list of a *million* items needs only about $20$ comparisons. Logarithms appear whenever an algorithm repeatedly halves its problem, because $\log_2 n$ is the number of times you can halve $n$ before reaching $1$. (If logarithms are new to you, all you need here is that $\log_2 n = k$ means $2^k = n$; see [School Maths Atlas: logarithms](/a/school/lesson.php?c=exponentials-and-logarithms&l=logarithms).)

::: widget plot
f: log2(x); x; x*log2(x); x^2; 2^x
x: 1, 20
y: 0, 120
labels: \log_2 n; n; n\log_2 n; n^2; 2^n
caption: The five most common growth rates on the same axes, for $n$ from $1$ to $20$. Even on this tiny range the exponential curve shoots off the top of the picture at $n \approx 7$ and the quadratic at $n \approx 11$, while $\log_2 n$ stays below $5$. Change the range of $n$ in your head: by $n = 1000$ the curves differ by factors of millions.
:::

Notice the base of the logarithm is never written inside a Big-O. Logarithms to different bases differ only by a constant factor — $\log_{10} n = \log_2 n / \log_2 10 \approx 0.301 \log_2 n$ — and Big-O ignores constant factors, so $O(\log_2 n)$, $O(\log_{10} n)$ and $O(\ln n)$ are all the same class, written $O(\log n)$.

Algorithms whose time is $O(n^k)$ for some fixed power $k$ are called **polynomial-time**. Polynomial-time algorithms are usually considered practical, and exponential ones are not: that distinction is the subject of the last chapter of this course, [[algorithms-2/intractable-problems]].

## Finding the Big-O of a program

To analyse a program we do not need to count every step. We need to find the part that dominates and see how often it runs.

::: algorithm Finding the time complexity of a program {#alg-analyse}
1. Decide what $n$ is (the size of the input).
2. Treat every statement that does not contain a loop or a call as $O(1)$ — **but** check for hidden loops: `x in some_list`, `some_list.index(x)`, `some_list.insert(0, x)`, `sum(xs)`, `sorted(xs)`, slicing `xs[a:b]` and string concatenation in a loop all take time that grows with the size of their data.
3. For each loop, find how many times it runs as a function of $n$, and multiply by the cost of its body (rule 4 of [[#thm-bigo-rules]]).
4. For parts that run one after another, add the costs and keep the largest (rules 2 and 3).
5. Simplify: drop constant factors and lower-order terms.
:::

The loops to recognise are these:

- `for i in range(n)` runs $n$ times: $O(n)$.
- Two nested loops over `range(n)` run $n \times n$ times: $O(n^2)$. If the inner loop is `range(i)` or `range(i + 1, n)`, the body runs $n(n-1)/2$ times ([[#eq-pairs]]), which is still $O(n^2)$.
- A loop that **halves** (or doubles) its variable runs about $\log_2 n$ times: $O(\log n)$.

```python
def halvings(n):
    count = 0
    while n > 1:
        n = n // 2
        count += 1
    return count

for n in [8, 1000, 1_000_000, 10**9]:
    print(n, halvings(n))
```

Output:

```text
8 3
1000 9
1000000 19
1000000000 29
```

A billion can be halved only $29$ times before reaching $1$ (it is $\lfloor \log_2 10^9 \rfloor$). That is why binary search, which halves the part of the list still to be searched at every step, is so fast.

::: example Four fragments {#ex-fragments}
Give the time complexity of each function in terms of $n$, the length of the list (or the number `n`).

```python
def total(xs):                     # (a)
    s = 0
    for x in xs:
        s = s + x
    return s

def first_and_last(xs):            # (b)
    return xs[0] + xs[-1]

def count_common(xs, ys):          # (c)  both lists have length n
    count = 0
    for x in xs:
        if x in ys:
            count += 1
    return count

def mystery(n):                    # (d)
    steps = 0
    for i in range(n):
        j = 1
        while j < n:
            j = j * 2
            steps += 1
    return steps
```
::: solution
(a) One loop over $n$ items with an $O(1)$ body: $O(n)$.

(b) Two list look-ups and an addition, however long the list is: $O(1)$.

(c) The loop runs $n$ times, and it looks as if the body is $O(1)$ — but `x in ys` is a hidden loop: Python checks the items of the list `ys` one by one, which is a linear search costing up to $n$ comparisons. So the total is $O(n \times n) = O(n^2)$. If `ys` were turned into a set first (`ys = set(ys)`, which is $O(n)$), each test would take $O(1)$ on average and the whole function would be $O(n)$.

(d) The outer loop runs $n$ times. The inner loop doubles `j` from $1$ until it reaches $n$, so it runs about $\log_2 n$ times. The total is $O(n \log n)$. Running it confirms the count: for $n = 8, 16, 1024$ it returns $24 = 8 \times 3$, $64 = 16 \times 4$ and $10240 = 1024 \times 10$.
:::
:::

::: warning Hidden loops
A single line of Python can hide a whole loop. `if x in my_list`, `my_list.remove(x)`, `my_list.count(x)`, `my_list.insert(0, x)` and `min(my_list)` all look at up to every item of the list, so they cost $O(n)$, not $O(1)$. Put one inside a loop over the same list and a program that looks linear becomes quadratic. The fix is usually a better data structure: a set or dictionary for membership tests, a `collections.deque` for adding at the front ([[data-structures/queues]]).
:::

::: example Removing repeats {#ex-unique}
Both functions below return the items of a list without repeats, keeping the order in which they first appear. Find the complexity of each.

```python
def unique_slow(items):
    result = []
    for x in items:
        if x not in result:      # hidden loop over result
            result.append(x)
    return result

def unique_fast(items):
    result = []
    seen = set()
    for x in items:
        if x not in seen:        # about one step on average
            seen.add(x)
            result.append(x)
    return result

names = ["Ava", "Ben", "Ava", "Cal", "Ben", "Dee"]
print(unique_slow(names))
print(unique_fast(names))
```

Output:

```text
['Ava', 'Ben', 'Cal', 'Dee']
['Ava', 'Ben', 'Cal', 'Dee']
```
::: solution
In `unique_slow`, the test `x not in result` searches the list `result`, which can grow to $n$ items. In the worst case (no repeats at all) the $k$-th test looks at $k - 1$ items, giving $0 + 1 + \dots + (n-1) = n(n-1)/2$ comparisons: $O(n^2)$.

In `unique_fast`, the membership test and the insertion use a set, a hash table ([[data-structures/hash-tables]]), and take $O(1)$ time on average. Appending to a list is also $O(1)$ on average. So the loop costs $O(n)$ altogether. The price is memory: the set stores up to $n$ extra items. Trading memory for time like this is one of the commonest moves in programming.
:::
:::

## Best, worst and average cases

For many algorithms the number of steps depends not only on the size of the input but on *which* input of that size we get. Linear search stops as soon as it finds its target, so it can be very lucky or very unlucky.

```python
def linear_search(items, target):
    comparisons = 0
    for i in range(len(items)):
        comparisons += 1
        if items[i] == target:
            return i, comparisons
    return -1, comparisons

data = [31, 8, 54, 17, 90, 26, 73, 42, 65, 12]
print(linear_search(data, 31))   # best case: first item
print(linear_search(data, 12))   # last item
print(linear_search(data, 50))   # not there: worst case
total = sum(linear_search(data, x)[1] for x in data)
print("average when present:", total / len(data))
```

Output:

```text
(0, 1)
(9, 10)
(-1, 10)
average when present: 5.5
```

::: definition Best, worst and average case {#def-cases}
For inputs of size $n$:

- the **best case** is the smallest number of steps the algorithm takes on any input of that size;
- the **worst case** is the largest number of steps on any input of that size;
- the **average case** is the expected number of steps when the input is chosen at random according to a stated distribution (often: every possible input equally likely).
:::

For linear search on $n$ items the best case is $1$ comparison ($O(1)$), the worst case is $n$ comparisons ($O(n)$), and if the target is present and equally likely to be at each position, the average is

$$
\frac{1 + 2 + \dots + n}{n} = \frac{n(n+1)/2}{n} = \frac{n+1}{2},
$$

which is $5.5$ for $n = 10$, as the program found, and is $O(n)$. Halving the work on average does not change the class.

The worst case is the one quoted most often, for good reasons: it is a *guarantee* (the algorithm never does worse), it is usually easier to work out than the average, and for many algorithms it is the case that actually happens often (a search for something that is not there is a worst case). But averages matter too. Quicksort has worst case $O(n^2)$ and average case $O(n \log n)$, and is one of the fastest sorts in practice ([[algorithms-2/quicksort]]); a hash table look-up is $O(1)$ on average but $O(n)$ in the worst case, when every key lands in the same bucket. When you quote a complexity, say which case you mean.

::: quiz
Insertion sort ([[algorithms-1/insertion-sort]]) makes $n - 1$ comparisons on a list that is already sorted and about $n^2/2$ on a list in reverse order. Which statement is correct?
- [ ] Insertion sort is $O(n)$.
- [x] Insertion sort is $O(n)$ in the best case and $O(n^2)$ in the worst case.
- [ ] Insertion sort is $O(n^2)$ in the best case because it has two nested loops.
- [ ] The best and worst case of an algorithm always have the same Big-O.
::: solution
On a sorted list each new item is compared once with its left neighbour and stays put, so $n - 1$ comparisons: $O(n)$. On a reversed list each item is moved all the way to the front, giving $1 + 2 + \dots + (n-1)$ comparisons: $O(n^2)$. Saying "insertion sort is $O(n)$" without qualification is wrong, because the usual meaning is the worst case. Having two nested loops does not settle the matter — what counts is how many times the inner loop actually runs.
:::
:::

## Space complexity

Time is not the only resource. An algorithm also needs **memory** to hold its working data, and on a small device, or with very large data, memory can be the real limit.

::: definition Space complexity {#def-space}
The **space complexity** of an algorithm is the amount of memory it needs, as a function of the input size $n$, *in addition to* the memory holding the input itself (some books include the input; exam boards usually make clear which they mean). It is described with Big-O in the same way as time.
:::

::: example Reversing a list two ways {#ex-reverse}
Compare the time and space complexity of these two functions.

```python
def reversed_copy(xs):
    out = []
    for i in range(len(xs) - 1, -1, -1):
        out.append(xs[i])
    return out

def reverse_in_place(xs):
    i, j = 0, len(xs) - 1
    while i < j:
        xs[i], xs[j] = xs[j], xs[i]
        i += 1
        j -= 1

a = [1, 2, 3, 4, 5]
print(reversed_copy(a), a)
reverse_in_place(a)
print(a)
```

Output:

```text
[5, 4, 3, 2, 1] [1, 2, 3, 4, 5]
[5, 4, 3, 2, 1]
```
::: solution
Both take $O(n)$ time: `reversed_copy` appends $n$ items, and `reverse_in_place` makes about $n/2$ swaps (the two indices move towards each other and meet in the middle).

Their memory use differs. `reversed_copy` builds a new list of $n$ items: $O(n)$ extra space. `reverse_in_place` uses only the two integers `i` and `j`, however long the list is: $O(1)$ extra space. An algorithm that rearranges its input using only $O(1)$ extra memory is called **in place**. The price of working in place is that the original order is lost, as the last line of output shows; if the caller still needs it, the copy is the right choice.
:::
:::

Recursive functions use memory that is easy to overlook: every call that has not yet returned keeps a frame on the **call stack** ([[programming-techniques/recursion]]). A recursive function that calls itself $n$ levels deep needs $O(n)$ stack space even if each call stores only a few variables — and Python stops with a `RecursionError` once the depth passes its limit (1000 by default). Merge sort, as usually written, uses $O(n)$ extra space for merging; quicksort sorts in place but needs stack space for its recursion. We will meet these trade-offs again in the next two chapters.

## Using Big-O to make predictions

Big-O does not tell you how many seconds a program will take, but it does tell you how the time will *change* when the input grows. If an algorithm's running time is roughly $k \cdot g(n)$ for some constant $k$, then

$$
\frac{\text{time for input } n_2}{\text{time for input } n_1} \approx \frac{g(n_2)}{g(n_1)},
$$ {#eq-ratio}

and the unknown constant cancels. This is the basis of many exam questions and of a useful practical check: if you double the input and a supposedly linear program takes four times as long, something inside it is quadratic.

| complexity | input doubled | input $\times 10$ |
|---|---|---|
| $O(1)$ | same time | same time |
| $O(\log n)$ | one extra step | about $3.3$ extra steps |
| $O(n)$ | $\times 2$ | $\times 10$ |
| $O(n \log n)$ | a little more than $\times 2$ | a little more than $\times 10$ |
| $O(n^2)$ | $\times 4$ | $\times 100$ |
| $O(n^3)$ | $\times 8$ | $\times 1000$ |
| $O(2^n)$ | squared | — |

(For $O(2^n)$, going from $n$ to $2n$ turns $2^n$ steps into $2^{2n} = (2^n)^2$: the time is *squared*, not multiplied by a constant.)

::: example Predicting running times {#ex-predict}
A program sorts $10\,000$ records in $2$ seconds. Estimate how long it will take for $40\,000$ records if the algorithm is (a) $O(n^2)$, (b) $O(n \log n)$.
::: solution
(a) By [[#eq-ratio]], the ratio is $40\,000^2 / 10\,000^2 = 4^2 = 16$, so about $16 \times 2 = 32$ seconds.

(b) The ratio is

$$
\frac{40\,000 \log_2 40\,000}{10\,000 \log_2 10\,000} = 4 \times \frac{15.29}{13.29} \approx 4.6,
$$

so about $4.6 \times 2 \approx 9.2$ seconds. For large $n$, multiplying $n$ by $4$ multiplies $n \log n$ by only a little more than $4$, because $\log n$ grows so slowly.

These are estimates: real programs also spend time on things the model ignores (memory caches, the start-up of Python). But the estimates are usually right to within a small factor, and the *difference between* (a) and (b) is exactly what Big-O is good at predicting.
:::
:::

A rough sense of scale helps when choosing an algorithm. As of 2026, a typical laptop running Python performs somewhere in the region of ten to a hundred million simple operations per second (compiled languages such as C++ manage perhaps ten to a hundred times more). So in one second of Python you can afford roughly $n \approx 10^7$ for an $O(n)$ algorithm, $n \approx 10^6$ for $O(n \log n)$, a few thousand for $O(n^2)$, a few hundred for $O(n^3)$, and only about $n \approx 25$ for $O(2^n)$. The olympiad course uses exactly this reasoning to read the limits of a contest problem ([[olympiad-problem-solving/reading-problems-and-limits]]).

::: history
The letter O comes from number theory, not computing. The German mathematician Paul Bachmann used it in 1894 in a book on analytic number theory to describe the size of error terms, and Edmund Landau made it popular in his 1909 book on the distribution of prime numbers — which is why $O$ and its relatives are sometimes called **Landau symbols**. Computer scientists borrowed it when they began to measure algorithms: Juris Hartmanis and Richard Stearns's 1965 paper "On the computational complexity of algorithms" founded the theory of how running time grows with input size. Usage was untidy until Donald Knuth's 1976 note "Big Omicron and big Omega and big Theta" proposed the meanings of $O$, $\Omega$ and $\Theta$ that are standard today.
:::

## Where this leads

Every chapter that follows uses this one. [[algorithms-2/divide-and-conquer]] shows how to analyse recursive algorithms, where the step count satisfies an equation rather than a sum, and explains where the $n \log n$ of merge sort comes from. [[algorithms-2/quicksort]] is the standard example of an algorithm whose average and worst cases differ. Graph algorithms are measured in terms of two sizes at once, the number of vertices $V$ and of edges $E$, giving complexities such as $O(V + E)$ ([[algorithms-2/graph-search]]). And [[algorithms-2/intractable-problems]] asks which problems have polynomial-time algorithms at all. At university the same ideas are developed with full rigour in the [Computer Science Atlas: time complexity](/a/cs/lesson.php?c=complexity&l=time-complexity).

::: summary
- The **time complexity** $T(n)$ of an algorithm counts its basic operations on an input of size $n$, usually in the worst case; it measures the algorithm, not the computer.
- $f(n)$ is $O(g(n))$ if $f(n) \le c\,g(n)$ for all $n \ge n_0$: Big-O ignores constant factors and small inputs and describes the **rate of growth**.
- Rules: drop constant factors, keep only the dominant term, add the costs of parts in sequence, multiply the costs of nested loops.
- The common classes, from best to worst: $O(1)$, $O(\log n)$, $O(n)$, $O(n \log n)$, $O(n^2)$, $O(n^3)$, $O(2^n)$, $O(n!)$. Polynomial-time algorithms are usually practical; exponential ones are not.
- A loop that halves its variable runs $O(\log n)$ times; watch for hidden loops such as `x in some_list`.
- Best, worst and average cases can differ; say which one you mean. **Space complexity** measures extra memory in the same way.
- Big-O predicts how time changes with $n$: doubling $n$ doubles an $O(n)$ time and quadruples an $O(n^2)$ time.
:::

## Exercises

::: exercise Ranking growth rates {level=1}
Put these complexities in order from the slowest-growing to the fastest-growing: $O(n^2)$, $O(\log n)$, $O(2^n)$, $O(1)$, $O(n \log n)$, $O(n)$, $O(n!)$, $O(n^3)$.
::: solution
$O(1)$, $O(\log n)$, $O(n)$, $O(n \log n)$, $O(n^2)$, $O(n^3)$, $O(2^n)$, $O(n!)$.

A quick check with $n = 10$: $1$, $3.3$, $10$, $33$, $100$, $1000$, $1024$, $3\,628\,800$. (At $n = 10$ the values of $n^3$ and $2^n$ are close, but by $n = 20$ they are $8000$ and over a million.)
:::
:::

::: exercise Counting loop iterations {level=1 check="15"}
How many times does `count += 1` run in this program? (Enter the number.)

```python
count = 0
for i in range(5):
    for j in range(i, 5):
        count += 1
print(count)
```
::: solution
For $i = 0, 1, 2, 3, 4$ the inner loop runs over `range(i, 5)`, which has $5 - i$ values: $5 + 4 + 3 + 2 + 1 = 15$. The program prints `15`. In general the count is $n(n+1)/2$ for `range(n)`, which is $O(n^2)$.
:::
:::

::: exercise Simplifying expressions {level=1}
Write each step count in Big-O notation, as simply as possible.

(a) $5n^3 + 100n^2 + 7$  (b) $20n + 3\log_2 n$  (c) $2^n + n^{10}$  (d) $1000$  (e) $\tfrac{1}{2}n\log_2 n + 4n$
::: solution
(a) $O(n^3)$: drop the constant factor $5$ and the lower terms.
(b) $O(n)$: $\log_2 n$ grows more slowly than $n$.
(c) $O(2^n)$: every exponential eventually beats every polynomial. (Here $2^n$ overtakes $n^{10}$ only at $n = 59$, so the threshold $n_0$ is large; Big-O does not mind.)
(d) $O(1)$: a fixed number of steps, however large, is constant.
(e) $O(n \log n)$: $n\log_2 n$ grows faster than $n$.
:::
:::

::: exercise Analyse the code {level=2}
Give the worst-case time complexity of each function in terms of $n = $ `len(xs)`, with a reason.

```python
def f(xs):
    for x in xs:
        print(x)
    for x in xs:
        for y in xs:
            print(x, y)

def g(xs):
    i = len(xs)
    while i > 0:
        print(xs[i - 1])
        i = i // 2

def h(xs):
    best = xs[0]
    for x in xs:
        if xs.count(x) > xs.count(best):
            best = x
    return best
```
::: solution
`f`: a loop costing $O(n)$ followed by nested loops costing $O(n^2)$. In sequence, $O(n + n^2) = O(n^2)$.

`g`: `i` is halved each time, so the loop runs about $\log_2 n + 1$ times: $O(\log n)$.

`h`: the loop runs $n$ times, and each pass calls `xs.count` twice; each call scans the whole list, costing $O(n)$. So the total is $O(n \cdot 2n) = O(n^2)$. (The function finds the most common item. A dictionary of counts, built in one pass, would do it in $O(n)$.)
:::
:::

::: exercise Predicting a running time {level=2 check="27"}
An $O(n^2)$ algorithm takes $3$ seconds for $n = 2000$. Estimate the time in seconds for $n = 6000$. (Enter the number of seconds.)
::: solution
Tripling $n$ multiplies $n^2$ by $3^2 = 9$, so the estimate is $9 \times 3 = 27$ seconds.
:::
:::

::: exercise Find the hidden quadratic {level=2}
This function is meant to be fast. A student tested it on $10\,000$ words and it took $0.3$ seconds; on $100\,000$ words it took about $30$ seconds. Explain what the timings suggest, find the cause, and fix it.

```python
def words_seen_before(words):
    """Return the list of words that already appeared earlier in the list."""
    earlier = []
    repeats = []
    for w in words:
        if w in earlier:
            repeats.append(w)
        earlier.append(w)
    return repeats
```
::: solution
Multiplying $n$ by $10$ multiplied the time by $100$, which is the signature of an $O(n^2)$ algorithm. The cause is `w in earlier`: `earlier` is a list, so the membership test is a linear search through everything seen so far, and inside a loop of $n$ passes that gives $O(n^2)$.

Use a set for the words seen so far:

```python
def words_seen_before(words):
    earlier = set()
    repeats = []
    for w in words:
        if w in earlier:
            repeats.append(w)
        earlier.add(w)
    return repeats

print(words_seen_before(["to", "be", "or", "not", "to", "be"]))
```

Output:

```text
['to', 'be']
```

Now each test and each insertion is $O(1)$ on average, and the function is $O(n)$: on $100\,000$ words it should take only about ten times as long as on $10\,000$.
:::
:::

::: exercise $n^2$ is not $O(n)$ {level=3}
Prove from [[#def-big-o]] that $n^2$ is **not** $O(n)$.
::: hint
Suppose constants $c$ and $n_0$ did exist, and find an $n \ge n_0$ that breaks the inequality.
:::
::: solution
Suppose, for a contradiction, that there are constants $c > 0$ and $n_0$ with $n^2 \le c\,n$ for every $n \ge n_0$. Dividing by $n > 0$ gives $n \le c$ for every $n \ge n_0$. But take $n$ to be any whole number bigger than both $c$ and $n_0$, for example $n = \lceil c \rceil + n_0 + 1$. Then $n \ge n_0$ and $n > c$, contradicting $n \le c$. So no such constants exist, and $n^2$ is not $O(n)$.

The same argument shows that $n^{k+1}$ is never $O(n^k)$: no constant factor can make up for an extra factor of $n$ that keeps growing.
:::
:::

::: exercise Counting triples {level=3 check="120"}
A program checks every set of three different pupils from a class of $n$ to see whether they can form a quiz team:

```python
def triples(n):
    count = 0
    for i in range(n):
        for j in range(i + 1, n):
            for k in range(j + 1, n):
                count += 1
    return count
```

Find an exact formula for `triples(n)`, give its Big-O, and work out `triples(10)`. (Enter `triples(10)`.)
::: solution
The loops run through all choices $i < j < k$ of three different indices from $0$ to $n - 1$, each choice exactly once. The number of ways to choose $3$ items from $n$ is

$$
\binom{n}{3} = \frac{n(n-1)(n-2)}{6},
$$

which is $\tfrac16 n^3 - \tfrac12 n^2 + \tfrac13 n$, so the function is $O(n^3)$. For $n = 10$: $10 \times 9 \times 8 / 6 = 120$, and running `print(triples(10))` prints `120`. For a year group of $200$ pupils it would be $1\,313\,400$ triples — fine for a computer, but a sign that a fourth nested loop (teams of four) would start to hurt.
:::
:::

::: exercise Memory or time? {level=2}
A function receives a list of $n$ numbers and must answer many questions of the form "what is the sum of the items from position $a$ to position $b$?" Method A adds up the items from $a$ to $b$ each time a question is asked. Method B first builds a list `prefix` of length $n + 1$ with `prefix[k]` equal to the sum of the first $k$ items, and answers each question as `prefix[b + 1] - prefix[a]`. Give the time per question and the extra space of each method.
::: solution
Method A: up to $n$ additions per question, so $O(n)$ time per question, and $O(1)$ extra space.

Method B: building `prefix` takes $O(n)$ time once (each entry is the previous one plus one item) and $O(n)$ extra space; after that each question needs one subtraction, $O(1)$ time. With $q$ questions, A costs $O(qn)$ in total and B costs $O(n + q)$: for many questions, B is far faster, at the price of $O(n)$ memory. This trick, **prefix sums**, is a contest favourite ([[olympiad-problem-solving/prefix-sums-and-two-pointers]]).
:::
:::
