A metamorphic rock is a record of an environment that no longer exists. Its minerals grew in the solid state, at depth, under pressures and temperatures that the rock has since travelled back through, and they preserve both the conditions of their growth and, if they are lucky, the path between them. The whole discipline rests on a single fact established in the last chapter: for a given bulk composition, a given pressure and temperature permit exactly one equilibrium assemblage, and that assemblage can be read from the rock. Metamorphic petrology is therefore a decoding exercise, and the reactions that make it possible are of two kinds: those that depend mainly on temperature, which serve as thermometers, and those that depend mainly on pressure, which serve as barometers.

## Facies, isograds and index minerals

::: definition Metamorphism, protolith and facies {#def-metamorphism}
**Metamorphism** is the mineralogical and textural change of a rock in the solid state, driven by changes of pressure, temperature and fluid composition, at conditions above those of diagenesis and below those at which it melts. The original rock is the **protolith**. A **metamorphic facies** is a set of assemblages that can form from protoliths of any composition within a given range of pressure and temperature; the boundaries between facies are therefore reaction surfaces in $P$–$T$ space, not arbitrary lines. A **facies series** is the sequence of facies a terrain passes through along a prograde path, and it names the geodynamic setting: a Buchan series is hot and low-pressure, an Abukuma series is very hot and very low-pressure, a Barrovian series is intermediate, and a Sanbagawa series is cold and high-pressure.
:::

::: definition Isograd, index mineral and zone {#def-isograd}
An **isograd** is the surface in a metamorphic terrain at which a particular mineral first appears in a particular bulk composition; the region between two isograds is a **zone**, and the mineral that defines it is the **index mineral**. Isograds are reaction surfaces, so they are three-dimensional, they are folded with their host, and — critically — they occur at different positions in rocks of different bulk composition. The Barrovian sequence in pelitic rock, from low to high grade, is **chlorite, biotite, garnet, staurolite, kyanite, sillimanite**, and it remains the standard field subdivision of any Barrovian terrain.
:::

::: warning An isograd is not a contour of temperature
The temptation is to read the first appearance of garnet as a $500^\circ\mathrm{C}$ isotherm. It is not. An isograd is the trace of a reaction, and a reaction depends on pressure, on the activity of water, on the bulk composition of the rock, and on whether the rock actually reached equilibrium. In practice the garnet isograd in a pelite and the actinolite–hornblende isograd in an adjacent metabasite do not coincide, because they are different reactions with different slopes; and where heating is fast a reaction can be overstepped, so that the isograd lies at a higher temperature than the equilibrium reaction would predict, because the rock did not have time to catch up. Isograds map the *rock's* history, not the field's temperature.
:::

## The reactions that matter

::: example The aluminium silicate triple point {#ex-alsiv}
The three polymorphs of $\mathrm{Al_2SiO_5}$ — andalusite, kyanite and sillimanite — define the most famous univariant diagram in geology. The triple point lies at about $500^\circ\mathrm{C}$ and $3.8\ \mathrm{kbar}$, and three univariant curves radiate from it, each with a slope of order ten to twenty bar per kelvin: positive for the andalusite–kyanite and kyanite–sillimanite curves, negative for the andalusite–sillimanite curve. Sketch the diagram and read off the three paths.
::: solution
$$
\text{andalusite} \rightleftharpoons \text{kyanite} \rightleftharpoons \text{sillimanite}
$$
Andalusite occupies the low-pressure corner, kyanite the high-pressure corner, sillimanite the high-temperature corner. Kyanite is the densest polymorph, with a molar volume of $44.1\ \mathrm{cm^3}$ against andalusite's $51.5$ and sillimanite's $49.9$, and away from the boundaries the phase rule allows only one of them to be stable at a given pressure and temperature.

Three paths, three settings. A **low-pressure, high-temperature** path — contact aureole, extensional terrain, Buchan or Abukuma facies — crosses the andalusite–sillimanite boundary and gives andalusite then sillimanite, with kyanite never appearing. A **Barrovian** path runs at higher pressure through the kyanite field and crosses into sillimanite at higher grade, giving kyanite then sillimanite. A **high-pressure** path, in a subduction zone or beneath a very thick crust, stays in the kyanite field throughout. Finding kyanite in a metamorphic terrain therefore means the rock reached more pressure than the andalusite field allows — above about $4\ \mathrm{kbar}$ at $500^\circ\mathrm{C}$ and about $7\ \mathrm{kbar}$ at $650^\circ\mathrm{C}$ — whatever its later history. Finding andalusite and sillimanite together with no kyanite, and no relict of any kind, means it never did.

A boundary is a line, not a point: knowing only that a rock crossed it ties pressure and temperature together, at roughly one kilobar per hundred kelvin, and one independent estimate, such as a temperature from a thermometer, is needed to fix the other. A $50\ \mathrm{K}$ error in that temperature becomes an error of about half a kilobar in the pressure.
:::
:::

::: example Three isograds that coincide {#ex-three-isograds}
Suppose that in a belt of metamorphosed rock three isograds, each marking a different reaction in a different rock type, lie within a few hundred metres of one another over tens of kilometres, although the belt was buried to pressures that range from 4 to 12 kbar along its length. What does that require of the reactions?
::: solution
It requires that all three reactions have a **very large $\mathrm{d}P/\mathrm{d}T$**, so that on a pressure–temperature diagram they are nearly vertical lines and occur at essentially the same temperature whatever the pressure. By the Clausius–Clapeyron relation of [[#prop-barometer]] that means a volume change $\Delta V$ that is very small compared with the entropy change $\Delta S$, so that the ratio $\Delta S/\Delta V$ is large: a slope of a hundred bar per kelvin or more. An 8-kbar range of pressure then moves each reaction by less than a hundred kelvin.

The coincidence is good evidence of two things. If isograds were merely contours along which a mineral became common in some general sense, isograds in different rock types would not run together across changing pressure. That they do shows that each is an equilibrium reaction controlled by temperature, and that the rocks really did record equilibrium conditions. The corollary is a useful tool: the isograd of a steep reaction is a thermometer that works whatever the pressure, and it works in rocks too fine-grained for any mineral chemistry.
:::
:::

::: example Decarbonation and the fluid buffer {#ex-dqf}
In siliceous dolomitic limestone the reaction
$$
\mathrm{dolomite} + 2\,\mathrm{quartz} \longrightarrow \mathrm{diopside} + 2\,\mathrm{CO_2}
$$
depends strongly on the composition of the fluid: at a given pressure it runs at a temperature some hundreds of kelvin lower in a water-rich fluid than in pure $\mathrm{CO_2}$. What does a rock in which this reaction has run tell you about the fluid, and why are marbles such good recorders of fluid flow?
::: solution
The reaction is a **buffer on fluid composition**. If the fluid passing through the rock is more $\mathrm{CO_2}$-rich than the equilibrium value, the reaction runs to the left and consumes carbon dioxide by making dolomite; if it is more water-rich, the reaction runs to the right and releases carbon dioxide until the equilibrium ratio is restored. A rock of this bulk composition therefore cannot record the fluid's original composition, only the buffered one — and that is exactly why it records something better: the fact that fluid flowed, and in what direction.

Marbles are the best natural recorders of channelised fluid flow because decarbonation reactions release $\mathrm{CO_2}$ in large amounts and are extremely sensitive to the fluid's $\mathrm{CO_2}$ activity. A diopside-bearing band a few metres wide, surrounded by dolomite + quartz marble that has not reacted, means that a water-rich fluid was focused through that channel and drove the reaction to completion; the amount of reaction gives the time-integrated volume of fluid that passed through the channel. Where the same stratigraphy is unreacted over kilometres, little fluid passed and the metamorphic fluid moved somewhere else entirely.
:::
:::

::: quiz
A pelite contains andalusite overgrown by sillimanite, and no kyanite at any stage. What does that record?
- [ ] Burial to more than 10 kbar followed by exhumation.
- [x] Heating at low pressure, below about 4 kbar throughout.
- [ ] Heating and simultaneous pressurisation along a subduction path.
- [ ] The rock never reached equilibrium, so nothing can be inferred.
::: solution
Andalusite then sillimanite with no kyanite at all — not even as a relict core — means the rock stayed on the low-pressure side of the kyanite field throughout, that is below about 4 kbar, while its temperature rose through the andalusite–sillimanite boundary. This is the classic low-pressure, high-temperature path of a Buchan or Abukuma terrain, and it is the opposite of a subduction or collisional-burial path.
:::
:::

## Thermometers and barometers

::: definition Exchange reactions and the distribution coefficient {#def-exchange}
An **exchange reaction** swaps one cation for another between two phases without changing the number of moles of any component:
$$
\mathrm{Mg_3Al_2Si_3O_{12}} + \mathrm{Fe\text{-}biotite} \rightleftharpoons \mathrm{Fe_3Al_2Si_3O_{12}} + \mathrm{Mg\text{-}biotite}.
$$
Because the reaction involves no change in the number of gas molecules and only a small volume change, its equilibrium constant depends on temperature and only weakly on pressure — which is what makes it a thermometer. The measured quantity is the **distribution coefficient**
$$
K_D^{\mathrm{Fe\text{-}Mg}} = \frac{(\mathrm{Fe}/\mathrm{Mg})^{\text{garnet}}}{(\mathrm{Fe}/\mathrm{Mg})^{\text{biotite}}} .
$$
:::

::: example The garnet–biotite thermometer {#ex-gtbi}
The experimental calibration of the garnet–biotite exchange thermometer by Ferry and Spear (1978), at a pressure of about 2 kbar, is
$$
\ln K_D^{\mathrm{Fe\text{-}Mg}} = \frac{2109}{T} - 0.782 ,
$$
with $T$ in kelvin. Garnet from a pelitic gneiss has $X_{\mathrm{Mg}} = 0.15$ and coexisting biotite has $X_{\mathrm{Mg}} = 0.42$. Find the peak-metamorphism temperature, and estimate the effect of a $0.02$ error in each analysis.
::: solution
$$
(\mathrm{Fe}/\mathrm{Mg})^{\text{gt}} = \frac{0.85}{0.15} = 5.67, \qquad
(\mathrm{Fe}/\mathrm{Mg})^{\text{bi}} = \frac{0.58}{0.42} = 1.381, \qquad
K_D = \frac{5.67}{1.381} = 4.10 .
$$
Then
$$
\frac{2109}{T} = \ln 4.10 + 0.782 = 1.412 + 0.782 = 2.194
\quad\Longrightarrow\quad
T = 961\ \mathrm{K} = 688^\circ\mathrm{C},
$$
which is upper-amphibolite-facies, consistent with a sillimanite-bearing pelite.

For the error, differentiate: $\mathrm{d}T/T = -\mathrm{d}(\ln K_D)\,T/2109$. Since $\mathrm{d}\ln[(1-X)/X]/\mathrm{d}X = -1/[X(1-X)]$, a $\pm 0.02$ error in $X_{\mathrm{Mg}}$ of the garnet changes $\ln K_D$ by about $0.02/(0.15\times0.85) = 0.157$ and the temperature by
$$
\Delta T \approx \frac{0.157\times961^2}{2109} = 69\ \mathrm{K}.
$$
The same error in the biotite gives $0.02/(0.42\times0.58) = 0.082$ and $36\ \mathrm{K}$; if the two errors push the same way, the total is about $105\ \mathrm{K}$. That is the honest precision of a single-pair garnet–biotite temperature, and it is why published metamorphic temperatures are quoted to the nearest $10\ \mathrm{K}$ and should be read to the nearest $50\ \mathrm{K}$. The systematic errors — ferric iron in biotite, the calcium content of garnet, and re-equilibration during cooling — are larger still, which is why the best studies report a grid of garnet core-to-rim profiles against biotite rather than a single number.
:::
:::

::: proposition Net-transfer reactions as barometers {#prop-barometer}
A **net-transfer reaction** changes the number of moles of each phase, and typically has a large $\Delta V$. By the Clausius–Clapeyron relation
$$
\frac{\mathrm{d}P}{\mathrm{d}T} = \frac{\Delta S}{\Delta V},
$$
such a reaction has a gentle slope when $\Delta V$ is large and $\Delta S$ modest, so that on a pressure–temperature diagram it runs nearly parallel to the temperature axis, and its equilibrium therefore depends strongly on pressure. Two examples anchor the pressure scale of metamorphism:
$$
\mathrm{albite} \rightleftharpoons \mathrm{jadeite} + \mathrm{quartz}, \qquad
\mathrm{plagioclase} + \mathrm{olivine} \rightleftharpoons \mathrm{spinel} + \mathrm{clinopyroxene} + \mathrm{orthopyroxene}.
$$
The first lies near $11\ \mathrm{kbar}$ at $400^\circ\mathrm{C}$, rising by nearly $3\ \mathrm{kbar}$ per hundred kelvin, and is the reason jadeite with quartz in a metamorphic rock means burial to depths greater than about 35 km. The second lies near $8$–$10\ \mathrm{kbar}$ at mantle temperatures and is the reason a spinel peridotite with no plagioclase came from deeper than about 30 km.
:::

::: example Reading a facies series {#ex-facies-series}
Two terrains both reach sillimanite–K-feldspar grade in pelitic rock. Terrain A preserves kyanite below the sillimanite zones and staurolite nowhere. Terrain B has andalusite in its lower zones, with cordierite and spinel at the highest grade, and its metabasites contain two-pyroxene hornfels. Give the facies series, the approximate pressure range and the setting of each.
::: solution
Both terrains reached about $650$–$750^\circ\mathrm{C}$, since both crossed the muscovite + quartz = K-feldspar + sillimanite + water reaction. The pressure separates them.

**Terrain A** is **amphibolite to granulite facies at about 6–10 kbar**: a classic **Barrovian** series, generated by crustal thickening during collision, with the kyanite recording the pressure and the absence of staurolite recording either a bulk composition that never grows it or a staurolite-consuming reaction crossed on the way up. The heat arrives slowly, by thickening and by the diffusion of heat from below, so the terrain takes tens of millions of years to warm and the isograds are smooth.

**Terrain B** is **hornblende hornfels to pyroxene hornfels facies at 1–3 kbar**: an **Abukuma** or contact-metamorphic series. Cordierite and spinel at low pressure and high temperature, two-pyroxene hornfels in the metabasite, and andalusite rather than kyanite are all low-pressure indicators. The heat came from an intrusion, the aureole is narrow, and the duration is $10^4$–$10^5$ years rather than $10^7$.

The two terrains are distinguished in the field in an afternoon, and they record opposite geodynamic regimes: crust that was buried and crust that was cooked.
:::
:::

::: widget plot
f: exp(2109/(x+273) - 0.782); exp(2250/(x+273) - 0.850)
x: 450, 850
y: 2, 10
labels: \text{calibration of [[#ex-gtbi]]}; \text{a plausible alternative calibration}
caption: The garnet–biotite distribution coefficient $K_D^{\mathrm{Fe\text{-}Mg}}$ against temperature in $^\circ\mathrm{C}$, for the calibration used in [[#ex-gtbi]] and for a second calibration differing by about seven per cent in the coefficient. Both curves fall with temperature, because iron enters garnet more readily the hotter the rock; both give $K_D$ near seven or eight at $500^\circ\mathrm{C}$ and near four at $700^\circ\mathrm{C}$. The vertical separation between them is the calibration uncertainty, and it is worth reading off: at any given measured $K_D$ the two calibrations differ by about $30\ \mathrm{K}$. Add to that the analytical uncertainty of [[#ex-gtbi]] and the honest total is $\pm 50$ to $\pm 75\ \mathrm{K}$, which is why metamorphic temperatures are used to distinguish facies and not to distinguish $580$ from $620^\circ\mathrm{C}$.
:::

## Time, and the width of an aureole

::: example How wide can a contact aureole be? {#ex-aureole}
A granite at $800^\circ\mathrm{C}$ intrudes country rock at $200^\circ\mathrm{C}$. Take the thermal diffusivity of the rock as $\kappa = 10^{-6}\ \mathrm{m^2\,s^{-1}}$. How wide is the contact aureole after $10^4$ years, and after $10^6$ years? What does the answer imply about the Barrovian zones of regional metamorphism, which are tens of kilometres wide?
::: solution
Heat spreads by conduction over a diffusion length
$$
L = \sqrt{\kappa t}.
$$
After $10^4$ years ($3.2\times10^{11}\ \mathrm{s}$), $L = \sqrt{3.2\times10^{5}} = 560\ \mathrm{m}$. After $10^6$ years ($3.2\times10^{13}\ \mathrm{s}$), $L = \sqrt{3.2\times10^{7}} = 5.7\ \mathrm{km}$.

Conduction therefore makes aureoles that are hundreds of metres to a few kilometres wide, which is exactly what is observed around most granites. It cannot make an aureole fifty kilometres wide in the time available: that would require $t = L^2/\kappa = (5\times10^{4})^2/10^{-6} = 2.5\times10^{15}\ \mathrm{s}$, some eighty million years of perfectly steady heating by a single pluton. Wide regional metamorphic zones are therefore **not** contact aureoles, although Barrow himself attributed his zones to the heat of granite intrusions. They record the thickening of the crust itself, with heat supplied by the radioactivity of the thickened crust and conducted from below, plus the advection of heat by partial melts and by fluids. The argument helped make regional metamorphism a tectonic problem, and it is a clean example of what a back-of-the-envelope diffusion calculation can settle.
:::
:::

::: history
The systematic study of metamorphic zones began in the field: the Barrovian sequence was established by George Barrow in the Scottish Highlands in papers of 1893 and 1912, purely from the occurrence of index minerals and without any thermometry at all, while in the Alps Ulrich Grubenmann and Friedrich Becke classified the crystalline schists by depth zones in the first years of the twentieth century. The phase rule was first applied to metamorphic rocks by Victor Goldschmidt, in his 1911 study of the contact hornfelses of the Oslo region, and the facies concept came from Pentti Eskola, who proposed it in 1915 from his work at Orijärvi in Finland and developed it in 1920; he defined facies from the rock rather than from the conditions and thereby made the whole subject field-mappable. The decisive turn was experimental: from the 1950s equilibria were reversed in pressure vessels, those of $\mathrm{Al_2SiO_5}$ among the most contested until Holdaway's triple point of 1971, and the measured equilibrium constants were combined with solution models. The modern era of quantitative thermobarometry dates from the 1970s and 1980s — the garnet–biotite thermometer of Ferry and Spear in 1978, the garnet–aluminium silicate–quartz–plagioclase (GASP) barometer, the internally consistent thermodynamic datasets of Berman and of Holland and Powell, and the software that turns a bulk composition into a calculated phase diagram. The last of these changed the practice of the subject more than any single reaction: a petrologist now computes a pressure–temperature–composition section for the exact rock in hand rather than borrowing a diagram from a textbook.
:::

## Where this leads

The thermodynamics behind these reactions is in [[geochemistry/reactions]]; the use of the resulting pressure–temperature paths to reconstruct orogeny is the next chapter, [[mineralogy-petrology/pt-paths]]; the settings that generate hot and cold metamorphism are in [[mineralogy-petrology/igneous-settings]] and [[structural-geology/orogens]]; and the granulites and eclogites of the deep crust are exposed for study in the terrains described in [[geomorphology/landscape-evolution]].

::: summary
- A metamorphic facies is a set of assemblages stable over a range of pressure and temperature, and its boundaries are reaction surfaces, not conventions.
- An isograd is the trace of one reaction in one rock type; it is not an isotherm, and different isograds in different lithologies do not have to coincide.
- Exchange reactions have small $\Delta V$ and are thermometers; net-transfer reactions have large $\Delta V$ and are barometers.
- The aluminium silicate polymorphs divide metamorphism into low- and higher-pressure paths, with kyanite requiring more than about 4 kbar at $500^\circ\mathrm{C}$.
- Isograds of steep reactions occur at nearly the same temperature at all pressures, which makes them thermometers and is good evidence that isograds are equilibrium reactions.
- Decarbonation reactions buffer fluid composition, which makes marbles recorders of fluid flow rather than of fluid provenance.
- Conduction limits contact aureoles to a few kilometres; regional metamorphic zones require crustal thickening.
:::

## Exercises

::: exercise Facies and assemblage {level=1}
A pelite contains garnet + staurolite + muscovite + quartz, and a metabasite from the same outcrop contains actinolite + chlorite + albite + epidote. Are these consistent with one another, and what facies are they?
::: solution
**Not quite.** Garnet + staurolite in a pelite means the lowest amphibolite facies, near $550$–$600^\circ\mathrm{C}$; actinolite + chlorite + albite + epidote in a metabasite is **greenschist facies**, and at amphibolite-facies conditions the metabasite should contain hornblende and a more calcic plagioclase. The two are close in temperature, but they are not the same facies. The point of the exercise is that facies are defined so that rocks of completely different composition, in the same place, give the same answer; when they do not, either one rock has been retrogressed (a greenschist assemblage in the metabasite is a common product of late hydration), or the rocks are not in equilibrium, or they are not the same age.
:::
:::

::: exercise Polymorph density {level=1}
Which $\mathrm{Al_2SiO_5}$ polymorph is the densest, and what does it tell you about a rock that contains it?
::: solution
**Kyanite**, at $44.1\ \mathrm{cm^3\,mol^{-1}}$ against andalusite's $51.5$ and sillimanite's $49.9$. The densest polymorph is stable at the highest pressure: above about $4\ \mathrm{kbar}$ at $500^\circ\mathrm{C}$ and about $7\ \mathrm{kbar}$ at $650^\circ\mathrm{C}$, that is below some 15–25 km. Kyanite therefore marks medium- to high-pressure metamorphism, typical of crust thickened in a collision. It is not by itself a sign of subduction: that is shown by glaucophane, lawsonite and jadeite.
:::
:::

::: exercise Balanced reactions {level=1 check="2"}
Balance the reaction $\mathrm{Al_2Si_2O_5(OH)_4} \to \mathrm{Al_2SiO_5} + \mathrm{SiO_2} + n\,\mathrm{H_2O}$. What is $n$?
::: solution
$n = 2$. Kaolinite $\mathrm{Al_2Si_2O_5(OH)_4}$ has four hydrogens, which make two waters; $\mathrm{Al_2SiO_5}$ and $\mathrm{SiO_2}$ take the two aluminium, two silicon and seven of the nine oxygens, and the waters take the other two. In nature the change goes in two steps: kaolinite reacts with quartz to pyrophyllite near $300^\circ\mathrm{C}$, and pyrophyllite gives way to an aluminium silicate and quartz near $400^\circ\mathrm{C}$. Like most dehydration reactions at moderate pressure, both have steep slopes and depend mainly on temperature.
:::
:::

::: exercise Garnet–biotite {level=2 check="546"}
Garnet with $X_{\mathrm{Mg}} = 0.10$ coexists with biotite of $X_{\mathrm{Mg}} = 0.40$. Using the calibration of [[#ex-gtbi]], find the temperature in $^\circ\mathrm{C}$.
::: solution
$K_D = (0.90/0.10)/(0.60/0.40) = 9.00/1.50 = 6.00$. Then $2109/T = \ln 6.00 + 0.782 = 1.792 + 0.782 = 2.574$, so $T = 819\ \mathrm{K} = 546^\circ\mathrm{C}$. This is garnet-zone grade, consistent with the $500$–$550^\circ\mathrm{C}$ at which garnet appears in pelites at moderate pressure.
:::
:::

::: exercise Which reaction is which {level=2}
Classify as thermometer or barometer, and say why: (a) $\mathrm{Mg}$–$\mathrm{Fe}$ exchange between garnet and clinopyroxene; (b) $\mathrm{albite} = \mathrm{jadeite} + \mathrm{quartz}$; (c) the anorthite content of plagioclase in equilibrium with garnet, quartz and aluminosilicate (GASP).
::: solution
(a) **Thermometer.** An exchange reaction has almost no volume change, so its equilibrium is nearly pressure-independent and dominated by the entropy term. (b) **Barometer.** One mole of solid becomes two denser phases, with a large negative $\Delta V$; the equilibrium moves strongly with pressure and is the standard high-pressure indicator in metabasites. (c) **Barometer**, in principle: GASP is a net-transfer reaction involving four phases and a large $\Delta V$. In practice it depends on the low grossular content of garnet and on the anorthite content of plagioclase, which is often zoned, so small analytical and activity-model errors become large pressure errors; that is why GASP pressures typically carry uncertainties of a kilobar or more.
:::
:::

::: exercise Aureole width {level=2 check="5"}
Using $\kappa = 10^{-6}\ \mathrm{m^2\,s^{-1}}$, how long does conduction take to heat rock $4\ \mathrm{km}$ from a pluton? Give your answer in units of $10^5$ years.
::: solution
$t = L^2/\kappa = (4000)^2/10^{-6} = 1.6\times10^{13}\ \mathrm{s}$, which is $1.6\times10^{13}/3.16\times10^{7} = 5.1\times10^{5}$ years. Half a million years is long enough for a pluton to remain hot, so kilometre-scale aureoles are conduction-consistent — but note the square. Doubling the width requires four times the time, which is why aureole width is such a poor thermometer and such a good clock.
:::
:::

::: exercise Retrograde textures {level=2}
In a mafic granulite whose peak assemblage was garnet + clinopyroxene + plagioclase + quartz, each garnet is surrounded by a symplectite of orthopyroxene + plagioclase. What happened, and what does the symplectite record?
::: solution
The rock was brought up from granulite-facies conditions (about 9 kbar, $800^\circ\mathrm{C}$) fast enough that the peak assemblage was preserved in the cores of grains but the garnet reacted at its rim on decompression. The symplectite is the product of a reaction of the type
$$
\mathrm{garnet} + \mathrm{quartz} \longrightarrow \mathrm{orthopyroxene} + \mathrm{plagioclase},
$$
which becomes stable at lower pressure, and its intergrown texture records growth by simultaneous nucleation of two phases at a moving boundary — a texture that forms only when the reaction is far from equilibrium, that is, when the rock was cooling or decompressing quickly. Symplectites are therefore not merely a curiosity: they are the field evidence for **exhumation rate**, and the composition of the symplectite phases gives the pressure at which decompression was recorded, which is one end of the pressure–temperature path of [[mineralogy-petrology/pt-paths]].
:::
:::

::: exercise The pressure of a facies {level=3}
Blueschist-facies rocks contain glaucophane, lawsonite, aragonite and jadeite. Estimate the pressure and temperature range, explain why the facies is confined to a narrow band in the Earth, and explain why it is so rarely older than the Mesozoic.
::: solution
The assemblage requires roughly **10–18 kbar and 250–500 °C**: high pressure and low temperature. Jadeite + quartz in place of albite fixes the lower bound near 9–11 kbar at 300–400 °C; aragonite in place of calcite requires above about 7–9 kbar at these temperatures and is preserved metastably at the surface; lawsonite survives only at low temperature; and glaucophane stability defines the field.

The facies is confined because it requires a geothermal gradient below about $10\ ^\circ\mathrm{C\,km^{-1}}$, against a global average of about $25\ ^\circ\mathrm{C\,km^{-1}}$ in the continental crust. Only a subducting slab, cold in its core and carried down faster than it can warm, provides that. Blueschists are therefore a diagnostic and exclusive product of cold subduction, and their distribution in time is a measurement of when the Earth began to subduct cold lithosphere: the oldest well-established blueschists are Neoproterozoic, about 800 million years old, and the rock becomes common only in the Phanerozoic. Part of the scarcity is preservation, since blueschists are easily overprinted by heating during exhumation or later; but the scarcity in the older record is still one of the principal lines of evidence that modern-style, cold subduction is a late phenomenon in a progressively cooling Earth.
:::
:::

::: exercise Derive the Clausius–Clapeyron slope {level=3}
Starting from the equality of Gibbs free energy between two phases along an equilibrium boundary, derive $\mathrm{d}P/\mathrm{d}T = \Delta S/\Delta V$, and explain why a reaction with $\Delta V > 0$ and $\Delta S > 0$ has a positive slope and why most dehydration reactions have steep positive slopes.
::: solution
Along an equilibrium boundary the reaction is at equilibrium, so $\Delta G = 0$ at every point on it. Moving from one point to a neighbouring point,
$$
\mathrm{d}(\Delta G) = 0 = -\Delta S\,\mathrm{d}T + \Delta V\,\mathrm{d}P,
$$
using $\mathrm{d}G = -S\,\mathrm{d}T + V\,\mathrm{d}P$ for each phase and subtracting. Rearranging gives $\mathrm{d}P/\mathrm{d}T = \Delta S/\Delta V$.

A reaction with both positive has a positive slope: heating favours the high-entropy phase, and pressure must rise to compensate by favouring the low-volume phase. Dehydration reactions have large positive $\Delta S$, dominated by the entropy of the released water. Their $\Delta V$ is large at very low pressure, where water is expansive, but at several kilobar water is compressed to about $20\ \mathrm{cm^3\,mol^{-1}}$ and $\Delta V$ becomes small, so the slope becomes steep: tens of bar per kelvin. With a slope of $30\ \mathrm{bar\,K^{-1}}$, an uncertainty of $3\ \mathrm{kbar}$ in pressure moves the temperature of a dehydration isograd by only $100\ \mathrm{K}$. That is why dehydration isograds are good thermometers and poor barometers, and why the pressure of a metamorphic terrain must come from a net-transfer reaction instead.
:::
:::

::: exercise Metamorphism and time {level=3}
A terrain shows a prograde Barrovian sequence overprinted by a low-pressure, high-temperature assemblage, and the second event is dated 25 million years after the first. Propose a tectonic history and list the four observations that would test it.
::: solution
The classic reading is **collision, then collapse**. Crustal thickening during convergence buries the terrain to 9–11 kbar and produces the Barrovian assemblages over 30–40 million years. Thickening becomes gravitational instability: the lithosphere delaminates or the root is convectively removed, the crust extends, and upwelling hot rock and syn- to post-tectonic granites cook the already-thickened section from below, producing andalusite, cordierite and migmatite at 2–4 kbar while the rock is being exhumed. The 25-million-year gap is the time for thickening to reach its maximum and for the lithospheric instability to develop.

The four tests. **(i) Pressure–temperature paths** from garnet zoning and thermobarometry: the path must be clockwise in $P$–$T$ space, with peak pressure reached before peak temperature and pressure falling while temperature still rises, which is the signature of thickening followed by exhumation; a counter-clockwise path would instead point to heating by magma before or during burial. **(ii) Structure:** the low-pressure assemblages must be associated with extensional shear zones and syn-tectonic plutons of the right age. **(iii) Geophysics and sedimentology:** the foreland basin must show a pulse of rapid subsidence and then uplift, and the geochronology of the detritus must record the exhumation. **(iv) Magmatism:** a flare-up of potassic to peraluminous granites at the age of the second event, with the isotopic signature of lower-crustal melting. Any one of these is suggestive; all four together are a demonstration.
:::
:::
