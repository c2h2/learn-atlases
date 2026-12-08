A basketball arcs towards the hoop; a stream of water curves out of a hose; a long-jumper takes off and lands several metres away. All three follow the same kind of path, a graceful curve that rises, levels off and falls. Galileo discovered what that curve is — a parabola — and the reason is surprisingly simple: the sideways motion and the up-and-down motion do not interfere with each other.

A **projectile** is anything thrown or launched that then moves freely under gravity. In this lesson we model projectiles as particles with no air resistance, split their motion into horizontal and vertical parts, and use the suvat equations of [[mechanics/suvat]] on each part separately. That gives formulas for the time of flight, the greatest height, the range and the equation of the path. We use $g = 9.8\ \text{m s}^{-2}$.

## Two motions at once

::: definition Projectile {#def-projectile}
A **projectile** is a particle that, after being given an initial velocity, moves under the action of its weight alone. If it is launched with speed $u$ at an angle $\alpha$ above the horizontal (the **angle of projection**), its initial velocity has

$$
\text{horizontal component } u\cos\alpha, \qquad \text{vertical component } u\sin\alpha.
$$ {#eq-components}
:::

The modelling assumptions are the usual ones: the projectile is a particle (no spin, no size), there is no air resistance, $g$ is constant, and the ground is horizontal unless stated otherwise. A projectile can also be given in vector form, with initial velocity $(u_x\mathbf{i} + u_y\mathbf{j})\ \text{m s}^{-1}$, where $\mathbf{i}$ is horizontal and $\mathbf{j}$ vertically upwards.

::: theorem Independence of horizontal and vertical motion {#thm-independence}
Take the point of projection as origin, $x$ horizontal and $y$ vertically upwards. A projectile launched with speed $u$ at angle $\alpha$ has, after time $t$,

$$
\begin{aligned}
&\text{horizontally:} && v_x = u\cos\alpha, && x = (u\cos\alpha)\,t, \\
&\text{vertically:} && v_y = u\sin\alpha - gt, && y = (u\sin\alpha)\,t - \tfrac12 gt^2.
\end{aligned}
$$ {#eq-projectile}
:::

::: proof
The only force on the projectile is its weight, $-mg\,\mathbf{j}$. By Newton's second law in vector form, $m\mathbf{a} = -mg\,\mathbf{j}$, so $\mathbf{a} = -g\,\mathbf{j}$: the horizontal component of acceleration is $0$ and the vertical component is $-g$. Each is constant, so the suvat equations apply to each component separately.

Horizontally, $a = 0$ and the initial velocity is $u\cos\alpha$: so $v_x = u\cos\alpha$ for all $t$, and $x = (u\cos\alpha)t$.

Vertically, $a = -g$ and the initial velocity is $u\sin\alpha$: by $v = u + at$ and $s = ut + \tfrac12 at^2$, $v_y = u\sin\alpha - gt$ and $y = (u\sin\alpha)t - \tfrac12 gt^2$.
:::

So horizontally the projectile moves at constant speed, and vertically it moves exactly like a ball thrown straight up with speed $u\sin\alpha$. The only link between the two motions is the time $t$, which is the same for both. A ball dropped and a ball fired horizontally from the same height at the same moment hit level ground together.

::: widget parametric
fx: u*cos(a*pi/180)*t
fy: u*sin(a*pi/180)*t - 4.9t^2
sliders: u=20:5:25:1; a=45:5:85:5
t: 0, 4.2
x: 0, 65
y: -5, 32
equal: true
caption: The path of a projectile launched at $u\ \text{m s}^{-1}$ at $a$ degrees. Run the time slider and watch the velocity arrow: its horizontal part never changes, while its vertical part shrinks to zero at the top and then grows downwards. The ground is the line $y = 0$; the curve below it shows where the particle would go if the ground were not there. Compare $a = 30$ with $a = 60$: same range.
:::

::: warning The horizontal acceleration is zero
In projectile questions the suvat equations are used twice, with different numbers. Horizontally $a = 0$, so $s = ut$ and nothing more; vertically $a = -g$. The two most common mistakes are using the full speed $u$ instead of the component $u\cos\alpha$ or $u\sin\alpha$, and saying the velocity at the highest point is zero. At the top only the **vertical** component is zero; the projectile is still moving horizontally at $u\cos\alpha$.
:::

## Projected horizontally

The simplest case is $\alpha = 0$: a ball rolling off a table or a stone thrown horizontally from a cliff. Then the initial vertical velocity is zero and the vertical motion is a fall from rest.

::: example Rolling off a table {#ex-table}
A marble rolls off the edge of a horizontal table $1.225$ m high with speed $3\ \text{m s}^{-1}$. Find (a) the time it takes to reach the floor, (b) how far from the foot of the table it lands, (c) its speed and direction as it hits the floor.
::: solution
Take down as positive for the vertical motion.

(a) Vertically: $u = 0$, $a = 9.8$, $s = 1.225$. From $s = \tfrac12 at^2$: $1.225 = 4.9t^2$, so $t^2 = 0.25$ and $t = 0.5$ s.

(b) Horizontally: constant $3\ \text{m s}^{-1}$ for $0.5$ s, so $x = 1.5$ m.

(c) At landing, $v_x = 3$ and $v_y = 9.8 \times 0.5 = 4.9$ (downwards). The speed is $\sqrt{3^2 + 4.9^2} = \sqrt{33.01} = 5.75\ \text{m s}^{-1}$ (3 s.f.), at an angle $\arctan\dfrac{4.9}{3} = 58.5^\circ$ below the horizontal.
:::
:::

::: quiz
A stone is thrown horizontally from a cliff at $10\ \text{m s}^{-1}$, and at the same moment another stone is dropped from rest beside it. Which lands first?
- [ ] The thrown stone.
- [ ] The dropped stone.
- [x] They land at the same time.
- [ ] It depends on their masses.
::: solution
Both have initial vertical velocity $0$ and vertical acceleration $g$, so their vertical motions are identical and they reach the ground together. The thrown one simply lands further from the cliff.
:::
:::

## Time of flight, greatest height and range

For a projectile launched from level ground and landing on the same level, three quantities have neat formulas.

::: theorem Flight on level ground {#thm-flight}
A projectile launched from horizontal ground with speed $u$ at angle $\alpha$ lands again on the ground after the **time of flight** $T$, reaches a **greatest height** $H$ and lands at a horizontal distance $R$, the **range**, where

$$
T = \frac{2u\sin\alpha}{g}, \qquad H = \frac{u^2\sin^2\alpha}{2g}, \qquad R = \frac{u^2\sin 2\alpha}{g}.
$$ {#eq-range}
:::

::: proof
**Time of flight.** The projectile lands when $y = 0$: $(u\sin\alpha)t - \tfrac12 gt^2 = t\left(u\sin\alpha - \tfrac12 gt\right) = 0$, so $t = 0$ (launch) or $t = \dfrac{2u\sin\alpha}{g}$.

**Greatest height.** At the top $v_y = 0$. Vertically, $v^2 = u^2 + 2as$ gives $0 = u^2\sin^2\alpha - 2gH$, so $H = \dfrac{u^2\sin^2\alpha}{2g}$.

**Range.** Horizontally the speed is constant, so

$$
R = u\cos\alpha \times T = \frac{2u^2\sin\alpha\cos\alpha}{g} = \frac{u^2\sin 2\alpha}{g},
$$

using the double-angle formula $\sin 2\alpha = 2\sin\alpha\cos\alpha$ from [[trigonometry/addition-formulae]].
:::

These formulas are worth deriving rather than memorising: exam questions often change the situation (a launch from a cliff, a target at a different height) and then the formulas no longer apply, while the method of [[#thm-independence]] always does.

::: corollary Maximum range and complementary angles {#cor-max-range}
For a given launch speed $u$ on level ground, the range is greatest when $\alpha = 45^\circ$, and the maximum range is $\dfrac{u^2}{g}$. Two angles that add up to $90^\circ$ give the same range.
:::

::: proof
$R = \dfrac{u^2\sin 2\alpha}{g}$ and $\sin 2\alpha \le 1$, with equality exactly when $2\alpha = 90^\circ$, that is $\alpha = 45^\circ$. Then $R = \dfrac{u^2}{g}$.

If $\beta = 90^\circ - \alpha$, then $\sin 2\beta = \sin(180^\circ - 2\alpha) = \sin 2\alpha$, so the two ranges are equal. The steeper launch goes higher and stays in the air longer, but moves more slowly sideways; the two effects exactly compensate.
:::

::: widget plot
f: u^2*sin(2x*pi/180)/9.8
sliders: u=20:5:30:1
x: 0, 90
y: 0, 95
vlines: 45
caption: The range $R = \dfrac{u^2\sin 2\alpha}{g}$ in metres against the angle of projection $\alpha$ in degrees. The graph is symmetric about $45^\circ$, where it peaks at $\dfrac{u^2}{g}$: angles of $30^\circ$ and $60^\circ$, or $20^\circ$ and $70^\circ$, give equal ranges. Doubling $u$ multiplies every range by $4$.
:::

::: example A kicked ball {#ex-kick}
A ball is kicked from level ground with speed $25\ \text{m s}^{-1}$ at an angle $\alpha$ above the horizontal, where $\tan\alpha = \tfrac34$. Find the greatest height, the time of flight and the range.
::: solution
From $\tan\alpha = \tfrac34$, a $3$–$4$–$5$ triangle gives $\sin\alpha = \tfrac35$ and $\cos\alpha = \tfrac45$. The initial velocity components are $25 \times \tfrac45 = 20\ \text{m s}^{-1}$ horizontally and $25 \times \tfrac35 = 15\ \text{m s}^{-1}$ vertically.

Greatest height: $0 = 15^2 - 2 \times 9.8 \times H$, so $H = \dfrac{225}{19.6} = 11.5$ m (3 s.f.).

Time of flight: $0 = 15t - 4.9t^2$, so $t = \dfrac{15}{4.9} = 3.06$ s (3 s.f.).

Range: $20 \times \dfrac{15}{4.9} = 61.2$ m (3 s.f.). Check with [[#eq-range]]: $\dfrac{625 \times 2 \times \frac35 \times \frac45}{9.8} = \dfrac{600}{9.8} = 61.2$. ✓
:::
:::

::: example Choosing the angle {#ex-angle}
A footballer can kick a ball at $20\ \text{m s}^{-1}$. At what angles must she kick it so that it lands $30$ m away on level ground?
::: solution
$R = \dfrac{u^2\sin 2\alpha}{g}$ gives $30 = \dfrac{400\sin 2\alpha}{9.8}$, so $\sin 2\alpha = \dfrac{294}{400} = 0.735$.

In the range $0^\circ < 2\alpha < 180^\circ$ there are two solutions: $2\alpha = 47.3^\circ$ or $2\alpha = 180^\circ - 47.3^\circ = 132.7^\circ$. So $\alpha = 23.7^\circ$ or $\alpha = 66.3^\circ$ (to 3 s.f.) — complementary angles, as [[#cor-max-range]] predicts. The low kick arrives sooner; the high one gives defenders longer to get there.
:::
:::

## Launched from a height

When the launch point and the landing point are at different heights, the formulas of [[#thm-flight]] no longer apply. Go back to [[#thm-independence]], find the time from the vertical motion, and use it in the horizontal motion.

::: example From a cliff top {#ex-cliff}
A stone is thrown from the top of a cliff $40$ m above the sea, with speed $14\ \text{m s}^{-1}$ at $30^\circ$ above the horizontal. Find how long it takes to reach the sea and how far from the foot of the cliff it lands.
::: solution
Components: $14\cos 30^\circ = 12.12\ \text{m s}^{-1}$ horizontally, $14\sin 30^\circ = 7\ \text{m s}^{-1}$ vertically.

Vertically, with up positive and the origin at the cliff top, the sea is at $y = -40$:

$$
-40 = 7t - 4.9t^2 \quad\Rightarrow\quad 4.9t^2 - 7t - 40 = 0.
$$

$$
t = \frac{7 \pm \sqrt{49 + 784}}{9.8} = \frac{7 \pm 28.86}{9.8},
$$

so $t = 3.66$ s (3 s.f.), rejecting the negative root.

Horizontally: $x = 12.12 \times 3.659 = 44.4$ m (3 s.f.) from the foot of the cliff.
:::
:::

### Projectiles in vector form

The two lines of [[#eq-projectile]] can be written as one vector equation. With $\mathbf{i}$ horizontal and $\mathbf{j}$ vertically upwards, the acceleration is $\mathbf{g} = -9.8\mathbf{j}$, and a projectile that starts at position $\mathbf{r}_0$ with velocity $\mathbf{u}$ has, after time $t$,

$$
\mathbf{v} = \mathbf{u} + \mathbf{g}t, \qquad \mathbf{r} = \mathbf{r}_0 + \mathbf{u}t + \tfrac12\mathbf{g}t^2.
$$

These are the suvat equations with vectors in place of numbers. Read off the $\mathbf{i}$ and $\mathbf{j}$ components and you are back to the two separate motions. Questions set in vector form usually give the initial velocity as components directly, so no angle needs to be resolved. If an angle is needed at the end — for the direction of motion at some instant — it comes from the components of $\mathbf{v}$, as $\arctan\dfrac{v_y}{v_x}$.

::: example A ball struck in vector form {#ex-vector}
A ball is struck from a point $1$ m above horizontal ground, with initial velocity $(12\mathbf{i} + 9.8\mathbf{j})\ \text{m s}^{-1}$. Take the origin on the ground directly below the point of striking. Find (a) the position vector of the ball after $1.5$ s, (b) the time at which it hits the ground, and (c) its speed at that moment.
::: solution
Here $\mathbf{r}_0 = \mathbf{j}$, $\mathbf{u} = 12\mathbf{i} + 9.8\mathbf{j}$ and $\mathbf{g} = -9.8\mathbf{j}$, so

$$
\mathbf{r} = 12t\,\mathbf{i} + \left(1 + 9.8t - 4.9t^2\right)\mathbf{j}.
$$

(a) At $t = 1.5$: $\mathbf{r} = 18\mathbf{i} + (1 + 14.7 - 11.025)\mathbf{j} = (18\mathbf{i} + 4.675\mathbf{j})$ m. The ball is $18$ m along and about $4.7$ m up.

(b) It hits the ground when the $\mathbf{j}$-component is zero: $4.9t^2 - 9.8t - 1 = 0$, so

$$
t = \frac{9.8 + \sqrt{96.04 + 19.6}}{9.8} = \frac{9.8 + 10.754}{9.8} = 2.10 \text{ s (3 s.f.)},
$$

taking the positive root. It lands $12 \times 2.097 = 25.2$ m from the origin.

(c) $\mathbf{v} = 12\mathbf{i} + (9.8 - 9.8t)\mathbf{j} = 12\mathbf{i} - 10.75\mathbf{j}$ at landing, so the speed is $\sqrt{144 + 115.6} = 16.1\ \text{m s}^{-1}$ (3 s.f.). As a check, the vertical speed at landing, $10.75$, is a little more than the $9.8$ it started with, because the ball lands $1$ m below its starting height.
:::
:::

## The path is a parabola

::: theorem The equation of the path {#thm-path}
A projectile launched from the origin with speed $u$ at angle $\alpha$ moves along the curve

$$
y = x\tan\alpha - \frac{gx^2}{2u^2\cos^2\alpha} = x\tan\alpha - \frac{gx^2}{2u^2}\left(1 + \tan^2\alpha\right),
$$ {#eq-path}

which is a parabola, symmetric about the vertical line through its highest point.
:::

::: proof
From [[#thm-independence]], $x = (u\cos\alpha)t$, so $t = \dfrac{x}{u\cos\alpha}$ (for $\alpha \ne 90^\circ$). Substituting into $y = (u\sin\alpha)t - \tfrac12 gt^2$ eliminates $t$:

$$
y = u\sin\alpha \cdot \frac{x}{u\cos\alpha} - \frac{g}{2}\cdot\frac{x^2}{u^2\cos^2\alpha} = x\tan\alpha - \frac{gx^2}{2u^2\cos^2\alpha}.
$$

The second form uses $\dfrac{1}{\cos^2\alpha} = \sec^2\alpha = 1 + \tan^2\alpha$ ([[trigonometry/trig-identities]]). The right-hand side is a quadratic in $x$ with negative $x^2$ coefficient, so the path is an upside-down parabola, symmetric about the vertical line through its vertex.
:::

This is the method of [[differentiation/implicit-and-parametric]] in reverse: the motion is a parametric curve with parameter $t$, and eliminating $t$ gives its Cartesian equation. The second form is useful when the angle is unknown, because it is a quadratic in $\tan\alpha$.

::: example Clearing a wall {#ex-wall}
The ball in [[#ex-kick]] ($u = 25$, $\tan\alpha = \tfrac34$) is kicked towards a wall $3$ m high, $20$ m away. Does it clear the wall?
::: solution
At $x = 20$, by [[#eq-path]]:

$$
y = 20 \times \tfrac34 - \frac{9.8 \times 400}{2 \times 625}\left(1 + \tfrac{9}{16}\right) = 15 - 3.136 \times 1.5625 = 15 - 4.9 = 10.1 \text{ m}.
$$

The ball passes over the wall at a height of about $10.1$ m, clearing it by $7.1$ m.

(Directly: the ball reaches $x = 20$ when $t = \frac{20}{20} = 1$ s, and then $y = 15 \times 1 - 4.9 \times 1^2 = 10.1$ m.)
:::
:::

::: quiz
At the highest point of a projectile's path, launched at $20\ \text{m s}^{-1}$ at $60^\circ$ above the horizontal, what is its speed?
- [ ] $0\ \text{m s}^{-1}$
- [x] $10\ \text{m s}^{-1}$
- [ ] $17.3\ \text{m s}^{-1}$
- [ ] $20\ \text{m s}^{-1}$
::: solution
At the top the vertical component is zero, and the horizontal component never changes: $20\cos 60^\circ = 10\ \text{m s}^{-1}$. That is the speed at the top — the slowest point of the flight.
:::
:::

::: remark How good is the projectile model?
The model ignores air resistance, spin and the size of the object, and assumes $g$ is constant and the ground flat. For a heavy, slow object over a short distance — a shot put, a ball rolled off a table — the predictions are close to reality. For a light or fast object the real path is shorter and lower than predicted, and no longer symmetric: it comes down more steeply than it went up. Over very long distances, such as artillery shells, the curvature and rotation of the Earth matter too.
:::

::: application Sport and air resistance
In many sports the no-air-resistance model gives the right shape but the wrong numbers. A shot put is heavy and slow, so the model is good; but the best angle for a shot put is less than $45^\circ$, because the shot is released above the ground (about $2$ m up) and because athletes can push harder at lower angles. A golf ball, by contrast, is strongly affected by the air: backspin creates lift, and the best drives leave the club at much lower angles than $45^\circ$. A refined model adds drag and lift forces, and the equations then have to be solved numerically.
:::

::: history
For centuries people believed, following Aristotle, that a cannonball flew in a straight line until its "impetus" ran out and then fell straight down. Niccolò Tartaglia's book on gunnery, *Nova Scientia* (1537), argued that no part of the path is truly straight and that the greatest range is obtained at an elevation of $45^\circ$. In *Two New Sciences* (1638) Galileo Galilei combined a uniform horizontal motion with a uniformly accelerated vertical one and proved that the path is a parabola. He also showed that elevations equally above and below $45^\circ$ give equal ranges.
:::

## Where this leads

Projectile problems in vector form, with $\mathbf{r} = \mathbf{u}t + \tfrac12\mathbf{g}t^2$, lead into [[mechanics/variable-acceleration]], where the acceleration is not constant and position, velocity and acceleration are linked by differentiation and integration of vectors. The parabolic path is an example of a curve given parametrically, studied in [[differentiation/implicit-and-parametric]].

::: summary
- A projectile moves under gravity alone; resolve the initial velocity into $u\cos\alpha$ horizontally and $u\sin\alpha$ vertically.
- Horizontal motion: constant velocity, $x = (u\cos\alpha)t$. Vertical motion: constant acceleration $-g$, $y = (u\sin\alpha)t - \frac12 gt^2$. The time $t$ links them.
- On level ground: $T = \dfrac{2u\sin\alpha}{g}$, $H = \dfrac{u^2\sin^2\alpha}{2g}$, $R = \dfrac{u^2\sin 2\alpha}{g}$.
- Maximum range $\dfrac{u^2}{g}$ at $45^\circ$; complementary angles give equal ranges.
- At the highest point the vertical velocity is zero but the horizontal velocity is not.
- The path is the parabola $y = x\tan\alpha - \dfrac{gx^2}{2u^2}(1 + \tan^2\alpha)$.
- When launch and landing heights differ, find $t$ from the vertical motion (often a quadratic) and use it horizontally.
:::

## Exercises

::: exercise Off a cliff {level=1 check="10"}
A stone is thrown horizontally at $5\ \text{m s}^{-1}$ from the top of a cliff $19.6$ m high. How far from the foot of the cliff does it land, in metres?
::: solution
Vertically: $19.6 = 4.9t^2$, so $t^2 = 4$ and $t = 2$ s. Horizontally: $x = 5 \times 2 = 10$ m.
:::
:::

::: exercise Time to the top {level=1 check="2.65"}
A ball is projected at $30\ \text{m s}^{-1}$ at $60^\circ$ above the horizontal. Find its horizontal velocity component and the time it takes to reach its highest point, in seconds to 3 significant figures.
::: solution
Horizontal component: $30\cos 60^\circ = 15\ \text{m s}^{-1}$. Vertical component: $30\sin 60^\circ = 25.98\ \text{m s}^{-1}$. At the top $v_y = 0$: $0 = 25.98 - 9.8t$, so $t = 2.65$ s (3 s.f.).
:::
:::

::: exercise How high? {level=1 check="2.5"}
A particle is projected from level ground at $14\ \text{m s}^{-1}$ at $30^\circ$ above the horizontal. Find its greatest height above the ground, in metres.
::: solution
Vertical component: $14\sin 30^\circ = 7\ \text{m s}^{-1}$. $H = \dfrac{7^2}{2 \times 9.8} = \dfrac{49}{19.6} = 2.5$ m.
:::
:::

::: exercise The best range {level=2 check="40.8"}
What is the greatest range, on level ground, of a ball that can be thrown at $20\ \text{m s}^{-1}$? Give your answer in metres to 3 significant figures.
::: solution
By [[#cor-max-range]], at $45^\circ$ the range is $\dfrac{u^2}{g} = \dfrac{400}{9.8} = 40.8$ m (3 s.f.).
:::
:::

::: exercise Two angles {level=2 check="19.9"}
Show that a projectile launched at $15\ \text{m s}^{-1}$ has the same range on level ground at $30^\circ$ as at $60^\circ$, and find that range in metres to 3 significant figures.
::: solution
$\sin(2 \times 30^\circ) = \sin 60^\circ$ and $\sin(2 \times 60^\circ) = \sin 120^\circ = \sin 60^\circ$, so the ranges are equal. $R = \dfrac{225\sin 60^\circ}{9.8} = \dfrac{225 \times 0.8660}{9.8} = 19.9$ m (3 s.f.).
:::
:::

::: exercise Speed after two seconds {level=2 check="20.5"}
A ball is kicked with initial velocity $(20\mathbf{i} + 15\mathbf{j})\ \text{m s}^{-1}$, where $\mathbf{i}$ is horizontal and $\mathbf{j}$ vertically upwards. Find its velocity after $2$ s, and its speed then, in $\text{m s}^{-1}$ to 3 significant figures. Is it rising or falling?
::: solution
$\mathbf{v} = 20\mathbf{i} + (15 - 9.8 \times 2)\mathbf{j} = (20\mathbf{i} - 4.6\mathbf{j})\ \text{m s}^{-1}$. Speed: $\sqrt{400 + 21.16} = \sqrt{421.16} = 20.5\ \text{m s}^{-1}$ (3 s.f.). The vertical component is negative, so the ball is falling (it passed its highest point at $t = \frac{15}{9.8} = 1.53$ s).
:::
:::

::: exercise Hitting a target {level=2}
A projectile is fired at $21\ \text{m s}^{-1}$ from level ground at a target $36$ m away on the same level. Find the two possible angles of projection, and show that their tangents are $\tfrac12$ and $2$.
::: solution
$36 = \dfrac{441\sin 2\alpha}{9.8}$, so $\sin 2\alpha = \dfrac{352.8}{441} = 0.8$. Then $2\alpha = 53.13^\circ$ or $126.87^\circ$, so $\alpha = 26.6^\circ$ or $63.4^\circ$.

Using $\sin 2\alpha = \dfrac{2\tan\alpha}{1 + \tan^2\alpha} = 0.8$: $2\tan\alpha = 0.8 + 0.8\tan^2\alpha$, i.e. $0.8\tan^2\alpha - 2\tan\alpha + 0.8 = 0$, or $2\tan^2\alpha - 5\tan\alpha + 2 = 0$, so $(2\tan\alpha - 1)(\tan\alpha - 2) = 0$ and $\tan\alpha = \tfrac12$ or $2$.
:::
:::

::: exercise Landing at 45° {level=3 check="10"}
A ball is thrown horizontally from the top of a tower and lands on the horizontal ground $20$ m from the foot of the tower, moving at $45^\circ$ to the horizontal. Find the speed of projection and the height of the tower, in metres.
::: hint
Landing at $45^\circ$ means the vertical and horizontal components of velocity are equal at that moment.
:::
::: solution
Let the speed of projection be $u$. The ball takes $t = \dfrac{20}{u}$ to cover $20$ m horizontally. At landing its vertical velocity is $gt = \dfrac{20g}{u}$, and landing at $45^\circ$ means this equals $u$: $u^2 = 20g = 196$, so $u = 14\ \text{m s}^{-1}$.

Then $t = \dfrac{20}{14} = \dfrac{10}{7}$ s and the height is $\tfrac12 gt^2 = 4.9 \times \dfrac{100}{49} = 10$ m.
:::
:::

::: exercise Range and height {level=3}
A projectile is launched from level ground at angle $\alpha$. Prove that its range $R$ and greatest height $H$ satisfy $R\tan\alpha = 4H$. Deduce the angle at which the range is exactly four times the greatest height.
::: hint
Use the formulas of [[#thm-flight]] with $\sin 2\alpha = 2\sin\alpha\cos\alpha$.
:::
::: solution
$R\tan\alpha = \dfrac{2u^2\sin\alpha\cos\alpha}{g}\cdot\dfrac{\sin\alpha}{\cos\alpha} = \dfrac{2u^2\sin^2\alpha}{g} = 4 \cdot \dfrac{u^2\sin^2\alpha}{2g} = 4H$.

So $R = 4H$ exactly when $\tan\alpha = 1$, that is $\alpha = 45^\circ$ — the angle of maximum range.
:::
:::
