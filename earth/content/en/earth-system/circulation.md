Between $20^\circ\mathrm{S}$ and $20^\circ\mathrm{N}$ the top of the atmosphere gains about $50\ \mathrm{W\,m^{-2}}$ more than it loses; near the poles it loses about $100\ \mathrm{W\,m^{-2}}$ more than it gains (annual means from the CERES satellite instruments). If nothing moved, each latitude would have to radiate away exactly the sunlight it absorbs: the tropics would be some tens of degrees hotter and the polar regions many tens of degrees colder than they are. Something does move. Satellites, ships, moored current meters and drifting floats show that in each hemisphere the atmosphere and the ocean together carry between $5$ and $6$ petawatts from the low latitudes towards the pole. A petawatt is $10^{15}\ \mathrm{W}$, so this is about three hundred times the power that the whole of human civilisation uses.

This chapter is about why that export happens, why it takes the forms it does — trade winds and westerlies, five great subtropical gyres, a global overturning loop — and why the same circulation that gives you the trade winds also sets where the deserts, the fishing grounds and the rainforests are. Two ideas organise everything. The first is **rotation**: the Earth turns underneath the moving air and water, and the Coriolis effect that results constrains large-scale motion into a few allowed patterns. The second is that the atmosphere and the ocean are both thin layers of fluid that obey the same equations, are driven by the same imbalance, and exchange heat, water and momentum all the time.

## The imbalance to be fixed

