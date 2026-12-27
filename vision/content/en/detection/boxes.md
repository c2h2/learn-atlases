A detector places an orange rectangle around a blue tile. Its centre is only five pixels from the annotated centre. Is that a good localisation? A five-pixel error barely changes the overlap of two large rectangles, but it can move a prediction completely off a very small tile. A detector can also put the centre in exactly the right place while choosing a rectangle far too wide. These observations motivate a measure sensitive to both location and extent.

## Fix a coordinate convention

:::definition Axis-aligned bounding box
Represent a box by edge coordinates $(x_0,y_0,x_1,y_1)$ with $x_1>x_0$ and $y_1>y_0$. Its width is $x_1-x_0$ and height $y_1-y_0$. For integer cell boundaries, include the left and top edges and exclude the right and bottom edges. The area is the product of width and height. The centre is the componentwise mean of opposite corners.
:::

:::definition Intersection over union
The **IoU** of positive-area boxes $A,B$ is the intersection area $I$ divided by their union area $U$. Compute $U=\operatorname{area}(A)+\operatorname{area}(B)-I$. Scores range from zero for disjoint interiors to one for identical boxes. A common translation or common positive change of spatial units leaves the ratio unchanged.
:::

To find the intersection, start with the later of the two left edges and end with the earlier of the two right edges. Subtract the start from the end and clamp negative widths to zero. Repeat for the vertical dimension before multiplying. Clamping each dimension separately matters. Two boxes separated both horizontally and vertically could otherwise give two negative lengths whose product is a spurious positive area.

:::example An offset in both directions
A target extends from $(-30,-20)$ to $(30,20)$. A prediction of the same size is translated ten pixels right and five down. Compute the overlap.
:::solution
Both boxes have area $60(40)=2400$. Their intersection has width 50 and height 35, giving 1750. The union is $4800-1750=3050$. Thus IoU is $1750/3050\approx0.5738$. The centre distance is $\sqrt{10^2+5^2}\approx11.18$ pixels.
:::
:::

:::widget boxes
title: Box overlap
dx: 10
dy: 5
width: 60
caption: The blue reference is always 60 by 40 pixels. The orange prediction has fixed height 40 and adjustable width. First set both centre errors to zero and vary width from ten to 100. Next restore width 60 and move ten pixels horizontally, then ten vertically. Compare the two IoUs at equal centre distance.
:::

## What an overlap threshold means in pixels

:::theorem Translation tolerance for equal rectangles
For equal width $w$ and equal height, with only horizontal displacement of magnitude $a<w$, the overlap is $(w-a)/(w+a)$. For a required IoU of at least $t$ with $0<t\le1$, the allowed displacement satisfies $a\le w(1-t)/(1+t)$.
:::

:::proof
The overlapping width is $w-a$ and the combined width $w+a$. The common height cancels from their areas. Multiply the threshold inequality by $w+a$, a positive quantity. Rearranging $w-a\ge t(w+a)$ gives $w(1-t)\ge a(1+t)$. Division by the positive $1+t$ yields the claimed bound.
:::

:::example Same distance, different overlap
Compare ten pixels of horizontal displacement with ten pixels of vertical displacement for the reference dimensions.
:::solution
Horizontal movement gives $50/70\approx0.7143$. Vertical movement gives $30/50=0.6$. The same absolute change removes a larger fraction of the shorter side. A circular tolerance on centre position therefore cannot reproduce an IoU threshold for all directions.
:::
:::

:::example Perfect centre, wrong width
Keep the prediction centred and change its width to 30, then 100. Compute both scores without working through the corners.
:::solution
With a common height one box contains the other. The ratio is smaller width divided by larger width. At 30 it is $30/60=0.5$, and at 100 it is $60/100=0.6$. Centre error remains zero and cannot distinguish these outcomes.
:::
:::

:::example A size-dependent pass
At IoU threshold 0.5, compare equal-box horizontal shifts of six pixels for widths twelve and sixty.
:::solution
The threshold allows a shift of at most one third the width. The smaller box allows four pixels, so six fails with IoU $6/18=1/3$. The larger permits twenty and produces $54/66\approx0.8182$. A fixed pixel annotation error affects small objects disproportionately.
:::
:::

A detection pipeline may output centre coordinates and logarithms of width and height, while its evaluation expects edge coordinates. Check the conversion with an odd width such as fifteen. A continuous box centred at column ten has left and right edges 2.5 and 17.5. Rounding both independently can change size or shift the centre. Keep floating-point corners for geometric comparison and round only when a display or a stated raster rule requires it.

:::warning Zero overlap has many causes
Once two boxes are disjoint, an additional translation farther apart often leaves IoU at zero. A localisation loss based solely on that score can then have a flat region. Also check invalid or empty boxes before division. A high overlap with a reference box does not verify the class, the object count or the accuracy of a detailed silhouette.
:::

:::history Objects in context (2014)
The COCO paper described an image collection annotated to study objects in everyday scenes, including their individual outlines. A single bounding box retains less shape information than an annotated outline, which motivates evaluating both representations.
:::

:::quiz
A smaller rectangle lies entirely inside a larger one. What is the union area?
- [x] The larger area
- [ ] The sum of the two areas
- [ ] The smaller area
:::solution
Every point of the smaller rectangle already belongs to the larger one.
:::
:::

## Where this leads

Use pairwise overlaps to remove duplicate predictions in [[detection/suppression]].

:::summary
- Document whether coordinates denote edges or included indices.
- Clamp each intersection length at zero.
- An overlap threshold implies a tolerance relative to object size.
:::

## Exercises

:::exercise {level=1 check="2400"}
Find the reference area in square pixels.
:::solution
Multiply $60(40)=2400$.
:::
:::

:::exercise {level=1 check="1"}
What is IoU for identical nonempty boxes?
:::solution
Intersection and union agree, so the ratio is one.
:::
:::

:::exercise {level=1 check="5"}
Find centre distance for errors three and four.
:::solution
The Euclidean length is five pixels.
:::
:::

:::exercise {level=2}
Two boxes of areas 40 and 50 share area 20. Compute IoU.
:::solution
The union is $40+50-20=70$. The ratio is $20/70=2/7$.
:::
:::

:::exercise {level=2}
A predicted box ends where the target begins. Their vertical intervals agree. Find IoU.
:::solution
The common width is zero. Their shared edge has zero area, giving IoU zero.
:::
:::

:::exercise {level=2}
Find the width of an inclusive integer box from index five through nine.
:::solution
There are five indices. Convert it to the edge interval $[5,10)$ before subtracting.
:::
:::

:::exercise {level=3}
At threshold 0.75, what is the maximum whole horizontal shift for an equal-width 60-pixel box?
:::hint
Apply the tolerance formula and round towards the feasible side.
:::
:::solution
The continuous limit is $60(0.25)/1.75\approx8.571$. The largest allowed integer shift is eight pixels.
:::
:::

:::exercise {level=3}
Two equal-area boxes each have area $A$. Find the intersection needed to reach threshold $t$ in terms of $A$ and $t$.
:::hint
Express the union using $A$ and $I$.
:::
:::solution
Start from $I/(2A-I)\ge t$. Multiplying by the positive union and collecting terms gives $(1+t)I\ge2At$, hence $I\ge2At/(1+t)$.
:::
:::
