Look at a blue wall behind the edge of an orange box with two cameras. A narrow strip of wall can appear in only one picture. If a program insists on giving every pixel a partner, it must fabricate some correspondences in that strip. We can expose many of these failures by sending a proposed match back to its starting image and measuring where it lands. We also need to know when this test can be fooled.

## Two maps, one sign convention

:::definition Occlusion and disocclusion
A point is **occluded** in a view if a nearer surface lies along that camera's ray to the point. A region newly revealed when moving between views is a disocclusion. The scene point still has a geometric projection onto the image plane, but the observed intensity there comes from another surface. Near a depth boundary the distinction matters.
:::

:::definition Left–right consistency
Store both disparity maps as positive magnitudes measured in the direction $u_L-u_R$. For a reference column $x$, predict the right position $j=x-d_L(x)$. From there predict the left return $x'=j+d_R(j)$. The **consistency error** is $\lvert x'-x\rvert$ pixels. A trial passes when the error is at most a selected tolerance and both lookups are valid.
:::

:::theorem The error equals a disparity disagreement
Under this convention, the round-trip error equals $\lvert d_R(x-d_L(x))-d_L(x)\rvert$. The two values must be sampled at corresponding coordinates.
:::

:::proof
Insert $j=x-d_L(x)$ into the return equation and subtract $x$. The original position cancels, leaving $d_R(j)-d_L(x)$. Taking absolute values produces the error. Subtracting the two disparity maps at the same column would omit the displacement between the cameras and could compare different surfaces even for an exact reconstruction.
:::

## A strip with two depth layers

In the lab the orange foreground occupies left columns 20 through 33. Its disparity $D$ is larger than the background disparity of two pixels. In the right view the same foreground occupies columns $20-D$ through $33-D$. The foreground wins wherever both surfaces would project to one pixel. The two rows use the same physical colours, with a gradual blue change marking position on the wall.

:::example A background point lost in the other view
Choose $D=8$ and start at column 16 in the left view. Trace both arrows and test a tolerance of one pixel.
:::solution
The starting pixel lies on the wall and moves to $16-2=14$. The right foreground spans 12 through 25 and covers column 14. Its disparity sends us back to $14+8=22$, six pixels away from the start. The check fails.
:::
:::

:::widget occlusion
title: Left–right consistency
x: 16
front: 8
threshold: 1
caption: Keep the near disparity at eight and slide the left column slowly from 12 to 24. The small marks above the first strip indicate nonzero round-trip errors. Find the first and last marked columns. At column 16 increase tolerance to six, then lower it again. Which quantity changes, and which geometric fact stays the same?
:::

:::example Two left points compete
At column 22 with the same settings, repeat the trip. Compare the right coordinate with the previous example.
:::solution
The foreground disparity is eight, so the right column is again 14. This time the return to 22 is correct and the error is zero. Both left points project onto the same right column. Only the nearer one contributes its colour there.
:::
:::

:::example Counting hidden columns
Which left wall pixels immediately before the foreground are covered on the right for a general near disparity $D$ in the lab range?
:::solution
A wall point before column 20 projects to $x-2$. It reaches the right foreground when $x-2\ge20-D$. The far edge of the foreground is beyond all these projected positions for the allowed values of $D$. The hidden interval is $22-D$ through 19 inclusive, containing $D-2$ columns. For eight it is 14 through 19.
:::
:::

:::example A false pass
Suppose a repeated texture leads both matchers to return an incorrect constant disparity of five on a region with true disparity nine. What does the return test report away from boundaries?
:::solution
The right projection is $x-5$ and the reverse returns $x-5+5=x$. Error is zero everywhere both lookups exist. The maps agree with each other while sharing a four-pixel error relative to the true geometry.
:::
:::

With subpixel disparity the predicted column may lie between samples. Interpolating the reverse map across the foreground edge can blend a near and a far disparity into a depth that belongs to neither. Track invalid entries explicitly, and decide how to handle boundary samples separately from smooth regions. Keep the validity mask even if a display routine fills missing pixels with nearby values. Downstream measurements can then exclude filled values or report them separately.

:::warning Thresholding cannot uncover a surface
A tolerance of six accepts the initial point even though the wall remains hidden. A very strict rule can also reject noisy but visible pairs. A failed test may indicate occlusion, a wrong match or a calibration problem. Benchmark errors separately on visible regions and on the full evaluation region, and report how many estimates were withheld.
:::

:::history A common stereo evaluation (2002)
Scharstein and Szeliski organised dense two-frame stereo methods into stages and compared results against reference disparities. The choice of evaluation mask can change what an average disparity error tells us about a method.
:::

:::quiz
Which statement follows from perfect left–right consistency?
- [ ] The true surface is visible
- [ ] The depth is exact
- [x] The two selected maps return to the starting point
:::solution
Two maps can share a systematic mistake.
:::
:::

## Where this leads

For surviving estimates, quantify the effect of finite precision in [[stereo/uncertainty]].

:::summary
- A projected point can be hidden by a nearer surface.
- Compare disparities at corresponding locations.
- Report coverage as well as error after rejecting estimates.
:::

## Exercises

:::exercise {level=1 check="14"}
Find the right column from left 16 with disparity two.
:::solution
Subtract two to obtain 14.
:::
:::

:::exercise {level=1 check="6"}
If the return is 22 from a start of 16, find the error.
:::solution
The absolute difference is six.
:::
:::

:::exercise {level=1 check="10"}
For $D=12$, how many preceding wall columns are hidden?
:::solution
The count is $12-2=10$.
:::
:::

:::exercise {level=2}
At $D=6$, list the hidden left wall columns.
:::solution
Start at $22-6=16$ and end at 19. Columns 16, 17, 18 and 19 are hidden.
:::
:::

:::exercise {level=2}
A measured error equals the tolerance. Does the lab accept it?
:::solution
Yes. The comparison includes equality. Increasing tolerance changes decisions without changing the measured return.
:::
:::

:::exercise {level=2}
At $D=8$, trace column 36 through both views.
:::solution
The wall projects to 34 beyond the right foreground. Its reverse disparity is two, so the return is 36 and the error zero.
:::
:::

:::exercise {level=3}
Change the reverse sign convention to store $d'_R=u_R-u_L$. Rewrite the test.
:::hint
Solve the new disparity definition for $u_L$.
:::
:::solution
The right coordinate remains $j=x-d_L(x)$. The return becomes $j-d'_R(j)$, giving error $\lvert d_L(x)+d'_R(j)\rvert$. Consistent values now have opposite signs.
:::
:::

:::exercise {level=3}
A filter keeps 80 of 100 estimates. Retained errors total 40 pixels and discarded errors total 60 against an independent reference. Report both averages and coverage.
:::hint
Keep the denominators separate.
:::
:::solution
Retained mean is $40/80=0.5$ pixel at 80 percent coverage. The original mean is $100/100=1$ pixel. The lower conditional mean covers fewer locations and cannot describe performance everywhere.
:::
:::
