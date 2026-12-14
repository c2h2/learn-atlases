## What a tipping point is, and what it is not

In everyday language a tipping point is any threshold that matters: the moment at which the ice "starts" to melt or the forest "starts" to die. In the language of dynamical systems, which climate science has used since a paper by Lenton and colleagues in 2008, the term is narrower. A tipping point is a critical threshold beyond which a system reorganises, often abruptly, into a different state. The change is **self-perpetuating**, because internal feedbacks take over from the external forcing, and it is often **irreversible** on human timescales, because the original state does not return when the forcing is reduced. The first task of this lesson is to keep the two meanings apart.

The second is an honest account of the evidence: which systems probably have more than one stable state (the Atlantic overturning, the ice sheets over millennia, in part the Amazon, and coral reefs as ecosystems), and what the assessments really say. AR6 states that abrupt responses and tipping points of the climate system *cannot be ruled out*, and that their probability increases with warming. The third is the development of recent years: better statistics, longer observations and a synthesis of 2022, according to which the thresholds of several elements may lie within or just above the present warming, have moved the question from "whether" towards "where and how fast". How certain each answer is differs greatly from one element to the next.

::: definition Tipping dynamics: bistability, hysteresis and early-warning signals {#def-tipping-dynamics}
The essentials can be shown with a single variable. Think of a ball in a landscape with two valleys separated by a ridge: two stable equilibria and an unstable one between them.

**Bifurcation.** A slow change of a control parameter (warming, freshwater input) makes the valley in which the ball lies shallower, until valley and ridge merge and disappear. The ball then has to roll into the other valley. This is a *saddle-node* or *fold* bifurcation, the standard model of climate tipping.

**Hysteresis.** The way back is different from the way there. If the parameter returns to its old value, the system stays in its new state; it recovers only at a much lower value. Between the two thresholds both states are possible, and history decides.

**Signs of a tipping element.** (i) A small additional forcing causes a large change; (ii) the change sustains itself through feedbacks (darker surfaces, meltwater, drier local climate after forest loss); (iii) it persists when the cause is removed; (iv) models or the geological past show evidence of alternative states.

**Other kinds.** Random variations can push a system over the ridge before the threshold is reached (*noise-induced* tipping). And a system can tip because the forcing changes too *fast* for it to follow, although each single value of the forcing would be harmless (*rate-induced* tipping; Ashwin and colleagues, 2012). In such cases the speed of warming matters as well as its amount.

**Early-warning signals.** Near a fold bifurcation a system recovers more and more slowly from small disturbances (*critical slowing down*). In a time series this appears as rising autocorrelation and rising variance. The effect has been demonstrated in a lake experiment, in models and in some records of past climate change. The method has limits: the indicators also rise when the character of the noise or the quality of the data changes, they say nothing of noise-induced tipping, and no climate tipping has yet been predicted and then observed.
:::

::: definition The AMOC: stability, observed changes and the risk of collapse {#def-amoc}
In the Atlantic Meridional Overturning Circulation warm, salty water flows north near the surface, cools, sinks and returns south at depth. At 26.5°N it carries ~17 Sv and ~1.2 PW of heat to the north.

**Why it could tip.** The sinking requires salty water, and the circulation itself brings the salt. If it weakens, less salt arrives, the surface water in the north becomes lighter, and the circulation weakens further. This *salt-advection feedback* gives two stable states in simple models (Stommel, 1961) and in many complex ones.

**The geological evidence.** During the last ice age and its end, the climate of the North Atlantic changed abruptly many times, for example in the Younger Dryas (about 12,900–11,700 years ago). Cooling in the north went together with slow warming in the south (the "bipolar seesaw"), just what a weakening of the heat transport would cause, and sediment data show changes in the deep circulation. In the 8.2 ka event the outflow of a lake dammed by the Laurentide ice cooled the North Atlantic region by 1–3 °C for about 160 years. All these changes occurred in a climate with large ice sheets or their remnants.

**What is known today**, in order of certainty:

1. *The AMOC will very likely weaken in this century* in all scenarios (AR6).
2. *It has perhaps already weakened.* The pattern of sea surface temperature suggests a weakening by ~3 Sv, or 15 %, since the middle of the twentieth century (Caesar and colleagues, 2018), and sediments show an unusually weak state (Thornalley and colleagues, 2018). Other reconstructions do not show this, and AR6 has low confidence in the trend for the twentieth century. The RAPID array, measuring since 2004, records large fluctuations and a slight decline.
3. *A collapse before 2100 is unlikely, but not excluded.* AR6 has only *medium confidence* that there will be no abrupt collapse in this century. Some studies conclude from statistics or from the freshwater transport in the South Atlantic that the circulation is moving towards a threshold (Ditlevsen and Ditlevsen, 2023; van Westen and colleagues, 2024). Others find that winds over the Southern Ocean keep a weak overturning going even under extreme forcing (Baker and colleagues, 2025).

**What a collapse would mean**: strong cooling in north-western Europe, a southward shift of the tropical rain belt with effects on the monsoons, and up to about 1 m of additional sea-level rise along parts of the North Atlantic coast.
:::

::: example The Ditlevsen alarm: anatomy of a tipping-point prediction {#example-ditlevsen}
In July 2023 Peter and Susanne Ditlevsen published an analysis in *Nature Communications* that made headlines all over the world. They used the sea surface temperature of the subpolar North Atlantic since 1870 as an indirect measure of the AMOC and found that its variance and autocorrelation had increased. Assuming that the system is approaching a fold bifurcation with a steadily changing parameter, they extrapolated the time of the collapse: most probably around the middle of the century (2057), with a 95 % confidence interval of 2025–2095.

The critique concerned the assumptions. Is the temperature of one region a good measure of the circulation? The early measurements are sparse, and a changing number of ships alters the variance by itself. The forcing has not changed steadily, if one thinks of the aerosols of 1950–1980. Ben-Yami and colleagues (2024) varied such assumptions within reasonable limits and obtained tipping times between 2050 and the year 8065: too uncertain to predict a date. What remains of the result, and how should one deal with it?
::: solution
The date does not hold up; the warning does in part. Several independent indicators agree with a loss of stability, but none proves it. It would be wrong to conclude either "it will collapse in 2057" or "it was only a statistical error". An event with a small but not negligible probability and very large damage deserves attention in proportion to the product of the two: longer measurements (RAPID since 2004, OSNAP since 2014), which cost little compared with the possible damage, better models, and above all less warming. This is the same reasoning as for earthquakes or pandemics.
:::
:::

::: example Stommel's box model: sixty years of hysteresis from two boxes {#example-stommel}
In 1961 Henry Stommel described the overturning with two well-mixed boxes, a warm, salty tropical one and a cold, fresh polar one. The flow between them is proportional to the difference in density. Temperature adjusts quickly to the atmosphere, while the salinity is set by the supply of fresh water and by the flow itself.

The steady states then follow from a quadratic equation. If $q_0$ is the flow without freshwater forcing $F$, the strong circulation is
$$
q = \frac{q_0}{2}\left(1 + \sqrt{1 - F/F_c}\right),
$$
and the same expression with a minus sign gives an unstable state. With increasing $F$ the flow decreases at first slowly and then ever faster. At $F_c$ it has fallen to *half* its original strength, not to zero, and there the two solutions merge and vanish: the circulation collapses into a weak, reversed state driven by salinity. When $F$ is reduced again, it remains there until a second threshold is passed. In the 1980s and 1990s ocean models confirmed the two states (Bryan 1986, Manabe and Stouffer 1988, Rahmstorf 1995). What does this simple model tell us about the real AMOC, and what does it not?
::: solution
It shows the *mechanism*: the salt-advection feedback exists, and if it is strong enough, there is a threshold beyond which a gradual change becomes abrupt. It also shows that a moderate weakening can precede a collapse. It does not say *where* the real threshold lies. That depends on winds, eddies, mixing and the freshwater balance of the Atlantic, which even complex models represent differently; many of them seem to have an AMOC that is too stable, because their salt transport differs from the observed one. The mechanism is certain, the threshold unknown. Only observations together with better models can narrow it down.
:::
:::

## The other candidates: ice, carbon, forest, reef

Lenton and colleagues discussed nine important candidates in 2008. A reassessment by Armstrong McKay and colleagues (2022) named nine global "core" elements and seven regional ones, each with an estimated temperature threshold, a timescale and a level of confidence. The Global Tipping Points reports of 2023 and 2025 continued the work. The most important candidates follow.

::: definition The ice sheets: thresholds on millennial clocks {#def-ice-tipping}
For Greenland and West Antarctica the *consequences* are the most certain (metres of sea-level rise, [[climate-change/sea-level-rise]]) and the *timescales* the longest.

**Greenland.** When the surface of the ice sheet sinks through melting, it comes into warmer air and melts faster (elevation feedback); darkening adds to this. The estimated threshold is ~1.5 °C of global warming (range 0.8–3 °C). Beyond it the ice sheet would be lost almost completely over about 10,000 years; with stronger warming it could take little more than 1,000. If the temperature falls below the threshold again soon enough, most of the ice can be kept.

**West Antarctica.** Its instability arises below sea level, where the grounding line retreats into deeper basins. The estimated threshold is also ~1.5 °C (range 1–3 °C), the timescale ~2,000 years (500–13,000). The complete loss would raise the sea by more than 3 m. The sector of Thwaites and Pine Island glaciers may already have begun to retreat irreversibly.

Three points belong with these numbers. The ranges are wide, and the confidence for the thresholds is at most medium to high. "Committed" refers to the clock of the ice sheet, centuries to millennia, and not to ours. And the degree to which a threshold is exceeded, and for how long, determines how fast the ice disappears, so that every tenth of a degree still counts after the threshold has been crossed.
:::

::: definition Permafrost, the Amazon and reefs: carbon, forest and biology at the threshold {#def-bio-tipping}
**Permafrost.** Frozen soils contain ~1,460–1,600 GtC, almost twice as much as the atmosphere. The old image of a "methane bomb" is not supported. Globally the release is gradual: an expert review (Schuur and colleagues, 2015) estimates 5–15 % of the vulnerable carbon by 2100 under high emissions, and AR6 assesses 18 (3–41) GtC as CO₂ per °C of warming by 2100. Locally, however, thaw can be abrupt, where ice-rich ground collapses and forms lakes and slumps. This affects perhaps a fifth of the permafrost region and could increase the climate effect of gradual thaw by about half (Turetsky and colleagues, 2020). Permafrost therefore belongs to the feedbacks that strengthen with every degree, with many local tipping points and probably no single global one.

**The Amazon rainforest** recycles a large part of its own rain: water evaporated by the trees falls again further west. Deforestation and drought interrupt this cycle, and fire then favours open vegetation. Lovejoy and Nobre (2018) suggested that tipping could begin at 20–25 % deforestation in combination with warming and fire; about 17 % of the forest has been cleared and a similar area is degraded. The estimated threshold for warming alone is ~3.5 °C (2–6 °C). In the south-east the forest has become a net source of CO₂ (Gatti and colleagues, 2021), more than three quarters of it has been recovering more slowly from disturbances since the early 2000s (Boulton and colleagues, 2022), and by 2050 10–47 % could be exposed to combined stresses that might trigger a change (Flores and colleagues, 2024). A regional change in the south and east is more probable than a collapse of the whole forest.

**Tropical coral reefs** lose the algae that feed them when the water is too warm for weeks. The estimated threshold was ~1.5 °C in 2022; the report of 2025 gives 1.2 °C (1.0–1.5 °C), and by this estimate it has already been passed. The IPCC expects a decline of 70–90 % at 1.5 °C and more than 99 % at 2 °C.

**Elements judged differently today.** Arctic summer sea ice declines in proportion to warming and would recover if the climate cooled, so it is not regarded as a tipping element. For the Indian monsoon and for El Niño the evidence for a threshold is weak. For the West African monsoon and the convection in the Labrador Sea, abrupt changes are considered possible.
:::

::: example The reassessment of 2022: when the community puts thresholds in writing {#example-2022-issue}
In September 2022 Armstrong McKay and colleagues published in *Science* an evaluation of more than 200 studies: palaeoclimate, observations and models. For each element they gave a best estimate of the threshold, a minimum and a maximum. The result: at the warming of about 1.1 °C reached then, the *lower end* of the range had been passed for five elements (the Greenland and West Antarctic ice sheets, warm-water coral reefs, abrupt thaw of permafrost, and the convection in the Labrador Sea). Between 1.5 and 2 °C, crossing becomes *likely* for the first four of these. For the AMOC the best estimate was 4 °C, but with a range of 1.4–8 °C.

Critics objected that such thresholds rest on few models and on the judgement of the authors, that a single number for the temperature ignores the rate and duration of warming, and that the public would confuse a process of ten thousand years with an imminent disaster. The authors replied that the estimates are open to inspection, with ranges and levels of confidence, whereas the older phrase "unlikely in this century" also contained judgement without showing it. What does "the lower end of the range has been passed" mean, and what does it not mean?
::: solution
It means that tipping at the present temperature *cannot be excluded*, not that it has happened. For an element with a best estimate of 1.5 °C and a minimum of 0.8 °C the probability of having crossed the threshold at 1.1 °C is appreciable but below one half. Nor does it say anything about speed. The usefulness of the list lies in comparison: it shows that several thresholds lie between 1.5 and 2 °C, which supports the goal of the Paris Agreement better than a general warning would.
:::
:::

::: example The 2023–25 bleaching: watching an ecological threshold being crossed {#example-reefs}
The fourth global bleaching event began in 2023. By 2025 about 84 % of the world's reef area had experienced heat stress at the level that causes bleaching, in all three tropical ocean basins, the largest extent since satellite measurements began in the 1980s (the previous event of 2014–17 reached 68 %). In shallow Manatee Bay in Florida the water reached 38 °C in July 2023, and in the Florida Keys many corals died within weeks.

The case teaches three things. First, this threshold is a matter of physiology and can be measured. Heat stress is expressed in **degree heating weeks** (DHW): the sum, over twelve weeks, of the weekly temperature excess above the normal maximum of the warmest month, counting only weeks with an excess of at least 1 °C. From 4 DHW significant bleaching is expected, from 8 DHW widespread bleaching with mortality. Second, the response is uneven: some reefs lie in cool upwelling water, and corals in the Persian Gulf tolerate high temperatures. Third, the structure matters: dead reefs erode, and algae can occupy the area, so that corals do not easily return. Is this a tipping point in the sense of this lesson?
::: solution
As an ecosystem, yes, at least in many places: a reef taken over by algae can persist for decades even if the water cools again, which is a form of hysteresis, and coral cover falls abruptly and not gradually. For the climate system, hardly: the loss of reefs does not feed back strongly on global temperature. The consequences concern people, since hundreds of millions depend on reefs for food, income and protection of the coast. Between one heatwave and the next a reef needs about ten years or more to recover, and today the intervals are often shorter. This is the sense in which reefs are the first element whose threshold is being crossed before our eyes.
:::
:::

::: widget plot
f: 8.5*(1+sqrt((5-x)/5)); 8.5*(1-sqrt((5-x)/5))
x: 0, 5
y: 0, 18
labels: \text{stable (strong)}; \text{unstable}
caption: Overturning strength (Sv) in Stommel's model as freshwater forcing increases (arbitrary units): the strong state weakens to half its value at the threshold of 5 units, where it meets the unstable state and disappears. Beyond the threshold only the collapsed state (not shown) remains
:::

::: warning Five ways tipping points get distorted, by the panicked and the complacent alike
1. **Two meanings exchanged.** "Any threshold that matters" and "self-perpetuating, hard to reverse change" are different things. Ask each time whether irreversibility is claimed, and on what timescale.
2. **"Threshold passed" read as "collapse now".** For an ice sheet, passing the threshold means a loss over centuries to millennia. Committed is not imminent, and not imminent is not avoidable.
3. **False precision.** "The Amazon tips at 20 % deforestation", "the AMOC collapses in 2057": such numbers are central estimates with very wide ranges. The honest form is a range with a level of confidence.
4. **Looking only at the temperature.** The duration of an overshoot and the rate of warming count as well. Slow elements such as ice sheets can survive a short overshoot; fast ones such as reefs cannot.
5. **"Unlikely" heard as "impossible".** In IPCC language *unlikely* means a probability of up to 33 % and *very unlikely* up to 10 %. For an outcome with very large damage even a few per cent justify precaution. Conversely, a worst case is not a forecast.
:::

::: history From Stommel's boxes to the Hothouse question: tipping science's sixty years {#history-tipping}
**The idea of two states.** Stommel's box model (1961) showed that the ocean could have two stable circulations. At the end of the 1960s Mikhail Budyko and William Sellers found the same for the ice–albedo feedback: a partly ice-covered and a completely frozen Earth are both possible.

**The past speaks.** Ice cores from Greenland, studied by Willi Dansgaard, Hans Oeschger and others, revealed abrupt warmings of 8–16 °C within decades, and sediments revealed the armadas of icebergs that Hartmut Heinrich described in 1988. Wallace Broecker connected them with the overturning circulation and warned in 1987 of "unpleasant surprises in the greenhouse".

**The term.** "Tipping point" came from sociology and became popular through Malcolm Gladwell's book of 2000. In 2008 Timothy Lenton, Hans Joachim Schellnhuber and colleagues published in *PNAS* the first systematic list of tipping elements in the climate system. At the same time methods for early-warning signals were developed (Held and Kleinen 2004, Dakos, Scheffer and colleagues 2008).

**Measuring and assessing.** GRACE has measured the mass of the ice sheets since 2002 and RAPID the overturning since 2004. In 2018 Steffen and colleagues asked whether several elements could drive one another and push the Earth towards a "Hothouse" state; this remains a hypothesis. The synthesis of Armstrong McKay and colleagues (2022), the debate on the AMOC since 2023 and the Global Tipping Points reports (2023, 2025) mark the present state. The reports also treat "positive" tipping points, at which solar power or electric vehicles spread by themselves.
:::

::: quiz
A system is "tipped" in the technical sense only if the change is:
- [ ] Large and fast
- [x] Self-perpetuating through internal feedbacks and persistent after the trigger is removed
- [ ] Caused by external forcing alone
- [ ] Predicted by at least one model
::: solution
**Self-perpetuating and persistent.** Size and speed are neither necessary nor sufficient. A slow change that sustains itself and does not reverse when the forcing decreases, such as the loss of an ice sheet, is tipping. A large and fast change that ends with its cause, such as an El Niño event, is not. The mark of tipping is hysteresis: the present state depends on the history and not only on the present forcing.
:::
:::

## Exercises

::: exercise {level=1 check="2.6"}
The AMOC transports about 17 Sv. Indirect evidence suggests a weakening by ~15 % since the mid-twentieth century. How many Sverdrups would that be, to one decimal?
::: solution
0.15 × 17 = 2.55 ≈ 2.6 Sv (1 Sv = 10⁶ m³ s⁻¹), more than ten times the flow of the Amazon River (~0.2 Sv). The direct measurements since 2004 vary by several Sverdrups from year to year, which is why such a change is hard to confirm.
:::
:::

::: exercise {level=1 check="1.7"}
Permafrost soils hold ~1,500 GtC; the atmosphere holds ~900 GtC. What is the ratio of the two?
::: solution
1,500/900 = 1.7. Even a small percentage of this store counts: 5 % would be 75 GtC or 275 GtCO₂, nearly seven years of present emissions. The size of the store does not say how fast it is released, however; that was the error of the "bomb" image.
:::
:::

::: exercise {level=1 check="6"}
The sea surface temperature at a reef lies 1.5 °C above the normal maximum of the warmest month for 4 weeks. What is the accumulated heat stress in degree heating weeks (DHW)?
::: solution
1.5 °C × 4 weeks = 6 DHW: above the level for significant bleaching (4) and below that for widespread mortality (8). Two more weeks would bring it to 9. An excess below 1 °C is not counted in this measure, although a long one can also do damage.
:::
:::

::: exercise {level=2 check="0.0086"}
Greenland loses ~270 Gt of ice per year. Express this as a freshwater flux in Sverdrups (1 Sv = 10⁶ m³ s⁻¹; 1 Gt of water = 10⁹ m³; 1 year = 3.156×10⁷ s).
::: solution
270×10⁹ m³ / 3.156×10⁷ s = 8,560 m³ s⁻¹ = 0.0086 Sv. Model experiments on the stability of the AMOC typically add 0.1 Sv or more, more than ten times as much. Meltwater from Greenland is therefore at present a small contribution; changes of rainfall and of heat loss at the surface matter more. With stronger warming the flux will grow.
:::
:::

::: exercise {level=2 check="0.5"}
Suppose Greenland lost ice equivalent to 5 m of sea level over 10,000 years. What is the mean rate, in mm/yr?
::: solution
5,000 mm / 10,000 yr = 0.5 mm/yr, about the rate at which Greenland contributes already (~0.7 mm/yr). The annual amount is small and the total is large. In the last deglaciation the sea rose on average by about 10 mm/yr for more than ten thousand years.
:::
:::

::: exercise {level=2 check="0.2"}
In a Stommel-type model the AMOC collapses at a freshwater forcing of 0.45 (arbitrary units) and recovers only below 0.25. What is the width of the hysteresis range?
::: solution
0.45 − 0.25 = 0.20 units. In this range both states are stable and the history decides which is realised. After a collapse it is therefore not enough to return just below 0.45; the forcing must be reduced by almost half.
:::
:::

::: exercise {level=3 check="70"}
The Ditlevsen study of 2023 gave a 95 % confidence interval of 2025–2095 for the tipping of the AMOC. How wide is the interval, in years, and what does it leave out?
::: solution
2095 − 2025 = 70 years. The interval contains only the statistical uncertainty *within* the assumed model: a fold bifurcation, a steadily changing parameter, a suitable temperature index. If these assumptions are varied too, the range grows to thousands of years (Ben-Yami and colleagues, 2024). A confidence interval never shows the uncertainty of its own assumptions.
:::
:::

::: exercise {level=3 check="0.06"}
Assume a probability of 0.1 for an AMOC collapse before 2150 if warming exceeds 2 °C (and zero otherwise), and a probability of 0.6 that 2 °C is exceeded in this century. What is the total probability of a collapse by 2150?
::: solution
0.1 × 0.6 = 0.06, or 6 %. In the language of the IPCC this is *very unlikely*, and yet nobody would board an aircraft with such a risk. With very large damage, small probabilities dominate the expected loss ([[natural-hazards/risk]]). The numbers here are assumptions for practice, not assessed values.
:::
:::

::: exercise {level=3 check="3"}
A proposed threshold for the Amazon lies at 20–25 % deforestation; about 17 % has been cleared. How many percentage points are missing to the lower bound?
::: solution
20 − 17 = 3 percentage points, or ~190,000 km² of the ~6.2 million km² of original forest. At the 10,000–20,000 km² per year of recent times this corresponds to about one to two decades. Here the *local* causes (clearing, fire, logging) are as important as global warming, so that regional policy can achieve a great deal.
:::
:::

::: quiz
The strongest evidence that the AMOC can have *two stable states* in the real world comes from:
- [ ] The two decades of transport measurements by the RAPID array
- [x] The abrupt changes of the North Atlantic climate in the past, together with hysteresis in models
- [ ] The statistical early-warning signal of 2023
- [ ] Satellite salinity maps since 2009
::: solution
**The past together with models.** The measurements are too short to show a threshold, the statistics are disputed, and satellites see only the surface. Ice cores and sediments, however, show that the circulation switched between different states during the last ice age, and models from simple to complex reproduce such behaviour. It remains open how far this applies to the present warm climate without large ice sheets in the north.
:::
:::

::: summary
- A tipping point is a technical term: a threshold beyond which a change sustains itself and persists when the cause is removed, with hysteresis as its mark. The evidence for it is good for the ice sheets and the Atlantic overturning, good for reefs as ecosystems, partial for the Amazon, and weak for several other candidates.
- The AMOC shows the state of knowledge well. The mechanism (salt advection) and abrupt changes in the past are well established. It will *very likely* weaken. That it will not collapse before 2100 is assessed with only *medium confidence*, and a date cannot be calculated.
- The synthesis of 2022 gave thresholds with ranges: ~1.5 °C for Greenland, West Antarctica, reefs and abrupt permafrost thaw, ~3.5 °C for the Amazon, ~4 °C for the AMOC. These are estimates with wide uncertainty.
- Timescales differ enormously: years for reefs, decades for the Amazon and the AMOC, centuries to millennia for the ice sheets. Permafrost releases its carbon gradually on the global scale and abruptly in many places.
- "Unlikely" is not "impossible". Where possible damage is very large, observation, precaution and limiting the warming are justified even at a low probability ([[climate-change/responses]], [[natural-hazards/risk]]).
:::
