A telescope returns to the same galaxy on twenty clear nights. A bright yellow star changes brightness, but gaps in the weather leave only fragments of its cycle. Can the fragments tell us the period, and can the period tell us the distance?

## Fold the observations before calibrating

:::definition Pulsating variable
A **classical Cepheid** is a pulsating star whose radius and temperature change periodically. Within the same population, pulsation mode and observing band, its mean absolute magnitude can be calibrated against the logarithm of its period.
:::

:::definition Phase folding
To **fold** observations with trial period $P$, choose an origin $t_0$ and plot the measured magnitude against the fractional part of $(t-t_0)/P$. Phases zero and one correspond to the same location in the cycle.
:::

:::example A recurring feature
Use an origin of day zero and a trial period of ten days. Compare days 3, 13 and 43.
:::solution
The quotients are 0.3, 1.3 and 4.3. All have phase 0.3. If the repeats are stable, observations at these times should agree within measurement noise.
:::
:::

:::widget cepheids
title: Fold a variable star
period: 8
span: 40
caption: Find the trial period that brings the earlier and later colours onto a single repeating curve. Try 5, 10 and 20 days, and extend the observing span. The vertical axis puts brighter values higher.
:::

At ten days, points sampled in different cycles line up. At five days, the two halves of a cycle pile on top of one another and disagree. At twenty days the points can still lie on a smooth curve, but there are two similar repetitions within that trial cycle. Choose the shortest period reproducing the full pattern within the errors.

## A teaching calibration

:::theorem A period-based distance
For this experiment only, adopt $M=-4-3\log_{10}(P/10)$, with $P$ in days. For mean magnitude $m$ and extinction $A$ in the same band, $d=10^{1+(m-M-A)/5}$ pc.
:::

:::proof
The first equation is an illustrative empirical calibration. It assigns an absolute magnitude to the period and uses ten days as the pivot. Substitute that $M$ into the geometric modulus from [[distances/modulus]]. A calibration of real observations would need measured coefficients and scatter.
:::

:::example Ten days
A star in the experiment has mean magnitude 16 and period ten days. Ignore extinction. Find the distance.
:::solution
The logarithm vanishes and $M=-4$. The modulus is 20, giving $10^5$ pc, or 100 kpc. In the plot the adopted mean is a full-cycle magnitude mean, held fixed for every trial.
:::
:::

:::example A false period
Keep the same source but adopt 20 days.
:::solution
The calibration returns $M=-4.903$. A brighter assigned source must be farther away to have the same measured brightness. The inferred distance jumps to about 152 kpc.
:::
:::

:::example A shared distance
Two Cepheids in one small region of a distant galaxy have the same extinction but periods of 10 and 20 days. Predict the apparent magnitude difference in this calibration.
:::solution
The common modulus and extinction cancel. The longer-period star should be $3\log_{10}2=0.903$ magnitudes brighter.
:::
:::

:::warning Sampling aliases
Observing at nearly identical times each night can make distinct periods look similar. Additional observations at a new cadence help. Also match the averaging convention of the calibration, since mean magnitude and magnitude of mean flux generally differ.
:::

:::quiz
What does a group of variables at approximately one distance reveal before any geometric calibration?
- [ ] Their exact absolute magnitudes
- [x] The slope of a period–brightness trend
- [ ] The distance in metres
:::solution
The common distance shifts the entire trend vertically. Its slope can survive an unknown offset if extinction and other effects are controlled.
:::
:::

:::history Periods and brightness (1912)
Leavitt reported a clear relationship between period and brightness for variables in the Small Magellanic Cloud. A geometric anchor supplied later is what turns a relative relation into an absolute distance indicator.
:::

## Where this leads

Supply the distances in [[expansion/hubble]] and test how a common calibration bias affects the result.

:::summary
- Fold observations by trial period.
- Check whether the full pattern repeats once per cycle.
- Use a calibration matched to population and band.
:::

## Exercises

:::exercise {level=1 check="0.5"}
Find the phase at day 25 for a ten-day period and origin zero.
:::solution
The fractional part of 2.5 is 0.5.
:::
:::

:::exercise {level=1 check="-4"}
For $M=-4-3\log_{10}(P/10)$ with $P=10$ days, give $M$.
:::solution
The logarithm is zero, leaving −4.
:::
:::

:::exercise {level=1}
A light curve rises towards a smaller magnitude. Is the star brightening?
:::solution
Yes. A lower magnitude corresponds to more flux.
:::
:::

:::exercise {level=2 check="4"}
How many cycles elapse between days 4 and 52 for a 12-day period?
:::solution
The 48-day separation contains $48/12=4$ cycles.
:::
:::

:::exercise {level=2}
With $M=-4$, $m=21$ and $A=0$, how far away is the source?
:::solution
The modulus is 25, giving $10^6$ pc or 1 Mpc.
:::
:::

:::exercise {level=2}
What does an extinction of 0.5 mag do to a distance of 100 kpc originally calculated with no extinction?
:::solution
Multiply by $10^{-0.5/5}=0.794$ for about 79.4 kpc.
:::
:::

:::exercise {level=3}
For the illustrative slope −3, derive how inferred distance scales with the period at fixed apparent magnitude and extinction.
:::hint
Keep only terms containing the period.
:::
:::solution
The modulus contains $+3\log_{10}P$ plus constants. Exponentiating one fifth of it gives $d\propto P^{0.6}$.
:::
:::

:::exercise {level=3}
A fit uses 9.9 days for a true ten-day signal. Estimate the phase drift accumulated in 99 days.
:::hint
Subtract cycle counts before removing the integer parts.
:::
:::solution
The trial accumulates $99/9.9=10$ cycles while the star completes $99/10=9.9$. The mismatch is 0.1 cycle.
:::
:::
