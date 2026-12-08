A walking map fits in your pocket, yet it shows a whole national park. An architect draws a house on a single sheet of paper. A ship's navigator plots a course across the sea and tells the helmsman to steer "zero-four-five". All three use the same two ideas: a **scale**, which shrinks every length by the same factor, and a **direction** measured as an angle. In this lesson you will read and make scale drawings and maps, and describe directions precisely with three-figure bearings.

You will need ratio from [[ratio-and-proportion/ratio]], measuring angles from [[angles-and-shapes/angles-and-turns]] and angles at parallel lines from [[geometric-reasoning/parallel-lines]].

## Scale drawings and maps {#sec-scale}

A **scale drawing** is an accurate drawing of an object in which every length is the real length multiplied by the same number, and every angle is the same as the real angle. The drawing has the same shape as the real object, only a different size: it is an enlargement (usually by a scale factor smaller than $1$).

::: definition Scale {#def-scale}
The **scale** of a drawing or map is the ratio

$$
\text{length on the drawing} : \text{real length},
$$

usually written in the form $1 : n$, with both parts in the **same units**. A scale of $1 : n$ means that $1$ cm on the map stands for $n$ cm in real life ($1$ mm for $n$ mm, and so on). A scale can also be written in words, such as "$1$ cm represents $5$ m", or as a scale bar.
:::

Because both parts of a ratio $1 : n$ are in the same units, the number $n$ has no units: on a $1 : 25\,000$ map, $1$ cm represents $25\,000$ cm, which is $250$ m.

::: theorem Using a scale {#thm-scale}
On a drawing with scale $1 : n$,

$$
\text{real length} = n \times \text{length on the drawing}, \qquad \text{length on the drawing} = \frac{\text{real length}}{n},
$$

with both lengths in the same units. Angles on the drawing are equal to the real angles.
:::

::: proof
The scale says that each length on the drawing and the real length it stands for are in the ratio $1 : n$, so real lengths are directly proportional to drawn lengths with multiplier $n$ ([[ratio-and-proportion/direct-proportion]]). Dividing by $n$ goes the other way. A scale drawing is an enlargement of the real object with scale factor $\frac{1}{n}$, and enlargements do not change angles ([[geometric-reasoning/transformations]]).
:::

::: example Reading a map {#ex-map}
On a map with scale $1 : 25\,000$, two churches are $6.4$ cm apart. How far apart are they in real life, in kilometres?
::: solution
Real distance $= 6.4 \times 25\,000 = 160\,000$ cm. Convert: $160\,000$ cm $= 1600$ m $= 1.6$ km.
:::
:::

::: example Drawing a map {#ex-draw}
Two villages are $3.5$ km apart. How far apart should they be drawn on a map with scale $1 : 50\,000$?
::: solution
Convert the real distance to centimetres first: $3.5$ km $= 3500$ m $= 350\,000$ cm. Then the map distance is $350\,000 \div 50\,000 = 7$ cm.
:::
:::

::: example Finding the scale {#ex-find-scale}
On the plan of a garden, a path $10$ m long is drawn $4$ cm long. Write the scale of the plan in the form $1 : n$.
::: solution
Put both lengths in the same units: $10$ m $= 1000$ cm. The scale is $4 : 1000$. Divide both parts by $4$: the scale is $1 : 250$. So $1$ cm on the plan represents $250$ cm $= 2.5$ m.
:::
:::

::: warning Same units on both sides
A scale such as $1 : 25\,000$ has the **same** units on both sides. A common slip is to read it as "$1$ cm to $25\,000$ m", which is a thousand times too big; another is to forget to convert the answer to sensible units at the end. Write the conversion as a separate step: $\text{cm} \to \text{m}$ divide by $100$, $\text{m} \to \text{km}$ divide by $1000$.
:::

::: quiz
On a map with scale $1 : 50\,000$, a lake is $3$ cm long. How long is it in real life?
- [ ] $150$ m
- [x] $1.5$ km
- [ ] $15$ km
- [ ] $150$ km
::: solution
$3 \times 50\,000 = 150\,000$ cm $= 1500$ m $= 1.5$ km.
:::
:::

::: remark Areas on a map do not scale by $n$
Lengths on a $1 : n$ map are multiplied by $n$, but areas are multiplied by $n^2$: a square of side $1$ cm on the map is a real square of side $n$ cm. On a $1 : 25\,000$ map, $1$ cm² stands for $25\,000^2$ cm² $= 62\,500$ m². This is worked out carefully in [[area-and-volume/units-of-area-and-volume]].
:::

## Bearings {#sec-bearings}

"North-east" or "south-south-west" are fine for walkers, but navigators, pilots and surveyors need something more precise. They give a direction as an angle measured from north.

::: definition Three-figure bearing {#def-bearing}
The **bearing** of a point $B$ from a point $A$ is the angle measured **clockwise** from the north direction at $A$ to the line $AB$. Bearings are always written with **three figures**, from $000°$ to $359°$; angles less than $100°$ get leading zeros, so $45°$ is written $045°$ and $7°$ is written $007°$.
:::

The four main compass points are: north $000°$, east $090°$, south $180°$, west $270°$. Halfway between them are north-east $045°$, south-east $135°$, south-west $225°$ and north-west $315°$.

To measure or draw a bearing:

1. Draw a north line at the point you are measuring **from** (the word after "from" in the question).
2. Measure the angle clockwise from this north line to the line joining the two points.
3. If the angle is more than $180°$, it is often easier to measure the angle anticlockwise from north and subtract it from $360°$.

::: widget angle
angle: 290
snap: 5
caption: Picture the fixed arm pointing north. The marked turn is $290°$, and the angle on the other side of the moving arm is $360° - 290° = 70°$: together they make a full turn. So a bearing of $290°$ can be drawn with a half-circle protractor by measuring $70°$ from north on the west side. (This protractor turns anticlockwise while bearings turn clockwise, so the figure shows the mirror image of the bearing; the sizes of the angles are the same.) Try $200°$ and $340°$.
:::

::: example Compass points and bearings {#ex-compass}
(a) What is the bearing of a point due south-west of $A$? (b) A plane flies on a bearing of $300°$. Describe the direction in words.
::: solution
(a) South is $180°$ and west is $270°$; south-west is halfway between: $225°$.

(b) $300°$ is between west ($270°$) and north ($360°$), $30°$ past west, or $60°$ anticlockwise from north. The plane is flying a little north of north-west ($315°$ is north-west).
:::
:::

### Back bearings

If you know the bearing of $B$ from $A$, what is the bearing of $A$ from $B$ — the direction you would take to come back? This is called the **back bearing**.

::: theorem Back bearings {#thm-back-bearing}
If the bearing of $B$ from $A$ is $\theta$, then the bearing of $A$ from $B$ is

$$
\theta + 180° \quad \text{if } \theta < 180°, \qquad \theta - 180° \quad \text{if } \theta \ge 180°.
$$ {#eq-back-bearing}
:::

::: proof
On a map, north is the same direction everywhere, so the north lines at $A$ and $B$ are parallel. Suppose first that $\theta < 180°$, so $B$ is east of the north line at $A$. The angle between north at $A$ and the line $AB$ is $\theta$. Extend the north line at $B$ downwards to point south. The angle between south at $B$ and the line $BA$ is an alternate angle to $\theta$, so it is also $\theta$ ([[geometric-reasoning/parallel-lines]]). Turning clockwise from north at $B$ to the direction of $A$, you turn $180°$ to reach south and then a further $\theta$ (since $A$ lies to the west of $B$'s north–south line). So the bearing of $A$ from $B$ is $180° + \theta$.

If $\theta \ge 180°$, then the bearing of $A$ from $B$ is less than $180°$, and by the first case (with $A$ and $B$ swapped) adding $180°$ to it gives $\theta$. So it is $\theta - 180°$.
:::

The rule says that the way back is always the way there turned through half a turn.

::: example Back bearings {#ex-back}
(a) The bearing of a lighthouse $L$ from a boat $B$ is $070°$. Find the bearing of the boat from the lighthouse. (b) The bearing of $Q$ from $P$ is $300°$. Find the bearing of $P$ from $Q$.
::: solution
(a) $070° < 180°$, so add: $070° + 180° = 250°$.

(b) $300° \ge 180°$, so subtract: $300° - 180° = 120°$.

Check with a sketch: in (b) $Q$ is north-west of $P$, so $P$ is south-east of $Q$, and $120°$ is indeed in the south-east quarter.
:::
:::

::: quiz
The bearing of $Y$ from $X$ is $135°$. What is the bearing of $X$ from $Y$?
- [ ] $045°$
- [ ] $225°$
- [x] $315°$
- [ ] $135°$
::: solution
$135° + 180° = 315°$. $Y$ is south-east of $X$, so $X$ is north-west of $Y$, which is $315°$.
:::
:::

## Journeys and scale drawings {#sec-journeys}

Bearings and scales work together: to plan a journey, draw an accurate scale drawing using a ruler and a protractor, then measure the answer from the drawing. When the angles are right angles, Pythagoras' theorem gives exact distances.

::: widget polygon
points: 0,0; 0,3; 4,3
lengths: true
caption: A ship sails $6$ km due north, then $8$ km due east. This is a scale drawing with $1$ square for $2$ km. The direct line back to the start measures $5$ squares, which is $10$ km. Measure the angle at the start between north (the vertical side) and the direct line: about $53°$, so the ship ends up on a bearing of about $053°$ from its start. Drag the corners to plan other journeys.
:::

::: example A ship's journey {#ex-journey}
A ship leaves harbour $H$ and sails $6$ km due north to $A$, then $8$ km due east to $B$. (a) How far is $B$ from $H$? (b) Using a scale drawing, estimate the bearing of $B$ from $H$ and of $H$ from $B$.
::: solution
(a) The angle at $A$ is $90°$ (north then east), so by Pythagoras' theorem

$$
HB = \sqrt{6^2 + 8^2} = \sqrt{100} = 10 \text{ km}.
$$

(b) Draw $HA$ as $6$ cm up the page and $AB$ as $8$ cm to the right (scale $1 : 100\,000$, $1$ cm for $1$ km). Measuring the angle at $H$ clockwise from north to $HB$ gives about $53°$, so the bearing of $B$ from $H$ is about $053°$. The back bearing is $053° + 180° = 233°$. (With trigonometry you will find the angle exactly: $53.13\ldots°$.)
:::
:::

::: example An angle from two bearings {#ex-two-bearings}
From a port $P$, a lighthouse $L$ is on a bearing of $040°$ and a buoy $B$ is on a bearing of $130°$. Find the angle $LPB$.
::: solution
Both bearings are measured clockwise from the same north line at $P$. The angle between the two directions is the difference: $130° - 40° = 90°$. So $\angle LPB = 90°$, a right angle — useful, because then Pythagoras' theorem can find the distance $LB$ if $PL$ and $PB$ are known.
:::
:::

::: application Orienteering and air traffic
Orienteers race across country with a map (often $1 : 10\,000$ or $1 : 15\,000$) and a compass, turning map distances into real distances and setting bearings to each checkpoint. Runways are numbered by their bearing divided by ten and rounded: a runway pointing on a bearing of about $270°$ is runway $27$, and the same strip used in the other direction, on the back bearing $090°$, is runway $09$.
:::

::: history Compasses and maps
The magnetic compass came from China. The scholar Shen Kuo described a magnetised needle that points north–south in his *Dream Pool Essays* of $1088$, and by the early $1100$s compasses were being used to navigate Chinese ships. Accurate national maps came much later: in Britain, the Ordnance Survey was founded in $1791$ to map the country, measuring a network of triangles with precise angles and a few carefully measured baselines.
:::

## Where this leads {#sec-leads}

Trigonometry ([[trigonometry/right-angled-triangles]]) replaces measuring on a scale drawing with exact calculation, and the sine and cosine rules ([[trigonometry/sine-and-cosine-rules]]) solve journeys whose legs are not at right angles. Scale factors for areas and volumes are in [[area-and-volume/units-of-area-and-volume]] and [[similarity-circles-vectors/similarity]], and directions with lengths become vectors in [[similarity-circles-vectors/vectors]].

::: summary
- A scale $1 : n$ means $1$ unit on the drawing stands for $n$ of the same units in real life.
- Real length $=$ drawn length $\times n$; drawn length $=$ real length $\div n$. Convert units as a separate step.
- Scale drawings keep all angles the same; only lengths change.
- A bearing is measured clockwise from north and written with three figures: $045°$, $180°$, $270°$.
- Draw the north line at the point the bearing is measured **from**.
- Back bearing: add $180°$ if the bearing is less than $180°$, otherwise subtract $180°$.
:::

## Exercises {#sec-exercises}

::: exercise {#exr-map level=1 check="2"}
On a map with scale $1 : 50\,000$, two towns are $4$ cm apart. How far apart are they in real life, in km?
::: solution
$4 \times 50\,000 = 200\,000$ cm $= 2000$ m $= 2$ km.
:::
:::

::: exercise {#exr-west level=1 check="270"}
What is the three-figure bearing of due west, in degrees?
::: solution
West is three right angles clockwise from north: $270°$.
:::
:::

::: exercise {#exr-back-1 level=1 check="245"}
The bearing of $B$ from $A$ is $065°$. Find the bearing of $A$ from $B$, in degrees.
::: solution
$065° < 180°$, so the back bearing is $065° + 180° = 245°$.
:::
:::

::: exercise {#exr-map-length level=2 check="30"}
A footpath is $7.5$ km long. How long is it on a map with scale $1 : 25\,000$, in cm?
::: solution
$7.5$ km $= 750\,000$ cm. On the map: $750\,000 \div 25\,000 = 30$ cm.
:::
:::

::: exercise {#exr-plan-scale level=2 check="40"}
On a plan, a wall $2$ m long is drawn $5$ cm long. The scale is $1 : n$. Find $n$.
::: solution
$2$ m $= 200$ cm, so the scale is $5 : 200 = 1 : 40$. So $n = 40$.
:::
:::

::: exercise {#exr-back-2 level=2 check="130"}
The bearing of $Q$ from $P$ is $310°$. Find the bearing of $P$ from $Q$, in degrees.
::: solution
$310° \ge 180°$, so the back bearing is $310° - 180° = 130°$.
:::
:::

::: exercise {#exr-model level=2 check="36"}
A model of a building is made to a scale of $1 : 50$. The real building is $18$ m tall. How tall is the model, in cm?
::: solution
$18$ m $= 1800$ cm, and $1800 \div 50 = 36$ cm.
:::
:::

::: exercise {#exr-ac level=3 check="13"}
A walker goes $5$ km from $A$ to $B$ on a bearing of $060°$, then $12$ km from $B$ to $C$ on a bearing of $150°$. How far is $C$ from $A$, in km?
::: hint
Find the angle $ABC$ using the back bearing of $A$ from $B$.
:::
::: solution
The bearing of $A$ from $B$ is $060° + 180° = 240°$, and the bearing of $C$ from $B$ is $150°$. Both are measured from the north line at $B$, so $\angle ABC = 240° - 150° = 90°$. By Pythagoras' theorem,

$$
AC = \sqrt{5^2 + 12^2} = \sqrt{169} = 13 \text{ km}.
$$
:::
:::

::: exercise {#exr-ne level=3 check="sqrt(50)"}
A boat sails $10$ km from a harbour on a bearing of $045°$. How far east of the harbour is it, in km? Give the exact value.
::: hint
A bearing of $045°$ makes equal angles with north and east. Draw the right-angled triangle with the $10$ km path as hypotenuse.
:::
::: solution
Let the boat be $x$ km east and $y$ km north of the harbour. The path makes an angle of $45°$ with north, so the right-angled triangle with legs $x$ and $y$ has angles $45°$, $45°$ and $90°$: it is isosceles, and $x = y$. By Pythagoras' theorem $x^2 + x^2 = 10^2$, so $2x^2 = 100$, $x^2 = 50$ and

$$
x = \sqrt{50} = 5\sqrt{2} \approx 7.07 \text{ km}.
$$
:::
:::

::: exercise {#exr-map-area level=3 check="250000"}
On a map with scale $1 : 25\,000$, a field covers $4$ cm². What is its real area, in m²?
::: hint
$1$ cm on the map is $250$ m in real life. What real area does a $1$ cm by $1$ cm square on the map stand for?
:::
::: solution
$1$ cm on the map represents $25\,000$ cm $= 250$ m. So a $1$ cm by $1$ cm square on the map represents a square $250$ m by $250$ m, of area $62\,500$ m². The field covers $4$ such squares: $4 \times 62\,500 = 250\,000$ m² (that is $25$ hectares). Multiplying $4$ by $25\,000$ alone would give a length, not an area.
:::
:::
