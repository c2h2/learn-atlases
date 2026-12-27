The beacon must feel brilliant in the final shot. If the whole lamp turns into one white disc, the viewer loses the outline of the light core that once belonged to the cart. If the grade lowers every bright value equally, the beam may lose its force. Try a curve that leaves the pier alone and changes how rapidly the upper part of the signal approaches the preview limit.

## A shoulder with two controls {#section-1}

::: definition Knee {#look-1}
The **knee** $k$ is the scene input at which the response changes slope. In this teaching curve every nonnegative input $x\leq k$ maps to itself. The control is marked in percent, so a setting of 70 gives $k=0.70$. It leaves values below that point on the original straight line.
:::

::: definition Upper slope {#look-2}
The compression control $c$ runs from zero to 100 percent. Define $m=1-c/100$. Above the knee an extra unit of input produces $m$ units of output before clipping. A slope near zero reserves the preview ceiling for very high inputs but packs highlight differences into a narrow interval.
:::

::: theorem Continuous mapping and first clipping point {#look-3}
For $x>k$ set $y=k+m(x-k)$. The preview shows $\min(1,y)$. For $m>0$ and $k<1$ the first input reaching one is $x_*=k+(1-k)/m$. When $m=0$ the entire upper segment stays at $k$.
:::

::: proof
Start the upper line at the endpoint $(k,k)$ of the lower line. Its rise is its slope times the remaining run $x-k$, so both lines meet continuously at the knee. Setting the upper result to one leaves $m(x-k)=1-k$. Divide by $m$ only when it is positive. Between any two upper inputs that survive clipping, the output separation is exactly $m$ times the input separation.
:::

::: example Why the default still clips {#ex-look-1}
At knee 70 and compression 60, what happens to a scene value of 1.5?
::: solution
The slope is $1-0.60=0.40$. The mapped value is $0.70+0.40(1.50-0.70)=1.02$. The preview clips it to one. The first input reaching one is $0.70+0.30/0.40=1.45$, so the final 0.05 of the displayed input range shares the same preview level.
:::
:::

::: widget look
knee: 70
compression: 60
caption: Leave the knee at 70 and set compression to 40. At input 1.5 the blue mapping reads 1.18 and the orange preview stops at 1.00. Save these readings with Compare. Restore compression to 60 and use the first-reach reading to find where the small gap begins. Raise compression to 65. Predict the new reading at 1.5 and check whether the two curves still separate within the plotted range. Try 100 percent compression and explain the missing first-reach value. Reset and move the knee to inspect the unchanged lower segment.
:::

## Preserve a difference viewers can see {#section-2}

::: example A minimum compression {#ex-look-2}
Keep $k=0.70$ and require $x=1.5$ to stay at or below one. What is the minimum compression?
::: solution
Solve $0.70+0.80m\leq1$, giving $m\leq0.375$. Compression must be at least 62.5 percent. The first available five-point setting that qualifies is 65. It gives $y=0.70+0.35(0.80)=0.98$.
:::
:::

::: example Two rings on the lamp {#ex-look-3}
The inner and outer rings are 1.4 and 1.2 in scene units. Compare their separation at slopes 0.35 and 0.10 with knee 0.70.
::: solution
At 0.35 they map to 0.945 and 0.875, a gap of 0.07. At 0.10 they map to 0.77 and 0.75, a gap of 0.02. Neither setting clips the pair. The second leaves less local contrast for the audience to recognise the rings.
:::
:::

::: example What happens to the pier? {#ex-look-4}
A plank carries two neighbouring values 0.18 and 0.23. Compare its separation at knees 0.40 and 0.80 for any allowed compression.
::: solution
Both samples lie below either knee, so their separation stays $0.23-0.18=0.05$. This provides a control patch. If the plank changes in an actual grading test, look for an additional exposure, colour or output operation.
:::
:::

## Judge the result across shots {#section-3}

::: application A highlight review loop
Choose an image from B where the light core is still in the cart, an image from E during the transfer and an image from F when the beam returns. Identify a pair of values inside each bright shape and a stable shadow outside it. Render the sequence with a common curve. Read the six bright samples and the shadow controls, then play the three moments in order. Ask whether the returning light belongs to the same source.
:::

Inspect hue as well as brightness. Applying the same scalar curve separately to red, green and blue can put red above the knee while blue remains below. Their ratio then changes. Check the amber lamp in the intended display pipeline and compare alternatives on the same monitor before approving a colour treatment.

::: warning A teaching curve has a corner
The value is continuous at the knee, but the slope changes abruptly whenever compression is nonzero. A smooth gradient can reveal that change. A production output transform may also manage colour gamut, viewing conditions and the response of a specific display. The preview ceiling here describes only the exercise.
:::

::: history High dynamic range television (2016)
ITU announced BT.2100 for high dynamic range television. A graded image needs a specified display path if viewers are to evaluate its highlights as intended. See [High dynamic range television](https://www.itu.int/en/mediacentre/Pages/2016-PR27.aspx).
:::

::: quiz
Why can 100 percent compression erase the lamp's rings without clipping at one?

- [ ] The lower segment turns black
- [ ] The knee disappears
- [x] Every value above the knee maps to the same output
::: solution
Zero upper slope collapses all those differences to the knee value.
:::
:::

Use [[finish/qc]] to plan a check for brief changes in a finished sequence.

::: summary
- Place the knee above tones that should stay fixed.
- Calculate the clipping point and remaining separation.
- Inspect hue, gradients and motion together.
:::

## Exercises {#exercises}

::: exercise {#try-look-1 level=1 check="1/4"}
What upper slope corresponds to 75 percent compression?
::: solution
Compute $1-0.75=0.25$.
:::
:::

::: exercise {#try-look-2 level=1 check="3/10"}
At knee 0.6, find the mapped value for input 0.3.
::: solution
The input is on the unchanged lower line, so it stays 0.3.
:::
:::

::: exercise {#try-look-3 level=1 check="9/10"}
Find the output at input 1.2, knee 0.6 and upper slope 0.5.
::: solution
Compute $0.6+0.5(1.2-0.6)=0.9$.
:::
:::

::: exercise {#try-look-4 level=2}
At knee 0.8 and slope 0.5, find the first input reaching one.
::: solution
Use $0.8+(1-0.8)/0.5=1.2$. Higher inputs are indistinguishable after preview clipping.
:::
:::

::: exercise {#try-look-5 level=2}
Two upper inputs differ by 0.3. At compression 80 percent, what separation remains if neither clips?
::: solution
Slope is 0.2, so the gap is $0.2(0.3)=0.06$.
:::
:::

::: exercise {#try-look-6 level=2}
For knee 0.75 and slope zero, compare scene values 0.9 and 1.4 in the preview.
::: solution
Both map to 0.75. The loss of distinction occurs in the curve itself before any preview limit.
:::
:::

::: exercise {#try-look-7 level=3}
Keep knee 0.7. The value 1.5 must fit below or at one, and inputs 1.1 and 1.3 must remain separated by at least 0.06. Find all allowed slopes.
::: hint
Use one upper bound from clipping and one lower bound from contrast.
:::
::: solution
The ceiling gives $m\leq0.3/0.8=0.375$. Separation requires $0.2m\geq0.06$, so $m\geq0.3$. The feasible interval is $[0.3,0.375]$. Both 65 and 70 percent compression qualify.
:::
:::

::: exercise {#try-look-8 level=3}
Can you invert a preview value of one uniquely for a known positive upper slope? Compare it with an unclipped upper value.
::: hint
Separate the linear segment from the preview clamp.
:::
::: solution
Every input at or above $x_*$ shares preview value one, so the original is ambiguous if that range is available. An unclipped value $k<y<1$ uniquely gives $x=k+(y-k)/m$. Preserve pre-clipping data for later revisions.
:::
:::
