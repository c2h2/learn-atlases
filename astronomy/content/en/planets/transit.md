An unresolved star loses one part in a hundred of its light for a few hours and then recovers. A month later the pattern repeats. You cannot see the silhouette, yet the missing light can measure its size. The first task is to decide whether the whole silhouette ever fits inside the stellar disc.

## Ratios on the sky

:::definition Transit depth
A **transit** occurs when a companion passes in front of the star in projection. For baseline flux $F_0$ and minimum flux $F_{\min}$, the fractional **depth** is $d=(F_0-F_{\min})/F_0$.
:::

:::definition Impact parameter
Let $k=R_p/R_\star$ be the radius ratio, with $k<1$. The **impact parameter** $b$ is the closest projected centre-to-centre separation measured in stellar radii. The track through the centre has $b=0$.
:::

:::theorem Area of a dark silhouette
For a dark planet and a uniformly bright stellar disc without extra light, $d=k^2$ if $b\le1-k$. For $1-k<b<1+k$ the event is grazing and $d<k^2$. At $b\ge1+k$ the depth is zero.
:::

:::proof
Uniform surface brightness makes lost flux proportional to blocked area. At closest approach the planet fits entirely inside the star when $b+k\le1$. Then the lost fraction is $\pi R_p^2/(\pi R_\star^2)$. A partial overlap covers less area. The outer edges separate when their centres are at least the sum of the radii apart.
:::

:::example A one-percent event
A flat-bottomed dip reaches 99% of baseline. Estimate the radius ratio in the uniform model.
:::solution
The depth is $1-0.99=0.01$. Its square root is 0.1, so the companion radius is one tenth of the stellar radius.
:::
:::

:::widget transit
title: Transit light curve
radius: 0.1
impact: 0.45
position: -0.4
caption: Slide the planet along the chord. With a radius ratio of 0.1 compare impact parameters 0.45, 1 and 1.15. Watch the colour marker on the curve during entry and exit.
:::

## Chords and contamination

:::example A shorter chord
At $k=0.1$, how far does the centre travel across the sky from first contact to last when $b=0$ and when $b=0.66$?
:::solution
At contact the centre separation is 1.1 stellar radii. The full chord has length $2\sqrt{1.1^2-b^2}$. Substitution gives 2.2 and 1.76 stellar radii respectively. At equal projected speed the second event is 20% shorter.
:::
:::

:::example Translating the ratio
A star has radius 500000 km. A complete non-grazing transit removes 0.25% of its light. Estimate the planet radius.
:::solution
The fractional depth is 0.0025, so $k=0.05$. The result is $500000\times0.05=25000$ km. A revised stellar radius would rescale that result directly.
:::
:::

:::example Dilution by another star
A faint neighbouring star adds 25 flux units to a target of 100 units. The target loses one unit. What depth is recorded?
:::solution
The loss is measured against 125 units, so the apparent depth is $1/125=0.008$. Ignoring the neighbour gives a radius ratio near 0.089 instead of 0.1.
:::
:::

:::warning A transit candidate needs checks
A grazing stellar eclipse can mimic a planet. Most stellar discs are dimmer near their edges, so even a fully interior planet need not give a flat bottom. Use repeated events, colour information and velocity measurements to test the interpretation.
:::

:::quiz
For a fixed orbit, what would a larger value of $b$ usually shorten?
- [ ] The orbital period
- [x] The transit duration
- [ ] The stellar radius
:::solution
At the same projected speed a shorter path between contacts gives a shorter event.
:::
:::

:::history A dedicated transit survey (2009)
NASA launched the Kepler spacecraft to monitor many stars for repeated dips in light. A survey favours large companions and short periods because deep, repeated dips stand out.
:::

## Where this leads

Use [[planets/wobble]] to ask about the mass of the object whose radius you have just measured.

:::summary
- Work with fractional flux loss.
- A fully overlapping dark disc blocks a fraction $k^2$ in the uniform model.
- Grazing geometry and extra light reduce the measured depth.
:::

## Exercises

:::exercise {level=1 check="4"}
A dark planet with $k=0.2$ fully crosses a uniform star. Give the depth as a percentage.
:::solution
The fraction is $0.2^2=0.04$, or 4%.
:::
:::

:::exercise {level=1 check="0.03"}
A uniform-star transit has fractional depth 0.0009 without grazing. Find the radius ratio.
:::solution
Take the square root to obtain 0.03.
:::
:::

:::exercise {level=1}
Is $b=1.3$ a transit for $k=0.1$?
:::solution
No. The centre separation exceeds $1+k=1.1$.
:::
:::

:::exercise {level=2 check="0.8"}
For $k=0.2$ what is the largest impact parameter allowing full overlap at midpoint?
:::solution
The boundary is $1-k=0.8$.
:::
:::

:::exercise {level=2}
A target contributes 80% of the baseline flux and loses 5% of its own light. What does the observer measure?
:::solution
Multiply $0.8\times0.05=0.04$ for a 4% observed dip.
:::
:::

:::exercise {level=2}
A radius ratio of 0.08 is secure, but the stellar radius increases by 15% after recalibration. What happens to the inferred planet radius?
:::solution
The planet radius is the product of the two values, so it increases by the same 15%.
:::
:::

:::exercise {level=3}
At $k=0.1$ and $b=0.54$, find the projected track length during full overlap in stellar radii.
:::hint
Use the difference of radii for internal contact.
:::
:::solution
The full-overlap boundary is at centre separation 0.9. The length is $2\sqrt{0.9^2-0.54^2}=1.44$.
:::
:::

:::exercise {level=3}
A grazing transit on a uniform star removes 1% of its light. Is 0.1 an upper or lower bound on $k$?
:::hint
Compare covered area with total silhouette area.
:::
:::solution
The overlapping area is smaller than the whole planet disc. Since $0.01<k^2$, the planet radius ratio must exceed 0.1, making it a lower bound.
:::
:::
