The climate system has one master gauge: the difference between what the Earth absorbs and what it emits. Everything else — the winds, the storms, the currents, the ice, the seasons, the weather you planned around this morning — is the machinery by which the planet moves that imbalance around and works it off. This chapter counts the money. It is the quantitative backbone of the whole course, and the numbers, once memorised, let you check any claim about climate change in about ten seconds.

The bookkeeping has two levels. At the top of the atmosphere, a single number decides whether the planet warms: absorbed sunlight minus emitted infrared. At the surface, a much larger set of flows — sunlight in, infrared out, water evaporating, air being heated — must balance, and the way they balance determines how hot the ground gets, how much it rains, and why the tropics are wet and the subtropics dry.

## The budget at the top of the atmosphere

::: definition Global energy budget {#def-budget}
Globally and annually averaged, the Earth receives $340\ \mathrm{W\,m^{-2}}$ of solar radiation (a quarter of the $1{,}361\ \mathrm{W\,m^{-2}}$ solar constant, because the surface area of a sphere is four times its disc area). Of this, $100\ \mathrm{W\,m^{-2}}$ is reflected — $25\ \mathrm{W\,m^{-2}}$ by the surface and $75\ \mathrm{W\,m^{-2}}$ by clouds and air, giving a planetary albedo of $0.29$ — and $240\ \mathrm{W\,m^{-2}}$ is absorbed: $160\ \mathrm{W\,m^{-2}}$ at the surface and $80\ \mathrm{W\,m^{-2}}$ in the atmosphere (values of IPCC AR6, 2021). In a climate equilibrium the absorbed and emitted fluxes are equal; the observed imbalance is $0.7$–$1.0\ \mathrm{W\,m^{-2}}$, and that residual is global warming.
:::

The imbalance is measured two ways, and the agreement of the two methods is one of the quiet triumphs of observational oceanography. Satellites (ERBE, then CERES since 2000) measure the incoming and the outgoing radiation and take the difference. They follow the *changes* of the imbalance very precisely, but their absolute calibration is good only to a few watts per square metre, so the absolute level is fixed with the help of the ocean data. The ocean, which absorbs about nine tenths of the excess, is weighed independently by Argo floats measuring the temperature and salinity of the upper $2{,}000\ \mathrm{m}$. With small additions for the deep ocean, land, ice and air, they give a mean heating of $0.77 \pm 0.06\ \mathrm{W\,m^{-2}}$ for 2005–2019, and both records show the same increase over that period, $0.50 \pm 0.47\ \mathrm{W\,m^{-2}}$ per decade (Loeb and others, 2021). The remainder warms the continents ($5\%$), melts ice ($3\%$) and warms the air itself ($1\%$).

::: definition Emission temperature and the effective greenhouse effect {#def-emission}
A planet that radiates $240\ \mathrm{W\,m^{-2}}$ to space as a black body would has the effective emission temperature
$$
T_e = \left(\frac{S(1-\alpha)}{4\sigma}\right)^{1/4} = 255\ \mathrm{K},
$$
which is the temperature the atmosphere has at the altitude from which most outgoing infrared escapes. The surface is $288\ \mathrm{K}$, so the **effective greenhouse effect** is $33\ \mathrm{K}$.
:::

::: proposition The atmosphere is heated from below, the surface from above {#prop-heating}
Of the solar energy the Earth absorbs, twice as much reaches the surface as the atmosphere. But the surface passes nearly all of its solar gain on: $82\ \mathrm{W\,m^{-2}}$ as latent heat, about $21\ \mathrm{W\,m^{-2}}$ as sensible heat and about $56\ \mathrm{W\,m^{-2}}$ as net infrared, most of which the atmosphere absorbs. The atmosphere's heat budget is therefore dominated by fluxes from the surface, not by direct absorption of sunlight.
:::

::: proof
Write the surface balance: absorbed solar $160$ equals net infrared $56$ plus latent $82$ plus sensible $21$, with a remainder of about $1\ \mathrm{W\,m^{-2}}$ that warms the ocean. Write the atmospheric balance: absorbed solar $80$ plus net infrared $56$ plus latent $82$ plus sensible $21$ equals $239$, the infrared emitted to space. (About $40$ of the $56$ pass through the atmosphere without being absorbed; they appear on both sides.) Of the energy that enters the atmosphere, then, twice as much comes from the surface as directly from the Sun. The figures balance because the assessed values have been adjusted within their uncertainties until they do; the raw estimates do not balance ([[#ex-closure]]). The consequence is structural: the atmosphere is mostly transparent to sunlight, while water vapour and cloud, the two dominant absorbers of long-wave radiation, make it nearly opaque to the infrared. It cannot be understood as a solar-heated fluid. It is a fluid heated from below, and this is why the troposphere convects and why its temperature falls with height.
:::

::: example Evaporation is the largest single term {#ex-evap}
The global mean latent heat flux is $82\ \mathrm{W\,m^{-2}}$. With a latent heat of vaporisation of $2.45\ \mathrm{MJ\,kg^{-1}}$, find the global mean evaporation in $\mathrm{mm\,day^{-1}}$ and $\mathrm{m\,yr^{-1}}$, and compare it with the global mean precipitation, for which published water balances give between $965$ and $1{,}110\ \mathrm{mm\,yr^{-1}}$.
::: solution
$$
E = \frac{82\ \mathrm{W\,m^{-2}}}{2.45\times10^{6}\ \mathrm{J\,kg^{-1}}} = 3.35\times10^{-5}\ \mathrm{kg\,m^{-2}\,s^{-1}} = 2.9\ \mathrm{mm\,day^{-1}} = 1.06\ \mathrm{m\,yr^{-1}} .
$$

That lies within the range of the precipitation estimates and differs from either end by less than $10\%$. In a steady state evaporation and precipitation must be equal, so the energy budget and the water budget check each other. The comparison is worth dwelling on: every square metre of the planet evaporates on average about a metre of water a year, and this moves $82\ \mathrm{W\,m^{-2}}$ — half of the sunlight the surface absorbs — as latent heat. Evaporation, not sensible heating, is the dominant way the surface gets rid of heat, which is why irrigation cools a city, why heat waves intensify when soils dry, and why the water cycle and the energy balance are the same subject ([[earth-system/water-cycle]]).
:::
:::

## Where the infrared goes

Sunlight is a $\sim5{,}800\ \mathrm{K}$ spectrum, peaked at $0.5\ \mu\mathrm{m}$, and the atmosphere is largely transparent to it. The Earth emits a $\sim255\ \mathrm{K}$ spectrum peaked at $10\ \mu\mathrm{m}$, and the atmosphere is not transparent to that: water vapour absorbs in the rotation band beyond $18\ \mu\mathrm{m}$ and at $6.3$ and $2.7\ \mu\mathrm{m}$, carbon dioxide at $15$ and $4.3\ \mu\mathrm{m}$, ozone at $9.6\ \mu\mathrm{m}$, methane at $7.7\ \mu\mathrm{m}$. Between the bands, from about $8$ to $13\ \mu\mathrm{m}$, lies the **atmospheric window**, through which about $40\ \mathrm{W\,m^{-2}}$, roughly a tenth of the surface's thermal emission, escapes directly to space.

::: warning "The carbon dioxide band is saturated, so more carbon dioxide does nothing"
This argument has been made since 1900 and has been wrong for just as long. It is true that the centre of the $15\ \mu\mathrm{m}$ band is opaque within a few metres of the ground, so adding carbon dioxide changes nothing *there*. But the radiation that escapes to space is not emitted near the ground. It is emitted, on average, from $5$–$6\ \mathrm{km}$ up. On the flanks (wings) of the band the air above that height is thin enough to let the radiation out. Adding carbon dioxide makes it less transparent and raises the emitting level there to colder air, so the planet radiates less; averaged over the whole spectrum, the rise is about $150\ \mathrm{m}$ for a doubling. The proof is observational: satellite spectra of 1970 (IRIS on Nimbus 4), 1997 (IMG on ADEOS) and the years since 2002 (AIRS) show that the outgoing radiation has fallen in exactly the bands of carbon dioxide and methane, by the amounts that line-by-line radiative transfer predicts.
:::

::: example The forcing of a doubling, and the warming without feedbacks {#ex-forcing}
The radiative forcing of carbon dioxide is well approximated by $\Delta F = 5.35\ln(C/C_0)\ \mathrm{W\,m^{-2}}$. Find the forcing of a doubling, and the resulting global mean temperature change if the only response is the Planck (blackbody) response of a $255\ \mathrm{K}$ emitter.
::: solution
$\Delta F = 5.35\ln 2 = 3.7\ \mathrm{W\,m^{-2}}$. Linearising $F = \sigma T_e^4$ about $T_e = 255\ \mathrm{K}$ gives $\mathrm{d}F/\mathrm{d}T = 4\sigma T_e^3 = 3.8\ \mathrm{W\,m^{-2}\,K^{-1}}$, so
$$
\Delta T = \frac{3.7}{3.8} = 0.97\ \mathrm{K}.
$$

The assessed figure is about $1.2\ \mathrm{K}$. It is larger because the real atmosphere does not emit like a black body at a single temperature: its Planck response is about $3.2\ \mathrm{W\,m^{-2}\,K^{-1}}$, not $3.8$. The forcing of $3.7$ already includes the adjustment of the stratosphere. Added carbon dioxide cools the stratosphere, which then sends less infrared down; without this adjustment the forcing at the tropopause would be about $4.4$.

This no-feedback warming is the natural reference value of the subject. The warming observed so far is roughly equal to it, but that does not mean that the feedbacks are neutral. The total forcing has not yet reached that of a doubling ($2.7\ \mathrm{W\,m^{-2}}$ in 2019), and part of it is still going into the ocean instead of warming the surface. The assessed feedbacks are strongly positive, and the equilibrium response to a doubling is likely $2.5$–$4\ ^\circ\mathrm{C}$ ([[climate-system/feedbacks-sensitivity]]).
:::
:::

::: widget plot
f: 3.7*ln(x/280)/ln(2)
x: 280, 1200
y: 0, 8
caption: Radiative forcing from carbon dioxide, $\Delta F = 5.35\ln(C/C_0) = 3.7\log_2(C/C_0)\ \mathrm{W\,m^{-2}}$ with $C_0 = 280\ \mathrm{ppm}$, against concentration. The logarithm is the whole story: the first doubling costs $3.7\ \mathrm{W\,m^{-2}}$, the second the same again, so the forcing grows linearly with the *number of doublings* and not with concentration. At the $422\ \mathrm{ppm}$ of 2024 the forcing is $2.2\ \mathrm{W\,m^{-2}}$; at the $700\ \mathrm{ppm}$ that a century of high emissions would reach, $4.9\ \mathrm{W\,m^{-2}}$. The formula is a fit to line-by-line radiative transfer valid to about $10\%$ over this range, and it is calibrated with the stratosphere adjusted.
:::

## The surface budget and its awkwardness

::: definition The Bowen ratio and the closure problem {#def-bowen}
The **Bowen ratio** $\beta = H / L$ is the ratio of sensible to latent heat flux at the surface. Over the ocean $\beta \approx 0.1$; over a vegetated, well-watered land surface $0.2$–$0.5$; over a dry rangeland or city $1$–$10$. The **closure problem** is the persistent discrepancy, of order $10$–$20\%$ of the available energy, between the sum of turbulent fluxes measured by eddy-covariance flux towers and the net radiation measured at the same site.
:::

::: example The closure problem is a real problem {#ex-closure}
If the best independent satellite and surface datasets are combined without any adjustment, the net radiation into the global surface exceeds the sum of the latent and sensible heat fluxes by $13$–$24\ \mathrm{W\,m^{-2}}$ (L'Ecuyer and others, 2015). At a flux-tower site the available energy is $400\ \mathrm{W\,m^{-2}}$ and the measured turbulent fluxes sum to $330$. Give three candidate explanations of the global residual, show that storage of heat is not one of them, and give one explanation of the site residual that would be wrong.
::: solution
For the global residual: (i) satellites do not measure the radiation at the surface; it is computed from observed clouds, humidity and temperature and has an uncertainty of $5$–$10\ \mathrm{W\,m^{-2}}$; (ii) the turbulent fluxes over the ocean come from bulk formulae fed with wind and humidity, and the latent heat is checked against precipitation, of which satellites miss part of the drizzle and the snow; (iii) the datasets cover different periods. Storage cannot explain it: the ocean, land and ice together take up only about $1\ \mathrm{W\,m^{-2}}$. The balanced figures of [[#prop-heating]] were obtained by adjusting every flux within its uncertainty until the budget closed.

For the site, the tempting wrong answer is "the tower is broken". The residual is usually a problem of coverage. Eddy covariance averages over half an hour at one point and misses the large, slow circulations that also carry heat; heat stored in the canopy and the soil is measured incompletely; and on calm nights the turbulence is too weak for the method, so that such data are discarded and the gaps are filled by a model. An energy balance closure of $0.8$–$0.9$ is normal and is reported as such; here it is $330/400 = 0.83$. The lesson generalises to all of Earth observation: when two independent measurements of a budget disagree by ten per cent, the interesting question is not which one is wrong but what the disagreement is telling you.
:::
:::

::: example Where does the extra energy go? {#ex-ohu}
The Earth's energy imbalance is $0.85\ \mathrm{W\,m^{-2}}$ and $91\%$ of it enters the ocean. How long would that take to warm the global mixed layer (mean depth $100\ \mathrm{m}$) by $1\ ^\circ\mathrm{C}$, and why does the observed warming of the mixed layer, only $0.1$–$0.2\ ^\circ\mathrm{C}$ per decade, not contradict it?
::: solution
The heat capacity of $100\ \mathrm{m}$ of sea water is $1025\times3990\times100 = 4.1\times10^{8}\ \mathrm{J\,m^{-2}\,K^{-1}}$. The flux is $0.85\times0.91 = 0.77\ \mathrm{W\,m^{-2}}$ averaged over the globe, and the ocean covers $71\%$ of the globe, so each square metre of ocean receives $0.77/0.71 = 1.09\ \mathrm{W\,m^{-2}}$:
$$
\tau = \frac{4.1\times10^{8}}{1.09} = 3.8\times10^{8}\ \mathrm{s} = 12\ \mathrm{yr\ per\ kelvin}.
$$

So the whole imbalance, applied to the mixed layer alone, would give $0.8\ ^\circ\mathrm{C}$ per decade. The observed rate of roughly $0.1$–$0.2\ ^\circ\mathrm{C}$ per decade is much smaller because most of the heat does not stay in the mixed layer: subduction, mixing and the wind-driven and overturning circulations carry it to depths of hundreds and thousands of metres. Mesoscale eddies take part in this transport, and coarse models represent them only statistically. This is one physical reason the equilibrium climate sensitivity is so hard to pin down from the observed warming: the same forcing produces a different surface trajectory depending on how efficiently the ocean hides heat from the atmosphere ([[climate-change/observed-change]]).
:::
:::

::: widget plot
f: 279*(1-x)^0.25
x: 0, 0.9
y: 150, 290
caption: The blackbody emission temperature $T_e = 279(1-\alpha)^{1/4}\ \mathrm{K}$ as a function of planetary albedo. Earth sits at $\alpha = 0.29$, $T_e = 255\ \mathrm{K}$. A snowball Earth at $\alpha = 0.6$ radiates at $222\ \mathrm{K}$ and a planet with $\alpha = 0.85$ at $174\ \mathrm{K}$. The curve falls gently at low albedo and ever more steeply towards $\alpha = 1$; near the Earth's value, a rise of the albedo by $0.01$ lowers $T_e$ by $0.9\ \mathrm{K}$. This is why a snowball state, once reached, sustains itself, and why a planet whose reflecting ice or cloud shrinks must warm. It is also the setting of the faint young Sun problem: with a Sun $25$–$30\%$ weaker, $T_e$ would have been about $20\ \mathrm{K}$ lower still, and yet the early Earth had liquid water.
:::

::: warning The "greenhouse effect is 33 kelvin" is a bad decomposition
The $33\ \mathrm{K}$ difference between the surface ($288\ \mathrm{K}$) and the emission temperature ($255\ \mathrm{K}$) is a real number and a misleading one. It compares the Earth to a hypothetical planet with no atmosphere *and the same albedo*, which is impossible: an airless Earth would be heavily cratered, dry, and would have an albedo and a temperature very different from $0.29$ and $255\ \mathrm{K}$. Decompositions of the $33\ \mathrm{K}$ into contributions — water vapour about half, clouds about a quarter, carbon dioxide about a fifth, ozone, methane and nitrous oxide the rest (Schmidt and others, 2010) — are convention-dependent, because water vapour responds to carbon dioxide and clouds do both jobs at once. Two statements are free of such conventions. If all water vapour were taken out of the air at a stroke, the planet would lose more infrared at that moment than if all carbon dioxide were taken out; but evaporation would put the vapour back within weeks. If the *non-condensing* gases were removed, nothing would put them back. The air would cool, the water vapour would condense out of it, and the planet would move towards an ice-covered state: the non-condensing gases are the thermostat that sets how much water vapour the atmosphere can hold.
:::

::: quiz
The surface absorbs $160\ \mathrm{W\,m^{-2}}$ of sunlight but emits $398\ \mathrm{W\,m^{-2}}$ of infrared and gives off another $103\ \mathrm{W\,m^{-2}}$ as latent and sensible heat. How is that possible?
- [ ] Because the numbers do not close and the discrepancy is an error.
- [x] Because the surface also receives $342\ \mathrm{W\,m^{-2}}$ of downwelling infrared from the atmosphere, so that its net infrared loss is only $56\ \mathrm{W\,m^{-2}}$.
- [ ] Because the ocean supplies geothermal heat.
- [ ] Because some sunlight is absorbed twice.
::: solution
The surface radiates $398\ \mathrm{W\,m^{-2}}$ upward and absorbs $342\ \mathrm{W\,m^{-2}}$ downward, so its *net* infrared loss is only $56\ \mathrm{W\,m^{-2}}$. Income, $160 + 342 = 502$, and expenditure, $398 + 103 = 501$, agree; the remainder warms the ocean. The huge two-way infrared exchange is what the greenhouse effect physically is: the atmosphere returns most of what it receives, which slows the surface's loss of heat without violating energy conservation. Geothermal heat is $0.09\ \mathrm{W\,m^{-2}}$, thousands of times too small to matter here.
:::
:::

::: history
Fourier set the problem in 1824: a planet that is lit by the Sun and radiates freely to space would be colder than the Earth is, so the atmosphere must act like a screen that is transparent to visible light and opaque to the "obscure heat" the Earth emits. Tyndall's thermopile experiments of 1859–1861 identified which gases do the blocking. Plass in 1956 computed the infrared transfer band by band and showed that the carbon dioxide bands were not saturated in the way the conventional wisdom assumed. Manabe and Wetherald in 1967 published the first radiative-convective model in which water vapour rises with temperature at fixed relative humidity, obtaining $2.3\ ^\circ\mathrm{C}$ for a doubling — inside the range of later models. Kiehl and Trenberth published the canonical diagram of the energy budget in 1997 ($342\ \mathrm{W\,m^{-2}}$ incoming and $235$ emitted at the top of the atmosphere); Trenberth, Fasullo and Kiehl updated it in 2009. The CERES instruments on the Terra satellite, launched at the end of 1999, and on its successors have measured the top-of-atmosphere fluxes continuously since 2000. The surface half of the budget came from radiometers on the ground. Since 1992 the Baseline Surface Radiation Network has provided the best of them, and in 2005 Wild and others reported that the "global dimming" of about 1960–1990 had given way to a brightening. Argo, which reached its planned 3,000 floats in 2007 and now has almost 4,000 profiling to $2{,}000\ \mathrm{m}$ every ten days, turned ocean heat content from an extrapolation into a measurement, and it is Argo that has made the size of the energy imbalance an observed quantity rather than an inference.
:::

## Where this leads

The budget of this chapter is the input to the forcing formalism of [[climate-system/forcing]], the feedback algebra of [[climate-system/feedbacks-sensitivity]] and the transport problem of [[climate-system/heat-transport]]. The infrared transfer itself is developed in [[atmospheric-dynamics/radiative-transfer]], the water-vapour and cloud physics in [[atmospheric-dynamics/moist-thermodynamics]] and [[atmospheric-dynamics/cloud-physics]], the surface fluxes in [[atmospheric-dynamics/boundary-layer]], and the observed changes in the fluxes in [[climate-change/observed-change]].

::: summary
- The planet absorbs $240\ \mathrm{W\,m^{-2}}$ of sunlight and emits the same as infrared; the observed $0.7$–$1.0\ \mathrm{W\,m^{-2}}$ imbalance, measured independently by satellites and by Argo, is global warming.
- Ninety per cent of the excess goes into the ocean, $5\%$ into the land, $3\%$ into melting ice and $1\%$ into the air.
- Twice as much sunlight is absorbed by the surface as by the atmosphere, but the atmosphere is heated mainly by the surface: $82\ \mathrm{W\,m^{-2}}$ latent plus $\sim21$ sensible plus most of the $\sim56$ net infrared.
- Evaporation of $1.06\ \mathrm{m\,yr^{-1}}$ matches global precipitation: the energy budget and the water budget check each other.
- Carbon-dioxide forcing is logarithmic, $3.7\ \mathrm{W\,m^{-2}}$ per doubling, and the no-feedback response is about $1.2\ \mathrm{K}$.
- Independent estimates of the surface energy budget fail to close by $10$–$20\%$, globally and at flux towers, and the residual is informative rather than embarrassing.
:::

## Exercises

::: exercise The factor of four {level=1 check="340"}
The solar constant is $1{,}361\ \mathrm{W\,m^{-2}}$. Find the global mean incoming solar radiation at the top of the atmosphere.
::: solution
$1361/4 = 340\ \mathrm{W\,m^{-2}}$. The factor is the ratio of sphere area to disc area, $4\pi a^2 / \pi a^2$.
:::
:::

::: exercise Albedo {level=1 check="0.29"}
The Earth reflects $100\ \mathrm{W\,m^{-2}}$ of the $340\ \mathrm{W\,m^{-2}}$ it receives. Find the planetary albedo and the absorbed flux.
::: solution
$\alpha = 100/340 = 0.29$; absorbed $= 240\ \mathrm{W\,m^{-2}}$. A change of the albedo by $0.01$ is $3.4\ \mathrm{W\,m^{-2}}$ — comparable to the forcing of a carbon-dioxide doubling, which is why cloud feedback is the largest single uncertainty in climate sensitivity.
:::
:::

::: exercise Emission temperature {level=1 check="255"}
Find the blackbody emission temperature for an absorbed flux of $240\ \mathrm{W\,m^{-2}}$.
::: solution
$T_e = (240/5.67\times10^{-8})^{1/4} = 255\ \mathrm{K}$. Note that this is the temperature at the emitting level, not at the surface, and that a $1\ ^\circ\mathrm{C}$ surface warming with an unchanged emitting temperature would be impossible: the emitting level must warm too, which is the content of the Planck feedback.
:::
:::

::: exercise Sensible and latent heat {level=2 check="0.25"}
A wetland site has a latent heat flux of $110\ \mathrm{W\,m^{-2}}$ and a sensible heat flux of $27\ \mathrm{W\,m^{-2}}$. Find the Bowen ratio and the fraction of the available energy used for evaporation.
::: solution
$\beta = 27/110 = 0.25$; the evaporative fraction is $110/(110+27) = 0.80$. If the site is drained, $\beta$ can rise to $2$–$5$ and the evaporative fraction falls to $0.2$, which raises the daytime temperature by several kelvin — the physical content of the claim that wetland loss amplifies local heat waves.
:::
:::

::: exercise Forcing and no-feedback warming {level=2 check="0.67"}
Find the carbon-dioxide forcing of $450\ \mathrm{ppm}$ relative to $280\ \mathrm{ppm}$ and the no-feedback temperature response.
::: solution
$\Delta F = 5.35\ln(450/280) = 2.54\ \mathrm{W\,m^{-2}}$; with the blackbody response of $3.8\ \mathrm{W\,m^{-2}\,K^{-1}}$ from [[#ex-forcing]] this gives $\Delta T = 0.67\ \mathrm{K}$ (with the more realistic $3.2$, $0.8\ \mathrm{K}$). The assessed *net* feedback parameter, Planck plus water vapour, lapse rate, albedo and cloud together, is $1.16\ \mathrm{W\,m^{-2}\,K^{-1}}$ (IPCC AR6, 2021), with which the same forcing gives $2.54/1.16 = 2.2\ ^\circ\mathrm{C}$ at equilibrium. The gap between $0.7$ and $2.2$ is due to the feedbacks, and it is why the two numbers are so often confused in public discussion.
:::
:::

::: exercise Ocean heat uptake {level=2 check="3.4"}
The global energy imbalance is $0.85\ \mathrm{W\,m^{-2}}$ and $91\%$ of it enters the ocean. Find the ocean heat uptake in watts and the daily energy in units of $10^{19}\ \mathrm{J}$.
::: solution
$P = 0.85\times5.10\times10^{14}\times0.91 = 3.9\times10^{14}\ \mathrm{W}$, and per day $3.4\times10^{19}\ \mathrm{J}$. Expressed in "Hiroshima bombs" of $6\times10^{13}\ \mathrm{J}$ that is about $570{,}000$ a day, a comparison that is fair but not illuminating. The useful comparison is that the imbalance is about twenty times the rate at which humanity uses energy ($1.9\times10^{13}\ \mathrm{W}$) — and that, unlike our power stations, it cannot be switched off: it lasts until the planet has warmed enough to restore the balance.
:::
:::

::: exercise The atmospheric window {level=3}
The surface emits $398\ \mathrm{W\,m^{-2}}$, and about $10\%$ of this escapes through the $8$–$13\ \mu\mathrm{m}$ window. If a new absorber reduced the window's transmission by a tenth, estimate an upper limit for the forcing and compare it with that of a carbon-dioxide doubling.
::: solution
The window carries about $40\ \mathrm{W\,m^{-2}}$; a reduction by a tenth withholds $4\ \mathrm{W\,m^{-2}}$, as much as the forcing of a carbon-dioxide doubling. It is an upper limit because the absorber also emits, though from higher and colder air. This is why the bands of CFC-11 and CFC-12, which sit squarely in the window, made those compounds so potent: less than one part per billion of the two together gives a forcing of about $0.25\ \mathrm{W\,m^{-2}}$. It is also why the effect of cirrus and of mineral dust in the window matters, and why satellites measure the temperature of the surface at these wavelengths.
:::
:::

::: exercise The faint young Sun {level=3}
Four billion years ago the Sun was $70\%$ of its present brightness. Find the emission temperature for today's albedo and for a snowball albedo of $0.6$, and state what the geological record requires.
::: solution
Absorbed flux $= 0.7\times240 = 168\ \mathrm{W\,m^{-2}}$ at today's albedo, giving $T_e = 233\ \mathrm{K}$; at $\alpha = 0.6$, absorbed $= 0.7\times340\times0.4 = 95\ \mathrm{W\,m^{-2}}$ and $T_e = 202\ \mathrm{K}$. Even with today's greenhouse effect of $33\ \mathrm{K}$ the first would leave the surface at $266\ \mathrm{K}$, below freezing. Yet the geological record shows liquid water from very early on, stromatolites from about $3.5$ billion years ago, and hardly any glacial deposits before about $2.4$ billion years ago (the best-known exception is about $2.9$ billion years old).

The resolution must be a much stronger greenhouse: carbon dioxide at $10$–$100$ times present levels gives $12$–$25\ \mathrm{W\,m^{-2}}$ of extra forcing by the logarithmic formula, and more in a full calculation; methane adds to it, but too much of it forms a cooling organic haze; a lower albedo, with less land and fewer clouds, may have helped. The faint young Sun is the classic proof that greenhouse gases can hold the surface far above the planet's emission temperature, which is the same physics that makes the present problem serious — and the same one that makes "climate has changed before" an argument for, not against, the greenhouse mechanism.
:::
:::

::: exercise Closure at a site {level=3}
A flux tower measures net radiation $R_n = 520\ \mathrm{W\,m^{-2}}$, soil heat flux $G = 40\ \mathrm{W\,m^{-2}}$, latent $110$ and sensible $60$. Find the energy balance closure and the Bowen ratio, and state which measurement is most likely responsible for the gap.
::: solution
Available energy $R_n - G = 480\ \mathrm{W\,m^{-2}}$; measured turbulent sum $170\ \mathrm{W\,m^{-2}}$, a closure of $0.35$ — far below the usual $0.8$–$0.9$, so these numbers do not describe a normal site but what bad data look like. The Bowen ratio is $\beta = 60/110 = 0.55$. Net radiation is the best-measured of the four terms, so the gap points to the turbulent fluxes, and above all to the larger one, the latent heat: a closed-path or badly maintained humidity sensor damps the fast fluctuations, rain and dew disturb it, and under stable stratification the method underestimates both fluxes. The standard diagnostic is to plot the closure against friction velocity and stability, and to report the corrected and uncorrected values side by side.
:::
:::
