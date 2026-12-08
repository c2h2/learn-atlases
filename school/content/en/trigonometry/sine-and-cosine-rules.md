A ship sails $12$ km from port on a bearing of $060^\circ$, then turns and sails $8$ km on a bearing of $170^\circ$. How far is it from port now? Draw the journey and you get a triangle — but not a right-angled one, so SOHCAHTOA from [[trigonometry/right-angled-triangles]] does not apply directly.

This lesson gives three results that work in **every** triangle: a formula for the area, the **sine rule** and the **cosine rule**. Each is proved by splitting the triangle into two right-angled triangles. Together they let you find every side and angle of a triangle from three pieces of information, as long as at least one of them is a side.

## Labelling a triangle

::: definition Standard labelling {#def-labels}
In a triangle $ABC$, the angles at the vertices are called $A$, $B$ and $C$, and the side **opposite** each angle gets the same letter in lower case: $a = BC$ is opposite $A$, $b = CA$ is opposite $B$, and $c = AB$ is opposite $C$.
:::

With this labelling, every formula below is a statement about pairs "angle and the side across from it", and it stays true when the letters are renamed in a cycle ($A \to B \to C \to A$).

The triangles in this lesson can have an obtuse angle, so we need sines and cosines of angles between $90^\circ$ and $180^\circ$. Your calculator gives them, and [[trigonometry/trig-graphs]] explains where they come from. For now, two facts are enough:

$$
\sin(180^\circ - \theta) = \sin\theta, \qquad \cos(180^\circ - \theta) = -\cos\theta.
$$ {#eq-supplement}

So $\sin 150^\circ = \sin 30^\circ = \dfrac12$, while $\cos 150^\circ = -\cos 30^\circ = -\dfrac{\sqrt3}{2}$. The cosine of an obtuse angle is negative; its sine is positive.

::: widget polygon
points: 0,0; 7,0; 2,4
angles: true
lengths: true
caption: Drag the corners. Whatever the shape, the sine rule $\dfrac{a}{\sin A} = \dfrac{b}{\sin B} = \dfrac{c}{\sin C}$ holds: check it with the lengths and angles shown. Make one angle obtuse and notice that the longest side is always opposite the largest angle.
:::

## The area of a triangle

You know that a triangle has area $\tfrac12 \times \text{base} \times \text{height}$. Trigonometry gives the height from a side and an angle.

::: theorem Area of a triangle {#thm-area}
In any triangle $ABC$,

$$
\text{Area} = \frac12ab\sin C.
$$ {#eq-area}

In words: half the product of two sides times the sine of the angle between them. By renaming, the area is also $\tfrac12bc\sin A$ and $\tfrac12ca\sin B$.
:::

::: proof
Take $BC = a$ as the base and drop the perpendicular from $A$ to the line $BC$, meeting it at $D$; let $h = AD$ be the height. If $C$ is acute, triangle $ADC$ is right-angled at $D$ with hypotenuse $AC = b$, so $h = b\sin C$. If $C$ is obtuse, $D$ lies on $BC$ extended beyond $C$, and the angle $ACD$ is $180^\circ - C$, so $h = b\sin(180^\circ - C) = b\sin C$ by [[#eq-supplement]]. If $C = 90^\circ$, then $h = b = b\sin 90^\circ$. In every case

$$
\text{Area} = \frac12 \times a \times h = \frac12ab\sin C.
$$
:::

::: example An area {#ex-area}
A triangle has sides $6$ cm and $9$ cm with an angle of $110^\circ$ between them. Find its area.
::: solution
By [[#thm-area]], Area $= \dfrac12 \times 6 \times 9 \times \sin 110^\circ = 27\sin 110^\circ = 25.37\ldots \approx 25.4$ cm².
:::
:::

::: warning The angle must be between the two sides
In $\tfrac12ab\sin C$, the angle $C$ is the one **between** sides $a$ and $b$ (the included angle). Using two sides and some other angle gives a wrong area. If the angle you know is not between the sides you know, first use the sine rule to find more of the triangle.
:::

## The sine rule

::: theorem The sine rule {#thm-sine-rule}
In any triangle $ABC$,

$$
\frac{a}{\sin A} = \frac{b}{\sin B} = \frac{c}{\sin C},
$$ {#eq-sine-rule}

or, turned upside down, $\dfrac{\sin A}{a} = \dfrac{\sin B}{b} = \dfrac{\sin C}{c}$.
:::

::: proof
The area of the triangle can be calculated from any of its three angles, so by [[#thm-area]],

$$
\frac12bc\sin A = \frac12ca\sin B = \frac12ab\sin C.
$$

Divide all three expressions by $\tfrac12abc$, which is positive:

$$
\frac{\sin A}{a} = \frac{\sin B}{b} = \frac{\sin C}{c}.
$$

Taking reciprocals gives [[#eq-sine-rule]].
:::

The sine rule says that each side is proportional to the sine of the opposite angle. Use it when you know a side and the angle opposite it — a complete "pair" — and one more side or angle. Write down only the two fractions you need.

::: example Finding sides {#ex-sine-side}
In triangle $ABC$, $A = 48^\circ$, $B = 70^\circ$ and $a = 12$ cm. Find $b$ and $c$.
::: solution
The pair $a$ and $A$ is complete. By the sine rule,

$$
\frac{b}{\sin 70^\circ} = \frac{12}{\sin 48^\circ} \quad\Longrightarrow\quad b = \frac{12\sin 70^\circ}{\sin 48^\circ} = 15.17\ldots \approx 15.2 \text{ cm}.
$$

The third angle is $C = 180^\circ - 48^\circ - 70^\circ = 62^\circ$, so

$$
c = \frac{12\sin 62^\circ}{\sin 48^\circ} = 14.25\ldots \approx 14.3 \text{ cm}.
$$

Check: the largest angle, $70^\circ$, is opposite the longest side, $b$.
:::
:::

::: example Finding an angle {#ex-sine-angle}
In triangle $ABC$, $a = 9$ cm, $b = 7$ cm and $A = 75^\circ$. Find $B$.
::: solution
Use the sine rule with sines on top, since the unknown is an angle:

$$
\frac{\sin B}{7} = \frac{\sin 75^\circ}{9} \quad\Longrightarrow\quad \sin B = \frac{7\sin 75^\circ}{9} = 0.7512\ldots
$$

so $B = \sin^{-1}(0.7512\ldots) = 48.7^\circ$ (to 1 d.p.). Could $B$ be obtuse, $180^\circ - 48.7^\circ = 131.3^\circ$? No: then $A + B = 206.3^\circ > 180^\circ$. Also $b < a$, so $B$ must be smaller than $A$.
:::
:::

## The ambiguous case

The last example hid a subtlety. Since $\sin\theta = \sin(180^\circ - \theta)$, the equation $\sin B = k$ with $0 < k < 1$ has **two** solutions between $0^\circ$ and $180^\circ$: an acute angle $B_1 = \sin^{-1}k$ and an obtuse one $B_2 = 180^\circ - B_1$. The calculator only gives $B_1$.

::: widget plot
f: sin(x*pi/180)
x: 0, 180
y: 0, 1.1
hlines: 0.9183
points: 66.67,0.9183; 113.33,0.9183
caption: The graph of $\sin x$ for $0^\circ \le x \le 180^\circ$ is symmetric about $x = 90^\circ$. The horizontal line $y = 0.9183$ meets it twice, at $66.7^\circ$ and $113.3^\circ$: both angles have the same sine. Only one of them comes from $\sin^{-1}$.
:::

::: theorem The ambiguous case {#thm-ambiguous}
Suppose you know two sides $a$, $b$ and the angle $A$ opposite $a$, with $A$ acute. If $b\sin A < a < b$, there are **two** different triangles with these measurements: one with $B$ acute and one with $B$ obtuse. If $a \ge b$, there is exactly one triangle; if $a = b\sin A$, exactly one (with $B = 90^\circ$); and if $a < b\sin A$, none.
:::

::: proof
Draw side $b = AC$ and the angle $A$ at $A$, with a ray from $A$ along which $B$ must lie. The distance from $C$ to that ray is $h = b\sin A$. A circle of radius $a$ about $C$ shows where $B$ can be. If $a < h$, the circle misses the ray: no triangle. If $a = h$, it touches the ray once, at the foot of the perpendicular: one right-angled triangle. If $h < a < b$, the circle cuts the line twice, and both crossing points lie on the ray, on the same side of $A$ (since $a < b = AC$, the point $A$ is outside the circle): two triangles, which are mirror images of each other across the perpendicular, so their angles at $B$ add up to $180^\circ$. If $a \ge b$, one crossing point lies on the ray and the other lies behind $A$ (or at $A$ when $a = b$), so only one triangle is possible.
:::

::: example Two triangles {#ex-ambiguous}
In triangle $ABC$, $A = 40^\circ$, $a = 7$ cm and $b = 10$ cm. Find the possible values of $B$, and of $c$.
::: solution
By the sine rule,

$$
\sin B = \frac{10\sin 40^\circ}{7} = 0.9182\ldots
$$

so $B = 66.7^\circ$ or $B = 180^\circ - 66.7^\circ = 113.3^\circ$. Both are possible, because $A + B < 180^\circ$ in each case (and indeed $b\sin A \approx 6.43 < 7 < 10$).

If $B = 66.67^\circ$, then $C = 180^\circ - 40^\circ - 66.67^\circ = 73.33^\circ$ and $c = \dfrac{7\sin 73.33^\circ}{\sin 40^\circ} \approx 10.4$ cm.

If $B = 113.33^\circ$, then $C = 26.67^\circ$ and $c = \dfrac{7\sin 26.67^\circ}{\sin 40^\circ} \approx 4.89$ cm.
:::
:::

::: warning Trusting the calculator's angle
When the sine rule gives $\sin B = k$, the calculator returns only the acute angle $\sin^{-1}k$. Whenever you use the sine rule to find an angle, stop and test the obtuse partner $180^\circ - \sin^{-1}k$: add it to the angle you already know. If the total is less than $180^\circ$, a second triangle exists and the question must tell you which one is meant (for example "$B$ is obtuse"); if the total is $180^\circ$ or more, the obtuse angle is impossible. A quick rule: if the side opposite the unknown angle is the shorter of the two known sides, the angle is acute and there is no ambiguity.
:::

::: quiz
In triangle $ABC$, $A = 30^\circ$, $b = 10$ cm and $a = 4$ cm. How many triangles fit these measurements?
- [x] none
- [ ] one
- [ ] two
- [ ] infinitely many
::: solution
$\sin B = \dfrac{10\sin 30^\circ}{4} = \dfrac{5}{4} > 1$, which is impossible for a sine. Geometrically, the shortest distance from $C$ to the line $AB$ is $b\sin A = 5$ cm, so a side of $4$ cm cannot reach.
:::
:::

## The cosine rule

When the information does not include a side together with its opposite angle — two sides and the angle between them, or all three sides — the sine rule cannot start. The cosine rule can.

::: theorem The cosine rule {#thm-cosine-rule}
In any triangle $ABC$,

$$
a^2 = b^2 + c^2 - 2bc\cos A,
$$ {#eq-cosine-rule}

and, rearranged to find an angle from three sides,

$$
\cos A = \frac{b^2 + c^2 - a^2}{2bc}.
$$ {#eq-cosine-angle}
:::

::: proof
Drop the perpendicular from $C$ to the line $AB$, meeting it at $D$, and let $h = CD$. First suppose $A$ is acute and $D$ lies between $A$ and $B$. In the right-angled triangle $ADC$, with hypotenuse $b$,

$$
AD = b\cos A, \qquad h = b\sin A, \qquad\text{and}\qquad h^2 + AD^2 = b^2
$$

by Pythagoras. Then $DB = c - b\cos A$, and Pythagoras in triangle $BDC$ gives

$$
\begin{aligned}
a^2 &= h^2 + (c - b\cos A)^2 \\
&= h^2 + c^2 - 2bc\cos A + b^2\cos^2 A \\
&= \bigl(h^2 + AD^2\bigr) + c^2 - 2bc\cos A \\
&= b^2 + c^2 - 2bc\cos A.
\end{aligned}
$$

If $D$ lies beyond $B$ the same calculation works with $DB = b\cos A - c$, which has the same square. If $A$ is obtuse, $D$ lies on $BA$ extended beyond $A$, with $AD = b\cos(180^\circ - A) = -b\cos A$ and $DB = c - b\cos A$ again, so the calculation is unchanged. If $A = 90^\circ$, $\cos A = 0$ and the rule is Pythagoras' theorem itself.
:::

::: intuition Pythagoras with a correction
When $A = 90^\circ$ the cosine rule is $a^2 = b^2 + c^2$. The term $-2bc\cos A$ is the correction for an angle that is not a right angle. If $A$ is acute, $\cos A > 0$ and $a^2$ is *less* than $b^2 + c^2$: closing the angle brings $B$ and $C$ together. If $A$ is obtuse, $\cos A < 0$ and $a^2$ is *more* than $b^2 + c^2$. So the sign of $b^2 + c^2 - a^2$ tells you at once whether the angle opposite $a$ is acute, right or obtuse.
:::

::: example Two sides and the included angle {#ex-cosine-side}
In triangle $ABC$, $b = 8$ cm, $c = 11$ cm and $A = 38^\circ$. Find $a$.
::: solution
By the cosine rule,

$$
a^2 = 8^2 + 11^2 - 2 \times 8 \times 11 \times \cos 38^\circ = 185 - 176\cos 38^\circ = 46.30\ldots
$$

so $a = \sqrt{46.30\ldots} = 6.80\ldots \approx 6.81$ cm.
:::
:::

::: example Three sides {#ex-cosine-angle}
A triangle has sides $5$ cm, $7$ cm and $9$ cm. Find its largest angle.
::: solution
The largest angle is opposite the longest side, $9$ cm. By [[#eq-cosine-angle]],

$$
\cos\theta = \frac{5^2 + 7^2 - 9^2}{2 \times 5 \times 7} = \frac{25 + 49 - 81}{70} = -\frac{7}{70} = -0.1,
$$

so $\theta = \cos^{-1}(-0.1) = 95.7^\circ$ (to 1 d.p.). The cosine is negative, so the angle is obtuse. Unlike the sine rule, the cosine rule never leaves an ambiguity: each cosine between $-1$ and $1$ belongs to exactly one angle between $0^\circ$ and $180^\circ$.
:::
:::

::: example The area of a field {#ex-field}
A triangular field has sides $40$ m, $55$ m and $70$ m. Find its area, to the nearest square metre.
::: solution
The area formula needs an angle, so first find one with the cosine rule. Any angle will do; take the angle $\theta$ between the sides $40$ m and $55$ m, opposite the side $70$ m:

$$
\cos\theta = \frac{40^2 + 55^2 - 70^2}{2 \times 40 \times 55} = \frac{1600 + 3025 - 4900}{4400} = -\frac{275}{4400} = -0.0625.
$$

So $\theta = 93.58\ldots^\circ$, just over a right angle. Then

$$
\text{Area} = \frac12 \times 40 \times 55 \times \sin\theta = 1100\sin 93.58\ldots^\circ = 1097.8\ldots \approx 1098 \text{ m}^2.
$$

Keep the unrounded angle in the calculator for the second step. There is also a formula for the area straight from the three sides, Heron's formula, which gives the same value.
:::
:::

::: quiz
In triangle $PQR$ you know $p = 9$, $q = 12$ and the angle $R = 50^\circ$. Which is the best first step?
- [ ] The sine rule, to find $P$
- [x] The cosine rule, to find $r$
- [ ] SOHCAHTOA, to find $r$
- [ ] The area formula, to find $P$
::: solution
The known angle $R$ is between the two known sides $p$ and $q$, and no side–angle pair is complete, so the sine rule cannot start. The cosine rule gives $r^2 = p^2 + q^2 - 2pq\cos R$. There is no right angle, so SOHCAHTOA does not apply.
:::
:::

::: remark Which rule?
- A side and its opposite angle are both known: use the **sine rule**.
- Two sides and the angle between them are known, or all three sides: use the **cosine rule**.
- After the first step, there is usually a complete pair, and the sine rule finishes the job. To find an angle, the cosine rule is safer than the sine rule, because it has no ambiguous case.
:::

::: example The ship {#ex-ship}
Solve the problem from the start of the lesson: a ship sails $12$ km from port $A$ on a bearing of $060^\circ$ to $B$, then $8$ km on a bearing of $170^\circ$ to $C$. Find the distance $AC$ and the bearing of $C$ from $A$.
::: solution
At $B$, the north line is parallel to the north line at $A$, so the bearing of $A$ from $B$ is $060^\circ + 180^\circ = 240^\circ$. The angle $ABC$ is the difference between the directions $BA$ ($240^\circ$) and $BC$ ($170^\circ$): $\angle ABC = 70^\circ$. By the cosine rule,

$$
AC^2 = 12^2 + 8^2 - 2 \times 12 \times 8 \times \cos 70^\circ = 208 - 192\cos 70^\circ = 142.33\ldots,
$$

so $AC = 11.9$ km (to 3 s.f.). For the angle at $A$, the sine rule:

$$
\sin\angle BAC = \frac{8\sin 70^\circ}{11.930\ldots} = 0.630\ldots, \qquad \angle BAC = 39.1^\circ.
$$

This angle is acute, as it must be, since it is opposite the shortest side. The ship turned clockwise, so $C$ is clockwise from $B$ as seen from $A$: the bearing of $C$ from $A$ is $060^\circ + 39.1^\circ = 099.1^\circ$.
:::
:::

::: application Surveying and navigation
The sine rule is the engine of triangulation: measure one baseline and the angles from its ends to a distant point, and the sine rule gives the distances to that point. The cosine rule turns two distances and the angle between them into a third distance, which is how a navigator who knows how far and in which directions a ship has sailed works out how far it is from port.
:::

::: history
Euclid's *Elements* (about 300 BC) already contains the cosine rule in geometric form: Propositions 12 and 13 of Book II compare the square on the side opposite an obtuse or acute angle with the sum of the squares on the other two sides, with a correction given by a rectangle. Versions of the sine rule for plane triangles appear in the work of astronomers of the medieval Islamic world, and Nasir al-Din al-Tusi presented it in the thirteenth century in a treatise that treated trigonometry as a subject in its own right. In Europe, Regiomontanus' *De triangulis omnibus* (written in 1464) set out the rules for solving triangles systematically.
:::

## Where this leads

The proofs in this lesson used sines and cosines of obtuse angles, which [[trigonometry/trig-graphs]] now defines properly for every angle. The area formula reappears in [[trigonometry/radians]] in the area of a segment of a circle, and the cosine rule is closely related to the scalar product of vectors in [[similarity-circles-vectors/vectors]] and later courses.

::: summary
- Label a triangle so that side $a$ is opposite angle $A$, and so on.
- Area $= \tfrac12ab\sin C$, with $C$ the angle between $a$ and $b$.
- Sine rule: $\dfrac{a}{\sin A} = \dfrac{b}{\sin B} = \dfrac{c}{\sin C}$; use it with a known side–angle pair.
- Cosine rule: $a^2 = b^2 + c^2 - 2bc\cos A$, or $\cos A = \dfrac{b^2 + c^2 - a^2}{2bc}$; use it with two sides and the included angle, or three sides.
- $\sin\theta = \sin(180^\circ - \theta)$, so finding an angle with the sine rule can give two answers (the ambiguous case); always check whether the obtuse one fits.
- The largest angle is opposite the longest side; a negative cosine means an obtuse angle.
:::

## Exercises

::: exercise Sine rule for a side {level=1 check="17.2"}
In triangle $ABC$, $A = 35^\circ$, $B = 80^\circ$ and $a = 10$ cm. Find $b$, to $3$ significant figures.
::: solution
$b = \dfrac{10\sin 80^\circ}{\sin 35^\circ} = 17.16\ldots \approx 17.2$ cm.
:::
:::

::: exercise Cosine rule for a side {level=1 check="sqrt(39)"}
In triangle $ABC$, $b = 5$, $c = 7$ and $A = 60^\circ$. Find the exact value of $a$.
::: solution
$a^2 = 25 + 49 - 2 \times 5 \times 7 \times \cos 60^\circ = 74 - 70 \times \dfrac12 = 39$, so $a = \sqrt{39}$.
:::
:::

::: exercise An area {level=1 check="20"}
Find the area of a triangle with sides $8$ cm and $10$ cm and an angle of $30^\circ$ between them.
::: solution
Area $= \dfrac12 \times 8 \times 10 \times \sin 30^\circ = 40 \times \dfrac12 = 20$ cm².
:::
:::

::: exercise The largest angle {level=2 check="82.8"}
A triangle has sides $4$, $5$ and $6$. Find its largest angle, in degrees to $1$ decimal place.
::: solution
The largest angle is opposite the side $6$: $\cos\theta = \dfrac{16 + 25 - 36}{2 \times 4 \times 5} = \dfrac{5}{40} = \dfrac18$, so $\theta = \cos^{-1}\left(\dfrac18\right) = 82.81\ldots^\circ \approx 82.8^\circ$.
:::
:::

::: exercise An angle from the area {level=2 check="48.6"}
A triangle has sides $8$ cm and $10$ cm, and the angle $C$ between them is acute. Its area is $30$ cm². Find $C$, in degrees to $1$ decimal place.
::: solution
$\dfrac12 \times 8 \times 10 \times \sin C = 30$, so $\sin C = \dfrac{30}{40} = 0.75$ and $C = \sin^{-1}(0.75) = 48.59\ldots^\circ \approx 48.6^\circ$. (The obtuse angle $131.4^\circ$ would give the same area, which is why the question says $C$ is acute.)
:::
:::

::: exercise An ambiguous triangle {level=2 check="123.6"}
In triangle $ABC$, $A = 30^\circ$, $a = 6$ cm and $b = 10$ cm. Show that there are two possible triangles, and find the obtuse value of $B$, in degrees to $1$ decimal place.
::: solution
$\sin B = \dfrac{10\sin 30^\circ}{6} = \dfrac56$, so $B = 56.44^\circ$ or $B = 180^\circ - 56.44^\circ = 123.56^\circ$. In both cases $A + B < 180^\circ$, so both triangles exist (equivalently, $b\sin A = 5 < 6 < 10$). The obtuse value is $123.6^\circ$.
:::
:::

::: exercise The sine rule from the area {level=3}
The proof of the sine rule above used the area formula. Give a second proof, without areas, by dropping the perpendicular from $C$ to the line $AB$ and finding its length in two ways. Assume $A$ and $B$ are both acute.
::: solution
Let the perpendicular from $C$ meet $AB$ at $D$, and let $h = CD$. Since $A$ and $B$ are acute, $D$ lies between $A$ and $B$. In the right-angled triangle $ADC$ the hypotenuse is $AC = b$, so $h = b\sin A$. In the right-angled triangle $BDC$ the hypotenuse is $BC = a$, so $h = a\sin B$. Hence $b\sin A = a\sin B$, and dividing by $\sin A\sin B$ gives $\dfrac{a}{\sin A} = \dfrac{b}{\sin B}$. Dropping the perpendicular from $A$ instead gives $\dfrac{b}{\sin B} = \dfrac{c}{\sin C}$ in the same way.
:::
:::

::: exercise A boat between two points {level=3 check="3.89"}
Point $B$ is $5$ km due east of point $A$. A boat $C$ is on a bearing of $040^\circ$ from $A$ and on a bearing of $320^\circ$ from $B$. Find the distance $AC$, to $3$ significant figures.
::: hint
Find the angles of triangle $ABC$ at $A$ and at $B$ first.
:::
::: solution
The direction $AB$ is due east, bearing $090^\circ$, so $\angle CAB = 90^\circ - 40^\circ = 50^\circ$. From $B$, the direction $BA$ is due west, bearing $270^\circ$, so $\angle CBA = 320^\circ - 270^\circ = 50^\circ$. The third angle is $C = 80^\circ$. By the sine rule,

$$
AC = \frac{5\sin 50^\circ}{\sin 80^\circ} = 3.889\ldots \approx 3.89 \text{ km}.
$$

(The triangle is isosceles, so also $AC = \dfrac{2.5}{\cos 50^\circ}$, which gives the same value.)
:::
:::

::: exercise Ambiguity in the cosine rule {level=3}
In triangle $ABC$, $A = 60^\circ$, $a = 7$ and $b = 8$. Use the cosine rule to find the possible values of $c$, and explain why there are two.
::: hint
Write the cosine rule with the unknown $c$ and solve the quadratic.
:::
::: solution
$a^2 = b^2 + c^2 - 2bc\cos A$ gives $49 = 64 + c^2 - 8c$, so $c^2 - 8c + 15 = 0$, that is $(c - 3)(c - 5) = 0$, and $c = 3$ or $c = 5$. Both are positive and give genuine triangles. We were given two sides and an angle that is *not* between them — the situation of [[#thm-ambiguous]], since $b\sin A = 4\sqrt3 \approx 6.93 < 7 < 8$ — so two triangles fit. The cosine rule shows the ambiguity as the two roots of a quadratic.
:::
:::
