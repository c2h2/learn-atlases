Five friends live along one straight road, at the 1 km, 2 km, 3 km, 7 km and 10 km marks. They want to meet at a café somewhere on the road, and they want the total distance walked by all five to be as small as possible. Where should the café be? Your first guess might be the average position, $4.6$ km. It is not the best place. The answer — the 3 km mark, where the middle friend lives — comes from thinking about **distances**, and the tool for distances on a line is the absolute value.

If the café is at position $x$, the friend at the 7 km mark walks $|x - 7|$ kilometres, whichever side of them the café is on. The total distance is

$$
|x - 1| + |x - 2| + |x - 3| + |x - 7| + |x - 10|.
$$

In this chapter we learn what such expressions mean, how to solve equations and inequalities that contain them, and how to find their smallest value — first by splitting into cases, and then, faster, by reading them as distances on the number line.

## Absolute value and distance

::: definition Absolute value {#def-abs}
The **absolute value** (or **modulus**) of a real number $x$ is

$$
\lvert x \rvert = \begin{cases} x & \text{if } x \ge 0, \\ -x & \text{if } x < 0. \end{cases}
$$ {#eq-abs}

So $\lvert 5 \rvert = 5$, $\lvert -5 \rvert = 5$ and $\lvert 0 \rvert = 0$. On the number line, $\lvert x \rvert$ is the **distance** from $x$ to $0$.
:::

The second case looks odd at first: how can $-x$ be the absolute value? Because when $x$ is negative, $-x$ is positive: for $x = -5$, $-x = 5$. The absolute value strips off the sign and keeps the size.

The most useful reading of the definition is about two numbers.

::: definition Distance on the number line {#def-distance}
For real numbers $a$ and $b$, the **distance** between them on the number line is $\lvert a - b \rvert$. It is the larger number minus the smaller one, and $\lvert a - b \rvert = \lvert b - a \rvert$.
:::

For example the distance between $-2$ and $3$ is $\lvert -2 - 3 \rvert = \lvert -5 \rvert = 5$: five steps along the line. And $\lvert x - 4 \rvert$ means "the distance from $x$ to $4$", while $\lvert x + 4 \rvert = \lvert x - (-4) \rvert$ means "the distance from $x$ to $-4$" — watch the sign.

::: widget numberline
range: -6, 10
points: -2; 4
drag: 1
caption: The marked points are $-2$ and $4$. Drag the moving point to $x$ and read off its distances to them: $\lvert x - 4 \rvert$ and $\lvert x + 2 \rvert$. Where is the sum of the two distances smallest? Where are the two distances equal?
:::

Three facts follow straight from the definition and are used constantly:

- $\lvert x \rvert \ge 0$, with $\lvert x \rvert = 0$ only for $x = 0$;
- $\lvert ab \rvert = \lvert a \rvert \cdot \lvert b \rvert$ (check the four combinations of signs);
- $\sqrt{x^2} = \lvert x \rvert$, **not** $x$: for $x = -3$, $\sqrt{9} = 3 = \lvert -3 \rvert$.

## Equations: distances and cases

::: theorem Basic equations and inequalities {#thm-basic}
Let $a \ge 0$. Then

$$
\lvert x \rvert = a \iff x = a \text{ or } x = -a; \qquad \lvert x \rvert < a \iff -a < x < a; \qquad \lvert x \rvert > a \iff x < -a \text{ or } x > a.
$$
:::

::: proof
For $x \ge 0$ we have $\lvert x \rvert = x$, so $\lvert x \rvert = a$ means $x = a$, $\lvert x \rvert < a$ means $0 \le x < a$, and $\lvert x \rvert > a$ means $x > a$. For $x < 0$ we have $\lvert x \rvert = -x$, so $\lvert x \rvert = a$ means $x = -a$, $\lvert x \rvert < a$ means $-a < x < 0$, and $\lvert x \rvert > a$ means $x < -a$. Putting the two cases together gives the three statements. In pictures: the points at distance exactly $a$ from $0$ are $\pm a$, the points closer than $a$ form the interval between them, and the points further away lie outside it.
:::

The same holds with any expression in place of $x$: if $\lvert A \rvert = 7$, then $A = 7$ or $A = -7$, whatever $A$ is. This is the whole idea of the method — the absolute value hides a sign, and we try both signs. It is a little like solving $A^2 = 49$, which also gives $A = \pm 7$; indeed $\lvert A \rvert = \sqrt{A^2}$. With distances it is often quicker still: $\lvert x - 3 \rvert < 2$ says "$x$ is less than $2$ away from $3$", so $1 < x < 5$, with no algebra at all.

::: example A linear expression inside {#ex-linear-inside}
Solve $\lvert 2x - 3 \rvert = 7$ and $\lvert 2x + 1 \rvert \ge 5$.
::: solution
**Idea:** apply [[#thm-basic]] to the whole expression inside the absolute value.

$\lvert 2x - 3 \rvert = 7$ means $2x - 3 = 7$ or $2x - 3 = -7$, so $x = 5$ or $x = -2$.

$\lvert 2x + 1 \rvert \ge 5$ means $2x + 1 \ge 5$ or $2x + 1 \le -5$, so $x \ge 2$ or $x \le -3$.
:::
:::

When the right-hand side also contains $x$, [[#thm-basic]] does not apply directly, because we do not know that it is non-negative. Then we use the definition and **split into cases**.

::: example Splitting into cases {#ex-cases}
Solve $\lvert x + 2 \rvert = 2x - 1$.
::: solution
**Idea:** the expression inside changes sign at $x = -2$, so consider $x \ge -2$ and $x < -2$ separately — and at the end keep only the solutions that lie in their own case.

- **Case $x \ge -2$.** Then $\lvert x + 2 \rvert = x + 2$, so $x + 2 = 2x - 1$, giving $x = 3$. Since $3 \ge -2$, this is a solution.
- **Case $x < -2$.** Then $\lvert x + 2 \rvert = -(x + 2)$, so $-x - 2 = 2x - 1$, giving $x = -\frac13$. But $-\frac13$ is not less than $-2$, so this case gives **no** solution.

The only solution is $x = 3$. Check: $\lvert 5 \rvert = 5 = 2 \cdot 3 - 1$. And $x = -\frac13$ really fails: $\lvert \frac53 \rvert = \frac53$, while $2 \cdot (-\frac13) - 1 = -\frac53$.
:::
:::

::: warning Check each answer against its case
The most common mistake with absolute values is to solve both cases and keep every answer. In [[#ex-cases]] the second case produced $x = -\frac13$, which does not satisfy the condition $x < -2$ of its own case, and is not a solution. Always compare each answer with the condition of its case, or substitute it into the original equation. A quick warning sign: an absolute value is never negative, so the equation $\lvert \dots \rvert = 2x - 1$ can only hold where $2x - 1 \ge 0$, that is, $x \ge \frac12$.
:::

::: quiz
How many solutions does $\lvert x - 3 \rvert = -2$ have?
- [x] none
- [ ] one
- [ ] two
- [ ] infinitely many
::: solution
An absolute value is never negative, so it cannot equal $-2$. There are no solutions — no calculation needed.
:::
:::

## Sums of distances

Now the café problem. Start with two friends, at $1$ and $5$. The total distance walked is $f(x) = \lvert x - 1 \rvert + \lvert x - 5 \rvert$.

- If $x$ is **between** $1$ and $5$, the two distances together cover exactly the gap from $1$ to $5$: $f(x) = 4$.
- If $x$ is **outside**, say $x > 5$, the walker from $1$ must cover the whole gap plus extra, and so must the other: $f(x) = 4 + 2(x - 5) > 4$.

So the smallest value is $4$, reached at every point of the interval $1 \le x \le 5$. This is the key fact, and it is worth stating as a rule.

::: theorem Sum of two distances {#thm-two-distances}
For $a \le b$ and every real $x$,

$$
\lvert x - a \rvert + \lvert x - b \rvert \ge b - a,
$$

with equality exactly when $a \le x \le b$.
:::

::: proof
Three cases. If $a \le x \le b$: the sum is $(x - a) + (b - x) = b - a$. If $x > b$: the sum is $(x - a) + (x - b) = (b - a) + 2(x - b) > b - a$. If $x < a$: the sum is $(a - x) + (b - x) = (b - a) + 2(a - x) > b - a$.
:::

::: widget plot
f: abs(x - 1) + abs(x - 5); c
sliders: c=8:0:12:0.5
x: -4, 10
y: 0, 14
labels: |x - 1| + |x - 5|; y = c
caption: The graph of $\lvert x - 1 \rvert + \lvert x - 5 \rvert$ is flat at height $4$ between $1$ and $5$, and rises with gradient $2$ on each side. Move the line $y = c$: the equation $\lvert x - 1 \rvert + \lvert x - 5 \rvert = c$ has two solutions when $c > 4$, infinitely many when $c = 4$, and none when $c < 4$.
:::

::: example An equation with two distances {#ex-two-distances}
Solve $\lvert x - 1 \rvert + \lvert x - 5 \rvert = 8$.
::: solution
**Idea:** read it as distances. Between $1$ and $5$ the sum is only $4$, so $x$ is outside, and each step beyond the interval adds $2$ to the sum.

We need $4$ more than the minimum, so $x$ is $2$ beyond an end: $x = 5 + 2 = 7$ or $x = 1 - 2 = -1$.

Check: $\lvert 7 - 1 \rvert + \lvert 7 - 5 \rvert = 6 + 2 = 8$ and $\lvert -2 \rvert + \lvert -6 \rvert = 8$. (By cases: for $x > 5$ the equation is $2x - 6 = 8$, $x = 7$; for $x < 1$ it is $6 - 2x = 8$, $x = -1$; for $1 \le x \le 5$ it is $4 = 8$, impossible.)
:::
:::

::: example The best meeting point {#ex-median}
Find the smallest value of $g(x) = \lvert x - 1 \rvert + \lvert x - 2 \rvert + \lvert x - 3 \rvert + \dots + \lvert x - 9 \rvert$, and where it is reached.
::: solution
**Idea:** pair the outer points: $1$ with $9$, $2$ with $8$, $3$ with $7$, $4$ with $6$; the point $5$ is left over. Apply [[#thm-two-distances]] to each pair.

$$
\lvert x - 1 \rvert + \lvert x - 9 \rvert \ge 8, \quad \lvert x - 2 \rvert + \lvert x - 8 \rvert \ge 6, \quad \lvert x - 3 \rvert + \lvert x - 7 \rvert \ge 4, \quad \lvert x - 4 \rvert + \lvert x - 6 \rvert \ge 2,
$$

and $\lvert x - 5 \rvert \ge 0$. Adding, $g(x) \ge 8 + 6 + 4 + 2 + 0 = 20$. Equality needs $x$ inside every interval $[1, 9], [2, 8], [3, 7], [4, 6]$ **and** $x = 5$ — which happens at $x = 5$. So the minimum is $g(5) = 20$, at the middle point.
:::
:::

::: quiz
For which $x$ is $\lvert x + 2 \rvert + \lvert x - 1 \rvert < 5$?
- [ ] $-2 < x < 1$
- [x] $-3 < x < 2$
- [ ] $x < -3$ or $x > 2$
- [ ] no $x$
::: solution
These are the distances from $x$ to $-2$ and to $1$. Between $-2$ and $1$ the sum is $3$, which is less than $5$. Outside, each unit beyond an end adds $2$ to the sum, so we can go up to (but not including) $1$ unit beyond each end: $-3 < x < 2$. Check the ends: at $x = 2$ the sum is $4 + 1 = 5$, not less than $5$.
:::
:::

The same pairing solves the café problem: pair $1$ with $10$ and $2$ with $7$; the middle friend at $3$ is left over. The total is smallest when the café is at $3$, the **median** of the positions — not at their average. With an even number of points, any position between the two middle ones is equally good.

::: application Medians and averages
This is why statisticians say that the median minimises the total absolute distance to the data, while the mean minimises the total of the *squared* distances. A warehouse serving shops along one road is best placed at the median shop if delivery costs grow with the distance driven. The median also ignores extreme values: moving the friend at 10 km to 100 km does not move the best café at all.
:::

## The triangle inequality

::: theorem Triangle inequality {#thm-triangle}
For all real numbers $a$ and $b$,

$$
\lvert a + b \rvert \le \lvert a \rvert + \lvert b \rvert,
$$ {#eq-triangle}

with equality exactly when $a$ and $b$ have the same sign (or one of them is $0$).
:::

::: proof
Both sides are non-negative, so it is enough to compare their squares. Using $\lvert t \rvert^2 = t^2$,

$$
\left(\lvert a \rvert + \lvert b \rvert\right)^2 - \lvert a + b \rvert^2 = a^2 + 2\lvert a \rvert\lvert b \rvert + b^2 - (a^2 + 2ab + b^2) = 2\left(\lvert ab \rvert - ab\right) \ge 0,
$$

because $ab \le \lvert ab \rvert$. Equality holds when $ab = \lvert ab \rvert$, that is, $ab \ge 0$: the same sign, or a zero.
:::

The name comes from geometry: in a triangle, one side is never longer than the other two together. On the number line, [[#eq-triangle]] says that going from $0$ to $a$ and then a further $b$ never ends further from $0$ than $\lvert a \rvert + \lvert b \rvert$. Putting $a = x - p$ and $b = q - x$ gives $\lvert q - p \rvert \le \lvert x - p \rvert + \lvert x - q \rvert$, which is [[#thm-two-distances]] again.

::: example Nested absolute values {#ex-nested}
Solve $\big\lvert\, \lvert x \rvert - 2 \,\big\rvert = 1$.
::: solution
**Idea:** peel the absolute values from the outside, using [[#thm-basic]] each time.

The outer one gives $\lvert x \rvert - 2 = 1$ or $\lvert x \rvert - 2 = -1$, so $\lvert x \rvert = 3$ or $\lvert x \rvert = 1$. Each of these gives two values: $x = \pm 3$ or $x = \pm 1$. There are four solutions: $-3, -1, 1, 3$.

As a check, think of distances: $\lvert x \rvert$ is the distance from $0$, and we need that distance to differ from $2$ by exactly $1$. So the distance is $1$ or $3$, and each distance belongs to two points, one on each side of $0$. Nested absolute values tend to double the number of solutions at each layer — but only when each inner equation has a non-negative right side. For instance $\big\lvert\, \lvert x \rvert - 2 \,\big\rvert = 3$ gives $\lvert x \rvert = 5$ or $\lvert x \rvert = -1$, and the second is impossible, so there are only two solutions, $\pm 5$.
:::
:::

::: history
The idea of the size of a number without its sign is old, but the notation $\lvert x \rvert$ is quite recent: it was introduced by the German mathematician Karl Weierstrass in 1841. The word "modulus" for the same idea is also used, especially for complex numbers, where $\lvert z \rvert$ is the distance from $z$ to $0$ in the plane. The triangle inequality, in its geometric form, is Proposition 20 of Book I of Euclid's *Elements*: in any triangle, two sides taken together are greater than the third.
:::

## Where this leads

The graph of $y = \lvert f(x) \rvert$ and harder modulus equations are in [[functions-and-graphs/modulus]]. Distances and the triangle inequality are the starting point of [[olympiad-algebra-1/first-inequalities]], and the triangle inequality for sides of triangles is studied in [[olympiad-geometry-1/triangle-facts]]. The median as the best meeting point returns in statistics ([[charts-and-averages]]).

::: summary
- $\lvert x \rvert$ is $x$ when $x \ge 0$ and $-x$ when $x < 0$; it is the distance from $x$ to $0$, and $\lvert a - b \rvert$ is the distance between $a$ and $b$ ([[#def-abs]], [[#def-distance]]).
- For $a \ge 0$: $\lvert x \rvert = a \iff x = \pm a$; $\lvert x \rvert < a \iff -a < x < a$; $\lvert x \rvert > a \iff x < -a$ or $x > a$ ([[#thm-basic]]).
- When $x$ appears outside the absolute value too, split into cases at the points where the inside is $0$ — and check each answer against its case.
- $\lvert x - a \rvert + \lvert x - b \rvert \ge \lvert b - a \rvert$, with equality between $a$ and $b$ ([[#thm-two-distances]]). A sum of distances is smallest at the median.
- Triangle inequality: $\lvert a + b \rvert \le \lvert a \rvert + \lvert b \rvert$ ([[#thm-triangle]]).
- $\sqrt{x^2} = \lvert x \rvert$, and an absolute value is never negative.
:::

## Exercises

::: exercise Two solutions {level=1 check="4"}
Solve $\lvert 3x - 6 \rvert = 9$ and give the sum of the solutions.
::: solution
$3x - 6 = 9$ or $3x - 6 = -9$, so $x = 5$ or $x = -1$. The sum is $4$.
:::
:::

::: exercise Counting integers {level=1 check="7"}
How many integers $x$ satisfy $\lvert x - 4 \rvert \le 3$?
::: solution
The distance from $x$ to $4$ is at most $3$, so $1 \le x \le 7$: the integers $1, 2, \dots, 7$. There are $7$.
:::
:::

::: exercise Two distances again {level=2 check="6"}
Solve $\lvert x + 1 \rvert + \lvert x - 3 \rvert = 10$ and give the larger solution.
::: solution
**Idea:** distances to $-1$ and to $3$. Between them the sum is $4$; outside, each step adds $2$.

We need $6$ more than $4$, so $x$ is $3$ beyond an end: $x = 3 + 3 = 6$ or $x = -1 - 3 = -4$. Check: $7 + 3 = 10$ and $3 + 7 = 10$. The larger solution is $6$.
:::
:::

::: exercise A case split {level=2 check="22/3"}
Solve $\lvert 2x - 5 \rvert = x + 1$ and give the sum of the solutions.
::: hint
The inside changes sign at $x = \frac52$.
:::
::: solution
**Idea:** two cases, then check each answer against its case.

- $x \ge \frac52$: $2x - 5 = x + 1$, so $x = 6$, which is $\ge \frac52$. Valid.
- $x < \frac52$: $5 - 2x = x + 1$, so $x = \frac43$, which is $< \frac52$. Valid.

Check: $\lvert 7 \rvert = 7$ and $\lvert \frac83 - 5 \rvert = \frac73 = \frac43 + 1$. The sum is $6 + \frac43 = \frac{22}{3}$.
:::
:::

::: exercise Peeling {level=2 check="4"}
How many solutions does $\big\lvert\, \lvert x - 1 \rvert - 3 \,\big\rvert = 2$ have?
::: solution
**Idea:** peel from the outside, as in [[#ex-nested]].

$\lvert x - 1 \rvert - 3 = \pm 2$, so $\lvert x - 1 \rvert = 5$ or $\lvert x - 1 \rvert = 1$. Then $x = 6, -4$ or $x = 2, 0$. There are $4$ solutions.
:::
:::

::: exercise Ten points {level=3 check="25"}
Find the smallest value of $\lvert x - 1 \rvert + \lvert x - 2 \rvert + \dots + \lvert x - 10 \rvert$.
::: hint
Pair $1$ with $10$, $2$ with $9$, and so on. Now there is no middle point left over.
:::
::: solution
**Idea:** pair the outer points as in [[#ex-median]].

By [[#thm-two-distances]], $\lvert x - 1 \rvert + \lvert x - 10 \rvert \ge 9$, $\lvert x - 2 \rvert + \lvert x - 9 \rvert \ge 7$, then $\ge 5$, $\ge 3$, and $\lvert x - 5 \rvert + \lvert x - 6 \rvert \ge 1$. The total is at least $9 + 7 + 5 + 3 + 1 = 25$, and all five pairs reach their minimum together for every $x$ with $5 \le x \le 6$. So the smallest value is $25$ (for example at $x = 5$: $4 + 3 + 2 + 1 + 0 + 1 + 2 + 3 + 4 + 5 = 25$).
:::
:::

::: exercise The reverse triangle inequality {level=3}
Prove that $\lvert a \rvert - \lvert b \rvert \le \lvert a - b \rvert$ for all real numbers $a$ and $b$.
::: hint
Write $a = (a - b) + b$ and use [[#thm-triangle]].
:::
::: solution
**Idea:** apply the triangle inequality to a clever splitting of $a$.

$\lvert a \rvert = \lvert (a - b) + b \rvert \le \lvert a - b \rvert + \lvert b \rvert$ by [[#thm-triangle]]. Subtracting $\lvert b \rvert$ from both sides gives $\lvert a \rvert - \lvert b \rvert \le \lvert a - b \rvert$. In words: the distances of $a$ and $b$ from $0$ differ by at most the distance between $a$ and $b$.
:::
:::

::: exercise A diamond of points {level=3 check="25"}
How many pairs of integers $(x, y)$ satisfy $\lvert x \rvert + \lvert y \rvert \le 3$?
::: hint
Count by the value of $x$: for each $x$, how many $y$ are allowed?
:::
::: solution
**Idea:** fix $x$; then $\lvert y \rvert \le 3 - \lvert x \rvert$, which allows $2(3 - \lvert x \rvert) + 1$ integers $y$.

- $x = 0$: $\lvert y \rvert \le 3$, $7$ values.
- $x = \pm 1$: $\lvert y \rvert \le 2$, $5$ values each.
- $x = \pm 2$: $\lvert y \rvert \le 1$, $3$ values each.
- $x = \pm 3$: $y = 0$, $1$ value each.

Total: $7 + 2(5 + 3 + 1) = 25$. In the coordinate plane these points fill a "diamond" (a square standing on a corner) with corners at $(\pm 3, 0)$ and $(0, \pm 3)$.
:::
:::
