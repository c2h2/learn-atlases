A finite set of points is drawn in the plane. Is it possible that **every** point of the set is the midpoint of two other points of the set?

Trying examples gets nowhere, because the answer is no — and the proof takes one line once you think of looking at the right point. Take the point $P$ of the set that lies **furthest to the right** (if several share the largest $x$-coordinate, take the highest of them). If $P$ were the midpoint of $A$ and $B$, then $A$ and $B$ would lie on opposite sides of $P$, so one of them would be further right than $P$, or level with it and higher. That contradicts the choice of $P$.

This is the **extremal principle**: *to prove that something exists, or that something is impossible, look at the largest or the smallest object of some kind.* An extreme object has special properties simply by being extreme, and very often those properties are exactly what the problem needs. This chapter shows the principle in three settings — numbers, graphs and points — and its sharpest form, infinite descent.

## Largest and smallest always exist — when the set is right

The principle depends on the extreme object existing, and that needs care.

::: theorem Existence of extremes {#thm-extremes}
1. Every non-empty **finite** set of real numbers has a largest and a smallest element.
2. Every non-empty set of **positive integers** (finite or infinite) has a smallest element.
:::

::: proof
1. Induction on the number of elements. A set with one element has that element as both largest and smallest. If every set of $k$ numbers has a largest element $M$, then a set of $k + 1$ numbers, made of $k$ numbers and one more number $x$, has largest element $M$ or $x$, whichever is larger; the smallest element is found the same way.

2. Let $S$ be a non-empty set of positive integers and take any $s \in S$. The elements of $S$ that are at most $s$ form a non-empty finite set (it contains $s$ and has at most $s$ elements), which by part 1 has a smallest element $m$. Every element of $S$ is either greater than $s \ge m$ or one of those numbers, so $m$ is the smallest element of $S$.
:::

::: warning Extremes that do not exist
An infinite set may have no largest or smallest element: the positive integers have no largest, the integers have no smallest, and the numbers $1, \frac12, \frac13, \dots$ have no smallest (they get closer and closer to $0$ but never reach it). Before saying "take the largest…", check that your set is finite, or is a set of positive integers and you want the smallest.
:::

::: example An infinite board of averages {#ex-board}
Every square of an infinite chessboard holds a positive integer, and each number is the average of the four numbers in the squares that share a side with it. Prove that all the numbers are equal.
::: solution
**Idea:** the smallest number exists, because the numbers are positive integers — and a smallest number that is an average of its neighbours forces them to equal it.

By [[#thm-extremes]] the set of numbers on the board has a smallest element $m$; let it sit in square $S$. The four neighbours of $S$ are each at least $m$, and their average is $m$. If any of them were larger than $m$, the average would be larger than $m$. So all four neighbours equal $m$. Applying the same argument to each of them, their neighbours equal $m$ too, and step by step — any square can be reached from $S$ by moves between neighbouring squares — every number on the board is $m$.

Notice what made this work: on an infinite board we could not take the largest number (there might be none), but positive integers always have a smallest. Without positivity the statement is false: write the integer $x$ in the square with coordinates $(x, y)$. Each number is the average of its neighbours, $\frac{(x - 1) + (x + 1) + x + x}{4} = x$, but the numbers are not all equal — and, being unbounded below, they have no smallest element.
:::
:::

::: quiz
On a circle are written $10$ real numbers, each equal to the average of its two neighbours. Which statement is true?
- [ ] The numbers must form an arithmetic sequence
- [x] All the numbers are equal
- [ ] At most two different numbers can occur
- [ ] There is not enough information
::: solution
Take the largest number $M$ (the set is finite). Its two neighbours average $M$ and neither exceeds $M$, so both equal $M$. Moving round the circle, every number equals $M$.
:::
:::

## Choosing the extreme object

In graph problems the extremal principle usually says: **take a longest path, or a vertex of largest (or smallest) degree**. We used a longest path to find the leaves of a tree in [[olympiad-combinatorics-2/graph-theory]]. Here is a classic about competitions.

::: definition Tournament {#def-tournament}
A **tournament** is a competition in which every two players play each other exactly once and there are no draws. As a graph, it has a directed edge $A \to B$ whenever $A$ beat $B$. A player $K$ is a **king** if for every other player $Q$, either $K$ beat $Q$, or $K$ beat someone who beat $Q$.
:::

::: theorem Every tournament has a king {#thm-king}
In every tournament, a player with the largest number of wins is a king.
:::

::: proof
Let $K$ have the largest number of wins, and let $W$ be the set of players $K$ beat, so $K$ has $\lvert W\rvert$ wins. Suppose some player $Q$ is neither beaten by $K$ nor by anyone in $W$. Then $Q$ beat $K$, and $Q$ beat every player in $W$. So $Q$ has at least $\lvert W\rvert + 1$ wins — more than $K$, which contradicts the choice of $K$. Hence $K$ is a king.
:::

::: widget graph
nodes: A; B; C; D; E
edges: A>B; A>C; A>D; E>A; B>C; D>B; B>E; C>D; C>E; E>D
algorithm: none
caption: A tournament of five players; an arrow points from the winner to the loser. A has the most wins ($3$). A lost to E, but A beat C, who beat E — so A is a king, as [[#thm-king]] promises. Count the wins of every player and look for other kings.
:::

The next problem shows the extremal principle choosing among *configurations* rather than objects: of all possible matchings, take the shortest.

::: example Red and blue points {#ex-matching}
In the plane there are $n$ red and $n$ blue points, no three on a line. Prove that the points can be joined in red–blue pairs by $n$ segments, no two of which cross.
::: solution
**Idea:** among all the ways of pairing the points, take one whose total length is as small as possible; it cannot have a crossing.

There are finitely many ways to pair each red point with a different blue point ($n!$ of them), so by [[#thm-extremes]] one of them has the smallest total length of segments. Suppose in this pairing two segments $R_1B_1$ and $R_2B_2$ cross at a point $X$. Replace them with $R_1B_2$ and $R_2B_1$. By the triangle inequality,
$$
R_1B_2 + R_2B_1 < (R_1X + XB_2) + (R_2X + XB_1) = R_1B_1 + R_2B_2,
$$
where the inequalities are strict because no three of the points lie on a line (so $X$ is not on the segment $R_1B_2$, nor on $R_2B_1$). The new pairing is shorter, which is impossible. So the shortest pairing has no crossings.
:::
:::

::: widget graph
nodes: R1@0,0; R2@4,0; B1@4,3; B2@0,3
edges: R1-B1; R2-B2
algorithm: none
caption: Two red points R1, R2 and two blue points B1, B2, paired by crossing segments of total length $5 + 5 = 10$. Swap partners: R1–B2 and R2–B1 have total length $3 + 3 = 6$ and do not cross. Drag the points into other positions — whenever two segments cross, swapping partners makes the total shorter.
:::

::: intuition Why "shortest" removes crossings
Many problems ask for an arrangement without some bad feature. If fixing one bad feature might create others, a direct repair process could go round in circles. The extremal principle avoids this: give each arrangement a number (here, the total length) that every repair strictly lowers. The best arrangement cannot be improved, so it has no bad features. This is the same idea as the monovariants of [[olympiad-combinatorics-2/monovariants]], seen from the end of the process instead of the beginning.
:::

## Points and lines

Geometry problems about finite sets of points are a natural home for the extremal principle: take the closest pair, the smallest triangle, the point furthest from a line.

::: theorem The Sylvester–Gallai theorem {#thm-sylvester}
Given finitely many points in the plane, not all on one line, there is a line that passes through **exactly two** of them.
:::

::: proof
**Idea:** among all pairs (point, line through two or more of the points), take the one with the smallest positive distance.

Call a line *connecting* if it passes through at least two of the points. Consider all pairs $(P, \ell)$ where $\ell$ is a connecting line and $P$ is one of the points not on $\ell$. There is at least one such pair, because the points are not all on one line, and there are finitely many, so we may choose one for which the distance from $P$ to $\ell$ is as small as possible. Let $F$ be the foot of the perpendicular from $P$ to $\ell$. We show $\ell$ contains exactly two of the points.

Suppose $\ell$ contains at least three of the points. Then two of them lie on the same side of $F$ on $\ell$ (one of them may be $F$ itself); call them $B$ and $A$, with $B$ between $F$ and $A$ or equal to $F$. Look at the connecting line $PA$ and the point $B$, which is not on it. In the right-angled triangle $PFA$, the distance from $F$ to the hypotenuse $PA$ is the altitude from the right angle, which is shorter than the side $PF$. As we move along the segment from $F$ to $A$, the distance to the line $PA$ decreases steadily to $0$, so the distance from $B$ to $PA$ is at most the distance from $F$ to $PA$. Hence the distance from $B$ to $PA$ is less than $PF$, the distance from $P$ to $\ell$ — contradicting the minimal choice. So $\ell$ passes through exactly two points.
:::

::: example The smallest triangle {#ex-triangle}
Finitely many points are given in the plane, not all on a line. Prove that three of them form a triangle that contains none of the other points, inside or on its sides.
::: solution
**Idea:** take a triangle of smallest positive area.

There are finitely many triangles with vertices among the points, and at least one has positive area because the points are not all on a line. Choose one, $ABC$, of smallest positive area. If another point $Q$ were inside it, the triangles $QAB$, $QBC$, $QCA$ would have positive areas adding up to the area of $ABC$, so each would be smaller — a contradiction. If $Q$ were on a side, say $AB$, but not at $A$ or $B$, then triangle $QAC$ would have positive area smaller than that of $ABC$, again a contradiction. So $ABC$ contains no other point.
:::
:::

## Infinite descent

The second part of [[#thm-extremes]] can be stated as a principle that is particularly useful in number theory.

::: theorem Infinite descent {#thm-descent}
There is no infinite sequence of positive integers $n_1 > n_2 > n_3 > \dots$. Consequently, if from every solution of a problem in positive integers we can build another solution in which some positive integer quantity is smaller, then the problem has no solution in positive integers.
:::

::: proof
The terms of such a sequence would form a non-empty set of positive integers with no smallest element (every term $n_k$ is beaten by $n_{k+1}$), contradicting [[#thm-extremes]]. For the consequence: take a solution in which the quantity is as small as possible; the construction gives a solution with a smaller value, a contradiction.
:::

::: quiz
Which of these sets is guaranteed to have a smallest element?
- [ ] The positive rational numbers
- [ ] The numbers $1, \frac12, \frac13, \frac14, \dots$
- [x] The positive integers $n$ for which $2^n > n^5$
- [ ] The negative integers
::: solution
The third set is a non-empty set of positive integers (for example $n = 23$ is in it, since $2^{23} = 8\,388\,608 > 23^5 = 6\,436\,343$), so it has a smallest element by [[#thm-extremes]]. The positive rationals and the numbers $\frac1n$ get arbitrarily close to $0$ without reaching a smallest value, and the negative integers go down for ever.
:::
:::

::: example A cube equation {#ex-cubes}
Prove that $x^3 + 2y^3 = 4z^3$ has no solution in positive integers.
::: solution
**Idea:** show that any solution consists of even numbers, halve them, and descend.

Suppose $(x, y, z)$ is a solution in positive integers. Then $x^3 = 4z^3 - 2y^3$ is even, so $x$ is even: $x = 2x_1$. Substituting, $8x_1^3 + 2y^3 = 4z^3$, so $4x_1^3 + y^3 = 2z^3$. Now $y^3$ is even, so $y = 2y_1$, and $4x_1^3 + 8y_1^3 = 2z^3$, that is $2x_1^3 + 4y_1^3 = z^3$. So $z$ is even, $z = 2z_1$, and $2x_1^3 + 4y_1^3 = 8z_1^3$, that is
$$
x_1^3 + 2y_1^3 = 4z_1^3.
$$
So $(x_1, y_1, z_1) = (x/2, y/2, z/2)$ is another solution in positive integers, with $x_1 < x$. Repeating this forever gives an infinite decreasing sequence $x > x_1 > x_2 > \dots$ of positive integers, which is impossible by [[#thm-descent]]. So there is no solution.
:::
:::

::: remark √2 by descent
The classical proof that $\sqrt2$ is irrational ([[sequences-and-proof/proof-by-contradiction]]) is also a descent. If $\sqrt2 = p/q$ with positive integers $p, q$, then $p^2 = 2q^2$, so $p$ is even, $p = 2p_1$, and then $q^2 = 2p_1^2$: the same equation with the smaller pair $(q, p_1)$. Choosing $q$ as small as possible from the start ("a fraction in lowest terms") is the extremal way of saying the same thing.
:::

::: application Extremes in algorithms
Many computer algorithms are extremal arguments in action. Kruskal's algorithm for the cheapest network joining a set of towns adds, at each step, the cheapest cable that does not create a cycle; its proof of correctness compares any other network with this one and uses "take the cheapest edge where they differ". Proofs that a search or optimisation procedure finishes often use descent: some positive integer — the number of unsorted items, the size of the remaining search space — goes down at every step.
:::

::: history
Pierre de Fermat, in the seventeenth century, called his method of proof **infinite descent** and was proud of it: he used it to show that no right-angled triangle with whole-number sides has an area that is a perfect square, which also shows that $x^4 + y^4 = z^4$ has no solutions in positive integers. The statement of [[#thm-sylvester]] was posed as a problem by James Joseph Sylvester in 1893; the first proof was published by Tibor Gallai in 1944. The short extremal proof given here is due to Leroy Kelly.
:::

## Where this leads

The extremal principle is one of the first ideas to try on any olympiad problem that asks you to prove something exists. Its twin, the monovariant, proves that processes stop: see [[olympiad-combinatorics-2/monovariants]]. Infinite descent is a standard tool for equations in whole numbers; see [[olympiad-number-theory-2/diophantine-equations]]. And extremal problems of the form "how large can it be?" — answered by a bound and a construction — are the subject of part of [[olympiad-combinatorics-2/combinatorics-problem-solving]].

::: summary
- **Extremal principle**: look at the largest or smallest object (number, path, degree, distance, area, total length); it has special properties because it is extreme.
- A finite set of reals has a largest and a smallest element; a non-empty set of positive integers has a smallest ([[#thm-extremes]]). Infinite sets of reals may have neither.
- In graphs, take a **longest path** or a vertex of **largest degree**; a player with the most wins in a tournament is a **king** ([[#thm-king]]).
- To show a best arrangement has no bad feature, show that removing a bad feature would improve it (shortest matching has no crossings).
- **Infinite descent** ([[#thm-descent]]): a solution that always yields a smaller solution cannot exist.
:::

## Exercises

::: exercise Counting wins {level=1 check="28"}
Eight players take part in a tournament (everyone plays everyone once, no draws). What is the total number of wins of all the players together?
::: solution
**Idea:** every game produces exactly one win. There are $\binom{8}{2} = 28$ games, so $28$ wins in total.
:::
:::

::: exercise Averages on a circle {level=1}
Twelve numbers are written round a circle, and each is the average of its two neighbours. Prove that all twelve are equal.
::: solution
**Idea:** take the largest number. There are finitely many numbers, so there is a largest, $M$. Its two neighbours are at most $M$ and their average is $M$, so both equal $M$. Repeating the argument with these neighbours, and so on round the circle, every number equals $M$.
:::
:::

::: exercise The best possible top score {level=2 check="3"}
Seven players play a tournament. What is the smallest possible number of wins of the player with the most wins?
::: solution
**Idea:** an averaging bound and a matching construction.

There are $\binom72 = 21$ games and so $21$ wins, an average of $3$ per player. The largest number of wins is at least the average, so it is at least $3$. It can be exactly $3$: seat the players at a round table, numbered $0$ to $6$, and let each player beat the three players sitting next after them clockwise ($i$ beats $i + 1$, $i + 2$, $i + 3$, counted modulo $7$). For every pair, exactly one of them is at most three places clockwise of the other, so every game has exactly one result, and everyone wins $3$ games. The answer is $3$.
:::
:::

::: exercise A long path {level=2}
Every vertex of a graph has degree at least $d \ge 1$. Prove that the graph contains a path with at least $d$ edges.
::: hint
Take a longest path. Where are the neighbours of its first vertex?
:::
::: solution
**Idea:** a longest path, as in the proof about leaves of trees.

Let $v_0v_1\dots v_k$ be a longest path. Every neighbour of $v_0$ lies on the path: a neighbour $w$ off the path would give the longer path $w\,v_0v_1\dots v_k$. So the at least $d$ neighbours of $v_0$ are among $v_1, \dots, v_k$, and therefore $k \ge d$. The path has $k \ge d$ edges.
:::
:::

::: exercise An empty triangle {level=2}
In [[#ex-triangle]], explain why it was important to take the triangle of smallest **positive** area, and why a triangle of smallest area exists.
::: solution
**Idea:** extremes of finite sets, and avoiding degenerate triangles.

There are finitely many sets of three points, so finitely many triangles, and a finite set of positive numbers has a smallest element by [[#thm-extremes]]. Three points on a line form a "triangle" of area $0$; if we allowed area $0$, the smallest area could be $0$ and the argument would say nothing. Because the points are not all on a line, at least one triangle has positive area, so the set of positive areas is non-empty and its smallest element exists.
:::
:::

::: exercise Flights to the nearest town {level=3}
There are finitely many towns, and all the distances between pairs of towns are different. From each town, a plane flies to the nearest other town. Prove that no town receives more than $5$ planes.
::: hint
If planes from $A$ and $B$ both land at $O$, which side of triangle $OAB$ is the longest? What does that say about the angle $AOB$?
:::
::: solution
**Idea:** look at the angle between two incoming flights.

Suppose planes from $A$ and $B$ both fly to $O$. Since $O$ is the nearest town to $A$, $OA < AB$; since $O$ is the nearest town to $B$, $OB < AB$. So $AB$ is the longest side of triangle $OAB$, and the largest angle of a triangle is opposite its longest side, so $\angle AOB$ is larger than the other two angles. The three angles add to $180°$, so $\angle AOB > 60°$.

If $6$ or more planes arrived at $O$, the directions from $O$ to their home towns would divide the full turn of $360°$ into at least $6$ angles between neighbouring directions, each greater than $60°$, adding up to more than $360°$ — impossible. So at most $5$ planes land at any town.
:::
:::

::: exercise A path through every player {level=3}
Prove that in every tournament the players can be listed as $P_1, P_2, \dots, P_n$ so that $P_1$ beat $P_2$, $P_2$ beat $P_3$, …, $P_{n-1}$ beat $P_n$.
::: hint
Take a longest such chain. If some player $Q$ is missing from it, where can $Q$ be inserted?
:::
::: solution
**Idea:** a longest chain must contain everyone.

Take a longest chain $P_1 \to P_2 \to \dots \to P_k$ (each beat the next). Suppose a player $Q$ is not in it. If $Q$ beat $P_1$, then $Q \to P_1 \to \dots \to P_k$ is longer. Otherwise $P_1$ beat $Q$. Let $i$ be the largest index with $P_i$ beating $Q$ (there is one, since $P_1$ beat $Q$). If $i = k$, the chain $P_1 \to \dots \to P_k \to Q$ is longer. If $i < k$, then $Q$ beat $P_{i+1}$ (by the choice of $i$), and $P_1 \to \dots \to P_i \to Q \to P_{i+1} \to \dots \to P_k$ is longer. In every case we contradict the choice of a longest chain, so the chain contains every player.
:::
:::

::: exercise Sums of squares {level=3}
Prove that $x^2 + y^2 = 3z^2$ has no solution in positive integers.
::: hint
What are the remainders of squares on division by $3$?
:::
::: solution
**Idea:** show that $x$, $y$, $z$ are all divisible by $3$, then descend.

A square leaves remainder $0$ or $1$ on division by $3$ ($(3k)^2 = 9k^2$, $(3k \pm 1)^2 = 9k^2 \pm 6k + 1$). If $x^2 + y^2 = 3z^2$, the left side is divisible by $3$; the possible remainders of $x^2 + y^2$ are $0 + 0$, $0 + 1$, $1 + 1$, so both $x^2$ and $y^2$ leave remainder $0$, and $x = 3a$, $y = 3b$. Then $9a^2 + 9b^2 = 3z^2$, so $z^2 = 3(a^2 + b^2)$ is divisible by $3$, hence $z = 3c$ and $9c^2 = 3(a^2 + b^2)$, that is $a^2 + b^2 = 3c^2$. So $(a, b, c) = (x/3, y/3, z/3)$ is a smaller solution in positive integers. By [[#thm-descent]], no solution exists.
:::
:::
