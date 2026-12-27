A small cart runs along a straight model track marked in metres. Its last position and expected motion predict four metres for the next frame. A bright marker in the image gives a new measurement of seven metres after geometric calibration. Should the displayed cart jump all the way to seven? A scalar filter gives a quantitative answer by comparing the expected errors of the prediction and the measurement. It also updates the uncertainty passed on to the next frame.

## Express reliability in squared units

:::definition Prior and measurement variance
Let $m$ be the predicted position before the new frame and $P$ its error variance. Let $z$ be a measurement of the same position with error variance $R$. Assume independent zero-mean errors with known positive variances. A standard deviation measured in metres must be squared to obtain a variance in square metres.
:::

:::definition Innovation and gain
The **innovation** $z-m$ is the signed discrepancy between the new observation and the prediction. An update of the form $m^+=m+K(z-m)$ uses a dimensionless **gain** $K$. At zero gain the prediction stands. At unit gain the estimate follows the measurement completely. Between these endpoints the updated position is a weighted average.
:::

:::theorem Minimum-variance scalar update
The gain minimising the variance among these linear unbiased combinations is $K=P/(P+R)$. The updated variance is $P^+=(1-K)P=\frac{PR}{P+R}$.
:::

:::proof
Write prediction and measurement errors as $e_p,e_z$. The updated error is $(1-K)e_p+Ke_z$. Independence and zero means make the cross term vanish in the expected square, leaving $(1-K)^2P+K^2R$. Differentiate with respect to $K$ to obtain $-2(1-K)P+2KR$. Setting it to zero yields the gain. The second derivative is $2(P+R)>0$, and substitution gives the stated minimum.
:::

:::example The cart at the default settings
The predicted standard deviation is two metres and the measured standard deviation one metre. Combine prediction four and observation seven.
:::solution
The variances are four and one square metres. The gain is $4/(4+1)=0.8$ and the innovation three metres. The corrected mean is $4+0.8(3)=6.4$ m. Its variance is 0.8 square metre, so the standard deviation is about 0.8944 m. Directly using the two standard deviations in the gain would give the wrong weight.
:::
:::

:::widget tracking
title: A scalar Kalman update
prior: 2
noise: 1
measured: 7
caption: Blue shows the prediction centred at four, orange the measurement model centred on the observed position and green the updated estimate. The curves use Gaussian shapes with a common vertical scale within each setting. Swap the two standard deviations. Then move the observation across the prediction and watch which readouts depend on the measurement value.
:::

:::example Reverse the reliabilities
Set predicted standard deviation to one metre and measured standard deviation to two. How do the updated position and uncertainty compare with the previous example?
:::solution
The gain becomes $1/(1+4)=0.2$. The estimate moves to $4+0.2(3)=4.6$ m. The variance remains $1(4)/5=0.8$ square metre. Swapping which mean has the higher precision changes the combined location while leaving the total precision unchanged.
:::
:::

:::example Agreement still carries information
What happens when prediction and observation both equal four with standard deviations two metres each?
:::solution
The innovation is zero, so the mean remains four. Equal variances give gain one half. Independent evidence reduces variance from four to two square metres and standard deviation from two to $\sqrt2$ metres. Reusing an identical reading from the same frame would violate independence.
:::
:::

## Advance to another frame

The displayed operation is a single measurement update. For a sequence we also need a prediction model. Suppose the cart advances by a known distance $a$ between frames plus an independent zero-mean motion error of variance $Q$. Then the next predicted mean is $m^++a$ and its variance is $P^++Q$. Adding motion uncertainty prevents repeated measurements from making the filter increasingly certain about an evolving state whose motion is only approximately known.

:::example The next observation
After the first example let $a=0.5$ m and $Q=0.2$ square metre. The next frame measures 7.3 m with variance one. Find the second update.
:::solution
The new prediction is 6.9 m and its variance $0.8+0.2=1$. Gain is 0.5. The innovation is 0.4 m and the corrected position 7.1 m. The new variance becomes 0.5 square metre. Keeping the previous variance without adding $Q$ would reduce the weight of the new reading.
:::
:::

A useful diagnostic is the innovation divided by $\sqrt{P+R}$. Under independent errors this denominator is the standard deviation of the discrepancy itself. Repeated large values suggest underestimated variances, a poor motion model or a mistaken measurement association. Persistent innovations of the same sign suggest a systematic bias. Record these residuals alongside the estimated cart position, especially before tuning the filter using a short sequence that happens to look smooth.

:::warning A narrow distribution can be misleading
Gaussian assumptions permit the posterior interpretation shown by the curves. The linear variance calculation itself uses only second moments and unbiased independent errors. If the same noisy calibration affects both prediction and observation, a common error remains after averaging. A sudden incorrect marker location can also pull a high-gain filter far away from the cart.
:::

:::history Recursive estimation (1960)
Kalman described a recursive solution to linear filtering and prediction that updates a state estimate and its error covariance. Here the state has a single coordinate. A position–velocity model carries a covariance matrix that also records how errors in those components vary together.
:::

:::quiz
The observation changes while both variances stay fixed. Which quantity must remain unchanged in the lab?
- [ ] The innovation
- [x] The gain
- [ ] The updated mean
:::solution
Only the two variances enter the gain formula.
:::
:::

## Where this leads

Learn a decision rule for image features in [[learning/linear-score]].

:::summary
- Match physical units before combining estimates.
- The larger the prediction variance relative to measurement variance, the greater the gain.
- Add independent motion variance during prediction.
:::

## Exercises

:::exercise {level=1 check="0.5"}
Find gain when $P=R=9$.
:::solution
The ratio is $9/18=0.5$.
:::
:::

:::exercise {level=1 check="-2"}
Find innovation for $m=4,z=2$.
:::solution
Measurement minus prediction gives $2-4=-2$.
:::
:::

:::exercise {level=1 check="5"}
With $m=4,z=8,K=0.25$, find the updated position.
:::solution
Compute $4+0.25(8-4)=5$.
:::
:::

:::exercise {level=2}
Find posterior variance for $P=3,R=6$.
:::solution
The product divided by the sum is $18/9=2$.
:::
:::

:::exercise {level=2}
An observation is missing for one frame. How should a scalar filter advance?
:::solution
Use the prediction model and add its process variance. Skip the measurement correction, retaining the predicted uncertainty.
:::
:::

:::exercise {level=2}
Why does a strongly trusted observation correspond to a large gain?
:::solution
A small $R$ relative to $P$ makes $P/(P+R)$ close to one, so the update follows the observation closely.
:::
:::

:::exercise {level=3}
Show that inverse variances add for this scalar update.
:::hint
Take the reciprocal and separate the numerator.
:::
:::solution
Invert $P^+=PR/(P+R)$ to obtain $\frac{1}{P^+}=\frac{P+R}{PR}=\frac1P+\frac1R$. This also proves the updated variance is smaller than either positive input variance.
:::
:::

:::exercise {level=3}
Two unbiased estimates have unit variance and correlation 0.8. What is the actual variance of their equal average, and what would independence predict?
:::hint
Keep the cross term in the variance expansion.
:::
:::solution
The covariance is 0.8. The variance is $(1+1+2(0.8))/4=0.9$. Independence would predict 0.5, substantially overstating the gain in precision.
:::
:::
