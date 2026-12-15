In 1906 Richard Oldham (Oldham), who had spent his career with the Geological Survey of India, compared the records that large earthquakes had left on seismographs around the world. Waves that had passed close to the centre of the Earth arrived *later* than they should have. Oldham recognised what this meant: the interior must contain a distinct core, through which the waves travel more slowly than through the rock around it. Twenty years later Harold Jeffreys (Jeffreys) showed that the core must be liquid: the Earth as a whole yields to the tides more than it could if the core were as rigid as the mantle. In 1936 the Danish seismologist Inge Lehmann (Lehmann) found weak waves where a purely liquid core should have left silence, and proposed a smaller inner core inside the liquid one; it later proved to be solid.

Everything we know of the deep Earth comes from that chain of timing measurements, refined over a century into a model — the Preliminary Reference Earth Model, PREM — in which velocity and density are tabulated from the surface to the centre. This chapter is about what the solid Earth is made of, how we know, and how a body that is, on seismic timescales, rigid rock and metal nevertheless rearranges its whole surface every few hundred million years.

## Reading the interior with waves

::: definition Seismic velocities and elastic moduli {#def-moduli}
In a uniform elastic solid, waves travel at speeds set by two moduli and the density:
$$
V_P = \sqrt{\frac{K + \tfrac{4}{3}\mu}{\rho}}, \qquad V_S = \sqrt{\frac{\mu}{\rho}},
$$
where $K$ is the incompressibility (bulk modulus) and $\mu$ the rigidity. $V_P$ is the speed of the compressional (P) wave, $V_S$ that of the shear (S) wave. Their ratio depends only on the ratio of the moduli: $V_P/V_S = \sqrt{K/\mu + 4/3}$.
:::

::: proposition The outer core is liquid {#prop-liquidcore}
Across the core–mantle boundary $V_S$ falls from $7.26\ \mathrm{km\,s^{-1}}$ to zero. Since $V_S = 0$ requires $\mu = 0$, and only a fluid (on the period of the wave) has zero rigidity, the outer core is liquid. At the same boundary the density jumps by nearly $80\%$, while the incompressibility hardly changes: $K \approx 656\ \mathrm{GPa}$ just above, $643\ \mathrm{GPa}$ just below. The boundary is therefore not the melting of one substance but a change from one substance to another.
:::

::: proof
$V_S = \sqrt{\mu/\rho}$ is zero only if $\mu = 0$; a material of zero rigidity cannot support a static shear stress, which is the definition of a fluid. Compute $K$ on either side from $K = \rho(V_P^2 - \tfrac{4}{3}V_S^2)$: above, $\rho = 5570\ \mathrm{kg\,m^{-3}}$, $V_P = 13.72$, $V_S = 7.26\ \mathrm{km\,s^{-1}}$ gives $K = 657\ \mathrm{GPa}$; below, $\rho = 9900\ \mathrm{kg\,m^{-3}}$, $V_P = 8.06$, $V_S = 0$ gives $K = 643\ \mathrm{GPa}$. The density, by contrast, jumps from $5.57$ to $9.90\ \mathrm{g\,cm^{-3}}$. When one substance melts or changes its crystal structure, its density changes by a few per cent, and melting makes it *less* dense. A jump of $78\%$ to a denser liquid is possible only if the material itself is different: silicate rock above, liquid iron below. (That $K$ comes out nearly equal on the two sides is a coincidence; it means that the fall in $V_P$ is due to the higher density and the loss of rigidity.) The boundary is the mark of the great chemical division of the Earth, the event that made the planet layered ([[earth-system/planet-earth]]).
:::

| Depth | Layer | $V_P$ $\mathrm{km\,s^{-1}}$ | $V_S$ $\mathrm{km\,s^{-1}}$ | $\rho$ $\mathrm{g\,cm^{-3}}$ |
|---|---|---|---|---|
| 0–24 | Crust (global average) | 5.8–6.8 | 3.2–3.9 | 2.6–2.9 |
| 24–400 | Upper mantle (olivine) | 8.0–8.9 | 4.4–4.8 | 3.4–3.5 |
| 400–670 | Transition zone (wadsleyite, ringwoodite) | 9.1–10.3 | 4.9–5.6 | 3.7–4.0 |
| 670–2891 | Lower mantle (bridgmanite + ferropericlase) | 10.8–13.7 | 5.9–7.3 | 4.4–5.6 |
| 2891–5150 | Outer core (Fe–Ni–light element) | 8.1–10.4 | 0 | 9.9–12.2 |
| 5150–6371 | Inner core (Fe–Ni) | 11.0–11.3 | 3.5–3.7 | 12.8–13.1 |

(PREM values at the top and bottom of each layer. Velocities and densities generally rise within a layer because of compression. PREM puts the two discontinuities of the mantle at 400 and 670 km; later work has moved them to about 410 and 660 km.)

::: definition Discontinuities: phase versus composition {#def-discontinuities}
The **Mohorovičić discontinuity** (the Moho, 5–70 km) is a compositional boundary between crustal rocks and peridotite, discovered in 1909 when P waves from an earthquake in Croatia were seen to arrive in two groups. The **410-km** and **660-km** discontinuities are phase boundaries in the same rock: olivine collapses first to wadsleyite (density rises about $6\%$) and then, near 520 km, to ringwoodite, which at 660 km breaks down to bridgmanite plus ferropericlase. The **core–mantle boundary** (2891 km) is compositional, rock against metal; the **inner-core boundary** (5150 km) is a phase boundary, liquid against solid iron alloy.
:::

The distinction matters. A compositional boundary moves only when the material itself moves; a phase boundary shifts with temperature, because the two phases have different entropies and volumes. How far it shifts is given by the Clapeyron relation, and the sign of the slope lets seismologists *see* cold slabs sinking into the transition zone.

::: widget plot
f: sqrt(x + 4/3)
x: 0.3, 6
y: 1.3, 2.7
caption: The velocity ratio $V_P/V_S = \sqrt{K/\mu + 4/3}$ as a function of the ratio $K/\mu$. Ordinary crustal rocks sit at $K/\mu \approx 1.5$–$2$, giving $V_P/V_S \approx 1.7$–$1.8$; the base of the lower mantle, at $K/\mu = 2.2$, gives $1.89$. Melt weakens $\mu$ much more than $K$, so both ratios rise: a rock with $1\%$ of melt shows a drop of several per cent in $V_S$ and a rise of several hundredths in $V_P/V_S$. This single ratio is one of the most useful numbers in the search for magma bodies, hydrothermal systems and reservoirs, and it is why $V_S$ sections find melt better than $V_P$ sections.
:::

::: example Where do the discontinuities bend? {#ex-clapeyron}
The 410-km discontinuity has Clapeyron slope $\gamma = \mathrm{d}P/\mathrm{d}T \approx +3\ \mathrm{MPa\,K^{-1}}$; the 660-km discontinuity has $\gamma \approx -2.5\ \mathrm{MPa\,K^{-1}}$. By how much does each move in a slab $200\ \mathrm{K}$ colder than its surroundings ($\rho g \approx 3.5\times10^{4}\ \mathrm{Pa\,m^{-1}}$)?
::: solution
A temperature anomaly $\Delta T$ shifts the boundary by a pressure $\Delta P = \gamma\Delta T$, which corresponds to a depth change
$$
\Delta z = \frac{\gamma\,\Delta T}{\rho g}.
$$
For the 410 with $\Delta T = -200\ \mathrm{K}$: $\Delta P = -0.60\ \mathrm{GPa}$, so $\Delta z = -0.60\times10^{9}/3.5\times10^{4} = -17\ \mathrm{km}$: the boundary moves to *lower* pressure, i.e. it rises. For the 660, $\gamma\Delta T = (-2.5\times10^{6})\times(-200) = +0.50\ \mathrm{GPa}$, so $\Delta z = +14\ \mathrm{km}$: the boundary moves to *higher* pressure, i.e. it deepens. Because the Clapeyron slopes have opposite signs, the same cold anomaly pushes the two boundaries apart, and the transition zone is observed to thicken by a few tens of kilometres where cold slabs sink through it and, in places, to thin where hot material rises.

The deeper consequence is one of the most important observations in modern geodynamics: beneath several subduction zones the slab flattens out just above the 660, which means that it meets resistance there from the change of phase and an increase in viscosity. Beneath others it goes straight through. How much material is held up at this depth, and for how long, is the core of the debate over whether mantle convection is layered or whole-depth ([[physical-geology/plate-tectonics]]).
:::
:::

## What the whole Earth says: modes and moments

::: definition Free oscillations {#def-modes}
A very large earthquake leaves the whole Earth ringing. The normal modes are standing waves of the self-gravitating sphere: the **fundamental spheroidal (breathing) mode** $ {}_0S_0$ has a period of $20.5\ \mathrm{min}$ and depends mainly on the incompressibility; $ {}_0S_2$, in which the sphere is alternately stretched into the shape of a rugby ball and flattened, has a period of $53.9\ \mathrm{min}$, the longest of all. In torsional modes the shells twist past one another without any change of volume, so these depend only on rigidity and density.
:::

::: proposition Two uniform layers are not enough {#prop-twolayer}
Take an Earth that consists of a uniform core of density $\rho_c = 11{,}000\ \mathrm{kg\,m^{-3}}$ and a uniform mantle of density $\rho_m = 4400\ \mathrm{kg\,m^{-3}}$. To give the observed mass, the core radius must be about $3520\ \mathrm{km}$, close to the $3480\ \mathrm{km}$ found by seismology; but then the moment of inertia factor is $I/Ma^2 = 0.344$ instead of the observed $0.3308$. The density must therefore also increase with depth *within* the layers.
:::

::: proof
For two uniform layers, $I = \frac{8\pi}{15}[\rho_c x^5 + \rho_m(1 - x^5)]a^5$ and $M = \frac{4\pi}{3}[\rho_c x^3 + \rho_m(1 - x^3)]a^3$, with $x$ the core radius as a fraction of $a$. The mean density $\rho_m + (\rho_c - \rho_m)x^3$ must be $5515\ \mathrm{kg\,m^{-3}}$, which gives $x^3 = 1115/6600 = 0.169$ and $x = 0.553$. Dividing $I$ by $Ma^2$,
$$
\frac{I}{Ma^2} = \frac{2}{5}\cdot\frac{\rho_m + (\rho_c - \rho_m)x^5}{\rho_m + (\rho_c - \rho_m)x^3} = \frac{2}{5}\times\frac{4400 + 6600\times0.0517}{5515} = 0.344 .
$$
The model has too much of its mass far from the centre. A bigger core does not help: the factor falls to $0.331$ only at $x \approx 0.70$, where the planet would be $21\%$ too heavy. What does help is compression. In the real mantle the density rises from $3.4$ to $5.6\ \mathrm{g\,cm^{-3}}$ with depth, and in the core from $9.9$ to $13.1$; this moves mass inwards and lowers the factor to the measured value with the correct core. It is the same argument as in [[earth-system/planet-earth]], now used to constrain the structure rather than to prove differentiation.
:::

::: example The Earth rings like a bell {#ex-modes}
The slowest mode of the Earth has a period of about an hour. Compute the dynamical timescale $\sqrt{a^3/GM}$ of the planet and compare it with the $53.9\ \mathrm{min}$ of $ {}_0S_2$.
::: solution
$$
\sqrt{\frac{a^3}{GM}} = \sqrt{\frac{(6.371\times10^{6})^3}{3.986\times10^{14}}} = 805\ \mathrm{s} = 13.4\ \mathrm{min},
$$
and $2\pi$ times this is $84\ \mathrm{min}$. A uniform *liquid* sphere held together by gravity alone would oscillate in this way with a period $\sqrt{5/4}$ times as long, $94\ \mathrm{min}$ (Kelvin's formula). The observed $54\ \mathrm{min}$ is of the same order, as it must be, but clearly shorter, because the rigidity of the rock adds to the restoring force of gravity.

The practical importance is that modes measure what rays cannot: rays sample particular paths, whereas a mode is a measurement of the whole Earth, sensitive to density as well as to wave speed. The 1960 Valdivia (Chile) earthquake of $M_\text{w}\ 9.5$ — the largest ever recorded — gave the first clear observations of free oscillations. The periods of many modes, combined with the travel times of body waves, were later used to construct PREM (Dziewonski and Anderson, 1981); the splitting of the modes by the Earth's rotation and by lateral variations tells us how the real Earth differs from such a one-dimensional model.
:::
:::

::: example Sizing an earthquake {#ex-moment}
The 26 December 2004 Sumatra earthquake ruptured a fault about $1300\ \mathrm{km}$ long and $200\ \mathrm{km}$ down-dip, with a mean slip of $12\ \mathrm{m}$. Take $\mu = 30\ \mathrm{GPa}$. Find the seismic moment and the moment magnitude.
::: solution
$$
M_0 = \mu A D = 3\times10^{10}\times2.6\times10^{11}\times12 = 9.4\times10^{22}\ \mathrm{N\,m},
$$
$$
M_\text{w} = \tfrac{2}{3}\left(\log_{10} M_0 - 9.1\right) = \tfrac{2}{3}(22.97 - 9.1) = 9.2 .
$$

Published estimates are $M_\text{w}\ 9.1$–$9.3$ with $M_0 = (0.4$–$1.2)\times10^{23}\ \mathrm{N\,m}$, so the result is in the right range. Two consequences are worth remembering. First, magnitude is logarithmic in moment: this earthquake had about twice the moment of the 2011 Tōhoku earthquake ($M_\text{w}\ 9.0$–$9.1$, $M_0 \approx 4.5\times10^{22}\ \mathrm{N\,m}$) and some two thousand times that of the 2010 Haiti earthquake ($M_\text{w}\ 7.0$, $M_0 \approx 4.5\times10^{19}\ \mathrm{N\,m}$). Second, the moment budget of a region must balance in the long run: the moments of its earthquakes plus the moment of any creeping (aseismic) slip must equal the moment accumulated by plate motion. This is how the hazard is estimated in places that have not had a great earthquake for a long time ([[natural-hazards/earthquake-hazard]], [[geophysics/earthquake-sources]]).
:::
:::

## The temperature of the deep Earth

::: definition The geotherm and the melting curve {#def-geotherm}
The **geotherm** is the profile of temperature with depth. In the convecting mantle it is nearly adiabatic,
$$
\frac{\mathrm{d}\ln T}{\mathrm{d}P} = \frac{\alpha}{\rho c_P},
$$
where $\alpha$ is the thermal expansivity and $c_P$ the specific heat, giving a rise of only $0.3$–$0.5\ \mathrm{K}$ per kilometre of depth; extrapolated along this curve to the surface, the mantle has a potential temperature of $T_P \approx 1350\ ^\circ\mathrm{C}$. Where the geotherm lies above the **melting curve** of the material, the Earth is molten; where it lies below, the Earth is solid.
:::

::: example Why the inner core is solid and the outer core liquid {#ex-melting}
Model the melting curve of the core's iron alloy by $T_m(P) = T_\text{ICB}(P/P_\text{ICB})^{0.44}$, anchored at the inner-core boundary at $T_\text{ICB} = 5500\ \mathrm{K}$, $P_\text{ICB} = 330\ \mathrm{GPa}$, and the core's adiabat by $T_\text{ad}(P) = T_\text{ICB}(P/P_\text{ICB})^{0.33}$. Evaluate both at the core–mantle boundary ($P = 135\ \mathrm{GPa}$) and at the Earth's centre ($364\ \mathrm{GPa}$), and interpret.
::: solution
At $135\ \mathrm{GPa}$: $T_m = 5500\times0.409^{0.44} = 3710\ \mathrm{K}$ and $T_\text{ad} = 5500\times0.409^{0.33} = 4100\ \mathrm{K}$. The core is nearly $400\ \mathrm{K}$ *hotter* than its melting point there, so it is liquid. At the inner-core boundary the two curves meet by construction. At the centre $T_m = 5740\ \mathrm{K}$ and $T_\text{ad} = 5680\ \mathrm{K}$: the core is about $60\ \mathrm{K}$ below its melting point, so it is solid.

The reason the inner core exists at all is a competition of slopes: near the inner-core boundary the melting curve rises by about $7\ \mathrm{K\,GPa^{-1}}$ and the adiabat by only about $5.5\ \mathrm{K\,GPa^{-1}}$. As the Earth cools, the adiabat shifts down everywhere and touches the melting curve first at the *centre*, so the inner core starts there and grows outward. The numbers are uncertain: estimates of the temperature at the inner-core boundary range from about $5000$ to $6200\ \mathrm{K}$. How far the adiabat lies above or below the melting curve sets how much cooling is needed to grow the inner core, hence its age (estimates range from $0.5$ to $1.5\ \mathrm{Gyr}$) and the sources of energy that have kept the geodynamo running ([[geophysics/geomagnetism]]).
:::
:::

::: widget plot
f: 5500*((x/330)^0.44 - (x/330)^0.33)
x: 135, 364
y: -450, 150
hlines: 0
vlines: 330
caption: The melting temperature of the core alloy minus the core's adiabat, as a function of pressure from the core–mantle boundary ($135\ \mathrm{GPa}$) to the centre of the Earth ($364\ \mathrm{GPa}$). The curve is negative throughout the outer core — the metal is hotter than its melting point, hence liquid — reaches zero at the inner-core boundary ($330\ \mathrm{GPa}$), where solid and liquid coexist, and is positive in the solid inner core. The differences are small compared with the uncertainty: the exponents and the anchor $5500\ \mathrm{K}$ rest on diamond-anvil-cell experiments and first-principles calculations that disagree with each other by hundreds of kelvin, and the question of when the inner core began to freeze turns on that disagreement.
:::

::: warning The mantle is not molten, and the core is not "liquid rock"
Two misunderstandings about the deep Earth are very common. First, the mantle transmits shear waves, so it has rigidity, so it is a solid — a solid that flows at a few centimetres per year because its crystals creep under stress: over millions of years it behaves like a fluid with a viscosity of $10^{20}$–$10^{22}\ \mathrm{Pa\,s}$. The asthenosphere is not a sea of melt; it is peridotite that may contain a fraction of a per cent of melt and that deforms by crystal creep. Second, the inner core is probably $5000$–$6000\ \mathrm{K}$, as hot as the surface of the Sun, and yet solid, because the pressure there is $330\ \mathrm{GPa}$, more than three million atmospheres. Melting is a competition between temperature and pressure, and the deep Earth is a place where the pressure usually wins.
:::

::: warning Tomograms are not photographs
Seismic tomography maps variations in wave speed, typically $0.5$–$3\%$ in the mantle, and the pictures are usually read as maps of temperature, with red for hot and blue for cold. That reading assumes that velocity varies with temperature alone. The two huge slow-velocity provinces beneath Africa and the central Pacific — the large low-shear-velocity provinces, LLSVPs — are $2$–$3\%$ slow in shear waves and rise up to about a thousand kilometres above the core–mantle boundary. Whether they are thermal (clusters of hot plumes), compositional (dense piles, perhaps of old subducted ocean crust or of remnants of a magma ocean), or something in between is genuinely unresolved, and the answer changes what one infers from the same picture. Read a tomogram for what it measures: relative wave speed, with an interpretation attached ([[geophysics/seismic-structure]]).
:::

::: quiz
Why does the density nearly double across the core–mantle boundary while the rigidity falls to zero?
- [ ] Because the density measurement is less reliable than the velocity measurement.
- [x] Because the boundary separates two chemically different materials, rock and liquid metal, not one material in two phases.
- [ ] Because the core is under much higher pressure.
- [ ] Because seismic waves slow down in metal.
::: solution
Melting alone would remove the rigidity, but it changes the density by only a few per cent, and makes it smaller. Here the liquid is nearly $80\%$ *denser* than the solid above it, which is the signature of a chemical division between silicate and metal. Pressure is not the explanation either: the pressure is *continuous* across any boundary, and it is the density that jumps.
:::
:::

::: quiz
A tomographic map shows a region $2\%$ slow in shear waves at $250\ \mathrm{km}$ depth beneath a continent. Which interpretation requires the fewest extra assumptions?
- [ ] It is a pocket of melt.
- [x] Nothing follows without more information: $2\%$ slow shear velocity can be produced by a temperature difference of one or two hundred kelvin, by less than one per cent of melt, by anisotropy or by composition.
- [ ] It is a mantle plume.
- [ ] It is subducted oceanic crust.
::: solution
Velocity is one number and the causes are at least four, so the map alone is not evidence of anything. This is why modern studies use *ratios* (the shear-to-compressional anomaly ratio $\delta\ln V_S/\delta\ln V_P$, which is very different for melt and for temperature), anisotropy, attenuation $Q$, and independent constraints from petrology and geoid. See [[geophysics/seismic-structure]].
:::
:::

::: history
The main layers of the deep Earth were found in about thirty years of timing measurements. Oldham (Oldham) identified the core in 1906 from the late arrival of waves that had crossed it. Andrija Mohorovičić (Mohorovičić) read two sets of P arrivals from the earthquake of 8 October 1909 in the Kupa valley, south of Zagreb, and inferred a boundary at about $54\ \mathrm{km}$ at which the velocity jumps from under $6$ to nearly $8\ \mathrm{km\,s^{-1}}$ — the Moho. Beno Gutenberg (Gutenberg) fixed the depth of the core at $2900\ \mathrm{km}$ in 1912–1914 and in 1926 found evidence of a layer of low velocity at a depth of about $100\ \mathrm{km}$, now identified with the asthenosphere. Jeffreys (Jeffreys) showed in 1926, from the Earth's response to the tides, that the core is liquid. Lehmann (Lehmann) inferred the inner core in 1936 from small arrivals in the shadow zone of a 1929 earthquake in New Zealand; within a few years Gutenberg and Jeffreys had accepted it. Francis Birch (Birch) made the decisive synthesis in 1952: comparing seismic velocities with the elastic properties of minerals under pressure, he showed that the upper mantle is olivine-rich rock, that the transition zone must contain denser phases, and that the core is about $10\%$ less dense than iron at the same pressure and so must contain light elements. Edward Bullen (Bullen) labelled the layers with letters, and the thin, strange layer just above the core still carries his: D$''$. Free oscillations, whose theory goes back to Horace Lamb's (Lamb) study of a vibrating elastic sphere in 1882, became data with the 1960 Chile earthquake, and the 1981 PREM of Adam Dziewonski (Dziewonski) and Don Anderson (Anderson) remains the standard reference Earth model. The wish to monitor a ban on nuclear tests paid for a worldwide network of standard seismographs from 1961 on, and its precise earthquake locations helped to confirm plate tectonics later in that decade.
:::

## Where this leads

The solid Earth is the reservoir that sets the pace of everything else: it returns carbon to the atmosphere by volcanism and takes it up by silicate weathering ([[earth-system/carbon-cycle]]), it builds the topography that drives erosion and weathering ([[geomorphology/landscape-evolution]]), and its magnetic field, generated in the outer core, helps to shield the atmosphere from the solar wind ([[geophysics/geomagnetism]], [[planetary-science/atmospheres]]). The waves themselves are developed in [[geophysics/elastic-waves]] and [[geophysics/seismic-structure]], earthquakes in [[geophysics/earthquake-sources]] and [[natural-hazards/earthquake-hazard]], the minerals in [[mineralogy-petrology/silicates]] and [[mineralogy-petrology/phase-diagrams]], and the flow in [[structural-geology/rheology]].

::: summary
- Two numbers read the interior: $V_P = \sqrt{(K + 4\mu/3)/\rho}$ and $V_S = \sqrt{\mu/\rho}$. Where $V_S = 0$ the material is fluid.
- Across the core–mantle boundary the density rises by nearly $80\%$ and $V_S$ vanishes: a chemical boundary between rock and liquid metal, not a phase change.
- The 410- and 660-km discontinuities are phase transitions in the same rock, with Clapeyron slopes of opposite sign, so they bend around cold and hot anomalies in predictable, opposite directions.
- Two uniform layers that match the Earth's mass and core radius give $I/Ma^2 = 0.344$, not $0.3308$: density must also increase with depth within the mantle and the core, as compression requires.
- Free oscillations measure whole-Earth properties that rays miss; the 1960 Chile earthquake opened that field, and PREM (1981) is its monument.
- The inner core is solid because iron's melting curve rises faster with pressure than the core's adiabat. The two curves differ by only a few hundred kelvin, comparable with the uncertainty, and the difference controls the history of the inner core.
- Earthquakes are sized by $M_0 = \mu A D$; magnitude is logarithmic, and regional moment budgets must balance the moment supplied by plate motion.
:::

## Exercises

::: exercise Velocities from moduli {level=1 check="4.5"}
For upper-mantle peridotite with $K = 130\ \mathrm{GPa}$, $\mu = 67\ \mathrm{GPa}$ and $\rho = 3330\ \mathrm{kg\,m^{-3}}$, find $V_S$.
::: solution
$V_S = \sqrt{6.7\times10^{10}/3330} = \sqrt{2.012\times10^{7}} = 4.49\ \mathrm{km\,s^{-1}}$, close to the PREM value of $4.48$.
:::
:::

::: exercise Poisson ratio {level=1 check="1.83"}
A rock has $K/\mu = 2.0$. Find $V_P/V_S$.
::: solution
$V_P/V_S = \sqrt{K/\mu + 4/3} = \sqrt{3.333} = 1.83$. The corresponding Poisson's ratio is $\sigma = (V_P^2/2V_S^2 - 1)/(V_P^2/V_S^2 - 1) = 0.29$.
:::
:::

::: exercise The shadow zones {level=1}
P waves are not observed between $103^\circ$ and $142^\circ$ from an epicentre, and S waves are not observed beyond about $103^\circ$. What does each shadow tell you?
::: solution
The S shadow is the direct evidence for a liquid outer core: no shear wave can cross it, so no S arrives in the geometric shadow. The P shadow is evidence for a *drop* in $V_P$ at the core–mantle boundary (from $13.7$ to $8.1\ \mathrm{km\,s^{-1}}$), which refracts the waves towards the normal on entering the core and leaves a gap that is filled only beyond $142^\circ$ by waves that have traversed the core (PKP). Note the logic: the core is detected by a *combination* of a velocity drop and a rigidity drop.
:::
:::

::: exercise Incompressibility at the top of the core {level=2 check="643"}
Just below the core–mantle boundary $V_P = 8.06\ \mathrm{km\,s^{-1}}$, $V_S = 0$, $\rho = 9900\ \mathrm{kg\,m^{-3}}$. Find $K$.
::: solution
$K = \rho V_P^2 = 9900\times(8060)^2 = 6.43\times10^{11}\ \mathrm{Pa} = 643\ \mathrm{GPa}$, close to the $657\ \mathrm{GPa}$ of the rock above. The incompressibility hardly changes, while the rigidity and the density jump.
:::
:::

::: exercise Clapeyron slope {level=2 check="17"}
Using $\gamma = +3\ \mathrm{MPa\,K^{-1}}$ for the 410-km discontinuity, find the depth shift produced by a $200\ \mathrm{K}$ *hot* anomaly ($\rho g = 3.5\times10^{4}\ \mathrm{Pa\,m^{-1}}$).
::: solution
$\Delta z = \gamma\Delta T/\rho g = 3\times10^{6}\times200/3.5\times10^{4} = 1.7\times10^{4}\ \mathrm{m} = 17\ \mathrm{km}$ deeper. Hot mantle therefore pushes the 410 down, which is observed beneath some hotspots.
:::
:::

::: exercise Moment magnitude {level=2 check="7.7"}
An earthquake ruptures $200\ \mathrm{km}\times20\ \mathrm{km}$ with $4\ \mathrm{m}$ of slip and $\mu = 30\ \mathrm{GPa}$. Find $M_\text{w}$.
::: solution
$M_0 = 3\times10^{10}\times4\times10^{9}\times4 = 4.8\times10^{20}\ \mathrm{N\,m}$, so
$$
M_\text{w} = \tfrac{2}{3}(\log_{10}4.8\times10^{20} - 9.1) = \tfrac{2}{3}(20.68 - 9.1) = 7.7 .
$$
A magnitude of $8.0$ would require $1.3\times10^{21}\ \mathrm{N\,m}$, that is about $10\ \mathrm{m}$ of slip on the same area. Real earthquakes of magnitude 8 usually have less slip on a larger rupture: both the *area* and the *slip* grow with magnitude.
:::
:::

::: exercise Two-layer Earth {level=3}
For a two-layer Earth with $\rho_c = 11{,}000$ and $\rho_m = 4400\ \mathrm{kg\,m^{-3}}$, evaluate $I/Ma^2$ for a core radius fraction $x = 0.55$ and compare with the observed $0.3308$.
::: solution
$$
\frac{I}{Ma^2} = \frac{2}{5}\cdot\frac{11000\times0.55^5 + 4400(1 - 0.55^5)}{11000\times0.55^3 + 4400(1 - 0.55^3)} = \frac{2}{5}\cdot\frac{4400 + 6600\times0.0503}{4400 + 6600\times0.1664} = \frac{2}{5}\times\frac{4732}{5498} = 0.344 .
$$

Too high by $4\%$: the mass is not concentrated enough at the centre. The model reaches $0.331$ only at $x \approx 0.70$, a core of $4460\ \mathrm{km}$, almost $1000\ \mathrm{km}$ more than the Earth has, and its mean density would then be $6660\ \mathrm{kg\,m^{-3}}$ instead of $5515$. The missing concentration is supplied by the increase of density with depth inside the mantle and the core.
:::
:::

::: exercise The growth of the inner core {level=3}
Using the curves of [[#ex-melting]], suppose that the whole core cools by $100\ \mathrm{K}$ at fixed pressure while the melting curve stays the same. Find the pressure at the new inner-core boundary and the new radius of the inner core (take pressure to vary linearly with radius between $330\ \mathrm{GPa}$ at $1221\ \mathrm{km}$ and $135\ \mathrm{GPa}$ at $3480\ \mathrm{km}$). What would the core have been like when it was $100\ \mathrm{K}$ hotter than today?
::: solution
The new boundary lies where $T_m = T_\text{ad} - 100\ \mathrm{K}$, that is where $T_\text{ad} - T_m = 5500\,[(P/330)^{0.33} - (P/330)^{0.44}] = 100\ \mathrm{K}$. Trying values: $P = 300$ gives $56\ \mathrm{K}$; $P = 260$ gives $132\ \mathrm{K}$; $P = 276$ gives $101\ \mathrm{K}$. So $P \approx 276\ \mathrm{GPa}$.

The inner core would have grown to a radius of
$$
r = 1221 + \frac{330 - 276}{330 - 135}\times(3480 - 1221) = 1850\ \mathrm{km},
$$
half as large again as today. In the other direction, the melting curve at the Earth's centre lies only about $60\ \mathrm{K}$ above today's adiabat, so a core $100\ \mathrm{K}$ hotter would have been entirely liquid: there would have been no inner core. The core cools by something like $100\ \mathrm{K}$ in a billion years, which is why the inner core is thought to be much younger than the Earth.
:::
:::

::: exercise Attenuation {level=3}
A shear wave of period $T = 20\ \mathrm{s}$ crosses $1000\ \mathrm{km}$ of the uppermost mantle where the quality factor is $Q_S = 100$. By what factor is its amplitude reduced?
::: solution
The amplitude decays as $\exp(-\pi f r/V_S Q_S)$. With $f = 0.05\ \mathrm{Hz}$, $r = 10^{6}\ \mathrm{m}$, $V_S = 4.5\times10^{3}\ \mathrm{m\,s^{-1}}$, $Q_S = 100$:
$$
\frac{\pi f r}{V_S Q_S} = \frac{\pi\times0.05\times10^{6}}{4.5\times10^{3}\times100} = 0.35 \quad\Longrightarrow\quad \text{factor} = e^{-0.35} = 0.70 .
$$

A $30\%$ loss of amplitude over $1000\ \mathrm{km}$ — and the effect is strongest where the mantle is hot and partially molten, which is why $Q$ maps (attenuation tomography) image melt better than velocity maps do. $Q$ is also the reason high-frequency energy from distant earthquakes disappears: a global network records teleseisms at $1\ \mathrm{Hz}$ but not at $10\ \mathrm{Hz}$.
:::
:::

::: exercise Anisotropy and flow {level=3}
Seismic waves travelling horizontally through the uppermost mantle along the direction of plate motion are $2$–$4\%$ faster than waves travelling across it. Explain the observation and state what it measures.
::: solution
Olivine is strongly anisotropic: its fastest $P$ direction, $[100]$, is about $25\%$ faster than its slowest. In the asthenosphere, dislocation creep aligns the crystals' fast axes with the flow, so the aggregate becomes transversely isotropic with the fast axis horizontal and parallel to motion. The observation therefore measures **lattice-preferred orientation**, and with it the present-day flow direction of the mantle beneath the plate — the closest thing geodynamics has to a direct measurement of mantle flow. The complication is that the lithosphere is also anisotropic (fossil fabric from past motion), so the two must be separated, usually by splitting measurements on shear waves at different periods ([[structural-geology/rheology]], [[geophysics/seismic-structure]]).
:::
:::
