A camera has blurred the thin repeating marks on a ruler. You know how strongly the lens attenuates each frequency. One tempting repair divides every measured Fourier coefficient by the corresponding attenuation. When the lens passes only one percent of a component, the repair multiplies that observation by a hundred. The crucial question is how much of the observed value belongs to the ruler and how much arrived as noise after the blur.

## The forward model comes first

:::definition Transfer function
For a spatially invariant blur with circular boundaries, the DFT turns convolution into multiplication. At a frequency bin write $Y=HX+E$, where $X$ is the original coefficient, $H$ is the blur’s **transfer function**, $E$ is additive measurement error and $Y$ is the observation. The quantities may be complex.
:::

To see the product, substitute a circular convolution $y_j=\sum_m h_m x_{j-m}$ into the DFT. At fixed $m$, changing the inner index to $j-m$ introduces the factor $e^{-2\pi i km/N}$. The remaining inner sum gives $X_k$. Summing the factors weighted by $h_m$ gives $H_k$. This argument relies on visiting all positions after shifting the index.

:::example Reversing a weak component
A real coefficient of 30 passes through $H=0.02$. One unit of error is then added. What does direct inversion predict?
:::solution
The true contribution is only 0.6. The observation is 1.6. Dividing by 0.02 produces 80, an error of 50 in the restored coefficient. The known transfer function alone cannot identify the particular noise realisation.
:::
:::

:::definition Quadratic regularisation
A **regularised inverse** can penalise large reconstructed coefficients. Choose $z$ to minimise $\lvert Hz-Y\rvert^2+\lambda\lvert z\rvert^2$ with $\lambda>0$. The first term measures disagreement with the observation after blurring again. The second charges a cost for large estimates.
:::

:::theorem A bounded inverse multiplier
The minimiser is $\hat X=GY$ with $G=\overline H/(\lvert H\rvert^2+\lambda)$. Its gain is at most $1/(2\sqrt\lambda)$.
:::

:::proof
Set $a=\lvert H\rvert^2+\lambda$. Expanding the objective gives $a\lvert z\rvert^2-2\operatorname{Re}(\overline z\overline H Y)+\lvert Y\rvert^2$. Complete the square to obtain $a\lvert z-\overline H Y/a\rvert^2$ plus a term independent of $z$. Since $a>0$ the square has a unique minimum. Finally $(\lvert H\rvert-\sqrt\lambda)^2\ge0$ implies $a\ge2\lvert H\rvert\sqrt\lambda$, proving the bound, including the zero-gain case separately.
:::

## Reading a recovery experiment

The experiment uses a synthetic periodic row of 64 samples with a plateau and a repeating detail. At wrapped spatial frequency $\nu$ in cycles per pixel it applies $H=\exp(-(2\pi\sigma\nu)^2/2)$. A fixed sequence of Gaussian noise samples is added in the spatial domain. The log control specifies $\log_{10}\lambda$. The upper strips clip to display range, while the curves and error readings keep the computed values.

:::widget restore
title: Regularised deconvolution
blur: 2
noise: 4
penalty: -2
caption: Keep blur width two and noise scale four. Save the default root mean squared errors. Lower log regularisation from −2 to −6 and watch the gain and orange trace. Now set noise to zero and repeat. Explain why the preferred penalty changes even with the same blur.
:::

:::example Where the gain peaks
With $\lambda=0.01$, determine which attenuation reaches the theoretical bound and what the gain is there.
:::solution
Equality in the square bound occurs at $\lvert H\rvert=\sqrt{0.01}=0.1$. The gain is $0.1/(0.01+0.01)=5$. A finite grid of frequencies can miss the exact maximising value.
:::
:::

:::example The cost of damping
In the absence of noise, a true coefficient of 40 is attenuated by $H=0.1$. Restore it with penalty 0.01.
:::solution
The observation equals four. The inverse gain of five gives 20. The result is half the true value even with perfect observations because the penalty deliberately trades exact recovery for stability.
:::
:::

