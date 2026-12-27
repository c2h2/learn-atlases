A designer exports an orange disc with a transparent background. Against black, the icon looks plausible. On a pale page a dark fringe appears where the disc should fade smoothly into the background. One possible cause is hidden in the numbers stored at a half-covered pixel. Did the file store the orange itself, or the contribution of orange after accounting for coverage?

## Read four numbers together

:::definition Straight alpha
A pixel with **straight alpha** stores a colour vector $C=(R,G,B)$ and a separate opacity $a$ between zero and one. Over an opaque background $D$, a source-over operation produces $aC+(1-a)D$. Alpha zero leaves the background visible. Alpha one covers it completely.
:::

:::definition Premultiplied alpha
A **premultiplied** pixel stores $(P,a)$ with $P=aC$. Its first three components already include the opacity factor. For $a>0$, division by $a$ recovers straight colour. At $a=0$ every finite straight colour maps to the same zero contribution and the inverse is undefined.
:::

:::example Reading a half-covered pixel
A pixel has straight linear colour $(1,0.25,0)$ and opacity 0.5. What should the two possible files contain in their colour channels?
:::solution
A straight file retains $(1,0.25,0)$. A premultiplied file stores $(0.5,0.125,0)$. Both carry 0.5 in the opacity channel. Channel count alone cannot identify the convention.
:::
:::

A composite may itself need a transparent background. Consider two layers in front of an as yet unknown opaque colour. We want to merge the layers now and choose the final background later. The merged pixel must give the same result for every possible final background. This requirement determines both the new colour contribution and the new alpha.

:::theorem Source over a translucent layer
Let the two premultiplied colours be $P_f=aF$ and $P_b=bB$. Putting the first over the second gives $P=P_f+(1-a)P_b$ and opacity $A=a+(1-a)b$.
:::

:::proof
Place an opaque surface $D$ behind the pair. The back layer contributes $P_b+(1-b)D$ over that surface. Applying the front layer gives $P_f+(1-a)P_b+(1-a)(1-b)D$. Compare this with $P+(1-A)D$. The coefficient of $D$ fixes $1-A=(1-a)(1-b)$. The remaining terms give the combined premultiplied colour.
:::

## Order, overlap and a fringe

:::example Orange over blue
Use $F=(1,0.25,0)$ at opacity 0.6 over $B=(0.02,0.28,1)$ at opacity 0.8. Find the merged opacity and contribution.
:::solution
The surviving blue weight is $0.4(0.8)=0.32$. Thus $A=0.92$ and $P=0.6F+0.32B=(0.6064,0.2396,0.32)$. The checkerboard behind the two layers still contributes eight percent of its linear value.
:::
:::

:::widget alpha
title: Layer order and coverage
front: 60
back: 80
reverse: 0
caption: The left panel uses each opacity once. The right multiplies each layer’s colour by its opacity twice. Save the initial overlap and reverse the order. Compare the opacity and red component. Then set both opacities to zero and explain the missing straight-colour reading.
:::

:::example Swapping the layers
What happens to the red contribution when blue moves in front at the initial settings?
:::solution
Blue now contributes $0.8(0.02)=0.016$ in red. Orange contributes only $0.2(0.6)(1)=0.12$. The sum is 0.136. The combined opacity remains $1-0.2(0.4)=0.92$ because multiplication of transmittances is symmetric.
:::
:::

:::example A dark edge over white
A white foreground of opacity 0.5 lies over white. Its stored premultiplied channel is 0.5. What does treating it as straight produce?
:::solution
The incorrect formula gives $0.5(0.5)+0.5(1)=0.75$. Correctly adding the contribution gives $0.5+0.5(1)=1$. The deficit is largest at intermediate opacity, explaining why the opaque centre can look fine.
:::
:::

Interpolation is another place where the representation matters. Suppose the edge lies between opaque orange and fully transparent blue. The hidden blue should contribute no light to a reduced pixel. Averaging straight colours before averaging coverage introduces blue into the edge. Averaging premultiplied channels and alpha separately preserves the actual contributions. Keep the colours linear during this operation when the intended average represents light.

A useful diagnostic places the same edge on three opaque backgrounds, black, mid-grey and white. The difference between two resulting linear channels should equal the background difference multiplied by the uncovered fraction. This tests the opacity path independently of the foreground contribution. Then compare the black-background result with the expected premultiplied colour. A wrong foreground multiplier can pass the first test and fail the second, which is why one background alone gives weak evidence.

:::warning Coverage is a model
The source-over rule treats each pixel as a layer with uniform effective opacity. If two geometric shapes cover exactly the same half of a pixel, their true union covers one half. Two independent half-opacity layers give three quarters by the rule. Subpixel geometry can therefore require sampling the shapes together before resolving the pixel.
:::

:::history Compositing digital images (1984)
Porter and Duff described a family of operations for combining image layers with partial coverage. The [W3C compositing specification](https://www.w3.org/TR/compositing-1/) gives the source-over operation alongside other choices for combining coverage.
:::

:::quiz
What is lost when converting a fully transparent straight pixel to premultiplied form?
- [ ] Its opacity
- [ ] Its visible contribution over black
- [x] Its hidden straight colour
:::solution
Every colour multiplied by zero yields the same zero vector.
:::
:::

## Where this leads

Apply the same reasoning to weighted neighbourhoods in [[filters/kernel]] and [[cameras/resample]].

:::summary
- Identify how alpha is stored before combining channels.
- Layer order affects colour even when combined opacity stays fixed.
- Average contributions when filtering translucent edges.
:::

## Exercises

:::exercise {level=1 check="0.75"}
Two layers each have opacity 0.5. Find their combined source-over opacity.
:::solution
Compute $1-(1-0.5)^2=0.75$.
:::
:::

:::exercise {level=1 check="0.2"}
A straight blue component is 0.8 with alpha 0.25. Give its premultiplied value.
:::solution
Multiply $0.8(0.25)=0.2$.
:::
:::

:::exercise {level=1 check="0.6"}
A premultiplied red component is 0.3 with alpha 0.5. Recover straight red.
:::solution
Division gives $0.3/0.5=0.6$.
:::
:::

:::exercise {level=2}
An opaque layer lies behind a translucent source. What is the final opacity?
:::solution
With $b=1$, the combined opacity is $a+1-a=1$ for every source.
:::
:::

:::exercise {level=2}
Average an opaque red and a transparent blue pixel using premultiplied channels. Recover straight colour.
:::solution
The contributions average to $(0.5,0,0)$ and opacity to 0.5. Division yields pure red $(1,0,0)$.
:::
:::

:::exercise {level=2}
For the initial orange-over-blue setting, recover the straight blue component of the overlap.
:::solution
Divide the blue contribution 0.32 by opacity 0.92 to obtain approximately 0.348.
:::
:::

:::exercise {level=3}
Show that interchanging two layers changes the premultiplied result by $ab(F-B)$ when subtracting the reversed result from the original.
:::hint
Use the two source-over expressions.
:::
:::solution
Expand $aF+(1-a)bB-bB-(1-b)aF$. The independent terms cancel, leaving $abF-abB$. Order is immaterial when the colours agree or one opacity is zero.
:::
:::

:::exercise {level=3}
At what opacity does double multiplication darken a unit white channel most, and by how much?
:::hint
Compare the correct and incorrect foreground terms.
:::
:::solution
The missing contribution is $a-a^2=1/4-(a-1/2)^2$. It is largest at $a=1/2$, with deficit one quarter in linear units.
:::
:::
