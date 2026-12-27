The texture you recorded holds a steady pitch and feels a little thin. A fixed copy changes the colour, but it still sounds static. Let the copy slide slightly forward and backward in time. Small changes in its read position turn into pitch motion. Blending that moving copy with the original creates a simple chorus effect.

## Track the moving read position

:::definition Chorus voice {#def-chorus}
A **chorus voice** here is a delayed copy whose delay time varies slowly. The original waveform plays at its usual speed. The moving copy is read from a slightly different point at every instant. A larger chorus processor can combine several such voices with different modulation phases and stereo positions.
:::

:::definition Base, depth and rate {#def-modulation}
The **base delay** $B$ is the centre of the motion in milliseconds. **Depth** $A$ is the excursion on each side of that centre. The modulation **rate** $r$ is the number of complete cycles per second. Delay therefore varies from $B-A$ to $B+A$ ms, with a cycle lasting $1/r$ seconds.
:::

:::example Inspect a slow motion
At a base delay of 16 ms, depth 2 ms and rate 0.6 Hz, how far and how fast does the delay cycle?
:::solution
The delay moves from 14 to 18 ms. The full excursion spans 4 ms. One cycle takes about 1.67 seconds, so the four-second display shows 2.4 cycles. The centre line locates the delay around which the read position moves.
:::
:::

:::theorem Pitch depends on the slope of the delay {#the-slope}
Let delay in seconds be $D(t)=[B+A\sin(2\pi rt)]/1000$. A sine source at frequency $f$ becomes a moving tone whose instantaneous frequency is $f[1-D'(t)]$. The extrema are $f(1-k)$ and $f(1+k)$ where $k=2\pi rA/1000$.
:::

:::proof
The source time being read is $t-D(t)$. Differentiate it to obtain the speed of travel through the stored waveform. When delay grows, the read position advances more slowly and pitch falls. Differentiating the sine gives $D'(t)=k\cos(2\pi rt)$. The cosine reaches both one and negative one, giving the two frequency limits.
:::

:::widget chorus
title: Move a delay with a slow oscillator
base: 16
depth: 2
rate: 0.6
caption: Save the initial 16 ms base, 2 ms depth and 0.6 Hz rate. Raise only the base and check the frequency limits. Then compare twice the depth at the original rate with twice the rate at the original depth. At low volume switch between Moving voice and With dry.
:::

:::example A small pitch swing
For the default motion, how far from 330 Hz does the moving voice travel?
:::solution
The maximum speed change is $2\pi\times0.6\times2/1000$, about 0.00754. Multiply by 330 for a deviation around 2.49 Hz on each side. The moving tone spans about 327.51 to 332.49 Hz. These are the instantaneous limits of the moving voice alone.
:::
:::

## Separate depth from speed

:::example Same extremes, different movement
Compare 4 ms depth at 0.6 Hz with 2 ms depth at 1.2 Hz. Which makes the larger pitch deviation?
:::solution
Both have the same product of depth and rate. Each gives a range of about 325.02 to 334.98 Hz. The second completes twice as many cycles in a given time and moves through half the delay range. The two settings can sound quite different in a blend.
:::
:::

:::example Stop the motion
What happens if depth falls to zero and base delay stays at 16 ms?
:::solution
The wet voice remains at 330 Hz. Its phase differs from the dry voice by a fixed amount, so the blend can reinforce or weaken that test frequency. With broadband sound a fixed delayed copy can create a comb-like response. Increasing the rate alone cannot restore motion at zero depth.
:::
:::

:::intuition Build a restrained moving layer
Choose a sustained sound from your own project with a stable centre pitch. Put a chorus on a return and listen to the wet voice alone. Begin with low depth and a slow rate. Increase depth until pitch motion is unmistakable, then reduce it to suit the part. Mix the return underneath the original. Compare a faster, shallower version with the same approximate frequency excursion. Check the mono fold-down for thinning and listen through the attack as well as the sustain. Save the base delay with your preferred depth and rate.
:::

:::quiz
Where does the moving voice return to the original instantaneous frequency?
- [x] At the turning points of the delay curve
- [ ] Only at zero base delay
- [ ] Where the delay grows fastest
:::solution
At a turning point the delay slope is zero, so the source time advances at normal speed.
:::
:::

:::warning One moving voice
The audition evaluates a continuous sine directly at its shifted time. It omits buffer interpolation errors, feedback and stereo decorrelation. The blended test uses 60 percent dry and 40 percent moving amplitude. The displayed frequency extrema describe the wet voice alone over a complete cycle, which can outlast the preview.
:::

:::history A family of moving delays
Julius O. Smith’s [Chorus Effect](https://www.dsprelated.com/freebooks/pasp/Chorus_Effect.html) describes chorus construction using several time-varying delays. A single moving tap isolates the link between delay and pitch before additional voices are introduced.
:::

## Where this leads

Check peak, average and crest factor in the finished mix in [[finish/meters]].

:::summary
- Base delay chooses the centre of the motion.
- Depth sets the delay excursion on each side.
- The product of depth and rate sets the maximum pitch deviation.
- Check the moving voice by itself and in the blend.
:::

## Exercises

:::exercise Minimum delay {level=1 check="14"}
Base 16 ms, depth 2 ms. Find the minimum in ms.
:::solution
Subtract two to get fourteen.
:::
:::

:::exercise Maximum delay {level=1 check="18"}
With the same settings find the maximum in ms.
:::solution
Add two to get eighteen.
:::
:::

:::exercise Cycle duration {level=1 check="2"}
At 0.5 Hz, how many seconds per cycle?
:::solution
The reciprocal is two seconds.
:::
:::

:::exercise Full excursion {level=2 check="6"}
Depth is 3 ms. Find the total delay range in ms.
:::solution
Two sides of 3 ms make six.
:::
:::

:::exercise No motion {level=2 check="330"}
At zero depth, find the wet test frequency in Hz.
:::solution
A constant delay preserves the 330 Hz frequency.
:::
:::

:::exercise Direction {level=2}
Delay is decreasing. Which way does pitch shift?
:::solution
Source time advances faster than normal, so pitch rises.
:::
:::

:::exercise A slower alternative {level=3}
Keep the pitch limits of a 2 ms, 1.2 Hz setting but slow the motion to 0.4 Hz. Find depth.
:::hint
Hold the maximum delay slope constant.
:::
:::solution
Keep the product at 2.4. Dividing by 0.4 gives 6 ms. Confirm that the wider delay excursion suits the blend.
:::
:::

:::exercise A different source pitch {level=3}
For the same modulation, how does the frequency deviation in Hz change if source pitch doubles?
:::hint
Identify the factor multiplying source frequency.
:::
:::solution
The speed factor stays unchanged. Deviation is $fk$, so it doubles in hertz while the fractional shift remains the same.
:::
:::
