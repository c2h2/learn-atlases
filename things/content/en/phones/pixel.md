A yellow square on a phone looks solid at arm’s length. Magnify a simple RGB panel and the square breaks into bright red and green stripes beside dark blue ones. No little yellow lamp appears. To explain the observation, we need to follow the light from a coloured subpixel to the eye, then work backwards from a colour code to the light the display should produce.

## Making colour with neighbouring lights

:::definition Additive colour
In **additive colour mixing**, light from several sources reaches the eye together. A display uses red, green and blue primaries. A **subpixel** is a separately controlled part of the picture that supplies one of those primaries. A panel can create the light directly or control how much light passes through a colour filter.
:::

In ordinary daylight vision, three classes of cone cells have broad, overlapping sensitivities to wavelength. Different mixtures of wavelengths can therefore produce similar responses in those cells. When the eye can no longer resolve the individual stripes, suitable red and green light together can look yellow. The spectrum still carries the contributions from the two primaries.

:::example Reading a yellow code
Which three 8-bit channel values give the sRGB colour written as #FFFF00?
:::solution
Read pairs from left to right in red, green and blue order. In hexadecimal, FF means $15(16)+15=255$, the maximum code. The triple is $(255,255,0)$. Both red and green are fully on while the blue contribution is zero.
:::
:::

## From a code to a light level

:::definition Relative luminance
The **relative luminance** $Y$ of an sRGB colour is the ratio of its luminance to that of reference white. It ranges from zero to one for the colours in the experiment. It is a weighted photometric quantity. How bright a patch feels to a viewer also depends on their adaptation and on the surrounding colours.
:::

An 8-bit channel stores a code $C$ between 0 and 255. Divide by 255 to get $s$. The sRGB encoding devotes many code steps to darker tones. To combine actual light contributions, first recover a linear value $L$ for each channel using the sRGB decoding rule.

$$
L(s)=\begin{cases}s/12.92,&s\le0.04045,\\ ((s+0.055)/1.055)^{2.4},&s>0.04045.\end{cases}
$$

:::theorem Adding the luminance contributions
For decoded sRGB values $R,G,B$, use $Y=0.2126R+0.7152G+0.0722B$. The coefficients belong to the specified sRGB primaries and reference white.
:::

:::proof
Luminance adds when independent light sources are superposed. Each linear channel scales its primary’s contribution by the corresponding fraction. The standard full-strength contributions sum to one, giving $Y=1$ for white. Setting all three linear channels to a common level $L$ therefore gives $Y=L$ for a neutral grey.
:::

:::example Halfway along the slider
How much relative luminance does grey $(128,128,128)$ produce?
:::solution
Normalise to $128/255\simeq0.502$. The upper branch gives $L\simeq0.216$. Since all three channels match, the patch has about 21.6% of reference white’s luminance.
:::
:::

:::widget pixel
title: How can three tiny lights make yellow?
red: 245
green: 195
blue: 40
caption: Set all three sliders to 128 and press Compare. Move all three to 188, then check whether the luminance is nearer to half or three quarters of white. Finish by trying pure red, pure green and their yellow combination.
:::

:::example Which primary contributes most?
Compare full green $(0,255,0)$ with full red $(255,0,0)$ and yellow $(255,255,0)$.
:::solution
The endpoints decode to zero and one. Green gives 71.52% and red gives 21.26%. Together they give 92.78%. The small missing contribution to white is exactly the blue coefficient in this calculation.
:::
:::

:::example Checking a mixed colour
Restore the original settings $(245,195,40)$. Which term contributes most to luminance?
:::solution
The decoded channels are approximately $(0.913,0.546,0.021)$. Their weighted contributions are about 0.194, 0.390 and 0.002. Green contributes the most, even though red has the highest input code. The total is about 58.6% of white.
:::
:::

:::warning What the enlarged diagram represents
The three rectangles illustrate independent channels. Real subpixels can have different shapes, areas and arrangements. The combined patch uses a browser sRGB colour. Screen settings, reflections and viewing angle can affect the light reaching you. The calculation predicts a relative value without measuring the actual panel.
:::

:::quiz
Two greys have all their codes at 128 and 188 respectively. Which has about half the luminance of white?
- [ ] The one at 128
- [x] The one at 188
- [ ] Both have the same luminance.
:::solution
The sRGB decoding rule gives about 0.503 for code 188 and 0.216 for code 128.
:::
:::

:::history A projected colour image (1861)
James Clerk Maxwell demonstrated additive colour using three photographs of a ribbon taken by Thomas Sutton through different filters. Superimposing coloured projections demonstrated a principle used in displays. The projections overlapped in space. A display can achieve a related effect by placing the sources too close together for the eye to resolve.
:::

## Where this leads

A picture can turn when you rotate the phone. Find the sensor behind that change in [[phones/tilt]].

:::summary
- Small red and green sources can combine into the appearance of yellow.
- Decode sRGB before adding light contributions.
- A neutral grey’s relative luminance equals its common linear channel value.
:::

## Exercises

:::exercise {level=1 check="255"}
Give the highest decimal code of an unsigned 8-bit colour channel.
:::solution
There are $2^8$ levels starting at zero, so the largest is 255.
:::
:::

:::exercise {level=1 check="0"}
What is the green code in #FF00FF?
:::solution
The middle pair is 00, so the green code is zero.
:::
:::

:::exercise {level=1 check="1"}
The three linear sRGB values are one. Give relative luminance on the scale from zero to one.
:::solution
The weights sum to $0.2126+0.7152+0.0722=1$.
:::
:::

:::exercise {level=2}
Find the luminance of cyan $(0,255,255)$ as a percentage of white.
:::solution
Full green plus full blue gives $0.7152+0.0722=0.7874$, or 78.74%.
:::
:::

:::exercise {level=2}
Use the lower branch of the sRGB rule to decode an 8-bit value of 5.
:::solution
Since $5/255\simeq0.0196$, divide by 12.92 to obtain about 0.00152.
:::
:::

:::exercise {level=2}
Red and green each have a linear value of 0.5 and blue is zero. Find relative luminance.
:::solution
The weighted sum is $0.5(0.2126+0.7152)=0.4639$.
:::
:::

:::exercise {level=3}
Estimate the neutral 8-bit code giving exactly half of white’s luminance before rounding.
:::hint
Each linear channel has the same value as the target luminance.
:::
:::solution
For a grey set $L=0.5$ and invert the upper branch. The code is $255[1.055(0.5)^{1/2.4}-0.055]\simeq187.5$, which rounds to 188.
:::
:::

:::exercise {level=3}
A red source contributes 0.2126 of white at full strength. How much linear green would give the same luminance? Would the colours match?
:::hint
Compare the two coefficients and separate hue from luminance.
:::
:::solution
Solve $0.7152G=0.2126$ to get $G\simeq0.297$. Matching this weighted sum leaves the cone responses free to differ, so the red and green patches can have different hues.
:::
:::
