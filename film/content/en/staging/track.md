A camera travels beside the inspection cart. The pier posts pass steadily to the left, while the lamp stays almost in the centre. Almost matters. A small difference in speed can carry the cart from a comfortable composition to a clipped wheel in a few seconds. Make that drift an explicit part of the shot plan.

Work with a virtual side view of a straight four-metre-wide field at the cart's depth. Both camera and cart start with the cart centred in view. They move in parallel along the pier. The camera keeps the same orientation and distance from the line of travel, and neither speed changes during one trial. We are designing an animated move entirely on screen.

## Separate two kinds of motion {#section-1}

::: definition Tracking shot {#track-1}
A **tracking shot** moves the camera through space during a continuous view. Here it travels sideways alongside a subject. A fixed camera turning to keep the subject near centre can produce similar framing for an instant. The changing relationship between foreground and background helps reveal which move was used.
:::

::: definition Relative speed {#track-2}
Write $v_s$ for subject speed and $v_c$ for camera speed along the pier, with right positive. The signed **relative speed** is $v_s-v_c$. Its sign describes the direction of the cart's drift on screen in this particular side view. Report units with it, here metres per second at the subject plane.
:::

::: theorem Centre position and time to the edge {#track-3}
After $t$ seconds the cart centre lies $x=(v_s-v_c)t$ metres from frame centre. At nonzero relative speed, the centre reaches an edge after two metres divided by the magnitude of that speed.
:::

::: proof
During the move the cart advances $v_st$ and the camera advances $v_ct$. Subtract the second distance from the first to express position in the moving frame. Either edge lies half the four-metre span away. Solve for the time required to cover that distance. If speeds match, the centre never reaches an edge.
:::

::: example A small difference {#ex-track-1}
The cart moves at 2 m/s and the camera at 1.5 m/s. Where is the centre after three seconds?
::: solution
The cart advances 6 m while the camera advances 4.5 m. Their relative movement is 1.5 m to the right. Across a four-metre frame, this is 37.5% of the width beyond centre, putting the cart centre at 87.5% from the left.
:::
:::

::: widget track
subject: 2
camera: 1.5
seconds: 3
caption: Play the three-second trial and watch the pier posts rather than the cart. Save the readings. At four seconds the centre should reach the right edge and at five it should finish outside. The preview loops before displaying the exact end boundary. Match the speeds at 2 m/s and check which movement remains.
:::

## Keep a margin for the wheels {#section-2}

::: example The camera overtakes {#ex-track-2}
Increase camera speed to 2.5 m/s while the cart stays at 2 m/s. Which edge does the cart approach?
::: solution
The relative speed becomes −0.5 m/s. The cart slides towards the left edge and its centre reaches that edge after four seconds. It is still travelling forward along the pier.
:::
:::

::: quiz
The cart stays centred as posts move left. Which setting could produce this?

- [x] Both speeds are 2 m/s.
- [ ] Both speeds are zero.
- [ ] The camera travels twice as fast as a moving cart.
::: solution
Matching positive speeds hold the cart centred while stationary scenery passes behind it.
:::
:::

::: example First clipping {#ex-track-3}
For a separate design use a cart exactly 1 m wide and a relative speed of 0.5 m/s. When does the first edge of the cart leave the frame?
::: solution
The centre has 1.5 m of travel before the leading half-metre touches the boundary. That takes three seconds. The centre itself still has another second before reaching the boundary.
:::
:::

::: example Choose a controlled drift {#ex-track-4}
A five-second view should move the centre 1 m right. The subject travels at 2 m/s. Set the camera speed.
::: solution
The desired relative speed is $1/5=0.2$ m/s. Subtract this from the subject speed and set 1.8 m/s. The final centre is at three quarters of the frame width.
:::
:::

::: application Let the pier tell the speed
Make a four-second animation test from four drawings of a cart against a moving strip of posts. In one version keep the vehicle fixed on the page. In another let it gain a quarter of the frame width over the shot. Compare which version suggests a stronger need to reach the end of the pier. Keep post spacing and drawing scale constant.
:::

::: warning A centre is only a landmark
The indicator follows one point. Even a small camera rotation or a changing distance to the vehicle alters the mapping from metres to frame width. Review the whole outline at the beginning and end, including any gesture that reaches beyond the body.
:::

::: history Mobile cameras in 1976
The [BFI history of Steadicam](https://www.bfi.org.uk/lists/50-years-steadicam-history-gliding-movement-12-shots) describes Garrett Brown's moving camera work in 1976. Stabilisation and maintaining a chosen distance to a moving subject are distinct challenges.
:::

::: summary
- Subtract the camera's travel.
- Use the sign to predict drift.
- Reserve half the subject width at an edge.
- Read background motion separately.
:::

## Exercises {#exercises}

::: exercise Difference {#try-track-1 level=1 check="1/2"}
Find relative speed in m/s for a 2 m/s subject and a 1.5 m/s camera.
::: solution
Subtract 1.5 from 2 to get 0.5 m/s.
:::
:::

::: exercise Edge position {#try-track-2 level=1 check="2"}
How many metres separate the frame centre and right edge?
::: solution
Half of four is two metres.
:::
:::

::: exercise No deadline {#try-track-3 level=1}
Why does matching speeds produce a dash for time to edge?
::: solution
The point never reaches either edge. There is no finite time to display.
:::
:::

::: exercise Overtake {#try-track-4 level=2 check="-1"}
At 2 m/s for the cart and 2.5 m/s for the camera, what is signed drift in metres over two seconds?
::: solution
Multiply −0.5 by two to get −1 m.
:::
:::

::: exercise Boundary time {#try-track-5 level=2 check="4"}
At 0.5 m/s relative speed, after how many seconds does a centred point touch the edge?
::: solution
Two metres divided by 0.5 m/s gives four seconds.
:::
:::

::: exercise Compare frames {#try-track-6 level=2}
If the field width doubles and speeds stay fixed, what happens to time to edge?
::: solution
The centre has twice the available distance. At a nonzero drift the time doubles.
:::
:::

::: exercise A safe margin in the image {#try-track-7 level=3}
A cart 1.2 m wide must stay completely inside for four seconds at subject speed 2 m/s. Give the camera speed range.
::: hint
Subtract half the cart width before dividing by time.
:::
::: solution
The permitted centre shift is 1.4 m, so speed may differ by at most 0.35 m/s. The continuous range is 1.65 to 2.35 m/s. Slider settings from 1.7 to 2.3 fit.
:::
:::

::: exercise An off-centre start {#try-track-8 level=3}
A centre starts 0.5 m left of frame centre and drifts right at 0.5 m/s. When does it touch the right edge?
::: hint
Include the initial offset in the position equation.
:::
::: solution
It must cover 2.5 m. At the stated speed it takes five seconds. The lab's central starting position would give four.
:::
:::
