## The tail of the distribution: statistics, physics and the heat record

The mean makes the headline; the tail does the damage. Human health, power grids, rivers, crops and insurance losses respond to the *edges* of the climate distribution: the hottest afternoons, the wettest days, the longest dry spells. These edges change differently from the middle. A small shift of the mean can multiply the probability of the far tail, because tail probabilities fall off faster than exponentially with the distance from the mean. A summer 1 °C warmer is a modest fact about the mean and a dramatic one about the 1-in-50-year week.

This lesson is organised by four levels of confidence. For hot extremes the record is strong, and their increase is attributed to humans with high confidence. For heavy precipitation the record is strong, though attribution is harder. For drought the picture is mixed and depends on the definition. For tropical cyclones it is the most contested, because their homogeneous data series are the shortest. Keeping these levels apart is the difference between understanding extremes and collecting them.

::: definition What counts as an extreme: tails, indices and return periods {#def-tails}
An extreme is the tail of a *particular variable, place and season*, never an absolute value: 35 °C breaks records in Helsinki and is unremarkable in Kuwait.

**Indices.** The common vocabulary is the set of 27 indices of the ETCCDI, an expert team sponsored by the World Meteorological Organization and others, which can be computed in the same way in every country. Examples are TXx (hottest day of the year), TNx (warmest night), TX90p (share of days above the local 90th percentile of the baseline), CDD (longest dry spell), RX5day (largest 5-day precipitation total) and R95p (precipitation from days wetter than the 95th percentile). The percentile thresholds refer to a *fixed baseline period*. Under warming TX90p therefore rises even if the shape of the distribution does not change: it measures the shift as well as the tail, so relative and absolute thresholds should be reported together.

**Extreme-value theory.** Annual maxima follow approximately a generalised extreme-value distribution, whose parameters describe how fast the tail falls. From it comes the **return period**: an event exceeded on average once in $T$ years has an annual exceedance probability of $1/T$. A "100-year flood" has a chance of 1 % each year and of about 63 % of occurring at least once in a century. Overlooking this is the most costly misreading in the subject.

**The shifted distribution.** The decisive statistical fact ([[climate-system/climate-statistics]]) concerns a normal distribution with standard deviation $\sigma$ that moves to the right by $\Delta\mu$ without changing its width. The probability of exceeding a fixed threshold at $z$ standard deviations grows by a factor of about
$$
\frac{z}{z-\delta}\,\exp\!\left(z\delta - \tfrac12\delta^2\right), \qquad \delta = \frac{\Delta\mu}{\sigma}.
$$
For a 1-in-50 summer week ($z \approx 2.05$), a spread of 3 °C and a shift of 1.5 °C ($\delta = 0.5$), the probability about triples, from 1 in 50 to 1 in 17; for a 1-in-1,000 event it becomes nearly five times as large. The rarer the event, the larger the factor. Real distributions can also widen, for example where soils dry out, but for temperature the shift explains most of the observed change. This is why projections of hot extremes are more certain than those of drought.

:::

::: definition Observed heat extremes: what the surface record shows {#def-heat-record}
The assessment of AR6 (Working Group I, Chapter 11): since the 1950s hot extremes have become more frequent and more intense over most land regions and cold extremes less frequent and less severe (*virtually certain*), and human influence is the main cause (*high confidence*).

**How much.** A hot extreme that occurred once in 50 years in 1850–1900 occurs 4.8 times as often at 1 °C of global warming, 8.6 times at 1.5 °C, 13.9 times at 2 °C and 39 times at 4 °C (best estimates). The hottest days warm faster than the global mean over most land, up to 1.5–2 times as fast in some mid-latitude and semi-arid regions. The coldest nights have warmed fastest of all, which belongs to the asymmetry between day and night ([[climate-change/attribution]]). Heatwaves, several hot days in a row relative to the local climate, have become more frequent, and in Europe their increase is especially strong.

**Three cautions.** First, severe cold still occurs. Its frequency declines with warming, and whether Arctic warming can make outbreaks of polar air more frequent is disputed. In the United States daily high records have outnumbered low records by about 2 to 1 since the 2000s; this ratio is the sound answer to "but we still have winters". Second, cities distort individual stations, but the effect on the trend over land as a whole is small (less than 10 % of it according to AR6). Third, the Arctic warms fastest, mainly in winter, yet its summers can also be extreme: Verkhoyansk in Siberia recorded 38 °C on 20 June 2020, the highest temperature north of the Arctic Circle recognised by the WMO.

:::

::: definition Heatwave physics: blocking, soil moisture and the wet-bulb limit {#def-heat-physics}
Several mechanisms act together, and their interaction explains why extremes can outpace the mean.

**Circulation.** Persistent high-pressure systems ("blocking") bring subsiding air, which warms by compression, and cloudless skies. A large part of the hot extremes of the middle and high latitudes occurs under such patterns (Pfahl and Wernli, 2012). Whether warming makes blocking more frequent is unresolved: confidence in any trend is low.

**Land feedback.** As long as the soil is moist, much of the incoming energy evaporates water. When the soil dries out, the same energy heats the air, and the heatwave strengthens itself. Dry soil in spring therefore raises the risk of a hot summer, which is used in seasonal forecasts (Seneviratne and colleagues, 2010; Hirschi and colleagues, 2011).

**Advection.** Winds from hot source regions (Saharan air into Europe, desert air into the Great Plains) can add several degrees within a day.

**The city at night.** The urban heat island keeps the nights warm, which matters because the body needs the night to recover. In British Columbia in 2021, 98 % of those who died were found indoors, mostly in homes without cooling.

**The limit of the body.** People cool themselves by evaporating sweat, so the relevant quantity is the **wet-bulb temperature**, the temperature of a ventilated wet surface. Sherwood and Huber (2010) argued that a sustained value above 35 °C cannot be survived even by healthy people at rest in the shade, because heat can no longer leave the skin. Laboratory tests with young adults later found that the body begins to fail to regulate its temperature already at about 31 °C in humid conditions (Vecellio and colleagues, 2022). Raymond and colleagues (2020) found that extreme humid heat has more than doubled in frequency since 1979 and that a few stations on the Persian Gulf and in the Indus valley have reached 35 °C for an hour or two. The limit has thus been touched, but not exceeded for long. Well below it, heat reduces the hours in which outdoor work is possible, which affects the tropics most.

:::

::: example The 2003 European heatwave: the birth of extreme-event attribution {#example-2003}
The summer of 2003 was probably the hottest in Europe for at least 500 years. France recorded 44.1 °C, a national record at the time, and the excess mortality in the affected countries reached about 70,000 (Robine and colleagues, 2008); in France it was about 15,000, most of them people over 75.

One year later Stott, Stone and Allen published the paper that founded the attribution of single events. They compared the probability of a summer above a chosen threshold in simulations with and without human influence and found that human influence had *very likely* at least doubled it. The statement was deliberately cautious. Ten years of further warming later the same method gave a stronger result: summers as hot as the threshold, expected twice a century in the early 2000s, were now expected twice a decade (Christidis, Jones and Stott, 2015).

The result depends on the definition of the event. The seasonal mean over a large region has small variability, so the signal stands out clearly; the hottest three days at a single place vary much more, and the risk ratio is smaller although the same warming acts on both. What can be learned from 2003 about method, and what about vulnerability?
::: solution
*Method*: compare the probability in a factual and a counterfactual climate; choose wording that survives the uncertainty ("at least doubled"); and state the definition (region, duration, variable), since each definition has its own answer. *Vulnerability*: after 2003 many countries introduced heat–health warning systems. In 2019 France reached 46.0 °C, two degrees more than in 2003, and counted about 1,500 deaths in two shorter heatwaves, a tenth of the toll of 2003. But the danger has not gone: the summer of 2022 caused about 60,000 heat-related deaths in Europe. Vulnerability can be changed, and it has to be changed continuously.
:::
:::

::: example The 2021 Pacific Northwest heat dome: the "impossible" number {#example-heat-dome}
In late June 2021 a stationary high-pressure system, a "heat dome", lay over the Pacific Northwest. Portland reached 46.7 °C and the village of Lytton in the Fraser Canyon 49.6 °C, 4.6 °C above the Canadian record that had stood until that week. The coroner of British Columbia counted 619 heat-related deaths between 25 June and 1 July, mostly older people who died indoors. The day after the record a fire destroyed most of Lytton.

The rapid analysis of World Weather Attribution, later published by Philip and colleagues (2022), found the event "virtually impossible without human-caused climate change": in the climate of the late nineteenth century it would have been at least 150 times rarer. In the climate of 2021 its return period was estimated, with great uncertainty, at about 1,000 years. Tree rings indicate that the summer of 2021 was the warmest in the region for about a thousand years.

The event exposed a problem of method. It lay so far outside the earlier record that a distribution fitted to the data before 2021 would have given it a probability of zero. Either an extremely rare event had occurred, or the distribution was inadequate, for instance because dry soils add heat in a way that does not occur in ordinary years. What does "virtually impossible" mean in such a case?
::: solution
It means "far outside the distribution that the data and models support for the earlier climate". This is a statement about a fitted distribution, not proof that the atmosphere could not have done it. Firmer support comes from (i) the physics, since a warmer background and drier soils act in the observed direction; (ii) reconstructions of past climate, which show how unusual the summer was; and (iii) the statement on *intensity*: an event of the same rarity is now about 2 °C hotter than in the nineteenth century, a result that depends less on the far tail. In November of the same year an atmospheric river flooded the south of the province, partly in burned catchments. Such **sequences** cause more damage than the sum of their parts, which is why compound events have become a field of their own (Zscheischler and colleagues, 2018, 2020).
:::
:::

## Water at the edges: rain, drought and cyclones

Heat extremes follow the logic of the shifted distribution. For water extremes physics adds further conditions, each with its own level of confidence: the moisture content of the air limits rainfall, the soil's memory sustains drought, and tropical cyclones draw their energy from the warm ocean.

::: definition Heavy precipitation: the Clausius–Clapeyron rate and the observed record {#def-heavy-rain}
Saturation vapour pressure rises by about 6.5–7 % per degree near the surface (the Clausius–Clapeyron relation, [[meteorology/moisture]]), and the measured water vapour of the atmosphere rises at nearly this rate.

**Observations.** Annual maxima of daily precipitation have increased at about two thirds of the long stations of the world, in the median by 6–8 % per °C of global warming (Westra and colleagues, 2013). Short convective downpours can increase faster in some regions, and totals over months much more slowly: global mean precipitation grows by only 1–3 % per °C. In the United States the amount falling in the heaviest 1 % of days has increased by about 60 % in the Northeast and 45 % in the Midwest since 1958. AR6 finds that heavy precipitation has become more frequent and intense since the 1950s over most land with sufficient data (*high confidence*) and that human influence is *likely* the main cause.

**Attribution of single events.** The rain that caused the flood in the Ahr valley in July 2021 was made 3–19 % more intense by climate change. For the 2022 floods in Pakistan the observations show a strong increase in intensity, while the models disagree (see [[climate-change/attribution]]).

**Three cautions.** The *thermodynamic* part (more vapour) is robust, the *dynamic* part (tracks, frequency and organisation of storms) is not, so regional confidence varies. The very largest totals, such as Zhengzhou in 2021 (201.9 mm in one hour), also need a rare combination of circulation and topography. And more heavy rain does not mean larger floods everywhere: river floods have increased in some regions and decreased in others, because soil moisture, snow, reservoirs and catchment size intervene ([[hydrology/floods-droughts]]). The global increase of flood damage is due mainly to the growth of population and property in exposed places.
:::

::: definition Drought: four definitions, one contested trend {#def-drought}
Drought has no single definition. **Meteorological** drought is a deficit of precipitation, **agricultural** (and ecological) drought a deficit of soil moisture, **hydrological** drought a deficit in rivers, lakes and groundwater, and **socioeconomic** drought a supply below demand. They can occur separately; after a long drought, aquifers may need years of good rain to recover ([[hydrology/groundwater-flow]]). The index chosen (SPI uses precipitation only, SPEI also evaporative demand) affects the answer to "is drought increasing?".

**AR6's position.** Droughts defined by precipitation alone show no uniform global trend; natural variability such as ENSO is large ([[climate-system/variability]]). Agricultural and ecological droughts have increased in some regions, because a warmer atmosphere draws more water from the soil; human influence has contributed to this (*medium confidence*). The regions include the Mediterranean, western North America and parts of Africa.

**Cases.** In south-western North America the years 2000–2021 were the driest 22-year period since at least the year 800, and human-caused climate change accounts for about 42 % of the soil-moisture deficit (Williams, Cook and Smerdon, 2022). In the California drought of 2012–2014 the lack of rain was within the natural range, but the high temperatures made it worse: a "hot drought". The three dry winters of 2015–2017 behind Cape Town's "Day Zero" were made about three times more likely (Otto and colleagues, 2018). The drought in the Horn of Africa in 2020–23, with five failed rainy seasons in a row, became so severe only through the increased evaporation.

**The other side.** The great Sahel drought of the 1970s and 1980s, in which about 100,000 people died, was followed by a partial recovery of the rains; variations of ocean temperature, driven in part by aerosols, were the main cause. In Australia the decline of winter rain in the south-west is clearly linked to human influence, while in the south-east natural variability plays a larger part.

**Projections.** Soil-moisture droughts become more frequent and severe in many regions with each increment of warming, also in some where rainfall does not decrease. Rainfall itself declines in the Mediterranean, southern Africa, south-western Australia and south-western South America, and increases in the high latitudes.
:::

::: example Hurricane Harvey: attributing a rainfall record {#example-harvey}
Harvey made landfall on the coast of Texas on 25 August 2017 as a category 4 hurricane and then almost stood still. For four days its rain bands crossed the same coastal plain. A gauge at Nederland recorded 1,539 mm, the largest total ever measured for a single tropical cyclone in the United States.

Several groups studied the rain independently. Van Oldenborgh and colleagues (2017) found that climate change had made it about 15 % more intense (8–19 %) and about three times more likely; Risser and Wehner (2017) found an increase of at least 19 %, with a best estimate of 38 %. Both are more than the ~7 % expected for the ~1 °C of warming at that time from water vapour alone, which suggests that the additional heat of condensation strengthens the inflow of the storm. Whether stalling has become more frequent through warming is uncertain.

Two complications belong to the example. *The city itself*: Zhang and colleagues (2018) found that the urban area of Houston increased both the rainfall and, through sealed ground, the flood. *The return period*: estimates for the same storm ranged from several hundred to many thousands of years, depending on the area, the duration and the data, and after Harvey the official rainfall statistics for Texas (NOAA Atlas 14) had to be raised. A return period belongs to a data set and a definition ([[natural-hazards/floods]]). Which part of the statement about Harvey is firm, and which is not?
::: solution
The thermodynamic part is firm: a storm of this kind brings more rain in a warmer climate. Less certain is the dynamic part: why the storm stalled there, and whether such behaviour is becoming more common. For tropical cyclones in general AR6 states that the proportion of intense storms (categories 3–5) has *likely* increased over the last four decades and that their rainfall increases with warming (*high confidence*); it has low confidence in longer trends, because the data before the satellite era are incomplete. The damage of the season of 2017 (Harvey, Irma and Maria: about 300 billion dollars) reflects above all the value of what stands on the coast.
:::
:::

::: example The 2010 Russian heatwave: the "rareness" fight {#example-russia-2010}
In July 2010 Moscow was about 7–8 °C warmer than normal. The grain harvest fell by about a third, peat fires covered the capital in smoke, and Russia counted about 55,000 excess deaths. A blocking high persisted for weeks, and dry soils added to the heat.

Two studies then seemed to contradict each other. Dole and colleagues (2011) examined the *intensity* and concluded that the heatwave was mainly due to natural internal variability, above all the blocking; the region had shown no clear warming trend in July. Rahmstorf and Coumou (2011) examined the *probability* of a new July record in Moscow and found that, with a probability of about 80 %, it would not have occurred without the warming of the climate. The press reported "natural" in one case and "caused by climate change" in the other.

Otto and colleagues (2012) showed with one set of simulations that both statements can be true at the same time: most of the *size* of the anomaly was natural, while the *frequency* of events of that size had about tripled since the 1960s. How can a small contribution to the intensity mean a large change in the probability?
::: solution
Because of the steepness of the tail. If warming adds 1 °C to an anomaly of 7–8 °C, it explains only about an eighth of the intensity. But a shift of 1 °C moves the whole distribution, and the probability of passing a fixed, far threshold can double or triple. "Was it natural or human-caused?" is therefore the wrong question. The answerable questions are: how much more *likely*, and how much more *intense*, than in a world without human influence? A claim must also name its measure (daily maximum, monthly mean, area), because one event can be extreme in one and ordinary in another. A further consequence: if the distribution moves, every "100-year" value describes a climate that no longer exists, and design standards must take the change into account ([[climate-system/climate-statistics]]).
:::
:::

::: widget plot
f: 1+0.417*x+3.75*x^2-0.367*x^3
x: 0, 4
y: 0, 42
labels: \text{frequency relative to 1850–1900}
caption: How many times as often a hot extreme that occurred once in 50 years in 1850–1900 occurs at a given global warming (°C, horizontal axis): curve through the best estimates of AR6 (4.8 times at 1 °C, 13.9 at 2 °C, 39 at 4 °C)
:::

::: warning Five ways extreme-event claims get distorted: by sceptics, by headlines, and by the science's own success
1. **The records fallacy.** A raw count of records proves little, since it depends on the number of stations and the length of their series. In a stable climate new records become rarer with time and high and low records are equally frequent. The sound signals are the *ratio* of high to low records (about 2:1 in the United States since the 2000s) and the percentile indices.
2. **The "impossible" overclaim.** "Virtually impossible without climate change" means that the event lies outside what the data and models support for the earlier climate. The better form is a risk ratio with its uncertainty and a change in intensity.
3. **The drought conflation.** Confidence in heat attribution is high; for drought it depends on the index and the region. Carrying the confidence from one to the other, in either direction, misreads the levels of this lesson.
4. **The swap of event and climate.** A single heatwave does not prove climate change, and a cool summer or a quiet hurricane season does not refute it. The evidence is the shift of the distribution, its agreement with physics and the results accumulated over many events.
5. **Hazard confused with harm.** "70,000 deaths in 2003" and "619 deaths in British Columbia in 2021" cannot be compared directly: the populations, age structures, housing and warning systems differ. Attribution describes the change of the hazard; deaths are the product of hazard, exposure and vulnerability. Who mixes them overlooks what adaptation can achieve.
:::

::: history From the Dust Bowl files to the courtroom: extreme-event science's long century {#history-extremes}
**Observation and statistics.** The station networks of the late nineteenth century made the first long series of extremes possible. The heat and drought of the 1930s in the American Great Plains, the Dust Bowl, raised early the question of the human share: bad farming had worsened it. Fisher and Tippett derived the limiting distributions of maxima in 1928, and Gumbel's *Statistics of Extremes* (1958) brought them into engineering, with the assumption of an unchanging climate that many design rules still contain. In the 1990s Karl and colleagues showed that minimum temperatures over land were rising faster than maxima and that heavy precipitation in the United States was increasing.

**Attribution.** Allen asked in 2003 whether one could be held liable for climate change, and Stott, Stone and Allen answered a first case in 2004, the European heatwave. From 2012 the *Bulletin of the American Meteorological Society* published an annual issue that explained the extreme events of the previous year. World Weather Attribution, founded in 2014 by Friederike Otto, Geert Jan van Oldenborgh and others, made results available within days or weeks, and the US National Academies confirmed the soundness of the method in 2016. Since 2018 compound events have become a subject of their own.

**In court.** Evidence of this kind is now heard in court. In *Lliuya v. RWE* it concerned a glacial lake in Peru (dismissed in 2025, but with the liability of large emitters recognised in principle). In April 2024 the European Court of Human Rights decided in favour of an association of older Swiss women (*KlimaSeniorinnen*) that a state must protect its people from serious effects of climate change; the higher mortality of older women in heatwaves was part of the evidence. This is one reason why lawyers now read the definitions of this lesson.
:::

::: quiz
A region's summer temperature distribution shifts by +1.5 °C with an unchanged spread of 3 °C. The probability of its former 1-in-50 warm week:
- [ ] Increases by half, in proportion to the shift
- [x] Increases about threefold, because tail probabilities respond much more than proportionally to a shift of the mean
- [ ] Stays the same, since only the mean changed
- [ ] Cannot change, because the 1-in-50 threshold is by definition the 50-year value
::: solution
**About threefold.** The threshold lay 2.05 standard deviations above the old mean and lies only 1.55 above the new one; the probability rises from 2 % to 6 %. The last answer confuses a fixed *temperature* with a fixed *probability*: under warming the old 50-year temperature returns about every 17 years, and the new 50-year temperature is 1.5 °C higher.
:::
:::

## Exercises

::: exercise {level=1 check="14"}
By what percentage does the atmosphere's moisture-holding capacity increase for a 2 °C warming, using the Clausius–Clapeyron rate of 7 % per °C in simple proportion?
::: solution
2 × 7 % = 14 %. This is the thermodynamic basis for heavier rain: a storm with the same winds carries and releases about 7 % more water per degree.
:::
:::

::: exercise {level=1 check="200"}
A heat threshold is exceeded with an annual probability of 1/200. What is its return period, in years?
::: solution
The return period is the reciprocal of the annual probability: 1/(1/200) = 200 years. A 200-year event still has a chance of about 22 % of occurring at least once during a design life of 50 years (1 − (199/200)⁵⁰ ≈ 0.22). Confusing the design life with the return period leads to structures that are too weak.
:::
:::

::: exercise {level=1 check="8"}
If the risk of a certain heatwave doubles with every 1 °C of global warming, by what factor is it more likely in a world 3 °C warmer?
::: solution
The doublings multiply: 2³ = 8. Between 1.5 and 2 °C the factor is 2^0.5 ≈ 1.4, that is, 40 % more heatwaves for half a degree. This is the arithmetic behind "every tenth of a degree matters".
:::
:::

::: exercise {level=2 check="0.9"}
The pre-industrial probability of a heatwave was p₀ = 1/1000 per year; the current probability is p₁ = 1/100 per year. Compute the fraction of attributable risk, FAR = (p₁ − p₀)/p₁.
::: solution
FAR = (0.01 − 0.001)/0.01 = 0.9. Of today's risk of such a heatwave, 90 % is due to the change of climate; without it the event would be ten times less likely. This is a statement about risk, not about the existence of one event.
:::
:::

::: exercise {level=2 check="3.3"}
A study finds that a former 100-year heat event now recurs on average every 30 years. By what factor has its frequency increased? Round to one decimal.
::: solution
100/30 = 3.3. The annual probability rose from 1 % to 3.3 %, and the FAR is 1 − 30/100 = 0.70. "3.3 times as frequent" and "70 % of the present risk is attributable" express the same result, so a report must say which measure it uses.
:::
:::

::: exercise {level=2 check="132.6"}
A station's R95p (annual precipitation from the very wet days) is 120 mm in the baseline period. If it increased at the Clausius–Clapeyron rate of 7 % per °C, what would its value be after 1.5 °C of warming, in mm?
::: solution
120 × (1 + 0.07 × 1.5) = 120 × 1.105 = 132.6 mm. The scaling is an assumption. Totals of this kind mix the intensity of rain days, which follows roughly this rate, with their number, which depends on the circulation; observed trends at single stations therefore scatter widely.
:::
:::

::: exercise {level=3 check="0.9"}
Pearl's probability of necessity asks: given that the event happened, how probable is it that it would not have happened without the cause? If the cause can only raise the probability, PN = (p₁ − p₀)/p₁. Compute PN for p₀ = 1/1000 and p₁ = 1/100 and interpret it.
::: solution
PN = (0.01 − 0.001)/0.01 = 0.9. The formula is the same as for the FAR, but the condition (the cause never prevents the event, and other influences are equal) must be justified before the number can be read as "with a probability of 90 % this event would not have happened". Without it, the number holds for the whole *class* of events and not for one of them. Courts are interested in exactly this difference.
:::
:::

::: exercise {level=3 check="0.05"}
A compound event: the annual probability of a heatwave season is 0.10, and given such a season the probability of a concurrent flash drought is 0.50. What is the joint probability of the compound event in a year?
::: solution
0.10 × 0.50 = 0.05, a 1-in-20-year compound event. If one took the two as independent, with a flash-drought probability of, say, 0.10 in any year, the result would be 0.01, five times too small. Warming changes both probabilities and the dependence between them, so projections of compound events are less certain than those of each hazard alone.
:::
:::

::: exercise {level=3 check="800"}
A city of 4 million has an excess heat mortality of 2 deaths per 100,000 people per day during heatwave days. How many excess deaths does a 10-day heatwave produce?
::: solution
4,000,000/100,000 = 40; 40 × 2 × 10 = 800 excess deaths. Warnings, cool rooms and care for people living alone reduce the rate, and the same multiplication then shows the gain: halving it saves 400 lives in one heatwave.
:::
:::

::: quiz
Which extreme-event trend has the *weakest* observational evidence base?
- [ ] Hot temperature extremes over land
- [ ] Heavy daily precipitation over land
- [x] Long-term trends in tropical cyclone intensity
- [ ] Decline of cold extremes over land
::: solution
**Tropical cyclone intensity.** Uniform satellite data exist for only about four decades; before that storms over the open ocean were often missed or their intensity was estimated with changing methods. AR6 finds an increase in the proportion of intense storms over the last four decades *likely*, but has low confidence in trends over longer periods. Temperature extremes have more than a century of data from thousands of stations, and heavy precipitation lies in between.
:::
:::

::: summary
- Extremes are a matter of the tail: a small shift of the mean multiplies the probability of rare events, and the more so the rarer they are. A hot extreme that occurred once in 50 years now occurs about five times as often. Return periods belong to thresholds, definitions and data sets.
- The levels of confidence are the core of the lesson: hot extremes (strong increase, human cause, high confidence); heavy precipitation (increase at about 7 % per °C, human influence *likely* the main cause); drought (depends on the index; no uniform trend in precipitation, but drier soils in several regions); tropical cyclones (short data series; more intense storms and more rain).
- Physics explains the statistics: blocking sets up heatwaves and dry soil amplifies them; water vapour sets the pace of heavy rain; warm oceans supply cyclones, and a higher sea level raises every storm surge.
- Attribution statements are conditional. They depend on the definition of the event (as in 2003), on the measure, intensity or probability (2010), and on the range of the data and models (2021).
- Extremes are not losses. Damage follows exposure and vulnerability as well as hazard, and the fall of heat mortality in France after 2003 shows that vulnerability can be reduced ([[natural-hazards/risk-reduction]]).
:::
