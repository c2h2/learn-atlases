Lay the cart over a pale evening sky. The centre of the lamp looks right, yet a thin brown rim follows the glowing edge. Open the cart layer alone and its silhouette looks smooth. Before redrawing that edge, read a single partly covered pixel from the file and find out whether its colour already includes the opacity. This one bookkeeping choice can darken every edge that touches the sky.

## Read colour and coverage together {#section-1}

::: definition Straight colour {#alpha-1}
For one channel let $F$ be the foreground value where the foreground fully covers a sample. In **straight** storage the file keeps $F$ separately from opacity $\alpha$, with $0\leq\alpha\leq1$. We work in linear light. The same calculation can be applied independently to the red, green and blue channels.
:::

::: definition Premultiplied colour {#alpha-2}
In **premultiplied** storage the foreground contribution is $P=\alpha F$. The file still keeps $\alpha$ so that the compositor can attenuate the layers behind it. Under this ordinary coverage model a fully transparent sample carries zero foreground contribution. Interpret separately stored emission according to its own specification.
:::

::: theorem Foreground over an opaque plate {#alpha-3}
For an opaque background of linear value $B$, the composite channel is $C=P+(1-\alpha)B$. Applying opacity twice to the foreground loses $\alpha(1-\alpha)F$ from this result.
:::

::: proof
Divide a pixel into a foreground fraction $\alpha$ with value $F$ and an uncovered fraction $1-\alpha$ with value $B$. Their weighted average is $\alpha F+(1-\alpha)B$. Reading $P$ as if it were straight gives $\alpha P+(1-\alpha)B$. Subtract the second result from the first. The background terms cancel and $(1-\alpha)P=\alpha(1-\alpha)F$ remains. The error can be present on any background even when it is easier to see on one.
:::

::: example An edge at half coverage {#ex-alpha-1}
With foreground 0.8, background 0.2 and opacity 0.5, calculate the stored premultiplied value and both composites.
::: solution
The stored value is $0.5(0.8)=0.4$. The background contributes $0.5(0.2)=0.1$. Correct assembly gives 0.5. Multiplying 0.4 by 0.5 a second time gives only 0.2 from the foreground, so the faulty result is 0.3.
:::
:::

::: widget alpha
alpha: 50
front: 80
back: 20
caption: Hold the foreground at 80 percent and opacity at 50 percent. Sweep the background across its range. Predict which readouts can stay constant. Then try 25, 50 and 75 percent opacity and compare lost light. Use the numeric values for linear comparisons. The display patches illustrate the ordering.
:::

## Test the processing order {#section-2}

::: example Where does the rim become strongest? {#ex-alpha-2}
For a fixed positive $F$, find the opacity giving the largest loss from double multiplication.
::: solution
Complete the square to get $\alpha(1-\alpha)=1/4-(\alpha-1/2)^2$. The largest loss is $F/4$ at half opacity. At both endpoints the loss vanishes. Checking only the solid centre and the fully clear exterior can miss the problem completely.
:::
:::

::: example A foreground grade with an offset {#ex-alpha-3}
A premultiplied sample has $P=0.15$ and $\alpha=0.25$. Add 0.1 to the underlying straight foreground, keeping coverage fixed. What should be stored?
::: solution
Recover $F=0.15/0.25=0.6$. Add the offset and premultiply again to get $0.25(0.7)=0.175$. Adding 0.1 directly to $P$ would give 0.25, an excessive edge lift.
:::
:::

::: example The background is also transparent {#ex-alpha-4}
The front has opacity 0.5 and straight value 0.8. The rear has opacity 0.6 and straight value 0.2. Find the combined opacity and premultiplied channel.
::: solution
The rear contributes $0.6(0.2)=0.12$ before attenuation. The result is $0.4+0.5(0.12)=0.46$ with opacity $0.5+0.5(0.6)=0.8$. Over black the channel reads 0.46. As straight colour it is $0.46/0.8=0.575$.
:::
:::

## Inspect a moving outline {#section-3}

::: application Make a black-and-white test
Composite the same unmodified cart onto solid black and white plates. At one edge pixel record both linear results. On black the value equals $P$. The white result exceeds it by $1-\alpha$. Compare the inferred opacity with the matte channel. Repeat after resizing and on the next frame. A discontinuity suggests an operation that treats colour and coverage differently.
:::

The two-background test has a blind spot. A second multiplication applied only to the foreground darkens the black and white results equally. Their difference still recovers the correct opacity. To expose that fault, compare the black result directly with the stored premultiplied value, or predict it from the colour of a nearby fully opaque patch of the same material.

::: warning Beware division near zero
A tiny premultiplied rounding error becomes large when divided by a tiny opacity. At zero the original straight colour is undetermined from the premultiplied sample. Keep colour associated with opacity during spatial averaging, document the convention at interchange and check that a colour transform leaves the alpha channel alone.
:::

::: history An algebra for layers (1984)
Thomas Porter and Tom Duff described compositing operations for colour and coverage. Specifying how colour relates to alpha is essential when the same layer passes through multiple operations. See [Compositing digital images](https://keithp.com/~keithp/porterduff/p253-porter.pdf).
:::

::: quiz
A premultiplied channel is 0.3 at opacity 0.5. What is its contribution over black?

- [ ] 0.15
- [x] 0.3
- [ ] 0.6
::: solution
The stored value already includes the foreground weight. Black adds zero.
:::
:::

Shape the coverage itself in [[composite/matte]].

::: summary
- Establish the file convention before the first merge.
- Multiply straight colour by opacity once.
- Test intermediate coverage against several backgrounds.
:::

## Exercises {#exercises}

::: exercise {#try-alpha-1 level=1 check="9/50"}
Find the premultiplied value of 0.6 at opacity 0.3.
::: solution
Multiply $0.6(0.3)=0.18$.
:::
:::

::: exercise {#try-alpha-2 level=1 check="7/10"}
A layer has $P=0.2$ and $\alpha=0.5$. Find the result over white of value one.
::: solution
Add $0.2+0.5(1)=0.7$.
:::
:::

::: exercise {#try-alpha-3 level=1 check="4/5"}
Find straight colour from $P=0.32$ at opacity 0.4.
::: solution
Divide $0.32/0.4=0.8$.
:::
:::

::: exercise {#try-alpha-4 level=2}
Find double-multiplication loss at $\alpha=0.25$ and $F=0.8$.
::: solution
Compute $0.25(0.75)(0.8)=0.15$. Changing the opaque background leaves that loss unchanged.
:::
:::

::: exercise {#try-alpha-5 level=2}
The same edge reads 0.12 over black and 0.82 over white. Infer opacity and straight colour.
::: solution
The difference is 0.70, giving opacity 0.30. Divide 0.12 by 0.30 to obtain straight colour 0.4.
:::
:::

::: exercise {#try-alpha-6 level=2}
Why might checking the opacity channel alone fail to detect a dark fringe?
::: solution
A double multiplication changes the foreground contribution while leaving opacity unchanged. Compare colour over a known plate with a prediction from a correctly interpreted source.
:::
:::

::: exercise {#try-alpha-7 level=3}
Average an opaque red sample and a fully transparent sample carrying straight blue. Find the correct premultiplied result and compare with averaging straight RGB first.
::: hint
Associate each colour with its own opacity before averaging.
:::
::: solution
The premultiplied samples are $(1,0,0)$ and zero. Their mean is $(0.5,0,0)$ at opacity 0.5. Straight averaging first yields purple $(0.5,0,0.5)$, then premultiplication gives $(0.25,0,0.25)$ and a spurious blue fringe.
:::
:::

::: exercise {#try-alpha-8 level=3}
Recovering straight colour divides a stored error of 0.001 by opacity. Compare the propagated errors at opacity 0.5 and 0.01.
::: hint
Treat opacity as exact for this test.
:::
::: solution
The errors are $0.001/0.5=0.002$ and $0.001/0.01=0.1$. The second is fifty times larger. Limit unnecessary conversions near transparent edges.
:::
:::
