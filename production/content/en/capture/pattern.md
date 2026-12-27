The microphone picks up a clear wooden tap and a distracting fan behind the table. Turn the input gain down and both sounds get quieter together. Move or rotate the microphone and their relative levels can change. A polar diagram helps you choose which movement to try before setting the gain again.

## Read the microphone’s front

:::definition Axis and angle of incidence {#def-axis}
The **axis** is the direction the microphone faces. An on-axis source lies straight ahead. The **incidence angle** is the difference between the source direction and that axis. A side-address microphone may face out through the side of its body. Identify the front from the markings or manual.
:::

:::definition Ideal cardioid {#def-cardioid}
An ideal **cardioid** has an amplitude response $g(\theta)=(1+\cos\theta)/2$ to a source at angle $\theta$. The polar outline plots this gain as a radius. The front is most sensitive and the exact rear has a theoretical null. **Spill** is sound from another source entering the same microphone.
:::

:::example A source at the side
What is the response at 90 degrees compared with the front? How does it change at 120 degrees?
:::solution
At 90 degrees the cosine is zero, so gain is 0.5, about −6.02 dB. At 120 degrees the cosine is −0.5. Gain falls to 0.25, about −12.04 dB. The side of a cardioid still admits substantial sound.
:::
:::

In the figure the wanted source stays at direction zero. The orange source can move around the microphone at a fixed radius. Both dots indicate direction only. Changing the target distance alters its calculated level without moving the dot. The arrow shows the axis, which rotates the whole sensitivity pattern.

## Compare wanted sound with spill

:::theorem Distance and direction together {#the-ratio}
Assume equally strong point sources at one metre in a free field. Keep the spill source one metre away at direction $\beta$. With the wanted source $d$ centimetres away and axis angle $\alpha$, the target amplitude is $(100/d)g(\alpha)$ and the spill amplitude is $g(\beta-\alpha)$.
:::

:::proof
Free-field pressure from an ideal point source varies inversely with distance. The one-metre reference gives the factor $100/d$. Multiplying by the directional response accounts for where the microphone faces. Divide the two amplitudes and take $20\log_{10}$ of the result to express the separation in decibels when both are nonzero.
:::

:::widget pattern
title: Aim the microphone
angle: 0
distance: 50
spill: 120
caption: Compare the initial 50 cm target and spill at 120°. Move the target to 100 cm. Restore 50 cm and rotate the axis to 60°. Read the two amplitudes separately. Then try spill at 180° with an axis of zero.
:::

:::example Read the initial position
The axis faces the target at 50 cm. Spill comes from 120 degrees. Find the target advantage.
:::solution
The target amplitude is two. Spill is one quarter. Their ratio is eight, giving $20\log_{10}8\approx18.06$ dB. Returning the target to one metre reduces the advantage by about 6 dB.
:::
:::

:::example Aim between the sources
Keep the distances but turn the axis to 60 degrees. How much of the previous advantage survives?
:::solution
Each source is now 60 degrees from the axis, so each directional gain is 0.75. The amplitudes are 1.5 and 0.75. Only the distance advantage remains, a ratio of two or about 6.02 dB.
:::
:::

:::example Louder at the source
Suppose the spill source actually produces twice the reference pressure at one metre. What happens to the initial eightfold advantage?
:::solution
Double the spill amplitude from 0.25 to 0.5. The ratio falls to four, about 12.04 dB. The polar pattern is unchanged. The assumption of equal source strengths has changed.
:::
:::

:::intuition Make a placement sheet
Mark two microphone positions and note the direction of the front at each. Record a steady background sound alone, then a consistent tap from the target location without changing the gain. Compare the background during gaps and the tone of the tap. Repeat after reducing the microphone distance. Match target playback levels before judging the background. Choose the position with useful separation and the tone you actually want, then reset input trim.
:::

:::quiz
Why does turning down a shared preamp leave the target-to-spill ratio unchanged in a linear path?
- [x] Both amplitudes gain the same factor
- [ ] The pattern becomes wider
- [ ] Only the rear signal changes
:::solution
The common factor cancels when you divide the amplitudes.
:::
:::

:::warning The rear null is idealised
Room reflections reach the microphone from many directions. Real polar patterns vary with frequency, and close placement can change bass response through proximity effect. The figure’s rear null means zero direct amplitude in its ideal model. It gives no guarantee of silence in a room.
:::

:::history Switchable patterns
The [Neumann U 47](https://www.neumann.com/en/products/historical/u-47), introduced in 1949, allowed engineers to switch between directional patterns. A pattern change can alter the ratio of direct to reflected sound without moving the stand.
:::

## Where this leads

Keep the placement marks for a second microphone and study timing in [[capture/pair]].

:::summary
- Identify the sensitive axis before aiming.
- The polar radius represents amplitude gain.
- Changing distance can improve the ratio before amplification.
- Check real spill and tone at matched target levels.
:::

## Exercises

:::exercise On axis {level=1 check="1"}
Enter ideal directional gain at zero degrees.
:::solution
The front gain is one.
:::
:::

:::exercise Side {level=1 check="0.5"}
Enter ideal directional gain at 90 degrees.
:::solution
The zero cosine leaves one half.
:::
:::

:::exercise Rear {level=1 check="0"}
Enter ideal directional gain at 180 degrees.
:::solution
The cosine is negative one, giving zero.
:::
:::

:::exercise Move closer {level=2 check="4"}
At 25 cm on axis, find the pressure factor relative to one metre.
:::solution
Divide 100 by 25 for four.
:::
:::

:::exercise Compare {level=2 check="2"}
Both sources are one metre away. Target is on axis and spill at 90 degrees. Find the amplitude ratio.
:::solution
One divided by one half is two.
:::
:::

:::exercise Rear sound {level=2}
Why might a fan still appear when placed behind a real cardioid?
:::solution
Reflections enter from other directions, and the rear response may be nonzero at some frequencies.
:::
:::

:::exercise Equal gains {level=3}
Spill is at 90 degrees. The axis is at 45 degrees. What target distance gives an amplitude ratio of five under the model assumptions?
:::hint
Compare the two angles relative to the axis.
:::
:::solution
Both directional gains are equal, so $100/d=5$. The target must be 20 cm away.
:::
:::

:::exercise A fair test {level=3}
You halve the target distance and lower the preamp gain until the target returns to its previous level. Predict the change in the fixed spill signal.
:::hint
Separate acoustic gain from electrical gain.
:::
:::solution
The target initially doubles, so halve preamp gain in amplitude. The unchanged spill at the microphone now records about 6.02 dB lower.
:::
:::
