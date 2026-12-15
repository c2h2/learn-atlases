The atmosphere holds about eight days of rain. That single number organises the entire hydrological cycle: because the atmospheric reservoir is so small compared with the fluxes through it, the global water cycle is a conveyor and not a store. More than $5\times10^{5}\ \mathrm{km^{3}}$ of water evaporates and rains out again every year, and each molecule of vapour stays in the air only for a week or so before it falls. Water is the working fluid of the climate system: about half of the sunlight absorbed at the surface leaves it as latent heat, clouds regulate the radiation budget, ice and snow raise the albedo, and liquid water links the atmosphere, the rocks and the biosphere.

## The global budget

::: definition The global water cycle by the numbers {#def-budget}
The present-day cycle, estimated from rain gauges, satellites, river gauges and reanalyses, runs as follows. Over the whole globe precipitation averages about $1110\ \mathrm{mm\,yr^{-1}}$ ($566{,}000\ \mathrm{km^{3}\,yr^{-1}}$, $3.0\ \mathrm{mm\,d^{-1}}$); published estimates lie between $965$ and $1110\ \mathrm{mm}$, because rain over the ocean is hard to measure. The ocean receives $1273\ \mathrm{mm\,yr^{-1}}$ of rain and loses $1385\ \mathrm{mm\,yr^{-1}}$ by evaporation; the rivers make up the deficit of $112\ \mathrm{mm\,yr^{-1}}$. The land receives $715\ \mathrm{mm\,yr^{-1}}$, of which $443$ returns to the air by evapotranspiration and $272$ — somewhat more than a third — becomes runoff. The reservoirs and their residence times show the inertia of the cycle: the ocean holds $1.34\times10^{9}\ \mathrm{km^{3}}$, renewed in about $3{,}000$ years; the ice sheets $2.4\times10^{7}\ \mathrm{km^{3}}$, in thousands to hundreds of thousands of years; groundwater $2.3\times10^{7}\ \mathrm{km^{3}}$, a little less than half of it fresh, in decades to many thousands of years; the atmosphere $12{,}900\ \mathrm{km^{3}}$, in eight days; rivers $2{,}100\ \mathrm{km^{3}}$, in about three weeks; and soil moisture $16{,}500\ \mathrm{km^{3}}$, in one to three months. Some $60$ per cent of the rain that falls on land consists of water evaporated from the ocean, and $40$ per cent of water evaporated from land (van der Ent and others, 2010). This second share is the continental **recycling ratio**, and it is why deforestation and irrigation can affect the climate of whole regions downwind.
:::

::: example Residence times {#ex-residence}
Find the residence time of water in the rivers (storage $2{,}100\ \mathrm{km^{3}}$, discharge $40{,}500\ \mathrm{km^{3}\,yr^{-1}}$) and in the atmosphere, and explain why the atmospheric number makes drought forecasting a problem of circulation rather than of storage.
::: solution
$$
\tau_{\mathrm{riv}} = \frac{2{,}100}{40{,}500}\times365 = 19\ \mathrm{days}, \qquad \tau_{\mathrm{atm}} = \frac{12{,}900}{566{,}000}\times365 = 8.3\ \mathrm{days}.
$$
The air never holds more than a week or so of rain, so no region can live on stored vapour: if the winds stop bringing moisture, the rain stops within days. A drought lasting months or years is therefore a circulation pattern that **persistently** keeps the storms away, and forecasting it means forecasting the circulation. How long the effects last depends on the stores on the ground. This is the physical basis of the distinction between meteorological drought (too little precipitation), agricultural drought (dry soil, with a memory of one to three months) and hydrological drought (low rivers and groundwater, the latter with a memory of years): each reservoir follows with its own delay and recovers with its own delay.
:::
:::

## Evaporation: the energy limit and the water limit

::: definition The combination equation and the Budyko framework {#def-evaporation}
Evaporation is the largest non-radiative loss of energy from the surface: in the global mean $82\ \mathrm{W\,m^{-2}}$ of latent heat against $21\ \mathrm{W\,m^{-2}}$ of sensible heat, half of the sunlight the surface absorbs. Two independent limits control it. The **energy limit**: with unlimited water, evaporation is set by the available energy, that is, the net radiation $R_n$ minus the heat flux into the ground $G$, and by the drying power of the air. The **Penman equation** (1948) combines both. Over extensive wet surfaces the second contribution is roughly proportional to the first, which leads to the simpler **Priestley–Taylor equation** (1972)
$$
\lambda E \approx \alpha\,\frac{\Delta}{\Delta+\gamma}\,(R_n-G), \qquad \alpha = 1.26 ,
$$
where $\Delta$ is the slope of the saturation vapour pressure curve and $\gamma$ the psychrometric constant. The factor $\alpha > 1$ reflects the dry air that the growing boundary layer mixes in from above. The **water limit**: when soil moisture falls below a critical value, the plants close their stomata and the surface dries; evaporation is then limited by the supply of water, and the Bowen ratio climbs from $0.3$ or less to $5$ and more. The **Budyko framework** joins the two: the long-term evaporation ratio $ET/P$ depends mainly on the aridity index $PET/P$. In humid climates evaporation approaches the energy limit, $ET \to PET$, and in deserts the water limit, $ET \to P$. Catchments around the world lie near one curve, usually within about $15$ per cent; what remains is the effect of seasonality, vegetation, soil and human use.
:::

::: example From radiation to millimetres {#ex-et}
On a clear summer day a subtropical wetland receives a net radiation of $200\ \mathrm{W\,m^{-2}}$ averaged over 24 hours, of which $10\ \mathrm{W\,m^{-2}}$ goes into the ground; take $\Delta/(\Delta+\gamma) = 0.80$ and use the Priestley–Taylor form with $\alpha = 1.26$. Find the evaporation in $\mathrm{mm\,d^{-1}}$ and the fall of the water level in a cloudless week.
::: solution
$$
\lambda E = 1.26\times0.80\times(200-10) = 192\ \mathrm{W\,m^{-2}} \;\Longrightarrow\; E = \frac{192}{2.45\times10^{6}}\times86{,}400 = 6.8\ \mathrm{mm\,d^{-1}} .
$$
(One kilogram of water per square metre is a layer of one millimetre.) In a week the level falls by nearly $5\ \mathrm{cm}$. Note that the daily mean has to be used: at midday the net radiation exceeds $500\ \mathrm{W\,m^{-2}}$, but the nights count as well. Over a whole year a reservoir in the Sahel or in Arizona loses about two metres in this way, often more than by seepage. The same arithmetic explains why irrigated land in deserts is cooler than its surroundings: the $192\ \mathrm{W\,m^{-2}}$ with which the bare desert heats the air are used in a rice paddy to evaporate water.
:::
:::

::: widget plot
f: 1+x-exp(ln(1+exp(2.6*ln(x)))/2.6)
x: 0.2, 5
y: 0, 1.2
labels: ET/P
caption: The Budyko curve — long-term evaporation fraction $ET/P$ versus aridity index $PET/P$ (the form $\Phi = 1 + x - (1+x^{\omega})^{1/\omega}$ with the typical value $\omega = 2.6$). In humid climates ($x < 1$) evaporation follows the energy supply, $ET \to PET$; in arid climates ($x > 1$) it follows the water supply, $ET \to P$; at $x = 1$, where supply and demand are equal, the curve passes through $ET/P = 0.69$. Real catchments scatter around this line by about $15$ per cent. Two limits cannot be exceeded in the long run: a catchment without other inflow cannot evaporate more water than falls on it, nor more than the available energy allows.
:::

## Recycling and the isotopes of water

::: definition Precipitation recycling and the isotopic tracers {#def-recycling}
Of the $106{,}500\ \mathrm{km^{3}}$ of precipitation that falls on land each year, roughly $43{,}000\ \mathrm{km^{3}}$ — $40$ per cent — was evaporated from land: this is the **continental recycling ratio**. It depends on the region considered. Within the Amazon basin about a third of the rain comes from the basin's own evaporation; in the interior of Eurasia, far from any ocean, the land supplies well over half. The winds carry the vapour given off by the Amazon forest to the foot of the Andes and on to the Río de la Plata basin. Nature labels this water: the **stable isotopes** $^{18}\mathrm{O}$ and D separate at every change of phase, because the light molecules evaporate more easily and the heavy ones condense preferentially. The further an air mass has travelled and the more it has rained, the poorer in heavy isotopes its rain becomes. From this follow the **altitude effect**, a decrease of $\delta^{18}\mathrm{O}$ by $0.15$–$0.5\permil$ per $100\ \mathrm{m}$ of elevation, and the **temperature effect**: in middle and high latitudes $\delta^{18}\mathrm{O}$ is higher by about $0.7\permil$ for each degree that the place is warmer, the relation behind the ice-core thermometers of [[palaeoclimate/ice-cores]]. Both isotopes vary together along the **global meteoric water line** $\delta D = 8\,\delta^{18}\mathrm{O} + 10$. The **deuterium excess**, $d = \delta D - 8\,\delta^{18}\mathrm{O}$, records the humidity and the sea-surface temperature at the place of evaporation. With isotopes one can thus ask where the moisture came from, how much of it had already rained out, and how cold it was when it condensed; hydrologists use them to separate snowmelt from rain in a flood, and palaeoclimatologists to read the history of the monsoon in stalagmites.
:::

::: example Reading a moisture history {#ex-isotope}
Water vapour with $\delta^{18}\mathrm{O} = -14\permil$ arrives at the foot of a mountain range. It is lifted $2000\ \mathrm{m}$ up the windward slope and rains out until $40$ per cent of the original vapour remains. Estimate the $\delta^{18}\mathrm{O}$ of the vapour remaining at the summit assuming a Rayleigh distillation with effective fractionation $\varepsilon^{*} = 10\permil$, find the composition of the first and the last rain, and say what the deuterium excess would tell you.
::: solution
Rayleigh distillation gives $\delta = \delta_0 + \varepsilon^{*}\ln f$, with $f = 0.4$ the remaining fraction:
$$
\delta = -14 + 10\times(-0.92) = -23.2\permil .
$$
At every moment the rain is heavier than the vapour from which it condenses, by about $\varepsilon^{*} = 10\permil$. The first rain in the valley therefore has $-14 + 10 = -4\permil$, the last at the summit $-23.2 + 10 = -13.2\permil$, and all the rain of the slope together, by conservation of mass, $(-14 + 0.4\times23.2)/0.6 = -7.9\permil$. The decrease by $9\permil$ over $2000\ \mathrm{m}$, or $0.46\permil$ per $100\ \mathrm{m}$, is the altitude effect; here it is at the upper end of the observed range because so much of the vapour rains out. The **deuterium excess** is set mainly during evaporation and changes little afterwards. A value near $10\permil$ points to evaporation from the ocean under ordinary conditions, while a clearly higher value, such as $18\permil$, points to evaporation into dry air, as over the Mediterranean in winter, or to moisture recycled from land. Isotopes thus tell not only how cold it was but also something about the history of the water.
:::
:::

## Humans in the cycle

::: definition Appropriation, green and blue water, and the engineered cycle {#def-humans}
Humanity uses a large part of the water accessible on land. **Green water** is the precipitation that evaporates from the soil and through plants, $443\ \mathrm{mm\,yr^{-1}}$ averaged over the land; all rain-fed agriculture, which produces some $60$ per cent of our food, lives on it. **Blue water** is the runoff in rivers, lakes and groundwater. About $4{,}000\ \mathrm{km^{3}\,yr^{-1}}$ of it is withdrawn, $70$ per cent for irrigation, out of an accessible flow of $9{,}000$–$14{,}000\ \mathrm{km^{3}\,yr^{-1}}$; up to $2{,}000\ \mathrm{km^{3}}$ are **consumed**, that is, evaporated and not returned to the rivers. Roughly a third of the accessible runoff is thus already in use, and in dry basins such as those of the Indus, the Colorado or the North China Plain withdrawals come close to the renewable supply or exceed it. The engineered cycle has three visible signatures: groundwater tables falling by up to metres per year where more is pumped than is replenished (the High Plains, the North China Plain, the Central Valley); rivers that no longer reach the sea in dry years (the Colorado, the Yellow River before 2000, the Murray); and shrinking terminal lakes (the Aral Sea, Lake Urmia, the Dead Sea). At the same time warming amplifies the extremes of the cycle. The water vapour the air can hold increases by $7\ \mathrm{per\ cent\ per\ kelvin}$, and the heaviest daily rains grow at about this rate in most regions, even where annual totals fall. Global precipitation, however, rises only by $2$–$3$ per cent per kelvin, because the atmosphere can release no more latent heat than it can radiate away ([[climate-change/extremes]]). The water cycle of a warmer world therefore has heavier downpours, longer dry spells between them and, in much of the subtropics, less rain altogether.
:::

::: example Groundwater mining {#ex-fossil}
An aquifer under an irrigated plain holds $2000\ \mathrm{km^{3}}$ of recoverable groundwater, most of it recharged long ago, and irrigation consumes $10\ \mathrm{km^{3}\,yr^{-1}}$ against a natural recharge of $1.5\ \mathrm{km^{3}\,yr^{-1}}$. Find how long the water lasts and the rate at which the water table falls if the plain covers $60{,}000\ \mathrm{km^{2}}$ and the specific yield is $0.15$, and explain why overuse is so hard to stop.
::: solution
The net mining rate is $8.5\ \mathrm{km^{3}\,yr^{-1}}$, so the resource lasts $2000/8.5 \approx 235$ years at constant rate — less in practice, because drawdown raises pumping cost and deep aquifers drain slowly. The water-table fall is
$$
\frac{8.5\ \mathrm{km^{3}\,yr^{-1}}}{60{,}000\ \mathrm{km^{2}}\times0.15} = 9.4\times10^{-4}\ \mathrm{km\,yr^{-1}} \approx 0.9\ \mathrm{m\,yr^{-1}} .
$$
About a metre a year has been observed in the heavily used parts of the North China Plain and the High Plains. The consequences appear long before the aquifer is empty: wells must be deepened, pumping costs more energy, the land subsides, in places by metres, and near the coast salt water intrudes. Overuse is hard to stop because it is invisible, because each farmer bears only a small part of the damage done by his own pump, and because there is no substitute for water in growing food: oil can be replaced by other sources of energy, but less irrigation in a dry basin means smaller harvests, or crops that need less water.
:::
:::

::: warning A large flux is not a large supply, river flow is not the whole water balance, and 7 % per kelvin is not a 7 % increase in rainfall
Five errors. **The cycle's numbers are fluxes, not resources**: more than $500{,}000\ \mathrm{km^{3}}$ of water circulate each year and people withdraw less than one per cent of it, yet water shortage is real, because the rain falls where few people live, arrives in the wrong season, or arrives as a flood. Shortage is a mismatch of place, time and quality; reservoirs, pipelines and good institutions can lessen it. **Evapotranspiration is larger than runoff**: more than $60$ per cent of the precipitation on land returns to the air; whoever judges a basin by its river flow alone overlooks the green water on which most of agriculture lives. **Clausius–Clapeyron describes how much vapour the air can hold, not how much it rains**: water vapour increases by $7\ \mathrm{per\ cent\ per\ K}$, mean precipitation only by $2$–$3$ per cent, because it is limited by the energy budget. The single strong storm, which collects the vapour present at the moment, follows the larger number. The slogan "wet gets wetter, dry gets drier" describes the oceans fairly well, but not the land in general. **Old groundwater is renewed only over thousands of years**: where it is pumped, it is mined like ore, and the costs rise as the water table falls. **And recycled moisture matters for policy**: about $40$ per cent of the rain on land was evaporated from land, so large-scale deforestation or irrigation can change rainfall hundreds to thousands of kilometres downwind. The moisture transport from the Amazon forest to southern South America is the best-known example.
:::

::: history
**Pierre Perrault** in 1674 and **Edme Mariotte** soon after him compared the rain over the basin of the Seine with the flow of the river and showed that rain is more than sufficient to feed it; **Edmond Halley** estimated evaporation from the sea in 1687. **John Dalton**'s evaporation law of 1802 related evaporation to the vapour pressure deficit and the wind. **Howard L. Penman**'s combination equation of 1948 united the energy and the aerodynamic view, and **C. H. B. Priestley** and **R. J. Taylor** in 1972 found the simple form for wet surfaces. **Mikhail Budyko** showed from the 1950s on how water and energy together determine the long-term balance of catchments. The era of isotope tracers opened with **Harmon Craig**'s global meteoric water line of 1961 and **Willi Dansgaard**'s 1964 paper on stable isotopes in precipitation, which established the temperature, altitude and amount effects. Since 2002 the **GRACE** satellites and their successors have measured changes in total water storage — ice, groundwater, soil and surface water together — from their effect on the Earth's gravity; with satellite rainfall, reanalyses and river gauges they form the basis of today's global budgets.
:::

The condensation side of the cycle is in [[atmospheric-dynamics/cloud-physics]], the storms that deliver mid-latitude rain in [[meteorology/fronts-cyclones]] and [[meteorology/storms]], the evaporation physics at the surface in [[atmospheric-dynamics/boundary-layer]], the soil and runoff routing in [[hydrology/soil-water]] and [[hydrology/runoff]], the snowpack reservoir in [[hydrology/snow]], the groundwater mechanics in [[hydrology/groundwater-flow]] and [[hydrology/aquifers-wells]], the energy constraint on the future cycle in [[climate-change/extremes]] and [[climate-change/projections]], the flood and drought extremes in [[natural-hazards/floods]], the isotope palaeothermometry in [[palaeoclimate/ice-cores]] and [[palaeoclimate/proxies]], and the ocean's salinity record of the cycle in [[oceanography/seawater]].

::: quiz
A river basin's long-term evapotranspiration is best estimated by
- [ ] its measured river discharge.
- [x] precipitation minus discharge, from the basin water balance.
- [ ] the pan evaporation over its lakes.
- [ ] its NDVI satellite index alone.
::: solution
Averaged over many years, the change in storage is negligible and $ET = P - R$: the residual method. Discharge is the part of precipitation that is **not** evapotranspired; pan evaporation overestimates a vegetated land surface (which transpires under stomatal control); and NDVI correlates with transpiration but does not close the budget. Such residual estimates are the data on which the Budyko curve rests.
:::
:::

::: summary
- The global cycle is a conveyor: about $566{,}000\ \mathrm{km^{3}\,yr^{-1}}$ of precipitation against an atmospheric store of eight days — droughts begin with the circulation, and their effects last as long as the memory of soil and groundwater.
- Evapotranspiration returns more than $60$ per cent of land precipitation to the air; the Budyko curve describes the long-term $ET/P$ of catchments as a function of the aridity index to within about $15$ per cent.
- Evaporation has an energy limit (Penman, Priestley–Taylor) and a water limit (stomata, soil); the aridity index says which one prevails.
- About $40$ per cent of the rain on land was evaporated from land; isotopes ($\delta^{18}\mathrm{O}$, D, deuterium excess) reveal the source of moisture, its rainout history and the condensation temperature.
- Humanity withdraws about a third of the accessible runoff; in heavily used plains the groundwater falls by about a metre a year, and terminal lakes are shrinking.
- Warming strengthens the heaviest rains by about $7\ \mathrm{per\ cent\ per\ K}$ (vapour) but mean precipitation only by $2$–$3\ \mathrm{per\ cent\ per\ K}$ (energy): heavier downpours, longer dry spells, drier subtropics.
:::

## Exercises

::: exercise Residence time in rivers {level=1 check="19"}
Find the residence time in days of river water (storage $2{,}100\ \mathrm{km^{3}}$, discharge $40{,}500\ \mathrm{km^{3}\,yr^{-1}}$). (Enter the number.)
::: solution
$\tau = 2{,}100/40{,}500\times365 = 19\ \mathrm{days}$. Not quite three weeks: after the atmosphere, rivers are the most rapidly renewed store of the cycle. If a river still flows after months without rain, the water comes from soil, groundwater, snow or lakes, and not from the river channel itself.
:::
:::

::: exercise Ocean deficit {level=1 check="112"}
The ocean evaporates $1385$ and receives $1273\ \mathrm{mm\,yr^{-1}}$. Find the required river input in $\mathrm{mm\,yr^{-1}}$ averaged over the ocean, and confirm it against $40{,}500\ \mathrm{km^{3}\,yr^{-1}}$ over $3.61\times10^{8}\ \mathrm{km^{2}}$. (Enter the mm figure.)
::: solution
$1385 - 1273 = 112\ \mathrm{mm\,yr^{-1}}$, and $40{,}500/3.61\times10^{8}\times10^{6} = 112\ \mathrm{mm\,yr^{-1}}$ — the budget closes. It closes so exactly only because the published figures have been adjusted to one another: the separate measurements of evaporation and rain over the ocean are uncertain by five to ten per cent, about as much as the deficit itself.
:::
:::

::: exercise Energy-limited evaporation {level=1 check="7"}
A free water surface uses the whole of its available energy, $200\ \mathrm{W\,m^{-2}}$ in the daily mean, for evaporation. Find the evaporation in $\mathrm{mm\,d^{-1}}$. (Enter to the nearest integer.)
::: solution
$E = 200\times86{,}400/(2.45\times10^{6}) = 7\ \mathrm{mm\,d^{-1}}$. Seven millimetres a day is a typical summer value for a lake in a hot, dry climate. Over a year it adds up to about two metres, and a large shallow reservoir in the desert can lose a considerable part of its water in this way.
:::
:::

::: exercise Priestley–Taylor {level=2 check="4.0"}
A grassland with $\Delta/(\Delta+\gamma) = 0.75$ and available energy $R_n - G = 120\ \mathrm{W\,m^{-2}}$ is well watered. Find $ET$ with $\alpha = 1.26$, in $\mathrm{mm\,d^{-1}}$. (Enter to one decimal.)
::: solution
$\lambda E = 1.26\times0.75\times120 = 113\ \mathrm{W\,m^{-2}}$, and $ET = 113\times86{,}400/2.45\times10^{6} = 4.0\ \mathrm{mm\,d^{-1}}$. A healthy temperate grassland transpires $3$–$4\ \mathrm{mm}$ a day in summer. A loam holds some $150\ \mathrm{mm}$ of water available to plants in its top metre, so it can supply the grass for a little over a month without rain.
:::
:::

::: exercise Recycling ratio {level=2 check="43"}
The land evaporates $66{,}000\ \mathrm{km^{3}\,yr^{-1}}$ and receives $106{,}500\ \mathrm{km^{3}\,yr^{-1}}$ of precipitation; $40$ per cent of the precipitation originated as evaporation from land. Find the recycled volume in units of $10^{3}\ \mathrm{km^{3}\,yr^{-1}}$, and the fraction of the land's evaporation that falls on land again. (Enter the volume to the nearest integer.)
::: solution
Recycled rain $= 0.40\times106.5 = 43$ thousand $\mathrm{km^{3}\,yr^{-1}}$, which is $43/66 = 65$ per cent of the land's evaporation; the study from which the $40$ per cent come, with somewhat different fluxes, finds $57$ per cent (van der Ent and others, 2010). So more than half of the water that evaporates on land falls on land again, part of it on other continents downwind. In the Amazon basin about a third of the rain comes from the basin's own evaporation: the forest depends on rain and at the same time helps to make it.
:::
:::

::: exercise Altitude effect {level=2 check="-8.3"}
Sea-level rain has $\delta^{18}\mathrm{O} = -2\permil$. Using a typical altitude effect of $-0.3\permil$ per $100\ \mathrm{m}$, find the expected $\delta^{18}\mathrm{O}$ of precipitation at $2100\ \mathrm{m}$. (Enter to one decimal.)
::: solution
$\delta = -2 - 0.3\times21 = -8.3\permil$. The scatter of real stations around this simple line is informative: where much of the vapour has already rained out on the way, for instance behind a first mountain range, values lie below the line. With the relation known for a region, the isotopes of a spring show at what height its water fell as rain.
:::
:::

::: exercise Rayleigh distillation {level=3 check="-16.5"}
Vapour with $\delta^{18}\mathrm{O} = -5\permil$ undergoes rainout to a remaining fraction $f = 0.35$ with effective fractionation $\varepsilon^{*} = 11\permil$. Using the Rayleigh relation $\delta = \delta_0 + \varepsilon^{*}\ln f$, find the $\delta^{18}\mathrm{O}$ of the residual vapour in permil. (Enter to one decimal.)
::: solution
$\delta = -5 + 11\times\ln 0.35 = -5 + 11\times(-1.05) = -16.5\permil$. The sign discipline is the whole physics: rainout removes the heavy isotope preferentially, so the residual vapour — and any rain formed late from it — becomes progressively lighter as $\ln f$; the instantaneous rain is heavier than its vapour by $\varepsilon^{*}$, and the accumulated rain sits between. The interpretation of ice cores begins with these three quantities.
:::
:::

::: exercise The energy-limited pump {level=3 check="0.96"}
Precipitable water rises $7\ \%$ per kelvin but global precipitation only $2.5\ \%$ per kelvin. Find the factor by which the ratio $P/(\rho q)$ — precipitation per unit atmospheric moisture — changes per kelvin, to two decimals.
::: solution
The ratio changes by $1.025/1.07 = 0.96$. The "pump efficiency" — precipitation per unit of atmospheric moisture — **falls** four per cent per kelvin, because precipitation is limited by the energy budget while the moisture follows the temperature. The vapour therefore stays in the air longer, $8.3$ days becoming about $8.7$ after one kelvin, and the overturning of the tropical atmosphere slows down. The strongest storms, on the other hand, use all the vapour they find and intensify at about $7\ \mathrm{per\ cent}$ per kelvin. If the heaviest rains grow faster than the total, the light and moderate rains must become rarer.
:::
:::
