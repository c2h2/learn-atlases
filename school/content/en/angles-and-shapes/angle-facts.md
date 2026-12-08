Draw any triangle you like: tall and thin, short and wide, with a right angle or without. Measure its three angles with a protractor and add them up. Now ask a friend to do the same with a completely different triangle. You will both get the same total (or very close to it, because nobody measures perfectly). That is no accident. In this lesson we meet four **angle facts**, find out why they are true, and use them to work out angles without measuring at all.

## Angles on a straight line {#sec-line}

A straight line is a half turn. If you stand facing one way along a line and turn to face back along it, you have turned $180^\circ$ ([[angles-and-shapes/angles-and-turns]]).

Now draw a line from a point on the straight line. It splits the half turn into two angles next to each other.

::: theorem Angles on a straight line {#thm-line}
Angles that sit next to each other on a straight line, at one point, add up to $180^\circ$.
:::

::: proof
Turn from one end of the straight line to the other through each of the angles in turn. Together they make one half turn, from facing one way along the line to facing the other way. A half turn is $180^\circ$, so the angles add up to $180^\circ$.
:::

::: widget angle
angle: 130
reflex: false
caption: The bottom edge is a straight line. The moving arm splits it into two angles: the one measured and the one on the other side. Drag the arm. If the angle shown is $130^\circ$, the other one is $50^\circ$. Check that the two always add to $180^\circ$.
:::

::: example One missing angle {#ex-line}
Two angles sit next to each other on a straight line. One is $130^\circ$. Find the other.
::: solution
Angles on a straight line add up to $180^\circ$ ([[#thm-line]]).

$180 - 130 = 50$.

The missing angle is $50^\circ$. Check: $130 + 50 = 180$.
:::
:::

::: example Three angles on a line {#ex-three}
Three angles sit side by side on a straight line. Two of them are $40^\circ$ and $75^\circ$. Find the third.
::: solution
All three add up to $180^\circ$.

The two we know add to $40 + 75 = 115$.

$180 - 115 = 65$, so the third angle is $65^\circ$.
:::
:::

## Angles around a point {#sec-point}

Draw several lines going out from one point, like the spokes of a wheel. They split a whole turn into angles.

::: theorem Angles around a point {#thm-point}
Angles all the way around a point add up to $360^\circ$.
:::

::: proof
Turn from one line to the next, then the next, and so on all the way round until you are back at the first line. That is exactly one whole turn, $360^\circ$.
:::

::: example Around a point {#ex-point}
Four angles are around a point. Three of them are $120^\circ$, $95^\circ$ and $80^\circ$. Find the fourth.
::: solution
All four add up to $360^\circ$ ([[#thm-point]]).

The three we know: $120 + 95 + 80 = 295$.

$360 - 295 = 65$, so the fourth angle is $65^\circ$.
:::
:::

::: warning Line or point?
Before you take away, look at the picture. Are the angles on **one side** of a straight line? Then they add to $180^\circ$. Do they go **all the way round** a point? Then they add to $360^\circ$. A common mistake is to use $180$ for angles around a point, or $360$ for angles on a line. Check your answer by adding all the angles up at the end.
:::

::: quiz
Three equal angles fit exactly around a point. How big is each one?
- [ ] $60^\circ$
- [ ] $90^\circ$
- [x] $120^\circ$
::: solution
Angles around a point add to $360^\circ$, and $360 \div 3 = 120$. Each angle is $120^\circ$, like the angles between the three spokes of a wheel with three equal spokes.
:::
:::

## Vertically opposite angles {#sec-opposite}

Lay two pencils across each other to make an X. Four angles appear around the crossing point. The angles **opposite** each other, across the point, look the same size. They are.

::: definition Vertically opposite angles {#def-opposite}
When two straight lines cross, they make four angles. Two angles that face each other across the crossing point are called **vertically opposite angles**.
:::

The word "vertically" here comes from "vertex", the crossing point. It has nothing to do with up and down.

::: theorem Vertically opposite angles are equal {#thm-opposite}
When two straight lines cross, vertically opposite angles are equal.
:::

::: proof
Call the four angles $a$, $b$, $c$, $d$ going round, so $a$ and $c$ are opposite each other. The angles $a$ and $b$ sit on one straight line, so $a + b = 180^\circ$. The angles $b$ and $c$ sit on the other straight line, so $b + c = 180^\circ$. Both $a$ and $c$ make $180^\circ$ with the **same** angle $b$, so $a$ and $c$ must be the same size. In the same way, $b = d$.
:::

::: example Crossing lines {#ex-cross}
Two straight lines cross. One of the four angles is $70^\circ$. Find the other three.
::: solution
The angle opposite the $70^\circ$ angle is also $70^\circ$ ([[#thm-opposite]]).

The angle next to it on a straight line is $180 - 70 = 110$ degrees ([[#thm-line]]).

The fourth angle is opposite that one, so it is also $110^\circ$.

Check: $70 + 110 + 70 + 110 = 360$, as angles around a point should be.
:::
:::

## Angles in a triangle {#sec-triangle}

Now for the fact from the start of the lesson.

::: theorem Angles in a triangle {#thm-triangle}
The three angles inside any triangle add up to $180^\circ$.
:::

::: proof
Cut a triangle out of paper and colour its three corners. Tear off the three corners. Put them next to each other with their points touching, so the edges fit together with no gaps. The three angles always fit together to make a **straight line**. A straight line is $180^\circ$, so the three angles add up to $180^\circ$. (In secondary school this is proved with parallel lines, in [[geometric-reasoning/parallel-lines]].)
:::

::: widget polygon
points: 0,0; 7,0; 2,4
angles: true
caption: Drag the corners of the triangle anywhere you like. The three angles change, but their total is always $180^\circ$. Can you make a triangle with a right angle? With an obtuse angle? Can you make one with two obtuse angles?
:::

::: example Finding the third angle {#ex-third}
Two angles of a triangle are $50^\circ$ and $60^\circ$. Find the third angle.
::: solution
The angles add up to $180^\circ$ ([[#thm-triangle]]).

$50 + 60 = 110$ and $180 - 110 = 70$.

The third angle is $70^\circ$.
:::
:::

::: example A right-angled triangle {#ex-right}
A triangle has a right angle. Another of its angles is $35^\circ$. Find the third angle.
::: solution
A right angle is $90^\circ$.

$90 + 35 = 125$ and $180 - 125 = 55$.

The third angle is $55^\circ$.

Notice: the two angles that are not the right angle add up to $90^\circ$, because $35 + 55 = 90$. This happens in every right-angled triangle.
:::
:::

::: example Three equal angles {#ex-equal}
A triangle has three equal angles. How big is each one?
::: solution
The three angles add up to $180^\circ$ and they are all the same, so each one is $180 \div 3 = 60$ degrees.

A triangle like this also has three equal sides. It is called an **equilateral** triangle ([[angles-and-shapes/polygons]]).
:::
:::

::: quiz
Can a triangle have two right angles?
- [ ] Yes, if it is a big triangle.
- [x] No, never.
- [ ] Yes, but only if the third angle is also $90^\circ$.
::: solution
Two right angles already add up to $90 + 90 = 180$ degrees. That leaves $0^\circ$ for the third angle, so there is no third corner: the two sides would never meet. A triangle can have at most one right angle, and at most one obtuse angle.
:::
:::

::: intuition Walking round a triangle
Walk round the edge of a triangle drawn in the playground. At each corner you turn. By the time you are back where you started, facing the same way, you have turned one whole turn, $360^\circ$. The turns at the corners are the angles **outside** the triangle, and each one sits on a straight line with an angle inside. That gives another way to see the $180^\circ$ rule, which you will meet again in [[geometric-reasoning/angles-in-polygons]].
:::

::: history Euclid's Elements
About $2300$ years ago, the Greek mathematician **Euclid**, who lived in Alexandria in Egypt, wrote a famous book of geometry called the *Elements*. It starts from a few simple ideas and proves one fact after another. Two of those facts are in this lesson: vertically opposite angles are equal, and the three angles of a triangle add up to two right angles, which is $180^\circ$. The *Elements* was used to teach geometry for more than $2000$ years.
:::

::: note For parents and teachers
The tearing-corners activity is well worth doing with real paper: give each child a different triangle, then compare. When finding missing angles, encourage children to write the fact they are using ("angles on a line add to $180^\circ$") before calculating, and to check by adding all the angles at the end. Expect mix-ups between $180$ and $360$, and expect children to measure a diagram instead of calculating: diagrams in exercises are often not drawn to scale. Next: [[angles-and-shapes/polygons]].
:::

## Where this leads {#sec-leads}

The angle facts are the start of geometric reasoning. In [[angles-and-shapes/polygons]] we use the triangle fact to find the angles of quadrilaterals and other shapes. In secondary school, [[geometric-reasoning/parallel-lines]] adds new facts about parallel lines, and [[geometric-reasoning/angles-in-polygons]] finds the angle sum of any polygon. Competition problems chain many facts together in [[olympiad-geometry-1/angle-chasing]].

::: summary
- Angles on a straight line add up to $180^\circ$.
- Angles around a point add up to $360^\circ$.
- When two lines cross, **vertically opposite** angles are equal.
- The three angles of a triangle add up to $180^\circ$: torn-off corners fit on a straight line.
- Each angle of an equilateral triangle is $60^\circ$; a triangle has at most one right or obtuse angle.
- To find a missing angle, add the angles you know and take the total away from $180^\circ$ or $360^\circ$, then check.
:::

## Exercises {#sec-exercises}

::: exercise {#exr-line level=1 check="35"}
Two angles sit next to each other on a straight line. One of them is $145^\circ$. Find the other.
::: solution
Angles on a straight line add up to $180^\circ$: $180 - 145 = 35$. The other angle is $35^\circ$.
:::
:::

::: exercise {#exr-point level=1 check="110"}
Three angles are around a point. Two of them are $100^\circ$ and $150^\circ$. Find the third.
::: solution
Angles around a point add up to $360^\circ$. $100 + 150 = 250$ and $360 - 250 = 110$. The third angle is $110^\circ$.
:::
:::

::: exercise {#exr-triangle level=1 check="55"}
Two angles of a triangle are $80^\circ$ and $45^\circ$. Find the third angle.
::: solution
The angles of a triangle add up to $180^\circ$. $80 + 45 = 125$ and $180 - 125 = 55$. The third angle is $55^\circ$.
:::
:::

::: exercise {#exr-cross level=2 check="142"}
Two straight lines cross. One angle is $38^\circ$. What is the size of each of the two angles **next to** it (not opposite it)?
::: solution
An angle next to the $38^\circ$ angle sits with it on a straight line, so it is $180 - 38 = 142$ degrees. Both neighbours are $142^\circ$ (they are vertically opposite each other). The angle opposite the $38^\circ$ angle is $38^\circ$.
:::
:::

::: exercise {#exr-two-equal level=2 check="70"}
A triangle has two equal angles. Its third angle is $40^\circ$. How big is each of the equal angles?
::: solution
The two equal angles add up to $180 - 40 = 140$ degrees. They are equal, so each one is $140 \div 2 = 70$ degrees. Check: $70 + 70 + 40 = 180$.
:::
:::

::: exercise {#exr-three-equal level=2 check="80"}
Four angles are around a point. One is $120^\circ$ and the other three are equal. How big is each of the three equal angles?
::: solution
The three equal angles add up to $360 - 120 = 240$ degrees. So each one is $240 \div 3 = 80$ degrees. Check: $120 + 80 + 80 + 80 = 360$.
:::
:::

::: exercise {#exr-double level=3 check="60"}
A right-angled triangle has one angle that is twice as big as the other non-right angle. How big is the larger of these two angles?
::: hint
The two angles that are not the right angle add up to $90^\circ$. Think of the smaller one as one part and the larger as two parts.
:::
::: solution
The two non-right angles add up to $180 - 90 = 90$ degrees. The smaller is one part and the larger is two parts, so $3$ parts make $90^\circ$ and one part is $90 \div 3 = 30$ degrees. The larger angle is $2 \times 30 = 60$ degrees. Check: $90 + 30 + 60 = 180$.
:::
:::

::: exercise {#exr-quad level=3 check="90"}
A four-sided shape has angles $90^\circ$, $80^\circ$, $100^\circ$ and one more. Find the fourth angle.
::: hint
Draw a line from one corner to the opposite corner. It cuts the shape into two triangles.
:::
::: solution
The line from corner to corner cuts the shape into two triangles. Together the angles of the two triangles make up exactly the four angles of the shape, so the four angles add up to $180 + 180 = 360$ degrees.

$90 + 80 + 100 = 270$ and $360 - 270 = 90$. The fourth angle is $90^\circ$.
:::
:::

::: exercise {#exr-parts level=3 check="90"}
Three angles sit side by side on a straight line. The second is twice the first, and the third is three times the first. How big is the largest angle?
::: hint
Count the angles in "parts": the first is one part.
:::
::: solution
The first angle is $1$ part, the second $2$ parts and the third $3$ parts: $6$ parts in all. They are on a straight line, so $6$ parts make $180^\circ$ and one part is $180 \div 6 = 30$ degrees. The largest angle is $3 \times 30 = 90$ degrees, a right angle. Check: $30 + 60 + 90 = 180$.
:::
:::
