The crust is $46\%$ oxygen, $28\%$ silicon, and eight other elements for the remaining quarter, and the reason the earth sciences are not a catalogue is that these few atoms have sizes. Mendeleev's table, read as a list of ionic radii rather than of weights, explains why the mantle is olivine and not something else, why potassium is in the granite and not in the peridotite, why the ocean's magnesium is exchanged for the basalt's calcium, why a diamond is hard and graphite is a lubricant, and why the garnet in your hand specimen is red. In 1923 and again in 1926, V. M. Goldschmidt, working in Oslo with the first reliable X-ray radii, published a set of "geochemical distribution laws" that amounted to saying that the elements sort themselves by size and charge, and that the whole of petrology follows. He was right to within the accuracy of the radii, which is to say rather well.

::: definition Ionic radii and coordination {#def-radii}
An ion in a crystal is not a sphere of fixed size: its radius depends on its **coordination number**, because an ion surrounded by more neighbours is held less tightly and expands. The Shannon radii, in angstroms, are quoted by coordination and are the working numbers of the subject:

| cation | IV | VI | VIII | XII |
|---|---|---|---|---|
| $\mathrm{Si}^{4+}$ | $0.26$ | $0.40$ | — | — |
| $\mathrm{Al}^{3+}$ | $0.39$ | $0.535$ | — | — |
| $\mathrm{Mg}^{2+}$ | $0.57$ | $0.72$ | $0.89$ | — |
| $\mathrm{Fe}^{2+}$ | $0.63$ | $0.78$ | $0.92$ | — |
| $\mathrm{Fe}^{3+}$ | $0.49$ | $0.645$ | — | — |
| $\mathrm{Ca}^{2+}$ | — | $1.00$ | $1.12$ | $1.34$ |
| $\mathrm{Na}^{+}$ | — | $1.02$ | $1.18$ | $1.39$ |
| $\mathrm{K}^{+}$ | — | $1.38$ | $1.51$ | $1.64$ |

The anion radius of $\mathrm{O}^{2-}$ is taken as $1.38\ \text{angstroms}$, its value in four-fold coordination. The **coordination polyhedra** are the triangle (3), tetrahedron (4), octahedron (6), cube or distorted cube (8) and cuboctahedron (12), and the geometry of close packing fixes the range of cation-to-anion radius ratio over which each is stable.
:::

::: proposition The radius-ratio rule {#prop-radius-ratio}
A cation fits a hole of $n$ anions that just touch one another when its radius is large enough to hold them apart. For the four geometries below the limits are pure geometry:
$$
\left(\frac{r_c}{r_a}\right)_\text{triangular} = 0.155, \quad
\left(\frac{r_c}{r_a}\right)_\text{tetrahedral} = \sqrt{\tfrac32}-1 = 0.225, \quad
\left(\frac{r_c}{r_a}\right)_\text{octahedral} = \sqrt{2}-1 = 0.414, \quad
\left(\frac{r_c}{r_a}\right)_\text{cubic} = \sqrt{3}-1 = 0.732 .
$$
Below a limit the cation "rattles" in its hole, the anions come into contact with one another and repel, and the structure adopts the lower coordination; above it the coordination is stable until the ratio reaches the limit of the next polyhedron. The rule predicts the coordination of most common cations correctly: $\mathrm{Si}^{4+}$ at $0.26/1.38 = 0.19$ in four-fold (and only in four-fold at the earth's surface), $\mathrm{Mg}^{2+}$ at $0.52$ in six-fold, $\mathrm{K}^{+}$ at $1.0$ in eight- to twelve-fold.
:::

::: proof
For the octahedron, four of the six anions lie at the corners of a square of edge $2r_a$ with the cation at the centre; the anions touch along the edge and the cation-anion contact lies along the half-diagonal, so
$$
2(r_a+r_c) = 2r_a\sqrt2 \Longrightarrow r_c/r_a = \sqrt2-1 = 0.414 .
$$
For the cube, the eight anions at the corners of a cube of edge $2r_a$ touch along the edge and the cation sits at the middle of the body diagonal:
$$
2(r_a+r_c) = 2r_a\sqrt3 \Longrightarrow r_c/r_a = \sqrt3-1 = 0.732 .
$$
For the tetrahedron, place the anions at four alternating corners of a cube of edge $a$; the anions touch along the face diagonal so $2r_a = a\sqrt2$, and the cation-to-anion distance is half the body diagonal, $r_a+r_c = a\sqrt3/2$. Eliminating $a$ gives $r_c/r_a = \sqrt{3/2}-1 = 0.225$. ∎

The rule is a first approximation and its failures are instructive. $\mathrm{Si}^{4+}$ at $0.19$ should be three-fold on the strict reading and is four-fold, because the silicon-oxygen bond is half covalent and the directional bonding wins; $\mathrm{Al}^{3+}$ at $0.39$ sits comfortably in both four- and six-fold sites, which is the single most important fact in the chemistry of the crust, since it means aluminium can substitute for silicon in the framework and for magnesium in the octahedral sheet, and therefore that the whole of the feldspar, mica, amphibole and clay chemistry exists. Above about $100\ \mathrm{kbar}$ silicon itself goes six-fold, in stishovite and in the majorite garnet of the transition zone, and the same change of coordination takes place at the seismic discontinuity at $660\ \mathrm{km}$, where ringwoodite gives way to bridgmanite.
:::

::: example Ionic character and hardness {#ex-ionic}
Pauling's electronegativities are $\chi(\mathrm{Si}) = 1.90$, $\chi(\mathrm{O}) = 3.44$, $\chi(\mathrm{Na}) = 0.93$, $\chi(\mathrm{Cs}) = 0.79$, $\chi(\mathrm{F}) = 3.98$. Find the ionic character of the $\mathrm{Si}-\mathrm{O}$, $\mathrm{Na}-\mathrm{Cl}$ ($\chi_{\mathrm{Cl}} = 3.16$) and $\mathrm{Cs}-\mathrm{F}$ bonds, and relate the result to the hardness and the melting point of silica, halite and fluorite.
::: solution
The fraction of ionic character is $1-\exp[-0.25(\Delta\chi)^2]$:
$$
\mathrm{Si}-\mathrm{O}: \Delta\chi = 1.54, \quad 1-e^{-0.593} = 45\%; \qquad
\mathrm{Na}-\mathrm{Cl}: \Delta\chi = 2.23, \quad 1-e^{-1.24} = 71\%; \qquad
\mathrm{Cs}-\mathrm{F}: \Delta\chi = 3.19, \quad 1-e^{-2.54} = 92\%.
$$
Silica is therefore a **covalent network**: its bonds are directional, strong, and satisfied in three dimensions, so it has no cleavage, a hardness of $7$, a melting point of $1713\ ^\circ\mathrm{C}$, and an acid-resistant, glassy, conchoidally fracturing character. Halite is $71\%$ ionic: its bonds are non-directional, its structure is a simple alternation of cations and anions, and it therefore has perfect cubic cleavage, a hardness of $2.5$, a melting point of $801\ ^\circ\mathrm{C}$, and solubility in water, whose high dielectric constant screens the ionic attraction. Fluorite, $\mathrm{CaF_2}$, is more ionic still ($\chi_{\mathrm{Ca}} = 1.00$, so $89\%$), close to $\mathrm{Cs}-\mathrm{F}$, and has octahedral cleavage and a hardness of $4$; the difference from halite lies in the structure and the double charge of the calcium ion, not in the type of bonding.

The generalisation is worth having in mind at the hand lens: **the more covalent the bonding, the harder the mineral, the higher its melting point, and the less it dissolves**. Quartz, corundum, spinel and diamond are the covalent-to-intermediate end and the abrasives of industry; the halides, the sulphates and the carbonates are the ionic end, soft, cleavable and soluble.
:::
:::

::: svg
caption: The four coordination polyhedra and the geometry that fixes their limits. In each panel the anions (large circles) touch one another and the cation (small circle) sits in the hole; the critical radius ratio is the value at which the cation just touches its neighbours, and below it the polyhedron collapses to a lower coordination. The tetrahedron and the octahedron are drawn flattened into the plane of the page. The common cations are placed against their ratios: boron and beryllium three- and four-fold, silicon and aluminium four-fold, the divalent and trivalent transition metals six-fold, calcium and sodium six- to eight-fold, and potassium eight- to twelve-fold, which is why potassium is excluded from the mantle's minerals and concentrated in the crust's.
<svg viewBox="0 0 760 300" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Coordination polyhedra and radius ratio">
  <style>
    .poly { stroke: var(--ink-2); stroke-width: 1.3; fill: none; }
    .an { fill: var(--info-wash); stroke: var(--series-3); stroke-width: 1.2; }
    .cat { fill: var(--series-1); }
    .lab { fill: var(--ink); font-size: 12.5px; font-weight: 700; }
    .sub { fill: var(--ink-2); font-size: 10.5px; }
  </style>
  <polygon class="poly" points="100,70 135,130 65,130"/>
  <circle class="an" cx="100" cy="70" r="17"/><circle class="an" cx="135" cy="130" r="17"/><circle class="an" cx="65" cy="130" r="17"/>
  <circle class="cat" cx="100" cy="110" r="6"/>
  <text class="lab" x="62" y="176">3: triangle</text><text class="sub" x="62" y="190">0.155</text>
  <polygon class="poly" points="270,62 314,118 270,158 226,118"/>
  <line class="poly" x1="270" y1="62" x2="270" y2="158"/>
  <circle class="an" cx="270" cy="62" r="17"/><circle class="an" cx="314" cy="118" r="17"/><circle class="an" cx="270" cy="158" r="17"/><circle class="an" cx="226" cy="118" r="17"/>
  <circle class="cat" cx="270" cy="110" r="10"/>
  <text class="lab" x="222" y="184">4: tetrahedron</text><text class="sub" x="222" y="198">0.225</text>
  <polygon class="poly" points="440,60 486,94 486,134 440,168 394,134 394,94"/>
  <circle class="an" cx="440" cy="60" r="18"/><circle class="an" cx="486" cy="94" r="18"/><circle class="an" cx="486" cy="134" r="18"/><circle class="an" cx="440" cy="168" r="18"/><circle class="an" cx="394" cy="94" r="18"/><circle class="an" cx="394" cy="134" r="18"/>
  <circle class="cat" cx="440" cy="114" r="15"/>
  <text class="lab" x="396" y="190">6: octahedron</text><text class="sub" x="396" y="204">0.414</text>
  <path class="poly" d="M572,80 L632,80 L652,60 L592,60 Z M572,80 L572,140 L632,140 L632,80 Z M632,140 L652,120 L652,60 Z M572,140 L592,120 L652,120 L632,140 Z M592,120 L592,60"/>
  <circle class="cat" cx="612" cy="100" r="19"/>
  <text class="lab" x="572" y="176">8: cube</text><text class="sub" x="572" y="190">0.732</text>
  <text class="sub" x="40" y="240">boron 0.08 · silicon 0.19 · aluminium 0.28 to 0.39 · magnesium 0.52 · iron 0.57 · calcium 0.72 · potassium 1.00</text>
  <text class="sub" x="40" y="258">ratios of the cation radius to that of O2-, from the Shannon table</text>
</svg>
:::

## Substitution: how minerals mix

::: proposition Solid solution and the substitution mechanisms {#prop-solid-solution}
Two ions substitute for one another freely if they have the **same charge** and radii differing by less than about $15\%$; they substitute partially if the radii differ by $15$–$40\%$, usually with a solvus; and if their charges differ, substitution requires a **coupled mechanism** that preserves electrical neutrality. The crust's most important mechanisms are:
$$
\begin{aligned}
&\text{plagioclase:} && \mathrm{Ca^{2+} + Si^{4+}} = \mathrm{Na^{+} + Al^{3+}} && (\text{anorthite} \rightleftharpoons \text{albite})\\
&\text{clinopyroxene:} && \mathrm{Ca^{2+} + Mg^{2+}} = \mathrm{Na^{+} + Al^{3+}} && (\text{diopside} \rightleftharpoons \text{jadeite})\\
&\text{amphibole, mica:} && \mathrm{Al^{3+} + Al^{3+}} = \mathrm{Mg^{2+} + Si^{4+}} && (\text{Tschermak substitution})\\
&\text{magnetite:} && \mathrm{Fe^{3+} + Fe^{3+}} = \mathrm{Fe^{2+} + Ti^{4+}} && (\text{magnetite} \rightleftharpoons \text{ulvöspinel})\\
&\text{olivine, pyroxene:} && \mathrm{Mg^{2+}} = \mathrm{2H^{+}} && (\text{water in the structure})
\end{aligned}
$$
and the last of them, in which two protons take the place of one magnesium, is why the "anhydrous" mantle contains tens to hundreds of parts per million of water in its olivine.
:::

::: example Which way do the elements go? {#ex-partition}
Predict, from the radius-ratio rule and the charge, whether nickel, strontium, rubidium and uranium are compatible or incompatible in the mantle's minerals, and whether each concentrates in the melt or the residue. Take $r(\mathrm{Ni}^{2+},\text{VI}) = 0.69$, $r(\mathrm{Mg}^{2+},\text{VI}) = 0.72$, $r(\mathrm{Sr}^{2+},\text{XII}) = 1.44$, $r(\mathrm{Rb}^{+},\text{XII}) = 1.72$, $r(\mathrm{K}^{+},\text{XII}) = 1.64$.
::: solution
Nickel and magnesium have the same charge and radii within $4\%$: nickel is **compatible**, and partitions into the olivine and spinel of the mantle with a distribution coefficient of $5$–$15$ for olivine, which is why a melt carries much nickel only if it has dissolved much olivine, like the komatiites that host the nickel deposits of Kambalda.

Strontium in twelve-fold coordination is larger than the calcium it replaces ($1.34$) by $7\%$ and has the same charge, so it substitutes for calcium in plagioclase and clinopyroxene but not for magnesium or iron in olivine; in a basaltic melt it is mildly incompatible, and wherever plagioclase remains in the residue it is retained. Rubidium is monovalent and, at $1.72$, larger than potassium by $5\%$: it follows potassium into the micas, the alkali feldspar and the melts, and is the most incompatible of the common elements, which is why the Rb/Sr ratio rises so steeply up the crystallisation sequence and why the continental crust's Rb/Sr of about $0.15$ ($0.26$ in the upper crust) against the mantle's $0.03$ is the basis of the whole strontium isotope contrast between crust and mantle.

Uranium in magmas is mostly tetravalent, and $\mathrm{U^{4+}}$, at $1.00\ \text{angstroms}$ in eight-fold coordination, is at once too large and too highly charged for every common silicate: it is incompatible, and enters in quantity only accessory minerals such as zircon. (In oxidised water it becomes hexavalent and travels as the soluble uranyl ion.) Its concentration in the crust relative to the mantle is the reason the continental crust produces about a third of the silicate Earth's radiogenic heat with half a per cent of its mass. The Goldschmidt classification — the compatible nickel, chromium, magnesium, cobalt; the incompatible potassium, rubidium, caesium, barium, strontium and the light rare earths; the highly charged, highly incompatible high-field-strength elements niobium, tantalum, zirconium and hafnium — is nothing but the radius-ratio rule and the requirement of charge balance, applied to the whole periodic table.
:::
:::

::: example Calcite and aragonite {#ex-polymorph}
Calcite is trigonal with $a = 4.989$, $c = 17.062\ \text{angstroms}$ (hexagonal setting) and $Z = 6$; aragonite is orthorhombic with $a = 4.960$, $b = 7.970$, $c = 5.741\ \text{angstroms}$ and $Z = 4$. Both are $\mathrm{CaCO_3}$, of molar mass $100.09\ \mathrm{g\,mol^{-1}}$. Find their densities and explain which is stable where.
::: solution
For the hexagonal cell the volume is $V = \tfrac{\sqrt3}{2}a^2c = 0.866\times24.89\times17.062 = 367.8\ \text{angstroms}^3$, and for the orthorhombic $V = 4.960\times7.970\times5.741 = 226.9\ \text{angstroms}^3$. Then
$$
\rho_\text{calcite} = \frac{6\times100.09}{6.022\times10^{23}\times3.678\times10^{-22}} = 2.71\ \mathrm{g\,cm^{-3}}, \qquad
\rho_\text{aragonite} = \frac{4\times100.09}{6.022\times10^{23}\times2.269\times10^{-22}} = 2.93\ \mathrm{g\,cm^{-3}}.
$$
Aragonite is $8\%$ denser, because its calcium is in nine-fold rather than six-fold coordination and the carbonate groups are packed closer; it is therefore the high-pressure polymorph, stable above about $4\ \mathrm{kbar}$ at $25\ ^\circ\mathrm{C}$ and above about $9\ \mathrm{kbar}$ at $400\ ^\circ\mathrm{C}$, which is why aragonite is the mineral of subducted carbonate and of blueschists and calcite is the mineral of limestone.

The biological twist is that the ocean decides which one you get. The magnesium-to-calcium ratio of seawater controls whether the corals and the calcifying algae precipitate aragonite or high-magnesium calcite, and the geological record shows the seas alternating between "aragonite seas" and "calcite seas" on a cycle of one to two hundred million years, driven by the rate of seafloor spreading and the uptake of magnesium during hydrothermal alteration of the new crust. Aragonite skeletons dissolve more readily than calcite ones and disappear at a shallower depth in the ocean, so that in an aragonite sea the sedimentary record of the carbonate factory changes in kind. That a ratio of two ions in solution, decided by the chemistry of mid-ocean ridges, should control the mineralogy of a reef is the crystal-chemistry rule applied at the scale of the planet.
:::
:::

::: widget plot
f: 100*(1-exp(-c*x^2))
x: 0, 3.4
y: 0, 100
sliders: c=0.25:0.05:0.6
labels: \text{ionic character (\%)}
caption: Pauling's estimate of the ionic character of a bond against the difference in electronegativity, with the coefficient of the exponential set by the slider. The curve starts flat, is steepest near $\Delta\chi = 1.4$ and flattens again toward the ionic limit, so the sequence of the earth's bonds is compressed at the top: $\mathrm{Cs}-\mathrm{F}$ at $\Delta\chi = 3.19$ is $92\%$ ionic, $\mathrm{Na}-\mathrm{Cl}$ at $2.23$ is $71\%$, $\mathrm{Ca}-\mathrm{O}$ at $2.44$ is $77\%$, $\mathrm{Si}-\mathrm{O}$ at $1.54$ is $45\%$, $\mathrm{C}-\mathrm{O}$ at $0.89$ is $18\%$, and $\mathrm{Si}-\mathrm{Si}$ is zero. The whole of the difference between a salt and a silicate — between cleavage and fracture, between solubility and permanence, between a melting point of $800$ and one of $1700$ — is the horizontal distance between two points on this curve.
:::

::: example Order and disorder in the feldspars {#ex-ordering}
In sanidine the aluminium and silicon are distributed almost at random over the tetrahedral sites of the monoclinic potassium feldspar; in microcline they are ordered, with aluminium occupying specific sites, and the structure is triclinic. The transition takes place between $450$ and $550\ ^\circ\mathrm{C}$ depending on the water content. Explain why ordering lowers the symmetry, and how the transition is used.
::: solution
Ordering is a lowering of symmetry because the sites that were equivalent when aluminium and silicon were randomly distributed become inequivalent when one of them holds aluminium most of the time. The mirror plane and the two-fold axis that related those sites in the monoclinic structure are lost, and the cell becomes triclinic. The thermodynamics are the usual ones — the ordered state has a lower enthalpy and a lower entropy, so it is stable at low temperature, and the disordered state wins at high temperature by the $-T\Delta S$ term, with the transition temperature at $\Delta H/\Delta S$.

The use is as a thermometer and a clock. A potassium feldspar that crystallised at $800\ ^\circ\mathrm{C}$ in a granite retains its sanidine disorder on rapid cooling, and if it is later buried to $400\ ^\circ\mathrm{C}$ it orders to microcline over a time scale set by the diffusion of aluminium, which is slow: microcline is therefore evidence of a long stay below about $500\ ^\circ\mathrm{C}$, and surviving sanidine evidence of rapid cooling. The same principle, applied to the magnesium-iron order between the two octahedral sites of orthopyroxene, gives a thermometer that goes on recording down to a few hundred degrees, at a temperature that depends on the cooling rate, and it is used to measure how fast rocks and meteorites cooled. Order-disorder transitions are the slow clocks of the crust: they record how a rock cooled rather than how hot it became.
:::
:::

::: warning The ionic radius is not a constant, and a formula is not a molecule
Both of these errors are made by every generation of students, and both come from treating a model as an object. **The radius depends on the coordination, the spin state and the pressure**: $\mathrm{Fe}^{2+}$ is $0.78\ \text{angstroms}$ in six-fold coordination and high spin, $0.61$ in six-fold and low spin, and $0.63$ in four-fold; the radius of $\mathrm{Si}^{4+}$ increases by $0.14$ when it goes from four- to six-fold under the pressures of the deep mantle, a change that is completed at the $660\ \mathrm{km}$ seismic discontinuity. **And a mineral's formula is not a molecule**: there is no $\mathrm{Mg_2SiO_4}$ molecule floating in forsterite, only a structure whose ratio of atoms is $2:1:4$, and the formula is a statement about stoichiometry and sites. This is why the formula of a real mineral is written with the sites made explicit, $(\mathrm{Mg,Fe})_2\mathrm{SiO_4}$, and why the electron-probe analysis of a single grain is reported as cations on the basis of a fixed number of oxygens — a convention that hides the fact that the water content, the ferric fraction and the vacancy concentration are all assumptions.
:::

::: quiz
$\mathrm{Al}^{3+}$ is unusually important in the chemistry of the crust because:
- [ ] It is the most abundant metal after iron
- [x] Its radius allows it to enter both four-fold and six-fold coordination, so it substitutes for both silicon and magnesium
- [ ] It is always trivalent and therefore chemically inert
- [ ] It forms the strongest bond with oxygen
::: solution
At $0.39\ \text{angstroms}$ in four-fold and $0.535$ in six-fold, aluminium sits at the boundary between the tetrahedral and octahedral fields and can occupy either. This single fact makes possible the coupled substitution $\mathrm{Al^{3+} + Al^{3+}}$ for $\mathrm{Mg^{2+} + Si^{4+}}$, the feldspars, the micas, the amphiboles, the clay minerals, the whole of the aluminosilicate chemistry of the crust, and the existence of a continental crust with a composition unlike the mantle's.
:::
:::

::: history
In 1774 Abraham Werner classified minerals by their physical characters; chemical analysis was already raising questions that such characters could not answer. The zeolites, named by Axel Cronstedt in 1756, held a "zeolitic water" that could be driven off at a low temperature and taken up again, unlike the water of a hydrate. Thomas Graham's distinction of 1833 between the water that belongs to the constitution of a compound and the water of crystallisation is an early recognition that a mineral formula does not mean what it says. Eilhard Mitscherlich, in 1819, found that potassium dihydrogen phosphate and potassium dihydrogen arsenate crystallise identically and inferred that chemical similarity and crystal form are related — the law of isomorphism, which helped chemists to fix the atomic weights themselves. The ionic radius as a physical quantity waited for X-ray diffraction: W. L. Bragg's structures of 1913–14 gave the first interatomic distances, and V. M. Goldschmidt, in the nine volumes of *Geochemische Verteilungsgesetze der Elemente* published between 1923 and 1938, written in Oslo, in Göttingen from 1929, and in Oslo again after he left Nazi Germany in 1935, tabulated the radii and stated the distribution laws that carry his name. Linus Pauling published his own ionic radii in 1927, the rules for the structures of ionic crystals in 1929 and the electronegativities in 1932, and Robert Shannon's 1976 revision, which made the radii consistent with a single scale and quoted them by coordination, is the table still in use. The colour centres and the crystal field came from the physics of the 1930s and were applied to minerals by Roger Burns and others in the 1960s and 1970s, with the result that the absorption spectrum of a garnet can now be read as a record of its iron content and its site geometry.
:::

## Where this leads

The structures built from these polyhedra are in [[mineralogy-petrology/silicates]]; the way the microscope reads them is in [[mineralogy-petrology/optical-mineralogy]]; the partition coefficients used here qualitatively are quantified in [[geochemistry/trace-elements]] and applied to melting in [[mineralogy-petrology/magma-evolution]]; the coordination changes with pressure are the subject of [[physical-geology/earth-interior]]; and the isotopes of hydrogen, oxygen and carbon are treated in [[geochemistry/isotopes-water-carbon]].

::: summary Key takeaways
- An ion has no single fixed radius: the radius depends on the coordination, the charge and the spin, and the Shannon table is quoted by coordination.
- The radius-ratio rule follows from geometry: 0.225 for four-fold, 0.414 for six-fold, 0.732 for eight-fold, and it predicts the coordination of most common cations.
- Bonding is a continuum: silica is 45 per cent ionic and therefore hard, refractory and insoluble; halite is 71 per cent and the opposite.
- Solid solution requires similar charge and radius; where the charges differ, coupled substitutions such as Ca+Si = Na+Al in plagioclase, Ca+Mg = Na+Al in jadeite and Al+Al = Mg+Si in the micas make the solution possible.
- Compatibility is crystal chemistry: nickel follows magnesium, rubidium follows potassium, and the high-field-strength elements follow nowhere.
- Order-disorder transitions record the crust's thermal history on a clock of diffusion, and the change of silicon to six-fold coordination marks the mantle's 660 km discontinuity.
:::

## Exercises

::: exercise Radius ratio {level=1 check="0.52"}
Find the radius ratio of $\mathrm{Mg}^{2+}$ ($0.72$) to $\mathrm{O}^{2-}$ ($1.38$) and the predicted coordination.
::: solution
$0.72/1.38 = 0.52$, between $0.414$ and $0.732$: six-fold, octahedral. Magnesium is the octahedral cation of the earth's mantle, and this is why the mantle is a structure of magnesium-oxygen octahedra with silicon in the holes.
:::
:::

::: exercise Ionic character {level=1 check="18"}
Find the ionic character, in per cent, of the carbon-oxygen bond with $\Delta\chi = 0.89$.
::: solution
$1-e^{-0.25\times0.89^2} = 18\%$. Carbon dioxide is a molecular gas and silicon dioxide a three-dimensional network; the difference of $27$ percentage points of ionic character is part of the reason, and the other part is that carbon is small enough to form double bonds with oxygen.
:::
:::

::: exercise Coupled substitution {level=1 check="1"}
In the jadeite substitution $\mathrm{Ca^{2+} + Mg^{2+}} = \mathrm{Na^{+} + Al^{3+}}$, what is the ratio of the number of cations before to the number after?
::: solution
The number of cations is unchanged, two for two, so the ratio is $1.0$; what changes is the charge distribution and the size. The substitution is possible precisely because it preserves both the number of sites and the total charge, which is why it can run to completion in a high-pressure eclogite.
:::
:::

::: exercise Coordination change {level=1 check="0.54"}
The radius of $\mathrm{Si}^{4+}$ is $0.26$ in four-fold and $0.40$ in six-fold coordination. Find the fractional increase.
::: solution
$(0.40-0.26)/0.26 = 0.54$: a $54\%$ increase in the cation radius. The mineral nevertheless becomes denser, because the oxygens around the larger cation pack much more closely: stishovite, with silicon in six-fold coordination, has a density of $4.29\ \mathrm{g\,cm^{-3}}$ against $2.92$ for coesite, in which silicon is four-fold.
:::
:::

::: exercise Pauling's rules {level=2 check="2"}
In quartz, each oxygen is shared between two $\mathrm{SiO_4}$ tetrahedra. Use Pauling's second rule to find the electrostatic bond strength reaching the oxygen.
::: solution
Each Si-O bond has strength $4/4 = 1$, and with two tetrahedra sharing the oxygen the total is $2$, exactly the oxygen's charge. The same rule shows why an $\mathrm{SiO_4}$ tetrahedron cannot share an edge or a face with another: the Si-Si repulsion across a shared edge or face is unscreened, which is Pauling's third rule and the reason the tetrahedra of rock-forming silicates share corners only, so that no ring has fewer than three members.
:::
:::

::: exercise Goldschmidt's rule {level=2 check="15"}
Two ions of the same charge have radii $0.72$ and $0.83\ \text{angstroms}$. Find the percentage difference and state whether extensive solid solution is expected.
::: solution
$(0.83-0.72)/0.72 = 15\%$, at the boundary of the rule: partial solid solution with a solvus at low temperature. This is the case of $\mathrm{Mg}^{2+}$ and $\mathrm{Mn}^{2+}$. $\mathrm{Mg}^{2+}$ and $\mathrm{Fe}^{2+}$ ($0.78$) differ by only $8\%$ and mix completely, while $\mathrm{Mg}^{2+}$ and $\mathrm{Ca}^{2+}$ ($1.00$) differ by $39\%$ and mix very little, which is why exsolution lamellae are so common in the pyroxenes.
:::
:::

::: exercise Deriving the tetrahedral limit {level=3}
Derive the critical radius ratio for four-fold coordination from the cube construction, and then show that the tetrahedral hole in a close-packed array of anions has a radius ratio of $0.225$ while the octahedral hole has $0.414$. Why does $\mathrm{Si}^{4+}$, at $0.19$, nevertheless take the tetrahedron?
::: solution
Place the anions at $(0,0,0)$, $(a,a,0)$, $(a,0,a)$, $(0,a,a)$ — four alternating corners of a cube of edge $a$ — so that the anion-anion distance is $a\sqrt2$ and $2r_a = a\sqrt2$. The centre of the tetrahedron is at $(a/2,a/2,a/2)$ at a distance $a\sqrt3/2$ from each corner, so
$$
r_a + r_c = \frac{a\sqrt3}{2} = r_a\frac{\sqrt3}{\sqrt2} \Longrightarrow \frac{r_c}{r_a} = \sqrt{1.5}-1 = 0.225 .
$$
The octahedral limit follows from the square as in the text.

Silicon at $0.19$ is below the limit and by the strict rule should be three-fold, as boron is in the borates. It is four-fold because the bond is only $45\%$ ionic, and the covalent part of the bonding is directional and prefers four equivalent $sp^3$ orbitals; the electrostatic argument alone would predict isolated triangular $\mathrm{SiO_3}$ groups, like the $\mathrm{CO_3}$ groups of the carbonates, and no mineral has them. This is the standard caution about the radius-ratio rule: it is an electrostatic model of an object that is part electrostatic and part covalent, and it fails where the covalent term is large — for silicon, for beryllium, and for every bond involving the light elements.
:::
:::

::: exercise Crystal field and colour {level=2 check="1.24"}
The $\mathrm{Fe}^{2+}$ ion in an octahedral site has a broad absorption band centred at $1.0\ \mu\mathrm{m}$, corresponding to the splitting $\Delta_o$ of the $d$ orbitals. Find this transition energy in electronvolts, taking $E = hc/\lambda$ with $hc = 1.24\ \mu\mathrm{m\cdot eV}$. (Enter the energy in electronvolts.)
::: solution
$E = 1.24/1.0 = 1.24\ \mathrm{eV}$, in the near infrared. The transmitted light is therefore depleted in the red and the infrared, which is why ferrous iron in octahedral coordination makes a mineral green. The same ion in tetrahedral coordination has a smaller splitting and absorbs at longer wavelength still. Other ions give other colours: ferric iron the yellow of citrine, manganese the pink of morganite, chromium the green of emerald.
:::
:::

::: exercise The formula from the analysis {level=3}
An electron-probe analysis of an olivine gives (wt%): $\mathrm{SiO_2}\ 39.5$, $\mathrm{MgO}\ 51.0$, $\mathrm{FeO}\ 9.6$. Calculate the cation proportions on the basis of four oxygens and the forsterite content $\mathrm{Mg}/(\mathrm{Mg}+\mathrm{Fe})$.
::: solution
Dividing by the molecular weights — $60.08$, $40.30$, $71.85$ — gives the mole proportions $0.657$, $1.266$, $0.134$. Each $\mathrm{SiO_2}$ brings two oxygens and each $\mathrm{MgO}$ or $\mathrm{FeO}$ one, so the oxygens total $2\times0.657+1.266+0.134 = 2.714$. Multiplying each cation by $4/2.714 = 1.474$ puts the formula on four oxygens: $\mathrm{Mg}_{1.865}\mathrm{Fe}_{0.197}\mathrm{Si}_{0.969}\mathrm{O_4}$. The cations sum to $3.03$, against the ideal $3$ (two octahedral and one tetrahedral), which is a check on the quality of the analysis. The forsterite content is
$$
100\times\frac{1.865}{1.865+0.197} = 90.4\% .
$$
The analysis is therefore an Fo 90 olivine, a normal mantle or high-magnesium basalt composition. Note what the calculation has assumed: that all the iron is ferrous, that there is no nickel, manganese or water, and that the analysis is complete — three assumptions that between them can shift the result by a forsterite unit or two, which is more than the thermometers are precise.
:::
:::
