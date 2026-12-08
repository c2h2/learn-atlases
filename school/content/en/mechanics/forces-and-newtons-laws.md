Why does a car need its engine running to keep going at a steady speed on a flat road, while a spacecraft coasts for years with its engines off? Why do you feel heavier in a lift as it starts going up? Why does a heavier weight on one side of a pulley pull the lighter one up — and how fast? The answers all come from three short laws published by Isaac Newton in 1687, which connect the motion of the previous chapters with its causes: **forces**.

In this lesson we name the forces that appear in mechanics problems, state Newton's three laws of motion, and use the second law, $F = ma$, to solve problems about cars, lifts, trains, and particles connected by strings over pulleys. As always, $g = 9.8\ \text{m s}^{-2}$.

## Forces

::: definition Force {#def-force}
A **force** is a push or a pull on an object. It is a vector quantity, with a magnitude measured in **newtons** (N) and a direction. The **resultant** of several forces acting on a particle is their vector sum: the single force that has the same effect as all of them together.
:::

The forces you will meet most often are:

- **Weight** $W = mg$, acting vertically downwards ([[mechanics/units-and-modelling#def-weight]]).
- **Normal reaction** $R$ (or $N$): the push of a surface on an object resting on it, at right angles to the surface. It is as large as it needs to be to stop the object sinking into the surface.
- **Tension** $T$: the pull of a taut string or rope, acting along the string, away from the object it is attached to. A rod can be in tension too, or can push, when the force is called a **thrust** or **compression**.
- **Friction** $F$: a force along a rough surface opposing sliding ([[mechanics/friction]]).
- **Resistance**: air resistance or other forces opposing motion, often given as a constant in exam questions.
- **Driving force**: the forward force produced by an engine (strictly, the friction of the road on the driving wheels).

The first step in every problem is a **force diagram**: a sketch of the object with every force acting *on it* drawn as an arrow and labelled. Forces the object exerts on other things do not belong on its diagram.

## Newton's laws of motion

::: axiom Newton's first law {#ax-first}
A particle remains at rest, or continues to move in a straight line with constant velocity, unless a resultant force acts on it.
:::

So constant velocity needs *no* resultant force. The car on a flat road needs its engine only to balance air resistance and other resistances; in space there is almost nothing to balance, so the spacecraft coasts. A particle with zero resultant force is said to be in **equilibrium**.

::: axiom Newton's second law {#ax-second}
The resultant force on a particle equals its mass times its acceleration:

$$
\mathbf{F} = m\mathbf{a}.
$$ {#eq-fma}

The acceleration is in the direction of the resultant force. With $m$ in kg and $a$ in $\text{m s}^{-2}$, $F$ is in newtons; this is how the newton is defined.
:::

::: axiom Newton's third law {#ax-third}
If a body $A$ exerts a force on a body $B$, then $B$ exerts a force on $A$ that is equal in magnitude and opposite in direction.
:::

These are laws of nature, not theorems: they cannot be proved from anything simpler, only tested against experiment, and for everyday speeds they have passed every test for more than three centuries. (They need correcting only at speeds near the speed of light, or for atoms and smaller.) The first law is the special case $\mathbf{F} = \mathbf{0}$ of the second: zero resultant force means zero acceleration, so the velocity is constant.

::: warning Third-law pairs act on different bodies
A book lies on a table. Its weight (the Earth pulling it down) and the normal reaction (the table pushing it up) are equal and opposite — but they are **not** a third-law pair. They act on the *same* body, and they are equal because the book is in equilibrium (first law). The third-law partner of the book's weight is the book pulling the *Earth* upwards; the partner of the normal reaction is the book pushing down on the table. If the table is in a lift that accelerates upwards, the weight and the normal reaction are no longer equal, but each third-law pair still is.
:::

### Using F = ma in a line

To apply the second law along a line: draw the force diagram, choose the positive direction (usually the direction of the acceleration), and write

$$
\text{(sum of forces in the positive direction)} - \text{(sum of forces in the opposite direction)} = ma.
$$

::: example A car on a level road {#ex-car}
A car of mass $1200$ kg moves along a straight horizontal road. The engine produces a driving force of $3000$ N, and the total resistance to motion is $600$ N. Find the acceleration. How long does it take the car to reach $20\ \text{m s}^{-1}$ from $5\ \text{m s}^{-1}$?
::: solution
Vertically, the weight and the normal reaction balance, since the car does not move up or down. Horizontally, taking the direction of motion as positive:

$$
3000 - 600 = 1200a \quad\Rightarrow\quad a = \frac{2400}{1200} = 2\ \text{m s}^{-2}.
$$

The resultant force is constant, so the acceleration is constant and suvat applies: $v = u + at$ gives $20 = 5 + 2t$, so $t = 7.5$ s.
:::
:::

::: quiz
A $4$ kg particle moves in a straight line at a constant $3\ \text{m s}^{-1}$. What is the resultant force on it?
- [ ] $12$ N
- [ ] $39.2$ N
- [x] $0$ N
- [ ] $1.33$ N
::: solution
Constant velocity means zero acceleration, so by Newton's first (or second) law the resultant force is $0$. There can be forces acting — weight, reaction, a driving force and resistance — but they balance.
:::
:::

## Lifts and apparent weight

What you feel as your weight is really the push of the floor on your feet. In an accelerating lift that push changes.

::: theorem The normal reaction in a lift {#thm-lift}
A person of mass $m$ stands on the floor of a lift that has upward acceleration $a$ (negative if the acceleration is downwards). The normal reaction of the floor on the person is

$$
R = m(g + a).
$$

In particular $R > mg$ while the lift accelerates upwards, $R < mg$ while it accelerates downwards, and $R = mg$ when it moves with constant velocity.
:::

::: proof
The forces on the person are the weight $mg$ downwards and the normal reaction $R$ upwards. Taking up as positive, Newton's second law gives $R - mg = ma$, so $R = mg + ma = m(g + a)$. The three cases follow from the sign of $a$. By the third law the person pushes down on the floor with the same force $R$, which is what bathroom scales on the floor would read.
:::

Note that it is the *acceleration* that matters, not the direction of motion. A lift moving upwards but slowing down to stop has a downward acceleration, so you feel lighter. If the cable snapped, the lift and the person would both accelerate downwards at $g$, giving $R = m(g - g) = 0$: the person would feel weightless, as astronauts in orbit do.

::: example A lift and its passenger {#ex-lift}
A lift of mass $500$ kg carries one passenger of mass $70$ kg. It is pulled up by a cable and accelerates upwards at $0.5\ \text{m s}^{-2}$. Find (a) the tension in the cable and (b) the normal reaction of the floor on the passenger.
::: solution
(a) Treat the lift and passenger as one particle of mass $570$ kg. The forces on it are the tension $T$ up and the total weight $570g$ down. Up is positive:

$$
T - 570 \times 9.8 = 570 \times 0.5 \quad\Rightarrow\quad T = 570 \times 10.3 = 5871\ \text{N}.
$$

(b) For the passenger alone, by [[#thm-lift]], $R = 70(9.8 + 0.5) = 721$ N, compared with a weight of $686$ N.

The normal reaction between passenger and floor did not appear in part (a): it is an *internal* force of the combined system, and its two third-law partners cancel.
:::
:::

## Connected particles

When two objects are joined — a car towing a trailer, two blocks joined by a string — we can apply $F = ma$ to each object separately, or to the whole system at once. Taut light inextensible strings and rigid tow bars make the objects share the same acceleration ([[mechanics/units-and-modelling#def-terms]]).

::: example Car and trailer {#ex-trailer}
A car of mass $1000$ kg tows a trailer of mass $400$ kg along a level road with a light rigid tow bar. The driving force is $2600$ N. Resistances of $300$ N act on the car and $200$ N on the trailer. Find the acceleration and the tension in the tow bar.
::: solution
**Whole system** (car and trailer, mass $1400$ kg). The tension is internal and cancels:

$$
2600 - 300 - 200 = 1400a \quad\Rightarrow\quad a = \frac{2100}{1400} = 1.5\ \text{m s}^{-2}.
$$

**Trailer alone.** The forces along the road are the tension $T$ forwards and the resistance $200$ N backwards:

$$
T - 200 = 400 \times 1.5 = 600 \quad\Rightarrow\quad T = 800\ \text{N}.
$$

**Check with the car alone.** Forces: $2600$ forward, $300$ resistance and $T = 800$ backwards (the tow bar holds the car back): $2600 - 300 - 800 = 1500 = 1000 \times 1.5$. ✓
:::
:::

When the system goes round a pulley, "the whole system" no longer moves in one straight line, so it is safer to write one equation per particle, each in its own direction of motion, and solve them as simultaneous equations.

::: theorem Two particles over a pulley {#thm-pulley}
Particles of masses $m_1 > m_2$ hang at the ends of a light inextensible string that passes over a smooth fixed pulley. When released, they move with acceleration and string tension

$$
a = \frac{(m_1 - m_2)g}{m_1 + m_2}, \qquad T = \frac{2m_1m_2\,g}{m_1 + m_2},
$$ {#eq-pulley}

the heavier particle moving down and the lighter one up.
:::

::: proof
The string is light and the pulley smooth, so the tension $T$ is the same on both sides ([[mechanics/units-and-modelling#thm-light-string]]); the string is inextensible, so both particles have the same size of acceleration $a$. Apply $F = ma$ to each particle in its own direction of motion:

$$
\begin{aligned}
m_1:&\quad m_1g - T = m_1a \quad\text{(down positive)}, \\
m_2:&\quad T - m_2g = m_2a \quad\text{(up positive)}.
\end{aligned}
$$

Adding the equations eliminates $T$: $m_1g - m_2g = (m_1 + m_2)a$, which gives the formula for $a$. Then

$$
T = m_2(g + a) = m_2 g\left(1 + \frac{m_1 - m_2}{m_1 + m_2}\right) = m_2 g \cdot \frac{2m_1}{m_1 + m_2} = \frac{2m_1m_2\,g}{m_1 + m_2}.
$$
:::

The tension lies between the two weights: it is less than $m_1g$ (otherwise $m_1$ could not accelerate downwards) and more than $m_2g$ (otherwise $m_2$ could not accelerate upwards).

::: widget plot
f: 9.8(x - 2)/(x + 2); 9.8
x: 0, 30
y: -10, 11
labels: acceleration $a$; $g$
hlines: 0
points: 2,0; 6,4.9
caption: Acceleration ($\text{m s}^{-2}$) of the particle of mass $x$ kg when it hangs over a smooth pulley against a $2$ kg particle. For $x = 2$ the system balances; for $x = 6$ the acceleration is $\frac{g}{2}$; as $x$ grows the acceleration approaches, but never reaches, $g$ — a very heavy mass falls almost freely. For $x < 2$ the acceleration is negative: the $x$ kg particle goes up.
:::

::: example A pulley system {#ex-pulley}
Particles $A$ of mass $5$ kg and $B$ of mass $3$ kg hang over a smooth pulley on a light inextensible string. The system is released from rest with $A$ at a height of $1.2$ m above the floor. Find (a) the acceleration, (b) the tension, (c) the speed of $A$ when it hits the floor.
::: solution
(a), (b) By [[#thm-pulley]] with $m_1 = 5$, $m_2 = 3$:

$$
a = \frac{2 \times 9.8}{8} = 2.45\ \text{m s}^{-2}, \qquad T = \frac{2 \times 5 \times 3 \times 9.8}{8} = 36.75 \approx 36.8\ \text{N}.
$$

(c) $A$ moves down $1.2$ m from rest with constant acceleration $2.45$: $v^2 = 0 + 2 \times 2.45 \times 1.2 = 5.88$, so $v = 2.42\ \text{m s}^{-1}$ (3 s.f.).
:::
:::

::: example A block on a table {#ex-table}
A block $P$ of mass $4$ kg lies on a smooth horizontal table. It is attached by a light inextensible string, passing over a smooth pulley at the edge of the table, to a particle $Q$ of mass $1$ kg hanging freely. Find the acceleration of the system and the tension in the string.
::: solution
For $P$, horizontally (towards the pulley positive): the only horizontal force is the tension, so $T = 4a$.

For $Q$, vertically (down positive): $1 \times 9.8 - T = 1 \times a$.

Adding: $9.8 = 5a$, so $a = 1.96\ \text{m s}^{-2}$, and $T = 4 \times 1.96 = 7.84$ N.

The tension is less than $Q$'s weight of $9.8$ N, as it must be for $Q$ to accelerate downwards.
:::
:::

::: quiz
Two particles of masses $2$ kg and $3$ kg hang over a smooth pulley. Which is the tension in the string while they move?
- [ ] $19.6$ N
- [ ] $29.4$ N
- [x] $23.52$ N
- [ ] $49$ N
::: solution
By [[#thm-pulley]], $T = \dfrac{2 \times 3 \times 2 \times 9.8}{5} = 23.52$ N, between the two weights $19.6$ N and $29.4$ N. The value $49$ N is the total weight of the two particles; the string never has to carry that much.
:::
:::

::: warning The tension is not the hanging weight
In [[#ex-table]] it is tempting to say "the string holds up the $1$ kg particle, so $T = 9.8$ N". That would be true only if $Q$ were in equilibrium. Because $Q$ accelerates downwards, the resultant force on it is downwards, so $T < 9.8$ N. Always find $T$ from $F = ma$, not from the weight.
:::

## Forces in two dimensions

Newton's second law is a vector equation, so it can be used with forces in any directions. With forces written in $\mathbf{i}$, $\mathbf{j}$ components as in [[similarity-circles-vectors/vectors]], add the components to get the resultant. When a force acts at an angle, split it into **components** in two perpendicular directions: a force of magnitude $F$ at angle $\theta$ to a direction has component $F\cos\theta$ along that direction and $F\sin\theta$ at right angles to it. This is called **resolving** the force, and [[mechanics/friction]] uses it constantly.

::: widget projection
u: 4,0
v: 3,2
caption: Let $\mathbf{u}$ point along the floor and let $\mathbf{v}$ be a pulling force. The projection of $\mathbf{v}$ onto $\mathbf{u}$ is the component of the force along the floor, $\lvert\mathbf{v}\rvert\cos\theta$; the orthogonal part is the component at right angles, $\lvert\mathbf{v}\rvert\sin\theta$. Drag $\mathbf{v}$ to steepen the pull: less of the force drags the box along and more of it lifts.
:::

::: example Forces as vectors {#ex-vectors}
Forces $(3\mathbf{i} + 4\mathbf{j})$ N and $(5\mathbf{i} - 10\mathbf{j})$ N act on a particle of mass $2$ kg. Find the acceleration as a vector and its magnitude.
::: solution
Resultant: $\mathbf{F} = (3 + 5)\mathbf{i} + (4 - 10)\mathbf{j} = (8\mathbf{i} - 6\mathbf{j})$ N.

$\mathbf{a} = \dfrac{\mathbf{F}}{m} = (4\mathbf{i} - 3\mathbf{j})\ \text{m s}^{-2}$, with magnitude $\sqrt{16 + 9} = 5\ \text{m s}^{-2}$. Its direction is $\arctan\frac34 = 36.9^\circ$ below the $\mathbf{i}$ direction.
:::
:::

::: example Pulling at an angle {#ex-angle}
A box of mass $2$ kg is pulled along a smooth horizontal floor by a string inclined at $30^\circ$ above the horizontal, with tension $10$ N. Find the acceleration of the box and the normal reaction of the floor.
::: solution
Resolve the tension: horizontally $10\cos 30^\circ = 8.660$ N, vertically $10\sin 30^\circ = 5$ N upwards.

Horizontally: $8.660 = 2a$, so $a = 4.33\ \text{m s}^{-2}$ (3 s.f.).

Vertically there is no acceleration, so the forces balance: $R + 5 = 2 \times 9.8 = 19.6$, giving $R = 14.6$ N. The upward part of the pull partly lifts the box, so the floor pushes less than the full weight.
:::
:::

::: history
Isaac Newton stated his three laws of motion at the start of *Philosophiæ Naturalis Principia Mathematica* (1687). The first law built on Galileo's discovery that motion does not need a force to keep it going — a sharp break with Aristotle's idea that a moving body naturally comes to rest. Newton wrote the second law in terms of the change of "motion" (what we call momentum); the familiar form $F = ma$ was written down in the next century, notably by Leonhard Euler. The unit of force, the newton, was named after him in 1948.
:::

## Where this leads

Adding friction to the force diagram is the subject of [[mechanics/friction]], where forces are resolved along and perpendicular to slopes. In [[mechanics/moments]] forces act on extended bodies that can turn, not only on particles. Every time $F = ma$ gives a constant acceleration, the equations of [[mechanics/suvat]] finish the job; when the force depends on time, [[mechanics/variable-acceleration]] uses calculus instead.

::: summary
- A force is a vector measured in newtons; the resultant of several forces is their vector sum. Draw a force diagram showing every force acting *on* the object.
- First law: no resultant force means constant velocity (possibly zero) — equilibrium.
- Second law: $\mathbf{F} = m\mathbf{a}$, with the acceleration in the direction of the resultant.
- Third law: forces between two bodies are equal and opposite and act on *different* bodies.
- In a lift with upward acceleration $a$, the floor pushes with $R = m(g + a)$.
- For connected particles, write $F = ma$ for each particle (or for the whole system, where internal forces cancel), and solve simultaneously.
- Over a smooth pulley: $a = \dfrac{(m_1 - m_2)g}{m_1 + m_2}$, $T = \dfrac{2m_1m_2g}{m_1 + m_2}$.
- A force $F$ at angle $\theta$ to a direction has components $F\cos\theta$ along it and $F\sin\theta$ perpendicular to it.
:::

## Exercises

::: exercise The resultant {level=1 check="2.4"}
A particle of mass $5$ kg on a smooth horizontal surface is pushed by a force of $20$ N, while a force of $8$ N acts in the opposite direction. Find its acceleration in $\text{m s}^{-2}$.
::: solution
$20 - 8 = 5a$, so $a = 2.4\ \text{m s}^{-2}$ in the direction of the $20$ N force.
:::
:::

::: exercise Driving force {level=1 check="1600"}
A car of mass $1500$ kg accelerates along a level road at $0.8\ \text{m s}^{-2}$ against a resistance of $400$ N. Find the driving force in newtons.
::: solution
$D - 400 = 1500 \times 0.8 = 1200$, so $D = 1600$ N.
:::
:::

::: exercise Pushed onto the floor {level=1 check="39.4"}
A box of mass $3$ kg rests on a horizontal floor. A child pushes vertically down on it with a force of $10$ N. Find the normal reaction of the floor on the box.
::: solution
The box is in equilibrium. Up: $R$. Down: weight $3 \times 9.8 = 29.4$ N and the push $10$ N. So $R = 29.4 + 10 = 39.4$ N.
:::
:::

::: exercise Slowing down in a lift {level=2 check="516"}
A woman of mass $60$ kg stands in a lift that is moving upwards but slowing down at $1.2\ \text{m s}^{-2}$. Find the normal reaction of the floor on her.
::: solution
The acceleration is $1.2\ \text{m s}^{-2}$ *downwards*, so with up positive $a = -1.2$. By [[#thm-lift]], $R = 60(9.8 - 1.2) = 60 \times 8.6 = 516$ N, less than her weight of $588$ N.
:::
:::

::: exercise Unknown forces {level=2 check="10"}
Three forces $(2\mathbf{i} + 3\mathbf{j})$ N, $(p\mathbf{i} - \mathbf{j})$ N and $(-4\mathbf{i} + q\mathbf{j})$ N act on a particle of mass $2$ kg, which accelerates at $(3\mathbf{i} + 4\mathbf{j})\ \text{m s}^{-2}$. Find $p$ and $q$, and the magnitude of the resultant force in newtons.
::: solution
Resultant $= (p - 2)\mathbf{i} + (q + 2)\mathbf{j}$, and $m\mathbf{a} = 6\mathbf{i} + 8\mathbf{j}$. So $p - 2 = 6$ and $q + 2 = 8$: $p = 8$, $q = 6$. The magnitude of the resultant is $\sqrt{6^2 + 8^2} = 10$ N.
:::
:::

::: exercise Engine and carriage {level=2 check="16000"}
A locomotive of mass $20\,000$ kg pulls a carriage of mass $10\,000$ kg along a straight level track. The driving force is $45\,000$ N and the resistances are $5000$ N on the locomotive and $4000$ N on the carriage. Find the acceleration and the tension in the coupling, in newtons.
::: solution
Whole train: $45\,000 - 5000 - 4000 = 30\,000a$, so $a = 1.2\ \text{m s}^{-2}$. Carriage: $T - 4000 = 10\,000 \times 1.2$, so $T = 16\,000$ N. (Check with the locomotive: $45\,000 - 5000 - 16\,000 = 24\,000 = 20\,000 \times 1.2$. ✓)
:::
:::

::: exercise Finding a mass {level=3 check="8/3"}
A particle of mass $m$ kg and a particle of mass $2$ kg hang over a smooth pulley on a light inextensible string. When released, the $2$ kg particle moves upwards with acceleration $1.4\ \text{m s}^{-2}$. Find $m$.
::: hint
Use [[#thm-pulley]], or write one equation of motion for each particle.
:::
::: solution
For the $m$ kg particle (down): $mg - T = 1.4m$. For the $2$ kg particle (up): $T - 2g = 2 \times 1.4$. Adding: $mg - 2g = 1.4(m + 2)$, so $9.8m - 19.6 = 1.4m + 2.8$, $8.4m = 22.4$ and $m = \dfrac{8}{3} \approx 2.67$.
:::
:::

::: exercise Hitting the floor {level=3 check="0.505"}
A block of mass $3$ kg on a smooth horizontal table is joined by a light inextensible string, over a smooth pulley at the edge, to a particle of mass $2$ kg hanging $0.5$ m above the floor. The system is released from rest. Find the time, in seconds to 3 significant figures, until the particle hits the floor, and describe the motion of the block afterwards (assume it does not reach the pulley).
::: hint
After the particle lands, the string goes slack. What horizontal forces then act on the block?
:::
::: solution
Block: $T = 3a$. Particle: $2g - T = 2a$. Adding, $2g = 5a$, so $a = \dfrac{2 \times 9.8}{5} = 3.92\ \text{m s}^{-2}$.

The particle falls $0.5$ m from rest: $0.5 = \tfrac12 \times 3.92\, t^2$, so $t^2 = 0.2551$ and $t = 0.505$ s (3 s.f.). Its speed then is $v = 3.92 \times 0.505 = 1.98\ \text{m s}^{-1}$.

After the particle lands, the string is slack and the tension is zero. The table is smooth, so no horizontal force acts on the block: by Newton's first law it moves on at a constant $1.98\ \text{m s}^{-1}$.
:::
:::

::: exercise The tension is less than the weight {level=3}
In the table-and-pulley system of [[#ex-table]], let the block on the table have mass $M$ and the hanging particle mass $m$. Prove that the tension is $T = \dfrac{Mmg}{M + m}$, and deduce that $T$ is less than both $mg$ and $Mg$.
::: solution
Block: $T = Ma$. Particle (down positive): $mg - T = ma$. Adding, $mg = (M + m)a$, so $a = \dfrac{mg}{M + m}$ and

$$
T = Ma = \frac{Mmg}{M + m}.
$$

Since $\dfrac{M}{M + m} < 1$, $T < mg$; since $\dfrac{m}{M + m} < 1$, $T < Mg$. So the string tension is smaller than either weight, however the masses are chosen.
:::
:::
