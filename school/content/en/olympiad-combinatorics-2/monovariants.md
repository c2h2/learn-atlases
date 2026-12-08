In a parliament, each member has at most three enemies (enmity is mutual). Prove that the members can be split into two houses so that every member has at most one enemy in their own house.

Here is a way to find the split. Divide the members into two houses in any way at all. If some member has two or more enemies in their own house, move that member to the other house. Repeat. Each move fixes one member — but it may spoil things for others, so why should this ever end? Watch the number $E$ of **pairs of enemies sitting in the same house**. The member who moves had at least $2$ enemies in the old house and, having at most $3$ enemies altogether, at most $1$ in the new one. So the move breaks up at least $2$ enemy pairs and creates at most $1$: $E$ goes down by at least $1$. A whole number that is never negative cannot go down for ever, so the process stops — and it stops exactly when nobody has two enemies in their own house.

$E$ is not an invariant: it changes at every move. But it changes in **only one direction**. Such a quantity is called a **monovariant**, and it is the standard tool for proving that a process must end. This chapter shows how to use monovariants, and how to combine them with invariants to say not only *that* a process stops but *where*.

## Monovariants

::: definition Monovariant {#def-monovariant}
In a process where a position is changed by moves, a **monovariant** is a quantity that never increases (or never decreases) from one move to the next. It is **strict** if it always changes.
:::

::: theorem The monovariant principle {#thm-mono}
1. If a quantity takes only non-negative integer values and every move decreases it, then the process stops; the number of moves is at most the starting value of the quantity.
2. If the process has only finitely many possible positions and some quantity strictly increases (or strictly decreases) with every move, then the process stops.
:::

::: proof
1. After $k$ moves the quantity is at most its starting value $Q_0$ minus $k$, because it drops by at least $1$ each time. It can never be negative, so $k \le Q_0$.

2. Because the quantity strictly increases, its values at the successive positions are all different, so no position can occur twice. There are only finitely many positions, so after finitely many moves no new position is available, and the process must have stopped.
:::

The second form is useful when the quantity is not a whole number — a sum of real numbers, a length, an area — as long as the number of possible positions is finite.

::: warning A monovariant must change at every move
"Never increases" is not enough to prove termination: a quantity can stay the same while the process cycles for ever. Make sure your quantity **strictly** decreases at every move (or at least that it cannot stay constant for ever), and that it cannot decrease indefinitely — it should be a non-negative integer, or the number of positions should be finite.
:::

::: example Sorting a shelf {#ex-sorting}
Books numbered $1$ to $n$ stand on a shelf in some order. A move swaps two neighbouring books that are in the wrong order (the larger number on the left). Prove that the books end up sorted, whatever moves are chosen, and find the number of moves for the order $3, 1, 4, 5, 2$.
::: solution
**Idea:** count the pairs of books in the wrong order.

An **inversion** is a pair of books, not necessarily neighbours, with the larger number to the left of the smaller. Swapping two neighbours in the wrong order fixes that pair and does not change the relative order of any other pair (every other book is still to the left of both or to the right of both). So each move reduces the number of inversions by **exactly** $1$. By [[#thm-mono]] the process stops, and it stops only when no neighbours are in the wrong order — that is, when the books are sorted. Since each move removes exactly one inversion, the number of moves is always the number of inversions at the start.

For $3, 1, 4, 5, 2$ the inversions are $(3,1)$, $(3,2)$, $(4,2)$ and $(5,2)$: $4$ moves, however you choose them.
:::
:::

::: quiz
At most how many moves can the sorting process in [[#ex-sorting]] take for $6$ books?
- [ ] $6$
- [x] $15$
- [ ] $30$
- [ ] $720$
::: solution
The number of moves equals the number of inversions at the start, which is largest when every pair is in the wrong order (the order $6, 5, 4, 3, 2, 1$): $\binom62 = 15$ pairs.
:::
:::

## Monovariants on graphs

The parliament problem is one case of a general theorem, which the same monovariant proves.

::: theorem Splitting a graph {#thm-cut}
The vertices of any graph can be split into two groups so that every vertex has at least half of its neighbours in the **other** group. In particular, at least half of all the edges go between the groups.
:::

::: proof
Start with any split. Let $C$ be the number of edges that go **between** the groups. If some vertex $v$ has more than half its neighbours in its own group, move $v$ to the other group. Edges from $v$ to its own group become crossing edges, and edges from $v$ to the other group stop being crossing edges; since $v$ had more of the first kind, $C$ increases by at least $1$. As $C$ is a whole number that can never exceed the total number of edges, this can happen only finitely many times ([[#thm-mono]]). When it stops, every vertex has at least half its neighbours in the other group.

Then add up, over all vertices, the number of neighbours in the other group. Each crossing edge is counted twice, once at each end, so the total is $2C$; and each vertex contributes at least half its degree. So $2C \ge \frac12\sum d(v) = \frac12 \cdot 2e = e$, and $C \ge \frac{e}{2}$.
:::

For the parliament, a member with $d \le 3$ enemies then has at most $\lfloor d/2\rfloor \le 1$ enemy in their own house.

::: widget graph
nodes: A; B; C; D; E; F; G; H; I; J
edges: A-B; B-C; C-D; D-E; E-A; A-F; B-G; C-H; D-I; E-J; F-H; H-J; J-G; G-I; I-F
algorithm: none
caption: A parliament of ten in which everyone has exactly three enemies (this graph is called the Petersen graph). Try to split it into two houses so that each member has at most one enemy in their own house: start anywhere, and keep moving a member who has two enemies at home. Count the enemy pairs inside the houses after each move — it always goes down.
:::

::: example Flipping signs in a table {#ex-signs}
Real numbers are written in an $m \times n$ table. A move chooses a row or a column whose numbers have a **negative** sum and changes the sign of every number in it. Prove that after finitely many moves every row and every column has a sum that is at least $0$.
::: solution
**Idea:** the sum of all the numbers in the table strictly increases, and there are only finitely many positions.

If a row with sum $s < 0$ is flipped, its sum becomes $-s$, and the total $T$ of the table changes by $-s - s = -2s > 0$. The same holds for a column. So $T$ strictly increases with every move.

Every number in the table is always plus or minus its starting value, so there are at most $2^{mn}$ possible tables — finitely many positions. By part 2 of [[#thm-mono]] the process stops. It can only stop when there is no row or column with a negative sum, which is what we wanted. (Note that $T$ need not be an integer here, which is why we needed the second form of the principle.)
:::
:::

::: intuition Monovariants and the extremal principle
[[#ex-signs]] can also be solved in one step without any process: among the finitely many tables obtainable by flipping rows and columns, take the one with the **largest** total. If one of its rows had a negative sum, flipping it would give a larger total — impossible. The monovariant and the extremal principle are two views of the same idea: the process climbs, and the extremal argument jumps straight to the top. See [[olympiad-combinatorics-2/extremal-principle]].
:::

## Where does it stop? Invariants and monovariants together

A monovariant shows that a process stops. To say what the final position is, combine it with an **invariant**: the final position must satisfy the stopping condition *and* keep the invariant's starting value.

::: example Levelling numbers {#ex-levelling}
The numbers $1, 2, 3, \dots, 10$ are written on a board. A move chooses two numbers $x$ and $y$ with $x \ge y + 2$ and replaces them by $x - 1$ and $y + 1$. Prove that the process must stop, and describe the final board.
::: solution
**Idea:** the sum is an invariant; the sum of squares is a strict monovariant.

**Invariant.** The sum $x + y$ is unchanged by a move, so the total stays $55$.

**Monovariant.** The sum of the squares of the numbers changes by
$$
(x - 1)^2 + (y + 1)^2 - x^2 - y^2 = -2x + 2y + 2 = -2(x - y - 1) \le -2,
$$
since $x - y \ge 2$. So the sum of squares, a non-negative integer, decreases by at least $2$ at every move, and the process stops by [[#thm-mono]].

**Final position.** The process stops when no two numbers differ by $2$ or more, so all ten numbers are equal to $k$ or $k + 1$ for some $k$. With $a$ numbers equal to $k$ and $10 - a$ equal to $k + 1$, the sum is $10k + 10 - a = 55$. Since $1 \le a \le 10$, this forces $k = 5$ and $a = 5$: the final board always shows five $5$s and five $6$s.
:::
:::

::: quiz
The levelling moves of [[#ex-levelling]] are applied to the numbers $1, 2, 3, 4, 5, 6$. What does the final board show?
- [ ] six $3$s
- [x] three $3$s and three $4$s
- [ ] two $3$s and four $4$s
- [ ] it depends on the moves
::: solution
The sum $21$ is invariant, and at the end all numbers are $k$ or $k + 1$. With $a$ numbers equal to $k$: $6k + (6 - a) = 21$ with $1 \le a \le 6$, so $k = 3$ and $a = 3$.
:::
:::

::: example Euclid's algorithm stops {#ex-euclid}
To find the highest common factor of two positive integers $a > b$, Euclid's algorithm divides $a$ by $b$ with remainder $r$, replaces $(a, b)$ by $(b, r)$, and repeats until the remainder is $0$. Why does it stop, and why is the answer right?
::: solution
**Idea:** the second number is a strict monovariant; the highest common factor is an invariant.

The remainder on division by $b$ satisfies $0 \le r < b$, so the second number of the pair strictly decreases at each step and stays a non-negative integer. By [[#thm-mono]] the algorithm stops, after at most $b$ steps (in fact far fewer).

Since $a = qb + r$, every common factor of $a$ and $b$ divides $r$, and every common factor of $b$ and $r$ divides $a$. So the pairs $(a, b)$ and $(b, r)$ have the same common factors, and the highest common factor is invariant. At the end the pair is $(d, 0)$, whose highest common factor is $d$; by the invariant, $d$ is the highest common factor of the original pair.
:::
:::

::: remark Choosing a monovariant
Good candidates: the **number of "bad" pairs** (enemies in the same house, inversions), the **sum** or the **sum of squares** of the numbers (squares reward spreading out, so they detect levelling moves), a **total length or area**, the number of non-zero entries, or a number read in **binary**, where a change in an early digit outweighs everything after it. If a quantity sometimes goes up and sometimes down, try a weighted version: give larger weights to the positions that the moves improve.
:::

::: application Random processes that stop
Not every process that stops has a monovariant. A gambler who starts with £2, bets £1 on each toss of a fair coin and stops on reaching £0 or £4, has a fortune that goes up and down. Yet the game stops with probability $1$: from any position, two lucky or unlucky tosses in a row end it, which has probability at least $\frac14$ each time, so the chance of continuing for ever is $0$. Chains like this are called **Markov chains**; the figure below shows this one.
:::

::: widget markov
matrix: 1,0,0,0,0; 0.5,0,0.5,0,0; 0,0.5,0,0.5,0; 0,0,0.5,0,0.5; 0,0,0,0,1
states: £0; £1; £2; £3; £4
start: 2
steps: 20
caption: The gambler's fortune, starting at £2: each toss moves it up or down by £1 with probability $\frac12$, until it reaches £0 or £4 and stays there. Run the walk several times. Every run ends, and the distribution after many steps puts probability $\frac12$ on each end — but there is no quantity that moves in one direction only.
:::

::: history
Euclid's *Elements*, written around $300$ BC, describes the algorithm for the highest common factor and argues that it must end because the numbers keep getting smaller — one of the oldest termination arguments in mathematics. The most famous process for which nobody has found a monovariant was proposed by Lothar Collatz in 1937: start with a positive integer, halve it if it is even, and replace it by $3n + 1$ if it is odd. Every starting number ever tested eventually reaches $1$, but whether this always happens is still unknown. Monovariants, under the name of "variants" or "ranking functions", are now the standard way in computer science to prove that a loop in a program terminates.
:::

## Where this leads

Monovariants are the dynamic form of the [[olympiad-combinatorics-2/extremal-principle]] and the natural partner of the invariants of [[olympiad-combinatorics-1/invariants]]; many games of [[olympiad-combinatorics-1/games]] are proved to end with them. The splitting theorem [[#thm-cut]] is a first result about cuts in [[olympiad-combinatorics-2/graph-theory]], and Euclid's algorithm is the basis of [[olympiad-number-theory-2/modular-arithmetic]]. In [[olympiad-combinatorics-2/combinatorics-problem-solving]] monovariants join the other strategies of this course.

::: summary
- A **monovariant** only moves in one direction ([[#def-monovariant]]). A non-negative integer that strictly decreases at each move proves that a process stops; so does a strictly monotone quantity when there are finitely many positions ([[#thm-mono]]).
- "Never increases" is not enough: the quantity must change at every move.
- Good monovariants: numbers of bad pairs, inversions, sums of squares, total lengths, crossing edges, numbers read in binary.
- Any graph can be split into two groups with every vertex having at least half its neighbours in the other group ([[#thm-cut]]).
- **Invariant + monovariant**: the monovariant proves the process stops; the invariant and the stopping condition decide where.
:::

## Exercises

::: exercise Reversed shelf {level=1 check="10"}
Five books stand in the order $5, 4, 3, 2, 1$. How many swaps of neighbouring books in the wrong order are needed to sort them?
::: solution
**Idea:** each swap removes exactly one inversion ([[#ex-sorting]]). Every one of the $\binom52 = 10$ pairs is inverted, so exactly $10$ swaps are needed.
:::
:::

::: exercise Counting inversions {level=1 check="4"}
How many moves does the sorting process of [[#ex-sorting]] take for the order $2, 4, 1, 5, 3$?
::: solution
**Idea:** count the inversions. The pairs in the wrong order are $(2, 1)$, $(4, 1)$, $(4, 3)$ and $(5, 3)$. So $4$ moves.
:::
:::

::: exercise How many sixes? {level=2 check="5"}
In [[#ex-levelling]], how many of the ten numbers on the final board equal $6$? Explain why the answer does not depend on the moves.
::: solution
**Idea:** the invariant sum and the stopping condition fix the final board. When the process stops all numbers are $k$ or $k + 1$, and their sum is still $55$. As shown in [[#ex-levelling]] this forces five $5$s and five $6$s, whatever moves were made. The answer is $5$.
:::
:::

::: exercise A larger shelf {level=2 check="28"}
What is the largest possible number of moves in the sorting process of [[#ex-sorting]] for $8$ books?
::: solution
**Idea:** moves equal inversions at the start, and there are at most $\binom82 = 28$ inversions, reached by the order $8, 7, \dots, 1$. So $28$.
:::
:::

::: exercise Five enemies {level=2}
In a parliament every member has at most $5$ enemies. Prove that the members can be split into two houses so that each member has at most $2$ enemies in their own house.
::: solution
**Idea:** the same monovariant as the opening problem.

Start with any split, and let $E$ be the number of enemy pairs in the same house. While some member has $3$ or more enemies in their own house, move them: they lose at least $3$ enemy pairs and, with at most $5$ enemies in total, gain at most $2$. So $E$ falls by at least $1$ each time. $E$ is a non-negative integer, so the moves stop ([[#thm-mono]]), and then every member has at most $2$ enemies in their own house.
:::
:::

::: exercise Highest factors and lowest multiples {level=3}
Several positive integers are written on a board. A move chooses two numbers $a$ and $b$, neither of which divides the other, and replaces them by $\operatorname{hcf}(a, b)$ and $\operatorname{lcm}(a, b)$. Prove that the process must stop.
::: hint
What happens to the product of all the numbers? Compare $\operatorname{hcf}(a, b) + \operatorname{lcm}(a, b)$ with $a + b$.
:::
::: solution
**Idea:** the product is invariant, and the sum is a strictly increasing but bounded monovariant.

Write $g = \operatorname{hcf}(a, b)$, $a = ga'$ and $b = gb'$, where $a'$ and $b'$ have no common factor. Then $\operatorname{lcm}(a, b) = ga'b'$. Since neither of $a, b$ divides the other, $a' \ge 2$ and $b' \ge 2$.

**Invariant.** $g \cdot ga'b' = ga' \cdot gb' = ab$, so the product $P$ of all the numbers never changes.

**Monovariant.** $(g + ga'b') - (ga' + gb') = g(a' - 1)(b' - 1) > 0$, so the sum of all the numbers increases by at least $1$ with every move.

Every number on the board is a positive integer, so each is at most the product $P$ of all of them (the others are at least $1$). So the sum is always at most $nP$, where $n$ is how many numbers there are. A sum of whole numbers that increases by at least $1$ each move and never exceeds $nP$ can increase only finitely often, so the process stops.
:::
:::

::: exercise Coins in a row {level=3}
A row of $n$ coins shows heads and tails. A move chooses a coin showing heads that is **not** the last coin of the row, turns it over, and turns over the coin immediately to its right (whatever it shows). Prove that every sequence of moves is finite.
::: hint
Read the row as a binary number, with heads $= 1$, tails $= 0$ and the leftmost coin as the most significant digit.
:::
::: solution
**Idea:** a number in binary, where the earlier digit outweighs the later one.

Read the row as a binary number $N$ with heads $= 1$ and tails $= 0$, the first coin being the digit worth $2^{n-1}$. A move at the coin in position $i$ (worth $2^{n-i}$) changes it from $1$ to $0$, lowering $N$ by $2^{n-i}$, and changes the next coin, worth $2^{n-i-1}$, which raises $N$ by at most $2^{n-i-1}$. So $N$ decreases by at least $2^{n-i} - 2^{n-i-1} = 2^{n-i-1} \ge 1$. As $N$ is a non-negative integer, by [[#thm-mono]] there can be at most $2^n - 1$ moves.
:::
:::

::: exercise Differences round a square {level=3}
Four integers $a, b, c, d$ are written at the corners of a square. A move replaces them by $\lvert a - b\rvert$, $\lvert b - c\rvert$, $\lvert c - d\rvert$, $\lvert d - a\rvert$. Prove that after finitely many moves all four numbers are $0$.
::: hint
Show that the largest number never increases, and that after $4$ moves all four numbers are even. Then compare the process started from $(a, b, c, d)$ with the process started from half of it.
:::
::: solution
**Idea:** a monovariant (the maximum) together with a parity argument that lets us halve.

After the first move all numbers are non-negative. Each new number is a difference of two numbers between $0$ and the current maximum $M$, so it is between $0$ and $M$: the maximum never increases.

**Parity.** On remainders modulo $2$, $\lvert x - y\rvert$ behaves like $x + y$. Write the remainders as $(a, b, c, d)$. One move gives $(a + b,\ b + c,\ c + d,\ d + a)$; two moves give $(a + c,\ b + d,\ c + a,\ d + b)$ after cancelling the doubled terms ($2b$ is even, and so on); three give $(a + b + c + d)$ in every place; four give $2(a + b + c + d)$, which is even, in every place. So after $4$ moves all four numbers are even.

**Halving.** If all the numbers are even, the process started from them is exactly twice the process started from their halves, because $\lvert 2x - 2y\rvert = 2\lvert x - y\rvert$. Applying the parity fact to the halved process, after $4$ more moves the numbers are divisible by $4$, and after $4k$ moves by $2^k$.

**Conclusion.** After the first move every number lies between $0$ and a fixed bound $M$, and the maximum never increases. Choose $k$ with $2^k > M$. After $4k$ moves every number is divisible by $2^k$ and lies between $0$ and $M < 2^k$, so every number is $0$.
:::
:::
