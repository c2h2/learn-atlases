The water in this glass has been drunk before — by a Devonian fish, by a sauropod at the edge of a Cretaceous lake, and, in some proportion, by every person who has ever lived. The Earth's water is a closed bookkeeping system: about $1.386\times10^{9}\ \mathrm{km^3}$ of it, circulating between ocean, air, ice, soil, rock and living tissue, with almost nothing added from the interior and almost nothing lost to space. What is not closed is the *distribution*. Of that water, $97.5\%$ is saline, $1.74\%$ is locked in ice, $0.76\%$ is fresh groundwater, and the freshwater lakes, rivers, soil moisture and air on which our civilisation depends together amount to about $0.01\%$ — a film thinner, relative to the planet, than the varnish on an orange.

The engine of the distribution is sunlight: of the $160\ \mathrm{W\,m^{-2}}$ of sunlight the surface absorbs, about $80\ \mathrm{W\,m^{-2}}$ (half) goes not into warming the ground but into evaporating water, the largest single energy use on the planet's surface. This chapter is the bookkeeping of that engine — how much water is where, how fast it moves, where it goes when people intervene, and what happens to it as the world warms.

## The global water balance

::: definition Water balance {#def-water-balance}
The **water balance** of any defined region — the globe, a continent, a catchment, a field — is the budget
$$
P = E + T + Q + \Delta S,
$$
where $P$ is precipitation, $E$ evaporation from open water and soil, $T$ transpiration from plants (together $E + T$ being **evapotranspiration**), $Q$ the net surface or subsurface outflow (runoff, for a catchment), and $\Delta S$ the change in storage. Units are a depth over an area ($\mathrm{mm\,yr^{-1}}$) or a volume ($\mathrm{km^3\,yr^{-1}}$); $1\ \mathrm{km^3}$ of water is $1\ \mathrm{Gt}$.
:::

::: proposition Closure of the global water balance {#prop-closure}
For the ocean and the land separately, with no change in storage over a decade or more,
$$
P_\text{o} = E_\text{o} - R, \qquad P_\ell = E_\ell + R,
$$
where $R$ is the river (plus subsurface) discharge from land to ocean. Hence $R = E_\text{o} - P_\text{o}$: the ocean must evaporate more than it rains, and the excess is exactly what reaches the land.
:::

::: proof
Over the ocean the only inputs are precipitation and river inflow, the only outputs evaporation; over land the only input is precipitation and the outputs are evapotranspiration and runoff. Setting $\mathrm{d}S/\mathrm{d}t = 0$ for both gives the two equations. Adding them gives $P_\text{o} + P_\ell = E_\text{o} + E_\ell$, the global closure. The argument assumes no long-term trend in ice sheets or groundwater — which is no longer true, and the GRACE and GRACE-FO satellites now measure the imbalance directly: the land is losing several hundred $\mathrm{Gt\,yr^{-1}}$ of ice and groundwater.
:::

| Flux ($10^3\ \mathrm{km^3\,yr^{-1}}$) | Ocean | Land | Global |
|---|---|---|---|
| Precipitation | 373 | 113 | 486 |
| Evaporation + transpiration | 413 | 73 | 486 |
| Runoff to ocean | $+40$ | $-40$ | — |

(Trenberth et al., 2007.) The table closes exactly because the authors adjusted it to do so; the individual terms are uncertain by $5$–$10\%$ or more, and other compilations put the global precipitation anywhere from about $490$ to $570$ (the older figures in [[hydrology/water-balance]] are near the top of that range). Global mean precipitation is therefore about $486{,}000/5.10\times10^{8}\ \mathrm{km} = 953\ \mathrm{mm\,yr^{-1}}$: about $1030\ \mathrm{mm}$ on average over the ocean and $760\ \mathrm{mm}$ over the land.

::: example The atmosphere turns over forty times a year {#ex-turnover}
The atmosphere holds $12{,}700\ \mathrm{Gt}$ of water vapour and global precipitation is $486{,}000\ \mathrm{Gt\,yr^{-1}}$. Find the residence time and the mean precipitable water. How much faster is the atmosphere's water renewed than the ocean's, whose residence time is about $3300$ years ([[earth-system/reservoirs-fluxes]])?
::: solution
$$
\tau = \frac{12{,}700}{486{,}000} = 0.0261\ \mathrm{yr} = 9.5\ \mathrm{days},
$$

so the atmospheric reservoir is emptied and refilled about $38$ times a year. The mean precipitable water is $12{,}700\ \mathrm{km^3}/5.10\times10^{8}\ \mathrm{km^2} = 24.9\ \mathrm{mm}$ — a global average, ranging from under $5\ \mathrm{mm}$ over cold deserts and the Antarctic plateau to $65\ \mathrm{mm}$ over the warm western Pacific.

The atmosphere holds only $0.001\%$ of the Earth's water, yet the whole global flux of evaporation and precipitation passes through it, so its water is renewed about $3300\times365/9.5 \approx 130{,}000$ times faster than the ocean's. The speed and violence of weather, and the fact that a storm can drop a month's rain in a day, follow from a reservoir that is small and a flux that is large.
:::
:::

::: widget plot
f: 6.11*exp(17.67*x/(x+243.5))
x: -25, 40
y: 0, 80
caption: Saturation vapour pressure over water, from the Magnus approximation $e_s = 6.11\exp(17.67\,T/(T + 243.5))\ \mathrm{hPa}$ with $T$ in $^\circ\mathrm{C}$. Read the values at $10$ and $20\ ^\circ\mathrm{C}$: $12.3$ and $23.4\ \mathrm{hPa}$, a factor of $1.9$ for $10\ \mathrm{K}$. That is the Clausius–Clapeyron control on how much water the air can hold, and hence on the intensity of rainfall — the single most robust prediction in climate science, and the reason a warmer atmosphere produces more extreme rain even where total rainfall barely changes.
:::

## Where the rain goes

::: definition Runoff coefficient and the aridity limit {#def-runoff}
The **runoff coefficient** of a catchment is $C = Q/P$, the fraction of precipitation that leaves as streamflow. Over a long period a water-limited (arid) catchment has $C \to 0$ because plants and evaporation take almost everything, while an energy-limited (humid) catchment has $C \to 1 - E_0/P$, where $E_0$ is the potential evaporation.
:::

::: example A catchment's budget {#ex-catchment}
A $2{,}000\ \mathrm{km^2}$ catchment receives $900\ \mathrm{mm\,yr^{-1}}$ of precipitation and discharges a mean of $12\ \mathrm{m^3\,s^{-1}}$. Find the evapotranspiration in $\mathrm{mm\,yr^{-1}}$ and the runoff coefficient. If irrigation diverts $30\%$ of the flow and $60\%$ of that is consumed (evaporated from fields), by how much does the discharge reaching the river mouth fall?
::: solution
Runoff depth: $12\ \mathrm{m^3\,s^{-1}}\times3.156\times10^{7}\ \mathrm{s\,yr^{-1}} = 3.79\times10^{8}\ \mathrm{m^3}$, over $2.0\times10^{9}\ \mathrm{m^2}$ gives $189\ \mathrm{mm\,yr^{-1}}$. Hence
$$
E + T = P - Q = 900 - 189 = 711\ \mathrm{mm\,yr^{-1}}, \qquad C = \frac{189}{900} = 0.21 .
$$

That is a typical temperate, vegetated catchment: four fifths of the rain returns to the air, mostly through plants. For the diversion, $30\%$ of $12\ \mathrm{m^3\,s^{-1}}$ is $3.6\ \mathrm{m^3\,s^{-1}}$, of which $60\%$ ($2.2\ \mathrm{m^3\,s^{-1}}$) never returns as flow. Discharge at the mouth falls from $12$ to $9.8\ \mathrm{m^3\,s^{-1}}$, an $18\%$ reduction. The loss is concentrated in the dry season, when abstraction is greatest, so a modest fall in the annual mean can hide a river that nearly stops flowing for months.
:::
:::

::: definition Precipitation recycling {#def-recycling}
The **recycling ratio** $\rho$ is the fraction of precipitation over a region that came from evapotranspiration from that same region. Over the global land surface $\rho \approx 0.33$; over the Amazon basin, $0.25$–$0.50$ depending on season and dataset; over the Sahara, near $0.1$.
:::

The recycling ratio is the number that turns deforestation into a hydrological question. Rain falling inland is, on average, a third local and two thirds oceanic, but the local fraction is built up along the trajectory of the air: a parcel crossing the Amazon receives rain that has been evaporated by the forest one, two, three times over. Remove the forest and you remove the first stages of that cascade, so the loss of rainfall builds up downwind, far from the clearing itself. In the Amazon, model studies of large-scale deforestation find regional precipitation falling by $10$–$40\%$ in the dry season; the size of the effect, and at small scales even its sign, depends on how much is removed and where ([[hydrology/precipitation-evaporation]]).

::: example How far inland can the ocean's water get? {#ex-continental}
Air at $25\ ^\circ\mathrm{C}$ with $90\%$ relative humidity moves inland and is progressively rained out. Take the effective isotopic fractionation as a proxy for the rainout: with $\delta = \delta_0 + \epsilon\ln f$, where $\delta$ is the composition of the precipitation, $f$ is the remaining fraction of vapour and $\epsilon \approx +10$‰ is the enrichment of the condensate in $^{18}\mathrm{O}$, find $f$ when $\delta^{18}\mathrm{O}$ has fallen from $0$‰ (the first rain at the coast) to $-25$‰, typical of winter snow in a cold continental interior.
::: solution
$$
\ln f = \frac{\delta - \delta_0}{\epsilon} = \frac{-25}{10} = -2.5 \quad\Longrightarrow\quad f = e^{-2.5} = 0.082 .
$$

Only $8\%$ of the original vapour is left: the air has lost $92\%$ of its water on the way in. This is why the great continental interiors are dry, why the $\delta^{18}\mathrm{O}$ of precipitation falls by $0.2$–$0.3$‰ per $100\ \mathrm{m}$ of elevation (the *altitude effect*), by $0.5$–$0.7$‰ for each $^\circ\mathrm{C}$ of cooling (the *temperature effect*, the basis of the ice-core palaeothermometer in [[palaeoclimate/ice-cores]]), among the basis of much isotope hydrology. Basins with no outlet to the sea are saline for a related reason: the water that arrives can leave only by evaporation, and the salt stays.
:::
:::

## The slow reservoirs

::: proposition Sea-level equivalent {#prop-sle}
Melting an ice volume $V_\text{ice}$ over land raises global mean sea level by
$$
\Delta h = \frac{\rho_\text{ice}}{\rho_\text{w}}\frac{V_\text{ice}}{A_\text{ocean}},
$$
with $\rho_\text{ice} \approx 917\ \mathrm{kg\,m^{-3}}$, $\rho_\text{w} = 1028\ \mathrm{kg\,m^{-3}}$ and $A_\text{ocean} = 3.62\times10^{8}\ \mathrm{km^2}$. Floating ice — the ice shelves and sea ice — contributes almost nothing, because it already displaces its own weight of water (Archimedes).
:::

::: proof
The meltwater has mass $\rho_\text{ice}V_\text{ice}$; as part of the ocean it takes up a volume $(\rho_\text{ice}/\rho_\text{w})V_\text{ice}$, spread over the ocean area. Floating ice of mass $m$ displaces a volume $m/\rho_\text{w}$ of seawater, which is the volume its meltwater occupies once it has mixed into the sea, so the waterline does not change. (Fresh meltwater is slightly less dense than seawater, which leaves a small correction of $2$–$3\%$ of the displaced volume.) The corollary matters: the loss of Arctic sea ice, however alarming as a climate signal, does not by itself raise sea level, whereas the loss of the grounded Greenland ice sheet does.
:::

::: example The ice in the freezer {#ex-sle}
The Greenland ice sheet holds $2.99\times10^{6}\ \mathrm{km^3}$ of ice. The Antarctic ice sheet holds about $2.7\times10^{7}\ \mathrm{km^3}$, but part of it floats and part rests on ground below sea level, where seawater would take its place; only about $2.35\times10^{7}\ \mathrm{km^3}$ counts towards sea level. Find the sea-level equivalent of each.
::: solution
Greenland:
$$
\Delta h = \frac{917}{1028}\times\frac{2.99\times10^{6}}{3.62\times10^{8}} = 0.892\times8.26\times10^{-3}\ \mathrm{km} = 7.4\ \mathrm{m}.
$$

Antarctica: $0.892\times2.35\times10^{7}/3.62\times10^{8} = 0.058\ \mathrm{km} = 58\ \mathrm{m}$. Mountain glaciers and small ice caps together hold enough for about $0.3\ \mathrm{m}$.

Put these numbers next to the observed rise of $3.7\ \mathrm{mm\,yr^{-1}}$ over 2006–2018 (IPCC AR6, 2021; accelerating to about $4.6\ \mathrm{mm\,yr^{-1}}$ in 2013–2022 per the WMO *State of the Global Climate* reports) and the scale of the problem becomes clear: the present rate uses up the Greenland equivalent in about two thousand years. But the *rate* is what matters in our lifetimes, and it is rising: whether the sea rises by a few tens of millimetres per decade or by more decides how many people and how much coastline are exposed.
:::
:::

::: warning "Only $2.5\%$ of water is fresh, so water is scarce" gets the scarcity wrong twice
First, most of that $2.5\%$ is unreachable: $69\%$ of the fresh water is in ice sheets and glaciers that are, for practical purposes, immobile, and most of the $10.53\times10^{6}\ \mathrm{km^3}$ of fresh groundwater is too deep or too slowly replaced to be pumped for long. Second, the scarcity that matters is not global but seasonal and local. The planet does not lack water; specific rivers, aquifers and months do. Egypt withdraws more than its whole renewable supply each year, which it can do only by using the same Nile water more than once; parts of the North China Plain and of the High Plains aquifer of the United States have seen water tables fall by tens of metres because pumping exceeds recharge several times over. Groundwater depletion can now be followed from space with GRACE and GRACE-FO. The world's aquifers lost about $4500\ \mathrm{Gt}$ between 1900 and 2008, more than half of it after 1970 (Konikow, 2011), and in about a third of the aquifers with long records the decline of water levels has accelerated since 2000 (Jasechko et al., 2024). Aquifers with a residence time of $10^{3}$–$10^{4}$ years are being emptied in decades: this is mining, not farming.
:::

::: example Groundwater mining {#ex-groundwater}
An aquifer of area $50{,}000\ \mathrm{km^2}$, porosity $0.15$, specific yield $0.12$ (the fraction of its volume that drains out as water when the water table falls) and saturated thickness $100\ \mathrm{m}$ is pumped at $5\ \mathrm{km^3\,yr^{-1}}$ with a natural recharge of $1\ \mathrm{km^3\,yr^{-1}}$. Find the volume of water stored and the volume that can be extracted, the time to exhaust it at constant pumping, and the rate of water-table fall.
::: solution
Storage $= 5.0\times10^{4}\ \mathrm{km^2}\times0.1\ \mathrm{km}\times0.15 = 750\ \mathrm{km^3}$, of which $5.0\times10^{4}\times0.1\times0.12 = 600\ \mathrm{km^3}$ will drain to wells. Net loss $= 5 - 1 = 4\ \mathrm{km^3\,yr^{-1}}$, so the aquifer is exhausted in $600/4 = 150$ years — and long before that the cost of pumping and the drying of wells make the scheme unworkable.

The water table falls at
$$
\frac{\mathrm{d}h}{\mathrm{d}t} = \frac{4\ \mathrm{km^3\,yr^{-1}}}{5.0\times10^{4}\ \mathrm{km^2}\times0.12} = 6.7\times10^{-4}\ \mathrm{km\,yr^{-1}} = 0.67\ \mathrm{m\,yr^{-1}},
$$

which is the observed order for many irrigated plains. The related land subsidence — compaction as the water table drops — is measurable by satellite radar interferometry. It has reached several centimetres per year or more in parts of Jakarta and tens of centimetres per year in Mexico City, and it permanently destroys part of the aquifer's storage ([[remote-sensing/radar-lidar]]).
:::
:::

## People in the cycle

::: definition Withdrawal, consumption and stress {#def-withdrawal}
**Water withdrawal** is water taken from a source; **consumption** is the part not returned to the source (mostly water evaporated or transpired from irrigated fields, and evaporation from reservoirs). **Water stress** measures withdrawal as a fraction of available renewable water: a basin above $40\%$ is conventionally called highly stressed, and one above $100\%$ must be reusing water, mining its storage, desalinating or importing.
:::

Global freshwater withdrawal is about $4{,}000\ \mathrm{km^3\,yr^{-1}}$, of which roughly $70\%$ irrigates crops, $20\%$ serves industry and energy and $10\%$ is domestic (FAO AQUASTAT, figures for the early 2020s). That is only $10\%$ of the mean runoff of $40{,}000\ \mathrm{km^3\,yr^{-1}}$, but the global average is misleading: the demand falls in places and seasons where water is short, and much of the runoff flows through empty lands or in floods.

::: example Virtual water {#ex-virtual}
Producing $1\ \mathrm{kg}$ of beef consumes of order $15{,}000\ \mathrm{L}$ of green and blue water (rain stored in soil plus irrigation), and $1\ \mathrm{kg}$ of wheat about $1{,}300\ \mathrm{L}$; the figures vary by a factor of several with climate, system and whether the feed's water is counted. A $200\ \mathrm{g}$ burger therefore carries about $3{,}000\ \mathrm{L}$. Find the water "exported" by a country that ships $1\ \mathrm{Mt}$ of wheat, and compare it with the annual domestic supply of a city of $10$ million people using $200\ \mathrm{L\,cap^{-1}\,d^{-1}}$.
::: solution
Wheat: $10^{6}\ \mathrm{t}\times1300\ \mathrm{m^3\,t^{-1}} = 1.3\times10^{9}\ \mathrm{m^3} = 1.3\ \mathrm{km^3}$.
City: $10^{7}\times200\ \mathrm{L\,d^{-1}} = 2\times10^{9}\ \mathrm{L\,d^{-1}} = 2.0\times10^{6}\ \mathrm{m^3\,d^{-1}}$, or $0.73\ \mathrm{km^3\,yr^{-1}}$.

So one million tonnes of wheat carries nearly twice the annual domestic water of a megalopolis. This is why "virtual water" trade is a real hydrological strategy — arid oil-exporting states are, in effect, importing rainfall from Canada, Ukraine and Argentina — and why the water footprint of diets and of bioenergy crops belongs in any honest accounting of land and water use ([[earth-resources/groundwater-resources]]).
:::
:::

::: widget plot
f: if(x<400, 0, 1 - 400/x)
x: 50, 2000
y: 0, 1
vlines: 400
caption: Runoff coefficient of a hypothetical catchment as a function of annual precipitation, with potential evaporation fixed at $400\ \mathrm{mm\,yr^{-1}}$: below that threshold plants and evaporation take everything and the river runs dry, above it the surplus grows as $1 - E_0/P$. Real catchments round the corner rather than turning a knee, because soils store water and deep roots extend the dry-season supply — but the shape explains why a $20\%$ reduction in rainfall in a semi-arid region can reduce runoff by $50\%$, and why the projected drying of the Mediterranean and the southwestern United States is a water problem out of all proportion to the change in rainfall.
:::

::: quiz
A region's mean annual precipitation is unchanged, but its heaviest rain days have become $15\%$ more intense and the dry spells between them longer. What is the most likely effect on runoff and on water supply?
- [ ] Both runoff and supply improve, because the total water is the same.
- [x] Runoff increases and supply worsens, because more water arrives in bursts that the soil and reservoirs cannot hold.
- [ ] Both fall, because evaporation increases.
- [ ] Nothing changes, since the mean is unchanged.
::: solution
A larger fraction of the same total arrives at rates above the infiltration capacity, so more becomes overland flow and flash flood, less is stored in soil, and less is available to plants and wells between storms. This is the observed pattern of "intensification" — expected on thermodynamic grounds to be about $7\%\ \mathrm{K^{-1}}$ for the heaviest rain, from the Clausius–Clapeyron control on atmospheric moisture — and it is why climate adaptation for water is mostly about storage, infiltration and demand, not about average rainfall ([[climate-change/extremes]]).
:::
:::

::: history
The water cycle was understood, in outline, before most of it could be measured. In 1674 Pierre Perrault published *De l'origine des fontaines*, in which he compared the rainfall of the upper Seine basin with the river's flow and showed that about a sixth of the rain is enough to supply it — a conclusion that surprised contemporaries who believed that rivers rose from seawater driven up through the ground. Edme Mariotte repeated the arithmetic at Paris with better discharge measurements, and in 1687 Edmond Halley measured evaporation from a pan of salt water and estimated from it that the Mediterranean loses more by evaporation than its rivers bring. John Dalton's evaporation law of 1802 and his work on the gas laws gave the physics of the vapour. Henry Darcy's 1856 experiments with columns of sand at Dijon gave the law that governs groundwater to this day ([[hydrology/aquifers-wells]]). Isotopes made the cycle visible: in 1961 Harmon Craig defined a standard mean ocean water and the global meteoric water line, which turned $\delta^{18}\mathrm{O}$ and $\delta^2\mathrm{H}$ into tracers of where rain came from and at what temperature it condensed. From 2002 the GRACE twin satellites weighed the water of the world's large basins every month by its gravity, and for the first time groundwater depletion, ice-sheet loss and the seasonal swing of the continents could be measured from space.
:::

## Where this leads

The water cycle is where the energy balance ([[earth-system/energy-balance]]) and the carbon cycle ([[earth-system/carbon-cycle]]) meet: evaporation carries about four times as much energy from the surface to the air as direct heating of the air does, and the supply of water also controls how much of the land's photosynthesis is water-limited rather than light-limited. The individual components are developed in [[hydrology/precipitation-evaporation]], [[hydrology/soil-water]], [[hydrology/runoff]] and [[hydrology/groundwater-flow]]; the cryospheric reservoirs in [[glaciology/mass-balance]] and [[glaciology/sea-ice]]; the isotopes in [[palaeoclimate/proxies]]; and the human management questions, which are choices about values as much as about water, in [[earth-resources/groundwater-resources]] and [[earth-resources/extraction-impacts]].

::: summary
- The global water balance closes: $P_\text{o} = E_\text{o} - R$ and $P_\ell = E_\ell + R$, with $R \approx 40{,}000\ \mathrm{km^3\,yr^{-1}}$ and a global mean precipitation of about $950\ \mathrm{mm\,yr^{-1}}$.
- The atmosphere holds only $24.9\ \mathrm{mm}$ of precipitable water but turns over every $9.5$ days, some $130{,}000$ times faster than the ocean, which is why weather is fast and violent.
- Evapotranspiration returns about two thirds of terrestrial precipitation to the air; the runoff coefficient is set by the ratio of precipitation to potential evaporation, $P/E_0$.
- About one third of land precipitation is recycled from land evapotranspiration, so removing vegetation reduces rainfall downwind as well as locally.
- Progressive rainout leaves $8\%$ of the original vapour at $-25$‰ $\delta^{18}\mathrm{O}$: the isotope record is a running account of how much water has already fallen out.
- Greenland holds $7.4\ \mathrm{m}$ of sea-level equivalent and Antarctica $58\ \mathrm{m}$; floating ice contributes almost nothing.
- Humanity withdraws $\sim 4{,}000\ \mathrm{km^3\,yr^{-1}}$, $10\%$ of runoff, but much of it where and when water is short, and has removed several thousand $\mathrm{Gt}$ of groundwater from storage.
:::

## Exercises

::: exercise Global mean precipitation {level=1 check="953"}
Total global precipitation is $486{,}000\ \mathrm{km^3\,yr^{-1}}$. Given the Earth's surface area of $5.10\times10^{8}\ \mathrm{km^2}$, find the global mean precipitation in $\mathrm{mm\,yr^{-1}}$.
::: solution
$486{,}000/5.10\times10^{8} = 9.53\times10^{-4}\ \mathrm{km} = 953\ \mathrm{mm\,yr^{-1}}$.
:::
:::

::: exercise Residence time of a lake {level=1 check="2"}
A lake of volume $20\ \mathrm{km^3}$ receives $10\ \mathrm{km^3\,yr^{-1}}$ from rivers and loses the same to evaporation. What is its residence time in years?
::: solution
$\tau = 20/10 = 2\ \mathrm{yr}$. Note that the flux to use is the *sum* of all the outflows: if half the water left by a river and half evaporated, $\tau$ would still be $20/10$.
:::
:::

::: exercise Precipitable water {level=1 check="25"}
The atmosphere over a region contains $2.5\times10^{4}\ \mathrm{Gt}$ of water vapour spread over $10^{6}\ \mathrm{km^2}$. Find the precipitable water in mm.
::: solution
$2.5\times10^{4}\ \mathrm{km^3}/10^{6}\ \mathrm{km^2} = 0.025\ \mathrm{km} = 25\ \mathrm{mm}$. If a storm rained out $40\%$ of it, the rainfall would be $10\ \mathrm{mm}$ — a reminder that even a large storm needs repeated replenishment of the air above it.
:::
:::

::: exercise Catchment balance {level=2 check="0.32"}
A catchment of $5{,}000\ \mathrm{km^2}$ receives $700\ \mathrm{mm\,yr^{-1}}$ and discharges $35\ \mathrm{m^3\,s^{-1}}$. Find the runoff coefficient.
::: solution
$Q = 35\times3.156\times10^{7} = 1.10\times10^{9}\ \mathrm{m^3\,yr^{-1}}$, over $5.0\times10^{9}\ \mathrm{m^2}$ gives $221\ \mathrm{mm\,yr^{-1}}$. Then $C = 221/700 = 0.32$, and evapotranspiration is $479\ \mathrm{mm\,yr^{-1}}$.
:::
:::

::: exercise Sea-level equivalent of a glacier {level=2 check="74"}
A mountain ice mass of $30{,}000\ \mathrm{km^3}$ melts completely. By how many millimetres does global mean sea level rise ($A_\text{ocean} = 3.62\times10^{8}\ \mathrm{km^2}$)?
::: solution
$\Delta h = (917/1028)\times3.0\times10^{4}/3.62\times10^{8} = 7.4\times10^{-5}\ \mathrm{km} = 74\ \mathrm{mm}$. For scale, the whole Greenland ice sheet is $7.4\ \mathrm{m}$ — a hundred times this — and the observed rise this century is $3.7$–$4.6\ \mathrm{mm\,yr^{-1}}$.
:::
:::

::: exercise Recycling {level=2}
Over a continent, $600\ \mathrm{mm\,yr^{-1}}$ of precipitation falls and $400\ \mathrm{mm\,yr^{-1}}$ evaporates, of which one third falls again as rain on the same continent. Find the recycling ratio, the precipitation supplied by vapour from outside, and the net import of water vapour.
::: solution
Recycled precipitation is $400/3 = 133\ \mathrm{mm\,yr^{-1}}$, so $\rho = 133/600 = 0.22$. Vapour from outside supplies the other $600 - 133 = 467\ \mathrm{mm\,yr^{-1}}$. Of the local evapotranspiration, $400 - 133 = 267\ \mathrm{mm\,yr^{-1}}$ leaves the continent with the outflowing air, so the *net* import is $467 - 267 = 200\ \mathrm{mm\,yr^{-1}}$, equal to the runoff $600 - 400$, as it must be. If the vegetation were removed and evapotranspiration fell by $25\%$, recycled precipitation would fall by about $33\ \mathrm{mm\,yr^{-1}}$ over the continent itself, and regions farther downwind would receive up to $67\ \mathrm{mm\,yr^{-1}}$ less vapour from it.
:::
:::

::: exercise Isotopes and altitude {level=2 check="0.30"}
Using $\delta = \delta_0 + \epsilon\ln f$ with $\epsilon = +10$‰, find the fraction of vapour remaining when $\delta$ has fallen from $-2$‰ to $-14$‰.
::: solution
$\ln f = (-14 + 2)/10 = -1.2$, so $f = e^{-1.2} = 0.30$. About $70\%$ of the vapour has rained out — which is why mountain snow, formed from air that has already lost most of its water, is so strongly depleted in $^{18}\mathrm{O}$.
:::
:::

::: exercise Water in the atmosphere {level=3}
The global mean precipitable water is $24.9\ \mathrm{mm}$. Write the precipitation on land as $P_\ell = \rho P_\ell + M_\text{o}$, where $\rho = 1/3$ is the share recycled from land evapotranspiration and $M_\text{o}$ is the precipitation supplied by vapour from the ocean. Using the values of the global water balance, find $M_\text{o}$ and the mean time that a water molecule spends in the air between evaporation and precipitation.
::: solution
Land precipitation is $113\times10^{3}\ \mathrm{km^3\,yr^{-1}}$, of which $1/3$ ($38\times10^{3}$) is recycled land evapotranspiration, so the ocean supplies $M_\text{o} = 75\times10^{3}\ \mathrm{km^3\,yr^{-1}}$. The atmospheric reservoir is $12.7\times10^{3}\ \mathrm{km^3}$, so the mean time between evaporation and precipitation is $12.7/486 = 0.0261\ \mathrm{yr} = 9.5\ \mathrm{d}$. This is an average over the whole globe, and individual journeys vary from hours to weeks. Of the $75\times10^{3}\ \mathrm{km^3}$ that arrives from the ocean each year, only a net $40\times10^{3}$ returns in rivers: the remaining $35\times10^{3}$ evaporates again and blows back to sea as vapour.
:::
:::

::: exercise A warming cycle {level=3}
Specific humidity rises by about $7\%$ per $^\circ\mathrm{C}$ of surface warming, but global precipitation by only about $2\%\ \mathrm{K^{-1}}$. By how much must the rate at which the circulation lifts and rains out the water vapour change, and what does this imply for the heaviest rain days?
::: solution
Global precipitation is the amount of vapour in the air multiplied by the rate at which the circulation turns it into rain. If the amount rises by $7\%\ \mathrm{K^{-1}}$ but the precipitation only by $2\%\ \mathrm{K^{-1}}$, the rate must fall by about $5\%\ \mathrm{K^{-1}}$: the residence time of water in the air lengthens, and the overturning of the tropical atmosphere slows down. The heaviest rainfalls, however, depend on the moisture available around a storm in a few hours rather than on the annual mean, so they grow by about $7\%\ \mathrm{K^{-1}}$ (IPCC AR6, 2021, Chapter 11, *high confidence*). A wetter world with a slower mean circulation and more intense storms looks like a contradiction, but all three follow from the same two numbers.
:::
:::

::: exercise Virtual water and food policy {level=3}
A country of $80$ million people imports $8\ \mathrm{Mt}$ of wheat and $1\ \mathrm{Mt}$ of beef. Using water footprints of $1.3\ \mathrm{m^3}$ of water per kg of wheat and $15\ \mathrm{m^3}$ per kg of beef, and a national water withdrawal of $80\ \mathrm{km^3\,yr^{-1}}$, find the virtual water imported and its share of national withdrawal.
::: solution
Wheat: $8\times10^{9}\ \mathrm{kg}\times1.3 = 1.04\times10^{10}\ \mathrm{m^3} = 10.4\ \mathrm{km^3}$.
Beef: $1\times10^{9}\ \mathrm{kg}\times15 = 1.5\times10^{10}\ \mathrm{m^3} = 15\ \mathrm{km^3}$.
Total $25.4\ \mathrm{km^3}$, equal to $32\%$ of the national withdrawal of $80\ \mathrm{km^3}$.

Two lessons. First, the trade in a small mass of animal products can embody a large share of a nation's water. Second, the arithmetic is only as good as the water footprints, which vary by a factor of several with rainfall, irrigation efficiency and whether green water (which the crop would have transpired anyway) is counted — so treat such numbers as orders of magnitude, and say so.
:::
:::
