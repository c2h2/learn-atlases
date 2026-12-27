A radio pulse travels almost 300 metres in one microsecond. Suppose a receiver’s clock is just two microseconds ahead when it records signals from several satellites. Every satellite appears hundreds of metres too far away. How could the receiver work out both its location and the error in its own clock?

## A one-way trip between two clocks

A GPS receiver listens to transmissions that carry timing information and data describing the satellites’ orbits. It can estimate where a satellite was when a particular signal left. Comparing the signal’s transmission time with its reception time gives an apparent travel interval. The receiver does this for several satellites using its own clock.

:::definition Geometric range
The **geometric range** $r_i$ is the straight-line distance between transmitter $i$ at emission and the receiver at reception, with both positions expressed in a consistent frame. In a flat map, all points at a given range from a known transmitter form a circle. In three dimensions they form a sphere.
:::

:::definition Pseudorange
A **pseudorange** $P_i$ is the apparent signal travel time multiplied by the speed of light $c$. In the simplified model, satellite clocks have been corrected to a common time scale and propagation delays are ignored. The receiver clock has an unknown bias $b$, positive when it reads ahead.
:::

:::theorem One receiver, one common error
At a common reception epoch, $P_i=r_i+cb$. Subtracting a trial clock correction $\hat b$ from the measured time leaves an adjusted range $P_i-c\hat b=r_i+c(b-\hat b)$.
:::

:::proof
If the true reception time is $t$ and the transmission time is $t_i$, the ideal travel time is $t-t_i=r_i/c$. The receiver records $t+b$ for arrival. Subtract $t_i$ and multiply by $c$. The error $cb$ enters every range once because each signal travels one way.
:::

:::example Two microseconds
Take $c=299792458$ m/s. How large is the common range error from a receiver bias of +2 microseconds?
:::solution
Multiply the speed by $2\times10^{-6}$ seconds. The result is 599.584916 m, about 599.6 m. An echo calculation would halve a round trip. Here the transmission began at a different instrument and travelled directly to the receiver.
:::
:::

## Finding a common intersection

The experiment shrinks the problem to a flat map. Three fixed transmitters labelled A, B and C are each 4 km from the known demonstration point. Those short distances make a small clock error easy to see. The receiver is the central dot. Each circle shows the possible locations allowed by one adjusted range.

:::widget gps
title: How does GPS use a fourth satellite?
bias: 2
fix: 0
caption: Leave Clock bias at 2 microseconds and Correction at zero. Press Compare. Increase Correction to 2 and watch the three circles meet at the receiver. Continue to 3. Check the sign of the remaining error and decide whether the circles are too small or too large.
:::

:::example Too much correction
What radius appears at 2 microseconds of bias and 3 microseconds of correction?
:::solution
The residual bias is −1 microsecond. The radius becomes $4-0.299792458=3.700207542$ km, shown as about 3.700 km. The central receiver lies outside each circle.
:::
:::

:::example A clue that survives the clock error
Two pseudoranges measured together are 5.80 and 4.30 km. What can be inferred before the receiver bias is known?
:::solution
Subtract the two equations. The common term $cb$ cancels, leaving $r_1-r_2=1.50$ km. The first transmitter is 1.50 km farther away than the second. The individual ranges remain unknown.
:::
:::

## Why a fourth satellite helps

In a flat map the receiver has two unknown coordinates and one clock bias. Three independent range observations can supply three equations. In three dimensions the location has three unknown coordinates. A common clock bias brings the count to four. A conventional standalone GPS position and time solution therefore needs at least four independent satellite measurements when no other position or time information is supplied.

:::example One extra dimension
Suppose the height is known exactly in a local Cartesian model. How many independent unknowns remain?
:::solution
Two horizontal coordinates and the receiver clock bias remain. Three independent equations may suffice locally. A height restriction supplies information that would otherwise have to come from another measurement.
:::
:::

:::warning Counting equations is only the beginning
Range equations are nonlinear. Some geometries produce ambiguous or poorly constrained solutions. Real receivers use additional satellites when available and account for satellite motion, Earth’s rotation, atmospheric delays and clock corrections. The illustration fixes the receiver to show the effect of a common bias. A working receiver must estimate position and bias together.
:::

:::quiz
A positive receiver clock bias increases every pseudorange by the same amount. Which combination removes it?
- [ ] The sum of two pseudoranges
- [ ] The average of all pseudoranges
- [x] The difference of two simultaneous pseudoranges
:::solution
Subtracting removes the common additive term, while averaging preserves it.
:::
:::

:::history Full operational capability (1995)
GPS reached full operational capability. The system combines a satellite constellation, ground control and receivers that estimate position and time. Position and clock estimation are linked by the same travel-time observations.
:::

## Where this leads

Compare the need for clock synchronisation with the round-trip method in [[navigation/echo]], then revisit the origin of rate errors in [[navigation/quartz]].

:::summary
- A GPS signal gives a one-way travel-time measurement.
- The receiver clock contributes a common range error.
- Three coordinates and one clock bias require four independent constraints.
:::

## Exercises

:::exercise {level=1 check="4"}
How many scalar unknowns describe a three-dimensional receiver position and one clock bias?
:::solution
Three position coordinates plus the bias give four.
:::
:::

:::exercise {level=1 check="300"}
Approximate $c$ as $3\times10^8$ m/s. What one-way range error in metres follows from +1 microsecond of clock bias?
:::solution
Multiply by $10^{-6}$ seconds to obtain +300 m.
:::
:::

:::exercise {level=1 check="-1"}
A receiver bias is +2 microseconds and a correction of +3 microseconds is subtracted. Give the residual bias in microseconds.
:::solution
The residual is $2-3=-1$ microsecond.
:::
:::

:::exercise {level=2}
A true range is 4 km. Use 0.300 km per microsecond to find the pseudorange with a +5 microsecond receiver bias.
:::solution
The extra distance is $5(0.300)=1.5$ km. The pseudorange is 5.5 km.
:::
:::

:::exercise {level=2}
Two simultaneous pseudoranges are 12.4 and 9.8 km. What is their geometric range difference when the only error is the common receiver bias?
:::solution
Their difference is $12.4-9.8=2.6$ km because the common offset cancels.
:::
:::

:::exercise {level=2}
Why does one satellite measurement in three dimensions usually define a sphere only after the clock bias is specified?
:::solution
The sphere needs a geometric radius. The measured pseudorange includes an unknown additive distance until the clock contribution is removed.
:::
:::

:::exercise {level=3}
Three noncollinear transmitters in a plane are at equal pseudoranges from one receiver. Assuming a common bias only, where must the receiver be?
:::hint
First take differences to remove the receiver bias.
:::
:::solution
Equal pseudoranges imply equal true ranges. A point equidistant from each pair lies on its perpendicular bisector. The two independent bisectors intersect at the circumcentre of the triangle.
:::
:::

:::exercise {level=3}
A model has five satellite pseudoranges and four unknowns. Why might the fifth measurement help, and why might it fail to correct a shared bias in every satellite timestamp?
:::hint
Compare independent errors with a term common to all equations.
:::
:::solution
An extra independent measurement provides a consistency check and can reduce random error in a fit. An identical shift of all transmission times adds the same distance to every equation, which the solution can absorb into the receiver clock estimate.
:::
:::
