Put a camera on a grid painted on a workshop floor. A blue peg stays fixed at the intersection $(2,4)$. Slide the camera to the right, then turn it to the right. In both cases the peg can move left in the picture. To interpret the image we need to know how the point was expressed before the camera projected it. A common source of sign errors is to substitute the camera's position for the translation in a world-to-camera matrix.

## Read the axes before using a matrix

:::definition Camera pose
A **pose** locates a frame in another frame. Write $C$ for the optical centre in world coordinates and $A$ for a rotation whose columns are the camera's unit axes expressed in world coordinates. Given a camera-coordinate vector $p$, the corresponding world point is $P=Ap+C$. Lengths in both frames use the same units.
:::

:::definition Extrinsic matrix
The **world-to-camera extrinsics** map $P$ to $p=RP+t$. Here $R$ is a proper rotation with $R^\mathsf{T}R=I$ and determinant one. The vector $t$ is the camera-coordinate location of the world origin. Appending a constant one to a point permits both operations in one matrix multiplication.
:::

:::theorem Invert a rigid pose
With the conventions above, $R=A^\mathsf{T}$ and $t=-RC$. Conversely the camera centre is $C=-R^\mathsf{T}t$.
:::

:::proof
Subtract $C$ from $P=Ap+C$ to express the displacement from the camera in world axes. Project onto each camera axis by taking dot products, namely $A^\mathsf{T}(P-C)$. Orthonormality cancels the two rotations. Expanding yields $RP-RC$. Set $P=C$ to check that the camera centre maps to the zero vector. Left multiplying $t=-RC$ by $-R^\mathsf{T}$ recovers $C$.
:::

:::example Translation with aligned axes
At zero yaw the camera is at $(1,0)$ in the horizontal $(X,Z)$ plane. Where is the peg in camera coordinates? What is $t$?
:::solution
Subtract $(1,0)$ from $(2,4)$ to obtain $(1,4)$. The world origin appears at $(-1,0)$. A camera moving right makes stationary scene coordinates decrease along its right axis.
:::
:::

## A turn seen from above

Measure yaw $\theta$ from world forward towards world right. The new forward vector in $(X,Z)$ coordinates is $(\sin\theta,\cos\theta)$ and the right vector is $(\cos\theta,-\sin\theta)$. For displacement $(d_X,d_Z)$ take dot products in the order right, forward. This gives $x=d_X\cos\theta-d_Z\sin\theta$ and $z=d_X\sin\theta+d_Z\cos\theta$. The photograph still uses $x/z$ after this change of frame.

:::example Turn past the peg
Keep the same camera centre and apply 20 degrees of positive yaw. Is the peg now to the left or right of centre?
:::solution
With sine about 0.342 and cosine about 0.940, $x=0.940-4(0.342)\approx-0.428$ and $z\approx4.101$. Thus $x/z\approx-0.104$. The camera has turned beyond the peg, placing it to the left.
:::
:::

:::widget extrinsics
title: World and camera frames
cx: 1
cz: 0
yaw: 20
caption: Identify the short blue forward arrow and orange right arrow. Find the whole-degree yaw that brings the peg closest to the optical axis at the initial centre. Then set yaw to zero and increase the camera's forward coordinate through four. Explain why the ratio eventually disappears.
:::

:::example A finite field
Take yaw zero and centre $(1,3.5)$. The peg is in front. Will it appear within a symmetric 90-degree horizontal field?
:::solution
The camera coordinates are $(1,0.5)$. At 45 degrees either side the limiting ratio is one in magnitude. The actual ratio is two, so the peg falls outside despite positive depth.
:::
:::

:::example Read a translation backwards
At a positive quarter turn the world-to-camera mapping sends $(X,Z)$ to $(-Z,X)$ before adding $t=(3,-1)$. Recover the camera centre.
:::solution
The centre satisfies $-Z+3=0$ and $X-1=0$, giving $(1,3)$. Directly negating $t$ would produce $(-3,1)$ and fail the zero-vector check.
:::
:::

For a practical pose audit, take three virtual points one unit along the camera axes from $C$. The recovered coordinates should be the three positive basis vectors. A transposed rotation can preserve every pairwise distance while failing the direction test. Next project a point on the forward axis using the intrinsics. It should land at the principal point, providing a separate check of matrix order.

To separate an orientation mistake from a scale mistake, try the same check at two distances. A forward point at one metre and a forward point at ten metres should both land on the axis. A fixed lateral displacement of the camera produces a much larger image error for the nearer point. A pure angular error about the centre moves both projections together. This is a useful clue when a calibration target seems centred at the far end of a bench but consistently displaced near the camera.

:::warning Visibility has several conditions
The plan view ignores height, obstacles and limits in the vertical direction. A green peg passes the horizontal field test including its boundary. At zero depth projection is undefined, and behind the camera a finite quotient can refer to the opposite ray.
:::

:::history Calibration for machine vision (1987)
Tsai published a camera calibration method for three-dimensional measurement with ordinary video cameras and lenses. A calibration report must identify the direction in which its reported transformation acts.
:::

:::quiz
Which world point is mapped to zero by the extrinsics?
- [x] The optical centre
- [ ] The principal point
- [ ] The world origin in every pose
:::solution
Substituting $P=C$ cancels $RC$ with $t$.
:::
:::

## Where this leads

Measure departures from an ideal image in [[cameras/calibration]].

:::summary
- Label the source and destination frame of each transform.
- Subtract the centre before projecting onto camera axes.
- Check depth before testing field of view.
:::

## Exercises

:::exercise {level=1 check="-1"}
At zero yaw and centre $(3,1)$, find the peg's camera $x$.
:::solution
The difference is $2-3=-1$.
:::
:::

:::exercise {level=1 check="3"}
In the same pose find its forward coordinate.
:::solution
The forward difference is $4-1=3$.
:::
:::

:::exercise {level=1 check="2"}
At centre zero and yaw 90 degrees, find the peg's camera depth.
:::solution
Forward is world right, giving two metres.
:::
:::

:::exercise {level=2}
Find the yaw that centres the peg from $(1,0)$.
:::solution
Set $x=0$ to obtain $\tan\theta=1/4$. Choose the forward solution near 14.04 degrees.
:::
:::

:::exercise {level=2}
The camera occupies the peg's location. What is the normalised column?
:::solution
Both coordinates vanish and the quotient is undefined. There is no unique viewing direction.
:::
:::

:::exercise {level=2}
Explain why a direction vector transforms without $t$.
:::solution
Write the direction as the difference of two points. Both receive $t$ and the additions cancel.
:::
:::

:::exercise {level=3}
Compose $q=R_1P+t_1$ then $p=R_2q+t_2$. What is the overall translation?
:::hint
Apply the second rotation to the entire intermediate point.
:::
:::solution
Substitution yields $p=R_2R_1P+R_2t_1+t_2$. The first translation must also be expressed in the final frame, giving $R_2t_1+t_2$.
:::
:::

:::exercise {level=3}
Show that a rotation of both camera and peg about the same world origin can leave the image unchanged.
:::hint
Rotate the camera axes as well as its centre.
:::
:::solution
Apply a rotation $B$ to $P,C,A$. The new camera vector is $(BA)^\mathsf{T}(BP-BC)=A^\mathsf{T}B^\mathsf{T}B(P-C)=A^\mathsf{T}(P-C)$. The projected position therefore stays fixed.
:::
:::