::: definition Meridional heat transport {#def-mht}
The **meridional (north–south) heat transport** $F(\phi)$ is the total energy per unit time crossing the latitude circle at $\phi$ northwards, in watts (usually petawatts, $\mathrm{PW} = 10^{15}\ \mathrm{W}$). In a steady climate a belt of latitude with a radiation surplus must export it, so more energy leaves on the poleward side than enters on the equatorward side:
$$
\text{radiation surplus} = \frac{1}{2\pi a\cos\phi}\frac{\mathrm{d}F}{\mathrm{d}y},
$$
where the surplus is in $\mathrm{W\,m^{-2}}$, $y = a\phi$ is distance northwards and $a$ the Earth's radius.
:::

The annual-mean net radiation at the top of the atmosphere is positive between the equator and about $35$–$40^\circ$ latitude and negative beyond, with a maximum surplus of about $+60\ \mathrm{W\,m^{-2}}$ near the equator and a deficit of about $-100\ \mathrm{W\,m^{-2}}$ over the polar regions (larger still in winter). Integrating the surplus from the equator outwards gives the transport required at each latitude. It peaks where the surplus changes sign, near $35^\circ$ in both hemispheres, at $5$ to $6\ \mathrm{PW}$ (Trenberth & Caron, 2001, and later estimates from CERES).

The atmosphere and the ocean divide the job unevenly, and the division is the most interesting fact in the chapter.

- Across $30^\circ\mathrm{N}$ the atmosphere carries about $4.2\ \mathrm{PW}$ and the ocean about $1.4\ \mathrm{PW}$: the atmosphere does three quarters of the work, and beyond $45^\circ$ nearly all of it.
- In the deep tropics the **ocean** carries as much as the atmosphere or more. Across the equator it carries about $0.4\ \mathrm{PW}$ northwards, while the atmosphere carries about $0.2\ \mathrm{PW}$ *southwards*, so the ocean's contribution is larger than the total.
- The reason is the way each fluid moves heat. The tropical Hadley cell carries moist warm air towards the equator at low level and dry air away from it aloft; the two branches hold almost the same total energy, so a huge mass flow exports rather little heat. The ocean's shallow tropical overturning, by contrast, exchanges very warm surface water for much cooler water from below. In the subtropics the ocean gives up its heat, mostly by evaporation, and the storms of middle latitudes carry it on towards the pole. It is a genuine handover.

::: widget plot
f: (415 - 243*sin(x*pi/180)^2)*(1-0.294) - 239
x: -90, 90
y: -140, 80
hlines: 0
caption: A crude annual-mean radiation imbalance at the top of the atmosphere against latitude: absorbed sunlight (using the annual-mean insolation $415 - 243\sin^2\phi\ \mathrm{W\,m^{-2}}$ and $\alpha = 0.294$) minus the observed global-mean outgoing longwave radiation of $239\ \mathrm{W\,m^{-2}}$, taken as the same everywhere. The curve crosses zero near $\pm 34^\circ$: everything equatorward of that has energy to spare and everything poleward of it has a debt. The atmosphere and ocean between them move between $5$ and $6\ \mathrm{PW}$ in each hemisphere to pay it. The real CERES curve is not smooth — deserts and cloud bands break the symmetry — but the shape is the shape of the problem the circulation has to solve.
:::

## Rotation decides the shape

::: definition The Coriolis parameter {#def-coriolis}
In a frame rotating with the Earth, a parcel moving with velocity $\mathbf{u}$ experiences an apparent acceleration $-2\boldsymbol{\Omega}\times\mathbf{u}$, where $\Omega = 7.292\times10^{-5}\ \mathrm{s^{-1}}$. Its horizontal effect is governed by the **Coriolis parameter**

$$
f = 2\Omega\sin\phi,
$$

which is $1.03\times10^{-4}\ \mathrm{s^{-1}}$ at $45^\circ$ and $0$ at the equator. The **Rossby number** $\mathrm{Ro} = U/(fL)$ compares the two accelerations: for large, slow flows $\mathrm{Ro} \ll 1$ and rotation dominates; for small, fast ones it does not.
:::

::: proposition Geostrophic balance {#prop-geostrophic}
For horizontal flow with $\mathrm{Ro} \ll 1$, friction negligible and no significant acceleration, the pressure gradient force and the Coriolis force balance. For a pressure that varies only northwards this gives the **geostrophic wind**, directed eastwards with speed

$$
u_g = -\frac{1}{f\rho}\frac{\partial p}{\partial y},
$$

and in general a wind of speed $|\nabla_h p|/(|f|\rho)$ parallel to the isobars, with low pressure to its left in the northern hemisphere and to its right in the southern.
:::

::: proof
Write the horizontal momentum equation on a rotating Earth, neglecting friction and the parcel's own acceleration:
$$
0 = -\frac{1}{\rho}\nabla_h p - f\,\mathbf{k}\times\mathbf{u}.
$$
With $\mathbf{u} = (u, v)$, $x$ eastward and $y$ northward, $\mathbf{k}\times\mathbf{u} = (-v, u)$, so the two components are $fv = (1/\rho)\,\partial p/\partial x$ and $fu = -(1/\rho)\,\partial p/\partial y$. For a purely north–south pressure gradient, $v = 0$ and $u = -(1/f\rho)\,\partial p/\partial y$: the wind runs east–west across the gradient, not down it. In the north $f > 0$, so if $p$ decreases northwards then $u > 0$: the wind blows towards the east and low pressure lies to its left. In the south $f < 0$ and the directions are reversed. Turning the axes gives the same result for a gradient in any other direction.
:::

::: example How fast is the geostrophic wind? {#ex-geostrophic}
Pressure falls by $5\ \mathrm{hPa}$ over $500\ \mathrm{km}$ northwards. Find the geostrophic wind at $15^\circ$, $45^\circ$ and $60^\circ$ latitude, taking $\rho = 1.2\ \mathrm{kg\,m^{-3}}$.
::: solution
With $|\partial p/\partial y| = 500\ \mathrm{Pa}/5\times10^{5}\ \mathrm{m} = 1.0\times10^{-3}\ \mathrm{Pa\,m^{-1}}$ and $f = 1.458\times10^{-4}\sin\phi$,

$$
u_g = \frac{1.0\times10^{-3}}{1.2\times1.458\times10^{-4}\sin\phi} = \frac{5.72}{\sin\phi}\ \mathrm{m\,s^{-1}},
$$

giving $22\ \mathrm{m\,s^{-1}}$ at $15^\circ$, $8.1\ \mathrm{m\,s^{-1}}$ at $45^\circ$ and $6.6\ \mathrm{m\,s^{-1}}$ at $60^\circ$. The same pressure difference goes with a much stronger wind in the tropics, where $f$ is small. Very close to the equator there is too little rotation to organise a swirl at all, which is one reason tropical cyclones never form within about $5^\circ$ of the equator. The $1/\sin\phi$ blow-up at $\phi \to 0$ is a warning that the geostrophic approximation fails there, not a prediction of infinite wind.
:::
:::

::: proposition The thermal wind {#prop-thermalwind}
If the temperature varies horizontally, the geostrophic wind must change with height:

$$
\frac{\partial \mathbf{v}_g}{\partial z} = \frac{g}{f\,T}\,\mathbf{k}\times\nabla_h T .
$$

So a **west-to-east jet sits above a strong north–south temperature contrast**, with the warm air to its right in the northern hemisphere, and the jet strengthens with height as far up as the contrast persists.
:::

::: proof
With the gas law $\rho = p/RT$ the eastward component of the geostrophic relation is $f u_g = -RT\,\partial\ln p/\partial y$, and hydrostatic balance is $\partial\ln p/\partial z = -g/(RT)$. Differentiate the first with respect to $z$, noting that $f$ is independent of height, and use the second:
$$
f\frac{\partial u_g}{\partial z} = -RT\frac{\partial}{\partial y}\left(-\frac{g}{RT}\right) - R\frac{\partial T}{\partial z}\frac{\partial \ln p}{\partial y} = -\frac{g}{T}\frac{\partial T}{\partial y} + \frac{f u_g}{T}\frac{\partial T}{\partial z} .
$$
The last term only reflects the change of $T$ with height. It is about a tenth of the other for typical jets, and it vanishes exactly if pressure is used as the vertical coordinate, so it is dropped. Treating the other component in the same way,
$$
\frac{\partial v_g}{\partial z} = \frac{g}{fT}\frac{\partial T}{\partial x}, \qquad
\frac{\partial u_g}{\partial z} = -\frac{g}{fT}\frac{\partial T}{\partial y},
$$
which is the vector form stated. The physical content is simple: the thickness between two pressure surfaces is proportional to the mean temperature, so a warm–cold contrast makes the pressure surfaces tilt more steeply with height, and a wind that balances them at one level must blow harder at the next.
:::

::: example The jet stream, from a temperature contrast {#ex-jet}
Take a $25\ \mathrm{K}$ temperature difference across $3000\ \mathrm{km}$ in the mid-latitude troposphere, and a scale height $H = 7\ \mathrm{km}$. Estimate the jet-stream speed at the tropopause, assuming the wind is weak at $850\ \mathrm{hPa}$.
::: solution
Integrating the thermal wind relation over a layer of thickness $H$ and taking $T = 250\ \mathrm{K}$,

$$
\Delta u_g \approx \frac{gH}{fT}\frac{\Delta T}{\Delta y} = \frac{9.81\times7000}{1.03\times10^{-4}\times250}\times\frac{25}{3\times10^{6}} = 22\ \mathrm{m\,s^{-1}} .
$$

That is the right order for the mean westerly jet, which is observed at $30$–$50\ \mathrm{m\,s^{-1}}$ and reaches $100\ \mathrm{m\,s^{-1}}$ in extreme cases. The estimate is low because the real contrast is not spread evenly over $3000\ \mathrm{km}$ but concentrated in a narrower frontal zone, and the jet is the maximum above that zone. The important conclusion is structural: **the jet stream is a direct consequence of the equator-to-pole temperature contrast**, so anything that reduces the contrast through the depth of the troposphere must weaken the jet. How the jet and the eddies that feed on it maintain one another is the theme of [[atmospheric-dynamics/vorticity]].
:::
:::

## The atmospheric general circulation

::: definition The three-cell model {#def-cells}
The time-mean meridional circulation of one hemisphere is described by three cells: the **Hadley cell**, rising near the thermal equator and sinking near $30^\circ$, extending to about $15\ \mathrm{km}$; the **polar cell**, shallow and weak, sinking over the pole; and between them the indirect **Ferrel cell**, in which cold air rises and warm air sinks: it is driven by the storms and appears only in the average over them, and it is not a heat engine of its own.
:::

The Hadley cell is the only one of these that can be understood from a few numbers. Air rising in the intertropical convergence zone (ITCZ) carries angular momentum upwards. Because the Earth rotates, air at the equator at rest relative to the ground moves eastward at $\Omega a = 465\ \mathrm{m\,s^{-1}}$; as it moves poleward at $10$–$15\ \mathrm{km}$ height it tends to conserve angular momentum and so accelerates eastward relative to the ground, forming the subtropical jet, with mean speeds of $40$–$70\ \mathrm{m\,s^{-1}}$ in winter. By the time the air has sunk at $30^\circ$ it has lost most of its water (it fell as rain in the tropics), and sinking warms it and dries it further in relative humidity, which is why almost every great desert on Earth lies between $20^\circ$ and $35^\circ$: the Sahara, the Arabian, the Thar, the Sonoran, the Kalahari, the Australian interior, and, with the help of a cold ocean current and the rain shadow of the Andes, the Atacama, the driest place on Earth outside Antarctica.

::: example How far does the Hadley cell reach? {#ex-hadley}
Angular momentum is conserved for air moving poleward from the equator at $15\ \mathrm{km}$ height. At what latitude would its eastward speed reach $80\ \mathrm{m\,s^{-1}}$?
::: solution
The angular momentum per unit mass about the rotation axis is $M = (u + \Omega a\cos\phi)\,a\cos\phi$, where $a\cos\phi$ is the distance from the axis. Conserving $M$ between the origin $\phi_0$ (where $u = u_0$) and the latitude $\phi$ gives

$$
u(\phi) = (u_0 + \Omega a\cos\phi_0)\,\frac{\cos\phi_0}{\cos\phi} - \Omega a\cos\phi .
$$

Air that leaves the equator at $15\ \mathrm{km}$ with $u_0 = 0$ therefore has $u = \Omega a(\sec\phi - \cos\phi)$. Setting $u = 80\ \mathrm{m\,s^{-1}}$ with $\Omega a = 465\ \mathrm{m\,s^{-1}}$:

$$
\sec\phi - \cos\phi = 0.172 \quad\Longrightarrow\quad \phi = 23^\circ .
$$

The subtropical jet core is observed at about $30^\circ$ and the desert belt at $20^\circ$–$35^\circ$, so angular momentum alone already gives roughly the right latitude. George Hadley's argument of 1735 was put into its modern form, with the energy balance added, by Isaac Held and Arthur Hou in 1980. Note that the formula without friction keeps growing (at $30^\circ$ it gives $134\ \mathrm{m\,s^{-1}}$ and at $40^\circ$ $250\ \mathrm{m\,s^{-1}}$), so the real atmosphere must be doing something else. Such a strong jet is unstable: it breaks up into mid-latitude eddies, which carry westerly momentum out of the subtropics *towards the poles*, and this limits both the speed of the jet and the extent of the cell. The real winter cell reaches about $30^\circ$; the summer cell is much weaker, and the whole system shifts with the seasons. Its edges have moved poleward since about 1980, by a few tenths of a degree of latitude per decade, with consequences for the storm tracks and the dry zones ([[climate-change/observed-change]]).
:::
:::

::: warning The Coriolis effect does not decide which way your bath drains
The Rossby number for a bathtub is enormous: with $U \sim 0.5\ \mathrm{m\,s^{-1}}$ and $L \sim 0.1\ \mathrm{m}$ at $f = 10^{-4}\ \mathrm{s^{-1}}$, $\mathrm{Ro} \sim 5\times10^4$. The direction of a draining vortex is set by the shape of the basin and the way it was filled; the effect of the Earth's rotation shows up only in a carefully controlled laboratory tank in which the water has been left to settle for a day or more. Rotation matters when $L \gtrsim 100\ \mathrm{km}$ in the atmosphere (winds of $10\ \mathrm{m\,s^{-1}}$) and $L \gtrsim 1\ \mathrm{km}$ in the ocean (currents of $0.1\ \mathrm{m\,s^{-1}}$) — which is why it governs weather systems, currents and the shape of gyres, and not sinks.
:::

## The ocean: wind-driven and then density-driven

::: definition Ekman transport {#def-ekman}
Wind blowing steadily on the sea surface drives a surface layer of thickness $\sim 50$–$100\ \mathrm{m}$ in which the current turns with depth (the **Ekman spiral**). The net transport integrated over the layer is

$$
\mathbf{M}_E = \frac{\boldsymbol{\tau}\times\mathbf{k}}{\rho f},
$$

where $\boldsymbol{\tau}$ is the wind stress and $\mathbf{k}$ the upward unit vector. It has magnitude $\tau/(\rho|f|)$ and is directed $90^\circ$ to the right of the wind in the northern hemisphere and $90^\circ$ to the left in the southern, where $f$ is negative.
:::

::: proof
In steady flow of uniform density the horizontal momentum balance in the surface layer is friction against Coriolis: $f\,\mathbf{k}\times\mathbf{u} = (1/\rho)\,\partial\boldsymbol{\tau}/\partial z$. Integrating from the base of the layer (where the stress vanishes) to the surface (where it equals the wind stress $\boldsymbol{\tau}$) gives $f\,\mathbf{k}\times\mathbf{M}_E = \boldsymbol{\tau}/\rho$. Crossing both sides with $\mathbf{k}$ and using $\mathbf{k}\times(\mathbf{k}\times\mathbf{M}) = -\mathbf{M}$ yields $-f\mathbf{M}_E = \mathbf{k}\times\boldsymbol{\tau}/\rho$, that is $\mathbf{M}_E = \boldsymbol{\tau}\times\mathbf{k}/(\rho f)$, which is perpendicular to the stress. The result does not depend on how the friction varies with depth; only the shape of the spiral does. It does assume a steady wind and no horizontal pressure gradient, so near western boundary currents and in strong fronts it is only approximate.
:::

::: example Upwelling off a west coast {#ex-upwelling}
A steady southerly wind (blowing from the south, towards the equator) of $5.3\ \mathrm{m\,s^{-1}}$ acts along the coast of Peru at $15^\circ\mathrm{S}$. Take a drag coefficient $C_D = 1.5\times10^{-3}$ and $\rho_a = 1.2\ \mathrm{kg\,m^{-3}}$. Find the Ekman transport and the upwelling velocity if the water that replaces it rises over a strip $100\ \mathrm{km}$ wide.
::: solution
The wind stress is $\tau = \rho_a C_D U^2 = 1.2\times1.5\times10^{-3}\times5.3^2 = 0.05\ \mathrm{Pa}$, a typical mean value for this coast. With $|f| = 3.77\times10^{-5}\ \mathrm{s^{-1}}$ at $15^\circ$,

$$
M_E = \frac{\tau}{\rho |f|} = \frac{0.05}{1025\times3.77\times10^{-5}} = 1.29\ \mathrm{m^2\,s^{-1}},
$$

that is, $1.29\ \mathrm{m^3\,s^{-1}}$ for each metre of coast. In the southern hemisphere the transport is to the left of the wind, which here means to the west, offshore. The water that leaves must be replaced from below, so

$$
w \approx \frac{M_E}{W} = \frac{1.29}{1\times10^{5}} = 1.3\times10^{-5}\ \mathrm{m\,s^{-1}} = 1.1\ \mathrm{m\,day^{-1}} .
$$

That is the right size for coastal upwelling, and it is why the Peru, Benguela, Canary and California current systems support the world's great fisheries: $1\ \mathrm{m\,day^{-1}}$ of cold, nitrate-rich water rising along hundreds of kilometres of coast fertilises the surface layer. The same Ekman physics, applied to the open ocean between the trade winds and the westerlies, piles up water in the middle of the subtropical gyres and so drives them.
:::
:::

Over the subtropics the turning effect (the curl) of the wind stress drives a slow flow towards the equator across almost the whole width of an ocean basin (the **Sverdrup balance**). That water must return in a narrow, fast western boundary current: the Gulf Stream, the Kuroshio, the Agulhas, the Brazil Current. This is why gyres are asymmetric: the western boundary currents are about $100\ \mathrm{km}$ wide and $1$–$2\ \mathrm{m\,s^{-1}}$ fast, while their eastern counterparts (the California, Canary and Benguela currents) are broad, slow and associated with upwelling.

::: definition Thermohaline circulation {#def-thc}
The **meridional overturning circulation** (MOC) is the global circulation in the vertical plane: surface water becomes dense enough to sink in the North Atlantic (the Labrador and Nordic seas) and around Antarctica, spreads through the basins at depth, and returns to the surface, partly in the Southern Ocean, where strong westerly winds draw it up, and partly by slow mixing in the Indian and Pacific oceans. The part driven by differences of temperature and salinity is called the **thermohaline circulation**, but winds and tides supply the energy that keeps the whole loop going. Its strength is measured in **sverdrups**, $1\ \mathrm{Sv} = 10^{6}\ \mathrm{m^3\,s^{-1}}$.
:::

::: example What does the MOC carry? {#ex-moc}
The RAPID-MOCHA array at $26.5^\circ\mathrm{N}$ in the Atlantic, in operation since 2004, measures a mean overturning of about $17\ \mathrm{Sv}$. If the water flowing north in the upper $1000\ \mathrm{m}$ is on average $15\ ^\circ\mathrm{C}$ warmer than the deep water flowing south, estimate the heat transport. What fraction of the global ocean does $20\ \mathrm{Sv}$ of deep-water formation renew per year, and what does that imply for the age of deep water?
::: solution
Heat transport $Q = \rho c_p \Psi \Delta T$:

$$
Q = 1025\ \mathrm{kg\,m^{-3}}\times 3990\ \mathrm{J\,kg^{-1}\,K^{-1}}\times 1.7\times10^{7}\ \mathrm{m^3\,s^{-1}}\times 15\ \mathrm{K} = 1.04\times10^{15}\ \mathrm{W} = 1.0\ \mathrm{PW}.
$$

The array itself gives about $1.2\ \mathrm{PW}$; part of the difference is carried by the horizontal gyre. For the flushing time, $20\ \mathrm{Sv} = 6.3\times10^{5}\ \mathrm{km^3\,yr^{-1}}$, against a global ocean volume of $1.335\times10^{9}\ \mathrm{km^3}$:

$$
\tau = \frac{1.335\times10^{9}}{6.3\times10^{5}} = 2100\ \mathrm{yr}.
$$

Adding the water that sinks around Antarctica, another $20\ \mathrm{Sv}$ or so, brings this down to about a thousand years. Radiocarbon in dissolved carbon gives ages of about $1000$ to $2000$ years for the deep Pacific, the oldest water in the ocean. The agreement is only to within a factor of two, but it is satisfying: the first number comes from measured currents and the second from the decay of $^{14}\mathrm{C}$. It also tells you the timescale on which the deep ocean responds to a change at the surface — centuries, not decades.
:::
:::

::: widget plot
f: 1e-3/(2*7.292e-5*sin(x*pi/180)*1.2)
x: 1, 89
y: 0, 60
caption: Geostrophic wind speed for a fixed pressure gradient of $10^{-3}\ \mathrm{Pa\,m^{-1}}$ against latitude, since $u_g \propto 1/f \propto 1/\sin\phi$. The Coriolis parameter falls towards the equator, so the same pressure difference goes with ever stronger winds. The curve runs off the top of the figure below about $5^\circ$ — the geostrophic approximation is failing, which is exactly why the tropics are treated with their own dynamics ([[atmospheric-dynamics/general-circulation]]) and why tropical cyclones cannot form at the equator.
:::

::: quiz
Why does the ocean carry a large share of the poleward heat transport in the deep tropics, but only a quarter of it across $30^\circ\mathrm{N}$?
- [ ] Because the ocean is denser and therefore always carries more.
- [x] Because the two branches of the Hadley cell carry almost equal amounts of energy in opposite directions, so it exports little heat for its size, whereas in middle latitudes storms make the atmosphere very efficient.
- [ ] Because the ocean cannot cross the equator.
- [ ] Because the Coriolis parameter is smaller in the atmosphere.
::: solution
The Hadley cell moves an enormous mass of air, but the moist air flowing equatorward near the ground and the dry, high air flowing poleward aloft hold nearly the same total energy, so the net export is small. The ocean's shallow overturning exchanges water at $25$–$28\ ^\circ\mathrm{C}$ for water many degrees cooler, and so it carries as much as the atmosphere or more. Farther poleward the ocean loses its heat to the air, and travelling storms, which send warm moist air poleward and cold dry air equatorward, take over.
:::
:::

::: warning "The Gulf Stream makes Britain warm" is half right, and the other half is wrong
It is true that the North Atlantic Current, the extension of the Gulf Stream, carries heat north and that the north-eastern Atlantic is warmer than any other ocean at its latitude. It is not true that Britain's mild climate is explained by this alone, so that without it Britain would be like Labrador. Model experiments in which the Atlantic overturning is switched off cool north-west Europe by several degrees, in some by $3$–$8\ ^\circ\mathrm{C}$. That is large, but smaller than the difference of $10\ ^\circ\mathrm{C}$ or more between London and Labrador. Most of that difference exists because Britain lies downwind of an ocean, which stores summer heat and gives it back in winter, whereas Labrador lies downwind of a cold continent. The related claim that the overturning could "collapse abruptly and plunge Europe into a new ice age" is not supported either. AR6 judges it *very likely* that the overturning will weaken during this century, and has *medium confidence* that it will not collapse abruptly before 2100; some later studies rate the risk higher. Even a full collapse would cool the region severely but not bring back the ice sheets.
:::

::: history
The question of why winds blow as they do is more than three centuries old. Edmond Halley (Halley) proposed in 1686 that the trade winds are a return flow to the rising air of the tropics; George Hadley (Hadley) added the Earth's rotation in 1735 and so explained why they blow from the east, and the cell that bears his name is the oldest dynamical model of the atmosphere. Gaspard-Gustave Coriolis (Coriolis) derived the deflecting force in rotating systems in 1835; Christoph Buys Ballot (Buys Ballot) stated in 1857 the rule that links wind and pressure ("with your back to the wind in the northern hemisphere, low pressure is on the left"). Fridtjof Nansen (Nansen) watched the ice around the *Fram* drift to the right of the wind in 1893–1896 and put the puzzle to Vilhelm Bjerknes (Bjerknes) in Stockholm, who handed it to his student Vagn Walfrid Ekman (Ekman); Ekman solved it in his thesis of 1902 with the spiral that carries his name. Bjerknes's 1904 paper, which argued that weather could be forecast by solving equations, and the polar-front theory that his group at Bergen developed from 1918 gave meteorology its conceptual machinery. Carl-Gustaf Rossby (Rossby) explained the planetary waves of the westerlies in 1939, and Jule Charney (Charney) showed in 1947 that a westerly current fed by a temperature contrast is unstable, which is why the mid-latitude atmosphere is a machine for making storms. Henry Stommel (Stommel) explained the asymmetry of the ocean gyres in 1948 by the change of $f$ with latitude, and Wallace Broecker (Broecker) popularised the image of the overturning as a great conveyor belt in 1987; since 2004 the RAPID-MOCHA array has measured its Atlantic branch directly.
:::

## Where this leads

Heat transport is the subject of [[earth-system/energy-balance]] in one direction and of [[climate-system/heat-transport]] in the other: the former asks what the imbalance is, the latter how the circulation answers it and how the answer might change. The ocean's role in taking up our heat and carbon is developed in [[oceanography/wind-driven]] and [[earth-system/carbon-cycle]]; the dynamics of the cells, jets and waves sketched here are treated properly in [[atmospheric-dynamics/equations-of-motion]], [[atmospheric-dynamics/balanced-flow]] and [[atmospheric-dynamics/vorticity]]. The water these circulations move is the subject of the next chapter.

::: summary
- The top of the atmosphere gains $\sim 50\ \mathrm{W\,m^{-2}}$ in the tropics and loses $\sim 100\ \mathrm{W\,m^{-2}}$ near the poles; in each hemisphere the atmosphere and ocean between them export $5$–$6\ \mathrm{PW}$ poleward, with a peak near $35^\circ$.
- Rotation dominates large-scale motion: the Rossby number decides, and for weather systems it is $\sim 0.1$. Geostrophy makes the wind run along isobars, with a speed $\propto 1/f$.
- The thermal wind makes jets: a $25\ \mathrm{K}$ contrast over $3000\ \mathrm{km}$ gives a $22\ \mathrm{m\,s^{-1}}$ jet, so the jet stream is the temperature contrast expressed as wind.
- Angular-momentum conservation puts the subtropical jet and the desert belt at about $30^\circ$; the Hadley cell's edge has moved poleward by a few tenths of a degree per decade in the satellite record.
- Ekman transport, $\mathbf{M}_E = \boldsymbol{\tau}\times\mathbf{k}/(\rho f)$, is perpendicular to the wind; it drives coastal upwelling of about $1\ \mathrm{m\,day^{-1}}$ and hence the great fisheries.
- The Atlantic overturning carries about $17\ \mathrm{Sv}$ and more than $1\ \mathrm{PW}$; the rate at which deep water forms implies a ventilation time of one to two thousand years, in rough agreement with the radiocarbon age of deep water.
:::

## Exercises

::: exercise The Coriolis parameter {level=1 check="1.32e-4"}
Compute $f$ at $65^\circ\mathrm{N}$.
::: solution
$f = 2\times7.292\times10^{-5}\times\sin 65^\circ = 1.458\times10^{-4}\times0.9063 = 1.32\times10^{-4}\ \mathrm{s^{-1}}$.
:::
:::

::: exercise Geostrophic wind {level=1 check="5.6"}
Pressure falls $3\ \mathrm{hPa}$ per $400\ \mathrm{km}$ eastward at $50^\circ\mathrm{N}$. Find the geostrophic wind speed ($\rho = 1.2\ \mathrm{kg\,m^{-3}}$).
::: solution
$\partial p/\partial x = 300/4\times10^{5} = 7.5\times10^{-4}\ \mathrm{Pa\,m^{-1}}$, $f = 1.117\times10^{-4}\ \mathrm{s^{-1}}$, so
$$
v_g = \frac{7.5\times10^{-4}}{1.2\times1.117\times10^{-4}} = 5.6\ \mathrm{m\,s^{-1}}.
$$
The wind blows at right angles to the pressure gradient. Pressure is low in the east, and the wind keeps low pressure on its left, so it blows from the north towards the south.
:::
:::

::: exercise Rossby number {level=1 check="0.09"}
A $10\ \mathrm{m\,s^{-1}}$ wind around a $1000\ \mathrm{km}$ low at $50^\circ\mathrm{N}$. Find the Rossby number and say whether rotation matters.
::: solution
$\mathrm{Ro} = U/(fL) = 10/(1.117\times10^{-4}\times10^{6}) = 0.090$. With $\mathrm{Ro} \ll 1$, rotation dominates and the flow is nearly geostrophic — which is why, above the friction layer, the winds follow the isobars so closely.
:::
:::

::: exercise Ekman transport {level=2 check="0.95"}
A wind stress of $0.1\ \mathrm{Pa}$ blows over the ocean at $45^\circ\mathrm{N}$. Find the Ekman transport in $\mathrm{m^2\,s^{-1}}$ ($\rho = 1025\ \mathrm{kg\,m^{-3}}$).
::: solution
$M_E = \tau/(\rho f) = 0.1/(1025\times1.03\times10^{-4}) = 0.95\ \mathrm{m^2\,s^{-1}}$, that is $0.95\ \mathrm{m^3\,s^{-1}}$ for each metre of width, directed $90^\circ$ to the right of the wind.
:::
:::

::: exercise Angular momentum and the trade winds {level=2}
Air starting at $30^\circ$ with zero zonal wind relative to the ground, moves equatorward conserving angular momentum. Find its zonal wind at $10^\circ$. Is it easterly or westerly?
::: solution
Using $u = (u_0 + \Omega a\cos\phi_0)\cos\phi_0/\cos\phi - \Omega a\cos\phi$ with $u_0 = 0$, $\phi_0 = 30^\circ$, $\phi = 10^\circ$:
$$
u = 465\left(\frac{0.866^2}{0.985} - 0.985\right) = 465(0.762 - 0.985) = -104\ \mathrm{m\,s^{-1}}.
$$
Negative means westward relative to the ground: air moving equatorward from the subtropics is left behind by the faster-rotating tropics, which is the sense of the trade winds. The observed easterlies are far weaker ($10\ \mathrm{m\,s^{-1}}$) because friction with the surface constantly gives the air eastward momentum.
:::
:::

::: exercise Heat carried by a current {level=2 check="3.3"}
The Gulf Stream at $35^\circ\mathrm{N}$ carries about $80\ \mathrm{Sv}$. Suppose that all this water returned southward $10\ ^\circ\mathrm{C}$ cooler. Find the heat transport in $\mathrm{PW}$, and compare it with the $1.2\ \mathrm{PW}$ that the whole North Atlantic actually carries.
::: solution
$Q = \rho c_p \Psi\Delta T = 1025\times3990\times8\times10^{7}\times10 = 3.3\times10^{15}\ \mathrm{W} = 3.3\ \mathrm{PW}$, nearly three times the observed value. The assumption must therefore be wrong for most of the water. About $60\ \mathrm{Sv}$ of the Gulf Stream simply circulates in the gyre and comes back only a little cooler, so it carries little net heat; the $17\ \mathrm{Sv}$ or so that sinks and returns at depth, some $15\ ^\circ\mathrm{C}$ colder, does most of the work. The size of a current says little about its heat transport until you know the temperature of the return flow.
:::
:::

::: exercise The handover between the fluids {level=2}
Across $30^\circ\mathrm{N}$ the atmosphere transports $4.2\ \mathrm{PW}$ and the ocean $1.4\ \mathrm{PW}$ northward. The belt between $30^\circ\mathrm{N}$ and $60^\circ\mathrm{N}$ has a radiation *deficit* averaging $28\ \mathrm{W\,m^{-2}}$. How much heat must cross $60^\circ\mathrm{N}$? (Belt area: $2\pi a^2[\sin 60^\circ - \sin 30^\circ]$.)
::: solution
Belt area $= 2\pi(6.371\times10^{6})^2(0.866 - 0.5) = 2.55\times10^{14}\times0.366 = 9.3\times10^{13}\ \mathrm{m^2}$. The deficit is $28\times9.3\times10^{13} = 2.6\ \mathrm{PW}$, and it must be covered by the difference between what enters and what leaves, $F(30^\circ\mathrm{N}) - F(60^\circ\mathrm{N})$. With $F(30^\circ\mathrm{N}) = 5.6\ \mathrm{PW}$, this requires $F(60^\circ\mathrm{N}) = 3.0\ \mathrm{PW}$, close to the observed value. Almost all of it is carried by the atmosphere, because little ocean is left at that latitude, and it is what keeps the polar cap, where the deficit is about $100\ \mathrm{W\,m^{-2}}$, from growing far colder.
:::
:::

::: exercise Upwelling and the nutrient supply {level=3}
Using [[#ex-upwelling]], take $w = 1.1\ \mathrm{m\,day^{-1}}$ over a $100\ \mathrm{km}$-wide upwelling zone. The rising water contains $20\ \mathrm{mmol\,m^{-3}}$ of nitrate, all of which is used up at the surface. Find the nitrate supply rate, and the primary production it could support if Redfield stoichiometry applies ($\mathrm{C}:\mathrm{N} = 106:16$).
::: solution
Water volume supplied per second per metre of coast: $M_E = 1.29\ \mathrm{m^2\,s^{-1}}$. Nitrate supply per metre of coast:
$$
1.29\ \mathrm{m^2\,s^{-1}}\times20\ \mathrm{mmol\,m^{-3}} = 25.8\ \mathrm{mmol\,m^{-1}\,s^{-1}} .
$$

Per unit area of the upwelling zone this is $w\times[\mathrm{NO_3}] = 1.29\times10^{-5}\ \mathrm{m\,s^{-1}}\times20 = 2.6\times10^{-4}\ \mathrm{mmol\,m^{-2}\,s^{-1}} = 22\ \mathrm{mmol\,N\,m^{-2}\,d^{-1}}$. With $\mathrm{C}:\mathrm{N} = 106{:}16$ the carbon fixed is $22\times106/16 = 146\ \mathrm{mmol\,C\,m^{-2}\,d^{-1}} = 1.75\ \mathrm{g\,C\,m^{-2}\,d^{-1}}$.

That is four to five times the global ocean mean ($0.3$–$0.4\ \mathrm{g\,C\,m^{-2}\,d^{-1}}$) and typical of what is observed in eastern boundary upwelling systems. It is why these systems, which cover about one per cent of the ocean surface, yield around a fifth of the world's marine fish catch. How they will respond to warming is uncertain: a warmer surface layer is harder to mix and may receive fewer nutrients, while stronger coastal winds may bring up more ([[oceanography/productivity]]).
:::
:::

::: exercise A diffusive closure {level=3}
A common toy model of heat transport treats storms as a diffusion that moves heat down the temperature gradient: per unit length of latitude circle, $F' = -\rho c_p K D\,\mathrm{d}\bar T/\mathrm{d}y$. Take a total transport of $6\ \mathrm{PW}$ at $35^\circ\mathrm{N}$ and a meridional temperature gradient of $1.2\ \mathrm{K}$ per degree of latitude, and estimate the eddy diffusivity $K$ (in $\mathrm{m^2\,s^{-1}}$), supposing for simplicity that all the transport occurs in an atmospheric layer of depth $D = 10\ \mathrm{km}$ and density $\rho = 1\ \mathrm{kg\,m^{-3}}$.
::: solution
The gradient in SI units is $1.2\ \mathrm{K}$ per $111\ \mathrm{km} = 1.08\times10^{-5}\ \mathrm{K\,m^{-1}}$. The transport per unit length of latitude circle is $F/(2\pi a\cos\phi) = 6\times10^{15}/(2\pi\times6.371\times10^{6}\times0.819) = 1.83\times10^{8}\ \mathrm{W\,m^{-1}}$. With $D = 10^{4}\ \mathrm{m}$ and $c_p = 1004\ \mathrm{J\,kg^{-1}\,K^{-1}}$,
$$
K = \frac{1.83\times10^{8}}{1\times1004\times10^{4}\times1.08\times10^{-5}} = 1.7\times10^{6}\ \mathrm{m^2\,s^{-1}} .
$$
That is the standard result: the diffusivity needed is of the order of $10^{6}\ \mathrm{m^2\,s^{-1}}$. It is some $10^{11}$ times the molecular value ($2\times10^{-5}\ \mathrm{m^2\,s^{-1}}$) but comparable with what large atmospheric eddies achieve (velocity times mixing length, $u'\ell \approx 10\ \mathrm{m\,s^{-1}}\times2\times10^{5}\ \mathrm{m} = 2\times10^{6}\ \mathrm{m^2\,s^{-1}}$). The closure therefore says something true — the storms are the mixing agent — and leaves something out: a constant $K$ cannot represent how the storms themselves change when the temperature contrast or the moisture of the air changes, so it must be used with care for a different climate.
:::
:::

::: exercise A warmer world, a weaker contrast {level=3}
Arctic amplification reduces the equator-to-pole surface temperature contrast. If $\Delta T$ across $3000\ \mathrm{km}$ falls from $25\ \mathrm{K}$ to $21\ \mathrm{K}$, what does the thermal-wind estimate of [[#ex-jet]] give for the jet speed, and what three observed changes would you expect to follow?
::: solution
The jet scales linearly with the contrast, so $22\times(21/25) = 18.7\ \mathrm{m\,s^{-1}}$ against $22\ \mathrm{m\,s^{-1}}$: a $16\%$ weakening. Changes one would expect, each of which is being tested against observations: (i) weaker mean westerlies, and weather systems that travel more slowly across the Atlantic and Pacific; (ii) less energy available to winter storms, which draw on the contrast; (iii) more persistent weather patterns, since blocking may be favoured when the mean flow is weak — the physical idea behind the still contested link between Arctic amplification and mid-latitude extremes. Note that the surface contrast is not the whole story. The jet depends on the contrast through the whole depth of the troposphere, and in its upper part greenhouse warming is strongest over the tropics, so that the contrast there *increases*. The two effects pull against each other: one tends to weaken the jet and the other to strengthen it and shift it poleward, and model estimates of its future trend remain divided.
:::
:::