:::example A lost frequency
What estimate is returned when $H=0$ but the measured coefficient is nonzero?
:::solution
The data term equals $\lvert Y\rvert^2$ for every proposed input. The penalty uniquely selects zero. The observation gives no evidence about the original coefficient in this model, so zero expresses the chosen prior preference.
:::
:::

A diagnostic row with known spacing helps separate two sources of error. If the recovered oscillations have approximately the right frequency yet the wrong amplitude in every exposure, investigate the assumed transfer function and penalty. If the oscillations move around when repeating a stationary exposure, compare their variation with the noise predicted by the inverse gain. The synthetic experiment fixes its random draw so that changes on screen come from the controls alone.

:::warning The clean reference is a privilege
The lab can compare root mean squared error with the target because it generated that target. A real photograph seldom comes with a clean copy. Estimate noise independently, test a plausible family of blurs on separate calibration data and inspect the residual after blurring the estimate again. A tiny residual alone can mean the procedure has fitted noise.
:::

:::history Stabilising inverse problems
Andrey Tikhonov’s [1963 paper on regularisation](https://www.mathnet.ru/php/archive.phtml?jrnid=dan&option_lang=eng&paperid=28329&wshow=paper) addressed ill-posed problems. This scalar frequency calculation illustrates a quadratic penalty in a setting where each unknown can be solved independently.
:::

:::quiz
Why is the inverse multiplier conjugated in the numerator?
- [ ] To double the phase shift
- [x] To undo the phase of the blur
- [ ] To make every coefficient real
:::solution
The product $\overline H H$ is real and nonnegative, cancelling the transfer phase.
:::
:::

## Where this leads

See how discarding small coefficients changes an eight-by-eight block in [[frequency/cosines]].

:::summary
- Specify the forward blur and boundary rule.
- Direct inversion can amplify tiny measurement errors.
- A quadratic penalty bounds gain and introduces bias.
:::

## Exercises

:::exercise {level=1 check="10"}
A transfer factor of 0.1 is inverted directly. Give the gain.
:::solution
Its reciprocal is ten.
:::
:::

:::exercise {level=1 check="0.001"}
The log control reads −3. Find $\lambda$.
:::solution
Compute $10^{-3}=0.001$.
:::
:::

:::exercise {level=1 check="2"}
For $\lambda=1/16$, find the theoretical maximum inverse gain.
:::solution
The bound is $1/(2(1/4))=2$.
:::
:::

:::exercise {level=2}
If $H=1$ and $\lambda=0.25$, what fraction of a noiseless coefficient remains?
:::solution
The multiplier is $1/1.25=0.8$, so 80 percent remains.
:::
:::

:::exercise {level=2}
A transfer function has phase 60 degrees and positive magnitude. What phase does its inverse multiplier have?
:::solution
The real denominator is positive. Conjugation changes the numerator’s phase to −60 degrees.
:::
:::

:::exercise {level=2}
How can restoration of a noiseless constant still change its mean?
:::solution
The DC gain of a normalised blur is one. This penalty multiplies the recovered DC by $1/(1+\lambda)$, attenuating it.
:::
:::

:::exercise {level=3}
Find the smallest penalty guaranteeing gain at most four for every possible $H$.
:::hint
Use the equality condition in the square inequality.
:::
:::solution
Require $1/(2\sqrt\lambda)\le4$, yielding $\lambda\ge1/64$. Equality can be attained at $\lvert H\rvert=1/8$, so the bound is sharp.
:::
:::

:::exercise {level=3}
Let $H$ be real and noise have mean zero and variance $v$. Derive the expected squared error for fixed real $X$.
:::hint
Substitute the observation equation into the estimate.
:::
:::solution
The error is $(GH-1)X+GE$. Squaring and averaging kills the cross term since $E$ has zero mean. The result is $(GH-1)^2X^2+G^2v$, separating squared bias and noise variance.
:::
:::
