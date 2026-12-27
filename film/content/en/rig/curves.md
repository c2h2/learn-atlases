The lamp shade starts closed and ends open. Both keyed poses are correct. Just before the last key, the shade swings through its mechanical stop and returns. Turn off the model display for a moment and look at the animation curve. Its endpoints say where the part begins and ends. The tangents can send it outside that interval in between.

Work with one channel, such as the opening angle of the shade. Express time as a fraction $u$ from zero to one. Express position $y$ as a fraction of the required move. In a separate test from 10° to 70°, a value of 0.5 means 40° and a value of 1.1 means 76°. Keeping the units separate lets us reuse one timing curve across motions of different sizes.

## Four conditions shape one segment {#section-1}

::: definition Key value {#curves-1}
A **key value** fixes a channel at a specified time. This lab holds two keys at $(0,0)$ and $(1,1)$. Interpolation supplies values in between. A key can be correct even when the intervening motion breaks a contact or reverses unexpectedly.
:::

::: definition Tangent slope {#curves-2}
The **slope** is the instantaneous change of position per unit time. Write the starting slope as $a$ and the ending slope as $b$. A horizontal tangent represents zero speed at that instant. A negative tangent means position decreases as time advances near that point.
:::

::: definition Overshoot {#curves-3}
In this normalised channel **overshoot** is the largest amount by which position rises above one. **Undershoot** describes the largest excursion below zero. The displayed values examine 201 uniformly spaced samples including both keys. Motion can reverse within the limits without registering either excursion.
:::

::: theorem A cubic with prescribed end slopes {#curves-4}
The cubic Hermite segment with these two keys is $y(u)=au+(3-2a-b)u^2+(a+b-2)u^3$.
:::

::: proof
The zero initial value and slope $a$ leave a polynomial $au+cu^2+du^3$. At the other end the value condition gives $c+d=1-a$. Differentiation gives the slope condition $2c+3d=b-a$. Subtract twice the first equation from the second to obtain $d=a+b-2$. Substitute back for $c=3-2a-b$.
:::

::: example A gentle start and finish {#ex-curves-1}
Set both slopes to zero. What fraction of motion has occurred at one quarter of the time?
::: solution
The polynomial becomes $3u^2-2u^3$. At $u=0.25$ this gives 0.15625. Only 15.625% of the motion has occurred because the channel starts from rest and gains speed.
:::
:::

::: widget curves
start: 0
end: 0
caption: Play the point along the default curve. Save its bounds. Set both slopes to one and predict a straight line. Try start 4 and end zero. Watch for a maximum above one. Finally set both slopes to 5. Follow the direction of motion even when both excursion readings are zero.
:::

## Find a reversal before it reaches the rig {#section-2}

On a curve sheet, make a separate column for the value of the derivative. The sign records direction, while its magnitude tells you how sensitive the pose is to a small timing change. Sampling an extra frame close to a steep section may reveal a much larger position difference than sampling near a flat key.

::: example A linear control {#ex-curves-2}
Why does a pair of unit slopes give a straight line?
::: solution
With $a=b=1$ both higher coefficients vanish. The position equals time fraction throughout. For a 60° change in two seconds this means a constant 30° per second, including immediately next to the keys.
:::
:::

::: example A hidden overtravel {#ex-curves-3}
For start 4 and end zero, estimate the largest position.
::: solution
The cubic is $4u-5u^2+2u^3$. Its derivative vanishes at $u=2/3$ and 1. At two thirds the position reaches $28/27$, about 1.037. A 60° move would exceed its target by roughly 2.22° before returning.
:::
:::

::: quiz
What does a negative end slope imply just before the last key at position one?

- [ ] The channel is below one and rising.
- [x] The channel is above one and falling.
- [ ] The channel is stationary.
::: solution
A decreasing curve approaching one from earlier times has values greater than one immediately before arrival.
:::
:::

::: example Reversal inside the interval {#ex-curves-4}
With both slopes at 5, does zero reported overshoot guarantee a one-way opening?
::: solution
The derivative is $5-24u+24u^2$. At halfway it equals −1. The shade closes briefly before finishing its opening. Checking the range alone would miss that change of direction.
:::
:::

::: application A curve review sheet
For each of three slope pairs, plot the positions at quarters of the duration. Mark the direction between neighbouring samples. Convert the values to degrees for a shade with a 60° range. Decide which version can approach a firm mechanical stop and which could suggest an elastic rebound. Record any reversal separately from the largest value.
:::

::: warning Sampling can miss a peak
A narrow excursion may fall between the lab's sample positions. For a cubic, check the derivative roots within the interval alongside both endpoints. In a finished shot inspect the actual rendered frames and any subframe samples contributing to blur.
:::

::: history Curves in animation teaching
A [Carnegie Mellon graphics assignment from 2016](https://15462.courses.cs.cmu.edu/fall2016/article/32) develops a Hermite segment from its endpoints and tangents. The same geometric data can describe a path in space or the value of one channel through time.
:::

::: summary
- Specify positions and end slopes.
- Convert normalised values into shot units.
- Test range and direction independently.
- Check derivative roots for missed extrema.
:::

## Exercises {#exercises}

::: exercise Start value {#try-curves-1 level=1 check="0"}
Which position is fixed at time zero for every pair of slopes?
::: solution
Every term contains $u$, so the position is zero.
:::
:::

::: exercise Both endpoints {#try-curves-2 level=1 check="201"}
A range divided into 200 intervals has how many sample points including both endpoints?
::: solution
The first point plus 200 steps gives 201 samples.
:::
:::

::: exercise Negative start {#try-curves-3 level=1}
Which way does a negative initial tangent send the shade first?
::: solution
Position initially decreases below zero, opposite the planned positive move.
:::
:::

::: exercise Map a value {#try-curves-4 level=2 check="40"}
For a 10° to 70° move, what angle in degrees corresponds to position 0.5?
::: solution
Add half of the 60° range to 10° for 40°.
:::
:::

::: exercise Half time {#try-curves-5 level=2 check="1/2"}
For slopes zero and zero, what is the normalised position halfway?
::: solution
Substitute $u=0.5$ into $3u^2-2u^3$ to get 0.5.
:::
:::

::: exercise Physical speed {#try-curves-6 level=2}
If duration doubles at fixed angular range and slopes, what happens to angular speed at corresponding fractions?
::: solution
The same angle change occupies twice the time. Physical angular speed halves.
:::
:::

::: exercise A monotonic test {#try-curves-7 level=3}
Prove that both slopes zero produce no internal reversal.
::: hint
Factor the derivative.
:::
::: solution
The derivative is $6u(1-u)$, positive strictly between zero and one. Position increases all the way between the resting endpoints.
:::
:::

::: exercise Match consecutive segments {#try-curves-8 level=3}
A first segment moves 60° in two seconds and ends with normalised slope one. A second moves 20° in one second. Which starting slope gives continuous physical velocity?
::: hint
Multiply each normalised slope by its own angular range divided by its duration.
:::
::: solution
The first ends at 30° per second. The second produces 20° per second for each unit of slope. Set its starting slope to $30/20=1.5$ and check the join in motion.
:::
:::
