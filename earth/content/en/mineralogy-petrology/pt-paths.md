A metamorphic rock does not record the conditions at which it formed, because there were no single conditions at which it formed. It records a sequence of events, some of them frozen and some of them smeared, and the petrologist's task is to unsmear them. Two facts make this possible. The first is that minerals grow in zones, so that a single garnet crystal a millimetre across preserves, from its core to its rim, a fraction of the pressure–temperature history of the rock. The second is that diffusion is slow and stops when the rock cools, so that a chemical profile that should have been flattened has not been, and the difference between what diffusion would have done and what it did do is a clock.

The result is the **pressure–temperature–time path**, the central object of metamorphic geology: not "at what conditions did this rock form" but "what route did it take through the crust, how fast, and what drove it".

## Paths, and their shapes

::: definition Pressure–temperature path {#def-ptpath}
A **pressure–temperature path** is the curve traced by successive equilibrium conditions of a single rock, obtained by pairing a pressure estimate and a temperature estimate from the same growth zone or the same assemblage, and ordering the pairs by paragenesis. A path is **clockwise** if it shows burial and heating first, then a pressure decrease at high temperature — the signature of crustal thickening followed by erosion or extensional collapse. It is **anticlockwise** if heating precedes burial — the signature of magmatic or fluid-driven heating of a shallow crust that is later buried. A path with a pressure decrease at nearly constant temperature records **exhumation by erosion or extension**; a temperature decrease at nearly constant pressure records **thermal relaxation** after the driving process stops.
:::

::: example Reading a garnet {#ex-garnet-profile}
A porphyroblast of garnet in a pelitic gneiss shows, from core to rim, $X_{\mathrm{Mg}} = \mathrm{Mg}/(\mathrm{Mg}+\mathrm{Fe})$ rising from 0.08 to 0.15, $X_{\mathrm{Ca}}$ falling from 0.10 to 0.01, and the inclusion assemblage changing from quartz + chlorite to quartz + staurolite to quartz + sillimanite + K-feldspar. Biotite included in the core has $X_{\mathrm{Mg}} = 0.32$, and biotite in the matrix next to the rim has $X_{\mathrm{Mg}} = 0.42$. Interpret the path using the thermometer of [[mineralogy-petrology/metamorphic-reactions]].
::: solution
Read the three signals together.

**Calcium falls steeply.** Early garnet takes calcium from calcium-bearing phases such as epidote that are used up at low grade, and its grossular content falls further as plagioclase grows and as pressure falls. A fall from 0.10 to 0.01 is a common prograde pattern.

**Magnesium rises in both phases together.** Garnet $X_{\mathrm{Mg}}$ from 0.08 to 0.15 with biotite $X_{\mathrm{Mg}}$ from 0.32 to 0.42 is what rising temperature does to both minerals, helped by the breakdown of chlorite and staurolite. If each biotite was in equilibrium with the garnet zone next to it, the thermometer can be applied zone by zone.

**Temperatures.** With the calibration $\ln K_D = 2109/T - 0.782$: at the core, $K_D = (0.92/0.08)/(0.68/0.32) = 11.50/2.125 = 5.41$, giving $2109/T = \ln 5.41 + 0.782 = 2.471$ and $T = 854\ \mathrm{K} = 580^\circ\mathrm{C}$. At the rim, $K_D = (0.85/0.15)/(0.58/0.42) = 5.667/1.381 = 4.10$, giving $2109/T = \ln 4.10 + 0.782 = 2.194$ and $T = 961\ \mathrm{K} = 688^\circ\mathrm{C}$.

So the rock was heated through about $110\ \mathrm{K}$ while its garnet grew, from the lower to the upper amphibolite facies. The assemblage gives the pressure only as a bound: sillimanite rather than kyanite at the rim means that at the peak the pressure lay below the kyanite–sillimanite boundary, about $7$–$8\ \mathrm{kbar}$ at $690^\circ\mathrm{C}$, and K-feldspar means the rock had crossed the muscovite + quartz = K-feldspar + sillimanite + water reaction. The path is certainly **prograde heating**; whether the pressure fell at the same time needs a barometer, but the falling calcium points that way, which would make it a clockwise path caught in the act.
:::
:::

::: warning A pressure–temperature path is not a unique reading of a rock
This is one of the most important cautions in the subject. England and Richardson argued in 1977 that the assemblage a rock preserves need not record a single moment of its history, and in particular not its maximum pressure; a set of assemblages in a single rock constrains a region of pressure–temperature space, not a curve, and **many different paths pass through that region**. Two rocks with identical mineral assemblages can have followed completely different histories. Worse, the argument that a path is "clockwise" usually rests on pairing a pressure from one reaction with a temperature from another, in the assumption that the two reactions record the same moment — and there is no thermodynamic reason why they should, since one may be strongly pressure-dependent and weakly temperature-dependent and the other the reverse.

The consequence is not that paths are worthless but that they must be earned. A defensible path comes from **pseudosection modelling in the exact bulk composition of the rock**, from pairing pressure and temperature estimates that come from the *same* mineral composition, and from a demonstration that the assemblage is at equilibrium. A path drawn by connecting a barometric point to a thermometric point on a blank diagram is a hypothesis, and it has been known for decades to be a risky one.
:::

## Diffusion, closure and the freezing of a profile

::: proposition Diffusion length {#prop-diffusion}
The one-dimensional diffusion equation $\partial C/\partial t = D\,\partial^2 C/\partial x^2$ has, for an initial step in concentration across a plane, the solution $C = \bar{C} + \tfrac{1}{2}\Delta C\,\mathrm{erf}(x/2\sqrt{Dt})$, where $\bar{C}$ is the mean of the two initial concentrations and $\Delta C$ the size of the step. The distance over which a profile is erased in time $t$ is therefore
$$
L \approx \sqrt{Dt},
$$
and because the diffusion coefficient of most elements in most silicates falls as $D = D_0 e^{-E/RT}$ over ten to twenty orders of magnitude between $900$ and $50\ ^\circ\mathrm{C}$, a profile that survives at all constrains the time the rock spent hot.
:::

::: theorem Closure temperature {#thm-closure}
An isotopic or chemical system in a mineral of radius $a$ cooling at a constant rate $|\mathrm{d}T/\mathrm{d}t|$ stops exchanging with its surroundings at the **closure temperature**
$$
T_c = \frac{E}{R\,\ln\!\left(\dfrac{A R T_c^{2} D_0}{E\,a^{2}\,|\mathrm{d}T/\mathrm{d}t|}\right)} ,
$$
where $E$ is the activation energy for diffusion, $D_0$ the frequency factor, and $A$ a geometric constant (55 for a sphere, 27 for a cylinder, 8.7 for a plane sheet). Differentiating with respect to the logarithm of the cooling rate gives the useful sensitivity
$$
\frac{\mathrm{d}T_c}{\mathrm{d}\ln|\mathrm{d}T/\mathrm{d}t|} \approx \frac{R T_c^{2}}{E},
$$
so that a tenfold increase in cooling rate raises the closure temperature by $2.3\,R T_c^{2}/E$.
:::

::: proof
Diffusion out of a cooling sphere is efficient while $D/a^2$ exceeds the cooling rate scaled by the sensitivity of $D$ to temperature, and ineffective afterwards. Setting the dimensionless "Dodson number" $\alpha = E/(RT_c)$ — the ratio of the activation energy to the thermal energy — and requiring that the total diffusive loss during cooling be of order the amount in the grain gives the transcendental equation above, which has a unique solution because the right-hand side varies as the inverse logarithm. For the sensitivity, write the defining equation as $E/(RT_c) = 2\ln T_c - \ln|\mathrm{d}T/\mathrm{d}t| + \text{const}$ and differentiate with respect to $\ln|\mathrm{d}T/\mathrm{d}t|$:
$$
-\frac{E}{RT_c^{2}}\frac{\mathrm{d}T_c}{\mathrm{d}\ln|\mathrm{d}T/\mathrm{d}t|} = \frac{2}{T_c}\frac{\mathrm{d}T_c}{\mathrm{d}\ln|\mathrm{d}T/\mathrm{d}t|} - 1
\quad\Longrightarrow\quad
\frac{\mathrm{d}T_c}{\mathrm{d}\ln|\mathrm{d}T/\mathrm{d}t|} = \frac{RT_c^{2}}{E + 2RT_c}.
$$
Since $E$ is some twenty times $2RT_c$ for the usual systems, the second term in the denominator can be dropped, which leaves $RT_c^2/E$.
:::

::: example The closure temperature of hornblende {#ex-tc}
The potassium–argon system in hornblende closes at about $500^\circ\mathrm{C}$ for a cooling rate of $10\ ^\circ\mathrm{C\,Myr^{-1}}$ and a grain radius of $0.2\ \mathrm{mm}$, with an activation energy $E = 263\ \mathrm{kJ\,mol^{-1}}$. Estimate the closure temperature in a terrain cooling at $1000\ ^\circ\mathrm{C\,Myr^{-1}}$, and in one cooling at $1\ ^\circ\mathrm{C\,Myr^{-1}}$.
::: solution
The sensitivity is
$$
\frac{\mathrm{d}T_c}{\mathrm{d}\ln|\mathrm{d}T/\mathrm{d}t|} = \frac{R T_c^{2}}{E} = \frac{8.314\times773^{2}}{263\,000} = 18.9\ \mathrm{K}
$$
per $e$-fold, or $2.303\times18.9 = 43.5\ \mathrm{K}$ per decade of cooling rate. A factor of 100 in cooling rate is two decades, so
$$
1000\ ^\circ\mathrm{C\,Myr^{-1}}:\quad T_c \approx 500 + 87 = 587^\circ\mathrm{C};
\qquad
1\ ^\circ\mathrm{C\,Myr^{-1}}:\quad T_c \approx 500 - 87 = 413^\circ\mathrm{C}.
$$
Two consequences matter in practice. A hornblende age from a rapidly cooled pluton dates a hotter rock than the textbook number suggests, by up to ninety degrees in a contact aureole. And in a slowly cooled orogen the same system closes some forty to ninety degrees lower, so its age records a later and cooler moment than the textbook number implies — which is why orogeny studies quote an **age gradient** rather than an age, and why the closure temperatures of a suite of systems, from zircon uranium–lead through hornblende and biotite to apatite fission track, are used together as a **thermochronometer** rather than singly.

The standard ladder of closure temperatures, for grains of ordinary size cooling at $10\ ^\circ\mathrm{C\,Myr^{-1}}$, is roughly: zircon uranium–lead above $900^\circ\mathrm{C}$, garnet samarium–neodymium about $600$–$700^\circ\mathrm{C}$, hornblende potassium–argon about $500^\circ\mathrm{C}$, biotite potassium–argon about $300^\circ\mathrm{C}$, zircon (uranium–thorium)/helium about $180^\circ\mathrm{C}$, apatite fission track about $110^\circ\mathrm{C}$, apatite (uranium–thorium)/helium about $70^\circ\mathrm{C}$. A rock that has passed through all of them preserves seven different ages, and the differences between them are the cooling history.
:::
:::

::: widget plot
f: 500 + 43.5*ln(x/10)/ln(10)
x: 0.1, 1000
y: 370, 560
hlines: 500
vlines: 10
labels: \text{hornblende } T_c
caption: The closure temperature of the potassium–argon system in hornblende against cooling rate in $^\circ\mathrm{C\,Myr^{-1}}$, from the linearised sensitivity of [[#thm-closure]]. The relation is logarithmic, so each factor of ten in cooling rate is worth the same $43\ \mathrm{K}$: a pluton quenched at $1000\ ^\circ\mathrm{C\,Myr^{-1}}$ records a closure temperature about 130 degrees above one that cooled at $1\ ^\circ\mathrm{C\,Myr^{-1}}$. The practical rule is that a thermochronological age is not the age of an event but the age at which the rock passed a temperature that you must estimate from the cooling rate you assume.
:::

## Cooling rates from a profile

::: example How long was the rock hot? {#ex-diffusion-clock}
A garnet porphyroblast 2 mm in radius has a manganese profile that is still steep — the concentration falls to half its core value over $0.2\ \mathrm{mm}$ at the rim. Take the diffusion coefficient of manganese in garnet at the peak temperature of the rock, about $900^\circ\mathrm{C}$, as $D = 4\times10^{-14}\ \mathrm{m^2\,yr^{-1}}$ (about $10^{-21}\ \mathrm{m^2\,s^{-1}}$). How long can the rock have spent at that temperature since the garnet finished growing?
::: solution
The diffusion length over which the profile would be erased is $L = \sqrt{Dt}$. Setting $L = 0.2\ \mathrm{mm} = 2\times10^{-4}\ \mathrm{m}$,
$$
t = \frac{L^{2}}{D} = \frac{4\times10^{-8}}{4\times10^{-14}} = 10^{6}\ \mathrm{yr}.
$$
The rock therefore cannot have been at $900^\circ\mathrm{C}$ for much more than about a million years after garnet growth, or the profile would be broader than it is. If the garnet's growth is dated at 400 Ma and the rock cooled from that temperature only at 380 Ma, the profile is impossible: twenty million years at that temperature would have erased it. Either the temperature estimate is too high, or the profile is a growth zoning that post-dates the heating, or the garnet grew during cooling.

This is the diffusion clock, and it is one of the few direct constraints on **how fast metamorphic rocks get hot and how fast they get cold**. Diffusion in garnet slows by roughly an order of magnitude for every fifty to a hundred kelvin of cooling, so the same profile says little about a rock at $550^\circ\mathrm{C}$ and a great deal about one at $900^\circ\mathrm{C}$. Applied to high-temperature terrains, preserved profiles have shown that some rocks were heated and cooled within a few million years, faster than conduction alone can deliver, which is evidence for heat carried by magmas and fluids.
:::
:::

::: example Exhumation from an age–elevation profile {#ex-elevation}
Apatite fission-track ages from a transect up one side of a range increase linearly from $8\ \mathrm{Myr}$ at $500\ \mathrm{m}$ to $16\ \mathrm{Myr}$ at $2500\ \mathrm{m}$. The apatite fission-track closure temperature is $110^\circ\mathrm{C}$ and the present surface temperature is $15^\circ\mathrm{C}$. Find the exhumation rate and the mean palaeogeothermal gradient, and say what the result assumes.
::: solution
If the isotherms were horizontal and have been carried up by erosion, the rate at which rock was removed is the elevation difference divided by the age difference:
$$
\dot{E} = \frac{2500 - 500}{16 - 8} = \frac{2000\ \mathrm{m}}{8\ \mathrm{Myr}} = 250\ \mathrm{m\,Myr^{-1}} = 0.25\ \mathrm{mm\,yr^{-1}} .
$$
The lowest sample passed through the $110^\circ\mathrm{C}$ isotherm $8\ \mathrm{Myr}$ ago and has since been brought up by $0.25\times8 = 2.0\ \mathrm{km}$ to the surface, so the isotherm lay about $2.0\ \mathrm{km}$ below the surface and the palaeogeothermal gradient was
$$
\frac{110 - 15}{2.0} = 48\ ^\circ\mathrm{C\,km^{-1}} .
$$
That is roughly twice the global continental average, and it is either a real thermal anomaly — extension, magmatism, or fluid flow — or an artefact.

The assumptions are the interesting part. The method assumes the isotherms are horizontal, which they are not in a steep range, where they are domed and the topography itself distorts the ages by kilometres. It assumes a constant exhumation rate and an unchanged surface elevation, which the linearity of the data supports but does not prove. It assumes a closure temperature of $110^\circ\mathrm{C}$, which depends on cooling rate and on grain size as in [[#ex-tc]]. And it assumes no faulting has stacked the transect. Where the ages are not linear in elevation, or where the implied gradient exceeds $60\ ^\circ\mathrm{C\,km^{-1}}$, the correct reading is that one of these assumptions has failed — usually the first.
:::
:::

## Ultra-high-pressure rocks and the speed of subduction

::: definition Ultra-high-pressure metamorphism {#def-uhp}
A rock is **ultra-high-pressure (UHP)** if it contains diagnostic minerals or mineral reactions requiring pressures above about $2.7\ \mathrm{GPa}$, the quartz–coesite equilibrium at $600^\circ\mathrm{C}$. The decisive evidence is usually not a calculation from mineral chemistry but a **textural one**: coesite or diamond preserved as an inclusion inside garnet or zircon, or garnet with exsolved pyroxene needles that record a former majoritic garnet. Such rocks are pieces of continental crust or lithospheric mantle carried to depths greater than 90 km and returned to the surface — returned, because they are now on land.
:::

::: example How fast must a slab come back up? {#ex-uhp-rate}
A UHP eclogite records a peak of $3.2\ \mathrm{GPa}$ and $700^\circ\mathrm{C}$ and its garnet samarium–neodymium system dates the peak at 245 Ma; a hornblende potassium–argon analysis dates passage through $500^\circ\mathrm{C}$ at 235 Ma. Estimate the exhumation rate and the return path, and explain why the number is remarkable.
::: solution
The rock travelled from about $105\ \mathrm{km}$ depth to about $18\ \mathrm{km}$ (roughly the depth of $500^\circ\mathrm{C}$ at a warm crustal gradient) in $10\ \mathrm{Myr}$:
$$
\dot{Z} = \frac{105 - 18}{10} \approx 9\ \mathrm{km\,Myr^{-1}} = 9\ \mathrm{mm\,yr^{-1}} .
$$
That is an order of magnitude faster than the exhumation of a typical orogen, and it is fast enough to be the **ascent rate of a buoyant slab fragment** rather than the rate of erosion at the surface. The path is the second remarkable thing: the rock was at $700^\circ\mathrm{C}$ at 105 km and at $500^\circ\mathrm{C}$ at 18 km, so it cooled by only $200^\circ\mathrm{C}$ while rising 90 km. Rising through 90 km without heating to the ambient gradient means the return was **rapid and cold**, driven by buoyancy — the density of a hydrated, fractionated continental slab is lower than the mantle it displaces — and not by the far slower processes of erosion and thermal relaxation.

UHP terranes are therefore the strongest evidence in the rock record that continental crust subducts, and that it can come back. They are also the reason the subject cannot be done without time: a pressure–temperature path without ages is a curve with no direction and no speed.
:::
:::

::: quiz
A terrain gives hornblende potassium–argon ages of $420\ \mathrm{Ma}$, biotite potassium–argon ages of $390\ \mathrm{Ma}$, and apatite fission-track ages of $40\ \mathrm{Ma}$. What is the best interpretation?
- [ ] Two orogenies, one at 420 Ma and one at 40 Ma, with the biotite ages disturbed.
- [x] Slow cooling through the closure temperatures of the three systems, from about $500^\circ\mathrm{C}$ at 420 Ma to about $110^\circ\mathrm{C}$ at 40 Ma.
- [ ] The rocks are all 420 Ma and the younger ages are analytical artefacts.
- [ ] Rapid cooling at 390 Ma followed by reheating at 40 Ma.
::: solution
The ages are a cooling path, not a list of events. Hornblende closes near $500^\circ\mathrm{C}$, biotite near $300^\circ\mathrm{C}$ and apatite fission track near $110^\circ\mathrm{C}$, so the three ages give the times at which the rock passed those temperatures. Cooling from 500 to $300^\circ\mathrm{C}$ took 30 Myr and from 300 to $110^\circ\mathrm{C}$ took 350 Myr, which is a decelerating cooling path — fast exhumation of the deep crust, then a long period of stability or slow erosion. The 40 Ma age records the passage through about $110^\circ\mathrm{C}$ during the Cenozoic removal of the last few kilometres of cover, not an orogeny.
:::
:::

::: history
The idea that a metamorphic rock records a path rather than a condition came slowly. Cecil Tilley introduced the word isograd in 1924 and mapped Barrow's zones as surfaces, but for decades an assemblage was read as a single set of conditions. Garnet zoning, measured with the new electron microprobe, changed that: in 1966 Lincoln Hollister explained the bell-shaped manganese profiles of garnet by fractionation during growth, which showed that a porphyroblast preserves a chemical record of its own growth. The quantitative apparatus came in the 1970s and 1980s: the closure-temperature equation of Martin Dodson in 1973, which turned a cooling rate into a temperature and made thermochronology a subject rather than a collection of ages; experimentally calibrated thermometers and barometers; and the method of Frank Spear and Jane Selverstone of 1983 for extracting a path from the zoning of a garnet. The thermal framework came from Philip England, with Stephen Richardson in 1977 and with Alan Thompson in 1984: thickened crust follows a clockwise path, and the assemblage a rock preserves need not record its maximum pressure. That warning curbed over-interpretation and pushed the field towards the pseudosection modelling it relies on today. The ultra-high-pressure revolution, opened by the discovery of coesite in the Dora Maira massif of the western Alps and in the Western Gneiss Region of Norway in 1984, and of metamorphic diamond in the Kokchetav massif of Kazakhstan in 1990 and in the Dabie Shan in 1992, then supplied the phenomenon that the new rigour had to explain: continental crust that goes down ninety kilometres and more and comes back.
:::

## Where this leads

The reactions whose slopes make the paths possible are in [[mineralogy-petrology/metamorphic-reactions]]; the thermodynamics of diffusion and of solution in minerals in [[geochemistry/reactions]]; the dating itself in [[geochemistry/geochronology]]; the structures that record the same deformation in [[structural-geology/shear-zones]]; and the way a mountain belt takes up its heat and loses its mass in [[structural-geology/orogens]].

::: summary
- A rock records a path, not a point, and the path is built by pairing pressure and temperature estimates that come from the same growth zone of the same mineral.
- Garnet is a film of the path: calcium falls and magnesium rises on a prograde trajectory, and the reversal of either records a different event.
- Pressure–temperature paths are not uniquely determined by assemblages; England and Richardson's argument is the subject's most important caution.
- Diffusion erases profiles as $\sqrt{Dt}$, so a preserved profile is a constraint on the time spent hot.
- A thermochronological date is the time at which the rock passed a temperature that depends on grain size and cooling rate, not the time of an event.
- A suite of systems with different closure temperatures gives a cooling path; an age–elevation transect gives an exhumation rate.
- Ultra-high-pressure rocks require subduction to more than 90 km, and their return at rates of up to about a centimetre per year is best explained by buoyancy.
:::

## Exercises

::: exercise Diffusion length {level=1 check="10"}
Using $D = 4\times10^{-14}\ \mathrm{m^2\,yr^{-1}}$, how long does it take for diffusion to erase a chemical profile over $200\ \mu\mathrm{m}$? Give your answer in units of $10^5$ years.
::: solution
$t = L^2/D = (2\times10^{-4})^2/(4\times10^{-14}) = 4\times10^{-8}/4\times10^{-14} = 10^{6}$ years, that is $10$ units of $10^5$ years. The leverage of the square is enormous: at the same temperature a profile $2\ \mu\mathrm{m}$ wide is erased in a human lifetime, and one $200\ \mu\mathrm{m}$ wide survives a million years. Fine-grained rocks therefore preserve no zoning at all, and porphyroblasts preserve a great deal.
:::
:::

::: exercise Closure sensitivity {level=1 check="43.5"}
For a system with $E = 263\ \mathrm{kJ\,mol^{-1}}$ closing at $500^\circ\mathrm{C}$, how many kelvin is one decade of cooling rate worth? What would it be for the same $E$ at a closure temperature of $900^\circ\mathrm{C}$?
::: solution
$2.303\,RT_c^2/E = 2.303\times8.314\times773^2/263\,000 = 43.5\ \mathrm{K}$ per decade. At $900^\circ\mathrm{C}$ (1173 K) it is $2.303\times8.314\times1173^2/263\,000 = 100\ \mathrm{K}$. At fixed $E$ the sensitivity grows as $T_c^2$; real high-closure systems such as uranium–lead in zircon also have much larger activation energies, which partly offsets this.
:::
:::

::: exercise Which clock {level=1}
A granite gives a zircon uranium–lead age of 420 Ma and a biotite potassium–argon age of 395 Ma. What does each date?
::: solution
The zircon uranium–lead age dates **crystallisation**, because zircon closes above $900^\circ\mathrm{C}$, well above the solidus of a granite, and its uranium–lead system is not reset by later cooling at these temperatures. The biotite potassium–argon age dates **cooling through about $300^\circ\mathrm{C}$**, some 25 million years later. The difference is the time taken for the pluton and its roof to cool through some 400–500 degrees, which for a large pluton is entirely normal and for a small one is not.
:::
:::

::: exercise Path geometry {level=2}
State whether each path is clockwise or anticlockwise and give a setting: (a) pressure rises to 10 kbar while temperature rises to $650^\circ\mathrm{C}$, then pressure falls to 4 kbar while temperature rises to $750^\circ\mathrm{C}$; (b) temperature rises to $700^\circ\mathrm{C}$ at 2 kbar, then pressure rises to 8 kbar at $650^\circ\mathrm{C}$.
::: solution
(a) **Clockwise.** Burial and heating to a pressure peak, then decompression with continued heating to a temperature peak that post-dates the pressure peak. This is the classic collisional path: crustal thickening builds the pressure, and the heat arrives late, from thickening and from magmatism, while extensional collapse unloads the rock. (b) **Anticlockwise.** Heating first at shallow depth, then burial. This is less common and diagnostic: it requires heat that arrives before the load, and it is found where magma heats the crust and then thickens it, as in some magmatic arcs, and where crust heated by magmatism is later buried by thrusting.
:::
:::

::: exercise Garnet thermometry {level=2 check="653"}
Garnet with $X_{\mathrm{Mg}} = 0.13$ coexists with biotite of $X_{\mathrm{Mg}} = 0.40$. Using the calibration of [[mineralogy-petrology/metamorphic-reactions]], find the temperature in $^\circ\mathrm{C}$.
::: solution
$K_D = (0.87/0.13)/(0.60/0.40) = 6.692/1.500 = 4.46$. Then $2109/T = \ln 4.46 + 0.782 = 1.495 + 0.782 = 2.277$, so $T = 926\ \mathrm{K} = 653^\circ\mathrm{C}$. Note how little separates this from the garnet with $X_{\mathrm{Mg}} = 0.10$ against the same biotite in [[mineralogy-petrology/metamorphic-reactions]], which gives $546^\circ\mathrm{C}$: a change of $0.03$ in the magnesium number of the garnet is worth about $100\ \mathrm{K}$, which is why electron microprobe profiles, not spot analyses, are what metamorphic temperatures are built from.
:::
:::

::: exercise Non-uniqueness {level=2}
Give two different pressure–temperature paths that could produce the same observed assemblage — garnet + staurolite + kyanite + muscovite + quartz — and say what additional observation would distinguish them.
::: solution
**Path one:** prograde burial and heating through the staurolite zone into the kyanite field, reaching 10 kbar and $600^\circ\mathrm{C}$, with no retrogression. **Path two:** burial to 11 kbar and $650^\circ\mathrm{C}$, into the kyanite field, followed by decompression to 6 kbar at $550^\circ\mathrm{C}$, during which staurolite grew at the expense of garnet on the way back through the staurolite field. Both end with the same five phases.

The distinguishing observations are textural and chemical. If staurolite **overgrows** garnet and contains inclusions of kyanite, staurolite is younger and the path is retrograde. If staurolite is **included in** garnet and its own inclusions are garnet, the order is the other way. Garnet core-to-rim composition profiles settle it independently: a prograde garnet has falling calcium and rising magnesium, whereas a garnet that grew during decompression has a rim whose composition is set by the retrograde reaction and may show a reversal in both. This is why metamorphic petrology begins with a thin section and not with a thermometer.
:::
:::

::: exercise Exhumation rate {level=2 check="2.7"}
A UHP terrane's coesite-bearing eclogite gives a peak-pressure age of 150 Ma and a hornblende argon age of 120 Ma. Taking the peak at 100 km and the hornblende closure at 18 km, find the mean exhumation rate in $\mathrm{mm\,yr^{-1}}$.
::: solution
$(100 - 18)/(150 - 120) = 82/30 = 2.7\ \mathrm{km\,Myr^{-1}} = 2.7\ \mathrm{mm\,yr^{-1}}$. This is fast by orogenic standards but about three times slower than the [[#ex-uhp-rate]] example, and it is the more common number: it is compatible with exhumation by erosion and crustal-scale extension rather than requiring the buoyant return of a slab fragment.
:::
:::

::: exercise The partial retention zone {level=3}
Apatite fission-track ages are constant at $60\ \mathrm{Ma}$ below 1000 m elevation, then increase linearly to $180\ \mathrm{Ma}$ at 3000 m. Above 3000 m they are constant at $180\ \mathrm{Ma}$. Interpret, and say what the two plateaux mean.
::: solution
This is the classic signature of an exhumed **partial annealing zone**. Between 180 and 60 Ma the crust was nearly stable. Rocks then above about $60^\circ\mathrm{C}$ but below about $110^\circ\mathrm{C}$ lay in the partial annealing zone, where tracks form but are slowly shortened and partly erased, so their ages fell by an amount that grew with depth; rocks hotter than about $110$–$120^\circ\mathrm{C}$ kept no tracks at all; and rocks cooler than about $60^\circ\mathrm{C}$ kept their tracks intact. At about 60 Ma rapid exhumation began and lifted the whole column through the closure temperature within a short time.

The lower plateau (60 Ma below 1000 m) is made of rocks that were fully annealed until exhumation began, so they all record the same cooling age: 60 Ma is the start of rapid exhumation, and the fact that the age does not change with elevation shows that the exhumation was fast. The upper plateau (180 Ma above 3000 m) is made of rocks that were already cool and record an older cooling event. The sloping segment between them is the fossil partial annealing zone, and its slope is **not** an exhumation rate: dividing 2000 m by 120 Myr gives an absurdly slow $17\ \mathrm{m\,Myr^{-1}}$, which only records how ages varied with depth during the long stable period. The break in slope at the base of the fossil zone is what dates the onset of exhumation.
:::
:::

::: exercise Derive the closure sensitivity {level=3}
Starting from $\mathrm{d}T_c/\mathrm{d}\ln|\mathrm{d}T/\mathrm{d}t| = RT_c^2/E$, integrate to obtain $T_c$ as a function of cooling rate, and evaluate the result for $E = 263\ \mathrm{kJ\,mol^{-1}}$ between $10$ and $1000\ ^\circ\mathrm{C\,Myr^{-1}}$ starting from $T_c = 500^\circ\mathrm{C}$.
::: solution
Treating $E$ as constant and separating variables,
$$
\int_{T_1}^{T_2}\frac{\mathrm{d}T_c}{T_c^{2}} = \frac{R}{E}\int_{\dot T_1}^{\dot T_2}\mathrm{d}\ln\dot T
\quad\Longrightarrow\quad
\frac{1}{T_1} - \frac{1}{T_2} = \frac{R}{E}\ln\frac{\dot T_2}{\dot T_1}.
$$
With $T_1 = 773\ \mathrm{K}$, $\dot T_2/\dot T_1 = 100$, $E = 263\,000\ \mathrm{J\,mol^{-1}}$:
$$
\frac{1}{T_2} = \frac{1}{773} - \frac{8.314\times4.605}{263\,000} = 1.294\times10^{-3} - 1.455\times10^{-4} = 1.148\times10^{-3},
$$
so $T_2 = 871\ \mathrm{K} = 598^\circ\mathrm{C}$. The linearised estimate of [[#ex-tc]] gave $587^\circ\mathrm{C}$, an error of $11\ \mathrm{K}$ — acceptable, and the reason the linear form is used. The integrated form is better for large changes in cooling rate, but it also shows its own limit: $1/T_2$ falls to zero at a finite cooling rate, where $T_c$ would become infinite. That is physically meaningless and shows that the approximations (constant $E$, and the $T_c^2$ inside the logarithm ignored) fail for extreme rates; in practice no cooling rate can raise a closure temperature above the temperature from which the rock began to cool.
:::
:::

::: exercise The whole history {level=3}
A granulite-facies terrane gives: zircon uranium–lead ages of 1850 Ma from magmatic cores and 1820 Ma from overgrowths; a garnet samarium–neodymium isochron age of 1815 Ma; hornblende argon ages of 1780 Ma; biotite argon ages of 1700 Ma; and apatite fission-track ages of 350 Ma. Reconstruct the history and state the weakest link.
::: solution
**1850 Ma** — the protolith crystallises; the magmatic zircon cores date the original igneous rock. **1820 Ma** — a metamorphic zircon overgrowth grows during the peak of granulite-facies metamorphism, and the samarium–neodymium age of garnet at 1815 Ma confirms that the peak assemblage is the same age, which is a strong internal check because the two systems are chemically independent. **1780 Ma** — cooling through $500^\circ\mathrm{C}$, 40 million years after the peak, at a mean of roughly $7\ ^\circ\mathrm{C\,Myr^{-1}}$ from a peak near $800^\circ\mathrm{C}$. **1700 Ma** — cooling through about $300^\circ\mathrm{C}$, at an average of only $2.5\ ^\circ\mathrm{C\,Myr^{-1}}$ between 1780 and 1700 Ma; the rock now sits in the middle crust. **350 Ma** — the rock passes through about $110^\circ\mathrm{C}$, either during the final removal of the last few kilometres of cover or after being reheated beneath a Palaeozoic basin, which annealed the apatite tracks.

The weakest link is the **1700 Ma biotite age**. Biotite is the most easily disturbed of the common potassium–argon systems: it is the phase most likely to have been altered to chlorite by later fluids, and it loses or gains argon during even mild reheating or deformation, and it can also take up excess argon. A 1700 Ma biotite age might be a partly reset or argon-contaminated age that has not been recognised. The test is to step-heat the biotite by the $^{40}\mathrm{Ar}/^{39}\mathrm{Ar}$ method and look for a disturbed release pattern, and to compare it with muscovite or K-feldspar ages from the same rock.
:::
:::
