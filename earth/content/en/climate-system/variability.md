In the middle of 1982 the surface of the central Pacific began to warm, unnoticed at first, and by December it was $3\ ^\circ\mathrm{C}$ above normal along thousands of kilometres of the equator. The catches of anchoveta off Peru, which had not recovered since the collapse of 1972–73, fell to almost nothing; eastern Australia suffered one of its worst droughts, which ended in the disastrous bushfires of February 1983; the Atlantic hurricane season was unusually quiet while the eastern Pacific had an unusually large number of storms; and torrential rain flooded the deserts of northern Peru and southern Ecuador. The global mean temperature rose as well, although the eruption of El Chichón worked against it. This event and its counterpart of 1997–98 taught climate science something the fishermen of Peru had long known and had given a name — *El Niño*, the Christ child, because the warm current appears around Christmas. The fluctuation of the climate from year to year is not mere noise: much of it comes from an **oscillator**, a coupled ocean–atmosphere system with a memory and a feedback, which returns irregularly every two to seven years. This is the El Niño–Southern Oscillation, ENSO for short.

## The ENSO engine

::: definition The coupled base state {#def-walker}
The trade winds pile up warm water in the west of the tropical Pacific. The thermocline, the boundary between the warm surface water and the cold water below, lies $150$–$200\ \mathrm{m}$ deep off New Guinea and only about $40\ \mathrm{m}$ deep off Ecuador and Peru; the sea surface is half a metre higher in the west; and the sea-surface temperature falls by $5$–$6\ ^\circ\mathrm{C}$ from the western warm pool to the eastern cold tongue, where the winds draw cold water to the surface. Above the ocean lies the **Walker circulation**: air rises over the warm pool, flows east aloft, sinks over the cold tongue, and returns along the surface with the easterly trades. Ocean and atmosphere maintain each other: the contrast in temperature drives the trades, and the trades maintain the contrast. That is why a disturbance reinforces itself. If the trades weaken, warm water flows back eastward, the thermocline in the east sinks, the upwelling water becomes warmer, the surface of the east warms, and the trades weaken further. This chain is the **Bjerknes feedback**; it is positive and fast, and it works in the other direction just as well. Evaporation and the loss of heat to the air oppose it. Which of the two prevails depends on the season and on the state of the ocean. In reality the system lies close to the boundary between stable and unstable, so that disturbances by the wind can grow into an El Niño.
:::

::: proposition The recharge oscillator and the clock {#prop-recharge}
The memory that turns the feedback into an oscillator is the **equatorial heat content** — the warm-water volume of the upper ocean, measured by the thermocline depth $h$. Jin's recharge oscillator reduces the coupled system to two equations,
$$
\frac{\mathrm{d}T}{\mathrm{d}t} = a\,T + b\,h, \qquad \frac{\mathrm{d}h}{\mathrm{d}t} = -c\,T - d\,h ,
$$
with the sea-surface temperature anomaly $T$ in the east, which grows by the Bjerknes feedback ($a > 0$) and is raised by a deep thermocline, and the anomaly $h$ of the thermocline depth, which falls while the east is warm. The reason lies in the waves and currents of the equatorial ocean. The westerly wind anomalies of an El Niño send **downwelling Kelvin waves** to the east, which deepen the thermocline there, and **upwelling Rossby waves** to the west. The latter are reflected at the western boundary and return as upwelling Kelvin waves, which lift the thermocline in the east several months later and end the event. At the same time warm water flows away from the equator towards higher latitudes: the equatorial ocean "discharges". During La Niña the stronger trades recharge it. $T$ and $h$ therefore oscillate a quarter of a cycle apart, with $h$ **leading**: a large store of warm water comes before El Niño, and when the east is warmest, the store is falling through its normal value. The period follows from the time that discharge and recharge take and from the strength of the feedback, and not from the travel time of a single wave. It comes out at several years; observed intervals lie between **two and seven years**, irregular because random bursts of wind start, strengthen or cut short the events. The delayed negative feedback is why every El Niño ends: the event itself uses up the warm water that made it possible.
:::

::: example The clock's gears {#ex-kelvin}
An El Niño begins in April with westerly wind anomalies over the western Pacific. How long until the warming signal reaches the South American coast, and why does this time, together with the cycle of the seasons, determine both the peak of the event around the end of the year and the spring predictability barrier?
::: solution
A downwelling Kelvin wave forced in the west crosses the basin at $c \approx 2.5\ \mathrm{m\,s^{-1}}$:
$$
t = \frac{1.5\times10^{7}}{2.5} = 6\times10^{6}\ \mathrm{s} \approx 70\ \mathrm{days} \approx 2\ \mathrm{months}.
$$
The warming therefore reaches the coast in June. It grows through the boreal summer and autumn, because in that season the cold tongue and the upwelling are strongest and the Bjerknes feedback works best, and it peaks between November and January. In the first months of the year the feedback weakens again. The same seasonal rhythm creates the **spring predictability barrier**: in March–May the east of the Pacific is warm anyway, the trades and the contrast between west and east are weak, and ocean and atmosphere are only loosely coupled. Small random disturbances then decide how the next event begins. A forecast of the next winter must cross this season if it is issued in February, and it is therefore much less reliable than one issued in July.
:::
:::

::: widget parametric
fx: exp(-0.08*t)*cos(t)
fy: -exp(-0.08*t)*sin(t)
t: 0, 12.566
caption: The phase portrait of the damped recharge oscillator over two cycles: sea-surface temperature anomaly in the east (horizontal) against equatorial heat content (vertical). The trajectory starts at the peak of an El Niño on the right and spirals inwards clockwise: the heat content falls below normal, the east becomes cold (La Niña, left), the heat content recovers, and the east becomes warm again. Without new impulses from the wind the oscillation would die out. Observed values of the Niño-3.4 temperature and the warm-water volume follow such loops, though irregularly. Because the heat content leads by a quarter of a cycle, it is one of the best predictors of the state of ENSO two to three seasons later.
:::

## The global footprint

::: definition Teleconnections {#def-teleconnections}
ENSO reaches the whole globe through its **atmospheric response**. The warm anomaly shifts deep convection eastward by thousands of kilometres. The latent heat released there creates a pair of anticyclones in the upper troposphere, one on each side of the equator, and from them **Rossby wave trains** run into the middle latitudes — the Pacific–North America pattern and its southern counterpart. In this way a patch of sea surface that is $2\ ^\circ\mathrm{C}$ too warm influences the rainfall from California to southern Africa, the tracks of winter storms across North America, the monsoon of India, the number of Atlantic hurricanes (during El Niño stronger westerlies aloft increase the wind shear, which hinders them) and the harvests of many countries. The economic damage is large but hard to measure. A study that counts the slower growth of the following five years arrives at $4.1$ trillion dollars for 1982–83 and $5.7$ trillion for 1997–98, most of it in poor tropical countries (Callahan and Mankin, 2023); older estimates that count only direct damage lie at some tens of billions. Forecasts several months ahead are correspondingly valuable. The teleconnections are **asymmetric**: La Niña is not simply El Niño with the opposite sign. The strongest El Niño events are stronger than the strongest La Niña events, whereas La Niña often lasts two or even three years; and because convection sets in only above a certain sea-surface temperature, rainfall does not respond linearly.
:::

::: example Reading a year from the ocean {#ex-teleconnect}
In October of some year the Niño-3.4 index is $+2.1\ ^\circ\mathrm{C}$, the mean depth of the equatorial thermocline has already fallen $5\ \mathrm{m}$ below normal, and the centre of convection lies at $170\ \mathrm{W}$. State, with mechanisms, what is to be expected for: (a) Niño-3.4 in the boreal summer of the next year, (b) rainfall in eastern Australia during the current El Niño, (c) the Atlantic hurricane season now ending and the one of the next year.
::: solution
(a) **Neutral or negative**: the event will peak within the next two months, but its supply of warm water is already being used up, and the upwelling Kelvin waves are on their way to the east. Strong El Niño events with a discharged ocean have usually been followed by La Niña, as in 1998, though not in every case. (b) **Probably dry**: with the convection shifted to the central Pacific, air sinks over Indonesia and Australia. The effect is strongest in the southern winter and spring; it is a shift of the odds and not a certainty, since the Indian Ocean has a say as well. (The extreme Australian drought and fires of 2019 occurred without an El Niño, during a strong positive phase of the Indian Ocean Dipole.) (c) The season now ending was probably **hampered by strong wind shear**, since El Niño strengthens the westerlies aloft over the tropical Atlantic, as in 1982, 1997 and 2015. In the next season, if La Niña has set in, the shear will be weak and the activity rather above normal. Here too there are exceptions: in 2023 a record-warm Atlantic outweighed the effect of El Niño, and the season was active. The example shows in miniature how seasonal forecasting works: it uses the state of the ocean and the phase of the oscillation and not only the present surface temperature.
:::
:::

::: example How much heat an El Niño moves {#ex-wwv}
In the course of the very strong El Niño of 1997–98 the thermocline in the band $5\ \mathrm{^\circ S}$–$5\ \mathrm{^\circ N}$, $150\ \mathrm{E}$–$80\ \mathrm{W}$ (area $1.6\times10^{7}\ \mathrm{km^{2}}$) rose by about $20\ \mathrm{m}$ on average: so much warm water left the equator. Taking the moved water as $4\ ^\circ\mathrm{C}$ warmer than its surroundings at depth, find the heat content redistributed and compare it with annual human energy use ($6\times10^{20}\ \mathrm{J}$).
::: solution
The volume displaced is $V = 20\times1.6\times10^{13} = 3.2\times10^{14}\ \mathrm{m^{3}}$, and the heat
$$
Q = \rho c_p\,\Delta T\,V = 1025\times4000\times4\times3.2\times10^{14} = 5.2\times10^{21}\ \mathrm{J},
$$
nearly **nine times humanity's annual energy consumption**, moved within about a year by a change in the winds. Most of it flows to higher latitudes; part of it passes into the air over the warm eastern Pacific, which is why the global mean temperature rises by one or two tenths of a degree some months after an El Niño. The comparison shows the scale of natural variability. Nobody can control such amounts of energy, but one can observe them, and that is what makes forecasts possible.
:::
:::

## Other clocks: the MJO, the decadal modes, the QBO

::: definition The family of natural variability {#def-other-modes}
ENSO is the largest interannual mode but not the only oscillator. The **Madden–Julian oscillation** (MJO) is an oscillation of the tropical troposphere with a period of 30–60 days: a region of strong convection and a region of suppressed convection, together more than $10{,}000\ \mathrm{km}$ wide, move eastward at about $5\ \mathrm{m\,s^{-1}}$ over the Indian Ocean and the western Pacific. The MJO influences the active phases and breaks of the monsoons, the clustering of tropical cyclones, and whether the next two weeks will be wet or dry in large parts of the tropics; climate models still have difficulty in reproducing it. The **Indian Ocean Dipole** is a swing of the sea-surface temperature between the west and the east of the Indian Ocean, by about $\pm1\ ^\circ\mathrm{C}$, which peaks from September to November. Its positive phase (cool off Java and Sumatra, warm off Africa) raises the risk of floods in East Africa and brings drought to Indonesia and Australia, with a higher risk of fires. The **Pacific Decadal Oscillation** and the **Atlantic Multidecadal Variability** are slower patterns that stay in one phase for a decade or several. The first reflects largely the response of the North Pacific to ENSO and to the weather, the second probably both changes in the overturning circulation and the influence of aerosols and volcanoes; whether they have a period of their own is disputed. In the negative phase of the Pacific pattern, strong trade winds store more heat below the surface. That contributed to the slower warming of the surface in 1998–2012, the "hiatus", while the ocean as a whole went on gaining heat; part of it came to the surface in the El Niño of 2015–16 ([[climate-change/observed-change]]). The **quasi-biennial oscillation** (QBO) is a change of the stratospheric winds above the equator between easterly and westerly with a period of about 28 months. The wind regimes descend from above, driven by waves rising from the troposphere. It is the most regular of all these oscillations, although its course was disturbed in 2016 and again in 2020, and it influences the strength of the polar vortex and the transport of trace gases.
:::

::: example The MJO's arithmetic {#ex-mjo}
An MJO convective envelope sits over the Maritime Continent on 1 March. Estimate when it reaches the central Pacific, $6000\ \mathrm{km}$ further east, and what this means for the rain in northern Australia.
::: solution
At $5\ \mathrm{m\,s^{-1}}$ the envelope needs
$$
t = \frac{6\times10^{6}}{5} = 1.2\times10^{6}\ \mathrm{s} \approx 14\ \mathrm{days},
$$
and arrives around 15 March. While it passes north of Australia, it strengthens the monsoon there; afterwards the region with suppressed convection follows, and the second half of March is likely to be drier. The next active phase can be expected a full cycle later, in the course of April. This is the practical importance of the MJO: it is the most important source of predictability on the **sub-seasonal** time scale of two to four weeks, and whoever knows its phase can say something about rain in the tropics, about cyclones and even about the weather of the middle latitudes beyond the limit of ordinary weather forecasts. Not every event gets this far, however: many fade over the islands of the Maritime Continent, and models find it hard to predict which.
:::
:::

## What can be predicted, and what cannot

::: definition Why ENSO can be forecast and weather cannot {#def-predictability}
ENSO is predictable months ahead because its slow variable, the heat content of the equatorial ocean, has a memory of about a year and is **observed**: moored buoys, floats and satellites measure the depth of the thermocline and the warm-water volume and thus give the phase of the oscillation directly. Weather is unpredictable beyond about two weeks because small errors in the atmosphere double within days and no such slow reservoir holds it on course. Three practical consequences follow. The **spring barrier** degrades forecasts that must cross the season of weak coupling. **Events differ**: with El Niño events in the eastern Pacific and in the central Pacific (called Modoki) the teleconnections differ, and a forecast with the right strength but the wrong place can be wrong where it counts. And **noise sets the limit**: the bursts of westerly wind that start or strengthen an event can themselves be predicted only a week or two ahead, so that even a perfect model could hardly look further than about a year, and somewhat further only for long La Niña events after a strong El Niño. For the decadal patterns the predictability is smaller still. Natural variability is thus neither regular like a clock nor without rule: much of it arises from a small number of damped modes which random disturbances excite again and again. To separate them from the trend caused by greenhouse gases is the task of attribution ([[climate-change/attribution]]).
:::

::: warning El Niño is not global warming, La Niña years are not cooling, and the hiatus was not a pause
Five errors. **ENSO is a natural oscillation**; corals and lake sediments record it for thousands of years before industrialisation. Since 1950 its amplitude has been larger than in the centuries before, but whether this has to do with the warming is still uncertain. Models do agree that the *rainfall* changes caused by ENSO become stronger in a warmer world. **A La Niña year is no sign of cooling**: in the global mean ENSO moves the temperature by only one or two tenths of a degree up or down, on top of a warming of more than one degree. The La Niña years 2021 and 2022 were warmer than the very strong El Niño year 1998. Anyone who begins a trend in 1998 and ends it a decade later measures ENSO and not the warming. **The "hiatus" was a matter of where the heat went**: from 1998 to 2012 the Pacific stored more heat below the surface, and the heat content of the ocean rose without interruption. **ENSO forecasts are statements of probability**: "70 per cent chance of El Niño" is not an evasion but the honest result of many model runs that diverge because of the random winds; it would be equally wrong to take it as a certainty or to dismiss it as a coin toss. **And teleconnection maps show averages over many events**: a single event can deviate from them, because other modes, the state of the other oceans and chance also have an influence.
:::

::: history
The atmospheric half of the oscillation was discovered by **Sir Gilbert Walker**, who was looking for a way to predict the Indian monsoon. From 1923 on he described a see-saw of air pressure between the Pacific and the Indian Ocean and named it the Southern Oscillation, though he could not explain it. **Jacob Bjerknes** recognised in papers of 1966 and 1969 that El Niño and the Southern Oscillation are two sides of one process; he described the feedback that bears his name and named the Walker circulation. **Klaus Wyrtki** showed in 1975 from sea-level records of Pacific islands that strong trades first pile up warm water in the west, which then flows back to the east as a wave. The event of 1982–83 was neither predicted nor recognised until it was almost at its peak. This gave the impulse for the international TOGA programme (1985–94) with its array of moored buoys along the equator. **Mark Cane**, **Stephen Zebiak** and **Sean Dolan** published the first successful forecast with a dynamical model in 1986. The theory of the delayed oscillator was worked out by **Max Suarez** and **Paul Schopf** in 1988 and by **David Battisti** and **Anthony Hirst** in 1989, and that of the recharge oscillator by **Fei-Fei Jin** in 1997. **Roland Madden** and **Paul Julian** found the oscillation named after them in 1971 in the wind records of a tropical island. Corals, studied by **Julia Cole** and others since the 1990s, extend the history of ENSO far beyond the period of measurements.
:::

The Walker circulation's basic thermodynamics is in [[atmospheric-dynamics/general-circulation]], the equatorial wave dynamics that set the clock in [[atmospheric-dynamics/vorticity]], the thermocline and upwelling in [[oceanography/wind-driven]] and [[oceanography/overturning]], the fisheries and coral impacts in [[oceanography/productivity]], the rain belts and the Hadley circulation in [[climate-system/heat-transport]], the extremes ENSO modulates in [[climate-change/extremes]], its decadal interactions with the forced trend in [[climate-change/observed-change]] and [[climate-change/attribution]], the palaeo-ENSO record in [[palaeoclimate/last-two-millennia]], and the MJO's convective organisation in [[atmospheric-dynamics/cloud-physics]].

::: quiz
The reason El Niño events peak in boreal winter is:
- [ ] the Sun is strongest then.
- [x] the Bjerknes feedback is strongest in boreal summer and autumn, so that events grow until the end of the year and then decay.
- [ ] La Niña absorbs the rest of the year.
- [ ] monsoon winds drive it.
::: solution
The growth of events is **locked to the annual cycle**. In boreal summer and autumn the cold tongue and the upwelling are strongest, the thermocline in the east lies close to the surface, and an anomaly of its depth has a strong effect on the surface temperature. Events therefore grow until November–January. Afterwards the feedback weakens, and the discharge of warm water brings them to an end. The same seasonal locking explains why ENSO's predictability barrier falls in boreal spring.
:::
:::

::: summary
- ENSO is a coupled ocean–atmosphere oscillator: the Bjerknes feedback (positive) and the thermocline recharge–discharge (delayed negative) produce an irregular oscillation of two to seven years, kept going by random bursts of wind.
- The heat content of the equatorial ocean leads the sea-surface temperature by a quarter of a cycle; this is why it helps to predict ENSO two to three seasons ahead, and why every El Niño uses up the warm water that made it possible.
- Kelvin waves cross the Pacific in about two months; the seasonal cycle of the feedback explains the peak at the end of the year and the spring barrier.
- Through Rossby wave trains ENSO influences rainfall, storms, fires and hurricanes on several continents; the effects of El Niño and La Niña are not mirror images.
- Other modes are the MJO (weeks), the Indian Ocean Dipole (months), the QBO (28 months) and the decadal patterns of the Pacific and Atlantic; they are predictable to very different degrees.
- ENSO moves the global mean by one or two tenths of a degree, for a year or so; over decades the forced warming dominates. Whoever wants to know whether the planet is gaining heat must look at the heat content of the ocean and not only at the surface.
:::

## Exercises

::: exercise Kelvin crossing {level=1 check="2.3"}
How many months does a downwelling Kelvin wave at $2.5\ \mathrm{m\,s^{-1}}$ take to cross $15{,}000\ \mathrm{km}$ of Pacific? (Enter to one decimal.)
::: solution
$t = 1.5\times10^{7}/2.5 = 6\times10^{6}\ \mathrm{s} = 69\ \mathrm{days} = 2.3\ \mathrm{months}$. Buoys and satellite altimeters can follow such a wave on its way, so that a warming off South America can be announced about two months in advance.
:::
:::

::: exercise Thermocline feedback {level=1 check="2"}
In the eastern Pacific the upwelled temperature anomaly scales as $\Delta T = \gamma\,\Delta h$ with $\gamma = 0.04\ ^\circ\mathrm{C\,m^{-1}}$. If the thermocline deepens by $50\ \mathrm{m}$ during an El Niño, find the temperature anomaly of the upwelling water in $^\circ\mathrm{C}$. (Enter to one decimal.)
::: solution
$\Delta T = 0.04\times50 = 2.0\ ^\circ\mathrm{C}$ — the same magnitude as the anomalies of the sea surface themselves. The thermocline feedback is thus not a small correction but a main part of ENSO. It works in the east, where the thermocline is shallow enough for its movements to reach the upwelling water; in the west, where it lies at $150\ \mathrm{m}$ and more, the surface hardly notices them.
:::
:::

::: exercise MJO speed {level=1 check="7.7"}
An MJO envelope circumnavigates the tropics ($40{,}000\ \mathrm{km}$) in 60 days. Find its phase speed in $\mathrm{m\,s^{-1}}$. (Enter to one decimal.)
::: solution
$v = 4\times10^{7}/(60\times86{,}400) = 7.7\ \mathrm{m\,s^{-1}}$. This is an average: over the warm water of the Indian Ocean and the western Pacific, where wind and convection are coupled, the MJO moves at about $5\ \mathrm{m\,s^{-1}}$; over the rest of the tropics only the disturbance of the winds travels on, at more than twice that speed. It is slow enough for its phase to be followed from day to day and used for forecasts two to four weeks ahead.
:::
:::

::: exercise ENSO growth {level=2 check="24"}
A coupled instability grows with an $e$-folding time of 8 months. How many months does an initial $0.1\ ^\circ\mathrm{C}$ noise need to grow to $2\ ^\circ\mathrm{C}$? (Enter the months.)
::: solution
$t = 8\ln(20) = 24\ \mathrm{months}$. Real events develop faster, within six to nine months. They do not start from such a small disturbance: a strong burst of westerly wind can warm the east by half a degree at once, the ocean is often already charged with warm water, and in boreal summer and autumn the growth rate is higher than in the annual mean. From $0.5\ ^\circ\mathrm{C}$ and with an $e$-folding time of 5 months the calculation gives $5\ln 4 = 7$ months.
:::
:::

::: exercise Delayed oscillator {level=2 check="4"}
In a delayed-negative-feedback oscillator the period is four times the delay ($T = 4\tau$). If the effective delay is 12 months, find the period in years. (Enter to the nearest integer.)
::: solution
$T = 4\times12 = 48$ months $= 4$ years, in the middle of the observed band of 2–7 years. The delay of the waves themselves is shorter, about half a year for the Rossby wave to the west and the Kelvin wave back. In the delayed-oscillator models of Suarez and Schopf (1988) and of Battisti and Hirst (1989) the period is nevertheless several years, because the delayed negative feedback first has to overcome the positive Bjerknes feedback. The rule $T = 4\tau$ holds only where the delayed feedback acts alone.
:::
:::

::: exercise QBO descent {level=2 check="1"}
The westerly winds of the QBO appear at a height of 30 km and reach 18 km about 12 months later. Find the rate of descent in $\mathrm{km\,month^{-1}}$. (Enter to the nearest integer.)
::: solution
$12/12 = 1\ \mathrm{km\,month^{-1}}$. The air itself does not sink at this speed; on the contrary, it rises slowly in the tropical stratosphere. What descends is the pattern of the winds: waves rising from the troposphere are absorbed just below the level where the wind has their own speed, and there they give up their momentum, westerly or easterly, so that the wind regime grows downwards. With a period of about 28 months the next westerly phase follows before long, and the phase of the QBO can be predicted a year or more ahead.
:::
:::

::: exercise The recharge oscillator {level=3 check="6.3"}
For the linear system $\dot T = aT + bh$, $\dot h = -cT$ (with $d = 0$), show the eigenvalues are $\lambda = (a \pm \sqrt{a^{2}-4bc})/2$ and find the oscillation period when $a = 0$ and $bc = 1\ \mathrm{yr^{-2}}$, in years. (Enter to one decimal.)
::: solution
The characteristic equation $\lambda^2 - a\lambda + bc = 0$ gives the eigenvalues stated. With $a = 0$ they are $\lambda = \pm i\sqrt{bc}$: a pure oscillation of angular frequency $\sqrt{bc} = 1\ \mathrm{yr^{-1}}$ and period $2\pi/\sqrt{bc} = 6.3$ years. With a stronger coupling, $bc = 2.5\ \mathrm{yr^{-2}}$, the period becomes $4$ years. If damping outweighs the feedback ($d > a$), the oscillation dies away unless it is excited again. According to a widespread view this is the case in reality: ENSO is a damped mode excited by random winds, and its "period" is a broad maximum in the spectrum and not the beat of a pendulum.
:::
:::

::: exercise Variability versus trend {level=3 check="0.03"}
The warming trend is $0.2\ ^\circ\mathrm{C\,decade^{-1}}$. ENSO changes the *global* mean temperature with a standard deviation of $0.1\ ^\circ\mathrm{C}$ and a decorrelation time of 6 months. Find the standard deviation of the ENSO contribution to a 15-year mean, in $^\circ\mathrm{C}$. (Enter to two decimals.)
::: solution
The 15 years contain $N_{\mathrm{eff}} \approx 15/(2\times0.5) = 15$ independent values, so the ENSO contribution to the mean has a standard deviation of $0.1/\sqrt{15} = 0.03\ ^\circ\mathrm{C}$. From one 15-year period to the next the trend raises the mean by $0.2\times1.5 = 0.3\ ^\circ\mathrm{C}$, about ten times as much. From one **year** to the next it is the other way round: the trend adds $0.02\ ^\circ\mathrm{C}$, while ENSO can change the global mean by $0.1$–$0.2\ ^\circ\mathrm{C}$. This is why averages over 15 or 20 years show the warming clearly, while a "pause" of a few years says nothing about it.
:::
:::
