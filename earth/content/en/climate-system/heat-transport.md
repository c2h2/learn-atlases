Near the equator the Earth absorbs about $60\ \mathrm{W\,m^{-2}}$ more radiation than it emits at the top of the atmosphere; near the poles it emits about $100\ \mathrm{W\,m^{-2}}$ more than it absorbs. The surplus of the tropics — some $270$ terawatts for every degree of latitude near the equator — is the fuel of the climate engine. Atmosphere and ocean together move $5$–$6\ \mathrm{PW}$ ($1\ \mathrm{PW} = 10^{15}\ \mathrm{W}$) from low to high latitudes in each hemisphere, nearly three hundred times the power consumption of human civilisation, and without that conveyor the tropics would be much hotter and the poles unrecognisably colder. How this transport is accomplished — by which carriers, at which latitudes, in which seasons, and how much of it the ocean does — is among the best-measured parts of the climate system: we can draw the budget to within ten per cent or so from satellites, weather analyses and ships. How it will shift this century is much less certain.

## The observed budget

::: definition The structure of the poleward energy transport {#def-transport-budget}
The northward transport of energy by atmosphere and ocean together, summed over each latitude circle, is small at the equator (about $0.2\ \mathrm{PW}$ northward), grows towards both poles to $5$–$6\ \mathrm{PW}$ near $35^{\circ}$ in each hemisphere, where the radiation budget changes from surplus to deficit, and falls to zero at the poles. It is nearly the same in both hemispheres. The division between the carriers changes with latitude. At $35^{\circ}$ the atmosphere carries most of it, about $78$ per cent in the north and $92$ per cent in the south (Trenberth and Caron, 2001), and it is strongest in winter, when the temperature contrast is greatest. The ocean carries about as much as the atmosphere, or more, only between the equator and about $17\ ^\circ\mathrm{N}$. It is most important in the North Atlantic, where the western boundary current and the overturning together move about $1.3\ \mathrm{PW}$ northward across $25\ ^\circ\mathrm{N}$. The classical compilation of these numbers is the life's work of **Abraham Oort** and **José Peixoto**, who evaluated the radiosonde and ship observations of the 1950s to the 1980s; today the total is checked against the CERES radiation budget from 2000 onward.
:::

::: widget plot
f: 15*sin(pi*x/180)*cos(pi*x/180)^2
x: -90, 90
y: -6.5, 6.5
labels: F\ (\text{PW})
caption: Schematic annual-mean northward energy transport by atmosphere and ocean against latitude (negative values mean southward), drawn as $F = 15\sin\phi\cos^2\phi\ \mathrm{PW}$. The transport is zero at the equator, reaches $5.8\ \mathrm{PW}$ at $35^\circ$ in both hemispheres and vanishes at the poles. This simple curve follows from a planet that gains most at the equator and loses most at the poles; the observed transport comes surprisingly close to it, although the two hemispheres differ so much in their continents and oceans. The slope of the curve shows where energy is taken up and where it is given off: up to $35^\circ$ the flow grows, because the belt below still has a surplus; poleward of $35^\circ$ it is delivered, mostly to the middle latitudes and only to a small part to the polar caps.
:::

::: example A diffusive estimate of the atmospheric transport {#ex-diffusive}
Parameterise the atmospheric transport of sensible heat by eddy diffusion with an effective diffusivity $D = 1\times10^{6}\ \mathrm{m^{2}\,s^{-1}}$ acting through an effective depth $H = 5\ \mathrm{km}$ ($\rho c_p = 1206\ \mathrm{J\,m^{-3}\,K^{-1}}$) on a mean meridional temperature gradient $|\mathrm{d}T/\mathrm{d}y| = 6\times10^{-6}\ \mathrm{K\,m^{-1}}$ ($6\ \mathrm{K}$ per $1000\ \mathrm{km}$). Find the transport across the latitude circle at $30^{\circ}$.
::: solution
The flux per unit area is $\rho c_p D\,|\mathrm{d}T/\mathrm{d}y| = 1206\times10^{6}\times6\times10^{-6} = 7.2\ \mathrm{W\,m^{-2}}$, and across the band of circumference $2\pi a\cos30^{\circ} = 3.5\times10^{7}\ \mathrm{m}$ and depth $H$,
$$
F = 7.2 \times (3.5\times10^{7}\times5\times10^{3}) = 1.3\times10^{15}\ \mathrm{W} = 1.3\ \mathrm{PW}.
$$
This is the right order of magnitude. The observed $4$–$5\ \mathrm{PW}$ of the atmosphere at this latitude need more, $D \sim (2$–$3)\times10^{6}\ \mathrm{m^{2}\,s^{-1}}$ together with the latent heat, which this estimate leaves out. Such a diffusivity is $10^{11}$ times that of molecular diffusion in air, and it is the quantitative signature of the **eddies**: the transport is done by weather systems a thousand kilometres across with winds of tens of metres per second. The diffusive closure works remarkably well in mid-latitudes and fails in the tropics, where the transport is controlled by the overturning cells — the same division of labour the circulation itself shows.
:::
:::

## How the atmosphere carries heat: storms and moisture

::: definition Moist static energy and the transient eddy flux {#def-mse}
The quantity the storms transport is the **moist static energy**
$$
M = c_p T + L_v q + g z ,
$$
sensible heat, latent heat, and potential energy; a surface parcel at $300\ \mathrm{K}$ carrying $16\ \mathrm{g\,kg^{-1}}$ of vapour holds $M \approx 3.4\times10^{5}\ \mathrm{J\,kg^{-1}}$, of which the latent term is $12$ per cent and the sensible $88$ per cent. But what counts for the transport is not the total, only the *difference* between the air flowing poleward and the air flowing back. Because warm air is so much moister than cold air, the eddy flux of latent heat is comparable to the sensible flux. The poleward transport is dominated by **transient eddies**: warm, moist air flows poleward on the eastern side of a cyclone and cold, dry air equatorward on its western side, so that the covariance $\overline{v'M'}$ is poleward and large. The energetic bookkeeping is Lorenz's: heating the warm tropics and cooling the cold high latitudes generates available potential energy, which is converted to the kinetic energy of the eddies at about $2\ \mathrm{W\,m^{-2}}$ averaged over the globe and is finally lost to friction. In the tropics the mean overturning does the work: the **Hadley circulation** carries energy poleward in its upper branch. Most of the water vapour that crosses the middle latitudes travels in **atmospheric rivers** — filaments of strong vapour flux, thousands of kilometres long and a few hundred wide, along the cold fronts of cyclones. With a typical flux of $500\ \mathrm{kg\,m^{-1}\,s^{-1}}$ across a width of $850\ \mathrm{km}$, one of them moves about $4\times10^{8}\ \mathrm{kg}$ of vapour per second, twice the mass flow of the Amazon. They bring a large part of the rain of west coasts in middle latitudes and many of the extreme floods there.
:::

::: example An atmospheric river's cargo {#ex-ar}
A strong atmospheric river with a water-vapour flux of $800\ \mathrm{kg\,m^{-1}\,s^{-1}}$ and a width of $500\ \mathrm{km}$ makes landfall. Over $24\ \mathrm{h}$, $12$ per cent of its vapour falls as rain on a mountain catchment of $30{,}000\ \mathrm{km^{2}}$. Find the basin-mean rainfall and compare it with the catchment's mean annual total of $800\ \mathrm{mm}$.
::: solution
The moisture inflow is $800\times5\times10^{5} = 4.0\times10^{8}\ \mathrm{kg\,s^{-1}}$; twelve per cent of it is $4.8\times10^{7}\ \mathrm{kg\,s^{-1}}$, and over $24\ \mathrm{h}$ and $3\times10^{10}\ \mathrm{m^{2}}$,
$$
P = \frac{4.8\times10^{7}\times86{,}400}{3\times10^{10}\times1000} = 0.14\ \mathrm{m} .
$$
About $140\ \mathrm{mm}$ in one day is a sixth of the annual total. The estimate explains why California's Sierra Nevada, central Chile and New Zealand's Southern Alps receive a large part of their annual water — in California a third to a half — on a small number of atmospheric-river days, and why a storm track that shifts a few degrees of latitude with climate change can re-time an entire region's water supply.
:::
:::

## The ocean's share


::: definition Wind-driven gyres and the overturning {#def-ocean-transport}
The ocean carries its energy in two ways. The **subtropical gyres** export heat poleward in western boundary currents — the Gulf Stream, Kuroshio, Agulhas, Brazil, East Australian — whose inertial and wind-driven dynamics concentrate the transport into narrow, fast jets; the **overturning circulations** carry heat because the water flowing poleward near the surface is warmer than the water returning at depth, most consequentially in the Atlantic meridional overturning circulation (AMOC), which takes warm, salty water north at the surface in the upper $1\ \mathrm{km}$, releases $50$–$100\ \mathrm{W\,m^{-2}}$ of heat to the North Atlantic westerlies as it flows northeast, sinks as North Atlantic Deep Water, and returns slowly south. The two are not independent: the wind-driven subtropical cell delivers the upper-limb water that the overturning then processes, and the Agulhas leakage around South Africa sets the salt supply. The ocean's transport also crosses the equator: about $0.4\ \mathrm{PW}$ net flows northward, thanks to the Atlantic, whose overturning carries heat northward even in the South Atlantic. This makes the Northern Hemisphere slightly warmer than the Southern. The atmosphere carries about $0.2\ \mathrm{PW}$ of it back southward, and for this the intertropical convergence zone (ITCZ) must lie in the hemisphere **from which** the atmosphere exports energy — which is why it sits, on average, a few degrees north of the equator.
:::

::: example The Gulf Stream's heat bill {#ex-gulfstream}
The Florida Current at $27\ ^\circ\mathrm{N}$ carries $30\ \mathrm{Sv}$ ($3\times10^{7}\ \mathrm{m^{3}\,s^{-1}}$) with a mean temperature of $20\ ^\circ\mathrm{C}$; the same amount of water returns southward across the rest of the section, partly near the surface and partly at depth, with a mean temperature of $10\ ^\circ\mathrm{C}$. Estimate the heat flux, and the area of Europe it could keep warm at $50\ \mathrm{W\,m^{-2}}$.
::: solution
With $\rho c_p = 4\times10^{6}\ \mathrm{J\,m^{-3}\,K^{-1}}$,
$$
F = \rho c_p\, Q\, \Delta T = 4\times10^{6}\times3\times10^{7}\times10 = 1.2\times10^{15}\ \mathrm{W} = 1.2\ \mathrm{PW}.
$$
At $50\ \mathrm{W\,m^{-2}}$ that would heat $2.4\times10^{13}\ \mathrm{m^{2}}$, more than twice the area of the whole continent. The old textbook claim that the Gulf Stream alone makes Europe mild is nevertheless an overstatement. Any west coast under prevailing westerlies has mild winters, because the wind brings in the heat that the ocean stored in summer, and the Rocky Mountains bend the airflow so that it reaches Europe from the south-west (Seager and others, 2002). The heat carried by the ocean comes on top of this and is most important in northern Europe and over the Nordic Seas. This is why a slowdown of the AMOC is watched as a regional risk even as the globe warms.
:::
:::

## The energy framework: why the rain belts sit where they do

::: proposition The column energy constraint and the ITCZ {#prop-itcz}
In the annual mean the energy budget of every atmospheric column closes: the net energy input — the net downward radiation at the top of the atmosphere, $R_{\mathrm{TOA}}$, minus the net downward energy flux at the surface, $F_{\mathrm{sfc}}$ — must equal the divergence of the energy transport, $R_{\mathrm{TOA}} - F_{\mathrm{sfc}} = \nabla\cdot\mathbf{F}$. The tropical overturning exports energy from the place where the air rises, so the rising branch, and with it the ITCZ, lies near the **energy flux equator**, the latitude where the atmosphere's northward transport changes sign. This is the **energy framework**: the mean position of the ITCZ follows, to a good approximation, from the energy budget of the two hemispheres and not from the details of convection. Two predictions follow, and both are observed. First, the ITCZ lies in the hemisphere that receives the larger energy input, and the atmosphere exports energy from there across the equator into the other. Second, the atmosphere compensates for what the ocean does. At present the radiation budget at the top of the atmosphere requires a total of only about $0.2\ \mathrm{PW}$ northward across the equator; the ocean carries about $0.4$ northward, so the atmosphere carries about $0.2$ southward, and the ITCZ lies north of the equator. The framework does not say how much it rains in a given place, and models with similar energy budgets can still disagree about that.
:::

::: example Where does the ITCZ go when the north cools? {#ex-itcz-shift}
Suppose a perturbation (aerosol from a northern volcano, or a larger extent of sea ice and ice sheets) changes the Northern Hemisphere's net top-of-atmosphere radiation by $-2\ \mathrm{W\,m^{-2}}$ over the hemisphere ($2.6\times10^{14}\ \mathrm{m^{2}}$). Estimate the required change in cross-equatorial energy transport, and explain which way the ITCZ moves and how far, if it shifts by about $3^{\circ}$ of latitude per petawatt.
::: solution
The perturbation removes $2\times2.6\times10^{14} = 5\times10^{14}\ \mathrm{W} = 0.5\ \mathrm{PW}$ from the Northern Hemisphere. If nothing else changed, $0.5\ \mathrm{PW}$ more would have to flow northward across the equator. In the atmosphere this is done by the upper branch of the Hadley circulation, so the rising branch, and with it the ITCZ, moves **southward**, into the hemisphere that is now relatively warmer and has to export energy. The shift is about $3\times0.5 = 1.5^{\circ}$, or $170\ \mathrm{km}$. This is an upper estimate: the cooled hemisphere also radiates less to space, and the ocean may take over part of the transport. A shift of one or two degrees sounds small, but at the edge of the rain belt, in the Sahel for instance, it decides between a good and a failed rainy season. Palaeoclimate records show such southward shifts in the cold phases of the last ice age, when the North Atlantic was cold.
:::
:::

::: warning What is transported is energy and not just warmth, the Gulf Stream is not Europe's central heating, and a warmer world does not simply transport more
Five errors. **"The atmosphere transports heat" is shorthand for energy**: storms carry moist static energy, and the latent part — the water, not the warmth — is about half the cargo of the mid-latitude eddies; a model that gets humidity wrong gets the energy transport wrong. **The Gulf Stream is not Europe's radiator**: the mild European winter is mainly due to the westerlies blowing off an ocean that has stored the summer's heat. Shutting down the AMOC in models cools northern and western Europe by several kelvin, which is serious, but it does not turn Europe into Labrador. **The annual mean hides the seasons**: in winter a hemisphere's atmospheric transport is far larger than in summer, and the Hadley circulation consists mainly of one large cell that carries energy from the summer into the winter hemisphere. **The ocean's "share" is not a fixed fraction**: it is largest in the tropics and small in high latitudes, and when the transport of one carrier changes, the other partly **compensates** — the two are one coupled machine, not two competing firms. **And a warming world does not simply transport more energy**: moister air carries more latent heat poleward, but the temperature contrast near the surface weakens because the Arctic warms fastest, so the sensible transport decreases, and the two changes largely offset each other. A more robust signal is a **poleward expansion** of the dry zones and of the southern storm track ([[climate-change/observed-change]]).
:::

::: history
That the winds must carry heat poleward was clear to Halley and Hadley; how, became clear only in the twentieth century. **Albert Defant** in 1921 treated the cyclones of middle latitudes as a large-scale turbulence that mixes heat. **Harold Jeffreys** in 1926 and, after the Second World War, **Victor Starr**'s group and **C. H. B. Priestley** (1949) showed that the eddies do most of the transport outside the tropics, and **Edward Lorenz** gave the energy cycle its modern form in 1955. The observational monument of the field is **José Peixoto** and **Abraham Oort**'s evaluation of decades of radiosonde and ship reports, summarised in their 1992 *Physics of Climate*. **Thomas Vonder Haar** and Oort in 1973 were the first to derive the ocean's share from satellite data, as the difference between the total and the atmospheric transport. The oceanic side was measured directly by the **WOCE** hydrographic sections of the 1990s, and the satellite-era CERES radiation budget (since 2000) checks the whole system from above. The energy framework for the ITCZ — that the rain belt shifts so that the atmosphere exports energy toward the cooler hemisphere — was established in model experiments by **Sarah Kang**, **Isaac Held**, **Dargan Frierson** and **Ming Zhao** in 2008, and was confirmed with observations of the seasonal cycle by **Aaron Donohoe** and colleagues in 2013.
:::

The storms that do the transporting are the cyclones of [[meteorology/fronts-cyclones]] and their energy source is the available potential energy of [[atmospheric-dynamics/general-circulation]]; the moist static energy they carry is defined in [[atmospheric-dynamics/boundary-layer]] and its condensation in [[atmospheric-dynamics/cloud-physics]]; the ocean currents named here are in [[oceanography/wind-driven]] and [[oceanography/overturning]]; the water they deliver is quantified in [[climate-system/hydrological-cycle]]; the AMOC's past collapses are in [[palaeoclimate/abrupt-change]]; and the future shifts of the storm tracks in [[climate-change/projections]] and [[climate-change/impacts]].

::: quiz
In the annual mean, the atmosphere's poleward energy transport is dominated by
- [ ] the mean meridional cells (Hadley, Ferrel, polar).
- [x] transient eddies — the cyclones and anticyclones of the storm tracks.
- [ ] radiative diffusion of infrared photons.
- [ ] the ocean's western boundary currents.
::: solution
In the extratropics, transient eddies carry the overwhelming majority of the energy flux; the mean meridional cells dominate only in the tropics. Radiative diffusion of photons is negligible for meridional transport, and the ocean carries only about a quarter of the total or less at $35^{\circ}$, where the transport peaks. The question is a reminder that "the general circulation" of the energy budget is mostly **not** the zonal-mean circulation.
:::
:::

::: summary
- Atmosphere and ocean move 5–6 PW poleward in each hemisphere, with the peak near 35° — nearly three hundred times human power use. There the atmosphere carries three quarters or more; the ocean matters most in the tropics.
- The extratropical transport is done by transient eddies carrying moist static energy; the tropical transport by the overturning cells; the diffusive closure works in mid-latitudes and fails in the tropics.
- The ocean's transport is concentrated in western boundary currents and the overturning, and in the Atlantic is directed northward even across the equator.
- Atmospheric rivers are the mid-latitude delivery trucks: a typical one carries about twice the Amazon's water flow.
- The energy framework — the atmosphere's column energy budget — explains the ITCZ's mean position north of the equator and its shifts towards the warmer hemisphere.
- In a warming world the latent transport grows and the sensible transport shrinks; the more robust signal is a poleward expansion of the dry zones and of the southern storm track.
:::

## Exercises

::: exercise Flux per unit area {level=1 check="7"}
With eddy diffusivity $D = 10^{6}\ \mathrm{m^{2}\,s^{-1}}$, $\rho c_p = 1206\ \mathrm{J\,m^{-3}\,K^{-1}}$ and a temperature gradient of $6\ \mathrm{K}$ per $1000\ \mathrm{km}$, find the diffusive energy flux in $\mathrm{W\,m^{-2}}$. (Enter to the nearest integer.)
::: solution
$F = \rho c_p D\,|\mathrm{d}T/\mathrm{d}y| = 1206\times10^{6}\times6\times10^{-6} = 7\ \mathrm{W\,m^{-2}}$. A few watts per square metre of area-averaged flux integrated over a hemisphere's band is petawatts — the bridge between the watts-per-square-metre of the radiation budget and the petawatts of the transport.
:::
:::

::: exercise Moist static energy {level=1 check="342"}
Find $M = c_p T + L_v q$ in $\mathrm{kJ\,kg^{-1}}$ for air at $300\ \mathrm{K}$ with $q = 16\ \mathrm{g\,kg^{-1}}$. (Enter to the nearest unit.)
::: solution
$M = 1005\times300 + 2.5\times10^{6}\times0.016 = 301.5 + 40 = 342\ \mathrm{kJ\,kg^{-1}}$. The latent term is $12$ per cent of the total here and shrinks towards the poles, where cold air holds little vapour — and it is exactly this contrast that makes the poleward transport of latent heat so effective.
:::
:::

::: exercise Residence time of atmospheric water {level=1 check="8"}
Global precipitation is $566{,}000\ \mathrm{km^{3}\,yr^{-1}}$ and the atmospheric water content $12{,}900\ \mathrm{km^{3}}$. Find the residence time in days, to the nearest integer. (Enter the number.)
::: solution
$\tau = 12{,}900/566{,}000\times365 = 8.3\ \mathrm{days}$. The atmosphere holds about eight days of rain. The vapour must therefore be replaced by evaporation every week or so, and the latent heat it carries must be transported within that time: vapour that evaporates in the subtropics condenses on average only a thousand kilometres or so away, not on the other side of the globe.
:::
:::

::: exercise Gulf Stream heat flux {level=2 check="1.8"}
The Kuroshio at $30\ ^\circ\mathrm{N}$ carries $45\ \mathrm{Sv}$ with a $10\ \mathrm{K}$ anomaly relative to its surroundings. Find the heat transport in PW ($\rho c_p = 4\times10^{6}\ \mathrm{J\,m^{-3}\,K^{-1}}$). (Enter to one decimal.)
::: solution
$F = 4\times10^{6}\times4.5\times10^{7}\times10 = 1.8\times10^{15}\ \mathrm{W} = 1.8\ \mathrm{PW}$. This overestimates the net transport of the North Pacific, which is well below $1\ \mathrm{PW}$: most of the Kuroshio's water returns in the warm upper layers of the gyre, so that the temperature difference between the flow out and the flow back is much smaller than $10\ \mathrm{K}$. The Atlantic transports more than the Pacific, because part of its return flow is cold and deep.
:::
:::

::: exercise Cross-equatorial bookkeeping {level=2 check="0.4"}
The atmosphere transports $0.2\ \mathrm{PW}$ **southward** across the equator in the annual mean while the total cross-equatorial energy transport required by the radiation asymmetry is $0.2\ \mathrm{PW}$ **northward**. What must the ocean carry, and in which direction? (Enter the magnitude in PW.)
::: solution
The ocean must carry $0.4\ \mathrm{PW}$ northward — the required total plus the atmosphere's southward deficit. This is the observed situation: the atmosphere and ocean transport energy in **opposite** directions across the equator. Because the ocean, mainly the Atlantic, carries more than the radiation budget requires, the atmosphere has to bring some of it back, and the ITCZ lies north of the equator.
:::
:::

::: exercise Storm-track energy {level=2 check="3.1"}
A mid-latitude cyclone lives 6 days and converts available potential energy at a mean rate of $2\ \mathrm{W\,m^{-2}}$ over $3\times10^{6}\ \mathrm{km^{2}}$. Find its total energy consumption in units of $10^{18}\ \mathrm{J}$. (Enter to one decimal.)
::: solution
$E = 2\times3\times10^{12}\times6\times86{,}400 = 3.1\times10^{18}\ \mathrm{J}$ — some forty per cent of the United Kingdom's annual energy use, spent by one storm in six days. The comparison is the honest scale of the atmosphere's engine: individual weather systems run on energy flows comparable to nations' budgets, which is why forecasting them is scientifically hard but energetically trivial, and controlling them, hopeless.
:::
:::

::: exercise Deriving the diffusive closure {level=3 check="1.3"}
Starting from $F_y = -\rho c_p D\,\partial \bar T/\partial y$ for the eddy flux of a well-mixed tracer, write the total transport across a latitude circle of effective depth $H$ and show that $F = 2\pi a \cos\phi\, H\, \rho c_p D\,|\partial\bar T/\partial y|$. Evaluate at $30^{\circ}$ with $D=10^{6}\ \mathrm{m^{2}\,s^{-1}}$, $H=5\ \mathrm{km}$, gradient $6\ \mathrm{K}$ per $1000\ \mathrm{km}$, in PW. (Enter to one decimal.)
::: solution
The flux per unit area is $\rho c_p D|\partial\bar T/\partial y| = 7.2\ \mathrm{W\,m^{-2}}$; the cross-section is the band's circumference times the depth, $2\pi a\cos30^{\circ}\times H = 3.5\times10^{7}\times5\times10^{3} = 1.8\times10^{11}\ \mathrm{m^{2}}$, so
$$
F = 7.2\times1.8\times10^{11} = 1.3\times10^{15}\ \mathrm{W} = 1.3\ \mathrm{PW}.
$$
The closure's physics is that transient eddies behave like molecules at planetary scale, mixing heat down its gradient. It fails in the tropics, where the temperature gradient is small and yet energy is transported: there the overturning circulation does the work, not diffusion, and the energy framework of the ITCZ takes its place.
:::
:::

::: exercise The energy-limited circulation {level=3 check="10"}
Over a convective belt of $4\times10^{7}\ \mathrm{km^{2}}$ ($10^{\circ}$ of latitude around the globe) the atmospheric column gains $50\ \mathrm{W\,m^{-2}}$ net from radiation and surface fluxes. The Hadley circulation exports this energy; the moist static energy of its upper branch exceeds that of its lower branch by $\Delta M = 2\times10^{4}\ \mathrm{J\,kg^{-1}}$. Find the total mass flux of the overturning in units of $10^{10}\ \mathrm{kg\,s^{-1}}$. (Enter the number.)
::: solution
The power to export is $50\times4\times10^{13} = 2.0\times10^{15}\ \mathrm{W}$, so the mass flux is
$$
\Psi = \frac{2.0\times10^{15}}{2\times10^{4}} = 1.0\times10^{11}\ \mathrm{kg\,s^{-1}},
$$
the same order as the Hadley mass streamfunction in reanalyses, $1$–$2\times10^{11}\ \mathrm{kg\,s^{-1}}$ in the winter cell ([[atmospheric-dynamics/general-circulation]]). The real lesson is the energy-limited logic: the strength of the circulation is the energy it must carry divided by $\Delta M$, the energy each kilogram exports. $\Delta M$ is a small difference between large numbers, because the upper branch is dry but high and the lower branch moist but low. In a warming world it grows, as the tropopause rises, and a given export then needs less mass flux; this is one reason why models expect the Hadley circulation to weaken somewhat, at least in the Northern Hemisphere, while its edges move poleward.
:::
:::
