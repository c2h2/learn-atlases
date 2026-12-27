A tray of small potato cubes has more browned edges than a tray of large chunks. The cook credits the smaller cut. Then someone notices that half the small cubes touched their neighbours while the large ones stood well apart. The knife changed two things at once.

## Keep the amount of potato fixed {#section-1}

Start with one ideal cube 6 cm along each edge. Divide every edge into $n$ equal intervals. Make the same division in all three directions. Ignore material lost to the cuts. The picture looks down on one layer, so another step is needed to count the full batch.

::: definition Piece count {#roast-1}
There are $n$ rows of $n$ cubes in a layer and $n$ layers. The batch therefore contains $n^3$ cubes, each with edge length $6/n$ cm. Three intervals along an edge require only two interior cuts in that direction.
:::

::: example A check on the knife {#ex-roast-1}
Divide each edge into three. Verify that the new pieces contain the original volume.
::: solution
There are 27 pieces, each 2 cm along an edge. One occupies $2^3=8$ cubic centimetres. Multiplying $27\times8=216$ gives the original $6^3$ cubic centimetres.
:::
:::

::: theorem Total geometric area {#roast-2}
Count all six faces of every small cube, even those that later touch a tray or another cube. The result is $216n$ square centimetres. Doubling the number of intervals doubles the total area.
:::

::: proof
A single face has area $(6/n)^2$. Multiply by six faces per cube and by $n^3$ cubes. Two powers of $n$ cancel and one remains. The total volume calculation cancels all three powers instead.
:::

::: example More places to form a crust {#ex-roast-2}
Compare the intact potato with the batch of 27 cubes.
::: solution
The original area is 216 square centimetres. At three intervals it rises to 648 square centimetres. Each of the 27 pieces supplies 24 square centimetres. The area per unit volume has tripled.
:::
:::

::: widget roast
cuts: 3
gap: 0.5
caption: Save the three-interval grid with 0.5 cm gaps. Change only the gap. The overall area of all six faces stays fixed, while the right-hand grid grows. Compare the number of cubes you can see with the reported total.
:::

## Budget space on the tray {#section-2}

::: definition Grid footprint {#roast-3}
In one layer there are $n-1$ gaps of width $g$ along each row. Its span is $6+(n-1)g$ cm. Squaring gives the area of the bounding square, including internal gaps and excluding any margin outside it.
:::

::: example Three separate grids {#ex-roast-3}
How much area do the three original layers require when laid out as three grids with 0.5 cm gaps?
::: solution
Each spans $6+2\times0.5=7$ cm, so each occupies 49 square centimetres. Three such squares take 147 square centimetres before extra margins between them. Their shapes must also fit the tray.
:::
:::

::: quiz
At zero gap and three intervals, how many square centimetres does the drawing assign to one layer?

- [ ] 12
- [x] 36
- [ ] 108
::: solution
The small squares fill the original 6 cm by 6 cm footprint. All three layers laid flat would occupy 108 square centimetres.
:::
:::

## Make the comparison testable {#section-3}

::: example Design two trials {#ex-roast-4}
How could the cook distinguish a cut-size effect from a spacing effect?
::: solution
Use two sizes and two gap settings. Make all four combinations with equal starting masses. Give each grid enough room, rotate the assigned tray positions across repeats and compare the same outcome, such as mass lost per 100 g of starting potato.
:::
:::

::: warning
Faces resting on a tray receive heat differently from faces exposed to moving air. Touching surfaces can stay moist. Side length also changes the distance to the centre. Surface area alone cannot predict colour, crispness or cooking time.
:::

::: history A handbook for researchers (1925)
Ronald Fisher published Statistical Methods for Research Workers, giving experimenters practical ways to reason about variation.
:::

::: summary
- Count intervals rather than knife strokes.
- Check that total volume is conserved.
- Count all faces for geometric area.
- Include gaps and layers in tray planning.
- Vary cut size and spacing independently.
:::

## Exercises {#exercises}

::: exercise {#try-roast-1 level=1 check="8"}
Divide every edge in two. How many cubes result?
::: solution
Two rows of two in two layers give $2^3=8$.
:::
:::

::: exercise {#try-roast-2 level=1 check="1.5"}
Divide each edge into four. Find a small cube's side in cm.
::: solution
Divide $6/4=1.5$ cm.
:::
:::

::: exercise {#try-roast-3 level=1 check="432"}
Find the total area in square centimetres for two intervals.
::: solution
Use $216\times2=432$.
:::
:::

::: exercise {#try-roast-4 level=2 check="64"}
With four intervals and gaps of two thirds of a centimetre, find one grid's area in square centimetres.
::: solution
Three gaps add 2 cm. The grid spans 8 cm and covers 64 square centimetres.
:::
:::

::: exercise {#try-roast-5 level=2 check="25"}
A layer has five intervals in each direction. How many cubes are visible from above?
::: solution
The top view shows $5^2=25$ pieces.
:::
:::

::: exercise {#try-roast-6 level=2 check="108"}
Find the combined footprint in square centimetres of three layers at zero gap, laid flat separately.
::: solution
Each fills 36 square centimetres and three together occupy 108.
:::
:::

::: exercise {#try-roast-7 level=3}
Twenty-seven 2 cm cubes are all separated on one tray. Each rests on one face. Find the geometric area above the tray, excluding those bottom faces.
::: hint
Count the uncovered faces of each cube.
:::
::: solution
Each has five faces of 4 square centimetres, giving $27\times5\times4=540$ square centimetres. The contact faces still participate in heat transfer.
:::
:::

::: exercise {#try-roast-8 level=3}
An 8 cm square region must hold a single grid with six intervals. Find the largest uniform gap without an outside margin.
::: hint
Count the spaces between adjacent pieces.
:::
::: solution
Five gaps share the remaining $8-6=2$ cm. Each can be at most 0.4 cm. Five further grids are needed for the other layers.
:::
:::
