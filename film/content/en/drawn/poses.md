Draw the cart's light core in two places on a strip of paper, once in the brass housing and once in the beacon socket. Imagine the centres are 200 pixels apart at the same height. Draw a third version halfway across the strip. Should it clear the housing early, hang above the gap or arrive hard against the socket? Where you place that drawing in time may matter as much as where you place it on paper.

This exercise borrows the idea of a transfer from *The Last Lamp*. Its flat endpoints and straight segments make a separate timing study. Keep the tiny object and both sockets simple. The audience should be able to describe the action from three silhouettes before you add glow or reflections.

## Choose the drawings that carry a decision {#section-1}

::: definition Key pose {#poses-1}
A **key pose** communicates an important state or intention. For the transfer, a secure start and a secure arrival are two such states. Draw where the object touches the mount, how much of its shape is visible and which direction it faces. A centre coordinate alone cannot specify any of those contacts.
:::

::: definition Extreme {#poses-2}
An **extreme** marks a furthest excursion such as the highest point of a lift or the greatest compression at landing. Different parts of a figure can reach their extremes at different times. Mark which feature you are tracking and keep that feature consistent through the drawings.
:::

::: definition Breakdown {#poses-3}
A **breakdown** is a drawing that explains how the action gets from one key to the next. It may introduce a bend, rotation or delay. In this trial the chosen breakdown also happens to be the highest pose when its height is positive. Other in-between drawings fill the two intervals.
:::

::: theorem Timing the same path twice {#poses-4}
Put the middle pose at $(100,y)$ between $(0,0)$ and $(200,0)$. If it occurs at $p$ per cent of the duration, the ratio of the second speed to the first is $p/(100-p)$ for straight, evenly spaced intervals.
:::

::: proof
Both segments have length $\sqrt{100^2+y^2}$. Divide that length first by $p$ and then by $100-p$ to get speed in pixels per percentage point of time. Divide the latter by the former. Equal distances cancel, leaving only the time ratio.
:::

::: example A symmetric lift {#ex-poses-1}
Use the 50% timing and height 60. What are the two component velocities per percentage point?
::: solution
The first segment advances two pixels right and 1.2 up. The second advances two right and 1.2 down. The speeds agree but vertical direction changes abruptly at the top.
:::
:::

::: widget poses
x: 50
y: 60
caption: Play the point along the path. Orange rings mark the three poses and blue dots mark equal time steps. Save the symmetric case. Change the timing to 25%, predicting closer dots on the descent. Try 75% and then lower the height to zero while keeping the late timing.
:::

## Read the spaces between drawings {#section-2}

An even distribution of dots on a straight segment means constant speed along that segment. A crowd of dots on just one side of the peak tells a different story from a crowd on both sides. The first suggests a sudden change of pace, the second can suggest an approach to rest followed by a departure.

::: example Quick release {#ex-poses-2}
At 25% timing and height 60, how does the first movement differ from the second?
::: solution
The first components are 4 and 2.4 pixels per time point. The second are about 1.33 and −0.8. Descent is one third as fast as ascent. A viewer might read the first interval as a sudden release followed by a sustained glide.
:::
:::

::: example Late arrival {#ex-poses-3}
At 75% timing, what fraction of the total time remains for the second half of the route?
::: solution
A quarter remains. The second speed is three times the first. Lowering the peak to zero removes the bend but leaves the threefold speed change. This isolates a timing effect from a path effect.
:::
:::

::: quiz
Which change preserves the two segment lengths but moves the speed change later?

- [ ] Raise the highest point.
- [ ] Move the destination.
- [x] Increase the timing percentage.
::: solution
Only the time of the middle pose changes. Its position remains fixed.
:::
:::

::: example Recover a drawing at half time {#ex-poses-4}
At 25% timing and height 60, where is the point when half the duration has elapsed?
::: solution
By halfway the point has spent 25 of the 75 remaining time units on descent. It is one third of the way from $(100,60)$ to $(200,0)$, near $(133.33,40)$.
:::
:::

::: application Round the corner on paper
Choose the symmetric path. Draw the three keys and the two dots immediately before and after the peak. Make a second set with the neighbouring points raised slightly towards the height of the peak. Flip both versions. Compare the change of vertical direction. Decide whether the core should move like a guided mechanical part or an object sailing through space.
:::

::: warning A sharp turn needs a reason
Straight in-betweens produce a corner with an instantaneous change of velocity. The lab shows a spacing decision. A free projectile would follow a different path, and a suspended object would depend on its support.
:::

::: history Chalk drawings in 1906
The [Library of Congress notes on early American animation](https://www.loc.gov/collections/origins-of-american-animation/articles-and-essays/notes-on-the-origins-of-american-animation-1900-1921/) describe J. Stuart Blackton's 1906 experiments with animated chalk drawings. Changing only a few marks can give a sequence a readable action.
:::

::: summary
- Draw the contact states first.
- Track one feature consistently.
- Separate path from timing.
- Inspect sharp changes of direction.
:::

## Exercises {#exercises}

::: exercise Halfway in space {#try-poses-1 level=1 check="100"}
The endpoints are at 0 and 200 pixels. What horizontal position lies halfway?
::: solution
Their mean is 100 pixels.
:::
:::

::: exercise Remaining time {#try-poses-2 level=1 check="75"}
The breakdown occurs at 25%. What percentage remains?
::: solution
Subtract 25 from 100 to get 75%.
:::
:::

::: exercise Dot spacing {#try-poses-3 level=1}
What does a tight group of equal-time dots indicate?
::: solution
Little distance is covered in each interval, so the movement is slower.
:::
:::

::: exercise Late speed {#try-poses-4 level=2 check="3"}
At 75% timing, give the speed ratio after to before.
::: solution
Divide 75 by 25 to obtain three.
:::
:::

::: exercise Early horizontal rate {#try-poses-5 level=2 check="4"}
At 25% timing, how many horizontal pixels are covered per time point before the breakdown?
::: solution
The first 100 pixels take 25 points, giving four.
:::
:::

::: exercise Change height only {#try-poses-6 level=2}
Does doubling the peak height change the ratio of speeds?
::: solution
Both segments change length equally. Their ratio remains one and the timing ratio survives.
:::
:::

::: exercise A required ratio {#try-poses-7 level=3}
Place the middle pose so the second segment runs twice as fast as the first. Can the slider reach it exactly?
::: hint
Allocate twice as much time to the slower half.
:::
::: solution
Solve $p/(100-p)=2$ to get about 66.67%. The five-point slider steps bracket this at 65 and 70.
:::
:::

::: exercise One pose, two decisions {#try-poses-8 level=3}
How can the same breakdown drawing imply either a quick departure or a fast landing?
::: hint
Hold the path fixed.
:::
::: solution
Place it early to compress the first segment, then late to compress the second. Keep the endpoints, height and total duration unchanged so only spacing varies.
:::
:::
