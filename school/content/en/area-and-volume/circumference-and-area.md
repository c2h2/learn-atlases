A bicycle wheel turns once. How far has the bicycle moved? A round table is $1.2$ m across. How much cloth covers it? Both questions are about circles, and both answers involve the same strange number, $\pi = 3.14159\ldots$, whose digits never end and never repeat. In this lesson you will see where $\pi$ comes from, why the circumference of a circle is $\pi$ times its diameter, and why its area is $\pi r^2$ — and then use these facts for parts of circles, called arcs and sectors.

You will need the parts of a circle from [[angles-and-shapes/circles]] and the area of a parallelogram from [[area-and-volume/area-of-polygons]].

## The number π {#sec-pi}

Recall the words for a circle. The **centre** is the point in the middle; the **radius** $r$ is the distance from the centre to the circle; the **diameter** $d$ is the distance across through the centre, so $d = 2r$; and the **circumference** $C$ is the distance all the way round.

If you wrap a string round a tin, unroll it and compare it with the tin's diameter, you will find that the circumference is a little more than three diameters. Do the same with a plate, a coin or a bicycle wheel, and the answer is the same: a little more than $3$, about $3.14$. This number is the same for every circle.

::: definition The number π {#def-pi}
The number $\pi$ (the Greek letter "pi") is the circumference of a circle divided by its diameter:

$$
\pi = \frac{C}{d} = 3.14159\,26535\ldots
$$

It is the same for every circle. Its decimal digits go on for ever without repeating, so in calculations we use the $\pi$ key on a calculator, or an approximation such as $3.14$ or $\frac{22}{7}$.
:::

Why is the ratio the same for every circle? Any circle is an **enlargement** of any other, with centre at the circle's centre and scale factor $k$ = the ratio of the radii. An enlargement with scale factor $k$ multiplies every length by $k$ — the diameter, and also the distance round. (You can see this for the perimeters of regular polygons drawn inside the circle, which get closer and closer to the circumference.) So $C$ and $d$ are both multiplied by $k$, and the ratio $C \div d$ does not change.

::: widget polygon
sides: 6
size: 4
diagonals: true
caption: A regular hexagon with sides $4$ fits exactly inside a circle of radius $4$ (its long diagonals are diameters of length $8$). Its perimeter is $6 \times 4 = 24 = 3 \times 8$, and the circle goes round outside it, so the circumference is more than $3$ diameters: $\pi > 3$. Increase the number of sides — the polygon hugs the circle more and more closely. This is how Archimedes trapped $\pi$.
:::

## Circumference {#sec-circumference}

::: theorem Circumference of a circle {#thm-circumference}
A circle with diameter $d$ and radius $r$ has circumference

$$
C = \pi d = 2\pi r.
$$ {#eq-circumference}
:::

::: proof
By the definition of $\pi$ ([[#def-pi]]), $\frac{C}{d} = \pi$. Multiply both sides by $d$: $C = \pi d$. Since $d = 2r$, this is $C = 2\pi r$.
:::

The proof is short because the real work is in the fact that $\frac{C}{d}$ is the same for all circles.

::: example A bicycle wheel {#ex-wheel}
A bicycle wheel has diameter $70$ cm. (a) How far does the bicycle move when the wheel turns once? (b) How far does it move in $100$ turns, in metres?
::: solution
(a) In one turn the bicycle moves one circumference:

$$
C = \pi d = \pi \times 70 = 219.9\ldots \text{ cm} \approx 220 \text{ cm}.
$$

(b) $100 \times 219.91\ldots = 21\,991$ cm $\approx 219.9$ m.
:::
:::

::: example From the circumference back to the diameter {#ex-reverse-c}
A tree trunk has a circumference of $50$ cm. Assuming it is circular, find its diameter to the nearest millimetre.
::: solution
$C = \pi d$, so $d = \frac{C}{\pi} = \frac{50}{\pi} = 15.915\ldots$ cm, which is $15.9$ cm to the nearest millimetre.
:::
:::

## The area of a circle {#sec-area}

::: theorem Area of a circle {#thm-circle-area}
A circle with radius $r$ has area

$$
A = \pi r^2.
$$ {#eq-circle-area}
:::

::: proof
Cut the circle into a large even number of equal sectors, like slices of a pizza, and lay them side by side, pointing alternately up and down. The pieces form a shape that is almost a parallelogram:

- its height is the radius $r$ (each slice runs from the centre to the edge);
- its base is half the circumference, $\frac{1}{2} \times 2\pi r = \pi r$, because half of the curved edges are along the bottom and half along the top.

The more slices you cut, the thinner they are, the flatter their curved edges, and the closer the shape is to a true parallelogram with base $\pi r$ and height $r$. Its area does not change as you cut more slices — it is always the area of the circle — so the area of the circle is exactly that of the limiting parallelogram, $\pi r \times r = \pi r^2$.
:::

::: warning Radius or diameter? And which formula?
Two mistakes are very common. The first is to use the diameter in $\pi r^2$: a circle with **diameter** $10$ cm has radius $5$ cm and area $25\pi \approx 78.5$ cm², not $100\pi$. The second is to mix up the formulas: $2\pi r$ is a length (it has one factor of length, so it is measured in cm) and $\pi r^2$ is an area (two factors of length, cm²). Checking the units tells you which formula you need.
:::

::: widget plot
f: pi*x^2; 2*pi*x
x: 0, 6
y: 0, 120
labels: A = \pi r^2; C = 2\pi r
points: 2, 4pi; 4, 16pi
caption: The horizontal axis is the radius $r$. The circumference grows in proportion to $r$ (a straight line), but the area grows like $r^2$: doubling the radius from $2$ to $4$ doubles the circumference and multiplies the area by $4$ (the two marked points).
:::

::: example Area of a round table {#ex-table}
A round table top has diameter $1.2$ m. Find its area.
::: solution
The radius is $1.2 \div 2 = 0.6$ m. So

$$
A = \pi r^2 = \pi \times 0.6^2 = 0.36\pi = 1.130\ldots \text{ m}^2 \approx 1.13 \text{ m}^2.
$$
:::
:::

::: example From the area back to the radius {#ex-reverse-a}
A circular pond has area $200$ m². Find its radius to the nearest centimetre.
::: solution
$\pi r^2 = 200$, so $r^2 = \frac{200}{\pi} = 63.66\ldots$ and $r = \sqrt{63.66\ldots} = 7.978\ldots$ m, which is $7.98$ m to the nearest centimetre.
:::
:::

### Answers in terms of π

Often a question asks for an answer **in terms of $\pi$**. Then you leave $\pi$ as a symbol instead of using a decimal: a circle of radius $6$ cm has area $36\pi$ cm² and circumference $12\pi$ cm. These answers are exact, while $113.1$ cm² is rounded. Keeping $\pi$ to the end also saves rounding errors in longer calculations.

::: quiz
A circle has radius $5$ cm. What is its area, in terms of $\pi$?
- [ ] $10\pi$ cm²
- [x] $25\pi$ cm²
- [ ] $100\pi$ cm²
- [ ] $5\pi$ cm²
::: solution
$A = \pi r^2 = \pi \times 5^2 = 25\pi$ cm². ($10\pi$ is the circumference, a length in cm; $100\pi$ uses the diameter $10$ instead of the radius.)
:::
:::

## Arcs and sectors {#sec-sectors}

::: definition Arc and sector {#def-sector}
An **arc** is a part of the circumference between two points on the circle. A **sector** is the region between two radii and the arc that joins their ends, like a slice of a round cake. The angle $\theta$ between the two radii is the **angle of the sector**. A sector with $\theta = 180°$ is a **semicircle**; one with $\theta = 90°$ is a **quadrant**.
:::

A sector with angle $\theta$ is the fraction $\frac{\theta}{360}$ of the whole circle, because a full turn is $360°$. Its arc is the same fraction of the circumference.

::: theorem Arc length and sector area {#thm-sector}
In a circle of radius $r$, a sector with angle $\theta°$ has

$$
\text{arc length} = \frac{\theta}{360} \times 2\pi r, \qquad \text{sector area} = \frac{\theta}{360} \times \pi r^2.
$$ {#eq-sector}
:::

::: proof
Cut the whole circle into sectors of $1°$ each. All $360$ of them are identical — each can be turned onto any other about the centre — so each has $\frac{1}{360}$ of the area and $\frac{1}{360}$ of the circumference. A sector with angle $\theta°$ is made of $\theta$ of these, so its arc is $\frac{\theta}{360} \times 2\pi r$ and its area is $\frac{\theta}{360} \times \pi r^2$. (For angles that are not whole numbers, cut into smaller equal sectors in the same way.)
:::

::: widget angle
angle: 72
turn: true
snap: 1
caption: The two arms are radii, and the angle between them is the angle of the sector. A sector of $72°$ is $\frac{72}{360} = \frac{1}{5}$ of a turn, so it has $\frac{1}{5}$ of the circle's area and its arc is $\frac{1}{5}$ of the circumference. Drag the arm to $90°$, $120°$ and $270°$ and read off the fractions.
:::

::: example A slice of a round cake {#ex-sector}
A sector of a circle of radius $10$ cm has angle $72°$. Find, in terms of $\pi$ and to $1$ decimal place, (a) the arc length, (b) the area, (c) the perimeter of the sector.
::: solution
The sector is $\frac{72}{360} = \frac{1}{5}$ of the circle.

(a) Arc length $= \frac{1}{5} \times 2\pi \times 10 = 4\pi \approx 12.6$ cm.

(b) Area $= \frac{1}{5} \times \pi \times 10^2 = 20\pi \approx 62.8$ cm².

(c) The perimeter is the arc **plus the two radii**: $4\pi + 10 + 10 = 4\pi + 20 \approx 32.6$ cm.
:::
:::

::: warning The perimeter of a sector has three parts
The arc is only part of the boundary of a sector: the two straight edges are radii and must be added. The same goes for a semicircle, whose perimeter is half the circumference **plus the diameter**: for radius $r$ it is $\pi r + 2r$.
:::

::: example A room with a bay window {#ex-compound}
A room is a rectangle $10$ m by $6$ m, with a semicircular bay added on one of the $6$ m walls. Find the floor area, to $2$ decimal places.
::: solution
The semicircle has diameter $6$ m, so radius $3$ m, and area $\frac{1}{2} \times \pi \times 3^2 = 4.5\pi$ m². The floor area is

$$
10 \times 6 + 4.5\pi = 60 + 4.5\pi = 74.137\ldots \approx 74.14 \text{ m}^2.
$$
:::
:::

::: application Staggered starts on a running track
A running track has two straight sections joined by two semicircular bends, and the two bends together make one full circle. Each lane is about $1.22$ m wider than the one inside it, so the radius of the bends grows by $1.22$ m from one lane to the next. The straights are the same length for everybody, but the bends are not: one lap of the next lane out is longer by

$$
2\pi(r + 1.22) - 2\pi r = 2\pi \times 1.22 \approx 7.67 \text{ m},
$$

whatever the radius $r$ of the inner lane. That is why, in a one-lap race run in lanes, each runner starts about $7.67$ m ahead of the runner on their inside. Notice that the radius $r$ cancels out: the extra distance depends only on how much wider the circle is.
:::

::: quiz
What is the arc length of a quadrant (a quarter circle) of radius $4$ cm, in terms of $\pi$?
- [x] $2\pi$ cm
- [ ] $4\pi$ cm
- [ ] $8\pi$ cm
- [ ] $2\pi + 8$ cm
::: solution
A quadrant has angle $90°$, so its arc is $\frac{1}{4} \times 2\pi \times 4 = 2\pi$ cm. ($2\pi + 8$ is the whole perimeter of the quadrant, arc plus two radii.)
:::
:::

::: history Trapping π
The Egyptian Rhind papyrus (about $1650$ BC) found the area of a circular field by squaring $\frac{8}{9}$ of its diameter, which amounts to taking $\pi \approx 3.16$. Around $250$ BC Archimedes drew regular polygons with $96$ sides inside and outside a circle and proved that $3\frac{10}{71} < \pi < 3\frac{1}{7}$, that is, $\pi$ lies between $3.1408$ and $3.1429$; the upper bound is the familiar $\frac{22}{7}$. In China, Liu Hui used the same idea with polygons in $263$ AD, and about two centuries later Zu Chongzhi showed that $\pi$ lies between $3.1415926$ and $3.1415927$ and gave the remarkable fraction $\frac{355}{113} = 3.1415929\ldots$. The symbol $\pi$ itself was first used for this number by William Jones in $1706$, and became standard after Leonhard Euler adopted it.
:::

## Where this leads {#sec-leads}

The area $\pi r^2$ is the cross-section of a cylinder, so it comes straight back in [[area-and-volume/prisms-and-cylinders]], and the circumference $2\pi r$ is the width of a cylinder's curved surface when it is unrolled in [[area-and-volume/surface-area]]. In [[trigonometry/radians]] angles are measured so that the arc length is simply $r\theta$ and the sector area $\frac{1}{2}r^2\theta$, and the equation of a circle on a coordinate grid is in [[functions-and-graphs/circles-and-coordinate-geometry]]. Angles inside circles are the subject of [[similarity-circles-vectors/circle-theorems]].

::: summary
- $\pi = \frac{C}{d} \approx 3.14159$ is the same for every circle, because all circles are enlargements of one another.
- Circumference: $C = \pi d = 2\pi r$ (a length). Area: $A = \pi r^2$ (an area). Check whether you are given the radius or the diameter.
- The area formula comes from cutting the circle into thin sectors and rearranging them into a shape that becomes a parallelogram with base $\pi r$ and height $r$.
- A sector with angle $\theta$ is $\frac{\theta}{360}$ of the circle: arc $= \frac{\theta}{360} \times 2\pi r$, area $= \frac{\theta}{360} \times \pi r^2$.
- The perimeter of a sector is the arc plus two radii; of a semicircle, half the circumference plus the diameter.
- "In terms of $\pi$" means an exact answer such as $25\pi$; otherwise round at the very end.
:::

## Exercises {#sec-exercises}

::: exercise {#exr-circ level=1 check="12*pi"}
Find the circumference of a circle with diameter $12$ cm, in terms of $\pi$.
::: solution
$C = \pi d = 12\pi$ cm $\approx 37.7$ cm.
:::
:::

::: exercise {#exr-area-r level=1 check="49*pi"}
Find the area of a circle with radius $7$ cm, in terms of $\pi$.
::: solution
$A = \pi \times 7^2 = 49\pi$ cm² $\approx 153.9$ cm².
:::
:::

::: exercise {#exr-area-d level=1 check="25*pi"}
Find the area of a circle with diameter $10$ m, in terms of $\pi$.
::: solution
The radius is $5$ m, so $A = \pi \times 5^2 = 25\pi$ m² $\approx 78.5$ m².
:::
:::

::: exercise {#exr-sector-area level=2 check="9*pi"}
Find the area of a sector of angle $40°$ in a circle of radius $9$ cm, in terms of $\pi$.
::: solution
$\frac{40}{360} \times \pi \times 9^2 = \frac{1}{9} \times 81\pi = 9\pi$ cm².
:::
:::

::: exercise {#exr-sector-perim level=2 check="10*pi + 24"}
Find the perimeter of a sector of angle $150°$ in a circle of radius $12$ cm. Give your answer in terms of $\pi$.
::: solution
Arc length $= \frac{150}{360} \times 2\pi \times 12 = \frac{5}{12} \times 24\pi = 10\pi$ cm. Add the two radii: perimeter $= 10\pi + 24$ cm $\approx 55.4$ cm.
:::
:::

::: exercise {#exr-radius-from-c level=2 check="14.0"}
The circumference of a circle is $88$ cm. Find its radius, correct to $1$ decimal place.
::: solution
$2\pi r = 88$, so $r = \frac{88}{2\pi} = \frac{44}{\pi} = 14.005\ldots$ cm, which is $14.0$ cm to $1$ decimal place.
:::
:::

::: exercise {#exr-turns level=2 check="530"}
A wheel has diameter $60$ cm. How many complete turns does it make while rolling $1$ km?
::: solution
One turn moves the wheel $\pi \times 60 = 188.49\ldots$ cm. One kilometre is $100\,000$ cm, and $100\,000 \div 188.49\ldots = 530.5\ldots$. So the wheel makes $530$ complete turns (and half of another).
:::
:::

::: exercise {#exr-corners level=3 check="100 - 25*pi"}
A circle fits exactly inside a square of side $10$ cm, touching all four sides. Find the total area of the four corner pieces of the square outside the circle, in terms of $\pi$.
::: hint
What is the radius of the circle?
:::
::: solution
The diameter of the circle equals the side of the square, so $r = 5$ cm. The corner pieces have area

$$
10^2 - \pi \times 5^2 = 100 - 25\pi \approx 21.5 \text{ cm}^2.
$$

That is about $21.5\%$ of the square, whatever its size.
:::
:::

::: exercise {#exr-angle level=3 check="150"}
A sector of a circle of radius $6$ cm has area $15\pi$ cm². Find the angle of the sector, in degrees.
::: solution
$\frac{\theta}{360} \times \pi \times 6^2 = 15\pi$, so $\frac{\theta}{360} \times 36 = 15$, giving $\theta = \frac{15 \times 360}{36} = 150°$.
:::
:::

::: exercise {#exr-semicircles level=3}
A right-angled triangle has shorter sides $a$ and $b$ and hypotenuse $c$. A semicircle is drawn outwards on each side, with that side as its diameter. Prove that the area of the semicircle on the hypotenuse equals the sum of the areas of the other two.
::: hint
Write the area of a semicircle with diameter $d$ in terms of $d$, then use Pythagoras' theorem.
:::
::: solution
A semicircle with diameter $d$ has radius $\frac{d}{2}$ and area $\frac{1}{2}\pi\left(\frac{d}{2}\right)^2 = \frac{\pi}{8}d^2$. So the semicircles have areas $\frac{\pi}{8}a^2$, $\frac{\pi}{8}b^2$ and $\frac{\pi}{8}c^2$. By Pythagoras' theorem ([[geometric-reasoning/pythagoras]]), $a^2 + b^2 = c^2$, so

$$
\frac{\pi}{8}a^2 + \frac{\pi}{8}b^2 = \frac{\pi}{8}(a^2 + b^2) = \frac{\pi}{8}c^2.
$$

The same works for any shapes drawn on the three sides that are enlargements of one another: Pythagoras' theorem is not really about squares.
:::
:::
