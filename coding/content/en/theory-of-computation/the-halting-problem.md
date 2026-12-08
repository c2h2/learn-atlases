A computing teacher is building an automatic marker. Students submit Python programs; the marker runs each one on some test inputs and compares the output with the right answers. There is one problem. Every year, a few students submit programs with a loop that never ends, and the marker sits waiting for ever. The teacher has an idea: before running a program, analyse it, and reject it if it would loop for ever. All that is needed is a function `halts(program, input)` that looks at a program and its input and answers True if the program will eventually stop, and False if it will run for ever.

It is a perfectly reasonable thing to want. Compilers already spot many mistakes before a program runs; surely a clever enough analyser could spot infinite loops. This chapter proves that it cannot — not because nobody has been clever enough yet, but because such a function is **impossible**. No program, in any language, on any computer, however fast, can correctly answer "does this program halt on this input?" for every program and input. This is the **halting problem**, and Alan Turing proved it unsolvable in 1936. The proof is short, but each step needs care: read it slowly, try each step on paper, and try to explain it to someone else. At the end we look at what the result means for real software — which turns out to be a great deal.

## Deciding whether a program halts

::: definition Decision problem and decider {#def-decider}
A **decision problem** is a question with a yes-or-no answer about an input, such as "is this number prime?" or "does this string match this regular expression?". An algorithm **decides** the problem if, for *every* input, it halts after finitely many steps and gives the correct answer. A problem is **decidable** if some algorithm decides it, and **undecidable** if no algorithm does.
:::

Most problems in this atlas are decidable: sorting, searching, shortest paths, even the intractable problems of [[algorithms-2/intractable-problems]], which are decided by slow but sure brute force. Note the two demands in "decides": the algorithm must always give the right answer, and it must always *give an answer* — an algorithm that sometimes runs for ever does not count.

::: definition The halting problem {#def-halting-problem}
The **halting problem** is the decision problem: given a program $P$ and an input $x$, does $P$ halt (finish running) when it is run on $x$?

Programs here can be Turing machines or programs in any Turing complete language such as Python; since each can simulate the other ([[theory-of-computation/turing-machines#def-church-turing]]), the question is the same.
:::

For many particular programs the answer is easy to see.

::: example Halts or not? {#ex-halts-by-hand}
Decide, with a reason, whether each fragment halts for every whole number $n \ge 0$.

```python
# (a)
for i in range(n):
    print(i)

# (b)
while n > 0:
    n = n - 2

# (c)
while n != 0:
    n = n - 2

# (d)
while n != 1:
    if n % 2 == 0:
        n = n // 2
    else:
        n = 3 * n + 1
```
::: solution
(a) Always halts: a `for` loop over `range(n)` runs exactly $n$ times.

(b) Always halts: $n$ decreases by $2$ on every pass and the loop stops as soon as $n \le 0$. ($n$ is a **variant**: a whole number that goes down each time and cannot go down for ever while the condition holds.)

(c) Halts when $n$ is even and runs for ever when $n$ is odd: an odd $n$ goes $\dots, 3, 1, -1, -3, \dots$ and steps over $0$ without ever equalling it.

(d) Nobody knows! This is the **Collatz process**. It halts for every $n \ge 1$ that has ever been tried — computers have checked every starting value up to about $2.95 \times 10^{20}$ — but no one has proved that it halts for all $n$, and the question has been open since the 1930s. (For $n = 0$ it runs for ever: $0$ is even and $0 // 2 = 0$.)

So even four-line programs can be hard to decide. Fragment (d) shows that a general halting tester would, among other things, settle an open problem of mathematics.
:::
:::

::: widget tracer
code: n = 27 | steps = 0 | while n != 1: |     if n % 2 == 0: |         n = n // 2 |     else: |         n = 3 * n + 1 |     steps = steps + 1 | print(steps)
vars: n; steps
table: none
maxsteps: 2000
caption: The Collatz process from 27. Run it to the end, or step through and watch n: it climbs as high as 9232 before falling to 1. It halts — for 27. Whether it halts for every starting number is a famous unsolved problem, so no one could tell your halting tester what the right answer for this program is on every input.
:::

### Why not just run it?

The obvious way to test whether a program halts is to run it and see. If it halts, we have our answer: yes. The difficulty is the other case. If it has not halted after a minute, or an hour, or a year, we still do not know whether it is in an infinite loop or about to finish in the next second.

::: example A timeout tester {#ex-timeout}
Write a function `halts_within(program, x, budget)` that runs a program for at most `budget` steps and guesses "halts" if it finishes and "does not halt" otherwise. Show that it can be wrong.
::: solution
To count steps, we write each program as a Python **generator** that `yield`s once per step; the `for` loop in the tester runs it one step at a time.

```python
def countdown(n):
    """Halts after n steps."""
    while n > 0:
        n = n - 1
        yield

def forever(n):
    """Never halts."""
    while True:
        yield

def halts_within(program, x, budget):
    """Guess whether program(x) halts by running it for at most budget steps."""
    steps = 0
    for _ in program(x):
        steps += 1
        if steps > budget:
            return False          # gave up: guess "runs for ever"
    return True

print(halts_within(countdown, 500, 1000))
print(halts_within(countdown, 5000, 1000))
print(halts_within(forever, 0, 1000))
```

Output:

```text
True
False
False
```

When the tester says True, it is right: it watched the program halt. But its False answers are only guesses. `countdown(5000)` certainly halts, after $5000$ steps, yet the tester says False because its budget was $1000$. Raising the budget does not help: for any budget $B$, the program `countdown(B + 1)` fools it. This tester is a **semi-decider**: it can confirm halting, but it can never confirm *not* halting. The question is whether some much cleverer method — analysing the code instead of running it — could do better. The answer is no.
:::
:::

::: widget tracer
code: x = 1 | while x != 10: |     x = x + 2 | print("done")
vars: x
maxsteps: 60
caption: A loop that the tracer gives up on after 60 steps. The tracer cannot tell from that alone whether the loop would end at step 61 or never. Here *you* can do better than the tracer, with a reason: x starts odd and adding 2 keeps it odd, so x is never 10 and the loop never ends. The halting problem asks whether reasoning like yours could be automated for every program — and the answer is no.
:::

## The proof

We are going to show that a correct, always-halting `halts` function cannot exist. The proof is **by contradiction**: we suppose that it does exist, and show that this leads to something impossible.

The proof uses one idea from the last chapter: programs are data. A Python program is a piece of text, so it can be passed as input to another program — or even to itself. Running a program on its own source code is odd, but perfectly legal: a program that counts the lines of its input can count its own lines.

::: theorem The halting problem is undecidable {#thm-halting}
There is no program `halts(p, x)` that, for every program text `p` and every input `x`, halts and returns True if `p` halts when run on `x`, and False if it does not.
:::

::: proof
Suppose, to reach a contradiction, that such a program `halts` exists. Using it, write this new program, called `trouble`:

```python
def trouble(p):
    if halts(p, p):        # would program p halt when given its own text?
        while True:        # then loop for ever
            pass
    else:
        return             # otherwise, halt at once
```

`trouble` is a genuine program: it calls `halts`, which by our assumption always returns an answer, and then either loops or returns. Let `T` be the source text of `trouble` (including the text of `halts`, which it uses). Now ask: **what happens when we run `trouble` on its own text `T`?** `halts(T, T)` returns either True or False. Look at both cases.

*Case 1: `halts(T, T)` returns True.* By the definition of `halts`, this means "`trouble` halts when run on `T`". But look at what `trouble(T)` does when `halts(T, T)` is True: it enters `while True` and never halts. So `halts` gave the wrong answer.

*Case 2: `halts(T, T)` returns False.* This means "`trouble` does not halt when run on `T`". But when `halts(T, T)` is False, `trouble(T)` takes the `else` branch and returns at once: it halts. So `halts` gave the wrong answer again.

In both cases `halts` is wrong about the pair `(T, T)`, contradicting the assumption that it is always right. Therefore no such program `halts` exists.
:::

The two cases side by side:

| `halts(T, T)` says | so `trouble(T)` | which means `halts` was |
|---|---|---|
| True ("it halts") | loops for ever | wrong |
| False ("it loops") | halts at once | wrong |

The whole proof rests on `trouble` doing the *opposite* of whatever `halts` predicts about it. Any would-be halting tester, however clever, can be fed a program built from itself that contradicts it.

::: intuition The proof as a table
Imagine an infinite table. Down the side, list every program $P_1, P_2, P_3, \dots$ (every program is a finite text, so they can be listed, for example shortest first). Across the top, list the same texts as inputs. In the cell for row $P_i$ and column $P_j$, write H if $P_i$ halts on input $P_j$ and L if it loops. A halting tester would be able to fill in every cell. Now `trouble` is built to disagree with the **diagonal**: on input $P_i$ it does the opposite of what $P_i$ does on input $P_i$. So `trouble` differs from $P_1$ in column 1, from $P_2$ in column 2, and so on — it differs from every row, so it is not in the list. But it is a program, so it must be in the list. This is the same **diagonal argument** that Georg Cantor used in 1891 to show that there are more real numbers than whole numbers.
:::

### Watching a tester fail

The proof works against every possible `halts`, but it is instructive to watch it work against a particular one. Here is a "tester" that guesses that a program halts if its text contains no `while` loop — a rule that is right surprisingly often. We build `trouble` around it and run `trouble` on its own text.

::: example Defeating a candidate tester {#ex-defeat}
Run the `trouble` construction against the candidate tester "a program halts if and only if it contains no `while`".
::: solution
The program text is stored in a string and run with `exec`, with the candidate passed in as `halts`.

```python
TROUBLE = '''
def main(x):
    if halts(x, x):
        while True:
            pass
    return "halted"
'''

def candidate(program, x):
    """A would-be halting tester: says a program halts if it contains no while loop."""
    return "while" not in program

def run(program, x, halts):
    """Run the program text on input x, giving it the function halts to call."""
    namespace = {"halts": halts}
    exec(program, namespace)
    return namespace["main"](x)

print("candidate says trouble(trouble) halts:", candidate(TROUBLE, TROUBLE))
print("running trouble(trouble):", run(TROUBLE, TROUBLE, candidate))
```

Output:

```text
candidate says trouble(trouble) halts: False
running trouble(trouble): halted
```

The text of `trouble` contains `while`, so the candidate predicts that it loops — and that prediction makes `trouble` take the other branch and halt. The candidate is wrong, exactly as Case 2 of the proof says. If we replaced the candidate by one that returned True here, `trouble` would loop for ever (Case 1); we cannot show that by running it, but the code makes it plain. (We use `exec` here only to run our own program text; never use it on text from somewhere you do not trust.)
:::
:::

::: warning Common misunderstandings of the proof
- *"The proof only shows that `halts` fails on one silly program."* It shows that **every** candidate fails on at least one input, so no candidate is correct on all inputs — which is what deciding means. And once one problem is undecidable, many natural ones follow ([[#sec-consequences]]).
- *"A faster computer, or a smarter AI, could solve it."* Speed is irrelevant: the contradiction does not depend on how `halts` works or how long it takes. Nor does it depend on the language: by the Church–Turing thesis, the same argument applies to any algorithm whatever.
- *"So we can never tell whether a program halts."* We often can, for particular programs: fragments (a)–(c) above were easy. What is impossible is one method that works for **all** programs.
- *"`trouble` is not allowed to call `halts` on itself."* There is nothing illegal about it. A program text is just a string, and `halts` was supposed to accept every program text and every input.
:::

::: quiz
In the proof, `halts(T, T)` returns False. What happens next, and why is that a contradiction?
- [ ] `trouble(T)` loops for ever, which agrees with `halts`, so there is no contradiction in this case.
- [x] `trouble(T)` returns at once, so it halts — but `halts` said it does not.
- [ ] `halts` itself runs for ever, so it is not a decider.
- [ ] Python raises an error, because a program cannot be its own input.
::: solution
When `halts(T, T)` is False, `trouble` takes the `else` branch and returns immediately: it halts on input `T`. But False means "`trouble` does not halt on `T`". So `halts` is wrong. Together with the True case, this shows `halts` is wrong whichever answer it gives. `halts` itself was assumed to always return, and programs may take any text — including their own — as input.
:::
:::

## What this means for real software {#sec-consequences}

### More undecidable problems

Once the halting problem is known to be undecidable, we can show that other problems are undecidable by **reduction** ([[theory-of-computation/abstraction-and-models]]): show that a decider for the new problem could be used to build a decider for the halting problem. Since that is impossible, the new problem has no decider either.

::: example Does a program ever print "hello"? {#ex-reduction-hello}
Show that no algorithm can decide, for every program $Q$, whether $Q$ ever prints `hello` (when run with no input).
::: solution
Suppose a program `prints_hello(Q)` decided this. We use it to decide the halting problem. Given any program $P$ and input $x$, build the text of a new program $Q$:

```text
Q:  run P on x, with all of P's own printing switched off
    print "hello"
```

$Q$ prints `hello` if and only if the first line finishes, that is, if and only if $P$ halts on $x$. (Switching off $P$'s printing makes sure the `hello` cannot come from $P$ itself.) Building the text of $Q$ from $P$ and $x$ is a simple, mechanical edit, which always finishes. So

```text
halts(P, x):  build Q from P and x; return prints_hello(Q)
```

would decide the halting problem — impossible by [[#thm-halting]]. So `prints_hello` cannot exist.
:::
:::

The same trick works for almost any question about what a program *does*: whether it ever divides by zero, whether it ever accesses a forbidden file, whether two programs always give the same output, whether a program is a virus. Henry Rice turned this into a general theorem in 1953.

::: theorem Rice's theorem (informal) {#thm-rice}
Every non-trivial question about the input–output **behaviour** of programs is undecidable. ("Non-trivial" means that some programs have the property and some do not.)
:::

Questions about the program **text** — does it contain a `while` loop, has it more than 100 lines, does it use a variable before assigning it on some line — are a different matter: they can be answered by reading the text. Rice's theorem is about what a program does when it runs.

::: example Decidable or undecidable? {#ex-which}
Which of these problems are decidable? (a) Does this Python program's source code contain the word `import`? (b) Does this finite state machine accept the string `0101`? (c) Does this Python program, run on input 5, ever print a negative number? (d) Does this Turing machine halt on the empty input within 1000 steps?
::: solution
(a) Decidable: search the text. It is about the program's text, not its behaviour.

(b) Decidable: run the machine on the four symbols; a finite state machine always stops at the end of its input.

(c) Undecidable in general, by the same reduction as [[#ex-reduction-hello]] (print `-1` instead of `hello`). For a particular program we may well be able to answer it, but no single method works for all programs.

(d) Decidable: simulate the machine for at most $1000$ steps. A time limit turns the halting problem into a decidable one, because the simulation always finishes. The difficulty is entirely in "ever".
:::
:::

### How programmers live with it

Undecidability does not stop people from building tools that analyse programs. It tells them what kind of tools are possible. Since no tool can always answer correctly and always answer, each real tool gives something up:

- **Allow "don't know".** Program analysers used in industry answer "definitely safe", "definitely a bug", or "cannot tell". The art is making the third answer rare. Python's linters and type checkers work like this; so do the tools that check aircraft and medical software.
- **Be cautious.** A compiler that warns "this variable might be used before it is assigned" sometimes warns about code that is actually fine. It errs on the safe side, because it cannot always know.
- **Use time limits.** Automatic markers, web servers and operating systems stop programs that run too long. As [[#ex-timeout]] showed, a timeout can be wrong — it stops some programs that would have finished — but it always gives an answer.
- **Restrict the language.** If a language has only loops whose number of iterations is fixed in advance (like `for i in range(n)`) and no unbounded recursion, every program halts. Some database query languages and proof assistants are designed this way: they give up Turing completeness ([[theory-of-computation/turing-machines#def-turing-complete]]) in return for a guarantee.
- **Prove particular programs correct.** For a specific program, a person (or a tool helped by a person) can often prove termination with a variant, as in (b) of [[#ex-halts-by-hand]]. The halting problem forbids one method for *all* programs, not a proof for *this* one.

::: history
In 1928 David Hilbert and Wilhelm Ackermann posed the **Entscheidungsproblem** ("decision problem"): find a mechanical procedure that decides, for any statement of formal logic, whether it is valid. Hilbert hoped such a procedure existed. Three years later Kurt Gödel's incompleteness theorems (1931) showed that formal systems have unavoidable limits. In 1936 Alonzo Church, using his lambda calculus, and Alan Turing, using his machines, independently showed that the Entscheidungsproblem has no solution. Turing's argument went through a question about machines very close to the halting problem; the name "halting problem" itself was introduced later, in the 1950s. The diagonal method at the heart of the proof goes back to Georg Cantor's 1891 proof that the real numbers cannot be listed, and Henry Rice published his theorem on the properties of programs in 1953.
:::

## Where this leads

The halting problem marks the outer edge of computation: beyond it are problems that no algorithm can solve at all. [[theory-of-computation/limits-of-computation]] puts this edge alongside the other limits you have met — intractable problems that can be solved but not quickly, and physical limits on any real computer — and looks at how computer scientists work within all of them. The university treatment of undecidability, with reductions as a systematic tool, is in [Computer Science Atlas: decidability](/a/cs/lesson.php?c=theory-of-computation&l=decidability) and [Computer Science Atlas: reductions](/a/cs/lesson.php?c=theory-of-computation&l=reductions).

::: summary
- A problem is **decidable** if some algorithm always halts with the correct yes/no answer. The **halting problem** asks: does program $P$ halt on input $x$?
- Running the program only gives half an answer: it can confirm halting, never non-halting. A timeout tester is always fooled by programs that halt just after the deadline.
- **The halting problem is undecidable.** If `halts` existed, `trouble(p)` — "loop if `halts(p, p)`, else halt" — run on its own text would halt exactly when `halts` says it does not. Contradiction.
- The proof is a **diagonal argument**, like Cantor's: `trouble` differs from every program on the diagonal of the table of programs and inputs.
- By **reduction**, many other questions about program behaviour are undecidable too; **Rice's theorem** says all non-trivial questions about behaviour are. Questions about program text, finite machines or bounded running times are decidable.
- Real tools cope by answering "don't know", erring on the safe side, using time limits, restricting the language, or proving particular programs correct.
:::

## Exercises

::: exercise Halts on which inputs? {level=1}
For each fragment, say for which whole numbers $n \ge 0$ it halts. (a) `while n < 100: n = n + 3` (b) `while n != 100: n = n + 3` (c) `while n > 0: n = n // 2` (d) `while True: n = n + 1`
::: solution
(a) Every $n$: $n$ increases until it reaches $100$ or more ($100 - n$ is a variant while $n < 100$).
(b) Only $n \le 100$ with $n \equiv 100 \equiv 1 \pmod 3$, that is $n = 1, 4, 7, \dots, 100$. Otherwise $n$ jumps over $100$, or starts above it, and grows for ever.
(c) Every $n$: halving with rounding down reaches $0$ (for $n \ge 1$ after $\lfloor \log_2 n \rfloor + 1$ passes).
(d) No $n$: the condition is always true.
:::
:::

::: exercise Decidable or not? {level=1}
Which of these problems are decidable? Give a one-line reason for each. (a) Is this string accepted by this regular expression? (b) Does this Python program halt on every input? (c) Does this Python program have more than $50$ lines? (d) Does this program halt within $10^6$ steps on input $7$?
::: solution
(a) Decidable: convert the expression into a finite state machine and run it (or use `re.fullmatch`, which always finishes). (b) Undecidable: it is at least as hard as the halting problem (a program that ignores its input and runs $P$ on $x$ halts on every input exactly when $P$ halts on $x$). (c) Decidable: count the lines of the text. (d) Decidable: simulate it for at most $10^6$ steps.
:::
:::

::: exercise Collatz steps {level=1 check="118"}
How many steps does the Collatz process (fragment (d) of [[#ex-halts-by-hand]]) take to reach $1$ from $n = 97$? Use a program. (Enter the number of steps.)
::: solution
```python
n = 97
steps = 0
while n != 1:
    n = n // 2 if n % 2 == 0 else 3 * n + 1
    steps += 1
print(steps)
```

Output:

```text
118
```

From $27$ it takes $111$ steps; from $97$, $118$. The program halts for each number we try — but trying numbers is not a proof that it halts for all of them.
:::
:::

::: exercise Where is the assumption used? {level=2}
The proof of [[#thm-halting]] assumes that `halts` (i) always returns an answer and (ii) always returns the correct answer. Explain where each assumption is used. What goes wrong with the proof if `halts` is replaced by the timeout tester `halts_within`?
::: solution
(i) is used to say that `trouble` is a well-behaved program that reaches either the loop or the `return`; if `halts(T, T)` itself ran for ever, `trouble(T)` would run for ever without contradicting anything. (ii) is used in both cases to turn `halts`'s answer into a fact about `trouble(T)` — "True means it halts", "False means it loops" — which is then contradicted.

The timeout tester satisfies (i) but not (ii). Building `trouble` from it gives no contradiction, just a demonstration that it is wrong: `halts_within(T, T, B)` has to simulate `trouble(T)`, which itself calls `halts_within(T, T, B)` and simulates again, so the simulation never finishes within the budget; the tester answers False, and then `trouble(T)` halts. The tester is wrong on `(T, T)`, which we already knew could happen.
:::
:::

::: exercise A reduction {level=2}
Show that the following problem is undecidable: given a program $P$, does $P$ halt when run with the **empty input**? Use the fact that the halting problem is undecidable.
::: solution
Suppose `halts_on_empty(P)` decided it. Given any program $P$ and input $x$, build the text of a program $P_x$ that ignores its own input and runs $P$ on $x$ (the input $x$ is written into its text as a constant). Then $P_x$ halts on the empty input exactly when $P$ halts on $x$. So `halts(P, x) = halts_on_empty(P_x)` would decide the halting problem, which is impossible. Building $P_x$ is a mechanical edit that always finishes, which is what makes this a valid reduction.
:::
:::

::: exercise A tester that is always right when it answers {level=2}
A tool, `analyse(p, x)`, returns "halts", "loops" or "don't know", and whenever it returns "halts" or "loops" it is right. Does this contradict [[#thm-halting]]? Describe a simple, correct tool of this kind.
::: solution
No: the theorem forbids a tool that is always right *and always gives a yes/no answer*. A tool allowed to say "don't know" escapes it. A simple correct example: run $p$ on $x$ for $10^6$ steps; if it halted, say "halts"; if it is in exactly the same configuration as at some earlier step (same line, same variables, same memory — detectable for small programs), say "loops", because a deterministic program that repeats a configuration repeats for ever; otherwise say "don't know". Real analysers add many more rules (variants, patterns such as `while True` with no `break`) so that "don't know" becomes rarer — but by the theorem it can never disappear.
:::
:::

::: exercise Programs that agree {level=3}
Show that no algorithm can decide whether two programs $A$ and $B$ give the same output on every input. (Hint: let $B$ be a program that ignores its input and prints `0`.)
::: solution
Suppose `same(A, B)` decided it. Fix $B$: "ignore the input, print `0`, halt". Given any program $P$ and input $x$, build $A$: "ignore the input; run $P$ on $x$ with its printing switched off; then print `0`". If $P$ halts on $x$, then $A$ prints `0` on every input, the same as $B$. If $P$ does not halt on $x$, then $A$ never prints anything on any input, which differs from $B$. So `same(A, B)` is True exactly when $P$ halts on $x$, and it would decide the halting problem — impossible. Consequence: no tool can check, in general, that an optimised version of a program does exactly the same as the original, or mark every student's program as "equivalent to the model answer"; markers test on examples instead.
:::
:::

::: exercise Why does the proof fail for finite machines? {level=3}
In [[theory-of-computation/abstraction-and-models]] we saw that for a machine with finitely many states (and no input) halting *can* be decided: run it for as many steps as it has states. So the proof of [[#thm-halting]] must break down for machines with a fixed, finite amount of memory. Where exactly?
::: solution
The decider for a machine with $N$ states works by running it for $N$ steps — and keeping track of $N$ steps needs a counter that can count to $N$, more memory than the machine being tested has. So the decider for $N$-state machines is not itself an $N$-state machine; it needs a bigger one. In the proof, `trouble` must contain `halts` *and* be one of the programs `halts` can analyse. With unlimited memory both are possible, because every program, `trouble` included, is in the class. With a memory limit of $N$ states, `halts` for $N$-state machines does not fit into $N$ states, so `trouble` (which contains it) is not an $N$-state machine, and `halts` is not obliged to answer correctly about it. The contradiction disappears. This is a precise version of the remark that a laptop, being finite, is "in principle" decidable — but only by a vastly bigger machine, in a vastly longer time.
:::
:::
