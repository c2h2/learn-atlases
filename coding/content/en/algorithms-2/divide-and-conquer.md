A teacher has a pile of $32$ exam papers to put into alphabetical order, and four helpful pupils. Sorting all $32$ alone, by sliding each paper into place in a growing sorted pile, means a lot of flicking back and forth. So she splits the pile into four piles of eight, gives one to each pupil, and asks them to sort their own pile. When the four sorted piles come back, she combines them: she looks at the top paper of each pile, takes whichever comes first in the alphabet, and repeats. Each pupil, if they are clever, can do the same thing with their pile of eight: split it in two, sort each half, and combine.

This way of working — split the problem into smaller problems *of the same kind*, solve those, and combine the answers — is called **divide and conquer**. You have met it twice already without the name: in [[algorithms-1/binary-search]], which throws away half of a sorted list at every step, and in [[algorithms-1/merge-sort]], which is the teacher's method made exact. This chapter studies the pattern itself. We will see how to write divide-and-conquer algorithms as recursive functions, how to prove them correct by induction, and — the main new skill — how to work out their running time, which no longer comes from counting loops but from an equation that the running time satisfies.

## The divide-and-conquer pattern

::: definition Divide and conquer {#def-dandc}
A **divide-and-conquer algorithm** solves a problem of size $n$ in three steps:

1. **Divide** the problem into one or more smaller **subproblems** of the same kind;
2. **Conquer** each subproblem by solving it recursively — with the same algorithm;
3. **Combine** the solutions of the subproblems into a solution of the original problem.

Problems small enough to solve directly, without dividing, are the **base cases**.
:::

Because the subproblems are solved "with the same algorithm", divide-and-conquer algorithms are naturally written as **recursive functions** — functions that call themselves ([[programming-techniques/recursion]]). The base case stops the recursion. Every recursive call must be on a strictly smaller problem, so that the sizes keep shrinking and must eventually reach a base case.

In this course we write algorithms in pseudocode in the style used by UK exam boards: `←` for assignment, `FUNCTION … ENDFUNCTION`, `IF … THEN … ELSE … ENDIF`, `WHILE … ENDWHILE`, and lists indexed from $0$. Here is the general shape.

::: algorithm Divide and conquer (template) {#alg-template}
```text
FUNCTION Solve(problem)
    IF problem is small enough THEN
        RETURN the answer, worked out directly        // base case
    ENDIF
    split problem into subproblems P1, P2, ..., Pk     // divide
    FOR each subproblem Pi
        Si ← Solve(Pi)                                 // conquer
    ENDFOR
    RETURN Combine(S1, S2, ..., Sk)                    // combine
ENDFUNCTION
```
:::

A first, very small example shows all three steps. To find the largest of a list of numbers, split the list into two halves, find the largest of each half, and return the larger of those two. A list of one item is the base case: its largest item is that item.

```python
def largest(xs, lo, hi):
    """Largest item of xs[lo..hi] (lo <= hi), by divide and conquer."""
    if lo == hi:
        return xs[lo]
    mid = (lo + hi) // 2
    a = largest(xs, lo, mid)
    b = largest(xs, mid + 1, hi)
    return a if a >= b else b

scores = [61, 74, 58, 92, 47, 88, 70]
print(largest(scores, 0, len(scores) - 1))
```

Output:

```text
92
```

Instead of slicing the list (which copies it), the function works on the part between positions `lo` and `hi` inclusive. Divide: pick the middle position. Conquer: two recursive calls. Combine: one comparison. A simple loop would do the same job equally well — both make $n - 1$ comparisons, as we will prove below — so this is not a reason to prefer divide and conquer. It is the simplest possible illustration of the pattern, and it shows how to reason about it.

### Why recursive algorithms are correct

Recursion can feel like cheating: the function uses itself before we have finished writing it. The reason it works is **mathematical induction** on the size of the problem ([School Maths Atlas: proof by induction](/a/school/lesson.php?c=sequences-and-proof&l=proof-by-induction)).

::: theorem Correctness of divide and conquer {#thm-induction}
Suppose that (1) the algorithm gives the right answer for every base case, (2) every recursive call is made on a strictly smaller problem, and (3) whenever the recursive calls return correct answers, the combine step produces a correct answer. Then the algorithm gives the right answer on every input.
:::

::: proof
We use strong induction on the size $n$ of the problem. Suppose the algorithm is correct on every problem smaller than $n$, and consider a problem of size $n$. If it is a base case, the answer is right by (1). Otherwise, by (2) every recursive call is on a smaller problem, so by the induction hypothesis each returns a correct answer, and then by (3) the combined answer is correct. So the algorithm is correct on problems of size $n$ as well, and by induction on all problems.
:::

For `largest`: a one-item part has that item as its largest (base case); the two halves are strictly shorter than the whole when `lo < hi`; and if `a` and `b` are the largest items of the two halves, the larger of them is the largest of the whole part, because every item lies in one half or the other. That is a complete proof. Notice what it does *not* need: we never had to follow the recursion all the way down. Trusting that the recursive calls work — the "recursive leap of faith" — is not faith at all, but induction.

## Binary search, recursively

Binary search fits the pattern with **one** subproblem. To look for a target in a sorted list, compare it with the middle item. If they are equal, we are done; if the target is larger, it can only be in the right half; otherwise only in the left half. Search that half the same way.

::: example Recursive binary search {#ex-binary-search}
Write binary search as a recursive function that prints the range it is searching, and trace it on a sorted list of $15$ primes, once for a target that is present and once for one that is not.
::: solution
```python
def binary_search(xs, target, lo, hi):
    """Return an index of target in the sorted slice xs[lo..hi], or -1."""
    print(f"search positions {lo}..{hi}")
    if lo > hi:                      # base case: nothing left to search
        return -1
    mid = (lo + hi) // 2
    if xs[mid] == target:            # base case: found it
        return mid
    elif xs[mid] < target:           # target can only be on the right
        return binary_search(xs, target, mid + 1, hi)
    else:                            # target can only be on the left
        return binary_search(xs, target, lo, mid - 1)

primes = [2, 3, 5, 7, 11, 13, 17, 19, 23, 29, 31, 37, 41, 43, 47]
print("found at", binary_search(primes, 37, 0, len(primes) - 1))
print("found at", binary_search(primes, 4, 0, len(primes) - 1))
```

Output:

```text
search positions 0..14
search positions 8..14
found at 11
search positions 0..14
search positions 0..6
search positions 0..2
search positions 2..2
search positions 2..1
found at -1
```

When searching for $37$, the middle of positions $0..14$ is position $7$, holding $19 < 37$, so the search moves to $8..14$, whose middle, position $11$, holds $37$. When searching for $4$, the part shrinks from $15$ positions to $7$, $3$, $1$ and finally $0$ — the empty part `2..1`, where `lo > hi` — and the function reports $-1$. Here the "combine" step is empty: the answer to the subproblem *is* the answer to the problem.
:::
:::

::: widget tracer
code: def binary_search(xs, target, lo, hi): |     """Return an index of target in the sorted slice xs[lo..hi], or -1.""" |     print(f"search positions {lo}..{hi}") |     if lo > hi: |         return -1 |     mid = (lo + hi) // 2 |     if xs[mid] == target: |         return mid |     elif xs[mid] < target: |         return binary_search(xs, target, mid + 1, hi) |     else: |         return binary_search(xs, target, lo, mid - 1) | | primes = [2, 3, 5, 7, 11, 13, 17, 19, 23, 29, 31, 37, 41, 43, 47] | print("found at", binary_search(primes, 37, 0, len(primes) - 1)) | print("found at", binary_search(primes, 4, 0, len(primes) - 1))
vars: lo; hi; mid
table: changes
caption: The program of [[#ex-binary-search]] (without its comments). Watch the Call stack panel during the search for 4: each call that does not finish pushes a frame with a smaller range, 0..14, 0..6, 0..2, 2..2 and finally the empty 2..1, five frames in all. The base case returns −1, and each waiting call hands that value straight back with its `return` — the empty "combine" step. How many frames does the search for 37 need?
:::

How many calls can there be? Each call that does not finish cuts the number of positions $m = hi - lo + 1$ to at most $\lfloor m/2 \rfloor$. Starting from $n$, the number of positions after $k$ calls is at most $n / 2^k$, which drops below $1$ once $2^k > n$. So there are at most $\lfloor \log_2 n \rfloor + 2$ calls, each doing $O(1)$ work: binary search is $O(\log n)$. With a million items, at most $21$ calls.

## Merge sort

Merge sort is the teacher's method from the start of the chapter. Divide the list into two halves, sort each half recursively, and **merge** the two sorted halves.

::: algorithm Merge sort {#alg-merge-sort}
```text
FUNCTION MergeSort(A)
    IF LEN(A) ≤ 1 THEN
        RETURN A                                   // already sorted
    ENDIF
    mid ← LEN(A) DIV 2
    left ← MergeSort(A[0 .. mid-1])
    right ← MergeSort(A[mid .. LEN(A)-1])
    RETURN Merge(left, right)
ENDFUNCTION

FUNCTION Merge(L, R)                               // L and R are sorted
    result ← empty list
    i ← 0
    j ← 0
    WHILE i < LEN(L) AND j < LEN(R)
        IF L[i] ≤ R[j] THEN
            append L[i] to result
            i ← i + 1
        ELSE
            append R[j] to result
            j ← j + 1
        ENDIF
    ENDWHILE
    append the remaining items L[i ..] and R[j ..] to result
    RETURN result
ENDFUNCTION
```
:::

The real work is in `Merge`. Both input lists are sorted, so the smallest remaining item overall is always at the front of one of them; `Merge` repeatedly compares the two front items and moves the smaller one to the result. When one list runs out, everything left in the other is larger than everything already taken, and is copied across in order. Each comparison moves one item to the result, so merging lists with $n$ items in total takes **at most $n - 1$ comparisons** — at most one per item, and the last item never needs one.

Here it is in Python, with a counter for comparisons and a line printed for every merge, indented by the depth of the recursion.

```python
comparisons = 0

def merge(left, right):
    """Merge two sorted lists into one sorted list."""
    global comparisons
    result = []
    i = j = 0
    while i < len(left) and j < len(right):
        comparisons += 1
        if left[i] <= right[j]:
            result.append(left[i])
            i += 1
        else:
            result.append(right[j])
            j += 1
    result.extend(left[i:])      # at most one of these
    result.extend(right[j:])     # two lines adds anything
    return result

def merge_sort(xs, depth=0):
    if len(xs) <= 1:                 # base case
        return xs
    mid = len(xs) // 2
    left = merge_sort(xs[:mid], depth + 1)     # conquer
    right = merge_sort(xs[mid:], depth + 1)
    merged = merge(left, right)                # combine
    print("  " * depth + f"merge {left} + {right} -> {merged}")
    return merged

print(merge_sort([38, 27, 43, 3, 9, 82, 10, 15]))
print("comparisons:", comparisons)
```

Output:

```text
    merge [38] + [27] -> [27, 38]
    merge [43] + [3] -> [3, 43]
  merge [27, 38] + [3, 43] -> [3, 27, 38, 43]
    merge [9] + [82] -> [9, 82]
    merge [10] + [15] -> [10, 15]
  merge [9, 82] + [10, 15] -> [9, 10, 15, 82]
merge [3, 27, 38, 43] + [9, 10, 15, 82] -> [3, 9, 10, 15, 27, 38, 43, 82]
[3, 9, 10, 15, 27, 38, 43, 82]
comparisons: 17
```

The order of the printed lines is worth studying. The first merge to *finish* is the one of `[38]` and `[27]`, deep down on the left; the top-level merge finishes last. The recursion goes all the way down the left side before it does anything on the right — the same order in which a depth-first search explores a tree, as the figure shows.

::: widget graph
nodes: 38 27 43 3 9 82 10 15@7,3; 38 27 43 3@3,2; 38 27@1,1; 38@0,0; 27@2,0; 43 3@5,1; 43@4,0; 3@6,0; 9 82 10 15@11,2; 9 82@9,1; 9@8,0; 82@10,0; 10 15@13,1; 10@12,0; 15@14,0
edges: 38 27 43 3 9 82 10 15-38 27 43 3; 38 27 43 3-38 27; 38 27-38; 38 27-27; 38 27 43 3-43 3; 43 3-43; 43 3-3; 38 27 43 3 9 82 10 15-9 82 10 15; 9 82 10 15-9 82; 9 82-9; 9 82-82; 9 82 10 15-10 15; 10 15-10; 10 15-15
algorithm: dfs
start: 38 27 43 3 9 82 10 15
caption: The **recursion tree** of merge sort on eight numbers: each box is one call of `merge_sort`, and its children are the two calls it makes. Step through the depth-first search: the order in which boxes are *discovered* is the order in which the calls start, and the order in which they are *finished* is the order in which they return — each finished box with two children is exactly where a merge happens. There are $15$ calls in all, on four levels, and on every level the lists together hold all $8$ numbers.
:::

::: example Tracing a merge {#ex-merge-trace}
Merge the sorted lists $L = [3, 27, 38, 43]$ and $R = [9, 10, 15, 82]$ by hand, recording each comparison, and check the count against the program above.
::: solution
| comparison | taken | result so far |
|---|---|---|
| $3$ vs $9$ | $3$ from $L$ | $[3]$ |
| $27$ vs $9$ | $9$ from $R$ | $[3, 9]$ |
| $27$ vs $10$ | $10$ from $R$ | $[3, 9, 10]$ |
| $27$ vs $15$ | $15$ from $R$ | $[3, 9, 10, 15]$ |
| $27$ vs $82$ | $27$ from $L$ | $[3, 9, 10, 15, 27]$ |
| $38$ vs $82$ | $38$ from $L$ | $[3, 9, 10, 15, 27, 38]$ |
| $43$ vs $82$ | $43$ from $L$ | $[3, 9, 10, 15, 27, 38, 43]$ |

Now $L$ is used up, and the rest of $R$, which is $[82]$, is copied across with no further comparisons. That is $7 = 8 - 1$ comparisons, the most possible for $8$ items. The two merges on the level below took $3$ comparisons each, and the four merges of single items took $1$ each, so the total is $7 + 3 + 3 + 4 \times 1 = 17$, matching the program.
:::
:::

::: widget sorter
list: 38; 27; 43; 3; 9; 82; 10; 15
algorithm: merge
caption: Merge sort on the same eight numbers, one comparison at a time. Watch the halves being merged from the bottom of the recursion tree upwards: first pairs, then fours, then the whole list. The comparison counter should finish at $17$, as in the program. Press Reversed and run it again: merge sort's count changes much less with the input than insertion sort's does — try both.
:::

::: theorem Merge sort is correct {#thm-ms-correct}
`MergeSort` returns the items of its input in non-decreasing order.
:::

::: proof
By [[#thm-induction]]. Base case: a list of $0$ or $1$ items is sorted. Smaller calls: when $n \ge 2$ the two halves have $\lfloor n/2 \rfloor$ and $\lceil n/2 \rceil$ items, both less than $n$. Combine: we must show that `Merge` of two sorted lists is sorted and contains all their items. An invariant of the `WHILE` loop is: "`result` holds the items $L[0..i-1]$ and $R[0..j-1]$ in sorted order, and each of them is $\le$ every item of $L[i..]$ and $R[j..]$." It holds at the start (everything is empty). Each pass appends the smaller of $L[i]$ and $R[j]$; since both lists are sorted, that item is $\le$ every remaining item, so the invariant is maintained. When the loop stops, one list is used up, and the remaining items of the other are sorted and $\ge$ everything in `result`, so appending them gives a sorted list of all the items.
:::

### How fast is merge sort?

We cannot find the running time of a recursive function by counting loops, because the function's own cost appears inside itself. Instead we write an equation. Let $T(n)$ be the largest number of comparisons merge sort makes on a list of $n$ items. A list of one item needs none, and a longer list needs the comparisons of its two halves plus at most $n - 1$ for the merge:

$$
T(1) = 0, \qquad T(n) \le T\!\left(\lfloor n/2 \rfloor\right) + T\!\left(\lceil n/2 \rceil\right) + (n - 1).
$$ {#eq-ms-recurrence}

An equation that defines a function in terms of its own values on smaller inputs is called a **recurrence**. The easiest way to solve this one is to look at the recursion tree.

::: theorem Merge sort is $O(n \log n)$ {#thm-ms-time}
If $n$ is a power of $2$, merge sort makes at most $n \log_2 n$ comparisons on a list of $n$ items. For every $n$, its running time is $O(n \log n)$ in the best, average and worst cases.
:::

::: proof
*The recursion tree.* Draw a box for each call, as in the figure above. The top box has $n$ items; the next level has two boxes with $n/2$ items each; the next has four boxes of $n/4$; and so on, until the bottom level has $n$ boxes of one item. Halving $n$ until we reach $1$ takes $\log_2 n$ steps, so there are $\log_2 n$ levels at which merging happens. On each such level the boxes hold all $n$ items between them, so the merges on that level make fewer than $n$ comparisons in total. Altogether: fewer than $n \cdot \log_2 n$ comparisons.

*The same thing by induction.* We show $T(n) \le n \log_2 n$ for $n = 2^k$. For $n = 1$, $T(1) = 0 = 1 \cdot \log_2 1$. If it holds for $n/2$, then

$$
T(n) \le 2\,T(n/2) + n - 1 \le 2 \cdot \frac{n}{2}\log_2\frac{n}{2} + n = n(\log_2 n - 1) + n = n \log_2 n.
$$

For $n$ that is not a power of two, round $n$ up to the next power of two $N < 2n$; the tree for $n$ has no more levels than the tree for $N$, so the count is at most about $n \log_2 (2n)$, still $O(n \log n)$. Merge sort always splits and always merges whatever the input, so even its best case is $\Theta(n \log n)$ — it does at least about $\tfrac12 n \log_2 n$ comparisons, because each merge of two lists makes at least as many comparisons as the shorter list has items.
:::

For our eight numbers the bound gives $8 \times 3 = 24$; the actual count, $17$, is the most merge sort ever needs for $8$ items. The bound is what matters for large lists: sorting a million items takes at most about $20$ million comparisons, against about $500$ thousand million ($n^2/2$) for insertion sort in its worst case.

::: widget plot
f: x*log2(x); x*(x-1)/2
x: 1, 200
y: 0, 8000
labels: n\log_2 n \text{ (merge sort)}; n(n-1)/2 \text{ (insertion sort, worst case)}
caption: Worst-case comparisons of merge sort (at most $n\log_2 n$) and insertion sort ($n(n-1)/2$). Up to about $n = 10$ the two are similar — which is why fast library sorts switch to insertion sort for very short pieces — but by $n = 200$ insertion sort needs $19\,900$ comparisons, off the top of this picture, against about $1529$ for merge sort.
:::

Merge sort has one cost that the comparison count hides: `Merge` builds a new list, so the algorithm needs $O(n)$ extra memory. That is the main reason why quicksort, which sorts in place, is often preferred in practice ([[algorithms-2/quicksort]]).

::: quiz
A list of $16$ items is sorted with merge sort. How many levels of merging are there, and what is the most comparisons the top-level merge can need?
- [ ] $16$ levels; $16$ comparisons
- [x] $4$ levels; $15$ comparisons
- [ ] $4$ levels; $8$ comparisons
- [ ] $8$ levels; $15$ comparisons
::: solution
Halving $16 \to 8 \to 4 \to 2 \to 1$ takes $4$ steps, so there are $\log_2 16 = 4$ levels of merging. The top-level merge combines two sorted lists of $8$ items, $16$ items in total, and needs at most $16 - 1 = 15$ comparisons. The total is at most $16 \times 4 = 64$ (in fact at most $49$).
:::
:::

## Fast powers

Computing $x^n$ by multiplying $x$ by itself takes $n - 1$ multiplications. Divide and conquer does much better, using

$$
x^n = \begin{cases} \left(x^{n/2}\right)^2 & \text{if } n \text{ is even}, \\ \left(x^{(n-1)/2}\right)^2 \cdot x & \text{if } n \text{ is odd}. \end{cases}
$$ {#eq-fast-power}

There is one subproblem, half the size, and it is solved **once** and its answer used twice — that is the whole trick.

```python
multiplications = 0

def power(x, n):
    """Return x ** n for a whole number n >= 0, by divide and conquer."""
    global multiplications
    if n == 0:
        return 1
    half = power(x, n // 2)          # one smaller problem, solved once
    multiplications += 1
    result = half * half
    if n % 2 == 1:
        multiplications += 1
        result = result * x
    return result

print(power(3, 13), 3 ** 13, multiplications)
multiplications = 0
print(power(2, 1000) == 2 ** 1000, multiplications)
```

Output:

```text
1594323 1594323 7
True 16
```

::: example Fast power by hand {#ex-power-trace}
Trace `power(3, 13)` and count the multiplications.
::: solution
The calls go down $13 \to 6 \to 3 \to 1 \to 0$ (each is `n // 2` of the one before), and the answers come back up:

| call | `half` | `half * half` | times `x`? | returns |
|---|---|---|---|---|
| `power(3, 0)` | — | — | — | $1$ |
| `power(3, 1)` | $1$ | $1$ | yes ($1$ is odd) | $3$ |
| `power(3, 3)` | $3$ | $9$ | yes | $27$ |
| `power(3, 6)` | $27$ | $729$ | no | $729$ |
| `power(3, 13)` | $729$ | $531441$ | yes | $1594323$ |

There are $4$ squarings and $3$ extra multiplications by $x$ (for the odd values $1$, $3$ and $13$): $7$ multiplications instead of $12$. For $2^{1000}$ the function needs $16$ instead of $999$.

In general $n$ is halved at each call, so there are about $\log_2 n$ calls, each with at most $2$ multiplications: fast power is $O(\log n)$. If the function instead computed `power(x, n // 2) * power(x, n // 2)` — *two* recursive calls on the same subproblem — it would make about $n$ multiplications again, and all the benefit would be lost.
:::
:::

Fast powers are much more than a curiosity. With every product reduced modulo some number $m$, the same algorithm computes $x^n \bmod m$ for numbers hundreds of digits long, which is the central calculation of RSA, an encryption method that has long been used to protect web traffic ([[networks-and-security]] describes what encryption is for). Contest programmers use it constantly ([[olympiad-problem-solving/number-theory-for-contests]]).

## Solving recurrences

Each divide-and-conquer algorithm leads to a recurrence: the cost for size $n$ equals the cost of the subproblems plus the cost of dividing and combining. A few patterns cover almost every algorithm you will meet at school, and it is worth knowing them by heart.

::: theorem Five common recurrences {#thm-recurrences}
Let $T(1)$ be a constant. Then:

| recurrence | solution | example |
|---|---|---|
| $T(n) = T(n/2) + O(1)$ | $O(\log n)$ | binary search, fast power |
| $T(n) = 2T(n/2) + O(1)$ | $O(n)$ | `largest` above |
| $T(n) = 2T(n/2) + O(n)$ | $O(n \log n)$ | merge sort |
| $T(n) = T(n-1) + O(1)$ | $O(n)$ | recursive sum of a list, item by item |
| $T(n) = T(n-1) + O(n)$ | $O(n^2)$ | quicksort in its worst case |
:::

::: proof
Each follows from adding up the work on every level of the recursion tree.

- $T(n/2) + c$: there are $\log_2 n$ levels with one call each, each doing $c$ work: $c\log_2 n$.
- $2T(n/2) + c$: the levels have $1, 2, 4, \dots, n$ calls, each doing $c$ work: $c(1 + 2 + \dots + n) = c(2n - 1)$, which is $O(n)$.
- $2T(n/2) + cn$: every level does $cn$ work in total and there are $\log_2 n$ levels: $cn\log_2 n$.
- $T(n-1) + c$: $n$ levels of one call each: $cn$.
- $T(n-1) + cn$: the levels do $cn, c(n-1), \dots, c$ work: $c\,n(n+1)/2$, which is $O(n^2)$.
:::

Compare the second and third rows. Both split into two halves; the only difference is whether the combine step is constant or linear, and that is the difference between $O(n)$ and $O(n \log n)$. Compare also the first and fourth rows: shrinking the problem by *half* each time gives a logarithm, shrinking it by *one* gives a linear cost. The gains of divide and conquer come from making the subproblems a **fraction** of the original, not merely smaller. (University courses package all the halving-type recurrences into one result, the "master theorem": see [Computer Science Atlas: divide and conquer](/a/cs/lesson.php?c=algorithms&l=divide-and-conquer).)

::: example Counting comparisons in `largest` {#ex-largest-count}
Write the recurrence for the number of comparisons $C(n)$ made by `largest` on $n$ items, and solve it exactly.
::: solution
One item needs no comparison: $C(1) = 0$. For $n \ge 2$, the two halves have $a$ and $b$ items with $a + b = n$, and the combine step makes one comparison: $C(n) = C(a) + C(b) + 1$.

Guess from small cases: $C(1) = 0$, $C(2) = 0 + 0 + 1 = 1$, $C(3) = C(2) + C(1) + 1 = 2$, $C(4) = 1 + 1 + 1 = 3$. The guess is $C(n) = n - 1$, and induction confirms it: $C(n) = (a - 1) + (b - 1) + 1 = a + b - 1 = n - 1$. So `largest` makes exactly $n - 1$ comparisons, the same as a loop. There is a neat reason: each comparison eliminates one number as "not the largest", and $n - 1$ numbers must be eliminated.
:::
:::

::: warning Recursion that never reaches a base case
Every recursive call must be on a strictly *smaller* problem, and every chain of smaller problems must reach a base case. Two classic slips break this. In binary search, writing `binary_search(xs, target, mid, hi)` instead of `mid + 1` means that when `lo == mid` the call is on exactly the same range again, for ever. In merge sort, a base case of `len(xs) == 0` instead of `len(xs) <= 1` means a one-item list is split into an empty list and the same one-item list, which is split again and again. Python gives up with `RecursionError: maximum recursion depth exceeded`. When you see that error, ask: which call does not make the problem smaller?
:::

## When divide and conquer goes wrong

Divide and conquer works best when the subproblems are **independent** — when solving one does not repeat the work of another. The two halves of merge sort share no items, so nothing is done twice. Contrast this with the Fibonacci numbers, defined by $F(0) = 0$, $F(1) = 1$ and $F(n) = F(n-1) + F(n-2)$. The obvious recursive function

```python
def fib(n):
    if n <= 1:
        return n
    return fib(n - 1) + fib(n - 2)
```

splits the problem of size $n$ into two smaller ones, so it *looks* like divide and conquer. But the subproblems overlap: `fib(n - 1)` itself calls `fib(n - 2)`, which the top call also computes, and the duplication compounds at every level. The number of calls grows like the Fibonacci numbers themselves, roughly $1.6^n$ — exponential time, for a problem a simple loop solves in $O(n)$. The cure, remembering the answers to subproblems so that each is solved only once, is the subject of [[algorithms-2/dynamic-programming]].

A second danger is **unbalanced** splitting. If a list of $n$ items is split into pieces of size $1$ and $n - 1$, the recursion tree has $n$ levels instead of $\log_2 n$, and an $O(n)$ combine step gives $O(n^2)$ in total (the last row of [[#thm-recurrences]]). This is precisely what happens to quicksort when its pivot is chosen badly, as the next chapter shows.

::: quiz
Which recurrence describes an algorithm that splits a problem of size $n$ into **two** halves, solves both recursively, and combines the answers with a **single loop over all $n$ items**?
- [ ] $T(n) = T(n/2) + O(n)$
- [x] $T(n) = 2T(n/2) + O(n)$
- [ ] $T(n) = 2T(n-1) + O(1)$
- [ ] $T(n) = T(n-1) + O(n)$
::: solution
Two subproblems of half the size give $2T(n/2)$, and a loop over all $n$ items adds $O(n)$, so $T(n) = 2T(n/2) + O(n)$, whose solution is $O(n \log n)$ ([[#thm-recurrences]]). This is the recurrence of merge sort. ($T(n) = 2T(n-1) + O(1)$, with two subproblems only one smaller, is exponential: it describes, for example, the Towers of Hanoi.)
:::
:::

::: history
John von Neumann wrote a merge sort for the EDVAC computer in 1945, one of the very first programs planned for a stored-program computer; sorting was one of the jobs that had to be shown to be practical before such machines were built. Binary search is even older as an idea — people looked up words in dictionaries that way long before computers — and it was discussed as a computer method by John Mauchly in 1946. Yet correct code for it proved surprisingly hard: Donald Knuth noted that the first published binary search that worked for every list length appeared only in 1962. Fast exponentiation by repeated squaring is far older still: a version of it appears in the Indian mathematician Pingala's work on poetic metres, over two thousand years ago.
:::

## Where this leads

Divide and conquer reappears throughout the rest of the course. [[algorithms-2/quicksort]] divides differently from merge sort — the hard work is in the split, and the combine step is empty — and shows what an unbalanced split costs. [[algorithms-2/tree-traversal]] applies the same recursive thinking to trees, where the subproblems are the left and right subtrees. [[algorithms-2/dynamic-programming]] handles the problems whose subproblems overlap. University courses go further, to algorithms that multiply huge numbers and matrices faster than the school methods by clever splitting: see [Computer Science Atlas: divide and conquer](/a/cs/lesson.php?c=algorithms&l=divide-and-conquer).

::: summary
- **Divide and conquer** splits a problem into smaller problems of the same kind, solves them recursively and combines the answers; base cases are solved directly.
- A recursive algorithm is correct if its base cases are right, every call is on a smaller problem, and the combine step is right — this is **induction** ([[#thm-induction]]).
- **Binary search** keeps one half-size subproblem: $O(\log n)$. **Merge sort** solves two halves and merges in $O(n)$: $O(n\log n)$ in every case, with $O(n)$ extra memory.
- **Fast power** computes $x^n$ with $O(\log n)$ multiplications by solving the half-size problem *once* and squaring.
- The cost of a recursive algorithm satisfies a **recurrence**; the recursion tree solves the common ones ([[#thm-recurrences]]). Shrinking by a fraction gives logarithms; shrinking by one does not.
- Divide and conquer needs independent subproblems (overlapping ones lead to dynamic programming) and balanced splits.
:::

## Exercises

::: exercise Merging by hand {level=1 check="6"}
Merge the sorted lists $[2, 5, 9]$ and $[1, 6, 7, 8]$ using `Merge` from [[#alg-merge-sort]]. Write down the result and count the comparisons. (Enter the number of comparisons.)
::: solution
| comparison | taken |
|---|---|
| $2$ vs $1$ | $1$ |
| $2$ vs $6$ | $2$ |
| $5$ vs $6$ | $5$ |
| $9$ vs $6$ | $6$ |
| $9$ vs $7$ | $7$ |
| $9$ vs $8$ | $8$ |

The second list is now used up and $9$ is copied across without a comparison. Result $[1, 2, 5, 6, 7, 8, 9]$, after $6$ comparisons.
:::
:::

::: exercise Counting calls {level=1 check="19"}
How many times is `merge_sort` called in total (including the first call) when it sorts a list of $10$ items? (Enter the number of calls.)
::: hint
Every call on more than one item makes exactly two more calls, and the calls on single items make none.
:::
::: solution
The calls form a tree. The bottom calls are on single items, and there are $10$ of them, one per item. Every other call splits its list into two non-empty parts; a tree in which every inner box has exactly two children has one fewer inner box than bottom boxes, so there are $9$ inner calls. Total $10 + 9 = 19$. (Adding a counter to the function confirms it prints `19`.) In general merge sort makes $2n - 1$ calls on $n \ge 1$ items.
:::
:::

::: exercise Tracing binary search {level=1}
Using the recursive `binary_search` and the list `primes` from this chapter, write down the range `lo..hi` of every call made when searching for $13$, and the value returned.
::: solution
- `0..14`: `mid` $= 7$, `primes[7]` $= 19 > 13$, so search the left part.
- `0..6`: `mid` $= 3$, `primes[3]` $= 7 < 13$, so search the right part.
- `4..6`: `mid` $= 5$, `primes[5]` $= 13$: found.

The function returns $5$ after $3$ calls.
:::
:::

::: exercise Fast power count {level=2 check="10"}
How many multiplications does `power(x, 100)` from this chapter perform? (Enter the number.)
::: solution
The calls are on $100, 50, 25, 12, 6, 3, 1$ (and $0$, which multiplies nothing). Each of these seven calls squares once: $7$ multiplications. The odd values $25$, $3$ and $1$ each add one more multiplication by $x$: $3$. Total $10$. In binary, $100 = 1100100_2$ has $7$ digits, three of them ones — the squarings match the digits and the extra multiplications match the ones.
:::
:::

::: exercise Find the bug {level=2}
This version of merge sort never finishes on `[5, 2]`; Python stops it with `RecursionError`. Find the mistake and explain exactly which call repeats.

```python
def merge_sort_bug(xs):
    if len(xs) == 0:
        return xs
    mid = len(xs) // 2
    left = merge_sort_bug(xs[:mid])
    right = merge_sort_bug(xs[mid:])
    return merge(left, right)
```
::: solution
The base case is wrong: it should be `len(xs) <= 1`. On `[5, 2]`, `mid` is $1$ and the calls on `[5]` and `[2]` are made. On `[5]`, `mid` is `1 // 2 = 0`, so `xs[:0]` is `[]` (fine — the base case returns it) but `xs[0:]` is `[5]`, the same list again. That call does the same thing, for ever. The problem is not made smaller, which breaks condition (2) of [[#thm-induction]]. With `len(xs) <= 1` a one-item list is returned at once.
:::
:::

::: exercise Recurrences {level=2}
Give the Big-O solution of each recurrence, using [[#thm-recurrences]] or a recursion tree, and describe an algorithm with that shape.

(a) $T(n) = T(n/2) + O(1)$  (b) $T(n) = T(n - 1) + O(n)$  (c) $T(n) = 2T(n/2) + O(n)$  (d) $T(n) = 3T(n/3) + O(n)$
::: solution
(a) $O(\log n)$: binary search, fast power.

(b) $O(n^2)$: an algorithm that does a linear amount of work to remove one item and then recurses on the rest — for example selection sort written recursively (find the smallest, put it first, sort the remaining $n - 1$), or quicksort with the worst pivot.

(c) $O(n\log n)$: merge sort.

(d) $O(n \log n)$ again: the recursion tree has $\log_3 n$ levels, each doing $O(n)$ work in total, and $\log_3 n = \log_2 n / \log_2 3$ differs from $\log_2 n$ only by a constant factor. A merge sort that splits into three parts and merges three lists has this shape — no better than two parts, in Big-O terms.
:::
:::

::: exercise Counting inversions {level=3 check="10"}
An **inversion** in a list is a pair of positions $i < j$ with `xs[i] > xs[j]`: a pair in the wrong order. A list in reverse order has the most. Counting them with two nested loops is $O(n^2)$. Adapt merge sort to count them in $O(n \log n)$, and use your program to count the inversions in `[8, 4, 2, 1, 7, 3]`. (Enter the number of inversions.)
::: hint
When `merge` takes an item from the *right* list while items remain in the left list, that right item is smaller than every one of them.
:::
::: solution
Every inversion either lies inside the left half, inside the right half, or has one item in each. The first two kinds are counted by the recursive calls. The third kind is counted during the merge: when `right[j]` is taken while `left[i:]` still holds `len(left) - i` items, each of those is larger than `right[j]` and came before it in the original list.

```python
def count_inversions(xs):
    """Return (sorted copy of xs, number of pairs i < j with xs[i] > xs[j])."""
    if len(xs) <= 1:
        return xs, 0
    mid = len(xs) // 2
    left, a = count_inversions(xs[:mid])
    right, b = count_inversions(xs[mid:])
    merged = []
    i = j = 0
    cross = 0
    while i < len(left) and j < len(right):
        if left[i] <= right[j]:
            merged.append(left[i])
            i += 1
        else:
            merged.append(right[j])
            j += 1
            cross += len(left) - i     # right[j] is smaller than all of left[i:]
    merged.extend(left[i:])
    merged.extend(right[j:])
    return merged, a + b + cross

print(count_inversions([8, 4, 2, 1, 7, 3]))
```

Output:

```text
([1, 2, 3, 4, 7, 8], 10)
```

There are $10$ inversions; a brute-force count over all $15$ pairs agrees. The extra work in each merge is $O(1)$ per step, so the recurrence is still $T(n) = 2T(n/2) + O(n)$ and the method is $O(n\log n)$. Inversion counts measure how far a list is from sorted: insertion sort makes exactly one swap per inversion.
:::
:::

::: exercise A sharper bound {level=3}
For $n = 2^k$, prove by induction that merge sort makes **at most** $n\log_2 n - n + 1$ comparisons. Check the bound for $n = 8$ against the run in this chapter.
::: solution
Let $W(n)$ be the most comparisons for $n$ items; then $W(1) = 0$ and $W(n) \le 2W(n/2) + n - 1$. Claim: $W(n) \le n\log_2 n - n + 1$.

For $n = 1$: $1 \cdot 0 - 1 + 1 = 0$. Suppose it holds for $n/2$. Then

$$
W(n) \le 2\left(\frac n2 \log_2 \frac n2 - \frac n2 + 1\right) + n - 1 = n(\log_2 n - 1) - n + 2 + n - 1 = n\log_2 n - n + 1.
$$

For $n = 8$: $8 \times 3 - 8 + 1 = 17$, exactly the number of comparisons in the run above — that input happened to be a worst case, needing the full $n - 1$ comparisons in every merge.
:::
:::

::: exercise Largest and smallest together {level=3 check="22"}
Finding both the largest and the smallest of $n$ numbers with two separate loops takes $2n - 2$ comparisons. A divide-and-conquer method does better: for one item, it is both; for two items, one comparison decides which is which; for more, find (largest, smallest) of each half and combine with **two** comparisons (largest against largest, smallest against smallest). How many comparisons does this make for $n = 16$? (Enter the number.)
::: solution
Let $M(n)$ be the number of comparisons. $M(2) = 1$, and for $n \ge 4$ a power of two, $M(n) = 2M(n/2) + 2$. So $M(4) = 2 + 2 = 4$, $M(8) = 8 + 2 = 10$, $M(16) = 20 + 2 = 22$. In general $M(n) = \tfrac32 n - 2$ for $n$ a power of two, against $2n - 2 = 30$ for two loops. The saving comes from the base case: two items are sorted into "larger" and "smaller" with one comparison, and each is then only a candidate for one of the two titles.
:::
:::
