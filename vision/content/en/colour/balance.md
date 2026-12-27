A tile maker photographs two displays under the same lamp. The first display has equal amounts of terracotta and blue glaze. The second consists almost entirely of terracotta. An automatic correction makes the neutral label on the second display look blue. How can the estimated colour of a lamp change when only the tiles have moved? The answer depends on what the estimator takes as its reference.

## One measurement, two unknown factors

:::definition Diagonal lighting model
For a linear RGB pixel let $s_c$ denote its response under the reference light and $\ell_c>0$ a lighting factor. The **diagonal model** predicts $x_c=\ell_c s_c$ in each channel $c$. Every surface in this experiment sees the same three lighting factors. The sensor has already had its black offset removed.
:::

A measured red response of 0.3 could arise from a surface with reference response 0.2 under a red factor of 1.5. Another surface with response 0.6 under a factor of 0.5 would produce the same number. Seeing many surfaces under one lamp helps only if we know something further about their colours or their distribution.

:::definition Neutral reference and grey world
A **neutral reference** is a patch whose reference responses are equal across channels. A **grey-world estimate** instead assumes the mean response of the selected scene is neutral under reference light. Both approaches compute three gains that make the chosen reference neutral. The two assumptions can have very different consequences.
:::

:::example Reading the grey tile
A tile whose neutral channels should all equal 0.4 reads $(0.56,0.4,0.28)$. Which gains restore it?
:::solution
Divide 0.4 by each reading. The gains are about $(0.714,1,1.429)$. The red component is reduced while the blue one is raised. Applying these gains to other surfaces assumes they see the same lamp.
:::
:::

:::theorem What a gain cancels
Let $m_c$ be the reference-light mean of the tiles chosen for grey-world estimation. Normalising the observed scene mean to a target $t$ in each channel transforms any pixel into $t s_c/m_c$. The lighting factors cancel, leaving a dependence on the selected tiles.
:::

:::proof
With a common lamp, the measured mean in channel $c$ is $\ell_c m_c$. The required gain is $t/(\ell_c m_c)$, provided the mean is positive. Multiplying the observation $\ell_c s_c$ by this gain proves the formula. If all three $m_c$ are equal, the remaining multiplier is a common brightness change. Unequal means alter colour ratios.
:::

## Running the tile experiment

The lab uses warm tiles with linear reference vector $(0.6,0.4,0.2)$ and cool ones with $(0.2,0.4,0.6)$. The small grey strip under each mosaic is a separate test patch. It is excluded from the scene mean. The green lighting factor stays at one and fixes the overall scale. The other two factors can vary independently.

:::example A warm majority
Warm tiles occupy 70 percent of the area. Find the reference-light mean, then the mean under lighting $(1.4,1,0.7)$.
:::solution
Red averages $0.7(0.6)+0.3(0.2)=0.48$. Green stays 0.4 and blue averages 0.32. Multiplying by the lighting factors gives the measured mean $(0.672,0.4,0.224)$. This is quite different from the grey tile reading.
:::
:::

:::widget balance
title: Two white-balance estimates
red: 1.4
blue: 0.7
share: 70
caption: The panels show the observation, neutral correction and grey-world correction. Save the default gains. Move the warm fraction to 50 percent, then to 100 percent. Hold the final mix fixed while changing the red light. Which numerical reading for the test strip survives this last change?
:::

:::example Predicting the blue cast
At the initial mix, how does grey-world correction render a test strip whose reference value is 0.4 in each channel?
:::solution
Take $t=0.4$. Divide 0.16 by the respective channel means $(0.48,0.4,0.32)$. The corrected strip is approximately $(0.333,0.4,0.5)$. Blue is now stronger than red. A correctly neutralised scene mean can coexist with an incorrectly coloured label.
:::
:::

:::example Unknown reference brightness
A neutral card reads $(0.30,0.25,0.20)$ and its reflectance is unknown. Choose gains that preserve the green response.
:::solution
Set the target to 0.25. Dividing this by each observed component yields $(5/6,1,1.25)$. This fixes the channel ratios. The absolute light level and reflectance cannot be recovered separately from the card alone.
:::
:::

A practical check uses additional known samples that were excluded from fitting. Place neutral strips near both sides of a tabletop. Fit gains on one side and examine the residual channel differences on the other. If one side receives blue window light and the other a warm lamp, one set of gains may never make both strips neutral. A different crop cannot remove the physical variation.

:::warning Where the model breaks
Real sensor responses integrate illumination and reflectance spectra over broad sensitivity curves. Multiplication by a constant per channel is an approximation. Clipped channels, very dark references and nonlinear codes can all produce unstable estimates. The lab computes in linear values and encodes only to show the mosaics.
:::

:::history A model of colour constancy (1980)
Buchsbaum described how assumptions about the average reflectance of a scene could help separate illumination from surface colour. The choice of surfaces included in an average is part of the model and should be reported with the gains.
:::

:::quiz
Which observation directly challenges the single-illuminant assumption?
- [ ] Different tiles have different brightnesses
- [x] Identical neutral cards have different red-to-green ratios across the scene
- [ ] The frame has many pixels
:::solution
In the diagonal model identical neutral cards share the same channel ratios under one light, even with scalar shading.
:::
:::

## Where this leads

Use corrected linear values when combining coloured layers in [[colour/alpha]].

:::summary
- State which surfaces were assumed neutral.
- Grey-world correction can absorb the dominant surface colour into the estimated lamp.
- Check gains on samples excluded from the fit.
:::

## Exercises

:::exercise {level=1 check="2"}
A neutral red response of 0.2 must reach 0.4. Find the gain.
:::solution
The multiplier is $0.4/0.2=2$.
:::
:::

:::exercise {level=1 check="0.5"}
A reference channel of 0.4 under a lamp gives 0.2. Find the lighting factor.
:::solution
The factor is $0.2/0.4=0.5$.
:::
:::

:::exercise {level=1 check="0.4"}
Find the mean red reference of a half-warm, half-cool mosaic.
:::solution
Average 0.6 and 0.2 to obtain 0.4.
:::
:::

:::exercise {level=2}
A neutral sample measures $(0.36,0.30,0.24)$. Map it to 0.3 in each channel.
:::solution
The gain vector is $(0.3/0.36,1,0.3/0.24)=(5/6,1,1.25)$.
:::
:::

:::exercise {level=2}
What happens to the all-warm mosaic under grey-world correction?
:::solution
Every tile equals the scene mean, so all corrected tiles become $(0.4,0.4,0.4)$. Their actual warmth is removed.
:::
:::

:::exercise {level=2}
A camera doubles exposure without clipping. Do red-to-green ratios change in this linear model?
:::solution
Both components double. The common factor cancels in the ratio, provided green is positive.
:::
:::

:::exercise {level=3}
Solve for the warm fraction that makes grey-world gains identical to the known neutral gains in the lab.
:::hint
Use the green mean to set the required red mean.
:::
:::solution
The mean red component is $0.2+0.4q$, the mean blue component $0.6-0.4q$. Both equal 0.4 at $q=0.5$. Since one increases strictly, this solution is unique.
:::
:::

:::exercise {level=3}
A channel gain $t/x$ is estimated from a measured patch of 0.02. The patch reading is biased upward by 0.005. By what fraction does the gain change?
:::hint
Divide the two reciprocal expressions.
:::
:::solution
The ratio of new gain to old is $0.02/0.025=0.8$. The gain falls by 20 percent. A small absolute bias can be significant on a dim patch.
:::
:::
