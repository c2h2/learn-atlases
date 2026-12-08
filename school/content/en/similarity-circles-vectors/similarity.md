A photograph is printed in two sizes, $10$ cm by $15$ cm and $20$ cm by $30$ cm. Nobody would say they show different pictures: every length in the large print is twice the matching length in the small one, and every angle is the same. But the large print needs four times as much paper, not twice as much. And a model car that is a $\tfrac{1}{18}$ copy of a real one is not $\tfrac{1}{18}$ of its weight but far, far lighter.

Shapes that are exact enlargements of each other are called **similar**. In this lesson we make the idea precise, find quick tests for when two triangles are similar, use them to calculate lengths we cannot measure, and discover how areas and volumes change when lengths are scaled — the reason the large print needs four times the paper.

## Similar shapes

In [[geometric-reasoning/transformations]] you met enlargement: every point moves away from (or towards) a centre so that its distance from the centre is multiplied by the **scale factor** $k$. An enlargement multiplies every length by $k$ and keeps every angle the same. Similar shapes are exactly the shapes that an enlargement can turn into one another, once we also allow them to be moved, turned or flipped over.

::: definition Similar shapes {#def-similar}
Two shapes are **similar** if one of them is congruent to an enlargement of the other. The enlargement's scale factor $k > 0$ is the **scale factor** from the first shape to the second.

For two polygons this means: their vertices can be matched up so that

- every pair of **corresponding angles** is equal, and
- every pair of **corresponding sides** is in the same ratio $k$.
:::

Congruent shapes are the special case $k = 1$. When $k > 1$ the second shape is larger, and when $0 < k < 1$ it is smaller. The scale factor from the second shape back to the first is $\dfrac{1}{k}$.

To find a scale factor, divide a length in the new shape by the *matching* length in the old one:

$$
k = \frac{\text{length in the new shape}}{\text{corresponding length in the original shape}}.
$$ {#eq-scale-factor}

::: example Are these rectangles similar? {#ex-rectangles}
Rectangle $P$ is $4$ cm by $6$ cm, rectangle $Q$ is $6$ cm by $9$ cm and rectangle $R$ is $5$ cm by $7$ cm. Which of $Q$ and $R$ are similar to $P$?
::: solution
All the angles of every rectangle are $90^\circ$, so the angles always match. What matters is the sides. Match short side with short side and long side with long side.

- $P$ to $Q$: $\dfrac{6}{4} = 1.5$ and $\dfrac{9}{6} = 1.5$. The ratios are equal, so $Q$ is similar to $P$ with scale factor $1.5$.
- $P$ to $R$: $\dfrac{5}{4} = 1.25$ but $\dfrac{7}{6} = 1.1\overline{6}$. The ratios differ, so $R$ is **not** similar to $P$: it is a little too short for its width.
:::
:::

::: warning Adding is not enlarging
A common mistake is to think that adding the same amount to every side keeps the shape. Adding $1$ cm to both sides of the $4$ by $6$ rectangle gives $5$ by $7$, which is not similar, as [[#ex-rectangles]] shows. An enlargement **multiplies** every length by the same number. Ask "how many times bigger?", never "how much bigger?".
:::

For polygons other than triangles you need *both* conditions. A square and a rhombus with the same side length have their sides in ratio $1$ but different angles; a square and a $1$ by $2$ rectangle have equal angles but sides in different ratios. Neither pair is similar. Triangles are special: there, one condition is enough, as we shall see.

::: quiz
A rectangle is $8$ cm by $12$ cm. Which of these rectangles is similar to it?
- [ ] $10$ cm by $14$ cm
- [x] $10$ cm by $15$ cm
- [ ] $12$ cm by $16$ cm
- [x] $2$ cm by $3$ cm
::: solution
The long side must be $\dfrac{12}{8} = 1.5$ times the short side. $15 = 1.5 \times 10$ and $3 = 1.5 \times 2$, so these two are similar. For $10$ by $14$ the ratio is $1.4$, and for $12$ by $16$ it is $1.\overline{3}$.
:::
:::

## Similar triangles

Checking three angles *and* three ratios of sides is a lot of work. For triangles, far less is needed. Write $\triangle ABC \sim \triangle DEF$ ("is similar to") with the vertices in matching order: $A$ corresponds to $D$, $B$ to $E$ and $C$ to $F$.

::: theorem Conditions for similar triangles {#thm-similar-triangles}
Two triangles $ABC$ and $DEF$ are similar if any one of these holds.

- **AA** (angle–angle): two angles of one are equal to two angles of the other, $\angle A = \angle D$ and $\angle B = \angle E$.
- **SSS** (three sides in proportion): $\dfrac{DE}{AB} = \dfrac{EF}{BC} = \dfrac{FD}{CA}$.
- **SAS** (two sides in proportion and the included angle equal): $\dfrac{DE}{AB} = \dfrac{DF}{AC}$ and $\angle A = \angle D$.
:::

::: proof
The idea is the same each time: enlarge the first triangle until it is the right size, then use a congruence condition from [[geometric-reasoning/congruence]].

**AA.** Let $k = \dfrac{DE}{AB}$ and enlarge $\triangle ABC$ by scale factor $k$ to get $\triangle A'B'C'$. Enlargement keeps angles, so $\angle A' = \angle A = \angle D$ and $\angle B' = \angle B = \angle E$, and it multiplies lengths by $k$, so $A'B' = k \cdot AB = DE$. Triangles $A'B'C'$ and $DEF$ have two angles and the side between them equal, so they are congruent (ASA). Hence $\triangle DEF$ is congruent to an enlargement of $\triangle ABC$: the triangles are similar.

**SSS.** Let $k$ be the common ratio and enlarge $\triangle ABC$ by $k$. The image has sides $k \cdot AB = DE$, $k \cdot BC = EF$ and $k \cdot CA = FD$, so it is congruent to $\triangle DEF$ (SSS).

**SAS.** Enlarge by $k = \dfrac{DE}{AB} = \dfrac{DF}{AC}$. The image has $A'B' = DE$, $A'C' = DF$ and $\angle A' = \angle A = \angle D$, so it is congruent to $\triangle DEF$ (SAS).
:::

Since the angles of a triangle add up to $180^\circ$, two equal pairs of angles force the third pair to be equal as well. So AA is the same as "all three angles equal", and it is by far the most used test.

::: warning Match the vertices carefully
Similar triangles in a diagram are often turned or flipped, and the corresponding sides are not always the ones that look alike. Find the equal angles first, write the similarity with the vertices in matching order (for example $\triangle XAB \sim \triangle XDC$), and read the corresponding sides from the letters: $XA \leftrightarrow XD$, $AB \leftrightarrow DC$, $XB \leftrightarrow XC$. The side opposite the equal angle in one triangle corresponds to the side opposite the equal angle in the other.
:::

::: widget polygon
points: 0,0; 6,0; 2,4
angles: true
lengths: true
caption: Note the three angles and three sides of this triangle, then drag the corners to $(0, 0)$, $(9, 0)$ and $(3, 6)$. The angles stay exactly the same and every side is multiplied by $1.5$: the two triangles are similar. Now move only one corner and watch the angles change — the shape is no longer similar.
:::

### Two standard pictures

Two arrangements of similar triangles appear again and again.

**A line parallel to one side.** If a line cuts two sides of a triangle and is parallel to the third side, it cuts off a small triangle similar to the whole one. In the triangle $ABC$ below with $DE \parallel BC$, the angle at $A$ is shared, and $\angle ADE = \angle ABC$ because they are corresponding angles ([[geometric-reasoning/parallel-lines]]). So $\triangle ADE \sim \triangle ABC$ by AA.

**The hourglass.** If two lines cross at $X$ and the segments $AB$ and $DC$ joining them are parallel, then $\triangle XAB \sim \triangle XDC$: the angles at $X$ are vertically opposite, and the angles at $A$ and $D$ are alternate angles.

::: example A line parallel to the base {#ex-parallel}
In triangle $ABC$, the point $D$ lies on $AB$ and $E$ lies on $AC$, with $DE$ parallel to $BC$. $AD = 4$ cm, $DB = 6$ cm, $DE = 5$ cm and $AE = 3$ cm. Find $BC$ and $EC$.
::: solution
$\angle A$ is common to both triangles, and $\angle ADE = \angle ABC$ (corresponding angles, $DE \parallel BC$). So $\triangle ADE \sim \triangle ABC$ (AA).

Corresponding sides: $AD \leftrightarrow AB$, $DE \leftrightarrow BC$, $AE \leftrightarrow AC$. The whole side is $AB = 4 + 6 = 10$ cm, so the scale factor from the small triangle to the large one is

$$
k = \frac{AB}{AD} = \frac{10}{4} = 2.5.
$$

Then $BC = 2.5 \times DE = 2.5 \times 5 = 12.5$ cm and $AC = 2.5 \times AE = 2.5 \times 3 = 7.5$ cm, so $EC = AC - AE = 7.5 - 3 = 4.5$ cm.
:::
:::

The most common error in this kind of question is to use $DB$ instead of $AB$: the scale factor compares the *whole* side of the large triangle with the matching side of the small one, and $6 \div 4$ would be wrong.

::: example The hourglass {#ex-hourglass}
The lines $AD$ and $BC$ cross at $X$, and $AB$ is parallel to $CD$. $AX = 6$ cm, $XD = 9$ cm, $BX = 5$ cm and $AB = 8$ cm. Find $CD$ and $XC$.
::: solution
$\angle AXB = \angle DXC$ (vertically opposite) and $\angle XAB = \angle XDC$ (alternate angles, $AB \parallel CD$). So $\triangle XAB \sim \triangle XDC$ (AA), with $X \leftrightarrow X$, $A \leftrightarrow D$, $B \leftrightarrow C$.

The scale factor from $\triangle XAB$ to $\triangle XDC$ is

$$
k = \frac{XD}{XA} = \frac{9}{6} = 1.5.
$$

So $CD = 1.5 \times AB = 1.5 \times 8 = 12$ cm and $XC = 1.5 \times XB = 1.5 \times 5 = 7.5$ cm.
:::
:::

::: example Measuring a tree by its shadow {#ex-shadow}
At the same moment on a sunny day, a person $1.8$ m tall casts a shadow $2.4$ m long and a tree casts a shadow $16$ m long on level ground. How tall is the tree?
::: solution
The Sun's rays are parallel, so they meet the ground at the same angle for the person and for the tree; both stand at right angles to the ground. Each object, its shadow and the ray through its top form a right-angled triangle, and these two triangles have two equal angles, so they are similar (AA).

The scale factor from the person's triangle to the tree's is $k = \dfrac{16}{2.4} = \dfrac{20}{3}$, so the tree is

$$
1.8 \times \frac{20}{3} = 12 \text{ m tall}.
$$
:::
:::

::: quiz
Triangle $PQR$ has $PQ = 6$, $PR = 8$ and $\angle P = 50^\circ$. Triangle $STU$ has $ST = 9$, $SU = 12$ and $\angle S = 50^\circ$. Which statement is true?
- [x] They are similar by SAS, with scale factor $1.5$.
- [ ] They are similar by AA.
- [ ] They are congruent.
- [ ] There is not enough information to decide.
::: solution
$\dfrac{ST}{PQ} = \dfrac{9}{6} = 1.5$ and $\dfrac{SU}{PR} = \dfrac{12}{8} = 1.5$, and the angles between these sides are both $50^\circ$. That is the SAS condition for similarity. We know only one angle of each triangle, so AA cannot be used directly, and the sides are different, so they are not congruent.
:::
:::

## Area and volume scale factors

Back to the photographs. The large print has sides $2$ times as long, but its area is $20 \times 30 = 600$ cm², while the small one has $10 \times 15 = 150$ cm²: four times as much. Lengths, areas and volumes scale differently.

::: theorem Area and volume scale factors {#thm-area-volume}
If two shapes are similar with length scale factor $k$, then

$$
\frac{\text{area of the image}}{\text{area of the original}} = k^2 \qquad\text{and, for solids,}\qquad \frac{\text{volume of the image}}{\text{volume of the original}} = k^3.
$$ {#eq-area-volume}

This is true for any lengths (perimeters, heights, radii), any areas (surface areas, cross-sections) and any volumes (capacities, and masses of solids made of the same material).
:::

::: proof
**Areas.** Start with a triangle of base $b$ and height $h$. An enlargement multiplies every length by $k$, so the image has base $kb$ and height $kh$, and its area is

$$
\tfrac12 (kb)(kh) = k^2 \cdot \tfrac12 bh.
$$

Any polygon can be cut into triangles, and the enlargement takes the pieces to the pieces of the image, each with $k^2$ times the area. Adding up, the whole area is multiplied by $k^2$. For a curved shape, cover it with a fine grid of small squares of side $s$: each becomes a square of side $ks$ and area $k^2 s^2$, so the total is multiplied by $k^2$, and the finer the grid, the closer this count is to the true area.

**Volumes.** A cuboid with edges $a$, $b$, $c$ becomes a cuboid with edges $ka$, $kb$, $kc$ and volume $k^3 abc$. Any solid can be filled, as accurately as we like, with small cubes, each of whose volumes is multiplied by $k^3$.
:::

::: widget plot
f: x; x^2; x^3
x: 0, 3
y: 0, 10
labels: length factor $k$; area factor $k^2$; volume factor $k^3$
points: 2,2; 2,4; 2,8
caption: The three scale factors against the length scale factor $k$. At $k = 2$ (the marked points) areas are multiplied by $4$ and volumes by $8$. For $k < 1$ the order reverses: halving the lengths leaves a quarter of the area and an eighth of the volume.
:::

So there are three kinds of question: given $k$, find an area or volume; given areas, find $k$ by a square root; given volumes, find $k$ by a cube root.

::: example Similar bottles {#ex-bottles}
Two bottles are mathematically similar. The small one is $12$ cm tall and holds $320$ cm³; the large one is $18$ cm tall. Find the capacity of the large bottle.
::: solution
The length scale factor is $k = \dfrac{18}{12} = 1.5$, so the volume scale factor is

$$
k^3 = 1.5^3 = 3.375.
$$

The large bottle holds $320 \times 3.375 = 1080$ cm³.
:::
:::

::: example From areas back to lengths {#ex-area-back}
Two similar triangles have areas $25$ cm² and $64$ cm². The shortest side of the smaller triangle is $10$ cm. Find the shortest side of the larger one.
::: solution
The area scale factor is $k^2 = \dfrac{64}{25}$, so the length scale factor is

$$
k = \sqrt{\frac{64}{25}} = \frac{8}{5} = 1.6.
$$

The shortest side of the larger triangle is $1.6 \times 10 = 16$ cm.
:::
:::

::: example From surface area to volume {#ex-surface}
Two similar statues are made of the same metal. Their surface areas are $50$ cm² and $200$ cm², and the smaller one has mass $30$ g. Find the mass of the larger one.
::: solution
The area scale factor is $k^2 = \dfrac{200}{50} = 4$, so $k = 2$ and the volume scale factor is $k^3 = 8$. The statues are made of the same metal, so mass is proportional to volume. The larger statue has mass $8 \times 30 = 240$ g.
:::
:::

::: warning Do not use k for areas
If a shape is enlarged by scale factor $3$, its area is **not** $3$ times as large but $3^2 = 9$ times; a solid's volume is $3^3 = 27$ times as large. And in reverse: if one area is $4$ times another, the lengths are only $\sqrt4 = 2$ times as large. Before using a scale factor, say whether it is for lengths, areas or volumes.
:::

::: application The square–cube law
If an animal were enlarged by a factor of $10$ in every direction, its weight (proportional to volume) would grow $1000$ times, but the cross-section of its leg bones, which carries that weight, only $100$ times. Each square centimetre of bone would have to carry $10$ times the load. This is why large animals have proportionally much thicker legs than small ones, why an elephant is not shaped like a giant gazelle, and why engineers cannot simply scale up a model bridge. Galileo explained this effect in 1638.
:::

::: application Map scales and areas
A map has scale $1 : 25\,000$, so $1$ cm on the map is $25\,000$ cm $= 250$ m on the ground. A field covers $6$ cm² on the map. Each square centimetre of map is $250 \text{ m} \times 250 \text{ m} = 62\,500$ m², so the field covers $6 \times 62\,500 = 375\,000$ m², which is $37.5$ hectares. Multiplying $6$ by $250$ instead would give a hopelessly small answer.
:::

::: history
Greek writers of later centuries tell that Thales of Miletus, around $600$ BC, found the height of an Egyptian pyramid by waiting until a stick's shadow was as long as the stick and measuring the pyramid's shadow at that moment — an early use of similar triangles, though we know it only from these later stories. The theory of similar figures was set out in Book VI of Euclid's *Elements*, written around $300$ BC, which proves among other things that the areas of similar triangles are in the ratio of the squares of corresponding sides.
:::

## Where this leads

Similar triangles are the foundation of trigonometry: because all right-angled triangles with the same angle are similar, the ratios of their sides depend only on the angle, which is how sine, cosine and tangent are defined in [[trigonometry/right-angled-triangles]]. In [[similarity-circles-vectors/geometric-proof]] similar triangles become a tool for proofs, including the intersecting chords theorem, and [[olympiad-geometry-1/similar-triangles]] shows how competition problems use them.

::: summary
- Two shapes are **similar** if one is congruent to an enlargement of the other: equal corresponding angles, and corresponding lengths all in the ratio $k$, the **scale factor**.
- To find $k$, divide a length in the new shape by the **corresponding** length in the original.
- Triangles are similar if two pairs of angles are equal (AA), or all three sides are in proportion (SSS), or two sides are in proportion with the included angle equal (SAS).
- A line parallel to one side of a triangle cuts off a similar triangle; parallel segments across two crossing lines give an hourglass of similar triangles.
- If lengths scale by $k$, areas scale by $k^2$ and volumes by $k^3$.
- From an area ratio, take a square root to get $k$; from a volume ratio, take a cube root.
:::

## Exercises

::: exercise A similar rectangle {level=1 check="15"}
A rectangle measures $4$ cm by $6$ cm. A similar rectangle has short side $10$ cm. Find its long side.
::: solution
The scale factor is $k = \dfrac{10}{4} = 2.5$, so the long side is $2.5 \times 6 = 15$ cm.
:::
:::

::: exercise Finding a scale factor {level=1 check="2.5"}
Two similar triangles have corresponding sides $6$ cm and $15$ cm. Find the scale factor from the smaller triangle to the larger one.
::: solution
$k = \dfrac{15}{6} = 2.5$.
:::
:::

::: exercise An enlarged area {level=1 check="108"}
A shape of area $12$ cm² is enlarged by scale factor $3$. Find the area of the image.
::: solution
The area scale factor is $3^2 = 9$, so the area is $12 \times 9 = 108$ cm².
:::
:::

::: exercise Parallel to the base {level=2 check="10"}
In triangle $ABC$, $D$ is on $AB$ and $E$ is on $AC$ with $DE$ parallel to $BC$. $AD = 3$ cm, $DB = 4.5$ cm and $DE = 4$ cm. Find $BC$.
::: solution
$\triangle ADE \sim \triangle ABC$ (AA: common angle $A$ and corresponding angles at $D$ and $B$). $AB = 3 + 4.5 = 7.5$ cm, so $k = \dfrac{7.5}{3} = 2.5$ and $BC = 2.5 \times 4 = 10$ cm.
:::
:::

::: exercise Similar cylinders {level=2 check="10"}
Two similar cylinders have volumes $54$ cm³ and $250$ cm³. The smaller one is $6$ cm tall. How tall is the larger one?
::: solution
The volume scale factor is $\dfrac{250}{54} = \dfrac{125}{27}$, so the length scale factor is $k = \sqrt[3]{\dfrac{125}{27}} = \dfrac{5}{3}$. The larger cylinder is $\dfrac53 \times 6 = 10$ cm tall.
:::
:::

::: exercise Surface area and volume {level=2 check="128"}
Two similar solids have surface areas $45$ cm² and $80$ cm². The smaller solid has volume $54$ cm³. Find the volume of the larger solid.
::: solution
$k^2 = \dfrac{80}{45} = \dfrac{16}{9}$, so $k = \dfrac43$ and $k^3 = \dfrac{64}{27}$. The volume is $54 \times \dfrac{64}{27} = 2 \times 64 = 128$ cm³.
:::
:::

::: exercise A frustum {level=3 check="260"}
A solid cone has height $12$ cm and volume $270$ cm³. It is cut by a plane parallel to its base, $8$ cm above the base, and the small cone at the top is removed. Find the volume of the remaining piece (a **frustum**).
::: hint
The small cone at the top is similar to the whole cone. What is its height?
:::
::: solution
The small cone has height $12 - 8 = 4$ cm and is similar to the whole cone (it is an enlargement of the whole cone from the apex with scale factor $\dfrac{4}{12} = \dfrac13$). Its volume is therefore $\left(\dfrac13\right)^3 \times 270 = \dfrac{270}{27} = 10$ cm³, and the frustum has volume $270 - 10 = 260$ cm³.
:::
:::

::: exercise Paper sizes {level=3 check="sqrt(2)"}
A sheet of paper is a rectangle with long side $L$ and short side $S$. When it is cut in half across its long side, each half is similar to the original sheet. Find the ratio $\dfrac{L}{S}$ exactly.
::: hint
Each half measures $S$ by $\dfrac{L}{2}$. Which of these is the long side?
:::
::: solution
Each half is $S$ by $\dfrac L2$, and its long side is $S$. For the half to be similar to the whole, long side ÷ short side must be the same:

$$
\frac{L}{S} = \frac{S}{L/2} = \frac{2S}{L} \quad\Longrightarrow\quad L^2 = 2S^2 \quad\Longrightarrow\quad \frac{L}{S} = \sqrt2.
$$

This is the ratio used for A-series paper sizes such as A4: folding an A3 sheet in half gives an A4 sheet of exactly the same shape.
:::
:::

::: exercise Pythagoras from similar triangles {level=3}
Triangle $ABC$ has a right angle at $C$. The perpendicular from $C$ meets $AB$ at $D$. Write $a = BC$, $b = CA$ and $c = AB$.

(a) Prove that $\triangle ACD \sim \triangle ABC$ and $\triangle CBD \sim \triangle ABC$.

(b) Deduce that $b^2 = c \cdot AD$ and $a^2 = c \cdot DB$, and hence that $a^2 + b^2 = c^2$.
::: hint
Each small triangle shares one angle with the large one, and each has a right angle.
:::
::: solution
(a) Triangles $ACD$ and $ABC$ share the angle at $A$, and $\angle ADC = 90^\circ = \angle ACB$. So $\triangle ACD \sim \triangle ABC$ (AA), with $A \leftrightarrow A$, $D \leftrightarrow C$, $C \leftrightarrow B$. In the same way $\triangle CBD$ and $\triangle ABC$ share the angle at $B$ and both have a right angle (at $D$ and at $C$), so $\triangle CBD \sim \triangle ABC$, with $C \leftrightarrow A$, $B \leftrightarrow B$, $D \leftrightarrow C$.

(b) From the first similarity, the ratios of corresponding sides give $\dfrac{AC}{AB} = \dfrac{AD}{AC}$, that is $\dfrac{b}{c} = \dfrac{AD}{b}$, so $b^2 = c \cdot AD$. From the second, $\dfrac{BC}{BA} = \dfrac{BD}{BC}$, that is $\dfrac{a}{c} = \dfrac{DB}{a}$, so $a^2 = c \cdot DB$. Adding, and using $AD + DB = AB = c$ because $D$ lies on $AB$ (the angles at $A$ and $B$ are acute),

$$
a^2 + b^2 = c \cdot DB + c \cdot AD = c\,(AD + DB) = c \cdot c = c^2.
$$

This is one of the shortest proofs of Pythagoras' theorem.
:::
:::
