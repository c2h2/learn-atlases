In the summer of 1943, people in downtown Los Angeles found themselves with smarting eyes and raw throats in a haze so thick that some feared a gas attack, and the city blamed a wartime butadiene plant — until the plant was shut down and the smog stayed. It took a decade, a chemist named **Arie Haagen-Smit** (who in 1950–52 identified ozone as the culprit and the hydrocarbons and nitrogen oxides that made it), and the peculiar geometry of the Los Angeles basin — sunlight, inversions, and 1950s traffic without controls — for the world to learn the lesson of photochemical smog: that sunlight is a **reagent**, that the pollutant is not emitted but manufactured in the air itself, and that its two essential ingredients were the sun and the automobile. The chemistry Haagen-Smit found is now the best-quantified reaction network in the science — hundreds of reactions, the important rate constants known to about ten per cent — and it is the working model of what "chemical mechanism" means: a handful of radicals at parts-per-trillion, driven by photons, deciding the fate of everything else.

## Sunlight as a reagent

::: proposition Photolysis and the photostationary state {#prop-photostationary}
A molecule that absorbs a photon of the right wavelength may break, and the **photolysis frequency** $J$ ($\mathrm{s^{-1}}$) — the convolution of absorption cross-section, quantum yield and the actinic flux, computed to within tens of per cent for the hundred-odd species that photolyse in the troposphere — is the fraction of that species the sun breaks up each second. The founding reaction of urban chemistry is nitrogen dioxide's:
$$
\mathrm{NO_2} + h\nu \rightarrow \mathrm{NO} + \mathrm{O}(^3\mathrm{P}) \quad (J \approx 10^{-2}\ \mathrm{s^{-1}}\ \text{at noon}), \qquad \mathrm{O} + \mathrm{O_2} \rightarrow \mathrm{O_3},
$$
followed by ozone's destruction by NO, $\mathrm{NO} + \mathrm{O_3} \rightarrow \mathrm{NO_2} + \mathrm{O_2}$ ($k = 1.8\times10^{-14}\ \mathrm{cm^{3}\,s^{-1}}$). Together the three reactions form a null cycle — each pass makes one ozone molecule and destroys one, and the photon's energy ends up as heat — and in air containing nothing else that reacts they reach the **Leighton photostationary state**,
$$
[\mathrm{O_3}] = \frac{J\,[\mathrm{NO_2}]}{k\,[\mathrm{NO}]},
$$
in which ozone is set by the $\mathrm{NO_2}/\mathrm{NO}$ ratio alone, with a response time of **minutes**. Real smog accumulates far **more** ozone than this closed cycle could, because peroxy radicals ($\mathrm{HO_2}$, RO₂) from volatile organic compounds oxidise NO **without consuming ozone**, pushing the $\mathrm{NO_2}/\mathrm{NO}$ ratio up — the leak that turns the null cycle into a pump, and the reason ozone air quality is a story about hydrocarbons as much as nitrogen oxides.
:::

::: example The photostationary prediction {#ex-leighton}
At a traffic site, noon $J(\mathrm{NO_2}) = 9\times10^{-3}\ \mathrm{s^{-1}}$, $[\mathrm{NO_2}]/[\mathrm{NO}] = 8$, and $k = 1.8\times10^{-14}\ \mathrm{cm^{3}\,s^{-1}}$. Find the photostationary ozone in ppb at $2.4\times10^{19}\ \mathrm{molecules\,cm^{-3}}$, and explain why the ozone actually measured beside such a ratio is typically only a half to two thirds of this value.
::: solution
$$
[\mathrm{O_3}] = \frac{9\times10^{-3}\times8}{1.8\times10^{-14}} = 4\times10^{12}\ \mathrm{cm^{-3}} = 167\ \mathrm{ppb}.
$$
The shortfall is the peroxy flux: isoprene from the roadside trees and CO and aromatics from traffic are oxidised through HO₂/RO₂, which convert NO to NO₂ **for free**. Ozone is then not the only oxidant holding the $\mathrm{NO_2}/\mathrm{NO}$ ratio up: part of the high ratio is the work of the radicals, and the formula wrongly credits all of it to ozone. The same radicals are what makes ozone increase hour by hour. The mismatch between formula and measurement is therefore itself a **measurement of the peroxy radicals**, one of the neat inversions of the field: NO, NO₂ and ozone together as a radical dosimeter.
:::
:::

::: widget plot
f: 40+60*max(0,sin(pi*(x-8)/12))
x: 0, 24
y: 0, 120
labels: \mathrm{O_3}\ (\mathrm{ppb})
caption: The idealised urban ozone diurnal cycle — night-time titration by NO drives the trough, morning traffic injects NOx and hydrocarbons, the rising sun starts the radical chain, and the mid-afternoon peak relaxes as the sunlight fades and fresh NO takes over again (local time in hours). The curve's phase is the signature of **in-situ production**: a pollution episode whose ozone peaks at night is being made by something else (stratospheric intrusion, or transport from a chemistry upwind), and the diurnal shape is the first diagnostic in every air-quality dataset.
:::

## The radical engine

::: definition OH and the HOx family {#def-oh}
The hydroxyl radical — one oxygen, one hydrogen, unpaired electron, present at $\sim 10^{6}$ molecules per cubic centimetre, about **4 parts in $10^{14}$** of the air — is the atmosphere's detergent, and its source is the sliver of ultraviolet that the ozone layer lets through: ozone photolyses below about 320 nm to the excited atom $\mathrm{O}(^1\mathrm{D})$ (quantum yield about 0.9 below 305 nm), and the few per cent to ten per cent of these atoms that meet water before being quenched react: $\mathrm{O}(^1\mathrm{D}) + \mathrm{H_2O} \rightarrow 2\,\mathrm{OH}$. From this trickle runs the oxidation of essentially all tropospheric chemistry: methane's nine-year sentence, carbon monoxide's two months, the VOCs' hours, sulfur dioxide's and DMS's days — and the radical's own lifetime is a **second**, its steady abundance set by a balance of sources (the ozone–water route, plus HONO photolysis in the early morning, plus the recycling by NO) and sinks (its own reactions with CO, VOCs and methane, dominated globally by CO). The HOx family (OH, HO₂) and its organic relations (RO₂) form a **catalytic chain**: OH makes HO₂, HO₂ regenerates OH by reacting with NO, and each pass of the chain oxidises another molecule — so a population of radicals that each live a second oxidises more than two billion tonnes of carbon monoxide a year. The engine's throttle is NOx: in clean air the radicals terminate quietly ($\mathrm{HO_2} + \mathrm{HO_2}$, ozone–OH); as NOx rises the NO route takes over and oxidising power **rises with pollution**, up to about 1 ppb of NOx, beyond which $\mathrm{OH} + \mathrm{NO_2} \rightarrow \mathrm{HNO_3}$ removes the radicals and OH falls again — the mechanism behind the "oxidising-power feedback" that makes future methane depend on future NOx, and behind the weekend effect (below).
:::

::: example A radical's victim {#ex-ohlifetime}
The rate constant for $\mathrm{OH} + \mathrm{CH_4}$ at $298\ \mathrm{K}$ is $6.3\times10^{-15}\ \mathrm{cm^{3}\,s^{-1}}$ and the global mean $[\mathrm{OH}] = 1.0\times10^{6}\ \mathrm{cm^{-3}}$. Find methane's lifetime against OH alone at this temperature, and reconcile it with the accepted 9-year atmospheric lifetime.
::: solution
$$
\tau = \frac{1}{k\,[\mathrm{OH}]} = \frac{1}{6.3\times10^{-15}\times10^{6}} = 1.6\times10^{8}\ \mathrm{s} \approx 5\ \mathrm{years}.
$$
This is too short, and additional sinks can only shorten it further. The resolution is temperature: the reaction has a large activation energy, $k = 2.45\times10^{-12}\,e^{-1775/T}$, and the troposphere is on average far colder than $298\ \mathrm{K}$. At the appropriate mean of $272\ \mathrm{K}$, $k = 3.6\times10^{-15}$ and $\tau = 8.8$ years, close to the accepted value of about 10 years against OH alone; the stratosphere, soil uptake and the marine chlorine atom, which together remove about a tenth of the methane, bring the total to 9. The exercise is the atlas's central conversion in miniature: **lifetime = 1/(k × oxidant)**, and its corollary for policy: because methane's lifetime is set by a global oxidant field, methane–methane competition is real (emitting more methane lengthens the average molecule's life), and so is the hope of **increasing** the sink — raising OH by raising NOx is a deal the atmosphere offers at the price of more ozone in the air we breathe.
:::
:::

## Making ozone, storing radicals

::: definition VOC–NOx chemistry and the reservoirs {#def-voc-nox}
The net ozone production cycle needs a carbon backbone: VOCs (isoprene from the forests at $5\times10^{14}\ \mathrm{g\,yr^{-1}}$, aromatics from fuel, and, playing the same part, CO and methane) are oxidised by OH to peroxy radicals, which convert NO to NO₂ without spending ozone, and every such conversion leaves one ozone molecule behind — **one ozone per NO oxidised, one NOx molecule catalysing from a few (in cities) to several tens (in clean air) of ozone molecules before it is stored or rained out**. The atmosphere then sequesters its own oxidants in **reservoir species**: PAN (peroxyacetyl nitrate) and its organic nitrate cousins, which at surface temperatures live minutes to days but at the $-30\ \ ^\circ\mathrm{C}$ of the upper troposphere become nearly permanent, making PAN the **delivery truck** that carries NOx thousands of kilometres aloft before thermal decomposition releases it — remote ozone production is thus a logistics problem in nitrate storage. Night shifts the regime: OH vanishes, the nitrate radical NO₃ (from NO₂ + O₃) becomes the evening oxidant, building organic nitrates and, over forests, the terpenes' secondary organic aerosol — part of the blue haze that gave the Blue Ridge Mountains their name — and the morning's photolysis of HONO (formed overnight from NO₂ on damp surfaces) ignites OH an hour or more before the ozone–water route can, as every field campaign since the 1990s has insisted. The quantitative policy layer is **reactivity**: ozone formed per tonne of a VOC (its maximum incremental reactivity) spans about three orders of magnitude across the VOCs — methane at the bottom, light alkenes and reactive aromatics at the top — which is why ozone "non-attainment" maps change shape when fuel and solvent chemistry change, and why the isoprene-rich southeastern United States has ozone that responds to **NOx controls and to heat**, hardly at all to cuts in man-made VOCs.
:::

::: example The PAN thermometer {#ex-pan}
PAN's thermal decomposition has an activation energy of $\sim 120\ \mathrm{kJ\,mol^{-1}}$. Find the factor by which its lifetime lengthens between a $25\ ^\circ\mathrm{C}$ surface and the $-40\ ^\circ\mathrm{C}$ upper troposphere, and explain the consequence for where ozone is made.
::: solution
The Arrhenius ratio is
$$
\exp\!\left[\frac{E_a}{R}\left(\frac{1}{233}-\frac{1}{298}\right)\right] = \exp\!\left[14{,}400\times9.36\times10^{-4}\right] = e^{13.5} \approx 7.4\times10^{5}.
$$
A PAN molecule that survives less than an hour at ground level would survive thermally for decades aloft; its real lifetime there, set by photolysis and OH, is **months** — long enough for the global circulation to carry it from a pollution outflow to a remote receptor, where slower sinking air and warmer temperatures re-release its NOx. The consequence is the fact that upper-tropospheric ozone — the greenhouse-forcing ozone, radiatively the most valuable per molecule — is made largely **far from surface sources**, from lightning NOx and from NOx shipped as PAN, and why satellite NO₂ maps of power plants matter to a farmer in Hokkaido: the ozone problem is no longer local, and PAN is its courier.
:::
:::

## From mechanism to air quality

::: definition The weekend effect and the policy surface {#def-policy-surface}
Because the photochemical system is nonlinear in NOx, cutting emissions does not cut ozone monotonically. In high-NOx urban cores, fresh NO **titrates** ozone ($\mathrm{NO} + \mathrm{O_3}$) and NO₂ removes OH as nitric acid, slowing the radical chain; reduce NOx there and both suppressions weaken — **ozone rises**. In the low-NOx suburbs and rural downwind, ozone production is NOx-limited and falls with cuts. The signature experiment is the **weekend effect**: in many (not all) North American and European cities, the weekend drop in NOx from reduced truck traffic produces **higher** weekend ozone in the core and lower downwind — a result that once surprised regulators and now tests their models. The policy surface has three more wrinkles the mechanism teaches. **Aerosols compete for radicals**: high PM₂.₅ scavenges HO₂/RO₂ and suppresses ozone production, so the rapid fall of PM₂.₅ in eastern China after 2013 has, paradoxically, probably **increased** surface ozone as the aerosol brake lifted — one proposed driver of the rise in summer ozone there despite NOx cuts. **Methane is the background**: with international aviation, shipping and hemispheric transport building a 40-ppb global ozone floor from methane and stratospheric input, the **background alone** now uses up more than half of what a modern ozone standard allows, which makes methane control a quiet form of urban-ozone policy. **And the chemistry is climate-aware**: isoprene emission rises with temperature, PAN decomposes faster and releases its NOx near the source, and stagnant weather may become more frequent — the "climate penalty" on air quality, estimated at one to a few ppb of summer ozone per degree of warming over the continents, is one reason the clean-air gains of 1980–2020 are harder to extend in a warming world.
:::

::: example A city's two regimes {#ex-regimes}
A city centre has $[\mathrm{NO}] = 20\ \mathrm{ppb}$, $[\mathrm{NO_2}] = 40\ \mathrm{ppb}$; its downwind suburb has $[\mathrm{NO}] = 1\ \mathrm{ppb}$, $[\mathrm{NO_2}] = 4\ \mathrm{ppb}$. Compute both photostationary ozone values (noon $J = 10^{-2}\ \mathrm{s^{-1}}$, air density $2.5\times10^{19}$) and explain why a 30 per cent NOx cut across the region raises the centre's ozone and lowers the suburb's.
::: solution
Centre: the photostationary formula gives $10^{-2}\times(40/20)/(1.8\times10^{-14}) = 1.1\times10^{12}\ \mathrm{cm^{-3}} = 44\ \mathrm{ppb}$: abundant fresh NO holds ozone down by titration, and with 60 ppb of NOx the radicals are consumed by NO₂, so the centre is NOx-saturated and **suppressed**. Suburb: $10^{-2}\times(4/1)/(1.8\times10^{-14}) = 2.2\times10^{12}\ \mathrm{cm^{-3}} = 89\ \mathrm{ppb}$, twice the centre's value with a twelfth of its NOx, near the regime where production is NOx-limited. Cutting NOx 30 per cent therefore lifts the centre's titration brake (ozone up) and starves the suburb's production (ozone down) — the weekend effect and the failure of "cut 20 per cent, get 20 per cent less ozone" are the same curvature, and every attainment plan now runs the chemistry models to find which side of the ridge a given street sits on.
:::
:::

::: warning Sunlight makes ozone but does not explain everything, OH is not infinite, and "photochemical smog" is not one thing
Five errors. **"Ozone alerts mean the sun is strong"**: episode ozone is made over days and advected; the highest surface ozone is often found tens of kilometres downwind of the sources, and stratospheric intrusions — visible as dry, ozone-rich, particle-free air plunging to mountaintops — can trigger alerts with no local pollution at all. **"OH capacity is unlimited"**: the oxidising field responds to its load — CO and methane compete for OH. The decay of methyl chloroform since the 1990s shows that global OH has varied by only a few per cent, with no clear trend, because the rise of methane has been offset by NOx, water vapour and recycling; a future with more methane and less NOx is a future with a weaker detergent and longer-lived methane. **"PAN is just another pollutant"**: PAN is a reservoir whose value is entirely in its **decomposition geography** — the same molecule is a nuisance at the curb and a climate forcer at 12 km, and policy that counts emissions at the smokestack misses the conversion. **"VOC limits are as good as NOx limits"**: which control bites depends on the local NOx-VOC regime, and the regimes **flip seasonally and with background methane** — the same control can work in July and fail in October, which is why the "photochemical smog" of one city is not the chemical object of another. **And the weekend effect is not a model artifact**: it is real, it is regional, and its absence in some cities (where wind or biogenic VOC chemistry dominates) is diagnostic, not disproof — the atmosphere keeps running the same experiment every week, and the cities that give a different answer are telling us something.
:::

::: history
**Arie Haagen-Smit** identified ozone and reactive hydrocarbons as the smog agents (1950–52) — part of the proof came from fumigation chambers, where spinach, alfalfa and other crops exposed to ozone and petrol vapour developed the same leaf damage as in Los Angeles smog — and **Philip Leighton**'s 1961 monograph *Photochemistry of Air Pollution* set the photostationary framework that still organises the field. The radical engine was recognised by **Hiram Levy** (1971), who calculated that trace OH must control tropospheric oxidation, and **Paul Crutzen** (1971–73), whose HOx–NOx cycles formalised ozone's photochemical production; the rate constants were codified in the **NASA–JPL evaluation series** (1977–), the field's quiet standard-model. **Mario Molina and Sherwood Rowland**'s CFC–ozone paper (1974) grew from the same photochemical logic, **Walter Chameides**'s isoprene–NOx analysis (1988) explained the rural American Southeast, and the satellite era — GOME (1995–) and OMI (2004–) NO₂ columns, TROPOMI (2017–) — turned the weekend effect, power-plant plumes and reactivity rankings into classroom images.
:::


The radicals' global role is in [[atmospheric-chemistry/oxidising-power]], the ozone layer's own photochemistry in [[atmospheric-chemistry/stratospheric-ozone]], the NOx sources in [[atmospheric-chemistry/trace-gases]] and [[atmospheric-chemistry/air-quality]], the aerosol co-production in [[atmospheric-chemistry/aerosols]], the transport that delivers PAN in [[atmospheric-chemistry/transport]], the radiation that drives J-values in [[meteorology/radiation-temperature]], the VOC sources in [[atmospheric-chemistry/trace-gases]], and the health endpoint in [[atmospheric-chemistry/air-quality]].

::: quiz
Net ozone production in polluted air requires:
- [ ] stratospheric ozone descending.
- [x] peroxy radicals from VOC/CO oxidation converting NO to NO₂ without consuming ozone.
- [ ] methane only.
- [ ] night-time NO₃ chemistry.
::: solution
The NO–NO₂–O₃ trio alone is a null cycle — photostationary, no net ozone. The carbon backbone (CO, CH₄, VOCs oxidised to HO₂/RO₂) breaks the cycle by re-making NO₂ "for free," and each free conversion leaves an ozone molecule behind. This is why ozone is a secondary, photochemical, VOC-sensitive pollutant — and why Haagen-Smit had to find the hydrocarbons to explain the ozone.
:::
:::

::: summary
- Photolysis frequencies J say what fraction of a species the sun breaks up each second; NO₂ photolysis (J ~ 10⁻² s⁻¹) plus NO + O₃ sets the Leighton photostationary state — ozone from the NO₂/NO ratio, in minutes.
- Real smog accumulates ozone because peroxy radicals from carbon oxidation convert NO to NO₂ without spending ozone: one ozone per NO oxidised, a few to several tens per NOx molecule.
- OH at 4 parts in 10¹⁴ of the air, made from O₃ + hν + H₂O, is the detergent; its lifetime is a second, its abundance a global balance, and its capacity is not infinite.
- Reservoirs (PAN, NO₃ nights, HONO mornings) move oxidants in space and time: PAN's months-long upper-troposphere life makes remote and upper-air ozone a shipped commodity.
- The system is nonlinear in NOx: titration, the weekend effect, the aerosol brake and the methane background make ozone policy a regime problem, not a proportion.
- Climate feeds back through isoprene, water vapour and stagnation — a climate penalty that works against four decades of clean-air gains.
:::

## Exercises

::: exercise NO₂ photolysis lifetime {level=1 check="111"}
Find the lifetime of NO₂ against noon photolysis, $J = 9\times10^{-3}\ \mathrm{s^{-1}}$, in seconds to the nearest second. (Enter the number.)
::: solution
$1/J = 111\ \mathrm{s}$. NO₂ is destroyed and remade every couple of minutes on a sunny noon — the fastest large-scale chemical engine in the boundary layer, and the reason urban NOx runs through the null cycle hundreds of times in a day.
:::
:::

::: exercise Photostationary ozone {level=1 check="167"}
With $J = 9\times10^{-3}\ \mathrm{s^{-1}}$, $[\mathrm{NO_2}]/[\mathrm{NO}] = 8$, $k = 1.8\times10^{-14}$, find the photostationary ozone in ppb (air $2.4\times10^{19}\ \mathrm{cm^{-3}}$), to the nearest ppb. (Enter the number.)
::: solution
$[\mathrm{O_3}] = 9\times10^{-3}\times8/1.8\times10^{-14} = 4\times10^{12}\ \mathrm{cm^{-3}} = 167\ \mathrm{ppb}$. Real measurements usually sit below this, because peroxy radicals supply part of the NO₂; a measurement **above** it means that the air has not had time to reach the steady state, or that $J$ has been overestimated — the ratio is a working diagnostic on every campaign dataset.
:::
:::

::: exercise Methane's OH lifetime {level=1 check="5"}
At $298\ \mathrm{K}$, $k(\mathrm{OH} + \mathrm{CH_4}) = 6.3\times10^{-15}\ \mathrm{cm^{3}\,s^{-1}}$; global mean $[\mathrm{OH}] = 1.0\times10^{6}\ \mathrm{cm^{-3}}$. Find the lifetime in years to the nearest year.
::: solution
$\tau = 1/(k[\mathrm{OH}]) = 1.6\times10^{8}\ \mathrm{s} \approx 5$ years. The accepted value is about 10 years against OH and 9 in total, because most of the troposphere is much colder than $298\ \mathrm{K}$ and the rate constant falls by almost half by $272\ \mathrm{K}$. The gap between the numbers is a lesson in using a rate constant at the right temperature — and the OH term is the one that varies with NOx, CO and water vapour, hence with everything else.
:::
:::

::: exercise Radical concentration {level=2 check="1"}
The global-mean OH lifetime is about $1\ \mathrm{s}$. If OH is consumed by CO, CH₄ and VOCs, and replaced by its sources, at a rate of $10^{12}\ \mathrm{molecules\,cm^{-2}\,s^{-1}}$ summed over the tropospheric column, what is the steady-state **column** OH? Enter your answer in units of $10^{12}$ molecules $\mathrm{cm^{-2}}$.
::: solution
Steady state: production = loss, so the column equals the source flux times the lifetime. With a loss flux of $10^{12}\ \mathrm{molecules\,cm^{-2}\,s^{-1}}$ and $\tau = 1\ \mathrm{s}$, column $= 10^{12} \times 1 = 10^{12}$ molecules $\mathrm{cm^{-2}}$ — that is **1** in units of $10^{12}\ \mathrm{cm^{-2}}$. Spread over about $10\ \mathrm{km} = 10^{6}\ \mathrm{cm}$ of troposphere, this is $10^{6}$ molecules $\mathrm{cm^{-3}}$, the observed global mean.
:::
:::

::: exercise PAN ratio {level=2 check="7.4"}
Using the Arrhenius factor for $E_a = 120\ \mathrm{kJ\,mol^{-1}}$, find by what factor PAN's lifetime lengthens from 298 K to 233 K, in units of $10^{5}$ to one decimal. (Enter the number.)
::: solution
$\exp[(120000/8.314)(1/233 - 1/298)] = e^{13.5} = 7.4\times10^{5}$, i.e. $7.4$ in units of $10^{5}$. Less than an hour at the kerb, but aloft a thermal lifetime so long that only photolysis and OH limit it, to months: the number that makes PAN the shipping container of NOx.
:::
:::

::: exercise Weekend titration {level=2 check="36"}
A city centre at noon has $J = 10^{-2}\ \mathrm{s^{-1}}$ and $[\mathrm{NO_2}]/[\mathrm{NO}] = 0.16$ (fresh NO dominates). Find the photostationary ozone in ppb (air $2.5\times10^{19}\ \mathrm{cm^{-3}}$), to the nearest ppb. (Enter the number.)
::: solution
$[\mathrm{O_3}] = 10^{-2}\times0.16/1.8\times10^{-14} = 8.9\times10^{11}\ \mathrm{cm^{-3}} = 36\ \mathrm{ppb}$. Fresh-NO air cannot hold photostationary ozone — the low ratio **is** the titration signature, which is why city-centre ozone sits low, why cutting NOx there lifts it, and why the weekend effect is in part this photostationary relation with a policy face.
:::
:::

::: exercise The Leighton correction {level=3 check="80"}
In real air, peroxy radicals convert NO to NO₂ at rate $P$, so the steady state of NO₂ is $J[\mathrm{NO_2}] = k[\mathrm{NO}][\mathrm{O_3}] + P$ and $[\mathrm{O_3}] = (J[\mathrm{NO_2}] - P)/k[\mathrm{NO}]$. With a photostationary term $J[\mathrm{NO_2}]/k[\mathrm{NO}] = 100\ \mathrm{ppb}$, $P = 10^{8}\ \mathrm{cm^{-3}\,s^{-1}}$ and $k[\mathrm{NO}] = 2\times10^{-4}\ \mathrm{s^{-1}}$, find the actual ozone in ppb (air $2.5\times10^{10}\ \mathrm{cm^{-3}}$ per ppb). (Enter the number.)
::: solution
The radical term is $P/k[\mathrm{NO}] = 10^{8}/2\times10^{-4} = 5\times10^{11}\ \mathrm{cm^{-3}} = 20\ \mathrm{ppb}$, so the ozone is $100 - 20 = 80\ \mathrm{ppb}$. The photostationary formula overestimates ozone by construction whenever radicals are present, and most at low NO, where $k[\mathrm{NO}]$ is small. $P$ is also the rate at which new ozone is made, here $10^{8}\ \mathrm{cm^{-3}\,s^{-1}} \approx 14\ \mathrm{ppb}$ per hour: every ozone model lives or dies on its representation of $P$.
:::
:::

::: exercise The climate penalty {level=3 check="0.6"}
Stagnation days make up 20 per cent of a summer season and carry 104 ppb of ozone against 74 ppb on other days (seasonal mean 80 ppb). If warming raises the stagnation fraction by a tenth of its value (to 22 per cent), find the rise in the seasonal-mean ozone, in ppb to one decimal. (Enter the number.)
::: solution
New mean $= 0.22\times104 + 0.78\times74 = 22.9 + 57.7 = 80.6\ \mathrm{ppb}$ — a rise of $0.6\ \mathrm{ppb}$. The larger climate penalties in the literature, one to a few ppb per degree, include the chemical terms on top: isoprene emission more than doubles per $10\ ^\circ\mathrm{C}$, and PAN decomposes faster in warm air — stagnation is only one of several components, and the clean-air gains of 1980–2020 have to be defended against all of them.
:::
:::

