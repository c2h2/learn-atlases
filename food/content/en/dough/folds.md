A pastry cook seals a flat sheet of butter inside dough. After three turns the block on the bench still looks like a plain rectangle. Slice across an ideal block and the single band of butter has become a stack of fine films. The word “turn” hides a multiplication.

## Agree on what counts as a layer {#section-1}

::: definition Lamination {#folds-1}
**Lamination** builds alternating sheets of dough and fat by folding and rolling. In our cross-section start with dough, one butter film and more dough. Count butter films along a vertical line through the interior, well away from bends and trimmed edges.
:::

::: definition Turn {#folds-2}
A **turn** divides the length into $p$ equal panels, stacks them and rolls the packet out to the chosen area again. In a letter fold $p=3$. A book fold brings two ends towards the middle and then closes the packet, giving four panels.
:::

::: example Count the first letter fold {#ex-folds-1}
How many films and dough sheets appear after stacking the three panels?
::: solution
Each panel contributes a butter film. The dough surfaces that touch at a join are counted as one sheet. A line through the packet now crosses three butter films and four sheets of dough.
:::
:::

::: theorem Multiplication rule {#folds-3}
If $L$ butter films enter a turn and none breaks, escapes or merges, $pL$ leave it. Starting from one film, $n$ identical turns give $L=p^n$. With dough on the two outside faces and one sheet between consecutive films, the dough count is $L+1$.
:::

::: proof
Suppose the incoming stack has $L+1$ dough sheets. Stacking $p$ panels gives $p(L+1)$ sheets before counting joins. The $p-1$ contacts each replace two touching dough surfaces by one sheet. Subtraction leaves $p(L+1)-(p-1)=pL+1$, exactly one more than the new butter count.
:::

::: example Three turns {#ex-folds-2}
Return to the opening rectangle. How many layers do three rounds of letter folds produce?
::: solution
The film count runs $1,3,9,27$. The last stack contains 27 butter films and 28 dough sheets. Together that gives 55 alternating bands. Say which count you mean when comparing recipes.
:::
:::

::: widget folds
folds: 3
parts: 3
butter: 3
caption: Set the number of turns to zero and advance one turn at a time. Compare three letter folds with three book folds. Above 32 films only a sample is drawn. Read the exact count in the results.
:::

## The same butter spread more thinly {#section-2}

Folding adds no butter. If the butter volume and the final sheet area are both fixed, the **sum** of the film thicknesses stays fixed. For example, spreading all the butter as a single sheet over that area might give a depth of 3 mm.

::: example A film thinner than a ruler division {#ex-folds-3}
At a summed butter thickness of 3 mm, estimate a single film after three letter folds.
::: solution
The thickness of one film is $3/27\approx0.1111$ mm. Multiply by 1,000 micrometres per millimetre to obtain about 111.1 micrometres per film. This assumes each film covers the entire final area evenly.
:::
:::

::: quiz
Keep the butter volume fixed but double the final area after the same folds. What happens to a film's mean thickness?

- [ ] It doubles
- [ ] The count doubles
- [x] It halves
::: solution
The same volume now has twice the area to cover, with the same number of films.
:::
:::

## When the arithmetic survives the oven {#section-3}

::: example A gap that spreads {#ex-folds-4}
One of nine butter films fails to cover a small central patch. A further three-panel stack brings that patch over two intact patches. How many films cross that particular line?
::: solution
The damaged panel contributes eight and its neighbours nine each. The line crosses 26 films. An undamaged line elsewhere can still cross 27. A local defect need not erase a film across the whole block.
:::
:::

::: warning
Hard, brittle butter can fracture under a rolling pin. Very soft butter can smear into the dough. During baking, expanding vapour helps separate the sheets where the layers remain distinct. A bigger theoretical count need not yield a taller pastry.
:::

::: history Mixing on an industrial scale (1961)
The Chorleywood bread process was introduced in Britain. Its intensive mixing brought attention to mechanical work as an ingredient in dough development.
:::

::: summary
- Choose a counting line away from folds.
- Multiply by the panel count for each turn.
- Keep one more dough sheet than butter films in the ideal stack.
- Divide total butter depth among films.
- Check for broken or smeared layers.
:::

## Exercises {#exercises}

::: exercise {#try-folds-1 level=1 check="1"}
How many butter films are there before any turns?
::: solution
The initial packet contains a single butter sheet, so the count is one.
:::
:::

::: exercise {#try-folds-2 level=1 check="9"}
Count butter films after two letter folds.
::: solution
Multiply $3\times3=9$.
:::
:::

::: exercise {#try-folds-3 level=1 check="17"}
Count dough sheets after two four-panel turns.
::: solution
There are $4^2=16$ butter films and one extra dough sheet, giving 17.
:::
:::

::: exercise {#try-folds-4 level=2 check="36"}
Find the film count for a three-panel, four-panel, then three-panel turn.
::: solution
Multiply the individual factors, $3\times4\times3=36$.
:::
:::

::: exercise {#try-folds-5 level=2 check="125"}
Divide 2 mm total butter depth among 16 films. Find micrometres per film.
::: solution
The total is 2,000 micrometres. Divide by 16 to get 125.
:::
:::

::: exercise {#try-folds-6 level=2 check="6"}
How many two-panel turns generate 64 films from one?
::: solution
Doubling six times gives $2^6=64$.
:::
:::

::: exercise {#try-folds-7 level=3}
Compare two book folds with four two-panel folds. Must the pastry behave identically?
::: hint
Calculate both counts before considering handling.
:::
::: solution
Both give 16 ideal films. Four rounds involve more rolling sessions. Temperature, rest and local damage can differ, so equal counts do not establish equal texture.
:::
:::

::: exercise {#try-folds-8 level=3}
A block has a total butter depth of 4 mm. A design calls for a mean film at least 50 micrometres thick. How many complete letter folds can fit?
::: hint
Find the maximum number of films first.
:::
::: solution
The limit is $4000/50=80$ films. Three folds give 27 and four give 81. Only three full turns satisfy the illustrative limit.
:::
:::
