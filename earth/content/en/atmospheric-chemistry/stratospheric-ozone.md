In the early 1980s, **Joseph Farman**, a geophysicist at the British Antarctic Survey, saw that the ozone spectrophotometer at Halley Bay was reporting October columns far below those of the years after his team's record began in 1957 — and then, because the numbers were that wrong, did the scientific thing: the ageing instrument was replaced, its calibration and the record of a second station were checked, and only then, when the decline had reached about 40 per cent, did he publish. The satellite team whose instrument covered Halley Bay had seen its own low values **flagged by its software as suspect** and was still checking them; the atmospheric chemistry community's models, run with known gas-phase chemistry, predicted slow losses in the upper stratosphere and nothing special over the Antarctic. The paper — Farman, Gardiner and Shanklin, *Nature* 1985 — is the discipline's founding embarrassment and its greatest triumph: a hand-calibrated ground record, a 28-year series, and the refusal to believe bad news until it had been checked twice. The ozone hole it revealed is now the best-documented case of humanity detecting a planetary threat, attributing it in under a decade, and legislating it away — with a recovery so slow that the Antarctic ozone layer will return to 1980 values around the 2060s, long after the generation that acted has gone.

## Chapman's world — and why it was not enough

::: proposition The Chapman cycle and its shortfall {#prop-chapman}
**Sydney Chapman** (1930) gave the stratosphere its base chemistry of four reactions: oxygen photolyses below 240 nm ($\mathrm{O_2} + h\nu \rightarrow 2\mathrm{O}$), the atom joins a third body ($\mathrm{O} + \mathrm{O_2} + M \rightarrow \mathrm{O_3} + M$), and ozone both absorbs the UV that kills ($\mathrm{O_3} + h\nu \rightarrow \mathrm{O} + \mathrm{O_2}$, the shield's working cycle) and is destroyed by one slow gas-phase reaction ($\mathrm{O} + \mathrm{O_3} \rightarrow 2\mathrm{O_2}$). The mechanism explains the layer's **location** — production is fastest near 40 km, where the product of ultraviolet flux and oxygen density is largest, while the observed concentration peaks near 22 km where transport takes over — and its failure: Chapman's loss rates are too slow, and his steady state predicts roughly **twice** the observed column. The shortfall is the historical invitation to catalysis: something cycles through the stratosphere destroying ozone without being consumed, and **Paul Crutzen** (1970) named the first candidate — NOx from nitrous oxide, whose stratospheric oxidation yields NO and NO₂ that catalyse destruction ($\mathrm{NO} + \mathrm{O_3} \rightarrow \mathrm{NO_2} + \mathrm{O_2}$; $\mathrm{NO_2} + \mathrm{O} \rightarrow \mathrm{NO} + \mathrm{O_2}$) — while **Mario Molina and Sherwood Rowland** (1974) named the second, more terrible one: the photolysis of anthropogenic CFCs, reaching the stratosphere intact because nothing else in the atmosphere could break them, releasing chlorine that catalyses the same destruction with a **chain length of a hundred thousand ozone molecules per chlorine atom** before the reservoir species HCl and ClONO2 finally sequester it.
:::

::: example The layer's inventory {#ex-o3mass}
A global mean column of $300\ \mathrm{DU}$ over the Earth's surface ($5.1\times10^{18}\ \mathrm{cm^{2}}$): find the total mass of stratospheric-plus-tropospheric ozone, and the fraction of the atmospheric column it occupies if compressed at surface density (the Dobson "three millimetres").
::: solution
Moles per square centimetre $= 8.1\times10^{18}/6\times10^{23} = 1.35\times10^{-5}$, mass $= 1.35\times10^{-5}\times48 = 6.5\times10^{-4}\ \mathrm{g\,cm^{-2}}$; over the globe, $6.5\times10^{-4}\times5.1\times10^{18} = 3.3\times10^{15}\ \mathrm{g} = 3.3\ \mathrm{Gt}$ — three billion tonnes of the most important trace gas in the sky, only **six and a half grams per square metre** spread over the planet. Annual production of CFCs at its peak in the late 1980s, about 1 million tonnes, was a three-thousandth of this mass, and yet it endangered the layer. Scale is the wrong intuition in stratospheric chemistry; catalysis and chain length are the right ones.
:::
:::

## Catalysis and the reservoirs

::: definition The families and their efficiencies {#def-families}
Four catalytic families share the ozone budget. **NOx** (from $\mathrm{N_2O}$, whose stratospheric oxidation makes it the dominant ozone-depleting emission of the post-Montreal world — the quiet irony that the fertiliser age's molecule now leads the depletion the refrigerant age caused): most effective in the middle stratosphere, at about 25–40 km. **HOx** (from methane and water vapour): dominant in the lowermost stratosphere and again above 40–45 km, and one way in which methane adds to ozone loss; but methane also ties up chlorine as HCl, which reduces it. **ClOx** (CFCs, halons, methyl chloroform, methyl bromide): the family of the hole, with chain lengths limited not by chemistry but by the **reservoirs** — HCl and ClONO₂, formed when Cl meets methane and when ClO meets NO₂ — which keep the gas-phase chlorine mostly idle **until the polar night reactivates it**. **BrOx** (halons, methyl bromide): some 45 to 65 times more efficient per atom than chlorine, tiny in mass. (The same element, released from sea salt, causes the Arctic's coastal **ozone depletion events**, in which boundary-layer ozone falls to zero for days each spring.) The policy metric is **ozone depletion potential** (ODP): the ozone destroyed per kilogram emitted, relative to CFC-11, which is why halons (ODP ~10) and methyl bromide (0.6) were scheduled out early despite small tonnages, and why hydrochlorofluorocarbons (ODP ~0.02–0.06) were acceptable **transitions** — their hydrogen lets tropospheric OH destroy most of the emission before the stratosphere sees it, the same transport filter that spares short-lived solvents.
:::

::: example Chain length {#ex-chain}
In the Antarctic vortex in September, at the 50 hPa level (air density $2\times10^{18}\ \mathrm{cm^{-3}}$), ozone starts at $3\times10^{12}\ \mathrm{cm^{-3}}$ and falls by $3$ per cent of this per day, while active chlorine (ClO) stands at $1.5$ ppb. Find the number of ozone molecules destroyed per active chlorine atom per day, and the number needed to remove all the ozone at this level.
::: solution
Active chlorine is $1.5\times10^{-9}\times2\times10^{18} = 3\times10^{9}\ \mathrm{cm^{-3}}$, and ozone is lost at $0.03\times3\times10^{12} = 9\times10^{10}\ \mathrm{cm^{-3}}$ per day, so each chlorine atom destroys $9\times10^{10}/3\times10^{9} = 30$ ozone molecules **per day**. There are $3\times10^{12}/3\times10^{9} = 1000$ ozone molecules for each chlorine atom, so at this rate everything is gone in about five weeks — which is what happens between 14 and 20 km by early October. Over the several years that a chlorine atom spends in the stratosphere, before it is carried down and rained out as HCl, the total chain length reaches the classic figure of **about a hundred thousand ozone molecules per chlorine atom**. The arithmetic is the reason a ppb of chlorine is not a ppb of pollutant: catalysis multiplies, and the polar machine multiplies the multiplier.
:::
:::

## The Antarctic machine

::: definition Vortex, PSCs, and the chlorine dimer cycle {#def-hole-machine}
The ozone hole is a **machine with four parts**, all Antarctic, all seasonal. **The polar vortex**: in the polar night, the planet's coldest air isolates over the pole inside a circumpolar wind ring that forms in April–May, deepens through winter, and breaks up in November–December — an isolation chamber that keeps air (and chemistry) in place for the whole spring. **Polar stratospheric clouds**: below $195\ \mathrm{K}$ — reached every winter over Antarctica, whose vortex is little disturbed by planetary waves, but only in the colder winters over the Arctic — nitric acid trihydrate and ice particles provide **surfaces** on which the reservoirs are destroyed: $\mathrm{ClONO_2} + \mathrm{HCl} \rightarrow \mathrm{Cl_2} + \mathrm{HNO_3}$, and, crucially, the nitric acid stays in the particles (**denoxification**) and leaves the layer altogether when the larger ones fall out (**denitrification**), which starves the NOx that would otherwise lock chlorine away. **Sunlight**: in August, first light hits a vortex loaded with molecular chlorine, and the **chlorine dimer cycle** (ClO + ClO + M → Cl₂O₂; photolysis → 2Cl + O₂) runs with no NOx to interrupt it — ozone at these heights falls at 2–3 per cent **per day** through September. **Geography**: the hole's area tracks the vortex, reaching $20$–$30\times10^{6}\ \mathrm{km^{2}}$ (single-day record $29.9$, in September 2000) in the second half of September, and its severity is measured not by area alone but by the **ozone mass deficit** below the 220 DU contour — up to about 45 Mt in a bad year, against the layer's global 3300 Mt inventory. The Arctic does the same chemistry at half strength — warmer, less isolated, denitrified only in cold winters (2011's record loss; the extraordinary 2020 spring when a persistent vortex drove the deepest Arctic ozone loss ever measured) — and the northern mid-latitudes, where the vortex is a rumour, lose ozone the slow way: through gas-phase chlorine and the trends of transport.
:::

::: example Reading a hole from orbit {#ex-holearea}
In a September when the TOMS-derived hole area is $26\times10^{6}\ \mathrm{km^{2}}$ and the mean column inside it is $140\ \mathrm{DU}$ against a normal $300$, find the ozone mass missing, and compare it with the global total.
::: solution
The column deficit is $160\ \mathrm{DU} = 160\times2.69\times10^{16} = 4.3\times10^{18}$ molecules $\mathrm{cm^{-2}}$, i.e. $3.4\times10^{-4}\ \mathrm{g\,cm^{-2}}$; over $26\times10^{6}\ \mathrm{km^{2}} = 2.6\times10^{17}\ \mathrm{cm^{2}}$ that is $8.9\times10^{13}\ \mathrm{g} = 89\ \mathrm{Mt}$ — nearly 3 per cent of all the ozone on Earth. (Counted only below 220 DU, as the published mass deficit is, the same hole lacks $89\times80/160 = 45\ \mathrm{Mt}$, about the worst ever observed.) The **mass-deficit metric** is one that the recovery assessments track beside area, because it weights the deep core of the hole where the chemistry actually happened — and its September record is one of the clearest observational tests of the Montreal Protocol's real-world efficacy: since about 2000 the September deficit has been shrinking, with the signal of declining chlorine beginning to emerge from the noise of vortex meteorology.
:::
:::

::: widget plot
f: 25*if(x<9.8, max(0,sin(pi*(x-8.4)/2.8)), max(0,cos(pi*(x-9.8)/4.8)))
x: 7, 13
y: 0, 30
labels: A\ (10^{6}\ \mathrm{km^{2}})
caption: The idealised annual life of the ozone hole, with time in months (8 is 1 August) — the rapid growth as sunlight returns in late August and September, the maximum in late September, the breakup with the vortex in late November or December. The curve's **timing** is as diagnostic as its size: an early decline means an early vortex breakup (a warm year, a smaller chemical loss), and the year-to-year scatter of peak area at fixed chlorine loading is the meteorological noise from which the slow recovery signal must be extracted.
:::

## Montreal and the long recovery

::: definition The treaty system and its scoreboard {#def-montreal}
The science-to-policy arc — Rowland and Molina's hypothesis (1974), the US aerosol-propellant ban (1978) and the Nordic ban initiative, the Vienna Convention (1985), the **Montreal Protocol** (1987, two years after Farman's paper, and built on the then-radical premise of controlling production and consumption and restricting trade with non-parties), and its successive tightenings (London 1990 with the phase-out dates, Copenhagen 1992 with the accelerating schedule, the Multilateral Fund paying for Article-5 country compliance) — is the only environmental treaty with near-universal ratification and a **measured success**: total effective halogen loading (EESC) peaked in the mid-1990s and has fallen ~15 per cent since, the ozone trend over the extratropical Northern Hemisphere has been **flat or slightly upward since 2000** after two decades of losses, and the recovery projections (WMO/UNEP 2022) put the Antarctic return to 1980 values near **2066**, the Arctic 2045, global mid-latitudes 2040 — dates set by the 50–100-year lifetimes of the gases already emitted, not by any continuing emission. Three footnotes keep the story honest. The Protocol was accidentally a **climate treaty**: CFCs are colossal greenhouse gases (CFC-12, GWP 10 200), and their phase-out is estimated to avoid $0.5$–$1\ ^\circ\mathrm{C}$ of warming by mid-century; the **Kigali Amendment** (2016, HFCs, the substitutes' substitutes, GWP hundreds to thousands) avoids another $0.3$–$0.5\ ^\circ\mathrm{C}$ by 2100 — together the most effective climate action yet legislated. It has **leaks**: the 2018 detection of a CFC-11 emissions anomaly partly traced the next year to unreported production in eastern China — found by the atmospheric record, not the reporting system — proved the monitoring architecture is the treaty's real enforcement. And its successor problem is **nitrous oxide**: with CFCs declining, N₂O (unregulated by Montreal, driven by fertiliser and wastewater) is now the largest human-caused ozone-depleting emission, and its lifetime of more than a century means that, as chlorine declines, NOx will again be the chief control on the ozone of the middle stratosphere.
:::

::: example The recovery clock {#ex-recovery}
Effective equivalent stratospheric chlorine in middle latitudes peaked at $1.6\times$ the 1980 loading in 1997; suppose that it declines with an e-folding time of 80 years. Find the year when it returns to the 1980 level, and explain why the projected recovery date of the Antarctic hole (2066) is so much **later**.
::: solution
$1.6 = e^{t/80}$ gives $t = 80\ln1.6 = 38$ years — chlorine back at the 1980 level around **2035** in middle latitudes, close to their projected ozone recovery of about 2040. The Antarctic is later for three reasons. Its stratospheric air is older, so more of its CFCs have broken up: the loading there peaked later (about 2001) and at about twice the 1980 level, which by the same formula takes $80\ln2 = 55$ years, to the late 2050s. The decline is not a single exponential: the shorter-lived gases go first, leaving the CFC-12 with its 100-year lifetime, while old foam and equipment go on leaking. And near its maximum the loss of ozone is saturated — in the core of the hole almost everything between 14 and 20 km is destroyed — so the first decades of chlorine decline buy little ozone. Meanwhile the greenhouse-induced cooling of the stratosphere **speeds** recovery outside the polar regions but favours PSCs inside them. The 2066 date is thus a balance of a declining poison, a cooling that helps and hurts by altitude, and a vortex that does not read the treaty — the honest statement is that the hole's recovery is **on track but not guaranteed**, and that a small hole in a warm spring is meteorology, not success, just as a large one in a cold spring is not failure.
:::
:::

::: warning The hole is not closed, correlation is not the Montreal Protocol, and "ozone is a greenhouse gas" cuts both ways
Five errors. **"The ozone hole is fixed"**: the hole still forms every year and is still large in cold springs (those of 2020 to 2023 were large or unusually long-lived); what is fixed is the **chlorine trajectory**, and in any single year the meteorological noise is still larger than the recovery signal. **"Ozone recovery proves CO₂ did nothing"**: the Montreal success is the **opposite** argument — it is the one case where emissions were measured, attributed, modelled, legislated and verified; the stratosphere's cooling, without which recovery would be slower still, is itself the greenhouse fingerprint. **"CFCs are gone"**: production is gone; the atmospheric burden declines on 50–100-year clocks, illegal production happens (CFC-11, 2013–17), and the legacy banks in old foam and equipment will leak for decades — the atmosphere's memory is longer than the treaty's. **"Ozone is a greenhouse gas, so the hole cooled the planet"**: stratospheric ozone depletion **cooled** the surface slightly (a forcing of the order of $-0.1\ \mathrm{W\,m^{-2}}$ or less) — meaning that the recovery of ozone removes a small masking effect and **adds** slightly to the warming, far less than the phase-out of the CFCs themselves subtracts; the same logic applies to the aerosol mask, and it is why "less pollution = more warming" is occasionally, locally true. **And "more UV-B means collapse everywhere" is an exaggeration**: skin cancer and cataract do rise with UV-B exposure, and models credit the Protocol with preventing millions of cases of skin cancer, but the oft-repeated "phytoplankton collapse from UV" has not been observed — measurements under the hole show productivity reduced by some per cent locally and in season, not a collapse of the Southern Ocean's food web.
:::

::: history
**Sydney Chapman** derived the photochemical ozone cycle (1930); **G. M. B. Dobson**'s spectrophotometer network (1920s–) made the column a daily measured number, and the Umkehr method of **F. W. Paul Götz**, worked out with Dobson and Meetham in the early 1930s, gave the first ozone profiles from the ground. **Paul Crutzen** linked nitrous oxide to stratospheric NOx catalysis (1970), **Harold Johnston** (1971) raised the alarm about NOx from supersonic transports — uncertain in magnitude, right in mechanism, and the first time that stratospheric chemistry became a political question — and **Mario Molina and Sherwood Rowland** proposed CFC chlorine catalysis (1974). **Farman, Gardiner and Shanklin** published the hole (1985) after two years of checking their own instrument; **Susan Solomon**, with Garcia, Rowland and Wuebbles, proposed the polar-cloud mechanism (1986), and **Luisa and Mario Molina** the chlorine-dimer cycle (1987); the ground-based expeditions to McMurdo that Solomon led (1986 and 1987) and **James Anderson**'s ClO measurements from the ER-2 aircraft in the Airborne Antarctic Ozone Experiment, flown from Punta Arenas in Chile (1987), closed the mechanism in under three years — the fastest hypothesis-to-proof arc in atmospheric science. The **TOMS** satellite map (1978–) made the hole a picture, and the **WMO/UNEP Scientific Assessment** (four-yearly since 1989) became the treaty's standing referee, the institution that turns Farman's hand-measured column into a recovery date.
:::


The photochemistry behind the cycles is in [[atmospheric-chemistry/photochemistry]], the transport that delivers source gases to the stratospheric pipe is in [[atmospheric-chemistry/transport]], N₂O's cycle is in [[biogeochemistry/nitrogen]], the halon and substitute chemistry is in [[atmospheric-chemistry/trace-gases]], the polar vortex dynamics in [[atmospheric-dynamics/general-circulation]], the UV-B health burden in [[atmospheric-chemistry/air-quality]], the stratospheric cooling and climate links in [[climate-system/energy-budget]] and [[climate-change/observed-change]], and the Dobson record in [[atmospheric-chemistry/trace-gases]].

::: quiz
Chapman's pure-oxygen photochemistry predicts too **much** ozone because:
- [ ] it ignores ozone production by NOx.
- [x] its gas-phase loss reactions are too slow; catalytic cycles (NOx, ClOx, HOx) add the missing destruction.
- [ ] transport removes ozone.
- [ ] it overestimates UV flux.
::: solution
Chapman's chemistry balances production with loss that is far too slow, overpredicting the column roughly twofold. The shortfall was the invitation to catalysis — Crutzen's NOx, Molina and Rowland's ClOx — and the catalytic families, not the oxygen cycle alone, set the layer's size. (Transport matters too, but the chemical shortfall was the historical puzzle.)
:::
:::

::: summary
- Chapman (1930) explains where ozone is; its twofold overprediction exposes catalytic loss — NOx from N₂O, HOx, and the anthropogenic ClOx/BrOx with chain lengths of up to about 10⁵ ozone per halogen atom.
- The hole is a machine: polar vortex (isolation), polar stratospheric clouds below 195 K (reservoir destruction, denoxification and denitrification), sunlight (chlorine dimer cycle, 2–3 per cent of the ozone at 14–20 km per day), geography (20–30 million km² each September).
- The Arctic runs the same chemistry at half strength; mid-latitudes lose ozone slowly through gas-phase chlorine and transport trends.
- Montreal (1987) plus its amendments is the one verified success: halogen loading peaked mid-1990s, trends flat since 2000, recovery projected 2040s (Arctic/mid-latitudes) to 2066 (Antarctica).
- The Protocol is also the most effective legislated climate action (CFCs and, via Kigali, HFCs are super-GHGs) — and its leaks (CFC-11, 2013–17) show atmospheric monitoring is the enforcement.
- The successor threat is nitrous oxide: unregulated by Montreal, fertiliser-driven, and now the dominant human ozone-depleting emission.
:::

## Exercises

::: exercise Ozone mass {level=1 check="3.3"}
Find the global mass of ozone for a 300 DU column, in Gt (surface $5.1\times10^{18}\ \mathrm{cm^{2}}$, $M_{\mathrm{O_3}} = 48\ \mathrm{g\,mol^{-1}}$), to one decimal. (Enter the number.)
::: solution
$300\times2.69\times10^{16}/6.02\times10^{23}\times48\times5.1\times10^{18} = 3.3\times10^{15}\ \mathrm{g} = 3.3\ \mathrm{Gt}$ — three billion tonnes, 6.5 grams per square metre, and the entire protective capital of the atmosphere, endangered by about a million tonnes a year of CFCs. The mass ratio is the whole argument for why "trace" is not "harmless".
:::
:::

::: exercise Dobson thickness {level=1 check="3"}
Find the thickness (mm) of the ozone column at surface density ($2.7\times10^{19}\ \mathrm{molecules\,cm^{-3}}$) for 300 DU, to the nearest mm.
::: solution
$8.1\times10^{18}/2.7\times10^{19} = 0.3\ \mathrm{cm} = 3\ \mathrm{mm}$. Three millimetres against biologically lethal ultraviolet — and the hole removes two-thirds of the thickness over a continent each spring, which is the same fact Dobson's unit was invented to make quotable.
:::
:::

::: exercise Hole mass loss {level=1 check="89"}
A September hole of $26\times10^{6}\ \mathrm{km^{2}}$ with a 160 DU column deficit: find the ozone mass lost, in Mt, to the nearest integer. (Enter the number.)
::: solution
$4.3\times10^{18}\times48/6\times10^{23} = 3.4\times10^{-4}\ \mathrm{g\,cm^{-2}}$ over $2.6\times10^{17}\ \mathrm{cm^{2}}$ gives $8.9\times10^{13}\ \mathrm{g} = 89\ \mathrm{Mt}$ — nearly 3 per cent of the global total, destroyed and replaced each year by a machine the size of North America.
:::
:::

::: exercise ODP arithmetic {level=2 check="14"}
Halon-1301 (CBrF₃) is 54 per cent bromine by mass; CFC-11 (CCl₃F) is 77 per cent chlorine by mass; bromine atoms are ~45 times more efficient than chlorine per atom. Estimate the ODP of halon-1301 to the nearest integer (atomic masses: Br 80, Cl 35.5). (Enter the number.)
::: solution
Halogen atoms per gram ratio: $(0.54/80)/(0.77/35.5) = 0.00675/0.0217 = 0.31$; with bromine's 45-fold efficiency, $\mathrm{ODP} = 0.31\times45 = 14$ — within the published range of 10 to 16 (the exact value depends on where and how fast each gas breaks up), and the arithmetic explains why **halons were the first to be phased out, in 1994, two years before the CFCs**, despite their small tonnage: bromine's per-atom leverage is enormous, and ODP is its policy translation.
:::
:::

::: exercise PSC threshold {level=2 check="50"}
In a warm vortex year the fraction of polar-stratospheric air below the PSC formation threshold (195 K) falls from 30 to 15 per cent. Find the percentage loss of PSC-processed air. (Enter the number.)
::: solution
Exposure halves: the 30→15 per cent drop is a **50 per cent** loss of PSC-processed air — and observed chlorine activation tracks this steeply, which is why a 1–2 K change in vortex temperature (the noise of the QBO and sudden warmings) moves the hole's size by millions of square kilometres, and why the greenhouse cooling of the polar stratosphere (a few tenths of a kelvin per decade) is the one trend that could **delay** the hole's recovery even as chlorine falls.
:::
:::

::: exercise Chlorine clock {level=2 check="38"}
Effective chlorine peaked at 1.6× the 1980 level in 1997 and declines with an 80-year e-folding. Find the years to return to 1980 levels, to the nearest year. (Enter the number.)
::: solution
$t = 80\ln 1.6 = 37.6 \approx 38$ years — the mid-2030s in middle latitudes; the Antarctic, where the air is older and the peak was later and higher, follows only in the 2060s. The clock is the Montreal Protocol's most important number: it converts a treaty signed in 1987 into a date the atmosphere will keep whether or not we remember it.
:::
:::

::: exercise Active chlorine {level=3 check="1000"}
In the lower stratosphere of middle latitudes ClO is about 3 pptv, while total inorganic chlorine is 3 ppbv. Express the active fraction of chlorine as one part in $N$ (enter $N$).
::: solution
$3/3000 = 10^{-3}$ — one part in $N = 1000$. Nearly all the chlorine sits idle in HCl and ClONO₂. Inside the Antarctic vortex in early spring the polar clouds have emptied the reservoirs, and ClO rises to 1–1.5 ppbv, up to half of all the chlorine: an increase of several hundred times with no change in the total. This step, and not any extra chlorine over Antarctica, is why the hole is there.
:::
:::

::: exercise The avoided emissions {level=3 check="5.5"}
Velders and colleagues (2007) estimated that by 2010 the Montreal Protocol would be avoiding a net $11\ \mathrm{GtCO_2e\,yr^{-1}}$ of emissions. The reduction target of the first commitment period of the Kyoto Protocol (2008–2012) was worth about $2\ \mathrm{GtCO_2e\,yr^{-1}}$. Find the ratio of the two, to one decimal. (Enter the number.)
::: solution
$11/2 = 5.5$: a treaty written for the ozone layer did five to six times as much for the climate as the first climate treaty with binding targets set out to do, equal to about a third of the world's fossil-fuel CO₂ emissions of 2010. The ozone treaties are, quantitatively, the most effective climate policy so far — a fact worth teaching precisely because the ozone story is also the one case where the atmosphere **confirmed the fix worked**, giving the CO₂ effort its existence proof and its template.
:::
:::
