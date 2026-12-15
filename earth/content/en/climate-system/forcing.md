Radiative forcing is the unit in which the causes of climate change are compared. It answers a single question in a single number: by how many watts per square metre does this perturbation — a gas, a smoke cloud, a cut-down forest, a volcano, the eleven-year sunspot cycle — shift the balance at the top of the atmosphere, once the stratosphere has had time to settle? Without such a quantity there is no way to decide whether aviation or agriculture or coal matters more, and with it there is a ranking, a budget, and an arithmetic that carries you from emissions to degrees.

The concept is also the most abused quantity in the field, because a watt is a watt only if the climate responds to every watt the same way. It does not. Both halves of this chapter matter: how forcings are computed, and what their limits are.

## The definition and its adjustments

::: definition Radiative forcing and effective radiative forcing {#def-forcing}
The **radiative forcing** of a perturbation is the change in the net (downward minus upward) irradiance at the tropopause, with stratospheric temperatures allowed to adjust to radiative equilibrium and with tropospheric temperatures, water vapour, clouds and surface conditions held at their original values. The **effective radiative forcing** (ERF) relaxes the last condition and allows the fast, within-a-year adjustments of clouds, water vapour and lapse rate, while still excluding the slow feedback of surface temperature change. Both are in $\mathrm{W\,m^{-2}}$, both are global annual means, and neither is a temperature.
:::

The stratospheric adjustment is not a technicality. Carbon dioxide absorbs little solar radiation, but in the stratosphere it emits infrared to space and cools that layer; the colder layer emits less downward, which is an extra loss for the troposphere below. Allowing the stratosphere to adjust reduces the forcing of a doubling at the tropopause from $4.4$ to $3.7\ \mathrm{W\,m^{-2}}$, a reduction of $16\%$ that the assessments have included fully since 2001. The fast adjustments of the troposphere come on top of this. For carbon dioxide they add about $5\%$, so that the effective radiative forcing of a doubling is $3.9\ \mathrm{W\,m^{-2}}$; for methane they take away about $14\%$ (IPCC AR6, 2021).

::: proposition The closed-form forcings, and why carbon dioxide is logarithmic while methane is a square root {#prop-forcing-formulae}
For well-mixed gases the forcing is, to about $10\%$ over the range of interest,
$$
\Delta F_{\mathrm{CO}_2} = 5.35\ln\frac{C}{C_0}, \qquad
\Delta F_{\mathrm{CH}_4} = 0.036\left(\sqrt{M}-\sqrt{M_0}\right) - \left[f(M,N_0) - f(M_0,N_0)\right],
$$
$$
\Delta F_{\mathrm{N_2O}} = 0.12\left(\sqrt{N}-\sqrt{N_0}\right) - \left[f(M_0,N) - f(M_0,N_0)\right],
$$
with the concentration $C$ of carbon dioxide in ppm and those of methane, $M$, and nitrous oxide, $N$, in ppb. The function
$$
f(M,N) = 0.47\ln\left[1 + 2.01\times10^{-5}(MN)^{0.75} + 5.31\times10^{-15}M(MN)^{1.52}\right]
$$
accounts for the spectral overlap between methane and nitrous oxide: where one gas absorbs already, the other adds less (Myhre and others, 1998).
:::

::: proof
The two functional forms come from the shape of the absorption bands. When a single pressure-broadened line is saturated at its centre, the energy it absorbs grows as the square root of the absorbing mass, because only the wings of the line can still absorb more. Methane and nitrous oxide are in this regime: many of their lines are saturated, but the lines hardly overlap yet. The $15\ \mu\mathrm{m}$ band of carbon dioxide is different. So much of the gas is present that its lines have merged, and the whole middle of the band is opaque. From the middle outwards the strength of the band falls off roughly exponentially, over many powers of ten. Each doubling of the amount therefore moves the edge of the opaque region outwards by the same step in wavelength, and equal steps for equal factors are what a logarithm means. This is also why the formulae are valid only over the range they were fitted to: the carbon dioxide expression is good to about $10\%$ between $200$ and $1{,}200\ \mathrm{ppm}$, and later fits that include methane's absorption of sunlight give a methane forcing about a quarter larger (Etminan and others, 2016).
:::

::: example The forcing of the industrial era, computed {#ex-era}
Using the closed forms, find the forcings of carbon dioxide ($278 \to 410\ \mathrm{ppm}$), methane ($722 \to 1{,}866\ \mathrm{ppb}$) and nitrous oxide ($270 \to 332\ \mathrm{ppb}$) between 1750 and 2019.
::: solution
$$
\Delta F_{\mathrm{CO_2}} = 5.35\ln\frac{410}{278} = 2.08,\quad
\Delta F_{\mathrm{CH_4}} = 0.036(43.2 - 26.9) - 0.07 = 0.52,\quad
\Delta F_{\mathrm{N_2O}} = 0.12(18.2 - 16.4) - 0.01 = 0.20\ \mathrm{W\,m^{-2}} .
$$

The three sum to $2.8\ \mathrm{W\,m^{-2}}$, and adding the halocarbons (about $0.4$, no longer growing much because the Montreal Protocol works) gives $3.2$ — close to the assessed effective radiative forcing of the well-mixed greenhouse gases, $+3.32\ \mathrm{W\,m^{-2}}$ for 2019 relative to 1750 (IPCC AR6, 2021; the parts are carbon dioxide $2.16$, methane $0.54$, nitrous oxide $0.21$ and halocarbons $0.41$). Carbon dioxide supplies about two thirds of it. Ozone adds about $0.5$ and aerosols take away about $1.1$, which leads to the net anthropogenic forcing of $2.7\ \mathrm{W\,m^{-2}}$.
:::
:::

::: widget plot
f: 5.35*ln(x/278)
x: 278, 700
y: 0, 5.2
caption: Carbon-dioxide radiative forcing against concentration, relative to the pre-industrial $278\ \mathrm{ppm}$. The curve passes through $2.1\ \mathrm{W\,m^{-2}}$ at the $410$ of 2019, $3.7$ at the doubling ($556$) and $4.9$ at $700$. Because it is a logarithm, the forcing is linear in the number of doublings: each further doubling costs the same $3.7\ \mathrm{W\,m^{-2}}$ whether you start from $278$ or from $1{,}112\ \mathrm{ppm}$.
:::

## The budget of causes

::: definition Forcing efficacy {#def-efficacy}
The **efficacy** $\varepsilon$ of a forcing agent is the ratio of its global mean surface temperature change per unit forcing to that of a reference carbon-dioxide forcing of the same magnitude, so that $\Delta T = \varepsilon\,\Delta F/\lambda$ with $\lambda$ the net feedback parameter for carbon dioxide. Efficacy differs from one because agents act in different places, in different seasons and at different heights, and therefore excite different feedbacks. If the effective radiative forcing is used for $\Delta F$, the fast adjustments are already counted in it, and the efficacies of most agents come close to one.
:::

::: example The scale of the causes {#ex-scale}
Rank these by forcing in $\mathrm{W\,m^{-2}}$: the eleven-year solar cycle (total solar irradiance varies by $\Delta\text{TSI} \approx 1.1\ \mathrm{W\,m^{-2}}$); the 1991 Pinatubo eruption; a carbon-dioxide doubling; the swing of midsummer insolation at $65\ ^\circ\mathrm{N}$ over a precession cycle; total anthropogenic forcing in 2019.
::: solution
Solar cycle: $1.1\times(1 - 0.30)/4 = 0.19\ \mathrm{W\,m^{-2}}$ from minimum to maximum. Pinatubo: the stratospheric sulphate cloud gave a forcing that peaked at about $-3\ \mathrm{W\,m^{-2}}$, faded within two years, and cooled the globe by $0.4$–$0.5\ \mathrm{K}$. Carbon-dioxide doubling: $3.7\ \mathrm{W\,m^{-2}}$ ($3.93$ as the AR6 effective radiative forcing). Midsummer insolation at $65\ ^\circ\mathrm{N}$ over a precession cycle: about $50\ \mathrm{W\,m^{-2}}$, but in one season at one latitude. Total anthropogenic in 2019: $+2.7\ \mathrm{W\,m^{-2}}$ (very likely range $2.0$–$3.5$).

The ordering is the answer to the two most common objections in one line. The sun's cycle is an order of magnitude weaker than our forcing and oscillates rather than trends. Orbital forcing is locally enormous — more than ten times a carbon-dioxide doubling — but it is seasonal and regional, and ice ages are its *amplified* consequence, produced by ice-sheet dynamics, ice-albedo feedback and the carbon cycle, not by the insolation alone. A seasonal change of $50\ \mathrm{W\,m^{-2}}$ at one latitude is not small; but $2.7\ \mathrm{W\,m^{-2}}$ of sustained forcing over the whole globe is not small either.
:::
:::

::: warning A watt is not a watt: efficacy ranges from about one half to four
Black carbon deposited on snow is applied over bright, high-altitude, snow-covered ground, where it removes reflection in the season when the Sun is up and the surface is otherwise an almost perfect mirror; its efficacy is assessed at two to four times that of carbon dioxide. Black carbon in the air, by contrast, has an efficacy of only about $0.6$–$0.8$ for its direct forcing, because it heats the layer in which it floats and not the surface; tropospheric ozone, concentrated over the polluted Northern Hemisphere, comes out at about $0.8$ (Hansen and others, 2005). Comparing agents purely in $\mathrm{W\,m^{-2}}$ is therefore a first approximation. The quantity that is genuinely comparable across agents is the temperature response, computed with models or inferred from observations. The metrics of emissions policy face the same question, and in addition that of lifetime. The global warming potential integrates the *forcing* of a pulse of emissions over a chosen time, usually $100$ years; the global temperature change potential uses the *temperature* at a chosen time. For short-lived forcers such as methane and black carbon the result depends strongly on the choice of metric and of time: methane's warming potential is about $28$–$30$ times that of carbon dioxide over $100$ years, but about $80$ times over $20$ years.
:::

::: example From tonnes to degrees in three steps {#ex-tco2}
Take the airborne fraction of emissions as $0.45$, $2.12\ \mathrm{GtC}$ per ppm, and $3.664\ \mathrm{GtCO_2}$ per $\mathrm{GtC}$. Find the forcing of $1{,}000\ \mathrm{GtCO_2}$ emitted from a pre-industrial state, and the warming implied by the assessed transient climate response to cumulative emissions (TCRE) of $0.45\ ^\circ\mathrm{C}$ per $1{,}000\ \mathrm{GtCO_2}$. What does the ratio of the two tell you?
::: solution
$1{,}000\ \mathrm{GtCO_2} = 273\ \mathrm{GtC}$; at $45\%$ airborne, $123\ \mathrm{GtC}$ stays in the air, which is $123/2.12 = 58\ \mathrm{ppm}$, giving
$$
\Delta F = 5.35\ln\frac{336}{278} = 1.01\ \mathrm{W\,m^{-2}} .
$$

The warming is $0.45\ ^\circ\mathrm{C}$ (IPCC AR6 gives a likely range of $0.27$–$0.63$ for the TCRE), so the transient response is $0.45/1.01 = 0.45\ \mathrm{K}$ per $\mathrm{W\,m^{-2}}$, or $2.2\ \mathrm{W\,m^{-2}}$ per kelvin. That is larger than the equilibrium net feedback parameter of $1.16$, as it must be: during the transient the ocean still takes up heat, so that a given forcing has produced less warming than it will in the end. The whole chain — tonnes to parts per million to watts to kelvin — is three short steps, and it is the idea behind every carbon budget ([[climate-change/emissions-budgets]]).
:::
:::

::: widget plot
f: 0.036*(sqrt(x)-sqrt(722))
x: 722, 2200
y: 0, 0.8
caption: Methane's direct radiative forcing against concentration, relative to the pre-industrial $722\ \mathrm{ppb}$, showing the square-root form. At the $1{,}866\ \mathrm{ppb}$ of 2019 the curve reads $0.59\ \mathrm{W\,m^{-2}}$ before the overlap correction and $0.52$ after it. The curve is steepest at low concentration, so the forcing of one more tonne *falls* as the abundance rises; for carbon dioxide, with its logarithm, it falls even faster. A tonne of methane is still far more effective than a tonne of carbon dioxide, because there is so much less methane in the air and its bands are far from saturated.
:::

## How the budget is built, and how it fails

The forcing budget is assembled from three kinds of input. Well-mixed gases come from the closed forms above, which are calibrated against line-by-line radiative transfer and are accurate to a few per cent. Ozone and its precursors require a chemistry-transport model, because ozone is not emitted but made from methane, carbon monoxide, volatile organics and nitrogen oxides in a photochemistry that depends on temperature, water vapour and circulation. Aerosols require a general-circulation model and are the weakest link by a wide margin: the direct scattering and absorption of sunlight (aerosol-radiation interactions) is measured reasonably well, but the indirect effect — how aerosol particles change the number, size, lifetime and reflectivity of cloud droplets, and how some of them seed ice — is inferred from satellites with an uncertainty of a factor of three or more.

::: example The aerosol term is the reason the past is hard {#ex-aerosol}
Total anthropogenic aerosol forcing is assessed at about $-1.1\ \mathrm{W\,m^{-2}}$ with a very likely range of $-1.7$ to $-0.4$. If the true value were $-0.4$ rather than $-1.1$, what would it imply for the temperature we should already have seen, and for the sensitivity?
::: solution
With $0.7\ \mathrm{W\,m^{-2}}$ less masking, the net forcing since 1750 would be about $3.4$ rather than $2.7\ \mathrm{W\,m^{-2}}$, or $25\%$ larger. Since the observed warming is fixed at about $1.1\ \mathrm{K}$, the implied response per unit forcing would be $20\%$ *smaller* — the climate would have to be less sensitive to explain the same warming with a bigger forcing.

This is why the uncertainties of aerosol forcing and of climate sensitivity are linked: the historical record constrains the combination of the two, not either term by itself. A strong aerosol cooling goes with a high sensitivity, a weak one with a low sensitivity. It is also why the clean-air programmes of the 1970s onwards have an uncomfortable arithmetic attached to them. The sulphur dioxide emissions of Europe and North America have fallen by about $80\%$ since 1980. That has unmasked part of the greenhouse warming, above all over Europe — a side effect of a policy that was right for the sake of health, and one that shrinks the only large negative term in the budget ([[climate-change/observed-change]]).
:::
:::

::: quiz
Why does allowing the stratosphere to adjust *reduce* the radiative forcing of carbon dioxide?
- [ ] Because the stratosphere is transparent to infrared.
- [x] Because carbon dioxide cools the stratosphere, and a colder stratosphere emits less radiation back down, which is an additional energy loss that partly offsets the tropospheric trapping.
- [ ] Because ozone reforms in the stratosphere.
- [ ] Because it does not; the adjustment increases it.
::: solution
The stratosphere is in radiative equilibrium and is not convecting, so more carbon dioxide means it radiates more energy to space and cools. That cooling reduces the downwelling flux it sends back towards the tropopause. The net effect is a $16\%$ reduction of the forcing of a doubling, from $4.4$ to $3.7\ \mathrm{W\,m^{-2}}$ — and the same cooling is observed: since 1979 the middle and upper stratosphere has cooled by roughly half a kelvin per decade, partly also because of ozone loss. A brighter Sun would have warmed it.
:::
:::

::: history
Milankovitch in 1920 computed the insolation of the past, the first quantitative forcing problem. Manabe and Wetherald in 1967 computed the response to doubled carbon dioxide with a model in which the stratosphere adjusted by itself. In 1971 Rasool and Schneider argued that anthropogenic aerosols might dominate and cause strong cooling. The conclusion was wrong, because they overestimated the effect of the aerosols and underestimated that of carbon dioxide, and because aerosols stay in the air for days and carbon dioxide for centuries; but they were right to point to the term that still dominates the uncertainty. The word "forcing" in its present sense became established with the first IPCC report of 1990. Hansen and others in 1997 compared the responses to many different forcings in one climate model. Myhre and others published the closed-form formulae of 1998 that are still in wide use. The idea of efficacy was developed by Joshi and others (2003) and by Hansen and others (2005); Shine and others in 2003 proposed an adjusted forcing that includes the fast responses of the troposphere, and Gregory and others in 2004 showed how to read it from model runs. The IPCC Fifth Assessment in 2013 adopted effective radiative forcing, and AR6 in 2021 assessed the total anthropogenic value at $+2.7\ \mathrm{W\,m^{-2}}$, with the aerosol term still uncertain by about $0.7$ either way. Velders and others showed in 2007 that the Montreal Protocol had done more for the climate than the first target of the Kyoto Protocol: without it, the forcing by ozone-depleting substances would have been about twice as large in 2010 as it was — a benefit delivered as a side effect of protecting the ozone layer.
:::

## Where this leads

Forcing is the input to the feedback algebra of [[climate-system/feedbacks-sensitivity]], to the emissions-budget arithmetic of [[climate-change/emissions-budgets]] and to the attribution fingerprints of [[climate-change/attribution]]. The aerosol physics is in [[atmospheric-chemistry/aerosols]], the ozone chemistry in [[atmospheric-chemistry/tropospheric-ozone]], the stratospheric cooling observations in [[climate-change/observed-change]], and the orbital forcing of the ice ages in [[palaeoclimate/orbital-cycles]].

::: summary
- Radiative forcing is the perturbed minus original net irradiance at the tropopause with the stratosphere adjusted; effective radiative forcing additionally allows fast tropospheric adjustments.
- Carbon dioxide forcing is logarithmic because the strength of its band falls off exponentially from the opaque centre; methane and nitrous oxide are square-root because their single lines saturate without overlapping.
- The forcings of 1750–2019 are $+2.2$ (CO$_2$), $+0.5$ (CH$_4$), $+0.2$ (N$_2$O), $+0.4$ (halocarbons), $+0.5$ (ozone), about $-1.1$ (aerosols, the largest uncertainty) and $-0.2$ (land use), and with some smaller terms the net is $+2.7\ \mathrm{W\,m^{-2}}$.
- Efficacy ranges from about $0.6$ for some black carbon in the air to $2$–$4$ for black carbon on snow, so watts are only approximately comparable.
- Orbital forcing at $65\ ^\circ\mathrm{N}$ is more than ten times a carbon-dioxide doubling but seasonal and regional; the solar cycle is more than ten times weaker than our forcing and does not trend.
- Tonnes to degrees takes three short steps, and the transient response it implies ($2.2\ \mathrm{W\,m^{-2}\,K^{-1}}$) is larger than the equilibrium feedback parameter ($1.16$), because the ocean is still taking up heat.
:::

## Exercises

::: exercise Doubling {level=1 check="3.7"}
Find the radiative forcing of a carbon-dioxide doubling from $278\ \mathrm{ppm}$.
::: solution
$5.35\ln 2 = 3.7\ \mathrm{W\,m^{-2}}$. The AR6 effective radiative forcing is $3.93$, a $6\%$ difference that propagates directly into the equilibrium sensitivity.
:::
:::

::: exercise Today's forcing {level=1 check="2.2"}
Find the carbon-dioxide forcing at $422\ \mathrm{ppm}$ relative to $278\ \mathrm{ppm}$.
::: solution
$5.35\ln(422/278) = 2.23\ \mathrm{W\,m^{-2}}$, about $60\%$ of a doubling. With the net feedback of $1.16\ \mathrm{W\,m^{-2}\,K^{-1}}$ this implies $1.9\ ^\circ\mathrm{C}$ of *equilibrium* warming from carbon dioxide alone if its concentration were held at this level, against a total warming of about $1.2\ ^\circ\mathrm{C}$ realised in the decade to 2024. Much of the gap is the ocean's thermal inertia.
:::
:::

::: exercise Square root versus logarithm {level=2 check="0.59"}
Find the methane forcing from $722$ to $1{,}870\ \mathrm{ppb}$ with the closed form, ignoring the overlap term.
::: solution
$0.036(\sqrt{1870} - \sqrt{722}) = 0.036\times16.37 = 0.59\ \mathrm{W\,m^{-2}}$. Including the overlap with nitrous oxide lowers it to $0.52$.
:::
:::

::: exercise Solar against anthropogenic {level=2 check="0.19"}
Total solar irradiance varies by $1.1\ \mathrm{W\,m^{-2}}$ between solar minimum and maximum. Find the radiative forcing of the cycle, with an albedo of $0.30$, and compare it with the forcing of $1{,}000\ \mathrm{GtCO_2}$.
::: solution
$1.1\times0.70/4 = 0.19\ \mathrm{W\,m^{-2}}$, against $1.0\ \mathrm{W\,m^{-2}}$ for $1{,}000\ \mathrm{GtCO_2}$ and $2.7\ \mathrm{W\,m^{-2}}$ for all of industrialisation. The solar cycle is also a cycle: its effect averages out over eleven years, and satellite records show no upward trend in total irradiance since 1979, while the planet has warmed by about $0.9\ \mathrm{K}$.
:::
:::

::: exercise Volcanoes as an experiment {level=2 check="0.88"}
Suppose the Pinatubo eruption had given a steady forcing of $-2.8\ \mathrm{W\,m^{-2}}$. Find the size of the no-feedback cooling (Planck response $3.2\ \mathrm{W\,m^{-2}\,K^{-1}}$) and explain why the observed cooling was only about $0.4\ \mathrm{K}$.
::: solution
$-2.8/3.2 = -0.88\ \mathrm{K}$ with no feedbacks, and $-2.8/1.16 = -2.4\ \mathrm{K}$ at equilibrium. The observed $0.4\ \mathrm{K}$ is far below both because the forcing lasted barely two years. A mixed layer $100\ \mathrm{m}$ deep has a heat capacity of $4.1\times10^{8}\ \mathrm{J\,m^{-2}\,K^{-1}}$, so even $2.8\ \mathrm{W\,m^{-2}}$ applied for two full years ($1.8\times10^{8}\ \mathrm{J\,m^{-2}}$) moves it by only $0.43\ \mathrm{K}$ — about what was seen. The equilibrium number is irrelevant for a forcing of two years: a short-lived agent must not be judged by its equilibrium effect.
:::
:::

::: exercise Efficacy {level=2 check="0.3"}
Black carbon on snow has a nominal forcing of $0.1\ \mathrm{W\,m^{-2}}$ and an efficacy of three. Find its temperature effect in $\mathrm{W\,m^{-2}}$-equivalent carbon dioxide, and explain why the number is large.
::: solution
$0.1\times3 = 0.3\ \mathrm{W\,m^{-2}}$-equivalent, so this single short-lived agent is worth about a seventh of the carbon-dioxide forcing of $2.2\ \mathrm{W\,m^{-2}}$, although its radiative effect is twenty times smaller. The efficacy is large because the forcing is applied where the surface is bright, cold and stable, so the local feedbacks (snow-albedo, and the fact that nothing evaporates there) amplify it, and because it is applied in spring when the Sun is up over the snow.
:::
:::

::: exercise The forcing of a mitigation {level=3}
A shipping regulation cuts sulphate emissions, reducing the aerosol forcing by $0.15\ \mathrm{W\,m^{-2}}$. Using the net feedback of $1.16\ \mathrm{W\,m^{-2}\,K^{-1}}$ and a transient parameter of $2.2$, find the equilibrium and the near-term warming, and say what else changes.
::: solution
Equilibrium $0.15/1.16 = 0.13\ \mathrm{K}$; near-term $0.15/2.2 = 0.07\ \mathrm{K}$, mostly realised within one or two decades.

The full accounting has to include more. The ships go on emitting carbon dioxide, whose effect lasts for centuries, and black carbon, which the sulphur limit hardly changes. And cleaner air saves lives: for the shipping regulation of 2020 the estimate was more than $100{,}000$ avoided premature deaths a year (Sofiev and others, 2018). This is the standard structure of a short-lived-forcer policy problem, and it is why "which aerosol?" is a more useful question than "how much?".
:::
:::

::: exercise Range arithmetic {level=3}
The 2019 total anthropogenic ERF is $2.72\ \mathrm{W\,m^{-2}}$ with a very likely range of $1.96$–$3.48$, and the net feedback parameter is $1.16\ \mathrm{W\,m^{-2}\,K^{-1}}$ with a very likely range of $0.51$–$1.81$. Find the range of equilibrium warming that follows if the extremes are combined, and explain why the true range is narrower.
::: solution
Naively, $1.96/1.81 = 1.1\ ^\circ\mathrm{C}$ at the low end and $3.48/0.51 = 6.8\ ^\circ\mathrm{C}$ at the high end — a factor of six. First, it is unlikely that both quantities lie at their extremes at once. Second, the two uncertainties are not independent: a large forcing combined with a small feedback parameter, that is, a high sensitivity, would have produced more warming than we observe, and the historical record rules that combination out. The joint distribution is what the data constrain, and the marginal ranges are what the tables print, which is why reading a table of best estimates as if it were a joint distribution overstates the worst case.
:::
:::

::: exercise The Montreal dividend {level=3}
Suppose that without the Montreal Protocol the halocarbons had reached four times their 2000 levels by 2100, giving about $1\ \mathrm{W\,m^{-2}}$ of extra forcing. Estimate the avoided warming and compare the treaty's benefit with the Paris Agreement's near-term effect.
::: solution
At the transient parameter of $2.2\ \mathrm{W\,m^{-2}\,K^{-1}}$, $1\ \mathrm{W\,m^{-2}}$ is $0.45\ \mathrm{K}$ by 2100 and about $0.9\ \mathrm{K}$ at equilibrium. For comparison, the pledge-based pathways of the early 2020s were consistent with roughly $2.4\ ^\circ\mathrm{C}$ of warming by 2100 against the $3.6$ of the high-emission pathway — a benefit of order $1\ \mathrm{K}$, the same size as the Montreal Protocol's, but negotiated over decades and delivered only if implemented, whereas the ozone treaty was agreed in 1987, was strengthened several times, and delivered its benefit within two decades because substitutes were soon available. The comparison is not a counsel of despair about climate policy; it is evidence that when the physics is well characterised, the substitutes exist and the treaty works, the ozone problem got solved — and that methane and aerosols, both of which have cheap abatement available, are the halocarbon-shaped opportunities of this problem.
:::
:::
