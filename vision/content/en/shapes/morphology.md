A binary drawing shows two broad white islands joined by a narrow bridge. There is a pinhole in one island and an isolated speck above the other. A smoothing filter would turn the edges grey. We want decisions that stay binary and depend on a specified shape. Can a small diamond fit here? Can it touch the island from there? These are the elementary questions of mathematical morphology.

## Put a footprint on the grid

:::definition Binary set and structuring element
Represent a mask by the set $A$ of its foreground pixel coordinates. A **structuring element** $B$ is a finite set of offsets relative to an anchor. The translated footprint $p+B$ contains all $p+b$ with $b\in B$. The experiment uses centred symmetric footprints that include the origin.
:::

:::definition Erosion and dilation
**Erosion** retains an anchor $p$ when $p+B$ lies wholly in $A$. Write the set of such anchors as $A\ominus B$. **Dilation** forms $A\oplus B$ by placing a copy of $B$ on every foreground point and taking the union. For a symmetric footprint this is equivalent to keeping anchors whose footprints touch the foreground.
:::

With a three-by-three square, erosion requires all nine samples to be foreground. Dilation requires at least one. Switch to a diamond of radius one and only the centre and four edge neighbours enter the decision. A thin diagonal corner can tolerate the second test while failing the first. The footprint fixes what we mean by local size and direction.

:::example A single white point
For a point far from the border, compare dilation by the two radius-one footprints. Then try erosion.
:::solution
The square paints nine positions. The diamond paints five. Neither footprint fits inside one point, so both erosions return the empty set. No intensity calculation is needed.
:::
:::

:::example A solid rectangle
A rectangle measures seven columns by five rows. Count its surviving pixels after erosion by a centred three-by-three square.
:::solution
The anchor needs one column and one row of clearance at each edge. It can occupy five columns and three rows. The eroded rectangle contains 15 pixels. Dilating these anchors with the same square restores all 35 original positions.
:::
:::

## Two passes with different purposes

:::definition Opening and closing
An **opening** erodes then dilates with the same footprint, giving $(A\ominus B)\oplus B$. A **closing** reverses the order, giving $(A\oplus B)\ominus B$. Opening can remove thin protrusions and isolated points. Closing can fill narrow gaps or small holes.
:::

:::theorem Opening keeps the union of all fitting copies
On the full grid, opening by $B$ is contained in $A$. Applying the same opening twice gives the same result as applying it once.
:::

:::proof
Erosion finds exactly the anchors whose copies of $B$ fit inside $A$. Dilation takes the union of those copies, each contained in $A$. Every copy used in this union is still present in full after opening, so it can be used again on a second pass. Conversely, any fitting copy in the opened set also fit in the original. The two unions therefore agree.
:::

:::widget morphology
title: A moving footprint
op: 2
radius: 1
cross: 0
caption: Operation numbers zero through three select erosion, dilation, opening and closing. Compare the opening and closing at radius one. Track the bridge, pinhole and speck separately. Switch to a diamond and find a corner whose fate changes. Use the foreground and changed-pixel counts to check your interpretation.
:::

:::example What happened to the bridge?
In the default lab drawing, the bridge fills columns 15 through 19 in row 13. Can any bridge pixel remain after a square opening of radius one?
:::solution
Every three-by-three square covering a bridge pixel contains at least two other positions in that same column. Both are background because the bridge is only one row thick. No fitting square reaches a bridge pixel. All five vanish, along with the isolated speck.
:::
:::

:::example A gap in a row
Two long horizontal foreground runs are separated by two zeros. Use a three-sample horizontal footprint for closing. Will the gap remain?
:::solution
Dilation extends each run one place into the gap, joining them. Erosion then removes a sample at each outer end of the combined run. The former gap is now interior and stays filled. A three-zero gap would still have a central zero after dilation.
:::
:::

:::warning Image borders are extra assumptions
The lab treats off-image positions as background on each pass. A dilation near an edge can extend outside the saved image. If those external pixels are discarded before erosion, a closing can lose foreground near that edge. For a full-grid interpretation, pad far enough to retain the intermediate result and crop only at the end.
:::

:::history Geometry in image analysis
Georges Matheron and Jean Serra developed mathematical morphology in the 1960s. The [Centre for Mathematical Morphology’s history](https://smil.cmm.minesparis.psl.eu/doc/p050.html) recounts the field’s origins. The moving shape in the experiment is a concrete way of asking a geometric question of an image.
:::

:::quiz
Which operation finds all centres where a template fits entirely within the foreground?
- [x] Erosion
- [ ] Dilation
- [ ] Addition of grey values
:::solution
Containment of the whole translated footprint is the erosion condition.
:::
:::

## Where this leads

Count the resulting regions using a specified connectivity rule in [[shapes/components]].

:::summary
- A footprint is a set of offsets relative to its anchor.
- Opening preserves the union of all copies that fit.
- Closing a gap can alter the number of objects.
:::

## Exercises

:::exercise {level=1 check="25"}
How many offsets are in a square footprint of radius two?
:::solution
The side length is five, giving 25.
:::
:::

:::exercise {level=1 check="5"}
How many points result from dilating one interior pixel by a radius-one diamond?
:::solution
The centre and four edge neighbours give five.
:::
:::

:::exercise {level=1 check="9"}
Erode a filled five-by-five square with a centred three-by-three square. Give the remaining area.
:::solution
A three-by-three centre survives, giving nine pixels.
:::
:::

:::exercise {level=2}
Can horizontal erosion by three points leave a vertical line of width one?
:::solution
No translated horizontal triple fits inside the line, so every point is removed.
:::
:::

:::exercise {level=2}
Compare dilation and closing on an isolated foreground point far from borders.
:::solution
A centred square dilation produces a square. Eroding that square by itself keeps only its centre, so the closing restores the single point.
:::
:::

:::exercise {level=2}
Can opening separate one connected component into two? Give a construction.
:::solution
Join two large squares with a one-row bridge. A three-by-three opening removes the bridge and retains both squares, producing two components.
:::
:::

:::exercise {level=3}
Count the offsets in a radius-$r$ diamond given by $\lvert x\rvert+\lvert y\rvert\le r$.
:::hint
Count points at each exact city-block distance.
:::
:::solution
The centre contributes one. Ring $j$ contains $4j$ lattice points. Thus the count is $1+4\sum_{j=1}^r j=1+2r(r+1)$.
:::
:::

:::exercise {level=3}
Prove that a full-grid closing contains every original foreground point.
:::hint
Identify one translated copy contributed by a given point.
:::
:::solution
For any $p\in A$, dilation includes the whole copy $p+B$. Erosion of the dilated set by $B$ must therefore accept anchor $p$. This holds for each $p\in A$.
:::
:::
