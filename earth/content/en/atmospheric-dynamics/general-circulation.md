Satellite movies of the Earth resolve the atmosphere into a small number of structures that never move far: a bright band of cloud near the equator that breathes north and south with the seasons, comma-shaped storms that march west to east across the middle latitudes, and a whiter cap around each pole. Between them lie clear desert belts near $30^{\circ}$ where it almost never rains — the belts on which the Sahara, the Sonoran, the Outback and the Kalahari sit. The three-band appearance is the visible signature of the general circulation: the Hadley, Ferrel and polar cells, the jet streams, and the storm tracks, and understanding why the atmosphere organises itself this way — and why the deserts are at $30^{\circ}$ and not at the equator — is the capstone of synoptic dynamics.

## Why three cells, and what each one carries

::: definition The overturning cells {#def-cells}
The tropics absorb more sunlight than they emit as infrared, the polar regions emit more than they absorb, and the atmosphere and ocean must carry the surplus poleward; in the atmosphere, overturning cells and eddies share the work. The **Hadley cell** rises in the deep tropics, diverges aloft toward the poles, descends near $25$–$30^{\circ}$ and returns as the trade-wind easterlies — a direct thermal circulation about $15\ \mathrm{km}$ deep and some $3000\ \mathrm{km}$ wide, carrying heat and angular momentum poleward aloft and setting the subtropical deserts under its dry subsidence. The **polar cell** is its shallow, weak cousin, rising near $60^{\circ}$ and sinking over the ice. Between them lies the **Ferrel cell**, which is not a heat engine at all but a **counter-cell driven by the eddies**: the mid-latitude storms, carrying heat poleward and converging westerly momentum into the middle latitudes, force a mean circulation that rises near $60^{\circ}$ latitude and sinks near $30^{\circ}$ — an indirect circulation, like a refrigerator bolted to the side of the engine that powers it. The observed heat transport of the middle latitudes, $\sim 5\ \mathrm{PW}$ across $35\ ^\circ\mathrm{N}$ (atmosphere plus ocean), is carried mainly by the eddies, not by the Ferrel cell itself; the cell is the exhaust plume, not the engine.
:::

::: proposition Angular momentum and the subtropical jet {#prop-mj}
The angular momentum per unit mass about the Earth's axis is $M = (\Omega a\cos\phi + u)\,a\cos\phi$. Air that leaves the equatorial boundary layer, where $u \approx 0$, and moves poleward aloft in the Hadley cell conserves $M$ to first order, so at latitude $\phi$ it carries
$$
u(\phi) = \Omega a\,\frac{\sin^{2}\phi}{\cos\phi} = 465\,\frac{\sin^{2}\phi}{\cos\phi}\ \ \mathrm{m\,s^{-1}},
$$
reaching $58\ \mathrm{m\,s^{-1}}$ at $20^{\circ}$, $134\ \mathrm{m\,s^{-1}}$ at $30^{\circ}$, and $251\ \mathrm{m\,s^{-1}}$ at $40^{\circ}$. The observed subtropical jet is $30$–$50\ \mathrm{m\,s^{-1}}$ — a factor of three less than the conservation law allows. The difference is the **eddy torque**: mid-latitude Rossby waves radiating energy and momentum out of the storm tracks exert a westward force on the upper Hadley outflow that removes roughly a fifth of the angular momentum a parcel would otherwise hold by $30^{\circ}$, and it is this removal, not the conservation, that sets the real wind. The subtropical jet is thus a balance between Hadley-cell angular-momentum supply and eddy drain, and the **polar-front jet** is its thermal-wind twin, sitting over the surface polar front where the cross-front temperature contrast of [[atmospheric-dynamics/balanced-flow]] drives a shear of a few metres per second per kilometre through the troposphere.
:::

::: example How much angular momentum do the eddies steal? {#ex-mj}
Air reaches $30\ ^\circ\mathrm{N}$ aloft with the observed zonal wind $u = 40\ \mathrm{m\,s^{-1}}$. Compare its angular momentum with the value it would have if $M$ had been conserved from rest at the equator, and interpret the difference.
::: solution
With $a = 6.37\times10^{6}\ \mathrm{m}$ and $\Omega a = 465\ \mathrm{m\,s^{-1}}$, the equatorial value is $M_0 = \Omega a\cdot a = 2.96\times10^{9}\ \mathrm{m^{2}\,s^{-1}}$, while the arriving air has
$$
M = \Omega a^{2}\cos^{2}30^{\circ} + u\,a\cos30^{\circ} = 2.22\times10^{9} + 0.22\times10^{9} = 2.44\times10^{9}\ \mathrm{m^{2}\,s^{-1}} ,
$$
or $82$ per cent of $M_0$. The missing $18$ per cent was removed by the eddies: breaking Rossby waves carry westerly momentum out of the subtropical upper troposphere into the middle latitudes — the same eddy stirring that makes the storm tracks. The number explains the observed structure of the upper-tropospheric charts: the subtropical jet sits at the **poleward edge** of the Hadley cell, and it blows at a third of the conserved value because the eddies keep taking the momentum back out.
:::
:::

::: widget plot
f: 465*sin(x*pi/180)*sin(x*pi/180)/cos(x*pi/180)
x: 0, 35
y: 0, 150
hlines: 45
caption: The zonal wind that **angular-momentum conservation** would produce for air leaving the equator at rest: $u = \Omega a\,\sin^{2}\phi/\cos\phi$ rises steeply and would exceed $130\ \mathrm{m\,s^{-1}}$ by $30^{\circ}$ (the horizontal line marks the observed subtropical-jet speed of $\sim 45\ \mathrm{m\,s^{-1}}$). The gap between curve and line is the integrated **eddy torque** — the momentum that Rossby waves carry back out of the flow. The growing gap between curve and line with latitude is the quantitative statement that the mid-latitude atmosphere is not a Hadley circulation with eddies added, but an eddy-dominated system with a Hadley cell bolted on at the equator.
:::

## The atmosphere as a heat engine

::: definition The Lorenz energy cycle {#def-energy-cycle}
The general circulation is a heat engine of very low efficiency. Heating in the tropics and cooling in high latitudes maintain a reservoir of **available potential energy** — the part of the potential energy that can be released by rearranging the mass field — with a global inventory of about $5\times10^{6}\ \mathrm{J\,m^{-2}}$, only about half a per cent of the total potential and internal energy. The engine converts this at about $2\ \mathrm{W\,m^{-2}}$, mainly through the eddies, into kinetic energy, whose inventory is about $1.5\times10^{6}\ \mathrm{J\,m^{-2}}$ and which cascades and is dissipated by friction at the same rate of about $2\ \mathrm{W\,m^{-2}}$. The Carnot limit between the surface ($300\ \mathrm{K}$) and the radiating level ($250\ \mathrm{K}$) is $17$ per cent; the real atmosphere runs at well under one per cent of the absorbed sunlight, which makes it one of the most inefficient engines ever studied — and the reason its behaviour is set by the **statistics** of many small conversions (storms) rather than by one grand design. The **spin-down time** of the winds, $K/D \approx 1.5\times10^{6}/2 \approx 7.5\times10^{5}\ \mathrm{s} \approx 9\ \mathrm{days}$, is one of the atmosphere's own clocks: without fuel the winds would run down in a week or two, about the lifetime of the storm-track eddies, and the available potential energy turns over in about a month, which is why the general circulation must be **continuously refuelled** by the sun.
:::

::: example The engine's books {#ex-engine}
The atmosphere dissipates $2.2\ \mathrm{W\,m^{-2}}$ of kinetic energy by friction and, in a steady state, converts available potential energy to kinetic at the same rate, while the Earth absorbs $240\ \mathrm{W\,m^{-2}}$ of sunlight and $80\ \mathrm{W\,m^{-2}}$ passes through the hydrological cycle as latent heat. Find the engine's efficiency against the absorbed light and against the latent-heat throughput, and the fraction of the Carnot limit it achieves.
::: solution
The gross mechanical power is the dissipation, $2.2\ \mathrm{W\,m^{-2}}$: efficiency $= 2.2/240 = 0.9$ per cent against absorbed sunlight, and $2.2/80 = 2.8$ per cent against the latent-heat throughput, the engine's main heat input. The Carnot limit between $300$ and $250\ \mathrm{K}$ is $17$ per cent, so the atmosphere achieves about $5$ per cent of the ideal. The comparison explains two facts at once: why weather prediction is a problem of statistics rather than of energy — the engine's power is tiny and wildly intermittent — and why the hydrological cycle, not the wind, is the atmosphere's dominant energy pipeline: about $80$ of the roughly $100\ \mathrm{W\,m^{-2}}$ of turbulent heat that leaves the surface leaves it as latent heat, and every millimetre of rain releases $2.45\ \mathrm{MJ}$ per square metre into the atmosphere.
:::
:::

::: example The mass flux of the Hadley cell {#ex-hadley-mass}
The trade-wind inflow of the Hadley cell returns equatorward in a boundary layer $1.5\ \mathrm{km}$ deep with a mean equatorward (meridional) component of $2\ \mathrm{m\,s^{-1}}$ across the latitude circle at $15\ ^\circ\mathrm{N}$ ($\rho = 1.0\ \mathrm{kg\,m^{-3}}$). Estimate the mass flux of the cell and compare it with the Amazon.
::: solution
$$
\Psi = \rho\, v\, H\, 2\pi a\cos\phi = 1.0\times2\times1500\times2\pi\times6.37\times10^{6}\times0.97 \approx 1.2\times10^{11}\ \mathrm{kg\,s^{-1}} ,
$$
the same order as the observed maximum of the cell's mass streamfunction in reanalyses, $1$–$2\times10^{11}\ \mathrm{kg\,s^{-1}}$ in the winter-hemisphere cell. For scale, the Amazon, the largest river on Earth, carries about $2\times10^{5}\ \mathrm{m^{3}\,s^{-1}}$, or $2\times10^{8}\ \mathrm{kg\,s^{-1}}$: the returning limb of the Hadley cell moves several hundred times the Amazon's mass, every second, and it is this circulation — not any local wind — that sets the rainfall of the ITCZ, carries Saharan dust across the Atlantic in the trades, and drives the coastal upwelling that feeds the fisheries of the eastern tropical oceans.
:::
:::

## Annular modes, seasons, and the breathing planet

::: definition Annular modes and the seasonal circulation {#def-annular}
The dominant pattern of extratropical variability is not a place but a **seesaw of pressure between the pole and the mid-latitudes**: the North Atlantic Oscillation (NAO), the Arctic Oscillation (AO) and their southern cousin, the Southern Annular Mode (SAM), are phases of a single structure — the **annular mode** — in which a stronger polar vortex and tighter circum-polar jet (positive phase) shut the mid-latitudes off from Arctic air, while a weak, displaced vortex (negative phase) lets cold air and storm tracks spill equatorward. The annular mode is the natural free oscillation of a baroclinically unstable zonal flow: the eddies that the jet generates feed back on the jet, and the coupled system rings at periods of weeks to seasons. Superposed on this internal music is the seasonal cycle: the Hadley cell and the ITCZ migrate $10$–$20^{\circ}$ of latitude with the thermal equator, the Asian monsoon is often described as a continental-scale sea breeze, driven by the summer land–sea temperature contrast and the heating of the Tibetan Plateau, and the jets shift and weaken in each hemisphere's summer. The observed poleward widening of the Hadley circulation and the poleward shift of the storm tracks over the last four decades — by a degree or two of latitude in the Southern Hemisphere, where stratospheric ozone depletion has added to the effect of greenhouse warming — are among the clearest changes in the circulation, and they are thought to contribute to the observed drying of southern Australia, the Mediterranean and the south-western United States.
:::

::: example The atmosphere tugs on the Earth {#ex-lod}
Seasonal exchange of angular momentum between the atmosphere and the solid Earth changes the atmospheric angular momentum by $\Delta\mathrm{AAM} = 3\times10^{25}\ \mathrm{kg\,m^{2}\,s^{-1}}$ between summer and winter. With the solid Earth's angular momentum $I\Omega = 5.8\times10^{33}\ \mathrm{kg\,m^{2}\,s^{-1}}$ and a day of $86{,}400\ \mathrm{s}$, find the resulting seasonal change in the length of day.
::: solution
Conservation of total angular momentum gives
$$
\frac{\Delta\mathrm{LOD}}{\mathrm{LOD}} = \frac{\Delta\mathrm{AAM}}{I\Omega} \;\Longrightarrow\; \Delta\mathrm{LOD} = 86{,}400\times\frac{3\times10^{25}}{5.8\times10^{33}} = 4.5\times10^{-4}\ \mathrm{s} = 0.45\ \mathrm{ms}.
$$
The atmosphere, a shell of gas less than a millionth of the Earth's mass, measurably speeds up and slows down the rotation of the entire planet by about half a millisecond with the seasons — the annual and semi-annual variations in the length of day that astronomical and atomic timekeeping record. The same angular-momentum bookkeeping underlies the **atmospheric angular momentum (AAM)** index, which also tracks El Niño and the Madden–Julian oscillation.
:::
:::

::: warning The Ferrel cell is not an engine, the ITCZ is not at the equator, and the ozone hole is not a hole
Five confusions. **The Ferrel cell transports little**: it is the zonal-mean picture of a flow dominated by eddies, which drive it, and attributing the heat transport to it is like crediting the exhaust pipe for the engine's work. **The ITCZ is a belt, not a line, and it is rarely on the equator**: over the Atlantic and eastern Pacific it stays north of the equator for most of the year, near $5$–$10^{\circ}$N, while over the continents and the monsoon regions it swings far into the summer hemisphere — its mean position, near $5^{\circ}$N, is set by the cross-equatorial energy transport, and climate models that misplace it misplace the monsoons in their projections. **The jet streams are not rivers of air racing around the world**: they are meandering, sometimes double, sometimes broken, and their "position" is a monthly-mean construct — individual flights exploit their filaments, not their charts. **The polar vortex is not the Arctic**: it is the stratospheric circulation that forms each polar night, and when it warms and breaks down in a **sudden stratospheric warming**, the surface weather in the following weeks often turns colder in parts of the middle latitudes — the clearest example of the top-down coupling that the annular-mode language describes. **And the ozone hole is a chemical thinning over Antarctica in spring, not a puncture, and it is not the cause of global warming** — though the two problems are linked through the same gases and the same stratospheric circulation.
:::

::: history
**George Hadley** proposed the single tropical cell in 1735 to explain the trade winds; **William Ferrel** supplied the mid-latitude counter-cell in 1856, arguing correctly that the deflection of moving air, not a thermal direct circulation, explained the westerlies. **A. Defant** treated the mid-latitude cyclones in 1921 as large turbulent eddies exchanging heat between low and high latitudes, and **H. Jeffreys** argued in 1926 that without eddies the angular-momentum budget of the circulation could not be closed; the jet stream, met by high-flying aircraft in the Second World War, was analysed by the Chicago school of **C.-G. Rossby** and **E. Palmén** in 1947. **E. N. Lorenz**'s 1955 paper defined the available potential energy and the energy cycle of this lesson, and his 1967 monograph summarised the general circulation; his 1963 paper that founded chaos theory grew out of the same research programme. The eddy fluxes of heat and angular momentum were measured from upper-air networks in the late 1940s and the 1950s by **V. P. Starr** and his colleagues, and the annular-mode synthesis of the NAO, AO and SAM came from the teleconnection analyses of **J. M. Wallace** and **D. S. Gutzler** in 1981 and the empirical-orthogonal-function analyses of **D. W. J. Thompson** and **J. M. Wallace** in the late 1990s.
:::

The thermal wind that the jets embody is derived in [[atmospheric-dynamics/balanced-flow]], the Rossby waves and their momentum fluxes in [[atmospheric-dynamics/vorticity]], the boundary-layer friction that anchors the trades in [[atmospheric-dynamics/boundary-layer]], the Hadley-cell clouds and rain belts in [[atmospheric-dynamics/cloud-physics]] and [[meteorology/clouds-precipitation]], the cyclones of the storm tracks in [[meteorology/fronts-cyclones]], the monsoon in [[climate-system/variability]] and [[climate-change/observed-change]], the stratospheric vortex and its chemistry in [[atmospheric-chemistry/stratospheric-ozone]], and the oceanic overturning that shares the heat transport with the atmosphere in [[oceanography/overturning]].

::: quiz
The subtropical deserts of the world sit near $30^{\circ}$ latitude because
- [ ] the Coriolis force is too weak there for rain-bearing storms.
- [x] the Hadley circulation subsides there, and the subsiding air is dry and stable.
- [ ] the oceans are farthest from those latitudes.
- [ ] the jet streams block all clouds from them.
::: solution
Air that rose in the tropics loses its moisture as rain and spreads poleward aloft, descending near $25$–$30^{\circ}$: subsidence warms the air adiabatically, evaporates cloud, and caps the boundary layer with a strong inversion — the dry, clear, subsidence-capped atmosphere of the Sahara, the Sonoran and the Outback. The deserts are the Hadley cell's downdraft, which is also why their predicted poleward expansion is a cornerstone of subtropical drying projections.
:::
:::

::: summary
- The general circulation is three cells and two jet systems: a tropical Hadley engine that sets the rain belts and deserts, an eddy-driven Ferrel counter-cell, and a polar cell, with the subtropical and polar-front jets as their angular-momentum and thermal-wind expressions.
- Angular-momentum conservation from the equator would give $134\ \mathrm{m\,s^{-1}}$ at $30^{\circ}$; the observed $40\ \mathrm{m\,s^{-1}}$ measures the eddy torque that makes the mid-latitudes an eddy-dominated system.
- The atmosphere is a heat engine of under 1 per cent efficiency running on the latent-heat pipeline; without refuelling its winds would run down in about a week, and its available potential energy turns over in about a month.
- Mid-latitude heat transport is carried by Rossby-wave eddies, not by the Ferrel cell; the cell is the exhaust, not the engine.
- The annular modes (NAO/AO/SAM) are the free ringing of the eddy-jet system; sudden stratospheric warmings couple the polar vortex downward to surface cold outbreaks.
- The circulation is warming and shifting: the Hadley cell is widening, the storm tracks have moved poleward by a degree or two in the south, and part of the subtropical drying follows these shifts of the circulation.
:::

## Exercises

::: exercise Angular-momentum wind {level=1 check="58"}
Using $u = \Omega a\,\sin^{2}\phi/\cos\phi$ with $\Omega a = 465\ \mathrm{m\,s^{-1}}$, find the wind at $20^{\circ}$ that conservation from rest at the equator would give. (Enter to the nearest $\mathrm{m\,s^{-1}}$.)
::: solution
$u = 465\times\sin^{2}20^{\circ}/\cos20^{\circ} = 465\times0.117/0.940 = 58\ \mathrm{m\,s^{-1}}$. Even at $20^{\circ}$ the conservation law overshoots the observed upper-level wind by a factor of about three — the eddy drain is already at work in the subtropics.
:::
:::

::: exercise Engine efficiency {level=1 check="1"}
An atmosphere dissipating $2.4\ \mathrm{W\,m^{-2}}$ against $240\ \mathrm{W\,m^{-2}}$ of absorbed sunlight: find the efficiency in per cent. (Enter the number.)
::: solution
$\eta = 2.4/240 = 1$ per cent. The number is the reason the atmosphere's climate, not its power, is what matters: a one-per-cent engine running on a quarter of a kilowatt per square metre still keeps a water cycle running that rains about ten times as much water as all the rivers on Earth carry to the sea.
:::
:::

::: exercise Adjustment time {level=1 check="8.7"}
With kinetic energy $K = 1.5\times10^{6}\ \mathrm{J\,m^{-2}}$ and frictional dissipation $D = 2.0\ \mathrm{W\,m^{-2}}$, find the spin-down time $K/D$ in days. (Enter to one decimal.)
::: solution
$K/D = 1.5\times10^{6}/2.0 = 7.5\times10^{5}\ \mathrm{s} = 8.7\ \mathrm{days}$. Without the sun the winds would run down in about a week and a half; the circulation lives only because the conversion of available potential energy refuels it continuously.
:::
:::

::: exercise Angular-momentum loss {level=2 check="82"}
Air at $30\ ^\circ\mathrm{N}$ with $u = 40\ \mathrm{m\,s^{-1}}$: compute $M/M_0$ in per cent, where $M_0$ is the value conserved from rest at the equator ($a = 6.37\times10^{6}\ \mathrm{m}$, $\Omega a = 465\ \mathrm{m\,s^{-1}}$). (Enter the percentage.)
::: solution
$M_0 = 2.96\times10^{9}\ \mathrm{m^{2}\,s^{-1}}$; $M = 2.96\times10^{9}\times0.75 + 40\times6.37\times10^{6}\times0.866 = 2.22\times10^{9} + 0.22\times10^{9} = 2.44\times10^{9}$, so $M/M_0 = 82$ per cent. The missing 18 per cent is the time-integrated westward eddy torque — the momentum that built the westerlies by being taken away.
:::
:::

::: exercise Length of day {level=2 check="0.45"}
If the atmospheric angular momentum decreases by $3\times10^{25}\ \mathrm{kg\,m^{2}\,s^{-1}}$ between northern winter and northern summer, find the size of the change in the length of day in milliseconds ($I\Omega = 5.8\times10^{33}\ \mathrm{kg\,m^{2}\,s^{-1}}$). (Enter the magnitude to two decimals.)
::: solution
When the westerlies weaken, the atmosphere gives angular momentum back to the solid Earth, which spins faster: total conservation gives
$$
\Delta\mathrm{LOD} = -\,86{,}400\times\frac{3\times10^{25}}{5.8\times10^{33}} = -4.5\times10^{-4}\ \mathrm{s},
$$
a shortening of $0.45\ \mathrm{ms}$ — small, but routinely measured against atomic time, which keeps the books that the winds write.
:::
:::

::: exercise Heat transport {level=2 check="92"}
The atmosphere and ocean together transport $5\ \mathrm{PW}$ across $35\ ^\circ\mathrm{N}$, of which the atmosphere carries two thirds. If the atmospheric share were spread uniformly over the zonal band between $30^{\circ}$ and $40^{\circ}$ (area $2\pi a^{2}(\sin40^{\circ}-\sin30^{\circ})$), find the mean flux in $\mathrm{W\,m^{-2}}$. (Enter to the nearest integer.)
::: solution
Band area $= 2\pi\times(6.37\times10^{6})^{2}\times(0.643-0.500) = 3.64\times10^{13}\ \mathrm{m^{2}}$; atmospheric transport $= \tfrac{2}{3}\times5\times10^{15} = 3.33\times10^{15}\ \mathrm{W}$; mean flux $= 3.33\times10^{15}/(3.64\times10^{13}) = 92\ \mathrm{W\,m^{-2}}$. That is some fifty times the engine's dissipation, because the transport is the engine's **throughput**, not its work: the contrast between the $5\ \mathrm{PW}$ of heat crossing $35^{\circ}\mathrm{N}$ and the $2\ \mathrm{W\,m^{-2}}$ of frictional dissipation is the difference between what the engine moves and what it spends.
:::
:::

::: exercise Deriving the conservation-law wind {level=3 check="134"}
Derive $u(\phi) = \Omega a\,\sin^{2}\phi/\cos\phi$ from $M$ conservation for air starting at rest at the equator, and evaluate it at $30^{\circ}$ in $\mathrm{m\,s^{-1}}$. (Enter to the nearest integer.)
::: solution
$M = (\Omega a\cos\phi + u)a\cos\phi$ and $M_0 = \Omega a\cdot a$: setting equal and dividing by $a\cos\phi$, $\Omega a\cos\phi + u = \Omega a/\cos\phi$, so
$$
u = \Omega a\,\frac{1 - \cos^{2}\phi}{\cos\phi} = \Omega a\,\frac{\sin^{2}\phi}{\cos\phi} = 465\times\frac{0.25}{0.866} = 134\ \mathrm{m\,s^{-1}} .
$$
Three times the observed jet: the discrepancy is the integrated eddy torque, and the derivation is the cleanest demonstration that the mid-latitude atmosphere is dynamically dominated by its waves. The same bookkeeping, through Hide's theorem, is why equatorial westerlies that rotate faster than the planet — on Venus, Jupiter and Saturn, and in the westerly phase of the Earth's quasi-biennial oscillation — cannot be made by an axisymmetric circulation and require eddies or waves to pump angular momentum up the gradient.
:::
:::

::: exercise Carnot and the real engine {level=3 check="18"}
The atmosphere's engine works between a surface at $300\ \mathrm{K}$ and a radiating level at $250\ \mathrm{K}$, and dissipates $2.4\ \mathrm{W\,m^{-2}}$ against $80\ \mathrm{W\,m^{-2}}$ of latent-heat throughput. Find the fraction of the Carnot limit the engine achieves, in per cent. (Enter to the nearest integer.)
::: solution
Carnot: $\eta_C = (300-250)/300 = 16.7$ per cent; actual: $2.4/80 = 3.0$ per cent; ratio $= 3.0/16.7 = 18$ per cent of the ideal — and only about $6$ per cent if the absorbed sunlight is taken as the input, so the answer depends on which flux is counted as the fuel. Part of the shortfall is the irreversibility of the moist processes themselves: falling rain, evaporation into unsaturated air and mixing waste much of the potential work. The deeper point is Lorenz's: the engine's efficiency is not what limits weather — its **intermittency** is. The conversion of available potential energy is concentrated in a few storms a month in each storm track, and the statistics of that intermittency, not the mean efficiency, are what climate change alters and what forecast models must get right.
:::
:::
