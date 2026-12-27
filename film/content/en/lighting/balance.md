The pier should feel cool at dusk. The cart carries a warm light whose colour needs to remain recognisable after the transfer to the beacon. Put a white card under the sky, another in the lamp pool, and a third where the two overlap. A single camera balance can neutralise one selected card. Before trying to make all three white, decide which difference tells the audience something about the scene.

## Read the scale in the right direction {#section-1}

::: definition Colour temperature {#balance-1}
A glowing ideal black body changes colour with its thermodynamic temperature in kelvins. For sources whose chromaticities lie near that sequence, **correlated colour temperature** provides a useful comparison to it. In our exercise a 3200 K source looks warmer than a 5600 K source when viewed under the same adaptation.
:::

::: definition Reciprocal temperature {#balance-2}
For temperature $T$ in kelvins define $m(T)=10^6/T$ in mired, or reciprocal megakelvins. Let $S$ be the source temperature and $W$ the camera white setting. The lab reports $\Delta=m(S)-m(W)$. A positive result places the source on the warm side of the chosen white.
:::

::: theorem Equal kelvin changes have unequal effects on the scale {#balance-3}
Raising temperature from $T$ to $T+h$, for $h>0$, decreases the reciprocal reading by $10^6 h/(T(T+h))$. The same kelvin increment therefore moves the scale farther at lower temperatures.
:::

::: proof
Subtract $10^6/(T+h)$ from $10^6/T$. The common denominator is $T(T+h)$ and the numerator simplifies to $10^6h$. Increasing the starting temperature enlarges both factors in the denominator while leaving the numerator fixed. This is an exact statement about the reciprocal scale. Human colour discrimination also depends on adaptation, brightness and the surrounding colours.
:::

::: example The lamp under a daylight setting {#ex-balance-1}
Calculate the signed reading for a 3200 K light with camera white at 5600 K.
::: solution
The lamp gives 312.5 mired and white gives about 178.57 mired. Subtraction yields $+133.93$ mired. The lamp tends warm. A correction applied to the source to make it approach that white would require a shift of the opposite sign.
:::
:::

::: widget balance
source: 3200
white: 5600
caption: Compare the default with 5600 K source and 3200 K white. Predict the size and sign after exchanging the controls. Then keep the source at 5600 K and move white through 4000, 5600 and 7000 K. Check which direction makes that fixed source look warmer. The strip is a schematic guide.
:::

## Choose a white for the scene {#section-2}

::: example Split the difference {#ex-balance-2}
Find a camera white equally distant in mired from 3200 and 5600 K sources.
::: solution
The midpoint is $(312.5+178.571)/2\approx245.536$ mired. Invert to get about 4073 K. A lab setting of 4100 K is close. The arithmetic mean in kelvins would be 4400 K and would put the sources at unequal reciprocal offsets.
:::
:::

::: example A thousand kelvins twice {#ex-balance-3}
Compare a rise from 3000 to 4000 K with one from 6000 to 7000 K.
::: solution
The first decreases the reading from 333.33 to 250, a drop of 83.33 mired. The second decreases it from 166.67 to 142.86, a drop of 23.81. The same knob travel measured in kelvins can represent quite different adjustments.
:::
:::

::: example A filter estimate {#ex-balance-4}
An idealised correction moves a 4000 K source by $-50$ mired. What is the predicted temperature?
::: solution
The starting reciprocal value is 250. Subtract 50 to get 200 and invert to obtain 5000 K. For a real filter check both its measured colour shift and transmission on the actual light before setting exposure.
:::
:::

## Compare mixed light on the same material {#section-3}

::: application Three cards and a copper strip
Lock the white setting, exposure and viewing transform. Record a neutral card and a copper strip under each light separately, then together. Check where the warm reflection sits on the cart and where it appears on the beacon. If the reflection changes hue across the cut, compare the neutral cards first. A matching neutral with a different copper response suggests the spectra or surrounding reflections deserve attention.
:::

Make a separate note for the moment in shot E when the lamp leaves its housing. If the warm patch on the brass remains unchanged after the light core departs, inspect which light node or layer is still active. A global white adjustment cannot repair a reflection attached to the wrong object.

::: warning Mixed light needs more information
A reciprocal midpoint is a white-setting choice. Predicting the colour of overlapping beams requires their spectral or tristimulus contributions and relative intensities. Sources with the same correlated temperature can differ along a green–magenta direction or in their rendering of pigments. Saturated amber emission may lie far from a meaningful temperature description.
:::

::: history Adjustable soft light (2015)
ARRI introduced its SkyPanel family of soft lights, including versions with adjustable colour. A colour change could now be recorded as a fixture setting alongside placement and intensity. See [The 2015 soft light announcement](https://www.arri.com/en/company/press/press-releases-2015/arri-releases-new-skypanel-family-of-led-soft-lights).
:::

::: quiz
Which setting makes a fixed 4000 K source cooler relative to camera white in this model?

- [ ] Raise white to 6000 K
- [ ] Set white to 4000 K
- [x] Lower white to 3000 K
::: solution
The lower white setting has a higher reciprocal value. Subtracting it gives a negative offset.
:::
:::

Carry the chosen colour relationship into [[lighting/practical]] and check where the light comes from.

::: summary
- Record source and white separately.
- State the order of subtraction.
- Use reciprocal differences to compare shifts.
- Test real coloured materials alongside a neutral.
:::

## Exercises {#exercises}

::: exercise {#try-balance-1 level=1 check="250"}
Convert 4000 K to mired.
::: solution
Divide one million by 4000 to obtain 250.
:::
:::

::: exercise {#try-balance-2 level=1 check="50"}
Find source minus white in mired for a 4000 K source and 5000 K white.
::: solution
The difference is $250-200=50$ mired.
:::
:::

::: exercise {#try-balance-3 level=1 check="8000"}
Convert 125 mired to kelvins.
::: solution
Invert the scale to obtain $10^6/125=8000$ K.
:::
:::

::: exercise {#try-balance-4 level=2}
A 5000 K source should appear 40 mired warmer than the selected white. Find that white.
::: solution
Require $200-m(W)=40$, giving $m(W)=160$. Thus $W=6250$ K.
:::
:::

::: exercise {#try-balance-5 level=2}
A 4000 K source receives shifts of $+20$ and $-70$ mired in the additive model. Find the final temperature.
::: solution
The net shift is $-50$ mired. From 250 the reading moves to 200, giving 5000 K.
:::
:::

::: exercise {#try-balance-6 level=2}
Which white preserves a zero offset for a 6500 K source? What does that imply for a 3200 K lamp?
::: solution
Choose 6500 K. The other source gives $312.5-153.85\approx158.65$ mired on the warm side.
:::
:::

::: exercise {#try-balance-7 level=3}
Derive the reciprocal midpoint white for two positive temperatures $A$ and $B$.
::: hint
Average their reciprocals before inverting.
:::
::: solution
Set $1/W=(1/A+1/B)/2$. Rearranging gives $W=2AB/(A+B)$, their harmonic mean. The million factor cancels.
:::
:::

::: exercise {#try-balance-8 level=3}
Two lamps have matching colour temperature and neutral card readings but render a blue-painted beacon differently. Design a test.
::: hint
Control intensity, geometry and viewing path before comparing materials.
:::
::: solution
Place identical blue samples beside a grey card. Switch one source at a time, match the grey exposure and hold the camera settings fixed. A persistent blue-channel difference warrants examining the source spectra and paint reflectance. A temperature reading alone cannot resolve it.
:::
:::
