A packet of photographs contains three small yellow grains on a black background. One is an angular cube, one has a patch of purple tarnish and one looks like a flattened bead. The image has no colour standard. Fortunately, the packet also contains observation cards with streak, hardness and deformation notes. Can the cards be matched to the three candidate names?

Restrict the exercise to native gold, pyrite and chalcopyrite. This is a practical way to study the logic of identification. There are many other metallic minerals in nature. A filter that leaves only one of the three cards establishes a result within this particular comparison. It cannot certify an unknown specimen from an unrestricted collection.

## Three different questions

:::definition Sulphide
A **sulphide mineral** contains sulphur combined with a metal or other relatively electropositive element. Pyrite has the ideal formula $\mathrm{FeS_2}$. Chalcopyrite has $\mathrm{CuFeS_2}$. The additional copper is a chemical difference that can be tested independently of either grain’s yellow surface.
:::

:::definition Malleability
**Malleability** describes the capacity for permanent flattening under compression without crumbling. A brittle material tends to break with little permanent deformation. A hardness record, by contrast, concerns resistance to a surface indentation or scratch under its specified test. A hard material can still be brittle.
:::

The first filter uses archived streaks as in [[bench/streak]]. Code 1 means yellow and code 2 groups the dark greenish to brownish black results. The second filter uses three Mohs intervals. Code 1 means approximately 2.5 to 3, code 2 means 3.5 to 4 and code 3 means 6 to 6.5. The third filter uses code 1 for malleable and code 2 for brittle. Zero always means that an observation is unavailable.

:::theorem A consistent set of observations
A candidate survives when every available observation agrees with its card. With the candidate library fixed, adding one observation can preserve or reduce the number of survivors.
:::

:::proof
Each observation selects a subset of the original three names. All observations together require the intersection of their subsets. A new subset removes earlier survivors that fall outside it. A name that already failed an earlier requirement cannot be restored by satisfying the new one alone.
:::

:::example One dark streak
A grain has a greenish black streak. No hardness record survives. What can be excluded?
:::solution
Set the first code to 2 and leave the others at zero. The gold card expects yellow, so it drops out. Both sulphides remain. Variations in the shade of a dark streak overlap too much for this simplified library to separate them.
:::
:::

:::widget pyrite
title: Three brass-yellow candidates
streak: 2
hardness: 0
shape: 0
caption: Set all three controls to zero. Read the three dots below each specimen from left to right in the order streak, hardness and deformation. Select a dark streak and a brittle response. Change the hardness code through 1, 2 and 3, noting which crosses create a contradiction.
:::

## Decide which record to request

:::example Two survivors and one more clue
The dark-streaked specimen was recorded as brittle. Which of the two new observations, brittleness or a hardness near 6.3, would distinguish the candidates?
:::solution
Both sulphides are brittle, so this observation leaves two names. The hardness near 6.3 fits the pyrite interval and exceeds the chalcopyrite interval. The cube in the photograph is consistent with pyrite growth and provides a useful visual cross-check.
:::
:::

:::example An intermediate hardness
A second grain has the dark streak, Mohs hardness about 3.8 and a brittle response. How much weight should be given to purple patches?
:::solution
Codes 2, 2 and 2 select chalcopyrite. Tarnish can produce varied iridescent colours on sulphides. The purple patch is compatible with the assignment, but it may be an altered surface. The hardness distinction carries more weight within this comparison.
:::
:::

:::quiz
With the two sulphides still possible, which laboratory result would independently favour chalcopyrite?
- [ ] A dark streak on a second card
- [x] Cu and Fe in approximately equal atomic proportions in one phase
- [ ] A description of metallic lustre
:::solution
Copper and iron both enter the ideal chalcopyrite formula. The other two observations are common to both candidates.
:::
:::

:::example The inconsistent card
A third card combines a yellow streak, Mohs hardness near 6 and a malleable response. Two of three clues suit gold. Should the filter accept it?
:::solution
With codes 1, 3 and 1 the intersection is empty. The hard result conflicts with the gold card. Check for a record copied from the surrounding quartz or pyrite. Keep the conflicting result visible while the grain locations are checked. A majority vote would conceal the problem.
:::
:::

:::warning Evidence codes are deliberately coarse
Real mixtures, weathered surfaces and uncertain hardness comparisons can give results outside the displayed categories. All entries refer to supplied observations. Do not make streaks or deformation tests on actual specimens. Unknown sulphide-bearing material may contain additional phases requiring specialist assessment.
:::

:::history An unexpected sulphur pair
In 1914 structure studies revealed closely paired sulphur atoms in pyrite. The [IUCr history of inorganic structures](https://www.iucr.org/what-we-do/publications/books/Fifty-Years-of-X-ray-Diffraction/inorganic-structures) recounts the observation. The [US Geological Survey comparison](https://www.usgs.gov/faqs/what-fools-gold) and [University of Minnesota guide](https://commonminerals.esci.umn.edu/minerals-o-s/pyrite) connect the familiar name fool’s gold to several easily confused minerals.
:::

:::summary
- Start with the declared candidate list.
- Distinguish missing records from negative tests.
- Choose a property that separates the surviving cards.
- Flag contradictory results for review.
:::

## Exercises

:::exercise No record {level=1 check="3"}
How many candidates remain when all codes are zero?
:::solution
No filter has been applied. All three remain.
:::
:::

:::exercise Brittle alone {level=1 check="2"}
How many cards survive a brittle observation on its own?
:::solution
Both pyrite and chalcopyrite are brittle, giving two.
:::
:::

:::exercise The copper-bearing card {level=1}
Which ideal formula includes copper?
:::solution
Chalcopyrite, $\mathrm{CuFeS_2}$, contains both copper and iron.
:::
:::

:::exercise Resolve a partial record {level=2}
Codes are 0, 2 and 2. Identify the survivor and the missing observation.
:::solution
Hardness 3.5 to 4 and brittleness select chalcopyrite. The streak has not been reported.
:::
:::

:::exercise A contradiction {level=2 check="0"}
How many survive codes 2, 1 and 2?
:::solution
A dark streak and brittleness require a sulphide here. The softest hardness code excludes both, leaving zero.
:::
:::

:::exercise A redundant observation {level=2}
A grain has a yellow streak. Within this model, what does a recorded malleable response change?
:::solution
Only gold remains after the streak. Malleability agrees and offers a check but cannot further shrink the list.
:::
:::

:::exercise A single incorrect code {level=3}
For codes 1, 3 and 1, assume exactly one code is wrong and all observations belong to one of the three ideal cards. Which correction resolves the record?
:::hint
Try preserving each pair of observations.
:::
:::solution
Yellow and malleable both require gold. Altering either alone would leave the other incompatible with a hard sulphide. Changing hardness to code 1 gives the complete gold record.
:::
:::

:::exercise A diagnostic limit {level=3}
A fourth candidate has the same three recorded categories as pyrite. Can repeated use of these filters ever distinguish them?
:::hint
Compare their full response rows.
:::
:::solution
No. Every possible input keeps or removes both together. Seek a new observation such as phase-specific chemistry or diffraction, depending on what differs between the two structures.
:::
:::
