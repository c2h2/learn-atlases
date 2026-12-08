Kim and Lee share $48$ marbles. Kim gets $3$ times as many as Lee. How many marbles does each of them get?

In the last chapter ([[olympiad-word-problems/sum-and-difference]]) the two bars differed by an extra piece. This time one bar is made of **copies** of the other. The bar model still does all the work: draw Lee's share as one bar, Kim's as three bars of the same size, and count the bars.

## Units: one equal part {#sec-units}

::: definition Unit {#def-unit}
In a bar model, a **unit** is one equal part, usually the bar for the smallest amount. "Kim has $3$ times as many as Lee" means: if Lee's share is $1$ unit, Kim's share is $3$ units.
:::

```
Lee:  [ unit ]
Kim:  [ unit ][ unit ][ unit ]          together: 48
```

Together the bars make $1 + 3 = 4$ units, and that is $48$ marbles. So one unit is $48 \div 4 = 12$. Lee gets $12$ marbles and Kim gets $3 \times 12 = 36$.

Check: $12 + 36 = 48$ ✓ and $36 = 3 \times 12$ ✓.

::: widget array
rows: 4
cols: 12
split: 1
max: 12
steppers: false
rotate: false
splitter: false
caption: $48$ marbles in $4$ equal rows of $12$. The row above the line is Lee's unit; the three rows below are Kim's $3$ units. Count the rows: $1 + 3 = 4$ units.
:::

::: definition Sum and multiple, difference and multiple {#def-sum-multiple}
In a **sum and multiple problem** we know the sum of two numbers and how many times one is the other. In a **difference and multiple problem** we know their difference and how many times one is the other.
:::

## The sum and multiple rule {#sec-sum-rule}

::: theorem The sum and multiple rule {#thm-sum-multiple}
If the bigger number is $n$ times the smaller one and their sum is $S$, then

$$
\text{smaller} = S \div (n + 1), \qquad \text{bigger} = n \times \text{smaller}.
$$ {#eq-sum-multiple}
:::

::: proof
Make the smaller number $1$ unit. The bigger number is $n$ units. Together they are $n + 1$ equal units, and those units make $S$. Sharing $S$ into $n + 1$ equal parts gives one unit, the smaller number.
:::

::: example Pencils and pens {#ex-pencils}
A box holds $35$ pencils and pens. There are $4$ times as many pencils as pens. How many pens are there?
::: solution
Pens: $1$ unit. Pencils: $4$ units. Together: $5$ units $= 35$, so $1$ unit $= 35 \div 5 = 7$.

There are $7$ pens and $4 \times 7 = 28$ pencils. Check: $7 + 28 = 35$ ✓.
:::
:::

::: quiz
Two numbers add up to $35$. The bigger one is $4$ times the smaller. What is the smaller number?
- [ ] $5$
- [x] $7$
- [ ] $8\tfrac34$
- [ ] $28$
::: solution
$1 + 4 = 5$ units make $35$, so $1$ unit $= 7$. The numbers are $7$ and $28$.
:::
:::

::: warning Count every unit
"$3$ times as many" does **not** mean "divide by $3$". The smaller amount is a unit too. Kim's $3$ units and Lee's $1$ unit make $4$ units, so we divide $48$ by $4$, not by $3$. Draw the bars and count them all.
:::

Sometimes one bar is "a number of units **and a bit more**". Cut the extra bit off first, just as in the sum and difference rule.

::: example Three times and five more {#ex-and-more}
Two numbers add up to $45$. The bigger one is $5$ more than $3$ times the smaller one. Find the two numbers.
::: solution
**Idea:** the bigger bar is $3$ units with an extra piece of $5$.

```
smaller: [ unit ]
bigger:  [ unit ][ unit ][ unit ][ 5 ]      together: 45
```

Take away the extra piece: $45 - 5 = 40$ is $4$ units. One unit is $40 \div 4 = 10$.

The smaller number is $10$, the bigger is $3 \times 10 + 5 = 35$. Check: $10 + 35 = 45$ ✓.
:::
:::

## The difference and multiple rule {#sec-diff-rule}

::: theorem The difference and multiple rule {#thm-diff-multiple}
If the bigger number is $n$ times the smaller one and their difference is $D$, then

$$
\text{smaller} = D \div (n - 1), \qquad \text{bigger} = n \times \text{smaller}.
$$ {#eq-diff-multiple}
:::

::: proof
Make the smaller number $1$ unit; the bigger number is $n$ units. Line up the bars: the bigger bar sticks out past the smaller one by $n - 1$ units. That part is the difference $D$. So $n - 1$ units make $D$, and one unit is $D \div (n - 1)$.
:::

::: example A library {#ex-library}
A library has $5$ times as many story books as poetry books. It has $120$ more story books than poetry books. How many story books are there?
::: solution
Poetry: $1$ unit. Stories: $5$ units. The stories bar sticks out by $5 - 1 = 4$ units, and that is $120$ books. So $1$ unit $= 120 \div 4 = 30$.

There are $30$ poetry books and $5 \times 30 = 150$ story books. Check: $150 - 30 = 120$ ✓.
:::
:::

::: widget numberline
range: 0, 150
step: 10
start: 0
jumps: +30; +30; +30; +30; +30
stepwise: true
points: 30
caption: The library as hops of one unit, $30$ books each. The first hop is the poetry books; all five hops together are the story books. How many hops are past the dot at $30$? Those $4$ hops are the difference, $120$.
:::

::: quiz
The difference between two numbers is $24$, and the bigger number is $3$ times the smaller. What is the bigger number?
- [ ] $8$
- [ ] $12$
- [x] $36$
- [ ] $72$
::: solution
The bigger bar sticks out by $3 - 1 = 2$ units, and that is $24$. So $1$ unit $= 12$ and the bigger number is $3 \times 12 = 36$. Check: $36 - 12 = 24$ ✓.
:::
:::

## Moving things until one is a multiple {#sec-moving}

In competition problems the "times" fact is often true only **after** something changes. The trick is to find what stays the same.

::: theorem The total does not change when things move {#thm-total}
If things are moved from one pile to another, the total of the two piles stays the same. So after the move we can still use the sum, and the sum and multiple rule.
:::

::: proof
Every thing that leaves one pile arrives in the other. Nothing is added and nothing is taken away from the two piles together, so their total is unchanged.
:::

::: example Apples between baskets {#ex-move}
Basket A has $52$ apples and basket B has $20$. How many apples must be moved from B to A so that A has $5$ times as many as B?
::: solution
**Idea:** the total, $52 + 20 = 72$, does not change ([[#thm-total]]). After the move, B is $1$ unit and A is $5$ units: $6$ units $= 72$, so $1$ unit $= 12$.

After the move B must have $12$ apples. It has $20$ now, so $20 - 12 = 8$ apples must move.

Check: A then has $52 + 8 = 60$ and B has $12$, and $60 = 5 \times 12$ ✓.
:::
:::

::: example Three children {#ex-three}
Amy has twice as many stickers as Ben, and Cat has $3$ times as many as Ben. Together they have $72$ stickers. How many has each child?
::: solution
**Idea:** use the child that the others are compared with as the unit. Ben: $1$ unit, Amy: $2$ units, Cat: $3$ units. Together $1 + 2 + 3 = 6$ units $= 72$, so $1$ unit $= 12$.

Ben has $12$, Amy $24$ and Cat $36$. Check: $12 + 24 + 36 = 72$ ✓.
:::
:::

::: history An Egyptian "aha" problem
The Rhind papyrus, an Egyptian book of maths problems copied by a scribe called Ahmes about $3{,}500$ years ago, contains problems like this: *a quantity and its seventh, added together, make $19$. What is the quantity?* That is a sum and multiple problem with a fraction: the quantity is $7$ units and its seventh is $1$ unit, so $8$ units make $19$. Ahmes guessed $7$, saw that it gave $8$ instead of $19$, and scaled his guess up. The answer is $16\tfrac58$.
:::

::: note For parents and teachers
Insist on writing "$1$ unit" next to the smallest bar before any calculation; most mistakes come from dividing by $n$ instead of $n + 1$ or $n - 1$. Cubes or paper strips cut to equal lengths make the units concrete. When the child can do the rules, mix sum and difference problems with sum and multiple problems so that they must read carefully and choose. The same units reappear in ratio work ([[decimals-and-percentages/first-ratios]]).
:::

## Where this leads {#sec-leads}

Units are the start of ratio: "Kim has $3$ times as many as Lee" is the ratio $3 : 1$, and sharing $48$ in that ratio is exactly our first problem ([[ratio-and-proportion/sharing-in-a-ratio]]). Age problems ([[olympiad-word-problems/age-problems]]) are often difference and multiple problems in disguise. In algebra, the unit becomes a letter: smaller $= x$, bigger $= 3x$, and $4x = 48$.

::: summary
- Make the smallest amount **$1$ unit**; "$n$ times as many" is $n$ units.
- Sum and multiple: $n + 1$ units make the sum, so smaller $= S \div (n + 1)$.
- Difference and multiple: $n - 1$ units make the difference, so smaller $= D \div (n - 1)$.
- If a bar is "$n$ units and a bit more", take the extra bit off first.
- When things move between piles the **total** stays the same.
- Check every answer against every fact in the story.
:::

## Exercises {#sec-exercises}

::: exercise {#exr-56 level=1 check="14"}
Two numbers add up to $56$. The bigger one is $3$ times the smaller one. What is the smaller number?
::: solution
**Idea:** $1 + 3 = 4$ units make $56$. One unit is $56 \div 4 = 14$, the smaller number. The bigger is $42$. Check: $14 + 42 = 56$ ✓.
:::
:::

::: exercise {#exr-diff-30 level=1 check="40"}
The difference between two numbers is $30$. The bigger number is $4$ times the smaller one. What is the bigger number?
::: solution
**Idea:** the bigger bar sticks out by $4 - 1 = 3$ units, which make $30$. One unit is $10$, so the bigger number is $4 \times 10 = 40$. Check: $40 - 10 = 30$ ✓.
:::
:::

::: exercise {#exr-rope level=2 check="42"}
A rope $60$ m long is cut into two pieces. The long piece is $6$ m longer than twice the short piece. How long is the long piece?
::: solution
**Idea:** the long bar is $2$ units plus $6$ m. Take the $6$ m off: $60 - 6 = 54$ m is $3$ units, so one unit is $18$ m. The short piece is $18$ m and the long piece is $2 \times 18 + 6 = 42$ m. Check: $18 + 42 = 60$ ✓.
:::
:::

::: exercise {#exr-stickers-give level=2 check="30"}
Ella has $5$ times as many stickers as Finn. If Ella gives Finn $12$ stickers, they have the same number. How many stickers does Ella have?
::: solution
**Idea:** giving $12$ makes them equal, so the difference is $2 \times 12 = 24$ (as in [[olympiad-word-problems/sum-and-difference#thm-move]]). Ella's bar sticks out by $5 - 1 = 4$ units, so $4$ units $= 24$ and $1$ unit $= 6$. Ella has $30$ and Finn $6$. Check: after the gift, $30 - 12 = 18$ and $6 + 12 = 18$ ✓.
:::
:::

::: exercise {#exr-three-numbers level=2 check="52"}
Three numbers add up to $91$. The first is twice the second and the third is $4$ times the second. What is the third number?
::: solution
**Idea:** use the second number as the unit. $2 + 1 + 4 = 7$ units make $91$, so one unit is $13$. The third number is $4 \times 13 = 52$ (the others are $26$ and $13$). Check: $26 + 13 + 52 = 91$ ✓.
:::
:::

::: exercise {#exr-add-six level=3 check="48"}
Number A is $4$ times number B. If $6$ is added to each of them, A becomes $3$ times B. What was A at the start?
::: hint
Draw B as $1$ unit, then add a piece of $6$ to both bars. Three copies of the new B bar must be as long as the new A bar.
:::
::: solution
**Idea:** compare bars after the change. New A $= 4$ units $+ 6$. Three copies of new B $= 3$ units $+ 18$. These are equal, so the extra unit in A matches $18 - 6 = 12$: one unit is $12$. So B was $12$ and A was $48$. Check: $48 + 6 = 54$, $12 + 6 = 18$, and $54 = 3 \times 18$ ✓.
:::
:::

::: exercise {#exr-baskets-twice level=3 check="21"}
Basket A has $45$ apples and basket B has $27$. How many apples must be moved from A to B so that B has twice as many as A?
::: hint
What stays the same when apples move?
:::
::: solution
**Idea:** the total $72$ does not change. After the move A is $1$ unit and B is $2$ units: $3$ units $= 72$, one unit $= 24$. A must go from $45$ down to $24$, so $45 - 24 = 21$ apples move. Check: B then has $27 + 21 = 48 = 2 \times 24$ ✓.
:::
:::

::: exercise {#exr-remainder level=3 check="63"}
Two whole numbers add up to $75$. When the bigger is divided by the smaller, the answer is $5$ remainder $3$. What is the bigger number?
::: hint
"$5$ remainder $3$" means the bigger number is $5$ copies of the smaller and $3$ more.
:::
::: solution
**Idea:** this is a sum and multiple problem with an extra piece. The bigger bar is $5$ units and $3$ more. Take the $3$ away: $72$ is $6$ units, one unit is $12$. The bigger number is $5 \times 12 + 3 = 63$. Check: $63 + 12 = 75$ ✓, and $63 \div 12 = 5$ remainder $3$ ✓.
:::
:::
