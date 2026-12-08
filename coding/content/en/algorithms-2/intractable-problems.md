A school minibus has to collect pupils from six villages and return to where it started. The driver wants the shortest round trip. With six villages that is easy enough for a computer: there are only $60$ different round trips (fixing the starting village, $5! = 120$ orders, and each trip is counted twice, once in each direction), so a program can measure them all and pick the best. Now the council merges the bus routes of three schools: $30$ villages. The number of round trips is $29!/2$, about $4 \times 10^{30}$. A computer checking a billion trips a second would need about $10^{14}$ years — some ten thousand times the age of the universe.

This is the **travelling salesperson problem** (TSP), and it is the most famous example of a problem for which, despite seventy years of effort by brilliant people, **no fast algorithm is known**. Every algorithm in this course so far has run in polynomial time: $O(n\log n)$ for sorting, $O(V + E)$ for graph search, $O(nW)$ for the knapsack table. This last chapter is about problems where the only known exact methods take exponential time — **intractable** problems — and about the deepest open question in computer science, whether they really are as hard as they seem: the question **P versus NP**. It ends on a practical note, because intractable problems still have to be solved every day, by delivery companies, timetablers and chip designers. They use **heuristics** that give good answers quickly, without a guarantee of the best.

## Tractable and intractable

Big-O ([[algorithms-2/big-o-notation]]) tells us how running time grows. The growth rates split sharply into two families. This table shows how long an algorithm needs if it takes $n^3$, $2^n$ or $n!$ steps, on a computer doing a billion ($10^9$) steps a second.

| $n$ | $n^3$ steps | $2^n$ steps | $n!$ steps |
|---|---|---|---|
| $10$ | $1$ microsecond | $1$ microsecond | $3.6$ milliseconds |
| $20$ | $8$ microseconds | $1$ millisecond | $77$ years |
| $30$ | $27$ microseconds | $1.1$ seconds | $8 \times 10^{15}$ years |
| $50$ | $0.13$ milliseconds | $13$ days | — |
| $100$ | $1$ millisecond | $4 \times 10^{13}$ years | — |

A computer a thousand times faster barely helps the exponential columns: $1000 \approx 2^{10}$, so it lets a $2^n$ algorithm handle inputs only $10$ larger in the same time. For a polynomial algorithm, the same speed-up multiplies the size of problem it can handle by $10$ (for $n^3$, since $10^3 = 1000$). Faster hardware rescues polynomial algorithms, and hardly touches exponential ones.

