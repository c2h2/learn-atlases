Two sediment bags carry the same note, “average size 0.25 mm”. In one photograph nearly all particles seem alike. In the other a conspicuous mixture of coarse and fine material lies next to the scale bar. Before comparing their sources, find out how the average was calculated and how much material sits far from that average.

The experiment uses three discrete sizes. Imagine a weighing record from which every gram can be assigned to one of these sizes. A few large grains may outweigh many smaller ones. A photograph counted particle by particle could therefore give a different distribution even with no measurement mistakes.

## Equal steps in a size ratio

:::definition Phi scale
For diameter $d$ measured in millimetres, define $\phi=-\log_2(d/1\ \mathrm{mm})$. The inverse is $d=2^{-\phi}$ millimetres. Larger phi values correspond to finer material. The reference length makes the argument of the logarithm dimensionless.
:::

:::definition Sorting
**Sorting** describes how tightly sizes cluster. A well-sorted deposit contains a relatively narrow range. Here use the mass-weighted standard deviation of phi as a measure of spread. A larger spread indicates poorer sorting by this measure.
:::

The conventional sand interval extends between 2 mm and 0.0625 mm, corresponding to phi −1 and 4. These are size boundaries. A quartz grain and a fragment of basalt can both belong to the sand fraction. A very fine particle may be clay-sized regardless of its mineral species. At an exact dividing size, state which class receives the boundary value.

:::example A ruler with an unfamiliar direction
Starting at one millimetre, halve the diameter three times. Mark each value on the phi axis.
:::solution
The diameters 1, 0.5, 0.25 and 0.125 mm give phi 0, 1, 2 and 3. Equal distances along this axis represent repeated division by two. A 4 mm granule lies at phi −2.
:::
:::

:::theorem A symmetric distribution
Place mass fraction $w$ at phi $c$ and split the remaining mass equally between $c-s$ and $c+s$. The mean is $c$ and the standard deviation is $\sigma=s\sqrt{1-w}$.
:::

:::proof
Equal masses sit at equal distances on opposite sides, so their signed deviations cancel. The central class contributes zero squared deviation. Each outside class contributes $(1-w)s^2/2$ to the variance. Sum the two and take the square root.
:::

:::widget sorting
title: A size distribution on the phi scale
centre: 2
space: 2
middle: 60
caption: Set the centre to 2 and spacing to 2. Vary the middle mass between 10% and 100%, watching both outer bars. Restore 60% and move the centre to 3. Read the diameters under the graph and decide which quantities are unchanged.
:::

## Different averages tell different stories

:::example Three portions of a bag
In a 100 g bag, 20 g has diameter 1 mm, 60 g has diameter 0.25 mm and 20 g has diameter 0.0625 mm. Find the mean and spread in phi.
:::solution
The phi values are 0, 2 and 4. The mean is 2 and the spread is $2\sqrt{0.40}$, about 1.265 phi. The mean transformed back to length is 0.25 mm, a geometric mean.
:::
:::

:::example Average in millimetres first
What happens if the same mass weights are applied directly to diameter?
:::solution
The sum is $0.2(1)+0.6(0.25)+0.2(0.0625)=0.3625$ mm. This arithmetic average gives more influence to the coarse end than the back-transformed phi average. Include the averaging method in the record.
:::
:::

:::quiz
Every diameter in a deposit doubles without changing the relative mass assigned to each class. What happens to phi statistics?
- [ ] The mean increases by one
- [x] The mean decreases by one and spread is unchanged
- [ ] The standard deviation doubles
:::solution
Every class shifts one step left. Pairwise differences remain the same.
:::
:::

An important comparison holds the centre and spread fixed while changing how the mass is distributed. A spacing of one with all mass split between the ends would have a standard deviation of one. A spacing of two with three quarters of the mass at the centre gives exactly the same deviation. Sketch both distributions on paper. These limiting examples extend beyond the available slider increments and show what information a single summary statistic leaves out.

:::example Two peaks
With centre 2, spacing 3 and middle mass 20%, where is most of the material?
:::solution
The outer classes at −1 and 5 each carry 40%. Those represent 2 mm and 0.03125 mm. The mean sits between two peaks, where comparatively little mass occurs.
:::
:::

:::warning A size mixture has multiple explanations
A wide distribution could come from weak selection during transport, mixing of separate layers during sampling or two different sediment sources. Look for bedding, changes in composition and differences between samples before assigning a depositional environment.
:::

:::history Ratios on a standard scale
Wentworth's 1922 size terms and Krumbein's 1934 phi transformation appear together in a [US Geological Survey size table](https://pubs.usgs.gov/bul/1161c/report.pdf). Compare its adjacent limits with the successive halvings in the lab.
:::

:::summary
- Label the weighting method.
- A larger phi describes finer sediment.
- Compare spread at fixed centre.
- Inspect the peaks as well as the mean.
:::

## Exercises

:::exercise A fine grain {level=1 check="3"}
What is phi for 0.125 mm?
:::solution
One eighth is two to the power −3, giving phi 3.
:::
:::

:::exercise Read the negative axis {level=1 check="8"}
What diameter in mm corresponds to phi −3?
:::solution
Two cubed is 8 mm.
:::
:::

:::exercise Mineral or size {level=1}
Does a sand-sized particle have to be quartz?
:::solution
No. The interval specifies diameter. A feldspar fragment of suitable size also qualifies.
:::
:::

:::exercise Split the remainder {level=2 check="15"}
For a 100 g bag with 70% in the middle, how many grams occur in each outer class?
:::solution
Split the remaining 30 g equally to get 15 g.
:::
:::

:::exercise Unchanged mean {level=2}
At spacing 1 compare spreads with middle masses of 90% and 10%.
:::solution
The square roots of 0.1 and 0.9 give about 0.316 and 0.949 phi. The latter is three times larger.
:::
:::

:::exercise One class {level=2}
At 100% middle mass, does changing spacing matter?
:::solution
The empty outer classes move but carry zero weight. The spread remains zero and the mean stays fixed.
:::
:::

:::exercise Recover the mixture {level=3}
The spacing is 2 and the measured standard deviation is 1 phi. What middle mass fraction fits this symmetric model?
:::hint
Solve the squared equation.
:::
:::solution
Squaring gives $1=4(1-w)$, hence $w=0.75$. The slider uses ten-point steps, so this value lies between two settings.
:::
:::

:::exercise An asymmetric record {level=3}
A sample has 50%, 30% and 20% of mass at phi 0, 2 and 4. Determine its mean and explain why the shortcut for spread is unavailable.
:::hint
Check which assumption cancelled the signed deviations.
:::
:::solution
The weighted mean is $0.5(0)+0.3(2)+0.2(4)=1.4$. The weights on the ends differ, so the mean shifts away from the middle class. Compute each squared deviation from 1.4 separately.
:::
:::
