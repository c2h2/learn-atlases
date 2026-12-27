A sediment occupies 100 cubic centimetres. Forty are pore space. During burial it loses ten cubic centimetres of pore volume by compaction. Later, fifteen cubic centimetres of mineral cement grow between the grains. A notebook gives the final porosity as 15%. The pore volume entry is correct. What happened to the denominator?

Draw a box around a fixed population of grains and let the box shrink as the particles rearrange. Cement arrives in the shrinking box as material carried by a fluid and precipitates in the pores. Track the volume of the box at every stage, including the parts that once held pore fluid.

## Changes after deposition

:::definition Diagenesis
Physical, chemical and biological changes to sediment after deposition are grouped under **diagenesis**. Two important processes are compaction, which can reduce the bulk volume, and cementation, which adds precipitated minerals between grains. Dissolution can create new void space.
:::

:::definition Porosity
**Porosity** is the fraction of bulk volume occupied by pores, whether empty or filled with fluid. The lab tracks all remaining pore volume. It makes no assumption that one pore connects to the next, even when its blue segments form a single continuous bar.
:::

The model starts with a bulk volume of 100 cubic centimetres. Treat grains as incompressible and conserve their volume. Compaction removes a chosen fraction of the original pores by rearranging those grains. Cement then fills a chosen fraction of the pores still available, without displacing the grains. These two percentages have different bases.

:::theorem A moving denominator
Let the original porosity be $p$, the fraction of original pore volume lost to compaction be $c$, and the fraction of subsequent pores cemented be $k$. The final porosity is $p(1-c)(1-k)/(1-pc)$.
:::

:::proof
Take one unit of starting bulk volume. Compaction removes $pc$ from both pore and bulk volume. The pores then occupy $p(1-c)$ of the original unit. Cement replaces part of those pores with solid, leaving $p(1-c)(1-k)$ voids in a bulk volume of $1-pc$. Divide the former by the latter.
:::

:::example Correct the notebook
Use the opening numbers to compute the porosity immediately after compaction and at the end.
:::solution
The original grains occupy 60 cubic centimetres. After compaction there are 30 cubic centimetres of pores in 90 total, giving one third. After cementation, fifteen remain in that same total of 90. Final porosity is one sixth, about 16.67%.
:::
:::

:::widget cement
title: How pore volume disappears
original: 40
collapse: 25
fill: 50
caption: Read each coloured length against the same original 100 cubic centimetres. The grey remainder shows volume lost from the box. Set cement filling to zero and vary compaction. Then fix compaction at 25% and increase filling. Watch which outer edge moves and which internal boundary moves.
:::

## Two paths to the same pore volume

:::example Equal empty volumes
Starting at 40% porosity, compare removing half the pore volume by compaction alone with filling half by cement alone.
:::solution
Both leave twenty cubic centimetres of pores. Compaction leaves a bulk volume of eighty, so porosity is 25%. Cementation leaves the original hundred, so porosity is 20%. Equal pore volumes do not guarantee equal fractions.
:::
:::

:::example The cement percentage
At the default settings, is half the final rock composed of cement?
:::solution
Half the remaining pores were filled. The cement occupies fifteen of ninety cubic centimetres, about 16.67% of the rock by volume. The framework grains occupy sixty of ninety, or two thirds.
:::
:::

:::quiz
Which quantity stays fixed through every stage of this model?
- [x] The volume of original grains
- [ ] The bulk volume
- [ ] The mass of cement
:::solution
The grains rearrange but keep their volume. The bulk shrinks and cement is added.
:::
:::

:::example Diagnose an inconsistent report
A record lists 65 cubic centimetres of original grains, 25 of cement and 10 of pores in a final bulk volume of 90. Is it possible?
:::solution
These mutually exclusive volumes sum to 100. The report exceeds the recorded bulk by ten. Check whether one value is a percentage on a different basis, or whether some cement has already been included in the solid count.
:::
:::

:::warning Space and flow
Porosity alone cannot determine how readily fluid moves through a rock. Narrow connections between pores may close while large cavities remain. In nature early cement may also hinder later compaction, grains can dissolve at contacts and fractures can create additional paths.
:::

:::history Processes in a buried deposit
Read the [MIT sedimentary geology chapter on diagenesis](https://ocw.mit.edu/courses/12-110-sedimentary-geology-spring-2007/3533ecd971cc08f0571d66d2a8edd477_ch7.pdf) and locate a process omitted from the ledger. Decide which of the three coloured volumes it might change.
:::

:::summary
- Define the initial volume.
- Update bulk volume after compaction.
- Fill only the remaining pores.
- Separate storage from connectivity.
:::

## Exercises

:::exercise Initial solids {level=1 check="55"}
A 100 cubic centimetre sample has porosity 45%. How many cubic centimetres are grains?
:::solution
The complement of 45 is 55 cubic centimetres.
:::
:::

:::exercise Loss during compaction {level=1 check="10"}
How many cubic centimetres are lost from 50 cubic centimetres of pores at 20% collapse?
:::solution
Multiply fifty by 0.20 to obtain ten.
:::
:::

:::exercise Pore water {level=1}
Does a pore filled with water count towards porosity?
:::solution
Yes. The fluid occupies pore space. Precipitated solid cement would remove some of that space.
:::
:::

:::exercise Fraction after collapse {level=2 check="25"}
Initially 40% pores. Half are lost by compaction. Give the new porosity as a percentage.
:::solution
Twenty pore units remain in eighty bulk units, giving 25%.
:::
:::

:::exercise Check the sum {level=2}
With 50% starting porosity, 20% collapse and 25% filling, list the final volumes.
:::solution
There are 50 original grains, 10 cement and 30 pores in cubic centimetres. Their sum of 90 agrees with the loss of ten during compaction.
:::
:::

:::exercise Complete fill {level=2}
If all remaining pores are cemented, what can be inferred about prior compaction from the final porosity alone?
:::solution
Final porosity is zero for every permitted compaction setting, so it cannot distinguish among them.
:::
:::

:::exercise Infer a cement fraction {level=3}
Start with 40% pores, lose 25% of those by compaction and finish at 10% porosity. What proportion of post-compaction pores filled?
:::hint
Find the final pore volume using the final bulk volume.
:::
:::solution
After compaction the box has 30 pores in 90 total. Final pores occupy 9, so cement occupies 21. Filling was $21/30=70\%$.
:::
:::

:::exercise A different order {level=3}
Start with 40 pores in 100 total. Fill half first and then remove half the remaining pore volume by compaction. Compare the result with the reverse order in the lab.
:::hint
Write the two losses as fractions of the pores present at each step.
:::
:::solution
Filling first adds twenty cement and compaction removes ten, leaving ten pores in ninety, about 11.11%. Compaction first removes twenty and cement fills ten, leaving ten in eighty, or 12.5%. The order changes the total volume lost.
:::
:::
