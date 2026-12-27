Two tributaries meet above a sediment monitoring station. Tributary A carries sand rich in quartz. Tributary B supplies more fragments of dark rock. A downstream report finds nearly half the sediment is quartz by dry mass. How much arrived from A? One possible answer assumes all sediment that entered the junction passed the station. A pocket of sand stored in the channel can change the answer substantially.

Work with a single time interval and a consistent grain-size range throughout. The synthetic records use kilograms of dry sediment transported in that interval. Water discharge, number of grains and drainage area never appear in the calculation. Changing the basis of one input destroys the mass balance.

## Use a mineral as a tracer

:::definition Source end member
A **source end member** describes the material delivered by a contributing source. Fix A at 80% quartz by mass and B at 20%. These numbers characterise delivered sediment in the model. They need not equal the abundance in the original bedrock, where weathering and transport have yet to act.
:::

:::definition Source share
The **source share** $x=A/(A+B)$ measures how much of the incoming dry mass came from A. The fraction of incoming quartz supplied by A has a different denominator. Keep the two questions apart.
:::

:::definition Conservative mixing
Under **conservative mixing** every tracked component reaches the observation point without addition, loss or conversion. Once a fraction of one component is retained, the downstream composition reflects both source proportions and transport history.
:::

:::theorem From quartz to source share
For complete delivery the mixed quartz mass fraction is $c=0.2+0.6x$, hence $x=(c-0.2)/0.6$.
:::

:::proof
Incoming quartz weighs $Q=0.8A+0.2B$. Divide by total mass $N=A+B$. The two terms become $0.8x$ and $0.2(1-x)$. Collect them and solve for $x$. The difference of end-member fractions forms the divisor, which explains why similar sources are hard to separate.
:::

:::example Weigh the two streams
Use 60 kg from A and 40 kg from B. How much quartz reaches the station without retention?
:::solution
A supplies 48 kg and B supplies 8 kg. The total of 56 kg makes up 56% of the incoming load. A supplied 60% of all sediment but about 85.7% of the quartz.
:::
:::

:::widget confluence
title: Mixing at a river junction
first: 60
second: 40
trap: 0
caption: Compare the two coloured portions of the bars. Length represents mass on a common scale. Set retention to 25% and inspect the changing total at the outlet. Keep both incoming masses fixed and increase retention to 80%. Read the apparent share from A beside the known one.
:::

## Where does the missing mass go?

Introduce a store that holds back a fraction $r$ of the incoming quartz and lets the other material pass. For example, a particular size class could be enriched in quartz and preferentially deposited. Perfect separation by mineral is an extreme thought experiment. The stored mass $rQ$ must be subtracted from both quartz and total mass.

:::example A deceptive near-half
Retain a quarter of the 56 kg of quartz. What does the station record?
:::solution
The store gains 14 kg. The outlet carries 42 kg of quartz in 86 kg of sediment. Its 48.84% quartz would suggest about 48.06% from A under conservative mixing. The original share was 60%.
:::
:::

:::quiz
What remains unchanged when retention rises at fixed inputs?
- [x] Outgoing mass of other grains
- [ ] Outgoing quartz percentage
- [ ] Total outgoing mass
:::solution
Only quartz enters the store. Other grains pass in full, forming a growing share of a shrinking total.
:::
:::

The bars reveal an important distinction. The grey segment occupies the same length in both rows. Yet its percentage rises after storage. To check a published percentage, ask whether the accompanying graphic uses a common scale for mass or stretches each row to represent a hundred per cent of its own total.

:::example Nearly erase a source
At 80% retention, how would the uncorrected interpretation describe A?
:::solution
Only 11.2 kg of quartz remains in 55.2 kg. Its fraction, about 20.29%, nearly matches B alone. The apparent input from A falls to about 0.48%, still an admissible answer to the wrong model.
:::
:::

:::example Outside both sources
Use A of 10 kg, B of 100 kg and retention of 80%. How should a negative inferred share be interpreted?
:::solution
Quartz falls to 5.6 kg in 87.6 kg, below either end member as a fraction. Inversion gives about −22.68%. Reject the conservative two-source explanation and investigate selective storage or additional sources.
:::
:::

:::warning A possible answer can still mislead
A fraction between the two end members passes one consistency check. It cannot establish complete mixing, stable end members or the absence of another source. Test those assumptions with independent observations.
:::

:::history Sediment in transit
The [US Geological Survey account of fluvial sediments](https://pubs.usgs.gov/publication/b1181A) relates deposition to grain size, supply and flowing water. These effects motivate checking a tracer against separate grain-size records.
:::

:::summary
- Match the time and mass basis.
- Weight by sediment delivered.
- Subtract stored quartz twice, once in each total.
- Challenge the assumptions behind inferred shares.
:::

## Exercises

:::exercise Quartz delivery {level=1 check="40"}
A supplies 50 kg of sediment. How many kilograms are quartz?
:::solution
Multiply by 0.8 to get 40 kg.
:::
:::

:::exercise Equal loads {level=1 check="50"}
At equal sediment inputs with no retention, what percentage is quartz?
:::solution
The equally weighted mean of 80% and 20% is 50%.
:::
:::

:::exercise A different unit {level=1}
Can a grain count directly replace kilograms in one tributary?
:::solution
A count lacks mass per grain. Keep both inputs and their compositions on a shared mass basis.
:::
:::

:::exercise Infer A {level=2 check="75"}
Assume conservative mixing. A quartz fraction of 65% implies what percentage from A?
:::solution
Compute $(0.65-0.2)/0.6=0.75$, giving 75%.
:::
:::

:::exercise Remaining load {level=2 check="72"}
Return to 60 kg and 40 kg. How many kilograms pass at 50% retention?
:::solution
The store keeps 28 of the 56 kg quartz. Total discharge is 100 minus 28, or 72 kg.
:::
:::

:::exercise Proportional loss {level=2}
What if half of every component enters storage?
:::solution
Total mass halves and composition stays fixed. An estimate of incoming proportions survives this common loss.
:::
:::

:::exercise Recover the source {level=3}
Outlet records show 42 kg quartz and 44 kg other grains. A separate survey finds 14 kg freshly stored quartz only. Reconstruct both inputs.
:::hint
Restore mass before calculating a fraction.
:::
:::solution
Add storage to recover 56 kg quartz in 100 kg. Conservative inversion now gives 60% A. The original inputs were 60 kg and 40 kg.
:::
:::

:::exercise Two similar tributaries {level=3}
If end members were 52% and 48%, what effect would a one percentage point measurement error have on inferred source share?
:::hint
Inspect the divisor in the inverse calculation.
:::
:::solution
Divide 0.01 by the end-member difference 0.04. The inferred share shifts by 0.25, a full 25 percentage points. A more distinctive tracer would help.
:::
:::
