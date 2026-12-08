Why are wheels round? Roll a square box along the floor and it bumps up and down, but a wheel rolls smoothly. The reason is that every point on the edge of a wheel is the **same distance** from the middle, so the axle in the middle stays at the same height as the wheel rolls. That one property is what makes a circle a circle. In this lesson we learn the names of the parts of a circle, how to draw one, and how the distance round a circle is linked to the distance across it.

## The parts of a circle {#sec-parts}

Tie a string to a peg in the ground, pull it tight and walk round the peg holding the other end. Your path is a circle, because you always stay the same distance from the peg.

::: definition Circle, centre and radius {#def-circle}
A **circle** is a round curve made of all the points that are the same distance from one point, the **centre**. That distance is the **radius** of the circle. A straight line from the centre to the circle is also called a radius (more than one: **radii**). All the radii of a circle are the same length.
:::

::: definition Diameter and circumference {#def-diameter}
A **diameter** is a straight line that goes from one side of the circle to the other **through the centre**. The **circumference** is the distance all the way round the circle: its perimeter.
:::

::: widget plot
f: sqrt(r^2 - x^2); -sqrt(r^2 - x^2)
sliders: r=3:1:5:0.5
x: -6, 6
y: -6, 6
equal: true
points: 0,0
labels: top half of the circle; bottom half of the circle
caption: A circle with its centre at the dot. Change the radius $r$ with the slider. The circle crosses the horizontal axis at $r$ to the left and $r$ to the right of the centre, so the diameter along the axis is $2r$ long. Try $r = 3$: the diameter is $6$.
:::

::: theorem The diameter is twice the radius {#thm-diameter}
In any circle,
$$
\text{diameter} = 2 \times \text{radius}, \qquad \text{radius} = \text{diameter} \div 2.
$$
:::

::: proof
A diameter goes from the circle to the centre, then on from the centre to the other side of the circle. Each of those two parts goes from the centre to the circle, so each part is a radius. So a diameter is made of two radii, and it is twice as long as one radius.
:::

::: example From radius to diameter {#ex-radius}
(a) A circle has radius $6$ cm. How long is its diameter? (b) A plate has diameter $15$ cm. What is its radius?
::: solution
(a) Diameter $= 2 \times 6 = 12$ cm.

(b) Radius $= 15 \div 2 = 7.5$ cm.
:::
:::

::: warning Radius or diameter?
Read carefully which one you are given. A common mistake is to use the diameter where the radius is needed, which makes the answer twice too big (or half as big the other way). A memory aid: the **d**iameter is the **d**ouble one, going right across.
:::

## Drawing circles {#sec-drawing}

A pair of **compasses** has two legs: one with a sharp point, the other holding a pencil. To draw a circle with radius $4$ cm:

1. Open the compasses so that the point and the pencil tip are $4$ cm apart, measuring against a ruler.
2. Press the point gently into the paper where you want the centre.
3. Keep the point still and turn the compasses all the way round, holding them by the top.

The point stays at the centre, and the pencil stays $4$ cm away from it all the time, so the pencil draws a circle of radius $4$ cm.

::: example Circles in a box {#ex-box}
Two circles of radius $3$ cm sit side by side in a rectangle. Each circle touches the other one and three sides of the rectangle. How long and how wide is the rectangle?
::: solution
Each circle has diameter $2 \times 3 = 6$ cm.

The width of the rectangle is the diameter of one circle, going straight across it: $6$ cm.

The length is two diameters side by side: $6 + 6 = 12$ cm.

So the rectangle is $12$ cm long and $6$ cm wide.
:::
:::

## Angles at the centre {#sec-centre}

When you cut a round cake into slices from the middle, the cuts are radii, and the angles at the centre go all the way round. So they add up to $360^\circ$ ([[angles-and-shapes/angle-facts]]).

::: widget angle
angle: 45
snap: 5
turn: true
caption: The two arms are radii of a circle, like the cuts of one slice of a round cake. An angle of $45^\circ$ is $\frac{1}{8}$ of a turn, so $8$ slices like this make the whole cake. Drag the arm to find the angle of a slice when the cake is cut into $4$, $6$ and $12$ equal slices.
:::

::: example Slices of pizza {#ex-pizza}
A round pizza is cut into $8$ equal slices from the centre. What is the angle at the point of each slice?
::: solution
The $8$ angles at the centre go all the way round, so they add up to $360^\circ$.

They are equal, so each is $360 \div 8 = 45$ degrees.
:::
:::

::: quiz
A circle has a radius of $10$ cm. Which length is its diameter?
- [ ] $5$ cm
- [x] $20$ cm
- [ ] $30$ cm
::: solution
The diameter is twice the radius: $2 \times 10 = 20$ cm.
:::
:::

## The circumference {#sec-circumference}

Wrap a piece of string once round a tin, then lay the string straight and measure it. Measure across the top of the tin too. Try it with a plate, a bottle and a coin. Every time, the string is a little more than **three times** as long as the distance across.

::: widget polygon
sides: 6
size: 4
diagonals: true
caption: A regular hexagon with sides $4$ fits exactly inside a circle of radius $4$: imagine the circle through its six corners. Its long diagonals are diameters, $8$ long. The distance round the hexagon is $6 \times 4 = 24$, which is $3$ diameters. The circle goes round the outside of the hexagon, so its circumference is a bit **more** than $3$ diameters.
:::

::: theorem Circumference and diameter {#thm-circumference}
For every circle, the circumference divided by the diameter is the same number. This number is called $\pi$ (the Greek letter "pi"). It is a little more than $3$:
$$
\pi = 3.14159\ldots \approx 3.14,
$$
and
$$
\text{circumference} = \pi \times \text{diameter} \approx 3.14 \times \text{diameter}.
$$ {#eq-circumference}
:::

::: proof
Every circle is the same shape as every other circle: a big circle is a small circle made bigger. If you make a circle twice as wide, every part of it is twice as long, so the circumference doubles too. So the circumference is always the same number of diameters, whatever the size of the circle. The hexagon in the figure shows that this number is more than $3$; careful measuring and calculating show it is $3.14$ to two decimal places.
:::

The digits of $\pi$ go on for ever without repeating, so we use $3.14$ (or just $3$, for a quick estimate).

::: example The circumference of a circle {#ex-circ}
A circle has diameter $10$ cm. Estimate its circumference, using $3.14$ for $\pi$.
::: solution
Circumference $\approx 3.14 \times 10 = 31.4$ cm.

Quick check: three diameters are $30$ cm, and the answer should be a little more than that. It is.
:::
:::

::: example How far does a wheel roll? {#ex-wheel}
A wheel has radius $50$ cm. How far does it roll in one turn? How far in $10$ turns? Use $3.14$ for $\pi$.
::: solution
First the diameter: $2 \times 50 = 100$ cm.

In one turn the wheel rolls its circumference along the ground: $3.14 \times 100 = 314$ cm.

In $10$ turns it rolls $10 \times 314 = 3140$ cm, which is $31.4$ m.
:::
:::

::: quiz
A round table has diameter $2$ m. About how far is it all the way round?
- [ ] about $2$ m
- [ ] about $4$ m
- [x] about $6$ m
::: solution
The circumference is a little more than $3$ diameters: $3 \times 2 = 6$ m. (More exactly, $3.14 \times 2 = 6.28$ m.)
:::
:::

::: application Wheels and distance
A bicycle computer counts how many times the wheel turns and multiplies by the circumference of the wheel to show how far you have ridden. That is why you have to tell it the size of the wheel. A trundle wheel, used to measure distances on a playing field, is made with a circumference of exactly $1$ metre, so it clicks once for every metre.
:::

::: history Hunting for π
People have known for thousands of years that the circumference is about $3$ diameters. About $2250$ years ago, the Greek mathematician **Archimedes** drew polygons with $96$ sides inside and outside a circle, and showed that $\pi$ is between $3\frac{10}{71}$ and $3\frac{1}{7}$. About $1500$ years ago in China, **Zu Chongzhi** found that $\pi$ is between $3.1415926$ and $3.1415927$, an amazing result to work out by hand. The letter $\pi$ was first used for this number in $1706$, by the Welsh mathematician William Jones.
:::

::: note For parents and teachers
Measuring round tins, plates and wheels with string or a tape measure is the best way to discover that the circumference is "a bit more than three diameters"; record the results in a table and divide. Compasses take practice: a pencil sharpened short and held firmly helps. Children often mix up radius and diameter, so ask them to point to each one on a real circle. Calculations with $3.14$ need confident decimal multiplication ([[decimals-and-percentages/calculating-with-decimals]]); with younger children, use $3$ for estimates. Next: [[angles-and-shapes/3d-shapes-and-nets]].
:::

## Where this leads {#sec-leads}

The area of a circle and the circumference formula $C = \pi d = 2\pi r$ are studied in [[area-and-volume/circumference-and-area]], and cylinders are in [[area-and-volume/prisms-and-cylinders]]. Pie charts ([[charts-and-averages/pie-charts]]) share out the $360^\circ$ at the centre of a circle. Much later, circles on coordinate grids are in [[functions-and-graphs/circles-and-coordinate-geometry]].

::: summary
- Every point on a **circle** is the same distance, the **radius**, from the **centre**.
- A **diameter** goes right across through the centre; diameter $= 2 \times$ radius.
- The **circumference** is the distance all the way round.
- Circles are drawn with **compasses** opened to the radius.
- The angles at the centre of a circle add up to $360^\circ$.
- Circumference $= \pi \times$ diameter, where $\pi \approx 3.14$: a little more than $3$ diameters.
:::

## Exercises {#sec-exercises}

::: exercise {#exr-diameter level=1 check="8"}
A circle has radius $4$ cm. How long is its diameter, in centimetres?
::: solution
Diameter $= 2 \times 4 = 8$ cm.
:::
:::

::: exercise {#exr-radius level=1 check="9"}
A circle has diameter $18$ cm. How long is its radius, in centimetres?
::: solution
Radius $= 18 \div 2 = 9$ cm.
:::
:::

::: exercise {#exr-cake level=1 check="60"}
A round cake is cut into $6$ equal slices from the centre. What is the angle at the point of each slice, in degrees?
::: solution
The angles at the centre add up to $360^\circ$, so each is $360 \div 6 = 60$ degrees.
:::
:::

::: exercise {#exr-circ-20 level=2 check="62.8"}
A circle has diameter $20$ cm. Use $3.14$ for $\pi$ to find its circumference in centimetres.
::: solution
Circumference $\approx 3.14 \times 20 = 62.8$ cm.
:::
:::

::: exercise {#exr-bike level=2 check="219.8"}
A bicycle wheel has diameter $70$ cm. How far does the bicycle move forward in one turn of the wheel? Use $3.14$ for $\pi$ and give your answer in centimetres.
::: solution
In one turn the wheel rolls its circumference: $3.14 \times 70 = 219.8$ cm.
:::
:::

::: exercise {#exr-three-circles level=2 check="12"}
Three circles of radius $2$ cm sit in a row inside a rectangle. Each circle touches its neighbours and the long sides of the rectangle, and the end circles touch the short sides. How long is the rectangle, in centimetres?
::: solution
Each circle has diameter $2 \times 2 = 4$ cm. The length of the rectangle is three diameters: $3 \times 4 = 12$ cm. (Its width is one diameter, $4$ cm.)
:::
:::

::: exercise {#exr-back level=2 check="10"}
The circumference of a circle is $31.4$ cm. Using $3.14$ for $\pi$, find its diameter in centimetres.
::: solution
Circumference $= 3.14 \times$ diameter, so diameter $= 31.4 \div 3.14 = 10$ cm. Check: $3.14 \times 10 = 31.4$.
:::
:::

::: exercise {#exr-square level=3 check="40"}
A circle of radius $5$ cm fits exactly inside a square, touching all four sides. What is the perimeter of the square, in centimetres?
::: hint
Draw it. How long is a side of the square compared with the circle?
:::
::: solution
The circle touches two opposite sides of the square, so the distance between them is a diameter: $2 \times 5 = 10$ cm. Each side of the square is $10$ cm, and the perimeter is $4 \times 10 = 40$ cm.
:::
:::

::: exercise {#exr-turns level=3 check="50"}
A wheel of radius $50$ cm rolls $157$ m along a straight path. How many whole turns does it make? Use $3.14$ for $\pi$.
::: hint
Work out how far the wheel rolls in one turn, in metres.
:::
::: solution
The diameter is $2 \times 50 = 100$ cm $= 1$ m. In one turn the wheel rolls $3.14 \times 1 = 3.14$ m.

Number of turns $= 157 \div 3.14 = 50$. Check: $50 \times 3.14 = 157$.
:::
:::
