How can a gardener mark out a perfect right angle for the corner of a flower bed, with nothing but a long piece of string? Tie knots to split the string into $12$ equal parts, and peg it out as a triangle with sides of $3$, $4$ and $5$ parts. The angle between the sides of $3$ and $4$ is a right angle — exactly. And how far is it diagonally across a football pitch, or from one corner of a room to the opposite corner of the ceiling? All these questions are answered by one of the most famous results in mathematics, **Pythagoras' theorem**.

In this lesson you will prove the theorem, use it to find missing sides in right-angled triangles, prove its converse (the reason the string trick works), meet Pythagorean triples, and use the theorem to find the distance between two points on a grid. You will need squares and square roots from [[integers-and-powers/powers-and-roots]], area from [[measurement/area]], and congruent triangles from [[geometric-reasoning/congruence]].

## The theorem {#sec-theorem}

::: definition Hypotenuse {#def-hypotenuse}
In a right-angled triangle, the side opposite the right angle is called the **hypotenuse**. It is always the longest side. The other two sides are sometimes called the **legs**.
:::

::: theorem Pythagoras' theorem {#thm-pythagoras}
In a right-angled triangle with legs $a$ and $b$ and hypotenuse $c$,

$$
a^2 + b^2 = c^2.
$$ {#eq-pythagoras}

In words: the square on the hypotenuse is equal to the sum of the squares on the other two sides.
:::

"The square on the hypotenuse" really means a square: draw a square on each side of the triangle, outwards. The theorem says that the area of the big square equals the areas of the two smaller squares together. For the $3$–$4$–$5$ triangle: $9 + 16 = 25$.

::: proof
Take four copies of the right-angled triangle and a large square of side $a + b$. Place the four triangles inside the large square, one in each corner, so that each side of the large square is made of a leg $a$ of one triangle and a leg $b$ of the next.

The space left in the middle is a quadrilateral whose four sides are the four hypotenuses, each of length $c$. Its angles are right angles: at each of its corners, the angles on the straight edge of the big square are the two acute angles $\alpha$ and $\beta$ of the triangle and the corner of the middle shape, and since $\alpha + \beta = 90°$ (the angles of the triangle add up to $180°$), the corner is $180° - 90° = 90°$. So the middle shape is a square of side $c$.

Now count the area of the large square in two ways:

$$
(a + b)^2 = c^2 + 4 \times \tfrac12 ab.
$$

Expand the left side: $a^2 + 2ab + b^2 = c^2 + 2ab$. Subtract $2ab$ from both sides: $a^2 + b^2 = c^2$.
:::

::: widget polygon
points: 0,0; 4,0; 0,3
lengths: true
angles: true
caption: A right-angled triangle with legs $4$ and $3$ and hypotenuse $5$: $16 + 9 = 25$. Drag the corners to make other right-angled triangles on the grid (keep the right angle) and check that $a^2 + b^2 = c^2$, for example with legs $6$ and $8$. Then break the right angle: when the angle opposite the longest side is bigger than $90°$, the square of the longest side is more than $a^2 + b^2$.
:::

## Finding a missing side {#sec-missing}

To find the **hypotenuse**, add the squares of the two legs and take the square root: $c = \sqrt{a^2 + b^2}$. To find a **leg**, subtract: $a = \sqrt{c^2 - b^2}$. Always identify the hypotenuse first — it is opposite the right angle.

::: example Finding the hypotenuse {#ex-hyp}
Find the hypotenuse of a right-angled triangle whose legs are (a) $5$ cm and $12$ cm, (b) $3$ cm and $5$ cm.
::: solution
(a) $c^2 = 5^2 + 12^2 = 25 + 144 = 169$, so $c = \sqrt{169} = 13$ cm.

(b) $c^2 = 3^2 + 5^2 = 9 + 25 = 34$, so $c = \sqrt{34} \approx 5.83$ cm (to $2$ decimal places). The exact answer is $\sqrt{34}$ cm.
:::
:::

::: example Finding a shorter side {#ex-leg}
A right-angled triangle has hypotenuse $10$ cm and one leg $6$ cm. Find the other leg. Then do the same for hypotenuse $9$ cm and leg $4$ cm.
::: solution
$b^2 = c^2 - a^2 = 10^2 - 6^2 = 100 - 36 = 64$, so $b = 8$ cm.

For the second triangle, $b^2 = 9^2 - 4^2 = 81 - 16 = 65$, so $b = \sqrt{65} \approx 8.06$ cm.

Check that the answer is shorter than the hypotenuse: $8 < 10$ and $8.06 < 9$. ✓
:::
:::

::: warning Add for the hypotenuse, subtract for a leg
The most common mistake is to add the squares when the hypotenuse is already known. If the hypotenuse is $10$ and a leg is $6$, adding gives $\sqrt{136} \approx 11.7$ for the other leg — longer than the hypotenuse, which is impossible. Another mistake is to write $\sqrt{a^2 + b^2} = a + b$: for $a = 3$ and $b = 4$, $\sqrt{9 + 16} = 5$, but $3 + 4 = 7$. A square root of a sum is not the sum of the square roots.
:::

::: example A ladder {#ex-ladder}
A ladder $6.5$ m long leans against a vertical wall, with its foot $2.5$ m from the wall on level ground. How high up the wall does it reach?
::: solution
The wall, the ground and the ladder form a right-angled triangle; the ladder is the hypotenuse. Let the height be $h$ m:

$$
h^2 = 6.5^2 - 2.5^2 = 42.25 - 6.25 = 36,
$$

so $h = 6$. The ladder reaches $6$ m up the wall.
:::
:::

::: example The height of an isosceles triangle {#ex-isosceles}
An isosceles triangle has two sides of $13$ cm and a base of $10$ cm. Find its height and its area.
::: solution
The line from the apex to the midpoint of the base is perpendicular to the base (see [[geometric-reasoning/congruence]]), so it splits the triangle into two right-angled triangles with hypotenuse $13$ cm and one leg $5$ cm. The height $h$ satisfies

$$
h^2 = 13^2 - 5^2 = 169 - 25 = 144, \qquad h = 12 \text{ cm}.
$$

The area is $\frac12 \times \text{base} \times \text{height} = \frac12 \times 10 \times 12 = 60$ cm².
:::
:::

::: quiz
A rectangle is $8$ cm long and $6$ cm wide. How long is its diagonal?
- [ ] $14$ cm
- [x] $10$ cm
- [ ] $\sqrt{28}$ cm
- [ ] $48$ cm
::: solution
The diagonal is the hypotenuse of a right-angled triangle with legs $8$ and $6$: $\sqrt{64 + 36} = \sqrt{100} = 10$ cm.
:::
:::

## The converse: testing for a right angle {#sec-converse}

The gardener's string trick uses the theorem backwards: if the sides fit $a^2 + b^2 = c^2$, the angle must be a right angle.

::: theorem Converse of Pythagoras' theorem {#thm-converse}
If a triangle has sides $a$, $b$, $c$ with $a^2 + b^2 = c^2$, then the angle opposite $c$ is a right angle.
:::

::: proof
Let the triangle be $ABC$ with $BC = a$, $CA = b$ and $AB = c$, where $a^2 + b^2 = c^2$. Draw a second triangle $DEF$ with a right angle at $F$ and legs $FE = a$ and $FD = b$. By Pythagoras' theorem its hypotenuse $DE$ satisfies $DE^2 = a^2 + b^2 = c^2$, so $DE = c$.

Now triangles $ABC$ and $DEF$ have sides $a$, $b$, $c$ in matching positions, so they are congruent (SSS). The angle at $C$ corresponds to the angle at $F$, which is $90°$. So the angle opposite $c$ is a right angle.
:::

::: example Right-angled or not? {#ex-test}
Are these triangles right-angled? (a) sides $8$, $15$, $17$; (b) sides $6$, $7$, $9$.
::: solution
Compare the square of the longest side with the sum of the squares of the other two.

(a) $8^2 + 15^2 = 64 + 225 = 289 = 17^2$. Yes: the angle opposite the side of $17$ is a right angle ([[#thm-converse]]).

(b) $6^2 + 7^2 = 36 + 49 = 85$, but $9^2 = 81$. These are not equal, so the triangle is not right-angled. Since $81 < 85$, the longest side is a little too short for a right angle, and the largest angle is acute.
:::
:::

::: remark Acute or obtuse
The comparison tells you more. If $c$ is the longest side and $c^2 < a^2 + b^2$, the triangle is acute-angled; if $c^2 > a^2 + b^2$, the angle opposite $c$ is obtuse. Imagine opening the angle between the sides $a$ and $b$ like a hinge: the wider it opens, the longer the third side, and it passes the length $\sqrt{a^2 + b^2}$ exactly when the angle passes $90°$. The cosine rule in [[trigonometry/sine-and-cosine-rules]] makes this precise.
:::

## Pythagorean triples {#sec-triples}

::: definition Pythagorean triple {#def-triple}
A **Pythagorean triple** is a set of three whole numbers $a$, $b$, $c$ with $a^2 + b^2 = c^2$, such as $(3, 4, 5)$, $(5, 12, 13)$, $(8, 15, 17)$ and $(7, 24, 25)$.
:::

Multiplying a triple by any whole number gives another triple: $(6, 8, 10)$, $(9, 12, 15)$ and $(30, 40, 50)$ all come from $(3, 4, 5)$, because $(ka)^2 + (kb)^2 = k^2(a^2 + b^2) = k^2c^2 = (kc)^2$. Triples that are not multiples of a smaller one, like $(3, 4, 5)$ and $(5, 12, 13)$, are called **primitive**. Knowing the common triples saves a lot of calculation.

::: application Builders' right angles
Builders and gardeners still use the $3$–$4$–$5$ rule to set out right angles: measure $3$ m along one wall and $4$ m along the other; the corner is square when the diagonal between the two marks is exactly $5$ m. For larger jobs they use a multiple such as $6$–$8$–$10$, which is more accurate because small measuring errors matter less.
:::

## Distance between two points {#sec-distance}

On a coordinate grid, the segment between two points is the hypotenuse of a right-angled triangle whose legs are horizontal and vertical.

::: theorem Distance between two points {#thm-distance}
The distance between the points $(x_1, y_1)$ and $(x_2, y_2)$ is

$$
d = \sqrt{(x_2 - x_1)^2 + (y_2 - y_1)^2}.
$$ {#eq-distance}
:::

::: proof
Let $P = (x_1, y_1)$ and $Q = (x_2, y_2)$, and let $R = (x_2, y_1)$. Then $PR$ is horizontal with length $\lvert x_2 - x_1 \rvert$, and $RQ$ is vertical with length $\lvert y_2 - y_1 \rvert$, so the angle at $R$ is a right angle. By Pythagoras' theorem, $PQ^2 = (x_2 - x_1)^2 + (y_2 - y_1)^2$ (squaring removes the need for the absolute value signs). Take the square root. (If $P$ and $Q$ are on the same horizontal or vertical line, one of the brackets is $0$ and the formula still gives the right distance.)
:::

::: example Distances on a grid {#ex-distance}
Find the distance between (a) $(-2, 1)$ and $(4, 9)$, (b) $(1, -3)$ and $(4, 2)$.
::: solution
(a) The horizontal step is $4 - (-2) = 6$ and the vertical step is $9 - 1 = 8$. So $d = \sqrt{36 + 64} = \sqrt{100} = 10$.

(b) The steps are $4 - 1 = 3$ and $2 - (-3) = 5$. So $d = \sqrt{9 + 25} = \sqrt{34} \approx 5.83$.
:::
:::

::: widget plot
f: sqrt(r^2 - x^2); -sqrt(r^2 - x^2)
sliders: r=5:1:10:0.5
x: -11, 11
y: -11, 11
equal: true
points: 3,4; 4,3; 5,0; 0,5; -3,4; -4,-3; 4,-3; 0,-5
labels: upper half of the circle; lower half of the circle
caption: By [[#eq-distance]], the points at distance $r$ from the origin satisfy $x^2 + y^2 = r^2$, so they form a circle. With $r = 5$ the circle passes through the marked grid points such as $(3, 4)$, because $3^2 + 4^2 = 5^2$. Try $r = 10$: it also passes through grid points, such as $(6, 8)$, from the triple $(6, 8, 10)$. Then try $r = 6.5$: the circle misses every grid point, because $6.5^2 = 42.25$ is not a whole number.
:::

::: quiz
What is the distance between $(1, 1)$ and $(4, 5)$?
- [ ] $7$
- [x] $5$
- [ ] $\sqrt{7}$
- [ ] $25$
::: solution
The steps are $3$ across and $4$ up, so the distance is $\sqrt{9 + 16} = \sqrt{25} = 5$.
:::
:::

::: history A theorem older than Pythagoras
The theorem is named after Pythagoras of Samos, a Greek philosopher of the $6$th century BC, but it was known long before him. A Babylonian clay tablet called Plimpton 322, from about $1800$ BC, lists number pairs from right-angled triangles with whole-number sides, such as $119$ and $169$, with $120$ as the third side. The proof in the *Elements* of Euclid (about $300$ BC) is Proposition $47$ of Book I. In China the result is called the *gougu* rule; Liu Hui, commenting on *The Nine Chapters on the Mathematical Art* in $263$, justified it by cutting and rearranging squares. Hundreds of proofs are now known — one, using a trapezium, was published in $1876$ by James Garfield, later President of the United States.
:::

## Where this leads {#sec-leads}

Pythagoras' theorem is the starting point for [[trigonometry/right-angled-triangles]], where angles join the lengths, and for the exact values and 3D problems of [[trigonometry/exact-values]]. The distance formula gives the equation of a circle in [[functions-and-graphs/circles-and-coordinate-geometry]] and the length of a vector in [[similarity-circles-vectors/vectors]]. Competition problems with triples and clever right angles are in [[olympiad-geometry-1/pythagoras-problems]].

::: summary
- In a right-angled triangle, $a^2 + b^2 = c^2$, where $c$ is the hypotenuse, opposite the right angle.
- To find the hypotenuse, add the squares and take the square root; to find a leg, subtract.
- The proof: four copies of the triangle in a square of side $a + b$ leave a square of side $c$; compare areas.
- The converse: if $a^2 + b^2 = c^2$, the angle opposite $c$ is a right angle. If $c^2 < a^2 + b^2$ the largest angle is acute; if $c^2 > a^2 + b^2$ it is obtuse.
- Pythagorean triples: $(3, 4, 5)$, $(5, 12, 13)$, $(8, 15, 17)$, $(7, 24, 25)$ and their multiples.
- The distance between $(x_1, y_1)$ and $(x_2, y_2)$ is $\sqrt{(x_2 - x_1)^2 + (y_2 - y_1)^2}$.
:::

## Exercises {#sec-exercises}

::: exercise {#exr-hyp-6-8 level=1 check="10"}
A right-angled triangle has legs $6$ cm and $8$ cm. Find the hypotenuse in cm.
::: solution
$\sqrt{6^2 + 8^2} = \sqrt{36 + 64} = \sqrt{100} = 10$ cm.
:::
:::

::: exercise {#exr-leg-13-5 level=1 check="12"}
A right-angled triangle has hypotenuse $13$ cm and one leg $5$ cm. Find the other leg in cm.
::: solution
$\sqrt{13^2 - 5^2} = \sqrt{169 - 25} = \sqrt{144} = 12$ cm.
:::
:::

::: exercise {#exr-dist level=1 check="10"}
Find the distance between the points $(1, 2)$ and $(7, 10)$.
::: solution
The steps are $6$ and $8$, so the distance is $\sqrt{36 + 64} = 10$.
:::
:::

::: exercise {#exr-ladder level=2 check="4.8"}
A ladder $5$ m long leans against a wall with its foot $1.4$ m from the wall. How high up the wall does it reach, in metres?
::: solution
$h^2 = 5^2 - 1.4^2 = 25 - 1.96 = 23.04$, so $h = \sqrt{23.04} = 4.8$ m.
:::
:::

::: exercise {#exr-isos-area level=2 check="48"}
An isosceles triangle has sides $10$ cm, $10$ cm and $12$ cm. Find its area in cm².
::: solution
The height splits the base into two halves of $6$ cm. The height is $\sqrt{10^2 - 6^2} = \sqrt{64} = 8$ cm, so the area is $\frac12 \times 12 \times 8 = 48$ cm².
:::
:::

::: exercise {#exr-square-diag level=2 check="3*sqrt(2)"}
Find the exact length of the diagonal of a square of side $3$ cm.
::: solution
The diagonal is the hypotenuse of a right-angled triangle with legs $3$ and $3$: $\sqrt{9 + 9} = \sqrt{18} = \sqrt{9 \times 2} = 3\sqrt{2} \approx 4.24$ cm.
:::
:::

::: exercise {#exr-grid-triangle level=2 check="12.5"}
The points $A = (1, 1)$, $B = (4, 5)$ and $C = (8, 2)$ form a triangle. Show that it has a right angle, and find its area.
::: solution
$AB^2 = 3^2 + 4^2 = 25$, $BC^2 = 4^2 + (-3)^2 = 25$ and $AC^2 = 7^2 + 1^2 = 50$. Since $AB^2 + BC^2 = 50 = AC^2$, the angle at $B$ is a right angle ([[#thm-converse]]). The legs are $AB = BC = 5$, so the area is $\frac12 \times 5 \times 5 = 12.5$.
:::
:::

::: exercise {#exr-cuboid level=3 check="13"}
A box is $3$ cm by $4$ cm by $12$ cm. Find the length of the longest straight rod that fits inside it, from one corner to the opposite corner.
::: hint
First find the diagonal of the $3$ by $4$ base. That diagonal and the height $12$ are the legs of a second right-angled triangle.
:::
::: solution
The diagonal of the base is $\sqrt{3^2 + 4^2} = 5$ cm. It is at right angles to the vertical edge of $12$ cm, so the space diagonal is $\sqrt{5^2 + 12^2} = \sqrt{169} = 13$ cm. (In one step: $\sqrt{3^2 + 4^2 + 12^2} = 13$.)
:::
:::

::: exercise {#exr-garfield level=3}
Prove Pythagoras' theorem using a trapezium (James Garfield's proof). Place two copies of a right-angled triangle with legs $a$, $b$ and hypotenuse $c$ so that they form, together with a third triangle, a trapezium with parallel sides $a$ and $b$ and height $a + b$.
::: hint
Put the triangles with their legs along one straight line: the first with legs $a$ (vertical) and $b$ (along the line), the second with legs $b$ and $a$ the other way round. Show the third triangle has a right angle, then compute the area of the trapezium in two ways.
:::
::: solution
Place the first triangle with its leg $b$ along a line and leg $a$ upright at the left end; place the second triangle next to it, with its leg $a$ along the line and leg $b$ upright at the right end. The base is then $b + a$, and the two upright sides $a$ and $b$ are parallel, so with the line joining their tops the figure is a trapezium with parallel sides $a$ and $b$ and height $a + b$.

The two hypotenuses meet at the point where the triangles touch on the base line. There the two acute angles of the triangles, $\alpha$ and $\beta$ with $\alpha + \beta = 90°$, lie on the straight base line together with the angle between the hypotenuses, which is therefore $180° - 90° = 90°$. So the third triangle has two sides $c$ and a right angle between them, and its area is $\frac12 c^2$.

The area of the trapezium is $\frac12(a + b)(a + b)$. It is also the sum of the three triangles: $\frac12 ab + \frac12 ab + \frac12 c^2$. So

$$
\tfrac12(a^2 + 2ab + b^2) = ab + \tfrac12 c^2.
$$

Multiply by $2$: $a^2 + 2ab + b^2 = 2ab + c^2$, so $a^2 + b^2 = c^2$.
:::
:::

::: exercise {#exr-triple-gen level=3}
Show that for any whole numbers $m > n > 0$, the numbers $a = m^2 - n^2$, $b = 2mn$ and $c = m^2 + n^2$ form a Pythagorean triple. Which triple do you get for $m = 2$, $n = 1$, and for $m = 3$, $n = 2$?
::: hint
Expand $a^2 + b^2$ and $c^2$ and compare.
:::
::: solution
$a^2 + b^2 = (m^2 - n^2)^2 + (2mn)^2 = m^4 - 2m^2n^2 + n^4 + 4m^2n^2 = m^4 + 2m^2n^2 + n^4 = (m^2 + n^2)^2 = c^2$. Since $m > n > 0$, all three are positive whole numbers.

$m = 2$, $n = 1$: $a = 3$, $b = 4$, $c = 5$. $m = 3$, $n = 2$: $a = 5$, $b = 12$, $c = 13$.
:::
:::
