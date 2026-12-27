A gem collection has three deep red garnets. The catalogue calls all three “red garnet”. A modern analysis lists magnesium, iron and manganese in different proportions. The stone with the most magnesium has the least iron. How can we show these relationships without reducing each stone to a single colour or name?

Set up a triangle with one ideal composition at each vertex. A measured composition can lie anywhere inside the triangle if those three components account for the whole of the chosen site population. We will first check that assumption. A point can sit neatly inside a diagram even when an important element has been left out.

## Which garnets fit this triangle?

:::definition Garnet group
The familiar silicate **garnets** share a structural scheme often written $\mathrm{X_3Y_2(SiO_4)_3}$. The three X positions can contain divalent cations. The two Y positions in our restricted series contain aluminium. The three silicate tetrahedra are isolated from one another in the sense used in [[silicates/tetra]].
:::

:::definition Pyralspite components
The triangle uses **pyrope** with Mg at X, **almandine** with divalent Fe and **spessartine** with Mn. Each ideal end member contains three identical X cations per formula. Real garnets can carry several components. Calcium-rich grossular and iron-bearing andradite require a wider model.
:::

Check the charge account before plotting. Three isolated silicate groups contribute a total of twelve negative units. Two aluminium ions supply six positive units. Three divalent X ions supply six more. This leaves the total unchanged during any one-for-one exchange of Mg, divalent Fe and divalent Mn within the triangle.

:::theorem The geometry of a ternary plot
Let $a,b,c$ be nonnegative component fractions summing to one. The point $P=aA+bB+cC$ has a perpendicular distance from edge BC equal to fraction $a$ of the height from vertex A. The other two components follow the same rule.
:::

:::proof
Measure height from BC. Both B and C have zero height. A has the full triangle height $H$. The weighted height is therefore $aH+b(0)+c(0)=aH$. All points on a line parallel to BC have this same height. Repeat the argument with the other edges as bases.
:::

:::example A share of a remainder
The first slider assigns 30% to pyrope. The second assigns 80% of the remainder to iron. Find all three component percentages.
:::solution
After pyrope the remainder is 70%. Almandine gets $0.80(70)=56$ percentage points. Spessartine receives $70-56=14$. The three numbers sum to 100. The second slider refers only to the part left after magnesium.
:::
:::

:::widget garnets
title: Three corners of the garnet group
mg: 30
iron: 80
caption: Fix pyrope at 30% and sweep the iron slider across its range. Follow the horizontal coloured guide. Then hold the iron slider at 80% and raise pyrope to 100%. Watch where the point goes. Try changing iron while the point is at A.
:::

## Read a composition in both directions

:::example From percentages to a formula
Recover the X-site counts corresponding to the opening lab position.
:::solution
Multiply each fraction by three. Mg contributes 0.90, Fe contributes 1.68 and Mn contributes 0.42. They fill three X positions in total. Write $\mathrm{(Mg_{0.90}Fe_{1.68}Mn_{0.42})Al_2(SiO_4)_3}$ with the iron state specified as divalent.
:::
:::

:::example From a formula to the sliders
Another garnet gives Mg 1.20, Fe 0.90 and Mn 0.90. What settings reproduce the analysis?
:::solution
The X sum is three. Pyrope is $1.20/3=40\%$. Among the remaining 1.80 sites, half are Fe. Set the second slider to 50%. The resulting component percentages are 40, 30 and 30. This garnet is richer in magnesium than the opening one.
:::
:::

:::quiz
A point moves parallel to the base BC of the triangle. Which component stays fixed?
- [ ] Spessartine at C
- [ ] Almandine at B
- [x] Pyrope at A
:::solution
The height above BC stays fixed. That height divided by the full height is the fraction of A.
:::
:::

:::example Calcium hidden by normalisation
A third analysis gives Mg 0.90, Fe 1.50, Mn 0.30 and Ca 0.30 at X. Can the three-component diagram show its whole composition?
:::solution
The three plotted elements total 2.70. Calcium occupies $0.30/3=10\%$ of the X population. Renormalising the first three gives a valid projection if labelled explicitly, but it hides that ten per cent. Report the calcium separately or add a fourth component.
:::
:::

:::warning What a colour cannot establish
Red is common in garnets of several compositions. Green and orange examples also occur. Neither hue nor a position near a vertex establishes geographic origin, value or the complete mineral formula. The plot assumes the specified oxidation states and aluminium at Y. Avoid putting all measured iron into X without that check.
:::

:::history An early silicate structure
The [IUCr historical survey](https://www.iucr.org/what-we-do/publications/books/Fifty-Years-of-X-ray-Diffraction/mineral-structures) records Menzer’s 1924 determination of a garnet structure. The [GIA garnet guide](https://www.gia.edu/garnet) illustrates the wide range of colours and compositions that can occur within this family.
:::

:::summary
- Name the three end members before plotting.
- Check that the chosen sites are fully accounted for.
- Read each component from the opposite edge.
- Declare excluded components in a projection.
:::

## Exercises

:::exercise X-site total {level=1 check="3"}
How many X cations occur per ideal garnet formula in the triangle?
:::solution
The formula has three X positions.
:::
:::

:::exercise The missing component {level=1 check="30"}
A plotted garnet is 25% pyrope and 45% almandine. What percentage is spessartine?
:::solution
Subtract both from 100 to obtain 30%.
:::
:::

:::exercise At vertex C {level=1}
Which element fills the X sites at C?
:::solution
C represents the spessartine end member with manganese in all three X sites.
:::
:::

:::exercise An iron count {level=2 check="1.8"}
Find the Fe subscript in a 60% almandine composition within this model.
:::solution
Multiply the three X sites by 0.60 to get 1.8.
:::
:::

:::exercise Partial allocation {level=2 check="20"}
At 60% pyrope and an iron slider of 50%, what is the almandine percentage?
:::solution
Half of the 40% remainder gives 20%.
:::
:::

:::exercise At a pure corner {level=2}
Why does the iron slider have no effect at 100% pyrope?
:::solution
The remainder is zero. Every allocation of zero to iron and manganese gives the same point A.
:::
:::

:::exercise The centre of the diagram {level=3}
Give the ideal component fractions at the centroid. Can the sliders reproduce them exactly?
:::hint
Check the spacing of selectable percentages.
:::
:::solution
Each fraction is one third. The iron share of the remainder must be 50%, which is available. The pyrope fraction would be $33\frac{1}{3}\%$, outside the five-point steps. The displayed point can approach the centroid only approximately.
:::
:::

:::exercise An end member outside the triangle {level=3}
Grossular has formula $\mathrm{Ca_3Al_2(SiO_4)_3}$. Explain why plotting a pure grossular by renormalising Mg, Fe and Mn fails.
:::hint
Inspect the denominator before calculating any percentage.
:::
:::solution
All three selected counts vanish. Their sum is zero, so each proposed fraction would involve division by zero. The correct remedy is a diagram containing calcium as a component.
:::
:::
