The atmosphere now holds about $900$ gigatonnes of carbon as carbon dioxide (the 2024 global mean concentration was $422.8\ \mathrm{ppm}$). Every year, photosynthesis and respiration move about $120\ \mathrm{Gt\,C}$ between the air and the land, and the ocean exchanges about $90\ \mathrm{Gt\,C}$ with it. Divide the stock by the sum of these flows and you find that a carbon atom spends, on average, a little over four years in the atmosphere before being taken up. So why does everybody say that the carbon dioxide we emit stays there for centuries?

The answer is the first lesson in Earth system bookkeeping: **turnover time is not adjustment time**. The four-year figure counts how fast molecules pass through a reservoir that is nearly in balance; the centuries-long figure describes how fast the *amount in the reservoir* returns to normal after you have added to it. Getting these two straight, and learning to tell them apart in a world where both numbers are quoted in the same paragraph, is what this chapter is for.

Earth system science deals in quantities too big to weigh and processes too slow to watch. Its method is the **box model**: draw the planet as a few boxes joined by arrows, write down how much each box holds and how fast each arrow runs, and ask what happens. From three numbers — reservoir, flux, residence time — and one idea — feedback — you can reason about the lifetime of a greenhouse gas, the size of a coral reef's response to nutrient runoff, the recovery of a fishery and the stability of the climate.

## Reservoirs, fluxes and residence times

