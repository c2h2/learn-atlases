A train pulls out of a station, speeds up, runs steadily for a couple of minutes, then brakes into the next station. If you know how its speed changed from second to second, can you work out how far apart the stations are? And if the train's position is logged every second, can you tell how fast it was going at any moment? Both questions have neat answers, and both come from looking at a graph.

This lesson is about **kinematics**, the description of motion without asking what causes it. We stay on a straight line, define displacement, velocity and acceleration carefully, and learn the two facts that make motion graphs so useful: *gradients* give rates of change, and the *area* under a velocity–time graph gives displacement. These ideas are the foundation for the constant-acceleration equations of [[mechanics/suvat]] and for the calculus of [[mechanics/variable-acceleration]].

## Position, displacement and distance

For motion along a straight line we choose a fixed point $O$ on the line, the **origin**, and a **positive direction**. Then every position is described by a single signed number.

::: definition Displacement {#def-displacement}
The **displacement** $s$ of a particle moving on a straight line is its position relative to the origin $O$: its distance from $O$, with a $+$ sign if it is on the positive side and a $-$ sign if it is on the negative side. Displacement is a vector quantity (in one dimension the sign gives the direction), measured in metres.

The **distance travelled** is the total length of path covered, a scalar that is never negative and never decreases.
:::

If you walk $5$ m forwards and $2$ m back, your displacement from the start is $+3$ m, but you have travelled a distance of $7$ m. The two agree only when the particle never turns round.

## Velocity and acceleration

::: definition Velocity {#def-velocity}
The **average velocity** of a particle over a time interval is

$$
\text{average velocity} = \frac{\text{change in displacement}}{\text{time taken}} = \frac{\Delta s}{\Delta t}.
$$

The **velocity** $v$ at an instant (the **instantaneous velocity**) is the value the average velocity approaches as the time interval shrinks to zero. Velocity is a vector, measured in $\text{m s}^{-1}$; its magnitude is the **speed**. The **average speed** is the total distance travelled divided by the total time.
:::

::: definition Acceleration {#def-acceleration}
The **average acceleration** over a time interval is $\dfrac{\Delta v}{\Delta t}$, the change in velocity divided by the time taken, and the **acceleration** $a$ at an instant is the limit of the average acceleration as the interval shrinks to zero. Acceleration is a vector measured in $\text{m s}^{-2}$: "metres per second, per second".
:::

An acceleration of $2\ \text{m s}^{-2}$ means that the velocity increases by $2\ \text{m s}^{-1}$ every second. A negative acceleration in a direction is often called a **deceleration** or **retardation**: a car braking at $3\ \text{m s}^{-2}$ has acceleration $-3\ \text{m s}^{-2}$ in its direction of motion.

::: example Distance and displacement on a walk {#ex-walk}
A girl walks $300$ m due east along a straight road in $4$ minutes, then turns and walks $100$ m back west in $1$ minute. Taking east as positive, find (a) her final displacement, (b) the distance she has travelled, (c) her average speed and (d) her average velocity, both in $\text{m s}^{-1}$.
::: solution
(a) Displacement: $+300 - 100 = +200$ m, that is, $200$ m east of the start.

(b) Distance travelled: $300 + 100 = 400$ m.

The total time is $5$ minutes $= 300$ s.

(c) Average speed $= \dfrac{400}{300} = 1.33\ \text{m s}^{-1}$ (3 s.f.).

(d) Average velocity $= \dfrac{+200}{300} = 0.667\ \text{m s}^{-1}$ east (3 s.f.).

Average speed and the size of the average velocity differ because she turned back.
:::
:::

::: warning Average speed is not the average of the speeds
Drive $60$ km at $60\ \text{km h}^{-1}$ and then $60$ km at $30\ \text{km h}^{-1}$. The average speed is *not* $45\ \text{km h}^{-1}$: the journey takes $1 + 2 = 3$ hours for $120$ km, so the average speed is $40\ \text{km h}^{-1}$. You spend longer at the slow speed, so it counts for more. Always use total distance ÷ total time.
:::

## Displacement–time graphs

A **displacement–time graph** plots $s$ against $t$. The average velocity between two times is $\dfrac{\Delta s}{\Delta t}$, which is exactly the gradient of the chord joining the two points of the graph.

::: theorem Gradient of a displacement–time graph {#thm-st-gradient}
On a displacement–time graph, the gradient of the chord between two times is the average velocity over that interval, and the gradient of the tangent at a time $t$ is the velocity at that instant.
:::

::: proof
The chord joins $(t_1, s_1)$ to $(t_2, s_2)$, so its gradient is $\dfrac{s_2 - s_1}{t_2 - t_1} = \dfrac{\Delta s}{\Delta t}$, which is the average velocity of [[#def-velocity]]. As $t_2$ approaches $t_1$, the chord turns into the tangent at $t_1$ — this is how the tangent is defined in [[differentiation/gradient-of-a-curve]] — while the average velocity approaches the instantaneous velocity, by [[#def-velocity]]. So the gradient of the tangent equals the velocity.
:::

So a straight-line graph means constant velocity, a horizontal line means the particle is at rest, a steep line means high speed, and a line sloping downwards means motion in the negative direction.

::: widget secant
f: 2x^2
x0: 2
h: 2
x: 0, 5
y: 0, 50
caption: The displacement of a toy car is $s = 2t^2$ metres after $t$ seconds. The chord from $t = 2$ to $t = 2 + h$ has gradient $8 + 2h$, the average velocity over that interval. Slide $h$ towards $0$: the average velocity approaches $8\ \text{m s}^{-1}$, the velocity at $t = 2$.
:::

::: example Reading a displacement–time graph {#ex-st-graph}
A cyclist's displacement–time graph consists of three straight segments: from $(0, 0)$ to $(20, 100)$, then from $(20, 100)$ to $(30, 100)$, then from $(30, 100)$ to $(50, 0)$, with $t$ in seconds and $s$ in metres. Describe the motion and find the velocity in each stage, the average speed and the average velocity for the whole journey.
::: solution
**Stage 1** ($0 \le t \le 20$): gradient $\dfrac{100}{20} = 5$. The cyclist moves away from $O$ at a constant $5\ \text{m s}^{-1}$.

**Stage 2** ($20 \le t \le 30$): gradient $0$. The cyclist is at rest, $100$ m from $O$, for $10$ s.

**Stage 3** ($30 \le t \le 50$): gradient $\dfrac{0 - 100}{20} = -5$. The cyclist rides back towards $O$ at $5\ \text{m s}^{-1}$; the velocity is $-5\ \text{m s}^{-1}$.

Total distance $= 100 + 100 = 200$ m in $50$ s, so the average speed is $4\ \text{m s}^{-1}$. The final displacement is $0$, so the average velocity is $0$.
:::
:::

::: quiz
On a displacement–time graph, a straight segment slopes downwards from left to right. What does this show?
- [ ] The particle is slowing down.
- [x] The particle moves with constant velocity in the negative direction.
- [ ] The particle is at rest.
- [ ] The particle has a negative acceleration.
::: solution
A straight segment has constant gradient, so the velocity is constant; the gradient is negative, so the motion is in the negative direction. Constant velocity means zero acceleration — the particle is neither speeding up nor slowing down.
:::
:::

## Velocity–time graphs

A **velocity–time graph** plots $v$ against $t$. It carries even more information than a displacement–time graph, because both its gradient and the area under it have a meaning.

::: theorem Gradient of a velocity–time graph {#thm-vt-gradient}
The gradient of a velocity–time graph at any time is the acceleration at that time. In particular, a straight segment means constant acceleration, equal to its gradient.
:::

::: proof
This is [[#thm-st-gradient]] one level up. The chord from $(t_1, v_1)$ to $(t_2, v_2)$ has gradient $\dfrac{v_2 - v_1}{t_2 - t_1} = \dfrac{\Delta v}{\Delta t}$, the average acceleration, and as $t_2 \to t_1$ the chord becomes the tangent and the average acceleration becomes the acceleration at $t_1$, by [[#def-acceleration]].
:::

::: theorem Area under a velocity–time graph {#thm-vt-area}
The area between a velocity–time graph and the $t$-axis, from $t_1$ to $t_2$, is the change in displacement over that interval, provided areas *below* the axis are counted as negative. The total area, with every part counted as positive, is the distance travelled.
:::

::: proof
First suppose the velocity is a constant $v$ for a time $T$. Then the displacement is $vT$, which is the area of the rectangle of height $v$ and width $T$ under the graph — positive if $v > 0$, negative if the rectangle lies below the axis.

For a general graph, split the time interval into many short strips of width $\Delta t$. Over one short strip the velocity hardly changes, so the displacement during it is approximately $v\,\Delta t$, the area of a thin rectangle that almost fills the strip under the graph. Adding all the strips, the total displacement is approximately the sum of the rectangle areas, which is approximately the area under the graph. As the strips are made thinner, both approximations get better and better, so the displacement *equals* the area. (This limiting argument is made precise by integration, in [[integration/definite-integrals]].)

Distance travelled counts motion in either direction as positive, so it is the area with every part taken as positive.
:::

For graphs made of straight segments, the areas are triangles, rectangles and trapezia, and no calculus is needed.

::: widget plot
f: max(0, min(min(0.5x, 20), (190 - x)*2/3))
x: 0, 200
y: 0, 25
shade: 0, 190
caption: A train's velocity–time graph ($v$ in $\text{m s}^{-1}$, $t$ in s). The gradients of the three segments are the accelerations $0.5$, $0$ and $-\tfrac23\ \text{m s}^{-2}$. The shaded trapezium has area $3100$, so the stations are $3100$ m apart — see [[#ex-train]].
:::

::: example A train journey {#ex-train}
A train starts from rest and accelerates uniformly to $20\ \text{m s}^{-1}$ in $40$ s. It travels at this speed for $120$ s and then decelerates uniformly to rest in $30$ s. Find (a) the acceleration and the deceleration, (b) the distance between the stations, (c) the average speed.
::: solution
The graph is the trapezium in the figure.

(a) Acceleration $= \dfrac{20 - 0}{40} = 0.5\ \text{m s}^{-2}$. On the last stage the gradient is $\dfrac{0 - 20}{30} = -\tfrac23$, so the deceleration is $\tfrac23 = 0.667\ \text{m s}^{-2}$ (3 s.f.).

(b) Distance $=$ area $= \tfrac12 \times 40 \times 20 + 120 \times 20 + \tfrac12 \times 30 \times 20 = 400 + 2400 + 300 = 3100$ m.

As a check, the trapezium formula with parallel sides $120$ and $40 + 120 + 30 = 190$ and height $20$ gives $\tfrac12(120 + 190) \times 20 = 3100$ m.

(c) Average speed $= \dfrac{3100}{190} = 16.3\ \text{m s}^{-1}$ (3 s.f.).
:::
:::

::: example Working backwards from the distance {#ex-find-v}
A car starts from rest and accelerates uniformly for $10$ s to a speed $V\ \text{m s}^{-1}$. It travels at $V$ for $30$ s and then decelerates uniformly to rest in $5$ s. The total distance is $1050$ m. Find $V$.
::: solution
The area under the velocity–time graph is

$$
\tfrac12 \times 10 \times V + 30V + \tfrac12 \times 5 \times V = 5V + 30V + 2.5V = 37.5V.
$$

This equals $1050$, so $V = \dfrac{1050}{37.5} = 28$. The top speed is $28\ \text{m s}^{-1}$.
:::
:::

::: quiz
A velocity–time graph is a horizontal line at $v = -3$ from $t = 0$ to $t = 4$. Which is true?
- [ ] The particle is at rest.
- [ ] The acceleration is $-3\ \text{m s}^{-2}$.
- [x] The displacement after $4$ s is $-12$ m and the distance travelled is $12$ m.
- [ ] The particle is slowing down.
::: solution
A horizontal line on a velocity–time graph means constant velocity, so the acceleration is $0$. The area is $4 \times (-3) = -12$, below the axis: the displacement is $-12$ m and the distance is $12$ m.
:::
:::

## When the velocity changes sign

When the graph crosses the $t$-axis the particle stops for an instant and turns round. This is where displacement and distance part company.

::: example A ball thrown upwards {#ex-ball-up}
A ball is thrown vertically upwards. Taking upwards as positive, its velocity after $t$ seconds is $v = 14.7 - 9.8t$ for $0 \le t \le 3$. (a) What is its acceleration? (b) When is it at the top of its flight? (c) Find its displacement after $3$ s and the total distance it travels in that time.
::: solution
(a) The graph of $v$ against $t$ is a straight line with gradient $-9.8$, so by [[#thm-vt-gradient]] the acceleration is $-9.8\ \text{m s}^{-2}$: $9.8\ \text{m s}^{-2}$ downwards, the acceleration due to gravity.

(b) At the top the ball is momentarily at rest: $14.7 - 9.8t = 0$ gives $t = 1.5$ s.

(c) From $t = 0$ to $1.5$ the graph is above the axis: a triangle of area $\tfrac12 \times 1.5 \times 14.7 = 11.025$. From $t = 1.5$ to $3$ it is below: $v(3) = 14.7 - 29.4 = -14.7$, a triangle of area $\tfrac12 \times 1.5 \times 14.7 = 11.025$, counted as $-11.025$.

Displacement after $3$ s $= 11.025 - 11.025 = 0$: the ball is back at the point of release. Distance travelled $= 11.025 + 11.025 = 22.05 \approx 22.1$ m: up $11.0$ m and down again.
:::
:::

::: widget plot
f: 14.7 - 9.8x
x: 0, 3.5
y: -20, 18
shade: 0, 3
hlines: 0
points: 1.5,0
caption: The velocity–time graph of the ball in [[#ex-ball-up]]. The shaded region above the axis (going up) and the one below (coming down) have equal areas, so the displacement after $3$ s is zero. The gradient is $-9.8$ everywhere, including at the top, where $v = 0$ but the acceleration is still $9.8\ \text{m s}^{-2}$ downwards.
:::

::: warning Zero velocity does not mean zero acceleration
At the top of its flight the ball's velocity is zero for an instant, but its acceleration is still $-9.8\ \text{m s}^{-2}$ — the gradient of the graph does not change there. If the acceleration were zero at that instant, the ball would stay at the top. Velocity and acceleration are different quantities: one can be zero while the other is not.
:::

::: intuition Reading graphs at a glance
On a displacement–time graph, look at the **slope** for velocity. On a velocity–time graph, look at the **slope** for acceleration and the **area** for displacement. One way to remember it: going down the list displacement → velocity → acceleration, you take gradients; going back up, you take areas. That is differentiation and integration, which [[mechanics/variable-acceleration]] uses directly.
:::

::: history
Around 1350 the French scholar Nicole Oresme represented a changing velocity by drawing vertical lines whose lengths showed the speed at each instant along a horizontal time line — an early velocity–time graph. He argued that the area of the figure represents the distance travelled, and used it to explain a rule already found by scholars at Merton College, Oxford: a body accelerating uniformly travels the same distance as one moving for the same time at its average (middle) speed. Galileo used the same picture nearly three centuries later in his study of falling bodies.
:::

## Where this leads

When the acceleration is constant, the velocity–time graph is a straight line and the area is a trapezium. Working out that area in general gives the five equations of motion in [[mechanics/suvat]]. When the acceleration varies, gradients become derivatives and areas become integrals: $v = \dfrac{ds}{dt}$, $a = \dfrac{dv}{dt}$ and $s = \int v\,dt$, as in [[mechanics/variable-acceleration]].

::: summary
- Displacement is signed position from a fixed origin; distance travelled is the total path length and is never negative.
- Average velocity $= \dfrac{\text{change in displacement}}{\text{time}}$; average speed $= \dfrac{\text{total distance}}{\text{total time}}$.
- Acceleration is the rate of change of velocity, in $\text{m s}^{-2}$.
- Gradient of a displacement–time graph = velocity.
- Gradient of a velocity–time graph = acceleration.
- Area under a velocity–time graph = displacement (areas below the axis negative); total area counted positive = distance.
- When $v = 0$ the particle is instantaneously at rest, but its acceleration need not be zero.
:::

## Exercises

::: exercise A lap of the track {level=1 check="5"}
A runner completes one lap of a $400$ m track in $80$ s, finishing where she started. Find her average speed in $\text{m s}^{-1}$. What is her average velocity?
::: solution
Average speed $= \dfrac{400}{80} = 5\ \text{m s}^{-1}$. She finishes at the start, so her displacement is $0$ and her average velocity is $0$.
:::
:::

::: exercise Velocity from two positions {level=1 check="5"}
A cyclist moving with constant velocity along a straight road is $10$ m from a post at $t = 0$ and $70$ m from it at $t = 12$ s, on the same side and moving away. Find the velocity.
::: solution
The displacement–time graph is a straight line, so the velocity is its gradient: $\dfrac{70 - 10}{12 - 0} = \dfrac{60}{12} = 5\ \text{m s}^{-1}$.
:::
:::

::: exercise Acceleration from a graph {level=1 check="2"}
A velocity–time graph is a straight line from $(0, 4)$ to $(6, 16)$, with $t$ in seconds and $v$ in $\text{m s}^{-1}$. Find the acceleration.
::: solution
Gradient $= \dfrac{16 - 4}{6 - 0} = 2$, so the acceleration is $2\ \text{m s}^{-2}$.
:::
:::

::: exercise Between two stations {level=2 check="1237.5"}
A tram starts from rest, accelerates uniformly to $15\ \text{m s}^{-1}$ in $20$ s, keeps this speed for $60$ s and then decelerates uniformly to rest in $25$ s. Find the distance, in metres, between the two stops.
::: solution
Area under the graph: $\tfrac12 \times 20 \times 15 + 60 \times 15 + \tfrac12 \times 25 \times 15 = 150 + 900 + 187.5 = 1237.5$ m.
:::
:::

::: exercise How long at top speed? {level=2 check="44"}
A car starts from rest and accelerates uniformly to $12\ \text{m s}^{-1}$ in $8$ s. It then travels at $12\ \text{m s}^{-1}$ for $T$ seconds before decelerating uniformly to rest in $4$ s. The total distance is $600$ m. Find $T$.
::: solution
Area: $\tfrac12 \times 8 \times 12 + 12T + \tfrac12 \times 4 \times 12 = 48 + 12T + 24 = 72 + 12T$. Setting $72 + 12T = 600$ gives $12T = 528$, so $T = 44$.
:::
:::

::: exercise There and back {level=2 check="22"}
A particle moves along a line at $3\ \text{m s}^{-1}$ for $4$ s, and then at $-2\ \text{m s}^{-1}$ for $5$ s. Sketch the velocity–time graph and find the final displacement and the total distance travelled (in metres).
::: solution
The graph is a rectangle of height $3$ and width $4$ above the axis, then one of height $2$ and width $5$ below. Displacement $= 3 \times 4 - 2 \times 5 = 12 - 10 = 2$ m. Distance $= 12 + 10 = 22$ m.
:::
:::

::: exercise The average speed of a round trip {level=2 check="48"}
A van drives from town A to town B at a constant $40\ \text{km h}^{-1}$ and returns along the same road at a constant $60\ \text{km h}^{-1}$. Show that its average speed for the round trip is $48\ \text{km h}^{-1}$, whatever the distance between the towns.
::: hint
Call the distance $d$ km and find the total time.
:::
::: solution
Let the distance be $d$ km. The times are $\dfrac{d}{40}$ and $\dfrac{d}{60}$ hours, so the total time is $\dfrac{3d + 2d}{120} = \dfrac{5d}{120} = \dfrac{d}{24}$ hours. The total distance is $2d$, so the average speed is $2d \div \dfrac{d}{24} = 48\ \text{km h}^{-1}$. The $d$ cancels, so the answer does not depend on the distance. (It is less than $50$, the average of the two speeds, because more time is spent at the slower speed.)
:::
:::

::: exercise Catching up {level=3 check="18"}
Car $A$ passes a stationary car $B$ at a constant $20\ \text{m s}^{-1}$. At that moment $B$ starts, accelerating uniformly at $2.5\ \text{m s}^{-2}$ until it reaches $30\ \text{m s}^{-1}$, and then continues at that speed. Using velocity–time graphs, find the time, in seconds after the start, at which $B$ draws level with $A$.
::: hint
First find when $B$ reaches $30\ \text{m s}^{-1}$ and how far each car has gone by then.
:::
::: solution
$B$ reaches $30\ \text{m s}^{-1}$ after $\dfrac{30}{2.5} = 12$ s. By then $B$ has travelled $\tfrac12 \times 12 \times 30 = 180$ m (triangle) and $A$ has travelled $20 \times 12 = 240$ m (rectangle). So $B$ is still $60$ m behind.

After that $B$ gains $30 - 20 = 10$ m every second, so it closes the gap in $6$ s. They are level at $t = 12 + 6 = 18$ s. Check: $A$ has gone $20 \times 18 = 360$ m and $B$ has gone $180 + 30 \times 6 = 360$ m.

(Could $B$ catch up during the first $12$ s? At time $t \le 12$, $B$ has gone $1.25t^2$ and $A$ has gone $20t$; $1.25t^2 = 20t$ gives $t = 16 > 12$, so no.)
:::
:::

::: exercise The mean speed rule {level=3}
A particle moves with constant acceleration, its velocity changing from $u$ to $v$ in time $t$, with $u, v \ge 0$. Use [[#thm-vt-area]] to prove that its displacement is $\tfrac12(u + v)t$, and hence that its average velocity is the mean of its initial and final velocities.
::: hint
What shape is the region under the graph?
:::
::: solution
With constant acceleration the velocity–time graph is a straight line from $(0, u)$ to $(t, v)$ ([[#thm-vt-gradient]]). The region under it, above the $t$-axis, is a trapezium with parallel vertical sides of lengths $u$ and $v$ a distance $t$ apart. By [[#thm-vt-area]] the displacement is its area, $\tfrac12(u + v)t$. The average velocity is displacement ÷ time $= \tfrac12(u + v)$, the mean of $u$ and $v$. This is the Merton rule from the history note, and it is one of the suvat equations of [[mechanics/suvat]].
:::
:::
