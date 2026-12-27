A bright seam crosses a sheet of metal. Several short scratches interrupt the seam, and a few specks look like edge points. Starting at one end and walking to the next edge pixel may lead you down a scratch. A voting method takes a different route. Every observed point lists the straight lines that could pass through it. A line receiving support from many points is a candidate for the seam even if parts of it are missing.

## Describing a line without a slope

:::definition Normal coordinates of a line
Choose a unit normal $n=(\cos\theta,\sin\theta)$ and signed offset $\rho$ from the origin. The **normal equation** for points $(x,y)$ on the line is $x\cos\theta+y\sin\theta=\rho$. In an image with the row axis pointing down, positive angles turn clockwise from the rightward axis.
:::

A vertical line has a horizontal normal and a perfectly ordinary angle of zero. The sign of the offset indicates which side of the origin the line occupies relative to the normal. Reversing the normal and the sign of $\rho$ leaves the geometric line unchanged. We can therefore use the half-open angle range from zero to 180 degrees with both positive and negative offsets.

:::example Two axis-aligned seams
Translate the lines $x=7$ and $y=3$ into normal coordinates in this convention.
:::solution
For the first choose $(\theta,\rho)=(0^\circ,7)$. The equation reduces to $x=7$. For the second choose $(90^\circ,3)$, making the $x$ coefficient zero and the $y$ coefficient one. No infinite slope enters either description.
:::
:::

:::definition Hough accumulator
A **Hough accumulator** is an array indexed by discretised line parameters. At each sampled angle an edge point computes its projection onto the unit normal and adds one vote to the corresponding offset bin. The bin count measures how many points agree with that approximate line.
:::

:::theorem A point votes along a sinusoid
A point with polar coordinates $(r,\alpha)$ contributes projections $\rho(\theta)=r\cos(\theta-\alpha)$. Two distinct points agree on the line normal perpendicular to their separation.
:::

:::proof
Insert $x=r\cos\alpha$ and $y=r\sin\alpha$ into the projection. The cosine subtraction formula gives the sinusoid. For two points $p,q$ their projections agree exactly when $(p-q)\cdot n=0$. This is precisely perpendicularity of the normal and their displacement. Every point on the same line shares that projection.
:::

## Reading a parameter image

:::example Predicting the largest vote
Fifteen points have coordinates $(i,14-i)$ for $i=0,\ldots,14$. Predict their shared angle and offset bin with unit-width rounding.
:::solution
The line is $x+y=14$. Dividing by $\sqrt2$ makes the normal unit length. Its angle is 45 degrees and the offset is $14/\sqrt2\approx9.899$, which rounds to 10. With no additional points the bin receives fifteen votes.
:::
:::

:::widget hough
title: A Hough vote map
angle: 45
rho: 10
noise: 12
caption: Set extra points to zero and inspect the predicted peak. The right image runs from 0 to 175 degrees across in five-degree steps, with integer offset bins from −15 to 20 downwards. Move the angle to 50 degrees and look at which points remain orange. Restore 45 degrees and add twelve extra points.
:::

The coloured line is drawn at the centre of the chosen offset bin. Highlighted points may sit slightly to either side. Each can differ from this ideal line by up to half an offset unit under nearest-bin rounding. At the defaults a scattered point also falls within the band, raising the count to sixteen. The image of votes uses a square-root brightness scale to keep weaker curves visible.

:::example Measuring the residual
The selected line has $(\theta,\rho)=(45^\circ,10)$. How far away is the point $(3,11)$?
:::solution
Its projection is $14/\sqrt2$. The signed residual is about −0.101. Because the normal has length one, the absolute residual is the perpendicular distance in the same coordinate units. The point votes for this bin.
:::
:::

:::example A gap in a seam
Remove the central five of the fifteen original points and leave the remainder fixed. What happens to the votes at the predicted bin?
:::solution
Each surviving point still projects to 9.899. The count falls to ten, and the gap has no further effect on that bin. The vote alone cannot distinguish one interrupted line from two separate collinear segments.
:::
:::

:::warning Resolution and endpoints
Finer angle and offset bins increase memory and can split support from a noisy line across neighbouring cells. Coarser bins combine different lines. Use a peak to propose a line, collect nearby image points and check their spread along its tangent. If segment endpoints matter, look for intervals of continuous support and report the allowed gap length.
:::

:::history Voting in normal coordinates (1972)
Duda and Hart described a form of the Hough transform in which a line is parameterised by normal angle and distance. The signed offset makes the same voting rule usable for every line orientation.
:::

:::quiz
A point at the origin contributes which offset for every angle?
- [ ] One
- [x] Zero
- [ ] The angle itself
:::solution
Both coordinates are zero, making every normal projection zero.
:::
:::

## Where this leads

A line narrows location in one direction. Examine a patch that constrains two directions in [[features/corner]].

:::summary
- A line is described by its unit normal and signed offset.
- A point contributes a sinusoidal trace in parameter space.
- A vote peak proposes an infinite line and leaves endpoints to be checked.
:::

## Exercises

:::exercise {level=1 check="36"}
How many sampled angles run from 0 through 175 degrees in five-degree steps?
:::solution
There are $175/5+1=36$ including zero.
:::
:::

:::exercise {level=1 check="7"}
What offset does $(7,2)$ vote for at angle zero?
:::solution
The normal is $(1,0)$, giving seven.
:::
:::

:::exercise {level=1 check="540"}
With fifteen points voting at 36 angles and no discarded bins, how many votes are cast?
:::solution
Each contributes 36, so $15(36)=540$.
:::
:::

:::exercise {level=2}
Find the parameter pair for the horizontal line through $(4,8)$.
:::solution
Its normal points down, so $\theta=90^\circ$ and $\rho=8$.
:::
:::

:::exercise {level=2}
Why can the same geometric line be represented by $(\theta+180^\circ,-\rho)$?
:::solution
Both sine and cosine change sign, so the equation is multiplied throughout by −1.
:::
:::

:::exercise {level=2}
Give a unit tangent for a line with unit normal $(0.6,0.8)$.
:::solution
The vector $(-0.8,0.6)$ has length one and dot product zero with the normal.
:::
:::

:::exercise {level=3}
A line segment is 100 pixels long. Show that a one-degree normal error can spread its endpoint projections by about 1.75 pixels.
:::hint
Project the endpoint displacement onto the perturbed normal.
:::
:::solution
The separation vector is perpendicular to the correct normal. Projecting it onto the rotated normal gives magnitude $100\sin(1^\circ)\approx1.745$. This can exceed one offset bin even without image noise.
:::
:::

:::exercise {level=3}
The origin moves by vector $a$ while the physical line stays fixed. Derive the new signed offset for the same normal.
:::hint
Express the same point relative to the new origin.
:::
:::solution
New coordinates are $p'=p-a$. Therefore $n\cdot p'=n\cdot p-n\cdot a=\rho-n\cdot a$. The angle stays fixed because there is no rotation.
:::
:::
