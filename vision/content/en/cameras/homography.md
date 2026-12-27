A photograph of a tiled workbench makes the far tiles appear narrower. Lines along the grout can be followed all the way across the picture. Can we restore the layout from four known tile corners? For a flat bench viewed by an ideal camera, one matrix can account for every point on its surface. A cup standing on the bench is a useful test of where that claim ends.

## A third coordinate for a two-dimensional point

:::definition Homogeneous coordinates
The nonzero triple $(a,b,w)$ represents a finite point $(a/w,b/w)$ when $w\ne0$. Multiplying the triple by any nonzero constant gives the same **projective point**. A triple $(a,b,0)$ with at least one nonzero component in the first two entries represents a direction, or point at infinity.
:::

:::definition Planar homography
A **homography** is a mapping of projective planes given by an invertible three by three matrix $H$, with $p'\sim Hp$. The symbol $\sim$ permits a nonzero scale factor. A common scale for all nine entries has no effect, leaving eight independent parameters. Matrix inversion reverses the map.
:::

For a world plane choose coordinates so every point has the form $(X,Y,0,1)$. Multiplying by a camera matrix with four columns eliminates the third column. The other three columns map $(X,Y,1)$ to homogeneous image coordinates. For two nonsingular views of that plane, multiplying the second map by the inverse of the first takes a point directly between images.

:::theorem Straight lines survive a homography
A line with coefficients $\ell$ maps to a line with coefficients $H^{-\mathsf{T}}\ell$. Consequently, incidence between points and lines is preserved.
:::

:::proof
Write the line equation as $\ell^\mathsf{T}p=0$ in homogeneous coordinates. Substitute $p\sim H^{-1}p'$ and drop the nonzero scalar multiplying zero. Then $\ell^\mathsf{T}H^{-1}p'=0$. Transposing the coefficient row gives the stated vector. This also explains why applying the point matrix directly to line coefficients generally fails.
:::

## Read a family of projective grids

$$
\begin{gathered}H=\begin{pmatrix}1&s&0\\0&1&0\\0&q&1\end{pmatrix},\\[3pt] (x',y')=\left(\frac{x+sy}{1+qy},\frac{y}{1+qy}\right).\end{gathered}
$$

:::example A row narrows
For $s=0.15,q=0.35$, map the midpoint and width of a unit row extending from $x=-0.5$ to $0.5$ at $y=5/8$.
:::solution
The denominator is 1.21875. At $x=0$ the numerator pair is $(0.09375,0.625)$, giving about $(0.077,0.513)$. Subtracting the endpoint columns cancels the shear and gives width $1/1.21875\approx0.821$.
:::
:::

:::widget homography
title: A projective grid
perspective: 0.35
shear: 0.15
row: 5
caption: Set perspective to zero and vary the shear. Follow the two dashed extensions of the side lines. Now set perspective to 0.8 and move the highlighted row from zero to eight. Read the vanishing point even if it lies outside the drawing. Coordinates use positive vertical direction upwards.
:::

:::example A shared point at infinity
Where do the images of the original vertical grid lines meet when $q=0.8,s=0.2$?
:::solution
Their direction is $(0,1,0)$. Multiplying by $H$ gives $(s,1,q)$. Divide by 0.8 to obtain $(0.25,1.25)$. At zero perspective the last entry would vanish and the transformed lines would stay parallel.
:::
:::

:::example Recover the source
A transformed point is $(0.3,0.4)$ with $s=0.25,q=0.5$. Where was it originally?
:::solution
Solve $y=y'/(1-qy')$. Substitution gives $y=0.4/0.8=0.5$. Then $x=x'(1+qy)-sy$. The two terms give $0.375-0.125=0.25$. Substituting back checks both coordinates.
:::
:::

