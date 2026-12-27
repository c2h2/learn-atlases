A set of tentative edge points should trace the side of a long tile. Most lie near the same straight line, yet four points belong to neighbouring scratches. A least-squares fit to all points tries to compromise with those scratches. Instead we can ask small groups of observations to propose lines and let the full set vote on each proposal. The difficult part is deciding how long to keep trying and what counts as agreement.

## Propose, score and refine

:::definition Minimal sample
A **minimal sample** contains just enough independent observations to determine a model in the absence of noise. A line written $y=mx+b$ needs two points with distinct horizontal coordinates. Their slope is $(y_2-y_1)/(x_2-x_1)$ and their intercept is $y_1-mx_1$. Vertical lines require another parameterisation.
:::

:::definition Consensus set
Given a proposed line and tolerance $t$, classify point $i$ as an **inlier** when its absolute vertical residual $\lvert y_i-mx_i-b\rvert$ is at most $t$. The accepted points form its **consensus set**. Other points are outliers relative to this particular model and tolerance.
:::

Random sample consensus, usually called RANSAC, repeatedly draws a minimal sample, fits a hypothesis and scores its support. Keep the strongest hypothesis and refit using its inliers. A final residual check can update the membership. For equal counts a secondary rule such as lower total squared inlier residual can distinguish a tight group from a looser one. State the rule before comparing methods.

:::example A pair from the lab
Points 1 and 8 have coordinates $(1,1.6)$ and $(8,5)$. Fit their line and test point $(5,3.6)$ at tolerance 0.6.
:::solution
The slope is $3.4/7\approx0.4857$ and the intercept is about 1.1143. At five the prediction is about 3.5429. The residual magnitude is 0.0571, safely within the tolerance. Both sampled points have zero residual by construction.
:::
:::

:::widget consensus
title: Consensus line fit
first: 1
second: 8
tolerance: 0.6
caption: The horizontal labels are point indices and also the $x$ coordinates. The two circled points determine the blue line. Save the default fit, then select 3 and 9 with the same tolerance. Count the supporting points. Finally choose 0 and 13 and compare that fit with the original one.
:::

:::example A line that explains only itself
Point 3 has height 6.7 and point 9 has height 1.3. What proposal do they produce?
:::solution
The slope is $-5.4/6=-0.9$ and intercept 9.4. At tolerance 0.6 no other displayed point joins this pair. It fits its own sample exactly and explains only two of fourteen observations. Evaluating the whole set exposes the poor proposal.
:::
:::

## Counting trials under a sampling model

:::theorem Chance of drawing at least one clean pair
Suppose $K$ of $N$ observations are genuine inliers. Draw two different points uniformly in each trial, restoring the full pool before the next independent trial. The probability of at least one all-inlier pair in $T$ trials is $1-(1-p)^T$ with $p=K(K-1)/(N(N-1))$.
:::

:::proof
The first draw is an inlier with probability $K/N$. Given success, $K-1$ inliers remain among $N-1$ observations. Multiplication gives $p$. One trial misses with probability $1-p$, and independence across trials raises this probability to the power $T$. Taking the complement counts every sequence containing a clean pair.
:::

:::example Seven trials for the default support
Use the observed support of ten among fourteen as a working estimate. How many independent trials give at least 99 percent chance of a clean pair under that assumption?
:::solution
The pair probability is $90/182\approx0.4945$. Require $(1-p)^T\le0.01$. Taking logs and dividing by the negative $\log(1-p)$ gives $T\ge\log(0.01)/\log(1-p)\approx6.75$. Round up to seven.
:::
:::

The lab’s two selectors deliberately restrict the first point to positions 0 through 6 and the second to 7 through 13, so a manual proposal always has distinct coordinates. Its trial readout answers a separate hypothetical question about unrestricted uniform pairs from the entire dataset. Do not treat the manual controls as a simulator of the random sampling distribution used in the formula.

:::example A poor estimate of the inlier count
If only two points are provisionally accepted among fourteen, what does the same 99 percent calculation return?
:::solution
There is one acceptable unordered pair among 91. With $p=1/91$ the bound rounds up to 417 trials. Using the support of a poor model as the true inlier count can dramatically increase the projected cost.
:::
:::

:::warning A probability of sampling is not a guarantee of fit quality
Even two genuine points can be closely spaced and give an unstable slope under measurement noise. A large tolerance can also make a wrong model look popular. The lab uses vertical residuals, which assume a meaningful distinction between axes. For isotropic errors on line positions, a perpendicular residual may be more suitable. Validate any chosen model on additional observations.
:::

:::history Random sample consensus (1981)
Fischler and Bolles described estimating models from small random subsets and testing agreement among the remaining observations. A key distinction is between the small subset required to propose a model and the much larger group that can test it.
:::

:::quiz
Which change increases the observed support of a fixed model or leaves it unchanged?
- [x] Increase the residual tolerance
- [ ] Remove an inlier
- [ ] Demand exact equality
:::solution
The set of accepted residuals grows as the tolerance increases.
:::
:::

## Where this leads

Fit a geometric relation between planar views in [[cameras/homography]].

:::summary
- Use enough independent observations to define a hypothesis.
- Measure support across the full dataset.
- State how pairs are drawn when reporting trial probabilities.
:::

## Exercises

:::exercise {level=1 check="2"}
How many distinct points with different horizontal coordinates determine a nonvertical line?
:::solution
Two points determine the slope and intercept.
:::
:::

:::exercise {level=1 check="3"}
Find the vertical residual magnitude of $(2,8)$ relative to $y=2x+1$.
:::solution
The prediction is five, so the difference is three.
:::
:::

:::exercise {level=1 check="91"}
How many unordered pairs of distinct points can be drawn from fourteen points?
:::solution
There are $14(13)/2=91$ pairs.
:::
:::

:::exercise {level=2}
Find the all-inlier pair probability for five inliers among ten points.
:::solution
It is $(5/10)(4/9)=2/9$. The second draw uses the remaining nine points.
:::
:::

:::exercise {level=2}
Why refit after choosing a strong consensus?
:::solution
A minimal pair inherits its two measurement errors directly. Fitting the larger accepted set can reduce sensitivity to those specific errors and expose residual outliers.
:::
:::

:::exercise {level=2}
What is the trial count when every possible pair is genuine and nondegenerate?
:::solution
One trial suffices. Here $p=1$, so handle the case directly before applying a logarithm to $1-p$.
:::
:::

:::exercise {level=3}
Derive the probability of an all-inlier sample of three distinct points from $K$ inliers among $N$ points.
:::hint
Remove each successful draw from the remaining counts.
:::
:::solution
For $K\ge3$ multiply the three conditional probabilities to get $K(K-1)(K-2)/(N(N-1)(N-2))$. For fewer than three inliers the event is impossible.
:::
:::

:::exercise {level=3}
Suppose the two restricted halves contain five inliers each. If one point is drawn independently and uniformly from each half, how does the pair probability compare with unrestricted sampling?
:::hint
Count choices separately in each half.
:::
:::solution
Each half contains seven points. The restricted probability is $(5/7)^2=25/49\approx0.5102$. Unrestricted sampling of distinct points gives $90/182\approx0.4945$. They differ because the restricted design never draws two from the same half.
:::
:::
