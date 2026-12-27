Two stars have nearly identical absorption lines and therefore appear to have similar atmospheric temperatures. One looks much redder in broad-band images. A cloud between that star and the telescope can explain both the change in colour and a loss of light. How much light has gone missing?

## Separate dimming from reddening

:::definition Extinction
**Extinction** in a band $X$ is $A_X=m_{\rm obs,X}-m_{\rm clear,X}$. It includes light absorbed or scattered out of the direct beam. The transmitted fraction in a simple foreground screen is $10^{-0.4A_X}$.
:::

:::definition Colour excess
Write $B$ and $V$ for magnitudes in a blue and a visual band. The **colour excess** $E(B-V)=(B-V)_{\rm obs}-(B-V)_0$ compares the observed colour index with the intrinsic one for that star.
:::

A positive colour excess means the blue magnitude has increased more than the visual magnitude. The blue flux has been reduced by a larger fraction. The star can look redder even though its intrinsic spectrum has stayed fixed.

:::theorem From a difference to a correction
For a foreground screen, $E(B-V)=A_B-A_V$. If an extinction law supplies $R_V=A_V/E(B-V)$, then $A_V=R_V E(B-V)$ and $A_B=(R_V+1)E(B-V)$.
:::

:::proof
Write each observed magnitude as the unobscured magnitude plus its extinction. Subtract the two bands. Both distance moduli cancel, leaving the original colour and the extinction difference. The last two expressions follow by substituting the assumed ratio.
:::

:::example Measuring excess
A star has $B=15.1$, $V=14.8$ and expected intrinsic colour −0.2. Find the excess.
:::solution
The observed index is $15.1-14.8=0.3$. Subtract the negative intrinsic value to obtain $0.3-(-0.2)=0.5$ mag.
:::
:::

:::widget dust
title: Dust and reddening
extinction: 1.55
ratio: 3.1
caption: Start with $A_V=1.55$ and $R_V=3.1$. Increase the ratio while holding the visual extinction fixed. Each bar shows the surviving fraction in its own band. Compare the blue bar with the unchanged visual bar.
:::

:::example Two transmissions
Use the previous colour excess with the illustrative ratio 3.1. How much flux reaches the detector in each band?
:::solution
The extinctions are 1.55 in V and 2.05 in B. Transmission is $10^{-0.62}=0.240$ in V and $10^{-0.82}=0.151$ in B, so the blue band loses about 85% of its original flux.
:::
:::

## When colour is not enough

:::example A grey screen
Suppose the foreground removes exactly half the light in both bands. What does the colour tell you?
:::solution
Each extinction is about 0.753 mag. Their difference is zero even though the flux has halved. The ratio $R_V$ is undefined here. A colour alone misses this grey component.
:::
:::

:::example Changing the dust law
For an excess of 0.5 mag compare $R_V=3.1$ and $R_V=4.1$. How much does the corrected distance change at fixed $V$ and $M_V$?
:::solution
The latter extinction is 0.5 mag larger. The distance modulus falls by 0.5, so the distance ratio is $10^{-0.5/5}=0.794$. The second estimate is about 21% smaller.
:::
:::

:::warning Stars and dust can be mixed
Different stars in a galaxy may sit in front of, behind or within a dust layer. Light scattered into the measurement aperture can also matter. An integrated galaxy colour cannot usually be corrected as if every star lay behind the same screen.
:::

:::quiz
Which observation is needed to measure a colour excess from an observed $B-V$?
- [ ] The telescope diameter alone
- [ ] The orbital period of Earth
- [x] An estimate of the intrinsic colour
:::solution
The excess is defined by comparing with the star’s unobscured colour.
:::
:::

:::history Dust between the stars (1930)
Trumpler showed that open clusters appeared progressively fainter than a transparent Galaxy would predict. Independent estimates of cluster sizes helped expose the systematic loss of starlight.
:::

## Where this leads

Compare a galaxy’s visible distribution with its dynamical mass in [[galaxies/rotation]].

:::summary
- Extinction measures lost light in magnitudes.
- Colour excess measures a difference in extinction.
- A total correction needs an extinction law or additional information.
:::

## Exercises

:::exercise {level=1 check="0.4"}
If $A_B=1.4$ and $A_V=1$, find $E(B-V)$ in magnitudes.
:::solution
Subtract to get $1.4-1=0.4$.
:::
:::

:::exercise {level=1 check="1.2"}
With $R_V=3$ and excess 0.4, find $A_V$.
:::solution
The product is $3\times0.4=1.2$ mag.
:::
:::

:::exercise {level=1}
What colour change follows if blue light suffers greater extinction than visual light?
:::solution
The colour index increases, meaning the source appears redder.
:::
:::

:::exercise {level=2 check="10"}
For 2.5 magnitudes of extinction, what percentage of the original flux survives?
:::solution
The factor is $10^{-1}=0.1$, hence 10%.
:::
:::

:::exercise {level=2}
A source has $B-V=0.7$ and intrinsic colour 0.5. Find $A_B$ with $R_V=3.1$.
:::solution
The excess is 0.2 and the blue extinction is $4.1\times0.2=0.82$ mag.
:::
:::

:::exercise {level=2}
If two successive screens transmit 50% and 20% respectively, what is the combined extinction?
:::solution
Transmission multiplies to 0.1. Taking $-2.5\log_{10}0.1$ gives 2.5 mag.
:::
:::

:::exercise {level=3}
Show why equal foreground extinctions in B and V can bias distance without changing colour.
:::hint
Compare a difference of bands with a single band.
:::
:::solution
Subtracting the bands cancels the common extinction. Ignoring it in the distance modulus leaves an extra $A_V$, so distance is too large by a factor $10^{A_V/5}$.
:::
:::

:::exercise {level=3}
Half of a galaxy’s intrinsic flux is unobscured. The other half passes through dust transmitting 10%. Find the total attenuation in magnitudes.
:::hint
Add transmitted fluxes before taking logarithms.
:::
:::solution
The surviving fraction is $0.5+0.5(0.1)=0.55$. The attenuation is $-2.5\log_{10}0.55\approx0.649$ mag.
:::
:::
