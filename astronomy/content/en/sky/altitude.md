At eleven in the evening you take your telescope onto the balcony. The star you want to photograph is sinking towards the roof of the house next door. Can you work out how much observing time you have left without waiting for the star to disappear?

First turn the roof into a number. Imagine a horizontal line from your eye. If the roof rises one metre above that line for every horizontal metre of distance, it makes a 45° angle. We will start with a lower, level obstruction at 30° and ignore bending of light by the air.

## Two ways to name a direction

:::definition Altitude
The **altitude** $h$ is the angle above the observer’s horizon. The point straight overhead, the zenith, has $h=90^\circ$. A negative value puts a target below the geometric horizon.
:::

:::definition Declination and hour angle
**Declination** $\delta$ measures angular position north of the celestial equator, with negative values to the south. **Hour angle** $H$ measures westward rotation from the local meridian. At upper transit the star crosses that meridian at $H=0$.
:::

Picture the celestial equator as Earth’s equator projected onto the sky. Earth turns once relative to distant stars in a sidereal day, about 23 hours and 56 minutes on a mean solar clock. Divide this turn into 24 sidereal hours. A change of one hour in hour angle therefore corresponds to 15°.

:::example Before transit
A star crosses your meridian in two sidereal hours. What is its current hour angle?
:::solution
The angle increases towards zero, so it is $-2$ hours, or $-30^\circ$. On a dial running from zero to 24 the same angle reads 22 hours.
:::
:::

## Project the star onto the vertical

:::theorem Altitude at latitude $\phi$
For a distant star above a level observing site, $\sin h=\sin\phi\sin\delta+\cos\phi\cos\delta\cos H$. Use angular units consistently.
:::

:::proof
Choose axes pointing to the intersection of equator and local meridian, west along the equator, and towards the north celestial pole. In that frame the star has unit direction $(\cos\delta\cos H,\cos\delta\sin H,\sin\delta)$ and the local vertical is $(\cos\phi,0,\sin\phi)$. Their dot product is the cosine of the angle from the zenith, which equals the sine of altitude.
:::

A useful shortcut appears when the star is highest.

:::example A tilted sky
At latitude 35° north, how high can a star of declination +20° climb?
:::solution
At transit, $\cos H=1$, so $\sin h=\cos(\phi-\delta)$. The distance from the zenith is the absolute latitude–declination difference, 15°. Subtract it from 90° to get 75°.
:::
:::

:::widget altitude
title: A star above the horizon
latitude: 35
declination: 20
hour: 3
caption: Start with the 30° roofline. Find both crossings by moving the hour angle, then change the latitude to −35° while leaving the star fixed. Which site offers a longer window?
:::

:::example The roof test
At the original site, when does the star fall below 30°?
:::solution
Set $h=30^\circ$ and isolate $\cos H$. The result is $(0.5-\sin35^\circ\sin20^\circ)/(\cos35^\circ\cos20^\circ)\approx0.395$. The crossing angle is about 66.75°, or 4.45 sidereal hours after transit. The other crossing is equally early.
:::
:::

:::example The remaining time
At the moment you notice the star it is three sidereal hours past transit. Can you start a two-hour run?
:::solution
Only $4.45-3=1.45$ sidereal hours remain, roughly 87 minutes. The 8.9-hour total window includes the time before transit that you missed.
:::
:::

:::warning A window is only a first cut
A star above the roof at noon may be lost in daylight. Intersect the altitude window with darkness and the actual roof profile in the direction of the star. A single altitude also leaves a rising and a setting solution on most tracks.
:::

:::quiz
What would exchanging $H$ for $-H$ do at fixed latitude and declination?
- [ ] Reverse the sign of altitude
- [x] Leave altitude unchanged
- [ ] Move the star to the zenith
:::solution
Cosine is even. The altitude curve is symmetric about transit even though the star occupies a different part of the sky at most paired times.
:::
:::

:::history An observatory for navigation (1675)
The Royal Observatory was founded at Greenwich. Accurate sky positions and clocks mattered to sailors trying to establish longitude. A timing observation at a known meridian gives an anchor for a changing sky.
:::

## Where this leads

Carry the same projection into [[sky/daylight]] or change viewpoint completely in [[sky/moon]].

:::summary
- Declination locates the star relative to the celestial equator.
- One sidereal hour of rotation is 15°.
- At upper transit the zenith distance equals $\lvert\phi-\delta\rvert$.
- A roof imposes an altitude threshold in addition to the horizon.
:::

## Exercises

:::exercise {level=1 check="45"}
Convert three hours of hour angle to degrees.
:::solution
Each hour gives 15°, so $3\times15=45$ degrees.
:::
:::

:::exercise {level=1 check="90"}
At the equator, what altitude in degrees does a star on the celestial equator reach at upper transit?
:::solution
Both angles are zero. The zenith distance vanishes, giving 90° altitude.
:::
:::

:::exercise {level=1}
A star’s altitude is −5°. Should a taller tripod normally bring it into view on a flat plain?
:::solution
It is below the geometric horizon. A small change in eye height has a negligible effect on a five-degree deficit.
:::
:::

:::exercise {level=2 check="20"}
Find the maximum altitude in degrees of a star at declination −20° seen from 50° north.
:::solution
The separation from the zenith at transit is $50-(-20)=70$ degrees. The maximum is $90-70=20$ degrees.
:::
:::

:::exercise {level=2 check="8"}
How many sidereal hours does an equatorial star spend above 30° for an observer on Earth’s equator each day?
:::solution
Here $\sin h=\cos H$. At 30° the two solutions are ±60°, spanning 120°, or 8 hours.
:::
:::

:::exercise {level=2}
At latitude 70° north, does a star at declination +40° set?
:::solution
At lower transit take $\cos H=-1$. The sine of altitude is $-\cos(70^\circ+40^\circ)=\sin20^\circ$. Even the minimum altitude is positive.
:::
:::

:::exercise {level=3}
Upper transit is at 22:00. A roof allows three hours on either side, while darkness lasts from 20:30 to 04:00. How much usable time remains? Ignore the sidereal correction.
:::hint
Write both ranges across midnight.
:::
:::solution
The roof permits 19:00 to 01:00. The common interval is 20:30 to 01:00, or four and a half hours.
:::
:::

:::exercise {level=3}
An observer measures a maximum altitude of 60° from latitude +25°. Can they infer a unique declination?
:::hint
The zenith distance loses a sign.
:::
:::solution
The distance to the zenith is 30°, so $\delta=25^\circ\pm30^\circ$. Both +55° and −5° work. Record whether the transit occurred north or south of the zenith to select the answer.
:::
:::
