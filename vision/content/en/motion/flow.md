Watch a long diagonal stripe through a small circular opening in a sheet of card. Slide the striped paper sideways and the visible edge appears to travel across its own normal direction. You can add a second motion along the stripe without changing what the opening reveals. A camera looking at a tiny edge patch faces the same ambiguity. This chapter turns that observation into one equation and a family of possible velocity vectors.

## Follow a moving image value

:::definition Optical flow
The **optical flow** at an image position describes the apparent velocity $(u,v)$ of an image pattern, measured here in pixels per frame. We take horizontal coordinates positive rightwards and vertical image coordinates positive downwards. An apparent flow can result from object motion, camera motion or moving illumination. Only under further assumptions does it identify the projection of a moving surface point.
:::

:::definition Brightness constancy
Along a visible trajectory $(x(t),y(t))$, assume the image brightness $I(x(t),y(t),t)$ stays constant for a short interval. This **brightness constancy** model compares corresponding positions as they move. At a fixed pixel a passing edge can still produce a large temporal change.
:::

:::theorem Differential flow constraint
With differentiable brightness and velocity $(u,v)=(\dot x,\dot y)$, brightness constancy implies $I_xu+I_yv+I_t=0$. At a nonzero spatial gradient the normal component is $-I_t/\lVert\nabla I\rVert$.
:::

:::proof
Differentiate the constant brightness along the trajectory using the chain rule. Horizontal motion contributes $I_x\dot x$, vertical motion $I_y\dot y$, and time variation at a fixed location $I_t$. Their sum vanishes. Divide the spatial gradient by its length to obtain a unit normal $n$. The scalar product of velocity with $n$ is then the stated component.
:::

:::example A vertical edge moving right
A local image ramp has $I_x=20$ intensity units per pixel and $I_y=0$. A fixed pixel darkens at 40 units per frame. Which velocities satisfy the constraint?
:::solution
Insert $I_t=-40$ to get $20u-40=0$, so $u=2$. Every $v$ is allowed. Motion to the right carries lower intensities into the fixed location, explaining the negative temporal derivative.
:::
:::

## The line of allowed velocities

Write the unit normal as $n=(\cos\theta,\sin\theta)$ and a unit tangent as $t=(-\sin\theta,\cos\theta)$. If the measured normal speed is $a$, every vector $an+bt$ for a real number $b$ satisfies the same constraint, because $n^\mathsf{T}t=0$. This is the **aperture problem**. In the velocity plane the solutions lie on a line parallel to the tangent. The point on this line closest to the origin is $an$.

:::widget flow
title: A local flow constraint
angle: 30
speed: 1
tangent: 2
caption: The left image shows a soft edge and its gradient direction. The right plot shows velocity space in the same image-axis convention. Keep normal flow fixed and sweep tangential flow from −3 to three. Watch the blue point slide along the dashed line while the orange normal arrow stays fixed. Set the normal speed to zero and repeat.
:::

:::example Resolve the displayed vector
At angle 30 degrees, normal speed one and tangential speed two, find the two image velocity components.
:::solution
The normal is approximately $(0.866,0.5)$ and the tangent $(-0.5,0.866)$. Adding one normal and two tangents gives $(-0.134,2.232)$ pixels per frame. Its length is $\sqrt{1^2+2^2}\approx2.236$, while its projection onto the normal is still one.
:::
:::

:::example The shortest candidate
A measured gradient is $(3,4)$ and $I_t=-10$. Find the minimum-length velocity that explains it.
:::solution
The gradient length is five and normal speed two. Multiply the unit normal $(0.6,0.8)$ by two to get $(1.2,1.6)$. Every nonzero tangential component adds its square to the squared length. Choosing this shortest vector is an extra assumption about motion.
:::
:::