:::example Four pairs in general position
A program uses four points along one edge of the workbench. Is the mapping now determined by eight coordinate observations?
:::solution
No. Choose that edge as $y=0$. Every member of the displayed family agrees on all points there regardless of $s$ and $q$. Four exact corresponding pairs in general position, with no three collinear in either set, determine a projectivity. Real measurements benefit from additional spread-out pairs.
:::
:::

To estimate a map, write the rows of the unknown matrix as $h_1,h_2,h_3$. A match between a homogeneous input $p$ and a finite output $(u,v)$ supplies two equations, $(h_1-u h_3)p=0$ and $(h_2-v h_3)p=0$. Both are linear in the unknown entries. With several measurements, scale the source and destination coordinates so their numerical ranges are comparable before solving. Undo those changes of coordinates on the matrix afterwards. This helps when image coordinates run into thousands while physical coordinates on the bench are fractions of a metre.

Reserve a fifth corner for checking. Project it and measure the distance to the independently observed image location in pixels. Repeat near each edge of the bench. Errors that grow abruptly near one side deserve particular attention because dividing by a small third coordinate magnifies even modest errors in a fitted matrix. Extrapolating far outside the rectangle spanned by the measured points is risky even when all four fitted corners agree perfectly.

:::warning Points above the workbench
Two translated cameras generally see different parallax for the rim of the cup and the bench beneath it. A single plane fit can align the tiles while doubling the rim. Rotation about a shared optical centre is a useful exception for ideal cameras. Distortion should be modelled separately before testing a homography.
:::

:::history Perspective and projective geometry
The [MacTutor history of mathematics and art](https://mathshistory.st-andrews.ac.uk/HistTopics/Art/) describes how questions of perspective fed into projective geometry, including Desargues's work in 1639.
:::

:::quiz
What property does a general invertible homography preserve?
- [ ] The length of an edge
- [x] Three points lying on one line
- [ ] All right angles
:::solution
The transformed points satisfy one transformed line equation.
:::
:::

## Where this leads

Turn coordinate mappings into actual images in [[cameras/resample]].

:::summary
- Divide the first two entries by the third for finite points.
- Line coefficients transform with the inverse transpose.
- Use a common plane or verify a shared optical centre.
:::

## Exercises

:::exercise {level=1 check="3"}
Find the horizontal coordinate represented by $(12,-6,4)$.
:::solution
Divide 12 by four to obtain three.
:::
:::

:::exercise {level=1 check="8"}
How many degrees of freedom has a general planar homography?
:::solution
Nine entries minus one common scale gives eight.
:::
:::

:::exercise {level=1 check="2"}
With $q=0.5$ find the finite vertical vanishing coordinate.
:::solution
It is $1/q=2$.
:::
:::

:::exercise {level=2}
Which original grid direction always stays at infinity in this family?
:::solution
The horizontal direction maps from $(1,0,0)$ to itself. Horizontal rows stay parallel.
:::
:::

:::exercise {level=2}
At $q=-0.5$, which source row would map to infinity outside the drawn grid?
:::solution
Solve $1-0.5y=0$ to get $y=2$.
:::
:::

:::exercise {level=2}
Show the displayed matrix is always invertible.
:::solution
Expanding the determinant along the first column gives $1(1-0)=1$ for all parameters.
:::
:::

:::exercise {level=3}
Determine $q$ if the width of row one is two thirds the width of row zero, using $y=1$ and $y=0$.
:::hint
Subtract the two endpoint coordinates at fixed height.
:::
:::solution
The ratio is $1/(1+q)$ for positive denominator. Equate it to $2/3$, so $1+q=3/2$ and $q=0.5$ within the lab range.
:::
:::

:::exercise {level=3}
Give an example showing that a midpoint need not map to a midpoint.
:::hint
Choose a segment with changing denominator.
:::
:::solution
Take $q=1,s=0,x=0$ in the formula. Heights zero and one map to zero and one half. Their original midpoint maps to one third, whereas the midpoint of the images is one quarter.
:::
:::
