A mineral drawing shows a triangular face where one corner of a cube would have been. A second drawing shows a larger triangle cut at the same slant. A curator wants a short label that will match the two faces despite the difference in size. Three numbers can do the job if we agree on the axes first.

Use the primitive cubic lattice from [[forms/cell]]. Put the origin at a corner and measure $x,y,z$ in units of the cell edge $a$. A plane through the three points $(1,0,0)$, $(0,1,0)$ and $(0,0,1)$ has equation $x+y+z=1$. At each point exactly one coordinate contributes the full value 1. We will alter the three contributions independently.

## From a drawing to three integers

:::definition Axial intercept
An **intercept** is the coordinate at which the extended plane meets an axis. Find the $x$ intercept by setting $y=z=0$. When the plane is parallel to an axis and misses it entirely, write the intercept as infinity in the reciprocal construction.
:::

:::definition Miller indices
For a family of lattice planes in this primitive basis, **Miller indices** $(hkl)$ are the relatively prime integers proportional to the reciprocals of the fractional intercepts of a representative plane away from the origin. Parentheses indicate plane indices. A zero means parallelism to the corresponding axis.
:::

:::theorem Why reciprocals appear
For the plane $hx+ky+lz=1$, the three intercepts are $1/h$, $1/k$ and $1/l$, with an infinite intercept for a zero coefficient.
:::

:::proof
On the $x$ axis the equation becomes $hx=1$. If $h$ is positive the solution is $1/h$. If $h=0$ there is no solution on that axis. The plane can then be translated along $x$ without changing the equation. The same argument applies separately to $y$ and $z$.
:::

:::example Cut off a corner
Start with the opening triangle. Where does it move when the $x$ coefficient changes from 1 to 2?
:::solution
The $x$ intercept moves from 1 to $1/2$. Both other intercepts stay at 1. The triangle pivots about its edge joining the $y$ and $z$ intercepts. Its orientation changes from $(111)$ to $(211)$.
:::
:::

:::widget planes
title: Intercepts and Miller indices
h: 1
k: 1
l: 1
turn: 65
caption: Begin at $(111)$. Set the last coefficient to zero to make a vertical slice. Set the middle one to zero as well. Return to three equal coefficients, first 1 then 2. Compare the orientation label, the distance and the triangular patch. Rotate to separate points that overlap on screen.
:::

## Orientation and position

:::example A vertical rectangle
Interpret the plane $x+y=1$ inside the unit cube.
:::solution
The intercepts are 1, 1 and infinity. Its orientation is $(110)$. Every point on the base diagonal connecting $(1,0,0)$ to $(0,1,0)$ can be raised to any height in the cube. The slice is a rectangle with width $\sqrt{2}$ and height 1.
:::
:::

To check a geometric construction, choose a point that is easy to read from the sketch and substitute its coordinates into the equation. For the vertical rectangle the centre of the cube has coordinates $(1/2,1/2,1/2)$. Substitution adds the first two halves to give exactly one. The plane passes through the centre even though neither finite intercept lies there.

:::example A plane described by fractions
Recover the indices for intercepts of 3, 2 and infinity in edge units.
:::solution
Take reciprocals $1/3,1/2,0$. Multiply the entire triple by 6 to get $(230)$. The displayed slice $2x+3y=1$ is parallel to the original plane $2x+3y=6$. They cut the axes at different positions.
:::
:::

:::quiz
Which change keeps the same orientation?
- [x] Replace $(1,1,1)$ coefficients by $(2,2,2)$.
- [ ] Double just the first coefficient.
- [ ] Replace the last coefficient by zero.
:::solution
Only the first change multiplies the full normal vector by a common constant.
:::
:::

:::example Distance from the origin
Find the distance of $2x+2y+2z=1$ from the origin when $a=6$ Å. Compare it with the first triangle.
:::solution
For cubic axes the unit normal is the coefficient vector divided by its length. The plane equation fixes the projection of every position onto this unit normal at $1/\sqrt{h^2+k^2+l^2}$ in edge units. Thus the distance is $6/\sqrt{12}\approx1.73$ Å, half the first distance $6/\sqrt{3}$.
:::
:::

:::warning A plane need not contain lattice points
The sliders draw geometric slices even for coefficients with a common factor. In the primitive lattice the plane with coefficients 2, 2, 2 and right side 1 misses all integer points. Its orientation label is reduced. Diffraction indices can retain a common factor because they also encode a reciprocal length. Preserve such indices when reading diffraction data.
:::

A final distinction concerns directions. In a cubic set of axes, the direction written $[211]$ runs perpendicular to the plane labelled $(211)$. The square brackets refer to a displacement with components in the ratio two to one to one. In a cell with unequal or oblique edges, reusing the same three numbers for the normal generally fails. The simple distance formula here also depends on cubic geometry.

:::history Miller’s notation
The [IUCr account of Miller indices](https://dictionary.iucr.org/Miller_indices) follows earlier contributions by Weiss and Whewell through to William Hallowes Miller’s systematic use of the notation in his 1839 treatise. The choice of basis remains central to the definition.
:::

:::summary
- Choose axes and edge units first.
- Take reciprocals of fractional intercepts.
- Interpret an infinite intercept as zero index.
- Keep distance distinct from orientation.
:::

## Exercises

:::exercise One intercept {level=1 check="0.5"}
Find the $x$ intercept of $2x+y+z=1$ in edge units.
:::solution
Set the other coordinates to zero. The result is $1/2=0.5$.
:::
:::

:::exercise A parallel axis {level=1}
Which axis is parallel to the plane $x+3z=1$?
:::solution
The missing $y$ term means that any change in $y$ preserves the equation.
:::
:::

:::exercise A cube face {level=1 check="4"}
How many corners does the slice $x=1$ have inside the unit cube?
:::solution
It coincides with a square face, giving four corners.
:::
:::

:::exercise A shifted plane {level=2}
Index intercepts $2,2,1$ in the primitive cube.
:::solution
The reciprocals are $1/2,1/2,1$. Doubling gives $(112)$.
:::
:::

:::exercise Distance in ångströms {level=2 check="2"}
For an edge of 6 Å, find the distance in Å to $x+2y+2z=1$.
:::solution
The normal length is $\sqrt{1+4+4}=3$. Divide 6 by 3 to get 2 Å.
:::
:::

:::exercise An impossible intercept {level=2}
Why does writing zero as the $z$ intercept for $(110)$ cause trouble?
:::solution
It places the plane through the origin. The representative $x+y=1$ never meets the $z$ axis. Its reciprocal intercept is zero.
:::
:::

:::exercise Area ratio {level=3}
Compare the areas of the triangular cuts for coefficient triples 111 and 222 with the right side fixed at 1.
:::hint
Apply a uniform scale about the origin.
:::
:::solution
Every intercept halves, so the second triangle is a scaled copy with lengths halved. Its area is one quarter of the first.
:::
:::

:::exercise Through the origin {level=3}
A plane is given by $2x+y-z=0$. How can its orientation be indexed even though its intercepts all vanish?
:::hint
Change the constant without changing the normal.
:::
:::solution
Choose the parallel plane $2x+y-z=1$. Its intercepts are $1/2,1,-1$. Reciprocals give $(2\,1\,\bar{1})$ with a bar denoting the negative index. The slider only draws nonnegative cases.
:::
:::
