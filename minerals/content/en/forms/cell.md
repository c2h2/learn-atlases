The diagram of a crystal has fourteen dots and a caption that says four lattice points per cell. Before concluding that somebody has miscounted, imagine covering a floor with square tiles. A mark at a corner belongs to four tiles. One can count the marks seen from above or assign each tile a fair share. These are different totals.

The same bookkeeping works in three dimensions. A corner shared in the floor plan is also shared between the layer above and the layer below. Understanding that extra factor makes it possible to move from a small drawing of a repeating structure to a prediction about a large crystal.

## What repeats?

:::definition Lattice and motif
A **lattice** is a periodic array of equivalent points related by translations. The **motif** attached to each point supplies the actual arrangement of atoms, ions or groups. A point could mark the origin of an entire group. Its dot size in a drawing has no chemical significance.
:::

:::definition Unit cell
A **unit cell** is a region whose translates tile the periodic structure. A primitive cell contains one lattice point after sharing. A larger conventional cell can make symmetry easier to see. Our three conventional cubic cells each have equal edges meeting at right angles.
:::

Imagine placing the origin at a corner. A step of one cell edge across the page takes the fractional coordinate $x$ from 0 to 1. A point halfway along that edge has coordinates $(1/2,0,0)$. The geometric centre is $(1/2,1/2,1/2)$. Coordinates are fractions of edges, so a change of physical scale leaves them unchanged.

:::theorem A share for each boundary
In a simple tiling by identical aligned cubes, each marked corner contributes $1/8$, each edge interior $1/4$, each face interior $1/2$ and a strictly interior point 1 to the cell containing it.
:::

:::proof
A point on one boundary plane belongs to two neighbouring cubes. On the intersection of two boundary planes there are two choices on each of two axes, giving four cubes. At a corner there are two choices on each of three axes, giving eight. Equal shares add back to one physical point.
:::

:::example The primitive cube
Type 1 shows eight blue points at the corners. How many belong to one repeated cell?
:::solution
Each has seven other owners. The total contribution is $8(1/8)=1$. This is the primitive cubic lattice, denoted P.
:::
:::

:::widget cell
title: Who owns a lattice point?
kind: 3
turn: 25
tilt: 25
caption: Turn type 3 until you can identify the upper and lower green points. Switch to type 2, keeping the view fixed. Finally set both angles to zero. Explain why some dots vanish in projection yet the contributions in the table stay the same.
:::

## Count three different things

:::example A point that needs no sharing
A body-centred cell, symbol I, shows nine points. How many does it contain?
:::solution
The corner share remains one. The orange point sits strictly inside the cell, giving a full additional point. The total is $1+1=2$. Moving it to a face would change both the accounting and the arrangement.
:::
:::

:::example Four from fourteen
Reconcile the caption from the opening diagram.
:::solution
A face-centred cube, symbol F, has eight corner marks and six face-centre marks. The shares add to $8/8+6/2=4$. Face centres on opposite sides are related by translations. A view through the cube can put two of them in exactly the same screen position.
:::
:::

:::quiz
Which fractional coordinate is a face centre?
- [x] $(1/2,1/2,0)$
- [ ] $(1/2,0,0)$
- [ ] $(1/2,1/2,1/2)$
:::solution
Two coordinates lie halfway across the face. The remaining zero places the point on its plane.
:::
:::

:::example From lattice points to ions
A model of rock salt has one sodium ion and one chloride ion per F lattice point in its motif. How many ions are assigned to one conventional cell?
:::solution
There are four lattice points per conventional cell. Each motif supplies two ions, giving four sodium and four chloride ions, eight in total. The lattice-point count alone would have missed half the ions.
:::
:::

Try redrawing that motif with a different origin. A sodium ion that used to lie on a corner can appear inside the new cell. The set of equivalent translations survives the change. Correct sharing therefore gives the same number of each ion even though the boundary arithmetic looks different.

:::warning Boundaries in a finite specimen
The sharing rules give a bulk count for periodic repetition. A finite drawing with inclusive outer faces can contain extra boundary points. To count literal dots in such a drawing, inspect its exterior separately. A real surface can have further structural changes.
:::

:::history A conventional choice
The [IUCr definition of a unit cell](https://dictionary.iucr.org/Unit_cell) explains why conventional and primitive cells must be distinguished. The large cube drawn for an F lattice displays the cubic symmetry clearly. Smaller primitive cells for the same lattice use oblique edges.
:::

:::summary
- Label the lattice and motif separately.
- Count a shared point by its fraction.
- Distinguish drawn marks from points per cell.
- Multiply by the motif only after accounting for sharing.
:::

## Exercises

:::exercise Face sharing {level=1 check="2"}
How many aligned cubes meet at the centre of a shared face?
:::solution
One lies on each side of the face, giving two.
:::
:::

:::exercise The six green dots {level=1 check="3"}
How many lattice points do the six face centres contribute together?
:::solution
Each contributes a half. Six halves give three.
:::
:::

:::exercise Inside or outside? {level=1}
Classify $(0,1,1/2)$ in a unit cube.
:::solution
Two coordinates are on boundaries. The third is halfway along the common edge, so this is an edge midpoint.
:::
:::

:::exercise Edge-centred marks {level=2 check="3"}
Twelve edge midpoints carry a marked ion each. How many ions do those sites contribute per cubic cell?
:::solution
Four cubes share an edge. The count is $12/4=3$.
:::
:::

:::exercise Motif arithmetic {level=2 check="6"}
A hypothetical I lattice has a motif of three atoms per point. Find the atom count per conventional cell.
:::solution
An I cell has two lattice points, giving $2(3)=6$ atoms.
:::
:::

:::exercise A misleading projection {level=2}
From directly above, two green face centres project onto the centre of the square. Is this an I lattice?
:::solution
The two dots differ in depth and lie on opposite faces. An I arrangement requires a point at mid-depth. Tilt the view to distinguish them.
:::
:::

:::exercise A finite block {level=3 check="27"}
Eight P cells form a two-by-two-by-two block. Count the distinct corner dots, including every exterior boundary.
:::hint
Count both ends of each row.
:::
:::solution
Each direction has three grid positions. There are $3^3=27$ dots. The bulk share of eight points would answer a different question.
:::
:::

:::exercise Relative number density {level=3}
A P lattice has edge $a$ and an F lattice edge $2a$. Which has more lattice points per volume?
:::hint
A doubled edge means eight times the volume.
:::
:::solution
The P density is $1/a^3$. The F density is $4/(2a)^3=1/(2a^3)$. The P arrangement has twice as many lattice points per volume despite the smaller count per cell.
:::
:::
