Put a camera on a stand facing a uniformly lit grey card. Lock exposure and take a sequence of frames. Pick a single location and write down the raw value from each frame. The list still fluctuates, even if the light is steady and the card never moves. Counting photoelectrons and reading the count into electronics introduce different kinds of uncertainty. They also respond differently when we increase exposure.

## Start with counts

:::definition Photon shot noise
Under an ideal independent-arrival model, the number $P$ of detected photoelectrons during a fixed exposure has a Poisson distribution with mean $\mu$. Its variance is also $\mu$ in squared electron units. The resulting fluctuation is called **shot noise**. The standard deviation is $\sqrt\mu$.
:::

A brighter patch supplies more electrons and usually has a larger absolute fluctuation. Divide the fluctuation by the mean and a different picture appears. The relative shot noise is $1/\sqrt\mu$. A patch producing four times the count has half the relative fluctuation. Brightness alone does not tell us how much variance came from reading the detector.

:::definition Read noise and signal-to-noise ratio
Model a calibrated measurement as $X=P+R$, where the independent read term $R$ has zero mean and standard deviation $r$. The **signal-to-noise ratio** here means the mean signal divided by the standard deviation of its error. All terms are referred to the sensor input in electrons.
:::

:::example Equal contributions
A patch gives 25 electrons on average. Read noise is 5 electrons. What is the total standard deviation?
:::solution
The two variances are 25 and $5^2=25$. Their sum is 50. Taking a square root gives about 7.07 electrons and a signal-to-noise ratio of $25/7.07\approx3.54$. Adding standard deviations would overstate this noise.
:::
:::

## What averaging buys

:::theorem Averaging independent exposures
For $n$ independent frames of equal exposure, $\bar X$ has expected value $\mu$ and variance $(\mu+r^2)/n$. Its signal-to-noise ratio grows by $\sqrt n$ relative to one frame.
:::

:::proof
The mean of a sum is the sum of the means. Independence makes all the cross-covariances zero, giving variance $n(\mu+r^2)$ for the sum. Scaling the sum by $1/n$ scales its variance by $1/n^2$. Taking the square root gives the standard deviation used in the denominator of the ratio.
:::

:::example Planning a stack
With the previous patch, can eight independent frames reach a signal-to-noise ratio of ten?
:::solution
The average has standard deviation $\sqrt{50/8}=2.5$. Dividing the unchanged mean of 25 by 2.5 gives exactly ten in the model. A finite collection of observed pixels can give a different measured ratio.
:::
:::

:::widget sensor
title: Photon counts and readout
electrons: 25
read: 5
frames: 1
caption: Save the default readouts. Set exposures to eight and compare the textures. Reset and remove read noise. Then increase the mean signal to 100. Each panel uses display gain adjusted for the mean, so judge grain at similar apparent brightness. The readouts are theoretical values before display clipping.
:::

The simulation draws integer Poisson counts and adds independent Gaussian read errors. Pixel values below zero can occur after subtracting the electronics baseline. A display must clip these to black. For a dim exposure that can make the visible patch brighter on average than a calculation using the raw signed values would suggest.

:::example A fixed time budget
Compare one exposure collecting 100 electrons on average with four shorter exposures each collecting 25. Assume read noise of five per exposure and ignore time lost between frames.
:::solution
Compare the sums. Both means are 100. One long frame has variance $100+25=125$. Four reads give $100+4(25)=200$. The ratios are about 8.94 and 7.07. Shorter frames can still help avoid motion blur or saturation.
:::
:::

:::example Separating sensor offsets
One site records two extra electrons in every frame because of an uncorrected bias. What will a long average approach?
:::solution
The mean approaches $\mu+2$. Independent fluctuations shrink, leaving the fixed offset. A calibration exposure under known conditions can reveal a persistent site-dependent error.
:::
:::

Another useful measurement is a plot of temporal variance against mean signal. In electron units the ideal model predicts a line with slope one and intercept equal to the read variance. A systematic bend near full exposure is a reason to investigate saturation or a change in the camera’s processing.

:::warning A spatial shortcut needs care
Variation across a single frame can include lens shading, surface texture, hot pixels and uneven illumination. For an estimate of temporal noise, compare repeated observations of the same site, check for clipping and work before tone mapping and denoising.
:::

:::quiz
At what signal do shot and read variances agree when $r=4$ electrons?
- [ ] 4 electrons
- [x] 16 electrons
- [ ] 64 electrons
:::solution
Equate $\mu$ with $r^2=16$.
:::
:::

:::history Moving charge on a chip (1969)
Boyle and Smith devised the charge-coupled device. In an imaging CCD, packets of photocharge move towards a readout circuit. The distinction between generating charge and measuring it motivates the two terms in this model.
:::

## Where this leads

The next step in [[pixels/linear]] explains why averaging displayed codes can introduce a further bias.

:::summary
- Use a common unit before adding noise variances.
- Independent frame averaging improves the ratio by the square root of the frame count.
- Compare equal total exposure time when planning alternative captures.
:::

## Exercises

:::exercise {level=1 check="9"}
With mean 81 electrons, give the shot standard deviation in electrons.
:::solution
Taking $\sqrt{81}$ gives 9.
:::
:::

:::exercise {level=1 check="5"}
A measurement has mean 16 and read noise 3. Give the total standard deviation.
:::solution
The total variance is $16+9=25$, giving standard deviation 5.
:::
:::

:::exercise {level=1 check="4"}
How many independent frames double the single-frame ratio?
:::solution
Solve $\sqrt n=2$ to obtain four frames.
:::
:::

:::exercise {level=2}
If a signal of 4 has read noise 6, which variance dominates and by what factor?
:::solution
The read variance is 36, nine times the shot variance of 4.
:::
:::

:::exercise {level=2}
At mean 100 and zero read noise, find the signal-to-noise ratio of 16 averaged frames.
:::solution
The single-frame ratio is 10. Multiply by $\sqrt{16}=4$ to obtain 40.
:::
:::

:::exercise {level=2}
Why does averaging shifted images of a static card with printed lettering soften the lettering?
:::solution
A fixed pixel samples several locations. Near an edge, some values come from the paper and others from ink. Alignment should precede averaging.
:::
:::

:::exercise {level=3}
Derive the variance of the mean of two equal-variance samples with variance $v$ and correlation $\rho$.
:::hint
Expand the square of the centred sum.
:::
:::solution
The covariance is $\rho v$. The sum has variance $2v+2\rho v$. Dividing by four gives $v(1+\rho)/2$. At perfect positive correlation the entire variance remains.
:::
:::

:::exercise {level=3}
Under this model two independent dark frames both have zero signal. Their difference has standard deviation 8 electrons. Estimate the read noise per frame.
:::hint
Squaring a negative coefficient removes the sign.
:::
:::solution
Independent variances add even when the second value is subtracted. Solve $2r^2=64$ to get $r=4\sqrt2\approx5.66$ electrons.
:::
:::
