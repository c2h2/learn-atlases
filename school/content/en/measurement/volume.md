Rosa has a box of building cubes and an empty shoebox. How many cubes will fit in the shoebox? A fish tank says it holds $60$ litres. How big is it? Questions like these are about the space that a solid shape takes up, or the space inside a container. Length measures a line and area measures a flat surface; now we go one step further and measure space in three directions: length, width and height.

## Counting cubes {#sec-cubes}

::: definition Volume {#def-volume}
The **volume** of a solid is the amount of space it takes up. We measure volume by counting how many cubes of a fixed size would fill it exactly, with no gaps.

A cube with edges of $1$ cm has a volume of **one cubic centimetre**, written $1\text{ cm}^3$. A cube with edges of $1$ m has a volume of **one cubic metre**, $1\text{ m}^3$.
:::

The small $^3$ is read "cubed". It reminds us that volume is counted in cubes, and that a cube has three directions: length, width and height. A cube as wide as your little fingernail has a volume of about $1\text{ cm}^3$. A cubic metre is big enough for a small child to crouch inside.

::: example Counting layers {#ex-layers}
A model is built from centimetre cubes. It has $2$ layers, and each layer is a rectangle of $3$ rows of $2$ cubes. What is its volume?
::: solution
Each layer has $3 \times 2 = 6$ cubes. There are $2$ layers, so there are $6 \times 2 = 12$ cubes altogether.

The volume is $12\text{ cm}^3$.
:::
:::

::: warning Count the hidden cubes
When a solid made of cubes is drawn on paper, some cubes are hidden at the back or underneath. Counting only the cubes you can see gives too small an answer. Count layer by layer instead: how many cubes are in the bottom layer, and how many layers are there?
:::

## Cuboids {#sec-cuboids}

A **cuboid** is a box shape: six rectangular faces, with every corner a right angle. Its edges have three different directions, which we call the **length**, the **width** and the **height**.

::: widget array
rows: 3
cols: 5
max: 12
caption: Think of each dot as a $1$ cm cube in the bottom layer of a box $5$ cm long and $3$ cm wide. The layer holds $3 \times 5 = 15$ cubes. A box $4$ cm tall holds $4$ such layers: $15 \times 4 = 60$ cm³. Change the rows and columns to make a new bottom layer, and work out the volume for a height of $2$ cm.
:::

::: theorem Volume of a cuboid {#thm-cuboid}
A cuboid with length $l$, width $w$ and height $h$ has volume
$$
V = l \times w \times h.
$$ {#eq-cuboid}
Since $l \times w$ is the area of the base, this is also **volume = area of the base × height**. A cube with edge $s$ has volume $V = s \times s \times s$.
:::

::: proof
Fill the cuboid with centimetre cubes, one layer at a time. The bottom layer is a rectangle $l$ cubes long and $w$ cubes wide, so it holds $l \times w$ cubes, just like the squares in the area of a rectangle ([[measurement/area]]). The cuboid is $h$ cubes tall, so there are $h$ layers, all the same. That makes $(l \times w) \times h$ cubes.
:::

::: widget numberline
range: 0, 60
step: 5
start: 0
jumps: +15; +15; +15; +15
stepwise: true
caption: Filling the box $5$ cm by $3$ cm by $4$ cm one layer at a time. Each layer adds $15$ cubes. Press **Next hop** to add a layer. How many cubes are there after $4$ layers?
:::

::: example A box {#ex-box}
A box is $5$ cm long, $4$ cm wide and $3$ cm tall. What is its volume?
::: solution
$$
V = 5 \times 4 \times 3 = 20 \times 3 = 60\text{ cm}^3.
$$
The bottom layer holds $5 \times 4 = 20$ cubes, and there are $3$ layers.
:::
:::

::: example A missing height {#ex-height}
A cuboid has a volume of $120\text{ cm}^3$. Its base is $6$ cm long and $4$ cm wide. How tall is it?
::: solution
The base has area $6 \times 4 = 24\text{ cm}^2$, so each layer holds $24$ cubes.

How many layers make $120$ cubes? $120 \div 24 = 5$.

The cuboid is $5$ cm tall. Check: $6 \times 4 \times 5 = 120$.
:::
:::

::: quiz
What is the volume of a cube with edges of $3$ cm?
- [ ] $9$ cm³
- [ ] $12$ cm³
- [x] $27$ cm³
::: solution
$3 \times 3 \times 3 = 27$ cm³. ($9$ cm³ is only the bottom layer of $3 \times 3$ cubes, but there are $3$ layers.)
:::
:::

## Volume and capacity {#sec-capacity}

The **capacity** of a container is how much it can hold. We usually measure the capacity of a container, and the volume of a liquid, in litres and millilitres. Millilitres and cubic centimetres are linked in a very neat way.

::: definition Millilitres and cubic centimetres {#def-ml}
One millilitre is exactly the same amount as one cubic centimetre, and one litre is the same as $1000$ cubic centimetres:
$$
1\text{ ml} = 1\text{ cm}^3, \qquad 1\text{ l} = 1000\text{ cm}^3.
$$
A litre is the volume of a cube with edges of $10$ cm.
:::

Check the last line with [[#eq-cuboid]]: a $10$ cm cube has volume $10 \times 10 \times 10 = 1000\text{ cm}^3$, which is $1000$ ml, or $1$ litre.

::: example A fish tank {#ex-tank}
A fish tank is $50$ cm long, $30$ cm wide and $40$ cm tall. How many litres of water does it hold when it is full?
::: solution
Volume: $50 \times 30 \times 40$. First $50 \times 30 = 1500$, then $1500 \times 40 = 60\,000$. So the volume is $60\,000\text{ cm}^3$.

Each $1000\text{ cm}^3$ is one litre: $60\,000 \div 1000 = 60$.

The tank holds $60$ litres.
:::
:::

::: application Measuring with water
To find the volume of an awkward solid, like a stone, put it into a measuring jug of water. The water level rises by exactly the volume of the stone, because the stone pushes that much water out of the way. If the water rises from $400$ ml to $550$ ml, the stone has a volume of $150$ ml, which is $150\text{ cm}^3$.
:::

## Cubic metres {#sec-cubic-metres}

For big things, like a room, a skip or a swimming pool, we measure volume in cubic metres.

::: theorem How big a cubic metre is {#thm-cubic-metre}
$$
1\text{ m}^3 = 1\,000\,000\text{ cm}^3 = 1000\text{ litres}.
$$
:::

::: proof
A cube with edges of $1$ m has edges of $100$ cm. Its bottom layer holds $100 \times 100 = 10\,000$ centimetre cubes, and there are $100$ layers. So it holds $10\,000 \times 100 = 1\,000\,000$ centimetre cubes. Every $1000$ of them make one litre, so that is $1\,000\,000 \div 1000 = 1000$ litres.
:::

::: example A classroom {#ex-room}
A classroom is $8$ m long, $6$ m wide and $3$ m high. What is the volume of air in it?
::: solution
$$
V = 8 \times 6 \times 3 = 48 \times 3 = 144\text{ m}^3.
$$
:::
:::

::: example A shape made of two cuboids {#ex-steps}
A step is made of two concrete blocks. The bottom block is $4$ m long, $2$ m wide and $1$ m high. On top of it, at the back, is a block $4$ m long, $1$ m wide and $1$ m high. What is the volume of concrete?
::: solution
Find each cuboid and add.

Bottom block: $4 \times 2 \times 1 = 8\text{ m}^3$.

Top block: $4 \times 1 \times 1 = 4\text{ m}^3$.

Total: $8 + 4 = 12\text{ m}^3$.
:::
:::

::: quiz
Which unit would you use for the volume of water in a swimming pool?
- [ ] cm³
- [x] m³
- [ ] m²
::: solution
A swimming pool is very big, so cubic metres are the sensible unit. Square metres (m²) measure area, not volume.
:::
:::

::: history Volumes in ancient China
*The Nine Chapters on the Mathematical Art*, a Chinese book put together about $2000$ years ago, has a whole chapter about building works. It shows how to find the volumes of walls, ditches, canals and other solids, so that officials could work out how much earth had to be dug or carried, and how many workers would be needed.
:::

::: note For parents and teachers
Volume is best learned with real cubes: building blocks, interlocking cubes or dice. Build a cuboid, take it apart layer by layer, and count. Then fill a box with cubes and compare the count with length × width × height. A $10$ cm cube made of card filled with water shows that it holds a litre. Watch for children who count only the cubes they can see in a drawing, and for confusion between cm² and cm³.
:::

## Where this leads {#sec-leads}

The rule "area of the base × height" works for every prism, a solid that is the same all the way through, such as a triangular prism or a cylinder ([[area-and-volume/prisms-and-cylinders]]). The jump from $1\text{ m}^3$ to $1\,000\,000\text{ cm}^3$ is explained in [[area-and-volume/units-of-area-and-volume]].

::: summary
- **Volume** is the space a solid takes up, counted in cubes: cm³, m³.
- Count cubes layer by layer: cubes in one layer × number of layers.
- Cuboid: $V = l \times w \times h$, which is area of the base × height. Cube: $V = s \times s \times s$.
- $1$ ml $= 1$ cm³ and $1$ litre $= 1000$ cm³.
- $1$ m³ $= 1\,000\,000$ cm³ $= 1000$ litres.
- For shapes made of cuboids, find each volume and add.
:::

## Exercises {#sec-exercises}

::: exercise {#exr-cuboid level=1 check="24"}
A cuboid is $3$ cm long, $2$ cm wide and $4$ cm tall. What is its volume in cm³?
::: solution
$3 \times 2 \times 4 = 6 \times 4 = 24$ cm³.
:::
:::

::: exercise {#exr-cube level=1 check="125"}
What is the volume of a cube with edges of $5$ cm, in cm³?
::: solution
$5 \times 5 \times 5 = 25 \times 5 = 125$ cm³.
:::
:::

::: exercise {#exr-two-layers level=1 check="24"}
A model has $2$ layers of centimetre cubes. Each layer has $4$ rows of $3$ cubes. What is its volume in cm³?
::: solution
Each layer: $4 \times 3 = 12$ cubes. Two layers: $12 \times 2 = 24$ cubes, so $24$ cm³.
:::
:::

::: exercise {#exr-base level=2 check="180"}
A box has a base of area $30$ cm² and a height of $6$ cm. What is its volume in cm³?
::: solution
Volume = area of the base × height $= 30 \times 6 = 180$ cm³.
:::
:::

::: exercise {#exr-height level=2 check="4"}
A cuboid has a volume of $96$ cm³. It is $6$ cm long and $4$ cm wide. How tall is it, in cm?
::: solution
One layer has $6 \times 4 = 24$ cubes. $96 \div 24 = 4$, so it is $4$ cm tall. Check: $6 \times 4 \times 4 = 96$.
:::
:::

::: exercise {#exr-litres level=2 check="2"}
A plastic tub is a cuboid $20$ cm long, $10$ cm wide and $10$ cm deep. How many litres does it hold when full?
::: solution
Volume: $20 \times 10 \times 10 = 2000$ cm³. Since $1000$ cm³ $= 1$ litre, it holds $2000 \div 1000 = 2$ litres.
:::
:::

::: exercise {#exr-big-cubes level=2 check="30"}
How many cubes with edges of $2$ cm fit exactly into a box $10$ cm long, $6$ cm wide and $4$ cm tall?
::: hint
How many fit along each edge?
:::
::: solution
Along the length: $10 \div 2 = 5$. Along the width: $6 \div 2 = 3$. Up the height: $4 \div 2 = 2$. So $5 \times 3 \times 2 = 30$ cubes fit. (Check: the box is $240$ cm³ and each cube is $8$ cm³, and $240 \div 8 = 30$.)
:::
:::

::: exercise {#exr-water-tank level=3 check="500"}
A water tank is a cuboid $1$ m long, $1$ m wide and $50$ cm deep. How many litres does it hold?
::: hint
Work in centimetres: $1$ m $= 100$ cm.
:::
::: solution
In centimetres, the tank is $100 \times 100 \times 50 = 500\,000$ cm³. Dividing by $1000$ gives $500$ litres. (Or: it is half of a cubic metre, and $1$ m³ holds $1000$ litres.)
:::
:::

::: exercise {#exr-stone level=3 check="600"}
A tank has a rectangular base $20$ cm long and $15$ cm wide, and some water in it. When a stone is dropped in and sinks to the bottom, the water rises by $2$ cm. What is the volume of the stone, in cm³?
::: hint
The water that rises forms a thin cuboid. What are its measurements?
:::
::: solution
The stone pushes up a layer of water $20$ cm long, $15$ cm wide and $2$ cm deep. Its volume is $20 \times 15 \times 2 = 600$ cm³, and that is the volume of the stone.
:::
:::

::: exercise {#exr-painted level=3 check="1"}
A big cube is made of $27$ small cubes, $3$ along each edge. The outside of the big cube is painted red. How many of the small cubes have no paint on them at all?
::: hint
Which small cubes cannot be seen from outside?
:::
::: solution
A small cube has no paint only if it does not touch the outside. Take away the outer layer on every face: what is left is a cube $1$ small cube along each edge, the one in the very middle. So exactly $1$ small cube has no paint.
:::
:::
