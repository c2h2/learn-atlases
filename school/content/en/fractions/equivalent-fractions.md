Ella cuts her pizza into $2$ equal halves and eats one: $\frac{1}{2}$ of the pizza. Her brother cuts the same size of pizza into $4$ quarters and eats two: $\frac{2}{4}$. Their friend cuts hers into $8$ eighths and eats four: $\frac{4}{8}$. Who ate the most? Put the pieces side by side and you will see they all ate exactly the same amount. In this lesson we learn why different fractions can name the same amount, how to find them, and how to write a fraction in the simplest way.

## Same amount, different names {#sec-same}

::: definition Equivalent fractions {#def-equivalent}
Two fractions are **equivalent** if they stand for the same amount, the same part of a whole. Equivalent fractions are equal, so we write
$$
\frac{1}{2} = \frac{2}{4} = \frac{4}{8}.
$$
On a number line, equivalent fractions are at exactly the same point.
:::

A good way to see equivalent fractions is a **fraction wall**. Each row is one whole bar, cut into halves, thirds, quarters and so on. Pieces that end in the same place make equivalent fractions.

::: widget fractionbar
mode: wall
fractions: 1/2
caption: The fraction wall. Each row is one whole. Tap a piece to light up every fraction equal to it. Start with one half: how many quarters, sixths, eighths, tenths and twelfths fit exactly under it? Then try one third and two thirds.
:::

::: example Reading the fraction wall {#ex-wall}
Use the fraction wall to find three fractions equivalent to $\frac{1}{3}$.
::: solution
The piece $\frac{1}{3}$ ends at the same place as:

- $2$ sixths, so $\frac{1}{3} = \frac{2}{6}$;
- $3$ ninths, so $\frac{1}{3} = \frac{3}{9}$;
- $4$ twelfths, so $\frac{1}{3} = \frac{4}{12}$.

So $\frac{1}{3} = \frac{2}{6} = \frac{3}{9} = \frac{4}{12}$. Look at the pattern: the top and bottom are both multiplied by $2$, then by $3$, then by $4$.
:::
:::

::: widget numberline
range: 0, 1
step: 1/8
format: fraction
points: 1/2; 3/4
drag: 2/8
caption: The line is marked in eighths. The dots are at one half and three quarters. Which eighth is at the same place as one half? Which eighth is at three quarters? Drag the point to find one quarter.
:::

## Making equivalent fractions {#sec-multiply}

The pattern in [[#ex-wall]] works every time.

::: theorem Multiplying top and bottom {#thm-multiply}
If you multiply the numerator and the denominator of a fraction by the **same** whole number (not $0$), you get an equivalent fraction:
$$
\frac{a}{b} = \frac{a \times k}{b \times k}.
$$ {#eq-multiply}
For example $\frac{3}{4} = \frac{3 \times 2}{4 \times 2} = \frac{6}{8}$.
:::

::: proof
Take a bar showing $\frac{3}{4}$: $4$ equal parts, $3$ shaded. Now cut **every** part into $2$ equal smaller pieces. The shaded amount does not change, because we only drew more lines. But now there are $4 \times 2 = 8$ pieces altogether, and $3 \times 2 = 6$ of them are shaded. So $\frac{3}{4} = \frac{6}{8}$. Cutting every part into $k$ pieces multiplies both numbers by $k$ in the same way.
:::

::: example A missing number {#ex-missing}
Find the missing number: $\frac{3}{4} = \frac{?}{20}$.
::: solution
The denominator went from $4$ to $20$. Since $4 \times 5 = 20$, it was multiplied by $5$.

The numerator must be multiplied by $5$ too: $3 \times 5 = 15$.

So $\frac{3}{4} = \frac{15}{20}$.
:::
:::

::: example Missing number on the bottom {#ex-missing-bottom}
Find the missing number: $\frac{2}{5} = \frac{6}{?}$.
::: solution
The numerator went from $2$ to $6$: it was multiplied by $3$.

So the denominator is multiplied by $3$: $5 \times 3 = 15$.

$\frac{2}{5} = \frac{6}{15}$.
:::
:::

::: warning Adding does not work
Some children add the same number to the top and the bottom: "$\frac{1}{2}$, add $1$ to both, gives $\frac{2}{3}$." But $\frac{2}{3}$ is **not** equal to $\frac{1}{2}$: on the fraction wall, two thirds is clearly longer than one half. Only **multiplying** (or dividing) the top and the bottom by the same number gives an equivalent fraction.
:::

::: quiz
Which fraction is equivalent to $\frac{2}{3}$?
- [ ] $\frac{3}{4}$
- [ ] $\frac{4}{9}$
- [x] $\frac{8}{12}$
::: solution
$\frac{2}{3} = \frac{2 \times 4}{3 \times 4} = \frac{8}{12}$. The fraction $\frac{3}{4}$ comes from adding $1$ to top and bottom, which does not work, and $\frac{4}{9}$ multiplies the top by $2$ but the bottom by $3$.
:::
:::

## Simplifying fractions {#sec-simplify}

We can also go the other way, from $\frac{6}{8}$ back to $\frac{3}{4}$. This is called **simplifying** the fraction. A simpler fraction uses smaller numbers, so it is easier to picture and to calculate with.

::: theorem Dividing top and bottom {#thm-divide}
If the numerator and the denominator can both be divided exactly by the same whole number, dividing both by it gives an equivalent fraction:
$$
\frac{a}{b} = \frac{a \div k}{b \div k}.
$$
For example $\frac{6}{8} = \frac{6 \div 2}{8 \div 2} = \frac{3}{4}$.
:::

::: proof
This is [[#thm-multiply]] backwards. Since $\frac{3}{4} = \frac{6}{8}$ by multiplying by $2$, reading it the other way round gives $\frac{6}{8} = \frac{3}{4}$. In pictures: in a bar of $8$ equal pieces with $6$ shaded, glue the pieces together in pairs. Now there are $4$ bigger pieces and $3$ of them are shaded, and the shaded amount has not changed.
:::

A number that divides exactly into both the numerator and the denominator is a **common factor** of them ([[factors-and-primes/factors]]).

::: definition Simplest form {#def-simplest}
A fraction is in its **simplest form** (or **lowest terms**) when the numerator and the denominator have no common factor except $1$. For example $\frac{3}{4}$ and $\frac{2}{5}$ are in simplest form, but $\frac{6}{8}$ is not, because $6$ and $8$ can both be divided by $2$.
:::

::: example Simplifying step by step {#ex-simplify}
Write $\frac{24}{36}$ in its simplest form.
::: solution
Both numbers are even, so divide both by $2$: $\frac{24}{36} = \frac{12}{18}$.

Both are even again: $\frac{12}{18} = \frac{6}{9}$.

$6$ and $9$ are both in the $3$ times table: $\frac{6}{9} = \frac{2}{3}$.

$2$ and $3$ have no common factor except $1$, so we stop: $\frac{24}{36} = \frac{2}{3}$.

A quicker way: $12$ is the biggest number that divides both $24$ and $36$, and $\frac{24 \div 12}{36 \div 12} = \frac{2}{3}$. Both ways give the same answer.
:::
:::

::: example A fraction of a class {#ex-class}
In a class of $30$ children, $18$ have a pet. What fraction of the class has a pet? Give your answer in its simplest form.
::: solution
The fraction is $\frac{18}{30}$.

Both numbers divide by $6$: $18 \div 6 = 3$ and $30 \div 6 = 5$.

So $\frac{18}{30} = \frac{3}{5}$: three fifths of the class has a pet.
:::
:::

::: quiz
What is $\frac{15}{20}$ in its simplest form?
- [x] $\frac{3}{4}$
- [ ] $\frac{5}{10}$
- [ ] $\frac{3}{5}$
::: solution
Both $15$ and $20$ divide by $5$: $\frac{15 \div 5}{20 \div 5} = \frac{3}{4}$. The numbers $3$ and $4$ have no common factor except $1$, so this is the simplest form.
:::
:::

::: intuition One fraction, many names
Think of $\frac{1}{2}$, $\frac{2}{4}$, $\frac{3}{6}$, $\frac{50}{100}$ as different names for one number, like one person can be called "Elizabeth", "Liz" and "Beth". The simplest form is the shortest name. Every fraction has infinitely many equivalent fractions, because you can multiply the top and bottom by $2, 3, 4, 5, \dots$ for ever.
:::

::: history Simplifying in ancient China
*The Nine Chapters on the Mathematical Art*, a Chinese book put together about $2000$ years ago, explains how to simplify a fraction. If the numbers cannot both be halved, take the smaller number away from the bigger one again and again until the two numbers are the same; that number divides both of them. For $\frac{49}{91}$: $91 - 49 = 42$, $49 - 42 = 7$, then $42 - 7 - 7 - 7 - 7 - 7 = 7$. Dividing by $7$ gives $\frac{7}{13}$.
:::

::: note For parents and teachers
Paper strips are the best tool: fold one strip into halves, one into quarters, one into eighths, and lay them under each other to make a fraction wall. When simplifying, children do not need the biggest common factor at once; dividing by $2$, $3$ or $5$ several times is fine, as long as they keep going until no common factor is left. Watch for the "add the same number" mistake, and for children who change only the top or only the bottom. Equivalent fractions are needed for comparing, adding and subtracting fractions in the next chapters, so this is a chapter to practise well.
:::

## Where this leads {#sec-leads}

Equivalent fractions are the key tool for comparing fractions ([[fractions/comparing-fractions]]) and for adding fractions with different denominators ([[fractions/adding-and-subtracting-fractions]]). Fractions with denominator $100$ are percentages ([[decimals-and-percentages/percentages]]), and simplifying a ratio works in the same way as simplifying a fraction ([[ratio-and-proportion/ratio]]).

::: summary
- **Equivalent fractions** name the same amount, such as $\frac{1}{2} = \frac{2}{4} = \frac{4}{8}$.
- On a fraction wall or a number line, equivalent fractions end at the same place.
- Multiplying the numerator and the denominator by the same number gives an equivalent fraction.
- Dividing both by the same number also gives an equivalent fraction: this is **simplifying**.
- A fraction is in **simplest form** when the top and bottom have no common factor except $1$.
- Adding the same number to the top and the bottom does **not** give an equivalent fraction.
:::

## Exercises {#sec-exercises}

::: exercise {#exr-third level=1 check="4"}
Find the missing number: $\frac{1}{3} = \frac{?}{12}$.
::: solution
$3 \times 4 = 12$, so multiply the top by $4$ as well: $1 \times 4 = 4$. So $\frac{1}{3} = \frac{4}{12}$.
:::
:::

::: exercise {#exr-bottom level=1 check="20"}
Find the missing number: $\frac{3}{5} = \frac{12}{?}$.
::: solution
$3 \times 4 = 12$, so multiply the bottom by $4$ too: $5 \times 4 = 20$. So $\frac{3}{5} = \frac{12}{20}$.
:::
:::

::: exercise {#exr-six-eighths level=1 check="3/4"}
Write $\frac{6}{8}$ in its simplest form.
::: solution
Divide both by $2$: $\frac{6}{8} = \frac{3}{4}$. The numbers $3$ and $4$ have no common factor except $1$.
:::
:::

::: exercise {#exr-fifteen level=2 check="3/5"}
Write $\frac{15}{25}$ in its simplest form.
::: solution
Divide both by $5$: $\frac{15 \div 5}{25 \div 5} = \frac{3}{5}$.
:::
:::

::: exercise {#exr-forty-two level=2 check="3/4"}
Write $\frac{42}{56}$ in its simplest form.
::: solution
Divide both by $2$: $\frac{21}{28}$. Divide both by $7$: $\frac{3}{4}$. (Or divide by $14$ at once.) So $\frac{42}{56} = \frac{3}{4}$.
:::
:::

::: exercise {#exr-odd-one level=2 check="10/16"}
Which of these is **not** equivalent to $\frac{2}{3}$: $\frac{4}{6}$, $\frac{6}{9}$, $\frac{10}{16}$, $\frac{8}{12}$?
::: solution
$\frac{4}{6}$, $\frac{6}{9}$ and $\frac{8}{12}$ come from multiplying $2$ and $3$ by $2$, $3$ and $4$. For $\frac{10}{16}$, the top is $2 \times 5$ but the bottom is not $3 \times 5 = 15$. So $\frac{10}{16}$ is not equivalent to $\frac{2}{3}$. (It simplifies to $\frac{5}{8}$.)
:::
:::

::: exercise {#exr-minutes level=2 check="1/4"}
What fraction of an hour is $15$ minutes? Give your answer in its simplest form.
::: solution
An hour has $60$ minutes, so $15$ minutes is $\frac{15}{60}$ of an hour. Divide both by $15$: $\frac{15}{60} = \frac{1}{4}$. It is a quarter of an hour.
:::
:::

::: exercise {#exr-sum-28 level=3 check="16"}
A fraction is equivalent to $\frac{3}{4}$, and its numerator and denominator add up to $28$. What is its denominator?
::: hint
List fractions equivalent to $\frac{3}{4}$: $\frac{6}{8}$, $\frac{9}{12}$, … and add the top and bottom of each.
:::
::: solution
For $\frac{3}{4}$ the top and bottom add to $7$. For $\frac{6}{8}$ they add to $14$, for $\frac{9}{12}$ to $21$, for $\frac{12}{16}$ to $28$. Each time we multiply by one more, the total goes up by $7$, and $28 = 4 \times 7$. So the fraction is $\frac{12}{16}$, with denominator $16$.
:::
:::

::: exercise {#exr-count-halves level=3 check="11"}
How many fractions equivalent to $\frac{1}{2}$ have a denominator from $10$ to $30$ (including $10$ and $30$)?
::: hint
A fraction equal to $\frac{1}{2}$ has a denominator that is double its numerator. Which denominators can it have?
:::
::: solution
A fraction equal to $\frac{1}{2}$ is $\frac{k}{2k}$, so its denominator is even. The even numbers from $10$ to $30$ are $10, 12, 14, \dots, 30$. From $10$ to $30$ is $20$, which is $10$ steps of $2$, so there are $10 + 1 = 11$ of them: $\frac{5}{10}, \frac{6}{12}, \dots, \frac{15}{30}$.
:::
:::
