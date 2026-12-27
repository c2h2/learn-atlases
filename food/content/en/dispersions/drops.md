A jar holds a clear layer of oil over a vinegar mixture. One vigorous shake makes the contents cloudy. Nothing went into the jar during the shake, yet several square metres of new boundary can appear. Where is there room for that much surface?

## A surface around every drop {#section-1}

::: definition Emulsion {#drops-1}
An **emulsion** contains drops of one liquid distributed through another liquid with which it mixes poorly. In an oil-in-water dressing the oil forms the dispersed phase. The water-rich liquid around and between the drops forms the continuous phase.
:::

::: definition Interface {#drops-2}
The **interface** is the boundary between the liquids. If we count the surface of every oil drop once and add all those areas together, we obtain the total oil–water interfacial area. The outside wall of the jar plays no part in this sum.
:::

::: example Divide one sphere into eight {#ex-drops-1}
Split a spherical drop into eight equal spherical daughters. What happens to the total area?
::: solution
Each daughter has one eighth of the volume, so its radius is half as large. Each surface is a quarter of the old area. Eight quarters make two. The total surface doubles at unchanged oil volume.
:::
:::

## Measure an invisible area {#section-2}

::: theorem Area at fixed oil volume {#drops-3}
Let $V$ be the total volume of oil and $r$ the common radius of many spherical drops. Their total area is $A=3V/r$. At fixed $V$, reducing the radius increases the area in inverse proportion.
:::

::: proof
One drop has surface $4\pi r^2$ and volume $4\pi r^3/3$. Their ratio is $3/r$. Multiplying each by the same number of identical drops preserves that ratio, so $A/V=3/r$.
:::

::: example A kitchen measure in metres {#ex-drops-2}
Find the area when 30 mL of oil forms drops of radius 20 micrometres.
::: solution
One millilitre is $10^{-6}$ cubic metres and a micrometre is $10^{-6}$ metres. The factors cancel here, leaving $3\times30/20=4.5$ square metres. A small volume can enclose many separate surfaces.
:::
:::

::: widget drops
oil: 30
radius: 20
caption: Save the initial 30 mL and 20 micrometres. Halve the radius, keeping oil volume fixed. Compare the change in area with the change in drop count. The circles show a sample, so use the number in the readout for the whole jar.
:::

::: example Count the drops {#ex-drops-3}
Estimate the number of drops in the initial jar.
::: solution
A drop occupies $(4\pi/3)(20\times10^{-6})^3$ cubic metres, about $3.35\times10^{-14}$. Divide $30\times10^{-6}$ by that tiny volume to get roughly $8.95\times10^8$ drops.
:::
:::

::: quiz
Keep the radius fixed and double the volume of oil. How much new interface is needed relative to the original total?

- [ ] None
- [x] One more original total
- [ ] Seven more original totals
::: solution
Doubling the volume creates twice as many drops of the same size, so the area doubles.
:::
:::

## Cover the new boundary {#section-3}

Emulsifiers can collect at oil–water interfaces. Some lower the energy cost of creating a surface and form a protective layer that makes it harder for two drops to merge. Shaking creates new area quickly. A limited supply of material may struggle to cover it all.

::: example A hypothetical covering budget {#ex-drops-4}
Suppose a model film needs 2 mg per square metre. Compare the film mass on 20 and 10 micrometre drops in the same 30 mL oil.
::: solution
The first case needs $4.5\times2=9$ mg on the interface. The second needs $9\times2=18$ mg. This is a surface accounting example. The amount mixed into a real sauce can differ because only some reaches the interface.
:::
:::

::: warning
A dressing usually contains a range of sizes. Substituting an ordinary average radius can give the wrong total. Group drops by size, apply $3V/r$ to the oil in each group and sum the results.
:::

::: history Moving particles (1827)
Robert Brown observed the irregular motion of small particles suspended in water. Random motion continues even after a stirred liquid appears still.
:::

::: summary
- Identify the continuous liquid.
- Count one interface per droplet.
- For equal spheres the area per volume is $3/r$.
- Halving radius doubles area and multiplies count by eight.
- A larger interface needs more material for equal coverage.
:::

## Exercises {#exercises}

::: exercise {#try-drops-1 level=1 check="2"}
At fixed oil volume, by what factor does area grow when radius halves?
::: solution
Area is inversely proportional to radius, so the factor is two.
:::
:::

::: exercise {#try-drops-2 level=1 check="8"}
How many half-radius spheres replace one original sphere at equal volume?
::: solution
Each takes one eighth of the volume, so eight are needed.
:::
:::

::: exercise {#try-drops-3 level=1 check="3"}
Find square metres for 20 mL oil at 20 micrometres radius.
::: solution
Use $3\times20/20=3$.
:::
:::

::: exercise {#try-drops-4 level=2 check="6"}
Find square metres for 40 mL oil at 20 micrometres radius.
::: solution
The area is $3\times40/20=6$ square metres.
:::
:::

::: exercise {#try-drops-5 level=2 check="15"}
At 30 mL oil, what radius in micrometres gives 6 square metres?
::: solution
Rearrange to $r=3V/A=90/6=15$ micrometres.
:::
:::

::: exercise {#try-drops-6 level=2 check="24"}
Find the required film mass in mg at 3 mg per square metre across 8 square metres.
::: solution
Multiply the coverage by area, $3\times8=24$ mg.
:::
:::

::: exercise {#try-drops-7 level=3}
Ten millilitres of oil has 10 micrometre drops by radius and another 10 mL has 30 micrometre drops. Find the combined area.
::: hint
Account for each volume separately.
:::
::: solution
The contributions are $3\times10/10=3$ and $3\times10/30=1$ square metre. The sum is 4. Using 20 micrometres for all the oil would predict only 3.
:::
:::

::: exercise {#try-drops-8 level=3}
Eight equal drops merge into one sphere. What fraction of the old area disappears?
::: hint
Reverse the opening example.
:::
::: solution
The new sphere has twice the old individual radius and four times one drop's area. There were eight areas before, so half disappears.
:::
:::
