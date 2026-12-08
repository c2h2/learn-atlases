Two friends each have a bottle of water of the same size. Leo has drunk $\frac{2}{3}$ of his. Nina has drunk $\frac{3}{4}$ of hers. Who has drunk more? The numbers $3$ and $4$ in Nina's fraction are bigger, but that does not settle it: we saw in [[fractions/what-is-a-fraction]] that bigger numbers can mean smaller pieces. In this lesson we learn three ways to tell which of two fractions is bigger, and how to put several fractions in order.

We use the signs $<$ ("is less than") and $>$ ("is greater than"). The open side faces the bigger number: $\frac{1}{4} < \frac{1}{2}$.

## Same denominator {#sec-same-denominator}

When two fractions have the same denominator, the pieces are the same size. Then we only need to count pieces.

::: theorem Same denominator {#thm-same-den}
If two fractions have the same denominator, the one with the bigger numerator is bigger. For example
$$
\frac{5}{8} > \frac{3}{8}.
$$
:::

::: proof
Both fractions are made of eighths, which are all the same size. Five eighths is $5$ of these pieces and three eighths is only $3$ of them. More pieces of the same size make more.
:::

::: example Ordering with the same denominator {#ex-same-den}
Put $\frac{7}{10}$, $\frac{3}{10}$, $\frac{9}{10}$ and $\frac{4}{10}$ in order, smallest first.
::: solution
All four fractions are tenths, so we order the numerators: $3, 4, 7, 9$.
$$
\frac{3}{10} < \frac{4}{10} < \frac{7}{10} < \frac{9}{10}.
$$
:::
:::

## Same numerator {#sec-same-numerator}

Now think of $\frac{3}{5}$ and $\frac{3}{8}$. Both are $3$ pieces, but the pieces are different sizes.

::: theorem Same numerator {#thm-same-num}
If two fractions have the same numerator, the one with the **smaller** denominator is bigger. For example
$$
\frac{3}{5} > \frac{3}{8}.
$$
:::

::: proof
A fifth is bigger than an eighth, because cutting a whole into $5$ equal parts makes bigger parts than cutting it into $8$ ([[fractions/what-is-a-fraction#thm-smaller]]). Three big pieces are more than three small pieces.
:::

::: widget fractionbar
fractions: 3/5; 3/8
mode: compare
caption: Three fifths and three eighths. Both have 3 pieces shaded, but which pieces are bigger? Now make the two fractions 2/3 and 3/4, the bottles of Leo and Nina. Who has drunk more?
:::

::: example Same numerator {#ex-same-num}
Which is bigger, $\frac{2}{7}$ or $\frac{2}{9}$?
::: solution
The numerators are the same, $2$. A seventh is bigger than a ninth, because $7 < 9$. So two sevenths is more than two ninths:
$$
\frac{2}{7} > \frac{2}{9}.
$$
:::
:::

::: warning Big numbers do not mean a big fraction
Is $\frac{3}{8}$ bigger than $\frac{2}{3}$, because $3$ and $8$ are bigger than $2$ and $3$? **No.** The size of a fraction depends on how the top and bottom compare, not on how big they are. Three eighths is less than half ($\frac{4}{8}$ would be half), and two thirds is more than half. So $\frac{3}{8} < \frac{2}{3}$.
:::

::: quiz
Which sign goes in the box? $\quad \frac{4}{9} \;\square\; \frac{4}{7}$
- [x] $<$
- [ ] $>$
- [ ] $=$
::: solution
The numerators are the same. Ninths are smaller than sevenths, so four ninths is less than four sevenths: $\frac{4}{9} < \frac{4}{7}$.
:::
:::

## Making the denominators the same {#sec-common}

What about $\frac{2}{3}$ and $\frac{3}{4}$, where neither the tops nor the bottoms match? We use equivalent fractions ([[fractions/equivalent-fractions]]) to cut both into pieces of the same size.

::: definition Common denominator {#def-common}
A **common denominator** of two fractions is a number that both denominators divide into exactly. Then both fractions can be written with that denominator. The smallest one is the **lowest common denominator**. For thirds and quarters, $12$ is the lowest common denominator, because $12$ is in both the $3$ and the $4$ times tables.
:::

::: theorem Comparing with a common denominator {#thm-common}
To compare two fractions, write them as equivalent fractions with a common denominator. Then the one with the bigger numerator is bigger.
:::

::: proof
Equivalent fractions are the same amount, so changing to them does not change which fraction is bigger. Once both fractions are made of the same pieces, [[#thm-same-den]] says the one with more pieces is bigger.
:::

::: example Leo and Nina {#ex-bottles}
Leo has drunk $\frac{2}{3}$ of his bottle and Nina $\frac{3}{4}$ of hers. Who has drunk more?
::: solution
A common denominator of $3$ and $4$ is $12$.

$$
\frac{2}{3} = \frac{2 \times 4}{3 \times 4} = \frac{8}{12}, \qquad \frac{3}{4} = \frac{3 \times 3}{4 \times 3} = \frac{9}{12}.
$$

$9$ twelfths is more than $8$ twelfths, so $\frac{3}{4} > \frac{2}{3}$. Nina has drunk more, by one twelfth of a bottle.
:::
:::

How do we find a common denominator? Count up in the bigger denominator until you reach a number the smaller one also divides. For $6$ and $8$: $8, 16, 24$, and $24$ is in the $6$ times table, so use $24$. Multiplying the two denominators together, $6 \times 8 = 48$, also always works, but the numbers are bigger.

::: example Ordering three fractions {#ex-order-three}
Put $\frac{1}{2}$, $\frac{3}{8}$ and $\frac{5}{12}$ in order, smallest first.
::: solution
We need a number in the $2$, $8$ and $12$ times tables. Counting in twelves: $12$ (not in the $8$ times table), $24$ (yes: $24 = 3 \times 8$). So use $24$.

$$
\frac{1}{2} = \frac{12}{24}, \qquad \frac{3}{8} = \frac{9}{24}, \qquad \frac{5}{12} = \frac{10}{24}.
$$

The numerators in order are $9, 10, 12$. So
$$
\frac{3}{8} < \frac{5}{12} < \frac{1}{2}.
$$
:::
:::

::: widget numberline
range: 0, 1
step: 1/12
format: fraction
points: 1/3; 1/2; 3/4
drag: 5/12
caption: The line is marked in twelfths, with dots at one third, one half and three quarters. Drag the point to each twelfth between one third and one half. How many are there? Which twelfth is the same as two thirds?
:::

::: example Comparing with one half {#ex-half}
Which is bigger, $\frac{5}{11}$ or $\frac{4}{7}$?
::: solution
We could use the common denominator $77$, but there is a quicker way: compare each fraction with $\frac{1}{2}$.

Half of $11$ is $5\frac{1}{2}$, and $5$ is less than that, so $\frac{5}{11}$ is a little **less** than a half.

Half of $7$ is $3\frac{1}{2}$, and $4$ is more than that, so $\frac{4}{7}$ is a little **more** than a half.

So $\frac{5}{11} < \frac{1}{2} < \frac{4}{7}$, and $\frac{4}{7}$ is bigger.
:::
:::

::: intuition How far from one whole?
Another way to compare $\frac{2}{3}$ and $\frac{3}{4}$: each is one piece short of a whole. Two thirds is one third short; three quarters is only one quarter short. A quarter is smaller than a third, so three quarters is closer to $1$ and is bigger. This trick works when both fractions are one piece short of a whole.
:::

::: quiz
Which is the biggest?
- [ ] $\frac{1}{2}$
- [ ] $\frac{3}{5}$
- [x] $\frac{7}{10}$
::: solution
With denominator $10$: $\frac{1}{2} = \frac{5}{10}$ and $\frac{3}{5} = \frac{6}{10}$. Then $\frac{7}{10}$ has the most tenths, so it is the biggest.
:::
:::

::: history Fractions with one denominator
The Babylonians, in ancient Mesopotamia about $4000$ years ago, counted in sixties. They wrote fractions as so many sixtieths, then so many sixtieths of a sixtieth. With every fraction in the same kind of pieces, comparing was a matter of comparing the counts. We still do this with time: $15$ minutes and $20$ minutes are $\frac{15}{60}$ and $\frac{20}{60}$ of an hour, and it is clear at once which is longer.
:::

::: note For parents and teachers
Before any calculating, ask children to estimate: "Is it more or less than a half? Close to $0$ or close to $1$?" This builds a feeling for the size of a fraction and catches many mistakes. The most common error is to compare the numbers on their own ("$8$ is bigger than $3$, so eighths are bigger"). Fold paper strips or use the fraction bars to settle arguments. For common denominators, children need confident times tables; listing multiples of each denominator is a good method at first.
:::

## Where this leads {#sec-leads}

Common denominators are also how we add and subtract fractions ([[fractions/adding-and-subtracting-fractions]]). Comparing fractions becomes easier still with decimals and percentages ([[decimals-and-percentages/fractions-decimals-percentages]]), and the lowest common denominator is the lowest common multiple of [[integers-and-powers/hcf-and-lcm]].

::: summary
- **Same denominator:** the bigger numerator gives the bigger fraction.
- **Same numerator:** the smaller denominator gives the bigger fraction, because the pieces are bigger.
- **Otherwise:** change both fractions to a **common denominator**, then compare the numerators.
- A common denominator is a number in both denominators' times tables.
- Comparing with $\frac{1}{2}$ is often a quick way to decide.
- Bigger numbers in a fraction do not mean a bigger fraction.
:::

## Exercises {#sec-exercises}

::: exercise {#exr-ninths level=1 check="7/9"}
Which is bigger, $\frac{5}{9}$ or $\frac{7}{9}$?
::: solution
Same denominator, so compare numerators: $7 > 5$. So $\frac{7}{9}$ is bigger.
:::
:::

::: exercise {#exr-twos level=1 check="2/5"}
Which is bigger, $\frac{2}{5}$ or $\frac{2}{7}$?
::: solution
Same numerator. Fifths are bigger than sevenths, so $\frac{2}{5}$ is bigger.
:::
:::

::: exercise {#exr-elevenths level=1 check="9/11"}
Which is the biggest: $\frac{4}{11}$, $\frac{9}{11}$ or $\frac{6}{11}$?
::: solution
All are elevenths; the biggest numerator is $9$. So $\frac{9}{11}$ is the biggest.
:::
:::

::: exercise {#exr-quarters-eighths level=2 check="3/4"}
Which is bigger, $\frac{3}{4}$ or $\frac{5}{8}$?
::: solution
$\frac{3}{4} = \frac{6}{8}$, and $\frac{6}{8} > \frac{5}{8}$. So $\frac{3}{4}$ is bigger.
:::
:::

::: exercise {#exr-thirds-eighths level=2 check="2/3"}
Which is bigger, $\frac{2}{3}$ or $\frac{5}{8}$?
::: solution
Use the common denominator $24$: $\frac{2}{3} = \frac{16}{24}$ and $\frac{5}{8} = \frac{15}{24}$. Since $16 > 15$, $\frac{2}{3}$ is bigger (by one twenty-fourth).
:::
:::

::: exercise {#exr-three-fracs level=2 check="3/5"}
Which is the biggest: $\frac{1}{2}$, $\frac{4}{7}$ or $\frac{3}{5}$?
::: solution
A common denominator of $2$, $7$ and $5$ is $70$:
$\frac{1}{2} = \frac{35}{70}$, $\frac{4}{7} = \frac{40}{70}$, $\frac{3}{5} = \frac{42}{70}$. The biggest numerator is $42$, so $\frac{3}{5}$ is the biggest.
:::
:::

::: exercise {#exr-halfway level=2 check="3/8"}
Which fraction is exactly halfway between $\frac{1}{4}$ and $\frac{1}{2}$?
::: solution
Write both in eighths: $\frac{1}{4} = \frac{2}{8}$ and $\frac{1}{2} = \frac{4}{8}$. Halfway between $2$ eighths and $4$ eighths is $3$ eighths: $\frac{3}{8}$.
:::
:::

::: exercise {#exr-between-tenths level=3 check="2/5"}
Find the only fraction with denominator $10$ that lies between $\frac{1}{3}$ and $\frac{1}{2}$. Give it in its simplest form.
::: hint
Write $\frac{1}{3}$ and $\frac{1}{2}$ with the common denominator $30$, and tenths as thirtieths too.
:::
::: solution
In thirtieths: $\frac{1}{3} = \frac{10}{30}$ and $\frac{1}{2} = \frac{15}{30}$. Tenths are $\frac{3}{30}, \frac{6}{30}, \frac{9}{30}, \frac{12}{30}, \frac{15}{30}, \dots$ The only one strictly between $10$ and $15$ thirtieths is $\frac{12}{30} = \frac{4}{10}$. In simplest form, $\frac{4}{10} = \frac{2}{5}$.
:::
:::

::: exercise {#exr-twelfths-between level=3 check="5/12"}
Which fraction with denominator $12$ lies between $\frac{1}{3}$ and $\frac{1}{2}$?
::: hint
Write $\frac{1}{3}$ and $\frac{1}{2}$ as twelfths.
:::
::: solution
$\frac{1}{3} = \frac{4}{12}$ and $\frac{1}{2} = \frac{6}{12}$. The only twelfth between them is $\frac{5}{12}$.
:::
:::
