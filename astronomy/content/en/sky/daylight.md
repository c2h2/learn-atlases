A friend in Singapore writes that sunset hardly shifts through the year. A second observer at 52° north has time for a long evening walk in June and comes home from work in darkness in December. What changes if both places share the same rotating planet?

Think of a long exposure that records the Sun’s direction through a whole rotation. The path depends on latitude and on how far north or south of the celestial equator the Sun lies. The fraction of that path above the horizon sets the length of the day.

## Which noon and which sunrise?

:::definition Solar declination
The **solar declination** $\delta$ varies between approximately −23.4° and +23.4° because Earth’s rotation axis is tilted relative to the normal to its orbit. In a single day we treat it as constant.
:::

:::definition Local apparent solar time
**Solar noon** is the instant of the Sun’s upper transit across the local meridian. In local apparent solar time this is 12:00. In this model sunrise and sunset occur when the Sun’s centre crosses a flat geometric horizon.
:::

:::theorem The daylight arc
Let $X=-\tan\phi\tan\delta$ for latitude $\phi$ away from the poles. For $-1<X<1$, the sunset hour angle is $H_0=\arccos X$. In degrees this gives $2H_0/15$ hours of daylight.
:::

:::proof
Set the sine of altitude in [[sky/altitude]] to zero and divide by $\cos\phi\cos\delta$. This gives $\cos H=X$. The solutions are symmetric about noon. The sweep from sunrise to sunset spans twice the positive angle.
:::

:::example An equatorial year
Will moving the Sun north move sunrise earlier for an observer exactly on the equator?
:::solution
At zero latitude $X=0$ for every permitted declination. The hour angle is 90°, putting sunrise at 06:00 solar time. Noon altitude still changes.
:::
:::

:::example A northern summer
Estimate the geometric day at 52° north with the Sun at +23.4°.
:::solution
The product gives $X\approx-0.554$. Taking the inverse cosine gives about 123.6°. The day lasts about 16.48 hours and starts near 03:46 solar time.
:::
:::

:::widget daylight
title: Sunrise and sunset
latitude: 52
tilt: 23.4
caption: Keep latitude at 52°. Change the sign of the solar declination. Add the two daylight durations, then repeat at latitude 75° and watch what happens to the two horizon crossings.
:::

## When the crossings disappear

If $X<-1$, no hour angle satisfies the equation, and the Sun stays up. For $X>1$ it stays down. At equality the track only touches the horizon. The distinction between a tangency and a crossing matters when daylight approaches zero or 24 hours.

:::example The midnight Sun
Check the minimum altitude at latitude 75° north with declination +23.4°.
:::solution
At lower transit the height is $75+23.4-90=8.4$ degrees. Even at midnight the Sun’s centre is above the horizon.
:::
:::

:::example A long day with a low Sun
Compare the noon Sun at that site with a site at 23.4° north on the same day.
:::solution
At 75° the highest altitude is $90-(75-23.4)=38.4$ degrees. At 23.4° it is 90°. Day length and the concentration of sunlight on a horizontal surface are distinct quantities.
:::
:::

:::warning Why an almanac disagrees
An almanac commonly uses the first visible upper edge of the Sun, with an allowance for atmospheric refraction. Civil clocks also depend on time zone, longitude and sometimes seasonal clock changes. The model deliberately isolates the daily arc.
:::

:::quiz
What happens at zero declination in this model away from the poles?
- [x] The geometric day is twelve hours.
- [ ] The Sun passes overhead everywhere.
- [ ] The poles receive the highest noon Sun.
:::solution
The tangent of zero vanishes, giving a 90° sunset hour angle at every nonpolar site.
:::
:::

:::history Light at the lunar poles (2009)
NASA launched the Lunar Reconnaissance Orbiter. Its mapping of terrain and illumination helps distinguish long shadows from seasonal changes. Even a perfect clock cannot predict whether a nearby crater wall blocks a low Sun without a map of the terrain.
:::

## Where this leads

Once the visible interval is known, decide what will fit into the frame in [[telescopes/plate-scale]].

:::summary
- Solar noon fixes the zero of hour angle.
- Day length comes from the two horizon crossings.
- A missing crossing can indicate polar day or night.
- Geometric sunrise and reported sunrise use different conventions.
:::

## Exercises

:::exercise {level=1 check="10"}
A sunset hour angle of 75° gives how many hours of daylight?
:::solution
Twice the angle divided by 15 gives $150/15=10$ hours.
:::
:::

:::exercise {level=1 check="16"}
A day lasts eight hours. Give the local solar hour of sunset.
:::solution
Half the daylight falls after noon, so sunset is at $12+4=16$.
:::
:::

:::exercise {level=1}
Which sign of solar declination gives the longer day at 40° south?
:::solution
Negative declination makes both tangents negative, so $X<0$ and sunset lies more than six hours past noon.
:::
:::

:::exercise {level=2 check="70"}
Find the noon altitude in degrees at latitude +40° for declination +20°.
:::solution
Subtract the 20° zenith distance from 90° to get 70°.
:::
:::

:::exercise {level=2}
At 70° north with solar declination −23°, will the Sun rise?
:::solution
The maximum is $90-(70+23)=-3$ degrees. The centre stays below the geometric horizon.
:::
:::

:::exercise {level=2}
Estimate winter daylight at 52° north when the corresponding summer day lasts 16.48 hours and the declination changes sign.
:::solution
The two sunset angles are supplementary. Subtracting from 24 gives 7.52 hours.
:::
:::

:::exercise {level=3}
Derive the northern latitude at which the midnight Sun just touches the horizon when declination is +23.4°.
:::hint
Use the lower transit at hour angle 180°.
:::
:::solution
At lower transit the altitude reaches zero when the two angles sum to 90°. This gives $90-23.4=66.6$ degrees north.
:::
:::

:::exercise {level=3}
How can an equatorial site have the same noon altitude on two dates on opposite sides of an equinox? What else changes?
:::hint
Separate the distance from the zenith from the direction of that displacement.
:::
:::solution
Exactly on the equator the noon altitude depends on the absolute declination. Equal and opposite values give the same height, but the Sun culminates on opposite sides of the zenith.
:::
:::
