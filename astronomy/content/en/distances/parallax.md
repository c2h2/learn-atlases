A star is at exactly the same apparent position on two successive birthdays. Has it stayed still all year? Earth returns to almost the same place in its orbit on those dates. Two photographs a year apart can miss the star’s entire annual excursion.

## Measuring half a swing

:::definition Annual parallax
The **annual parallax** $p$ is the angle corresponding to a transverse baseline of one astronomical unit at a star’s distance, in the small-angle approximation. For a circular terrestrial orbit it is the angular semimajor axis of the star’s parallactic ellipse.
:::

:::definition Proper motion
A star’s **proper motion** $\mu$ is its angular drift relative to a reference frame on the sky. In one coordinate over a few years it is often well approximated by a constant rate, expressed here in milliarcseconds per year. One arcsecond equals 1000 milliarcseconds (mas).
:::

:::theorem A geometric distance
When parallax is accurately measured, the distance in parsecs is $d=1/p$ for $p$ in arcseconds, or $d=1000/p$ for $p$ in mas.
:::

:::proof
In radians the angle is the transverse baseline divided by distance. A parsec is $648000/\pi$ astronomical units, matching the number of arcseconds in a radian. Converting the angle to arcseconds and the distance to parsecs cancels these two conversion factors.
:::

:::example Two opposite views
Measured along the long axis after drift removal, two extreme positions differ by 80 mas. Find the distance.
:::solution
The extrema use a baseline of two astronomical units. Halve the difference to get $p=40$ mas. The distance is $1000/40=25$ pc.
:::
:::

## Reading a moving baseline

In the experiment the measured coordinate is $x(t)=\mu t+p\cos(2\pi t)$ in mas, with $t$ in years. We choose the start date and axis so the annual term begins at maximum. A real fit uses the orbit of the observer projected towards the particular star and also includes an unknown position offset.

:::widget parallax
title: A star against the background
distance: 25
motion: 15
month: 8
caption: Start at 25 pc and a drift of 15 mas per year. Compare months 0, 6 and 12. Then reverse the drift. The annual wave keeps the same height relative to the dashed line.
:::

:::example Same season
Using the initial settings, predict the position difference between month 0 and month 12.
:::solution
The cosine is one on both dates. The parallax term cancels and the difference equals the full year’s drift of 15 mas.
:::
:::

:::example A misleading half-year
Find the position at month 6 and compare it with the first measurement.
:::solution
The drift is 7.5 mas and the annual offset is −40 mas, giving −32.5 mas. Starting at +40 mas, the star appears to move only 72.5 mas. Removing the trend recovers the full 80 mas swing.
:::
:::

:::example Inverting uncertain data
A high-quality parallax is $10.0\pm0.2$ mas. Estimate the distance range corresponding to these two endpoints.
:::solution
The larger angle gives the nearer endpoint, $1000/10.2=98.04$ pc. The smaller gives $1000/9.8=102.04$ pc. At this precision 100 ± 2 pc is a useful approximation.
:::
:::

:::warning A noisy reciprocal
A fitted parallax can be negative because measurement noise can overwhelm the small annual signature. Taking an absolute value before inversion loses information and creates bias. A weak detection calls for an uncertainty model with physically plausible distances.
:::

:::quiz
Which change halves the annual angular amplitude?
- [x] Doubling the distance
- [ ] Doubling the proper motion
- [ ] Waiting two years
:::solution
The geometric amplitude is inversely proportional to distance for a fixed observing orbit.
:::
:::

:::history A geometric distance to 61 Cygni (1838)
Bessel published a stellar parallax for 61 Cygni, measuring an angular shift far below one arcsecond. The measurement made a distance accessible through angles alone once the size of Earth’s orbit was supplied.
:::

## Where this leads

Combine a measured distance with a brightness in [[distances/modulus]].

:::summary
- Parallax is a semi-amplitude.
- Use milliarcseconds with $d=1000/p$ in parsecs.
- Same-season positions isolate steady drift.
- A noisy parallax needs careful inference.
:::

## Exercises

:::exercise {level=1 check="50"}
Find the distance in parsecs for a precise 20 mas parallax.
:::solution
The reciprocal conversion gives $1000/20=50$ pc.
:::
:::

:::exercise {level=1 check="10"}
A star lies at 100 pc. Give its parallax in mas.
:::solution
The angle is $1000/100=10$ mas.
:::
:::

:::exercise {level=1}
A position changes by 4 mas between identical orbital phases one year apart. Which model term explains it?
:::solution
The annual term repeats. The change gives the one-year proper motion displacement.
:::
:::

:::exercise {level=2 check="40"}
After drift removal a full excursion is 50 mas. Find the distance in pc.
:::solution
Half is 25 mas, so $1000/25=40$ pc.
:::
:::

:::exercise {level=2}
Proper motion is −12 mas per year. What offset accumulates in eight months?
:::solution
Multiply by $8/12$ of a year, giving −8 mas.
:::
:::

:::exercise {level=2}
Why does a source at twice the distance have twice the fractional parallax uncertainty for the same angular error?
:::solution
The parallax halves while the absolute error stays fixed. The ratio of error to parallax therefore doubles.
:::
:::

:::exercise {level=3}
At annual phases 0, 0.5 and 1 the positions are 30, −5 and 40 mas. Allow an unknown constant offset. Find parallax and proper motion.
:::hint
Linear drift at the midpoint is the mean of the endpoint drifts.
:::
:::solution
Endpoint difference gives 10 mas per year. The average endpoint position is 35 mas, so the middle observation lies 40 mas below the interpolated upper extreme. The parallax is 20 mas.
:::
:::

:::exercise {level=3}
Could three consecutive observations at the same season distinguish an unknown position offset from parallax?
:::hint
Write the cosine at integer years.
:::
:::solution
No. The same parallax contribution appears in every observation and can be absorbed into the constant offset. A different orbital phase is essential.
:::
:::
