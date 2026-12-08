Priya has saved £24. She spends $\frac{3}{8}$ of her savings on a new football. How much does the football cost? And her brother says: "I spent a quarter of my money on a book, and the book cost £5. Guess how much money I had." In this lesson we answer both kinds of question: finding a fraction **of** an amount, and finding the **whole** amount when we know a part of it. We use everything from this course, and a picture called a **bar model** that makes these problems much clearer.

## A unit fraction of an amount {#sec-unit}

You already know how to find half of a number: share it into $2$ equal parts ([[halves-and-quarters/fractions-of-amounts]]). Every unit fraction works the same way.

::: theorem A unit fraction of an amount {#thm-unit}
To find $\frac{1}{b}$ of an amount, divide the amount by $b$:
$$
\frac{1}{b} \text{ of } N = N \div b.
$$
For example $\frac{1}{5}$ of $35$ is $35 \div 5 = 7$.
:::

::: proof
$\frac{1}{b}$ means one of $b$ equal parts of the whole. Sharing the amount $N$ into $b$ equal parts is exactly dividing $N$ by $b$, and one of those parts is $N \div b$.
:::

::: widget array
mode: divide
total: 24
group: 6
maxtotal: 48
caption: 24 counters shared into groups of 6 make 4 equal groups, so one quarter of 24 is 6. Change the group size to 8: how many groups now, and what fraction of 24 is 8? Try groups of 3.
:::

::: example A fifth of the class {#ex-fifth}
A class of $30$ children votes for a trip. One fifth of them vote for the zoo. How many children is that?
::: solution
$\frac{1}{5}$ of $30$ is $30 \div 5 = 6$. So $6$ children vote for the zoo.
:::
:::

## Any fraction of an amount {#sec-any}

Now Priya's football: $\frac{3}{8}$ of £24. First find one eighth, then take three of them.

::: theorem A fraction of an amount {#thm-any}
To find $\frac{a}{b}$ of an amount, divide by the denominator, then multiply by the numerator:
$$
\frac{a}{b} \text{ of } N = (N \div b) \times a.
$$ {#eq-any}
:::

::: proof
$\frac{a}{b}$ is $a$ copies of $\frac{1}{b}$ ([[fractions/what-is-a-fraction#thm-count]]). One copy of $\frac{1}{b}$ of $N$ is $N \div b$ by [[#thm-unit]], so $a$ copies are $(N \div b) \times a$. This is the same as multiplying the amount by the fraction ([[fractions/multiplying-fractions#def-of]]): $\frac{a}{b} \times N = \frac{a \times N}{b}$, which gives the same number.
:::

::: widget fractionbar
fractions: 3/8
steppers: true
toggle: false
caption: A bar model for Priya's £24. The bar is cut into 8 equal parts, so each part is £24 ÷ 8 = £3. Three parts are shaded: 3 × £3 = £9. Change the fraction to 5/8, 1/2 and 3/4: how much is each one of £24?
:::

::: example Priya's football {#ex-football}
Priya spends $\frac{3}{8}$ of £24. How much does the football cost, and how much does she have left?
::: solution
One eighth of £24: £$24 \div 8 =$ £$3$.

Three eighths: $3 \times$ £$3 =$ £$9$. The football costs £9.

She has £$24 -$ £$9 =$ £$15$ left. (Or: she has $\frac{5}{8}$ left, and $5 \times$ £$3 =$ £$15$. ✓)
:::
:::

::: example Fractions of measures {#ex-measures}
Work out (a) $\frac{2}{3}$ of an hour, in minutes; (b) $\frac{3}{4}$ of $2$ kg, in grams.
::: solution
(a) An hour is $60$ minutes. $\frac{1}{3}$ of $60$ is $20$, so $\frac{2}{3}$ of $60$ is $2 \times 20 = 40$ minutes.

(b) $2$ kg is $2000$ g. $\frac{1}{4}$ of $2000$ is $500$, so $\frac{3}{4}$ of $2000$ is $3 \times 500 = 1500$ g.

Changing to smaller units first ($60$ minutes, $2000$ g) avoids fractions in the answer.
:::
:::

::: warning Divide by the bottom, multiply by the top
To find $\frac{3}{8}$ of $24$, divide by the **denominator** $8$ and multiply by the **numerator** $3$. Doing it the other way round, $24 \div 3 \times 8 = 64$, gives an answer bigger than $24$, which cannot be right: $\frac{3}{8}$ is less than one whole, so $\frac{3}{8}$ of $24$ must be less than $24$. Always ask whether your answer is a sensible size.
:::

::: quiz
What is $\frac{2}{5}$ of £45?
- [ ] £9
- [x] £18
- [ ] £27
::: solution
$\frac{1}{5}$ of £45 is £$45 \div 5 =$ £$9$, so $\frac{2}{5}$ is $2 \times$ £$9 =$ £$18$. (£9 is only one fifth, and £27 is three fifths.)
:::
:::

## Finding the whole from a part {#sec-whole}

Priya's brother spent a quarter of his money, and that was £5. If one quarter is £5, then all four quarters are $4 \times$ £$5 =$ £$20$. He had £20.

::: theorem The whole from a part {#thm-whole}
If $\frac{a}{b}$ of a whole amount is $P$, then one part ($\frac{1}{b}$) is $P \div a$, and the whole is
$$
\text{whole} = (P \div a) \times b.
$$ {#eq-whole}
:::

::: proof
Draw a bar model: the whole is a bar cut into $b$ equal parts, and $a$ of them together are $P$. Since those $a$ parts are equal, each one is $P \div a$. The whole bar is $b$ such parts, so it is $(P \div a) \times b$. This is dividing $P$ by the fraction: $P \div \frac{a}{b} = P \times \frac{b}{a}$ ([[fractions/dividing-fractions#thm-flip]]).
:::

::: example Girls in a class {#ex-girls}
In a class, $\frac{3}{5}$ of the children are girls. There are $18$ girls. How many children are in the class?
::: solution
Bar model: the class is $5$ equal parts, and $3$ parts are $18$ girls.

One part: $18 \div 3 = 6$ children.

The whole class, $5$ parts: $5 \times 6 = 30$ children.

Check: $\frac{3}{5}$ of $30$ is $30 \div 5 \times 3 = 18$. ✓
:::
:::

::: example Money left over {#ex-left}
Jack spends $\frac{2}{7}$ of his money and has £15 left. How much money did he have at the start?
::: solution
He spent $\frac{2}{7}$, so he has $\frac{7}{7} - \frac{2}{7} = \frac{5}{7}$ left. So $\frac{5}{7}$ of his money is £15.

One seventh: £$15 \div 5 =$ £$3$.

All of it: $7 \times$ £$3 =$ £$21$.

Check: he spent $\frac{2}{7}$ of £21, which is $2 \times$ £$3 =$ £$6$, and £$21 -$ £$6 =$ £$15$. ✓
:::
:::

::: quiz
One third of a number is $12$. What is the number?
- [ ] $4$
- [ ] $24$
- [x] $36$
::: solution
If one third is $12$, the three thirds make $3 \times 12 = 36$. ($4$ would be one third **of** $12$, a different question.)
:::
:::

::: application Sales and recipes
Shops sometimes take a fraction off the price: "$\frac{1}{3}$ off" a coat costing £60 takes off £20, so the coat costs £40. Recipes are scaled with fractions too: to make $\frac{3}{4}$ of a recipe that needs $200$ g of flour, use $\frac{3}{4}$ of $200$ g, which is $150$ g.
:::

::: history Sharing loaves in ancient Egypt
The Rhind papyrus, the Egyptian maths scroll copied by the scribe Ahmes about $3500$ years ago, begins with problems about sharing loaves of bread equally among $10$ men: $1$, $2$, $6$, $7$, $8$ and $9$ loaves. Each answer is a fraction of a loaf, written as a sum of unit fractions. For example, sharing $2$ loaves among $10$ men gives each man $\frac{1}{5}$ of a loaf.
:::

::: note For parents and teachers
The bar model is the most useful picture for these problems, so draw one every time: a long rectangle for the whole, cut into the number of equal parts given by the denominator, with the known amount written on the right parts. The same picture solves both kinds of question. Use real money and real measures at home: "What is a quarter of £20?", "Two thirds of an hour is how many minutes?" Expect children to mix up the two kinds of question and to divide by the numerator instead of the denominator; asking "Should the answer be bigger or smaller than the number we started with?" catches most mistakes.
:::

## Where this leads {#sec-leads}

A percentage is a fraction out of $100$, and finding a percentage of an amount is finding a fraction of it ([[decimals-and-percentages/percentages]]). Sharing an amount in a ratio such as $2 : 3$ uses the same bar models ([[ratio-and-proportion/sharing-in-a-ratio]]), and the "whole from a part" problems lead to the classic word problems of [[olympiad-word-problems/sum-and-multiple]].

::: summary
- $\frac{1}{b}$ of an amount: divide by $b$.
- $\frac{a}{b}$ of an amount: divide by $b$, then multiply by $a$. It is the same as $\frac{a}{b} \times$ the amount.
- Change measures to smaller units first: an hour is $60$ minutes, a kilogram $1000$ g, a metre $100$ cm.
- **Whole from a part:** if $\frac{a}{b}$ of the whole is $P$, one part is $P \div a$ and the whole is $(P \div a) \times b$.
- A **bar model** shows both kinds of problem.
- Check that the answer is a sensible size.
:::

## Exercises {#sec-exercises}

::: exercise {#exr-sixth level=1 check="7"}
Find $\frac{1}{6}$ of $42$.
::: solution
$42 \div 6 = 7$.
:::
:::

::: exercise {#exr-three-quarters level=1 check="15"}
Find $\frac{3}{4}$ of $20$.
::: solution
$\frac{1}{4}$ of $20$ is $5$, so $\frac{3}{4}$ is $3 \times 5 = 15$.
:::
:::

::: exercise {#exr-pounds level=1 check="18"}
A game costs £45. Mo has saved $\frac{2}{5}$ of the price. How many pounds has he saved?
::: solution
$\frac{1}{5}$ of £45 is £9, so $\frac{2}{5}$ is £18.
:::
:::

::: exercise {#exr-five-eighths level=2 check="40"}
Find $\frac{5}{8}$ of $64$.
::: solution
$\frac{1}{8}$ of $64$ is $8$, so $\frac{5}{8}$ is $5 \times 8 = 40$.
:::
:::

::: exercise {#exr-hour level=2 check="45"}
How many minutes are there in $\frac{3}{4}$ of an hour?
::: solution
$\frac{1}{4}$ of $60$ minutes is $15$ minutes, so $\frac{3}{4}$ is $45$ minutes.
:::
:::

::: exercise {#exr-third-number level=2 check="36"}
One third of a number is $12$. What is the number?
::: solution
Three thirds make the whole: $3 \times 12 = 36$.
:::
:::

::: exercise {#exr-marbles level=2 check="45"}
Two thirds of the marbles in a bag are blue. There are $30$ blue marbles. How many marbles are in the bag?
::: solution
$\frac{2}{3}$ is $30$, so $\frac{1}{3}$ is $30 \div 2 = 15$. The whole is $3 \times 15 = 45$ marbles.
:::
:::

::: exercise {#exr-sara level=3 check="24"}
Sara spends $\frac{1}{3}$ of her money on a book and $\frac{1}{4}$ of her money on a game. She has £10 left. How many pounds did she have at the start?
::: hint
What fraction of her money did she spend altogether? What fraction is left?
:::
::: solution
She spent $\frac{1}{3} + \frac{1}{4} = \frac{4}{12} + \frac{3}{12} = \frac{7}{12}$, so $\frac{5}{12}$ is left, and that is £10.

One twelfth: £$10 \div 5 =$ £$2$. All of it: $12 \times$ £$2 =$ £$24$.

Check: the book cost $\frac{1}{3}$ of £24 $=$ £8, the game $\frac{1}{4}$ of £24 $=$ £6, and £$24 -$ £$8 -$ £$6 =$ £$10$. ✓
:::
:::

::: exercise {#exr-bottle level=3 check="750"}
A bottle is $\frac{3}{5}$ full. It holds $450$ ml of water. How many millilitres does the bottle hold when it is full?
::: hint
Draw a bar model with $5$ equal parts, $3$ of them filled.
:::
::: solution
$3$ fifths are $450$ ml, so one fifth is $450 \div 3 = 150$ ml. The full bottle is $5 \times 150 = 750$ ml.
:::
:::
