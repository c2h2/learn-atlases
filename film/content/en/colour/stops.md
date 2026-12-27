Two frames show a pleasing mid-grey pier plank and an apparently white beacon. In one frame the lamp glass still contains a faint ring. In the other every part of the glass has the same value. A grey reference helps us compare the exposures, but the ring asks a second question. How many doublings fit between that grey and the point at which this particular stage stops recording differences?

## Place the grey reference {#section-1}

::: definition Scene-referred value {#stops-1}
A **scene-referred** representation relates a number to light in the scene under a defined convention. This model uses linear values and assigns the reference grey $G_0=0.18$ at zero exposure offset. A value above one is allowed. The displayed patch depends on a later mapping from scene values to screen light.
:::

::: definition Highlight headroom {#stops-2}
Choose a positive clipping threshold $W$ for the stage being tested. The **headroom** above a grey value $G$ is the number of stops from that value to $W$. Positive headroom leaves space for brighter details. Negative headroom means the proposed grey itself exceeds the threshold. We calculate it from the value before clipping.
:::

::: theorem One stop spent removes one stop of margin {#stops-3}
At exposure offset $x$ stops, $G=0.18\,2^x$ and $H=\log_2(W/G)=\log_2(W/0.18)-x$. The reference reaches the threshold at $x=\log_2(W/0.18)$.
:::

::: proof
Suppose we can increase the proposed grey by another $H$ stops before reaching the limit. Then $G2^H=W$. Divide by $G$ and take a base-two logarithm. Substituting the current grey splits the logarithm into the fixed distance above the reference and the offset already used. In this model the slope is minus one on a plot of headroom against exposure measured in stops.
:::

::: example Read the initial ladder {#ex-stops-1}
At $x=1$ and $W=2$, where is the grey and how much room remains?
::: solution
Grey doubles to 0.36. The ratio $2/0.36\approx5.556$ represents about 2.474 stops. The absolute threshold lies about 3.474 stops above the original 0.18 reference. Distinguish the current margin from the fixed position of that threshold.
:::
:::

::: widget stops
offset: 1
white: 2
caption: Keep the threshold at two and move exposure from one to two stops. Predict the two quantities that change and the one that stays fixed. Now double the threshold to four and compare the remaining margin with the starting result. Try an offset of four at threshold two to find a negative reading.
:::

## Budget for the brightest important detail {#section-2}

::: example A ring three stops above grey {#ex-stops-2}
A painted glass detail is eight times as bright as the reference card. The threshold is 2 and grey is at 0.36. Does the detail fit?
::: solution
Its scene value would be $8(0.36)=2.88$. It exceeds the limit by $\log_2(2.88/2)\approx0.526$ stop. Reduce the original offset from one stop to at most 0.474 stop. In half-stop increments choose zero for a small reserve.
:::
:::

::: example A specified safety margin {#ex-stops-3}
A second test calls for four stops above grey and an additional half stop of reserve. What ceiling is necessary at the zero reference?
::: solution
The requirement is $W\geq0.18\,2^{4.5}\approx4.073$. A ceiling of four falls slightly short. Choosing 4.5 from the lab settings gives more than the requested reserve. Changing the threshold tests this proposed specification. A previously clipped source has already lost the difference.
:::
:::

::: example One channel reaches the top first {#ex-stops-4}
At a common threshold of 2, a lamp has linear RGB $(2.2,1.5,0.4)$. What adjustment preserves all three channels in a fresh exposure?
::: solution
The red channel sets the limit. Use a gain no greater than $2/2.2\approx0.9091$, or an offset no greater than $-0.138$ stop. An average of the three channels could lie well below the ceiling while red alone clips.
:::
:::

## Check where the data stops {#section-3}

::: application A practical bracket
Make versions at offsets of minus one, zero and plus one. Use the same viewing transform for all three. At the grey card, lamp centre and etched ring record the linear channel values before and after the clipping stage. Look for a pair of neighbouring samples that move together until one flattens. Then inspect the dark wood texture. Lower exposure that saves the ring can make weak shadow differences harder to distinguish.
:::

::: warning Headroom above grey is only one side
A full dynamic range measurement needs a lower usable limit and a noise criterion. This lab sets neither. Its ceiling is an explicit teaching parameter and the grey patches are normalised for display. Reading a patch on the screen as a percentage of scene light would silently combine two different scales.
:::

::: history A shared colour workflow (2015)
The Academy launched ACES 1.0 for production and archiving. Retaining the meaning of a scene value across departments is a different task from choosing a look for a particular display. See [The launch of ACES](https://www.oscars.org/news/academy-launches-aces-global-digital-production-and-archiving-standard).
:::

::: quiz
Which change preserves headroom in this model?

- [ ] Raise exposure by one stop alone
- [x] Double the threshold while raising exposure by one stop
- [ ] Halve the threshold alone
::: solution
Doubling both $W$ and $G$ leaves their ratio unchanged.
:::
:::

Find where the bright signal occurs across a picture in [[colour/scopes]].

::: summary
- Declare the grey reference and threshold.
- Measure room as a logarithm of a ratio.
- Inspect individual channels and shadow costs.
- Distinguish scene limits from the preview.
:::

## Exercises {#exercises}

::: exercise {#try-stops-1 level=1 check="18/25"}
Starting at 0.18, find grey after plus two stops.
::: solution
Multiply $0.18(4)=0.72$.
:::
:::

::: exercise {#try-stops-2 level=1 check="3"}
Find headroom in stops above grey 0.25 for ceiling 2.
::: solution
The ratio is eight, so headroom is three stops.
:::
:::

::: exercise {#try-stops-3 level=1 check="-1"}
Grey would be 2 with a threshold of 1. Find the signed margin in stops.
::: solution
The ratio is 0.5 and $\log_2(0.5)=-1$.
:::
:::

::: exercise {#try-stops-4 level=2}
How much headroom remains after an exposure increase of 1.5 stops from a setting with 3.25 stops available?
::: solution
Subtract the offset to get $3.25-1.5=1.75$ stops.
:::
:::

::: exercise {#try-stops-5 level=2}
A grey card is at 0.18 and a lamp at 1.44. Find their separation and assess a ceiling of 1.
::: solution
The ratio is eight or three stops. The lamp exceeds the ceiling. Lowering by one stop gives 0.09 and 0.72 and preserves the ratio.
:::
:::

::: exercise {#try-stops-6 level=2}
A threshold rises from 2 to 3 at fixed exposure. Find the extra margin.
::: solution
The increase is $\log_2(3/2)\approx0.585$ stop. An additive unit of scene value has no fixed stop equivalent.
:::
:::

::: exercise {#try-stops-7 level=3}
The brightest lamp is 16 times grey. Keep it half a stop below ceiling 2. Find the maximum grey and corresponding offset from 0.18.
::: hint
Reserve the half stop before dividing by the lamp ratio.
:::
::: solution
Require $16G\leq2/\sqrt2$. Thus $G\leq0.08839$ and $x\leq\log_2(0.08839/0.18)\approx-1.026$. A half-stop grid requires at most minus 1.5 stops.
:::
:::

::: exercise {#try-stops-8 level=3}
A monitor shows flat white while two source samples differ at 1.1 and 1.3. Can lowering the grade reveal detail? How does the answer change if both are stored as one?
::: hint
Identify the first stage that merged the two values.
:::
::: solution
Distinct source samples can be scaled down before the display limit, for example to 0.55 and 0.65. If both were stored as one, the recorded difference is lost. Applying the same grade to both cannot recover it.
:::
:::
