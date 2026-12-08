At a party, each pizza is cut into $4$ equal slices. At the end, $9$ slices are left over. How much pizza is that? We could say **nine quarters**, $\frac{9}{4}$. Or we could put the slices back together: $4$ slices make one whole pizza, $8$ slices make two, and there is $1$ slice over. So it is also **two and a quarter** pizzas, $2\frac{1}{4}$. In this lesson we meet fractions bigger than one and learn to change between these two ways of writing them.

## Fractions bigger than one {#sec-bigger}

In [[fractions/what-is-a-fraction]] we saw that $\frac{4}{4}$ is one whole. Counting on in quarters, we get past $1$:
$$
\frac{1}{4},\ \frac{2}{4},\ \frac{3}{4},\ \frac{4}{4} = 1,\ \frac{5}{4},\ \frac{6}{4},\ \frac{7}{4},\ \frac{8}{4} = 2,\ \frac{9}{4},\ \dots
$$

::: definition Proper and improper fractions {#def-improper}
A **proper fraction** has a numerator smaller than its denominator, such as $\frac{3}{4}$ or $\frac{5}{8}$. It is less than $1$.

An **improper fraction** has a numerator equal to or bigger than its denominator, such as $\frac{4}{4}$, $\frac{9}{4}$ or $\frac{7}{3}$. It is $1$ or more.
:::

::: definition Mixed number {#def-mixed}
A **mixed number** is a whole number and a proper fraction written together, such as $2\frac{1}{4}$ ("two and a quarter"). It means the whole number **plus** the fraction:
$$
2\frac{1}{4} = 2 + \frac{1}{4}.
$$
:::

"Improper" does not mean wrong. Improper fractions are useful for calculating, and mixed numbers are useful for saying how much there is. We need both.

::: widget fractionbar
fractions: 9/4
caption: Nine quarters drawn as bars: two whole bars and one quarter of a third bar, two and a quarter. Use the + button on the top number and watch new bars fill up. How many quarters make 3 wholes? Switch to circles to see pizzas.
:::

::: widget numberline
range: 0, 3
step: 1/4
format: mixed
points: 9/4
drag: 7/4
caption: The line counts in quarters from 0 to 3, written as mixed numbers. The dot is at nine quarters, which is two and a quarter. Drag the point to seven quarters. Which mixed number is it?
:::

## From improper fraction to mixed number {#sec-to-mixed}

To turn $\frac{9}{4}$ into a mixed number, we ask: how many whole ones can we make from $9$ quarters? Each whole needs $4$ quarters, so we divide.

::: theorem Improper fraction to mixed number {#thm-to-mixed}
To write an improper fraction as a mixed number, divide the numerator by the denominator. The answer is the whole number, and the remainder is the new numerator, over the same denominator. For example
$$
\frac{17}{5}: \quad 17 \div 5 = 3 \text{ r } 2, \quad \text{so } \frac{17}{5} = 3\frac{2}{5}.
$$
:::

::: proof
$\frac{17}{5}$ is $17$ fifths. Every $5$ fifths make one whole. From $17$ fifths we can make $3$ wholes, which use $3 \times 5 = 15$ fifths, and $17 - 15 = 2$ fifths are left over. So $17$ fifths is $3$ wholes and $2$ fifths: $3\frac{2}{5}$. Dividing by $5$ is exactly counting the groups of $5$, with the remainder left over ([[written-methods/short-division]]).
:::

::: example Seven quarters {#ex-seven-quarters}
Write $\frac{7}{4}$ as a mixed number.
::: solution
$7 \div 4 = 1$ remainder $3$.

So $\frac{7}{4} = 1\frac{3}{4}$: one whole (four quarters) and three quarters more.
:::
:::

::: example Simplify too {#ex-simplify-mixed}
Write $\frac{22}{6}$ as a mixed number in its simplest form.
::: solution
$22 \div 6 = 3$ remainder $4$, because $3 \times 6 = 18$ and $22 - 18 = 4$. So $\frac{22}{6} = 3\frac{4}{6}$.

The fraction part simplifies: $\frac{4}{6} = \frac{2}{3}$ (divide both by $2$).

So $\frac{22}{6} = 3\frac{2}{3}$.
:::
:::

::: quiz
What is $\frac{13}{3}$ as a mixed number?
- [ ] $3\frac{1}{3}$
- [x] $4\frac{1}{3}$
- [ ] $4\frac{3}{13}$
::: solution
$13 \div 3 = 4$ remainder $1$, so $\frac{13}{3} = 4\frac{1}{3}$. Check: $4$ wholes are $12$ thirds, plus $1$ third makes $13$ thirds. ✓
:::
:::

## From mixed number to improper fraction {#sec-to-improper}

Going back, we turn the wholes into pieces and add the extra pieces.

::: theorem Mixed number to improper fraction {#thm-to-improper}
To write a mixed number as an improper fraction, multiply the whole number by the denominator and add the numerator. That is the new numerator; the denominator stays the same:
$$
w\frac{a}{b} = \frac{w \times b + a}{b}, \qquad \text{for example } 2\frac{3}{8} = \frac{2 \times 8 + 3}{8} = \frac{19}{8}.
$$ {#eq-to-improper}
:::

::: proof
Each whole is $b$ pieces of size $\frac{1}{b}$, so $w$ wholes are $w \times b$ pieces. The fraction part adds $a$ more pieces. Altogether there are $w \times b + a$ pieces, each one $\frac{1}{b}$. For $2\frac{3}{8}$: two wholes are $16$ eighths, and $3$ more make $19$ eighths.
:::

::: example Four and two thirds {#ex-four-two-thirds}
Write $4\frac{2}{3}$ as an improper fraction.
::: solution
Wholes into thirds: $4 \times 3 = 12$ thirds.

Add the $2$ thirds: $12 + 2 = 14$ thirds.

So $4\frac{2}{3} = \frac{14}{3}$. Check the other way: $14 \div 3 = 4$ r $2$, which gives $4\frac{2}{3}$. ✓
:::
:::

::: example Cups of flour {#ex-flour}
A recipe needs $2\frac{1}{2}$ cups of flour. Kai only has a half-cup measure. How many times must he fill it?
::: solution
We need the number of halves in $2\frac{1}{2}$.

$2$ wholes are $2 \times 2 = 4$ halves, and there is $1$ more half: $4 + 1 = 5$ halves.

So $2\frac{1}{2} = \frac{5}{2}$, and Kai fills the half-cup $5$ times.
:::
:::

::: warning Multiply the whole, then add
To change $3\frac{1}{4}$ into quarters, some children write $\frac{3 + 1}{4} = \frac{4}{4}$, or $\frac{3 \times 1}{4} = \frac{3}{4}$. Both are far too small: $3\frac{1}{4}$ is more than $3$! Each of the $3$ wholes is $4$ quarters, so it is $3 \times 4 + 1 = 13$ quarters: $3\frac{1}{4} = \frac{13}{4}$. A quick check: an improper fraction for a number bigger than $1$ must have a top bigger than its bottom.
:::

::: quiz
Which improper fraction equals $5\frac{1}{2}$?
- [ ] $\frac{6}{2}$
- [ ] $\frac{7}{2}$
- [x] $\frac{11}{2}$
::: solution
$5$ wholes are $5 \times 2 = 10$ halves, and $1$ more half makes $11$ halves: $5\frac{1}{2} = \frac{11}{2}$.
:::
:::

## Comparing and placing on a number line {#sec-compare}

To compare a mixed number with an improper fraction, write them the same way first. Looking at the whole numbers is often enough.

::: example Which is bigger? {#ex-compare-mixed}
Which is bigger, $\frac{11}{3}$ or $3\frac{1}{2}$?
::: solution
Change $\frac{11}{3}$ to a mixed number: $11 \div 3 = 3$ remainder $2$, so $\frac{11}{3} = 3\frac{2}{3}$.

Both numbers have $3$ wholes, so compare the fraction parts, $\frac{2}{3}$ and $\frac{1}{2}$. With the common denominator $6$: $\frac{2}{3} = \frac{4}{6}$ and $\frac{1}{2} = \frac{3}{6}$, and $\frac{4}{6}$ is more.

So $\frac{11}{3} = 3\frac{2}{3}$ is bigger than $3\frac{1}{2}$.
:::
:::

::: example Between which whole numbers? {#ex-between}
Between which two whole numbers does $\frac{27}{8}$ lie on the number line?
::: solution
$27 \div 8 = 3$ remainder $3$, so $\frac{27}{8} = 3\frac{3}{8}$.

That is more than $3$ but less than $4$. So $\frac{27}{8}$ lies between $3$ and $4$, a little less than halfway (halfway would be $3\frac{4}{8}$).
:::
:::

::: application Mixed numbers around us
Mixed numbers are everywhere in daily life. A journey takes $1\frac{1}{2}$ hours; a baby is $2\frac{1}{2}$ years old; a recipe needs $1\frac{3}{4}$ cups of milk; a plank is $2\frac{1}{4}$ metres long. People say "one and a half" much more often than "three halves", because the mixed number shows at once how many wholes there are.
:::

::: remark Whole numbers as fractions
Every whole number can be written as an improper fraction. With denominator $1$: $3 = \frac{3}{1}$. Or with any denominator you like: $3 = \frac{6}{2} = \frac{12}{4} = \frac{30}{10}$. This is handy when you add or subtract a whole number and a fraction.
:::

::: history Mixed numbers in old Indian books
Indian mathematicians, more than a thousand years ago, wrote a fraction as one number above the other, without a line. For a mixed number they wrote three numbers in a column: the whole number at the top, then the numerator, then the denominator. Our way of writing fractions grew out of this: Arab mathematicians later added the line between the numerator and the denominator.
:::

::: note For parents and teachers
Use real objects: cut several paper circles into quarters and let the child count out "nine quarters", then build whole circles from them. Children often find improper fractions strange at first ("you can't have $9$ quarters of one pizza"), so make clear that the whole is one pizza, and there are several pizzas. The two conversions are division with a remainder and multiplication then addition; practise both and check one with the other. Expect the mistakes in the warning above, and mixed numbers whose fraction part is not proper, such as $2\frac{5}{4}$, which should be $3\frac{1}{4}$.
:::

## Where this leads {#sec-leads}

Mixed numbers appear when we add fractions and the answer is bigger than one ([[fractions/adding-and-subtracting-fractions]]). To multiply or divide mixed numbers, we change them to improper fractions first ([[fractions/multiplying-fractions]], [[fractions/dividing-fractions]]). Mixed numbers also turn into decimals: $2\frac{1}{4} = 2.25$ ([[decimals-and-percentages/fractions-decimals-percentages]]).

::: summary
- A **proper fraction** is less than $1$; an **improper fraction** has a top at least as big as its bottom, and is $1$ or more.
- A **mixed number** such as $2\frac{1}{4}$ is a whole number plus a proper fraction.
- **Improper to mixed:** divide top by bottom; the answer is the whole number, the remainder the new top.
- **Mixed to improper:** whole number $\times$ denominator $+$ numerator, over the same denominator.
- Check one way of changing with the other.
- Simplify the fraction part if you can: $3\frac{4}{6} = 3\frac{2}{3}$.
:::

## Exercises {#sec-exercises}

::: exercise {#exr-nine-quarters level=1 check="9/4"}
Write $\frac{9}{4}$ as a mixed number.
::: solution
$9 \div 4 = 2$ remainder $1$, so $\frac{9}{4} = 2\frac{1}{4}$.
:::
:::

::: exercise {#exr-two-third level=1 check="7/3"}
Write $2\frac{1}{3}$ as an improper fraction.
::: solution
$2 \times 3 + 1 = 7$, so $2\frac{1}{3} = \frac{7}{3}$.
:::
:::

::: exercise {#exr-halves level=1 check="9"}
How many halves are there in $4\frac{1}{2}$?
::: solution
$4$ wholes are $4 \times 2 = 8$ halves, and one more half makes $9$ halves. So $4\frac{1}{2} = \frac{9}{2}$.
:::
:::

::: exercise {#exr-23-fifths level=2 check="23/5"}
Write $\frac{23}{5}$ as a mixed number.
::: solution
$23 \div 5 = 4$ remainder $3$, since $4 \times 5 = 20$. So $\frac{23}{5} = 4\frac{3}{5}$.
:::
:::

::: exercise {#exr-five-three-quarters level=2 check="23/4"}
Write $5\frac{3}{4}$ as an improper fraction.
::: solution
$5 \times 4 + 3 = 20 + 3 = 23$, so $5\frac{3}{4} = \frac{23}{4}$.
:::
:::

::: exercise {#exr-38-sixths level=2 check="19/3"}
Write $\frac{38}{6}$ as a mixed number in its simplest form.
::: solution
$38 \div 6 = 6$ remainder $2$, since $6 \times 6 = 36$. So $\frac{38}{6} = 6\frac{2}{6}$, and $\frac{2}{6} = \frac{1}{3}$. The answer is $6\frac{1}{3}$.
:::
:::

::: exercise {#exr-whole-between level=2 check="2"}
How many whole numbers lie between $\frac{17}{4}$ and $\frac{31}{5}$?
::: solution
$\frac{17}{4} = 4\frac{1}{4}$ and $\frac{31}{5} = 6\frac{1}{5}$. The whole numbers between them are $5$ and $6$: there are $2$.
:::
:::

::: exercise {#exr-ribbon-pieces level=3 check="15"}
A ribbon is $3\frac{3}{4}$ metres long. It is cut into pieces each a quarter of a metre long. How many pieces are there?
::: hint
How many quarters are there in $3\frac{3}{4}$?
:::
::: solution
$3\frac{3}{4} = \frac{3 \times 4 + 3}{4} = \frac{15}{4}$: fifteen quarters of a metre. So there are $15$ pieces.
:::
:::

::: exercise {#exr-mystery-mixed level=3 check="5"}
A mixed number has whole part $3$ and denominator $7$. Written as an improper fraction, its numerator is $26$. What is the numerator of its fraction part?
::: hint
How many sevenths do the $3$ wholes make?
:::
::: solution
The $3$ wholes are $3 \times 7 = 21$ sevenths. The improper fraction has $26$ sevenths, so the fraction part has $26 - 21 = 5$ sevenths. The mixed number is $3\frac{5}{7}$, and the numerator is $5$.
:::
:::
