A bottle of orange squash says: "Mix $1$ part squash with $4$ parts water." It does not say how much to make. One glass, a jug or a bucket for a sports day — the instruction works for all of them, because it does not describe an amount. It describes a **comparison**: however much squash you use, you use four times as much water. That comparison is a ratio, written $1 : 4$.

You met ratios as "for every" in [[decimals-and-percentages/first-ratios]]. In this lesson you will make the idea precise: what a ratio means, when two ratios say the same thing, how to write a ratio in its simplest form, how ratios are connected to fractions, and how unit ratios help you compare.

## What a ratio is {#sec-ratio}

::: definition Ratio {#def-ratio}
The **ratio** $a : b$ (read "$a$ to $b$") compares two quantities of the same kind: for every $a$ of the first, there are $b$ of the second. The numbers $a$ and $b$ are the **parts** (or terms) of the ratio. A ratio can compare three or more quantities in the same way, as in $a : b : c$.
:::

A bag holds $6$ red marbles and $10$ blue marbles. The ratio of red to blue is $6 : 10$, and the ratio of blue to red is $10 : 6$. **Order matters**: the first number belongs to the first thing named.

A ratio says nothing about the total. A bag with $3$ red and $5$ blue marbles, or one with $30$ red and $50$ blue, has the same mix as our bag — in each case there are $3$ red marbles for every $5$ blue ones. In the language of the next section, $6 : 10$, $3 : 5$ and $30 : 50$ are **equivalent**.

::: widget chart
data: red=6; blue=10
type: pie
switch: true
edit: true
title: Red and blue marbles
caption: The bag has red and blue marbles in the ratio $6 : 10$. Use the steppers to try $3$ and $5$, then $9$ and $15$: the pie chart does not change, because all three ratios describe the same mix. Now try $6$ and $9$ — a different ratio, a different picture.
:::

## Equivalent ratios and simplest form {#sec-simplify}

::: theorem Equivalent ratios {#thm-equivalent}
Multiplying or dividing every part of a ratio by the same number (not zero) gives an **equivalent** ratio — one that describes the same comparison:

$$
a : b = ka : kb \qquad (k \neq 0).
$$ {#eq-equivalent}
:::

::: proof
Think of the ratio $a : b$ as groups: each group contains $a$ of the first thing and $b$ of the second. If there are $k$ such groups, there are $ka$ of the first thing and $kb$ of the second, and it is still true that for every $a$ of the first there are $b$ of the second. So $ka : kb$ describes the same mix as $a : b$. Dividing by $k$ is the same as multiplying by $\frac{1}{k}$, so it also gives an equivalent ratio. Another way to say it: $\frac{ka}{kb} = \frac{a}{b}$, because $k$ cancels — the first quantity is the same multiple of the second in both ratios.
:::

This is the same rule as for equivalent fractions in [[fractions/equivalent-fractions]], and it is used in the same way: to make the numbers as small as possible.

::: definition Simplest form {#def-simplest}
A ratio of whole numbers is in its **simplest form** when its parts have no common factor other than $1$. To simplify a ratio, divide every part by the highest common factor (HCF) of the parts.
:::

You can divide in one step by the HCF (see [[integers-and-powers/hcf-and-lcm]]) or in several steps by any common factor you spot; the result is the same.

::: example Simplifying ratios of whole numbers {#ex-simplify}
Write each ratio in its simplest form: (a) $24 : 36$; (b) $35 : 14$; (c) $12 : 18 : 30$.
::: solution
(a) The HCF of $24$ and $36$ is $12$. Dividing both parts by $12$: $24 : 36 = 2 : 3$. (In steps: $24 : 36 = 12 : 18 = 6 : 9 = 2 : 3$.)

(b) The HCF of $35$ and $14$ is $7$, so $35 : 14 = 5 : 2$. The first part is bigger, and it stays bigger: the order is kept.

(c) All three parts must be divided by the same number. The HCF of $12$, $18$ and $30$ is $6$, so $12 : 18 : 30 = 2 : 3 : 5$.
:::
:::

A ratio compares quantities **of the same kind** measured in the **same unit**. If the units differ, convert first; then the units cancel and the ratio is just numbers.

::: example Units, decimals and fractions {#ex-units}
Write each ratio in its simplest form using whole numbers.

(a) $40$ cm $: 2$ m.

(b) $1.5 : 2.5$.

(c) $\frac12 : \frac23$.

(d) $45$ minutes $: 2$ hours.
::: solution
(a) $2$ m $= 200$ cm, so the ratio is $40 : 200$. Dividing by $40$ gives $1 : 5$.

(b) Multiply both parts by $10$ to clear the decimals: $15 : 25$. Dividing by $5$ gives $3 : 5$.

(c) Multiply both parts by $6$, a common multiple of the denominators $2$ and $3$: $\frac12 \times 6 = 3$ and $\frac23 \times 6 = 4$. So $\frac12 : \frac23 = 3 : 4$.

(d) $2$ hours $= 120$ minutes, so the ratio is $45 : 120$. The HCF is $15$, giving $3 : 8$.
:::
:::

::: warning Same units, same order
"$40$ cm to $2$ m" is not $40 : 2 = 20 : 1$. That would say the first length is twenty times the second, when really it is one fifth of it. Always convert to the same unit before simplifying. And keep the order of the question: the ratio of blue to red marbles is $10 : 6 = 5 : 3$, not $3 : 5$.
:::

::: quiz
Which ratio is **not** equivalent to $4 : 6$?
- [ ] $2 : 3$
- [ ] $10 : 15$
- [x] $6 : 8$
- [ ] $1 : 1.5$
::: solution
$2 : 3$ is $4 : 6$ divided by $2$; $10 : 15$ is $2 : 3$ times $5$; $1 : 1.5$ is $2 : 3$ divided by $2$. But $6 : 8$ adds $2$ to each part, and adding does not keep a ratio: $6 : 8 = 3 : 4$, and $\frac34 \neq \frac23$.
:::
:::

## Ratios and fractions {#sec-fractions}

A ratio compares one part with another part. A fraction compares a part with the **whole**. The two are closely connected, and switching between them is the key to most ratio problems.

::: theorem Ratios and fractions {#thm-fraction}
If two quantities are in the ratio $a : b$, then

- the first quantity is $\dfrac{a}{a+b}$ of the total, and the second is $\dfrac{b}{a+b}$ of the total;
- the first quantity is $\dfrac{a}{b}$ times the second.
:::

::: proof
Split everything into groups of $a + b$ objects, $a$ of the first kind and $b$ of the second; this is possible by the meaning of the ratio. In each group, $a$ of the $a + b$ objects are of the first kind, which is the fraction $\frac{a}{a+b}$. Every group is the same, so the same fraction holds for the whole collection. The same argument gives $\frac{b}{a+b}$ for the second kind.

For the second statement: in each group there are $a$ of the first kind and $b$ of the second, and $a = \frac{a}{b} \times b$. Adding up over all the groups, the total of the first kind is $\frac{a}{b}$ times the total of the second.
:::

::: example From a ratio to fractions {#ex-to-fraction}
In a choir, the ratio of sopranos to altos is $3 : 5$.

(a) What fraction of the choir are sopranos?

(b) How many times as many altos as sopranos are there?
::: solution
(a) There are $3 + 5 = 8$ parts altogether, of which $3$ are sopranos. So $\frac38$ of the choir are sopranos (and $\frac58$ are altos).

(b) Altos : sopranos $= 5 : 3$, so there are $\frac53 = 1\frac23$ times as many altos as sopranos.
:::
:::

::: example From a fraction to a ratio {#ex-from-fraction}
$\frac25$ of the pupils in a class wear glasses. Write the ratio of pupils who wear glasses to pupils who do not.
::: solution
Out of every $5$ pupils, $2$ wear glasses and $5 - 2 = 3$ do not. So the ratio is $2 : 3$.
:::
:::

::: warning A ratio is not a fraction of the whole
If sopranos to altos is $3 : 5$, the sopranos are **not** $\frac35$ of the choir. The $5$ counts only the altos; the whole choir has $3 + 5 = 8$ parts, so the sopranos are $\frac38$. What is true is that the sopranos are $\frac35$ **of the number of altos**.
:::

::: widget fractionbar
fractions: 3/8; 5/8
mode: compare
toggle: true
steppers: false
caption: The choir as two bars of $8$ equal parts: $3$ parts sopranos and $5$ parts altos. The ratio $3 : 5$ compares the shaded parts of the two bars with each other; the fractions $\frac38$ and $\frac58$ compare each with the whole bar.
:::

## Unit ratios {#sec-unit}

Ratios such as $3 : 7$ and $4 : 9$ are hard to compare by eye. Writing them with a $1$ in the same place makes it easy.

::: definition Unit ratio {#def-unit}
A **unit ratio** is a ratio in the form $1 : n$ or $n : 1$. To write $a : b$ as $1 : n$, divide both parts by $a$; then $n = \frac{b}{a}$, which need not be a whole number.
:::

Unit ratios are used for **map scales**. A scale of $1 : 25\,000$ means $1$ cm on the map stands for $25\,000$ cm on the ground — and the same with any unit, because both parts are in the same unit.

::: example A map scale {#ex-scale}
On a map, $4$ cm represents $1$ km. Write the scale as a unit ratio, and find the real distance between two villages that are $10.5$ cm apart on the map.
::: solution
First use the same unit: $1$ km $= 1000$ m $= 100\,000$ cm. The ratio is $4 : 100\,000$. Dividing both parts by $4$ gives $1 : 25\,000$.

The real distance is $10.5 \times 25\,000 = 262\,500$ cm. Converting: $262\,500$ cm $= 2625$ m $= 2.625$ km.
:::
:::

::: example Which drink is stronger? {#ex-compare}
Jug A is made with squash and water in the ratio $3 : 7$. Jug B uses the ratio $4 : 9$. Which jug has the stronger taste of squash?
::: solution
Write both in the form $1 : n$, so that we compare the water used for **one** part of squash.

Jug A: $3 : 7 = 1 : \frac73 = 1 : 2.33\ldots$

Jug B: $4 : 9 = 1 : \frac94 = 1 : 2.25$

Jug B uses less water for each part of squash, so it is stronger. As a check with [[#thm-fraction]]: the squash is $\frac{3}{10} = 0.3$ of jug A and $\frac{4}{13} \approx 0.308$ of jug B.
:::
:::

::: quiz
A scale model of a car is $1 : 40$. The model is $11$ cm long. How long is the real car?
- [ ] $51$ cm
- [ ] $0.275$ cm
- [x] $4.4$ m
- [ ] $44$ m
::: solution
Every length on the real car is $40$ times the length on the model: $11 \times 40 = 440$ cm $= 4.4$ m. Adding $40$ (the first option) does not keep a ratio, and dividing by $40$ makes the real car smaller than the model.
:::
:::

::: intuition Ratios are about multiplying, not adding
Two pairs of numbers are in the same ratio when one pair is a **multiple** of the other. The pairs $2, 3$ and $12, 13$ both differ by $1$, but they are not in the same ratio: $3$ is $1.5$ times $2$, while $13$ is only about $1.08$ times $12$. Mixing $12$ parts squash with $13$ parts water tastes very different from $2$ parts with $3$ parts.
:::

::: history Ratio in ancient mathematics
Ratio is one of the oldest ideas in mathematics. Around $300$ BC, Book V of Euclid's *Elements* developed a careful theory of ratio and proportion that worked even for lengths that cannot be written as a fraction of each other, such as the side and diagonal of a square; the theory is usually credited to the earlier Greek mathematician Eudoxus. In China, *The Nine Chapters on the Mathematical Art* — a collection of problems with methods, commented on by Liu Hui in $263$ AD — has whole chapters on exchanging one grain for another at fixed rates and on sharing amounts in proportion.
:::

## Where this leads {#sec-leads}

The next chapter, [[ratio-and-proportion/sharing-in-a-ratio]], uses the link between ratios and fractions to share an amount fairly. Equivalent ratios are the heart of [[ratio-and-proportion/direct-proportion]], where two quantities keep the same ratio as they grow. Map scales return in [[area-and-volume/scale-and-bearings]], and ratios of lengths in similar shapes in [[similarity-circles-vectors/similarity]].

::: summary
- The ratio $a : b$ means "for every $a$ of the first, $b$ of the second"; the order matters.
- Multiplying or dividing every part by the same non-zero number gives an equivalent ratio.
- To simplify, divide every part by the HCF; clear decimals and fractions by multiplying first.
- Convert to the same units before writing a ratio; the units then cancel.
- In the ratio $a : b$, the first quantity is $\frac{a}{a+b}$ of the whole and $\frac{a}{b}$ times the second.
- A unit ratio $1 : n$ makes ratios easy to compare and is the form of a map scale.
:::

## Exercises {#sec-exercises}

::: exercise {#exr-simplify level=1}
Write in simplest form: (a) $15 : 25$; (b) $18 : 24 : 42$.
::: solution
(a) The HCF of $15$ and $25$ is $5$: $15 : 25 = 3 : 5$.

(b) The HCF of $18$, $24$ and $42$ is $6$: $18 : 24 : 42 = 3 : 4 : 7$.
:::
:::

::: exercise {#exr-fraction-red level=1 check="2/9"}
The ratio of red counters to green counters in a bag is $2 : 7$. What fraction of the counters are red?
::: solution
There are $2 + 7 = 9$ parts, and $2$ of them are red, so $\frac29$ of the counters are red.
:::
:::

::: exercise {#exr-units level=1}
Write the ratio $45$ minutes $: 2$ hours in its simplest form.
::: solution
$2$ hours $= 120$ minutes, so the ratio is $45 : 120$. The HCF of $45$ and $120$ is $15$, so the ratio is $3 : 8$.
:::
:::

::: exercise {#exr-unit-ratio level=2 check="1.6"}
Write $5 : 8$ in the form $1 : n$. What is $n$?
::: solution
Divide both parts by $5$: $5 : 8 = 1 : \frac85 = 1 : 1.6$. So $n = 1.6$.
:::
:::

::: exercise {#exr-adults level=2}
$\frac38$ of the members of a swimming club are adults; the rest are children. Write the ratio of adults to children.
::: solution
Out of every $8$ members, $3$ are adults and $8 - 3 = 5$ are children. The ratio of adults to children is $3 : 5$.
:::
:::

::: exercise {#exr-map level=2 check="3"}
A map has a scale of $1 : 50\,000$. Two churches are $6$ cm apart on the map. How far apart are they in real life, in kilometres?
::: solution
Real distance $= 6 \times 50\,000 = 300\,000$ cm $= 3000$ m $= 3$ km.
:::
:::

::: exercise {#exr-fractions-ratio level=2}
Simplify $\frac34 : 1\frac12$ to a ratio of whole numbers.
::: solution
$1\frac12 = \frac32$. Multiply both parts by $4$: $\frac34 \times 4 = 3$ and $\frac32 \times 4 = 6$. So the ratio is $3 : 6 = 1 : 2$.
:::
:::

::: exercise {#exr-combine level=3}
$a : b = 2 : 3$ and $b : c = 4 : 5$. Find $a : b : c$ in its simplest form.
::: hint
The value of $b$ appears in both ratios. Make its parts equal.
:::
::: solution
In the first ratio $b$ has $3$ parts; in the second it has $4$. The LCM of $3$ and $4$ is $12$, so scale both ratios to give $b$ twelve parts: $a : b = 2 : 3 = 8 : 12$ and $b : c = 4 : 5 = 12 : 15$. Now the parts refer to the same unit, so $a : b : c = 8 : 12 : 15$. The HCF of $8$, $12$ and $15$ is $1$, so this is the simplest form.
:::
:::

::: exercise {#exr-new-boys level=3 check="42"}
The ratio of boys to girls in a club is $3 : 4$. Six more boys join and no one leaves; now there are as many boys as girls. How many members did the club have before the new boys joined?
::: hint
Call the size of one part $k$, so that there were $3k$ boys and $4k$ girls.
:::
::: solution
Before: $3k$ boys and $4k$ girls. After: $3k + 6$ boys and still $4k$ girls. These are equal, so $3k + 6 = 4k$, which gives $k = 6$.

There were $3 \times 6 = 18$ boys and $4 \times 6 = 24$ girls, so $18 + 24 = 42$ members. Check: after the new boys join there are $24$ boys and $24$ girls.
:::
:::

::: exercise {#exr-proof level=3}
Suppose $a : b = c : d$, where $b$ and $d$ are not zero, which means $\frac{a}{b} = \frac{c}{d}$. Prove that $(a + b) : b = (c + d) : d$. What does this say about the fraction of the whole made up by the second quantity?
::: solution
Add $1$ to both sides of $\frac{a}{b} = \frac{c}{d}$:

$$
\frac{a}{b} + 1 = \frac{c}{d} + 1, \quad\text{that is}\quad \frac{a + b}{b} = \frac{c + d}{d},
$$

because $1 = \frac{b}{b} = \frac{d}{d}$. So $(a + b) : b = (c + d) : d$.

Taking the reciprocals of both sides gives $\frac{b}{a+b} = \frac{d}{c+d}$: two mixtures in the same ratio contain the second ingredient as the same fraction of the whole — exactly as [[#thm-fraction]] says.
:::
:::
