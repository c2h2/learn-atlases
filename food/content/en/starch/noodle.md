Two portions of noodles go into identical baskets. The first is weighed as soon as the basket clears the water. The second waits until the dripping slows. A cook calls the heavier portion better at absorbing water. Is that a conclusion the scales can support?

## What goes into a drained weight {#section-1}

::: definition Dry matter {#noodle-1}
**Dry matter** is the portion left when water is excluded from the mass. Use a simplified starting portion containing 100 g of dry matter and no initial water. Packaged dry noodles can already contain moisture, which would require another entry in a real balance.
:::

::: definition Cooking loss {#noodle-2}
Some starch and other material can move from noodles into the cooking water. Denote those lost solids by $L$ grams. Cloudiness suggests material has dispersed, but it does not give the mass. A quantitative comparison would need a measurement of the residue in the water.
:::

::: theorem Three contributions on the scale {#noodle-3}
Let $U$ grams be water taken into the noodles and $F$ grams be the film carried on the outside. The scale sees surviving solids, internal water and external water together. Subtract the 100 g starting mass to find the apparent gain.
:::

$$
M=(100-L)+U+F,\qquad M-100=U+F-L.
$$

::: proof
Imagine gently taking the surface film off the weighed strands. The mass left is $M-F$. Remove the internal water on paper as well. The remaining dry matter $M-F-U$ must equal the original 100 g less $L$. Rearranging gives the balance above.
:::

::: example One basket {#ex-noodle-1}
Start with 5 g of solids lost, 100 g taken up as water and 10 g of film. What reading appears?
::: solution
The strands contain 95 g of dry matter and 100 g of internal water. Their combined 195 g plus the 10 g film gives 205 g. The apparent gain is 105 g.
:::
:::

::: widget noodle
uptake: 100
loss: 5
film: 10
caption: Save the 205 g basket. Set the clinging water to zero, keeping the other controls fixed. Now increase absorption by 10 g. Compare the bar colours with the saved readings. Does the scale notice the swap?
:::

## Work backwards {#section-2}

::: example A second way to reach 205 g {#ex-noodle-2}
How can another portion weigh the same after a longer drain?
::: solution
With 5 g lost, 110 g absorbed and no remaining film, $95+110=205$ g. The strands contain 10 g more water internally. The same scale reading is compatible with both states.
:::
:::

::: example Correct a reported yield {#ex-noodle-3}
A report lists 230 g drained mass, 8 g lost solids and 14 g film. Infer internal uptake.
::: solution
Rearrange the balance to $U=M-100+L-F$. The result is $230-100+8-14=124$ g. Lost solid mass has to be added back when inferring how much incoming water was needed.
:::
:::

::: quiz
When does the apparent gain happen to equal uptake exactly?

- [ ] Whenever the film is zero
- [x] When the film mass equals the dry matter lost
- [ ] Only when all solids dissolve
::: solution
The correction $F-L$ vanishes if the two terms cancel, even when both are sizeable.
:::
:::

## Make a repeatable drain {#section-3}

Specify basket mesh, tilt, shaking and elapsed time before weighing. A wide basket spreads the noodles into a thinner layer. A narrow one can leave small pools between strands. If the purpose is to compare two noodle shapes, the drainage method can favour one shape even when the instructions are identical.

::: example A second weighing {#ex-noodle-4}
A basket drops from 212 g to 204 g during an extra drain. What can we claim?
::: solution
Eight grams left the weighed system. If dry matter and internal water stayed fixed, the difference measures the change in film. It does not tell us whether 0 g or 6 g of film remains after the second weighing.
:::
:::

::: warning
Drained yield also says little about firmness. Water can be concentrated near the surface while the centre stays relatively dry. Record texture separately. The profile idea from [[heat/centre]] helps explain how an average can hide a centre.
:::

::: history Separating starch fractions (1942)
Thomas Schoch published an influential fractionation of starch. Studying its components separately helped researchers connect molecular structure with texture.
:::

::: summary
- Start with a defined dry mass.
- Subtract solids lost to the cooking water.
- Add absorbed water and the surface film separately.
- Standardise the draining procedure.
- Report a range if a correction is uncertain.
:::

## Exercises {#exercises}

::: exercise {#try-noodle-1 level=1 check="93"}
How many grams of dry matter remain after 7 g is lost?
::: solution
Subtract $100-7=93$ g.
:::
:::

::: exercise {#try-noodle-2 level=1 check="220"}
With no loss or film, find the final grams after 120 g uptake.
::: solution
The balance is $100+120=220$ g.
:::
:::

::: exercise {#try-noodle-3 level=1 check="98"}
A drained portion weighs 198 g. What is its apparent gain in grams?
::: solution
Subtract the original 100 g to get 98 g.
:::
:::

::: exercise {#try-noodle-4 level=2 check="204"}
Use 6 g loss, 95 g uptake and 15 g film. Find final grams.
::: solution
Add $94+95+15=204$ g.
:::
:::

::: exercise {#try-noodle-5 level=2 check="115"}
A 215 g result has equal masses of lost solids and film. Find uptake in grams.
::: solution
The corrections cancel. The full 115 g gain equals uptake.
:::
:::

::: exercise {#try-noodle-6 level=2 check="8"}
A portion weighs 210 g with 110 g uptake and 8 g loss. Find the film in grams.
::: solution
The strands account for $92+110=202$ g. The missing 8 g is film.
:::
:::

::: exercise {#try-noodle-7 level=3}
A 208 g portion lost 4 g solids. Film is somewhere from 3 to 9 g. Bound the uptake.
::: hint
A larger film leaves less water inside.
:::
::: solution
Use $U=208-100+4-F=112-F$. The range is 103 to 109 g.
:::
:::

::: exercise {#try-noodle-8 level=3}
A packaged portion initially contains 90 g solids and 10 g water. It loses 4 g solids, gains 100 g water internally and carries 6 g film. What changes in the ledger?
::: hint
Keep initial water distinct from newly absorbed water.
:::
::: solution
The final total is $86+10+100+6=202$ g. Apparent gain is 102 g. The original water stays in both the starting and final weights under this assumption.
:::
:::
