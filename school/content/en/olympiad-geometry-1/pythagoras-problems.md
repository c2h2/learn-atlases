A square pond is $10$ units wide. In its centre grows a reed, whose tip stands $1$ unit above the water. Pull the tip of the reed to the middle of one edge of the pond, and it just reaches the water's surface. How deep is the pond? This problem is about two thousand years old — a version of it is in the Chinese classic *The Nine Chapters on the Mathematical Art* — and its solution is one line of Pythagoras' theorem.

You know the theorem: in a right-angled triangle, $a^2 + b^2 = c^2$. In competitions it is rarely used just to find a missing side. The right-angled triangle has to be found first — hidden in a fold, in a box, in a circle — and the equation it gives is often the key to the whole problem. This chapter shows where to look, and what whole-number right-angled triangles have to do with it.

## The theorem and its converse

::: theorem Pythagoras' theorem {#thm-pythagoras}
In a triangle with a right angle between the sides $a$ and $b$, the third side $c$ (the **hypotenuse**) satisfies

$$
a^2 + b^2 = c^2.
$$ {#eq-pythagoras}
:::

::: proof
Take four copies of the triangle and place them inside a square of side $a + b$, one in each corner, so that the legs $a$ and $b$ run along the sides of the square. The four hypotenuses form a quadrilateral inside, with all sides equal to $c$. At each of its corners the three angles on the side of the square add up to $180^\circ$; two of them are the two acute angles of the triangle, which add up to $90^\circ$, so the corner of the inner quadrilateral is $90^\circ$. The inner shape is a square of side $c$.

The big square's area is the inner square plus the four triangles:

$$
(a + b)^2 = c^2 + 4 \cdot \tfrac12 ab \quad\Longrightarrow\quad a^2 + 2ab + b^2 = c^2 + 2ab \quad\Longrightarrow\quad a^2 + b^2 = c^2.
$$
:::

::: theorem The converse {#thm-converse}
If the sides of a triangle satisfy $a^2 + b^2 = c^2$, then the angle opposite $c$ is a right angle.
:::

::: proof
Draw a second triangle with a right angle between sides $a$ and $b$. By [[#thm-pythagoras]], its hypotenuse is $\sqrt{a^2 + b^2} = c$. The two triangles have the same three sides, so they are congruent (SSS), and the angle opposite $c$ in the first triangle is also a right angle.
:::

::: remark Acute or obtuse?
Keep two sides $a$ and $b$ of a triangle fixed and open the angle between them: the free ends move apart, and the third side $c$ grows. At a right angle, $c^2 = a^2 + b^2$. So the angle opposite $c$ is **acute** when $c^2 < a^2 + b^2$ and **obtuse** when $c^2 > a^2 + b^2$. The cosine rule in [[trigonometry/sine-and-cosine-rules]] makes this exact.
:::

::: widget polygon
points: 0,0; 4,0; 0,3
lengths: true
angles: true
caption: Legs $4$ and $3$, hypotenuse $5$: $16 + 9 = 25$. Drag a corner to make other right-angled triangles on the grid, such as legs $6$ and $8$, or $5$ and $12$, and check $a^2 + b^2 = c^2$. Then open the right angle a little: the longest side squared becomes more than the sum of the other two squares.
:::

::: example The reed in the pond {#ex-reed}
Solve the problem at the start of the chapter: a square pond $10$ units wide, a reed in the centre standing $1$ unit above the water, which just reaches the surface when its tip is pulled to the middle of an edge.
::: solution
**Idea:** the reed, standing and pulled over, is the hypotenuse of a right-angled triangle whose other sides are the depth and half the width of the pond.

Let the depth be $d$; the reed is $d + 1$ long. Pulled to the edge, the reed goes from its root at the bottom of the centre to a point on the surface $5$ units away horizontally. The vertical side is $d$, the horizontal side $5$, the hypotenuse $d + 1$:

$$
d^2 + 5^2 = (d + 1)^2 \quad\Longrightarrow\quad 25 = 2d + 1 \quad\Longrightarrow\quad d = 12.
$$

The pond is $12$ units deep and the reed is $13$ long. Check: $12^2 + 5^2 = 144 + 25 = 169 = 13^2$.
:::
:::

::: quiz
A triangle has sides $6$, $7$ and $9$. What kind of angle is its largest angle?
- [x] acute
- [ ] right
- [ ] obtuse
::: solution
The largest angle is opposite the longest side $9$. Compare: $6^2 + 7^2 = 85$ and $9^2 = 81$. Since $81 < 85$, the angle is acute (see the remark after [[#thm-converse]]).
:::
:::

## Whole-number triples

::: definition Pythagorean triple {#def-triple}
A **Pythagorean triple** is a set of three positive whole numbers $a, b, c$ with $a^2 + b^2 = c^2$, such as $3, 4, 5$. It is **primitive** if the three numbers have no common factor larger than $1$.
:::

Multiplying a triple by any whole number gives another one: $6, 8, 10$ and $9, 12, 15$ come from $3, 4, 5$. So the interesting ones are the primitive triples: $3, 4, 5$; $5, 12, 13$; $8, 15, 17$; $7, 24, 25$; $20, 21, 29$; … There are infinitely many of them, and there is a recipe that makes them.

::: theorem Making triples {#thm-recipe}
For any whole numbers $m > n > 0$, the numbers

$$
a = m^2 - n^2, \qquad b = 2mn, \qquad c = m^2 + n^2
$$ {#eq-recipe}

form a Pythagorean triple.
:::

::: proof
Expand both sides:

$$
a^2 + b^2 = (m^2 - n^2)^2 + 4m^2n^2 = m^4 - 2m^2n^2 + n^4 + 4m^2n^2 = m^4 + 2m^2n^2 + n^4 = (m^2 + n^2)^2 = c^2.
$$
:::

With $m = 2, n = 1$ the recipe gives $3, 4, 5$; with $m = 3, n = 2$ it gives $5, 12, 13$; with $m = 4, n = 1$ it gives $15, 8, 17$. In fact every primitive triple comes from the recipe (with $m$ and $n$ of different parity and no common factor), but we shall not need the proof of that. What we will use is a simple fact about even and odd.

::: theorem Even and odd in a triple {#thm-parity}
In a Pythagorean triple, the two legs $a$ and $b$ are never both odd. In a primitive triple, exactly one leg is even and the hypotenuse is odd.
:::

::: proof
The square of an even number $2k$ is $4k^2$, a multiple of $4$. The square of an odd number $2k + 1$ is $4k^2 + 4k + 1$, which leaves remainder $1$ when divided by $4$. If $a$ and $b$ were both odd, $a^2 + b^2$ would leave remainder $2$ when divided by $4$ — but a square leaves remainder $0$ or $1$. So they are not both odd. In a primitive triple they are not both even either (then $c$ would be even too, and $2$ would be a common factor). So exactly one leg is even, $a^2 + b^2$ is odd, and $c$ is odd.
:::

::: example All triangles with a leg of 12 {#ex-leg}
Find all right-angled triangles with whole-number sides, one of whose legs is $12$.
::: solution
**Idea:** move the unknown squares to one side and factorise as a difference of two squares.

Let the other leg be $b$ and the hypotenuse $c$. Then $c^2 - b^2 = 144$, that is, $(c - b)(c + b) = 144$. The factors $c - b$ and $c + b$ add up to $2c$, an even number, so they are both even or both odd; their product is even, so both are even. Also $c - b < c + b$. The ways to write $144$ as (smaller even) $\times$ (larger even) are

$$
2 \times 72, \quad 4 \times 36, \quad 6 \times 24, \quad 8 \times 18.
$$

($12 \times 12$ would give $b = 0$.) Solving $c - b = p$, $c + b = q$ gives $c = \frac{p + q}{2}$, $b = \frac{q - p}{2}$:

| $c - b$ | $c + b$ | $b$ | $c$ | triangle |
|---|---|---|---|---|
| $2$ | $72$ | $35$ | $37$ | $12, 35, 37$ |
| $4$ | $36$ | $16$ | $20$ | $12, 16, 20$ |
| $6$ | $24$ | $9$ | $15$ | $12, 9, 15$ |
| $8$ | $18$ | $5$ | $13$ | $12, 5, 13$ |

There are exactly four such triangles.
:::
:::

::: widget plot
f: sqrt(25 - x^2); -sqrt(25 - x^2)
x: -6, 6
y: -6, 6
equal: true
points: 3,4; 4,3; 5,0; 0,5; -3,4; -4,3; -5,0; 0,-5; -3,-4; -4,-3; 3,-4; 4,-3
caption: The circle $x^2 + y^2 = 25$ passes through exactly twelve points with whole-number coordinates. Each point $(x, y)$ with $x, y \ne 0$ gives a right-angled triangle with legs $|x|$, $|y|$ and hypotenuse $5$ — they are all the triple $3, 4, 5$. A Pythagorean triple is the same thing as a whole-number point on a circle.
:::

## Distances

::: theorem Distance between two points {#thm-distance}
The distance between the points $(x_1, y_1)$ and $(x_2, y_2)$ is

$$
\sqrt{(x_2 - x_1)^2 + (y_2 - y_1)^2}.
$$ {#eq-distance}
:::

::: proof
If the points are not on a horizontal or vertical line, draw the horizontal line through one and the vertical line through the other. They meet at a right angle, and form a right-angled triangle whose legs are $|x_2 - x_1|$ and $|y_2 - y_1|$ and whose hypotenuse is the segment between the points. Apply [[#thm-pythagoras]]. If the points are on a horizontal or vertical line, the formula gives $|x_2 - x_1|$ or $|y_2 - y_1|$, which is correct.
:::

Distances on the **surface** of a solid need one more idea: **unfold** the surface flat. A path on the surface that crosses from one face to the next becomes a path in the plane, and the shortest path in the plane is a straight segment.

::: example The ant on the box {#ex-box}
A closed box is $4$ cm long, $2$ cm wide and $1$ cm high. An ant walks on the surface from one corner to the opposite corner (the one furthest away). How long is its shortest path?
::: solution
**Idea:** the ant crosses two faces. Unfold those two faces into one flat rectangle; the shortest path is its diagonal. There are three different ways to choose the pair of faces, so compare them.

The path crosses an edge between two faces, and unfolding those two faces gives a rectangle whose sides are one edge of the box and the sum of the other two:

- $4$ by $2 + 1 = 3$: diagonal $\sqrt{16 + 9} = 5$;
- $2$ by $4 + 1 = 5$: diagonal $\sqrt{4 + 25} = \sqrt{29} \approx 5.39$;
- $1$ by $4 + 2 = 6$: diagonal $\sqrt{1 + 36} = \sqrt{37} \approx 6.08$.

The shortest is $5$ cm: the ant walks across the long $4 \times 2$ face and then the $4 \times 1$ face, crossing their common long edge. (In general, for a box $p \ge q \ge r$ the shortest path is $\sqrt{p^2 + (q + r)^2}$.)
:::
:::

::: warning Check all the unfoldings
The first unfolding you draw is often not the shortest. In [[#ex-box]] the three unfoldings give $5$, $\sqrt{29}$ and $\sqrt{37}$. For a path between two points that are not corners, there can be even more possibilities, including paths that cross three faces. List the different ways to unfold before choosing.
:::

## Folding paper

When paper is folded, the fold line is a line of symmetry: each point and its image are equally far from every point of the crease. That gives equal lengths, and with a right angle nearby, Pythagoras' theorem gives an equation.

::: example Folding a corner onto the opposite corner {#ex-fold}
A rectangular sheet $ABCD$ has $AB = 8$ and $BC = 6$. It is folded so that the corner $C$ lands exactly on the corner $A$. How long is the crease?
::: solution
**Idea:** every point of the crease is equally far from $A$ and from $C$, so the crease is part of the perpendicular bisector of $AC$. Find where it meets the sides with Pythagoras.

Put $A = (0, 0)$, $B = (8, 0)$, $C = (8, 6)$, $D = (0, 6)$. Let the crease meet $AB$ at $P = (p, 0)$. Then $PA = PC$, and $PC$ is the hypotenuse of the right-angled triangle $PBC$ with legs $8 - p$ and $6$:

$$
p^2 = (8 - p)^2 + 6^2 \quad\Longrightarrow\quad p^2 = 64 - 16p + p^2 + 36 \quad\Longrightarrow\quad p = \tfrac{100}{16} = 6.25.
$$

By the symmetry of the rectangle about its centre $(4, 3)$, the other end of the crease is $Q = (8 - 6.25, 6) = (1.75, 6)$ on $CD$. So the crease has length

$$
PQ = \sqrt{(6.25 - 1.75)^2 + 6^2} = \sqrt{20.25 + 36} = \sqrt{56.25} = 7.5.
$$
:::
:::

::: intuition Folds are reflections
Folding is reflecting in the crease. So every rule about reflections applies: lengths are kept ($PA = PC$ above), angles are kept, and a point and its image are joined by a segment perpendicular to the crease and cut in half by it. Most folding problems become easy once you mark the equal lengths the fold creates.
:::

::: history
The Babylonian tablet known as Plimpton 322, from around 1800 BC, lists pairs of numbers from right-angled triangles with whole-number sides, such as $119$ and $169$ (with $120$ as the third side) — more than a thousand years before Pythagoras. The theorem is named after Pythagoras, who lived in the sixth century BC, but nothing written by him survives, and it is not known who first proved it. The oldest surviving proof is Proposition 47 of Book I of Euclid's *Elements*. In China, the chapter on right-angled triangles (*gougu*) of *The Nine Chapters on the Mathematical Art* contains many problems like the reed in the pond. New proofs are still found: one of the best known was published in 1876 by James Garfield, a few years before he became President of the United States.
:::

## Where this leads

Pythagoras' theorem is the source of trigonometry: in [[trigonometry/right-angled-triangles]] the ratios of the sides become sine, cosine and tangent, and the cosine rule in [[trigonometry/sine-and-cosine-rules]] is the general form of [[#thm-pythagoras]] for any triangle. Right angles in circles, and the lengths of tangents, come in [[olympiad-geometry-1/circle-problems]]. All the triples, and equations like $x^2 + y^2 = z^2$ in whole numbers, are studied in [[olympiad-number-theory-2/diophantine-equations]].

::: summary
- In a right-angled triangle $a^2 + b^2 = c^2$ ([[#thm-pythagoras]]); conversely, $a^2 + b^2 = c^2$ means a right angle ([[#thm-converse]]); if $c^2 < a^2 + b^2$ the angle opposite $c$ is acute, if $c^2 > a^2 + b^2$ it is obtuse.
- $m^2 - n^2$, $2mn$, $m^2 + n^2$ is a Pythagorean triple for $m > n > 0$ ([[#thm-recipe]]).
- The legs of a triple are never both odd; squares leave remainder $0$ or $1$ on division by $4$ ([[#thm-parity]]).
- To find triples with a given leg, factorise $c^2 - b^2 = (c - b)(c + b)$ ([[#ex-leg]]).
- Distance: $\sqrt{(\Delta x)^2 + (\Delta y)^2}$; on a solid, unfold the faces and compare all the unfoldings.
- A fold is a reflection: it creates equal lengths, and Pythagoras turns them into an equation.
:::

## Exercises

::: exercise A missing hypotenuse {level=1 check="41"}
A right-angled triangle has legs $9$ and $40$. Find its hypotenuse.
::: solution
$\sqrt{81 + 1600} = \sqrt{1681} = 41$.
:::
:::

::: exercise A distance {level=1 check="10"}
Find the distance between the points $(-2, 3)$ and $(4, 11)$.
::: solution
$\sqrt{(4 - (-2))^2 + (11 - 3)^2} = \sqrt{36 + 64} = \sqrt{100} = 10$.
:::
:::

::: exercise A missing leg {level=2 check="60"}
A right-angled triangle has hypotenuse $61$ and one leg $11$. Find the other leg.
::: solution
**Idea:** use the difference of two squares instead of squaring large numbers.

$b^2 = 61^2 - 11^2 = (61 - 11)(61 + 11) = 50 \cdot 72 = 3600$, so $b = 60$.
:::
:::

::: exercise Another reed {level=2 check="8"}
A reed sticks $2$ units out of the water. When its tip is pulled sideways by $6$ units, the tip just reaches the surface (the root stays fixed). How deep is the water?
::: solution
**Idea:** as in [[#ex-reed]], the reed is the hypotenuse.

With depth $d$, the reed is $d + 2$, and $d^2 + 6^2 = (d + 2)^2$, so $36 = 4d + 4$ and $d = 8$. Check: $8^2 + 6^2 = 100 = 10^2$.
:::
:::

::: exercise The ant on the cube {level=2 check="2*sqrt(5)"}
An ant walks on the surface of a cube with edge $2$ from one corner to the opposite corner. How long is its shortest path?
::: solution
**Idea:** unfold two faces, as in [[#ex-box]].

Any two neighbouring faces unfold into a $2 \times 4$ rectangle with the two corners at opposite ends, so the shortest path is $\sqrt{2^2 + 4^2} = \sqrt{20} = 2\sqrt5 \approx 4.47$. (By the symmetry of the cube, all choices of faces give the same length.)
:::
:::

::: exercise A corner onto a midpoint {level=2 check="5"}
A square sheet $ABCD$ has side $8$. It is folded so that corner $A$ lands on the midpoint $M$ of side $BC$. The crease meets side $AB$ at $P$. Find $AP$.
::: solution
**Idea:** $P$ is on the crease, so $PA = PM$; triangle $PBM$ has a right angle at $B$.

Let $AP = x$. Then $PB = 8 - x$, $BM = 4$ and $PM = x$, so $(8 - x)^2 + 4^2 = x^2$, which gives $64 - 16x + 16 = 0$ and $x = 5$. Check: $PB = 3$, $BM = 4$, $PM = 5$.
:::
:::

::: exercise A multiple of 3 {level=3}
Prove that in every Pythagorean triple $a, b, c$, at least one of $a$ and $b$ is divisible by $3$.
::: hint
What remainders can a square leave when divided by $3$?
:::
::: solution
**Idea:** as in [[#thm-parity]], look at remainders — this time on division by $3$.

A whole number is $3k$, $3k + 1$ or $3k + 2$. Their squares are $9k^2$, $9k^2 + 6k + 1$ and $9k^2 + 12k + 4 = 3(3k^2 + 4k + 1) + 1$. So a square leaves remainder $0$ (when the number is a multiple of $3$) or $1$ (otherwise) on division by $3$.

If neither $a$ nor $b$ were divisible by $3$, then $a^2$ and $b^2$ would both leave remainder $1$, and $a^2 + b^2$ would leave remainder $2$. But $a^2 + b^2 = c^2$ is a square, which leaves remainder $0$ or $1$. This is impossible, so $3$ divides $a$ or $b$.
:::
:::

::: exercise Triangles with a leg of 24 {level=3 check="7"}
How many right-angled triangles with whole-number sides have a leg of length $24$?
::: hint
Follow [[#ex-leg]]: write $(c - b)(c + b) = 576$ with both factors even.
:::
::: solution
**Idea:** factorise the difference of squares, as in [[#ex-leg]].

$(c - b)(c + b) = 576 = 2^6 \cdot 3^2$, with both factors even and $c - b < c + b$, so $c - b < 24$. The even divisors $p$ of $576$ below $24$ with $576 / p$ also even are $2, 4, 6, 8, 12, 16, 18$. They give

$$
(b, c) = (143, 145),\ (70, 74),\ (45, 51),\ (32, 40),\ (18, 30),\ (10, 26),\ (7, 25).
$$

There are $7$ triangles.
:::
:::

::: exercise Folding along a diagonal {level=3 check="75/4"}
A rectangular sheet $ABCD$ with $AB = 8$ and $BC = 6$ is folded along the diagonal $AC$. Find the area of the part where the two layers overlap.
::: hint
After folding, $B$ lands at $B'$, and $AB'$ crosses $CD$ at $E$. Show that triangle $AEC$ is isosceles.
:::
::: solution
**Idea:** the overlap is the triangle $AEC$; the fold makes it isosceles, and Pythagoras gives its sides.

After the fold, $B$ goes to $B'$ and the overlap is triangle $AEC$, where $E$ is the point where $AB'$ meets $CD$. The fold keeps angles, so $\angle EAC = \angle CAB$. Since $AB \parallel CD$, $\angle CAB = \angle ACE$ (alternate angles). Hence $\angle EAC = \angle ECA$, and $EA = EC$.

Let $DE = x$, so $EC = 8 - x = EA$. In the right-angled triangle $ADE$, $x^2 + 6^2 = (8 - x)^2$, which gives $36 = 64 - 16x$ and $x = 1.75$. So $EC = 6.25$, and triangle $AEC$ has base $EC$ on the line $CD$ and height $AD = 6$:

$$
[AEC] = \tfrac12 \cdot 6.25 \cdot 6 = 18.75 = \tfrac{75}{4}.
$$

(The numbers match [[#ex-fold]]: $E = (1.75, 6)$ is exactly the end $Q$ of the crease found there.)
:::
:::
