The analysis of two grains gives a surprising result. Both are almost entirely carbon. One shows a reflective grey surface and a stack of thin flakes. The other is a transparent crystal known for its resistance to scratching. A report that gives only the element and its abundance has lost almost everything that makes these specimens different.

The previous chapters varied composition while keeping a structural scheme. Here the same carbon atoms can be connected in two distinct ways. We will start with one central atom, follow its nearest bonds outward and ask what those connections predict about the properties of an entire crystal.

## Count strong neighbours first

:::definition Polymorphism and allotropy
**Polymorphism** is the occurrence of a substance of a given composition in more than one crystal structure. For different structural forms of a single element the term **allotropy** is used. Graphite and diamond are crystalline allotropes of carbon. Their chemical formulae can both be written C.
:::

:::definition Tetrahedral carbon
In ordinary cubic diamond each carbon forms four strong bonds directed to the corners of a tetrahedron. The angle between two of these bonds is about 109.5°. Following successive bonds leads through a continuous three-dimensional network.
:::

:::definition Trigonal planar carbon
Within one ideal graphite sheet each carbon has three strongly bonded neighbours in the same plane, separated by angles of 120°. The bonds outline hexagonal rings. Adjacent sheets are held together much more weakly. The drawing isolates one carbon and its first neighbours in a single sheet.
:::

Think of trying to separate a stack along a plane. In graphite a surface between intact sheets can avoid cutting the strong bonds within either sheet. This helps explain basal cleavage and easy sliding. In diamond the strong network extends through space. Scratch resistance can be very high even though preferred cleavage planes still exist. Recall the distinct tests in [[bench/hardness]] and [[bench/cleavage]].

:::theorem Count each bond once
In an ideal bulk network of $N$ equivalent atoms with $z$ strong nearest neighbours per atom, the number of distinct nearest-neighbour bonds is $Nz/2$.
:::

:::proof
Make a list at every atom of the bonds incident on it. There are $Nz$ entries in total. A bond between two atoms appears in both of their lists. Dividing by two removes this duplication. The argument assumes equivalent coordination throughout and ignores exposed edges.
:::

:::example A hundred carbon sites
Compare the bond counts assigned to one hundred carbon atoms in the bulk of the two ideal structures.
:::solution
Diamond contributes $100(4)/2=200$ bonds. One hundred atoms in a graphite sheet contribute $100(3)/2=150$ strong in-plane bonds. This count describes connectivity. It does not turn a bond count ratio into a hardness ratio.
:::
:::

:::widget polymorph
title: Graphite and diamond
mass: 10
turn: 5
tilt: 70
caption: Begin with the view from high above. Lower it to zero and follow the graphite neighbours as the layer turns edge-on. Rotate the model until two diamond neighbours overlap in projection. Change the common mass from 10 g to 20 g and compare both volume bars.
:::

## Density is a second kind of evidence

The lab uses representative compact crystal densities of 3.51 grams per cubic centimetre for diamond and 2.26 for graphite. These are supplied data. The drawing has arbitrary bond lengths and contains too little of either structure to calculate a cell volume. Instead use the densities to compare collections of the same number of carbon atoms.

:::example The two bars
How much space does 10 g of each compact carbon material occupy?
:::solution
Divide the common mass by each density. Diamond occupies $10/3.51\approx2.85$ cubic centimetres. Graphite occupies $10/2.26\approx4.42$ cubic centimetres. The difference of about 1.57 cubic centimetres arises with essentially the same number of atoms.
:::
:::

:::example A comparison independent of mass
What happens to the volume ratio when both sample masses are doubled?
:::solution
Each volume doubles. Their quotient stays $(m/2.26)/(m/3.51)=3.51/2.26\approx1.553$. Graphite takes about 55.3% more volume at the same mass. The reference for that percentage is the diamond volume.
:::
:::

