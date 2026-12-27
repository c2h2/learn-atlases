A crystal model has a small bead held between six larger ones. Viewed from above, four large beads make a square. The other two lie directly above and below its centre. Suppose the large beads are rigid, identical and just touch along every edge of the octahedron they outline. What is the largest bead that could occupy the centre without forcing the others apart?

A ruler on a perspective drawing will usually give the wrong answer. The important distances join the centres of the beads in space. We can recover them using the square through the middle and use the same idea to compare a tetrahedral cavity and a cubic one.

## The neighbours of one site

:::definition Coordination number
A site's **coordination number** is the number of neighbours counted in its local coordination shell under a specified criterion. In the ideal examples, all the nearest outer centres are equally distant. Count these surrounding sites once each, leaving out the central site.
:::

:::definition Coordination polyhedron
Join the centres of the surrounding neighbours to outline a **coordination polyhedron**. The vertices identify the neighbours. A tetrahedron has four vertices, an octahedron has six and a cube has eight. The names of the solids can mislead because the first two name the number of faces.
:::

In the mineral halite, each sodium ion has six nearest chloride neighbours and each chloride ion has six nearest sodium neighbours. The formula NaCl records equal numbers of the two kinds of ion in bulk. Reusing each neighbour around more than one centre explains how a one-to-one formula can have sixfold local coordination.

:::theorem A fixed octahedral cavity
For six equal outer spheres of radius $R$ touching along the edges of a regular octahedron, the largest central sphere has radius $r=(\sqrt{2}-1)R$.
:::

:::proof
Each edge of the equatorial square is $2R$. Its diagonal is $2R\sqrt{2}$. The distance from the square centre to any corner is half that diagonal. At contact it must also be $R+r$. Equate the two lengths and subtract $R$. The upper and lower neighbours have the same centre distance by symmetry.
:::

:::example A physical scale
Outer beads have radius 10 mm. Will a 4 mm centre bead make contact everywhere?
:::solution
The cavity radius is about 4.142 mm. A centred bead would leave a radial gap of 0.142 mm to each neighbour. It fits but cannot touch all six outer surfaces in this fixed arrangement.
:::
:::

:::widget coordination
title: The space between neighbours
shape: 2
ratio: 0.4
turn: 25
caption: Choose polyhedron 2. Compare ratios 0.41 and 0.42 while watching the sign of the gap. Fix the ratio at 0.40 and change the shape to 1, then 3. Rotate the left view to count neighbours. The right view magnifies a line to just one neighbour.
:::

## Three cavities, one scale

:::example From a square to a cube
Eight outer spheres touch along the edges of a cube. How large is the central cavity?
:::solution
An edge measures $2R$. The body diagonal combines three such perpendicular lengths and measures $2R\sqrt{3}$. Half of it gives $R+r=R\sqrt{3}$. The radius ratio at contact is about 0.732, considerably larger than the octahedral value.
:::
:::

:::example Four alternate corners
Select four alternate corners of a cube so that every connecting edge crosses a square face diagonally. Find the tetrahedral cavity ratio.
:::solution
For an auxiliary cube of edge $s$, each tetrahedral edge measures $s\sqrt{2}=2R$. The centre-to-corner distance is $s\sqrt{3}/2=R\sqrt{3/2}$. Subtract one outer radius and divide by $R$. The result is approximately 0.225.
:::
:::

:::quiz
The diagram reports a negative gap. What follows under the fixed-shell assumption?
- [ ] The central sphere is too small to touch.
- [x] The proposed spheres overlap.
- [ ] The outer spheres have zero radius.
:::solution
The available cavity radius minus the trial radius is negative. The geometry would need to change to admit that sphere.
:::
:::

:::example Distinguish two questions
A textbook calls 0.414 a lower limit for ideal sixfold coordination. Our model calls it the largest sphere fitting a fixed cavity. Are these compatible?
:::solution
Yes. Fix the outer spheres in mutual contact and the cavity sets an upper limit on a sphere inserted without overlap. Require the centre to touch every neighbour and allow the outer shell to expand, and the same threshold becomes a lower limit before neighbours would crowd into one another.
:::
:::

:::warning Beyond the bead model
Ionic radii depend on charge state and coordination convention. Real polyhedra distort, bonding can be directional and structures respond to pressure. The calculated gaps describe an ideal construction. Use a measured structure to establish coordination in a specimen.
:::

:::history A geometric rule in crystal chemistry
In 1929 Linus Pauling published rules linking coordination and bonding in predominantly ionic structures. The [IUCr history of mineral structures](https://www.iucr.org/what-we-do/publications/books/Fifty-Years-of-X-ray-Diffraction/mineral-structures) explains how structure determinations supplied evidence for those rules. The hard-sphere construction isolates one geometric part.
:::

:::summary
- Count vertices for the coordination number.
- Work with centre distances.
- Distinguish a fixed cavity from a movable shell.
- Use geometry as one constraint on structure.
:::

## Exercises

:::exercise Count the neighbours {level=1 check="6"}
How many surrounding sites does an octahedron represent?
:::solution
It has six vertices, four around the middle and two on opposite ends.
:::
:::

:::exercise Make a ratio {level=1 check="0.3"}
A sphere of radius 45 pm sits among spheres of radius 150 pm. Find the radius ratio.
:::solution
Both lengths share a unit. Divide $45/150=0.30$.
:::
:::

:::exercise Choose a cavity {level=1}
Which of the three fixed cavities has the greatest radius for equal $R$?
:::solution
The cube has a ratio near 0.732, exceeding both 0.414 and 0.225.
:::
:::

:::exercise A gap changes sign {level=2}
Explain the switch in the octahedron between 0.41 and 0.42.
:::solution
The exact threshold is about 0.4142. At 0.41 the gap is positive. At 0.42 the trial sphere extends beyond the cavity.
:::
:::

:::exercise A larger model {level=2 check="4"}
If all radii and centre distances quadruple, by what factor does a nonzero physical gap change?
:::solution
The gap is a difference of lengths, so it also quadruples. The normalised gap stays fixed.
:::
:::

:::exercise Do neighbouring spheres touch? {level=2}
For the sixfold geometry set $r/R=0.50$ and require centre contact. Find the edge of the outer square in units of $R$.
:::solution
The diagonal becomes $2(1.5R)=3R$. Its edge is $3R/\sqrt{2}$, about $2.12R$. Adjacent outer spheres are separated.
:::
:::

:::exercise A planar triangle {level=3}
Three mutually touching equal circles surround a small circle in the same plane. Find the ratio for contact.
:::hint
Use the centroid of an equilateral triangle.
:::
:::solution
The centre triangle has side $2R$ and altitude $\sqrt{3}R$. The distance to a vertex is two thirds of that altitude, so $r/R=2/\sqrt{3}-1$, about 0.155.
:::
:::

:::exercise Count contacts twice {level=3}
In an ideal compound with two X sites per Y site, every Y has six X neighbours. If all X sites are equivalent, how many Y neighbours does one X have?
:::hint
Count the same links from both ends.
:::
:::solution
For each Y there are six X–Y links. The same six links are shared across two X sites per Y, giving three Y neighbours per X. This count concerns the specified pair of species.
:::
:::
