Push a heavy wardrobe gently and nothing happens. Push harder, and still nothing — until suddenly it lurches and starts to slide, after which it takes less effort to keep it moving. Put a book on a tray and tilt the tray slowly: the book stays put up to a certain angle, then slides off. Both experiences are about **friction**, the force that stops surfaces sliding over each other — and that also lets us walk, lets car tyres grip the road and keeps a ladder from slipping.

In this lesson we meet the standard model of friction, $F \le \mu R$, learn to resolve forces along and perpendicular to a slope, and solve problems on rough horizontal surfaces and inclined planes, including the angle at which an object starts to slide. We use $g = 9.8\ \text{m s}^{-2}$ throughout.

## The friction model

When two rough surfaces are pressed together, the contact force between them has two parts: the **normal reaction** $R$, perpendicular to the surfaces, and the **friction** $F$, along them.

::: definition Friction and the coefficient of friction {#def-friction}
**Friction** is the component of the contact force along the surfaces in contact. It acts in the direction that opposes sliding (or the tendency to slide) of one surface over the other. In the standard model there is a number $\mu \ge 0$, the **coefficient of friction** between the two surfaces, such that

$$
F \le \mu R.
$$ {#eq-friction}

While the object does not slide, $F$ takes whatever value up to $\mu R$ is needed to prevent sliding. When the object is on the point of sliding, the friction is **limiting** and the object is in **limiting equilibrium**: $F = \mu R$. Once the object slides, $F = \mu R$, opposing the motion.
:::

For a smooth surface $\mu = 0$. Typical values are about $0.1$ for steel on ice, $0.4$ for wood on wood, and $0.7$ to $1$ for a tyre on a dry road. The coefficient has no units: it is a ratio of two forces.

::: warning Friction is not always μR
$F = \mu R$ holds only when the object is sliding or about to slide. A wardrobe that is being pushed gently and does not move has friction *equal to the push*, which may be much less than $\mu R$. Always find out first whether the object moves: compare the force trying to cause sliding with the **maximum** friction $\mu R$. Also, $R$ is not always $mg$: on a slope, or when a force pulls at an angle, find $R$ by resolving perpendicular to the surface.
:::

::: example Will it slide? {#ex-will-it-slide}
A box of mass $5$ kg rests on a rough horizontal floor; the coefficient of friction is $0.3$. A horizontal force $P$ is applied. Find the friction and the acceleration when (a) $P = 10$ N and (b) $P = 20$ N.
::: solution
Vertically: $R = 5 \times 9.8 = 49$ N. The maximum friction is $\mu R = 0.3 \times 49 = 14.7$ N.

(a) $P = 10 < 14.7$, so friction can hold the box. It stays at rest with $F = 10$ N (equilibrium) and $a = 0$.

(b) $P = 20 > 14.7$, so the box slides and $F = 14.7$ N, opposing the motion. Newton's second law: $20 - 14.7 = 5a$, so $a = 1.06\ \text{m s}^{-2}$.
:::
:::

::: quiz
A $2$ kg block rests on a rough horizontal table with $\mu = 0.5$. A horizontal force of $6$ N acts on it. What is the friction force?
- [ ] $9.8$ N, since $\mu R = 0.5 \times 19.6$
- [x] $6$ N
- [ ] $3$ N
- [ ] $0$ N
::: solution
The maximum friction is $\mu R = 0.5 \times 19.6 = 9.8$ N. The push of $6$ N is less than that, so the block does not move and friction balances the push exactly: $F = 6$ N.
:::
:::

## Pulling at an angle

When a pulling force is not parallel to the surface, it changes the normal reaction too, and so it changes the maximum friction.

::: example Dragging a crate {#ex-drag-angle}
A crate of mass $10$ kg rests on rough horizontal ground, with $\mu = 0.4$. It is pulled by a rope inclined at $20^\circ$ above the horizontal. Find the tension that puts the crate on the point of sliding.
::: solution
Resolve vertically (no vertical acceleration): $R + T\sin 20^\circ = 98$, so $R = 98 - T\sin 20^\circ$.

Resolve horizontally, with limiting friction $F = \mu R$: $T\cos 20^\circ = 0.4(98 - T\sin 20^\circ)$.

So $T(\cos 20^\circ + 0.4\sin 20^\circ) = 39.2$ and

$$
T = \frac{39.2}{0.9397 + 0.1368} = \frac{39.2}{1.0765} = 36.4\ \text{N} \ (3\text{ s.f.}).
$$

A horizontal rope would need $\mu \times 98 = 39.2$ N. Pulling slightly upwards helps, because it reduces $R$ and so reduces the maximum friction.
:::
:::

## Resolving on an inclined plane

On a slope, the natural directions are **along** the plane and **perpendicular** to it: the motion is along the plane, and the normal reaction and friction lie in these directions. Only the weight has to be resolved.

::: theorem Components of the weight on a slope {#thm-resolve-weight}
For a particle of mass $m$ on a plane inclined at angle $\alpha$ to the horizontal, the weight $mg$ has

- a component $mg\sin\alpha$ down the line of greatest slope, and
- a component $mg\cos\alpha$ perpendicular to the plane, into it.
:::

::: proof
The weight acts vertically. The normal to the plane makes the same angle $\alpha$ with the vertical as the plane makes with the horizontal, because turning the horizontal line through $\alpha$ to the plane also turns the vertical through $\alpha$ to the normal. So the angle between the weight and the inward normal is $\alpha$, and the angle between the weight and the downward line of greatest slope is $90^\circ - \alpha$. The components are therefore

$$
mg\cos\alpha \ \text{(perpendicular)}, \qquad mg\cos(90^\circ - \alpha) = mg\sin\alpha \ \text{(along)}.
$$

Check the extreme cases: for a horizontal plane ($\alpha = 0$) the whole weight presses into the plane; for a vertical "plane" ($\alpha = 90^\circ$) the whole weight acts along it.
:::

::: widget projection
u: 3,-1.5
v: 0,-3
caption: The vector $\mathbf{u}$ points down a slope of angle about $26.6^\circ$; $\mathbf{v}$ is the weight. The projection of $\mathbf{v}$ onto $\mathbf{u}$ is the component of the weight down the slope, $mg\sin\alpha$, and the orthogonal part is the component into the slope, $mg\cos\alpha$. Drag $\mathbf{u}$ to make the slope steeper or shallower and watch the two components trade places.
:::

On a smooth slope, the only force along the plane is $mg\sin\alpha$, so $F = ma$ gives $a = g\sin\alpha$: the steeper the slope, the faster the acceleration, up to $g$ for a vertical drop. Galileo used gentle slopes to slow falling down enough to time it.

### Equilibrium on a rough slope

::: theorem When does a particle slide? {#thm-angle-friction}
A particle is placed at rest on a rough plane inclined at angle $\alpha$ to the horizontal, with coefficient of friction $\mu$, and no forces act on it except its weight and the contact force. It stays at rest if $\tan\alpha \le \mu$ and slides down if $\tan\alpha > \mu$. When $\tan\alpha = \mu$ it is in limiting equilibrium.
:::

::: proof
If the particle stays at rest, the forces balance. Perpendicular to the plane: $R = mg\cos\alpha$. Along the plane, friction must act up the slope and balance the component of the weight: $F = mg\sin\alpha$.

This is possible exactly when the required friction does not exceed the maximum, $F \le \mu R$:

$$
mg\sin\alpha \le \mu\, mg\cos\alpha \iff \tan\alpha \le \mu,
$$

dividing by $mg\cos\alpha > 0$ (for $0 \le \alpha < 90^\circ$). If $\tan\alpha > \mu$, even the largest possible friction cannot balance $mg\sin\alpha$, and the particle slides. Equality gives limiting equilibrium.
:::

This gives a neat way to measure $\mu$: tilt a board with a block on it slowly until the block just starts to slide, and measure the angle. Notice that the mass cancels: heavy and light blocks of the same material start to slide at the same angle.

::: theorem Sliding down a rough slope {#thm-slide-down}
A particle sliding **down** a rough plane inclined at $\alpha$, with coefficient of friction $\mu$ and no other forces, has acceleration

$$
a = g(\sin\alpha - \mu\cos\alpha)
$$

down the slope. A particle sliding **up** the plane (for instance after being pushed) has a deceleration of $g(\sin\alpha + \mu\cos\alpha)$.
:::

::: proof
Perpendicular to the plane there is no acceleration, so $R = mg\cos\alpha$; the particle is sliding, so $F = \mu R = \mu mg\cos\alpha$, opposing the motion.

Sliding down: friction acts up the plane. Down the plane is positive: $mg\sin\alpha - \mu mg\cos\alpha = ma$, so $a = g(\sin\alpha - \mu\cos\alpha)$.

Sliding up: both the weight component and friction act down the plane. Taking up the plane as positive, $-mg\sin\alpha - \mu mg\cos\alpha = ma$, so $a = -g(\sin\alpha + \mu\cos\alpha)$, a deceleration of $g(\sin\alpha + \mu\cos\alpha)$.
:::

::: widget plot
f: 9.8(sin(x*pi/180) - m*cos(x*pi/180))
sliders: m=0.4:0:1:0.05
x: 0, 90
y: -10, 10
hlines: 0
caption: The acceleration down the slope given by [[#thm-slide-down]], against the angle $\alpha$ in degrees, with $\mu$ on the slider. Where the curve is below zero the formula does not apply: friction is strong enough to hold the particle still, and its true acceleration is $0$. The curve crosses zero where $\tan\alpha = \mu$ — for $\mu = 0.4$ at about $21.8^\circ$. At $\alpha = 90^\circ$ it reaches $g$ whatever $\mu$ is, since a vertical wall cannot press on a falling particle.
:::

::: example Sliding down a ramp {#ex-ramp}
A parcel is released from rest on a ramp inclined at $30^\circ$ to the horizontal. The coefficient of friction is $0.2$. Show that the parcel slides, and find its speed after it has slid $5$ m.
::: solution
$\tan 30^\circ = 0.577 > 0.2$, so by [[#thm-angle-friction]] the parcel slides.

By [[#thm-slide-down]], $a = 9.8(\sin 30^\circ - 0.2\cos 30^\circ) = 9.8(0.5 - 0.1732) = 3.203\ \text{m s}^{-2}$.

From rest over $5$ m: $v^2 = 2 \times 3.203 \times 5 = 32.03$, so $v = 5.66\ \text{m s}^{-1}$ (3 s.f.).
:::
:::

::: example Up and back down {#ex-up-and-back}
A particle is projected up a rough plane inclined at $25^\circ$ with speed $8\ \text{m s}^{-1}$. The coefficient of friction is $0.3$. Find (a) how far up the plane it travels, (b) whether it then slides back, and if so (c) its speed when it returns to the starting point.
::: solution
(a) Going up, by [[#thm-slide-down]] the deceleration is

$$
9.8(\sin 25^\circ + 0.3\cos 25^\circ) = 9.8(0.4226 + 0.2719) = 6.806\ \text{m s}^{-2}.
$$

With $v^2 = u^2 + 2as$: $0 = 64 - 2 \times 6.806\, s$, so $s = 4.70$ m (3 s.f.).

(b) At the top it is momentarily at rest. $\tan 25^\circ = 0.466 > 0.3$, so by [[#thm-angle-friction]] it does not stay there: it slides back down.

(c) Coming down, friction now acts *up* the plane: $a = 9.8(\sin 25^\circ - 0.3\cos 25^\circ) = 9.8(0.4226 - 0.2719) = 1.477\ \text{m s}^{-2}$. Over $4.70$ m from rest: $v^2 = 2 \times 1.477 \times 4.702 = 13.89$, so $v = 3.73\ \text{m s}^{-1}$ (3 s.f.).

It comes back much more slowly than it left, because friction removed energy on both trips; compare the smooth case, where [[mechanics/suvat#thm-symmetry]] would give $8\ \text{m s}^{-1}$.
:::
:::

::: quiz
A block slides **up** a rough slope after being kicked. In which direction does the friction act?
- [ ] Up the slope, the same way as the motion.
- [x] Down the slope.
- [ ] Perpendicular to the slope.
- [ ] It depends on the mass of the block.
::: solution
Friction opposes the relative motion of the surfaces, so while the block slides up, friction acts down the slope, adding to the component of the weight. When the block slides back down, friction switches to act up the slope.
:::
:::

## Holding a particle on a slope

When a particle is held on a rough slope by an extra force, friction can help either way. If the force is too small, the particle tends to slide down and friction acts up the slope; if it is too large, the particle tends to slide up and friction acts down the slope. Between the two limits, the particle stays put.

::: example A range of forces {#ex-range}
A particle of mass $5$ kg rests on a rough plane inclined at $35^\circ$, with $\mu = 0.4$. A force $P$ acts on it up the line of greatest slope. Find the range of values of $P$ for which the particle stays in equilibrium.
::: solution
Perpendicular to the plane: $R = 5 \times 9.8\cos 35^\circ = 40.14$ N, so the maximum friction is $\mu R = 16.06$ N. The component of the weight down the plane is $49\sin 35^\circ = 28.11$ N.

**About to slide down** (smallest $P$; friction up the plane): $P + 16.06 = 28.11$, so $P = 12.0$ N.

**About to slide up** (largest $P$; friction down the plane): $P = 28.11 + 16.06 = 44.2$ N.

So the particle stays at rest for $12.0 \le P \le 44.2$ (in newtons, 3 s.f.).
:::
:::

## Friction and connected particles

::: example A block on a rough table {#ex-rough-table}
A block of mass $4$ kg on a rough horizontal table ($\mu = 0.25$) is connected by a light inextensible string over a smooth pulley at the edge of the table to a particle of mass $2$ kg hanging freely. The system is released from rest. Find the acceleration and the tension.
::: solution
For the block: $R = 4 \times 9.8 = 39.2$ N, so the maximum friction is $0.25 \times 39.2 = 9.8$ N. The hanging weight is $19.6$ N $> 9.8$ N, so the system moves, and friction on the block is $9.8$ N, opposing the motion.

Block (towards the pulley): $T - 9.8 = 4a$.

Particle (down): $19.6 - T = 2a$.

Adding: $9.8 = 6a$, so $a = 1.63\ \text{m s}^{-2}$ (3 s.f.), and $T = 2(9.8 - 1.633) = 16.3$ N (3 s.f.).
:::
:::

::: application Brakes and tyres
When a car brakes hard enough for its wheels to lock, the tyres slide on the road and the friction is $\mu R$ with $R = mg$, giving a deceleration of $\mu g$, independent of the car's mass. Accident investigators use this: from the length $d$ of the skid marks and a measured $\mu$, $v^2 = u^2 + 2as$ gives the speed at the start of the skid, $u = \sqrt{2\mu g d}$. Anti-lock brakes stop the wheels locking, because tyres that are still rolling grip better than tyres that are sliding — the "start-to-slide" friction is greater than the sliding friction, a refinement of the simple model.
:::

::: history
Leonardo da Vinci experimented with friction around 1500 and recorded in his notebooks that friction does not depend on the area of contact; his notes were not published. Guillaume Amontons rediscovered the rules and presented them to the French Academy of Sciences in 1699: friction is proportional to the load pressing the surfaces together and independent of the area of contact. Charles-Augustin de Coulomb studied friction systematically and in his prize essay of 1781 added that sliding friction hardly depends on the speed. The model $F \le \mu R$ of this lesson is often called Coulomb friction.
:::

## Where this leads

Friction appears again in [[mechanics/moments]], where a ladder leaning against a wall is held by friction at its foot, and the conditions for equilibrium include taking moments. The model $F \le \mu R$ is an approximation: engineers refine it with different coefficients for starting and sliding friction and for rolling resistance.

::: summary
- Friction acts along the surface, opposing sliding or the tendency to slide.
- Model: $F \le \mu R$; $F = \mu R$ only in limiting equilibrium or when sliding. Otherwise $F$ is whatever is needed for equilibrium.
- Find $R$ by resolving perpendicular to the surface — it equals $mg$ only on a horizontal surface with no other vertical forces.
- On a slope of angle $\alpha$ the weight has components $mg\sin\alpha$ down the slope and $mg\cos\alpha$ into it.
- A particle rests on a rough slope with no other forces iff $\tan\alpha \le \mu$.
- Sliding down: $a = g(\sin\alpha - \mu\cos\alpha)$; sliding up: deceleration $g(\sin\alpha + \mu\cos\alpha)$.
- Friction changes direction when the motion (or tendency to move) changes direction.
:::

## Exercises

::: exercise Maximum friction {level=1 check="39.2"}
A crate of mass $8$ kg rests on a rough horizontal floor with coefficient of friction $0.5$. Find the greatest friction force, in newtons, that the floor can exert on it.
::: solution
$R = 8 \times 9.8 = 78.4$ N, so the maximum friction is $\mu R = 0.5 \times 78.4 = 39.2$ N.
:::
:::

::: exercise Finding μ {level=1 check="0.4"}
A box of mass $6$ kg on a rough horizontal surface is on the point of sliding when it is pulled by a horizontal force of $23.52$ N. Find the coefficient of friction.
::: solution
Limiting equilibrium: $F = 23.52$ N and $R = 6 \times 9.8 = 58.8$ N, so $\mu = \dfrac{23.52}{58.8} = 0.4$.
:::
:::

::: exercise A gentle pull {level=1 check="12"}
A block of mass $4$ kg rests on a rough horizontal surface with $\mu = 0.5$. A horizontal force of $12$ N is applied. Does the block move? Find the friction force in newtons.
::: solution
Maximum friction $= 0.5 \times 4 \times 9.8 = 19.6$ N. Since $12 < 19.6$, the block stays at rest, and the friction is $12$ N, balancing the pull.
:::
:::

::: exercise Down a smooth slope {level=2 check="6.15"}
A particle is released from rest on a smooth plane inclined at $40^\circ$ to the horizontal. Find its speed after it has moved $3$ m down the plane, in $\text{m s}^{-1}$ to 3 significant figures.
::: solution
On a smooth plane $a = g\sin 40^\circ = 6.299\ \text{m s}^{-2}$. Then $v^2 = 2 \times 6.299 \times 3 = 37.80$, so $v = 6.15\ \text{m s}^{-1}$ (3 s.f.).
:::
:::

::: exercise Skid marks {level=2 check="29.2"}
A car travelling at $20\ \text{m s}^{-1}$ brakes so hard that its wheels lock. The coefficient of friction between tyres and road is $0.7$. Modelling the car as a particle, find the length of the skid, in metres to 3 significant figures.
::: solution
$R = mg$ and $F = 0.7mg$, so the deceleration is $0.7g = 6.86\ \text{m s}^{-2}$, whatever the mass. Then $0 = 400 - 2 \times 6.86\, s$, so $s = \dfrac{400}{13.72} = 29.2$ m (3 s.f.).
:::
:::

::: exercise On the point of slipping {level=2 check="0.364"}
A block rests on a rough plane inclined at $20^\circ$ to the horizontal and is on the point of slipping. Find the coefficient of friction, to 3 significant figures.
::: solution
By [[#thm-angle-friction]], limiting equilibrium means $\mu = \tan 20^\circ = 0.364$ (3 s.f.).
:::
:::

::: exercise Will it stay? {level=2}
A particle is placed at rest on a rough plane inclined at $25^\circ$, with $\mu = 0.5$. Does it stay at rest? Find the friction force on it if its mass is $2$ kg.
::: solution
$\tan 25^\circ = 0.466 < 0.5$, so by [[#thm-angle-friction]] it stays at rest. Friction balances the weight component along the plane: $F = 2 \times 9.8\sin 25^\circ = 8.28$ N (3 s.f.), less than the maximum $\mu R = 0.5 \times 19.6\cos 25^\circ = 8.88$ N.
:::
:::

::: exercise Up a rough slope by a pulley {level=3 check="2.59"}
A block $A$ of mass $3$ kg lies on a rough plane inclined at $30^\circ$, with $\mu = 0.25$. It is joined by a light inextensible string, running up the line of greatest slope and over a smooth pulley at the top of the plane, to a particle $B$ of mass $4$ kg hanging freely. The system is released from rest. Find the acceleration in $\text{m s}^{-2}$ to 3 significant figures, and the tension.
::: hint
Check first which way the system moves; then friction on $A$ acts down the plane.
:::
::: solution
$B$'s weight is $39.2$ N; the component of $A$'s weight down the plane is $3 \times 9.8 \times 0.5 = 14.7$ N, and the maximum friction is $0.25 \times 3 \times 9.8\cos 30^\circ = 6.365$ N. Since $39.2 > 14.7 + 6.365$, $B$ descends and $A$ moves up the plane, with friction $6.365$ N acting down the plane.

$A$ (up the plane): $T - 14.7 - 6.365 = 3a$.

$B$ (down): $39.2 - T = 4a$.

Adding: $39.2 - 21.065 = 7a$, so $a = \dfrac{18.135}{7} = 2.59\ \text{m s}^{-2}$ (3 s.f.), and $T = 4(9.8 - 2.591) = 28.8$ N (3 s.f.).
:::
:::

::: exercise The best angle to pull {level=3}
A block of mass $m$ on a rough horizontal floor, with coefficient of friction $\mu$, is pulled by a force $P$ at angle $\theta$ above the horizontal. Show that it is on the point of moving when $P(\cos\theta + \mu\sin\theta) = \mu mg$. Hence prove that the smallest force that can move the block is $\dfrac{\mu mg}{\sqrt{1 + \mu^2}}$, applied at the angle with $\tan\theta = \mu$.
::: hint
Write $\cos\theta + \mu\sin\theta$ in the form $\sqrt{1 + \mu^2}\cos(\theta - \lambda)$ as in [[trigonometry/addition-formulae]].
:::
::: solution
Vertically: $R = mg - P\sin\theta$. Horizontally, in limiting equilibrium: $P\cos\theta = \mu R = \mu(mg - P\sin\theta)$, so $P(\cos\theta + \mu\sin\theta) = \mu mg$.

Let $\lambda$ be the acute angle with $\tan\lambda = \mu$, so $\cos\lambda = \dfrac{1}{\sqrt{1 + \mu^2}}$ and $\sin\lambda = \dfrac{\mu}{\sqrt{1 + \mu^2}}$. Then

$$
\cos\theta + \mu\sin\theta = \sqrt{1 + \mu^2}\,(\cos\theta\cos\lambda + \sin\theta\sin\lambda) = \sqrt{1 + \mu^2}\cos(\theta - \lambda).
$$

So $P = \dfrac{\mu mg}{\sqrt{1 + \mu^2}\cos(\theta - \lambda)}$. This is smallest when $\cos(\theta - \lambda)$ is largest, that is $1$, at $\theta = \lambda$. The least force is $\dfrac{\mu mg}{\sqrt{1 + \mu^2}}$, applied at the angle $\theta$ with $\tan\theta = \mu$. (For $\mu = 0.4$ and $m = 10$ this is $36.40$ N at $21.8^\circ$, compared with $36.41$ N at $20^\circ$ in [[#ex-drag-angle]] — the minimum is very flat.)
:::
:::
