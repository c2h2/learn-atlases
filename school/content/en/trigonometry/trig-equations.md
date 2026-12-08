The depth of water in a harbour rises and falls with the tide. A boat needs at least $7.5$ m of water to leave; at what times can it go? A model of the tide as a sine wave turns this into an equation such as $6 + 2\sin(30t)^\circ = 7.5$. Unlike a linear equation, it has many solutions — one or two in every cycle — because the tide comes back again and again.

A calculator's $\sin^{-1}$ key gives only one of those solutions. This lesson shows how to find **all** the solutions of a trigonometric equation in a given interval, using the symmetries of the graphs from [[trigonometry/trig-graphs]], and then how to handle multiple angles, quadratic equations in $\sin x$ or $\cos x$, and equations that need the identities of [[trigonometry/trig-identities]] first.

## Principal values

The function $\sin x$ is not one-to-one: many angles have the same sine. To make an inverse function, we restrict the angles to an interval on which each value is taken exactly once, and on which the function covers all its values.

::: definition Inverse trigonometric functions and principal values {#def-principal}
For $-1 \le k \le 1$, the **inverse sine** $\arcsin k$ (also written $\sin^{-1}k$) is the angle $\alpha$ with $\sin\alpha = k$ and $-90^\circ \le \alpha \le 90^\circ$ (in radians, $-\dfrac{\pi}{2} \le \alpha \le \dfrac{\pi}{2}$).

The **inverse cosine** $\arccos k$ is the angle $\alpha$ with $\cos\alpha = k$ and $0^\circ \le \alpha \le 180^\circ$ ($0 \le \alpha \le \pi$).

For every real $k$, the **inverse tangent** $\arctan k$ is the angle $\alpha$ with $\tan\alpha = k$ and $-90^\circ < \alpha < 90^\circ$ ($-\dfrac{\pi}{2} < \alpha < \dfrac{\pi}{2}$).

The value given by the inverse function is the **principal value**; it is what the calculator shows.
:::

The intervals are chosen so that the graph is increasing or decreasing on them and passes through every possible value once: sine and tangent around $0^\circ$, cosine from its maximum at $0^\circ$ to its minimum at $180^\circ$. For example, $\arcsin(-0.5) = -30^\circ$, $\arccos(-0.5) = 120^\circ$ and $\arctan(-1) = -45^\circ$. A negative value of sine or tangent gives a negative principal value; a negative value of cosine gives an obtuse one.

::: warning No solutions at all
$\sin x = 1.3$ and $\cos x = -2$ have no solutions, because sine and cosine never leave the interval from $-1$ to $1$; the calculator reports an error. Tangent, by contrast, takes every value, so $\tan x = k$ always has solutions. Before solving, check that the value is possible — a result like $\sin x = 1.3$ in the middle of a longer problem usually means that solution branch is to be rejected, not that you have made a mistake.
:::

## All the solutions

Once one solution is known, the symmetries of the unit circle give all the others.

::: theorem All angles with the same sine, cosine or tangent {#thm-general}
Let $\alpha$ be any angle. Then, for whole numbers $n$:

- $\sin x = \sin\alpha$ exactly when $x = \alpha + 360^\circ n$ or $x = 180^\circ - \alpha + 360^\circ n$;
- $\cos x = \cos\alpha$ exactly when $x = \alpha + 360^\circ n$ or $x = -\alpha + 360^\circ n$;
- $\tan x = \tan\alpha$ exactly when $x = \alpha + 180^\circ n$.

In radians, replace $360^\circ$ by $2\pi$ and $180^\circ$ by $\pi$.
:::

::: proof
Think of the unit circle. If $\sin x = \sin\alpha = k$, the points for $x$ and $\alpha$ lie on the horizontal line $y = k$. That line meets the circle in at most two points, which are mirror images in the $y$-axis; by [[trigonometry/trig-graphs#thm-related]] the mirror image of the point for $\alpha$ is the point for $180^\circ - \alpha$. Two angles give the same point exactly when they differ by a multiple of $360^\circ$. So $x$ is $\alpha$ or $180^\circ - \alpha$, up to a multiple of $360^\circ$; and conversely every such angle has sine $k$.

For cosine the points lie on a vertical line $x = k$; they are mirror images in the $x$-axis, the points for $\alpha$ and $-\alpha$.

For tangent, the points for $x$ and $\alpha$ lie on the same line through the origin, of gradient $\tan\alpha$. That line meets the circle at two opposite points, those for $\alpha$ and $\alpha + 180^\circ$; adding multiples of $360^\circ$ to each gives exactly the angles $\alpha + 180^\circ n$.
:::

::: definition General solution {#def-general}
The **general solution** of a trigonometric equation is a formula that lists every solution, usually with a whole number $n$ as a parameter. By [[#thm-general]], the general solution of $\sin x = \dfrac12$ is $x = 30^\circ + 360^\circ n$ or $x = 150^\circ + 360^\circ n$, for $n = 0, \pm1, \pm2, \ldots$. The solutions **in an interval** are the values of the general solution that fall inside it.
:::

::: widget unitcircle
angle: pi/6
show: sin
caption: Start at $30^\circ$ (that is, $\frac{\pi}{6}$), where $\sin\theta = \frac12$. Drag the point round the circle and find the other position with the same height: it is the mirror image in the $y$-axis, at $150^\circ$. Every further turn of $360^\circ$ brings you back to one of these two points.
:::

In practice we use the theorem as a recipe:

1. Find the principal value $\alpha$ with the calculator (or the exact values).
2. Find the second value in the cycle: $180^\circ - \alpha$ for sine, $-\alpha$ (or $360^\circ - \alpha$) for cosine. Tangent has only one value per $180^\circ$.
3. Add or subtract $360^\circ$ (for tangent, $180^\circ$) repeatedly, and keep every value inside the interval.

A quick sketch of the graph with a horizontal line at the given value shows how many solutions to expect and roughly where they are, which catches most mistakes. The CAST diagram is a second check: every solution must lie in a quadrant where the function has the sign of the value on the right-hand side.

::: widget plot
f: sin(x*pi/180)
x: -360, 720
y: -1.5, 1.5
hlines: 0.3
points: 17.46,0.3; 162.54,0.3; 377.46,0.3; 522.54,0.3; -197.46,0.3; -342.54,0.3
caption: The line $y = 0.3$ meets the sine curve twice in every period of $360^\circ$. The principal value is $17.5^\circ$; its partner in the same cycle is $180^\circ - 17.5^\circ = 162.5^\circ$, and every other solution differs from one of these by a multiple of $360^\circ$.
:::

::: example A sine equation {#ex-sine}
Solve $\sin x = 0.3$ for $0^\circ \le x \le 360^\circ$, to $1$ decimal place.
::: solution
The principal value is $\alpha = \sin^{-1}(0.3) = 17.46^\circ$. The other solution in the cycle is $180^\circ - 17.46^\circ = 162.54^\circ$. Adding $360^\circ$ to either takes it out of the interval, so the solutions are $x = 17.5^\circ$ and $x = 162.5^\circ$. Both are in the first and second quadrants, where sine is positive, as CAST requires.
:::
:::

::: example A cosine equation {#ex-cosine}
Solve $\cos x = -0.4$ for $-180^\circ \le x \le 180^\circ$.
::: solution
The principal value is $\alpha = \cos^{-1}(-0.4) = 113.58^\circ$. The second value is $-\alpha = -113.58^\circ$. Both are in the interval, and adding or subtracting $360^\circ$ leaves it. The solutions are $x = \pm 113.6^\circ$ (to 1 d.p.). Check: cosine is negative in the second and third quadrants, and $-113.6^\circ$ is the same direction as $246.4^\circ$, in the third quadrant.
:::
:::

::: example A tangent equation {#ex-tangent}
Solve $\tan x = -2$ for $0^\circ \le x \le 360^\circ$.
::: solution
The principal value is $\tan^{-1}(-2) = -63.43^\circ$, which is outside the interval. Tangent repeats every $180^\circ$, so add $180^\circ$: $116.57^\circ$, and again: $296.57^\circ$. Adding another $180^\circ$ would leave the interval. The solutions are $x = 116.6^\circ$ and $x = 296.6^\circ$ — in the second and fourth quadrants, where tangent is negative.
:::
:::

::: quiz
How many solutions does $\cos x = 0.8$ have for $0^\circ \le x \le 720^\circ$?
- [ ] $2$
- [x] $4$
- [ ] $1$
- [ ] $8$
::: solution
The interval covers two full periods of $360^\circ$, and in each period the line $y = 0.8$ meets the cosine curve twice. The solutions are $36.9^\circ$, $323.1^\circ$, $396.9^\circ$ and $683.1^\circ$.
:::
:::

## Multiple and shifted angles

For an equation such as $\sin 2x = k$ or $\cos(x - 30^\circ) = k$, the trick is to solve for the whole bracket first. Call the bracket $u$, work out the interval that $u$ runs over, find all the solutions for $u$ in that interval, and only then convert back to $x$.

::: example A double angle {#ex-double}
Solve $\sin 2x = \dfrac{\sqrt3}{2}$ for $0^\circ \le x \le 360^\circ$.
::: solution
Let $u = 2x$. As $x$ runs from $0^\circ$ to $360^\circ$, $u$ runs from $0^\circ$ to $720^\circ$, two full cycles. The principal value is $u = 60^\circ$ and its partner is $180^\circ - 60^\circ = 120^\circ$. Adding $360^\circ$ gives $420^\circ$ and $480^\circ$. So

$$
u = 60^\circ, 120^\circ, 420^\circ, 480^\circ \quad\Longrightarrow\quad x = 30^\circ, 60^\circ, 210^\circ, 240^\circ.
$$

The graph of $\sin 2x$ has period $180^\circ$, so it makes two waves in the interval, and each wave gives two solutions: four in total.
:::
:::

::: warning Change the interval first
The common mistake is to solve $\sin u = \dfrac{\sqrt3}{2}$ for $0^\circ \le u \le 360^\circ$ only, get $u = 60^\circ, 120^\circ$, halve them, and stop with two answers. Half of the solutions are lost. Always transform the interval along with the angle: if $u = 2x$ then the interval for $u$ is twice as long; if $u = \dfrac{x}{2}$ it is half as long.
:::

Counting the cycles in advance tells you how many answers to look for, which is a valuable check in an exam.

::: theorem Counting solutions {#thm-count}
Let $b$ be a positive whole number and $-1 < k < 1$. Then the equation $\sin(bx) = k$ has exactly $2b$ solutions with $0^\circ \le x < 360^\circ$, and so does $\cos(bx) = k$. The equation $\tan(bx) = k$, for any real $k$, has exactly $2b$ solutions in the same interval.
:::

::: proof
Put $u = bx$. As $x$ runs over $0^\circ \le x < 360^\circ$, $u$ runs over $0^\circ \le u < 360^\circ b$, which is exactly $b$ full periods of $\sin$, each of the form $360^\circ m \le u < 360^\circ(m + 1)$. Within one period, $\sin u = k$ with $-1 < k < 1$ has exactly two solutions, by [[#thm-general]]: the angles $\alpha$ and $180^\circ - \alpha$ are different, because $\alpha = 90^\circ$ would need $k = 1$. So there are $2b$ solutions for $u$, and each gives one $x = \dfrac{u}{b}$. The argument for cosine is the same (here $\alpha$ and $-\alpha$ differ because $k \ne \pm1$). For tangent, each period of $180^\circ$ contains one solution and the interval for $u$ contains $2b$ such periods.
:::

When $k = \pm1$ the two solutions in each cycle merge into one (the line just touches the peak or trough), so there are only $b$ solutions. For an interval that is not a whole number of cycles, or a shifted angle such as $x - 30^\circ$, count by sketching instead.

::: example A shifted angle {#ex-shift}
Solve $\cos(x - 30^\circ) = \dfrac12$ for $0^\circ \le x \le 360^\circ$.
::: solution
Let $u = x - 30^\circ$, so $-30^\circ \le u \le 330^\circ$. The principal value is $u = 60^\circ$, and the other value is $-60^\circ$, which is outside the interval; but $-60^\circ + 360^\circ = 300^\circ$ is inside. So $u = 60^\circ$ or $300^\circ$, and $x = u + 30^\circ$ gives

$$
x = 90^\circ \quad\text{or}\quad x = 330^\circ.
$$
:::
:::

::: example An equation in radians {#ex-radians}
Solve $\tan 3x = 1$ for $0 \le x \le \pi$, giving exact answers.
::: solution
Let $u = 3x$, so $0 \le u \le 3\pi$. The principal value is $u = \dfrac{\pi}{4}$, and tangent repeats every $\pi$: $u = \dfrac{\pi}{4}, \dfrac{5\pi}{4}, \dfrac{9\pi}{4}$ (the next, $\dfrac{13\pi}{4}$, is more than $3\pi$). Dividing by $3$,

$$
x = \frac{\pi}{12}, \quad \frac{5\pi}{12}, \quad \frac{3\pi}{4}.
$$
:::
:::

::: remark Exact or approximate?
When the value on the right is one of the special values $0$, $\pm\dfrac12$, $\pm\dfrac{\sqrt2}{2}$, $\pm\dfrac{\sqrt3}{2}$, $\pm1$ (or $\pm\sqrt3$, $\pm\dfrac{\sqrt3}{3}$ for tangent), the solutions are exact, and exam questions usually expect them in exact form — in radians as multiples of $\pi$. Otherwise give decimals to the accuracy asked for, but keep full calculator accuracy until the final step: in [[#ex-sine]], the partner solution $180^\circ - 17.4576\ldots^\circ$ should be computed before rounding, not from the rounded $17.5^\circ$.
:::

## Quadratic equations

Some equations are quadratics in disguise. If $s = \sin x$, the equation $2\sin^2 x - \sin x - 1 = 0$ is $2s^2 - s - 1 = 0$, which we can solve as in [[quadratics/solving-quadratics]]. Each root gives a simple equation $\sin x = s$, solved as before; roots outside $[-1, 1]$ are rejected.

::: example A quadratic in sine {#ex-quadratic}
Solve $2\sin^2 x - \sin x - 1 = 0$ for $0^\circ \le x \le 360^\circ$.
::: solution
Factorise: $(2\sin x + 1)(\sin x - 1) = 0$, so $\sin x = -\dfrac12$ or $\sin x = 1$.

- $\sin x = 1$ gives $x = 90^\circ$.
- $\sin x = -\dfrac12$: the principal value is $-30^\circ$, outside the interval. The second value is $180^\circ - (-30^\circ) = 210^\circ$, and $-30^\circ + 360^\circ = 330^\circ$.

The solutions are $x = 90^\circ, 210^\circ, 330^\circ$.
:::
:::

When an equation mixes $\sin x$ and $\cos x$, an identity can often bring it down to a single function: use $\cos^2 x = 1 - \sin^2 x$ (or the reverse) when there are squares, and $\dfrac{\sin x}{\cos x} = \tan x$ when there is one sine and one cosine to the first power.

::: example Using the Pythagorean identity {#ex-pythag}
Solve $2\cos^2 x + \sin x = 1$ for $0^\circ \le x \le 360^\circ$.
::: solution
Replace $\cos^2 x$ by $1 - \sin^2 x$:

$$
2(1 - \sin^2 x) + \sin x = 1 \quad\Longrightarrow\quad 2\sin^2 x - \sin x - 1 = 0.
$$

This is the equation of [[#ex-quadratic]], with solutions $x = 90^\circ, 210^\circ, 330^\circ$.
:::
:::

::: example Using the tangent identity {#ex-tan-identity}
Solve $\sin x = \sqrt3\cos x$ for $0^\circ \le x \le 360^\circ$.
::: solution
If $\cos x = 0$ then $\sin x = \pm1$, and the equation would say $\pm1 = 0$, which is false; so $\cos x \ne 0$ for any solution, and we may divide by it: $\tan x = \sqrt3$. The principal value is $60^\circ$, and adding $180^\circ$ gives $240^\circ$. The solutions are $x = 60^\circ$ and $x = 240^\circ$.
:::
:::

::: example A reciprocal function {#ex-sec}
Solve $2\tan^2\theta - \sec\theta = 1$ for $0^\circ \le \theta \le 360^\circ$, to $1$ decimal place where needed.
::: solution
As in [[trigonometry/trig-identities#ex-one-function]], replacing $\tan^2\theta$ by $\sec^2\theta - 1$ gives $2\sec^2\theta - \sec\theta - 3 = 0$, that is $(2\sec\theta - 3)(\sec\theta + 1) = 0$.

- $\sec\theta = -1$ means $\cos\theta = -1$, so $\theta = 180^\circ$.
- $\sec\theta = \dfrac32$ means $\cos\theta = \dfrac23$, so $\theta = 48.2^\circ$ or $\theta = 360^\circ - 48.2^\circ = 311.8^\circ$.

The solutions are $\theta = 48.2^\circ, 180^\circ, 311.8^\circ$.
:::
:::

::: warning Never divide by something that might be zero
To solve $\sin x\cos x = \sin x$, it is tempting to divide by $\sin x$ and get $\cos x = 1$. But that throws away every solution with $\sin x = 0$. Instead, bring everything to one side and factorise: $\sin x(\cos x - 1) = 0$, so $\sin x = 0$ or $\cos x = 1$. For $0^\circ \le x \le 360^\circ$ this gives $x = 0^\circ, 180^\circ, 360^\circ$ — the second factor adds nothing new here, but the first factor gave $180^\circ$, which division would have lost. Dividing is safe only when, as in [[#ex-tan-identity]], you have checked that the divisor cannot be zero.
:::

::: quiz
Which equation is equivalent to $3\sin^2 x = \cos^2 x$, for angles where $\cos x \ne 0$?
- [x] $\tan^2 x = \dfrac13$
- [ ] $\tan x = 3$
- [ ] $\sin x = \dfrac13$
- [ ] $\tan^2 x = 3$
::: solution
Divide both sides by $3\cos^2 x$: $\dfrac{\sin^2 x}{\cos^2 x} = \dfrac13$, so $\tan^2 x = \dfrac13$ and $\tan x = \pm\dfrac{1}{\sqrt3}$. (If $\cos x = 0$ then $\sin^2 x = 1$ and the equation reads $3 = 0$, so no solution is lost.)
:::
:::

::: intuition Check by substituting
A trigonometric equation is easy to check: put each answer back into the original equation with the calculator. In [[#ex-sec]], for instance, $\theta = 311.8^\circ$ gives $\tan^2\theta \approx 1.25$ and $\sec\theta \approx 1.5$, and $2 \times 1.25 - 1.5 = 1$, as required. This catches sign errors from the wrong quadrant, solutions lost by a too-short interval, and "solutions" that make a denominator zero. Checking against a sketch catches the opposite mistake, a missing solution: count the crossings on the graph and compare with the length of your list. Between them, the two checks take a minute and find almost every error.
:::

::: application When can the boat leave?
Back to the harbour. If the depth $t$ hours after midnight is $d = 6 + 2\sin(30t)^\circ$, the boat can leave when $d \ge 7.5$, that is $\sin(30t)^\circ \ge 0.75$. The equation $\sin u = 0.75$ has solutions $u = 48.6^\circ$ and $u = 131.4^\circ$ in the first cycle, so $30t$ must lie between them: $1.62 \le t \le 4.38$. The boat can leave between about 1:37 am and 4:23 am, and again $12$ hours later, since the model has period $12$ hours. Harbour masters publish tide tables built on exactly this kind of calculation (with better models).
:::

::: history
Tables of sines were used to solve problems in astronomy long before anyone wrote trigonometric equations in symbols. Solving for an unknown angle meant looking up a table backwards, which is what the $\sin^{-1}$ key does today. Two notations for the inverse functions are in use today, $\arcsin$ and $\sin^{-1}$; the second, with its risk of confusion with $\dfrac{1}{\sin}$, was popularised by John Herschel in 1813.
:::

## Where this leads

The methods here are used in every later topic: in [[trigonometry/addition-formulae]] equations such as $\sin x + \cos x = 1$ are solved by first writing the left side as a single sine wave, and in calculus, stationary points of trigonometric functions are found by solving equations such as $\cos x - \sin x = 0$, as in [[differentiation/exponentials-and-trig]].

::: summary
- $\arcsin$ and $\arctan$ give principal values between $-90^\circ$ and $90^\circ$; $\arccos$ gives values between $0^\circ$ and $180^\circ$.
- All solutions: $\sin x = \sin\alpha$ gives $\alpha$ and $180^\circ - \alpha$; $\cos x = \cos\alpha$ gives $\pm\alpha$; add multiples of $360^\circ$. For $\tan$, add multiples of $180^\circ$.
- Sketch the graph to see how many solutions to expect.
- For $\sin(bx + c) = k$, solve for $u = bx + c$ over the transformed interval, then convert back.
- Quadratics in $\sin x$ or $\cos x$: factorise, reject roots outside $[-1, 1]$, solve each factor.
- Use identities to reduce to one function; factorise instead of dividing by an expression that could be zero.
:::

## Exercises

::: exercise A tangent equation {level=1 check="225"}
Solve $\tan x = 1$ for $180^\circ \le x \le 360^\circ$.
::: solution
The principal value is $45^\circ$; tangent repeats every $180^\circ$, so the solution in the interval is $45^\circ + 180^\circ = 225^\circ$. (The next, $405^\circ$, is too large.)
:::
:::

::: exercise A minimum of sine {level=1 check="270"}
Solve $\sin x = -1$ for $0^\circ \le x \le 360^\circ$.
::: solution
From the graph, sine reaches $-1$ only at its minimum, $x = 270^\circ$.
:::
:::

::: exercise A cosine equation {level=1}
Solve $\cos x = \dfrac12$ for $0^\circ \le x \le 360^\circ$.
::: answer
$x = 60^\circ$ or $x = 300^\circ$.
:::
::: solution
The principal value is $60^\circ$. The other value in the cycle is $-60^\circ$, which is outside the interval, but $-60^\circ + 360^\circ = 300^\circ$ is inside. So $x = 60^\circ$ or $x = 300^\circ$.
:::
:::

::: exercise A double angle {level=2}
Solve $\sin 2x = \dfrac12$ for $0^\circ \le x \le 180^\circ$.
::: answer
$x = 15^\circ$ or $x = 75^\circ$.
:::
::: solution
Let $u = 2x$, so $0^\circ \le u \le 360^\circ$. Then $u = 30^\circ$ or $u = 180^\circ - 30^\circ = 150^\circ$, so $x = 15^\circ$ or $x = 75^\circ$.
:::
:::

::: exercise Counting solutions {level=2 check="6"}
How many solutions does $\sin 3x = 0.2$ have for $0^\circ \le x \le 360^\circ$?
::: solution
With $u = 3x$, $u$ runs over $0^\circ \le u \le 1080^\circ$, three full cycles. In each cycle $\sin u = 0.2$ has two solutions (since $0 < 0.2 < 1$), and none lies at an end of the interval, so there are $6$ solutions.
:::
:::

::: exercise A quadratic in cosine {level=2}
Solve $2\cos^2 x - 3\cos x + 1 = 0$ for $0^\circ \le x < 360^\circ$.
::: answer
$x = 0^\circ, 60^\circ, 300^\circ$.
:::
::: solution
Factorise: $(2\cos x - 1)(\cos x - 1) = 0$, so $\cos x = \dfrac12$ or $\cos x = 1$. The first gives $x = 60^\circ$ or $300^\circ$; the second gives $x = 0^\circ$ ($360^\circ$ is excluded by the interval). So $x = 0^\circ, 60^\circ, 300^\circ$.
:::
:::

::: exercise A half angle {level=2}
Solve $\cos\dfrac{x}{2} = -\dfrac{\sqrt3}{2}$ for $0^\circ \le x \le 720^\circ$.
::: hint
Let $u = \dfrac{x}{2}$. What interval does $u$ run over?
:::
::: answer
$x = 300^\circ$ or $x = 420^\circ$.
:::
::: solution
Let $u = \dfrac{x}{2}$, so $0^\circ \le u \le 360^\circ$: halving the angle halves the interval. The principal value is $u = \cos^{-1}\left(-\dfrac{\sqrt3}{2}\right) = 150^\circ$, and the other value in the cycle is $-150^\circ + 360^\circ = 210^\circ$. Doubling, $x = 300^\circ$ or $x = 420^\circ$. Both lie in the interval; the graph of $\cos\dfrac{x}{2}$ has period $720^\circ$, so the interval holds exactly one cycle and two solutions.
:::
:::

::: exercise An identity first {level=3}
Solve $3\sin x = 2\cos^2 x$ for $0 \le x \le 2\pi$, giving exact answers in radians.
::: hint
Replace $\cos^2 x$ so that only $\sin x$ appears.
:::
::: answer
$x = \dfrac{\pi}{6}$ or $x = \dfrac{5\pi}{6}$.
:::
::: solution
$3\sin x = 2(1 - \sin^2 x)$, so $2\sin^2 x + 3\sin x - 2 = 0$, that is $(2\sin x - 1)(\sin x + 2) = 0$. The root $\sin x = -2$ is impossible. From $\sin x = \dfrac12$: $x = \dfrac{\pi}{6}$ or $x = \pi - \dfrac{\pi}{6} = \dfrac{5\pi}{6}$.
:::
:::

::: exercise Do not divide {level=3}
Solve $\tan x = 2\sin x$ for $0^\circ \le x \le 360^\circ$.
::: hint
Write $\tan x = \dfrac{\sin x}{\cos x}$, bring everything to one side and factorise.
:::
::: answer
$x = 0^\circ, 60^\circ, 180^\circ, 300^\circ, 360^\circ$.
:::
::: solution
$\dfrac{\sin x}{\cos x} = 2\sin x$. Multiply by $\cos x$ (where $\tan x$ is defined, $\cos x \ne 0$): $\sin x = 2\sin x\cos x$, so $\sin x(1 - 2\cos x) = 0$.

- $\sin x = 0$: $x = 0^\circ, 180^\circ, 360^\circ$.
- $\cos x = \dfrac12$: $x = 60^\circ, 300^\circ$.

None of these has $\cos x = 0$, so all are valid: $x = 0^\circ, 60^\circ, 180^\circ, 300^\circ, 360^\circ$. Dividing by $\sin x$ at the start would have lost three of them.
:::
:::

::: exercise The harbour {level=3 check="1.62"}
The depth of water in a harbour $t$ hours after midnight is $d = 6 + 2\sin(30t)^\circ$ metres. Find the first time after midnight, in hours to $2$ decimal places, when the depth is $7.5$ m.
::: solution
$2\sin(30t)^\circ = 1.5$, so $\sin(30t)^\circ = 0.75$. The smallest positive solution is $30t = \sin^{-1}(0.75) = 48.59^\circ$, so $t = \dfrac{48.59}{30} = 1.62$ hours (about 1:37 am).
:::
:::
