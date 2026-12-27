A curator finds a small green crystal labelled simply “apatite”. A second slip gives calcium and phosphorus in a five-to-three atomic ratio. A third has two handwritten entries, F 0.6 and Cl 0.1, with no units. How might these fragments of information fit together? What would still need to be checked before updating the label?

Start with a common idealised formula for calcium phosphate apatites, $\mathrm{Ca_5(PO_4)_3X}$. Here X is a position that can hold fluoride, chloride or hydroxyl. The formula fixes the number of calcium and phosphate groups in the model while leaving a choice for the channel occupant. We can test whether the two handwritten values make sense as site fractions.

## Account for the missing unit of charge

:::definition Phosphate tetrahedron
A **phosphate group** $\mathrm{PO_4^{3-}}$ contains one phosphorus surrounded by four oxygens. The phosphorus contribution of $+5$ and four oxygen contributions of $-2$ give a net formal charge of $-3$. Three such groups contain three P and twelve O atoms.
:::

:::definition Channel occupancy
Equivalent positions repeat along channels in the apatite structure. **Occupancy** here gives the fraction of those positions filled by a particular ion. A value of 0.6 for fluoride means that six out of ten positions on average carry fluoride under the full-site model.
:::

At the three ideal ends the formulae are $\mathrm{Ca_5(PO_4)_3F}$ for fluorapatite, $\mathrm{Ca_5(PO_4)_3Cl}$ for chlorapatite and $\mathrm{Ca_5(PO_4)_3OH}$ for hydroxylapatite. The last occupant contains two atoms joined in one hydroxyl group. Count it as one negative ion at one position. Its presence adds one oxygen and one hydrogen to the atom inventory.

:::theorem The one-site constraint
If the only channel occupants are $\mathrm{F^-}$, $\mathrm{Cl^-}$ and $\mathrm{OH^-}$ and the position is fully occupied, their fractions $f,c,h$ are nonnegative and satisfy $f+c+h=1$.
:::

:::proof
Five calcium ions contribute $+10$. Three phosphate groups contribute $-9$. One negative unit is still required for neutrality. Every allowed channel ion contributes exactly one negative unit, and a full position contains one ion. Thus every permitted mixture obeys the same charge and site sum.
:::

:::example Interpret the loose slip
If the two values are fractions per channel position, what does the model predict for hydroxyl?
:::solution
Subtract the measured fractions from one. The missing contribution is $1-0.6-0.1=0.3$. Ten positions would carry six F, one Cl and three OH. Fluoride leads the three. This conclusion is conditional on the interpretation of the numbers as site fractions.
:::
:::

:::widget phosphate
title: Apatite and its channels
fluorine: 6
chlorine: 1
caption: Begin at six fluoride and one chloride. Raise chloride to four and then to five. Explain the change in the hydroxyl display. Set fluoride to four and chloride to four to see a tie. Compare the row of positions with the bars for each ion.
:::

## The danger of filling a blank automatically

:::example The channel is overfilled
A page assigns six F and five Cl to ten sites. Is the missing OH count negative one?
:::solution
The arithmetic remainder is $10-6-5=-1$. A negative occupancy is physically meaningless. The recorded ions already require eleven slots. Check whether the analyses came from the same grain, whether the normalisation was consistent and whether the assumed site model applies.
:::
:::

:::example A tie at the top
A ten-position tally gives four F, four Cl and two OH. What label best preserves the observation?
:::solution
Record the three fractions, 0.40, 0.40 and 0.20, and state that the top two are tied at the recorded precision. The model has no unique leading ion. A more precise analysis with uncertainty estimates might change the ordering.
:::
:::

:::quiz
One OH occupies a channel site. What does it add to the formula?
- [x] One O and one H with combined charge of minus one
- [ ] One neutral water molecule
- [ ] Two separate channel ions
:::solution
Hydroxyl is a single charged group. A neutral water molecule would contain a second hydrogen and could not supply the missing negative charge.
:::
:::

:::example Reconcile two formula conventions
A paper gives $\mathrm{Ca_{10}(PO_4)_6F_{1.2}Cl_{0.2}(OH)_{0.6}}$. Is this a different composition from the first card?
:::solution
Every count is doubled relative to the five-calcium basis. Divide the entire formula by two, including the channel entries. The result has $f=0.60$, $c=0.10$ and $h=0.30$. Comparing only the fluorine subscript across the two conventions would be misleading.
:::
:::

:::warning A conditional remainder
The three-occupant model is a simplification of apatite chemistry. Substitution on other sites and vacancies can alter the balance. An OH value obtained by difference inherits the uncertainty of every subtracted term. Identify it as calculated and keep it separate from a direct measurement. The display identifies the leading ion only within this model.
:::

:::history Two early structures
A [crystallographic account of apatite structures](https://journals.iucr.org/e/issues/2010/09/00/wm2391/index.html) credits Náray-Szabó and Mehmel with independent determinations of fluorapatite in 1930. Compare the [fluorapatite entry](https://handbookofmineralogy.org/pdfs/fluorapatite.pdf) with the [hydroxylapatite entry](https://handbookofmineralogy.org/pdfs/hydroxylapatite.pdf) for natural examples.
:::

:::summary
- Record the number of calcium atoms used for normalisation.
- Balance the channel after the phosphate groups.
- Check the occupancy sum before ranking ions.
- Label an inferred hydroxyl amount explicitly.
:::

## Exercises

:::exercise Oxygens in phosphate {level=1 check="12"}
How many oxygens occur in three phosphate tetrahedra?
:::solution
Three groups of four give twelve.
:::
:::

:::exercise Charge before X {level=1 check="1"}
Find the signed charge of $\mathrm{Ca_5(PO_4)_3}$ without X.
:::solution
Five calcium ions give ten positive units and three phosphates give nine negative units. The result is $+1$.
:::
:::

:::exercise Two empty positions {level=1 check="2"}
Six fluoride and two chloride ions are assigned. How many hydroxyls complete ten positions?
:::solution
Subtract eight assigned positions from ten to obtain two.
:::
:::

:::exercise Total oxygen count {level=2 check="13"}
How many oxygen atoms occur in ideal $\mathrm{Ca_5(PO_4)_3OH}$?
:::solution
Twelve belong to phosphate and one to hydroxyl, giving thirteen.
:::
:::

:::exercise Normalise chloride {level=2 check="0.3"}
A ten-calcium formula lists 0.6 chloride. Find the chloride subscript on the five-calcium basis.
:::solution
Halve all counts to obtain 0.3 chloride.
:::
:::

:::exercise An unlabelled percentage {level=2}
A card states “F 3%”. Why is setting the occupancy to 0.03 premature?
:::solution
The value may be a mass percentage of the whole mineral. Recover the reporting units and normalise atom amounts to the chosen formula before assigning occupancy.
:::
:::

:::exercise Two uncertain entries {level=3}
Assume F lies between 0.50 and 0.60 and Cl between 0.15 and 0.25. Bound OH under the full-site assumption.
:::hint
Evaluate the residual at opposite corners of the allowed range.
:::
:::solution
OH is smallest when both measured fractions are largest, giving $1-0.60-0.25=0.15$. Its largest possible value is $1-0.50-0.15=0.35$.
:::
:::

:::exercise A missing site {level=3}
Suppose the tenth channel position is vacant and the other nine contain monovalent negative ions. Does the rest of the ideal formula still balance?
:::hint
Balance the whole group of ten before dividing.
:::
:::solution
Ten ideal calcium-phosphate portions require ten negative units. Nine leave a residual of $+1$ for the batch. A vacancy interpretation would need a compensating change elsewhere or a revised analysis.
:::
:::
