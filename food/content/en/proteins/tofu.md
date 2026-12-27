A block of tofu weighs 400 g before pressing and 320 g afterwards. The liquid below the press weighs 80 g. Someone watching concludes that one fifth of the nutrients have gone down the drain. Which measurement would we need before saying that?

## Follow two streams {#section-1}

Soy milk contains water and dispersed material including proteins and fat. When proteins associate into curds, the resulting network can hold liquid. Some material stays in the surrounding liquid, often called whey. Pressing brings the network closer together and lets more liquid drain.

::: definition Solids capture {#tofu-1}
**Solids capture** is the mass of original solids retained in the finished tofu divided by the solids mass in the starting soy milk. Count all dry material together here. A separate measurement would be needed to track protein alone.
:::

::: definition Moisture on a wet basis {#tofu-2}
The **moisture fraction** $w$ is the mass of water in the tofu divided by the mass of the whole moist block. At 75% moisture, every 100 g of tofu contains 75 g of water and 25 g of solids.
:::

::: example Begin with one kilogram {#ex-tofu-1}
A model batch of soy milk contains 100 g solids and 900 g water. At 80% capture, how much solid material goes with the tofu?
::: solution
The 80% applies to the 100 g solids, giving 80 g. The other 20 g leaves in the collected liquid. Applying 80% to the full kilogram would confuse solids capture with wet yield.
:::
:::

## Rebuild the block {#section-2}

::: theorem Solids balance {#tofu-3}
If the tofu holds $S$ grams of solids and weighs $M$ grams, then $S=M(1-w)$. Divide by the solids fraction to recover the whole block mass. Subtract solids to get the water held inside.
:::

$$
M=\frac{S}{1-w},\qquad W_{\rm block}=M-S.
$$

::: proof
Water weighs $wM$ grams. Every gram in the block is either solid or water in this accounting, so $M=S+wM$. Bring $wM$ to the left to get $M(1-w)=S$. The fraction $w$ must be less than one for a block containing any solids.
:::

::: example Read the default block {#ex-tofu-2}
Find the finished tofu mass at 80% capture and 75% moisture.
::: solution
The 80 g of captured solids form a quarter of the block. Its total mass is $80/0.25=320$ g, of which $320-80=240$ g is water.
:::
:::

::: widget tofu
capture: 80
moist: 75
caption: Set capture at 80%. Save the block at 80% moisture, then lower moisture to 75%. Follow the gold segment in the tofu row and the blue segment in the drainage row. Each strip uses the same gram scale.
:::

::: example Resolve the opening puzzle {#ex-tofu-3}
Could the 80 g difference be water alone?
::: solution
At 80% moisture the 80 g of retained solids require $80/0.20=400$ g total. At 75% moisture the block is 320 g. Both blocks contain 80 g solids in this comparison. The whole difference is water if no solids leave during this pressing step.
:::
:::

::: quiz
At fixed capture, what happens when moisture rises?

- [ ] The gold segment grows
- [ ] The tofu weighs less
- [x] The tofu weighs more
::: solution
The same solids now form a smaller fraction of the finished block. The rest is water.
:::
:::

## Close both accounts {#section-3}

::: example What is in the drainage? {#ex-tofu-4}
At the default settings, account for all material outside the 320 g block.
::: solution
Subtract the 240 g held water from 900 g to find 660 g water outside. Add the 20 g lost solids for 680 g collected liquid. Together $680+320=1000$ g. This includes early whey as well as later press liquid.
:::
:::

::: warning
In a real process, solids may leave with the pressed liquid, and added ingredients may contribute mass. Test the solids content of both outputs before inferring capture. A high wet yield alone can simply mean more water was retained.
:::

::: history A chain with a sequence (1958)
Frederick Sanger received the Chemistry Nobel Prize for work on protein structure, particularly insulin. Even proteins with similar overall composition can have different amino acid sequences.
:::

::: summary
- Track water and solids separately.
- Apply capture to starting solids.
- Apply moisture fraction to the finished block.
- Divide by one minus moisture to obtain wet mass.
- Check tofu and drainage against the starting total.
:::

## Exercises {#exercises}

::: exercise {#try-tofu-1 level=1 check="90"}
At 90% capture, find grams of retained solids from the model batch.
::: solution
Multiply 100 g by 0.9 to get 90 g.
:::
:::

::: exercise {#try-tofu-2 level=1 check="30"}
A block is 70% water. What percentage is solids?
::: solution
The two percentages sum to 100, leaving 30%.
:::
:::

::: exercise {#try-tofu-3 level=1 check="240"}
A 300 g block is 80% water. Find water in grams.
::: solution
Compute $300\times0.8=240$ g.
:::
:::

::: exercise {#try-tofu-4 level=2 check="300"}
A block contains 90 g solids and is 70% water. Find total grams.
::: solution
The solids fraction is 0.30. Divide $90/0.30=300$ g.
:::
:::

::: exercise {#try-tofu-5 level=2 check="75"}
A 250 g block is 70% water. Find capture as a percentage of the initial 100 g solids.
::: solution
Solids weigh $250\times0.30=75$ g, giving 75% capture.
:::
:::

::: exercise {#try-tofu-6 level=2 check="640"}
A kilogram of soy milk yields a 360 g block. Find grams of drainage with no other inputs or losses.
::: solution
Subtract $1000-360=640$ g.
:::
:::

::: exercise {#try-tofu-7 level=3}
Two 400 g blocks contain 80% and 85% water respectively. Compare solids capture from identical model batches.
::: hint
Multiply each mass by its solids fraction.
:::
::: solution
They retain 80 and 60 g solids respectively. Equal wet masses hide a difference of 20 percentage points in capture.
:::
:::

::: exercise {#try-tofu-8 level=3}
A report claims a 600 g block at 80% moisture from the same starting kilogram with no added solids. Check feasibility.
::: hint
Find the required dry matter.
:::
::: solution
The claim needs $600\times0.20=120$ g solids. Only 100 g entered, so the reported values cannot all hold. Check the starting concentration or the moisture measurement.
:::
:::
