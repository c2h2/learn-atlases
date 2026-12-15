A feedback is a change that changes something else, which changes the temperature again. The whole of climate-sensitivity science is the question of how much extra warming the planet manufactures for itself once you push it, and the answer — that the Earth roughly triples the warming that carbon dioxide alone would produce — is the reason a physical problem with a well-measured forcing has produced a range of outcomes wide enough to matter.

The forcing is known to a few per cent. The feedbacks are known to a factor of two. That asymmetry, not any doubt about the physics of infrared absorption, is what "uncertainty in climate science" actually means.

## The algebra

::: definition Feedback parameter, feedback fraction, amplification {#def-feedback}
Let $\lambda_0$ be the **Planck response**, the increase in outgoing radiation per kelvin of warming if surface and troposphere warm uniformly and everything else stays fixed, $\lambda_0 \approx 3.2\ \mathrm{W\,m^{-2}\,K^{-1}}$. (A black body at $255\ \mathrm{K}$ would give $4\sigma T_e^3 = 3.8$; the real atmosphere emits from many levels and gives a little less.) If a process changes the top-of-atmosphere balance by $f_i\Delta T$ per kelvin of warming, it is a feedback with parameter $f_i$, positive if it adds energy (destabilising). The balance is
$$
(\lambda_0 - \textstyle\sum_i f_i)\,\Delta T = \Delta F, \qquad \lambda_\text{net} = \lambda_0 - \sum_i f_i ,
$$
and the **amplification** relative to the no-feedback response is $A = \lambda_0/\lambda_\text{net}$. The **loop gain** is $g = f/\lambda_0$, so $A = 1/(1-g)$.
:::

::: definition Equilibrium climate sensitivity, transient response, realised warming {#def-ecs}
The **equilibrium climate sensitivity** (ECS) is the global mean surface temperature change after the climate has fully adjusted to a doubling of carbon dioxide, $\mathrm{ECS} = F_{2\times}/\lambda_\text{net}$ with $F_{2\times} = 3.7\ \mathrm{W\,m^{-2}}$ ($3.93$ as the AR6 effective radiative forcing). Ice sheets, vegetation and the carbon cycle are held fixed in this definition. The **transient climate response** (TCR) is the warming at the moment of doubling in an experiment where carbon dioxide rises by $1\%$ a year, which takes $70$ years. The **realised warming fraction** is the warming reached at some moment divided by the equilibrium warming for the forcing of that moment. At the time of doubling it is $\mathrm{TCR}/\mathrm{ECS}$, about $0.6$ with the AR6 best estimates $1.8$ and $3.0\ ^\circ\mathrm{C}$; at the time of quadrupling it is somewhat larger. These are three different numbers about the same physics, and confusing them is one of the most common quantitative errors in public discussion.
:::

::: proposition Why a positive feedback does not mean runaway {#prop-runaway}
A positive feedback with $f < \lambda_0$ produces a finite, convergent warming: $A = 1/(1 - f/\lambda_0)$ is bounded for $f < \lambda_0$ and diverges only as $f \to \lambda_0$. At $f = \lambda_0$ the linear theory fails: the climate state is unstable there and moves away until some other process stops it, as in the transition to a snowball. The runaway greenhouse is the extreme case, in which the outgoing radiation no longer rises with surface temperature at all.
:::

::: proof
Iterate the response. A forcing $\Delta F$ warms the surface by $\Delta T_0 = \Delta F/\lambda_0$; that warming adds $f\Delta T_0$ to the energy balance, which warms the surface by $(f/\lambda_0)\Delta T_0$ more, and so on, giving
$$
\Delta T = \frac{\Delta F}{\lambda_0}\left(1 + g + g^2 + \cdots\right) = \frac{\Delta F}{\lambda_0}\frac{1}{1-g}, \qquad g = \frac{f}{\lambda_0} < 1 .
$$
The geometric series converges for $g < 1$, which is the condition for a stable climate. With the assessed total feedback $f = 2.0\ \mathrm{W\,m^{-2}\,K^{-1}}$ and $\lambda_0 = 3.2$, $g = 0.63$ and $A = 2.7$: the system is stable, but it is stable in the way a heavy door on a soft closer is stable — it travels a long way before it stops. The Earth's current state is nowhere near $g = 1$; the Simpson–Nakajima limit, a maximum infrared flux of about $300\ \mathrm{W\,m^{-2}}$ ([[climate-system/greenhouse-effect]]), is the ceiling at which a runaway would begin, and the planet emits $240$.
:::

::: example One feedback at a time {#ex-decomp}
Build up the equilibrium response to a carbon-dioxide doubling ($F_{2\times} = 3.93\ \mathrm{W\,m^{-2}}$) feedback by feedback. With the central AR6 values it is $1.22\ \mathrm{K}$ with none, $2.05$ with water vapour and lapse rate, $2.50$ adding surface albedo and $3.42$ adding clouds. Convert this into feedback parameters and amplifications.
::: solution
Since $\lambda_\text{net} = F_{2\times}/\Delta T$, the successive net feedback parameters are $3.22$, $1.92$, $1.57$ and $1.15\ \mathrm{W\,m^{-2}\,K^{-1}}$, and the individual feedbacks are the differences:

| added feedback | $f_i\ (\mathrm{W\,m^{-2}\,K^{-1}})$ | amplification after |
|---|---|---|
| water vapour and lapse rate | $1.30$ | $1.68$ |
| surface albedo | $0.35$ | $2.05$ |
| clouds | $0.42$ | $2.80$ |

Three lessons. Water vapour with the lapse rate is by far the largest feedback. The feedback parameters add up, but the temperatures do not: clouds seem to contribute $0.9\ \mathrm{K}$ because they come last, when $\lambda_\text{net}$ is already small; added first, they would contribute only $3.93/(3.22-0.42) - 1.22 = 0.2\ \mathrm{K}$. A statement such as "clouds cause so many degrees" is therefore **path-dependent** and means nothing until the order is stated. And the result, $3.4\ \mathrm{K}$, is the estimate from the feedbacks alone; together with the historical and the palaeoclimate evidence, AR6 arrives at a best estimate of $3.0\ \mathrm{K}$.
:::
:::

::: widget plot
f: 3.7/(3.2-x)
x: 0, 2.4
y: 0, 10
caption: Equilibrium climate sensitivity as a function of the total feedback strength $f$, $\mathrm{ECS} = 3.7/(3.2 - f)$. The curve is flat for small feedbacks and then explodes: $f = 1.0$ gives $1.7\ ^\circ\mathrm{C}$, $f = 2.0$ gives $3.1$, $f = 2.4$ gives $4.6$ and $f = 2.9$, beyond the right edge, would give $12$. This is why a cloud feedback uncertain by $\pm0.5\ \mathrm{W\,m^{-2}\,K^{-1}}$ — which is the size of the uncertainty — produces a sensitivity range of several degrees, and why the sensitivity distribution is skewed with a long high tail rather than symmetric.
:::

## The five feedbacks

::: definition The water-vapour feedback {#def-wv}
A warmer atmosphere holds more water vapour, following Clausius–Clapeyron at about $7\%$ per kelvin, and water vapour absorbs in the terrestrial infrared. With relative humidity approximately conserved — which is what general-circulation models and observations both show over most of the globe — the extra vapour holds back about $1.8\ \mathrm{W\,m^{-2}}$ more radiation per kelvin of surface warming. It is the largest single feedback and among the best understood: it is a thermodynamic consequence of warming, not a hypothesis about it.
:::

::: definition The lapse-rate feedback and the surface-albedo feedback {#def-lr-sa}
The **lapse-rate feedback** is the change in outgoing radiation caused by the fact that a warming tropics warms more aloft than at the surface, following a moist adiabat; since emission to space comes largely from the middle and upper troposphere, the planet then loses more energy per kelvin of surface warming, a *negative* feedback. In the Arctic the sign reverses: the stable, cold air near the surface warms strongly while the troposphere above warms little. The tropics prevail, and the global value is about $-0.5\ \mathrm{W\,m^{-2}\,K^{-1}}$. Models with strong warming aloft have a strong negative lapse-rate feedback and, because the air up there also becomes moister, a strong positive water-vapour feedback. The two errors largely cancel, which is why the sum is better known than its parts: AR6 assesses "water vapour plus lapse rate" as $+1.3\ \mathrm{W\,m^{-2}\,K^{-1}}$ (very likely $1.1$–$1.5$). The **surface-albedo feedback** is the exposure of dark ocean and land as snow and ice retreat, worth $+0.35\ \mathrm{W\,m^{-2}\,K^{-1}}$ globally (very likely $0.1$–$0.6$) and far more regionally; together with the positive lapse-rate feedback of high latitudes it is the main reason the Arctic has warmed three to four times faster than the globe.
:::

::: warning Clouds are the whole uncertainty, and here is why they are hard
Clouds do two opposite jobs. They reflect sunlight, which cools, and they trap outgoing infrared, which warms; their net radiative effect today is about $-15\ \mathrm{W\,m^{-2}}$ ($-44$ in sunlight, $+29$ in the infrared), so the cooling wins. A warming world could make clouds more reflective (more liquid water and less ice in the cold clouds of high latitudes, which cools), or reduce the low clouds over the subtropical oceans (which warms), or lift the tops of high clouds to greater heights (which warms), or shift the cloud belts of the storm tracks poleward to where there is less sunlight to reflect (which warms). The assessed cloud feedback is $+0.4\ \mathrm{W\,m^{-2}\,K^{-1}}$ with a very likely range of $-0.1$ to $+0.9$, and that single term accounts for most of the difference between a model with ECS $2.4$ and one with ECS $4.5$. The physical difficulty is scale: the feedback is controlled by turbulence that mixes dry air into clouds on scales from hundreds of metres down to centimetres, and by the formation of droplets on aerosol particles, neither of which is resolved in a $100\ \mathrm{km}$ grid box. Observations and models with a resolution of some tens of metres now agree that the low-cloud feedback is positive; how large it is remains the open question.
:::

::: example How much does one cloud feedback matter? {#ex-cloudspread}
Two models agree on everything except the cloud feedback. Model A has $\lambda_\text{net} = 1.37\ \mathrm{W\,m^{-2}\,K^{-1}}$; model B's cloud feedback is $0.5\ \mathrm{W\,m^{-2}\,K^{-1}}$ more positive. Find both sensitivities, and the warming each implies for $2.9\ \mathrm{W\,m^{-2}}$ of forcing held constant for a thousand years.
::: solution
Model A: $3.7/1.37 = 2.7\ ^\circ\mathrm{C}$. Model B: $3.7/0.87 = 4.3\ ^\circ\mathrm{C}$. At $2.9\ \mathrm{W\,m^{-2}}$ they give $2.1$ and $3.3\ ^\circ\mathrm{C}$.

A single unresolved process, uncertain by half a watt per square metre per kelvin, moves the answer by $1.2\ ^\circ\mathrm{C}$ — as much as all the warming observed so far. Note also the nonlinearity: the same $0.5$ reduction applied to a model with $\lambda_\text{net} = 0.9$ would take the sensitivity from $4.1$ to $9.3$. Sensitivity is a ratio with the uncertain quantity in the denominator, so errors are amplified asymmetrically and the distribution of plausible sensitivities has a fat upper tail. Every Bayesian assessment of ECS inherits that skew.
:::
:::

::: widget plot
f: 3.7/x
x: 0.8, 3.4
y: 1, 6
caption: Equilibrium climate sensitivity against the net feedback parameter, $\mathrm{ECS} = 3.7/\lambda_\text{net}$. The assessed value $\lambda_\text{net} = 1.16\ \mathrm{W\,m^{-2}\,K^{-1}}$ (IPCC AR6, 2021) gives $3.2\ ^\circ\mathrm{C}$, and the likely range of sensitivities $2.5$–$4.0\ ^\circ\mathrm{C}$ corresponds to $\lambda_\text{net}$ between $1.48$ and $0.93$ — a difference of only about half a watt per square metre per kelvin. The curve grows without limit as $\lambda_\text{net}$ approaches zero. The assessed range lies far from that point, which is why a runaway greenhouse is not a prospect for this century or for any realistic emission of carbon dioxide.
:::

## Three ways to measure the unmeasurable

::: example The historical constraint and its pattern-effect bias {#ex-historical}
Observed warming since 1850–1900 is $1.09\ \mathrm{K}$ and the 2019 anthropogenic effective forcing is $2.7\ \mathrm{W\,m^{-2}}$. The planet still takes up $N = 0.8\ \mathrm{W\,m^{-2}}$. Estimate the feedback parameter and the ECS, and explain why this estimate of ECS is biased low.
::: solution
Dividing the warming by the forcing gives $1.09/2.7 = 0.40\ \mathrm{K}$ per $\mathrm{W\,m^{-2}}$, that is, $2.5\ \mathrm{W\,m^{-2}}$ per kelvin. This is not yet a feedback parameter, because part of the forcing is still balanced by the heat going into the ocean. The balance at any moment is $\Delta F = \lambda\Delta T + N$, so
$$
\lambda = \frac{2.7 - 0.8}{1.09} = 1.7\ \mathrm{W\,m^{-2}\,K^{-1}}, \qquad \mathrm{ECS} = \frac{3.93}{1.7} = 2.3\ ^\circ\mathrm{C} .
$$
That is below the AR6 best estimate of $3\ ^\circ\mathrm{C}$. The main reason is the **pattern effect**.

The feedback depends on where the sea surface warms. In recent decades the western tropical Pacific has warmed strongly, while the eastern Pacific and parts of the Southern Ocean have warmed little or even cooled. Warm water in the west, where the air rises, heats the whole tropical troposphere; over the cool water in the east this makes the inversion stronger and favours bright low clouds. The planet therefore lost more energy per kelvin of warming than it will when the eastern Pacific and the Southern Ocean have caught up. Simulations with the observed sea-surface temperatures confirm this (Andrews and others, 2018), and AR6 estimates that $\lambda$ will become smaller by about $0.5\ \mathrm{W\,m^{-2}\,K^{-1}}$. With $1.7 - 0.5 = 1.2$ the ECS is $3.2\ ^\circ\mathrm{C}$, and the historical line of evidence agrees with the palaeoclimate and process lines.
:::
:::

::: example The palaeoclimate constraint {#ex-palaeo}
During the mid-Pliocene warm period, about three million years ago, carbon dioxide was $360$–$420\ \mathrm{ppm}$ and global mean temperature was $2.5$–$4\ ^\circ\mathrm{C}$ above pre-industrial, with sea level $5$–$25\ \mathrm{m}$ higher. Estimate the sensitivity that follows from the carbon-dioxide forcing alone, with the middle values $390\ \mathrm{ppm}$ and $3.2\ \mathrm{K}$, and state two reasons why the result is not the ECS.
::: solution
The forcing of $390\ \mathrm{ppm}$ relative to $278$ is $5.35\ln(390/278) = 1.8\ \mathrm{W\,m^{-2}}$. With $\Delta T = 3.2\ \mathrm{K}$ this gives $\lambda = 1.8/3.2 = 0.57\ \mathrm{W\,m^{-2}\,K^{-1}}$ and an apparent sensitivity of $3.7/0.57 = 6.5\ ^\circ\mathrm{C}$ per doubling — far above the assessed range.

First, the Pliocene climate had thousands of years to adjust, and it contains slow changes that the definition of ECS excludes: much smaller ice sheets on Greenland and West Antarctica, forests in place of tundra, and a somewhat different geography. They warmed the planet further, so that the temperature per doubling, called the **Earth system sensitivity**, is about one and a half times the ECS or more. Second, both numbers are uncertain: with $420\ \mathrm{ppm}$ and $2.5\ \mathrm{K}$ the same calculation gives $4.2\ ^\circ\mathrm{C}$. If the slow changes are counted as additional forcings, the Pliocene and the Last Glacial Maximum agree with an ECS of about $3\ ^\circ\mathrm{C}$. Their greatest value is at the upper end: with a sensitivity above about $5\ ^\circ\mathrm{C}$ the ice age would have been much colder than it was.
:::
:::

::: quiz
Which single feedback contributes most to the spread of equilibrium climate sensitivity between models?
- [ ] Water vapour, because humidity is poorly observed.
- [ ] Surface albedo, because sea ice is hard to model.
- [x] Clouds, especially the low clouds of the subtropical trade-wind regions.
- [ ] The lapse rate, because it depends on convection.
::: solution
Clouds. Water vapour is thermodynamically pinned by Clausius–Clapeyron and contributes little to the *spread*; the lapse rate and surface albedo are moderately well constrained by theory and by satellite observations of the seasonal cycle. Low-cloud amount and reflectivity over the eastern subtropical oceans respond to stability, aerosol and entrainment in ways that depend on sub-grid parameterisation, and models disagree widely about the size of the response.
:::
:::

::: history
Svante Arrhenius in 1896 included a water-vapour feedback by assuming relative humidity was conserved — an assumption that has proved a good approximation ever since. Guy Callendar in 1938 calculated a sensitivity of about $2\ ^\circ\mathrm{C}$ and argued that the warming could already be seen in the records. Mikhail Budyko and William Sellers, independently of each other, in 1969 made the ice-albedo feedback the centre of simple climate models and, with it, the possibility of hysteresis and of two stable states. The Charney report of 1979 set the range $1.5$–$4.5\ ^\circ\mathrm{C}$ and named clouds and the ocean as the two open questions. James Hansen and others in 1984 carried the language of gain and feedback over from electronics into the analysis of climate models. Robert Cess and others compared fourteen (1989) and then nineteen (1990) circulation models and showed that their threefold spread in sensitivity came almost entirely from the clouds. From 2012 on, Kyle Armour, Timothy Andrews and others worked out the pattern effect. Trude Storelvmo, Ivy Tan and others showed in 2016 that many models contained too much ice in their mixed-phase clouds and therefore underestimated the sensitivity. An international assessment led by Steven Sherwood in 2020 combined the three lines of evidence and obtained a range of $2.6$–$3.9\ ^\circ\mathrm{C}$. Some models of the CMIP6 ensemble had in the meantime reached sensitivities above $5\ ^\circ\mathrm{C}$, mainly through their low clouds; several of them reproduce the warming of the past century, or the ice age, poorly. AR6 (2021) concluded that the best estimate is $3\ ^\circ\mathrm{C}$, likely $2.5$–$4$ and very likely $2$–$5$ — the first clear narrowing of Charney's range.
:::

## Where this leads

Sensitivity converts forcing into warming in [[climate-system/forcing]]; the ocean's role in delaying the answer is in [[climate-system/heat-transport]] and [[oceanography/overturning]]; the observations used to constrain the feedbacks are in [[climate-change/observed-change]]; the resulting projections are in [[climate-modelling/ensembles-scenarios]]; and the ice-albedo and slow feedbacks that dominate deep time are in [[palaeoclimate/deep-time]] and [[glaciology/ice-sheets]].

::: summary
- Feedbacks are written as $\lambda_\text{net}\Delta T = \Delta F$ with $\lambda_\text{net} = \lambda_0 - \sum f_i$; the amplification is $\lambda_0/\lambda_\text{net}$ and diverges only as $\lambda_\text{net} \to 0$.
- The Planck response alone gives $1.2\ \mathrm{K}$ for a doubling; water vapour with the lapse rate adds about $70\%$; surface albedo and clouds bring the total to almost three times.
- Clouds contribute most of the spread because they both cool and warm, and because the processes that decide which dominate are sub-grid.
- ECS, TCR and the warming realised so far are different numbers: $3.0$, $1.8$ and about $1.2\ ^\circ\mathrm{C}$. Because the ocean is still taking up heat, only about half of the warming that the present forcing would cause at equilibrium has appeared.
- Three independent lines — the historical record with its pattern-effect correction, the palaeoclimate of warm and ice-age worlds, and the physics of the single feedbacks — now agree that sensitivity is around $3\ ^\circ\mathrm{C}$ and very likely above $2$.
- A positive feedback is not a runaway: the assessed loop gain is $0.63$, and the limit at which a runaway would begin is about $300\ \mathrm{W\,m^{-2}}$, against the planet's current $240$.
:::

## Exercises

::: exercise Amplification {level=1 check="1.6"}
A feedback has $f = 1.2\ \mathrm{W\,m^{-2}\,K^{-1}}$ and $\lambda_0 = 3.2$. Find the amplification and the loop gain.
::: solution
$A = 3.2/(3.2 - 1.2) = 1.6$; $g = 1.2/3.2 = 0.38$. The feedback adds $60\%$ to the warming.
:::
:::

::: exercise Sensitivity from the feedback parameter {level=1 check="3.2"}
Find the ECS for $\lambda_\text{net} = 1.16\ \mathrm{W\,m^{-2}\,K^{-1}}$ and $F_{2\times} = 3.7\ \mathrm{W\,m^{-2}}$.
::: solution
$3.7/1.16 = 3.2\ ^\circ\mathrm{C}$. Using the AR6 forcing of $3.93$ gives $3.4\ ^\circ\mathrm{C}$. The AR6 best estimate, $3.0\ ^\circ\mathrm{C}$, is lower because it also uses the historical and the palaeoclimate evidence; it is worth checking which definition stands behind a number before quoting it.
:::
:::

::: exercise Clausius–Clapeyron {level=2 check="1.07"}
By what factor does saturation vapour pressure increase over $1\ \mathrm{K}$ of warming near $288\ \mathrm{K}$?
::: solution
With $L/R_v = 5{,}400\ \mathrm{K}$, the factor is $\exp[5400\times1/288^2] = 1.067$, about $7\%$. Holding relative humidity fixed therefore raises column water vapour by about $7\%$, which is the physical content of the water-vapour feedback and of the observed intensification of heavy rainfall.
:::
:::

::: exercise The cloud swing {level=2 check="4.3"}
Model A has $\lambda_\text{net} = 1.37$ and model B has a cloud feedback $0.5\ \mathrm{W\,m^{-2}\,K^{-1}}$ stronger. Find both ECS values.
::: solution
$3.7/1.37 = 2.7$ and $3.7/0.87 = 4.3\ ^\circ\mathrm{C}$. The $1.6\ ^\circ\mathrm{C}$ difference comes from one term in one parameterisation.
:::
:::

::: exercise Loop gain near the boundary {level=2 check="8.0"}
Find the amplification for $f = 2.8$ and $\lambda_0 = 3.2$, and for $f = 3.0$.
::: solution
$A = 3.2/0.4 = 8.0$ and $3.2/0.2 = 16$. Near $g = 1$ the result reacts violently to small changes: $\mathrm{d}A/\mathrm{d}f = \lambda_0/(\lambda_0-f)^2$, so the same increment of feedback is worth more than twenty times as much warming at $f = 2.8$ as at $g = 0.4$. This is the mathematical reason the sensitivity distribution has a long upper tail and why ruling out high sensitivities is much harder than ruling out low ones.
:::
:::

::: exercise Committed warming {level=2 check="2.5"}
The 2022 anthropogenic effective forcing is $2.9\ \mathrm{W\,m^{-2}}$ and realised warming is $1.2\ \mathrm{K}$. Find the equilibrium warming implied by the assessed feedback parameter and the fraction already realised.
::: solution
$2.9/1.16 = 2.5\ ^\circ\mathrm{C}$, of which $1.2/2.5 = 48\%$ has appeared. The rest would follow over centuries if the *concentrations* were held at their present values, which would still require some emissions. If carbon-dioxide *emissions* stopped, its concentration would slowly fall, and this would roughly cancel the delayed warming: the temperature would stay about where it was. Constant emissions, on the other hand, keep adding forcing, and the eventual warming grows with every year of delay.
:::
:::

::: exercise The transient deficit {level=3}
In a $1\%$-per-year carbon-dioxide increase, the warming at doubling (year 70) is $1.8\ \mathrm{K}$ and at quadrupling (year 140) it is $4.2\ \mathrm{K}$, against an ECS of $3.0\ \mathrm{K}$ per doubling. Find the TCR and the realised warming fraction at both times, and explain why the fraction is below one.
::: solution
$\mathrm{TCR} = 1.8\ \mathrm{K}$. The realised fraction is $1.8/3.0 = 0.60$ at doubling and $4.2/(2\times3.0) = 0.70$ at quadrupling. It is below one because part of the forcing goes into heating the ocean instead of being radiated back to space. The mixed layer, with $4\times10^{8}\ \mathrm{J\,m^{-2}\,K^{-1}}$, follows within years to a decade, but the deep ocean takes centuries, and until it has warmed it keeps drawing heat from the surface.
:::
:::

::: exercise An emergent constraint {level=3}
Across a model ensemble, ECS correlates with observed mean low-cloud reflectivity in the eastern subtropics with $r = -0.72$. The ensemble mean ECS is $3.6\ ^\circ\mathrm{C}$ with a spread of $0.8$, the observed reflectivity lies $0.9$ standard deviations above the ensemble mean, and the regression slope is $r$ times the spread, $-0.72\times0.8 = -0.58\ ^\circ\mathrm{C}$ per standard deviation. Estimate the constrained ECS and its residual uncertainty.
::: solution
$\mathrm{ECS} = 3.6 + (-0.58)(0.9) = 3.1\ ^\circ\mathrm{C}$. With $r^2 = 0.52$, the residual scatter is $0.8\sqrt{1 - 0.52} = 0.55\ ^\circ\mathrm{C}$, so roughly $3.1 \pm 0.6\ ^\circ\mathrm{C}$ — but only as good as the assumption that the correlation is causal and that the real world lies inside the ensemble's range of behaviour.

This is how emergent constraints work, and their weaknesses are known: models that are wrong for the same reason correlate with each other, satellite reflectivities carry retrieval biases over the dark ocean, and an ensemble that does not contain the truth cannot constrain it. AR6 therefore treated emergent constraints as one line of evidence among several. Its range could become narrower than the spread of the CMIP6 ensemble because physically quite different lines pointed the same way.
:::
:::

::: exercise Slow feedbacks {level=3}
The Last Glacial Maximum was about $6\ ^\circ\mathrm{C}$ colder than pre-industrial with carbon dioxide at $190\ \mathrm{ppm}$; the mid-Pliocene was about $3.2\ ^\circ\mathrm{C}$ warmer at $390\ \mathrm{ppm}$. Estimate from the carbon-dioxide forcing alone the feedback parameter implied by each, and explain why both values are smaller than the modern assessed value. Then repeat the glacial estimate with the total forcing of about $-7.5\ \mathrm{W\,m^{-2}}$ that results if ice sheets, lower sea level, vegetation, dust and the other greenhouse gases are counted as forcings.
::: solution
Glacial: $\Delta F = 5.35\ln(190/278) = -2.0\ \mathrm{W\,m^{-2}}$, so $\lambda = 2.0/6 = 0.34\ \mathrm{W\,m^{-2}\,K^{-1}}$. Pliocene: $1.8/3.2 = 0.57$. Both are far below the assessed $1.16$. With the total forcing, the glacial value becomes $7.5/6 = 1.25$, close to it.

The reason is that both worlds contain changes that the definition of ECS does not count as feedbacks: enormous ice sheets and dust in the glacial case, smaller ice sheets and different vegetation in the Pliocene. The lesson cuts both ways. A sensitivity computed from carbon dioxide alone in a world with other ice sheets is not the ECS. But if today's forcing lasts for thousands of years, the ice sheets of Greenland and West Antarctica and the vegetation will respond as well, and the warming will then approach the Pliocene number rather than the ECS. That is the content of the claim that slow feedbacks make the long-run answer worse than the ECS suggests.
:::
:::
