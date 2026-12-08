Try to undo a tight nut with a short spanner and then with a long one: the long one makes it much easier. Two children of different weights can balance on a see-saw, as long as the heavier one sits closer to the middle. A door is easy to push open at the handle and very hard to push near the hinges. In each case what matters is not just how hard you push but *where* — the **turning effect** of a force.

Until now every object has been a particle, which can slide but cannot turn. In this lesson objects have size: rods, beams and planks. We define the **moment** of a force, state the conditions for a rigid body to be in equilibrium, and solve problems about beams on supports, see-saws, rods held by strings, and the moment at which a plank is about to tip over. Weights use $g = 9.8\ \text{m s}^{-2}$, although in many moment problems $g$ cancels.

## The moment of a force

::: definition Moment of a force {#def-moment}
The **moment** of a force $F$ about a point $P$ is

$$
\text{moment} = F \times d,
$$ {#eq-moment}

where $d$ is the **perpendicular distance** from $P$ to the line of action of the force. It is measured in newton metres (N m), and has a **sense**: clockwise or anticlockwise, according to the way the force would turn the body about $P$.
:::

A force whose line of action passes through $P$ has $d = 0$ and so has no moment about $P$: pushing on a door directly towards its hinges does not open it. This simple fact is the most useful trick in the lesson — by taking moments about a point where an unknown force acts, we remove that force from the equation.

::: example Spanners {#ex-spanner}
A spanner is $0.25$ m long, from the centre of the nut to the end. Find the moment about the centre of the nut of a force of $40$ N applied at the end (a) at right angles to the spanner, (b) at $60^\circ$ to the spanner.
::: solution
(a) The perpendicular distance is the length of the spanner: moment $= 40 \times 0.25 = 10$ N m.

(b) Now the line of action is slanted. The perpendicular distance from the centre to it is $0.25\sin 60^\circ = 0.2165$ m, so the moment is $40 \times 0.2165 = 8.66$ N m (3 s.f.) — less than in (a), even though the force is the same.
:::
:::

Part (b) illustrates a general rule, which lets us work with the distance along the rod instead of the perpendicular distance.

::: theorem Moment of a force at an angle {#thm-angle-moment}
If a force $F$ acts at a point $Q$ at distance $r$ from $P$, and the angle between the force and the line $PQ$ is $\theta$, then its moment about $P$ is

$$
Fr\sin\theta.
$$

Equivalently, the moment is $r$ times the component of $F$ perpendicular to $PQ$; the component along $PQ$ has no moment about $P$.
:::

::: proof
Drop a perpendicular from $P$ to the line of action of the force, meeting it at $N$. In the right-angled triangle $PNQ$ the hypotenuse is $PQ = r$ and the angle at $Q$ is $\theta$ (or $180^\circ - \theta$, which has the same sine), so $PN = r\sin\theta$. The moment is $F \times PN = Fr\sin\theta$.

For the second form, resolve $F$ at $Q$ into a component $F\cos\theta$ along $QP$ and $F\sin\theta$ perpendicular to it. The first passes through $P$ and has zero moment; the second has perpendicular distance $r$ and moment $F\sin\theta \times r$. The total is again $Fr\sin\theta$.
:::

::: widget projection
u: 4,0
v: 2,3
caption: Let $\mathbf{u}$ point along a spanner from the nut, and let $\mathbf{v}$ be the force at its end. The projection of $\mathbf{v}$ onto $\mathbf{u}$ pulls along the spanner and has no turning effect; only the orthogonal part, $\lvert\mathbf{v}\rvert\sin\theta$, turns the nut. Drag $\mathbf{v}$ to be at right angles to $\mathbf{u}$ for the largest moment.
:::

::: quiz
A force of $20$ N acts at the end of a rod of length $2$ m, along the rod, directly away from the pivot at the other end. What is its moment about the pivot?
- [ ] $40$ N m
- [ ] $20$ N m
- [ ] $10$ N m
- [x] $0$ N m
::: solution
The line of action passes through the pivot, so the perpendicular distance is $0$ (here $\theta = 0$ and $\sin\theta = 0$). The force pulls on the pivot but does not turn the rod.
:::
:::

## Equilibrium of a rigid body

A **rigid body** is an object that keeps its shape: the distances between its points do not change. A rod or beam in a mechanics problem is rigid. For a rigid body to stay at rest, it is not enough that the forces balance — two equal and opposite forces at the two ends of a rod, one up and one down, have zero resultant but spin the rod.

::: definition Equilibrium of a rigid body {#def-equilibrium}
A rigid body is in **equilibrium** if

1. the resultant force on it is zero (so it does not start to move along), and
2. the sum of the moments of the forces about any point is zero (so it does not start to turn): the total clockwise moment equals the total anticlockwise moment.
:::

To decide where the weight of a body acts we use its **centre of mass**: the point at which the whole weight can be taken to act. For a **uniform** rod — mass evenly spread — the centre of mass is at the midpoint. A **non-uniform** rod has its centre of mass somewhere else, often to be found.

Condition 2 says "about any point". In practice we check it about one point only, chosen to kill as many unknowns as possible. The next rule shows that this is enough.

::: theorem One point is enough {#thm-any-point}
Suppose a set of parallel forces acts on a rod and their resultant is zero. If the total moment is zero about one point, it is zero about every point.
:::

::: proof
Put the rod along an $x$-axis, and let the forces be $F_1, F_2, \ldots, F_n$ (positive upwards, negative downwards) acting at $x_1, x_2, \ldots, x_n$. Counting anticlockwise moments as positive, the total moment about the point $x = q$ is

$$
M(q) = \sum_{k=1}^{n} F_k\,(x_k - q) = \sum_{k=1}^{n} F_k x_k - q\sum_{k=1}^{n} F_k.
$$

The resultant force is zero, so $\sum F_k = 0$, and $M(q) = \sum F_k x_k$, which does not depend on $q$ at all. So if $M(q) = 0$ for one $q$, then $M(q) = 0$ for every $q$. (The same argument, with vectors, works for forces in any directions in a plane.)
:::

The method for a beam problem is therefore:

1. Draw a diagram with every force: weights at the centres of mass, reactions at the supports, tensions along the strings.
2. **Resolve** (usually vertically): upward forces $=$ downward forces.
3. **Take moments** about a point where an unknown force acts: clockwise moments $=$ anticlockwise moments.
4. Solve. Two equations give two unknowns; if there are more, take moments about a second point.

::: example A see-saw {#ex-seesaw}
A see-saw is a uniform plank pivoted at its centre. A child of mass $30$ kg sits $1.5$ m from the pivot. Where must a child of mass $45$ kg sit to balance the see-saw?
::: solution
The plank's weight and the pivot's reaction both act at the pivot, so they have no moment about it. Taking moments about the pivot, with the $45$ kg child at distance $d$ on the other side:

$$
45g \times d = 30g \times 1.5 \quad\Rightarrow\quad d = \frac{45}{45} = 1\ \text{m}.
$$

$g$ cancels: the balance works the same on the Moon. The heavier child sits nearer the pivot, in the inverse ratio of the masses — Archimedes' law of the lever.
:::
:::

::: example A plank on two supports {#ex-two-supports}
A uniform plank $AB$ of length $4$ m and mass $20$ kg rests horizontally on two supports, one at $A$ and one at $C$, where $CB = 1$ m. A man of mass $50$ kg stands on the plank $1$ m from $A$. Find the reactions at the supports.
::: solution
The forces are: $R_A$ up at $A$; $R_C$ up at $C$, $3$ m from $A$; the plank's weight $20g$ down at its midpoint, $2$ m from $A$; the man's weight $50g$ down, $1$ m from $A$.

Take moments about $A$ (this removes $R_A$):

$$
R_C \times 3 = 20g \times 2 + 50g \times 1 = 90g \quad\Rightarrow\quad R_C = 30g = 294\ \text{N}.
$$

Resolve vertically: $R_A + R_C = 70g$, so $R_A = 40g = 392$ N.

Check by moments about $C$: anticlockwise from $R_A$: $40g \times 3 = 120g$; clockwise from the weights: $20g \times 1 + 50g \times 2 = 120g$. ✓
:::
:::

::: warning Do not forget the weight of the beam
Unless the beam is described as **light**, it has a weight, and for a uniform beam that weight acts at its midpoint. Leaving it out, or putting it at an end, is the most common error in moments questions. A second common error is to use the distance along a slanting rod instead of the perpendicular distance, or to forget to multiply by $\sin\theta$ ([[#thm-angle-moment]]).
:::

## On the point of tilting

As a heavy load moves along a plank towards one end, the reaction at the far support decreases. When it reaches zero, the plank is about to turn about the near support.

::: theorem The point of tilting {#thm-tilting}
A beam resting on two supports $C$ and $D$ is on the point of tilting about $D$ exactly when the reaction at $C$ is zero. At that moment the total moment about $D$ of the remaining forces is zero.
:::

::: proof
While the beam stays in equilibrium, both supports can only push up, so $R_C \ge 0$ and $R_D \ge 0$. As the load moves towards and beyond $D$, the equations of equilibrium give a value of $R_C$ that decreases; a negative value would mean that the support at $C$ had to *pull the beam down*, which an ordinary support cannot do. So equilibrium is possible only while $R_C \ge 0$, and the limiting case — the point of tilting about $D$ — is $R_C = 0$. With $R_C = 0$, and $R_D$ having no moment about $D$, the moments of the remaining forces (the weights) about $D$ must balance.
:::

::: widget plot
f: 100 + W - W*(x - 1)/4; 100 + W*(x - 1)/4
sliders: W=600:0:900:50
x: 0, 6
y: -200, 1000
labels: $R_C$ (support at $1$ m); $R_D$ (support at $5$ m)
hlines: 0
vlines: 1; 5
caption: A uniform beam of length $6$ m and weight $200$ N rests on supports at $1$ m and $5$ m from its left end. A load of weight $W$ newtons stands $x$ metres from the left end. The graphs show the reactions in newtons. As the load walks right, $R_C$ falls; where it crosses zero the beam starts to tip about $D$. For $W = 600$ this happens at $x = 5\tfrac23$; with a light load ($W < 400$) it never happens on the beam.
:::

::: example How far can she walk? {#ex-tilt}
A uniform beam $AB$ of length $6$ m and weight $200$ N rests horizontally on supports at $C$ and $D$, where $AC = 1$ m and $DB = 1$ m. A woman of weight $600$ N walks from $C$ towards $B$. How far from $A$ can she go before the beam tilts?
::: solution
On the point of tilting about $D$, $R_C = 0$ ([[#thm-tilting]]). Let the woman be $x$ m from $A$. Take moments about $D$, which is $5$ m from $A$:

- the beam's weight acts at the midpoint, $3$ m from $A$, which is $2$ m on the $A$ side of $D$: anticlockwise moment $200 \times 2 = 400$ N m;
- the woman is $(x - 5)$ m beyond $D$: clockwise moment $600(x - 5)$.

Setting them equal: $600(x - 5) = 400$, so $x - 5 = \tfrac23$ and $x = 5\tfrac23 \approx 5.67$ m. She can walk to $\tfrac23$ m beyond $D$, but not to the end $B$.
:::
:::

## Non-uniform rods and rods held at an angle

::: example Finding the centre of mass {#ex-non-uniform}
A non-uniform rod $AB$ of length $2$ m and mass $8$ kg hangs horizontally from two vertical strings, one at each end. The tension at $A$ is three times the tension at $B$. Find the tensions and the distance of the centre of mass from $A$.
::: solution
Let the tensions be $3T$ at $A$ and $T$ at $B$. Resolving vertically: $4T = 8g = 78.4$, so $T = 19.6$ N at $B$ and $3T = 58.8$ N at $A$.

Let the centre of mass be $x$ m from $A$. Moments about $A$: $T \times 2 = 8g \times x$, so $39.2 = 78.4x$ and $x = 0.5$ m. As expected, the centre of mass is nearer the end with the larger tension.
:::
:::

::: example A rod hinged to a wall {#ex-hinged}
A uniform rod $AB$, of length $2$ m and mass $5$ kg, is hinged to a vertical wall at $A$. It is held horizontal by a light string attached to $B$ and to a point on the wall above $A$; the string makes an angle of $30^\circ$ with the rod. Find the tension in the string and the force exerted by the hinge.
::: solution
The hinge force is unknown in both size and direction, so take moments about $A$ to remove it. By [[#thm-angle-moment]] the string's moment about $A$ is $T \times 2\sin 30^\circ = T$ (anticlockwise); the weight's moment is $5g \times 1 = 49$ N m (clockwise). So $T = 49$ N.

Let the hinge force have components $X$ horizontally (away from the wall) and $Y$ vertically (up). Resolve:

- horizontally: $X = T\cos 30^\circ = 42.4$ N (the string pulls $B$ towards the wall, so the hinge pushes the rod away from it);
- vertically: $Y + T\sin 30^\circ = 49$, so $Y = 49 - 24.5 = 24.5$ N.

The hinge force has magnitude $\sqrt{42.44^2 + 24.5^2} = 49.0$ N, at $\arctan\dfrac{24.5}{42.44} = 30^\circ$ above the horizontal.
:::
:::

::: quiz
A uniform rod rests horizontally on two supports, one at each end. A heavy box is placed on the rod one quarter of the way along from the left. Which support pushes harder?
- [x] The left one.
- [ ] The right one.
- [ ] They push equally.
- [ ] It depends on the length of the rod.
::: solution
The rod's own weight is shared equally. Taking moments about the right end shows that the left support carries $\tfrac34$ of the box's weight and the right support only $\tfrac14$. So the left support pushes harder, whatever the length.
:::
:::

::: application Cranes and counterweights
A tower crane is a beam balanced on a tower. The load hangs from the long jib on one side, and a heavy concrete counterweight sits on the short arm on the other side, so that the moments about the tower nearly balance and the tower is not bent over. The trolley carrying the load can move along the jib; the further out it goes, the larger its moment, which is why a crane can lift much heavier loads close to the tower than at the end of the jib.
:::

::: history
The law of the lever was proved by Archimedes of Syracuse in the third century BC, in his work *On the Equilibrium of Planes*: two weights balance when their distances from the pivot are inversely proportional to the weights. From a few simple principles about balance he proved it, and went on to find the centres of gravity of triangles and other plane figures. He is famously said to have claimed "give me a place to stand, and I will move the Earth" — a story told by later writers, so we cannot be sure of his exact words.
:::

## Where this leads

Moments complete the toolkit for statics, the study of bodies at rest. At A-level they appear with friction in problems about ladders leaning against walls, where friction at the foot stops the ladder sliding (see the last exercises). Beyond A-level, moments lead to the rotation of rigid bodies, angular momentum and the engineering of beams and bridges. The motion of particles continues in [[mechanics/projectiles]] and [[mechanics/variable-acceleration]].

::: summary
- The moment of a force about a point is force × perpendicular distance from the point to its line of action, in N m, with a clockwise or anticlockwise sense.
- A force at angle $\theta$ to a rod, at distance $r$ along it, has moment $Fr\sin\theta$; a force through the point has no moment.
- A rigid body is in equilibrium when the resultant force is zero and the total moment about a point is zero.
- Take moments about the point where an unknown force acts, to remove it from the equation; then resolve.
- A uniform rod's weight acts at its midpoint; for a non-uniform rod the centre of mass must be found.
- On the point of tilting about one support, the reaction at the other support is zero.
:::

## Exercises

::: exercise A simple moment {level=1 check="6"}
A force of $15$ N acts at right angles to a rod, $0.4$ m from a pivot. Find its moment about the pivot, in N m.
::: solution
Moment $= 15 \times 0.4 = 6$ N m.
:::
:::

::: exercise Balancing a see-saw {level=1 check="1.5"}
A child of mass $24$ kg sits $2$ m from the centre of a see-saw pivoted at its centre. How far from the centre, on the other side, must a child of mass $32$ kg sit to balance it?
::: solution
$32g \times d = 24g \times 2$, so $d = \dfrac{48}{32} = 1.5$ m.
:::
:::

::: exercise Net moment {level=1 check="10"}
A light rod $AB$ of length $3$ m is pivoted at $A$. A force of $10$ N acts vertically downwards at $B$, and a force of $20$ N acts vertically upwards $1$ m from $A$. With $B$ to the right of $A$, find the size of the resultant moment about $A$, in N m, and its sense.
::: solution
Clockwise: $10 \times 3 = 30$ N m. Anticlockwise: $20 \times 1 = 20$ N m. Resultant: $10$ N m clockwise.
:::
:::

::: exercise A child on a plank {level=2 check="431.2"}
A uniform plank $AB$ of length $5$ m and mass $40$ kg rests on supports at $A$ and $B$. A child of mass $30$ kg sits $1$ m from $A$. Find the reaction at $A$, in newtons.
::: solution
Moments about $B$: $R_A \times 5 = 40g \times 2.5 + 30g \times 4 = 220g$, so $R_A = 44g = 431.2$ N. (And $R_B = 70g - 44g = 26g = 254.8$ N.)
:::
:::

::: exercise Where is the centre of mass? {level=2 check="1"}
A non-uniform rod $AB$ of length $3$ m and weight $60$ N rests horizontally on supports at $A$ and $B$. The reaction at $A$ is $40$ N. How far from $A$ is the centre of mass?
::: solution
$R_B = 60 - 40 = 20$ N. Moments about $A$: $20 \times 3 = 60x$, so $x = 1$ m.
:::
:::

::: exercise Before it tips {level=2 check="0.6"}
A uniform plank $AB$ of length $4$ m and mass $10$ kg rests on supports at $C$ and $D$, where $AC = DB = 1$ m. A child of mass $25$ kg walks along the plank from $C$ towards $B$. How close to $B$ can the child get before the plank tips? Give the distance from $B$ in metres.
::: solution
On the point of tipping about $D$, $R_C = 0$. The plank's weight acts at its midpoint, $1$ m from $D$ on the $A$ side. If the child is $y$ m beyond $D$: $25g \times y = 10g \times 1$, so $y = 0.4$ m. The child is $1 - 0.4 = 0.6$ m from $B$.
:::
:::

::: exercise A hinged rod with a load {level=2 check="54.5"}
A uniform rod $AB$, of length $1.2$ m and weight $30$ N, is hinged at $A$ to a vertical wall. A load of weight $20$ N hangs from $B$. The rod is held horizontal by a light string from $B$ to a point on the wall above $A$, making an angle of $40^\circ$ with the rod. Find the tension in the string, in newtons to 3 significant figures.
::: solution
Moments about $A$: $T \times 1.2\sin 40^\circ = 30 \times 0.6 + 20 \times 1.2 = 42$, so $T\sin 40^\circ = 35$ and $T = \dfrac{35}{\sin 40^\circ} = 54.5$ N (3 s.f.).

(The hinge then pushes with $T\cos 40^\circ = 41.7$ N horizontally and $50 - 35 = 15$ N vertically upwards.)
:::
:::

::: exercise A ladder against a wall {level=3 check="1/(2*sqrt(3))"}
A uniform ladder of mass $20$ kg and length $4$ m rests with its foot on rough horizontal ground and its top against a smooth vertical wall, making an angle of $60^\circ$ with the ground. The ladder is on the point of slipping. Find the coefficient of friction between the ladder and the ground.
::: hint
At the smooth wall the reaction is horizontal. Resolve both ways, and take moments about the foot of the ladder.
:::
::: solution
Forces: weight $20g$ at the midpoint; at the foot, normal reaction $R$ up and friction $F$ towards the wall; at the top, the wall's reaction $S$, horizontal and away from the wall (the wall is smooth, so no friction there).

Resolve vertically: $R = 20g$. Horizontally: $F = S$.

Moments about the foot. The weight acts $2$ m along the ladder, at horizontal distance $2\cos 60^\circ = 1$ m from the foot: clockwise moment $20g \times 1$. The force $S$ acts at height $4\sin 60^\circ = 2\sqrt3$ m: anticlockwise moment $S \times 2\sqrt3$. So $S = \dfrac{20g}{2\sqrt3} = \dfrac{10g}{\sqrt3}$.

In limiting equilibrium $F = \mu R$: $\dfrac{10g}{\sqrt3} = \mu \times 20g$, so $\mu = \dfrac{1}{2\sqrt3} = \dfrac{\sqrt3}{6} \approx 0.289$.
:::
:::

::: exercise The ladder and the angle {level=3}
A uniform ladder rests with its foot on rough horizontal ground (coefficient of friction $\mu$) and its top against a smooth vertical wall, at angle $\alpha$ to the ground. Prove that it can rest in equilibrium if and only if $\tan\alpha \ge \dfrac{1}{2\mu}$. What does this say about leaning a ladder at a shallow angle?
::: hint
Repeat the previous exercise with mass $m$, length $2l$ and angle $\alpha$, keeping $F \le \mu R$.
:::
::: solution
Let the ladder have mass $m$ and length $2l$. As before, $R = mg$ and $F = S$. Moments about the foot: $S \times 2l\sin\alpha = mg \times l\cos\alpha$, so $S = \dfrac{mg\cos\alpha}{2\sin\alpha} = \dfrac{mg}{2\tan\alpha}$.

Equilibrium is possible exactly when the friction needed does not exceed the maximum: $F \le \mu R$, that is

$$
\frac{mg}{2\tan\alpha} \le \mu mg \iff \tan\alpha \ge \frac{1}{2\mu}.
$$

The smaller $\alpha$, the smaller $\tan\alpha$, so a ladder leaning at a shallow angle needs more friction and is more likely to slip. With $\mu = \frac{1}{2\sqrt3}$ the condition is $\tan\alpha \ge \sqrt3$, i.e. $\alpha \ge 60^\circ$, matching the previous exercise.
:::
:::
