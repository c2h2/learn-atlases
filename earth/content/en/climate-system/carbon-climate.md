In March 1958, on a volcano in the middle of the Pacific, **Charles David Keeling** began to measure the carbon dioxide of the air continuously. Earlier samples had convinced him that, far from towns and forests, its concentration was nearly the same everywhere. The curve he started has now been continued for more than sixty-five years. It rises, saw-toothed by the breathing of the northern forests, and its present values are higher than at any time in at least two million years; it made the carbon cycle one of the central subjects of environmental science. One fact governs the subject: the atmosphere is a small, fast reservoir with huge, slow ones as neighbours. Every question about future CO₂ — how high, how fast, for how long, from which sources — comes down to the fluxes in and out of that small reservoir and to the chemistry that decides how much the neighbours will absorb.

## The carbon ledger

::: definition Reservoirs and fluxes {#def-ledger}
The active carbon cycle, in petagrams of carbon ($1\ \mathrm{PgC} = 1\ \mathrm{GtC}$; $1\ \mathrm{ppm} = 2.12\ \mathrm{PgC}$): the atmosphere holds $890$ (420 ppm, in the early 2020s); vegetation holds $\sim 500$ and soils $1500$–$2400$, while the frozen soils of the permafrost regions hold about $1500$, partly included in the figure for soils; the surface ocean holds $\sim 1000$, and the intermediate and deep ocean $37{,}000$; coal, oil and gas in the ground hold thousands more. The gross flows are enormous: the ocean exchanges $\sim 90\ \mathrm{PgC\,yr^{-1}}$ in each direction, the land's photosynthesis and respiration $\sim 120$ each. The human addition — $9.7$ from fossil fuels and cement plus $1.1$ from land use, $10.8\ \mathrm{PgC\,yr^{-1}}$ in all on average for 2014–2023 — is only a twentieth of these gross flows. Yet it is not small, because the natural flows nearly cancel, whereas the human addition goes in one direction only and accumulates. The budget since 1850: emissions $\sim 690\ \mathrm{PgC}$, increase in the atmosphere $\sim 280$, ocean sink $\sim 175$, land sink $\sim 210$; the sum falls short by about $25$, which is within the uncertainties. The **airborne fraction** — the share of the emissions that stays in the air — has remained near $45$ per cent for six decades, with large variations from year to year. The ocean and the land have thus, so far, absorbed more as emissions grew. That is a fact about the past, not a promise about the future.
:::

::: example The airborne fraction and the budget {#ex-budget}
In 2014–2023, emissions averaged $10.8\ \mathrm{PgC\,yr^{-1}}$ and the atmospheric increase about $2.5\ \mathrm{ppm\,yr^{-1}}$. Find the airborne fraction, and check the budget if the ocean takes up $2.9$ and the land $3.2\ \mathrm{PgC\,yr^{-1}}$. Why does the airborne fraction tell us more about the future than either sink alone?
::: solution
The atmosphere gains $2.5\times2.12 = 5.3\ \mathrm{PgC\,yr^{-1}}$, an airborne fraction of $5.3/10.8 = 49$ per cent in this decade, a little above the long-term mean. The budget closes except for $10.8 - (5.3 + 2.9 + 3.2) = -0.6\ \mathrm{PgC\,yr^{-1}}$; this imbalance is the sum of the errors of all the terms, since the two sinks are estimated independently, each with an uncertainty of half a petagram or more. The airborne fraction is much better known, because the increase in the atmosphere can be measured almost exactly. It fixes the **sum** of the two sinks even where their division is uncertain, and it is the sum that decides how much of an emission stays in the air. Calculations of the remaining carbon budget for a temperature target therefore depend on it.
:::
:::

::: widget plot
f: 316+0.8*x+0.0135*x*x+3*sin(2*pi*x)
x: 0, 62
y: 305, 425
labels: \mathrm{CO_2}\ (\mathrm{ppm})
caption: A schematic of the Keeling curve at Mauna Loa, 1960–2022 ($x$ in years after 1960): the accelerating rise from $316$ to $418\ \mathrm{ppm}$ and the seasonal oscillation of $\pm 3\ \mathrm{ppm}$, caused by the photosynthesis of the northern hemisphere, which draws the concentration down each summer. The two features of the curve show the carbon cycle in one picture: the trend is the part of the emissions that the sinks have not taken up, and the oscillation is the breathing of the living land. Its amplitude at Mauna Loa has **grown** by about 15 per cent since 1960 (the sketch leaves this out), and by up to 50 per cent in the far north: warmer springs, more CO₂ and more productive farmland make the northern vegetation take up more in summer and give back more in autumn and winter.
:::

## The ocean's buffer: why the sea takes up our carbon so slowly

::: proposition The Revelle factor and the limited uptake of the ocean {#prop-revelle}
Seawater is a buffer. Less than one per cent of its dissolved inorganic carbon is present as $\mathrm{CO_2}$; some $90$ per cent is bicarbonate and the rest carbonate. Added $\mathrm{CO_2}$ reacts with carbonate to form bicarbonate. This lets seawater hold far more carbon than pure water could, but the carbonate is used up in the process, and so the partial pressure rises, in per cent, **much more** than the total amount of carbon. The **Revelle factor** measures this,
$$
R = \left(\frac{\partial \ln p\mathrm{CO_2}}{\partial \ln \mathrm{DIC}}\right)_{T,\,S,\,A} \approx 8\text{–}15 ,
$$
where DIC is dissolved inorganic carbon and temperature, salinity and alkalinity are held fixed. It is low in warm water and high in cold water; we calculate with $12$. A 1 per cent increase in surface DIC then raises $p\mathrm{CO_2}$ by 12 per cent. The consequence is the great asymmetry of the cycle: the surface ocean holds more carbon than the atmosphere but absorbs only little of an addition. If only the surface layer came into equilibrium with the air, it would take barely a tenth of what we emit, and the airborne fraction would be about 90 per cent. That the ocean takes up much more is due to its **circulation**: water that has absorbed carbon sinks, mainly in the North Atlantic and the Southern Ocean, and water from depth that has not yet met today's air comes to the surface. The uptake of about $2.9\ \mathrm{PgC\,yr^{-1}}$ is therefore limited by the slow exchange between the surface and the deep ocean and not by the exchange of gas at the surface. The **biological pump**, the sinking of dead organic matter, keeps the natural store of carbon in the deep ocean large, but it contributes little to the uptake of our emissions, because the growth of plankton is limited by nutrients and not by carbon. The same chemistry makes the ocean more acidic: surface pH has already fallen by $0.11$ units, a rise of almost 30 per cent in hydrogen ions. The added acid uses up carbonate ions, which pteropods, oysters and corals need to build their shells and skeletons. The depth below which aragonite dissolves has risen by up to $200\ \mathrm{m}$ since pre-industrial time, and parts of the surface Arctic Ocean are already undersaturated for part of the year.
:::

::: example What the Revelle factor costs {#ex-revelle}
The surface ocean's DIC is $2000\ \mu\mathrm{mol\,kg^{-1}}$. Suppose the mixed layer, with an area of $3.6\times10^{14}\ \mathrm{m^{2}}$ and a depth of $70\ \mathrm{m}$, absorbed $10\ \mathrm{PgC}$, about one year's emissions. By how much would its $p\mathrm{CO_2}$ rise ($R = 12$)? What does that imply for the uptake?
::: solution
The added carbon is $10\times10^{15}\ \mathrm{g}$ divided by $12\ \mathrm{g\,mol^{-1}}$, or $8.3\times10^{14}\ \mathrm{mol}$. The mixed layer has a volume of $2.5\times10^{16}\ \mathrm{m^{3}}$ and a mass of $2.6\times10^{19}\ \mathrm{kg}$, so that $\Delta\mathrm{DIC} = 32\ \mu\mathrm{mol\,kg^{-1}}$, an increase of $32/2000 = 1.6$ per cent. With $R = 12$,
$$
\frac{\Delta p\mathrm{CO_2}}{p\mathrm{CO_2}} = 12\times1.6\% = 19\ \mathrm{per\ cent}.
$$
For a $p\mathrm{CO_2}$ of $400\ \mu\mathrm{atm}$ that would be $77\ \mu\mathrm{atm}$, whereas the concentration in the air rises by only $2.5\ \mathrm{ppm}$ a year. The mixed layer alone could therefore never absorb a year's emissions: after a small part of them its partial pressure would equal that of the air, and the uptake would stop. It goes on only because circulation and mixing carry the carbon down. Two things will weaken it: the Revelle factor rises as the carbonate is used up, and warming makes the upper ocean more stably stratified.
:::
:::

## The land and the isotope fingerprint

::: definition The land sink and the Suess fingerprints {#def-land-sink}
The land's gross flows are huge and nearly balanced — photosynthesis (GPP) $\sim 120\ \mathrm{PgC\,yr^{-1}}$, respiration and fire nearly the same — and the net sink of $\sim 3\ \mathrm{PgC\,yr^{-1}}$ is the small difference between them. It exists because growth runs ahead of decay: higher CO₂ promotes photosynthesis and lets plants use water more sparingly, nitrogen from the air fertilises forests, the growing season of the north has become longer, and forests are growing back on land cleared in the past. Shortage of nutrients, drought, heat and fire work against it, and regrowing forests take up less as they age. The sink is measured in several ways: by forest inventories, by towers that record the exchange between vegetation and air, and, for the whole Earth, from the budget of carbon and oxygen. The origin of the added CO₂ is shown by its **isotopic fingerprints**. Fossil carbon contains no $^{14}\mathrm{C}$, which has long since decayed, and, like all plant matter, it is poor in $^{13}\mathrm{C}$ (on average $\delta^{13}\mathrm{C} \approx -25\permil$, or somewhat lower, against $-6.5\permil$ in the pre-industrial air). Burning it lowers both ratios in the atmosphere; this is the **Suess effect**. The $\delta^{13}\mathrm{C}$ of the air has fallen by about $2\permil$ since pre-industrial time, and the $^{14}\mathrm{C}/^{12}\mathrm{C}$ ratio had fallen by some two per cent by 1950, before nuclear tests almost doubled it. In addition, the oxygen of the atmosphere decreases, as it must if the CO₂ comes from combustion and not from the ocean or from volcanoes: burning fossil fuels uses about $1.4$ mol of O₂ per mole of carbon, and this has been measured with a precision of a few parts per million since 1989. Because the land releases oxygen when it takes up carbon and the ocean does not, the oxygen record also separates the two sinks. The evidence that the rise in CO₂ is **caused by us** is thus as firm as anything in this field.
:::

::: example Reading the Suess effect {#ex-suess}
Atmospheric $\delta^{13}\mathrm{C}$ has fallen by $2.0\permil$, from $-6.5\permil$ before industrialisation to $-8.5\permil$ today. With plant and fossil carbon at $-25\permil$, estimate the fraction of the present atmospheric CO₂ that comes from emissions, and compare it with the increase of the concentration, which makes up one third of today's CO₂ ($140$ of $420\ \mathrm{ppm}$).
::: solution
Two-end-member mixing: the mixture's composition is the mole-weighted mean, so
$$
-8.5 = f_{\mathrm{ff}}\times(-25) + (1 - f_{\mathrm{ff}})\times(-6.5) \;\Longrightarrow\; f_{\mathrm{ff}} = \frac{2.0}{18.5} = 11\ \mathrm{per\ cent} .
$$
Only $11$ per cent of the molecules come from emissions, although the emissions caused the whole increase of a third. This is no contradiction. Every year about a quarter of the atmosphere's CO₂ is exchanged with ocean and land. The exchange replaces emitted molecules by older ones without changing the total amount, so that much of the fossil carbon is now in the ocean and the biosphere, and natural carbon has taken its place in the air. The increase is a matter of amounts; the isotope ratio is a matter of which molecules are where. Radiocarbon from the nuclear tests has shown how fast this exchange is: after the test ban of 1963 the excess in the air fell by half in little more than ten years.
:::
:::

## Removal: how long the carbon dioxide stays

::: definition The timescales of CO₂ removal {#def-removal}
A pulse of fossil carbon leaves the atmosphere in several stages. In the first decades land and surface ocean take up about half of it. Over the following centuries the circulation brings the deep ocean into contact with the air, and it absorbs a large part of the rest; this is why the "adjustment time" of fossil CO₂ is centuries although the "residence time" of a single molecule is about four years. Equilibrium between air and ocean is not zero, however: more than a thousand years after the emission, $15$–$40$ per cent of the pulse is **still in the air**, the more, the larger the pulse. The remainder is removed by chemistry: within several thousand years the acidified ocean dissolves carbonate on the sea floor and can then take up more CO₂, and only the weathering of silicate rocks, over $10^{5}$ years and more, removes the last part. This long "tail" means that climate change and the acidification of the ocean will last for many generations, and it is why the Keeling curve will come down much more slowly than it went up. What about the temperature after emissions end? Two processes oppose each other: the ocean still has to catch up, which warms the surface, and the CO₂ concentration falls slowly, which cools it. In models they nearly cancel: the **zero-emissions commitment**, the further warming during the decades after net-zero CO₂ emissions, is about $0$, with an uncertainty of some $\pm0.3\ ^\circ\mathrm{C}$. The temperature thus stops rising when emissions stop, but it does not go down again for centuries.
:::

::: example The commitment arithmetic {#ex-commit}
The remaining carbon budget for 1.5 °C (with a probability of 50 per cent) was $500\ \mathrm{GtCO_2}$ from the beginning of 2020, and emissions are about $40\ \mathrm{GtCO_2\,yr^{-1}}$. Find when it will be used up at this rate, and, given a TCRE of $0.45\ ^\circ\mathrm{C}$ per $1000\ \mathrm{GtCO_2}$, the warming caused by the $\sim 2500\ \mathrm{GtCO_2}$ emitted since 1850.
::: solution
$500/40 = 12.5$ years: the budget would last until the middle of 2032. (Newer estimates are lower still, about $250\ \mathrm{GtCO_2}$ from the beginning of 2024.) The warming caused by the cumulative emissions is $0.45\times2500/1000 = 1.1\ ^\circ\mathrm{C}$. The observed $\sim 1.2\ ^\circ\mathrm{C}$ is close to it, because the warming by methane and other gases and the cooling by aerosols have so far partly cancelled. The most important property of the carbon–climate system for policy is in this calculation: warming is proportional to the **cumulative** emissions and not to the rate of any single year. Every emission pathway can be added up to a total, the total gives a temperature, and every year of delay uses up part of a fixed budget.
:::
:::

::: warning Residence time is not adjustment time, the sinks are not guaranteed, and one tonne of stored carbon is not like another
Five errors. **The four-year "residence time" of atmospheric CO₂ refers to the gross exchange fluxes** ($890/210$) and says nothing about how fast a **perturbation** disappears. The adjustment time of the perturbation is centuries, because the gross fluxes nearly cancel and an exchange of molecules removes nothing; confusing the two is the most common carbon-cycle error in public debate. **The land and ocean sinks are responses, not promises**: they have taken up a roughly constant fraction so far because emissions kept growing. With falling emissions or strong warming the fraction will change, and some sinks are already weakening: the uptake of the undisturbed Amazon forest fell by about a third between the 1990s and the 2000s, and that of the Southern Ocean varies strongly from decade to decade. **Permafrost carbon is not a bomb that will go off in a few years**: the roughly $1500\ \mathrm{PgC}$ would thaw and decompose over centuries, and what must be expected is a steady addition to our emissions, not a sudden jump. **One tonne of stored carbon is not like another**: a tonne in a forest may return to the air within decades through fire, drought or felling, whereas a tonne in a suitable geological formation stays there for many thousands of years; whoever treats both as equal offsets for a fossil emission makes an error in the carbon budget. **And "CO₂ is only 0.04 per cent of the air" says nothing about its effect**: nitrogen and oxygen, which make up almost all the rest, do not absorb the Earth's infrared radiation. The difference between an ice age and the present warm period was accompanied by a change in CO₂ from $180$ to only $280$ parts per million.
:::

::: history
The chemistry of the cycle begins with **Joseph Black**'s discovery of "fixed air" (1754) and **Nicolas-Théodore de Saussure**'s measurements of plant uptake of it (1804). **Hans E. Suess** in 1955 found in tree rings that the $^{14}\mathrm{C}$ of the air had been diluted by fossil carbon. **Roger Revelle** and Suess in 1957 used radiocarbon to estimate how fast the ocean takes up CO₂ and pointed out that the buffer chemistry of seawater limits the uptake; the factor now bears Revelle's name. **Charles David Keeling**'s records from Mauna Loa and the South Pole, published from 1960 on, proved that the concentration was rising year by year all over the globe. The $^{14}\mathrm{C}$ produced by the nuclear tests of the 1950s and 1960s turned out to be a tracer for the whole cycle, and **Ralph Keeling**'s measurements of atmospheric oxygen, begun in 1989, made it possible to separate the land sink from the ocean sink. The **Global Carbon Project** has published an updated budget every year since 2006, and the satellite **Orbiting Carbon Observatory-2** has mapped CO₂ from space since 2014.
:::

The ocean's carbonate chemistry is developed in [[oceanography/ocean-chemistry]] and its biology in [[oceanography/productivity]], the land's photosynthetic engine and its nutrient controls in [[biogeochemistry/production-decomposition]], [[biogeochemistry/nitrogen]] and [[biogeochemistry/phosphorus-sulfur]], the permafrost reservoir in [[glaciology/permafrost]], the deep-time version of the cycle in [[biogeochemistry/carbon-deep-time]] and [[earth-history/oxygen-proterozoic]], the emissions and budget arithmetic in [[climate-change/emissions-budgets]] and [[climate-change/attribution]], the palaeo-CO₂ records in [[palaeoclimate/ice-cores]], and the cycle's feedbacks in [[climate-system/feedbacks-sensitivity]].

::: quiz
The "residence time" of atmospheric CO₂ (about 4 years against gross fluxes) and its "adjustment time" (centuries) differ because
- [ ] the gross fluxes are poorly measured.
- [x] the gross fluxes nearly cancel, so a perturbation is removed only by their small residual.
- [ ] photosynthesis is slower than respiration.
- [ ] the ocean surface warms.
::: solution
A molecule turns over in four years, but the **excess** turns over in centuries: the ocean and land take up and give back $\sim 90$ and $\sim 120\ \mathrm{PgC\,yr^{-1}}$ in nearly equal measure, and only the few per cent imbalance removes the anthropogenic perturbation — at the pace, ultimately, of the deep-ocean circulation and, for the last part, of the weathering of rocks.
:::
:::

::: summary
- The atmosphere is a small, fast reservoir (890 PgC) exchanging huge but nearly cancelling fluxes with the ocean (38,000 PgC) and land (~2500 PgC); the human addition (10.8 PgC yr⁻¹) is small against the flows and large against their natural difference.
- The airborne fraction has stayed near 45 per cent for six decades; the ocean and land sinks have so far grown with the emissions, which is a fact about the past.
- Because of the Revelle factor (~12) the surface water takes up only little of an addition; the ocean's uptake depends on the circulation that carries carbon down, and it makes the water more acidic — pH is already down 0.11 units.
- The land sink is the small difference of two large flows and rests on fertilisation, longer growing seasons and regrowing forests; isotopes (¹³C, ¹⁴C) and the decrease of O₂ prove that the CO₂ rise is caused by emissions.
- Removal takes decades (land and surface ocean), centuries (deep ocean), millennia (carbonate on the sea floor) and 10⁵ years (silicate weathering): 15–40 per cent of a pulse remains after a thousand years.
- Warming scales with **cumulative** CO₂ (TCRE ≈ 0.45 °C per 1000 GtCO₂), which converts every emissions pathway into a budget and every delay into a subtraction.
:::

## Exercises

::: exercise ppm to petagrams {level=1 check="890"}
Convert $420\ \mathrm{ppm}$ to petagrams of carbon ($1\ \mathrm{ppm} = 2.12\ \mathrm{PgC}$). (Enter the PgC figure.)
::: solution
$420\times2.12 = 890\ \mathrm{PgC}$. The factor follows from the amount of air in the atmosphere, $1.77\times10^{20}\ \mathrm{mol}$: a millionth of it, with $12\ \mathrm{g}$ of carbon per mole, is $2.12\ \mathrm{PgC}$. With it, emissions, sinks and the Keeling curve can be compared directly.
:::
:::

::: exercise Airborne fraction {level=1 check="45"}
Emissions $10.7\ \mathrm{PgC\,yr^{-1}}$, atmospheric increase $4.8\ \mathrm{PgC\,yr^{-1}}$. Find the airborne fraction in per cent. (Enter the number.)
::: solution
$4.8/10.7 = 45$ per cent. That the ratio has changed so little over six decades is mainly a consequence of the nearly exponential growth of emissions: sinks that respond in proportion to the excess CO₂ then take up a constant fraction. It is not a law of nature. If emissions fall, the fraction will fall too; if warming weakens the sinks, it will rise.
:::
:::

::: exercise Gross residence time {level=1 check="4"}
Find the residence time of atmospheric CO₂ against the gross land + ocean exchange of $210\ \mathrm{PgC\,yr^{-1}}$ (atmosphere $890\ \mathrm{PgC}$), in years. (Enter to the nearest integer.)
::: solution
$890/210 = 4$ years. A molecule stays in the air for about four years; the **population's** excess takes centuries to shrink, because the 210 flows in and out nearly cancel. Statements that CO₂ lasts "only 5 years" or "100 000 years" both contain something true: the first refers to single molecules, the second to the last part of the excess.
:::
:::

::: exercise Revelle arithmetic {level=2 check="36"}
By what per cent does surface-ocean $p\mathrm{CO_2}$ rise if DIC rises 3 per cent ($R = 12$)? (Enter the number.)
::: solution
$12\times3 = 36$ per cent. The buffer amplifies the partial-pressure response twelvefold — which is why the surface water comes into equilibrium with the air after taking up little carbon, and why the real uptake depends on the slow transport of carbon into the vast interior of the ocean.
:::
:::

::: exercise Suess mixing {level=2 check="6"}
By 1980 the air's $\delta^{13}\mathrm{C}$ had fallen by $1.1\permil$ from $-6.5\permil$; the emitted carbon has $-25\permil$. Find the fraction of the air's carbon that then came from emissions, in per cent, to the nearest integer. (Enter the number.)
::: solution
$f = 1.1/18.5 = 6$ per cent. By today the fraction has nearly doubled, to $11$ per cent. It is much smaller than the share of the increase in the total CO₂ (about $17$ per cent in 1980, one third today), because the exchange with ocean and land constantly replaces emitted molecules by older ones.
:::
:::

::: exercise Ocean acidification {level=2 check="29"}
Surface-ocean pH has fallen from 8.19 to 8.08. Find the percentage increase in hydrogen ion concentration. (Enter to the nearest integer.)
::: solution
$10^{0.11} - 1 = 0.29$, or $29$ per cent. Because pH is a logarithmic scale, "a tenth of a unit" sounds like less than it is. Seawater remains slightly alkaline; but with more hydrogen ions there are fewer carbonate ions, and shell-building costs the organisms more energy. Damage has already been observed in pteropods and in the larvae of oysters on the Pacific coast of the United States, where acidified deep water rises to the surface.
:::
:::

::: exercise If only the surface ocean took part {level=3 check="91"}
If only the surface ocean (1000 PgC, $R = 12$) came into equilibrium with the atmosphere (890 PgC), equal changes of $p\mathrm{CO_2}$ require $\Delta C_a/890 = R\,\Delta C_o/1000$. Derive the airborne fraction $\Delta C_a/(\Delta C_a+\Delta C_o)$ and evaluate it in per cent. (Enter the number.)
::: solution
From the equal-partial-pressure condition, $\Delta C_a/\Delta C_o = 890\times12/1000 = 10.7$, and the airborne fraction is $10.7/11.7 = 91$ per cent. The observed 45 per cent therefore show that the deeper ocean and the land do most of the work, and that the future of the ocean sink depends on how fast the circulation renews the surface water.
:::
:::

::: exercise The budget clock {level=3 check="12.5"}
From 2020, the remaining 1.5 °C budget is $500\ \mathrm{GtCO_2}$ and emissions $40\ \mathrm{GtCO_2\,yr^{-1}}$. Find the years to exhaustion at constant emissions (to one decimal), and explain why a linear decline to zero over the same horizon uses only half the budget.
::: solution
At constant emissions: $500/40 = 12.5$ years. A linear decline to zero over $t$ years emits $E_0 t/2$, the area of a triangle, so the same budget allows $2\times12.5 = 25$ years — zero in 2045, if the decline had begun in 2020. This is the arithmetic behind "net zero by the middle of the century". What counts is not the rate in any single year but the **area under the curve**, and cuts made early therefore gain more than the same cuts made late.
:::
:::
