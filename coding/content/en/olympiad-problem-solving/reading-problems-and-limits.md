Here is a problem of the kind set in a programming olympiad. A school fair sells raffle tickets, and each ticket carries a whole number. The organisers will give a prize to every *pair* of tickets whose numbers add up to exactly $K$. Given the $n$ ticket numbers, how many prize pairs are there? There may be up to $200\,000$ tickets, the numbers go up to $10^9$, and your program has one second to answer.

Anyone who has finished [[algorithms-2]] can write a correct program for this in five minutes: try every pair, add the two numbers, count the pairs that hit $K$. And that program will fail. With $200\,000$ tickets there are almost $2 \times 10^{10}$ pairs, and Python can test roughly $10^7$ of them in a second: the program would need over half an hour. A second program, only a few lines longer, answers in a fifth of a second. Both programs are *correct*; only one of them *solves the problem*.

That is the first lesson of contest programming. A contest problem is not just a task but a task with **limits**, and the limits are part of the question. This chapter shows how to read a problem precisely, how to work its examples by hand until you understand it, how to read input and write output exactly as the judge expects, and — most important of all — how to use the limits to decide, before writing any code, which running time your solution must achieve.

## The anatomy of a contest problem {#sec-anatomy}

Every olympiad, from the British Informatics Olympiad and the USA Computing Olympiad to China's CSP-J/S and the International Olympiad in Informatics, sets problems with the same parts. Learning to recognise them makes every new problem less strange.

