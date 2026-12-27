Hold two identical cameras side by side in front of a model railway. The closest post shifts noticeably between views. The distant backboard barely moves. Suppose we know the spacing of the camera centres and can measure those shifts in pixels. To turn them into metres, we need a consistent sign for the shift, one focal scale for the rectified pair and a clear distinction between forward depth and range along the viewing ray.

## Identical axes and a known baseline

:::definition Rectified stereo pair
In this model the left camera is at the origin, the right camera at $(B,0,0)$ with $B>0$. The cameras face the same direction and have identical intrinsics. Corresponding rows agree because the vertical coordinates and depths of a scene point are the same in both camera frames. The length $B$ is the **baseline**.
:::

:::definition Horizontal disparity
Define **disparity** as $d=u_L-u_R$ in pixels for corresponding columns. If the two rectified principal columns differ, use $(u_L-c_L)-(u_R-c_R)$ with a common focal scale. Reversing the reference view while keeping an unchanged subtraction order can reverse the sign. State the convention with each disparity map.
:::

:::theorem Triangulation by subtraction
For a visible finite scene point and common principal column, the depth is $Z=fB/d$ with $f$ and $d$ expressed in pixels. The result has the same physical unit as the baseline.
:::

:::proof
The left and right columns are $u_L=c+fX/Z$ and $u_R=c+f(X-B)/Z$. Their difference cancels the principal column and the unknown lateral position $X$. Thus $d=fB/Z$. Since $Z$ and $B$ are positive, $d$ is positive and division recovers $Z$. Multiplying both physical distances by a common positive factor would leave disparity unchanged.
:::

:::example The central point
The baseline is 12 centimetres and the focal scale 600 pixels. The projections lie at columns 332 and 308. Recover depth and lateral position relative to the left camera for principal column 320.
:::solution
The disparity is $332-308=24$ pixels. Convert 12 centimetres to 0.12 metre. Then $Z=600(0.12)/24=3$ m and $X=(332-320)3/600=0.06$ m. The point lies halfway across the baseline in plan view.
:::
:::

:::widget disparity
title: A rectified stereo pair
baseline: 12
focal: 600
depth: 3
caption: Start at three metres and increase depth to six. Record both columns as they approach the principal column. Increase baseline from 12 to 24 centimetres. Which readouts return to their original values? The plan drawing exaggerates the spacing of the cameras, while the two centre crops show a point halfway between their horizontal positions.
:::

:::example Similar triangles at two scales
At six metres, which camera settings recover 24 pixels of disparity without moving the point closer?
:::solution
Keep $f=600$ and use $B=0.24$ m. The ratio $B/Z$ is again 0.04, so disparity and both symmetric columns return to their earlier values. The reconstructed depth remains six metres because the measured baseline also changed. Without the baseline we would only know a depth in baseline units.
:::
:::

## Recover a point in the common frame

:::example Same depth, different range
Take a point at left column 620, right column 596 and row 240 with principal point $(320,240)$, $B=0.12$ m and $f=600$. Compare its depth with its distance to the left optical centre.
:::solution
Its disparity is again 24, so depth is three metres. Back-projecting gives $X=300(3)/600=1.5$ m and $Y=0$. The distance is $\sqrt{1.5^2+3^2}\approx3.354$ m. A constant-depth plane contains points of different ranges.
:::
:::

:::example A cropped right view
Remove ten columns at the left of the right image only. The first point's right coordinate becomes 298. What happens if we keep using the raw difference?
:::solution
The apparent disparity becomes 34, giving the incorrect $72/34\approx2.118$ m. The right principal column also moved to 310. Subtracting each image's own principal column restores the corrected disparity $12-(-12)=24$.
:::
:::

A useful way to design a disparity search is to start from the permitted depth range. Suppose the railway occupies depths from two to nine metres. With the initial calibration, valid disparities run from eight to 36 pixels. The nearer endpoint produces the larger shift. Include a small margin for calibration and matching error, then intersect this interval with the image support for each left column. Near the left border a positive shift can move the proposed match outside the right image.

As an independent check, reproject the recovered point into the right view. Subtract the baseline from the recovered lateral coordinate before dividing by depth. A mismatch here often reveals a sign error or a centimetre-to-metre conversion applied only once.

:::warning A baseline is a design trade-off
Widening the baseline increases disparity at a fixed depth, helping distinguish nearby depths. It can also reduce the common field of view and expose different sides of objects in each camera. The lab supplies an exact correspondence for a static point. It cannot represent motion between exposures, mismatches, occlusion or a change in calibration during capture.
:::

:::history Two views and a sense of depth (1838)
Wheatstone described his stereoscope and demonstrated depth perception from two different drawings presented separately to the eyes. The camera calculation adds a measured baseline to recover metric depth from a pair of projections.
:::

:::quiz
A second point has twice the disparity with unchanged cameras. How does depth compare?
- [ ] Twice as large
- [ ] Unchanged
- [x] Half as large
:::solution
Depth is inversely proportional to positive disparity.
:::
:::

## Where this leads

The difficult part is often selecting the right correspondence. Try [[stereo/costs]].

:::summary
- Use a common rectified coordinate system.
- The focal scale and disparity must share pixel units.
- Recover horizontal and vertical location by back-projecting at the measured depth.
:::

## Exercises

:::exercise {level=1 check="18"}
Find disparity in pixels for $f=600,B=0.12$ m and $Z=4$ m.
:::solution
Evaluate $72/4=18$.
:::
:::

:::exercise {level=1 check="5"}
Find depth in metres at $f=500,B=0.1$ m and $d=10$.
:::solution
Compute $500(0.1)/10=5$.
:::
:::

:::exercise {level=1 check="0.2"}
Find the baseline in metres if $d=30,Z=4$ m and $f=600$.
:::solution
Solve $B=dZ/f=120/600=0.2$.
:::
:::

:::exercise {level=2}
Halve both image dimensions with matching calibration changes. How does depth change?
:::solution
Both focal scale and disparity halve. Their ratio and the recovered depth are unchanged in exact arithmetic.
:::
:::

:::exercise {level=2}
What does zero disparity imply in the ideal positive-baseline model?
:::solution
No finite positive depth satisfies the formula. Disparity approaches zero as depth tends to infinity.
:::
:::

:::exercise {level=2}
A left column of 15 and a disparity of 20 predict which right column? Is it available on a zero-based grid?
:::solution
The prediction is $15-20=-5$, outside the image. Mark the measurement unsupported.
:::
:::

:::exercise {level=3}
Derive lateral position directly from both centred columns and a known baseline.
:::hint
Substitute the depth formula into the left projection.
:::
:::solution
Let $a=u_L-c_L$ and $b=u_R-c_R$. Then $Z=fB/(a-b)$ and $X=aZ/f=aB/(a-b)$. The common focal scale cancels from this particular coordinate.
:::
:::

:::exercise {level=3}
A matcher can reliably measure disparities from four to 48 pixels. With $f=600$ and $B=0.16$ m, which depths fit? Could a one-metre point be measured?
:::hint
Invert the two limits in opposite order.
:::
:::solution
The product is 96 pixel metres. Depths run from $96/48=2$ m to $96/4=24$ m. At one metre disparity would be 96 pixels, exceeding the search range.
:::
:::
