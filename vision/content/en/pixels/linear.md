A thumbnail generator reduces a black and white checkerboard to one uniform patch. It averages the byte codes and returns a grey near 128. On the same display, a second program returns a much lighter grey near 188. Both programs used exactly half black and half white. Deciding which result to keep requires a statement of what the thumbnail should preserve.

## The quantities behind the numbers

:::definition Linear light
A **linear-light value** is proportional to a specified light quantity. In this lesson black is zero and reference white is one. Doubling a light value doubles that quantity within the model’s range. For a neutral grey on an ideal sRGB display, all three decoded channels are equal and their common value is the relative luminance.
:::

:::definition sRGB decoding
Let $c$ be the stored byte divided by 255. The **sRGB decoding function** converts this normalised code to a linear channel value. The low branch is a straight line near black and the high branch is a power with an offset.
:::

$$
D(c)=\begin{cases}c/12.92 & c\le 0.04045,\\[5pt] \left(\frac{c+0.055}{1.055}\right)^{2.4} & c>0.04045.\end{cases}
$$

To encode a linear channel $L$ again, use $E(L)=12.92L$ for $L\leq0.0031308$. Above this breakpoint use $E(L)=1.055L^{1/2.4}-0.055$. These are the conventional rounded breakpoints. Keep floating-point values through the calculation, multiply the final result by 255 and round once for byte output.

:::example Middle code
How much relative luminance does the exact normalised code 0.5 represent?
:::solution
Use the upper branch. Raising $0.555/1.055$ to power 2.4 gives about 0.21404. The nearest byte 128 has normalised code $128/255$ and decodes to about 0.21586. Keep these two inputs distinct when comparing calculations.
:::
:::

:::example A faint grey
Which branch applies to byte 8 and what is the result?
:::solution
The code $8/255\approx0.03137$ lies below the breakpoint. Dividing by 12.92 gives approximately 0.00243. Doubling the result and re-encoding crosses the breakpoint, so simply doubling the byte need not be exact.
:::
:::

## The area represented by one output pixel

:::theorem Preserving mean light
Suppose two uniform grey regions occupy fractions $1-a$ and $a$ of a destination pixel’s footprint. A grey reproducing the mean light has code $E((1-a)D(c_1)+aD(c_2))$.
:::

:::proof
Give the footprint area $A$. The two regions contribute $A(1-a)D(c_1)$ and $AaD(c_2)$ to the integral of relative luminance over the footprint. Divide their sum by $A$ to obtain the required uniform value. Encoding at the end selects a display code that delivers it, up to storage precision.
:::

:::example A thumbnail of the board
Take equal areas of black and white. How much light is lost by averaging codes directly?
:::solution
The target is 0.5. Averaging codes gives 0.5 as a code, which emits about 0.214. The shortfall relative to the target is $(0.5-0.214)/0.5\approx57.2\%$. Encoding the target gives $255E(0.5)\approx187.52$, rounded to 188.
:::
:::

:::widget linear
title: Mixing two greys
dark: 0
light: 255
share: 50
caption: Compare the lower patches to the fine pattern above. Reduce the white share to 25 percent. Predict the linear mean before reading it. Then make both inputs dark enough to fall on the straight segment, using bytes 2 and 10. Compare numerical outputs even if the screen makes the patches hard to distinguish.
:::

:::example Averaging inside the toe
Why do the last two lab results agree when the inputs are 2 and 10?
:::solution
Both normalised codes are below 0.04045. Decoding divides each by the same constant and their weighted mean stays on the linear branch. Multiplication by 12.92 cancels the division. The answer is the weighted code average for every share.
:::
:::

The same accounting applies independently to red, green and blue when downsampling colour images in a common RGB space. To make a grey that preserves relative luminance for sRGB primaries, first decode all channels and combine them with weights 0.2126, 0.7152 and 0.0722. Encode the resulting single luminance as a neutral grey. A plain arithmetic average of the three channel codes answers a different question.

:::warning Check the transfer function
A raw sensor array may already be proportional to exposure after black-level correction. Other display formats can have different transfer functions. Applying the sRGB formula to every file, or applying it twice to an already decoded image, changes the physical meaning of a mean. Real ambient light and panel settings also influence what you see.
:::

:::history Specifying a common colour space
The 1996 sRGB proposal gave systems a common interpretation for exchanged RGB codes. The [W3C relative luminance definition](https://www.w3.org/TR/WCAG22/#dfn-relative-luminance) lists the decoding branches and weights used above.
:::

:::quiz
Which operation preserves the mean modelled light of a grey tile?
- [x] Decode, average, encode
- [ ] Encode twice and average
- [ ] Select the most frequent code
:::solution
Contributions add in the linear domain. The final encoding translates the result into display units.
:::
:::

## Where this leads

Compare a distribution of such values in [[colour/histogram]] and test edge coverage in [[colour/alpha]].

:::summary
- State whether the values represent linear light or display codes.
- Decode before computing an area-weighted mean light.
- Retain precision until the final storage step.
:::

## Exercises

:::exercise {level=1 check="0.25"}
One white square and three black squares have equal area. Give the mean relative luminance.
:::solution
Only white contributes, so $1/4=0.25$.
:::
:::

:::exercise {level=1 check="188"}
Give the nearest byte to the encoded value for half reference luminance.
:::solution
The upper encoding branch gives $255E(0.5)\approx187.52$, rounded to 188.
:::
:::

:::exercise {level=1 check="6"}
Average bytes 4 and 8 equally in linear light and encode again. Give the byte.
:::solution
The entire interval lies on the straight branch, giving $(4+8)/2=6$.
:::
:::

:::exercise {level=2}
Which is brighter in the model, a fully saturated green primary or an equally saturated red primary at maximum code?
:::solution
The respective linear luminances are 0.7152 and 0.2126. The green primary contributes about 3.36 times as much luminance.
:::
:::

:::exercise {level=2}
Estimate the byte for a black and white pattern with 25 percent white.
:::solution
Use $255(1.055(0.25)^{1/2.4}-0.055)\approx136.96$. Round to 137.
:::
:::

:::exercise {level=2}
Why should an ordinary grey tile have equal red, green and blue codes in this display model?
:::solution
Equal decoded channels specify the neutral axis. Each channel uses the same encoding function, so equal inputs give equal codes.
:::
:::

:::exercise {level=3}
On the upper decoding branch, establish the direction of the bias from averaging codes before decoding.
:::hint
Compare the curve with the line joining two points on it.
:::
:::solution
The power 2.4 gives a positive second derivative throughout that interval. The convex graph lies below its chords. Consequently $D((1-a)c_1+ac_2)\leq(1-a)D(c_1)+aD(c_2)$, so the result is too dark for distinct codes and positive shares.
:::
:::

:::exercise {level=3}
Two linear grey values are 0.1 and 0.7. What share of the brighter value reproduces a target code of exactly 0.5?
:::hint
Convert the target before solving for area.
:::
:::solution
The target light is $D(0.5)\approx0.21404$. Solving $0.1+0.6a=0.21404$ gives $a\approx0.1901$, about 19 percent.
:::
:::
