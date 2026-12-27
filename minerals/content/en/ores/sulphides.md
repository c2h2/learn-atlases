A collection record describes a 100 g piece of vein material. It contains 30 g of galena, 20 g of sphalerite and 50 g of quartz. A handwritten label calls it “30% lead, 20% zinc”. That description gives the right numbers to the wrong quantities. We can reconstruct a better label without removing a grain from the specimen.

Galena contains lead combined with sulphur. Sphalerite contains zinc combined with sulphur and often some additional iron. To begin with, assume ideal pure lead sulphide and zinc sulphide. Count all sulphur associated with these phases and keep the quartz mass as a separate entry. A final check will add every part back together.

## What a mineral name includes

:::definition Galena
**Galena** is lead sulphide, ideally $\mathrm{PbS}$. Hand-specimen records often note a metallic lead-grey surface, three perpendicular cleavage sets and high density. Its cubic fragments can resemble those of other species in outline. The combination of lustre, density and composition helps separate them.
:::

:::definition Sphalerite
**Sphalerite** is zinc sulphide, ideally $\mathrm{ZnS}$. Natural specimens can range from light yellow to dark brown or nearly black. Iron can substitute for zinc. A colour photograph gives no reliable numerical correction for that substitution. Read the measured composition where available.
:::

:::definition Gangue
**Gangue** refers to accompanying material outside the target minerals in a particular ore description. In the lab the gangue is pure quartz, which supplies none of the Pb, Zn or S counted. The term depends on the purpose of the description. It says little about the geological information the accompanying mineral may preserve.
:::

:::theorem The element fraction of a one-to-one sulphide
For a mineral MS with one metal atom of molar mass $A$ per sulphur and a sulphur molar mass of 32.06, the metal mass fraction is $A/(A+32.06)$. Its contribution to the whole sample is this fraction multiplied by the mineral mass fraction.
:::

:::proof
One mole of the sulphide contains one mole of metal and one mole of sulphur. Their masses add in the denominator. If the mineral occupies fraction $f$ of total sample mass $M$, it contributes $fM$ grams of sulphide and $fMA/(A+32.06)$ grams of metal. Dividing by $M$ recovers the whole-sample fraction.
:::

:::example Correct the lead entry
Use Pb 207.20 grams per mole. How much lead occurs in the 30 g of galena?
:::solution
The PbS molar mass is $207.20+32.06=239.26$. The lead fraction is approximately 0.8660. Multiplication gives $30(207.20/239.26)\approx25.98$ g. The balance of about 4.02 g is sulphur attached to that entry.
:::
:::

:::widget sulphides
title: Galena, sphalerite and gangue
lead: 30
zinc: 20
mass: 100
caption: Begin at 30% galena and 20% sphalerite in 100 g. Compare each mineral segment with its metal segment below. Raise the sample mass to 200 g without moving either composition control. Then set galena to 90% and explain why the element bar is withheld.
:::

## Close the mass balance

:::example The zinc and sulphur entries
Calculate the zinc contribution with Zn 65.38 grams per mole. Account for all the specimen’s sulphur.
:::solution
The ZnS molar mass is 97.44. The 20 g sphalerite portion contains $20(65.38/97.44)\approx13.42$ g of zinc and 6.58 g of sulphur. Add the 4.02 g from galena to obtain about 10.60 g sulphur. Check $25.98+13.42+10.60+50=100$ g.
:::
:::

:::example A sum over one hundred
What is wrong with 90% galena and 20% sphalerite in the same dry specimen?
:::solution
The two disjoint phase masses already total 110% of the specimen. The implied gangue is negative. Check whether one percentage was reported relative to only the sulphide fraction. A different denominator could explain how both figures entered the file.
:::
:::

:::quiz
The laboratory reports 20 volume per cent sphalerite. Can that number go directly into the sphalerite control?
- [ ] Yes, if all grains are the same size.
- [ ] Yes, for a 100 g specimen.
- [x] Only after a justified conversion to a mass fraction.
:::solution
The control requires a mass share. A volume share needs the densities and volumes of all phases for conversion.
:::
:::

:::example A changed sphalerite composition
A more detailed analysis gives only 60 mass per cent Zn in the sphalerite. Keep the 20 g mineral mass fixed. What changes?
:::solution
The corrected zinc mass is $20(0.60)=12.00$ g, about 1.42 g below the ideal estimate. The remainder now includes other elements as well as sulphur. Calling all 8 g of it sulphur would introduce a new error.
:::
:::

:::warning Contained mass and handling limits
The arithmetic estimates what an ideal specimen contains. No conclusion about recovery, suitability for use or commercial value follows. Galena is lead-bearing. The [CDC guidance on lead exposure](https://www.cdc.gov/niosh/lead/risk-factors/index.html) explains the risk from dust. Use records only and leave the specimen and any residues undisturbed.
:::

:::history Reading a mineral data sheet
The [galena](https://www.handbookofmineralogy.org/pdfs/galena.pdf) and [sphalerite](https://handbookofmineralogy.org/pdfs/sphalerite.pdf) entries in the Handbook of Mineralogy set ideal formulae beside information on natural occurrences. These records help a reader distinguish what follows from a formula from what depends on an actual locality and analysis.
:::

:::summary
- Keep mineral and element masses in separate rows.
- Multiply the mineral share by its internal metal fraction.
- Track the sulphur associated with each phase.
- Close the total with a stated gangue assumption.
:::

## Exercises

:::exercise Formula ratio {level=1 check="1"}
How many sulphur atoms accompany one Pb in ideal galena?
:::solution
PbS has one atom of each element.
:::
:::

:::exercise Remainder {level=1 check="50"}
At 30% galena and 20% sphalerite, what is the gangue percentage?
:::solution
Subtract $100-30-20=50$.
:::
:::

:::exercise Scale the mass {level=1 check="40"}
A 200 g specimen has 20% sphalerite by mass. Find its sphalerite mass in grams.
:::solution
Multiply $200(0.20)=40$ g.
:::
:::

:::exercise One mole of ZnS {level=2 check="97.44"}
Find the gram mass of one mole of ZnS under the stated convention.
:::solution
Add $65.38+32.06=97.44$ g.
:::
:::

:::exercise Same mass, different sulphur {level=2}
Which contributes more sulphur for equal mineral masses, galena or ideal sphalerite?
:::solution
Both contribute 32.06 g sulphur per mole. The lighter ZnS formula supplies more moles per gram and therefore more sulphur per gram.
:::
:::

:::exercise A second analysis {level=2 check="18"}
A 30 g natural sphalerite portion is 60% Zn by mass. Find grams of Zn.
:::solution
Multiply the measured fraction by the portion mass, $0.60(30)=18$ g.
:::
:::

:::exercise Invert an analysis {level=3}
A record gives 43.30% Pb and 13.42% Zn by mass. Estimate the ideal galena, sphalerite and quartz fractions.
:::hint
Reverse each contribution separately.
:::
:::solution
Divide each element share by the corresponding ideal metal fraction. Galena gives $0.433/0.866\approx0.50$. Sphalerite gives $0.1342/0.671\approx0.20$. Quartz occupies the remaining 30% under the stated assumptions.
:::
:::

:::exercise Hidden pyrite {level=3}
The lead and zinc match the starting card but measured total sulphur is higher. Could pyrite in the material classified as gangue explain it?
:::hint
List the elements in $\mathrm{FeS_2}$.
:::
:::solution
Yes. Replacing some quartz with pyrite would add sulphur and iron while leaving the counted Pb and Zn unchanged. The original gangue assumption would fail. Seek phase evidence and an iron analysis before choosing that explanation.
:::
:::
