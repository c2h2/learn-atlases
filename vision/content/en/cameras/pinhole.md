Two painted cubes occupy the same number of columns in a photograph. Does that tell us they are the same size? Put a small cube close to the camera and a larger one farther away. Looking through a single opening, align their front edges. Each visible corner records a direction. Until we supply information about the length of a ray, many different arrangements can explain a single photograph.

## A virtual plane in front of the opening

:::definition Camera coordinates
Take the **optical centre** as the origin. Use $X$ to the right, $Y$ downwards and $Z$ forwards along the optical axis. A point in front has positive **depth** $Z$. Except on the axis its straight-line distance from the centre exceeds its depth. Coordinates must use the same length unit before taking ratios.
:::

:::definition Intrinsic parameters
Let $(c_x,c_y)$ be the **principal point**, where the optical axis meets the image plane in pixel coordinates. With rectangular pixels and perpendicular axes, $f_x,f_y$ convert a unit change of normalised coordinate to pixels along each axis. Their numerical values depend on pixel pitch and image resolution.
:::

:::theorem Perspective division
For a pinhole camera without lens distortion, a visible point projects to $u=c_x+f_x X/Z$ and $v=c_y+f_y Y/Z$.
:::

:::proof
The ray through the point consists of positive multiples $t(X,Y,Z)$. Intersect it with the virtual plane at unit depth by setting $tZ=1$. The two remaining coordinates are $X/Z$ and $Y/Z$. Multiply by the corresponding scale and shift the origin to the principal point. A real screen behind a pinhole would carry an inverted image. The virtual plane keeps the displayed image upright.
:::

:::example Project a peg
A peg has camera coordinates $(0.6,-0.3,3)$ metres. Both focal scales are 500 pixels and the principal point is $(320,240)$. Locate the peg.
:::solution
The normalised position is $(0.2,-0.1)$. The offsets are $(100,-50)$ pixels, so the image location is $(420,190)$. The negative vertical offset places the peg above the principal point.
:::
:::

:::widget pinhole
title: Pinhole projection
x: 0.6
z: 3
focal: 500
caption: The left diagram uses the upward direction for positive horizontal position in a plan view. Read the orange point against the vertical ruler on the right. Double the depth from three to six metres, then double the horizontal position. Compare both the column and the scale in pixels per metre.
:::

:::example Walk along a ray
How can the column remain 420 after the position changes from $(0.6,3)$ to $(1.2,6)$ in the plan view?
:::solution
Both ratios equal 0.2. A separate one-metre horizontal segment at constant depth projects to 166.67 pixels in the first arrangement and 83.33 in the second. Local scale changes even when the projected centre does not move.
:::
:::

## Recover only what the image determines

:::example Millimetres and pixels
A lens is modelled by a 6 mm focal length. Horizontal pixel pitch is 0.004 mm. What focal scale belongs in an equation for pixel columns? How does it change if every two columns are combined?
:::solution
Divide 6 by 0.004 to obtain 1500 pixels. The new pitch is 0.008 mm, giving 750 output pixels. A consistent image resize also transforms the principal point according to the convention for pixel centres.
:::
:::

:::example A known width
A flat label faces the camera with its horizontal edges parallel to the image rows. Its true width is 0.18 m and its image spans 45 pixels. Use a focal scale of 500 pixels to estimate depth.
:::solution
Subtract the projected left column from the right. Both ends have the same depth, so $45=500(0.18)/Z$ and $Z=2$ m. Tilt the label and the two denominators differ. The same shortcut then introduces a geometric error.
:::
:::

In matrix form, multiply $(X,Y,Z)$ by a matrix whose rows are $(f_x,0,c_x)$, $(0,f_y,c_y)$ and $(0,0,1)$. Its output is $(Zu,Zv,Z)$. Keep all three entries while combining transformations. Dividing too soon can silently replace a point at a particular depth with one on a unit plane. Record which coordinates are measured, which are normalised and which are still homogeneous.

A useful thought experiment places a tiny arrow at several positions on the same viewing ray. Its centre always projects to the same column, but its apparent horizontal width shrinks with distance. A photograph resolving the arrow's outline carries additional evidence only if we know something about its true dimensions or can compare it with an object of known size nearby.

:::warning A finite column can still be invisible
Reject points at or behind the camera before division. Check both image coordinates against the chosen bounds and consider occlusion by other surfaces. The lab checks only the horizontal interval from zero inclusive to 640 exclusive. Its drawing scales the axes independently and cannot be used as an angle gauge.
:::

:::history A direct transformation (1971)
Abdel-Aziz and Karara presented a direct linear transformation for connecting photographic measurements with object coordinates in close-range photogrammetry. Writing the projection with three homogeneous entries makes such linear equations easier to set up.
:::

:::quiz
Which change doubles the displacement from the principal point for a fixed scene point?
- [ ] Double all scene coordinates
- [x] Double both focal scales
- [ ] Double depth alone
:::solution
Scaling both focal parameters multiplies both offsets by two.
:::
:::

## Where this leads

Place the camera in an external coordinate system in [[cameras/extrinsics]].

:::summary
- Depth measures forward displacement.
- Perspective division turns a ray into normalised coordinates.
- A known size or second view can add missing scale information.
:::

## Exercises

:::exercise {level=1 check="300"}
Find $u$ for $c_x=200,f_x=400,X=1,Z=4$.
:::solution
The offset is 100, giving 300.
:::
:::

:::exercise {level=1 check="0.5"}
Find $X/Z$ when $u=600,c_x=300,f_x=600$.
:::solution
Subtract 300 and divide by 600 to get 0.5.
:::
:::

:::exercise {level=1 check="4"}
A 0.1 m segment spans 20 pixels at a focal scale of 800. Find depth in metres for a front-facing segment.
:::solution
Compute $800(0.1)/20=4$.
:::
:::

:::exercise {level=2}
Can a point with positive depth lie outside the lab image? Give numbers.
:::solution
Set $X=1,Z=1,f_x=500$. Then $u=820$, beyond the right edge.
:::
:::

:::exercise {level=2}
Give a direction for pixel $(320,140)$ at the first example's intrinsics.
:::solution
Subtract the principal point and divide by 500. A direction vector is $(0,-0.2,1)$.
:::
:::

:::exercise {level=2}
An image is cropped by removing 60 columns at the left. Which intrinsic changes?
:::solution
With no resize, subtract 60 from $c_x$. Pixel pitch and focal scales stay fixed.
:::
:::

:::exercise {level=3}
Derive the horizontal field of view for continuous width $W$ with principal point at its centre.
:::hint
Draw a right triangle to the right edge.
:::
:::solution
The angle from the axis to either edge has tangent $(W/2)/f_x$. Adding the two equal angles gives $2\arctan(W/(2f_x))$.
:::
:::

:::exercise {level=3}
Bound the depth error of the 45-pixel label if its measured span could be 44 to 46 pixels.
:::hint
Apply the inverse formula at both endpoints.
:::
:::solution
Depth is $90/w$ metres, decreasing with span. The interval is $[90/46,90/44]$, approximately $[1.957,2.045]$ m. Its endpoints differ unequally from two.
:::
:::
