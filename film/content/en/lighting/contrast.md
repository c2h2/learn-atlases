A lighting note for the cart says “three to one”. On the next setup a colleague lights two grey cards until the bright one receives three times the light of the dark one. The picture looks flatter than the first take. The original note described two isolated lamps. The new measurement described two surfaces under all the lamps together. Recover the missing information and write a note somebody else can reproduce.

## Give each reading a location {#section-1}

::: definition Key contribution {#contrast-1}
The **key** establishes a dominant direction. Call its illuminance at a chosen bright mark $K$ lux when measured alone. The simplified setup puts the second mark in complete shadow from the key. This could be achieved by a flag whose edge falls between two adjacent test cards.
:::

::: definition Shared fill {#contrast-2}
The **fill** contributes $F$ lux to both marks, with $F>0$. Read it separately with the key off. This model includes any constant equal ambient contribution in the fill. The two cards have the same diffuse reflectance, and the measurements use the same orientation.
:::

::: theorem Contrast between the marks {#contrast-3}
The ratio of the isolated contributions is $K/F$. With both lamps on, the bright-to-shade ratio is $R=(K+F)/F=1+K/F$. The separation in exposure stops is $\log_2 R$.
:::

::: proof
Illuminances from independent lamps add at each point. The bright card receives both terms, while the shaded card receives only $F$. Divide their totals by the shaded reading. The shared fill contributes exactly one unit to the bright numerator after normalisation. To express the result in stops, solve $2^s=R$ for $s$. A common exposure multiplier would cancel in the ratio.
:::

::: example Two meanings of three to one {#ex-contrast-1}
The key alone measures 300 lx and the fill alone measures 100 lx. What should the two cards read when both lamps are on?
::: solution
The cards read 400 and 100 lx. The isolated contributions are three to one, while the cards are four to one or two stops apart. Setting the cards to three to one instead would need only 200 lx of key for that same fill.
:::
:::

::: widget contrast
key: 300
fill: 100
caption: Begin with the 300 lx key and 100 lx fill. Double the fill while holding the key fixed. Predict which side changes by a full stop. Now double the key as well. Compare with the starting setup and look for a ratio that has returned despite a change in both readings.
:::

## Preserve a chosen tone {#section-2}

::: example Lift the shadow while holding the top {#ex-contrast-2}
Keep the bright reading at 400 lx and reduce the separation to one stop. Find the new settings.
::: solution
One stop corresponds to a factor of two. The shaded side should receive $400/2=200$ lx. Supply that much fill and reduce key to $400-200=200$ lx. The total at the bright card stays constant.
:::
:::

::: example Detect leaking key {#ex-contrast-3}
A flag misses part of the shaded card and ten percent of a 300 lx key reaches it. Fill is 100 lx. How much contrast remains?
::: solution
The bright side stays at 400 lx. Shade rises to $100+30=130$ lx, leaving $400/130\approx3.08$ or about 1.62 stops. Measure at both positions with the fill off to distinguish this from extra fill.
:::
:::

::: example Different paint on the two sides {#ex-contrast-4}
Two matte panels receive 400 and 100 lx. The brighter one reflects 20 percent and the darker one 40 percent. Estimate the reflected brightness ratio under a diffuse model.
::: solution
For the same viewing geometry use illuminance times reflectance. The ratio is $400(0.2)/(100(0.4))=2$. The paint has reduced a two-stop illumination difference to a one-stop reflected difference.
:::
:::

## Make an exposure record for the next angle {#section-3}

::: application A four-pass lighting test
At the cart's pause, photograph both cards with the working lights off, fill alone, key alone and both together. Keep the exposure manual. Subtract the first reading once from each isolated reading to estimate the lamp contributions. Put the constant ambient term back once when predicting the combined result. Record the flag position and return the actual brass cart. Check whether the reflected strip on its housing hides the latch.
:::

::: warning A black patch needs a floor check
Near zero fill the ratio can grow very large. If a meter cannot resolve a low reading, quote a bound based on its sensitivity. A black preview pixel may come from a display curve or from clipping. Inspect the underlying signal before treating it as zero incident light.
:::

::: history A meter with a name
[Sekonic’s company history](https://sekonic.com/about-us/) traces its beginnings to 1951 and identifies the P-1 as its first branded exposure meter. A useful lighting record also describes where the meter stood and which lamps were active.
:::

::: quiz
If key and fill are equal under the shared-fill model, what is the contrast between cards?

- [ ] One to one
- [x] Two to one
- [ ] Three to one
::: solution
The bright card receives two equal contributions and the shaded card receives one.
:::
:::

If the lamps differ in colour, use [[lighting/balance]] to plan a separate comparison.

::: summary
- Name the two quantities in a ratio.
- Add every contribution at each surface before dividing.
- Verify the real materials after measuring matching cards.
:::

## Exercises {#exercises}

::: exercise {#try-contrast-1 level=1 check="5"}
A key supplies 400 lx and a shared fill 100 lx. Find the bright-to-shade ratio.
::: solution
Use $(400+100)/100=5$.
:::
:::

::: exercise {#try-contrast-2 level=1 check="3"}
Two cards read 800 and 100 lx. How many stops separate them?
::: solution
Their ratio is eight, equal to $2^3$. The difference is three stops.
:::
:::

::: exercise {#try-contrast-3 level=1 check="150"}
Bright and shaded cards read 225 and 75 lx with shared fill. Find key alone in lux.
::: solution
Subtract $225-75=150$ lx.
:::
:::

::: exercise {#try-contrast-4 level=2}
Find the shared fill needed for a ratio of five with 600 lx key.
::: solution
Solve $1+600/F=5$ to obtain 150 lx.
:::
:::

::: exercise {#try-contrast-5 level=2}
A 200 lx key and 200 lx fill both double. What happens to each card and to the ratio?
::: solution
The cards change from 400 and 200 lx to 800 and 400 lx. Each gains one stop. Their ratio remains two.
:::
:::

::: exercise {#try-contrast-6 level=2}
All lamps off gives 20 lx. Key alone reads 220 lx and fill alone 80 lx at the bright mark. Predict the combined reading.
::: solution
The isolated readings each include ambient. Add them and subtract the extra copy of 20 to get 280 lx.
:::
:::

::: exercise {#try-contrast-7 level=3}
A quarter of the key reaches shade. Can any finite positive key with positive shared fill produce a ratio of four?
::: hint
Write the ratio with leakage in the denominator.
:::
::: solution
Setting $(K+F)/(0.25K+F)=4$ gives $K+F=K+4F$, requiring $F=0$. Positive fill keeps the ratio below four. Improve the flag if four is essential.
:::
:::

::: exercise {#try-contrast-8 level=3}
Keep a 600 lx bright side and target a 1.5-stop difference. What key and shared fill do you need before rounding?
::: hint
Convert the separation to a factor first.
:::
::: solution
The factor is $2^{1.5}\approx2.828$. Set fill to $600/2^{1.5}\approx212.13$ lx and key to about 387.87 lx. Measure again after rounding fixture settings.
:::
:::
