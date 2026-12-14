Three requests arrive at a school's computing department on the same morning. The office wants the names of all $1500$ students sorted into alphabetical order. The head of year wants the *best possible* exam timetable: $2000$ students, $120$ exams, $30$ slots, no student with two exams at once, and as few students as possible with three exams in one day. And the IT manager wants a tool that checks every program the students submit and guarantees that it can never crash.

All three sound like jobs for a computer, and all three are easy to state. But they are utterly different. The first is finished in a fraction of a second. The second can be solved *in principle* — try every timetable and keep the best — but there are so many timetables that no computer that could ever be built would finish; in practice, people settle for a very good timetable rather than the best one. The third cannot be done at all, by any computer, however much time it is given: it is a disguised form of the halting problem ([[theory-of-computation/the-halting-problem]]). This last chapter puts the limits you have met in this course and in [[algorithms-2/intractable-problems]] side by side, adds the limits set by physics, and looks at how computer scientists get useful work done within all of them.

## Three kinds of problem

::: definition Tractable, intractable and undecidable {#def-three-kinds}
- A problem is **tractable** if it can be solved by an algorithm that runs in **polynomial time**, $O(n^k)$ for some constant $k$, where $n$ is the size of the input.
- A problem is **intractable** if it can be solved by an algorithm, but not in polynomial time — every algorithm for it needs, on some inputs, more than polynomially many steps (for example $2^n$). In everyday use, problems for which *no polynomial-time algorithm is known* are also called intractable.
- A problem is **undecidable** (or **unsolvable**) if no algorithm solves it at all, however much time it is allowed.
:::

| kind | can it be solved? | how fast? | examples |
|---|---|---|---|
| tractable | yes | polynomial time | sorting ($O(n\log n)$), shortest paths ($O(E\log V)$), "is this graph 2-colourable?" |
| intractable (proved) | yes | provably exponential or worse | the best move in chess or draughts generalised to an $n \times n$ board |
| intractable (believed) | yes | no polynomial algorithm known | the travelling salesperson problem, timetabling, 3-colouring, subset sum |
| undecidable | no | — | the halting problem, "does this program ever crash?", whether two programs are equivalent |

The middle rows deserve a careful look, because the word "intractable" is used in two senses. For a few problems it has been **proved** that no fast algorithm exists: for generalised chess on an $n \times n$ board, for instance, every algorithm that always finds the best move needs exponential time in the worst case. For the large and important family of **NP-complete** problems — the travelling salesperson problem, timetabling, scheduling, packing, colouring — nobody has found a polynomial algorithm, and nobody has proved that none exists. They are *believed* intractable. Whether they really are is the famous **P versus NP** question, which we return to below.

::: example Classifying problems {#ex-classify}
Classify each problem as tractable, intractable (proved or believed) or undecidable: (a) find the shortest route between two stations of a railway network; (b) find the shortest round trip that visits all $40$ stations; (c) decide whether a given Python program ever prints an error message; (d) decide whether a list of $n$ numbers contains two that add up to $100$.
::: solution
(a) Tractable: Dijkstra's algorithm, $O(E \log V)$ ([[algorithms-2/shortest-paths]]).

(b) Believed intractable: this is the travelling salesperson problem, which is NP-hard. It can be solved by trying all $39!/2 \approx 10^{46}$ round trips, or faster by dynamic programming in about $40^2 \times 2^{40}$ steps, but no polynomial algorithm is known.

(c) Undecidable: by Rice's theorem ([[theory-of-computation/the-halting-problem#thm-rice]]), every non-trivial question about what a program does is undecidable.

(d) Tractable: put the numbers in a set, and for each number $x$ check whether $100 - x$ is in the set — $O(n)$ on average. (Be careful when $x = 50$: there must be two 50s.) Its close cousin "do some of the numbers add up to exactly $100$?" — any number of them, not just two — is the subset sum problem, which is NP-complete. A small change to a problem can move it across the line.
:::
:::

The three kinds are not three separate boxes but nested regions. Every tractable problem is decidable. Every intractable problem is decidable too — "intractable" means *slow*, not *impossible*. Only the undecidable problems lie outside everything an algorithm can do.

::: warning Intractable is not the same as undecidable
It is a common mistake to say that the travelling salesperson problem "cannot be solved by a computer". It can: a program that tries every round trip and keeps the shortest always finds the right answer. It is simply far too slow for large inputs. The halting problem is different in kind: no program gives the right answer for every input, even with unlimited time. When you describe a problem as hard, say which kind of hard you mean.
:::

## Why exponential growth is a wall

Big-O ([[algorithms-2/big-o-notation]]) says how the number of steps grows with the input size $n$. The difference between polynomial and exponential growth is not a matter of degree; for large inputs it is the difference between "instant" and "never". Here is the time needed on a computer doing $10^9$ simple steps per second:

| $n$ | $n^2$ steps | $2^n$ steps |
|---|---|---|
| $10$ | $0.1$ microseconds | $1$ microsecond |
| $20$ | $0.4$ microseconds | $1$ millisecond |
| $40$ | $1.6$ microseconds | $18$ minutes |
| $60$ | $3.6$ microseconds | $37$ years |
| $100$ | $10$ microseconds | $4 \times 10^{13}$ years |

The age of the universe is about $1.4 \times 10^{10}$ years. A $2^n$ algorithm on an input of size $100$ would need about three thousand times that.

::: example What does a faster computer buy? {#ex-faster}
A computer does $10^9$ steps per second. (a) What is the largest $n$ for which an $n^2$ algorithm, and a $2^n$ algorithm, finish within one hour? (b) A new computer is $1000$ times faster. What are the new limits?
::: solution
(a) One hour is $3600$ seconds, so $3.6 \times 10^{12}$ steps. For $n^2$: $n \le \sqrt{3.6 \times 10^{12}} \approx 1.9 \times 10^6$, almost two million. For $2^n$: $n \le \log_2(3.6 \times 10^{12}) \approx 41.7$, so $n = 41$.

(b) Now $3.6 \times 10^{15}$ steps. For $n^2$: $n \le 6 \times 10^7$ — the limit is multiplied by $\sqrt{1000} \approx 31.6$. For $2^n$: $n \le \log_2(3.6 \times 10^{15}) \approx 51.7$ — the limit goes up by only $\log_2 1000 \approx 10$, from $41$ to $51$.

A thousand-fold speed-up multiplies what a polynomial algorithm can handle, but only *adds* a little to what an exponential algorithm can handle. That is why improvements in hardware, however impressive, do not rescue exponential algorithms: only a better algorithm can.
:::
:::

::: widget plot
f: log2(3600 * 10^x)
x: 6, 18
y: 0, 80
labels: \text{largest } n \text{ for a } 2^n \text{ algorithm in one hour}
caption: The largest input a $2^n$ algorithm can finish in an hour, against the speed of the computer: $x$ is the number of zeros in the steps per second ($x = 9$ means $10^9$, about one core of a laptop; $x = 18$, a billion billion, is roughly the speed of the largest supercomputers as of 2026). The line rises by only about $3.3$ for each tenfold speed-up. Going from a million steps per second to a billion billion lifts the limit from about $32$ to about $72$.
:::

## Checking is easier than finding: P and NP

Many hard problems share a curious feature: finding an answer seems to need a search through exponentially many possibilities, but **checking** a proposed answer is quick. A Sudoku is hard to solve and easy to check. A timetable is hard to build and easy to check for clashes. This is the idea behind the class NP, introduced in [[algorithms-2/intractable-problems]].

::: definition P and NP {#def-p-np}
- **P** is the class of decision problems that can be solved in polynomial time.
- **NP** is the class of decision problems for which, whenever the answer is yes, there is a **certificate** (a proposed solution) that can be **checked** in polynomial time.
- A problem in NP is **NP-complete** if every problem in NP can be reduced to it in polynomial time; a fast algorithm for any one NP-complete problem would give a fast algorithm for all of NP.
:::

::: example Finding versus checking {#ex-subset-sum}
A courier has $20$ parcels, all of different weights (in kg), and wants to load exactly $200$ kg into a van. Find a set of parcels with total weight $200$ by trying subsets, and compare that with checking a proposed set.
::: solution
```python
from itertools import combinations

weights = [31, 47, 18, 62, 25, 9, 54, 40, 13, 71, 36, 22, 58, 44, 15, 67, 29, 50, 11, 38]
target = 200

def check(subset):
    """Verify a proposed answer: one pass over it. (The weights are all different.)"""
    return sum(subset) == target and all(w in weights for w in subset)

def search():
    """Find an answer by trying subsets, smallest first."""
    tried = 0
    for size in range(len(weights) + 1):
        for subset in combinations(weights, size):
            tried += 1
            if sum(subset) == target:
                return list(subset), tried
    return None, tried

answer, tried = search()
print("found", answer, "after trying", tried, "subsets")
print("check:", check(answer))
print("check [31, 47, 62, 60]:", check([31, 47, 62, 60]))
print("subsets in total:", 2 ** len(weights))
```

Output:

```text
found [62, 71, 67] after trying 742 subsets
check: True
check [31, 47, 62, 60]: False
subsets in total: 1048576
```

This time the search was lucky: three parcels were enough, and it found them after $742$ tries. But if no set of parcels weighs exactly $200$ kg, it must try all $2^{20} = 1\,048\,576$ subsets to be sure — and each extra parcel doubles that number. Checking, on the other hand, takes one pass over the proposed set: `[62, 71, 67]` adds up to $200$, and `[31, 47, 62, 60]` is rejected because there is no $60$ kg parcel. This problem, **subset sum**, is NP-complete: a certificate is easy to check, and no method is known that finds one in polynomial time.
:::
:::

Every problem in P is in NP (if you can solve it quickly, you can check an answer by solving it). The question is whether the reverse is true.

::: definition The P versus NP question {#def-p-vs-np}
**Does P = NP?** That is: if a yes-answer can always be *checked* quickly, can it always be *found* quickly?
:::

Almost all computer scientists believe that P $\ne$ NP — that some problems really are much harder to solve than to check — but no one has proved it, and it is one of the seven Millennium Prize Problems for which the Clay Mathematics Institute offered a million dollars in 2000. A great deal depends on the answer. If P = NP with a practical algorithm, timetables, delivery routes and chip layouts could all be optimised perfectly, and many mathematical proofs could be found automatically — but much of today's cryptography, which relies on some problems being easy to check and hard to solve, would collapse. If P $\ne$ NP, as is generally expected, then the heuristics of the last section of this chapter are not a stopgap but a permanent necessity.

::: quiz
Which statements are correct?
- [x] Every problem in P is also in NP.
- [ ] NP stands for "not polynomial", so NP problems cannot be solved in polynomial time.
- [x] If someone found a polynomial-time algorithm for one NP-complete problem, then P would equal NP.
- [ ] The halting problem is NP-complete.
::: solution
P is inside NP: a quick solver is also a quick checker. NP stands for "non-deterministic polynomial" — problems whose yes-answers can be checked quickly — and it includes all of P, so it does not mean "not polynomial". Because every NP problem reduces to each NP-complete one, a fast algorithm for one NP-complete problem solves all of NP quickly. The halting problem is not in NP at all: it is not even decidable. (It is, however, *NP-hard*: every NP problem reduces to it — a far weaker statement than being NP-complete.)
:::
:::

## Physical limits

Even a tractable problem must run on a real machine, and real machines obey the laws of physics. Three limits matter.

**Speed of light.** Signals cannot travel faster than light, about $30$ cm in a nanosecond. In one clock cycle of a $3$ GHz processor (a third of a nanosecond), light travels about $10$ cm, and electrical signals in a chip travel less. That is one reason processors are small, and why memory far from the processor is slow to reach.

**Size and energy.** Components cannot be made smaller than atoms, and switching them uses energy that ends up as heat. For decades the number of transistors on a chip doubled roughly every two years (an observation known as **Moore's law**); as of 2026 this growth has slowed, and gains come increasingly from more cores and specialised processors rather than faster single cores. A program whose running time doubles with each extra input item will always outrun such improvements.

**The size of the universe.** Some numbers are simply too large for any physical computer. The number of atoms in the observable universe is usually estimated at around $10^{80}$. A table with one entry per subset of $300$ items would need $2^{300} \approx 2 \times 10^{90}$ entries — more than there are atoms to write them on.

::: example Guessing a key {#ex-brute-force-key}
Modern encryption commonly uses keys of $128$ bits. Suppose an attacker could test $10^{18}$ keys per second (far beyond any computer as of 2026). How long would it take to try every key?
::: solution
There are $2^{128} \approx 3.4 \times 10^{38}$ keys. At $10^{18}$ per second that is $3.4 \times 10^{20}$ seconds. A year is about $3.16 \times 10^7$ seconds, so this is about $1.1 \times 10^{13}$ years — some $800$ times the age of the universe. On average the right key turns up halfway through, which saves only a factor of $2$.

This is the limits of computation working *for* us: security rests on the fact that trying all keys is hopelessly intractable, while encrypting and decrypting with the right key is fast. Every extra bit of key doubles the attacker's work and costs the honest user almost nothing. (Real attacks look for weaknesses in how systems are built and used — such as reused or guessable passwords — rather than trying every key, which is why good practice matters as much as good mathematics; see [[networks-and-security]].)
:::
:::

::: intuition What about quantum computers?
Quantum computers use the physics of quantum states to carry out certain computations in a fundamentally different way. They do **not** break the limits of this course. By the Church–Turing thesis, anything a quantum computer can compute, an ordinary computer can compute too (more slowly, by simulating it), so quantum computers cannot solve the halting problem. What they can do is solve a few specific problems much faster: Peter Shor showed in 1994 that a large enough quantum computer could factorise whole numbers in polynomial time, which would break some widely used public-key encryption, and Lov Grover showed in 1996 that searching $N$ possibilities can be done in about $\sqrt{N}$ steps instead of $N$. Grover's speed-up turns $2^{128}$ into about $2^{64}$ — which is why some systems are moving to longer keys — but a square root of an exponential is still exponential. No quantum algorithm is known that solves NP-complete problems in polynomial time. As of 2026, quantum computers are far too small and error-prone to run Shor's algorithm on numbers of the size used in real encryption, and new "post-quantum" encryption methods have been standardised in preparation.
:::

## Living with the limits

If a problem is intractable, the work still has to be done: buses must be routed and exams timetabled. Computer scientists give up something — the guarantee of the best answer, the guarantee of any answer, or generality — in a controlled way.

- **Heuristics** give good answers quickly with no guarantee of how good: the nearest-neighbour method for the travelling salesperson ([[algorithms-2/intractable-problems]]), or a greedy timetabler that places the most-constrained exams first.
- **Approximation algorithms** run in polynomial time and come with a **proven** guarantee, such as "never more than twice the best possible".
- **Special cases** are often tractable: 2-colouring is easy even though 3-colouring is not, and many real inputs are small or have structure (a timetable for a small school may be solved exactly).
- **Randomness** can help: random restarts in a search, or Monte Carlo estimates that are almost certainly close.
- For **undecidable** problems, tools answer "don't know" sometimes, or work on a restricted class of programs ([[theory-of-computation/the-halting-problem]]).

Here is an approximation algorithm with a guarantee. A school wants to put staff at junctions of its corridors so that every corridor has a member of staff at one end or the other, using as few staff as possible. In graph terms: choose a set of vertices that touches every edge — a **vertex cover** — as small as possible. Finding the smallest vertex cover is NP-hard. But a simple method is never worse than twice the best.

::: algorithm Approximate vertex cover {#alg-vertex-cover}
```text
cover ← empty set
for each edge (u, v) of the graph:
    if neither u nor v is in cover:
        add both u and v to cover
return cover
```
:::

::: theorem The factor-2 guarantee {#thm-vertex-cover}
[[#alg-vertex-cover]] runs in $O(V + E)$ time, returns a vertex cover, and the cover has at most twice as many vertices as the smallest possible vertex cover.
:::

::: proof
*It is a cover:* every edge is looked at once; if neither end was already in the cover, both ends are added, so after its turn every edge has an end in the cover.

*The factor 2:* call the edges for which the algorithm added both ends the **chosen** edges. No two chosen edges share a vertex: when an edge is chosen, neither of its ends is in the cover yet, so neither end belongs to an earlier chosen edge; and once chosen, both ends are in the cover, so no later chosen edge can use them. If $k$ edges were chosen, the algorithm's cover has exactly $2k$ vertices. Now take *any* vertex cover $C$, including the smallest one. It must touch each of the $k$ chosen edges, and since those edges share no vertices, it needs a different vertex for each: $|C| \ge k$. So the algorithm's cover has $2k \le 2|C|$ vertices.

*Time:* one pass over the edges, with a set lookup for each, plus setting up the set: $O(V + E)$.
:::

::: example Approximation against the optimum {#ex-vertex-cover}
Run [[#alg-vertex-cover]] on the corridor graph with edges A–B, A–C, B–D, C–D, D–E, E–F, D–F (taken in that order), and compare with the smallest cover found by brute force.
::: solution
```python
from itertools import combinations

edges = [("A", "B"), ("A", "C"), ("B", "D"), ("C", "D"), ("D", "E"), ("E", "F"), ("D", "F")]

def approx_cover(edges):
    """Take both ends of any edge not yet covered (a maximal matching)."""
    cover = set()
    for u, v in edges:
        if u not in cover and v not in cover:
            cover.add(u)
            cover.add(v)
    return cover

def best_cover(edges):
    """Brute force: the smallest set of vertices touching every edge."""
    vertices = sorted({x for e in edges for x in e})
    for k in range(len(vertices) + 1):
        for chosen in combinations(vertices, k):
            if all(u in chosen or v in chosen for u, v in edges):
                return set(chosen)

print("approximate:", sorted(approx_cover(edges)))
print("optimal:    ", sorted(best_cover(edges)))
```

Output:

```text
approximate: ['A', 'B', 'C', 'D', 'E', 'F']
optimal:     ['A', 'D', 'E']
```

By hand: A–B is uncovered, so take A and B. A–C and B–D are now covered. C–D is not, so take C and D. D–E is covered. E–F is not, so take E and F. D–F is covered. The chosen edges are A–B, C–D and E–F, which share no vertices, so any cover needs at least $3$ vertices — and $\{A, D, E\}$ achieves it. The approximation used $6$: exactly twice the optimum, the worst the theorem allows. On most graphs it does better; its value is the guarantee. The brute force checks up to $2^6 = 64$ subsets here, but would need $2^{100}$ for $100$ junctions, while the approximation stays a single pass.
:::
:::

::: widget graph
nodes: A@0,1; B@1,2; C@1,0; D@2,1; E@3,2; F@3,0
edges: A-B; A-C; B-D; C-D; D-E; E-F; D-F
caption: The corridor graph of the example. Drag the junctions if you like. Check by eye that {A, D, E} touches all seven corridors, then try to find a cover with only two junctions — and see why the three corridors A–B, C–D and E–F, which share no junction, make that impossible.
:::

::: history
In 1900 David Hilbert listed 23 problems for the mathematicians of the new century. The tenth asked for a method to decide whether any given polynomial equation with whole-number coefficients has a whole-number solution. Building on work by Martin Davis, Hilary Putnam and Julia Robinson, Yuri Matiyasevich showed in 1970 that no such method exists: Hilbert's tenth problem is undecidable, so the limit found by Turing reaches into ordinary arithmetic. The theory of intractability began soon after. Stephen Cook's 1971 paper proved that one problem (Boolean satisfiability) is NP-complete; Richard Karp showed in 1972 that 21 well-known problems are NP-complete too; and Leonid Levin reached similar results independently in the Soviet Union. In 2000 the Clay Mathematics Institute named P versus NP one of its seven Millennium Prize Problems. In 1994 Peter Shor's factoring algorithm showed that quantum computers could change which problems are tractable — though not which are decidable.
:::

## Where this leads

This course has climbed from abstraction to the edge of what can be computed. The same questions continue at university, where they are developed with full proofs: [Computer Science Atlas: decidability](/a/cs/lesson.php?c=theory-of-computation&l=decidability) for the undecidable, [Computer Science Atlas: NP-completeness](/a/cs/lesson.php?c=complexity&l=np-completeness) for the believed-intractable, and [Computer Science Atlas: coping with hardness](/a/cs/lesson.php?c=complexity&l=coping-with-hardness) and [Computer Science Atlas: approximation](/a/cs/lesson.php?c=complexity&l=approximation-pcp) for the ways of living with them. Quantum computation has its own course ([Computer Science Atlas: quantum computing](/a/cs/course.php?c=quantum-computing)). And in competitions, [[olympiad-problem-solving]] uses these ideas every day: the limits on the input size tell you whether an exponential search is allowed, and recognising an NP-complete problem tells you to look for the special structure that makes the given instance easy.

::: summary
- **Tractable** problems have polynomial-time algorithms; **intractable** problems can be solved but not in polynomial time (proved for a few, such as generalised chess; believed for NP-complete problems); **undecidable** problems have no algorithm at all.
- Intractable is not undecidable: brute force always works for intractable problems, just too slowly.
- Exponential growth is a wall: a $1000\times$ faster computer multiplies the reach of an $n^2$ algorithm by about $31.6$ but adds only about $10$ to the reach of a $2^n$ algorithm.
- **NP** problems have quickly checkable certificates; **P versus NP** asks whether finding is always as easy as checking. It is unsolved, and most experts believe P $\ne$ NP.
- Physical limits — the speed of light, the size of atoms, the number of atoms in the universe — bound every real computer; cryptography relies on brute force being hopeless. Quantum computers speed up some problems but cannot solve undecidable ones and are not known to solve NP-complete ones quickly.
- We live with the limits through heuristics, **approximation algorithms with guarantees** (vertex cover within a factor of $2$), special cases, randomness and "don't know" answers.
:::

## Exercises

::: exercise Which kind of hard? {level=1}
Classify each problem as tractable, intractable or undecidable, with a reason: (a) find the largest number in a list; (b) find the cheapest way to visit $25$ cities and return home; (c) decide whether a program will ever access the internet; (d) decide whether a graph can be coloured with $2$ colours; (e) decide whether a graph can be coloured with $3$ colours.
::: solution
(a) Tractable: one pass, $O(n)$. (b) Believed intractable: the travelling salesperson problem, NP-hard. (c) Undecidable: a non-trivial question about a program's behaviour (Rice's theorem). (d) Tractable: breadth-first search, colouring alternately, $O(V + E)$. (e) Believed intractable: 3-colouring is NP-complete. Parts (d) and (e) show how small a change can move a problem across the line.
:::
:::

::: exercise A cubic algorithm {level=1 check="216"}
An $O(n^3)$ algorithm takes $8$ seconds when $n = 1000$. Roughly how many seconds will it take when $n = 3000$? (Enter the number of seconds.)
::: solution
Multiplying $n$ by $3$ multiplies $n^3$ by $3^3 = 27$, so the time is about $8 \times 27 = 216$ seconds — between three and four minutes. Big-O predicts how the time *scales*, so this estimate assumes the lower-order terms are small at these sizes.
:::
:::

::: exercise A faster computer {level=1 check="10"}
A computer that is $100$ times faster is bought to run an $O(n^2)$ program. By what factor does the largest input it can handle in the same time increase? (Enter the factor.)
::: solution
The number of steps available is multiplied by $100$. If $n^2$ steps fitted before, now $100 n^2 = (10n)^2$ fit, so $n$ can be $10$ times bigger. (For a $2^n$ program the same computer would only add $\log_2 100 \approx 6.6$ to $n$.)
:::
:::

::: exercise A 64-bit key {level=2 check="213.5"}
How many days would it take to try all $2^{64}$ keys of a 64-bit cipher at $10^{12}$ keys per second? Give your answer to one decimal place. (Enter the number of days.)
::: solution
$2^{64} \approx 1.845 \times 10^{19}$ keys, divided by $10^{12}$ per second, is about $1.845 \times 10^{7}$ seconds. Dividing by $86\,400$ seconds per day gives about $213.5$ days. That is feasible for a determined attacker with many machines — which is why 64-bit keys are no longer considered safe and $128$ bits (which takes $2^{64}$ times as long) is the usual minimum.
:::
:::

::: exercise Checking certificates {level=2}
For each problem, say what a certificate for a yes-answer would be and how long it takes to check: (a) "can these exams be timetabled into $k$ slots with no clashes?"; (b) "is there a round trip through all $n$ towns of length at most $L$?"; (c) "is the number $N$ composite (not prime)?".
::: solution
(a) The certificate is a timetable: a slot for each exam. Check each pair of exams that share a student (each edge of the clash graph) and confirm they are in different slots, and that only $k$ slots are used: $O(V + E)$.
(b) The certificate is the round trip, an order of the $n$ towns. Check that each town appears exactly once and add up the $n$ distances: $O(n)$.
(c) The certificate is a factor $d$ with $1 < d < N$. Check that $N \bmod d = 0$: one division (polynomial in the number of digits of $N$).
All three problems are in NP. Problem (c) turned out to be in P as well (a polynomial-time primality test was found in 2002), while (a) and (b) are NP-complete.
:::
:::

::: exercise True or false? {level=2}
Correct the false statements. (a) A quantum computer could solve the halting problem. (b) If P = NP, every NP-complete problem can be solved in polynomial time. (c) An approximation algorithm may give a worse answer than the optimum, but comes with a proven bound on how much worse. (d) Because the TSP is intractable, delivery companies cannot plan routes with computers.
::: solution
(a) False: an ordinary computer can simulate a quantum computer (slowly), so if a quantum computer could solve the halting problem, so could an ordinary one — which is impossible. (b) True. (c) True — that is the difference between an approximation algorithm and a heuristic. (d) False: they use heuristics and approximation algorithms that find very good routes quickly; they just cannot guarantee the shortest possible route for large inputs.
:::
:::

::: exercise The factor 2 is the best this method can promise {level=3}
Show that the factor $2$ in [[#thm-vertex-cover]] cannot be improved for [[#alg-vertex-cover]]: for every $k \ge 1$, give a graph on which the algorithm returns $2k$ vertices while a cover with $k$ vertices exists. Then explain why, on a *star* — one centre joined to $k$ outer vertices — the algorithm wastes only one vertex, however large $k$ is and in whatever order the edges are taken.
::: solution
Take $k$ separate edges $a_1b_1, a_2b_2, \dots, a_kb_k$ with no shared vertices (a **perfect matching**). The algorithm takes both ends of every edge: $2k$ vertices. But $\{a_1, \dots, a_k\}$ is a cover with $k$ vertices. So the ratio $2$ is reached exactly, for every $k$. (The example of this chapter is the same idea with some extra edges added.)

On a star with centre $c$ and outer vertices $x_1, \dots, x_k$, every edge contains $c$. The first edge examined, $c\,x_i$, puts $c$ and $x_i$ in the cover; every later edge contains $c$, so none is chosen. The algorithm returns $2$ vertices, while the optimum is $\{c\}$, $1$ vertex — the ratio is $2$ again but the absolute waste is just one vertex. For $k \ge 2$ the best possible is still $1$, and the guarantee $2 \times 1 = 2$ holds exactly.
:::
:::

::: exercise Design a heuristic {level=3}
Write a Python function `greedy_cover(edges)` that builds a vertex cover by repeatedly taking the vertex that touches the most uncovered edges, and run it on the corridor graph of [[#ex-vertex-cover]]. Does it find the optimum there? Is it an approximation algorithm in the sense of this chapter?
::: solution
```python
def greedy_cover(edges):
    """Repeatedly take the vertex that touches the most uncovered edges."""
    uncovered = list(edges)
    cover = []
    while uncovered:
        count = {}
        for u, v in uncovered:
            count[u] = count.get(u, 0) + 1
            count[v] = count.get(v, 0) + 1
        best = max(sorted(count), key=lambda x: count[x])
        cover.append(best)
        uncovered = [(u, v) for u, v in uncovered if best not in (u, v)]
    return cover

edges = [("A", "B"), ("A", "C"), ("B", "D"), ("C", "D"), ("D", "E"), ("E", "F"), ("D", "F")]
print(greedy_cover(edges))
```

Output:

```text
['D', 'A', 'E']
```

D touches $4$ corridors, so it is taken first; then A covers A–B and A–C, and E covers E–F. The greedy cover has $3$ vertices, the optimum. But it is only a **heuristic**: it comes with no constant-factor guarantee. There are graphs, carefully built with layers of vertices of different degrees, on which the most-edges-first rule returns a cover about $\ln n$ times the optimum, and that ratio grows without bound as the graphs get larger. Here the simple matching method of [[#alg-vertex-cover]] did worse, but it has a guarantee that the greedy method lacks: a typical trade-off between good average behaviour and a proven worst case.
:::
:::
