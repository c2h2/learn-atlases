A small spot of paint appears on a wooden model photographed from two positions. We know its column and row in the first picture. Searching every pixel of the second picture would ignore an important clue. As we move an imagined paint spot nearer and farther along the first viewing ray, its second projection traces a line. We can often reject a convincing colour match without knowing how far away the real spot is.

## The plane containing two viewing rays

:::definition Epipolar plane and line
The **baseline** joins the two optical centres. A viewing ray that does not coincide with the baseline and the baseline together determine an **epipolar plane**. Its intersection with the second image plane is an epipolar line when that intersection is finite. Every visible point on the ray has its second projection on this line in an ideal pinhole pair.
:::

:::definition Fundamental matrix
For two ideal perspective images with distinct centres, the **fundamental matrix** $F$ maps a homogeneous first-image point $p$ to the second-image line $\ell'=Fp$ when this line is defined. A correspondence $p'$ satisfies $p'^\mathsf{T}Fp=0$. The matrix has rank two and an arbitrary nonzero overall scale. Exchanging the two views transposes the matrix.
:::

In a simple pair the axes are parallel, focal scales identical and the second centre displaced by $(B,sB,0)$ relative to the first. Use image coordinates with the principal points subtracted and equal scales in both directions. A point at depth $Z$ then shifts by $(-fB/Z,-fsB/Z)$. The uncertain depth enters both components through one common number. Eliminating it gives $v'-v=s(u'-u)$. Many different depths meet this equation.

:::example Tilted baseline
The source pixel is $(0,12)$. With slope 0.2 and a horizontal disparity of 30 pixels, where does the second projection belong?
:::solution
The new horizontal coordinate is −30. Moving left along the line changes the row by $0.2(-30)=-6$. The predicted pixel is $(-30,6)$. These coordinates are offsets from a central image origin.
:::
:::

## Measure disagreement in pixels

:::theorem Distance to an epipolar line
For line $ax+by+c=0$ with nonzero normal, the shortest distance from $(u',v')$ is $\lvert au'+bv'+c\rvert/\sqrt{a^2+b^2}$.
:::

:::proof
Move the candidate by subtracting $t(a,b)$, perpendicular to the line. Substituting into the line equation gives $t=(au'+bv'+c)/(a^2+b^2)$. The move has length $\lvert t\rvert\sqrt{a^2+b^2}$. Every other point on the line adds an orthogonal displacement, so this length is minimal. Scaling the line coefficients changes numerator and denominator equally.
:::

:::widget epipolar
title: An epipolar constraint
row: 12
slope: 0.2
dx: 30
error: 7
caption: The first point stays in the central column. The orange point in the second image includes a controllable vertical error. Its short connecting segment meets the blue line perpendicularly. Set vertical error to seven and compare slopes zero and 0.4. Then set error to zero and sweep the disparity. Count how many positions satisfy the line test.
:::

:::example Vertical versus perpendicular
At the default settings the candidate is $(-30,13)$. Compare its vertical discrepancy with the shortest distance.
:::solution
From the previous example the vertical error is seven. The line has coefficients $(-0.2,1,-12)$. Dividing the absolute residual by $\sqrt{1.04}$ gives approximately 6.864 pixels. Only for a horizontal line would these two distances agree for every candidate.
:::
:::

:::example A misleading raw residual
A program uses $(-2,10,-120)$ for the same line. Could a fixed threshold of ten on the absolute algebraic residual change the decision?
:::solution
Yes. At the candidate the raw residual increases from seven to 70 and crosses the threshold. The normal length also grows tenfold. Using the perpendicular distance keeps the decision independent of an arbitrary matrix scale.
:::
:::

:::example Rectification reduces the search
After rectification the slope is zero and corresponding rows agree. Suppose a 640 by 480 image admits a one-pixel row tolerance. How many candidate pixels remain for an interior row before a depth restriction?
:::solution
Three complete rows contain 1920 pixels, compared with 307200 in the full image. Restricting disparity to a sensible interval can reduce the search further. Rectification resamples the image and can alter the useful common region.
:::
:::

A practical check repeats the calculation in the opposite direction using $F^\mathsf{T}p'$. The two pixel distances need not match, particularly if the image scales differ. Report which distance you thresholded. If accepted pairs have a consistent signed residual across one end of the frame, check calibration and distortion before increasing the tolerance. A larger band could admit systematic mistakes as if they were noisy observations.

:::warning On the line and still wrong
A repeated painted stripe may provide several plausible points along the same line. Parts of the surface may be hidden in the second image. Pure rotation about one centre removes the baseline entirely, and a ray along the baseline fails to select a unique epipolar plane. These cases require separate treatment.
:::

:::history Estimating the geometry from matches
Richard Hartley's [study of the eight-point algorithm](https://users.cecs.anu.edu.au/~hartley/Papers/fundamental/fundamental.pdf) showed the importance of translating and scaling image coordinates before estimating the fundamental matrix from correspondences.
:::

:::quiz
Two distinct candidates have exactly zero line distance. Which is correct?
- [ ] Always the closer column
- [x] The line test alone cannot decide
- [ ] Always the larger disparity
:::solution
The line constrains the direction of search while depth remains free.
:::
:::

## Where this leads

In [[stereo/disparity]] use a calibrated baseline to turn a match into depth.

:::summary
- Two centres and a viewing ray usually determine one plane.
- Normalise the line coefficients to measure distances in pixels.
- Agreement with geometry is only one part of correspondence.
:::

## Exercises

:::exercise {level=1 check="6"}
For source row 10, slope 0.2 and disparity 20, find the predicted row.
:::solution
Compute $10-0.2(20)=6$.
:::
:::

:::exercise {level=1 check="3"}
Find the distance from $(2,8)$ to $y=5$.
:::solution
The vertical difference is three.
:::
:::

:::exercise {level=1 check="2"}
What is the rank of a valid fundamental matrix for distinct centres?
:::solution
It is two. The matrix maps points into a family of lines through an epipole.
:::
:::

:::exercise {level=2}
Find the distance from $(0,0)$ to $3x+4y-10=0$.
:::solution
The normal length is five, so the distance is $10/5=2$.
:::
:::

:::exercise {level=2}
Which candidates survive exact rectification and a zero-width line tolerance for source row 30?
:::solution
Only points in row 30 satisfy the row condition. Other tests can still remove them.
:::
:::

:::exercise {level=2}
Reverse a point-to-line relation using matrix algebra.
:::solution
The scalar $p'^\mathsf{T}Fp$ equals its transpose $p^\mathsf{T}F^\mathsf{T}p'$. The reverse line therefore has coefficients $F^\mathsf{T}p'$.
:::
:::

:::exercise {level=3}
Find the closest line point to the default candidate to two decimals.
:::hint
Use the normal vector and the squared normal length.
:::
:::solution
Subtract $7(-0.2,1)/1.04$ from $(-30,13)$ to get approximately $(-28.65,6.27)$. Its coordinates satisfy $y=12+0.2x$ up to rounding.
:::
:::

:::exercise {level=3}
Construct a fundamental matrix for the parallel-axis tilted pair, up to scale.
:::hint
Read off the coefficients of the second point.
:::
:::solution
Rewrite the line as $-su'+v'+su-v=0$. Rows $(0,0,-s),(0,0,1),(s,-1,0)$ acting on $(u,v,1)$ yield exactly the required coefficients. The first two rows are dependent and the third is independent, giving rank two.
:::
:::
