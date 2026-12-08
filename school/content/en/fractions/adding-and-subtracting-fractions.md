Zara is baking. She puts $\frac{1}{4}$ of a cup of sugar into the bowl, and then $\frac{2}{4}$ of a cup more. How much sugar is in the bowl? One quarter and two quarters make three quarters: $\frac{3}{4}$ of a cup. Adding fractions is as natural as that when the pieces are the same size. But what if the recipe says $\frac{1}{2}$ a cup of milk and $\frac{1}{3}$ of a cup of water? In this lesson we learn to add and subtract any fractions, and mixed numbers too.

## Same denominator {#sec-same}

When the denominators are the same, the pieces are the same size, so we only count pieces.

::: theorem Adding and subtracting with the same denominator {#thm-same}
To add or subtract fractions with the same denominator, add or subtract the numerators and keep the denominator:
$$
\frac{a}{c} + \frac{b}{c} = \frac{a + b}{c}, \qquad \frac{a}{c} - \frac{b}{c} = \frac{a - b}{c}.
$$ {#eq-same}
For example $\frac{2}{7} + \frac{3}{7} = \frac{5}{7}$.
:::

::: proof
$\frac{2}{7}$ is $2$ sevenths and $\frac{3}{7}$ is $3$ sevenths. Putting them together gives $2 + 3 = 5$ sevenths, just as $2$ apples and $3$ apples make $5$ apples. The pieces are still sevenths, so the denominator stays $7$. Taking away works the same way.
:::

::: widget numberline
range: 0, 2
step: 1/5
format: fraction
start: 3/5
jumps: +4/5
stepwise: true
caption: Start at three fifths and press Next hop to jump on four fifths. Where do you land? Count the fifths: 3 + 4 = 7 fifths, which is one whole and two fifths.
:::

::: example Taking away {#ex-subtract-same}
Work out $\frac{7}{8} - \frac{3}{8}$. Give the answer in its simplest form.
::: solution
Same denominator, so subtract the numerators: $\frac{7}{8} - \frac{3}{8} = \frac{7 - 3}{8} = \frac{4}{8}$.

Simplify by dividing top and bottom by $4$: $\frac{4}{8} = \frac{1}{2}$.
:::
:::

::: example An answer bigger than one {#ex-bigger}
Work out $\frac{3}{5} + \frac{4}{5}$.
::: solution
$\frac{3}{5} + \frac{4}{5} = \frac{3 + 4}{5} = \frac{7}{5}$.

This is an improper fraction ([[fractions/mixed-numbers]]): $7 \div 5 = 1$ remainder $2$, so $\frac{7}{5} = 1\frac{2}{5}$.
:::
:::

::: warning Do not add the denominators
A very common mistake is $\frac{1}{4} + \frac{1}{4} = \frac{2}{8}$. But $\frac{2}{8}$ is the same as $\frac{1}{4}$: adding a quarter to a quarter cannot give a quarter! Two quarters are $\frac{2}{4}$, a half. The denominator tells you the **size** of the pieces, and putting pieces together does not change their size. Add the numerators only.
:::

::: quiz
What is $\frac{5}{9} + \frac{2}{9}$?
- [ ] $\frac{7}{18}$
- [x] $\frac{7}{9}$
- [ ] $\frac{10}{9}$
::: solution
The pieces are ninths: $5$ ninths and $2$ ninths make $7$ ninths. The denominator stays $9$.
:::
:::

## Different denominators {#sec-different}

To add $\frac{1}{2} + \frac{1}{3}$ we cannot count pieces, because halves and thirds are different sizes. So we first cut both into pieces of the **same** size, using equivalent fractions ([[fractions/equivalent-fractions]]) and a common denominator ([[fractions/comparing-fractions#def-common]]).

::: theorem Adding and subtracting with different denominators {#thm-different}
To add or subtract fractions with different denominators:

1. find a common denominator;
2. write each fraction as an equivalent fraction with that denominator;
3. add or subtract the numerators, keep the denominator;
4. simplify if you can, and change an improper answer to a mixed number.
:::

::: proof
Changing a fraction to an equivalent fraction does not change its size, so the total does not change. After step 2 both fractions are made of the same pieces, and then [[#thm-same]] tells us how to add or take away.
:::

::: widget fractionbar
mode: wall
fractions: 1/6
rows: 1;2;3;6
caption: A fraction wall with halves, thirds and sixths. One half is the same as 3 sixths, and one third is the same as 2 sixths. So one half and one third make 5 sixths. Tap the pieces to check.
:::

::: example A half and a third {#ex-half-third}
A recipe needs $\frac{1}{2}$ a cup of milk and $\frac{1}{3}$ of a cup of water. How much liquid is that altogether?
::: solution
The denominators are $2$ and $3$. The number $6$ is in both times tables, so use sixths.

$$
\frac{1}{2} + \frac{1}{3} = \frac{3}{6} + \frac{2}{6} = \frac{5}{6}.
$$

There is $\frac{5}{6}$ of a cup of liquid.
:::
:::

::: example Subtracting {#ex-subtract-diff}
Work out $\frac{3}{4} - \frac{1}{6}$.
::: solution
Common denominator of $4$ and $6$: counting in sixes, $6$ (not in the $4$ times table), $12$ (yes). Use $12$.

$$
\frac{3}{4} - \frac{1}{6} = \frac{9}{12} - \frac{2}{12} = \frac{7}{12}.
$$

$7$ and $12$ have no common factor except $1$, so $\frac{7}{12}$ is the answer.
:::
:::

::: example Two thirds and three quarters {#ex-thirds-quarters}
Work out $\frac{2}{3} + \frac{3}{4}$.
::: solution
Common denominator: $12$.

$$
\frac{2}{3} + \frac{3}{4} = \frac{8}{12} + \frac{9}{12} = \frac{17}{12} = 1\frac{5}{12}.
$$

Check that the size makes sense: both fractions are more than a half, so the total should be more than $1$. ✓
:::
:::

::: quiz
What is $\frac{1}{2} - \frac{1}{5}$?
- [ ] $\frac{0}{3}$
- [x] $\frac{3}{10}$
- [ ] $\frac{1}{3}$
::: solution
Use tenths: $\frac{1}{2} = \frac{5}{10}$ and $\frac{1}{5} = \frac{2}{10}$. So $\frac{5}{10} - \frac{2}{10} = \frac{3}{10}$.
:::
:::

## Mixed numbers {#sec-mixed}

::: theorem Adding mixed numbers {#thm-mixed}
To add mixed numbers, add the whole numbers and add the fractions, then put them together. If the fractions make more than $1$, carry the extra whole into the whole number:
$$
2\frac{1}{4} + 1\frac{1}{2} = (2 + 1) + \left(\frac{1}{4} + \frac{2}{4}\right) = 3\frac{3}{4}.
$$
:::

::: proof
A mixed number is a whole number plus a fraction ([[fractions/mixed-numbers#def-mixed]]). When we add several numbers, we may add them in any order. So we can add all the wholes together and all the fractions together, and then add the two results.
:::

::: example Fractions that make more than one {#ex-carry}
Work out $3\frac{2}{3} + 1\frac{1}{2}$.
::: solution
Wholes: $3 + 1 = 4$.

Fractions: $\frac{2}{3} + \frac{1}{2} = \frac{4}{6} + \frac{3}{6} = \frac{7}{6} = 1\frac{1}{6}$.

Together: $4 + 1\frac{1}{6} = 5\frac{1}{6}$.
:::
:::

When **subtracting** mixed numbers, the fraction we take away can be bigger than the fraction we have. Then we exchange a whole, as in column subtraction.

::: example Exchanging a whole {#ex-exchange}
Work out $3\frac{1}{4} - 1\frac{3}{4}$.
::: solution
We cannot take $\frac{3}{4}$ from $\frac{1}{4}$. So exchange one of the $3$ wholes for $4$ quarters:
$$
3\frac{1}{4} = 2 + \frac{4}{4} + \frac{1}{4} = 2\frac{5}{4}.
$$

Now subtract: wholes $2 - 1 = 1$, fractions $\frac{5}{4} - \frac{3}{4} = \frac{2}{4} = \frac{1}{2}$. The answer is $1\frac{1}{2}$.

Another way: use improper fractions. $3\frac{1}{4} = \frac{13}{4}$ and $1\frac{3}{4} = \frac{7}{4}$, so the difference is $\frac{6}{4} = 1\frac{2}{4} = 1\frac{1}{2}$. Both ways agree.
:::
:::

::: example Taking a fraction away from a whole number {#ex-from-whole}
A plank of wood is $3$ metres long. A builder saws off $1\frac{2}{5}$ metres. How long is the piece that is left?
::: solution
We need $3 - 1\frac{2}{5}$. There is no fraction part in $3$, so exchange one whole for fifths: $3 = 2\frac{5}{5}$.

Then wholes: $2 - 1 = 1$, and fifths: $\frac{5}{5} - \frac{2}{5} = \frac{3}{5}$.

The piece left is $1\frac{3}{5}$ metres long. Check by adding back: $1\frac{3}{5} + 1\frac{2}{5} = 2\frac{5}{5} = 3$. ✓
:::
:::

::: intuition Counting on to subtract
Subtracting is finding the difference, the gap between two numbers on a number line. For $3 - 1\frac{2}{5}$, start at $1\frac{2}{5}$ and count on: $\frac{3}{5}$ takes you to $2$, and $1$ more takes you to $3$. The gap is $1\frac{3}{5}$. This way of counting on, through the next whole number, is often the quickest way to subtract a mixed number in your head.
:::

::: application Fractions in music
In music, notes have lengths that are fractions: a half note, a quarter note (a crotchet), an eighth note (a quaver). A bar of music in four-four time holds notes that add up to one whole note. For example a half note, a quarter note and two eighth notes fill a bar, because $\frac{1}{2} + \frac{1}{4} + \frac{1}{8} + \frac{1}{8} = \frac{4}{8} + \frac{2}{8} + \frac{1}{8} + \frac{1}{8} = 1$.
:::

::: history Adding fractions in ancient China
*The Nine Chapters on the Mathematical Art*, the Chinese book of about $2000$ years ago, gives a rule for adding fractions. Multiply the numerator of each fraction by the denominators of the others, and add the results; that is the new numerator. Multiply the denominators together; that is the new denominator. Then simplify. For $\frac{1}{2} + \frac{1}{3}$ this gives $\frac{1 \times 3 + 1 \times 2}{2 \times 3} = \frac{5}{6}$: the same answer as our method, with the product of the denominators as the common denominator.
:::

::: note For parents and teachers
Start every sum with an estimate: "Is the answer more or less than a half? More than one?" Then the mistake $\frac{1}{2} + \frac{1}{3} = \frac{2}{5}$ is caught at once, because $\frac{2}{5}$ is less than the $\frac{1}{2}$ we started with. Fraction bars or folded strips make the need for a common denominator visible. Practise finding common denominators by listing multiples. In mixed-number subtraction, the improper-fraction method avoids exchanging and is a good check.
:::

## Where this leads {#sec-leads}

Next we multiply fractions ([[fractions/multiplying-fractions]]). Adding decimals is adding tenths and hundredths ([[decimals-and-percentages/calculating-with-decimals]]), and in algebra the same rules add fractions with letters in them ([[quadratics/algebraic-fractions]]).

::: summary
- **Same denominator:** add or subtract the numerators; the denominator stays the same.
- Never add the denominators: the denominator is the size of the pieces.
- **Different denominators:** change to a common denominator first, then add or subtract.
- Simplify the answer, and write an improper answer as a mixed number.
- **Mixed numbers:** add the wholes and the fractions separately; carry a whole if the fractions make more than $1$.
- When subtracting, exchange a whole for pieces if needed, or use improper fractions.
- Estimate first to catch mistakes.
:::

## Exercises {#sec-exercises}

::: exercise {#exr-ninths level=1 check="7/9"}
Work out $\frac{2}{9} + \frac{5}{9}$.
::: solution
Same denominator: $\frac{2 + 5}{9} = \frac{7}{9}$.
:::
:::

::: exercise {#exr-sixths level=1 check="2/3"}
Work out $\frac{5}{6} - \frac{1}{6}$. Give the answer in its simplest form.
::: solution
$\frac{5 - 1}{6} = \frac{4}{6}$. Divide top and bottom by $2$: $\frac{2}{3}$.
:::
:::

::: exercise {#exr-three-quarters-twice level=1 check="3/2"}
Work out $\frac{3}{4} + \frac{3}{4}$, and write the answer as a mixed number.
::: solution
$\frac{3 + 3}{4} = \frac{6}{4} = 1\frac{2}{4} = 1\frac{1}{2}$.
:::
:::

::: exercise {#exr-third-quarter level=2 check="7/12"}
Work out $\frac{1}{3} + \frac{1}{4}$.
::: solution
Common denominator $12$: $\frac{4}{12} + \frac{3}{12} = \frac{7}{12}$.
:::
:::

::: exercise {#exr-five-sixths level=2 check="7/12"}
Work out $\frac{5}{6} - \frac{1}{4}$.
::: solution
Common denominator $12$: $\frac{10}{12} - \frac{3}{12} = \frac{7}{12}$.
:::
:::

::: exercise {#exr-mixed-add level=2 check="23/6"}
Work out $2\frac{1}{3} + 1\frac{1}{2}$.
::: solution
Wholes: $2 + 1 = 3$. Fractions: $\frac{1}{3} + \frac{1}{2} = \frac{2}{6} + \frac{3}{6} = \frac{5}{6}$. Answer: $3\frac{5}{6}$.
:::
:::

::: exercise {#exr-mixed-sub level=2 check="8/5"}
Work out $4\frac{1}{5} - 2\frac{3}{5}$.
::: solution
Exchange a whole: $4\frac{1}{5} = 3\frac{6}{5}$. Then $3\frac{6}{5} - 2\frac{3}{5} = 1\frac{3}{5}$.

Check with improper fractions: $\frac{21}{5} - \frac{13}{5} = \frac{8}{5} = 1\frac{3}{5}$. ✓
:::
:::

::: exercise {#exr-jug level=3 check="5/12"}
A jug holds $1$ litre of juice. Tom pours out $\frac{1}{3}$ of a litre, then Amy pours out $\frac{1}{4}$ of a litre. How much juice is left in the jug?
::: hint
Add what was poured out, then take it away from $1 = \frac{12}{12}$.
:::
::: solution
Poured out: $\frac{1}{3} + \frac{1}{4} = \frac{4}{12} + \frac{3}{12} = \frac{7}{12}$ of a litre.

Left: $\frac{12}{12} - \frac{7}{12} = \frac{5}{12}$ of a litre.
:::
:::

::: exercise {#exr-walk level=3 check="1/16"}
Kim walks to school. She walks half of the way, then a quarter of the way, then an eighth of the way, then a sixteenth of the way. What fraction of the way is still left?
::: hint
Write all four fractions in sixteenths.
:::
::: solution
In sixteenths: $\frac{1}{2} + \frac{1}{4} + \frac{1}{8} + \frac{1}{16} = \frac{8}{16} + \frac{4}{16} + \frac{2}{16} + \frac{1}{16} = \frac{15}{16}$.

The whole way is $\frac{16}{16}$, so $\frac{16}{16} - \frac{15}{16} = \frac{1}{16}$ of the way is left. (Each step covers half of what was left before.)
:::
:::