::: definition Reservoir, flux and budget {#def-reservoir}
A **reservoir** (or **pool**, or **box**) is a quantity of some material or of energy held in a defined place at a defined time, with units such as $\mathrm{Gt\,C}$, $\mathrm{km^3}$, $\mathrm{J}$ or $\mathrm{mol\,N}$. A **flux** is the amount crossing a boundary per unit time ($\mathrm{Gt\,C\,yr^{-1}}$, $\mathrm{Sv} = 10^{6}\ \mathrm{m^3\,s^{-1}}$, $\mathrm{W}$). The **budget** (or **mass balance**) of a reservoir is

$$
\frac{\mathrm{d}R}{\mathrm{d}t} = \sum \text{inputs} - \sum \text{outputs},
$$

where $R$ is the size of the reservoir.
:::

The budget equation is the whole of the physics in a box model: conservation of mass (or energy) applied to a box. Everything else is measurement. Two conventions are worth fixing now. First, always state the units of the reservoir and of the flux together, and check that $\mathrm{d}R/\mathrm{d}t$ comes out in the units of the flux; a factor of $3.664$ (the ratio of the molar masses of $\mathrm{CO_2}$ and C) is one of the most common errors in the climate literature aimed at non-specialists, since $1\ \mathrm{Gt\,C} = 3.664\ \mathrm{Gt\,CO_2}$. Second, a flux is only meaningful with its direction: "the ocean carbon flux is $90\ \mathrm{Gt\,C\,yr^{-1}}$" is ambiguous, because the ocean both takes up and gives up about that much each year.

::: definition Residence time {#def-residence}
For a well-mixed reservoir of size $R$ with total throughput $F$ (the sum of the fluxes leaving it, in a steady state equal to the sum entering it), the **residence time** is

$$
\tau = \frac{R}{F}.
$$

The **turnover time** is defined the same way. The **transit time** of a particle is the time an individual particle spends in the box, and the **age** of the material in the box is the mean time since that material entered it.
:::

::: proposition Residence time and the exponential escape {#prop-residence}
Suppose a reservoir of size $R$ is well mixed and material leaves it at a total rate $F$. Then the amount of a tracer injected at $t = 0$ decays as

$$
m(t) = m_0\,e^{-t/\tau}, \qquad \tau = \frac{R}{F},
$$

and $\tau$ is the mean time a molecule spends in the reservoir. After one $\tau$, $37\%$ remains; after $3\tau$, $5\%$; after $5\tau$, $0.7\%$.
:::

::: proof
Because the reservoir is well mixed, the fraction of the tracer in the outflow equals the fraction of the tracer in the whole box, $m/R$. So the tracer leaves at rate $F \times (m/R)$:
$$
\frac{\mathrm{d}m}{\mathrm{d}t} = -\frac{F}{R}m = -\frac{m}{\tau}.
$$
This is the radioactive-decay equation with decay constant $1/\tau$; separating variables and integrating from $m_0$ gives $m = m_0 e^{-t/\tau}$. The mean lifetime is $\int_0^\infty t\,(-\mathrm{d}m/\mathrm{d}t)\,\mathrm{d}t / m_0 = (F/R)\int_0^\infty t\,e^{-t/\tau}\mathrm{d}t = \tau$, using $\int_0^\infty t e^{-t/\tau}\mathrm{d}t = \tau^2$.
:::

The exponential is the reason residence times are so easy to misread. A reservoir with $\tau = 10$ years is not empty in 10 years: it still holds $37\%$ of the perturbation, and only after a century is the rest, $0.005\%$, negligible.

::: example Residence times of water {#ex-water-tau}
The atmosphere holds $12{,}700\ \mathrm{Gt}$ of water (as vapour) and global precipitation averages $486{,}000\ \mathrm{Gt\,yr^{-1}}$ (Trenberth et al., 2007). Find the residence time of water in the atmosphere. Compare it with the global ocean, which holds $1.338\times10^{9}\ \mathrm{km^3}$ and loses $413{,}000\ \mathrm{Gt\,yr^{-1}}$ to evaporation.
::: solution
$$
\tau_\text{atm} = \frac{12{,}700\ \mathrm{Gt}}{486{,}000\ \mathrm{Gt\,yr^{-1}}} = 0.0261\ \mathrm{yr} = 9.5\ \mathrm{days}.
$$

For the ocean, $1.338\times10^{9}\ \mathrm{km^3}$ of seawater at $1028\ \mathrm{kg\,m^{-3}}$ is $1.376\times10^{9}\ \mathrm{Gt}$, so

$$
\tau_\text{ocean} = \frac{1.376\times10^{9}}{413{,}000} = 3.3\times10^{3}\ \mathrm{yr}.
$$

A water molecule therefore passes through the air in little more than a week but stays in the ocean for more than three thousand years. The table gives the main water reservoirs and their residence times.

| Reservoir | Size ($10^3\ \mathrm{km^3}$) | Residence time |
|---|---|---|
| Ocean | 1,338,000 | $\sim3300$ yr (mean over all waters) |
| Ice sheets and glaciers | 24,064 | $10^2$–$10^4$ yr (volume divided by annual snowfall: Greenland $\sim4$ kyr, Antarctica $\sim12$ kyr) |
| Groundwater (fresh) | 10,530 | $10^2$–$10^4$ yr |
| Soil moisture | 16.5 | 1–3 months |
| Atmosphere | 12.7 | 9 days |
| Rivers | 2.1 | 19 days |

Sizes from Shiklomanov's compilation of the world's water, as used by the US Geological Survey. Ranking the reservoirs by size gives one order, ranking them by residence time another, and ranking them by flux a third.
:::
:::

::: example Carbon in the atmosphere {#ex-co2-tau}
Take the atmospheric carbon reservoir at $899\ \mathrm{Gt\,C}$ (the 2024 global annual mean of $422.8\ \mathrm{ppm}$; NOAA Global Monitoring Laboratory), the land–atmosphere exchange at $120\ \mathrm{Gt\,C\,yr^{-1}}$ and the ocean–atmosphere exchange at $90\ \mathrm{Gt\,C\,yr^{-1}}$. Find the residence time of carbon in the atmosphere. Then find the rate of rise in $\mathrm{ppm\,yr^{-1}}$ if $10.8\ \mathrm{Gt\,C\,yr^{-1}}$, the mean emission of 2014–2023, were emitted and no carbon were removed at all.
::: solution
Total throughput $F = 120 + 90 = 210\ \mathrm{Gt\,C\,yr^{-1}}$, so

$$
\tau = \frac{899}{210} = 4.3\ \mathrm{yr}.
$$

That number is real — it is the mean time a carbon atom spends in the atmosphere — and it is also the most misused number in climate science (see the warning below). For the second part, the atmosphere contains $2.13\ \mathrm{Gt\,C}$ per ppm (from the atmospheric mass $5.135\times10^{18}\ \mathrm{kg}$ and the molar masses of carbon and air), so with no removal at all

$$
\frac{\mathrm{d}C}{\mathrm{d}t} = \frac{10.8\ \mathrm{Gt\,C\,yr^{-1}}}{2.13\ \mathrm{Gt\,C\,ppm^{-1}}} = 5.1\ \mathrm{ppm\,yr^{-1}} .
$$

The observed rise averaged about $2.5\ \mathrm{ppm\,yr^{-1}}$ over 2014–2023 (Global Carbon Budget 2024), so the land and ocean together are removing about half of what we emit.
:::
:::

::: warning Turnover time is not adjustment time
"The atmospheric residence time of carbon dioxide is about five years, so emissions are harmless." The conclusion is wrong, and the error is instructive. The figure of four or five years is a **turnover time**: it counts molecules leaving a reservoir that is also being refilled, and it is dominated by the huge fast exchanges with the land biosphere and the surface ocean, which give back almost as much carbon as they take. Most of that traffic does nothing to remove a **perturbation** — the excess we add — because for nearly every extra molecule that photosynthesis removes, respiration and decay soon return another. The excess is removed only as fast as the land and ocean *stocks* can grow. On land that means extra wood and soil carbon. In the ocean, carbonate chemistry resists the change: when the $\mathrm{CO_2}$ in the air rises by $10\%$, the carbon dissolved in the surface water rises by only about $1\%$, so most of the uptake has to wait until deep water comes to the surface. Silicate weathering, which removes the last of the excess, is far slower still. That is why the perturbation has a multi-century tail even though the turnover time is a few years. The same trap catches other reservoirs: a lake may exchange all its water in a season yet keep a phosphorus enrichment for decades, because the phosphorus is stored in its mud.
:::

::: definition Steady state {#def-steady-state}
A reservoir is in a **steady state** when inputs equal outputs, so that $\mathrm{d}R/\mathrm{d}t = 0$ and its size is constant in time. It is in **dynamic equilibrium** if, in addition, the fluxes themselves are not changing. A steady state need not be an equilibrium in the thermodynamic sense: a box can be far from chemical equilibrium and still be in a steady state, as the oxidising atmosphere is.
:::

::: proposition Relaxation to a new steady state {#prop-relax}
Let a well-mixed reservoir of size $R$ be in a steady state with total input and output flux $F$, so that $\tau = R/F$. If the input is suddenly increased by a constant $\Delta F$ and the output remains proportional to the amount present, the reservoir approaches its new steady state exponentially:

$$
R(t) = R_\infty - \left(R_\infty - R_0\right)e^{-t/\tau}, \qquad R_\infty = R_0 + \tau\,\Delta F .
$$

The perturbation decays with the same time constant $\tau$: it takes about $2.3\tau$ to get $90\%$ of the way there and $4.6\tau$ to get $99\%$ of the way.
:::

::: proof
The budget is $\mathrm{d}R/\mathrm{d}t = (F + \Delta F) - (F/R_0)R$, where the output flux is written as proportional to $R$ with the constant fixed by the original steady state. Rearranging,
$$
\frac{\mathrm{d}R}{\mathrm{d}t} = \frac{1}{\tau}\left(R_0 + \tau\Delta F - R\right) = \frac{R_\infty - R}{\tau},
$$
using $\tau = R_0/F$. Writing $u = R_\infty - R$ gives $\mathrm{d}u/\mathrm{d}t = -u/\tau$, so $u = u_0 e^{-t/\tau}$, which is the stated result. The time to close $90\%$ of the gap satisfies $e^{-t/\tau} = 0.1$, so $t = \tau\ln 10 = 2.3\tau$; for $99\%$, $t = \tau\ln 100 = 4.6\tau$.
:::

This is the single most useful result in the chapter. It says that a reservoir's memory is set by $\tau$, and that "the emissions stop" and "the concentration recovers" are separated by several residence times.

::: widget odesolver
f: 11 - y/100
y0: 592
t: 0, 400
exact: 1100 - 508*exp(-t/100)
h: 5
caption: A toy atmosphere: carbon enters at $11\ \mathrm{Gt\,C\,yr^{-1}}$ and leaves in proportion to the amount present, with a perturbation-adjustment time of $100$ years. Start at the pre-industrial $592\ \mathrm{Gt\,C}$ and watch it approach the new steady state at $1100\ \mathrm{Gt\,C}$ ($516\ \mathrm{ppm}$). Notice that after one $\tau$ the system is only $63\%$ of the way there, and that this is also where the exact curve and the coarse-step numerical curves disagree most.
:::

::: quiz
A reservoir holds $200$ units and has an input of $20$ units per year and an output of $10$ units per year. What can you say about its residence time?
- [ ] $\tau = 10$ years, using the input.
- [ ] $\tau = 20$ years, using the output.
- [x] The residence time is not defined, because the reservoir is not in a steady state.
- [ ] $\tau = 200/30$ years, using the sum of the fluxes.
::: solution
$\tau = R/F$ is defined for a reservoir in steady state, where input equals output and $F$ is unambiguous. Here the reservoir is growing at $10$ units per year and would double in 20 years, so the question "how long does a molecule stay?" has no single answer without a model of how the fluxes depend on $R$. Always check the budget before quoting a residence time.
:::
:::

## Putting boxes together

Real reservoirs are connected, and the interesting behaviour appears when you connect two boxes.

::: example Two boxes: ocean surface and atmosphere {#ex-twobox}
Let the atmosphere hold $C_a$ and the surface ocean $C_s = 930\ \mathrm{Gt\,C}$, with exchange in both directions proportional to the amount in the box that loses the carbon, and an exchange flux of $90\ \mathrm{Gt\,C\,yr^{-1}}$ at the pre-industrial state ($C_a^0 = 592\ \mathrm{Gt\,C}$). Now add a pulse of carbon to the atmosphere. What fraction of it stays in the atmosphere once the two boxes have come back into balance, and how long does that take?
::: solution
The exchange rate constants are $k_a = 90/592 = 0.152\ \mathrm{yr^{-1}}$ (atmosphere to surface ocean) and $k_s = 90/930 = 0.097\ \mathrm{yr^{-1}}$ (surface ocean to atmosphere). In the final steady state the *extra* flux each way must again balance, $k_a\,\Delta C_a = k_s\,\Delta C_s$, so the excess in each box is proportional to its size:

$$
\frac{\Delta C_a}{\Delta C_s} = \frac{k_s}{k_a} = \frac{592}{930} = 0.64 .
$$

The atmosphere therefore keeps $0.64/(0.64 + 1) = 39\%$ of the excess and the surface ocean takes $61\%$. (The real surface ocean takes much less. Because of carbonate chemistry its carbon content rises by only about $1\%$ when the $\mathrm{CO_2}$ in the air rises by $10\%$, so it behaves like a box one tenth as large, and the atmosphere keeps about $86\%$. The rest of the observed uptake is due to the land and to the slow transfer of carbon into the deep ocean; together they bring the share of emissions that stays in the air down to about $45$–$50\%$.) The relaxation rate is the sum of the two rate constants, $k_a + k_s = 0.249\ \mathrm{yr^{-1}}$, so the exchange equilibrates with a time constant of $1/0.249 = 4.0\ \mathrm{yr}$ and is $99\%$ complete in $4.6 \times 4.0 = 18\ \mathrm{yr}$. The surface ocean thus keeps up with the air within years to a decade or two, and it is the deep ocean, which takes centuries, that sets the real timescale on which the excess declines.
:::
:::

::: example A chain of boxes: the slow carbon cycle {#ex-chain}
Carbon from the atmosphere and from weathered rocks is carried to the sea, is buried there as carbonate sediment, is subducted, and is returned by volcanism. Take the flux through this loop at $0.15\ \mathrm{Gt\,C\,yr^{-1}}$ (carbonate burial, balanced by volcanic and mid-ocean-ridge emissions) and the reservoir it passes through, the ocean's dissolved inorganic carbon, at $38{,}000\ \mathrm{Gt\,C}$. Estimate the residence time of carbon with respect to this loop, and say how long it would take to remove the $700\ \mathrm{Gt\,C}$ that people have emitted since 1850.
::: solution
$$
\tau = \frac{38{,}000\ \mathrm{Gt\,C}}{0.15\ \mathrm{Gt\,C\,yr^{-1}}} \approx 2.5\times10^{5}\ \mathrm{yr}.
$$

Removing $700\ \mathrm{Gt\,C}$ at $0.15\ \mathrm{Gt\,C\,yr^{-1}}$ would take $700/0.15 = 4700$ years even if the whole flux were available for the task. It is not: almost all of it is already balanced by volcanic supply, and only the small *increase* in weathering and burial caused by a warmer, $\mathrm{CO_2}$-richer world removes the excess. In practice the excess falls in stages. The land and ocean take up more than half of it within a few centuries; reaction with carbonate sediments on the sea floor takes up more over several thousand years; and silicate weathering removes the rest over hundreds of thousands. About a fifth to a third of the excess is still in the air after a thousand years, and several per cent after a hundred thousand. This is the difference between the fast cycle, which redistributes carbon, and the slow cycle, which is the only one that can get rid of it — and the reason that "the Earth will take the carbon back" is true only on a timescale no civilisation operates on.
:::
:::

## Feedbacks

::: definition Feedback, gain and amplification {#def-feedback}
A **feedback** operates when a change in a system variable alters some flux that in turn changes that variable. If the returned change has the same sign as the original, the feedback is **positive** (or reinforcing); if opposite, **negative** (or balancing). Write the total response as the response to the initial perturbation plus a fraction $f$ of itself,

$$
\Delta X = \Delta X_0 + f\,\Delta X \quad\Longrightarrow\quad \Delta X = \frac{\Delta X_0}{1 - f},
$$

so that $A = 1/(1 - f)$ is the **amplification factor**. (Some authors call $f$ itself the **gain** of the feedback.) In climate science $f$ is usually built up from feedback parameters $\lambda_i$, measured in $\mathrm{W\,m^{-2}\,K^{-1}}$, relative to the Planck response $\lambda_0$: $f = -\sum_i\lambda_i/\lambda_0$, so that $A = \lambda_0/(\lambda_0 + \sum_i\lambda_i)$.
:::

::: widget plot
f: 1/(1-x)
x: -1, 0.85
y: 0, 8
hlines: 1
vlines: 0
caption: The feedback amplification factor $1/(1 - f)$ against the net feedback $f$. At $f = 0$ there is no feedback and the factor is 1; at $f = 0.5$ the response is doubled; at $f = 0.9$, beyond the right-hand edge, it would be ten times the unperturbed response. As $f$ approaches 1 the curve runs away — that is what "runaway" means mathematically. Negative feedbacks ($f < 0$) push the factor below 1.
:::

::: proposition Stability of a linear feedback {#prop-stability}
Suppose a system with net feedback $f$ relaxes towards the value set by the perturbation and the feedback together. It settles at the finite response $\Delta X_0/(1 - f)$ if and only if $f < 1$. For $0 < f < 1$ the response is larger than the initial perturbation; for $f < 0$ it is smaller; for $f \ge 1$ it grows without bound.
:::

::: proof
Let $\tau$ be the time the system takes to respond without feedback, so that $\tau\,\mathrm{d}\Delta X/\mathrm{d}t = \Delta X_0 + f\,\Delta X - \Delta X = \Delta X_0 - (1 - f)\Delta X$. Starting from zero, the solution for $f \ne 1$ is $\Delta X = \dfrac{\Delta X_0}{1 - f}\left(1 - e^{-(1 - f)t/\tau}\right)$. The exponential dies away exactly when $1 - f > 0$, and the stated limit follows; for $f > 1$ it grows, and for $f = 1$ the equation reads $\tau\,\mathrm{d}\Delta X/\mathrm{d}t = \Delta X_0$, which grows steadily for ever. For $-1 < f < 1$ the same limit can be reached by adding up successive passes round the loop, $\Delta X_0(1 + f + f^2 + \dots) = \Delta X_0/(1 - f)$. Physically, $f$ is the ratio of the feedback flux to the flux that removes the perturbation, so $f \to 1$ means the removal flux is exactly cancelled.
:::

::: example Water vapour: the strongest positive feedback {#ex-wv}
In a warming world a warmer atmosphere holds more water vapour, which is itself a greenhouse gas. Suppose a doubling of $\mathrm{CO_2}$ would, on its own, warm the surface by $1.2\ ^\circ\mathrm{C}$. Let water vapour add a further $0.6\ ^\circ\mathrm{C}$ for each degree of surface warming, and let the lapse-rate feedback (the upper troposphere warms more than the surface, and radiates more to space) remove $0.2\ ^\circ\mathrm{C}$ per degree. Leaving clouds and ice aside, find the net feedback, the amplification and the equilibrium warming.
::: solution
The net feedback is $f = 0.6 - 0.2 = 0.4\ \mathrm{K\,K^{-1}}$, so

$$
A = \frac{1}{1 - 0.4} = 1.67, \qquad \Delta T = 1.67 \times 1.2 = 2.0\ ^\circ\mathrm{C}.
$$

Check by iterating: $1.2 \to 1.2 + 0.4\times1.2 = 1.68 \to 1.2 + 0.4\times1.68 = 1.87 \to \dots \to 2.0$. The numbers are rounded but realistic. The assessed values (IPCC AR6 Working Group I, 2021, Chapter 7), written with the convention that a *negative* parameter is stabilising, are $-3.22\ \mathrm{W\,m^{-2}\,K^{-1}}$ for the Planck response $\lambda_0$, $+1.30$ (*very likely* $1.1$ to $1.5$) for water vapour plus lapse rate, $+0.42$ ($-0.10$ to $0.94$) for clouds and $+0.35$ ($0.10$ to $0.60$) for surface albedo. Together these give $f \approx 0.64$ and an amplification of about $2.8$. The lesson is in the structure: because $f$ is well on the way to 1, a modest uncertainty in one feedback, above all that of clouds, becomes a large uncertainty in the warming.
:::
:::

::: quiz
A reservoir has a net feedback of $f = 1.2$. What does the linear feedback model predict?
- [ ] A response $1.2$ times the unperturbed response.
- [ ] A response that oscillates and dies away.
- [x] No steady state: the response grows without bound.
- [ ] A response $0.83$ times the unperturbed response.
::: solution
The amplification $1/(1 - f)$ is negative for $f > 1$, which is the algebraic signal that the formula no longer applies: each pass round the loop adds more than the one before. Physically, the feedback flux exceeds the flux that removes the perturbation, so there is no state the system can settle into: the model is telling you that some other process, left out of the bookkeeping, must become important. Real systems are full of such limits — they are called *tipping points* when the omitted process moves the system to a different regime.
:::
:::

::: example A negative feedback that has saved the planet repeatedly {#ex-weathering}
The flux of carbon dioxide removed by silicate weathering roughly doubles for each $10\ \mathrm{K}$ of warming in the range relevant to the geological thermostat. If the removal flux is $0.1\ \mathrm{Gt\,C\,yr^{-1}}$ at $15\ ^\circ\mathrm{C}$ global mean surface temperature, write the flux as $F(T) = F_0 Q^{(T - 15)/10}$ with $Q = 2$, and find the change in removal flux for a $5\ \mathrm{K}$ warming. What sign of feedback is this, and what does it imply over millions of years?
::: solution
$$
\frac{\Delta F}{F_0} = Q^{5/10} - 1 = 2^{0.5} - 1 = 0.41,
$$

so the removal flux rises by $41\%$, from $0.1$ to $0.14\ \mathrm{Gt\,C\,yr^{-1}}$ — an extra $0.04\ \mathrm{Gt\,C\,yr^{-1}}$, which is about $0.4\%$ of the present anthropogenic emission. The feedback is strongly negative in *sign* (warming increases the removal of the greenhouse gas that caused it) but far too slow to matter on century timescales. Over millions of years it dominates: it is the main explanation of why the Earth's climate, warm or glacial, has never run away to boiling oceans and has always recovered from the deepest freezes, and it is why the excess carbon dioxide of the industrial era will eventually be removed, in the same way, in a few hundred thousand years.
:::
:::

::: intuition What a box model can and cannot do
A box model conserves mass by construction, so it is a good instrument for asking "where did it go?" and "how long until it is gone?". It cannot tell you the size of a flux or the strength of a feedback: those are measurements, or the output of a process model, and box models are routinely accused of hiding ignorance in a well-mixed assumption. Two cautions. First, real reservoirs are not well mixed — the atmosphere is, in a year; the ocean takes a thousand years to ventilate; a peat bog decays mainly at its surface. Second, fluxes are rarely proportional to the reservoir size: a fishery, a soil carbon pool or the weathering flux can switch regime, saturate, or run away. When a box model's answer depends on a linear flux law, say so.
:::

::: warning "The system is in balance" is not a claim that nothing is changing
Steady state means $\mathrm{d}R/\mathrm{d}t = 0$, nothing more. The pre-industrial carbon cycle was in a steady state with gross fluxes of hundreds of $\mathrm{Gt\,C\,yr^{-1}}$; that told us nothing about how it would respond to emissions. Conversely, a reservoir can be growing while its fluxes are unbalanced by a fraction of a per cent: the atmosphere gains about $5\ \mathrm{Gt\,C\,yr^{-1}}$ out of a throughput of $210$, an imbalance of $2\%$, and that is enough to change the climate. Always ask what the imbalance is *relative to*, and whether the fluxes are measured or inferred as a residual.
:::

::: history
The box model is older than the data. In 1896 Svante Arrhenius computed the temperature effect of carbon dioxide from an energy budget for the surface and the atmosphere, and printed beside it a carbon ledger drawn up by his colleague Arvid Högbom, who had compared the flows of carbon from volcanoes and from burning coal with the stocks in the air, the ocean and limestone. In 1957 Roger Revelle and Hans Suess used the carbonate chemistry of seawater to argue that the surface ocean's capacity to absorb extra carbon dioxide was small — the "Revelle factor" — and Charles Keeling's measurements from 1958 showed that carbon dioxide was indeed accumulating in the air. The language of feedbacks came from control theory, and entered climate science with the numerical models of the 1960s: Syukuro Manabe and Richard Wetherald's 1967 model included water vapour feedback and produced $2.3\ ^\circ\mathrm{C}$ for a doubling of carbon dioxide. The 1979 report of an advisory committee to the US National Academy of Sciences, chaired by Jule Charney, put the range at $1.5$–$4.5\ ^\circ\mathrm{C}$; more than forty years and many models later, IPCC AR6 (2021) gives a best estimate of $3\ ^\circ\mathrm{C}$ with a *likely* range of $2.5$–$4.0\ ^\circ\mathrm{C}$. The bookkeeping has improved enormously; the feedbacks remain the hard part.
:::

## Where this leads

The box-model language runs through the whole atlas. Residence times organise the water cycle ([[earth-system/water-cycle]]) and the carbon cycle ([[earth-system/carbon-cycle]]), and reappear as groundwater ages ([[hydrology/groundwater-flow]]), ice-core gas ages ([[palaeoclimate/ice-cores]]) and radiometric clocks ([[earth-history/geological-time]]). Feedbacks organise the climate: the feedback framework above is used almost unchanged in [[climate-system/feedbacks-sensitivity]], where the parameters $\lambda_i$ are estimated from models and observations, and in [[climate-change/emissions-budgets]] when we ask how much warming a given cumulative emission implies. The next chapter applies the same budget thinking to energy rather than matter.

::: summary
- A **reservoir** holds, a **flux** moves, and the **budget** $\mathrm{d}R/\mathrm{d}t = \text{in} - \text{out}$ is the only physics a box model adds.
- For a well-mixed reservoir in steady state, $\tau = R/F$, and a perturbation decays as $e^{-t/\tau}$: $37\%$ after one $\tau$, $5\%$ after three, $0.7\%$ after five.
- Turnover time (how fast molecules cycle) and adjustment time (how fast the amount recovers) are different quantities; for carbon dioxide they differ by more than an order of magnitude.
- A step change in input is followed by exponential approach to the new steady state, $90\%$ in $2.3\tau$ and $99\%$ in $4.6\tau$.
- Connecting boxes splits a perturbation in proportion to their sizes and sets the equilibration rate by the sum of the exchange rate constants.
- A feedback with net strength $f$ amplifies the response by $1/(1 - f)$; the system is stable only for $f < 1$.
- Climate feedbacks are individually large and partly cancelling, and their sum is well on the way to $f = 1$, so a modest uncertainty in one of them makes climate sensitivity uncertain.
:::

## Exercises

::: exercise A reservoir in balance {level=1 check="579"}
A lake holds $5.0\times10^{9}\ \mathrm{m^3}$ of water and receives $100\ \mathrm{m^3\,s^{-1}}$ from rivers. In steady state, what is its residence time in days?
::: solution
In steady state the outflow equals the inflow, $F = 100\ \mathrm{m^3\,s^{-1}}$, so
$$
\tau = \frac{5.0\times10^{9}}{100} = 5.0\times10^{7}\ \mathrm{s} = \frac{5.0\times10^{7}}{86400} = 579\ \mathrm{days},
$$
about a year and a half. A lake with a residence time of this kind is easily flushed by a single storm season; one with $\tau$ of several years integrates its catchment over many years and is far more sensitive to eutrophication.
:::
:::

::: exercise Convert the units {level=1 check="36.6"}
A group of power stations emits $10\ \mathrm{Gt\,C}$ over a century. Express the total in $\mathrm{Gt\,CO_2}$, and the mean rate in $\mathrm{Gt\,CO_2\,yr^{-1}}$.
::: solution
$1\ \mathrm{Gt\,C} = 44.01/12.011 = 3.664\ \mathrm{Gt\,CO_2}$, so $10\ \mathrm{Gt\,C} = 36.6\ \mathrm{Gt\,CO_2}$, and the mean rate is $0.37\ \mathrm{Gt\,CO_2\,yr^{-1}}$.
:::
:::

::: exercise Decay of a tracer {level=1 check="60"}
A tracer injected into a reservoir with $\tau = 20\ \mathrm{yr}$ decays as $e^{-t/\tau}$. After how many years does $5\%$ remain?
::: solution
$e^{-t/20} = 0.05$ gives $t = 20\ln 20 = 20\times3.00 = 60\ \mathrm{yr}$, i.e. three residence times.
:::
:::

::: exercise Groundwater {level=2 check="1200"}
Fresh groundwater holds $10.53\times10^{6}\ \mathrm{km^3}$ and is recharged at $8800\ \mathrm{km^3\,yr^{-1}}$ (estimates of the recharge range from about $8{,}000$ to $17{,}000$). Find the mean residence time in years.
::: solution
$\tau = 10.53\times10^{6}/8800 = 1197\ \mathrm{yr}$, about $1200$ years. Note that this is a mean over a distribution that spans decades in shallow aquifers and millions of years in deep basins: bomb-tritium and $^{14}\mathrm{C}$ measurements show exactly that spread ([[hydrology/groundwater-flow]]).
:::
:::

::: exercise A growing reservoir {level=2 check="80"}
A reservoir of $800$ units receives $50$ and loses $45$ units per year, both fluxes constant. How many years until it has grown by $50\%$? Is $\tau = R/F$ meaningful here?
::: solution
$\mathrm{d}R/\mathrm{d}t = 5\ \mathrm{units\,yr^{-1}}$, so the additional $400$ units take $400/5 = 80\ \mathrm{yr}$. The residence time is not defined in the usual sense, because the reservoir is not in a steady state; if you must characterise its flushing, use the output flux, $\tau = 800/45 = 18\ \mathrm{yr}$, and say which convention you used.
:::
:::

::: exercise Two-box relaxation {level=2}
Two boxes of sizes $A = 600$ and $B = 2400$ units are connected by an exchange flux of $120\ \mathrm{units\,yr^{-1}}$ in each direction at equilibrium. Find the two rate constants and the time constant for the exchange, and work out how a small addition of $100$ units to $A$ is shared between the boxes in the end.
::: solution
$k_A = 120/600 = 0.20\ \mathrm{yr^{-1}}$, $k_B = 120/2400 = 0.05\ \mathrm{yr^{-1}}$. The exchange equilibrates at the sum, $0.25\ \mathrm{yr^{-1}}$, so the time constant is $4\ \mathrm{yr}$ and $99\%$ equilibration takes $18\ \mathrm{yr}$. In the final state the excess fluxes balance, $k_A\Delta A = k_B\Delta B$, so $\Delta B/\Delta A = k_A/k_B = 4$: box $B$ keeps $80\%$ of the excess and $A$ only $20\%$. The intuition "the bigger box takes more" is right, but the ratio is set by the rate constants, not by the sizes alone — here the two are proportional because the exchange flux is the same in both directions at equilibrium.
:::
:::

::: exercise Feedback arithmetic {level=2 check="4"}
A perturbation of $2.0\ \mathrm{W\,m^{-2}}$ is applied to a system whose net feedback is $f = 0.75$. Find the amplification factor and the response relative to the no-feedback response.
::: solution
$A = 1/(1 - 0.75) = 4$. The response is four times the no-feedback response. If the no-feedback response were $0.8\ \mathrm{K}$, the actual response would be $3.2\ \mathrm{K}$.
:::
:::

::: exercise The airborne fraction {level=3}
Over 2014–2023, global emissions averaged $9.7\ \mathrm{Gt\,C\,yr^{-1}}$ from fossil fuels and industry and $1.1\ \mathrm{Gt\,C\,yr^{-1}}$ from land-use change; the ocean took up $2.9 \pm 0.4$ and the land $3.2 \pm 0.9\ \mathrm{Gt\,C\,yr^{-1}}$ (Global Carbon Budget 2024). Find the flux that should accumulate in the atmosphere in $\mathrm{Gt\,C\,yr^{-1}}$, the airborne fraction, and the corresponding rate of rise in $\mathrm{ppm\,yr^{-1}}$. Compare with the measured accumulation of $5.2 \pm 0.02\ \mathrm{Gt\,C\,yr^{-1}}$.
::: solution
$$
\frac{\mathrm{d}R}{\mathrm{d}t} = (9.7 + 1.1) - (2.9 + 3.2) = 10.8 - 6.1 = 4.7\ \mathrm{Gt\,C\,yr^{-1}},
$$

with an uncertainty of about $\pm 1.0$ from the two sinks and somewhat more when the emissions are included. The airborne fraction is $4.7/10.8 = 44\%$, and at $2.13\ \mathrm{Gt\,C\,ppm^{-1}}$ the rise is $4.7/2.13 = 2.2\ \mathrm{ppm\,yr^{-1}}$. The measured accumulation of $5.2\ \mathrm{Gt\,C\,yr^{-1}}$ gives $48\%$ and $2.4\ \mathrm{ppm\,yr^{-1}}$. The difference of about $0.4$–$0.5\ \mathrm{Gt\,C\,yr^{-1}}$ is the **budget imbalance**. It exists because the two sinks are estimated independently, from models and ocean observations, and not simply as whatever is left over; the atmospheric term is by far the best measured. The imbalance lies within the stated uncertainties, and its size is a fair measure of what we do not know.
:::
:::

::: exercise How long after emissions stop? {level=3}
Use [[#prop-relax]] for an atmosphere in which the excess carbon dioxide is removed with an effective time constant of $\tau = 150\ \mathrm{yr}$ (a crude stand-in for ocean uptake and carbonate neutralisation). If emissions cease abruptly with $1000\ \mathrm{Gt\,C}$ of excess in the air, how long until the excess is below $100\ \mathrm{Gt\,C}$? Compare with $\tau$.
::: solution
$1000\,e^{-t/150} = 100$ gives $t = 150\ln 10 = 345\ \mathrm{yr}$. That is $2.3\tau$, as the proposition predicts. Compare the assumed $\tau$ of $150$ years with the turnover time of atmospheric carbon, about $4$ years: they differ by a factor of about $35$. A real Earth-system model gives a faster initial drop (the land and surface ocean take up carbon quickly at first) and a much longer tail than a single exponential, because the deep ocean and carbonate chemistry respond on $10^3$–$10^5$ year timescales.
:::
:::

::: exercise Two ways to lose soil carbon {level=3}
Soil organic carbon $S$ loses carbon by decomposition at a rate proportional to $S$ with $\tau = 25\ \mathrm{yr}$, and gains it from plant litter at a flux $L$. (a) If $L = 60\ \mathrm{Gt\,C\,yr^{-1}}$, what is the steady-state stock? (b) If warming reduces $L$ to $50\ \mathrm{Gt\,C\,yr^{-1}}$, what is the new stock and how long to reach $90\%$ of the change? (c) If instead decomposition accelerates so that $\tau$ falls to $20\ \mathrm{yr}$ with $L = 60$ unchanged, what is the new stock?
::: solution
(a) $S_\infty = L\tau = 60\times25 = 1500\ \mathrm{Gt\,C}$, comparable with the assessed global soil stock to $1\ \mathrm{m}$ depth ($1500$–$2400\ \mathrm{Gt\,C}$, depending on how much permafrost is counted).
(b) $S_\infty = 50\times25 = 1250\ \mathrm{Gt\,C}$, a loss of $250\ \mathrm{Gt\,C}$; $90\%$ of the change takes $2.3\tau = 58\ \mathrm{yr}$.
(c) $S_\infty = 60\times20 = 1200\ \mathrm{Gt\,C}$: a loss of $300\ \mathrm{Gt\,C}$ through a change in turnover alone, with no change in the input at all. This is why "soil carbon is a sink" and "soil carbon is stable" are not the same claim, and why permafrost thaw — which changes $\tau$, not $L$ — is a feedback rather than a forcing.
:::
:::
