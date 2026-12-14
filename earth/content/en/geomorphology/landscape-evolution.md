A landscape is a solution to a system of equations in which rock uplift, climate, rock strength and time are the parameters — a solution that may be steady, may be migrating, or may not exist. The last thirty years have turned the study of landform evolution from a **historical** discipline, which asked how a particular valley got its shape, into a **predictive** one, which asks what shape a given uplift and rainfall field must produce and what the landscape's deviation from that shape reveals. The tools are a small number of rate laws, three isotope systems, and the recognition that most landscapes are not in the state their forms suggest.

## Rate laws and steady state

::: definition The stream-power incision law {#def-stream-power}
Bedrock-channel incision is written as a power law in drainage area and slope,
$$
E = K\,A^{m}\,S^{n},
$$
where $A$ is the upstream area (a proxy for the flood's competence and for the tool supply), $S$ the channel slope, $n \approx 1$ (the incision is roughly proportional to the stream power per unit bed area), $m \approx 0.2$–$0.6$, and $K$ a coefficient that lumps the rock strength, the climate, the channel width and the tools. A channel at **steady state** with a uniform uplift rate $U$ has $E = U$ everywhere, so
$$
S = \left(\frac{U}{K}\right)^{1/n} A^{-m/n},
$$
and a log-log plot of slope against drainage area is a **straight line of gradient $-\theta$**, where $\theta = m/n$ is the **concavity**. Deviations from the straight line are the whole of the method: a **knickpoint** is a break in the line, and it records a change in $U$, in $K$ or in the base level that has not yet propagated upstream.
:::

::: definition Steady state, dynamic equilibrium and the graded profile {#def-steady-state}
A landscape is in **steady state** when its form is constant in time, so that the local denudation rate equals the local rock-uplift rate everywhere. It is in **dynamic equilibrium** when the form fluctuates about a mean that is constant — the condition of a real landscape, whose form is set by the balance between the **rate of work done by the flows** and the **rate at which the boundary conditions supply potential energy**. A **graded river** is the fluvial case: a profile whose slope is just steep enough to transport the sediment supplied to it, so that neither degradation nor aggradation occurs. A **critical taper** is the wedge case: a fold-and-thrust belt or an accretionary prism whose surface slope adjusts until the wedge is everywhere on the verge of failure. The surface of a cohesionless wedge cannot be steeper than about
$$
\tan\alpha_{\max} = (1-\lambda)\,\tan\phi ,
$$
with $\lambda$ the pore-pressure ratio and $\phi$ the internal friction angle of the wedge material, and the critical slope is gentler than this, the more so the weaker the basal decollement is in comparison with the wedge and the more steeply it dips. A landscape whose relief exceeds the **critical threshold** fails, and the resulting **topographic self-organisation** limits the relief of a range independently of the uplift rate.
:::

::: example Is this profile steady? {#ex-slope-area}
A mountain-belt channel reach gives the following slope–area pairs, measured from a 5-m DEM:
$A = 10^2, 10^3, 10^4, 10^5\ \mathrm{m^2}$ with $S = 0.190, 0.060, 0.019, 0.006$. Find the concavity, and say whether the reach is in steady state. A further reach at $A = 10^{3.5}\ \mathrm{m^2}$ has $S = 0.055$ while the fitted line predicts 0.034. Interpret.
::: solution
Taking logarithms, $\log S$ falls from $-0.72$ at $\log A = 2$ to $-2.22$ at $\log A = 5$, so
$$
\theta = \frac{2.22 - 0.72}{5 - 2} = \frac{1.50}{3} = 0.50 .
$$
The reach plots as a straight line of concavity 0.50 over three orders of magnitude of drainage area, which with $n = 1$ implies $m = 0.5$ — the value expected for a channel whose incision is set by the **unit stream power** and whose width scales as $A^{0.5}$. (The **shear-stress** version of the law, with $m = 1/3$ and $n = 2/3$, gives the same concavity.) The reach is **consistent with** steady state, but the concavity alone does not prove it: a uniform $K$ and a uniform uplift are also required, and the concavity is insensitive to both.

The second reach lies **well above** the fitted line: $S = 1.9\,A^{-0.5} = 1.9/56.2 = 0.034$ at $A = 3162\ \mathrm{m^2}$, so its slope is 1.6 times the equilibrium value for its drainage area. It is therefore **incising faster than the rest of the profile**, and the interpretation is a **knickpoint**: a break in the boundary condition (a base-level fall, a lithological contact, a glacial overdeepening, a tectonic step) that has propagated up to this point and whose effect has not yet passed. The **height of the knickpoint above the fitted profile** measures the **magnitude** of the perturbation and its **position** measures how far it has migrated, so with an independent age the knickpoint gives the **celerity** of the profile's adjustment — typically 5–100 km/Myr, which is the speed at which a landscape remembers a change in its boundary conditions.

The caution is that a straight slope–area line can also be produced by a **spatially varying $K$** that happens to mimic the equilibrium form, and by a **transport-limited** reach whose slope is set by the tools rather than by the incision. The discriminating tests are the **concavity of the tributaries** (which should match the trunk in steady state), the **channel-width exponent**, and an **independent denudation rate** from cosmogenic nuclides compared with the rock uplift.
:::
:::

::: widget plot
f: log10(1.9) - 0.5*x
x: 2, 6
y: -3, -0.5
labels: \log_{10} S
caption: The steady-state slope–area relation $S = 1.9\,A^{-0.5}$ for a concavity of 0.5, drawn on logarithmic axes: the horizontal axis is $\log_{10}A$ (so 2 to 6 covers drainage areas from $10^2$ to $10^6$) and the vertical axis is $\log_{10}S$, on which the power law is a straight line of slope $-0.5$. A reach that plots **on** the line is adjusting at the rate its boundary conditions require; a reach that plots **above** it is incising too fast and contains a knickpoint; a reach **below** it is being deposited on or is protected by a downstream control. The log-log presentation is not cosmetic — the power law is the observation, and the straightness of the line over three to five orders of magnitude of drainage area is one of the most robust empirical facts in the subject.
:::

::: example How fast does a knickpoint climb? {#ex-knickpoint}
A trunk stream 60 km long from its mouth to its divide has a knickpoint 40 km upstream of the mouth, which is independently known to have formed at the mouth at 3.0 Ma when a fall in base level began. A strath terrace 24 km upstream of the mouth, abandoned as the knickpoint passed, is dated by $^{10}$Be at 1.2 Ma. Find the knickpoint's celerity, and estimate when the whole profile will have adjusted.
::: solution
The knickpoint reached the terrace after
$$
3.0 - 1.2 = 1.8\ \mathrm{Myr},
$$
and has gone a further 16 km in the 1.2 Myr since, giving celerities of
$$
c_1 = \frac{24}{1.8} = 13\ \mathrm{km\,Myr^{-1}}, \qquad
c_2 = \frac{16}{1.2} = 13\ \mathrm{km\,Myr^{-1}} = 13\ \mathrm{mm\,yr^{-1}} ,
$$
so the retreat has been steady. The remaining 20 km to the divide would be consumed in
$$
\frac{20}{13.3} = 1.5\ \mathrm{Myr},
$$
so the profile will be wholly adjusted within one or two million years — geologically instantaneous, and the reason that a landscape records a tectonic or eustatic event as a **transient wave** rather than as a permanent feature.

Three cautions make the estimate weaker than it looks. The **celerity is not constant**: in the stream-power model it is $K A^m S^{n-1}$, which changes as the knickpoint passes through different lithologies and slows as the drainage area above it shrinks, so the last 20 km will take longer than the estimate. The **date of the terrace is the date of the abandonment**, which is the date the knickpoint passed it, so the 1.2 Ma is well constrained — but the 3.0 Ma "formation" age is usually an inference from a marine or offshore record of the base-level fall, and an error of 0.3 Myr there changes the average celerity by 10 per cent. And the **knickpoint may not be a single feature**: a sequence of base-level falls produces a sequence of knickpoints, and a slope–area plot with several breaks may be being read as one.

The method's real value is comparative. Celerities of 5–100 km/Myr, that is 5–100 mm/yr, are ten to a hundred times faster than the vertical incision of most rivers, yet a knickpoint still needs **one to twenty million years to climb a river 100 km long**, which tells us that a landscape's adjustment to a change in its boundary conditions is **much slower than the changes themselves**, and that many of the world's channels are therefore **not** in steady state with their present uplift and base level. This is the central result of the transient-landscape school, and it reframes the question from "what is the equilibrium form?" to "what perturbation is this landscape currently responding to?"
:::
:::

## Measuring the rates

::: definition Cosmogenic nuclides and thermochronology {#def-cosmo}
Cosmogenic nuclides measure **denudation rates averaged over $10^3$–$10^6$ yr**. In situ-produced $^{10}$Be in quartz accumulates at a production rate $P$ that falls exponentially with depth in the rock with an attenuation length $L \approx 160\ \mathrm{g\,cm^{-2}}$, and is lost by radioactive decay ($\lambda = 5.0\times10^{-7}\ \mathrm{yr^{-1}}$) and by the erosion that brings the rock to the surface. At **steady state** the concentration is
$$
N = \frac{P}{\lambda + E/L},
$$
so a measured $N$ gives the catchment-averaged denudation rate $E$ directly. A **low** concentration means **fast** erosion. The $^{26}$Al/$^{10}$Be ratio tests whether the assumption of steady state is valid, because the two nuclides have different half-lives and a ratio inconsistent with steady exposure records a buried or a complex history. **Low-temperature thermochronology** — apatite fission track, (U–Th)/He, and $^{4}$He/$^{3}$He — measures the **cooling rate** as rock passes through its closure temperature of 40–120 °C, and therefore the denudation rate over $10^6$–$10^7$ yr at depths of 1–4 km; an **age–elevation relationship** gives the long-term average exhumation rate and, when it breaks slope, the time at which the range's incision accelerated.
:::

::: example A catchment's denudation rate from 10Be {#ex-10be}
Quartz from the sand of a mountain river's load gives a $^{10}$Be concentration of $1.5\times10^{4}$ atoms/g. Take a sea-level, high-latitude production rate of $P = 4.5\ \mathrm{atoms\,g^{-1}\,yr^{-1}}$, an elevation correction factor of 1.6 for the catchment's mean height, $\lambda = 5.0\times10^{-7}\ \mathrm{yr^{-1}}$ and $L = 160\ \mathrm{g\,cm^{-2}}$. Find the catchment-averaged denudation rate in mm/yr, and compare it with the rate implied by the river's modern suspended load.
::: solution
The catchment production rate is $P = 4.5\times1.6 = 7.2\ \mathrm{atoms\,g^{-1}\,yr^{-1}}$, so
$$
\lambda + \frac{E}{L} = \frac{P}{N} = \frac{7.2}{1.5\times10^{4}} = 4.8\times10^{-4}\ \mathrm{yr^{-1}},
$$
$$
\frac{E}{L} = 4.8\times10^{-4} - 5.0\times10^{-7} \approx 4.8\times10^{-4}\ \mathrm{yr^{-1}}, \qquad
E = 7.7\times10^{-2}\ \mathrm{g\,cm^{-2}\,yr^{-1}} .
$$
At a rock density of $2650\ \mathrm{kg\,m^{-3}}$, $1\ \mathrm{mm\,yr^{-1}} = 0.265\ \mathrm{g\,cm^{-2}\,yr^{-1}}$, so
$$
E = \frac{7.7\times10^{-2}}{0.265} = 0.29\ \mathrm{mm\,yr^{-1}} .
$$
Note that the **decay term is negligible** — the erosion dominates the loss — which is why cosmogenic nuclides are sensitive to erosion rates from about $0.001$ to several $\mathrm{mm\,yr^{-1}}$ and lose their sensitivity below about $0.0003\ \mathrm{mm\,yr^{-1}}$, where decay overtakes erosion and the concentration approaches saturation at $P/\lambda \approx 1.4\times10^{7}$ atoms/g.

If the same catchment's modern suspended load gives 0.5 mm/yr, the two agree to within the factor of two or so to which a short sediment record can be trusted, and the data are **consistent with a steady rate over the averaging period**, here the time taken to remove 0.6 m of rock, about 2000 yr. If the modern load gave 2 mm/yr, the discrepancy would mean that the present is **not** typical — that the catchment is adjusting to a recent perturbation, most often the deglaciation of 15 kyr ago, whose sediment stores are still being evacuated. This is the single most important comparison in modern geomorphology, and it commonly shows the modern rate exceeding the cosmogenic one by a factor of two to ten in formerly glaciated and tectonically active catchments.
:::
:::

## The argument about landforms

::: history The denudation chronologists and their critics {#hist-denudation}
**Davis** proposed in 1899 the **geographical cycle** of erosion — youth, maturity and old age, with a **peneplain** as the end product — and it dominated American geography for fifty years. **Walther Penck** attacked it in 1924, arguing that uplift and denudation act together and that slope form records their ratio; **Tricart** and **Büdel** added the climatic and the periglacial dimensions; and **Hack** in 1960 gave the decisive critique, reviving **Gilbert**'s idea of **dynamic equilibrium** and arguing that a landscape whose every part is being lowered at the same rate need not pass through stages at all. **King**, working in southern Africa, held that slopes retreat in parallel to leave a **pediplain** rather than divides being worn down, and set this out in his "Canons of landscape evolution" of 1953 and his *Morphology of the Earth* of 1962 and 1967, while **Cotton** developed the Davisian scheme in New Zealand. The **etchplain** concept, introduced by **Wayland** in Uganda in 1933 and developed by **Büdel**, **Mabbutt**, **Ollier** and **Thomas**, extended the argument to the deeply weathered surfaces of the tropics. The modern position, to which **Ahnert**'s work on relief and denudation rates from 1970 and **Summerfield**'s 1991 *Global Geomorphology* contributed, is that **both** end-member morphologies occur, that which one you see depends on the **ratio of the incision rate to the slope-denudation rate** and on the rock's resistance, and that the argument itself was unproductive because it was framed as a contest between two global morphogenetic systems rather than as a question about the relative rates of two processes. The **modern quantitative version** of the same question — whether divides retreat or lower — is asked through the **hypsometric and slope-area statistics** of a landscape and through **cosmogenic nuclide ratios between summit and valley**, and it has found old, low-relief surfaces on passive margins that have apparently survived at 1–10 m/Myr for over 100 Myr, which remains one of the subject's genuine puzzles.
:::

::: example How old can a landscape be? {#ex-old-landscape}
A passive-margin highland has a low-relief summit surface at 900 m, dissected by valleys to a local relief of 400 m. Apatite fission-track ages from the summit surface are 500–700 Ma, scattered without any pattern; apatite (U–Th)/He ages from a valley side at the same locality are 200–300 Ma and increase with elevation. Cosmogenic $^{10}$Be from the modern valley floors gives 0.008 mm/yr. Reconstruct the history and say what is and is not established.
::: solution
The three datasets measure three different timescales and three different depths. The **apatite (U–Th)/He** system closes at 60–70 °C, so it records the time at which the rock passed through about 2–2.5 km depth; the **fission-track** system closes at 90–110 °C, so it records a deeper and earlier passage, through about 3.5–4 km.

The **500–700 Ma fission-track ages** mean that the summit's rocks cooled through about 100 °C between the Neoproterozoic and the Cambrian, and their scatter is what very slow cooling produces, because each crystal then responds slightly differently. About 4 km of rock has been removed in some 600 Myr, an average of 6–7 m/Myr. The **200–300 Ma He ages on the valley side** mean that those rocks passed through 2–2.5 km depth much later, and 2.25 km in 250 Myr is an average of 9 m/Myr. The **$^{10}$Be rate of 0.008 mm/yr = 8 m/Myr** on the modern valley floors is the same within error: the region has been eroding **at a few metres per million years, with no sign of a rapid pulse, for as long as the record lasts**, and the dissection is **still active**. At 8 m/Myr the valleys need at least 50 Myr to cut their 400 m into the summit surface, and longer if the summit is being lowered too.

What is **established**: that the **rocks** cooled long ago, that denudation has been very slow throughout, and that the valleys are tens of millions of years old at least. What is **not established** is the age of the summit **surface**: a rock that was 4 km deep 600 Myr ago was not then at a land surface, so the surface is much younger than the ages of its rocks. Nor do the data say whether the summit surface is a **planation surface** cut by waves or by a water table at or near base level, or whether it is a **pediplain** cut by parallel retreat, or whether it is simply the **residual upper surface of a thick sandstone or gneiss** whose structure happens to be flat. The thermochronology constrains the **rate** of vertical motion, not the **process** that made the form. And the long persistence of slow denudation is itself the puzzle: low relief at a high elevation should have been destroyed by the rifting, the base-level falls and the climate changes of the intervening eras, and the fact that such surfaces are found on passive margins worldwide — in eastern Brazil, West Africa, India, Australia and Norway — means that our understanding of how relief is generated and destroyed over $10^8$ yr is incomplete.
:::
:::

::: quiz
A catchment's cosmogenic $^{10}$Be denudation rate is 0.15 mm/yr and its modern suspended-plus-dissolved load gives 1.4 mm/yr. What is the best reading?
- [ ] One of the two measurements is wrong.
- [ ] The catchment is in steady state.
- [x] The present is not typical — the catchment is evacuating a sediment store or adjusting to a recent perturbation.
- [ ] The cosmogenic rate is a maximum estimate and must be too low.
::: solution
The two rates average over wildly different windows — the cosmogenic rate over about 4000 yr, the time taken to remove 0.6 m of rock, the modern load over a few years — and a factor-of-ten mismatch is the normal signature of a landscape that is **adjusting**, most often to the deglaciation of the last glacial period, to a recent uplift or base-level change, or to human disturbance of the hillslopes. Both numbers can be perfectly correct. The conclusion of steady state would require agreement, and the conclusion that one is wrong is a refusal to interpret; the cosmogenic rate is not a maximum estimate but a time average that is dominated by the low rates between the events.
:::
:::

## Where this leads

The rate laws are applied to faults in [[structural-geology/rifts]] and [[structural-geology/orogens]], to the flexure that sets a coast's position in [[geomorphology/drainage-basins]] and [[glaciology/ice-sheets]], the cosmogenic methods are in [[geochemistry/geochronology]] and [[palaeoclimate/dating]], the thermochronology is in [[geochemistry/geochronology]], the glacial control on relief is in [[geomorphology/glacial-landscapes]], and the sediment flux to the sea is in [[sedimentology/basins-sequences]] and [[oceanography/sea-level]].

::: summary
- A landscape may be in steady state, in which its denudation equals its uplift; the slope–area plot is the test.
- A concavity of $\theta = m/n$ and a straight slope–area line are consistent with steady state; a knickpoint is a record of a perturbation.
- Cosmogenic nuclides give $10^3$–$10^6$-yr average denudation rates; thermochronology gives $10^6$–$10^8$-yr exhumation rates; the modern load gives the present.
- Agreement among the three is evidence of steady state; disagreement is evidence of a perturbation and is the more interesting result.
- The Davisian cycle was rightly abandoned, but the question it asked — whether divides retreat or lower — is still open and is now asked quantitatively.
- Some landscapes are far older than the processes that shaped them, and old surfaces on passive margins remain unexplained.
:::

## Exercises

::: exercise Concavity {level=1 check="0.35"}
A slope–area fit gives $\log S = 0.8 - 0.35\log A$. Find the concavity and, with $n = 1$, the area exponent $m$.
::: solution
$\theta = 0.35$ and $m = \theta n = 0.35$. A concavity of 0.35 is low for a steep mountain channel (where 0.4–0.6 is typical) and is characteristic of a **transport-influenced** or a **lithologically uniform** lowland river, or of a reach whose width grows rapidly with discharge.
:::
:::

::: exercise Knickpoint {level=1}
A trunk stream's slope–area plot is a straight line from $A = 10^3$ to $10^7\ \mathrm{m^2}$, with a single reach at $A = 5\times10^5\ \mathrm{m^2}$ whose slope is three times the fitted value. What is the reach, and which way does the perturbation propagate?
::: solution
The reach is a **knickpoint** — a break in the profile where incision has accelerated. The perturbation propagates **upstream**, as the knickpoint retreats toward the divide, and its celerity is the rate at which the break in the slope–area line migrates up the network.
:::
:::

::: exercise Steady state {level=1}
A range is being uplifted uniformly at 0.4 mm/yr and its catchments give a cosmogenic denudation rate of $0.42 \pm 0.06\ \mathrm{mm\,yr^{-1}}$. Is it in steady state?
::: solution
Yes, within the uncertainty: the denudation equals the uplift. The range's relief, hypsometry and channel profiles should therefore all be time-invariant, and any **knickpoint, any mismatch between tributary and trunk concavity, and any hypsometric anomaly** must record either a local perturbation or an error in one of the two rates.
:::
:::

::: exercise Cosmogenic rate {level=2 check="0.072"}
With $P = 7.2\ \mathrm{atoms\,g^{-1}\,yr^{-1}}$, find the denudation rate for a $^{10}$Be concentration of $6.0\times10^{4}$ atoms/g.
::: solution
$P/N = 1.2\times10^{-4}$, so with $L = 160\ \mathrm{g\,cm^{-2}}$ and $\lambda = 5.0\times10^{-7}\ \mathrm{yr^{-1}}$, $E/L = 1.195\times10^{-4}$ and $E = 0.0191\ \mathrm{g\,cm^{-2}\,yr^{-1}} = 0.0191/0.265 = 0.072\ \mathrm{mm\,yr^{-1}}$. A rate of this order, 72 m/Myr, is typical of **moderately steep, tectonically quiet** hill country, several times faster than a cratonic or arid lowland, and the decay term is still less than one per cent of the total loss.
:::
:::

::: exercise A graded reach {level=2}
A channel carries a sediment load of $3\times10^{5}\ \mathrm{m^3\,yr^{-1}}$ with a width of 20 m, a discharge of $60\ \mathrm{m^3\,s^{-1}}$ and a slope of 0.0015. If the slope is halved by a dam-induced degradation and the width and grain size are unchanged, is the reach still graded?
::: solution
The bed shear stress is $\tau = \rho_w g R S \approx \rho_w g d S$, which is **proportional to the slope** for a fixed geometry. Halving the slope halves the stress, and the transport capacity of a reach depends steeply on the excess shear stress — as $(\theta/\theta_{cr} - 1)^{1.5}$ in the Meyer–Peter formula. If $\theta/\theta_{cr}$ was 4, the capacity falls by a factor of $3^{1.5} = 5.2$ when the slope halves; if it was 2, as in many gravel-bed rivers, the bed falls to the threshold and bedload transport practically stops. The reach is therefore **no longer graded**: it carries less than its supply, deposits, and aggrades until the slope is restored or the extra sediment is spread over a longer reach.

This is the mechanism of the **downstream degradation and upstream aggradation** behind a dam, and of the **bedload starvation** that has turned many European and American rivers into incising, coarsening, armoured channels.
:::
:::

::: exercise The topographic threshold {level=3 check="0.58"}
A nonlinear hillslope flux law is $q = K S / \left(1 - (S/S_c)^2\right)$, where the flux diverges as the slope $S$ approaches the critical slope $S_c$. Take $S_c = 0.9\tan\theta_r$ with a regolith angle of repose $\theta_r = 34^\circ$. Find the slope at which the flux is ten times the linear-law value, and say what it implies for a range's relief.
::: solution
The flux ratio to the linear law is $1/(1 - (S/S_c)^2)$, so a factor of ten requires
$$
1 - (S/S_c)^2 = 0.10, \qquad S/S_c = \sqrt{0.90} = 0.949 .
$$
With $S_c = 0.9\tan 34^\circ = 0.9\times0.674 = 0.607$,
$$
S = 0.949\times0.607 = 0.58 .
$$
A slope of 0.58 is 30° — already steep — and at that slope the hillslope exports **ten times** what a linear diffusion would predict.

The implication is the **relief-limiting** result. Because the flux rises so steeply as the slope approaches $S_c$, a range cannot be pushed much above the critical slope by tectonics: any attempt to steepen it produces a disproportionate increase in sediment export, which removes the relief as fast as it is created. The **erosion–slope curve therefore acts as a clamp on relief**, and the predicted maximum relief of a range is set by $S_c$ — that is, by the **angle of repose of its regolith**, which is set by its rock strength, its friction angle and its pore pressure. This is the "threshold hillslope" result of Burbank and colleagues in 1996 and of Montgomery and Brandon in 2002, and it explains the observed upper envelope of catchment slopes in the Sierra Nevada, the Andes, the Alps and Taiwan, all of which lie near a common threshold of 0.3–0.6 whatever their uplift rate.

The corollary is that in a range at the threshold the **denudation rate becomes independent of the slope** and is set instead by the **rate at which rock is supplied to the slopes by incision**, so the range's sediment flux records the tectonics rather than the climate — which is why marine sediment flux is a usable tectonic proxy in steep orogens and a poor one in low-relief, diffusion-limited terrain.
:::
:::

::: exercise A range's sediment budget {level=3}
A coastal range of $2\times10^{4}\ \mathrm{km^2}$ delivers $4\times10^{7}\ \mathrm{m^3\,yr^{-1}}$ of sediment to its offshore basin. Its mean relief is 1.4 km and its mean slope is 0.35. Find the mean denudation rate, the denudation rate required to keep the relief steady, and the range's remaining lifetime if the uplift stops.
::: solution
The mean denudation rate is
$$
E = \frac{4\times10^{7}}{2\times10^{10}} = 2.0\times10^{-3}\ \mathrm{m\,yr^{-1}} = 2.0\ \mathrm{mm\,yr^{-1}} .
$$
The rate required to keep the relief steady **is** the rate that equals the uplift, and since the relief is observed to be steady the uplift must also be 2.0 mm/yr. If the uplift stopped, the range would be worn down. Taking the denudation rate as proportional to the mean relief $H$, the relief decays exponentially with a timescale
$$
\tau_0 = \frac{H}{E} = \frac{1400}{2.0\times10^{-3}} = 7\times10^{5}\ \mathrm{yr} .
$$
But the crust floats, and as rock is removed the range rises to make good most of the loss, so that the surface is lowered by only $1 - \rho_c/\rho_m$ of the thickness eroded. With $\rho_c = 2700$ and $\rho_m = 3300\ \mathrm{kg\,m^{-3}}$ this fraction is 0.18, and
$$
\tau = \frac{7\times10^{5}}{0.18} = 3.9\times10^{6}\ \mathrm{yr} = 3.9\ \mathrm{Myr}.
$$
The relief would fall to a tenth of its present value in $\tau\ln10 \approx 9\ \mathrm{Myr}$, so a range with no ongoing uplift should be all but gone within **about ten million years**.

The caveats are that the proportionality between denudation and relief is only an empirical rule, that in a range with slopes near the threshold for landsliding the rate depends on river incision rather than on relief, and that as the relief falls the rivers lose the steepness and the coarse tools with which they cut. The estimate is therefore a **lower bound** on the lifetime, and the real world says so loudly: the Appalachians, the Scottish Highlands and the Urals still have hundreds of metres to more than a kilometre of relief **250 to 400 Myr** after their mountain building ended. Resistant rock, rivers that have stopped incising, later episodes of uplift and a crustal root that grew denser as it cooled have all been proposed as explanations.
:::
:::

::: exercise The old-surface problem {level=3}
A passive-margin surface has a cosmogenic $^{10}$Be denudation rate of 0.006 mm/yr, an apatite He age of 400 Ma, and a relief of 350 m. Assume the surface has been stable since 400 Ma and find the total denudation, the depth of rock removed, and the contradiction.
::: solution
At 0.006 mm/yr for $4\times10^{8}$ yr the total denudation is
$$
6\times10^{-6}\times4\times10^{8} = 2400\ \mathrm{m} = 2.4\ \mathrm{km}.
$$
This agrees with the He age, since 2–2.5 km is just the depth at which that system closes. The contradiction is with the assumption: the surface is supposed to have been **stable**, yet **2.4 km of rock has been removed from above its present position**. The land surface of 400 Ma has long gone, and what persists is at most its **form** — a low-relief surface lowered almost uniformly, without being dissected, through seven times its present relief. A planation surface can do that only if it is continuously **rejuvenated**, uplifted as it is eroded so that it stays near the base level that cuts it, or if its rivers cut no faster than its summits are lowered.

Three resolutions are live. The **$^{10}$Be rate may not be representative** of the past: it averages only the last 100 kyr or so, and on a deeply weathered surface it misses the mass lost by chemical weathering below the depth that cosmic rays reach. The **thermochronological ages may be partially reset** by a Mesozoic thermal event, in which case the 400 Ma is not an exhumation age. And the surface may be a **composite** — a mosaic of old and young surfaces at similar elevations, whose average looks old and flat but whose parts are not, and which the He age of a single sample does not represent.

The honest conclusion is that the "old" passive-margin surfaces are among the least understood objects in the earth sciences, that the dating methods and the process understanding are both too weak to settle it, and that the discriminating observations are the **paired $^{10}$Be and $^{26}$Al concentrations** (which test the steady-state assumption directly), the **basin-scale sediment budget** from the offshore stratigraphy, and the **low-temperature thermochronology of a summit-to-valley transect** rather than of a single profile.
:::
:::
