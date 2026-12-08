Build a small pyramid of building cubes: a square of 3 by 3 cubes on the floor, a square of 2 by 2 on top of it, and 1 cube at the very top. Now look at it from straight above: you see a big square, made of the tops of 9 stacks. From the front you see a stepped outline. But how many cubes did you actually use? Some cubes are hidden inside, and a picture from one side cannot show them. In this lesson we learn to count cubes we cannot see, to imagine how a stack looks from different sides, and to solve the famous painted cube puzzle.

## Counting cubes in layers {#sec-layers}

::: definition Layer {#def-layer}
A **layer** of a stack of cubes is all the cubes at one height: the cubes on the floor make the first layer, the cubes on top of them the second layer, and so on.
:::

::: example The pyramid {#ex-pyramid}
How many cubes are in the pyramid from the start of the lesson?
::: solution
Count layer by layer, from the bottom.

- Bottom layer: $3 \times 3 = 9$ cubes.
- Middle layer: $2 \times 2 = 4$ cubes.
- Top layer: $1$ cube.

$9 + 4 + 1 = 14$ cubes. From straight above you see only 9 squares: the other $14 - 9 = 5$ cubes are hidden under cubes above them.
:::
:::

::: theorem Cubes in a cuboid {#thm-cuboid}
A cuboid built from cubes, $a$ cubes long, $b$ cubes wide and $c$ cubes high, contains
$$
a \times b \times c \text{ cubes.}
$$ {#eq-cuboid}
:::

::: proof
Each layer is a rectangle of $a$ rows of $b$ cubes, so it has $a \times b$ cubes. There are $c$ layers, all the same. So there are $c$ groups of $a \times b$, which is $a \times b \times c$.
:::

::: widget array
rows: 3
cols: 4
caption: One layer of a cuboid seen from above: 3 rows of 4 cubes, 12 in the layer. If the cuboid is 2 layers high it has $2 \times 12 = 24$ cubes. Change the rows and columns and work out the cubes in a cuboid 3 layers high.
:::

::: example A cube of cubes {#ex-cube-27}
How many small cubes make a big cube that is 3 small cubes long, 3 wide and 3 high?
::: solution
Each layer is $3 \times 3 = 9$ cubes, and there are 3 layers: $3 \times 3 \times 3 = 27$ cubes.
:::
:::

::: quiz
A staircase is made of cubes in one row, with 1 cube, then a stack of 2, then a stack of 3, then a stack of 4. How many cubes is that?
- [ ] 4
- [x] 10
- [ ] 16
::: solution
Add the stacks: $1 + 2 + 3 + 4 = 10$ cubes.
:::
:::

## Front, side and top views {#sec-views}

::: definition Views {#def-views}
The **top view** (or **plan**) is what you see looking straight down at a stack; the **front view** is what you see looking straight at it from the front; the **side view** is what you see from one side. Each view is a flat picture made of squares.
:::

A neat way to describe a stack is a **plan with numbers**: the top view with the height of each stack written in its square. Here is a stack in two rows (back and front) and three columns:

| | left | middle | right |
|---|---|---|---|
| **back** | 3 | 1 | 2 |
| **front** | 2 | 1 | 1 |

This stack has $3 + 1 + 2 + 2 + 1 + 1 = 10$ cubes.

::: theorem What a view shows {#thm-views}
In the front view, each column of squares is as tall as the **tallest stack** in that column of the plan. In the side view, each column of squares is as tall as the tallest stack in that row of the plan.
:::

::: proof
Looking from the front, all the stacks in one column of the plan are lined up one behind another. The front stack hides the parts of the back stacks that are not taller than it, so you see a column of squares as tall as the tallest of them. The side view works the same way with the rows.
:::

::: example Drawing the views {#ex-draw-views}
Draw the front view and the side view (from the right) of the stack in the plan above.
::: solution
**Front view.** Tallest stack in each column: left $\max(3, 2) = 3$, middle $\max(1, 1) = 1$, right $\max(2, 1) = 2$. So the front view is a column of 3 squares, a column of 1 and a column of 2:

| left | middle | right |
|---|---|---|
| ■ | | |
| ■ | | ■ |
| ■ | ■ | ■ |

**Side view from the right.** Now the columns are the rows of the plan. From the right, the front row is on your left. Tallest in the front row: $\max(2, 1, 1) = 2$. Tallest in the back row: $\max(3, 1, 2) = 3$.

| front | back |
|---|---|
| | ■ |
| ■ | ■ |
| ■ | ■ |
:::
:::

::: warning A view does not show hidden cubes
The front view above has $3 + 1 + 2 = 6$ squares, but the stack has 10 cubes. Never count the squares of one view and call it the number of cubes: cubes behind other cubes are hidden.
:::

::: example From the views back to the stack {#ex-max-min}
A stack stands on a grid with 2 rows (back and front) and 3 columns. Its front view has columns of heights $3, 1, 2$ (left to right). Its side view shows heights $3$ for the back row and $2$ for the front row. Some squares of the grid may be empty. What is the largest and the smallest number of cubes the stack can have?
::: solution
**Largest.** A stack can be no taller than its column allows (front view) and no taller than its row allows (side view). So each square can hold at most the smaller of the two:

| | left (3) | middle (1) | right (2) |
|---|---|---|---|
| **back (3)** | 3 | 1 | 2 |
| **front (2)** | 2 | 1 | 2 |

That is $6 + 5 = 11$ cubes, and this stack does have the right views. Largest: **11**.

**Smallest.** Every column and every row needs one stack as tall as its view. A stack of 3 at back-left serves the left column and the back row. A stack of 2 at front-right serves the right column and the front row. The middle column needs a stack of 1. That is $3 + 2 + 1 = 6$ cubes, and no fewer can work, because the three columns need at least $3 + 1 + 2$. Smallest: **6**.
:::
:::

## The painted cube {#sec-painted}

Here is a classic puzzle. A big cube is built from $3 \times 3 \times 3 = 27$ small cubes. The outside of the big cube is painted red. Then it is taken apart. How many small cubes have 3 red faces? 2 red faces? 1? None?

Think about **where** each small cube sits.

- **Corner** cubes have 3 painted faces. A cube has 8 corners: **8** cubes.
- **Edge** cubes (on an edge, but not a corner) have 2 painted faces. A cube has 12 edges, and each edge has $3 - 2 = 1$ cube that is not a corner: **12** cubes.
- **Face** cubes (in the middle of a face) have 1 painted face. There are 6 faces with 1 such cube each: **6** cubes.
- The **centre** cube touches no outside face: **1** cube with no paint.

Check: $8 + 12 + 6 + 1 = 27$ ✓.

::: theorem The painted cube {#thm-painted}
A big cube made of $n \times n \times n$ small cubes ($n$ at least 2) is painted on the outside and taken apart. Then:

- $8$ small cubes have 3 painted faces;
- $12 \times (n - 2)$ have 2 painted faces;
- $6 \times (n - 2) \times (n - 2)$ have 1 painted face;
- $(n - 2) \times (n - 2) \times (n - 2)$ have no paint.
:::

::: proof
The 8 corner cubes touch three faces of the big cube. Along each of the 12 edges there are $n$ cubes; take away the 2 corners and $n - 2$ are left, each touching two faces. On each of the 6 faces, the cubes not on an edge form a square of $(n - 2)$ by $(n - 2)$, each touching one face. The cubes that touch no face form a cube inside, $n - 2$ long, wide and high: take away the outside layer, which removes one cube from each end of every row.
:::

::: example A 4 by 4 by 4 cube {#ex-painted-4}
A $4 \times 4 \times 4$ cube is painted and taken apart. How many small cubes have each number of painted faces?
::: solution
Here $n - 2 = 2$.

- 3 faces: $8$.
- 2 faces: $12 \times 2 = 24$.
- 1 face: $6 \times 2 \times 2 = 24$.
- No paint: $2 \times 2 \times 2 = 8$.

Check: $8 + 24 + 24 + 8 = 64 = 4 \times 4 \times 4$ ✓.
:::
:::

::: widget chart
data: 3 faces=8; 2 faces=24; 1 face=24; no paint=8
type: bar
xlabel: Painted faces
ylabel: Small cubes
caption: The 64 small cubes of a painted 4 by 4 by 4 cube, sorted by how many painted faces they have. Work out the numbers for a 5 by 5 by 5 cube and compare: which bar grows fastest?
:::

::: history The Soma cube
In 1933 the Danish inventor and poet **Piet Hein** designed the Soma cube: seven pieces, each made of 3 or 4 small cubes stuck together, which fit together to make a $3 \times 3 \times 3$ cube. There are many different ways to do it, and the pieces can also build many other shapes.
:::

::: note For parents and teachers
Nothing beats real cubes: build the stacks, draw the views on squared paper, then let the child walk round the table to check them. For the painted cube, build a $3 \times 3 \times 3$ cube and put a sticker on every visible face, then take it apart and sort the cubes. Expect children to count only the visible cubes, and to forget that the corner cubes are also on edges (count each cube once, in the group with the most painted faces). Nets and the faces of solids are in [[angles-and-shapes/3d-shapes-and-nets]].
:::

## Where this leads {#sec-next}

Counting cubes in a cuboid is the start of volume ([[measurement/volume]]), and later of the volumes of prisms in [[area-and-volume/prisms-and-cylinders]]. Splitting the small cubes into corners, edges, faces and inside is the kind of careful case counting used throughout [[olympiad-combinatorics-1/counting-techniques]].

::: summary
- Count cubes **layer by layer**; a cuboid $a$ by $b$ by $c$ has $a \times b \times c$ cubes.
- A **plan with numbers** (top view with heights) describes a stack completely.
- The front view shows the tallest stack in each column; the side view the tallest in each row.
- Views hide cubes: from views alone, find the largest and smallest possible numbers of cubes.
- Painted $n \times n \times n$ cube: $8$ corners (3 faces), $12(n - 2)$ edges (2), $6(n - 2)^2$ faces (1), $(n - 2)^3$ inside (0).
:::

## Exercises {#sec-exercises}

::: exercise {#exr-cuboid level=1 check="24"}
A cuboid is built from cubes: 4 cubes long, 3 cubes wide and 2 cubes high. How many cubes is that?
::: solution
Each layer has $4 \times 3 = 12$ cubes and there are 2 layers: $12 \times 2 = 24$ cubes.
:::
:::

::: exercise {#exr-two-cube level=1 check="8"}
A $2 \times 2 \times 2$ cube made of 8 small cubes is painted on the outside and taken apart. How many small cubes have exactly 3 painted faces?
::: solution
Every one of the 8 small cubes is a corner of the big cube, so all **8** have 3 painted faces. (The rule agrees: with $n = 2$, $n - 2 = 0$, so there are no edge, face or inside cubes.)
:::
:::

::: exercise {#exr-stairs level=2 check="10"}
A staircase is built against a wall from cubes, one cube wide: the steps are stacks of 1, 2, 3 and 4 cubes. How many cubes does it use?
::: solution
$1 + 2 + 3 + 4 = 10$ cubes.
:::
:::

::: exercise {#exr-five-inside level=2 check="27"}
A $5 \times 5 \times 5$ cube is painted on the outside and cut into small cubes. How many small cubes have no paint at all?
::: solution
The unpainted cubes form a cube inside, $5 - 2 = 3$ cubes long, wide and high: $3 \times 3 \times 3 = 27$.
:::
:::

::: exercise {#exr-four-edges level=2 check="24"}
A $4 \times 4 \times 4$ cube is painted on the outside and cut into small cubes. How many small cubes have exactly 2 painted faces?
::: solution
These are on the edges but not at corners. Each of the 12 edges has $4 - 2 = 2$ such cubes: $12 \times 2 = 24$.
:::
:::

::: exercise {#exr-tunnels level=3 check="20"}
A $3 \times 3 \times 3$ cube is made of 27 small cubes. Three straight tunnels are pushed right through it, from the middle of each face to the middle of the opposite face, removing every small cube in their way. How many small cubes are left?
::: hint
Each tunnel removes 3 cubes, but the tunnels share a cube.
:::
::: solution
Each tunnel removes a row of 3 cubes: the centre of two opposite faces and the centre cube between them. The 3 tunnels together remove the 6 face-centre cubes and the 1 centre cube, which all three share: $6 + 1 = 7$ cubes.

$27 - 7 = 20$ cubes are left (the 8 corners and the 12 edge cubes).
:::
:::

::: exercise {#exr-eight-inside level=3 check="64"}
A big cube made of small cubes is painted on the outside and taken apart. Exactly 8 small cubes have no paint. How many small cubes were there altogether?
::: hint
The unpainted cubes form a cube. What size is it?
:::
::: solution
The unpainted cubes form an inside cube with $8 = 2 \times 2 \times 2$ cubes, so $n - 2 = 2$ and $n = 4$. The big cube has $4 \times 4 \times 4 = 64$ small cubes.
:::
:::

::: exercise {#exr-views-max level=3 check="9"}
A stack stands on a grid with 2 rows (back and front) and 3 columns. Its front view has columns of heights $2, 3, 1$ (left to right). Its side view shows height $3$ for the back row and $1$ for the front row. What is the largest number of cubes the stack can have?
::: hint
Each square can hold at most the smaller of its column height and its row height.
:::
::: solution
Back row (height 3): the squares can hold at most $2$, $3$ and $1$. Front row (height 1): at most $1$, $1$ and $1$.

$2 + 3 + 1 + 1 + 1 + 1 = 9$. This stack has the right views (each column and each row reaches its height), so the largest number is **9**.
:::
:::

::: exercise {#exr-cuboid-paint level=3 check="6"}
A cuboid made of small cubes is 3 cubes long, 4 wide and 5 high. It is painted on the outside and taken apart. How many small cubes have no paint?
::: hint
Take away the outside layer: each length loses 2 cubes.
:::
::: solution
The unpainted cubes form a cuboid inside, $3 - 2 = 1$ long, $4 - 2 = 2$ wide and $5 - 2 = 3$ high: $1 \times 2 \times 3 = 6$ cubes.
:::
:::
