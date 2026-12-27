Eight small images each contain one rectangle. Four are taller than they are wide and four are wider than they are tall. A classifier receives two numbers from each image and must predict the group. Before adding any learning algorithm, we can draw every decision it makes, see precisely why a particular mistake occurs and ask whether the chosen measurements even contain enough information to solve the problem.

## From an image to a point

:::definition Feature vector
A **feature vector** $\phi(I)$ collects measurements computed from image $I$ in a fixed order. The lab uses rectangle width $x$ and height $y$ measured in grid units, each divided by ten. The resulting vector is $z=(x/10,y/10)$. Coordinates in the scatter plot represent measurements, independent of the rectangle's location in its thumbnail.
:::

:::definition Affine score and decision rule
A linear classifier with weights $w=(w_1,w_2)$ and bias $b$ produces the score $s=w^\mathsf{T}z+b$. Predict wide when $s\ge0$ and tall otherwise. The bias controls the score at the feature origin. The rule specifies a decision even at an exact tie. The signed score can take any real value and does not directly specify a probability.
:::

:::example Two different outcomes
Use weights $(1,-1)$ and bias 0.25. Score the tall rectangle $(2,4)$ and the wide rectangle $(4,3)$.
:::solution
The tall rectangle scores $0.2-0.4+0.25=0.05$, just on the wide side of the boundary. The wide rectangle scores $0.4-0.3+0.25=0.35$ and is classified correctly. The first mistake occurs because the bias exceeds the normalised difference between height and width.
:::
:::

## The geometry of a score

:::theorem Signed distance to a decision line
For nonzero $w$, the boundary $w^\mathsf{T}z+b=0$ is a line with unit normal $w/\lVert w\rVert$. Signed distance from $z$ to this line is $s/\lVert w\rVert$ in the scaled feature coordinates.
:::

:::proof
Take a step from $z$ in the negative normal direction, writing the new point as $z-tw/\lVert w\rVert$. Its score is $s-t\lVert w\rVert$. Setting that expression to zero gives $t=s/\lVert w\rVert$. A displacement parallel to the boundary has zero dot product with $w$ and cannot remove the score. This perpendicular step therefore has minimal length.
:::

:::widget linear-score
title: A linear decision boundary
w1: 1
w2: -1
bias: 0.25
caption: On the left, width grows rightwards and height upwards. Dot colours encode the known labels and background colours the predictions. The thumbnails on the right acquire outlines when classified incorrectly. Set bias to zero and inspect the separating line. Next reverse the signs of both weights. Finally set both weights to zero and vary only the bias.
:::

:::example Count the mistakes
The first four examples have $(x,y)$ values $(2,4),(3,8),(5,7),(8,9)$. Why does the initial rule make three mistakes across all eight images?
:::solution
Their scores are 0.05, −0.25, 0.05 and 0.15. Only the second is called tall. All four genuinely wide examples have positive width minus height and retain positive scores with this bias. Seven predictions are wide, of which three are wrong.
:::
:::

:::example A changing scale with fixed decisions
Compare weights $(1,-1)$ and bias zero with weights $(3,-3)$ and bias zero. Does the larger score make the decision line farther away?
:::solution
Every score triples and every sign stays unchanged. The norm of the new weight vector is also three times larger. Signed distances are identical. The line is $x=y$ for either choice and separates all eight supplied rectangles.
:::
:::

:::example A feature that throws away the answer
A designer replaces both measurements by area alone. Could any rule using only area distinguish rectangles $(3,8)$ and $(6,4)$ correctly?
:::solution
Both have area 24. One is tall and the other wide. Every deterministic rule using this single feature must give them the same output. Increasing model complexity after the measurement cannot recover which side was longer. Retaining aspect ratio would preserve that information.
:::
:::

A good way to probe a classifier is to vary one property at a time in the image. Moving a rectangle across its canvas should leave the chosen features unchanged as long as it stays fully visible. Scaling both dimensions by a common positive number should preserve the intended label. A nonzero bias can break this second behaviour. For example, under the initial settings doubling $(2,4)$ to $(4,8)$ changes the score from 0.05 to −0.15 and reverses the prediction.

Learning begins once the weights must be chosen from examples whose labels are known. Counting mistakes is a natural evaluation, but changing the weights slightly often leaves that count frozen. A continuous loss can express how a score approaches or retreats from the desired side before a class changes. Hold separate examples aside to check whether selecting the weights improved performance on unseen images.

:::warning An easy separation can hide an easy data set
All rectangles are axis-aligned, unoccluded and already measured without error. A tilted object can swap its bounding-box proportions. A nearly square shape is sensitive to a one-pixel measurement error. Decide how to label exactly square inputs and how to measure rotated objects before treating perfect performance on these eight drawings as a useful result.
:::

:::history A learning model for perception (1958)
Rosenblatt presented the perceptron, a model that adjusts connections as it learns to distinguish input patterns. The lab exposes the decision surface of a single unit while leaving the selection of weights to the reader.
:::

:::quiz
At zero bias and weights $(1,-1)$, how is a square handled by the stated rule?
- [ ] Always tall
- [x] Wide by the tie convention
- [ ] The score is undefined
:::solution
A square scores zero and the rule includes equality in the wide class.
:::
:::

## Where this leads

Compare class scores on a common probability scale in [[learning/softmax]].

:::summary
- Specify feature order and units.
- Weights set the direction of a linear boundary's normal.
- A classifier can only use information retained by its inputs.
:::

## Exercises

:::exercise {level=1 check="0.35"}
Score $(4,3)$ under the initial rule.
:::solution
The score is $0.4-0.3+0.25=0.35$.
:::
:::

:::exercise {level=1 check="3"}
How many tall examples are wrongly called wide initially?
:::solution
Three of the four tall examples have positive scores.
:::
:::

:::exercise {level=1 check="4"}
Set both weights and the bias to zero. How many errors occur?
:::solution
Every input scores zero and is called wide, so all four tall examples are wrong.
:::
:::

:::exercise {level=2}
With weights $(2,-1)$ and bias zero, write the separating line using the original grid units.
:::solution
Set $2x/10-y/10=0$. Multiplying by ten gives $y=2x$.
:::
:::

:::exercise {level=2}
Does adding a constant to both width and height affect a zero-bias difference classifier?
:::solution
No. The common addition cancels in $x-y$, so the score remains unchanged.
:::
:::

:::exercise {level=2}
How should the first weight change if the width feature alone is doubled by a unit conversion?
:::solution
Halve the first weight so that its product with the feature remains unchanged.
:::
:::

:::exercise {level=3}
For weights $(1,-1)$ find the complete bias interval giving no errors on the eight lab examples.
:::hint
Find the examples nearest the line in each class.
:::
:::solution
The smallest wide difference is 0.1, requiring $b\ge-0.1$. The least negative tall difference is −0.1, requiring $b<0.1$. Combining gives $[-0.1,0.1)$.
:::
:::

:::exercise {level=3}
A rule labels $(0,0)$ and $(1,1)$ positive and $(1,0),(0,1)$ negative. Prove an affine score with the same tie rule cannot realise it.
:::hint
Add the scores across opposite corners.
:::
:::solution
The sums of the two positive scores and the two negative scores both equal $w_1+w_2+2b$. One sum would need to be nonnegative and the other strictly negative. They cannot be equal under those conditions.
:::
:::