:::example A lamp changes intensity
The scene is stationary. A lamp increases brightness by six units per frame near a gradient $(2,0)$. What motion would the brightness equation infer?
:::solution
The equation gives $2u+6=0$, implying $u=-3$ pixels per frame. Actual motion is zero. Temporal brightness change has entered a model that attributes all such change to transport across a spatial gradient.
:::
:::

In sampled video we approximate the derivatives with differences between nearby spatial and temporal samples. A small denominator makes the normal estimate highly sensitive to noise. For example, a temporal derivative error of one intensity unit changes normal flow by only 0.05 pixel per frame at gradient magnitude 20, but by five pixels per frame at gradient magnitude 0.2. Mark low-gradient locations as weak evidence before trying to fill a dense flow field.

For a simple laboratory test, slide a straight-edged card behind the aperture, then reveal a corner without changing its velocity. The corner introduces a second gradient direction. Comparing the two observations separates the information provided by the image from any rule used to choose among possible motions.

:::warning Local linearisation has limits
A long jump can cross several unrelated edges between frames, invalidating a first-order approximation at a fixed pixel. At an occlusion a visible trajectory can end. At a constant patch with zero temporal derivative the equation is satisfied by every velocity. Combining independent gradient directions within a coherently moving neighbourhood offers one way forward.
:::

:::history Estimating a flow field (1981)
Horn and Schunck combined brightness constancy with a smoothness constraint on the motion field. Smoothness supplies additional information where an individual image point leaves one or both velocity components unknown.
:::

:::quiz
A long straight edge slides exactly along itself with constant lighting. What normal flow is measured?
- [x] Zero
- [ ] The full tangential speed
- [ ] Always one pixel per frame
:::solution
Tangential velocity has zero dot product with the gradient.
:::
:::

## Where this leads

Use several local equations together in [[motion/lucas-kanade]].

:::summary
- Differentiate brightness along a moving trajectory.
- One gradient constrains one component of velocity.
- Low texture and moving illumination can undermine a local estimate.
:::

## Exercises

:::exercise {level=1 check="2"}
For $I_x=5,I_y=0,I_t=-10$, find $u$.
:::solution
Solve $5u=10$ to obtain two.
:::
:::

:::exercise {level=1 check="-3"}
For gradient magnitude four and $I_t=12$, find normal speed.
:::solution
The signed speed is $-12/4=-3$.
:::
:::

:::exercise {level=1 check="5"}
Normal and tangent components are three and four. Find speed.
:::solution
Their orthogonality gives $\sqrt{9+16}=5$.
:::
:::

:::exercise {level=2}
Give two distinct velocities satisfying $u+v=4$.
:::solution
Both $(4,0)$ and $(2,2)$ have component sum four.
:::
:::

:::exercise {level=2}
With $I_x=I_y=0$ and $I_t=2$, can any velocity explain the observation?
:::solution
No. The equation reduces to $2=0$, signalling a failed model or noisy derivatives.
:::
:::

:::exercise {level=2}
Convert 0.75 pixel per frame at 24 frames per second to pixels per second.
:::solution
Multiply by 24 to obtain 18 pixels per second.
:::
:::

:::exercise {level=3}
Derive the minimum-norm velocity directly from the spatial gradient $g$ without introducing an angle.
:::hint
Seek a vector parallel to the gradient.
:::
:::solution
For nonzero $g$, the normal is $g/\lVert g\rVert$ and its component is $-I_t/\lVert g\rVert$. Multiplying gives $-I_tg/(g^\mathsf{T}g)$. Any perpendicular addition increases the norm squared.
:::
:::

:::exercise {level=3}
For a translating pattern $I(x,y,t)=F(x-2t+y)$, list all velocities consistent with brightness at points where $F'$ is nonzero.
:::hint
Differentiate the inner argument in each coordinate.
:::
:::solution
The derivatives are $I_x=I_y=F'$ and $I_t=-2F'$. Cancelling $F'$ gives $u+v=2$, so every $(a,2-a)$ is possible. A translation of two pixels right is one member.
:::
:::
