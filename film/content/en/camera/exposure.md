The latch is now readable when the core leaves the cart. The shorter exposure that cleaned up its movement has also made the pier darker. A colleague opens the lens until the pier returns to its earlier level. On playback the beacon has gone soft. This is the moment to put three quantities on the same sheet and write a reason beside every setting that must stay fixed.

## Keep a light budget in stops {#section-1}

::: definition One stop {#exposure-1}
A **stop** measures a factor of two in exposure. A gain of one stop doubles the accumulated light and a loss of one stop halves it. A signed change $q$ stops multiplies light by $2^q$. The model assumes fixed scene illumination, fixed sensitivity and a sensor response within its usable linear range.
:::

::: definition Neutral density {#exposure-2}
A **neutral density filter** ideally transmits the same fraction of relevant light across colours. In this lab $n$ is the nonnegative loss in stops. Its transmittance is $2^{-n}$. A filter described by optical density instead uses a base-ten logarithm. Always check which quantity appears on a label.
:::

::: theorem The signed exposure sum {#exposure-3}
Let $a$ be the gain from opening the lens and $t$ the gain from increasing exposure time, both measured in stops from a common reference. With an added filter of $n$ stops, the net change is $q=a+t-n$ and relative light is $2^q$.
:::

::: proof
With fixed focal length and unchanged lens transmission, the entrance pupil area scales as $1/N^2$ for f-number $N$. Moving from $N_0$ to $N_1$ gives gain $a=2\log_2(N_0/N_1)$. Changing duration from $T_0$ to $T_1$ gives $t=\log_2(T_1/T_0)$. Multiply the area ratio, duration ratio and filter transmission. Combining powers of two adds the signed exponents, which gives the sum.
:::

::: example Read the neutral setting {#ex-exposure-1}
The lab opens the aperture by one stop, changes time by zero and adds one stop of filtration. What happened to the exposure?
::: solution
The product is $2(1)(1/2)=1$. Exposure matches the reference. The wider opening can still change the amount of defocus on the beacon. Record the three settings separately even when the total is zero.
:::
:::

::: widget exposure
ap: 1
time: 0
nd: 1
caption: Begin with the default balance. Move the time control to minus one stop to halve the exposure duration. Predict the net reading and the requested compensation. Restore the original light first by removing filtration and then in a separate attempt by opening the lens farther. Compare the implications for focus.
:::

## Protect the hard decisions {#section-2}

::: example Freeze the blur choice {#ex-exposure-2}
An independent setup begins at 24 fps with 180 degrees, f/4 and two stops of filtration. Keep f/4 and move to 90 degrees. What filtration preserves exposure?
::: solution
The open time falls from $1/48$ to $1/96$ s, losing one stop. Reduce the filter loss from two stops to one. The extra transmission cancels the time change and keeps the depth-of-field choice intact.
:::
:::

::: example A fractional correction {#ex-exposure-3}
A test opens by 1.5 stops, lengthens exposure by half a stop and inserts a 2.5-stop filter. How far off is it?
::: solution
Net change is $1.5+0.5-2.5=-0.5$. Relative light is $1/\sqrt2\approx0.7071$. Restoring the original level requires multiplying by $\sqrt2$, or adding half a stop. A fifty percent increase would overshoot.
:::
:::

::: example No filter left {#ex-exposure-4}
A shot already uses a clear path at f/4. Doubling frame rate at constant shutter angle halves the light. Both motion and aperture are approved. How can the team restore the recorded signal optically?
::: solution
Double the light reaching the subject for the same reflectance and geometry, then check the rest of the scene. A self-luminous lamp may need separate adjustment. A global gain in the grade cannot replace photons missed at capture.
:::
:::

## Make a repeatable exposure test {#section-3}

::: application Compare a patch and a highlight
In a rehearsal of shot B put a neutral patch beside the brass latch. Record the reference take and a compensated version. View both with the same transform and compare the patch, the hottest edge of the lamp and the far edge of the housing. Then run the motion. A single patch can confirm a local exposure match while the other checks reveal clipping, changed focus or a longer streak.
:::

::: warning Transmission and preview have separate roles
Actual lenses lose light and filters may introduce a cast. Use transmission-calibrated stops or a measured test when comparing different lenses. A preview can compress highlights. Check whether the source still separates two adjacent bright values before trying to bring them down in the grade.
:::

::: history A digital camera family (2010)
[ARRI’s ten-year retrospective](https://www.arri.com/en/company/press/press-releases-2020/arri-celebrates-ten-years-of-the-alexa-digital-camera-system) traces the ALEXA system back to 2010. A digital camera test should document both the capture settings and the viewing path used to judge them, so the test can travel from set to finishing.
:::

::: quiz
At fixed time and filtration, which aperture change gains two stops in the ideal model?

- [x] f/8 to f/4
- [ ] f/4 to f/8
- [ ] f/8 to f/8
::: solution
Halving the f-number doubles pupil diameter and quadruples area.
:::
:::

Move the light itself in [[lighting/falloff]] or inspect the margin above grey in [[colour/stops]].

::: summary
- Multiply light factors by adding their stops.
- Subtract filter losses with a consistent reference.
- Recheck motion, depth and highlights after compensation.
:::

## Exercises {#exercises}

::: exercise {#try-exposure-1 level=1 check="-2"}
Find net stops for aperture $+1$, time $-1$ and a two-stop filter.
::: solution
The sum is $1-1-2=-2$ stops.
:::
:::

::: exercise {#try-exposure-2 level=1 check="1/8"}
What fraction of light passes through an ideal three-stop filter?
::: solution
The fraction is $2^{-3}=1/8=0.125$.
:::
:::

::: exercise {#try-exposure-3 level=1 check="4"}
What light multiplier corresponds to a two-stop gain?
::: solution
Two successive doublings give $2^2=4$.
:::
:::

::: exercise {#try-exposure-4 level=2}
Change from f/2 to f/4. How much longer must exposure be to compensate?
::: solution
The pupil diameter halves and area falls to one quarter. Increase time by a factor of four, provided the frame period permits it.
:::
:::

::: exercise {#try-exposure-5 level=2}
At fixed 180 degrees, capture changes from 24 to 48 fps. Compute the change in stops and one way to preserve f/5.6.
::: solution
Open time halves for a loss of one stop. Remove one stop of existing filtration or double illumination while checking the separate light sources.
:::
:::

::: exercise {#try-exposure-6 level=2}
Optical density is $-\log_{10}$ of transmittance. How many stops is optical density 0.6 approximately?
::: solution
Transmission is $10^{-0.6}\approx0.251$. The loss is $-\log_2(0.251)\approx1.99$ stops, close to two.
:::
:::

::: exercise {#try-exposure-7 level=3}
A 24 fps shot at 180 degrees needs 1.5 extra stops. Aperture is locked and half a stop of filtration can be removed. Can time supply the rest in the ideal model?
::: hint
Find the longest exposure compatible with the period.
:::
::: solution
Removing filtration gains 0.5 stop. Doubling open time to the full $1/24$ s gains one more. A 360 degree shutter reaches the target in this model. Verify hardware limits and the doubled streak before approving.
:::
:::

::: exercise {#try-exposure-8 level=3}
A grey patch matches after compensation but the lamp has become a featureless white area. Give two distinct tests.
::: hint
Separate capture from display.
:::
::: solution
Compare source channel values across the lamp. A flat ceiling suggests capture clipping. If values still vary, inspect the viewing transform with a gentler highlight mapping. Adjust lamp level or exposure for capture loss and the display mapping for preview loss.
:::
:::
