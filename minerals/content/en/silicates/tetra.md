On one museum label the formula of quartz ends in $\mathrm{SiO_2}$. A model next to it shows each silicon surrounded by four oxygen atoms. A visitor counts the corners twice and comes back with the same result. Is the model missing some silicon, or does the label leave out half the oxygen?

To settle the matter, follow one oxygen to see who else uses it. In a quartz framework the oxygen has a silicon neighbour on either side of the bridge it makes. Counting it in full for both silicon centres would count the same atom twice. The problem resembles the shared corners of a [[forms/cell]], although here we are sharing an atom between structural groups.

## Four corners, two kinds of oxygen

:::definition Silicate tetrahedron
A **silicate tetrahedron** has one central silicon bonded to four surrounding oxygens in the simple structures considered here. The oxygen centres define the four corners. The six edges drawn between those corners outline the geometry. They do not represent six additional oxygen–oxygen bonds.
:::

:::definition Bridging oxygen
A **bridging oxygen** joins two tetrahedral centres. A terminal or nonbridging oxygen belongs to just one tetrahedron in the counting scheme. It can still interact with cations such as magnesium or iron. The word terminal refers to the end of a silicate connection.
:::

In the simplest model silicon has formal charge $+4$ and oxygen $-2$. An isolated tetrahedral group therefore has a net charge of $+4-8=-4$. In olivine two divalent cations per silicon balance the group, as in [[chemistry/solution]]. As corners are shared, the number of oxygen atoms assigned to each centre falls. Fewer positive units are then needed elsewhere.

:::theorem One half per bridge
With $b$ bridging corners on a tetrahedron, its share of the oxygen count is $4-b/2$. For an all-silicon structure of this type the associated formal charge per silicon is $b-4$.
:::

:::proof
There are $4-b$ terminal oxygens contributing one each and $b$ bridges contributing half each. Adding gives $(4-b)+b/2$. Multiply this oxygen count by $-2$ and add the silicon contribution of $+4$. For a mixture of different local environments, average over the centres.
:::

:::example The quartz label
Use the rule to reconcile the four corners with the two oxygens per silicon.
:::solution
In a fully linked quartz framework all four corners are bridging. Each contributes half an oxygen to the silicon being counted. The tally is $4/2=2$ and the charge sum is zero. The local coordination remains four even though the bulk ratio is two.
:::
:::

:::widget tetra
title: A shared oxygen at the corner
bridges: 2
turn: 10
caption: Change the bridge count from zero to four one step at a time. For each orange corner locate a half-height bar. Keep two bridges and turn the tetrahedron. Does a change in the projected overlap alter the oxygen total? Predict which formula will need one divalent cation per silicon.
:::

## Ratios and shapes

:::example Two tetrahedra joined once
A pair of tetrahedra shares exactly one oxygen. Count distinct oxygen atoms and assign the formal group charge.
:::solution
Start with eight corners and merge one pair. Seven distinct oxygens remain. Equivalently each centre receives $4-1/2=3.5$ oxygens. The two-centre group $\mathrm{Si_2O_7}$ has net formal charge $8-14=-6$.
:::
:::

:::example A loop of six
Six tetrahedra join in a ring. Each shares a corner with its predecessor and another with its successor. Find the formula of the ring.
:::solution
Every centre has $b=2$ and receives three oxygens. Six centres give $\mathrm{Si_6O_{18}}$ with charge $-12$. An extended single chain also has two bridges at each interior centre. Its oxygen ratio is identical despite the open rather than closed path.
:::
:::

:::quiz
An analysis gives three oxygens per silicon for the structural group. What can the ratio by itself establish under this model?
- [ ] The group must form a closed ring.
- [x] The mean number of bridges per tetrahedron is two.
- [ ] The grain must be pyroxene.
:::solution
Solve $4-b/2=3$ for the average. Both a ring and a long single chain can meet that condition.
:::
:::

:::example Alternating environments
In an ideal double chain equal numbers of tetrahedra have two and three bridging corners. How many oxygens accompany four silicon centres?
:::solution
The first pair contributes $2(3)=6$ oxygen atoms. The second pair contributes $2(2.5)=5$. Together they give $\mathrm{Si_4O_{11}}$. A single tetrahedron never needs a fractional number of actual corners. The average of 2.5 bridges reflects the mixture of environments.
:::
:::

:::warning Count the intended oxygen population
A whole mineral formula may also contain hydroxyl groups or water. Aluminium may replace silicon at some tetrahedral centres. Identify the structural group and the number of tetrahedral sites before applying the ratio. The simple charge rule assumes all those sites are silicon.
:::

:::history When ratios became structural clues
The [IUCr history of mineral structures](https://www.iucr.org/what-we-do/publications/books/Fifty-Years-of-X-ray-Diffraction/mineral-structures) describes how studies between 1926 and 1930 linked silicon and oxygen proportions with the geometry of chains, rings, sheets and frameworks. See [Physical Geology](https://opentextbc.ca/physicalgeology2ed/chapter/2-4-silicate-minerals/) for illustrations of whole groups.
:::

:::summary
- Count the four local neighbours first.
- Assign one half for each bridging oxygen.
- Average across distinct sites when necessary.
- Use structural evidence to distinguish identical ratios.
:::

## Exercises

:::exercise An isolated group {level=1 check="4"}
How many oxygens per silicon occur when no corners are shared?
:::solution
All four oxygen atoms count in full, giving four.
:::
:::

:::exercise A sheet site {level=1 check="2.5"}
Find the oxygen count per silicon with three bridges.
:::solution
One terminal plus three halves gives $1+1.5=2.5$.
:::
:::

:::exercise Bridge count {level=1 check="2"}
How many bridging corners give a share of three oxygen atoms?
:::solution
Each bridge removes half from the initial count of four. Two remove one.
:::
:::

:::exercise A four-member ring {level=2 check="12"}
Four tetrahedra each connect to both neighbours around a ring. How many distinct oxygen atoms are present?
:::solution
Each centre receives three oxygen atoms, giving twelve in total.
:::
:::

:::exercise One counterion {level=2}
Why can a divalent ion balance one $\mathrm{SiO_3}$ repeat?
:::solution
The silicate part has $+4-6=-2$ units. A divalent cation supplies the required $+2$.
:::
:::

:::exercise Two sheet centres {level=2 check="5"}
Find the oxygen count assigned to two all-silicon sheet sites, each with three bridges.
:::solution
Twice 2.5 gives five, the oxygen count of a $\mathrm{Si_2O_5}$ repeat.
:::
:::

:::exercise A finite chain {level=3}
Find a formula for the oxygen count in a straight open chain of $n$ tetrahedra, joined by a single corner at each link.
:::hint
Count links between successive tetrahedra.
:::
:::solution
There are $4n$ initial corners and $n-1$ links. Each link merges two corners into one, leaving $4n-(n-1)=3n+1$ oxygens. The extra oxygen relative to $3n$ reflects the ends.
:::
:::

:::exercise One substituted centre {level=3}
A fully linked framework contains one Al and three Si with eight oxygen atoms. What charge remains for other ions to balance?
:::hint
Use the separate charges of Al and Si.
:::
:::solution
The total is $3+3(4)-8(2)=-1$. A monovalent cation can balance it, as in albite. The oxygen count remains two per tetrahedral centre even though it exceeds two per silicon.
:::
:::