::: example Timetabling by brute force {#ex-timetable-time}
A program fits exams into $3$ slots by trying every way of giving each exam a slot, and checking each assignment for clashes. Estimate how long it takes for $12$ exams and for $40$ exams at a billion assignments a second.
::: solution
Each exam can go in any of $3$ slots, independently, so there are $3^n$ assignments. For $n = 12$ that is $3^{12} = 531\,441$: about half a millisecond. For $n = 40$ it is $3^{40} \approx 1.2 \times 10^{19}$ assignments, which takes about $1.2 \times 10^{10}$ seconds — roughly $385$ years. A real school has far more than $40$ exams. Going from $12$ to $40$ exams multiplied the input by a little over $3$, but the running time by $3^{28} \approx 2.3 \times 10^{13}$: that is what exponential growth means. (Checking one assignment for clashes is quick — it is the number of assignments that kills the method.)
:::
:::

::: definition Tractable and intractable problems {#def-tractable}
An algorithm runs in **polynomial time** if its worst-case running time is $O(n^k)$ for some constant $k$, where $n$ is the size of the input. A problem is **tractable** if some polynomial-time algorithm solves it, and **intractable** if no polynomial-time algorithm for it exists (or, in everyday usage, if none is known).
:::

Why draw the line at polynomials? An $O(n^{50})$ algorithm would be useless in practice, and an $O(1.001^n)$ one quite usable. But in practice polynomial-time algorithms for natural problems almost always have small exponents, and once someone finds a polynomial algorithm, others usually improve it. The polynomial line also has a pleasant robustness: polynomials added, multiplied or composed are still polynomials, so a polynomial-time algorithm that calls another polynomial-time algorithm polynomially many times is still polynomial. Problems that have only exponential algorithms are a different world.

::: widget plot
f: x^3; 2^x; x^4
x: 0, 25
y: 0, 400000
labels: n^3; 2^n; n^4
caption: $n^3$, $n^4$ and $2^n$ for $n$ up to $25$. For small $n$ the polynomials are *larger* — $n^4$ stays above $2^n$ until they meet at $n = 16$ — but the exponential overtakes every polynomial in the end, and then leaves it behind at an accelerating rate: by $n = 25$, $2^n$ is over $33$ million, far off the top of the picture, while $n^3$ is $15\,625$. This is why the size of the input, not the speed of the computer, decides what is feasible.
:::

## The travelling salesperson problem

::: example The minibus round trip by brute force {#ex-tsp-brute}
Six villages have these road distances (km). Find the shortest round trip that starts and ends at Ash and visits every village once.

| | Ash | Bow | Cove | Dale | Elm | Ford |
|---|---|---|---|---|---|---|
| **Ash** | – | 12 | 19 | 8 | 21 | 15 |
| **Bow** | 12 | – | 9 | 14 | 17 | 24 |
| **Cove** | 19 | 9 | – | 16 | 7 | 20 |
| **Dale** | 8 | 14 | 16 | – | 11 | 6 |
| **Elm** | 21 | 17 | 7 | 11 | – | 13 |
| **Ford** | 15 | 24 | 20 | 6 | 13 | – |
::: solution
Try every order of the other five villages:

```python
from itertools import permutations

towns = ["Ash", "Bow", "Cove", "Dale", "Elm", "Ford"]
dist = [            # road distances in km (the same in both directions)
    [0, 12, 19, 8, 21, 15],
    [12, 0, 9, 14, 17, 24],
    [19, 9, 0, 16, 7, 20],
    [8, 14, 16, 0, 11, 6],
    [21, 17, 7, 11, 0, 13],
    [15, 24, 20, 6, 13, 0],
]

def tour_length(tour):
    return sum(dist[tour[i]][tour[(i + 1) % len(tour)]] for i in range(len(tour)))

def brute_force():
    n = len(towns)
    best, best_tour, checked = None, None, 0
    for rest in permutations(range(1, n)):        # every tour starts at town 0
        tour = (0,) + rest
        checked += 1
        length = tour_length(tour)
        if best is None or length < best:
            best, best_tour = length, tour
    return best, [towns[i] for i in best_tour], checked

print(brute_force())
```

Output:

```text
(55, ['Ash', 'Bow', 'Cove', 'Elm', 'Ford', 'Dale'], 120)
```

The best round trip is Ash → Bow → Cove → Elm → Ford → Dale → Ash: $12 + 9 + 7 + 13 + 6 + 8 = 55$ km. (The same trip in reverse is equally short.) The program checked all $5! = 120$ orders. For $n$ villages it checks $(n-1)!$ orders, each taking $O(n)$ time to measure, so it runs in $O(n \cdot n!)$ time: fine for $10$ villages ($362\,880$ orders), hopeless for $25$ ($6 \times 10^{23}$).
:::
:::

Cleverer exact methods exist. A dynamic programming algorithm (Held and Karp, 1962) stores, for every *set* of villages and every possible last village, the shortest route that visits exactly that set; it takes $O(n^2 2^n)$ time, which handles $20$ villages comfortably ([[#exr-held-karp]]). Specialised "branch and bound" programs that prune hopeless partial tours have solved real instances with tens of thousands of cities. But all of these take exponential time in the worst case, and nobody knows a polynomial-time algorithm for the TSP. Most researchers believe that none exists. Nobody has proved that either.

## P and NP

To make "hard" precise, complexity theory looks at **decision problems** — questions with a yes-or-no answer. Any optimisation problem has a decision version: instead of "what is the shortest round trip?", ask "**is there** a round trip of length at most $L$?". If we could answer the decision version quickly, we could find the optimum quickly too (by trying different values of $L$, halving the range each time), so nothing important is lost.

::: definition The class P {#def-p}
**P** is the class of decision problems that can be solved by an algorithm whose running time is polynomial in the size of the input.
:::

Examples in P: "is this list sorted?"; "is there a path from $s$ to $t$ in this graph?" (BFS, [[algorithms-2/graph-search]]); "is there a route from $s$ to $t$ of length at most $L$?" (Dijkstra, [[algorithms-2/shortest-paths]]); "is there a spanning tree of cost at most $C$?" (Kruskal, [[algorithms-2/greedy-algorithms]]); "is this number prime?" (a polynomial-time method was found only in 2002).

Many problems that we cannot *solve* quickly have a remarkable feature: if the answer is yes, there is a short piece of evidence — a **certificate** — that lets anyone *check* the answer quickly. To convince you that there is a round trip of at most $55$ km, I only need to show you one; you can add up its six distances in a moment. Finding it is the hard part.

::: definition The class NP {#def-np}
**NP** is the class of decision problems for which, whenever the answer is *yes*, there is a certificate that can be **checked** in polynomial time. That is, there is a polynomial-time **verifier** that accepts some certificate for every yes-instance and accepts no certificate for any no-instance.
:::

**NP** stands for "nondeterministic polynomial time" — it was first defined using imaginary machines that can guess the certificate. It does **not** stand for "not polynomial". Every problem in P is also in NP: if you can solve a problem quickly, you can check a yes-answer by solving it again, ignoring the certificate. So $\text{P} \subseteq \text{NP}$.

::: example Finding versus checking {#ex-subset-sum}
A box can hold exactly $93$ kg. Is there a set of parcels, from weights $31, 17, 45, 22, 8, 39, 14, 26, 53, 11$, that fills it exactly? This is the **subset-sum** problem. Compare checking a proposed answer with finding one.
::: solution
```python
from itertools import combinations

def check(numbers, chosen, target):
    """Verify a proposed answer: fast, one pass over the chosen items."""
    return all(x in numbers for x in chosen) and sum(chosen) == target

def search(numbers, target):
    """Find an answer: try every subset, up to 2 ** n of them."""
    tried = 0
    for k in range(len(numbers) + 1):
        for chosen in combinations(numbers, k):
            tried += 1
            if sum(chosen) == target:
                return list(chosen), tried
    return None, tried

weights = [31, 17, 45, 22, 8, 39, 14, 26, 53, 11]
print(check(weights, [45, 22, 26], 93))
print(search(weights, 93))
print(search(weights, 7))
```

Output:

```text
True
([31, 17, 45], 57)
(None, 1024)
```

Checking the certificate $\{45, 22, 26\}$ takes a handful of steps: $45 + 22 + 26 = 93$. Finding an answer, the search found $\{31, 17, 45\}$ after trying $57$ subsets; to show that *no* subset makes $7$ kg it had to try all $2^{10} = 1024$. With $100$ parcels, checking still takes a moment, but trying all $2^{100} \approx 10^{30}$ subsets is impossible. Subset sum is in NP (the subset is the certificate), but no polynomial-time algorithm for it is known.

(The dynamic programming of [[algorithms-2/dynamic-programming]] solves subset sum in $O(nT)$ time for a target $T$, like the knapsack. That is fast when $T$ is small, but $T$ can have hundreds of digits, and then $O(nT)$ is astronomically large — it is polynomial in the *value* of $T$, not in the *length* of the input.)
:::
:::

So the question is: **is every problem whose answers can be checked quickly also a problem whose answers can be found quickly?** In symbols, is $\text{P} = \text{NP}$?

Most computer scientists believe that $\text{P} \ne \text{NP}$ — that finding really is harder than checking, as it feels from experience: checking a Sudoku is easier than solving one, checking a proof easier than discovering it. But nobody has proved it. In 2000 the Clay Mathematics Institute named P versus NP one of its seven **Millennium Prize Problems**, with a prize of one million US dollars for a solution; as of 2026 it is unsolved.

## NP-complete problems

In 1971 Stephen Cook discovered something remarkable about NP: some problems in it are the **hardest** — a fast algorithm for one of them would give a fast algorithm for *every* problem in NP. The tool that compares problems is the **reduction**.

::: definition Reduction and NP-completeness {#def-npc}
A problem $A$ **reduces** to a problem $B$ (in polynomial time) if there is a polynomial-time algorithm that turns every instance of $A$ into an instance of $B$ with the same answer (yes or no). A problem $B$ is **NP-hard** if every problem in NP reduces to it, and **NP-complete** if it is NP-hard and also in NP.
:::

A reduction from $A$ to $B$ says "$B$ is at least as hard as $A$": to solve $A$, translate it into $B$ and solve that. For example, the **partition** problem — can these numbers be split into two groups with equal sums? — reduces to subset sum: add up all the numbers to get $S$, and ask whether some subset sums to $S/2$ (answer "no" at once if $S$ is odd). The translation takes $O(n)$ time.

::: theorem Cook–Levin theorem {#thm-cook}
The **Boolean satisfiability problem** (SAT) — given a logical formula built from variables with AND, OR and NOT, is there a way to make the variables true or false that makes the whole formula true? — is NP-complete.
:::

The proof (by Stephen Cook in 1971 and, independently, Leonid Levin) shows how to write down, for any problem in NP and any instance, a logical formula that says "there is a certificate that the verifier accepts". It is beyond this course, but its consequence is not. Once one NP-complete problem is known, others follow by reductions: if SAT reduces to a problem $B$ in NP, then $B$ is NP-complete too. In 1972 Richard Karp used this to show that $21$ well-known problems are NP-complete, and since then thousands more have joined the list. Among them:

- **TSP** (decision version): is there a round trip of length at most $L$?
- **0/1 knapsack** and **subset sum**, when the numbers are large;
- **graph colouring**: can the vertices be coloured with $k$ colours (for any fixed $k \ge 3$) so that neighbours differ? This is exam timetabling: subjects are vertices, an edge joins two subjects that share a pupil, colours are exam slots;
- **Hamiltonian cycle**: is there a cycle visiting every vertex exactly once?
- **scheduling** jobs of different lengths on several machines to finish by a deadline;
- **Sudoku**, generalised to $n^2 \times n^2$ grids, and many other puzzles.

::: theorem The NP-complete problems stand or fall together {#thm-together}
If any one NP-complete problem can be solved in polynomial time, then every problem in NP can, and $\text{P} = \text{NP}$. If any one NP-complete problem cannot be solved in polynomial time, then none of them can.
:::

::: proof
Suppose $B$ is NP-complete and solvable in time $O(n^b)$. Let $A$ be any problem in NP. Since $B$ is NP-hard, $A$ reduces to $B$ by some translation taking time $O(n^a)$. A translation that takes $O(n^a)$ steps can only write an output of size $O(n^a)$. So to solve an instance of $A$ of size $n$: translate it (time $O(n^a)$), then solve the resulting instance of $B$, of size $O(n^a)$, in time $O((n^a)^b) = O(n^{ab})$. The total is polynomial, so $A$ is in P. As $A$ was any problem in NP, $\text{NP} \subseteq \text{P}$, and with $\text{P} \subseteq \text{NP}$ the two are equal.

For the second statement: if some NP-complete $B'$ had no polynomial-time algorithm but another NP-complete $B$ did, then by the first part every problem in NP — including $B'$ — would have one. Contradiction.
:::

So the thousands of NP-complete problems, from timetabling to protein folding models to Minesweeper, are all the same problem in disguise, as far as polynomial time is concerned. Decades of failure to find a fast algorithm for *any* of them is the main evidence that $\text{P} \ne \text{NP}$.

::: warning Common misunderstandings
- "NP means not polynomial." No: NP means "yes-answers can be **checked** in polynomial time". Every problem in P is in NP.
- "NP-complete problems can never be solved." They are solved every day — for small inputs exactly, for large inputs approximately, and for many real inputs that happen to be easier than the worst case. NP-completeness says that no known algorithm is fast **on every input**.
- "Intractable means undecidable." An intractable problem has an algorithm — brute force always works — it is just too slow. An **undecidable** problem, such as the halting problem, has no algorithm at all, however slow ([[theory-of-computation/the-halting-problem]]).
- "Modern encryption is safe because breaking it is NP-complete." The hard problems used in cryptography, such as factorising large numbers, are believed to be hard, but they are not known to be NP-complete; their security rests on separate assumptions.
:::

::: quiz
A new problem $X$ is in NP, and someone shows that SAT reduces to $X$ in polynomial time. What follows?
- [ ] $X$ is in P.
- [x] $X$ is NP-complete: a polynomial-time algorithm for $X$ would show $\text{P} = \text{NP}$.
- [ ] $X$ is undecidable.
- [ ] Nothing, because the reduction goes the wrong way.
::: solution
SAT is NP-complete, so every problem in NP reduces to SAT, and SAT reduces to $X$; chaining the two translations, every problem in NP reduces to $X$. So $X$ is NP-hard, and being in NP, it is NP-complete. A reduction *from* a known hard problem *to* $X$ is the right direction to show that $X$ is hard. (Reducing $X$ to SAT would only show that $X$ is no harder than SAT, which is true of everything in NP.)
:::
:::

## Living with intractable problems

The parcel company still has to plan its routes tonight, and the school still needs an exam timetable. Faced with an NP-complete problem, programmers have several options.

1. **Small inputs.** Exponential algorithms are fine when $n$ is small: brute force for a dozen villages, Held–Karp for twenty, clever branch and bound for thousands.
2. **Special cases.** The problem you actually have may be easier than the general one. Colouring with $2$ colours is in P (it is the two-teams problem solved by BFS in [[algorithms-2/graph-search]]); knapsack with small integer weights is solved by the $O(nW)$ table; graphs that are trees allow fast dynamic programming.
3. **Heuristics.** A **heuristic** is a rule of thumb that usually produces a good answer quickly, with no guarantee that it is the best. Greedy rules are the commonest heuristics.
4. **Approximation algorithms.** Some heuristics come with a guarantee: "never more than twice the optimum", for example. For the TSP with distances that obey the triangle inequality (going direct is never longer than going via a third place), a tour built from a minimum spanning tree is never more than twice the optimal length.
5. **Local search.** Start from any answer and keep making small improvements — for a tour, reverse a section whenever that makes it shorter (the "2-opt" move) — until no small change helps.

::: algorithm Nearest-neighbour heuristic for the TSP {#alg-nearest}
```text
FUNCTION NearestNeighbour(towns, start)
    tour ← [start]
    WHILE some town is not in tour
        here ← the last town in tour
        next ← the unvisited town closest to here
        append next to tour
    ENDWHILE
    RETURN tour                         // then drive back to start
ENDFUNCTION
```
It takes $O(n^2)$ time: $n$ steps, each scanning up to $n$ towns.
:::

::: example Nearest neighbour versus the optimum {#ex-nearest}
Run the nearest-neighbour heuristic on the six villages from every possible starting village, and compare with the optimum of $55$ km.
::: solution
```python
def nearest_neighbour(start=0):
    tour = [start]
    while len(tour) < len(towns):
        here = tour[-1]
        unvisited = [t for t in range(len(towns)) if t not in tour]
        tour.append(min(unvisited, key=lambda t: dist[here][t]))   # closest next
    return tour_length(tour), [towns[i] for i in tour]

for s in range(len(towns)):
    print(nearest_neighbour(s))
```

Output:

```text
(55, ['Ash', 'Dale', 'Ford', 'Elm', 'Cove', 'Bow'])
(60, ['Bow', 'Cove', 'Elm', 'Dale', 'Ford', 'Ash'])
(60, ['Cove', 'Elm', 'Dale', 'Ford', 'Ash', 'Bow'])
(55, ['Dale', 'Ford', 'Elm', 'Cove', 'Bow', 'Ash'])
(55, ['Elm', 'Cove', 'Bow', 'Ash', 'Dale', 'Ford'])
(55, ['Ford', 'Dale', 'Ash', 'Bow', 'Cove', 'Elm'])
```

From Ash, nearest neighbour goes to Dale ($8$), Ford ($6$), Elm ($13$), Cove ($7$), Bow ($9$) and back to Ash ($12$): $55$ km, the optimal trip (in reverse). From Bow it goes to Cove ($9$), Elm ($7$), Dale ($11$), Ford ($6$), Ash ($15$) and back ($12$): $60$ km, $9\%$ longer than the best. The greedy choice of the closest village leaves Ash and its expensive connection for the very end. Trying every start and keeping the best is a cheap improvement — here it finds the optimum. On large random maps, nearest-neighbour tours are typically around a quarter longer than optimal; local search such as 2-opt brings them within a few per cent.
:::
:::

::: widget graph
nodes: Art; Bio; Chem; Dance; Eng; French
edges: Art-Dance; Art-French; Chem-Bio; Chem-French; Eng-Bio; Eng-Dance
algorithm: colour
caption: Exam timetabling as graph colouring: an edge joins two subjects that share a pupil, so they need different exam slots (colours). Greedy colouring takes the subjects in alphabetical order and gives each the lowest slot not used by its neighbours. Step through it: it needs $3$ slots, but the read-out shows that $2$ are enough — Art, Chem and Eng in one slot, Bio, Dance and French in the other. A heuristic is fast, but the order it happens to use can make it miss the best answer; for $3$ or more colours, finding the best colouring of a large graph is NP-complete.
:::

::: history
The travelling salesperson problem was popularised in the 1930s, and in 1954 George Dantzig, Ray Fulkerson and Selmer Johnson solved a tour of $49$ American cities with clever mathematics and hand calculation. Jack Edmonds argued in 1965 that "good" algorithms are those whose running time is polynomial, and asked whether problems like the TSP have one. Stephen Cook's 1971 paper "The complexity of theorem-proving procedures" defined NP-completeness and proved SAT NP-complete; Leonid Levin found the same ideas independently in the Soviet Union, and Richard Karp's 1972 paper "Reducibility among combinatorial problems" showed that $21$ classic problems are NP-complete. Cook received the Turing Award in 1982 and Karp in 1985. The record for exact TSP solutions has grown with better algorithms more than with faster computers: in 2006 a tour through $85\,900$ points from a computer-chip design was proved optimal.
:::

## Where this leads

This chapter closes the course, and opens two others. [[theory-of-computation]] asks the question one level deeper — which problems can be solved by an algorithm at all — and meets problems that no program can solve, however much time it is given ([[theory-of-computation/limits-of-computation]] compares the undecidable, the intractable and the tractable). [[olympiad-problem-solving]] puts the toolkit of this course to work: in contests, the limits on the input tell you whether an exponential search is allowed ($n \le 20$ suggests $O(2^n)$), and recognising an NP-complete problem tells you to look for the special structure that makes this instance easy. At university, complexity theory develops these ideas rigorously ([Computer Science Atlas: NP-completeness](/a/cs/lesson.php?c=complexity&l=np-completeness)), and the study of what to do about hard problems is a field of its own ([Computer Science Atlas: coping with hardness](/a/cs/lesson.php?c=complexity&l=coping-with-hardness)).

::: summary
- A problem is **tractable** if a polynomial-time algorithm solves it; exponential-time algorithms become useless beyond small inputs, and faster hardware barely helps them.
- The **travelling salesperson problem** has $(n-1)!/2$ round trips; brute force is $O(n \cdot n!)$, Held–Karp dynamic programming $O(n^2 2^n)$, and no polynomial algorithm is known.
- **P**: decision problems solvable in polynomial time. **NP**: decision problems whose yes-answers have certificates **checkable** in polynomial time. $\text{P} \subseteq \text{NP}$; whether they are equal is unknown.
- A problem is **NP-complete** if it is in NP and every NP problem **reduces** to it. SAT (Cook–Levin), TSP, subset sum, knapsack, graph colouring and Hamiltonian cycle are NP-complete; a fast algorithm for any one would give fast algorithms for all ([[#thm-together]]).
- Intractable is not undecidable: brute force always works, slowly.
- In practice: exact methods for small inputs, special cases, **heuristics** (nearest neighbour, greedy colouring), approximation algorithms with guarantees, and local search.
:::

## Exercises

::: exercise Counting round trips {level=1 check="2520"}
How many different round trips are there through $8$ villages, if trips that differ only in the starting village or the direction are counted as the same? (Enter the number.)
::: solution
Fix the starting village; the other $7$ can be visited in $7! = 5040$ orders; each trip appears twice (once in each direction). So there are $5040 / 2 = 2520$ round trips. In general $(n-1)!/2$.
:::
:::

::: exercise True or false? {level=1}
Say whether each statement is true or false, and correct the false ones. (a) NP stands for "not polynomial". (b) Every problem in P is in NP. (c) If $\text{P} = \text{NP}$, then the TSP can be solved in polynomial time. (d) An NP-complete problem has no algorithm. (e) Sorting is intractable because there are $n!$ orders of $n$ items.
::: solution
(a) False: NP means that yes-answers can be checked in polynomial time ("nondeterministic polynomial").
(b) True.
(c) True: the decision version of the TSP is in NP, so if $\text{P} = \text{NP}$ it is in P, and the optimum can then be found by trying different bounds $L$.
(d) False: brute force always works; NP-complete problems have algorithms, just (as far as anyone knows) no polynomial-time ones. Problems with no algorithm at all are undecidable.
(e) False: there are $n!$ orders, but merge sort finds the right one in $O(n\log n)$ without trying them all. A huge number of candidate answers does not by itself make a problem hard.
:::
:::

::: exercise Checking a colouring {level=1}
A timetabler claims that the subjects of the figure above (Art, Bio, Chem, Dance, Eng, French, with clashes Art–Dance, Art–French, Chem–Bio, Chem–French, Eng–Bio, Eng–Dance) fit into two exam slots: Art, Chem and Eng in slot 1, and Bio, Dance and French in slot 2. Check the claim, and say how long checking takes for a graph with $V$ vertices and $E$ edges.
::: solution
Go through the six clashes: Art (1)–Dance (2), Art (1)–French (2), Chem (1)–Bio (2), Chem (1)–French (2), Eng (1)–Bio (2), Eng (1)–Dance (2). Every clash joins different slots, so the claim is correct. Checking a proposed colouring means looking at each edge once: $O(V + E)$ time. The colouring is the certificate, which is why graph colouring is in NP.
:::
:::

::: exercise Nearest neighbour by hand {level=2 check="60"}
Run the nearest-neighbour heuristic by hand on the six villages, starting from Cove. Give the tour and its length. (Enter the length in km.)
::: solution
From Cove the nearest village is Elm ($7$). From Elm, the unvisited villages are Ash ($21$), Bow ($17$), Dale ($11$), Ford ($13$): go to Dale ($11$). From Dale: Ash ($8$), Bow ($14$), Ford ($6$): Ford. From Ford: Ash ($15$), Bow ($24$): Ash. Then Bow ($12$), and back to Cove ($9$). Tour Cove → Elm → Dale → Ford → Ash → Bow → Cove, length $7 + 11 + 6 + 15 + 12 + 9 = 60$ km — $5$ km more than the optimum.
:::
:::

::: exercise What can ten more items cost? {level=2 check="1024"}
A brute-force program that tries all $2^n$ subsets takes $1$ second for $n = 30$. How many seconds will it take for $n = 40$? (Enter the number of seconds.)
::: solution
$2^{40} / 2^{30} = 2^{10} = 1024$, so about $1024$ seconds — about $17$ minutes. For $n = 50$ it would be $2^{20}$ seconds, about $12$ days, and for $n = 60$ about $34$ years. Each extra item doubles the time.
:::
:::

::: exercise Tractable or not? {level=2}
For each problem, say whether it is known to be in P (give an algorithm from this course) or is NP-complete. (a) Is there a path from $s$ to $t$ with at most $k$ edges? (b) Is there a path from $s$ to $t$ that visits every vertex exactly once? (c) Can these exams be timetabled in $2$ slots? (d) Can these exams be timetabled in $3$ slots? (e) Is there a spanning tree of total cost at most $C$? (f) Is there a round trip through every vertex of total cost at most $C$?
::: solution
(a) P: breadth-first search, $O(V + E)$.
(b) NP-complete: the Hamiltonian path problem.
(c) P: two-colouring by BFS, as in the "two teams" exercise of [[algorithms-2/graph-search]].
(d) NP-complete: $3$-colouring.
(e) P: Kruskal's or Prim's algorithm, $O(E\log V)$.
(f) NP-complete: the decision version of the TSP.

Notice how close the pairs are: a spanning tree is easy and a spanning round trip is hard; two colours are easy and three are hard. Small changes to a problem can move it across the boundary.
:::
:::

::: exercise Held–Karp {#exr-held-karp level=3 check="55"}
Implement the Held–Karp dynamic programming algorithm for the TSP: let `best[S][j]` be the length of the shortest route that starts at town $0$, visits exactly the towns in the set $S$, and ends at town $j$. Store $S$ as a bitmask (bit $k$ is $1$ if town $k$ is in $S$). Check that it gives $55$ for the six villages, and give its running time. (Enter the length it finds.)
::: solution
```python
def held_karp(dist):
    n = len(dist)
    INF = float("inf")
    # best[S][j]: shortest route that starts at town 0, visits exactly the towns
    # in the set S (a bitmask that always contains 0 and j), and ends at town j
    best = [[INF] * n for _ in range(1 << n)]
    best[1][0] = 0
    for S in range(1 << n):
        if not S & 1:
            continue                              # every route starts at town 0
        for j in range(n):
            if best[S][j] == INF:
                continue
            for k in range(n):
                if not S & (1 << k):              # extend the route to a new town k
                    T = S | (1 << k)
                    best[T][k] = min(best[T][k], best[S][j] + dist[j][k])
    full = (1 << n) - 1
    return min(best[full][j] + dist[j][0] for j in range(1, n))

print(held_karp(dist))
```

Output:

```text
55
```

Sets are processed in increasing numerical order, and adding a town to $S$ always makes the bitmask larger, so every entry is final before it is extended. There are $2^n \times n$ entries, each extended in $O(n)$ ways: $O(n^2 2^n)$ time and $O(n 2^n)$ memory. For $n = 20$ that is about $4 \times 10^8$ steps — feasible — against $19!/2 \approx 6 \times 10^{16}$ round trips for brute force. Still exponential, but a far smaller exponential.
:::
:::

::: exercise A reduction {level=3}
The **partition** problem asks whether a list of positive whole numbers can be split into two groups with equal sums. (a) Show that partition reduces to subset sum in polynomial time. (b) Explain why this shows that subset sum is at least as hard as partition, but not the other way round. (c) Use your reduction and the `search` function of [[#ex-subset-sum]] to decide whether $[3, 1, 4, 2, 2]$ can be partitioned.
::: solution
(a) Given numbers $x_1, \dots, x_n$, compute $S = x_1 + \dots + x_n$. If $S$ is odd, the answer is no. Otherwise, ask subset sum: is there a subset with sum $S/2$? If there is, it and the remaining numbers form two groups of sum $S/2$ each; if the numbers can be partitioned, either group is such a subset. The translation takes $O(n)$ time.

(b) The reduction means that any algorithm for subset sum can be turned into one for partition with only polynomial extra work; so if subset sum were easy, partition would be easy. It says nothing about the reverse direction — a fast algorithm for partition would not, by this argument, give one for subset sum. (In fact partition is also NP-complete, so there is a reduction the other way too, but that needs a separate argument.)

(c) $S = 12$, so we ask for a subset with sum $6$. `search([3, 1, 4, 2, 2], 6)` returns `([4, 2], 14)`: the subset $\{4, 2\}$, found after $14$ subsets. The partition is $\{4, 2\}$ and $\{3, 1, 2\}$, both summing to $6$.
:::
:::
