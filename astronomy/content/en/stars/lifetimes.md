In a young cluster the brightest blue stars often lie along a well-populated main sequence. In an older cluster the upper end bends away. The more massive stars began with more fuel. Why were they the first to run short of hydrogen in their cores?

## Fuel divided by power

:::definition Main-sequence lifetime
The **main-sequence lifetime** is the time a star spends in the phase powered primarily by hydrogen fusion in its core. Leaving the main sequence ends that phase. The star can continue to shine through later stages.
:::

:::definition Turnoff
The **turnoff** is where members of a roughly coeval stellar population begin to depart from the main sequence in a colour–magnitude diagram. Its characteristic stellar mass helps estimate the time since the cluster formed.
:::

Let $m=M/M_\odot$ be a dimensionless initial mass. Over a restricted range near the Sun, a power law $L/L_\odot\approx m^\alpha$ captures the steep rise of luminosity with mass. The experiment lets you vary the exponent precisely because the relation is only approximate.

:::theorem A simple cluster clock
Assume the available fuel is proportional to mass, with similar energy yield and a fixed luminosity scaling. A toy model gives $t_{\rm MS}\simeq10m^{1-\alpha}$ Gyr. At cluster age $t$ in Gyr, $m_{\rm to}=(10/t)^{1/(\alpha-1)}$ for $\alpha>1$.
:::

:::proof
Available energy divided by average power gives a lifetime. In ratios to the Sun the numerator scales as $m$ and the denominator as $m^\alpha$. Normalise to a nominal solar lifetime of ten billion years. Set this estimate equal to the cluster age and solve for the mass.
:::

:::example Twice the fuel
Estimate the lifetime of a two-solar-mass star using $\alpha=3.5$.
:::solution
The power factor is $2^{3.5}\approx11.31$. Twice the fuel divided by this factor gives 0.177 times the nominal solar lifetime, about 1.77 Gyr.
:::
:::

:::widget lifetimes
title: The main-sequence turnoff
age: 2
slope: 3.5
caption: Move the age from 0.5 to 10 Gyr. The shaded mass interval contains model stars still on the main sequence. The dots mark trial masses at equal spacings and carry no information about star counts.
:::

:::example A two-billion-year cluster
Find the turnoff mass when $t=2$ Gyr and $\alpha=3.5$.
:::solution
The clock gives $5^{0.4}\approx1.90$ solar masses. Stars initially heavier than this should have finished core hydrogen burning within the model.
:::
:::

## What else can shift the turnoff?

:::example Testing the power law
An observer infers a turnoff mass of two solar masses. Compare $\alpha=3$ with $\alpha=4$.
:::solution
The two ages are $10/2^2=2.5$ and $10/2^3=1.25$ Gyr. The same measured mass yields ages differing by a factor of two. A real age estimate needs more than this crude scaling.
:::
:::

:::example Two populations
Clusters A and B have turnoff masses 1.5 and 3 solar masses. Estimate the age ratio with the same exponent 3.5.
:::solution
Taking a ratio cancels the time normalisation. The result is $(1.5/3)^{-2.5}\approx5.66$. A is the older cluster.
:::
:::

:::warning Membership matters
A foreground star can appear above the turnoff. An unresolved binary can look brighter than a single member, and mass transfer can rejuvenate a star. Real analyses fit stellar populations at common age and chemical composition and use motion and parallax to check membership.
:::

:::quiz
With $\alpha>1$, what happens as the cluster ages?
- [ ] The turnoff mass increases.
- [x] The turnoff mass decreases.
- [ ] All stars stop shining together.
:::solution
The lifetime decreases with mass, so successively lighter stars finish core hydrogen burning.
:::
:::

:::history Energy production in stars (1939)
Bethe published an analysis of nuclear reactions powering stars, including a cycle involving carbon and nitrogen. A fuel estimate becomes meaningful only after identifying an energy source.
:::

## Where this leads

Follow the dense end products of stellar evolution in [[remnants/compactness]].

:::summary
- A steep luminosity law shortens the lives of massive stars.
- The turnoff marks the depletion of core hydrogen in a nearly coeval group.
- The fitted age depends on the stellar model.
:::

## Exercises

:::exercise {level=1 check="10"}
In the model, how many Gyr does a one-solar-mass star spend on the main sequence?
:::solution
At $m=1$ any exponent gives 10 Gyr.
:::
:::

:::exercise {level=1 check="8"}
For $L/L_\odot=m^3$, what is the luminosity in solar units at $m=2$?
:::solution
Cubing two gives 8.
:::
:::

:::exercise {level=1}
Does leaving the main sequence imply immediate darkness?
:::solution
No. A star can continue releasing energy through shell burning, contraction or other fusion processes.
:::
:::

:::exercise {level=2 check="2"}
For $\alpha=3$ and age 2.5 Gyr, find the turnoff mass in solar masses.
:::solution
The model gives $\sqrt{10/2.5}=2$.
:::
:::

:::exercise {level=2}
At $\alpha=4$ how does doubling mass change lifetime?
:::solution
The lifetime factor is $2^{1-4}=1/8$.
:::
:::

:::exercise {level=2}
Why is a cluster more useful than one isolated star for locating a turnoff?
:::solution
A cluster supplies many initial masses at nearly one age. Their distribution reveals the boundary between core hydrogen burning and later evolution.
:::
:::

:::exercise {level=3}
For $\alpha=3.5$, a turnoff mass is overestimated by 10%. Estimate the resulting age error.
:::hint
Use a ratio of model lifetimes.
:::
:::solution
The factor $1.1^{-2.5}\approx0.788$ makes the inferred age about 21% too small.
:::
:::

:::exercise {level=3}
If the accessible fuel fraction grows as $m^{0.4}$ in addition to the available mass, what lifetime exponent follows for $\alpha=3.5$?
:::hint
Multiply total mass by the accessible fraction first.
:::
:::solution
Energy then scales as $m^{1.4}$. Dividing by $m^{3.5}$ gives $m^{-2.1}$, a weaker mass dependence.
:::
:::
