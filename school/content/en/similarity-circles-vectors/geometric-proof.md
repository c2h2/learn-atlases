Draw any quadrilateral you like — long and thin, lopsided, nothing special — and mark the midpoints of its four sides. Join them up in order. The shape in the middle is always a parallelogram. You can check this on ten drawings, or a hundred, and it never fails. But how can you be *sure* it works for every quadrilateral, including the ones nobody has drawn?

Measuring cannot settle it: measurements are never exact, and there are infinitely many quadrilaterals. What settles it is a **proof** — a chain of reasoning that starts from facts we already know and reaches the result by steps that cannot fail. In this lesson you learn how to write such a proof in geometry: how to set it out, which reasons count, and how congruent and similar triangles do most of the work. Along the way we prove three useful theorems, including the one about the midpoints.

## What a proof is

::: definition Proof {#def-proof}
A **proof** of a statement is a sequence of statements, each of which is either

- something we are **given** in the question,
- a **definition** (for example, "a parallelogram has both pairs of opposite sides parallel"), or
- a fact that follows from earlier statements by a **result already proved** (an angle fact, a congruence condition, a circle theorem…),

and whose last statement is the result we want. Every statement after the given facts carries its **reason**.
:::

A good geometric proof is set out in three parts.

1. **Given:** what we know, in symbols. Draw a clear, labelled diagram and mark the given facts on it.
2. **To prove:** what we want, in symbols.
3. **Proof:** the statements in order, each with its reason in words or in brackets.

These are the reasons you may use. They all come from [[geometric-reasoning/parallel-lines]], [[geometric-reasoning/congruence]], [[similarity-circles-vectors/similarity]] and [[similarity-circles-vectors/circle-theorems]].

| type | standard reasons |
|---|---|
| lines and angles | angles on a straight line add up to $180^\circ$; angles at a point add up to $360^\circ$; vertically opposite angles are equal |
| parallel lines | alternate angles are equal; corresponding angles are equal; co-interior angles add up to $180^\circ$ |
| triangles | angles in a triangle add up to $180^\circ$; the exterior angle equals the sum of the interior opposite angles; base angles of an isosceles triangle are equal |
| congruence | SSS, SAS, ASA, RHS — and then "corresponding parts of congruent triangles are equal" |
| similarity | AA, SSS, SAS in proportion — and then "corresponding sides are in the same ratio" |
| circles | the circle theorems, each named in full |

::: warning Three ways a proof goes wrong
- **Reading from the diagram.** A diagram suggests what might be true; it proves nothing. Two lines that *look* parallel, or an angle that *looks* like $90^\circ$, may not be. Use only what is given or proved.
- **Assuming what you want to prove.** If the question asks you to prove $AB = AC$, you may not use $AB = AC$ anywhere in your proof — not even hidden inside "the triangle is isosceles".
- **Checking examples.** Measuring one diagram, or putting in numbers for the angles, shows that the result holds in that case only. A proof must work for every case allowed by the question, so work with letters.
:::

::: intuition Plan backwards, write forwards
Most proofs are found by working **backwards** from the result. Ask: "What would I need to know to conclude this?" To prove two lengths equal, you might need two congruent triangles that contain them; to prove those congruent, you need three matching facts; which of them are given, and which follow from parallel lines or a circle theorem? Sketch this plan in rough. Then write the proof **forwards**, starting from the given facts, so that every statement rests only on statements above it. A proof that is written in the order it was discovered is often hard to follow.
:::

::: example Two angle bisectors {#ex-bisectors}
$ABCD$ is a parallelogram. The bisectors of the angles at $A$ and $B$ meet at $P$. Prove that $\angle APB = 90^\circ$.
::: solution
**Given:** $ABCD$ is a parallelogram; $AP$ bisects $\angle DAB$; $BP$ bisects $\angle ABC$.

**To prove:** $\angle APB = 90^\circ$.

**Proof.** Write $\angle DAB = 2a$ and $\angle ABC = 2b$. Then

1. $\angle PAB = a$ and $\angle PBA = b$ (the lines bisect the angles).
2. $AD \parallel BC$ (definition of a parallelogram), so $2a + 2b = 180^\circ$ (co-interior angles add up to $180^\circ$), and therefore $a + b = 90^\circ$.
3. In triangle $APB$: $\angle APB = 180^\circ - a - b$ (angles in a triangle add up to $180^\circ$) $= 180^\circ - 90^\circ = 90^\circ$.

We used letters $a$ and $b$, not numbers, so the proof holds for every parallelogram.
:::
:::

## Proofs with congruent triangles

To prove that two lengths or two angles are equal, a very good plan is: find two triangles that contain them, prove the triangles congruent, and conclude that the corresponding parts are equal. Choose the triangles, then list three matching facts with a reason for each, then name the condition.

::: theorem Diagonals of a parallelogram {#thm-diagonals}
The diagonals of a parallelogram bisect each other.
:::

::: proof
**Given:** $ABCD$ is a parallelogram whose diagonals $AC$ and $BD$ meet at $X$. **To prove:** $AX = XC$ and $BX = XD$.

1. $AB \parallel DC$ (definition of a parallelogram).
2. $\angle XAB = \angle XCD$ (alternate angles, $AB \parallel DC$, with transversal $AC$).
3. $\angle XBA = \angle XDC$ (alternate angles, $AB \parallel DC$, with transversal $BD$).
4. $AB = DC$ (opposite sides of a parallelogram are equal; see the exercises for a proof).
5. So $\triangle XAB \cong \triangle XCD$ (ASA), and hence $AX = CX$ and $BX = DX$ (corresponding sides of congruent triangles).
:::

::: widget polygon
points: 0,0; 6,0; 8,4; 2,4
diagonals: true
lengths: true
caption: A parallelogram with its diagonals. Their crossing point is $(4, 2)$, the midpoint of both diagonals, as [[#thm-diagonals]] says. Drag a corner: once the shape is no longer a parallelogram (the widget says what it is), the diagonals in general no longer bisect each other.
:::

::: example The line to the midpoint of the base {#ex-isosceles}
Triangle $ABC$ has $AB = AC$, and $M$ is the midpoint of $BC$. Prove that $AM$ is perpendicular to $BC$.
::: solution
**Given:** $AB = AC$; $BM = MC$. **To prove:** $\angle AMB = 90^\circ$.

1. $AB = AC$ (given).
2. $BM = CM$ ($M$ is the midpoint of $BC$).
3. $AM$ is a side of both triangles $ABM$ and $ACM$ (common side).
4. So $\triangle ABM \cong \triangle ACM$ (SSS).
5. Hence $\angle AMB = \angle AMC$ (corresponding angles of congruent triangles).
6. $\angle AMB + \angle AMC = 180^\circ$ (angles on a straight line), so $2\angle AMB = 180^\circ$ and $\angle AMB = 90^\circ$.
:::
:::

::: example Two lines in a square {#ex-square}
$ABCD$ is a square. $E$ is a point on $BC$ and $F$ is a point on $CD$ with $BE = CF$. Prove that $AE = BF$ and that $AE$ is perpendicular to $BF$.
::: solution
**Congruence.** Compare triangles $ABE$ and $BCF$.

1. $AB = BC$ (sides of a square).
2. $\angle ABE = \angle BCF = 90^\circ$ (angles of a square).
3. $BE = CF$ (given).
4. So $\triangle ABE \cong \triangle BCF$ (SAS), and therefore $AE = BF$ and $\angle BAE = \angle CBF$ (corresponding parts).

**Perpendicular.** Let $AE$ and $BF$ meet at $G$, and write $x = \angle BAE = \angle CBF$.

5. $\angle ABG = \angle ABC - \angle CBF = 90^\circ - x$.
6. In triangle $ABG$: $\angle AGB = 180^\circ - \angle GAB - \angle ABG = 180^\circ - x - (90^\circ - x) = 90^\circ$ (angles in a triangle).

So $AE \perp BF$.
:::
:::

::: quiz
A student proves two triangles congruent using "$\angle A = \angle P$, $\angle B = \angle Q$, $\angle C = \angle R$". What is wrong?
- [ ] Nothing: three facts are always enough.
- [x] Three equal angles show the triangles are similar, not congruent; at least one pair of equal sides is needed.
- [ ] The angles must be listed in a different order.
- [ ] Angles can never be used to prove congruence.
::: solution
Triangles with equal angles can have different sizes, so AAA is a condition for **similarity** only. ASA, with one pair of corresponding sides equal as well, would prove congruence.
:::
:::

## Proofs with similar triangles

When a proof is about **ratios** or **products** of lengths, look for similar triangles. A product such as $AX \cdot XB = CX \cdot XD$ is a ratio in disguise: it says $\dfrac{AX}{CX} = \dfrac{XD}{XB}$.

::: theorem The midpoint theorem {#thm-midpoint}
The line segment joining the midpoints of two sides of a triangle is parallel to the third side and half as long.
:::

::: proof
**Given:** in triangle $ABC$, $M$ is the midpoint of $AB$ and $N$ is the midpoint of $AC$. **To prove:** $MN \parallel BC$ and $MN = \tfrac12 BC$.

1. $\dfrac{AM}{AB} = \dfrac12$ and $\dfrac{AN}{AC} = \dfrac12$ ($M$, $N$ are midpoints).
2. $\angle MAN = \angle BAC$ (common angle).
3. So $\triangle AMN \sim \triangle ABC$ (two sides in proportion and the included angle equal), with scale factor $\tfrac12$.
4. Hence $MN = \tfrac12 BC$ (corresponding sides) and $\angle AMN = \angle ABC$ (corresponding angles of similar triangles).
5. $\angle AMN$ and $\angle ABC$ are corresponding angles where the line $AB$ crosses $MN$ and $BC$, and they are equal, so $MN \parallel BC$.
:::

Now the puzzle from the start of the lesson can be solved.

::: example The midpoint parallelogram {#ex-varignon}
$ABCD$ is any quadrilateral, and $P$, $Q$, $R$, $S$ are the midpoints of $AB$, $BC$, $CD$, $DA$. Prove that $PQRS$ is a parallelogram.
::: solution
Draw the diagonal $AC$.

1. In triangle $ABC$, $P$ and $Q$ are the midpoints of $AB$ and $BC$, so $PQ \parallel AC$ and $PQ = \tfrac12 AC$ (midpoint theorem).
2. In triangle $ADC$, $S$ and $R$ are the midpoints of $AD$ and $DC$, so $SR \parallel AC$ and $SR = \tfrac12 AC$ (midpoint theorem).
3. Hence $PQ \parallel SR$ (both parallel to $AC$) and $PQ = SR$ (both equal to $\tfrac12 AC$).
4. A quadrilateral with one pair of opposite sides both equal and parallel is a parallelogram, so $PQRS$ is a parallelogram.

The argument never used the shape of $ABCD$, so it holds for every quadrilateral — the result is known as **Varignon's theorem**.
:::
:::

::: widget polygon
points: 4,0; 7,3; 3.5,5; 0.5,2
lengths: true
caption: The corners of this shape are the midpoints of the sides of the quadrilateral with corners $(0, 0)$, $(8, 0)$, $(6, 6)$ and $(1, 4)$. Opposite sides have equal lengths and the widget names it a parallelogram. The two sides of length $4.24$ are half of the diagonal from $(0, 0)$ to $(6, 6)$, which has length $\sqrt{72} \approx 8.49$, just as the midpoint theorem says.
:::

::: theorem Intersecting chords {#thm-chords}
If two chords $AB$ and $CD$ of a circle cross at a point $X$ inside the circle, then

$$
AX \cdot XB = CX \cdot XD.
$$ {#eq-chords}
:::

::: proof
Join $AC$ and $DB$, and compare triangles $AXC$ and $DXB$.

1. $\angle AXC = \angle DXB$ (vertically opposite angles).
2. $\angle CAB = \angle CDB$ (angles in the same segment, both subtended by the arc $CB$), that is $\angle XAC = \angle XDB$.
3. So $\triangle AXC \sim \triangle DXB$ (AA), with $A \leftrightarrow D$, $X \leftrightarrow X$, $C \leftrightarrow B$.
4. Hence $\dfrac{AX}{DX} = \dfrac{XC}{XB}$ (corresponding sides of similar triangles are in the same ratio).
5. Multiplying both sides by $DX \cdot XB$ gives $AX \cdot XB = CX \cdot XD$.
:::

::: example Using intersecting chords {#ex-chords}
Chords $AB$ and $CD$ of a circle cross at $X$. $AX = 4$ cm, $XB = 6$ cm and $CX = 3$ cm. Find $XD$ and the length of the chord $CD$.
::: solution
By [[#thm-chords]], $AX \cdot XB = CX \cdot XD$, so

$$
4 \times 6 = 3 \times XD \quad\Longrightarrow\quad XD = \frac{24}{3} = 8 \text{ cm}.
$$

The chord $CD = CX + XD = 3 + 8 = 11$ cm.
:::
:::

::: intuition Why the product stays the same
Fix the point $X$ and turn a chord about it. When one part of the chord gets shorter, the other part gets longer in exactly the right proportion: the product of the two parts is the same for every chord through $X$. In [[olympiad-geometry-2/power-of-a-point]] this product is called the **power** of the point $X$, and it is a powerful tool in competition geometry.
:::

## Converses and counterexamples

Many theorems have the form "if $P$, then $Q$". Swapping the two parts gives a new statement.

::: definition Converse {#def-converse}
The **converse** of the statement "if $P$, then $Q$" is the statement "if $Q$, then $P$". A statement and its converse are different statements: one can be true while the other is false. If both are true, we write "$P$ if and only if $Q$".
:::

To show a statement is **false**, one **counterexample** is enough: a single case where the "if" part holds and the "then" part does not.

::: example True and false converses {#ex-converse}
For each statement, write the converse and decide whether it is true.

(a) If a quadrilateral is a square, then its diagonals are equal.

(b) If a triangle has a right angle at $C$, then $AC^2 + BC^2 = AB^2$.
::: solution
(a) Converse: "If the diagonals of a quadrilateral are equal, then it is a square." This is **false**. Counterexample: a rectangle $2$ cm by $4$ cm has equal diagonals (both $\sqrt{20}$ cm, by Pythagoras) but is not a square.

(b) Converse: "If $AC^2 + BC^2 = AB^2$ in triangle $ABC$, then the angle at $C$ is a right angle." This is **true**: it is the converse of Pythagoras' theorem from [[geometric-reasoning/pythagoras]]. A proof: build a right-angled triangle with shorter sides $AC$ and $BC$; by Pythagoras its hypotenuse is $\sqrt{AC^2 + BC^2} = AB$, so it is congruent to $\triangle ABC$ (SSS), and the angle at $C$ is $90^\circ$.
:::
:::

::: quiz
Which of these is a counterexample to the statement "if a quadrilateral has four equal sides, then it is a square"?
- [ ] A square with sides $3$ cm.
- [x] A rhombus with sides $3$ cm and angles $60^\circ$ and $120^\circ$.
- [ ] A rectangle $3$ cm by $5$ cm.
- [ ] A kite with sides $3$, $3$, $5$, $5$ cm.
::: solution
A counterexample must satisfy the "if" part (four equal sides) and fail the "then" part (not a square). The rhombus does both. The square satisfies both parts, and the rectangle and the kite do not have four equal sides, so they say nothing about the statement.
:::
:::

::: remark The converses you have already met
Several facts in this course are true in both directions: the opposite angles of a quadrilateral add up to $180^\circ$ **if and only if** it is cyclic; a line joining the centre to a chord is perpendicular to it if and only if it passes through the chord's midpoint. When you use a converse, say so: "the opposite angles add up to $180^\circ$, so $ABCD$ is cyclic (converse of the cyclic quadrilateral theorem)".
:::

::: history
Euclid's *Elements*, written around $300$ BC, set the pattern for proof for more than two thousand years: a short list of definitions and **axioms** (facts accepted without proof), and then hundreds of theorems, each proved from the axioms and the theorems before it. Later mathematicians found small gaps — some of Euclid's steps relied on what a diagram showed, such as two circles crossing. In $1899$ David Hilbert published *Foundations of Geometry*, with a complete list of axioms from which every theorem of Euclid could be proved without looking at a diagram at all.
:::

## Where this leads

Writing a clear proof is a skill used everywhere in mathematics, not only in geometry: [[sequences-and-proof/proof]] and [[sequences-and-proof/proof-by-contradiction]] apply the same discipline to numbers and algebra. In [[similarity-circles-vectors/vector-geometry]] you will prove the midpoint theorem and Varignon's theorem a second way, with vectors instead of triangles. Competition geometry, from [[olympiad-geometry-1/congruence-tricks]] onwards, is built from exactly the moves in this lesson.

::: summary
- A **proof** is a chain of statements, each given, a definition, or justified by a result already proved, ending with what we want.
- Set it out as **Given**, **To prove**, **Proof**, with a reason for every step; never read facts off the diagram or assume the result.
- To prove lengths or angles equal, find **congruent triangles** (SSS, SAS, ASA, RHS) and use corresponding parts.
- For ratios and products of lengths, find **similar triangles** (AA, SSS, SAS in proportion).
- The diagonals of a parallelogram bisect each other; the midpoint theorem: $MN \parallel BC$ and $MN = \tfrac12 BC$.
- Intersecting chords: $AX \cdot XB = CX \cdot XD$.
- The **converse** of "if $P$ then $Q$" is "if $Q$ then $P$"; it needs its own proof, and one **counterexample** shows a statement is false.
:::

## Exercises

::: exercise Intersecting chords {level=1 check="10"}
Chords $AB$ and $CD$ cross at $X$, with $AX = 5$ cm, $XB = 8$ cm and $CX = 4$ cm. Find $XD$.
::: solution
$AX \cdot XB = CX \cdot XD$ (intersecting chords), so $5 \times 8 = 4 \times XD$ and $XD = \dfrac{40}{4} = 10$ cm.
:::
:::

::: exercise The midpoint theorem {level=1 check="7"}
In triangle $ABC$, $BC = 14$ cm. $M$ is the midpoint of $AB$ and $N$ is the midpoint of $AC$. Find $MN$.
::: solution
By the midpoint theorem, $MN = \tfrac12 BC = 7$ cm.
:::
:::

::: exercise Writing a converse {level=1}
Write the converse of the statement "if $AB$ is a diameter of a circle and $P$ is on the circle, then $\angle APB = 90^\circ$". Do you think the converse is true?
::: solution
Converse: "If $A$, $B$, $P$ are on a circle and $\angle APB = 90^\circ$, then $AB$ is a diameter." It is true: the angle at the centre subtended by $AB$ is $2 \times 90^\circ = 180^\circ$ (angle at the centre is twice the angle at the circumference), so $A$, $O$ and $B$ lie on a straight line and $AB$ passes through the centre.
:::
:::

::: exercise Opposite sides of a parallelogram {level=2}
$ABCD$ is a parallelogram. By drawing the diagonal $AC$, prove that $AB = CD$ and $AD = CB$.
::: solution
Compare triangles $ABC$ and $CDA$.

1. $\angle BAC = \angle DCA$ (alternate angles, $AB \parallel DC$).
2. $\angle BCA = \angle DAC$ (alternate angles, $AD \parallel BC$).
3. $AC$ is common.
4. So $\triangle ABC \cong \triangle CDA$ (ASA), and $AB = CD$, $BC = DA$ (corresponding sides of congruent triangles).
:::
:::

::: exercise An unknown part of a chord {level=2 check="3"}
Chords $AB$ and $CD$ cross at $X$. $AX = x$ cm, $XB = (x + 5)$ cm, $CX = 6$ cm and $XD = 4$ cm. Find $x$.
::: solution
By intersecting chords, $x(x + 5) = 6 \times 4 = 24$, so $x^2 + 5x - 24 = 0$, which factorises as $(x + 8)(x - 3) = 0$. A length is positive, so $x = 3$.
:::
:::

::: exercise Equal lines in an isosceles triangle {level=2}
Triangle $ABC$ has $AB = AC$. $D$ is on $AB$ and $E$ is on $AC$ with $BD = CE$. Prove that $BE = CD$.
::: hint
Compare triangles $DBC$ and $ECB$.
:::
::: solution
1. $BD = CE$ (given).
2. $\angle DBC = \angle ECB$ (base angles of the isosceles triangle $ABC$).
3. $BC$ is common.
4. So $\triangle DBC \cong \triangle ECB$ (SAS), and $CD = BE$ (corresponding sides of congruent triangles).
:::
:::

::: exercise The tangent–secant theorem {level=3}
From a point $T$ outside a circle, a tangent touches the circle at $A$, and a line through $T$ cuts the circle at $B$ and $C$, with $B$ between $T$ and $C$. Prove that $TA^2 = TB \cdot TC$.
::: hint
Compare triangles $TAB$ and $TCA$. Which circle theorem gives a second pair of equal angles?
:::
::: solution
1. $\angle ATB = \angle CTA$ (common angle at $T$).
2. $\angle TAB = \angle ACB$ (alternate segment theorem: the angle between the tangent $TA$ and the chord $AB$ equals the angle in the alternate segment), that is $\angle TAB = \angle TCA$.
3. So $\triangle TAB \sim \triangle TCA$ (AA), with $T \leftrightarrow T$, $A \leftrightarrow C$, $B \leftrightarrow A$.
4. Hence $\dfrac{TA}{TC} = \dfrac{TB}{TA}$ (corresponding sides in the same ratio), and multiplying by $TA \cdot TC$ gives $TA^2 = TB \cdot TC$.
:::
:::

::: exercise Using the tangent–secant theorem {level=3 check="6"}
From a point $T$ a tangent $TA$ is drawn to a circle, and a line through $T$ cuts the circle at $B$ and $C$, with $TB = 4$ cm and $BC = 5$ cm. Find $TA$.
::: hint
Use the result of the previous exercise. What is $TC$?
:::
::: solution
$TC = TB + BC = 4 + 5 = 9$ cm. By the tangent–secant theorem, $TA^2 = TB \cdot TC = 4 \times 9 = 36$, so $TA = 6$ cm.
:::
:::

::: exercise The angle bisector theorem {level=3}
In triangle $ABC$, the bisector of the angle at $A$ meets $BC$ at $D$. Prove that $\dfrac{BD}{DC} = \dfrac{AB}{AC}$.
::: hint
Draw the line through $C$ parallel to $DA$, and extend $BA$ beyond $A$ to meet it at $E$. Show that triangle $ACE$ is isosceles.
:::
::: solution
Let the line through $C$ parallel to $AD$ meet the line $BA$, extended beyond $A$, at $E$. Write $\angle BAD = \angle DAC = \alpha$ ($AD$ bisects the angle).

1. $\angle ACE = \angle DAC = \alpha$ (alternate angles, $AD \parallel EC$, with transversal $AC$).
2. $\angle AEC = \angle BAD = \alpha$ (corresponding angles, $AD \parallel EC$, with transversal $BE$).
3. So $\triangle ACE$ has two equal angles at $C$ and $E$, and $AE = AC$ (sides opposite equal angles).
4. In triangle $BEC$, $AD$ is parallel to $EC$, so $\triangle BAD \sim \triangle BEC$ (AA: common angle $B$, corresponding angles at $A$ and $E$). Therefore $\dfrac{BD}{BC} = \dfrac{BA}{BE}$, and since $BC = BD + DC$ and $BE = BA + AE$, this gives $\dfrac{BD}{DC} = \dfrac{BA}{AE}$. (Cross-multiply: $BD(BA + AE) = BA(BD + DC)$, so $BD \cdot AE = BA \cdot DC$.)
5. Using $AE = AC$ from step 3: $\dfrac{BD}{DC} = \dfrac{AB}{AC}$.
:::
:::
