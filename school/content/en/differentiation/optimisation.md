A farmer has $100$ metres of fencing and wants to make a rectangular pen for her goats against a long stone wall, so that the wall forms one side and the fence the other three. A long thin pen wastes space; so does a short wide one. Somewhere in between is the shape that encloses the most grass. Which one?

Questions like this — the largest area, the smallest cost, the shortest route, the greatest profit — are called **optimisation** problems. They appear in engineering, economics, biology and everyday life, and the derivative answers them all in the same way. The quantity to be optimised becomes a function of one variable; its largest or smallest value occurs where the derivative is zero, or at the edge of the allowed range. This lesson builds on [[differentiation/stationary-points]] and turns it into a method you can apply to problems you have never seen before.

## The method

Most of the work in an optimisation problem happens before any differentiation: you have to turn words into a function. The steps are always the same.

::: algorithm Solving an optimisation problem {#alg-optimise}
1. Draw a diagram and name the quantities. Decide which quantity $Q$ is to be made as large or as small as possible.
2. Write $Q$ in terms of the other quantities. If it depends on more than one variable, use the constraint (the fixed perimeter, volume, budget …) to eliminate all but one variable, say $x$.
3. Write down the allowed values of $x$ (lengths must be positive, and so on).
4. Differentiate, solve $\dfrac{dQ}{dx} = 0$ and keep the solutions that lie in the allowed range.
5. Check that the answer is a maximum or a minimum, as required: use the second derivative, or compare with the values at the ends of the allowed range.
6. Answer the question that was asked, with units: the largest value, or the dimensions that give it, or both.
:::

::: example The goat pen {#ex-fence}
Solve the farmer's problem: $100$ m of fencing forms three sides of a rectangle, the fourth side being a wall. Find the largest possible area.
::: solution
Let the two sides perpendicular to the wall be $x$ m each, and the side parallel to the wall be $y$ m. The fencing gives the constraint

$$
2x + y = 100, \qquad\text{so}\qquad y = 100 - 2x.
$$

The area to maximise is $A = xy = x(100 - 2x) = 100x - 2x^2$. Both lengths must be positive, so $0 < x < 50$.

$\dfrac{dA}{dx} = 100 - 4x$, which is zero when $x = 25$. Then $\dfrac{d^2A}{dx^2} = -4 < 0$, so this is a maximum.

With $x = 25$, $y = 50$ and $A = 25 \times 50 = 1250$. The largest pen is $25$ m by $50$ m, with the long side along the wall, and has area $1250$ m².
:::
:::

::: warning Eliminate a variable first
A common error is to differentiate $A = xy$ as if both $x$ and $y$ could vary freely, or to treat $y$ as a constant. The area depends on *one* free choice, because the fencing ties $y$ to $x$. Always use the constraint to write the quantity in terms of a single variable before you differentiate.
:::

## Boxes, cans and the second derivative

::: example The biggest box {#ex-box}
An open box is made from a square sheet of card $24$ cm by $24$ cm by cutting a square of side $x$ cm from each corner and folding up the sides. Find the value of $x$ that gives the largest volume, and that volume.
::: solution
The base of the box is a square of side $24 - 2x$ and the height is $x$, so

$$
V = x(24 - 2x)^2, \qquad 0 < x < 12.
$$

Expanding, $V = x(576 - 96x + 4x^2) = 4x^3 - 96x^2 + 576x$, so

$$
\frac{dV}{dx} = 12x^2 - 192x + 576 = 12(x^2 - 16x + 48) = 12(x - 4)(x - 12).
$$

This is zero at $x = 4$ and $x = 12$; only $x = 4$ is in the allowed range ($x = 12$ would leave no base at all). $\dfrac{d^2V}{dx^2} = 24x - 192 = -96 < 0$ at $x = 4$, so this is a maximum.

The largest volume is $V = 4 \times 16^2 = 1024$ cm³, when squares of side $4$ cm are cut out.
:::
:::

::: widget plot
f: x*(24 - 2x)^2
x: 0, 12
y: 0, 1200
tangent: 4
points: 4,1024
caption: The volume of the box in [[#ex-box]] against the size of the cut-out square. Drag the tangent: it is horizontal at the peak, $x = 4$. Near the peak the curve is flat, so cutting $3.5$ cm or $4.5$ cm squares loses only a little volume.
:::

::: example The cheapest can {#ex-can}
A closed cylindrical can is to hold $500$ cm³. Find the radius that uses the least metal (the smallest surface area), and show that the height is then equal to the diameter.
::: solution
Let the radius be $r$ cm and the height $h$ cm. The volume constraint is $\pi r^2h = 500$, so $h = \dfrac{500}{\pi r^2}$. The surface area is two circular ends plus the curved side:

$$
S = 2\pi r^2 + 2\pi rh = 2\pi r^2 + 2\pi r \cdot \frac{500}{\pi r^2} = 2\pi r^2 + \frac{1000}{r}, \qquad r > 0.
$$

$\dfrac{dS}{dr} = 4\pi r - \dfrac{1000}{r^2}$. Setting this to zero, $4\pi r^3 = 1000$, so

$$
r^3 = \frac{250}{\pi}, \qquad r = \sqrt[3]{\frac{250}{\pi}} \approx 4.30 \text{ cm}.
$$

$\dfrac{d^2S}{dr^2} = 4\pi + \dfrac{2000}{r^3} > 0$ for every $r > 0$, so this is a minimum. The minimum surface area is about $349$ cm².

For the height, $h = \dfrac{500}{\pi r^2}$. But $500 = 2\pi r^3$ at the minimum (because $\pi r^3 = 250$), so $h = \dfrac{2\pi r^3}{\pi r^2} = 2r$. The height equals the diameter, about $8.60$ cm.
:::
:::

::: widget plot
f: 2pi*x^2 + 1000/x; 2pi*x^2; 1000/x
x: 0.5, 10
y: 0, 800
labels: S; \text{ends } 2\pi r^2; \text{side } 1000/r
tangent: 4.3
caption: The surface area $S$ of the can (horizontal axis: the radius $r$) is the sum of a rising part, the two ends, and a falling part, the curved side. Drag the tangent to find where it is horizontal: near $r \approx 4.30$, where neither part can be reduced without increasing the other by more.
:::

::: remark Why real cans are taller
Most food cans are taller and thinner than the "best" can of [[#ex-can]]. The model ignores the seams, the thicker metal used for the ends, the cost of the label and the shape that fits a hand or a shelf. An optimisation answer is only as good as the function it optimises; changing the model changes the answer. Checking whether a result is sensible in context is part of the method.
:::

::: quiz
In [[#ex-can]], why is it enough to check that $\dfrac{d^2S}{dr^2} > 0$ at the stationary point?
- [ ] Because the second derivative is always positive at a minimum of any function.
- [x] Because it shows the stationary point is a local minimum, and it is the only stationary point for $r > 0$.
- [ ] Because $S$ is a quadratic in $r$.
- [ ] It is not enough: we must also try $r = 0$.
::: solution
The positive second derivative makes the stationary point a local minimum. Since $\dfrac{dS}{dr} = 0$ has only one positive solution, the function decreases before it and increases after it, so the local minimum is the smallest value for all $r > 0$ — see [[#thm-only]]. $r = 0$ is not allowed (and $S \to \infty$ as $r \to 0$).
:::
:::

## Largest and smallest values on an interval

So far each problem had a single stationary point in the allowed range, and it gave the answer. In general we must distinguish local maxima from the largest value overall.

::: definition Global maximum and minimum {#def-global}
The **global maximum** (or greatest value) of $f$ on a set of values of $x$ is the largest value $f(x)$ takes there; the **global minimum** (or least value) is the smallest. A global maximum may occur at a local maximum or at an end point of the interval.
:::

::: theorem Where the extremes are {#thm-closed}
Let $f$ be differentiable on the closed interval $a \le x \le b$. Then $f$ has a greatest and a least value on the interval, and each of them occurs either at a stationary point inside the interval or at one of the end points $a$, $b$.
:::

::: proof
That a smooth function on a closed interval reaches a greatest and a least value is a basic fact (the *extreme value theorem*), proved in university analysis; we accept it. Suppose the greatest value occurs at a point $c$ with $a < c < b$. If $f'(c) > 0$, then the chord gradients $\dfrac{f(c + h) - f(c)}{h}$ are positive for small $h > 0$, so $f(c + h) > f(c)$ for some $c + h$ inside the interval — contradicting that $f(c)$ is the greatest value. If $f'(c) < 0$, the same argument with small $h < 0$ gives $f(c + h) > f(c)$, again a contradiction. So $f'(c) = 0$: $c$ is a stationary point. The same reasoning applies to the least value.
:::

So on a closed interval: find the stationary points inside, evaluate $f$ there **and** at both ends, and pick the largest and smallest numbers.

::: example A closed interval {#ex-closed}
Find the greatest and least values of $f(x) = x^3 - 3x$ for $0 \le x \le 3$.
::: solution
$f'(x) = 3x^2 - 3 = 3(x - 1)(x + 1)$. The only stationary point in the interval is $x = 1$ (the other, $x = -1$, is outside).

Evaluate $f$ at the stationary point and at the end points:

| $x$ | $0$ | $1$ | $3$ |
|---|---|---|---|
| $f(x)$ | $0$ | $-2$ | $18$ |

The least value is $-2$, at the local minimum $x = 1$. The greatest value is $18$, at the end point $x = 3$ — not at a stationary point at all.
:::
:::

When there is only one stationary point, we do not need to check end points.

::: theorem A single stationary point {#thm-only}
Suppose $f$ is differentiable on an interval and has exactly one stationary point $c$ in it. If $c$ is a local maximum, then $f(c)$ is the greatest value of $f$ on the interval; if $c$ is a local minimum, $f(c)$ is the least value.
:::

::: proof
Suppose $c$ is a local maximum but some point $d$ in the interval has $f(d) > f(c)$; say $d > c$ (the case $d < c$ is the same). On the closed interval from $c$ to $d$, $f$ has a least value by [[#thm-closed]]. Just to the right of $c$ the values are less than $f(c)$, because $c$ is a local maximum, and $f(c) < f(d)$. So the least value on $[c, d]$ is less than both end values and is reached strictly between $c$ and $d$. By [[#thm-closed]] that point is a stationary point other than $c$ — but $c$ was the only one. This contradiction shows that no such $d$ exists. The minimum case is the same with inequalities reversed.
:::

## More models

::: example Pricing for profit {#ex-profit}
A craft stall makes mugs at a cost of £$4$ each. If it charges £$p$ per mug, it sells $200 - 10p$ mugs a week (for $4 \le p \le 20$). Find the price that maximises the weekly profit, and the maximum profit.
::: solution
Profit per mug is $p - 4$ pounds, so the weekly profit is

$$
P = (p - 4)(200 - 10p) = -10p^2 + 240p - 800.
$$

$\dfrac{dP}{dp} = -20p + 240 = 0$ when $p = 12$, and $\dfrac{d^2P}{dp^2} = -20 < 0$, so this is a maximum. (It is inside the range $4 \le p \le 20$, and at the ends the profit is $0$.)

At $p = 12$ the stall sells $200 - 120 = 80$ mugs at a profit of £$8$ each: the maximum weekly profit is £$640$, at a price of £$12$.
:::
:::

::: example The nearest point on a curve {#ex-distance}
Find the shortest distance from the point $A(4, 0)$ to the curve $y = \sqrt{x}$.
::: solution
A point on the curve is $P(x, \sqrt{x})$ with $x \ge 0$. Its distance $D$ from $A$ satisfies

$$
D^2 = (x - 4)^2 + (\sqrt{x})^2 = x^2 - 8x + 16 + x = x^2 - 7x + 16.
$$

$D$ is smallest exactly when $D^2$ is smallest, because $D \ge 0$, and $D^2$ has no square root to differentiate. $\dfrac{d(D^2)}{dx} = 2x - 7 = 0$ at $x = \tfrac72$, and the second derivative is $2 > 0$: a minimum. (At the end point $x = 0$, $D^2 = 16$, which is larger.)

Then $D^2 = \tfrac{49}{4} - \tfrac{49}{2} + 16 = \tfrac{15}{4}$, so the shortest distance is $D = \dfrac{\sqrt{15}}{2} \approx 1.94$, from the point $\left(\tfrac72, \sqrt{\tfrac72}\right)$.
:::
:::

::: intuition Flat near the top
At a maximum the derivative is zero, so the function hardly changes when the variable moves a little: a small error in $x$ makes a much smaller error in the value. In [[#ex-box]], cutting $3.5$ cm squares instead of $4$ cm gives $V = 3.5 \times 17^2 = 1011.5$ cm³, only about $1\%$ less. This is why a good design is "robust": near the optimum, small departures cost little.
:::

::: quiz
A function $f$ on $1 \le x \le 5$ has one stationary point, a local minimum at $x = 2$ with $f(2) = 3$, and $f(1) = 7$, $f(5) = 12$. What is the greatest value of $f$ on the interval?
- [ ] $3$
- [ ] $7$
- [x] $12$
- [ ] It cannot be decided.
::: solution
By [[#thm-closed]] the greatest value occurs at a stationary point or an end point. The only stationary point is a minimum, so the greatest value is the larger end value, $f(5) = 12$.
:::
:::

::: application Nature optimises
Light travelling from a point in air to a point in water follows the path that takes the least time; setting the derivative of the travel time to zero gives Snell's law of refraction. Honeybees build hexagonal cells, which enclose a given area with less wall than squares or triangles. Engineers minimise weight subject to strength, delivery companies minimise fuel, and the training of machine-learning systems is one enormous minimisation of an error function, carried out by repeatedly stepping "downhill" in the direction the derivatives point.
:::

::: history
Heron of Alexandria, in the first century AD, showed that a ray of light reflected in a mirror takes the shortest possible path between two points — an early minimum principle. In 1615 Johannes Kepler studied the volumes of wine barrels and noticed that near the best proportions the volume hardly changes. Pierre de Fermat developed a general method for maxima and minima in the 1630s and later derived the law of refraction from the principle that light takes the path of least time. With the calculus of Newton and Leibniz, "set the derivative equal to zero" became the standard tool.
:::

## Where this leads

Optimisation runs through applied mathematics. In [[mechanics/projectiles]] you will find the angle that throws a ball furthest; in statistics, the regression line of [[statistical-inference/correlation-and-regression]] is the line that minimises a sum of squares. Problems with several variables, where no constraint reduces them to one, need partial derivatives and are met at university.

::: summary
- Optimisation: express the quantity to be maximised or minimised as a function of one variable, using the constraint to eliminate the others.
- State the allowed range of the variable; solve $\dfrac{dQ}{dx} = 0$ and keep solutions in range.
- Justify the nature of the answer with the second derivative or by comparing values.
- On a closed interval the greatest and least values occur at stationary points or at end points — check both.
- With exactly one stationary point in the range, a local maximum (minimum) is the greatest (least) value.
- To minimise a distance, minimise its square. Answer the question asked, with units, and ask whether the model is sensible.
:::

## Exercises

::: exercise Largest product {level=1 check="100"}
Two positive numbers add up to $20$. Find the largest possible value of their product.
::: solution
Let the numbers be $x$ and $20 - x$. The product is $P = 20x - x^2$, with $\dfrac{dP}{dx} = 20 - 2x = 0$ at $x = 10$, and $\dfrac{d^2P}{dx^2} = -2 < 0$: a maximum. The largest product is $10 \times 10 = 100$.
:::
:::

::: exercise Rectangle of given perimeter {level=1 check="81"}
A rectangle has perimeter $36$ cm. Find the greatest possible area.
::: solution
If one side is $x$ cm, the other is $18 - x$ cm, and $A = 18x - x^2$. $\dfrac{dA}{dx} = 18 - 2x = 0$ at $x = 9$, with $\dfrac{d^2A}{dx^2} = -2 < 0$. The greatest area is $9 \times 9 = 81$ cm², for a square.
:::
:::

::: exercise End points matter {level=1 check="12"}
Find the greatest value of $f(x) = x^2 - 4x + 7$ for $0 \le x \le 5$.
::: solution
$f'(x) = 2x - 4 = 0$ at $x = 2$, a minimum with $f(2) = 3$. At the ends, $f(0) = 7$ and $f(5) = 25 - 20 + 7 = 12$. The greatest value is $12$, at $x = 5$.
:::
:::

::: exercise An open box {level=2 check="48"}
An open box (no lid) has a square base of side $x$ cm and volume $32$ cm³. Show that its outer surface area is $S = x^2 + \dfrac{128}{x}$, and find the least possible surface area.
::: solution
If the height is $h$ cm, then $x^2h = 32$, so $h = \dfrac{32}{x^2}$. The base has area $x^2$ and the four sides $4xh = \dfrac{128}{x}$, so $S = x^2 + \dfrac{128}{x}$. $\dfrac{dS}{dx} = 2x - \dfrac{128}{x^2} = 0$ gives $x^3 = 64$, $x = 4$, with $\dfrac{d^2S}{dx^2} = 2 + \dfrac{256}{x^3} > 0$: a minimum. Then $h = 2$ and $S = 16 + 32 = 48$ cm².
:::
:::

::: exercise A Norman window {level=2 check="50/(4+pi)"}
A window is a rectangle with a semicircle on top; the diameter of the semicircle is the width of the rectangle. The total perimeter of the window is $10$ m. Find the radius of the semicircle that lets in the most light (maximum area), and the maximum area.
::: hint
With radius $r$ and rectangle height $h$, the perimeter is $2r + 2h + \pi r$.
:::
::: solution
From $2r + 2h + \pi r = 10$, $h = \dfrac{10 - 2r - \pi r}{2}$. The area is the rectangle plus the semicircle:

$$
A = 2rh + \tfrac12\pi r^2 = r(10 - 2r - \pi r) + \tfrac12\pi r^2 = 10r - 2r^2 - \tfrac12\pi r^2.
$$

$\dfrac{dA}{dr} = 10 - 4r - \pi r = 0$ gives $r = \dfrac{10}{4 + \pi} \approx 1.40$ m, and $\dfrac{d^2A}{dr^2} = -(4 + \pi) < 0$: a maximum. Writing $A = 10r - \tfrac{4 + \pi}{2}r^2$ and substituting,

$$
A = \frac{100}{4 + \pi} - \frac{4 + \pi}{2}\cdot\frac{100}{(4 + \pi)^2} = \frac{100}{4 + \pi} - \frac{50}{4 + \pi} = \frac{50}{4 + \pi} \approx 7.00 \text{ m}^2.
$$
:::
:::

::: exercise Daily profit {level=2 check="800"}
A bakery's daily profit, in pounds, from selling $x$ loaves is modelled by $P = -2x^2 + 120x - 1000$. Find the number of loaves that maximises the profit, and the maximum profit.
::: solution
$\dfrac{dP}{dx} = -4x + 120 = 0$ at $x = 30$, and $\dfrac{d^2P}{dx^2} = -4 < 0$: a maximum. $P = -1800 + 3600 - 1000 = 800$. The maximum profit is £$800$, from $30$ loaves.
:::
:::

::: exercise Nearest point on a parabola {level=3 check="sqrt(11)/2"}
Find the shortest distance from the point $(0, 3)$ to the parabola $y = x^2$.
::: hint
Minimise $D^2 = x^2 + (x^2 - 3)^2$. There are three stationary points; compare them.
:::
::: solution
$D^2 = x^2 + (x^2 - 3)^2 = x^4 - 5x^2 + 9$. Its derivative $4x^3 - 10x = 2x(2x^2 - 5)$ is zero at $x = 0$ and $x = \pm\sqrt{5/2}$. At $x = 0$, $D^2 = 9$ (a local maximum of $D^2$, since the second derivative $12x^2 - 10 = -10 < 0$). At $x^2 = \tfrac52$, $D^2 = \tfrac{25}{4} - \tfrac{25}{2} + 9 = \tfrac{11}{4}$, with second derivative $30 - 10 = 20 > 0$: minima. As $\lvert x\rvert \to \infty$, $D^2 \to \infty$, so the least value of $D^2$ is $\tfrac{11}{4}$ and the shortest distance is $\dfrac{\sqrt{11}}{2} \approx 1.66$. Notice that the nearest points are not the vertex $(0, 0)$, which is $3$ away.
:::
:::

::: exercise A cylinder in a sphere {level=3 check="12*sqrt(3)*pi"}
A cylinder of height $h$ fits exactly inside a sphere of radius $3$ cm, with the rims of both ends touching the sphere. Show that its volume is $V = \pi\left(9h - \tfrac14h^3\right)$, and find the largest possible volume.
::: hint
A right-angled triangle from the centre of the sphere to the rim has legs $r$ and $\tfrac12h$ and hypotenuse $3$.
:::
::: solution
By Pythagoras, $r^2 + \left(\tfrac12h\right)^2 = 9$, so $r^2 = 9 - \tfrac14h^2$ and $V = \pi r^2h = \pi\left(9h - \tfrac14h^3\right)$ for $0 < h < 6$.

$\dfrac{dV}{dh} = \pi\left(9 - \tfrac34h^2\right) = 0$ gives $h^2 = 12$, $h = 2\sqrt3$, and $\dfrac{d^2V}{dh^2} = -\tfrac32\pi h < 0$: a maximum. Then $r^2 = 9 - 3 = 6$ and

$$
V = \pi \times 6 \times 2\sqrt3 = 12\sqrt3\,\pi \approx 65.3 \text{ cm}^3.
$$
:::
:::

::: exercise The square wins {level=3}
Prove that among all rectangles with a given perimeter $P$, the square has the greatest area.
::: hint
Let one side be $x$; the other is $\tfrac12P - x$.
:::
::: solution
With sides $x$ and $\tfrac12P - x$, where $0 < x < \tfrac12P$, the area is $A = \tfrac12Px - x^2$. Then $\dfrac{dA}{dx} = \tfrac12P - 2x = 0$ at $x = \tfrac14P$, and $\dfrac{d^2A}{dx^2} = -2 < 0$, so this is a local maximum, and by [[#thm-only]] (it is the only stationary point) it gives the greatest area. At $x = \tfrac14P$ the other side is $\tfrac12P - \tfrac14P = \tfrac14P$ too, so the rectangle is a square.
:::
:::
