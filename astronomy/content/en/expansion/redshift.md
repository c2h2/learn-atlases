Three narrow lines from a distant galaxy lie at 868, 972.2 and 1312.6 nanometres. None sits at the familiar visible wavelength of the hydrogen line you expected. Divide all three by two. A recognisable pattern reappears, including the separations between the lines.

## A dimensionless observation

:::definition Spectroscopic redshift
For an identified line, the **redshift** $z$ is the fractional change in wavelength, $z=(\lambda_{\rm obs}-\lambda_{\rm em})/\lambda_{\rm em}$. Equivalently, $1+z$ is the wavelength ratio. The definition itself does not specify why the wavelength changed.
:::

:::definition Scale factor
In a homogeneous expanding universe the **scale factor** $a(t)$ describes how proper separations of freely comoving points change with cosmic time. Choose $a=1$ today. A bound system such as a planetary orbit need not follow this expansion.
:::

:::theorem A wavelength clock
For a comoving emitter and receiver in an ideal homogeneous universe, $1+z=a_{\rm obs}/a_{\rm em}$. Light emitted when the scale was half today’s has twice its emitted wavelength on arrival.
:::

:::proof
A radial light ray crosses comoving coordinate distance $\int c\,dt/a(t)$. Two neighbouring crests travel between the same comoving endpoints, so the integrals for them are equal. Subtract their common part. The tiny leftover intervals obey $\Delta t_{\rm obs}/a_{\rm obs}=\Delta t_{\rm em}/a_{\rm em}$. Multiplying each local wave period by $c$ gives its local wavelength.
:::

:::example Identifying the pattern
Test the opening lines against the rounded laboratory wavelengths 434.0, 486.1 and 656.3 nm.
:::solution
All three observed-to-emitted ratios equal two. Their redshift is $2-1=1$. The match is stronger evidence than an assignment based on a single isolated feature.
:::
:::

:::widget redshift
title: A cosmological spectrum
redshift: 1
caption: Move from $z=0$ to $z=2$. Track the same coloured marks on the two rows. Measure how both the central wavelengths and the gaps scale.
:::

:::example A line outside the band
Can a spectrograph covering 400 to 1000 nm detect the redshifted 656.3 nm line at $z=1$?
:::solution
The line arrives at 1312.6 nm, beyond the detector’s upper limit. The 486.1 nm line appears at 972.2 nm and remains within range.
:::
:::

## Time stretches with the wavelength

:::example A transient source
A brightness feature lasts six days in the source frame. How long does it last for a comoving observer today if $z=2$?
:::solution
The same arrival-time ratio applies to short successive signals when expansion changes negligibly during the event. Multiplication by three gives 18 days.
:::
:::

:::example Two stretches
Cosmic expansion stretches wavelengths by 1.5 and local motion contributes another factor 1.002. Find the net redshift.
:::solution
The factors multiply to 1.503. The redshift is 0.503, slightly different from adding 0.5 and 0.002 directly.
:::
:::

:::warning Redshift is measured before velocity
The small-speed formula in [[light/doppler]] does not define a unique recession speed at large cosmological redshift. A distance or expansion rate also requires a model or independent measurements. Local motions can dominate for nearby galaxies.
:::

:::quiz
For $z=3$ and $a_{\rm obs}=1$, what was the emission scale factor?
- [x] 0.25
- [ ] 0.333
- [ ] 3
:::solution
The scale factor is the reciprocal of $1+z=4$.
:::
:::

:::history Expansion and observations (1927)
Lemaître linked an expanding relativistic model to galaxy distances and velocities and estimated a rate of expansion. Linking a measured spectrum to a changing cosmic scale requires a physical interpretation of the data.
:::

## Where this leads

Estimate the local slope in [[expansion/hubble]] or compare model distances in [[expansion/lookback]].

:::summary
- The stretch factor is $1+z$.
- Multiple lines test the identification.
- Short time intervals stretch by the same cosmological factor.
- Redshift alone does not give a model-independent distance.
:::

## Exercises

:::exercise {level=1 check="2"}
Find the redshift of a 500 nm line observed at 1500 nm.
:::solution
The ratio is three. Subtracting one gives $z=2$.
:::
:::

:::exercise {level=1 check="900"}
Find the observed wavelength in nm of a 600 nm feature at redshift 0.5.
:::solution
Multiply by 1.5 to obtain 900 nm.
:::
:::

:::exercise {level=1}
Does positive redshift increase or decrease observed frequency?
:::solution
The observed wavelength grows, so frequency decreases because their product is $c$.
:::
:::

:::exercise {level=2 check="0.2"}
A source is observed today at $z=4$. Find its emission scale factor.
:::solution
It is $1/(1+4)=0.2$.
:::
:::

:::exercise {level=2}
At $z=1.5$ a transient lasts 25 observed days. How long is it in its source frame?
:::solution
Divide by 2.5 to recover ten days.
:::
:::

:::exercise {level=2}
Two rest lines are separated by 30 nm. What is the separation at $z=0.4$?
:::solution
Both wavelengths multiply by 1.4, so their difference becomes 42 nm.
:::
:::

:::exercise {level=3}
Lines at 400 and 600 nm seem to appear at 800 and 1100 nm. Can one common redshift explain both?
:::hint
Form each wavelength ratio independently.
:::
:::solution
The ratios are 2 and about 1.833. Without substantial errors the identifications conflict, so check the assignments or calibration.
:::
:::

:::exercise {level=3}
Light is emitted at scale 0.2 and received at scale 0.5 by another comoving observer. Find the redshift measured then.
:::hint
Use the actual reception epoch.
:::
:::solution
The ratio is $0.5/0.2=2.5$, giving $z=1.5$. Using today’s scale in the numerator would answer a different question.
:::
:::
