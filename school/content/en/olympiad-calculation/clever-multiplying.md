Try this in your head:

$$
25 \times 37 \times 4
$$

Working from the left, $25 \times 37$ is already hard work. But look again: there is a $25$ and a $4$, and $25 \times 4 = 100$. So the whole thing is $100 \times 37 = 3700$. Just as some numbers are partners for adding, some are partners for multiplying. In this lesson we find them, and we learn three more tricks: splitting a number, the $99 \times n$ trick and keeping a quotient the same.

## Friendly pairs for multiplying {#sec-friendly}

::: definition Friendly pairs {#def-friendly}
A **friendly pair** is two numbers whose product is a round number. The most useful ones are
$$
2 \times 5 = 10, \quad 4 \times 25 = 100, \quad 8 \times 125 = 1000, \quad 2 \times 50 = 100, \quad 4 \times 250 = 1000.
$$
:::

These are worth learning by heart, like the times tables. Notice the pattern: $25$ is a quarter of $100$, so four of them make $100$; $125$ is an eighth of $1000$, so eight of them make $1000$.

::: theorem Multiply in any order {#thm-mult-order}
When you multiply a list of numbers, you may change the order and choose which ones to multiply first. The product is always the same:
$$
25 \times 37 \times 4 = (25 \times 4) \times 37 = 100 \times 37 = 3700.
$$
:::

::: proof
For two numbers, look at an array of dots: $3$ rows of $4$ dots, turned round, is $4$ rows of $3$ dots. The dots are the same, so $3 \times 4 = 4 \times 3$. For three numbers, build a box of cubes $2$ long, $3$ wide and $4$ high. You can count it as $2 \times 3 = 6$ cubes in each layer times $4$ layers, or as $3 \times 4 = 12$ cubes in each slice times $2$ slices. Either way it is the same box, so the same $24$ cubes.
:::

::: widget array
rows: 3
cols: 4
split: 0
caption: Press Turn round: 3 rows of 4 become 4 rows of 3, but no dot moves away. Change the rows and columns and turn round again.
:::

::: example Find the friends {#ex-friends}
Work out $125 \times 7 \times 8$ and $2 \times 43 \times 50$.
::: solution
In the first, $125$ and $8$ are friends: $125 \times 8 = 1000$, so the product is $1000 \times 7 = 7000$.

In the second, $2 \times 50 = 100$, so the product is $100 \times 43 = 4300$.
:::
:::

Sometimes the friend is hiding inside another number. Split it up to let it out.

::: example A hidden 4 {#ex-hidden}
Work out $25 \times 44$ and $125 \times 32$.
::: solution
$44 = 4 \times 11$. So $25 \times 44 = 25 \times 4 \times 11 = 100 \times 11 = 1100$.

$32 = 8 \times 4$. So $125 \times 32 = 125 \times 8 \times 4 = 1000 \times 4 = 4000$.
:::
:::

::: quiz
Which is the quickest way to work out $25 \times 28$?
- [ ] $25 \times 20 + 8$
- [x] $25 \times 4 \times 7$
- [ ] $28 \times 100 \div 2$
::: solution
$28 = 4 \times 7$, so $25 \times 28 = 25 \times 4 \times 7 = 100 \times 7 = 700$. The first choice forgets to multiply the $8$ by $25$. The last one gives $1400$: multiplying by $25$ is multiplying by $100$ and dividing by $4$, not by $2$.
:::
:::

::: intuition Doubling and halving
Here is another way to find friends. If you double one number and halve the other, the product stays the same: a rectangle of dots that is twice as long and half as wide holds the same number of dots. So
$$
16 \times 25 = 8 \times 50 = 4 \times 100 = 400.
$$
Keep halving the even number and doubling the other one until something round appears. This works well for $35 \times 14 = 70 \times 7 = 490$ too.
:::

::: application At the shop
Pencils cost $25$p each and you buy $16$ of them. Instead of a long multiplication, think: four pencils cost $100$p, which is £1. Sixteen pencils are four lots of four, so they cost £4. Shopkeepers and market traders have always used tricks like this to add up a bill quickly in their heads.
:::

## Splitting a number: the distributive law {#sec-distributive}

::: theorem The distributive law {#thm-distributive}
To multiply a sum by a number, you may multiply each part and add the answers:
$$
a \times (b + c) = a \times b + a \times c.
$$ {#eq-distributive}
The same works with take away: $a \times (b - c) = a \times b - a \times c$.
:::

::: proof
Draw an array of $12$ rows and $8$ columns: $12 \times 8$ dots. Draw a line across it after the 10th row. Above the line are $10 \times 8 = 80$ dots, below it $2 \times 8 = 16$ dots. The line did not add or remove any dots, so $12 \times 8 = 10 \times 8 + 2 \times 8 = 96$. Any array can be split like this.
:::

::: widget array
rows: 12
cols: 8
max: 12
split: 10
caption: 12 rows of 8 dots, split after row 10. Count the two parts: 10 × 8 and 2 × 8. Move the split line: does the total change? Try 7 × 6 with a split after row 5.
:::

The distributive law gives the famous **99 trick**.

::: theorem Multiplying by 99 and 101 {#thm-99}
$$
99 \times n = 100 \times n - n, \qquad 101 \times n = 100 \times n + n.
$$
:::

::: proof
$99$ groups of $n$ are $100$ groups of $n$ with one group taken away. $101$ groups are $100$ groups with one group added. This is [[#eq-distributive]] with $99 = 100 - 1$ and $101 = 100 + 1$.
:::

::: example Nearly a hundred {#ex-99}
Work out $99 \times 37$ and $101 \times 46$.
::: solution
$99 \times 37 = 100 \times 37 - 37 = 3700 - 37 = 3663$.

$101 \times 46 = 100 \times 46 + 46 = 4600 + 46 = 4646$.
:::
:::

::: warning Take away a whole group
A common mistake is $99 \times 37 = 3700 - 1 = 3699$. But we have one fewer **group of 37**, not one fewer dot. We must take away $37$, giving $3663$. Check with a smaller case: $9 \times 4 = 36$, and $10 \times 4 - 4 = 36$, not $40 - 1 = 39$.
:::

The distributive law also works backwards. If the same number is multiplied twice, collect it.

::: example Collecting a common number {#ex-collect}
Work out $37 \times 28 + 37 \times 72$.
::: solution
Both parts are "$37$ times something". Collect them: $37 \times 28 + 37 \times 72 = 37 \times (28 + 72)$.

And $28 + 72 = 100$, partners! So the answer is $37 \times 100 = 3700$.
:::
:::

## Dividing cleverly {#sec-dividing}

::: theorem Same quotient {#thm-same-quotient}
If you multiply (or divide) both numbers in a division by the same number, the answer does not change:
$$
a \div b = (a \times k) \div (b \times k).
$$
:::

::: proof
Share $12$ apples between $4$ children: each gets $3$. Now double everything: $24$ apples between $8$ children. Each child is still sharing the same amount, so each still gets $3$. Making both the apples and the children $k$ times as many never changes each share.
:::

This turns hard divisors into round ones:

- dividing by $5$: multiply both by $2$, then divide by $10$;
- dividing by $25$: multiply both by $4$, then divide by $100$;
- dividing by $125$: multiply both by $8$, then divide by $1000$.

::: example Dividing by 5 and by 25 {#ex-divide}
Work out $360 \div 5$ and $3500 \div 25$.
::: solution
$360 \div 5 = 720 \div 10 = 72$.

$3500 \div 25 = 14000 \div 100 = 140$.

Check: $72 \times 5 = 360$ and $140 \times 25 = 3500$.
:::
:::

::: quiz
What is $4500 \div 125$?
- [x] $36$
- [ ] $360$
- [ ] $3.6$
::: solution
Multiply both by $8$: $4500 \times 8 = 36000$ and $125 \times 8 = 1000$. So $4500 \div 125 = 36000 \div 1000 = 36$. Check with the distributive law: $36 \times 125 = 36 \times 100 + 36 \times 25 = 3600 + 900 = 4500$.
:::
:::

::: remark Multiplying by 5 and 25
The same idea works the other way. Multiplying by $5$ is the same as multiplying by $10$ and halving, because $5$ is half of $10$: $48 \times 5 = 480 \div 2 = 240$. Multiplying by $25$ is the same as multiplying by $100$ and dividing by $4$: $36 \times 25 = 3600 \div 4 = 900$. Choose whichever way makes the numbers friendlier.
:::

::: example A competition-style chain {#ex-chain}
Work out $25 \times 32 \times 125$.
::: solution
Split $32$ so that both friends are fed: $32 = 4 \times 8$.
$$
25 \times 32 \times 125 = (25 \times 4) \times (8 \times 125) = 100 \times 1000 = 100000.
$$
The idea: split a number into pieces that each find a friend.
:::
:::

::: history Doubling in ancient Egypt
The Rhind papyrus, copied by the Egyptian scribe Ahmes about 3,600 years ago, shows how Egyptians multiplied. They only doubled and added. To find $13 \times 12$ they doubled $12$ to get $24$, $48$, $96$ (that is $2$, $4$ and $8$ twelves) and added the twelves they needed: $13 = 1 + 4 + 8$, so $12 + 48 + 96 = 156$. This is the distributive law at work.
:::

::: note For parents and teachers
Learn the friendly pairs ($2 \times 5$, $4 \times 25$, $8 \times 125$) like a short extra times table. When practising the distributive law, draw the split array on squared paper; the picture is the reason, and children who see it make fewer mistakes with $99 \times n$. Expect "$99 \times 37 = 3699$"; ask "How many 37s did we take away?". The written form of splitting is [[written-methods/long-multiplication]].
:::

## Where this leads

The distributive law is the most used rule in all of algebra: in [[expressions-and-equations]] you will expand brackets like $3(x + 2) = 3x + 6$ with exactly the picture you used here. Collecting a common number, as in [[#ex-collect]], is called **factorising**. In the next chapter, [[olympiad-calculation/gauss-sums]], multiplying is what turns a long sum into one short calculation.

::: summary
- **Friendly pairs**: $2 \times 5 = 10$, $4 \times 25 = 100$, $8 \times 125 = 1000$.
- You may multiply in any order, so put friends together first. Split numbers to let hidden friends out: $25 \times 44 = 25 \times 4 \times 11$.
- **Distributive law**: $a \times (b + c) = a \times b + a \times c$. It works backwards too: $37 \times 28 + 37 \times 72 = 37 \times 100$.
- $99 \times n = 100 \times n - n$: take away a whole group of $n$.
- **Same quotient**: $3500 \div 25 = 14000 \div 100$.
:::

## Exercises {#sec-exercises}

::: exercise {#exr-four-25 level=1 check="1700"}
Work out $4 \times 17 \times 25$.
::: solution
$4 \times 25 = 100$, so the product is $100 \times 17 = 1700$.
:::
:::

::: exercise {#exr-99-8 level=1 check="792"}
Work out $99 \times 8$.
::: solution
$99 \times 8 = 100 \times 8 - 8 = 800 - 8 = 792$.
:::
:::

::: exercise {#exr-125-24 level=2 check="3000"}
Work out $125 \times 24$.
::: solution
$24 = 8 \times 3$, so $125 \times 24 = 125 \times 8 \times 3 = 1000 \times 3 = 3000$.
:::
:::

::: exercise {#exr-collect level=2 check="7300"}
Work out $46 \times 73 + 54 \times 73$.
::: solution
Both parts contain "$\times\, 73$". Collect: $(46 + 54) \times 73 = 100 \times 73 = 7300$.
:::
:::

::: exercise {#exr-divide-25 level=2 check="180"}
Work out $4500 \div 25$.
::: solution
Multiply both numbers by $4$: $4500 \div 25 = 18000 \div 100 = 180$. Check: $180 \times 25 = 4500$.
:::
:::

::: exercise {#exr-999 level=3 check="1000000"}
Work out $999 \times 999 + 1999$.
::: hint
Split $1999$ into $999 + 1000$.
:::
::: solution
$1999 = 999 + 1000$. So
$$
999 \times 999 + 999 + 1000 = 999 \times (999 + 1) + 1000 = 999 \times 1000 + 1000.
$$
That is $1000 \times (999 + 1) = 1000 \times 1000 = 1000000$. The idea is to collect the common $999$ twice, using the distributive law backwards.
:::
:::

::: exercise {#exr-chain level=3 check="250000"}
Work out $16 \times 25 \times 125 \times 5$.
::: hint
Split $16$ into two numbers so that $125$ and $5$ both find a friend.
:::
::: solution
$16 = 8 \times 2$. Then
$$
16 \times 25 \times 125 \times 5 = (8 \times 125) \times (2 \times 5) \times 25 = 1000 \times 10 \times 25 = 250000.
$$
One number can feed two friends at once if you split it the right way.
:::
:::

::: exercise {#exr-ones level=3 check="1234321"}
$11 \times 11 = 121$ and $111 \times 111 = 12321$. Use the pattern to find $1111 \times 1111$, then check it with the distributive law.
::: hint
$1111 \times 1111 = 1111 \times 1000 + 1111 \times 100 + 1111 \times 10 + 1111 \times 1$.
:::
::: solution
The pattern counts up and down: $121$, $12321$, so next is $1234321$.

Check with the distributive law, splitting the second $1111$ into $1000 + 100 + 10 + 1$:
$$
1111000 + 111100 + 11110 + 1111 = 1234321.
$$
(Add the columns: the ones digits give $1$, the tens $2$, the hundreds $3$, the thousands $4$, then $3$, $2$, $1$.) So $1111 \times 1111 = 1234321$. The pattern holds because each column collects one more $1$, up to $4$, and then one fewer.
:::
:::
