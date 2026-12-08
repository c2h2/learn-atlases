We now have five algorithms: two for searching and three for sorting. They all give correct answers. So which should we use? Suppose you are building a music app with a library of 50,000 songs. When the user types a title, should the app search with linear search or binary search? When the user asks for the songs in alphabetical order, should it sort them with bubble sort, insertion sort or merge sort? And if a friend says "just time them all and pick the fastest", is that a good plan?

Timing is less useful than it sounds. The same program runs at different speeds on a new laptop and an old phone, and even on the same machine it runs at different speeds depending on what else the computer is doing. A test on 100 songs may say nothing about 50,000. What we really want to know does not depend on the machine at all: **how does the amount of work grow as the data grows?** An algorithm whose work doubles when the data doubles will cope with a big library; one whose work goes up four times will not.

This chapter brings together the counts from the last five chapters and compares them properly. We measure work by counting steps, see the handful of patterns in which step counts grow, look at the best and worst cases and at memory as well as time, and finish with how to choose an algorithm for a job — which is often not the one that is fastest in the worst case.

## Counting steps {#sec-counting}

::: definition Input size and step count {#def-step-count}
The **input size** $n$ is a measure of how much data an algorithm is given — for searching and sorting, the number of items in the list. The **step count** of an algorithm on an input is the number of times it carries out its basic step. For searching and sorting the basic step is a **comparison** between two items, because every other operation happens at most a fixed number of times per comparison.
:::

Counting comparisons ignores a lot: how long one comparison takes, the cost of swapping, the loop counters. That is deliberate. Those costs differ from computer to computer and language to language, but they change the total only by a fixed factor — twice as slow, three times as fast. The way the count **grows** with $n$ stays the same on every machine, and for large $n$ that is what decides which algorithm wins.

Here are the counts we found in the last five chapters, for a list of $n$ items.

| algorithm | best case | worst case | needs a sorted list? | extra memory |
|---|---|---|---|---|
| linear search | 1 | $n$ | no | none |
| binary search | 1 | about $\log_2 n$ | **yes** | none |
| bubble sort | $n - 1$ | $\frac{n(n-1)}{2}$ | — | none |
| insertion sort | $n - 1$ | $\frac{n(n-1)}{2}$ | — | none |
| merge sort | about $\frac{n}{2}\log_2 n$ | about $n \log_2 n$ | — | about $n$ items |

Here $\log_2 n$ is the number of times $n$ can be halved before it reaches 1 — about 10 for a thousand, 20 for a million. The rest of the chapter is about reading this table.

## How step counts grow {#sec-growth}

Almost every algorithm you will meet at school has a step count that grows in one of a few standard ways.

::: definition Common growth rates {#def-growth}
As the input size $n$ grows, an algorithm's step count may grow

- **logarithmically**, like $\log_2 n$ — adding one step each time $n$ doubles (binary search);
- **linearly**, like $n$ — in proportion to $n$ (linear search);
- like $n \log_2 n$ — a little faster than linearly (merge sort);
- **quadratically**, like $n^2$ — in proportion to the square of $n$ (bubble sort and insertion sort in the worst case).

Fixed amounts added on (such as "$- 1$") and fixed multipliers (such as "$\frac{1}{2}$") do not change the growth rate: $\frac{n(n-1)}{2}$ grows quadratically, and $3n + 5$ grows linearly.
:::

Numbers make the difference vivid.

| $n$ | $\log_2 n$ | $n$ | $n \log_2 n$ | $\frac{n(n-1)}{2}$ |
|---|---|---|---|---|
| 10 | 3.3 | 10 | 33 | 45 |
| 100 | 6.6 | 100 | 664 | 4,950 |
| 1,000 | 10.0 | 1,000 | 9,966 | 499,500 |
| 1,000,000 | 19.9 | 1,000,000 | 19,931,569 | 499,999,500,000 |

For ten items every column is small, and it barely matters which algorithm we use. By a million items, the columns differ by factors of thousands and millions. If a computer does a hundred million comparisons a second, the last column takes almost an hour and a half, the one before it a fifth of a second.

::: widget plot
f: log2(x); x; x*log2(x); x^2/2
x: 1, 40
y: 0, 220
labels: \log_2 n; n; n\log_2 n; n^2/2
caption: The four growth rates for $n$ from 1 to 40. Even on this small range the quadratic curve leaves the picture at about $n = 21$, while $\log_2 n$ has not yet reached 6. The $n \log_2 n$ curve starts close to the straight line $n$ but bends gently upwards. Imagine the picture stretched to $n$ = a million: the quadratic curve would be about 25,000 times higher than $n \log_2 n$.
:::

The quickest way to recognise a growth rate is to ask what happens when the input **doubles**.

::: theorem The doubling test {#thm-doubling}
When the input size $n$ doubles,

- a logarithmic step count goes up by about **1**;
- a linear step count about **doubles**;
- an $n \log_2 n$ step count a little more than doubles;
- a quadratic step count about **quadruples** (goes up 4 times).
:::

::: proof
For $\log_2 n$: doubling $n$ adds one more halving, so $\log_2 (2n) = \log_2 n + 1$. For a linear count $c \times n$, the count for $2n$ is $c \times 2n$, twice as much. For $n \log_2 n$: $2n \times \log_2 (2n) = 2n(\log_2 n + 1)$, which is twice the old count plus $2n$. For a quadratic count $c \times n^2$, the count for $2n$ is $c \times (2n)^2 = 4 \times c \times n^2$. Added constants such as the $-1$ in $\frac{n(n-1)}{2}$ make these only approximately true, and the approximation gets better as $n$ grows.
:::

::: example A doubling experiment with sorting {#ex-double-sort}
Count bubble sort's comparisons on reversed lists of 100, 200, 400 and 800 items. Does the count behave as the doubling test predicts?
::: solution
`list(range(n, 0, -1))` makes the list `[n, n-1, ..., 2, 1]`, the worst case.

```python
for n in [100, 200, 400, 800]:
    items = list(range(n, 0, -1))
    comparisons = 0
    end = n
    swapped = True
    while swapped and end > 1:
        swapped = False
        for i in range(end - 1):
            comparisons = comparisons + 1
            if items[i] > items[i + 1]:
                items[i], items[i + 1] = items[i + 1], items[i]
                swapped = True
        end = end - 1
    print(n, comparisons)
```

Output:

```text
100 4950
200 19900
400 79800
800 319600
```

Each time $n$ doubles, the count goes up by a factor of about 4: $19900 / 4950 \approx 4.02$, $79800 / 19900 \approx 4.01$, $319600 / 79800 \approx 4.005$. That is quadratic growth, as $\frac{n(n-1)}{2}$ promised, and the ratio gets closer to 4 as $n$ grows. Following the pattern, 1,600 items would need about 1.3 million comparisons and 3,200 items about 5 million.
:::
:::

::: example A doubling experiment with searching {#ex-double-search}
Count the comparisons that linear search and binary search make when looking for a target that is not in a sorted list of 100, 200, 400 and 800 items.
::: solution
The list is `[0, 1, 2, ..., n-1]` and the target is `n`, bigger than every item.

```python
for n in [100, 200, 400, 800]:
    items = list(range(n))
    target = n
    linear = 0
    for item in items:
        linear = linear + 1
        if item == target:
            break
    binary = 0
    low = 0
    high = n - 1
    while low <= high:
        mid = (low + high) // 2
        binary = binary + 1
        if items[mid] == target:
            break
        elif items[mid] < target:
            low = mid + 1
        else:
            high = mid - 1
    print(n, linear, binary)
```

Output:

```text
100 100 7
200 200 8
400 400 9
800 800 10
```

Linear search doubles every time — linear growth. Binary search goes up by exactly **one** every time — logarithmic growth. Continue the doubling ten more times, to 819,200 items, and linear search needs 819,200 comparisons while binary search needs 20.
:::
:::

::: widget searcher
list: 2; 5; 8; 11; 14; 17; 20; 23; 26; 29; 32; 35; 38; 41; 44; 47; 50; 53; 56; 59; 62; 65; 68; 71; 74; 77; 80; 83; 86; 89; 92; 95
target: 95
method: both
caption: Linear and binary search on 32 sorted items. Looking for 95, the last item, linear search needs 32 checks and binary search 6. Try a number that is not in the list, bigger than all of them: 32 checks against 6. With 16 items the counts would be 16 and 5: doubling the list doubles one count and adds one to the other.
:::

::: quiz
An algorithm takes 3 seconds on 1,000 items, and its step count grows quadratically. About how long will it take on 2,000 items?
- [ ] 4 seconds
- [ ] 6 seconds
- [x] 12 seconds
- [ ] 9 seconds
::: solution
Doubling the input quadruples a quadratic step count, so the time goes from 3 seconds to about $3 \times 4 = 12$ seconds. A linear algorithm would take about 6 seconds; a logarithmic one would take hardly any longer than 3.
:::
:::

::: warning Small tests can mislead
On a list of 8 items, bubble sort may make 28 comparisons and merge sort 17 — hardly a difference, and the simpler bubble sort might even finish first because each of its steps is quicker. It is tempting to conclude that the choice does not matter. But the step counts grow at different *rates*, so the gap widens as the list grows: by 1,000 items it is 499,500 against under 10,000, and by a million it is a factor of 25,000. A faster computer does not rescue a quadratic algorithm either: a computer 100 times faster can handle a list only 10 times longer in the same time ($10^2 = 100$). Always ask how an algorithm behaves on **large** inputs.
:::

## Best, worst and average cases {#sec-cases}

A step count depends on the particular input, not just its size. That is why each algorithm has a **best case** and a **worst case** ([[algorithms-1/linear-search#def-cases]]), and between them an **average case** — the typical count over many inputs.

- Linear search: best 1 (target first), worst $n$ (target last or missing), average about $\frac{n}{2}$ when the target is present.
- Binary search: best 1 (target in the middle), worst about $\log_2 n$; the average is close to the worst, because most items are found on the last level.
- Bubble sort and insertion sort: best $n - 1$ (already sorted), worst $\frac{n(n-1)}{2}$ (reverse order). On a shuffled list both are quadratic on average too — about half of all pairs are out of order, and each out-of-order pair costs a swap or a shift.
- Merge sort: between about $\frac{n}{2}\log_2 n$ and $n \log_2 n$ whatever the order: its best and worst cases grow at the same rate.

Which case matters? Usually the **worst case**, because it is a guarantee: the algorithm will never do worse. A ticket website cannot tell its customers that the page is usually quick but sometimes takes an hour. But the best case matters when we know the data is usually close to it, which is why insertion sort is the choice for lists that are nearly sorted.

## Time and memory {#sec-memory}

Time is not the only cost. An algorithm also needs **memory** to work in. Linear search, binary search, bubble sort and insertion sort need only a few variables, however long the list — they work **in place**. Merge sort needs a second list to merge into, as long as the original. If the list holds a few thousand numbers this is nothing; if it is a 10-gigabyte file on a computer with 8 gigabytes of memory, it is a real problem.

Trading memory for time is common in computing. Merge sort uses extra memory to sort faster. A phone that keeps a sorted copy of your contacts uses extra memory so that every search can be a binary search. The right balance depends on which is in shorter supply.

## Choosing an algorithm {#sec-choosing}

Putting all this together gives some rules of thumb. They are guidelines, not laws: always think about the data you actually have.

::: algorithm Choosing a search or a sort {#alg-choose}
**To search:**

1. If the list is **not sorted** and you will search it only once or a few times, use **linear search**.
2. If the list **is sorted** (or is kept sorted), use **binary search**.
3. If an unsorted list will be searched **many times**, consider sorting it once and then using binary search every time.

**To sort:**

4. If the list is **short** (a few dozen items), any method works; **insertion sort** is simple and quick.
5. If the list is **nearly sorted**, or items arrive one at a time and must be kept in order, use **insertion sort**.
6. If the list is **long** and in no particular order, use **merge sort** (or another $n \log_2 n$ sort), provided there is memory for it.
7. **Bubble sort** is useful for learning and for very short lists; it is rarely the best choice otherwise.
:::

::: example Choosing for real situations {#ex-choose}
Choose an algorithm for each job and give a reason.

1. A teacher looks up one student in a register of 30 names stored in the order the students joined.
2. A dictionary app looks up words in a list of 300,000 words, thousands of times a day.
3. A game keeps a top-10 leaderboard in order and adds each new score as it comes in.
4. An online shop sorts 5 million orders by date for an end-of-year report; the orders are in no particular order.
::: solution
1. **Linear search.** The list is short and not sorted. At most 30 comparisons; sorting it first would be more work than the search.
2. **Binary search**, with the word list stored in alphabetical order. At most 19 comparisons per look-up ($2^{19} = 524{,}288 > 300{,}000$), against up to 300,000 for linear search. The list is sorted once, when the app is built, and searched millions of times.
3. **Insertion sort** — or rather, one pass of it. The leaderboard is already sorted, so each new score is inserted into place with at most 10 comparisons.
4. **Merge sort.** The list is long and unsorted, so a quadratic sort would need about $\frac{(5 \times 10^6)^2}{2} \approx 1.25 \times 10^{13}$ comparisons; merge sort needs at most about $5 \times 10^6 \times 23 \approx 1.2 \times 10^8$ (5 million halves about 23 times). The extra memory for a list of orders is affordable on a server.
:::
:::

::: example Sort first, then search? {#ex-sort-then-search}
A list of 1,000,000 unsorted items will be searched $k$ times for targets that are mostly missing (the worst case for linear search). Sorting it with merge sort costs about 20,000,000 comparisons; after that each binary search costs at most 20. For which numbers of searches $k$ is it cheaper to sort first?
::: solution
Without sorting: $k$ linear searches cost $1{,}000{,}000 \times k$ comparisons.

Sorting first: $20{,}000{,}000 + 20 \times k$ comparisons.

| searches $k$ | linear search only | sort first, then binary search |
|---|---|---|
| 1 | 1,000,000 | 20,000,020 |
| 20 | 20,000,000 | 20,000,400 |
| 21 | 21,000,000 | 20,000,420 |
| 100 | 100,000,000 | 20,002,000 |

For up to 20 searches, linear search on the unsorted list is cheaper; from **21 searches** onwards, sorting first wins, and the more searches there are, the bigger the win. This is why databases and search engines keep their data sorted, or organised in some other searchable way: they are searched far more often than they change.
:::
:::

::: quiz
A list of 20,000 exam results is nearly sorted by candidate number: only a few late entries are out of place. Which sort is likely to be quickest?
- [ ] Bubble sort
- [x] Insertion sort
- [ ] Merge sort
- [ ] They all do the same amount of work
::: solution
Insertion sort makes about one comparison per item that is already in place, plus a few extra for each item that is out of place: not much more than 20,000 comparisons in all. Merge sort does roughly $n \log_2 n \approx 285{,}000$ whatever the order. Bubble sort might be quick too, but only if the late entries are big items (rabbits); a small item near the end (a turtle) would force it to make thousands of passes.
:::
:::

::: history
Programmers have always cared about speed, but studying how algorithms' step counts grow became a subject of its own in the 1960s. Donald Knuth, who began publishing *The Art of Computer Programming* in 1968, is often credited with naming the field **analysis of algorithms**, and the third volume, *Sorting and Searching* (1973), analysed dozens of methods for the two jobs in this course, counting their comparisons in the best, worst and average cases. Around the same time, computer scientists began to classify algorithms by their growth rate alone, using the "Big-O" notation borrowed from mathematics, which you will meet in [[algorithms-2/big-o-notation]].
:::

## Where this leads {#sec-leads}

[[algorithms-2/big-o-notation]] makes the growth rates of this chapter precise: linear search is $O(n)$, binary search $O(\log n)$, bubble and insertion sort $O(n^2)$, merge sort $O(n \log n)$. It also counts memory in the same way, and shows how to read off the growth rate of a program from its loops. The last chapter of this course, [[algorithms-1/tracing-algorithms]], returns to individual steps: tracing any algorithm by hand, and using the trace to find what it does and where it goes wrong.

::: summary
- Compare algorithms by **counting basic steps** (for searching and sorting, comparisons) as the input size $n$ grows, not by timing them on one computer.
- The common growth rates are **logarithmic** ($\log_2 n$), **linear** ($n$), $n \log_2 n$ and **quadratic** ($n^2$); constant multipliers and added constants do not change the rate.
- **Doubling test:** when $n$ doubles, a logarithmic count goes up by 1, a linear one doubles, a quadratic one quadruples.
- Binary search ($\log_2 n$) beats linear search ($n$), and merge sort ($n \log_2 n$) beats bubble and insertion sort ($n^2$), by huge factors on large inputs — but the differences are small for small inputs.
- The **worst case** is a guarantee; the **best case** matters when the data is usually close to it (insertion sort on nearly-sorted lists).
- **Memory** matters too: merge sort needs an extra list, the others work in place.
- Choose by the data: unsorted and searched once → linear search; sorted or searched often → binary search; short or nearly sorted → insertion sort; long and unsorted → merge sort.
:::

## Exercises

::: exercise Double the list {level=1 check="1000"}
Linear search makes 500 comparisons in the worst case on a list of 500 items. How many does it make in the worst case on 1,000 items? (Enter the number.)
::: solution
Linear search is linear: doubling the list doubles the worst case, to **1,000** comparisons.
:::
:::

::: exercise Binary search on 2,000 {level=1 check="11"}
What is the largest number of comparisons binary search needs on a sorted list of 2,000 items? (Enter the number.)
::: solution
Halving 2,000: 1000, 500, 250, 125, 62, 31, 15, 7, 3, 1, 0 — eleven halvings, so at most **11** comparisons. Check: $2^{10} = 1024$ is not more than 2,000, but $2^{11} = 2048$ is. Doubling from 1,000 items (10 comparisons) added just one.
:::
:::

::: exercise Put them in order {level=1}
Put these step counts in order from slowest-growing to fastest-growing: $n^2$, $\log_2 n$, $n \log_2 n$, $n$, $\frac{n}{2}$.
::: solution
$\log_2 n$, then $\frac{n}{2}$ and $n$ (both linear: the same growth rate, though $\frac{n}{2}$ is always half as big), then $n \log_2 n$, then $n^2$. At $n = 1024$: 10, 512, 1,024, 10,240 and 1,048,576.
:::
:::

::: exercise Predicting a time {level=2 check="32"}
A sorting program with a quadratic step count takes 2 seconds to sort 10,000 items. About how long will it take to sort 40,000 items? (Enter the number of seconds.)
::: solution
40,000 is 10,000 doubled twice. Each doubling multiplies a quadratic count by 4, so the time is about $2 \times 4 \times 4 =$ **32** seconds. Equivalently, the list is 4 times longer, so the work is $4^2 = 16$ times bigger. An $n \log_2 n$ sort would take only a little more than 8 seconds.
:::
:::

::: exercise Which algorithm? {level=2}
Choose a searching or sorting algorithm for each situation, with a reason.

1. A smartwatch stores the last 12 heart-rate readings and needs them in order to find the middle value.
2. A library catalogue of 2 million books, sorted by ISBN, is searched by ISBN.
3. A spreadsheet of 100,000 rows in random order must be sorted by surname.
4. A list of 50 items in random order must be checked once for a particular value.
::: solution
1. **Insertion sort**: only 12 items, so at most 66 comparisons; it is simple and needs no extra memory, which suits a small device.
2. **Binary search**: the catalogue is already sorted by ISBN; at most 21 comparisons ($2^{21} > 2{,}000{,}000$), against up to 2 million for linear search.
3. **Merge sort** (or another $n \log_2 n$ sort): about $100{,}000 \times 17 = 1.7$ million comparisons against about 5 billion for a quadratic sort.
4. **Linear search**: the list is short and unsorted, and searched once; at most 50 comparisons. Sorting first would cost more than the search.
:::
:::

::: exercise Counting pairs {level=2 check="1225"}
What does this program print? What growth rate does the count have as `n` grows?

```python
n = 50
count = 0
for i in range(n):
    for j in range(i + 1, n):
        count = count + 1
print(count)
```
::: solution
For `i` = 0 the inner loop runs 49 times, for `i` = 1 it runs 48 times, …, and for `i` = 49 it runs 0 times. The total is $49 + 48 + \dots + 1 = \frac{50 \times 49}{2} =$ **1225**.

Output:

```text
1225
```

The count is $\frac{n(n-1)}{2}$ — exactly the number of pairs of items, and exactly bubble sort's worst case. It grows **quadratically**: with `n = 100` the program prints 4950, about four times as much.
:::
:::

::: exercise Sorting pays off {level=3 check="21"}
A list of 1,000,000 unsorted items is to be searched many times, each time for an item that is not there. Linear search costs 1,000,000 comparisons per search. Alternatively, sort once with merge sort for 20,000,000 comparisons and then use binary search at 20 comparisons per search. What is the smallest number of searches for which sorting first is cheaper? (Enter the number of searches.)
::: solution
With $k$ searches, sorting first is cheaper when $20{,}000{,}000 + 20k < 1{,}000{,}000\,k$, that is when $999{,}980\,k > 20{,}000{,}000$, or $k > 20.0004$. The smallest whole number is **21**. Check: for 20 searches, $20{,}000{,}400 > 20{,}000{,}000$, so linear search is still (just) cheaper; for 21, $20{,}000{,}420 < 21{,}000{,}000$.
:::
:::

::: exercise Identify the growth {level=3}
Three algorithms were tested on inputs of size 100, 200 and 400, and their step counts recorded. Say how each one grows, and predict its count for 800.

| $n$ | algorithm A | algorithm B | algorithm C |
|---|---|---|---|
| 100 | 300 | 10,000 | 7 |
| 200 | 600 | 40,000 | 8 |
| 400 | 1,200 | 160,000 | 9 |
::: solution
- **A** doubles each time $n$ doubles: **linear** (it is $3n$). For 800: 2,400.
- **B** goes up 4 times each time $n$ doubles: **quadratic** (it is $n^2$). For 800: 640,000.
- **C** goes up by 1 each time $n$ doubles: **logarithmic**, like binary search. For 800: 10.

A is a reasonable algorithm, C an excellent one; B will be in trouble long before $n$ reaches a million, when it would need a million million steps.
:::
:::