:::quiz
A projection shows only two outer symbols beside the centre of the graphite group. What should be checked first?
- [ ] Whether carbon has become oxygen
- [ ] Whether the mass slider has removed an atom
- [x] Whether the viewing direction hides a neighbour
:::solution
A flat three-neighbour arrangement can project to a line. Tilting the view separates projected positions without changing the bonds.
:::
:::

:::example A light grey tablet
A tablet of carbon has a bulk density of 1.81 grams per cubic centimetre. Can it still consist of graphite with some empty space?
:::solution
For negligible mass in the pores, the solid volume fraction would be $1.81/2.26\approx0.80$. A tablet with about 20% pore volume could fit. This is one explanation. A density below the compact reference alone cannot identify the phase.
:::
:::

:::warning Deciding which structure is present
A carbon analysis cannot tell whether a grain is diamond, graphite or a mixture. Structure-sensitive records such as diffraction patterns can distinguish them. The simplified drawings omit distant neighbours, defects and forces between sheets. The mass control scales a calculation and represents no physical conversion process.
:::

:::history Early structure determinations
The [IUCr chronology](https://www.iucr.org/what-we-do/publications/books/Fifty-Years-of-X-ray-Diffraction/mineral-structures) lists diamond among the first structures determined in 1913 and graphite studies beginning in 1916. Compare the [Purdue account of carbon](https://chemed.chem.purdue.edu/genchem/topicreview/bp/ch10/carbon.php) for how these arrangements connect with measured properties.
:::

:::summary
- One element can build several crystal structures.
- Count strong first neighbours in space.
- Halve a bond count collected at both ends.
- Use compact densities with an explicit pore assumption.
:::

## Exercises

:::exercise Graphite’s nearest neighbours {level=1 check="3"}
How many strongly bonded neighbours surround one carbon within a perfect graphite sheet?
:::solution
Three neighbours form a planar group around the central carbon.
:::
:::

:::exercise Angles in a sheet {level=1 check="120"}
Three equally spaced bond directions fill the plane. Find the angle between neighbours in degrees.
:::solution
Divide $360^\circ$ by three to obtain $120^\circ$.
:::
:::

:::exercise One formula {level=1}
Why can both materials carry the symbol C?
:::solution
The symbol identifies the element. A separate structural description specifies the allotrope.
:::
:::

:::exercise Diamond bond count {level=2 check="40"}
How many bonds are assigned to twenty four-coordinate carbon sites in an extended ideal network?
:::solution
There are eighty bond ends. Pairing the ends gives forty bonds.
:::
:::

:::exercise A graphite volume {level=2 check="5"}
What volume in cubic centimetres does 11.30 g of ideal graphite occupy at the stated density?
:::solution
Divide $11.30/2.26=5$ cubic centimetres.
:::
:::

:::exercise Same volume {level=2}
Two compact samples occupy one cubic centimetre each. Which contains more carbon atoms?
:::solution
Diamond contains 3.51 g compared with 2.26 g of graphite. For the same isotopic composition the heavier sample has more carbon atoms.
:::
:::

:::exercise Different percentage bases {level=3}
If equal-mass graphite occupies about 55.3% more volume than diamond, does diamond occupy 55.3% less volume than graphite?
:::hint
Divide the volume difference by the new reference volume.
:::
:::solution
No. Relative to graphite the reduction is $1-2.26/3.51$, approximately 35.6%. Changing the reference changes the denominator.
:::
:::

:::exercise A two-phase carbon grain {level=3}
Equal compact volumes of graphite and diamond occur in one model grain without pores. Find its mean density. Could a porous diamond aggregate give the same value?
:::hint
Compare mass per unit bulk volume for each model.
:::
:::solution
The volume average is $(2.26+3.51)/2=2.885$ grams per cubic centimetre. A diamond aggregate with solid fraction $2.885/3.51\approx0.822$ also fits if pores have negligible mass. Density alone leaves the two cases unresolved.
:::
:::
