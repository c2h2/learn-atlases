A notebook contains just two lines about an unknown purple crystal. It scratched the calcite standard. The orthoclase standard scratched it. A student has written “hardness 4.5” in the margin. There is a sensible calculation behind that pencil mark, yet it claims more precision than either observation provides.

Think of the observations as two signs pointing into an interval. The first excludes some softer materials. The second excludes some harder ones. We can now ask which of ten standards lie between those signs, how many other values could also fit, and what evidence would shrink the interval further.

## What a rank means

:::definition Scratch hardness
**Scratch hardness** describes a material’s resistance to having its surface permanently scored. A reliable record distinguishes a groove in the tested surface from loose material transferred onto it. A temporary mark can give the wrong order.
:::

:::definition Mohs scale
The **Mohs scale** orders ten reference minerals by scratch resistance. From low to high they are talc, gypsum, calcite, fluorite, apatite, orthoclase, quartz, topaz, corundum and diamond. Their conventional ranks run from 1 to 10.
:::

This scale is ordinal. Successive numbers record a change in order. They give no guarantee of an equal physical increment. Rank 8 does not promise twice the resistance of rank 4. Other hardness measurements use a specified indenter and load and must be interpreted on their own scales.

:::theorem The open bracket
For two reliable, one-way scratch comparisons on the same material, let $l$ be the softer reference and $u$ the harder one. In the ideal order model the candidate hardness $H$ satisfies $l<H<u$.
:::

:::proof
The first observation requires $H>l$. The second requires $H<u$. A candidate must satisfy both. Equality at an endpoint would need a different record, so both endpoints are excluded. If $l\geq u$ there is no common value.
:::

:::example Recover the honest interval
What should replace 4.5 in the notebook?
:::solution
Calcite has rank 3 and orthoclase rank 6. Enter $3<H<6$ with the two original comparisons. The midpoint 4.5 lies inside that interval, as do 4 and 5. No observation distinguishes these three possibilities.
:::
:::

:::widget hardness
title: Between two hardness standards
lower: 3
upper: 6
caption: Set the softer standard to 3 and the harder one to 6. Identify the green candidates. Move the upper boundary first to 5, then 4, then 3. Compare the last two states carefully. Both leave zero green tiles, for different reasons.
:::

## Three ways a list can shrink

:::example One surviving standard
A further record says that apatite clearly scratched the same grain. Which reference mineral remains in the bracket?
:::solution
Apatite lowers the upper bound to 5. Only fluorite at 4 lies strictly between 3 and 5 among the ten reference minerals. A specimen known to be one of those ten could now be named under the model. An unrestricted unknown could still have another identity.
:::
:::

:::example A gap between adjacent ranks
What if the crystal is softer than fluorite but harder than calcite?
:::solution
The bracket becomes $3<H<4$. It contains no whole-number standard, but a material of approximate hardness 3.5 would be compatible. The reference library has run out of entries in this region. The two comparisons still agree with one another.
:::
:::

:::quiz
Which finding is logically inconsistent under the strict ordering assumptions?
- [x] Harder than 5 and softer than 4
- [ ] Harder than 4 and softer than 5
- [ ] Harder than 2 and softer than 8
:::solution
The first pair demands a value on opposite sides of overlapping exclusions. The second pair leaves an open interval even without a reference rank inside.
:::
:::

:::example Conflicting pages
One record says the purple grain scratched fluorite. A second says it was scratched by calcite. How should the catalogue handle this?
:::solution
The ideal comparisons demand $H>4$ and $H<3$. Keep both reports flagged for review. Check whether the sample numbers agree, whether one description refers to a coating and whether a transferred line was called a scratch. Averaging the two ranks would conceal the contradiction.
:::
:::

:::warning Hardness is directional in some crystals
A real surface can be altered, cracked or affected by crystal orientation. Scratch resistance also answers a different question from resistance to chipping or breaking. All comparisons here use supplied records. Leave actual specimens untouched, especially unknown or valuable material.
:::

:::history Mohs and physical classification
The [Science History Institute](https://www.sciencehistory.org/education/scientific-biographies/friedrich-mohs/) describes Friedrich Mohs’s 1812 publication in Graz on identifying minerals through observable characters. Hardness was part of a more ambitious classification. The [National Park Service chart](https://www.nps.gov/articles/mohs-hardness-scale.htm) retains the familiar sequence of standards.
:::

Return to the purple specimen. A record of repeated flat breaks in four directions would make the fluorite hypothesis much more interesting. In [[bench/cleavage]] we will see why counting directions is different from counting visible faces.

:::summary
- Preserve the two comparisons beside the bracket.
- Treat Mohs numbers as ranks.
- Distinguish an empty reference list from a contradictory interval.
- Use independent observations to test the surviving names.
:::

## Exercises

:::exercise Place quartz {level=1 check="7"}
Which Mohs rank belongs to quartz?
:::solution
Quartz follows orthoclase and precedes topaz at rank 7.
:::
:::

:::exercise Count the survivors {level=1 check="2"}
How many reference ranks lie strictly between 5 and 8?
:::solution
Ranks 6 and 7 survive, giving two.
:::
:::

:::exercise A false ratio {level=1}
A note says diamond is twice as scratch resistant as apatite because $10/5=2$. What is wrong?
:::solution
The calculation divides ranks. It cannot turn an ordering into a measured ratio of resistance.
:::
:::

:::exercise A longer bracket {level=2 check="4"}
Count the whole-number standards strictly between gypsum and quartz.
:::solution
Ranks 3, 4, 5 and 6 lie between 2 and 7, giving four.
:::
:::

:::exercise Overlapping records {level=2}
Two reliable pages give $2<H<7$ and $4<H<8$ for the same surface. Combine them.
:::solution
Use the stronger lower limit 4 and the stronger upper limit 7. The intersection is $4<H<7$, leaving apatite and orthoclase among the standards.
:::
:::

:::exercise No scratch seen {level=2}
Why might “no groove observed” alone fail to prove the reverse ranking?
:::solution
A failed observation may reflect equal hardness, poor visibility or a weak contact in the historical test. Positive evidence in the opposite direction is a separate claim.
:::
:::

:::exercise Choose a useful record {level=3}
A file narrows an unknown to fluorite or quartz. Archived comparisons against gypsum, orthoclase and diamond are available. Which record offers the clearest split?
:::hint
Compare where each standard sits relative to both candidates.
:::
:::solution
Orthoclase at 6 lies between 4 and 7. The two candidates predict opposite results against it. Both candidates outrank gypsum and both fall below diamond, so the other records offer little separation.
:::
:::

:::exercise A general count {level=3}
For integer limits $l<u$ drawn from the ten standards, give a formula for the surviving whole ranks. Does it count all possible minerals?
:::hint
Exclude both endpoints before counting.
:::
:::solution
The candidates run from $l+1$ through $u-1$. Their count is $u-l-1$, including zero for adjacent bounds. Several species may share a rank and others lie between ranks. The count refers only to the standard list.
:::
:::
