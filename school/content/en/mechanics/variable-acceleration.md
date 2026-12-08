A sprinter does not accelerate uniformly: she pushes hardest out of the blocks and her acceleration fades as she reaches top speed. A car's acceleration depends on the gear and how far the pedal is pressed. A rocket gets lighter as it burns fuel, so the same thrust gives it more and more acceleration. In all these cases the suvat equations of [[mechanics/suvat]] — which need a constant acceleration — give wrong answers.

The tool that handles changing acceleration is calculus, and it was invented partly for exactly this purpose. In [[mechanics/kinematics]] we saw that velocity is the gradient of the displacement–time graph and displacement is the area under the velocity–time graph. Gradients are derivatives and areas are integrals, so when displacement, velocity or acceleration is given as a function of time we can move between them by differentiating and integrating. This lesson does that, first along a line and then with vectors in two dimensions.

## Differentiating: from displacement to acceleration

::: definition Velocity and acceleration as derivatives {#def-derivatives}
If the displacement of a particle moving on a straight line is a function $s(t)$ of time, its velocity and acceleration at time $t$ are

$$
v = \frac{ds}{dt}, \qquad a = \frac{dv}{dt} = \frac{d^2s}{dt^2}.
$$ {#eq-derivatives}
:::

This is just [[mechanics/kinematics#def-velocity]] written in the language of [[differentiation/first-principles]]: the average velocity $\dfrac{\Delta s}{\Delta t}$ over a short interval is the gradient of a chord, and its limit as the interval shrinks is the derivative. Physicists often write a dot for a time derivative: $\dot s = v$ and $\ddot s = a$.

::: remark Units follow the calculus
A derivative with respect to time is a limit of ratios $\dfrac{\Delta s}{\Delta t}$, so its units are the units of $s$ divided by seconds: metres become $\text{m s}^{-1}$, and $\text{m s}^{-1}$ becomes $\text{m s}^{-2}$. An integral with respect to time is a limit of sums of products $v\,\Delta t$, so it multiplies the units by seconds. This gives a quick check, in the spirit of [[mechanics/units-and-modelling#thm-units]]: if $v = 3t^2$ is a velocity, the "$3$" must have units $\text{m s}^{-3}$, and integrating gives $t^3$ with units of metres, as a displacement should have.
:::

::: widget secant
f: x^3 - 6x^2 + 9x
x0: 2
h: 1
x: 0, 4.5
y: -1, 8
caption: The displacement $s = t^3 - 6t^2 + 9t$ metres of the particle in [[#ex-cubic]]. The chord gradient from $t = 2$ to $t = 2 + h$ is an average velocity; as $h \to 0$ it approaches $\dfrac{ds}{dt} = 3(2)^2 - 12(2) + 9 = -3\ \text{m s}^{-1}$. At $t = 1$ and $t = 3$ the tangent is horizontal, so the particle is momentarily at rest.
:::

::: example A particle that turns round twice {#ex-cubic}
A particle moves on a straight line so that its displacement from $O$ after $t$ seconds is $s = t^3 - 6t^2 + 9t$ metres, for $t \ge 0$. (a) Find its velocity and acceleration. (b) When is it at rest? (c) Find the total distance it travels in the first $4$ seconds.
::: solution
(a) $v = \dfrac{ds}{dt} = 3t^2 - 12t + 9$ and $a = \dfrac{dv}{dt} = 6t - 12$.

(b) $v = 3(t^2 - 4t + 3) = 3(t - 1)(t - 3) = 0$ at $t = 1$ and $t = 3$.

(c) The particle changes direction at $t = 1$ and $t = 3$, so find its positions there:

| $t$ | $0$ | $1$ | $3$ | $4$ |
|---|---|---|---|---|
| $s$ | $0$ | $4$ | $0$ | $4$ |

It moves out $4$ m, back $4$ m to $O$, then out $4$ m again: total distance $12$ m, although its final displacement is only $4$ m.

At $t = 2$ the acceleration is zero and the velocity is $12 - 24 + 9 = -3\ \text{m s}^{-1}$: that is the greatest speed while it is moving back towards $O$.
:::
:::

::: widget plot
f: x^3 - 6x^2 + 9x; 3x^2 - 12x + 9; 6x - 12
x: 0, 4.5
y: -13, 15
labels: $s$; $v = \dot s$; $a = \ddot s$
hlines: 0
points: 1,4; 3,0
caption: Displacement, velocity and acceleration of the particle in [[#ex-cubic]]. Where $s$ has a turning point, $v$ crosses zero; where $v$ has a turning point, $a$ crosses zero. Each graph is the gradient graph of the one before.
:::

::: warning Distance needs the turning points
To find a **distance** travelled, first find when $v = 0$ in the interval. If the particle turns round, work out the displacement for each stage separately and add their sizes. Simply calculating $s(4) - s(0)$ in [[#ex-cubic]] gives $4$ m, the displacement, not the distance of $12$ m.
:::

## Integrating: from acceleration to displacement

Going the other way, if we know the velocity we recover the displacement by integrating, and if we know the acceleration we recover the velocity.

::: theorem Kinematics by integration {#thm-integrate}
For motion on a straight line,

$$
v = \int a\,dt, \qquad s = \int v\,dt,
$$

where each integration introduces a constant, fixed by an **initial condition** (for example the velocity and position at $t = 0$). The displacement between times $t_1$ and $t_2$ is

$$
s(t_2) - s(t_1) = \int_{t_1}^{t_2} v\,dt,
$$ {#eq-displacement-integral}

and the distance travelled is $\displaystyle\int_{t_1}^{t_2} \lvert v\rvert\,dt$.
:::

::: proof
By [[#def-derivatives]], $s$ is a function whose derivative is $v$, so $s$ is an antiderivative of $v$. Any two antiderivatives of the same function differ by a constant, as shown in [[integration/antiderivatives]], so $s = \int v\,dt$ up to a constant, which is fixed by knowing $s$ at one instant. The same reasoning with $v$ and $a$ gives $v = \int a\,dt$.

For the definite integral, the fundamental theorem of calculus ([[integration/definite-integrals]]) says that the integral of $v$ from $t_1$ to $t_2$ equals $F(t_2) - F(t_1)$ for any antiderivative $F$ of $v$; taking $F = s$ gives [[#eq-displacement-integral]]. This is also the statement "area under the velocity–time graph = displacement" of [[mechanics/kinematics#thm-vt-area]]. Integrating $\lvert v\rvert$ instead counts the parts where $v < 0$ as positive, which gives the distance.
:::

::: example From acceleration to position {#ex-from-a}
A particle moves on a line with acceleration $a = (6t - 4)\ \text{m s}^{-2}$ at time $t$ seconds. When $t = 0$ it is at $O$ with velocity $2\ \text{m s}^{-1}$. Find its displacement from $O$ when $t = 3$.
::: solution
$v = \int (6t - 4)\,dt = 3t^2 - 4t + c$. At $t = 0$, $v = 2$, so $c = 2$: $v = 3t^2 - 4t + 2$.

$s = \int (3t^2 - 4t + 2)\,dt = t^3 - 2t^2 + 2t + k$. At $t = 0$, $s = 0$, so $k = 0$.

At $t = 3$: $s = 27 - 18 + 6 = 15$ m.

(Here $v = 3t^2 - 4t + 2$ has discriminant $16 - 24 < 0$, so $v > 0$ always: the particle never turns round, and $15$ m is also the distance travelled.)
:::
:::

::: example Greatest speed and distance {#ex-greatest}
A cyclist's velocity $t$ seconds after starting from rest is $v = 8t - 2t^2\ \text{m s}^{-1}$, for $0 \le t \le 4$. Find her greatest velocity and the distance she travels in the $4$ seconds.
::: solution
Greatest velocity: $\dfrac{dv}{dt} = 8 - 4t = 0$ at $t = 2$, and $\dfrac{d^2v}{dt^2} = -4 < 0$, so this is a maximum: $v = 16 - 8 = 8\ \text{m s}^{-1}$.

Distance: $v = 2t(4 - t) \ge 0$ for $0 \le t \le 4$, so the distance equals the displacement:

$$
\int_0^4 (8t - 2t^2)\,dt = \left[4t^2 - \tfrac23 t^3\right]_0^4 = 64 - \tfrac{128}{3} = \tfrac{64}{3} \approx 21.3 \text{ m}.
$$

The maximum velocity is found with the method of [[differentiation/stationary-points]]: velocity is just another function of time.
:::
:::

::: example Displacement and distance by integration {#ex-sign-change}
A particle has velocity $v = 3t^2 - 12\ \text{m s}^{-1}$. Find its displacement and the distance it travels between $t = 0$ and $t = 3$.
::: solution
$v = 3(t - 2)(t + 2)$, which is negative for $0 \le t < 2$ and positive for $t > 2$. Split the integral at $t = 2$:

$$
\int_0^2 (3t^2 - 12)\,dt = \left[t^3 - 12t\right]_0^2 = 8 - 24 = -16, \qquad \int_2^3 (3t^2 - 12)\,dt = (27 - 36) - (8 - 24) = 7.
$$

Displacement: $-16 + 7 = -9$ m. Distance: $16 + 7 = 23$ m.
:::
:::

::: quiz
A particle's velocity is $v = 4t^3\ \text{m s}^{-1}$, and at $t = 1$ it is $5$ m from $O$. What is its displacement from $O$ at $t = 2$?
- [ ] $16$ m
- [x] $20$ m
- [ ] $32$ m
- [ ] $15$ m
::: solution
$s = \int 4t^3\,dt = t^4 + c$, and $s(1) = 5$ gives $c = 4$. Then $s(2) = 16 + 4 = 20$ m. Forgetting the constant gives $16$.
:::
:::

::: intuition Why suvat fails here
Suppose a particle starts from rest at $O$ with acceleration $a = 6t$. Integrating twice gives $v = 3t^2$ and $s = t^3$, so after $2$ s it has gone $8$ m. If we ignore the warning and put the acceleration at $t = 2$, namely $12\ \text{m s}^{-2}$, into $s = \tfrac12 at^2$, we get $24$ m — three times too much, because the particle had that acceleration only at the very end. Using the average acceleration over the two seconds, $6\ \text{m s}^{-2}$, gives $12$ m, still wrong. No single "typical" value of $a$ fixes the problem in general; integration takes every instant into account.
:::

## Forces that change with time

Newton's second law $F = ma$ holds at every instant, whether or not the force is constant. If the resultant force depends on time, so does the acceleration, $a = \dfrac{F}{m}$, and the methods of this lesson take over from suvat.

::: example A boat pushed off {#ex-boat}
A boat of mass $400$ kg starts from rest. For the first $4$ seconds the resultant force on it in the direction of motion is $F = (800 - 200t)$ newtons. Find its speed after $4$ s and the distance it has travelled.
::: solution
By Newton's second law, $a = \dfrac{F}{m} = \dfrac{800 - 200t}{400} = 2 - 0.5t$.

Integrate, using $v = 0$ at $t = 0$: $v = 2t - 0.25t^2$. At $t = 4$, $v = 8 - 4 = 4\ \text{m s}^{-1}$.

Integrate again, using $s = 0$ at $t = 0$: $s = t^2 - \dfrac{t^3}{12}$. At $t = 4$, $s = 16 - \dfrac{64}{12} = \dfrac{32}{3} \approx 10.7$ m.

Since $v = t\left(2 - 0.25t\right) > 0$ for $0 < t \le 4$, the boat never turns round, so this is also the distance. Note that at $t = 4$ the force has fallen to zero, so after that, with no resultant force, the boat would carry on at $4\ \text{m s}^{-1}$ (first law).
:::
:::

::: example A journey in two stages {#ex-two-stage}
A car starts from rest. For $0 \le t \le 4$ its velocity is $v = 0.75t^2\ \text{m s}^{-1}$. After $t = 4$ it decelerates uniformly and comes to rest $6$ seconds later. Find the total distance travelled and the acceleration just before and just after $t = 4$.
::: solution
**First stage.** The velocity is not linear in $t$, so integrate:

$$
\int_0^4 0.75t^2\,dt = \left[0.25t^3\right]_0^4 = 16 \text{ m}.
$$

At $t = 4$ the velocity is $0.75 \times 16 = 12\ \text{m s}^{-1}$.

**Second stage.** Constant deceleration from $12\ \text{m s}^{-1}$ to rest in $6$ s: here suvat applies, and $s = \tfrac12(u + v)t = \tfrac12 \times 12 \times 6 = 36$ m.

Total distance: $16 + 36 = 52$ m.

Just before $t = 4$, $a = \dfrac{dv}{dt} = 1.5t = 6\ \text{m s}^{-2}$. Just after, $a = \dfrac{0 - 12}{6} = -2\ \text{m s}^{-2}$. The velocity is continuous at $t = 4$ (the car cannot change speed instantly) but the acceleration jumps — the driver has moved from the accelerator to the brake. Each stage needs its own method: calculus where the acceleration varies, suvat where it is constant.
:::
:::

### Constant acceleration again

When $a$ is constant, the integration can be done once and for all — and it gives back the suvat equations.

::: theorem The suvat equations from calculus {#thm-suvat-calculus}
If a particle has constant acceleration $a$, initial velocity $u$ and starts at $s = 0$, then $v = u + at$ and $s = ut + \tfrac12 at^2$.
:::

::: proof
$v = \int a\,dt = at + c$; at $t = 0$, $v = u$, so $c = u$ and $v = u + at$. Then $s = \int (u + at)\,dt = ut + \tfrac12 at^2 + k$; at $t = 0$, $s = 0$, so $k = 0$. The other three suvat equations follow from these two by algebra, as in [[mechanics/suvat#thm-suvat]].
:::

## Motion in two dimensions

A particle moving in a plane has a **position vector** $\mathbf{r} = x\mathbf{i} + y\mathbf{j}$ relative to a fixed origin $O$, and when it moves, $x$ and $y$ are both functions of $t$. Its path is a parametric curve, with time as the parameter.

::: definition Velocity and acceleration vectors {#def-vector-motion}
If $\mathbf{r} = x(t)\,\mathbf{i} + y(t)\,\mathbf{j}$, then the velocity and acceleration are

$$
\mathbf{v} = \frac{d\mathbf{r}}{dt} = \dot x\,\mathbf{i} + \dot y\,\mathbf{j}, \qquad \mathbf{a} = \frac{d\mathbf{v}}{dt} = \ddot x\,\mathbf{i} + \ddot y\,\mathbf{j}.
$$

The **speed** is $\lvert\mathbf{v}\rvert = \sqrt{\dot x^2 + \dot y^2}$. Integration also works component by component: $\mathbf{v} = \int \mathbf{a}\,dt$ and $\mathbf{r} = \int \mathbf{v}\,dt$, with a constant *vector* each time.
:::

The reason we may differentiate component by component is that $\mathbf{i}$ and $\mathbf{j}$ are fixed vectors: the change $\Delta\mathbf{r} = \Delta x\,\mathbf{i} + \Delta y\,\mathbf{j}$, divided by $\Delta t$, has components $\dfrac{\Delta x}{\Delta t}$ and $\dfrac{\Delta y}{\Delta t}$, which tend to $\dot x$ and $\dot y$. The velocity vector always points along the **tangent** to the path, in the direction of motion.

::: widget parametric
fx: 3t^2 - 2
fy: t^3 - 3t
t: -2, 2.2
x: -3, 13
y: -4, 6
caption: The path of the particle in [[#ex-vector-motion]], $\mathbf{r} = (3t^2 - 2)\mathbf{i} + (t^3 - 3t)\mathbf{j}$, here shown for $-2 \le t \le 2.2$. Move the time slider and watch the velocity arrow along the tangent. At $t = \pm 1$ the arrow is horizontal (moving parallel to $\mathbf{i}$); at $t = 0$ it points straight down, with $\mathbf{v} = -3\mathbf{j}$. The curve crosses itself at $(7, 0)$: the particle passes that point at $t = -\sqrt3$ and again at $t = \sqrt3$.
:::

::: example Velocity and speed from a position vector {#ex-vector-motion}
A particle $P$ has position vector $\mathbf{r} = (3t^2 - 2)\mathbf{i} + (t^3 - 3t)\mathbf{j}$ metres at time $t$ seconds, $t \ge 0$. Find (a) the velocity and the speed at $t = 2$, (b) the time at which $P$ is moving parallel to $\mathbf{i}$, (c) the magnitude of the acceleration at $t = 2$.
::: solution
(a) $\mathbf{v} = 6t\,\mathbf{i} + (3t^2 - 3)\mathbf{j}$. At $t = 2$: $\mathbf{v} = (12\mathbf{i} + 9\mathbf{j})\ \text{m s}^{-1}$ and the speed is $\sqrt{144 + 81} = 15\ \text{m s}^{-1}$.

(b) Moving parallel to $\mathbf{i}$ means the $\mathbf{j}$-component of velocity is zero (and the $\mathbf{i}$-component is not): $3t^2 - 3 = 0$, so $t = 1$ (since $t \ge 0$). Then $\mathbf{v} = 6\mathbf{i} \ne \mathbf{0}$. ✓

(c) $\mathbf{a} = 6\mathbf{i} + 6t\,\mathbf{j}$; at $t = 2$, $\mathbf{a} = 6\mathbf{i} + 12\mathbf{j}$ and $\lvert\mathbf{a}\rvert = \sqrt{36 + 144} = \sqrt{180} = 13.4\ \text{m s}^{-2}$ (3 s.f.).
:::
:::

::: example Integrating vectors {#ex-vector-integrate}
A particle starts at the origin with velocity $(3\mathbf{i} + 12\mathbf{j})\ \text{m s}^{-1}$, and its acceleration at time $t$ is $(2\mathbf{i} - 6t\,\mathbf{j})\ \text{m s}^{-2}$. Find its position vector when it is moving parallel to $\mathbf{i}$.
::: solution
$\mathbf{v} = \int (2\mathbf{i} - 6t\,\mathbf{j})\,dt = 2t\,\mathbf{i} - 3t^2\,\mathbf{j} + \mathbf{c}$, and $\mathbf{v}(0) = 3\mathbf{i} + 12\mathbf{j}$ gives $\mathbf{c} = 3\mathbf{i} + 12\mathbf{j}$:

$$
\mathbf{v} = (3 + 2t)\mathbf{i} + (12 - 3t^2)\mathbf{j}.
$$

$\mathbf{r} = \int \mathbf{v}\,dt = (3t + t^2)\mathbf{i} + (12t - t^3)\mathbf{j} + \mathbf{k}_0$, and $\mathbf{r}(0) = \mathbf{0}$ gives $\mathbf{k}_0 = \mathbf{0}$.

Parallel to $\mathbf{i}$: $12 - 3t^2 = 0$, so $t = 2$ (taking $t \ge 0$). Then $\mathbf{r} = (6 + 4)\mathbf{i} + (24 - 8)\mathbf{j} = (10\mathbf{i} + 16\mathbf{j})$ m, at a distance $\sqrt{356} = 18.9$ m from $O$.
:::
:::

::: example Moving in a given direction {#ex-direction}
A particle has velocity $\mathbf{v} = (t^2 - 3)\mathbf{i} + 2t\,\mathbf{j}\ \text{m s}^{-1}$ at time $t \ge 0$. Find the time at which it is moving in the direction of the vector $\mathbf{i} + \mathbf{j}$, and its speed then.
::: solution
Moving in the direction of $\mathbf{i} + \mathbf{j}$ means that $\mathbf{v}$ is a *positive* multiple of $\mathbf{i} + \mathbf{j}$: the two components are equal and positive. So

$$
t^2 - 3 = 2t \quad\Rightarrow\quad t^2 - 2t - 3 = 0 \quad\Rightarrow\quad (t - 3)(t + 1) = 0.
$$

Since $t \ge 0$, $t = 3$. Then $\mathbf{v} = 6\mathbf{i} + 6\mathbf{j}$: both components are positive, as required, and the speed is $\sqrt{72} = 6\sqrt2 \approx 8.49\ \text{m s}^{-1}$.

Had the components come out equal but negative, the particle would have been moving in the direction of $-\mathbf{i} - \mathbf{j}$ — parallel to $\mathbf{i} + \mathbf{j}$ but the opposite way. Always check the sign.
:::
:::

::: quiz
A particle has position vector $\mathbf{r} = (t^2\,\mathbf{i} + 4t\,\mathbf{j})$ m. What is its acceleration?
- [ ] $(2t\,\mathbf{i} + 4\mathbf{j})\ \text{m s}^{-2}$
- [x] $2\mathbf{i}\ \text{m s}^{-2}$
- [ ] $(2\mathbf{i} + 4\mathbf{j})\ \text{m s}^{-2}$
- [ ] $\mathbf{0}$
::: solution
$\mathbf{v} = 2t\,\mathbf{i} + 4\mathbf{j}$ and $\mathbf{a} = 2\mathbf{i}$: the $\mathbf{j}$-component of velocity is constant, so it contributes nothing to the acceleration. The first option is the velocity.
:::
:::

::: application Projectiles and beyond
A projectile is the special case $\mathbf{a} = -g\mathbf{j}$. Integrating twice gives $\mathbf{v} = \mathbf{u} - gt\,\mathbf{j}$ and $\mathbf{r} = \mathbf{u}t - \tfrac12 gt^2\,\mathbf{j}$, the equations of [[mechanics/projectiles#thm-independence]]. The same method works whatever the acceleration, which is how satellite orbits, rocket trajectories and the motion of planets are computed — though for most real forces the integrals must be done numerically, step by small step, by computer.
:::

::: history
Isaac Newton developed his calculus in 1665–66, calling it the method of **fluxions**. He thought of a quantity as flowing in time and its fluxion as the speed of that flow — exactly our $\dfrac{ds}{dt}$ — and his notation $\dot x$, with a dot for a rate of change, is still used for time derivatives in mechanics. In the *Principia* (1687) he nevertheless wrote most of his arguments in the language of geometry, which his readers knew. Gottfried Wilhelm Leibniz developed calculus independently and published first, in 1684; his $\dfrac{dy}{dx}$ and $\int$ are the notations used everywhere else in this lesson.
:::

## Where this leads

This chapter joins the two halves of A-level mathematics: the calculus of [[differentiation]] and [[integration]] and the mechanics of this course. When the force depends on the velocity or the position, as with air resistance or a spring, Newton's second law becomes a **differential equation**, solved in [[integration/differential-equations]]. Further mechanics goes on to circular motion, work and energy, momentum and oscillations, all built on the ideas of this course.

::: summary
- $v = \dfrac{ds}{dt}$ and $a = \dfrac{dv}{dt} = \dfrac{d^2s}{dt^2}$: differentiate to go from displacement to velocity to acceleration.
- $v = \int a\,dt$ and $s = \int v\,dt$: integrate to go back, using initial conditions to find the constants.
- $\int_{t_1}^{t_2} v\,dt$ is the displacement; for the distance, split the interval where $v = 0$ and add the sizes.
- Maximum and minimum velocities are found where $a = \dfrac{dv}{dt} = 0$.
- With constant acceleration, integration gives back $v = u + at$ and $s = ut + \frac12 at^2$.
- In two dimensions, differentiate and integrate the $\mathbf{i}$ and $\mathbf{j}$ components separately; speed is $\lvert\mathbf{v}\rvert$.
- Moving parallel to $\mathbf{i}$ means the $\mathbf{j}$-component of velocity is zero.
:::

## Exercises

::: exercise Velocity from displacement {level=1 check="19"}
A particle's displacement is $s = 2t^3 - 5t$ metres. Find its velocity when $t = 2$, in $\text{m s}^{-1}$.
::: solution
$v = \dfrac{ds}{dt} = 6t^2 - 5$; at $t = 2$, $v = 24 - 5 = 19\ \text{m s}^{-1}$.
:::
:::

::: exercise Acceleration from velocity {level=1 check="21"}
A particle's velocity is $v = 4t^2 - 3t\ \text{m s}^{-1}$. Find its acceleration when $t = 3$, in $\text{m s}^{-2}$.
::: solution
$a = \dfrac{dv}{dt} = 8t - 3$; at $t = 3$, $a = 21\ \text{m s}^{-2}$.
:::
:::

::: exercise Displacement from velocity {level=1 check="33"}
A particle starts at $O$ and has velocity $v = 6t + 2\ \text{m s}^{-1}$. Find its displacement from $O$ when $t = 3$, in metres.
::: solution
$s = 3t^2 + 2t + c$ with $s(0) = 0$, so $c = 0$. At $t = 3$, $s = 27 + 6 = 33$ m.
:::
:::

::: exercise Distance by integration {level=2 check="32"}
A particle moves with velocity $v = 12t - 3t^2\ \text{m s}^{-1}$ for $0 \le t \le 4$. Find the distance it travels, in metres.
::: solution
$v = 3t(4 - t) \ge 0$ on $[0, 4]$, so the distance is $\displaystyle\int_0^4 (12t - 3t^2)\,dt = \left[6t^2 - t^3\right]_0^4 = 96 - 64 = 32$ m.
:::
:::

::: exercise There and back again {level=2 check="28"}
A particle has displacement $s = t^3 - 9t^2 + 24t$ metres for $t \ge 0$. Find the times when it is at rest and the total distance it travels in the first $5$ seconds.
::: solution
$v = 3t^2 - 18t + 24 = 3(t - 2)(t - 4)$, zero at $t = 2$ and $t = 4$. Positions: $s(0) = 0$, $s(2) = 8 - 36 + 48 = 20$, $s(4) = 64 - 144 + 96 = 16$, $s(5) = 125 - 225 + 120 = 20$. Distance $= 20 + 4 + 4 = 28$ m.
:::
:::

::: exercise Speed of a moving point {level=2 check="sqrt(145)"}
A particle has position vector $\mathbf{r} = (t^3 - 3t)\mathbf{i} + 2t^2\,\mathbf{j}$ metres. Find its speed when $t = 2$, in $\text{m s}^{-1}$.
::: solution
$\mathbf{v} = (3t^2 - 3)\mathbf{i} + 4t\,\mathbf{j}$; at $t = 2$, $\mathbf{v} = 9\mathbf{i} + 8\mathbf{j}$ and the speed is $\sqrt{81 + 64} = \sqrt{145} \approx 12.0\ \text{m s}^{-1}$.
:::
:::

::: exercise Top speed {level=2 check="9"}
A particle starts from rest at $O$ and has acceleration $a = (6 - 2t)\ \text{m s}^{-2}$. Find its greatest velocity, in $\text{m s}^{-1}$.
::: solution
$v = 6t - t^2 + c$ with $v(0) = 0$, so $v = 6t - t^2$. The velocity is greatest when $a = 0$, at $t = 3$ (and $\frac{da}{dt} = -2 < 0$, so it is a maximum): $v = 18 - 9 = 9\ \text{m s}^{-1}$.
:::
:::

::: exercise Direction of motion {level=2}
A particle has velocity $\mathbf{v} = (2\mathbf{i} + 4t^3\,\mathbf{j})\ \text{m s}^{-1}$ at time $t$ seconds. Find the angle between its direction of motion and the vector $\mathbf{i}$ when $t = 1.26$ and when $t = 0$. Describe how the direction changes as time goes on.
::: solution
The direction of motion is the direction of $\mathbf{v}$, at angle $\theta$ to $\mathbf{i}$ with $\tan\theta = \dfrac{4t^3}{2} = 2t^3$.

At $t = 0$: $\tan\theta = 0$, so the particle moves parallel to $\mathbf{i}$, at $0^\circ$.

At $t = 1.26$: $t^3 = 2.000$ (to 4 s.f.), so $\tan\theta = 4.00$ and $\theta = 76.0^\circ$ (3 s.f.).

As $t$ increases, $2t^3$ grows without limit, so the direction turns towards $\mathbf{j}$, getting closer and closer to it but never reaching it: the $\mathbf{j}$-component of velocity keeps growing while the $\mathbf{i}$-component stays at $2$.
:::
:::

::: exercise Do they collide? {level=3}
Two particles move in a plane. At time $t$ seconds their position vectors are $\mathbf{r}_P = 2t\,\mathbf{i} + (t^2 - 3)\mathbf{j}$ and $\mathbf{r}_Q = (t + 2)\mathbf{i} + (3t - 5)\mathbf{j}$ metres. Show that they collide, and find when and where. What are their speeds at that moment?
::: hint
They collide if there is a single time at which both components agree.
:::
::: solution
The $\mathbf{i}$-components agree when $2t = t + 2$, that is $t = 2$. At $t = 2$ the $\mathbf{j}$-components are $4 - 3 = 1$ and $6 - 5 = 1$: equal too. So they collide at $t = 2$ s, at the point with position vector $(4\mathbf{i} + \mathbf{j})$ m.

$\mathbf{v}_P = 2\mathbf{i} + 2t\,\mathbf{j} = 2\mathbf{i} + 4\mathbf{j}$ at $t = 2$, speed $\sqrt{20} = 4.47\ \text{m s}^{-1}$. $\mathbf{v}_Q = \mathbf{i} + 3\mathbf{j}$, speed $\sqrt{10} = 3.16\ \text{m s}^{-1}$.

(Paths crossing is not enough: the particles must be at the crossing point *at the same time*. Here they are.)
:::
:::

::: exercise The fifth suvat equation by calculus {level=3}
Using the chain rule, show that the acceleration can be written as $a = v\dfrac{dv}{ds}$. Hence prove that, for constant acceleration $a$, $v^2 = u^2 + 2as$, where $u$ is the velocity at $s = 0$.
::: hint
$\dfrac{dv}{dt} = \dfrac{dv}{ds}\cdot\dfrac{ds}{dt}$ by [[differentiation/chain-product-quotient]]. Then separate the variables.
:::
::: solution
By the chain rule, $a = \dfrac{dv}{dt} = \dfrac{dv}{ds}\cdot\dfrac{ds}{dt} = v\dfrac{dv}{ds}$.

If $a$ is constant, then $v\dfrac{dv}{ds} = a$. Now $\dfrac{d}{ds}\left(\tfrac12 v^2\right) = v\dfrac{dv}{ds}$ (chain rule again), so $\dfrac{d}{ds}\left(\tfrac12 v^2\right) = a$. Integrating with respect to $s$: $\tfrac12 v^2 = as + c$. At $s = 0$, $v = u$, so $c = \tfrac12 u^2$. Hence $\tfrac12 v^2 = \tfrac12 u^2 + as$, that is $v^2 = u^2 + 2as$.

The form $a = v\dfrac{dv}{ds}$ is the starting point for problems where the acceleration depends on position rather than time, in further mechanics.
:::
:::