::: definition Contest problem {#def-problem}
A **contest problem** consists of

1. a **statement**, often wrapped in a short story, that defines exactly what must be computed;
2. an **input format**, saying what the program will read from standard input and in what order;
3. an **output format**, saying exactly what the program must print;
4. **constraints** (limits) on the sizes and values in the input, such as $1 \le n \le 2 \times 10^5$;
5. a **time limit** and a **memory limit** for each run, such as 1 second and 256 MB; and
6. one or more **sample tests**: inputs with their correct outputs.
:::

Your program is not marked by a person. It is sent to a **judge**, a computer that runs it on a set of hidden **test cases** — often dozens of them, from tiny cases to the largest inputs the constraints allow — and compares its output with the correct output. Each test gets a **verdict**:

| verdict | meaning |
|---|---|
| Accepted (AC) | the output was correct and the program finished within the limits |
| Wrong Answer (WA) | the program finished but printed something different from the expected output |
| Time Limit Exceeded (TLE) | the program was stopped because it ran too long |
| Memory Limit Exceeded (MLE) | the program used more memory than allowed |
| Runtime Error (RE) | the program crashed: an exception, an index out of range, a recursion that went too deep |

In olympiads the tests are usually grouped into **subtasks** with smaller limits — for example "in 30% of the tests, $n \le 1000$" — and you score points for each subtask you pass. A slow but correct program is therefore worth real marks, and writing one is often the right first move.

Here is the raffle problem written out as a contest would write it. We shall use it throughout the chapter.

::: example A complete problem statement {#ex-statement}
**Prize pairs.** There are $n$ raffle tickets; ticket $i$ carries the number $a_i$. A *prize pair* is a pair of different tickets $i < j$ with $a_i + a_j = K$. Count the prize pairs.

**Input.** The first line contains $n$ and $K$. The second line contains $a_1, a_2, \dots, a_n$, separated by spaces.

**Output.** One integer: the number of prize pairs.

**Constraints.** $1 \le n \le 2 \times 10^5$; $1 \le a_i \le 10^9$; $1 \le K \le 2 \times 10^9$. Time limit 1 second, memory limit 256 MB.

**Sample input**

```text
6 10
3 7 5 5 2 8
```

**Sample output**

```text
3
```

Before solving anything, list what the statement tells you and what it does not say outright.
::: solution
What is asked: a *count* of pairs, not the pairs themselves, and not "yes or no". The pairs are of *tickets* (positions), with $i < j$, so

- a ticket cannot pair with itself: if $K = 10$ and there is only one ticket showing $5$, it does not form a pair;
- two tickets showing the same number are different tickets: two $5$s with $K = 10$ do form a pair;
- the pair $(i, j)$ is the same as $(j, i)$ and is counted once.

What the limits tell us: $n$ can be $1$ (then the answer is $0$); numbers are positive, so no negative values need handling; and the answer can be large. If all $200\,000$ tickets showed $5$ and $K = 10$, every pair would count, giving $\frac{n(n-1)}{2} = 19\,999\,900\,000$ pairs — more than $2^{31} \approx 2.1 \times 10^9$. Python's integers grow as needed, but in C++ ([[olympiad-problem-solving/from-python-to-cpp]]) this answer would overflow a 32-bit `int`. Noticing this now costs nothing; noticing it after a Wrong Answer costs a lot.
:::
:::

## Reading precisely {#sec-reading}

Contest statements are written carefully, and every word matters. Many wrong answers come not from bad algorithms but from solving a slightly different problem from the one set. When you read a statement, read it at least twice, and look in particular for:

- **"at most" against "exactly"**, "at least one" against "exactly one", "distinct" against "not necessarily distinct";
- **what is being counted or optimised**: pairs of positions or pairs of values? the minimum cost or the number of ways to reach it?
- **ties**: if two answers are equally good, which one must you print? ("If there are several, print the smallest.")
- **indexing**: are positions numbered from $1$ (as in most statements) or from $0$ (as in Python lists)?
- **the exact output**: one number per line? numbers separated by spaces? "YES"/"NO" in capitals? a newline at the end?
- **the extreme cases** the constraints allow: $n = 1$, all values equal, the largest value, an empty answer.

::: warning Printing more than was asked
The judge compares your output with the expected output, usually character by character (ignoring spaces at the ends of lines). A program that prints `Enter the number of tickets:` before reading, or `The answer is 3` instead of `3`, gets Wrong Answer on every test, however good its algorithm. Contest programs never print prompts, never print explanations, and never wait for a key press. Leave debugging `print` calls out of the version you submit — or send them to standard error with `print(..., file=sys.stderr)`, which the judge ignores.
:::

### Working examples by hand

The best way to understand a statement is to solve its sample tests **by hand**, without a program, and then to invent a few small tests of your own and solve those too. This does three things: it checks that you have understood the question (your hand answer must match the sample output); it gives you test cases with known answers for later; and, quite often, it shows you the idea of a fast solution, because when you do something by hand you naturally avoid wasted work.

::: example Solving the sample by hand {#ex-by-hand}
Work out the sample of [[#ex-statement]] by hand, and then make up a test that checks the rule about equal numbers.
::: solution
The tickets are $3, 7, 5, 5, 2, 8$ and $K = 10$. Going through the tickets in order and asking "which *earlier* ticket completes this one to $10$?":

| ticket | value | needs partner | earlier tickets with that value | pairs so far |
|---|---|---|---|---|
| 1 | 3 | 7 | none | 0 |
| 2 | 7 | 3 | ticket 1 | 1 |
| 3 | 5 | 5 | none | 1 |
| 4 | 5 | 5 | ticket 3 | 2 |
| 5 | 2 | 8 | none | 2 |
| 6 | 8 | 2 | ticket 5 | 3 |

The answer is $3$, matching the sample output: the pairs are $(3, 7)$, $(5, 5)$ and $(2, 8)$.

A test for equal numbers: $n = 4$, $K = 6$, tickets $3, 3, 3, 3$. Every two of the four tickets form a pair, so the answer is $\binom{4}{2} = 6$. Doing it by the table: the first $3$ has $0$ earlier partners, the second has $1$, the third $2$, the fourth $3$, and $0 + 1 + 2 + 3 = 6$.

Notice how we did the work by hand: for each ticket we asked *how many earlier tickets have the value $K - a_j$*. Keeping a running count of the values seen so far answers that in one step. That is exactly the fast algorithm of [[#ex-fast]] — the hand calculation found it for us.
:::
:::

## Input and output in Python {#sec-io}

A contest program reads everything from **standard input** and writes to **standard output**. On your own computer you can type the input, but it is far better to save each test in a file and **redirect** it into the program:

```console
$ python3 pairs.py < sample1.txt
3
```

The `<` tells the shell to feed the file to the program as if it were typed. Testing this way is fast, repeatable and exactly what the judge does.

The input format says what comes in what order, but programs should not depend on *where the line breaks fall* unless the format makes lines matter (for example, when a line is a string with spaces in it). The safest pattern in Python reads the whole input at once and splits it into **tokens** — the pieces separated by spaces and newlines:

```python
import sys

data = sys.stdin.read().split()   # every token in the input, as strings
n, k = int(data[0]), int(data[1])
a = [int(x) for x in data[2:2 + n]]
```

For very large inputs, `sys.stdin.buffer.read().split()` is a little faster: it reads raw bytes and skips the work of decoding text, and `int()` accepts the byte strings it produces. The function `input()` reads one line at a time and is fine for small inputs, but calling it $10^5$ times is noticeably slow, and it makes your program depend on the line layout.

::: example A first correct program {#ex-brute}
Write a program for [[#ex-statement]] that tries every pair, and run it on the sample and on the test with four $3$s.
::: solution
```python
import sys

def main():
    data = sys.stdin.read().split()
    n, k = int(data[0]), int(data[1])
    a = [int(x) for x in data[2:2 + n]]
    count = 0
    for i in range(n):
        for j in range(i + 1, n):
            if a[i] + a[j] == k:
                count += 1
    print(count)

main()
```

```console
$ python3 brute.py < sample1.txt
3
$ python3 brute.py < sample2.txt
6
```

The inner loop starts at `i + 1`, so each pair of positions is tried exactly once and a ticket is never paired with itself. Putting the code in a function `main` is a small habit worth having: in CPython, variables inside a function are looked up faster than global ones, which can make a contest program noticeably quicker.

The program is correct, and it is short enough to be obviously correct. It makes $\frac{n(n-1)}{2}$ comparisons, which is fine for the sample and fine for $n = 1000$ (about half a million), but not for $n = 2 \times 10^5$ (about $2 \times 10^{10}$). In an olympiad with a subtask "$n \le 1000$", this program would already score those points.
:::
:::

## Using the limits {#sec-limits}

The constraints in a statement are a strong hint about the intended solution. Problem setters choose them so that the intended algorithm passes comfortably and slower ones fail. Turning that around: **from the largest $n$ and the time limit, you can work out roughly which complexity is needed**, before you have any idea of the algorithm itself.

We need one number, an estimate of how many simple steps a program performs per second. A **simple step** here means one pass through the body of an innermost loop that does a few comparisons, additions or list look-ups.

::: theorem Rule of thumb for running time {#thm-rule}
On a typical judge, a compiled C++ program performs about $10^8$ to $10^9$ simple steps per second, and a CPython program about $10^7$. So if an algorithm performs about $T(n)$ simple steps on the largest input, it will pass a time limit of $t$ seconds in Python when

$$
T(n_{\max}) \lesssim 10^7 \times t .
$$ {#eq-budget}
:::

::: proof
This is a measurement, not a theorem, and the constant is rough: a factor of $2$ or $3$ either way is common, depending on the judge's processor and on how much work each step does. The reasons for the gap between the languages are explained in [[olympiad-problem-solving/from-python-to-cpp]]: CPython examines the type of every value each time it adds or compares, while a C++ compiler fixes types in advance and produces machine instructions that do just the arithmetic. You can measure your own computer: a Python loop `for i in range(10**7): s += i` takes around one second on a typical laptop of 2026.
:::

Big-O notation ([[algorithms-2/big-o-notation]]) hides constant factors, so this is only an estimate, but it is a good one: the differences between complexity classes are so large that a factor of $3$ rarely changes the conclusion. Putting $n_{\max}$ into each common class gives the table every contest programmer carries in their head.

| largest $n$ | steps allowed (Python, 1 s) | complexity that fits | typical methods |
|---|---|---|---|
| $\le 10$ | $10^7$ | $O(n!)$, $O(n^n)$ | all permutations or all assignments |
| $\le 20$ | $10^7$ | $O(2^n \cdot n)$ | all subsets, bitmasks |
| $\le 300$–$500$ | $10^7$ | $O(n^3)$ (tight in Python) | three nested loops, interval DP |
| $\le 3000$–$5000$ | $10^7$ | $O(n^2)$ | all pairs, two-dimensional DP |
| $\le 10^5$–$10^6$ | $10^7$ | $O(n \log n)$ or $O(n)$ | sorting, binary search, prefix sums, heaps |
| $\le 10^{12}$ or more | $10^7$ | $O(\sqrt{n})$, $O(\log n)$, $O(1)$ | number theory, binary search on the answer, a formula |

Read the table in both directions. Seeing $n \le 20$, think "subsets". Seeing $n \le 2 \times 10^5$, think "sort it, or one pass with a dictionary" — and know that any pair of nested loops over the input is hopeless. Seeing $n \le 10^{18}$, think "I may not even loop up to $n$".

::: widget plot
f: x^2/10^s; x*log2(x)/10^s; x/10^s
x: 1, 20000
y: 0, 3
sliders: s=7:6:9:0.5
hlines: 1
labels: n^2; n\log_2 n; n
caption: Estimated running time in seconds of $n^2$, $n \log_2 n$ and $n$ simple steps at $10^s$ steps per second; the horizontal line is a 1-second limit. At $s = 7$ (Python) the $n^2$ curve crosses the line near $n \approx 3200$, while $n\log_2 n$ and $n$ stay close to $0$ across the whole range. Move the slider to $s = 9$ (fast C++): even then the $n^2$ curve would cross the line only at $n \approx 31\,600$, nowhere near $2 \times 10^5$. A faster language never rescues the wrong complexity class.
:::

::: example Reading complexity from the limits {#ex-limits}
For each set of limits (time limit 1 second, Python), say which complexity a solution should aim for.

1. $n \le 18$ people must be split into two teams.
2. $n \le 2000$ points on a line; consider every pair.
3. $n \le 2 \times 10^5$ numbers; answer a question about them.
4. One number $N \le 10^{12}$; count its divisors.
::: solution
1. $2^{18} = 262\,144$ ways to choose the first team; even with $18$ steps of work for each, that is about $4.7 \times 10^6$ steps. Trying every subset, $O(2^n \cdot n)$, fits.
2. About $\frac{2000^2}{2} = 2 \times 10^6$ pairs: $O(n^2)$ fits well. $O(n^3)$, $8 \times 10^9$ steps, does not.
3. $n^2 = 4 \times 10^{10}$ is far too many. Aim for $O(n \log n)$, about $2 \times 10^5 \times 18 \approx 3.6 \times 10^6$ steps, or $O(n)$.
4. Trying every candidate divisor up to $N$ is $10^{12}$ steps. Divisors come in pairs $d$ and $N/d$, one of which is at most $\sqrt{N} = 10^6$, so trying candidates up to $\sqrt N$ — $O(\sqrt N)$ — fits. This is the idea of [[olympiad-problem-solving/number-theory-for-contests]].
:::
:::

For the raffle problem, $n \le 2 \times 10^5$ points to $O(n \log n)$ or $O(n)$, and the hand calculation of [[#ex-by-hand]] already showed an $O(n)$ method.

::: example A solution that fits the limits {#ex-fast}
Write a program for [[#ex-statement]] that keeps a dictionary of how many times each value has been seen.
::: solution
```python
import sys

def main():
    data = sys.stdin.buffer.read().split()
    n, k = int(data[0]), int(data[1])
    a = data[2:2 + n]
    seen = {}                  # value -> how many times seen so far
    count = 0
    for x in a:
        v = int(x)
        count += seen.get(k - v, 0)    # partners earlier in the list
        seen[v] = seen.get(v, 0) + 1
    print(count)

main()
```

```console
$ python3 fast.py < sample1.txt
3
$ python3 fast.py < sample2.txt
6
```

*Why it is correct.* When the loop reaches position $j$, the dictionary `seen` holds, for each value, the number of positions $i < j$ with that value. (This is true before the loop — nothing has been seen — and the last line of the body keeps it true.) Position $j$ forms a prize pair with exactly the earlier positions holding $K - a_j$, so the loop adds the number of pairs whose *later* ticket is $j$. Every pair $i < j$ has exactly one later ticket, so every pair is counted exactly once.

The value is added to `seen` *after* the look-up. Swapping the two lines would let a ticket showing $5$ pair with itself when $K = 10$, and the sample answer would come out as $4$.

*Why it is fast.* Each of the $n$ iterations does a constant number of dictionary operations, which take $O(1)$ time on average ([[data-structures/hash-tables]]), so the total is $O(n)$. On a random test with $n = 200\,000$ this program finished in about $0.2$ seconds, including reading the input.
:::
:::

::: quiz
A problem has $n \le 5000$ and a time limit of 2 seconds. Which approaches should you expect to pass in Python?
- [x] An $O(n^2)$ algorithm doing a few operations per pair
- [x] An $O(n \log n)$ algorithm
- [ ] An $O(n^3)$ algorithm
- [ ] An $O(2^n)$ algorithm
::: solution
$n^2 = 2.5 \times 10^7$ simple steps is within the $2 \times 10^7$ budget up to the roughness of the estimate (and halving the pairs, $i < j$, gives $1.25 \times 10^7$), so an $O(n^2)$ solution with a light inner loop is what the setters probably intend; $O(n \log n)$ is far below the budget. $n^3 = 1.25 \times 10^{11}$ is thousands of times too many, and $2^{5000}$ is beyond astronomical.
:::
:::

### Memory limits

The memory limit is checked too, and it is usually generous for C++ (128–512 MB) but tighter than it looks for Python. A C++ array of $10^7$ 32-bit integers takes $4 \times 10^7$ bytes, 40 MB. A Python list of $10^7$ distinct large integers takes much more: the list stores an 8-byte reference for each element, and each integer object outside the small range $-5$ to $256$ takes $28$ bytes of its own, so the total is about $36 \times 10^7$ bytes, 360 MB. Sizes like these matter in the two-dimensional tables of [[olympiad-problem-solving/dynamic-programming-problems]]: a table of $5000 \times 5000$ entries has $2.5 \times 10^7$ cells, which is often too much for Python but fine as `int` in C++.

Two estimates are worth doing every time: the **number of steps** for the largest input (compare with [[#eq-budget]]), and the **number of stored values** (multiply by the size of each). Both take a minute and save hours.

## A routine for solving problems {#sec-routine}

Strong contestants do not wait for inspiration. They follow a routine that keeps them making progress even when the idea has not yet arrived.

::: algorithm Problem-solving routine {#alg-routine}
1. **Read** the statement twice. Write down in one sentence what must be output. Note the limits, and work out from them the complexity you are aiming for ([[#thm-rule]]).
2. **Work the samples by hand.** Check that your hand answers match the sample outputs. If they do not, you have misread the statement: go back to step 1.
3. **Make small tests of your own**, including the extreme cases ($n = 1$, all equal, largest values), and solve them by hand.
4. **Write a brute-force solution** — the simplest program that is certainly correct, however slow. Check it on every test so far.
5. **Look for the fast idea**: the work you avoided when solving by hand; a technique from this course that matches the limits; a pattern in the brute-force answers for small inputs.
6. **Write the fast solution**, and check it against the brute-force solution on many small random tests ([[olympiad-problem-solving/brute-force-and-search]] shows how to automate this).
7. **Test the largest case** for time: generate an input at the limits and time the program.
8. **Submit**, and if the verdict is not Accepted, use it: WA means a wrong idea or a missed case; TLE means the wrong complexity or slow input; RE means a crash — often an index out of range or recursion that is too deep.
:::

The routine deliberately puts the slow solution *before* the fast one. That can feel like wasted effort, but the brute-force solution earns subtask points, checks your understanding of the statement, and becomes the tool that finds the bugs in your fast solution. Experienced contestants write it almost every time.

::: example Choosing the right subtask strategy {#ex-subtasks}
An olympiad problem has three subtasks: $n \le 10$ (20 points), $n \le 2000$ (30 points) and $n \le 2 \times 10^5$ (50 points). You have an $O(n^2)$ idea that you are sure of and a half-formed $O(n \log n)$ idea. You have 40 minutes left. What should you do?
::: solution
Write the $O(n^2)$ solution first. By [[#thm-rule]], $2000^2 = 4 \times 10^6$ steps fits easily, so it should collect the first two subtasks, $20 + 30 = 50$ points, and it gives you a checker for later. Then, if time remains, work on the $O(n \log n)$ idea for the last 50 points, testing it against the $O(n^2)$ program on random small inputs before submitting. Going straight for the fast idea risks finishing with nothing: an unfinished program scores $0$ on every subtask.
:::
:::

::: quiz
Your program gets Accepted on the samples but Wrong Answer on the hidden tests. Which of these could be the cause?
- [x] The program prints `Answer: 3` instead of `3`
- [x] The program mishandles a case such as $n = 1$ that the samples do not include
- [ ] The program is $O(n^2)$ and $n$ is large
- [x] The program uses $0$-based positions where the output should use the $1$-based positions of the statement
::: solution
Wrong Answer means the program finished in time but printed something different. A slow program gets Time Limit Exceeded, not Wrong Answer. The first option would actually fail the samples too, if you checked them by comparing the output exactly — which is a good reason to compare rather than glance.
:::
:::

::: history The olympiads
The International Olympiad in Informatics began in 1989 in Pravetz, Bulgaria, under the patronage of UNESCO, with school students from 13 countries; today it brings together teams of up to four students from over 80 countries. National olympiads select those teams. China held its first national programming competition for school students in 1984, which grew into the National Olympiad in Informatics (NOI); since 2019 the first stage of selection has been the CSP-J and CSP-S competitions of the China Computer Federation. University students compete in teams of three in the International Collegiate Programming Contest, whose first world finals took place in 1977. All of these use the format of this chapter: a precise statement, strict limits, and automatic judging on hidden tests.
:::

## Where this leads {#sec-next}

Every later chapter of this course uses the routine of [[#alg-routine]] and the limits table of [[#sec-limits]]. [[olympiad-problem-solving/brute-force-and-search]] makes step 4 systematic and shows how to test a fast solution against a slow one automatically. The chapters that follow add the techniques of step 5 — sorting and greedy methods, prefix sums, dynamic programming, graphs and number theory — each linked to the input sizes it suits. The last chapter, [[olympiad-problem-solving/from-python-to-cpp]], moves to the language that gains the factor of ten or more in [[#thm-rule]].

::: summary
- A contest problem has a statement, input and output formats, constraints, time and memory limits, and samples; a judge runs your program on hidden tests and gives a verdict (AC, WA, TLE, MLE, RE).
- Read every word: "at most" and "exactly", what is counted, ties, $1$-based positions, the exact output format and the extreme cases. Print nothing but the answer.
- Solve the samples and some tests of your own by hand: it checks your understanding and often reveals the fast idea.
- Read the input as tokens with `sys.stdin.read().split()` (or `sys.stdin.buffer`), and test by redirecting files with `<`.
- Estimate running time from the limits: about $10^7$ simple steps per second in Python, $10^8$–$10^9$ in C++. $n \le 20$ suggests subsets, $n \le 5000$ quadratic, $n \le 2 \times 10^5$ $O(n \log n)$, and huge $n$ $O(\sqrt n)$ or $O(\log n)$.
- Estimate memory as well: Python integers and lists cost far more bytes than C++ arrays.
- Write a brute-force solution first; it earns subtask points and becomes the checker for the fast solution.
:::

## Exercises

::: exercise Counting the pairs {level=1 check="19999900000"}
In the worst case of [[#ex-statement]], all $n = 200\,000$ tickets show $5$ and $K = 10$. How many prize pairs are there? (Enter the number.)
::: solution
Every pair of positions $i < j$ counts, and there are $\binom{n}{2} = \frac{n(n-1)}{2}$ of them:

$$
\frac{200\,000 \times 199\,999}{2} = 19\,999\,900\,000 .
$$

This is about $2 \times 10^{10}$ — both the number of pairs the brute-force program would test and a value too large for a 32-bit integer.
:::
:::

::: exercise A sample by hand {level=1 check="5"}
Solve this test of [[#ex-statement]] by hand: $n = 7$, $K = 8$, tickets $1, 7, 4, 4, 4, 6, 2$. (Enter the number of prize pairs.)
::: solution
Going through the tickets and counting earlier partners with value $8 - a_j$: $1$ needs $7$ (none), $7$ needs $1$ (one), the first $4$ needs $4$ (none), the second $4$ (one), the third $4$ (two), $6$ needs $2$ (none), $2$ needs $6$ (one). Total $0 + 1 + 0 + 1 + 2 + 0 + 1 = 5$: the pair $(1, 7)$, three pairs of $4$s and $(6, 2)$.
:::
:::

::: exercise Matching limits to methods {level=1}
For each limit (Python, 1 second), name the largest complexity class from the table in [[#sec-limits]] that should pass: (a) $n \le 8$; (b) $n \le 10^6$; (c) $n \le 400$; (d) $n \le 10^{18}$.
::: solution
(a) $8! = 40\,320$, so even $O(n!)$ (all orderings) passes; (b) $O(n)$, or $O(n \log n)$ with a light constant — $10^6 \times 20 = 2 \times 10^7$ is at the edge in Python; (c) $O(n^3)$: $400^3 = 6.4 \times 10^7$ is too many for Python if every step is a full loop iteration, so aim for $O(n^3)$ only with a small constant (for instance loops over $i < j < k$, which is $\binom{400}{3} \approx 1.06 \times 10^7$) — or, safer, $O(n^2 \log n)$; (d) $O(\log n)$ or $O(1)$: not even $O(\sqrt n) = 10^9$ fits.
:::
:::

::: exercise Find the bug {level=2}
A student submits this program for [[#ex-statement]]. It crashes on the sample input. Find the error and fix it.

```python
n = int(input())
k = int(input())
a = list(map(int, input().split()))
print(sum(1 for i in range(n) for j in range(i + 1, n) if a[i] + a[j] == k))
```
::: solution
The first line of the input is `6 10`: $n$ and $K$ are on the *same* line. `input()` returns the whole line, and `int("6 10")` fails:

```text
ValueError: invalid literal for int() with base 10: '6 10'
```

The program follows the line layout it imagined rather than the input format. Fix it by splitting the first line, `n, k = map(int, input().split())`, or — more robustly — by reading all tokens at once with `data = sys.stdin.read().split()` as in [[#ex-brute]]. (The fixed program is still $O(n^2)$ and will time out on large tests.)
:::
:::

::: exercise Triples {level=2 check="20708500"}
A program uses three nested loops `for i in range(n): for j in range(i+1, n): for k in range(j+1, n):`. How many times does the innermost body run when $n = 500$? Will it pass a 1-second limit in Python? (Enter the number of times.)
::: solution
The body runs once for each set of three positions $i < j < k$, which is $\binom{500}{3} = \frac{500 \cdot 499 \cdot 498}{6} = 20\,708\,500$ times. That is about $2 \times 10^7$ simple steps — around two seconds of Python by [[#thm-rule]], so it would probably fail a 1-second limit unless the body is very light. In C++ it would take a small fraction of a second.
:::
:::

::: exercise The largest value {level=2}
Write a program that reads $n$ and then $n$ integers (which may be spread over several lines, possibly with several on a line) and prints the largest value and the number of times it occurs, separated by a space. Test it on the input below, whose answer is `9 3`.

```text
7
4 -2 9
9 0
9 3
```
::: solution
Reading tokens makes the line layout irrelevant:

```python
import sys

data = sys.stdin.read().split()
n = int(data[0])
a = [int(x) for x in data[1:1 + n]]
best = max(a)
print(best, a.count(best))
```

```text
9 3
```

Both `max` and `count` scan the list once, so the program is $O(n)$. Negative numbers need no special care because we never start from an assumed maximum such as `best = 0` — a common bug when all the values are negative.
:::
:::

::: exercise Pairs with a small sum {level=3}
Change the question of [[#ex-statement]]: count the pairs $i < j$ with $a_i + a_j \le K$, for $n \le 2 \times 10^5$. Explain why a dictionary no longer helps, and give an $O(n \log n)$ solution. Check it on $n = 5$, $K = 7$, tickets $4, 1, 6, 3, 2$, where the answer is $7$.
::: hint
The order of the tickets does not matter for the count, so you may sort them. In a sorted list, the values $\le K - a_j$ form a prefix.
:::
::: solution
A dictionary answers "how many earlier values *equal* $K - a_j$", but now we need "how many are *at most* $K - a_j$", a range question. Sort the list (the count of pairs does not depend on the order). For each position $j$ in the sorted list, the positions with value $\le K - a_j$ are a prefix of the list, whose length `bisect_right(a, k - a[j])` binary search finds in $O(\log n)$; the partners must also come before $j$, so we take the smaller of that length and $j$.

```python
import sys
from bisect import bisect_right

def count_at_most(a, k):
    a = sorted(a)
    count = 0
    for j in range(len(a)):
        # partners i < j with a[i] <= k - a[j]
        count += min(bisect_right(a, k - a[j]), j)
    return count

def main():
    data = sys.stdin.buffer.read().split()
    n, k = int(data[0]), int(data[1])
    a = [int(x) for x in data[2:2 + n]]
    print(count_at_most(a, k))

main()
```

```console
$ printf '5 7\n4 1 6 3 2\n' | python3 atmost.py
7
```

The seven pairs are $4{+}1$, $4{+}3$, $4{+}2$, $1{+}6$, $1{+}3$, $1{+}2$ and $3{+}2$. Sorting costs $O(n \log n)$ and the $n$ binary searches another $O(n \log n)$. We checked the function against the brute-force double loop on $2000$ random small tests. [[olympiad-problem-solving/prefix-sums-and-two-pointers]] shows how two pointers replace the binary searches and make the loop $O(n)$.
:::
:::

::: exercise A memory estimate {level=3}
A problem asks for a table of $n \times n$ integers with $n = 5000$, memory limit 256 MB. Estimate the memory in Python if the table is a list of $5000$ lists holding mostly distinct large integers, and in C++ as an array of 32-bit `int`s. Which fits?
::: solution
There are $2.5 \times 10^7$ cells. In Python each cell needs an 8-byte reference plus, for a distinct integer outside $-5 \ldots 256$, a 28-byte integer object: about $36$ bytes per cell, so roughly $9 \times 10^8$ bytes, 900 MB — far over the limit. (Cells that share the same small integers cost only the 8-byte reference, $2 \times 10^8$ bytes = 200 MB, still dangerously close.) In C++ each `int` takes 4 bytes: $10^8$ bytes, 100 MB, which fits. In Python the usual escape is to notice that each row of the table depends only on the row before it, and to keep just two rows — a trick used throughout [[olympiad-problem-solving/dynamic-programming-problems]].
:::
:::
