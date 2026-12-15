A mountain belt is the exposed part of a collision, and it is the only place where the deep structure of a convergent margin is laid bare for mapping. Orogens cover a fifth of the land surface, they build and destroy the continents, they control the rate at which the silicate weathering sink draws carbon dioxide from the atmosphere, and they are where most of the record of plate tectonics before the Cenozoic has been preserved. Structurally they are the hardest problem in the subject, because they combine every mechanism in this course — frictional faulting, ductile flow, folding, metamorphism, magmatism and erosion — operating simultaneously over tens of millions of years on a scale that no analogue experiment and no single field area can capture.

## Kinds of orogen

::: definition Orogen types {#def-orogen-types}
A **collisional (Himalayan-type) orogen** forms when two continental masses converge after the ocean between them has been subducted; it is characterised by crust twice the normal thickness, a mid-crustal low-strength layer, extrusion of the middle crust sideways, and Cretaceous to Palaeogene marine sediments thrust over the foreland. An **accretionary (Cordilleran-type) orogen** grows by the addition of terranes scraped from a downgoing plate onto the margin, and is characterised by a long, narrow, magmatically active belt of stacked thrust sheets, extensive plutonism, and a stratigraphy that is a jumble of oceanic fragments, island arcs and slivers of continent. An **Andean-type orogen** is a continental margin above a subduction zone without continental collision, with crust thickened by a factor of one and a half rather than two. An **orogen without a suture** — an accretionary prism raised above sea level, as in the Olympic Mountains of Cascadia — is the end member in which nothing has yet collided.
:::

::: definition Suture, terrane and tectonite {#def-suture}
A **suture** is the trace of a closed ocean, marked by a belt of ophiolite, by a change in the age and facies of the strata on either side, by high-pressure metamorphism, and by a match between the faunas or palaeomagnetic poles of the two margins. A **terrane** is a fault-bounded fragment of crust with a history, recorded in its stratigraphy, its fossils, its palaeomagnetism and its basement, that is different from that of its neighbours and therefore **exotic** or at least **displaced**. A **tectonite** is a strongly foliated metamorphic rock that has been transposed to the point where its original layering is no longer recoverable, and it is the characteristic rock of the core of every orogen.
:::

## The strength of a mountain belt

::: proposition The critical taper {#prop-taper}
A wedge of Coulomb material above a basal décollement is stable at a unique surface slope — the **critical taper** — at which the force pushing it from behind is exactly balanced by the strength of its interior and of its base. For a dry wedge with no basal strength the taper cannot exceed the internal friction angle, $\alpha \lesssim \varphi$; with pore fluid at a pressure ratio $\lambda = P_p/(\rho g d)$ the effective friction is reduced in the proportion $1-\lambda$, so
$$
\tan\alpha_c \approx (1-\lambda)\tan\varphi .
$$
Observed taper angles of accretionary prisms are $3^\circ$–$9^\circ$ and of collisional orogens $1^\circ$–$3^\circ$, against an internal friction angle of $25^\circ$–$35^\circ$ — which requires either high pore pressure or a weak basal décollement, or both.
:::

::: example Why the Himalaya is only 2° wide-angled {#ex-taper}
Take an orogen with internal friction angle $\varphi = 30^\circ$ and a pore-pressure ratio $\lambda = 0.90$ in its upper crust. Find the critical taper. Then take the same orogen with $\lambda = 0.4$ and comment on the result.
::: solution
$$
\lambda = 0.90:\quad \tan\alpha_c = 0.10\times0.577 = 0.0577 \quad\Longrightarrow\quad \alpha_c = 3.3^\circ;
$$
$$
\lambda = 0.40:\quad \tan\alpha_c = 0.60\times0.577 = 0.346 \quad\Longrightarrow\quad \alpha_c = 19.1^\circ .
$$
The observed taper of the Himalaya and Tibet, measured from the topography and from the depth to the detachment, is about $1^\circ$–$2^\circ$, and that of the Himalayan front itself a little more. The high-pore-pressure calculation comes close to it ($\lambda = 0.94$ would give $2^\circ$); the low-pore-pressure calculation does not, and would require a mountain belt with slopes of twenty degrees throughout its interior, which is not what is there.

This is the strongest and most general argument in the subject for overpressured fluids in the middle and upper crust of collisional orogens, and it is corroborated by three independent observations: the focal depths of earthquakes in Tibet stop at 20–25 km, which is where the crust becomes too hot to break; the geodetically measured strain is distributed rather than localised on the range-front faults; and the Tibetan plateau has a low seismic-wave-velocity layer at 15–20 km depth that has been read as partial melt or as brine. The taper argument is a statement about the whole orogen's strength, made from a topographic profile, and it is one of the few places in geology where a large mechanical conclusion follows from a small measurement.
:::
:::

::: widget plot
f: atan((1-x)*tan(30*pi/180))*180/pi
x: 0, 0.98
y: 0, 32
hlines: 2
vlines: 0.9
labels: \text{critical taper}
caption: The critical taper of a Coulomb wedge with internal friction angle $30^\circ$, plotted against the pore-pressure ratio $\lambda$. The curve is flat for low $\lambda$ and collapses steeply as $\lambda$ approaches one: at hydrostatic pressure ($\lambda \approx 0.4$ in most of the upper crust) the taper is about two-thirds of the friction angle, but at $\lambda = 0.9$ it is $3.3^\circ$, and at $\lambda = 0.95$ it is $1.7^\circ$. The horizontal line marks the observed taper of the Himalaya–Tibet, about $2^\circ$, which the curve reaches at $\lambda \approx 0.94$; the vertical line marks the $\lambda = 0.9$ of [[#ex-taper]]. The message is that a mountain belt's height is a measurement of its fluid pressure, and that a small change in $\lambda$ — the overpressuring caused by a low-permeability seal, or the depressurisation caused by a major erosion event — changes the whole orogen's stability.
:::

::: history
The mechanical interpretation of mountain belts begins with the contracting-Earth theory of James Dana and Eduard Suess, which explained folding and thrusting as the wrinkles of a cooling planet, and with the counter-argument of the "fixedists" who invoked vertical movements instead. Alfred Wegener (Wegener), from 1912, and Émile Argand, in *La tectonique de l'Asie* of 1924, supplied the decisive image: the Himalaya and Tibet as the product of India's collision with Asia. Hans Stille's geosynclinal school and the American geosynclinal school of Marshall Kay fought the argument through the 1940s and 1950s, and it was closed not by field geology but by the marine geophysics of the 1960s. Sam Carey (Carey), whose 1955 paper on the orocline concept introduced the idea that a mountain belt can be bent by the rotation of the blocks that carry it, reopened the geometric question; and the modern synthesis begins with the 1970 paper of John Dewey and John Bird on mountain belts and the new global tectonics, and the 1975 paper of Peter Molnar and Paul Tapponnier (Tapponnier), which read the great strike-slip faults of Asia, mapped from satellite images and earthquake focal mechanisms, as the means by which crust is pushed aside by India's indentation — an idea developed in the plasticine experiments of Tapponnier and colleagues in 1982 and argued over ever since. The critical-taper theory came from the mechanics of soils, was formalised for fold-and-thrust belts and accretionary prisms by Davis, Suppe and Dahlen in 1983, and was extended to collisional orogens by Barr and Dahlen; the coupling of erosion and tectonics came from the work of Peter Koons and the modelling school of Beaumont, Willett and Whipple in the 1990s.
:::

## Crustal thickness and elevation

::: example How high should Tibet be? {#ex-tibet}
By Airy isostasy, with $\rho_c = 2700$ and $\rho_m = 3300\ \mathrm{kg\,m^{-3}}$ and a reference crust of 30 km at sea level, what elevation should a 70-km-thick crust support? The Tibetan plateau stands at 5 km. What does the discrepancy imply?
::: solution
$$
E = (h_c - h_0)\left(1 - \frac{\rho_c}{\rho_m}\right) = (70 - 30)\times\left(1 - \frac{2700}{3300}\right) = 40\times0.182 = 7.3\ \mathrm{km}.
$$
The plateau is 2.3 km lower than a simple Airy column predicts. Three explanations are available and all three may be partly right. The lower crust beneath Tibet may be **denser** than normal, because it is partly eclogitised, and a dense root pulls the surface down. The mantle lithosphere beneath the southern plateau is **cold and dense**, because Indian lithosphere has been thrust under it, and that pulls the surface down too. And the **reference crust** may be too thin: with 35 km instead of 30 km at sea level the prediction falls to 6.4 km. Hot mantle or a partially molten layer in the crust, for both of which there is evidence beneath parts of Tibet, works the other way: it makes the column lighter and raises the surface, so it cannot explain the deficit.

The calculation is worth doing in every orogen, because the sign of the discrepancy is diagnostic. A plateau **higher** than Airy predicts is being supported by dynamic topography from the convecting mantle, or by the flexural strength of a strong lithosphere. A plateau **lower** than Airy predicts has a dense root or cold, dense mantle beneath it. Either way, a plateau several kilometres high stores gravitational potential energy and tends to spread laterally, which is what the eastward extrusion of Tibet and the extensional grabens of its interior record.
:::
:::

::: example Shortening across an orogen {#ex-shortening}
A 600-km-wide transect across a collisional orogen is restored from its present state to a horizontal precursor. In the upper crust it yields 180 km of shortening on frontal thrusts, 240 km on a system of imbricate thrusts and 90 km of layer-parallel shortening recorded in bed thickening. Independently, seismic refraction shows a Moho at 70 km beneath the plateau, against a Precambrian precursor crust 35 km thick. Find the thickening factor $\beta$ (here the original length divided by the present length, or the present thickness divided by the original) from each route and reconcile them.
::: solution
The upper-crustal structures give a total shortening of
$$
180 + 240 + 90 = 510\ \mathrm{km},
$$
over a restored length of $600 + 510 = 1110\ \mathrm{km}$, so
$$
\beta_\text{upper} = \frac{1110}{600} = 1.85 .
$$
The crustal thickness gives, independently,
$$
\beta_\text{deep} = \frac{70}{35} = 2.00 .
$$
The two agree to within eight per cent, and that agreement is the whole point: it means the shortening measured in the brittle upper crust accounts for essentially all of the crustal thickening, that little has been taken up by ductile flow out of the section, and that the cross-section from the surface to the Moho is **balanced**.

Had the two numbers disagreed badly — say 1.5 from the structures and 2.0 from the Moho — the missing 0.5 would have to go somewhere: shortening below the deepest imaged thrust, crustal flow out of or into the transect, or a transect that is not perpendicular to the shortening direction. The comparison of a structural $\beta$ with a crustal-thickness $\beta$ is the standard closure test of every orogen transect, and it is the reason the deep seismic reflection profiles of the Alps, Tibet and the Himalaya were worth the money they cost.
:::
:::

::: quiz
A mountain belt has a crustal thickness of 62 km and a mean elevation of 5.0 km, against an Airy prediction of 5.8 km. What does the discrepancy suggest?
- [ ] The crust is less dense than assumed.
- [x] The crustal root, or the mantle lithosphere beneath it, is denser than normal.
- [ ] The belt is being supported by the flexural strength of the lithosphere.
- [ ] The measurement of crustal thickness is too high.
::: solution
A lower-than-predicted elevation means the column is less buoyant than a simple two-layer Airy column, which happens if the root is dense — eclogitised lower crust — or if the mantle lithosphere beneath it is cold and dense. A crust that is *less* dense would stand *higher*, and so would one resting on hot, light mantle. Flexural support from a strong lithosphere also raises an orogen rather than lowering it, and would make the discrepancy go the other way.
:::
:::

## Exhumation and the record

::: definition Exhumation of deep rocks {#def-exhumation}
High-pressure and ultra-high-pressure rocks are exhumed by a combination of processes whose relative importance is the subject of a large and unresolved argument: **erosion** at the surface, **extensional faulting** that unloads the crust and lets it rise, **buoyant ascent** of a crustal fragment lighter than the mantle it displaces, **channel flow** of a weak mid-crustal layer out from beneath the load, and **underplating** that buries and then exhumes. The observable is a pressure–temperature–time path, and the shapes of the paths distinguish the mechanisms: buoyant return gives a cold, fast, near-isothermal decompression path; erosion gives a path in which pressure and temperature fall together; and channel flow gives a near-isothermal decompression at high temperature followed by rapid cooling.
:::

::: example Which mechanism exhumed these granulites? {#ex-exhume}
A granulite-facies terrane gives a peak of $12\ \mathrm{kbar}$ and $850^\circ\mathrm{C}$ at 520 Ma, and a pressure–temperature path that decompressed from 12 to 5 kbar while cooling by only $30^\circ\mathrm{C}$, then cooled through the argon-closure temperatures of hornblende and biotite at 505 and 490 Ma. Which exhumation mechanism does the path favour, and what is the mean exhumation rate?
::: solution
The rock rose from about 40 km to 18 km — 22 km — in the 15 million years between 520 and 505 Ma at most, a mean rate of at least
$$
\frac{22\ \mathrm{km}}{15\ \mathrm{Myr}} = 1.5\ \mathrm{km\,Myr^{-1}} = 1.5\ \mathrm{mm\,yr^{-1}},
$$
and then cooled from about $820^\circ\mathrm{C}$ to about $500^\circ\mathrm{C}$, the closure temperature of hornblende, by 505 Ma, and on to about $280^\circ\mathrm{C}$, that of biotite, by 490 Ma, at about $15\ ^\circ\mathrm{C\,Myr^{-1}}$ in the later interval.

The near-isothermal decompression is the diagnostic feature. Erosion alone cannot do it: a column eroded at $1.5\ \mathrm{mm\,yr^{-1}}$ follows a geotherm of $25\ ^\circ\mathrm{C\,km^{-1}}$ and would cool by $22\times25 = 550^\circ\mathrm{C}$, not $30^\circ\mathrm{C}$. The rock must have risen through a **near-adiabatic** regime, which means either buoyant ascent of a hot, low-density fragment or lateral channel flow of the middle crust beneath a load, both of which move rock upward faster than heat can diffuse out of it. The subsequent cooling through the argon closure temperatures is then the arrival of the fragment at a level where erosion can act, and the interval of at most 15 million years after the peak is the time of buoyant rise.

The discriminating observation between buoyancy and channel flow is the **lateral extent** of the exhumed terrane. A buoyant fragment is tens of kilometres across and has steep boundaries; a channel-flow sheet is hundreds of kilometres along strike, is bounded above and below by mylonites, and carries a stretching lineation parallel to the direction of flow over its whole length. The Tso Morari eclogites of Ladakh and the high-pressure granulites of southern India sit at the two ends of this argument, and it is not closed.
:::
:::

::: warning An orogen's structure is a record of its topography, and its topography is a record of its structure
The circularity is real and it is the central difficulty of the subject. The structure of an orogen — the fault geometry, the taper, the distribution of strain — determines the topography by isostasy and by the strength of the crust. The topography determines the erosion, which determines where sediment is deposited, which determines where the crust is unloaded, which determines the stresses that drive the faulting. Erosion is therefore not a boundary condition on an orogen's evolution but a participant in it, and the observation that modern orogens' structures correlate with their drainage patterns — the syntaxes of Nanga Parbat and Namcha Barwa at the two ends of the Himalaya, the asymmetric strain of the Alps, the migration of the foreland folds of the Jura in step with the growth of the Aar massif — is the evidence that the coupling is strong.

The consequence for interpretation is uncomfortable. A structural geologist who restores an orogen to its "shortened state" without accounting for the erosion that has removed half of it is restoring to a geometry that never existed, and a basin analyst who treats sediment supply as independent of the tectonics is making the same error from the other side. The models that handle this — the coupled thermomechanical codes with an erosion law — reproduce the first-order shapes of real orogens, and they also show that the same boundary conditions can give several very different structures depending on the erosion parameters. Which is a warning and not a failure: the structure is not determined by the convergence rate alone.
:::

## Transform and strike-slip systems

::: definition Transform faults, transcurrent faults and oblique motion {#def-transform}
A **transform fault** is a strike-slip fault that is itself a plate boundary: it ends at a ridge, a trench or another transform, and it slips at the full relative velocity of the two plates. Most are short and join segments of mid-ocean ridges; a few, such as the San Andreas fault, the Alpine Fault of New Zealand and the Dead Sea fault, cut continents. A **transcurrent fault** is a strike-slip fault inside a plate, such as the Altyn Tagh fault north of Tibet; its slip dies out towards its ends, where it passes into thrusts, folds or normal faults. Where the plates do not move exactly parallel to the fault, the boundary is **transpressional** (strike-slip with shortening, giving ridges and fold belts) or **transtensional** (strike-slip with extension, giving basins).
:::

The cross-section of a large strike-slip zone is different from that of a thrust belt. At the surface the fault often splits upwards into several branches that join at depth, a **flower structure**: positive, with uplifted blocks, where there is transpression, and negative, with a sagging centre, where there is transtension. Below about $15\ \mathrm{km}$ the frictional fault passes into a vertical ductile shear zone with a horizontal stretching lineation ([[structural-geology/shear-zones]]). The small-scale fractures, and the basins and uplifts at steps between segments, are treated in [[structural-geology/fractures-faults#def-riedel]].

::: example A small angle builds a mountain range {#ex-transpression}
Along central California the Pacific plate moves past the Sierra Nevada block at $39\ \mathrm{mm\,yr^{-1}}$, in a direction that differs by $5^\circ$ from the strike of the San Andreas fault, so that the two sides also converge. Find the rate of motion parallel to the fault (which the San Andreas shares with its neighbours), the shortening rate across it, and the shortening accumulated in $4\ \mathrm{Myr}$.
::: solution
Resolve the velocity along and across the fault:
$$
v_\parallel = 39\cos5^\circ = 38.9\ \mathrm{mm\,yr^{-1}}, \qquad v_\perp = 39\sin5^\circ = 3.4\ \mathrm{mm\,yr^{-1}} .
$$
In $4\ \mathrm{Myr}$ the shortening is $3.4\times4 = 14\ \mathrm{km}$, against $156\ \mathrm{km}$ of strike-slip. The fault-parallel motion is hardly reduced by the obliquity, yet the small remainder is enough to fold and thrust the Coast Ranges, whose fold axes lie nearly parallel to the fault. Folds parallel to a strike-slip fault mean that the fault is weak: it takes up the shear, and the shortening is left to the rocks beside it.
:::
:::

The offset of a strike-slip fault is measured by matching **piercing points**: features that the fault has cut in two, such as the edge of a volcanic field, an ultramafic belt or a river channel. The Pinnacles and Neenach volcanic rocks of California, about $23\ \mathrm{Myr}$ old, lie some $315\ \mathrm{km}$ apart on opposite sides of the San Andreas fault, and the Dun Mountain ophiolite belt of New Zealand is offset by about $480\ \mathrm{km}$ on the Alpine Fault. A vertical fault that moves horizontally does not repeat or cut out strata in a well, which is why such displacements were long doubted: the New Zealand offset was recognised by Harold Wellman only in the 1940s, and the San Andreas offset was argued in full by Mason Hill and Thomas Dibblee in 1953.

## Where this leads

The structures described here are built from the parts in [[structural-geology/fractures-faults]], [[structural-geology/folds]] and [[structural-geology/shear-zones]]; the metamorphism they record is in [[mineralogy-petrology/metamorphic-reactions]] and [[mineralogy-petrology/pt-paths]]; the isostasy and flexure are in [[geophysics/gravity-isostasy]] and [[geophysics/flexure]]; the sediment they shed is in [[sedimentology/basins-sequences]]; and the erosion that shapes them is in [[geomorphology/landscape-evolution]].

::: summary
- Orogens are of three main kinds — collisional, accretionary and Andean-type — and they differ in whether continental crust is subducted, whether terranes are added, and how much the crust is thickened.
- A mountain belt's taper angle is a measurement of its strength, and the observed 1°–3° tapers require near-lithostatic pore pressure or a weak décollement.
- Airy isostasy predicts an elevation from the crustal thickness, and the sign of the discrepancy tells you whether the column is denser than assumed, or is held up by hot mantle, dynamic support or flexure.
- Shallow and deep shortening are the same shortening at different levels; they must be combined in a balanced section, not added.
- Near-isothermal decompression proves that a rock rose faster than heat could diffuse, which requires buoyancy or channel flow rather than erosion.
- Erosion and tectonics are coupled: the structure shapes the topography and the topography drives the erosion that shapes the structure.
- A transform fault is a plate boundary and slips at the full plate rate; a few degrees of obliquity add the shortening or extension that builds ranges or basins beside it.
:::

## Exercises

::: exercise Orogen type {level=1}
An orogen contains a 200-km-long belt of stacked oceanic sediments, chert and pillow basalt sandwiched between continental-margin strata, together with a 600-km-long calc-alkaline batholith. Classify it.
::: solution
An **accretionary (Cordilleran-type)** orogen. The oceanic slice is an accretionary prism or a set of exotic terranes — the "ophiolite mélanges" of a subduction complex — and the batholith records the magmatism of the subduction zone that was active while they were being scraped off. A collisional orogen would instead show a suture with a match of strata on either side, crust twice normal thickness, and little calc-alkaline magmatism after collision.
:::
:::

::: exercise Critical taper {level=1 check="6.6"}
For $\varphi = 30^\circ$ and $\lambda = 0.8$, find the critical taper.
::: solution
$\tan\alpha_c = 0.2\times0.577 = 0.115$, so $\alpha_c = 6.6^\circ$. This is in the range of natural accretionary prisms, which is why they are thought to be near critically stressed with moderately overpressured pore fluids.
:::
:::

::: exercise Isostasy {level=1 check="3.6"}
By Airy isostasy with the densities of [[#ex-tibet]], what elevation does a 50-km-thick crust support?
::: solution
$E = (50-30)\times0.182 = 3.6\ \mathrm{km}$. This is roughly the elevation of the Altiplano, whose crust is, however, 60–70 km thick: like Tibet, it stands lower than a simple Airy column predicts.
:::
:::

::: exercise Terrane test {level=2}
A fault-bounded block in a Cordilleran belt carries Late Jurassic limestones with Tethyan faunas, a Permian basalt with mid-ocean-ridge chemistry, and a palaeomagnetic pole indicating 30° palaeolatitude when the surrounding autochthon was at 5°. List the criteria that establish it as an exotic terrane and say which is strongest.
::: solution
Four criteria are present: **faunal** (Tethyan species in a belt whose margin strata carry Boreal or Pacific faunas), **stratigraphic** (a Permian mid-ocean-ridge basalt, which requires an ocean that is not otherwise present), **palaeomagnetic** (a 25° discrepancy in palaeolatitude), and **structural** (a fault-bounded block with a boundary that is a thrust or a strike-slip fault).

The palaeomagnetic criterion is the strongest, because it is a measurement of latitude and is not open to an interpretation in terms of facies or of migration of a fauna; the others can sometimes be explained by a facies change, by an ocean that has since been entirely subducted, or by a rotation about a vertical axis. The caveat is that palaeomagnetism gives latitude and only a poor constraint on longitude, so a terrane may have travelled thousands of kilometres east–west and be undetectable by this method — which is why the strike-slip faults of British Columbia and New Zealand are inferred from the match of terranes along their length rather than from their palaeolatitude.
:::
:::

::: exercise Exhumation rate {level=2 check="2.5"}
An eclogite exhumed from 60 to 20 km depth between 130 and 114 Ma. Find the mean exhumation rate in $\mathrm{mm\,yr^{-1}}$.
::: solution
$(60-20)\times10^{6}\ \mathrm{m}/(16\times10^{6}\ \mathrm{yr}) = 2.5\ \mathrm{mm\,yr^{-1}}$. This is fast — an order of magnitude faster than typical orogenic exhumation — and it is usually attributed to buoyant return rather than erosion, since erosion that fast is sustained for millions of years only in a few places, such as the syntaxes of the Himalaya.
:::
:::

::: exercise Cooling rate {level=2 check="15"}
Using the [[#ex-exhume]] example, what was the mean cooling rate between the hornblende and biotite argon closure temperatures of $500$ and $280^\circ\mathrm{C}$, in $^\circ\mathrm{C\,Myr^{-1}}$?
::: solution
$(500-280)/(505-490) = 220/15 = 14.7\ ^\circ\mathrm{C\,Myr^{-1}}$, about 15. Combined with an exhumation rate of $1.5\ \mathrm{mm\,yr^{-1}}$ this gives a palaeogeothermal gradient of $14.7/1.5 = 9.8\ ^\circ\mathrm{C\,km^{-1}}$ during cooling — a low gradient, consistent with the rapid unroofing of hot rock by thrusting or by extension rather than with steady-state conduction.
:::
:::

::: exercise Sediment flux and taper {level=3}
Sediment accumulates at 2 mm/yr on the front of an orogenic wedge and in the foreland next to it. Using the critical-taper idea, explain how this affects the way the wedge advances, and predict what happens to the internal structure when the sediment supply stops and erosion takes over.
::: solution
Sediment laid down on the front of the wedge thickens it there without any deformation, so the wedge reaches its critical taper, or exceeds it, sooner than it would by thrusting alone. A wedge at or above critical taper does not need to shorten internally: it slides forward as a whole on its décollement, and new frontal thrusts break out far ahead, beneath the freshly deposited sediments. The result is a small number of long thrust sheets carrying sedimentary sections several kilometres thick, with piggyback basins on their backs, as in the Subandean belt.

When the supply stops and erosion removes material from the wedge, the taper falls below the critical value: the wedge is **subcritical** and can no longer slide forward as a whole. It must rebuild its taper by **internal shortening**: older thrusts behind the front are reactivated, out-of-sequence thrusts cut through the existing sheets, and the topography steepens again in the interior while the frontal thrusts fall idle. The prediction is testable in the field, because growth strata in the foreland and in the piggyback basins date the movement on each thrust, and thermochronology dates the erosion; if the model is right, the switch to out-of-sequence thrusting should follow the increase in erosion.
:::
:::

::: exercise A synthesis {level=3}
A collisional orogen shows: a 400-km-wide plateau at 4.8 km elevation with a 68-km crust; a low-velocity layer at 18–22 km depth; a foreland basin 800 km wide with 7 km of Neogene sediment; and a set of north–south-striking extensional grabens in the plateau's interior with 2 km of throw and ages younger than 8 Ma. Interpret the whole, and identify the weakest link.
::: solution
The crustal thickness of 68 km should support 6.9 km by Airy isostasy, so the plateau at 4.8 km is 2.1 km low — the root or the mantle lithosphere beneath it is dense — and the thick, high crust tends to spread under its own weight. The low-velocity layer at 18–22 km is the mid-crustal channel: partially molten or brine-bearing, weak, and the décollement along which the upper crust is spreading. The 7 km of foreland sediment is the flexural load of the growing wedge and the mass that has been eroded off it, and its thickness requires an erosion rate of order 1–2 mm/yr sustained over the Neogene. The extensional grabens are the diagnostic structure: they record the **gravitational collapse** of the overthickened crust, with the upper crust extending east–west while the middle crust flows outward beneath it.

The weakest link is the interpretation of the low-velocity layer. Partial melt at 18–22 km requires temperatures of 700–800 $^\circ$C at that depth, which implies a crustal geotherm far above conduction and implies that the middle crust is mechanically weak — the assumption on which the whole channel-flow or extrusion model rests. An alternative reading of the same low velocity is a layer of aqueous brine or of aligned micas in a rock that is strong and cold, in which case the middle crust is not weak, the channel-flow model fails, and the plateau's evolution must be explained by pure shear thickening and by erosion-driven collapse instead. The two readings are distinguished by the heat flow, by the magnetotelluric conductivity, and by the xenolith and earthquake evidence for the temperature at that depth — and they are not yet distinguished.
:::
:::

::: exercise Rate from an offset {level=1 check="19"}
The Dun Mountain ophiolite belt is offset by $480\ \mathrm{km}$ on the Alpine Fault. If the slip accumulated over $25\ \mathrm{Myr}$, what was the mean slip rate in $\mathrm{mm\,yr^{-1}}$? (Nearest whole number.)

::: solution
$480\ \mathrm{km}/25\ \mathrm{Myr} = 19.2\ \mathrm{km\,Myr^{-1}} = 19\ \mathrm{mm\,yr^{-1}}$. The present rate is higher, roughly $27\ \mathrm{mm\,yr^{-1}}$, so the fault has speeded up or the slip began later than assumed: an offset and an age give only an average.
:::
:::
