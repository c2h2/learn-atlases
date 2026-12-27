One galaxy at 10 megaparsecs gives a recession estimate of 850 km/s. Another at 20 megaparsecs gives 1250 km/s. Dividing speed by distance produces two very different answers for the local expansion rate. Which galaxy should you believe?

Both belong to a synthetic sample. We can use all the measurements, provided we understand what a slope estimates, how a nearby galaxy’s own motion disturbs it and which errors a large sample cannot remove.

## Signals that share the same spectrum

:::definition Local expansion rate
The **Hubble parameter** $H=\dot a/a$ measures the fractional growth rate of the cosmic scale factor. Its present value is $H_0$, usually quoted in kilometres per second per megaparsec. A megaparsec (Mpc) equals one million parsecs.
:::

:::definition Peculiar velocity
A galaxy’s **peculiar velocity** is its motion relative to the surrounding expansion. After correcting for the observer’s motion, a useful nearby approximation is $cz\simeq H_0d+v_{\rm pec}$, where only the radial component of the peculiar motion enters.
:::

:::example How big is local motion?
Use a teaching value $H_0=70$ km/s/Mpc. Compare a 200 km/s local motion at 10 and 100 Mpc.
:::solution
The expansion terms are 700 and 7000 km/s. The perturbation is about 29% of the first and 2.9% of the second. The same speed matters much more nearby.
:::
:::

## Fitting a slope through the origin

:::theorem Unweighted slope
With exact distances, a fixed zero intercept and equal independent velocity uncertainties, the least-squares slope is $\widehat H=\sum_i d_i v_i/\sum_i d_i^2$.
:::

:::proof
For a trial slope $h$ sum the squared vertical residuals $(v_i-hd_i)^2$. Its derivative with respect to $h$ is $-2\sum_i d_i(v_i-hd_i)$. Setting this to zero and dividing by the positive sum of squared distances gives the unique minimum.
:::

:::example Two galaxies
Fit the two opening points with this estimator.
:::solution
The numerator is $10(850)+20(1250)=33500$ and the denominator is $100+400=500$. The slope is 67 km/s/Mpc. The more distant point influences this result more strongly.
:::
:::

The experiment adds three galaxies. The full list of distances in Mpc is 10, 20, 30, 40 and 50. The corresponding velocities in km/s are 850, 1250, 2300, 2650 and 3530. These values were chosen for arithmetic practice.

:::widget hubble
title: A local Hubble diagram
slope: 65
bias: 0
caption: Set the distance bias to zero. Find the trial slope that minimises the root-mean-square residual. Now introduce a 10% positive bias. Check whether the best slope and its minimum scatter change together.
:::

:::example Five galaxies
Find the best slope in the complete sample.
:::solution
The sum of distance squares is 5500. The sum of distance times velocity is 385000. Division gives 70 km/s/Mpc, recovering the value used to construct the example.
:::
:::

:::example The scale slips
Multiply every distance by 1.1. Where does the slope move?
:::solution
The numerator acquires one factor of 1.1 while the denominator acquires two. The new slope is $70/1.1=63.64$ km/s/Mpc. Predicted velocities at the rescaled distances are unchanged, so the minimum residual scatter stays fixed.
:::
:::

:::warning The distances can be uncertain too
Actual distances contain statistical and calibration uncertainties, and neighbouring galaxies can share coherent motions. Selection by brightness also changes the sample. The five points illustrate an estimator and provide no independent observational value for $H_0$.
:::

:::quiz
All distances are underestimated by the same proportion. How does the fitted slope change?
- [x] It rises.
- [ ] It falls.
- [ ] It remains fixed.
:::solution
The horizontal scale contracts while the measured velocities stay fixed.
:::
:::

:::history A velocity–distance diagram (1929)
Hubble published a relation between distance estimates and radial velocities for nearby galaxies. The visible trend and its numerical calibration are distinct parts of the evidence.
:::

## Where this leads

At greater distances a straight line loses accuracy. Continue with [[expansion/lookback]].

:::summary
- Nearby radial motion contains both expansion and local contributions.
- A slope estimate depends on a chosen error model.
- A common distance bias can survive a good fit.
:::

## Exercises

:::exercise {level=1 check="700"}
For a rate of 70 km/s/Mpc, what is the expansion term at 10 Mpc in km/s?
:::solution
Multiply by ten to get 700 km/s.
:::
:::

:::exercise {level=1 check="-100"}
At 20 Mpc a galaxy has speed 1300 km/s and the model predicts 1400. Give the residual in km/s.
:::solution
Observed minus predicted gives −100 km/s.
:::
:::

:::exercise {level=1}
Can a nearby galaxy approach us in an expanding universe?
:::solution
Yes. Its local velocity towards us can outweigh the expansion term.
:::
:::

:::exercise {level=2 check="80"}
A point at 25 Mpc has speed 2000 km/s. What slope in km/s/Mpc joins it to the origin?
:::solution
Divide 2000 by 25 to obtain 80.
:::
:::

:::exercise {level=2}
For $H_0=70$ km/s/Mpc, compare a 350 km/s peculiar velocity with expansion at 50 Mpc.
:::solution
Expansion contributes 3500 km/s. The peculiar component is 10% of it.
:::
:::

:::exercise {level=2}
Why can fitting a slope through the origin differ from averaging the individual $v/d$ ratios?
:::solution
The slope formula weights each ratio by $d^2$. A direct mean gives every ratio the same weight.
:::
:::

:::exercise {level=3}
At distances 10, 20, 30, 40, 50 Mpc, velocities are 850, 1250, 2300, 2650, 3530 km/s. Find the RMS residual for a slope of 70 km/s/Mpc.
:::hint
Square before averaging.
:::
:::solution
Residuals are 150, −150, 200, −150 and 30 km/s. The mean of their squares is 21680 in squared speed units. Taking its square root gives about 147.2 km/s.
:::
:::

:::exercise {level=3}
Show why doubling every measured distance leaves the minimum RMS residual unchanged in a through-origin fit.
:::hint
Rescale the slope formula itself.
:::
:::solution
The fitted slope halves, so each product of fitted slope and measured distance stays the same. Each individual velocity residual is preserved, hence so is their RMS.
:::
:::
