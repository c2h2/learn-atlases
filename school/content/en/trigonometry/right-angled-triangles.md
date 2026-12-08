A ladder leans against a wall. You know it is $6$ metres long and makes an angle of $70^\circ$ with the ground. How high up the wall does it reach? Pythagoras' theorem from [[geometric-reasoning/pythagoras]] cannot help on its own: it links three sides, and here we know only one side and an angle. We need a bridge between angles and lengths.

That bridge is **trigonometry**, from the Greek for "triangle measuring". In this lesson we meet its three basic tools, the sine, cosine and tangent of an angle, and use them to find missing sides and angles in right-angled triangles. By the end the ladder problem takes one line.

## Naming the sides

In a right-angled triangle the longest side, opposite the right angle, is the **hypotenuse**. The names of the other two sides depend on which angle we are looking at.

::: definition Opposite, adjacent and hypotenuse {#def-sides}
In a right-angled triangle, pick one of the two acute angles and call it $\theta$ (the Greek letter theta). Then

- the **hypotenuse** is the side opposite the right angle;
- the **opposite** side is the side across the triangle from $\theta$, the one that does not touch it;
- the **adjacent** side is the side that runs from $\theta$ to the right angle.

The angle $\theta$ is touched by the hypotenuse and the adjacent side.
:::

If you switch to the other acute angle, the hypotenuse stays the same but the opposite and adjacent sides swap. So always label the sides *after* you have marked the angle you are working with: draw the triangle, mark $\theta$, write H on the side opposite the right angle, O on the side opposite $\theta$, and A on the side that is left.

::: widget polygon
points: 0,0; 8,0; 8,6
angles: true
lengths: true
caption: A right-angled triangle with the right angle at the bottom right. Drag the top corner up and down (keep it above the right angle) and watch the angle at the left corner and the three side lengths change. The ratio of the vertical side to the sloping side depends only on that angle.
:::

## Three ratios

Draw two right-angled triangles with the same acute angle $\theta$, one small and one large. Their angles are the same ($\theta$, $90^\circ$ and $90^\circ - \theta$), so they are **similar**, as in [[similarity-circles-vectors/similarity]]: one is an enlargement of the other. Every side is multiplied by the same scale factor, so the *ratio* of any two sides is the same in both triangles. That ratio depends only on the angle, not on the size of the triangle. It deserves a name.

::: definition Sine, cosine and tangent {#def-ratios}
For an acute angle $\theta$ in a right-angled triangle,

$$
\sin\theta = \frac{\text{opposite}}{\text{hypotenuse}}, \qquad \cos\theta = \frac{\text{adjacent}}{\text{hypotenuse}}, \qquad \tan\theta = \frac{\text{opposite}}{\text{adjacent}}.
$$ {#eq-sohcahtoa}

These are the **sine**, **cosine** and **tangent** of $\theta$. The memory aid **SOHCAHTOA** stands for **S**in = **O**pp/**H**yp, **C**os = **A**dj/**H**yp, **T**an = **O**pp/**A**dj.
:::

::: theorem The ratios depend only on the angle {#thm-well-defined}
If two right-angled triangles have an acute angle $\theta$ in common, then the ratios in [[#eq-sohcahtoa]] are the same for both triangles. So $\sin\theta$, $\cos\theta$ and $\tan\theta$ are numbers fixed by $\theta$ alone.
:::

::: proof
Let the triangles be $ABC$ and $A'B'C'$, with right angles at $C$ and $C'$ and the angle $\theta$ at $A$ and $A'$. The third angles are both $180^\circ - 90^\circ - \theta = 90^\circ - \theta$, so the triangles have the same three angles and are similar. Hence there is a scale factor $k > 0$ with $A'B' = k\,AB$, $B'C' = k\,BC$ and $A'C' = k\,AC$. Then

$$
\frac{B'C'}{A'B'} = \frac{k\,BC}{k\,AB} = \frac{BC}{AB},
$$

so the two triangles give the same value of opposite ÷ hypotenuse. The same cancellation of $k$ works for the other two ratios.
:::

Two facts follow straight from the definition. The hypotenuse is the longest side, so for an acute angle $0 < \sin\theta < 1$ and $0 < \cos\theta < 1$. The tangent has no such limit: when $\theta$ is close to $90^\circ$ the opposite side is much longer than the adjacent one, and $\tan\theta$ is large.

::: intuition A triangle with hypotenuse 1
Make the hypotenuse exactly $1$. Then the opposite side *is* $\sin\theta$ and the adjacent side *is* $\cos\theta$, because dividing by $1$ changes nothing. As $\theta$ grows from near $0^\circ$ towards $90^\circ$, the triangle stands up: the opposite side grows from almost $0$ to almost $1$ and the adjacent side shrinks from almost $1$ to almost $0$. So sine increases and cosine decreases as the angle increases. This picture of a hypotenuse of length $1$ turning like the hand of a clock is the key to [[trigonometry/trig-graphs]].
:::

Your calculator knows these ratios. Make sure it is in **degree mode** (a small D or DEG on the screen), then try $\sin 30^\circ = 0.5$ and $\tan 45^\circ = 1$. In a triangle with a $45^\circ$ angle the other acute angle is also $45^\circ$, so the two shorter sides are equal and their ratio is $1$.

The two acute angles of a right-angled triangle add up to $90^\circ$; they are **complementary**. Looking at the triangle from the other angle swaps opposite and adjacent, which gives a neat link between sine and cosine.

::: theorem Sine and cosine of complementary angles {#thm-complement}
For every acute angle $\theta$,

$$
\sin(90^\circ - \theta) = \cos\theta \qquad\text{and}\qquad \cos(90^\circ - \theta) = \sin\theta.
$$
:::

::: proof
In a right-angled triangle with acute angle $\theta$, the other acute angle is $90^\circ - \theta$. The side opposite $90^\circ - \theta$ is the side adjacent to $\theta$, and the hypotenuse is the same for both. So

$$
\sin(90^\circ - \theta) = \frac{\text{side opposite } (90^\circ - \theta)}{\text{hyp}} = \frac{\text{side adjacent to } \theta}{\text{hyp}} = \cos\theta.
$$

Swapping the roles of the two angles gives the second equation.
:::

The name cosine records this fact: it is the sine of the **co**mplementary angle. For example, $\cos 20^\circ = \sin 70^\circ \approx 0.940$.

::: quiz
In a right-angled triangle the sides are $5$, $12$ and $13$. The angle $\theta$ is opposite the side of length $5$. What is $\cos\theta$?
- [ ] $\dfrac{5}{13}$
- [x] $\dfrac{12}{13}$
- [ ] $\dfrac{5}{12}$
- [ ] $\dfrac{12}{5}$
::: solution
The hypotenuse is the longest side, $13$. The side opposite $\theta$ is $5$, so the adjacent side is $12$. Then $\cos\theta = \dfrac{\text{adj}}{\text{hyp}} = \dfrac{12}{13}$. ($\dfrac{5}{13}$ is $\sin\theta$ and $\dfrac{5}{12}$ is $\tan\theta$.)
:::
:::

## Finding a missing side

To find a side, you need one other side and one acute angle. The method has four steps.

1. Label the sides H, O, A from the angle you know.
2. Decide which side you know and which you want; choose the ratio that uses exactly those two (SOHCAHTOA).
3. Write the equation, for example $\sin 35^\circ = \dfrac{x}{12}$.
4. Rearrange and calculate. If the unknown is on top, multiply; if it is on the bottom, the unknown and the ratio swap places.

::: example The unknown on top {#ex-opposite}
In a right-angled triangle the hypotenuse is $12$ cm and one acute angle is $35^\circ$. Find the side opposite the $35^\circ$ angle, to $3$ significant figures.
::: solution
We know H $= 12$ and want O, so we use sine:

$$
\sin 35^\circ = \frac{x}{12} \quad\Longrightarrow\quad x = 12\sin 35^\circ = 12 \times 0.5736\ldots = 6.8829\ldots
$$

The side is $6.88$ cm. A quick check: $35^\circ$ is a bit less than $45^\circ$, so the opposite side should be a bit more than half the hypotenuse — and $6.88$ is.
:::
:::

::: example The unknown on the bottom {#ex-hyp}
A right-angled triangle has an angle of $52^\circ$, and the side adjacent to it is $8$ cm. Find the hypotenuse.
::: solution
We know A $= 8$ and want H, so we use cosine:

$$
\cos 52^\circ = \frac{8}{h} \quad\Longrightarrow\quad h\cos 52^\circ = 8 \quad\Longrightarrow\quad h = \frac{8}{\cos 52^\circ} = \frac{8}{0.6156\ldots} = 12.994\ldots
$$

The hypotenuse is $13.0$ cm (to $3$ s.f.). It is longer than $8$ cm, as a hypotenuse must be.
:::
:::

::: warning Multiply or divide?
When the unknown is in the denominator, many students write $h = 8\cos 52^\circ \approx 4.93$. That answer is shorter than the adjacent side, which is impossible for a hypotenuse. Solve $\cos 52^\circ = \dfrac{8}{h}$ properly: multiply both sides by $h$, then divide by $\cos 52^\circ$. A sense check of the size of your answer catches this mistake every time.
:::

Now the ladder. It is the hypotenuse, $6$ m long, and the height up the wall is the side opposite the $70^\circ$ angle, so the height is $6\sin 70^\circ \approx 5.64$ m. The foot of the ladder is $6\cos 70^\circ \approx 2.05$ m from the wall.

## Finding a missing angle

To go backwards, from a ratio to an angle, we need the inverse operations.

::: definition Inverse sine, cosine and tangent {#def-inverse}
If $\sin\theta = k$ for an acute angle $\theta$, then $\theta = \sin^{-1}k$, read "inverse sine of $k$". In the same way, $\cos\theta = k$ gives $\theta = \cos^{-1}k$ and $\tan\theta = k$ gives $\theta = \tan^{-1}k$. On a calculator these are the SHIFT (or 2nd) functions of the sin, cos and tan keys.
:::

The $-1$ here does not mean a reciprocal: $\sin^{-1}0.5 = 30^\circ$, while $\dfrac{1}{\sin 30^\circ} = 2$. The notation means "the angle whose sine is".

::: example An angle from two sides {#ex-angle}
A right-angled triangle has shorter sides $5$ cm and $7$ cm. Find the angle opposite the $5$ cm side, to $1$ decimal place.
::: solution
From that angle, the $5$ cm side is opposite and the $7$ cm side is adjacent. So

$$
\tan\theta = \frac{5}{7} \quad\Longrightarrow\quad \theta = \tan^{-1}\left(\frac{5}{7}\right) = 35.537\ldots^\circ.
$$

The angle is $35.5^\circ$. The other acute angle is $90^\circ - 35.5^\circ = 54.5^\circ$, and it is the larger one, as it should be, because it is opposite the longer side.
:::
:::

::: example A wheelchair ramp {#ex-ramp}
A ramp is $6$ m long and rises $0.8$ m. Find the angle it makes with the horizontal, and the horizontal distance it covers.
::: solution
The ramp is the hypotenuse, and the rise is opposite the angle $\theta$ at the bottom:

$$
\sin\theta = \frac{0.8}{6} \quad\Longrightarrow\quad \theta = \sin^{-1}\left(\frac{0.8}{6}\right) = 7.66^\circ \text{ (to 3 s.f.)}.
$$

For the horizontal distance $d$ use Pythagoras, which avoids building on a rounded angle:

$$
d = \sqrt{6^2 - 0.8^2} = \sqrt{35.36} = 5.95 \text{ m (to 3 s.f.)}.
$$
:::
:::

::: remark Keep full accuracy
In a calculation with several steps, keep the unrounded value in your calculator memory and round only the final answer. Rounding an angle to $7.7^\circ$ and then using it again can change the third significant figure of the next length.
:::

## Angles of elevation and depression

Surveyors, sailors and engineers describe slopes of sight lines with two angles.

::: definition Angles of elevation and depression {#def-elevation}
When you look **up** at an object, the angle between the horizontal and your line of sight is the **angle of elevation**. When you look **down**, the angle between the horizontal and your line of sight is the **angle of depression**.
:::

Both angles are measured from the *horizontal*, never from the vertical. If a person on a cliff looks down at a boat with an angle of depression of $28^\circ$, then — because the horizontal at the top of the cliff is parallel to the sea — the angle of elevation of the cliff top from the boat is also $28^\circ$ (alternate angles, as in [[geometric-reasoning/parallel-lines]]).

::: example The height of a tree {#ex-tree}
Mia stands $50$ m from the foot of a tree on level ground. The angle of elevation of the top of the tree from her eyes is $28^\circ$, and her eyes are $1.5$ m above the ground. How tall is the tree?
::: solution
Draw a horizontal line from Mia's eyes to the tree. It is $50$ m long and is the side adjacent to the $28^\circ$ angle; the part of the tree above eye level, $h$, is opposite. So

$$
\tan 28^\circ = \frac{h}{50} \quad\Longrightarrow\quad h = 50\tan 28^\circ = 26.585\ldots \text{ m}.
$$

Add the height of her eyes: the tree is $26.585 + 1.5 \approx 28.1$ m tall.
:::
:::

::: application Measuring without reaching
Before satellites, maps were made by **triangulation**: surveyors measured one baseline very carefully, then measured only angles to distant hilltops, and trigonometry turned those angles into distances. Angles are easy to measure accurately over many kilometres, while tapes are not. The same idea gives the heights of mountains, the distance across a river and, with the Earth's orbit as baseline, the distances to nearby stars.
:::

::: quiz
From the top of a lighthouse $40$ m high, the angle of depression of a boat is $15^\circ$. Which expression gives the distance from the foot of the lighthouse to the boat?
- [ ] $40\tan 15^\circ$
- [x] $\dfrac{40}{\tan 15^\circ}$
- [ ] $40\sin 15^\circ$
- [ ] $\dfrac{40}{\sin 15^\circ}$
::: solution
The angle of elevation of the lighthouse top from the boat is also $15^\circ$. From the boat, the height $40$ m is opposite and the distance $d$ is adjacent, so $\tan 15^\circ = \dfrac{40}{d}$ and $d = \dfrac{40}{\tan 15^\circ} \approx 149$ m. A small angle of depression means the boat is far away, which fits.
:::
:::

::: history
Trigonometry grew out of astronomy. Greek astronomers, from Hipparchus in the second century BC to Ptolemy around AD 150, worked with tables of **chords**: the length of the chord of a circle cut off by a given angle at the centre. Indian mathematicians, among them Aryabhata around AD 500, used the *half*-chord instead, which is exactly our sine in a circle of radius $1$. The Sanskrit word for it passed into Arabic and then, in a Latin translation of the twelfth century, became *sinus*, from which "sine" comes. Tables of tangents were developed by astronomers of the Islamic world, who used the lengths of shadows cast by a stick to tell the time.
:::

## Where this leads

The ratios in this lesson are the starting point of everything else in the course. [[trigonometry/exact-values]] finds exact values such as $\sin 60^\circ = \dfrac{\sqrt3}{2}$ and works in three dimensions; [[trigonometry/sine-and-cosine-rules]] handles triangles without a right angle; and [[trigonometry/trig-graphs]] extends sine, cosine and tangent to angles of any size, which turns them into the functions that describe waves.

::: summary
- Label the sides from the angle $\theta$: **hypotenuse** (opposite the right angle), **opposite** (across from $\theta$), **adjacent** (next to $\theta$).
- SOHCAHTOA: $\sin\theta = \dfrac{\text{O}}{\text{H}}$, $\cos\theta = \dfrac{\text{A}}{\text{H}}$, $\tan\theta = \dfrac{\text{O}}{\text{A}}$.
- The ratios depend only on the angle, because triangles with the same angles are similar.
- $\sin(90^\circ - \theta) = \cos\theta$ and $\cos(90^\circ - \theta) = \sin\theta$.
- To find a side, choose the ratio that links the side you know and the side you want; to find an angle, use $\sin^{-1}$, $\cos^{-1}$ or $\tan^{-1}$.
- Angles of elevation and depression are measured from the horizontal.
- Check the size of your answer: the hypotenuse is always the longest side.
:::

## Exercises

::: exercise Opposite from hypotenuse {level=1 check="6.43"}
A right-angled triangle has hypotenuse $10$ cm and an angle of $40^\circ$. Find the side opposite the $40^\circ$ angle, to $3$ significant figures.
::: solution
$\sin 40^\circ = \dfrac{x}{10}$, so $x = 10\sin 40^\circ = 6.427\ldots \approx 6.43$ cm.
:::
:::

::: exercise Using tangent {level=1 check="4.20"}
In a right-angled triangle the side adjacent to an angle of $25^\circ$ is $9$ m. Find the side opposite that angle, to $3$ significant figures.
::: solution
$\tan 25^\circ = \dfrac{x}{9}$, so $x = 9\tan 25^\circ = 4.196\ldots \approx 4.20$ m.
:::
:::

::: exercise An angle from sine {level=1 check="26.4"}
A right-angled triangle has hypotenuse $9$ cm, and the side opposite angle $\theta$ is $4$ cm. Find $\theta$ in degrees, to $1$ decimal place.
::: solution
$\sin\theta = \dfrac49$, so $\theta = \sin^{-1}\left(\dfrac49\right) = 26.38\ldots^\circ \approx 26.4^\circ$.
:::
:::

::: exercise A hypotenuse {level=2 check="8.49"}
In a right-angled triangle the side opposite an angle of $62^\circ$ is $7.5$ cm. Find the hypotenuse, to $3$ significant figures.
::: solution
$\sin 62^\circ = \dfrac{7.5}{h}$, so $h = \dfrac{7.5}{\sin 62^\circ} = 8.494\ldots \approx 8.49$ cm. It is longer than $7.5$ cm, as it must be.
:::
:::

::: exercise A boat from a cliff {level=2 check="28.1"}
A cliff is $80$ m high. A boat is $150$ m from the foot of the cliff. Find the angle of depression of the boat from the top of the cliff, in degrees to $1$ decimal place.
::: solution
The angle of depression from the top equals the angle of elevation from the boat. From the boat, the cliff ($80$ m) is opposite and the distance ($150$ m) is adjacent, so $\tan\theta = \dfrac{80}{150}$ and $\theta = \tan^{-1}\left(\dfrac{80}{150}\right) = 28.07\ldots^\circ \approx 28.1^\circ$.
:::
:::

::: exercise An isosceles triangle {level=2 check="53.1"}
An isosceles triangle has two sides of $10$ cm and a base of $12$ cm. Find the size of each base angle, in degrees to $1$ decimal place.
::: hint
The line of symmetry splits the triangle into two right-angled triangles.
:::
::: solution
The line of symmetry from the top vertex meets the base at its midpoint at a right angle. Each half is a right-angled triangle with hypotenuse $10$ cm and the side adjacent to the base angle $6$ cm. So $\cos\theta = \dfrac{6}{10}$ and $\theta = \cos^{-1}(0.6) = 53.13\ldots^\circ \approx 53.1^\circ$.
:::
:::

::: exercise A pentagon in a circle {level=3 check="29.4"}
A regular pentagon has its five corners on a circle of radius $5$ cm. Find the perimeter of the pentagon, to $3$ significant figures.
::: hint
Join the centre to two neighbouring corners. What is the angle at the centre? Split the isosceles triangle into two right-angled triangles.
:::
::: solution
Joining the centre to all five corners makes five congruent isosceles triangles, each with angle $\dfrac{360^\circ}{5} = 72^\circ$ at the centre and two sides of $5$ cm. The line of symmetry of one of them splits it into two right-angled triangles with hypotenuse $5$ and angle $36^\circ$ at the centre. Half a side is opposite that angle, so half a side is $5\sin 36^\circ$ and a side is $10\sin 36^\circ = 5.877\ldots$ cm. The perimeter is $5 \times 10\sin 36^\circ = 50\sin 36^\circ = 29.38\ldots \approx 29.4$ cm.
:::
:::

::: exercise Two angles of elevation {level=3 check="27.3"}
From a point $A$ on level ground, the angle of elevation of the top of a tower is $30^\circ$. From a point $B$, $20$ m closer to the tower in a straight line, the angle of elevation is $45^\circ$. Find the height of the tower, to $3$ significant figures. (Use $\tan 30^\circ = \dfrac{1}{\sqrt3}$ and $\tan 45^\circ = 1$.)
::: hint
Call the height $h$ and the distance from $B$ to the foot of the tower $x$. Write two equations.
:::
::: solution
From $B$: $\tan 45^\circ = \dfrac{h}{x}$, so $x = h$. From $A$, the distance is $x + 20 = h + 20$, so

$$
\tan 30^\circ = \frac{h}{h + 20} \quad\Longrightarrow\quad \frac{1}{\sqrt3} = \frac{h}{h + 20} \quad\Longrightarrow\quad h + 20 = \sqrt3\,h.
$$

So $h(\sqrt3 - 1) = 20$ and $h = \dfrac{20}{\sqrt3 - 1} = 10(\sqrt3 + 1) = 27.32\ldots \approx 27.3$ m.
:::
:::

::: exercise A proof {level=3}
Let $\theta$ be an acute angle. Prove that $\sin\theta + \cos\theta > 1$ and that $\tan\theta > \sin\theta$.
::: hint
Use a triangle with hypotenuse $1$, and the fact that two sides of a triangle together are longer than the third.
:::
::: solution
Draw a right-angled triangle with acute angle $\theta$ and hypotenuse $1$. Then the opposite side is $\sin\theta$ and the adjacent side is $\cos\theta$. In any triangle, the sum of two sides is greater than the third side (the straight line is the shortest path), so $\sin\theta + \cos\theta > 1$.

For the second inequality, $\tan\theta = \dfrac{\text{O}}{\text{A}}$ and $\sin\theta = \dfrac{\text{O}}{\text{H}}$ have the same numerator, and the adjacent side is shorter than the hypotenuse. Dividing the same positive number by a smaller positive number gives a larger result, so $\tan\theta > \sin\theta$.
:::
:::
