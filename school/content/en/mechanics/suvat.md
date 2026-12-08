Drop a stone down a well and count the seconds until you hear the splash. From that one number you can estimate how deep the well is. A driver who brakes hard leaves skid marks on the road; from their length an accident investigator can work out how fast the car was going. Both calculations rest on the same five short equations, which hold whenever an object moves in a straight line with **constant acceleration**.

They are called the **suvat equations**, after the five letters they use. In this lesson we derive them from a velocity–time graph, learn to pick the right one for each problem, and apply them to the most important example of constant acceleration: objects moving freely under gravity, with $g = 9.8\ \text{m s}^{-2}$.

## The five quantities

::: definition Constant acceleration and the suvat quantities {#def-suvat}
A particle moves along a straight line with **constant acceleration** if its acceleration has the same value at every instant. For such motion over a time interval we use:

| symbol | quantity | unit |
|---|---|---|
| $s$ | displacement from the starting position | m |
| $u$ | initial velocity | $\text{m s}^{-1}$ |
| $v$ | final velocity | $\text{m s}^{-1}$ |
| $a$ | acceleration (constant) | $\text{m s}^{-2}$ |
| $t$ | time taken | s |

All of $s$, $u$, $v$ and $a$ are signed: they are positive in the chosen positive direction and negative in the other.
:::

With constant acceleration $a$, the velocity changes by $a$ every second, so its velocity–time graph is a straight line with gradient $a$ ([[mechanics/kinematics#thm-vt-gradient]]). The whole lesson rests on that one picture.

## The suvat equations

::: theorem The constant-acceleration equations {#thm-suvat}
For a particle moving in a straight line with constant acceleration,

$$
\begin{aligned}
v &= u + at, \\
s &= \tfrac12(u + v)t, \\
s &= ut + \tfrac12 at^2, \\
s &= vt - \tfrac12 at^2, \\
v^2 &= u^2 + 2as.
\end{aligned}
$$ {#eq-suvat}

Each equation leaves out exactly one of the five quantities: in order, $s$, $a$, $v$, $u$ and $t$.
:::

::: proof
The velocity–time graph is a straight line from $(0, u)$ to $(t, v)$.

**Equation 1.** Its gradient is the acceleration, so $a = \dfrac{v - u}{t}$, which rearranges to $v = u + at$.

**Equation 2.** By [[mechanics/kinematics#thm-vt-area]] the displacement is the area under the graph, a trapezium with parallel sides $u$ and $v$ and width $t$. So $s = \tfrac12(u + v)t$. (If part of the graph is below the axis, the trapezium formula still gives the signed area: it is the integral of the linear function $u + a\tau$ from $0$ to $t$.)

**Equation 3.** Substitute $v = u + at$ into equation 2: $s = \tfrac12(u + u + at)t = \tfrac12(2u + at)t = ut + \tfrac12 at^2$.

**Equation 4.** Substitute $u = v - at$ into equation 2: $s = \tfrac12(v - at + v)t = vt - \tfrac12 at^2$.

**Equation 5.** From equation 1, $t = \dfrac{v - u}{a}$ (when $a \ne 0$). Substitute into equation 2:

$$
s = \frac12(u + v)\cdot\frac{v - u}{a} = \frac{v^2 - u^2}{2a},
$$

so $v^2 = u^2 + 2as$. If $a = 0$ then $v = u$ and the equation reads $v^2 = u^2$, which is also true.
:::

::: intuition Reading the equations
$s = ut + \tfrac12 at^2$ splits the displacement into two parts: $ut$ is how far the particle would go at its starting speed, and $\tfrac12 at^2$ is the extra distance due to the acceleration — the triangle on top of the rectangle in the velocity–time graph. Equation 2 says that the average velocity is the average of the starting and finishing velocities, which is true only because the graph is a straight line.
:::

### Choosing the equation

Every suvat problem gives three of the five quantities and asks for a fourth. The method is always the same:

1. Draw a diagram, choose the positive direction and mark the origin.
2. List $s$, $u$, $v$, $a$, $t$ with the values you know, a question mark for the one you want, and a cross for the one you neither know nor want.
3. Use the equation that leaves out the crossed quantity.

::: widget plot
f: u + a*x
sliders: u=4:-10:10:1; a=2:-5:5:0.5
x: 0, 6
y: -20, 30
shade: 0, 4
hlines: 0
caption: The velocity–time graph $v = u + at$ for constant acceleration. The shaded area from $t = 0$ to $t = 4$ is the displacement $s = 4u + \tfrac12 a \times 4^2 = 4u + 8a$. Make $u$ positive and $a$ negative: the line crosses the axis where the particle turns round, and the part of the area below the axis counts as negative displacement.
:::

::: example Speeding up {#ex-speeding}
A car is travelling at $8\ \text{m s}^{-1}$ when it starts to accelerate uniformly at $1.5\ \text{m s}^{-2}$. Find its speed after $6$ s and the distance it travels in those $6$ s.
::: solution
$u = 8$, $a = 1.5$, $t = 6$; we want $v$ and $s$.

$v = u + at = 8 + 1.5 \times 6 = 17\ \text{m s}^{-1}$.

$s = ut + \tfrac12 at^2 = 8 \times 6 + \tfrac12 \times 1.5 \times 36 = 48 + 27 = 75$ m.

Check with equation 2: $\tfrac12(8 + 17) \times 6 = 75$. ✓
:::
:::

::: example Braking distance {#ex-braking}
A car travelling at $25\ \text{m s}^{-1}$ brakes uniformly and stops in $50$ m. Find its deceleration and the time it takes to stop.
::: solution
Take the direction of motion as positive. $u = 25$, $v = 0$, $s = 50$; $a = ?$; $t$ is not needed at first, so use $v^2 = u^2 + 2as$:

$$
0 = 625 + 2a \times 50 \quad\Rightarrow\quad a = -\frac{625}{100} = -6.25.
$$

The acceleration is $-6.25\ \text{m s}^{-2}$: a deceleration of $6.25\ \text{m s}^{-2}$.

For the time, $s = \tfrac12(u + v)t$ gives $50 = \tfrac12 \times 25 \times t$, so $t = 4$ s. (Using the original data rather than the calculated $a$ avoids carrying forward any rounding error.)
:::
:::

::: example Finding the acceleration from two observations {#ex-two-points}
A particle moving with constant acceleration passes a point $P$ with speed $3\ \text{m s}^{-1}$. Four seconds later it passes $Q$, which is $40$ m beyond $P$. Find the acceleration and the speed at $Q$.
::: solution
$u = 3$, $t = 4$, $s = 40$, $a = ?$ — $v$ is unknown, so use $s = ut + \tfrac12 at^2$:

$$
40 = 3 \times 4 + \tfrac12 a \times 16 = 12 + 8a \quad\Rightarrow\quad a = 3.5\ \text{m s}^{-2}.
$$

Then $v = u + at = 3 + 3.5 \times 4 = 17\ \text{m s}^{-1}$ at $Q$.
:::
:::

::: example Displacement or distance? {#ex-turning}
A particle passes a point $O$ moving at $6\ \text{m s}^{-1}$ in the positive direction, with a constant acceleration of $-2\ \text{m s}^{-2}$. Find its displacement from $O$ after $5$ s and the distance it travels in those $5$ s.
::: solution
$u = 6$, $a = -2$, $t = 5$. Displacement: $s = ut + \tfrac12 at^2 = 30 - 25 = 5$ m.

But the particle turns round on the way. It is momentarily at rest when $v = 6 - 2t = 0$, at $t = 3$ s, when $s = 6 \times 3 - 9 = 9$ m. So it goes $9$ m out from $O$, then comes back to $s = 5$, a further $4$ m. The distance travelled is $9 + 4 = 13$ m, not $5$ m.

Whenever the velocity can change sign during the interval, find when $v = 0$ before answering a question about distance.
:::
:::

::: quiz
A cyclist slows uniformly from $12\ \text{m s}^{-1}$ to $4\ \text{m s}^{-1}$ over a distance of $32$ m. Which equation finds the deceleration in one step?
- [ ] $v = u + at$
- [ ] $s = ut + \tfrac12 at^2$
- [x] $v^2 = u^2 + 2as$
- [ ] $s = \tfrac12(u + v)t$
::: solution
We know $u$, $v$ and $s$, want $a$, and do not know $t$, so we need the equation without $t$: $16 = 144 + 64a$, giving $a = -2$, a deceleration of $2\ \text{m s}^{-2}$.
:::
:::

::: warning Only for constant acceleration
The suvat equations are valid **only when the acceleration is constant** throughout the interval. For a journey in stages — speeding up, cruising, braking — apply them to each stage separately, using the final velocity of one stage as the initial velocity of the next. If the acceleration varies with time, as in $a = 6t$, the suvat equations give wrong answers and you need the calculus of [[mechanics/variable-acceleration]].
:::

## Free fall under gravity

::: definition Free fall {#def-free-fall}
A body moving vertically near the Earth's surface is in **free fall** if the only force acting on it is its weight. Modelled as a particle with no air resistance, it then has a constant acceleration of $g = 9.8\ \text{m s}^{-2}$ vertically downwards — whatever its mass, and whether it is moving up or down.
:::

That all bodies fall with the same acceleration, if air resistance is ignored, is one of the most surprising facts in mechanics. A hammer and a feather dropped together on the Moon, where there is no air, hit the ground at the same moment — an astronaut tried it during the Apollo 15 mission in 1971.

Because the motion is in a straight line with constant acceleration, the suvat equations apply. The only new difficulty is the sign of $a$: if **up** is chosen as positive, then $a = -9.8$; if **down** is positive, $a = +9.8$.

::: example Thrown up from a platform {#ex-thrown-up}
A ball is thrown vertically upwards at $14\ \text{m s}^{-1}$ from a point $2.1$ m above the ground. Find (a) the greatest height of the ball above the ground and (b) the time it takes to reach the ground.
::: solution
Take **up** as positive, with the origin at the point of release. Then $u = 14$ and $a = -9.8$.

(a) At the highest point $v = 0$. With $v^2 = u^2 + 2as$:

$$
0 = 196 - 19.6s \quad\Rightarrow\quad s = 10\ \text{m}.
$$

The greatest height is $10 + 2.1 = 12.1$ m above the ground.

(b) The ground is $2.1$ m *below* the origin, so $s = -2.1$. With $s = ut + \tfrac12 at^2$:

$$
-2.1 = 14t - 4.9t^2 \quad\Rightarrow\quad 4.9t^2 - 14t - 2.1 = 0.
$$

By the quadratic formula,

$$
t = \frac{14 \pm \sqrt{196 + 4 \times 4.9 \times 2.1}}{9.8} = \frac{14 \pm \sqrt{237.16}}{9.8} = \frac{14 \pm 15.4}{9.8}.
$$

So $t = 3$ or $t = -\tfrac17$. The negative root is the time at which a ball on the same path *would* have been at ground level on the way up, before it was thrown; it does not belong to this motion. The ball lands after $3$ s.
:::
:::

::: widget plot
f: 2.1 + u*x - 4.9x^2
sliders: u=14:0:25:0.5
x: 0, 5.5
y: 0, 35
hlines: 0
points: 3,0
caption: Height above the ground (m) against time (s) for a ball thrown upwards at $u\ \text{m s}^{-1}$ from $2.1$ m. This is a graph of height, not a picture of the path — the ball moves straight up and down. For $u = 14$ the top is at $12.1$ m after $\frac{14}{9.8} \approx 1.43$ s, and the ball lands at $t = 3$. Doubling $u$ roughly quadruples the height gained.
:::

::: theorem Symmetry of vertical motion {#thm-symmetry}
A particle projected vertically upwards with speed $u$ under gravity alone (no air resistance)

- reaches a greatest height $\dfrac{u^2}{2g}$ above the point of projection after time $\dfrac{u}{g}$;
- returns to the point of projection after time $\dfrac{2u}{g}$, twice the time to the top;
- passes every height on the way down with the same speed it had at that height on the way up; in particular it returns to the point of projection with speed $u$.
:::

::: proof
Take up as positive, so $a = -g$. At the top $v = 0$: from $v = u + at$, $0 = u - gt$, so $t = \dfrac{u}{g}$; from $v^2 = u^2 + 2as$, $0 = u^2 - 2gs$, so $s = \dfrac{u^2}{2g}$.

Back at the start $s = 0$: from $s = ut + \tfrac12 at^2$, $0 = ut - \tfrac12 gt^2 = t\left(u - \tfrac12 gt\right)$, so $t = 0$ or $t = \dfrac{2u}{g}$.

At any height $h$ (with $0 \le h \le \dfrac{u^2}{2g}$), $v^2 = u^2 - 2gh$. This fixes $v^2$, so the velocity there is $+\sqrt{u^2 - 2gh}$ on the way up and $-\sqrt{u^2 - 2gh}$ on the way down: the same speed, opposite directions. With $h = 0$ the speed is $u$.
:::

::: remark When air resistance matters
The symmetry in [[#thm-symmetry]] is a property of the model, not of every real throw. With air resistance, a ball slows down faster on the way up than gravity alone would make it, and is held back on the way down, so it reaches a lower height, takes longer to come down than to go up, and lands more slowly than it was thrown. For a heavy ball thrown gently the differences are tiny; for a shuttlecock they are enormous.
:::

::: example Meeting in mid-air {#ex-meeting}
A stone is dropped from the top of a tower $40$ m high. At the same instant a second stone is thrown vertically upwards from the foot of the tower at $20\ \text{m s}^{-1}$. When and at what height do they meet?
::: solution
Take up as positive, with the origin at the foot of the tower. After $t$ seconds:

- the dropped stone has height $40 - \tfrac12 \times 9.8\, t^2 = 40 - 4.9t^2$;
- the thrown stone has height $20t - 4.9t^2$.

They meet when the heights are equal: $40 - 4.9t^2 = 20t - 4.9t^2$, so $20t = 40$ and $t = 2$ s. The height is $40 - 4.9 \times 4 = 20.4$ m.

The $4.9t^2$ terms cancelled: both stones fall away from where they "would have been" by the same amount, so relative to each other they move at a steady $20\ \text{m s}^{-1}$ and close the $40$ m gap in $2$ s. We should also check the thrown stone is still in the air: it would land at $t = \frac{2 \times 20}{9.8} \approx 4.1$ s, so it is.
:::
:::

::: quiz
A ball is thrown vertically upwards. At the highest point of its flight, which is true?
- [ ] Its velocity and its acceleration are both zero.
- [x] Its velocity is zero and its acceleration is $9.8\ \text{m s}^{-2}$ downwards.
- [ ] Its velocity is $9.8\ \text{m s}^{-1}$ downwards.
- [ ] Its acceleration changes direction.
::: solution
Gravity pulls on the ball all the time, so the acceleration is $9.8\ \text{m s}^{-2}$ downwards throughout, including at the top, where the velocity is momentarily zero.
:::
:::

::: warning Keep one sign convention
Choose the positive direction once, at the start, and give *every* vector its sign in that convention. If up is positive, a ball thrown upwards has $u > 0$, $a = -9.8$, and a point below the start has $s < 0$. A common error is to write $a = 9.8$ while taking up as positive, which turns gravity into a force pulling the ball upwards; another is to forget that a landing point below the start has negative displacement.
:::

::: application Stopping distances
The Highway Code's stopping distances are suvat in action. The **thinking distance** is covered at constant speed during the driver's reaction time; the **braking distance** is $\dfrac{u^2}{2d}$ for a deceleration $d$, from $v^2 = u^2 + 2as$ with $v = 0$. Because the braking distance is proportional to $u^2$, doubling your speed quadruples it — which is why stopping distances grow so quickly with speed.
:::

::: history
In *Two New Sciences* (1638) Galileo Galilei described experiments in which he rolled balls down a long, gently sloping groove and timed them with a water clock. He found that the distances covered from rest grow in proportion to the square of the time — our $s = \tfrac12 at^2$ — and that in successive equal intervals of time the distances covered are in the ratio $1 : 3 : 5 : 7 : \ldots$, the odd numbers. Slowing the fall down with a slope let him measure what was too fast to time in a straight drop.
:::

## Where this leads

Constant acceleration comes from a constant resultant force: in [[mechanics/forces-and-newtons-laws]] Newton's second law $F = ma$ gives the $a$ to put into the suvat equations, and in [[mechanics/friction]] the forces include friction. In [[mechanics/projectiles]] the suvat equations are used twice at once, horizontally (with $a = 0$) and vertically (with $a = -g$). When the acceleration is not constant, [[mechanics/variable-acceleration]] replaces them with calculus.

::: summary
- For constant acceleration: $v = u + at$, $s = \frac12(u + v)t$, $s = ut + \frac12 at^2$, $s = vt - \frac12 at^2$, $v^2 = u^2 + 2as$.
- Each equation omits one of $s, u, v, a, t$: list what you know, cross out what you neither know nor want, and choose the equation without it.
- All five come from the straight-line velocity–time graph: gradient $a$, area $s$.
- The equations hold only for constant acceleration; split multi-stage journeys into stages.
- In free fall the acceleration is $g = 9.8\ \text{m s}^{-2}$ downwards; with up positive, $a = -9.8$.
- Thrown up at speed $u$: greatest height $\frac{u^2}{2g}$, time to top $\frac{u}{g}$, back at the start after $\frac{2u}{g}$ with speed $u$.
- A quadratic in $t$ can have two roots: decide which one fits the motion.
:::

## Exercises

::: exercise Final velocity {level=1 check="19"}
A particle has initial velocity $5\ \text{m s}^{-1}$ and constant acceleration $2\ \text{m s}^{-2}$. Find its velocity after $7$ s.
::: solution
$v = u + at = 5 + 2 \times 7 = 19\ \text{m s}^{-1}$.
:::
:::

::: exercise From rest {level=1 check="96"}
A sprinter starts from rest and accelerates uniformly at $3\ \text{m s}^{-2}$ for $8$ s. How far does she travel in that time?
::: solution
$s = ut + \tfrac12 at^2 = 0 + \tfrac12 \times 3 \times 64 = 96$ m.
:::
:::

::: exercise Emergency stop {level=1 check="6"}
A car travelling at $30\ \text{m s}^{-1}$ brakes uniformly and stops in $75$ m. Find the deceleration, in $\text{m s}^{-2}$.
::: solution
$v^2 = u^2 + 2as$: $0 = 900 + 150a$, so $a = -6$. The deceleration is $6\ \text{m s}^{-2}$.
:::
:::

::: exercise Dropped from a height {level=2 check="29.7"}
A stone is dropped from rest from a point $45$ m above the ground. Find the speed with which it hits the ground, to 3 significant figures, and the time it takes.
::: solution
Take down as positive: $u = 0$, $a = 9.8$, $s = 45$. $v^2 = 0 + 2 \times 9.8 \times 45 = 882$, so $v = \sqrt{882} = 29.7\ \text{m s}^{-1}$ (3 s.f.). Time: $s = \tfrac12 at^2$ gives $t^2 = \dfrac{90}{9.8}$, so $t = 3.03$ s (3 s.f.).
:::
:::

::: exercise Up and down {level=2 check="5"}
A ball is thrown vertically upwards at $24.5\ \text{m s}^{-1}$ and caught again at the same height. Find the greatest height above the point of release and the total time in the air (in seconds).
::: solution
By [[#thm-symmetry]], the greatest height is $\dfrac{u^2}{2g} = \dfrac{600.25}{19.6} = 30.6$ m (3 s.f.), and the total time is $\dfrac{2u}{g} = \dfrac{49}{9.8} = 5$ s.
:::
:::

::: exercise Two answers {level=2 check="4"}
A particle passes a point $A$ moving at $4\ \text{m s}^{-1}$ and has a constant acceleration of $0.5\ \text{m s}^{-2}$ in the opposite direction to its motion. Find the times at which it is $12$ m from $A$, on the side it is moving towards, and explain why there are two. Give the first time as your answer.
::: solution
Take the initial direction as positive: $u = 4$, $a = -0.5$, $s = 12$. Then $12 = 4t - 0.25t^2$, so $t^2 - 16t + 48 = 0$, $(t - 4)(t - 12) = 0$ and $t = 4$ or $t = 12$.

The particle slows down, stops when $v = 4 - 0.5t = 0$, at $t = 8$ s and $s = 16$ m, and then (with the same acceleration) moves back towards $A$. It passes the point $12$ m from $A$ on the way out at $t = 4$ s and on the way back at $t = 12$ s.
:::
:::

::: exercise Past a window {level=3 check="4.15"}
A ball is dropped from rest from a point above a window. It takes $0.2$ s to fall past the window, which is $2$ m tall. How far above the top of the window was the ball dropped? Give your answer in metres to 3 significant figures.
::: hint
First find the speed of the ball at the top of the window.
:::
::: solution
Take down as positive. For the window: $s = 2$, $t = 0.2$, $a = 9.8$, $u = ?$. From $s = ut + \tfrac12 at^2$, $2 = 0.2u + 4.9 \times 0.04 = 0.2u + 0.196$, so $u = 9.02\ \text{m s}^{-1}$.

For the fall from rest to the top of the window: $v = 9.02$, $u = 0$, $a = 9.8$. From $v^2 = u^2 + 2as$, $s = \dfrac{9.02^2}{19.6} = \dfrac{81.3604}{19.6} = 4.15$ m (3 s.f.).
:::
:::

::: exercise The depth of a well {level=3 check="40.7"}
A stone is dropped into a well and the splash is heard $3$ s later. Taking the speed of sound as $340\ \text{m s}^{-1}$, find the depth of the well in metres to 3 significant figures. Without the correction for sound, what depth would you have found?
::: hint
If the depth is $d$, the fall takes $\sqrt{2d/9.8}$ seconds and the sound takes $d/340$ seconds. Put $x = \sqrt d$ to get a quadratic.
:::
::: solution
Let the depth be $d$ m. The fall takes $t_1$ with $d = 4.9t_1^2$, so $t_1 = \sqrt{d/4.9}$; the sound takes $t_2 = d/340$. So

$$
\sqrt{\frac{d}{4.9}} + \frac{d}{340} = 3.
$$

With $x = \sqrt d$ this is $\dfrac{x^2}{340} + \dfrac{x}{\sqrt{4.9}} - 3 = 0$, that is $\dfrac{x^2}{340} + 0.45175x - 3 = 0$. Multiplying by $340$: $x^2 + 153.60x - 1020 = 0$, so

$$
x = \frac{-153.60 + \sqrt{153.60^2 + 4080}}{2} = 6.376\ldots,
$$

taking the positive root. Then $d = x^2 = 40.7$ m (3 s.f.). Ignoring the sound, $d = 4.9 \times 3^2 = 44.1$ m — about $8\%$ too deep.
:::
:::

::: exercise Galileo's odd numbers {level=3}
A particle starts from rest and moves with constant acceleration $a$. Prove that the distances it covers in the 1st, 2nd, 3rd, … seconds of its motion are in the ratio $1 : 3 : 5 : \ldots$.
::: hint
The distance covered in the $n$th second is $s(n) - s(n - 1)$, where $s(t) = \tfrac12 at^2$.
:::
::: solution
From rest, $s(t) = \tfrac12 at^2$. The distance covered during the $n$th second, from $t = n - 1$ to $t = n$, is

$$
s(n) - s(n - 1) = \tfrac12 a\left(n^2 - (n - 1)^2\right) = \tfrac12 a(2n - 1).
$$

So the distances are $\tfrac12 a \times 1,\ \tfrac12 a \times 3,\ \tfrac12 a \times 5, \ldots$, in the ratio $1 : 3 : 5 : \ldots$ of the odd numbers. (Adding the first $n$ odd numbers gives $n^2$, matching $s(n) \propto n^2$.)
:::
:::
