Slide a book across a table: it moves, but it does not turn and it does not change. Now look at your hand in a mirror: the reflection is just the same size, but your right hand looks like a left hand. Sliding and reflecting are two ways of moving a shape, and mathematicians call them **transformations**. In this lesson we slide and reflect shapes on a coordinate grid ([[angles-and-shapes/coordinates]]) and see what happens to the coordinates of their corners.

## Sliding: translation {#sec-translation}

::: definition Translation {#def-translation}
A **translation** slides a shape without turning or flipping it. **Every** point of the shape moves the same distance in the same direction. The shape you start with is the **object**, and the shape after the move is its **image**.
:::

We describe a translation by saying how far it moves across and how far up or down, for example "$3$ squares right and $2$ squares up". We name the corners of the image with a small dash: the image of corner $A$ is $A'$, said "$A$ dash".

::: widget plot
f: (2/3)*(x - 1) + 1; (2/3)*(x - 4) + 1; (2/3)*(x - 1) + 3
x: -1, 9
y: -1, 7
equal: true
points: 1,1; 4,1; 1,3; 4,3; 7,3; 4,5
labels: path of $A$; path of $B$; path of $C$
caption: The triangle with corners $A(1, 1)$, $B(4, 1)$, $C(1, 3)$ is translated $3$ right and $2$ up, to $A'(4, 3)$, $B'(7, 3)$, $C'(4, 5)$. Each corner slides along its own line. The three paths are parallel and the same length, because every point makes the same move.
:::

::: theorem Coordinates after a translation {#thm-translate}
If a translation moves shapes $a$ squares to the right and $b$ squares up, then the point $(x, y)$ moves to
$$
(x + a,\; y + b).
$$
A move to the **left** or **down** is the same with $a$ or $b$ negative: take away instead of adding.
:::

::: proof
Moving right increases the "across" number, so $a$ squares right adds $a$ to the $x$-coordinate. Moving up increases the "up" number, so $b$ squares up adds $b$ to the $y$-coordinate. The move across does not change the up number, and the move up does not change the across number.
:::

::: example Translating a triangle {#ex-translate}
A triangle has corners $A(1, 1)$, $B(4, 1)$ and $C(1, 3)$. Translate it $3$ squares right and $2$ squares up. Write the coordinates of the image.
::: solution
Add $3$ to every $x$-coordinate and $2$ to every $y$-coordinate:

- $A(1, 1) \to A'(1 + 3,\ 1 + 2) = A'(4, 3)$
- $B(4, 1) \to B'(4 + 3,\ 1 + 2) = B'(7, 3)$
- $C(1, 3) \to C'(1 + 3,\ 3 + 2) = C'(4, 5)$

Check: $AB$ is $3$ squares long, and so is $A'B'$, from $x = 4$ to $x = 7$.
:::
:::

::: example Describing a translation {#ex-describe}
A translation moves the point $(2, 5)$ to $(-1, 1)$. Describe the translation.
::: solution
Across: from $x = 2$ to $x = -1$ is $3$ squares to the **left** ($2 - 3 = -1$).

Up or down: from $y = 5$ to $y = 1$ is $4$ squares **down** ($5 - 4 = 1$).

The translation is $3$ squares left and $4$ squares down.
:::
:::

::: warning Move every corner
A common mistake is to move just one corner and then redraw the shape from memory, or to count the squares from the **edge** of the object to the edge of the image. Move each corner by the same amount, then join them up. A good check: the image must be exactly the same size and shape as the object, facing the same way.
:::

::: quiz
The point $(4, -2)$ is translated $5$ squares left and $3$ squares up. Where does it go?
- [ ] $(9, 1)$
- [x] $(-1, 1)$
- [ ] $(-1, -5)$
::: solution
Left $5$: $4 - 5 = -1$. Up $3$: $-2 + 3 = 1$. The image is $(-1, 1)$.
:::
:::

## Flipping: reflection {#sec-reflection}

::: definition Reflection {#def-reflection}
A **reflection** flips a shape over a straight line called the **mirror line**. Each point of the image is on the other side of the mirror line from its object point, **the same distance away**, and the line joining them crosses the mirror line at a right angle. Points on the mirror line stay where they are.
:::

A reflection is just like the line of symmetry of a shape ([[shapes/symmetry]]): the object and its image together make a symmetrical picture, with the mirror line as its line of symmetry.

::: widget plot
f: 1; 3
x: -3, 7
y: -1, 5
equal: true
vlines: 2
points: 3,1; 5,1; 5,3; 1,1; -1,1; -1,3
labels: joins $(3, 1)$, $(5, 1)$ to their images; joins $(5, 3)$ to its image
caption: The vertical mirror line goes through $2$ on the $x$-axis. The triangle on the right, with corners $(3, 1)$, $(5, 1)$, $(5, 3)$, is reflected to the triangle on the left. Each corner and its image are on the same horizontal line, at right angles to the mirror, and the same distance from the mirror on opposite sides.
:::

::: example Reflecting in a vertical line {#ex-vertical}
Reflect the triangle with corners $(3, 1)$, $(5, 1)$ and $(5, 3)$ in the vertical mirror line through $2$ on the $x$-axis.
::: solution
The mirror line is vertical, so each point moves straight across: its $y$-coordinate stays the same.

- $(3, 1)$ is $1$ square right of the mirror. Its image is $1$ square left of it, at $x = 2 - 1 = 1$: $(1, 1)$.
- $(5, 1)$ is $3$ squares right of the mirror. Its image is at $x = 2 - 3 = -1$: $(-1, 1)$.
- $(5, 3)$ is also $3$ squares right of the mirror: its image is $(-1, 3)$.

The image has corners $(1, 1)$, $(-1, 1)$ and $(-1, 3)$.
:::
:::

When the mirror line is one of the axes, there is a neat pattern in the coordinates.

::: theorem Reflecting in the axes {#thm-reflect}
- Reflecting in the **$y$-axis** changes $(x, y)$ to $(-x, y)$: the $x$-coordinate changes sign.
- Reflecting in the **$x$-axis** changes $(x, y)$ to $(x, -y)$: the $y$-coordinate changes sign.
:::

::: proof
The $y$-axis is a vertical mirror line through $x = 0$. A point $3$ squares to the right of it is reflected to $3$ squares to the left, at the same height: $x = 3$ becomes $x = -3$ and $y$ stays the same. In the same way, a point $3$ squares to the left goes to $3$ squares to the right: $-3$ becomes $3$. For the $x$-axis, the mirror is horizontal: points move straight up or down to the same distance on the other side, so $y$ changes sign and $x$ stays the same.
:::

::: widget transform2d
matrix: -1,0; 0,1
vector: 3,1
range: 5
caption: A reflection in the $y$-axis. Watch the shaded square flip over from the right of the axis to the left. Drag the tip of the arrow: the point $(3, 1)$ goes to $(-3, 1)$, and every point keeps its height. The numbers in the box describe the reflection; change them to $1, 0, 0, -1$ to reflect in the $x$-axis instead.
:::

::: example Reflecting a point in the axes {#ex-axes}
Reflect the point $(4, -2)$ (a) in the $x$-axis, (b) in the $y$-axis.
::: solution
(a) In the $x$-axis the $y$-coordinate changes sign: $(4, -2) \to (4, 2)$. The point was $2$ below the axis, and its image is $2$ above it.

(b) In the $y$-axis the $x$-coordinate changes sign: $(4, -2) \to (-4, -2)$. The point was $4$ to the right of the axis, and its image is $4$ to the left.
:::
:::

::: theorem The shape stays the same {#thm-same}
After a translation or a reflection, the image has exactly the same side lengths and angles as the object. A translated shape faces the **same way** as the object; a reflected shape is **flipped** over, like a left hand and a right hand.
:::

::: proof
Trace the object on tracing paper. For a translation, slide the paper without turning it: the tracing fits exactly on the image, so nothing has changed size or shape. For a reflection, turn the tracing paper over along the mirror line: again it fits exactly on the image, so the lengths and angles are the same, but because the paper was turned over, the image is back to front.
:::

::: quiz
A letter R is reflected in a vertical mirror line. What does the image look like?
- [ ] an R, the same way round
- [x] an R back to front
- [ ] an R upside down
::: solution
A vertical mirror swaps left and right, so the image is a back-to-front R, still the right way up. (A horizontal mirror would turn it upside down instead.)
:::
:::

::: application Patterns and printing
Wallpaper, fabrics and floor tiles repeat one small picture over and over by translating it, and often by reflecting it too. Old printing presses used letters carved back to front, so that when they were pressed onto the paper the reflection printed the right way round. The word on the front of some ambulances is written back to front so that drivers ahead read it the right way in their mirrors.
:::

::: history Escher's tiles
The walls of the **Alhambra**, a palace in Granada in Spain built about $700$ years ago, are covered in tile patterns made by translating, reflecting and turning a few shapes. In $1936$ the Dutch artist **M. C. Escher** visited the Alhambra and copied many of its patterns. Afterwards he made famous pictures in which birds, fish and lizards fit together with no gaps, each one a translated or reflected copy of the others.
:::

::: note For parents and teachers
Tracing paper and small mirrors make this chapter concrete: trace a shape and slide or flip the paper, or stand a mirror on the mirror line and look. Children often count squares from the shape's edge rather than moving each corner, and when reflecting in a slanting line they tend to move points straight across instead of at right angles to the mirror; keep mirror lines horizontal or vertical at first. On a grid, ask for the coordinates of the image corners and look for the pattern before giving the rule. Rotations, enlargements and slanting mirror lines come in [[geometric-reasoning/transformations]].
:::

## Where this leads {#sec-leads}

Translations, reflections, rotations and enlargements are studied together in [[geometric-reasoning/transformations]], and shapes that are exact copies of each other are **congruent** ([[geometric-reasoning/congruence]]). Moving a whole graph across or up is a translation too ([[functions-and-graphs/transformations-of-graphs]]), and later translations are described by vectors ([[similarity-circles-vectors/vectors]]).

::: summary
- A **translation** slides every point of a shape the same distance in the same direction, such as "$3$ right, $2$ up".
- Translating $a$ right and $b$ up changes $(x, y)$ to $(x + a, y + b)$; left and down mean taking away.
- A **reflection** flips a shape in a **mirror line**: each image point is the same distance away on the other side, along a line at right angles to the mirror.
- Reflecting in the $y$-axis changes the sign of $x$; reflecting in the $x$-axis changes the sign of $y$.
- Translations and reflections keep all lengths and angles the same; a reflection turns the shape back to front.
- Move or reflect every corner, then join them up, and check the image is the same size and shape.
:::

## Exercises {#sec-exercises}

::: exercise {#exr-right level=1 check="6"}
The point $(2, 3)$ is translated $4$ squares to the right. What is the $x$-coordinate of its image?
::: solution
Moving right adds to the $x$-coordinate: $2 + 4 = 6$. The image is $(6, 3)$.
:::
:::

::: exercise {#exr-down level=1 check="-2"}
The point $(5, 1)$ is translated $3$ squares down. What is the $y$-coordinate of its image?
::: solution
Moving down takes away from the $y$-coordinate: $1 - 3 = -2$. The image is $(5, -2)$.
:::
:::

::: exercise {#exr-y-axis level=1 check="-3"}
The point $(3, 7)$ is reflected in the $y$-axis. What is the $x$-coordinate of its image?
::: solution
Reflecting in the $y$-axis changes the sign of $x$: the image is $(-3, 7)$, with $x$-coordinate $-3$.
:::
:::

::: exercise {#exr-x-axis level=2 check="6"}
The point $(-4, -6)$ is reflected in the $x$-axis. What is the $y$-coordinate of its image?
::: solution
Reflecting in the $x$-axis changes the sign of $y$: the image is $(-4, 6)$, with $y$-coordinate $6$. The point was $6$ below the axis, and its image is $6$ above it.
:::
:::

::: exercise {#exr-how-far level=2 check="5"}
A translation moves $(1, 2)$ to $(6, -1)$. How many squares to the right does it move points?
::: solution
From $x = 1$ to $x = 6$ is $6 - 1 = 5$ squares to the right. (It also moves them $3$ squares down, from $y = 2$ to $y = -1$.)
:::
:::

::: exercise {#exr-mirror-1 level=2 check="-2"}
The mirror line is the vertical line through $1$ on the $x$-axis. The point $(4, 2)$ is reflected in it. What is the $x$-coordinate of the image?
::: solution
The point is $4 - 1 = 3$ squares to the right of the mirror. Its image is $3$ squares to the left of the mirror: $1 - 3 = -2$. The image is $(-2, 2)$.
:::
:::

::: exercise {#exr-twice level=3 check="-2"}
The point $P(3, 2)$ is reflected in the $y$-axis, and then the image is reflected in the $x$-axis. The final point is $(-3, k)$. Find $k$.
::: hint
Do one reflection at a time.
:::
::: solution
Reflecting $(3, 2)$ in the $y$-axis gives $(-3, 2)$. Reflecting $(-3, 2)$ in the $x$-axis gives $(-3, -2)$. So $k = -2$. (The two reflections together turn the point half a turn about the origin.)
:::
:::

::: exercise {#exr-same-move level=3 check="-1"}
A translation moves $(2, -1)$ to $(-3, 4)$. The same translation moves $(4, -6)$ to $(-1, k)$. Find $k$.
::: hint
First describe the translation: how far across, and how far up or down?
:::
::: solution
From $x = 2$ to $x = -3$ is $5$ squares left; from $y = -1$ to $y = 4$ is $5$ squares up. So the translation is $5$ left and $5$ up. It moves $(4, -6)$ to $(4 - 5,\ -6 + 5) = (-1, -1)$, so $k = -1$.
:::
:::

::: exercise {#exr-find-object level=3 check="7"}
The mirror line is the vertical line through $3$ on the $x$-axis. A point $A$ is reflected in it, and its image is $(-1, 5)$. What is the $x$-coordinate of $A$?
::: hint
How far is the image from the mirror line? The object is the same distance away on the other side.
:::
::: solution
The image is at $x = -1$, which is $3 - (-1) = 4$ squares to the left of the mirror line. So $A$ is $4$ squares to the right of it: $3 + 4 = 7$. The point $A$ is $(7, 5)$.
:::
:::
