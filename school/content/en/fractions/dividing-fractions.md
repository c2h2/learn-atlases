There are $3$ pizzas at a party, and each child gets half a pizza. How many children can have some? Each pizza feeds $2$ children, so $3$ pizzas feed $6$. We have just worked out $3 \div \frac{1}{2} = 6$. Dividing by a half gave a bigger answer! That surprises many people. In this lesson we learn to divide fractions by whole numbers and by fractions, and we find out why the famous rule "flip and multiply" works.

Remember the two meanings of division ([[written-methods/short-division]]): $12 \div 3$ can mean "share $12$ into $3$ equal parts" or "how many $3$s fit into $12$?". Both meanings help with fractions.

## A fraction divided by a whole number {#sec-by-whole}

Half a pizza is left, and $3$ children share it. How much does each child get? We need $\frac{1}{2} \div 3$: the half is shared into $3$ equal parts.

::: theorem Dividing by a whole number {#thm-by-whole}
Dividing a fraction by a whole number $n$ is the same as multiplying the denominator by $n$:
$$
\frac{a}{b} \div n = \frac{a}{b \times n}.
$$ {#eq-by-whole}
For example $\frac{1}{2} \div 3 = \frac{1}{6}$ and $\frac{3}{4} \div 2 = \frac{3}{8}$. It is the same as taking $\frac{1}{n}$ of the fraction: $\frac{a}{b} \div n = \frac{1}{n} \times \frac{a}{b}$.
:::

::: proof
Cut every piece of the fraction into $n$ equal smaller pieces. The whole now has $b \times n$ of these small pieces, so each one is $\frac{1}{b \times n}$. There are now $a \times n$ small pieces in our fraction, and sharing them into $n$ equal parts gives $a$ small pieces to each part. So each part is $\frac{a}{b \times n}$.
:::

::: example Sharing half a pizza {#ex-half-pizza}
Half a pizza is shared equally by $3$ children. What fraction of the whole pizza does each child get?
::: solution
$\frac{1}{2} \div 3 = \frac{1}{2 \times 3} = \frac{1}{6}$.

Picture it: cut each half of the pizza into $3$; the whole pizza now has $6$ pieces, and each child gets one of them, $\frac{1}{6}$ of the pizza.
:::
:::

::: example When the numerator divides {#ex-numerator}
Work out $\frac{6}{7} \div 3$.
::: solution
$6$ sevenths shared into $3$ equal parts gives $2$ sevenths in each part, because $6 \div 3 = 2$:
$$
\frac{6}{7} \div 3 = \frac{2}{7}.
$$

The rule gives the same: $\frac{6}{7 \times 3} = \frac{6}{21} = \frac{2}{7}$ after simplifying.
:::
:::

::: quiz
What is $\frac{2}{5} \div 4$?
- [ ] $\frac{8}{5}$
- [x] $\frac{1}{10}$
- [ ] $\frac{2}{9}$
::: solution
$\frac{2}{5} \div 4 = \frac{2}{5 \times 4} = \frac{2}{20} = \frac{1}{10}$. Sharing makes each part smaller, so $\frac{8}{5}$ (which is bigger) cannot be right.
:::
:::

## How many fit? {#sec-how-many}

Now divide **by** a fraction. Here the "how many fit?" meaning is best. $3 \div \frac{1}{2}$ asks: how many halves fit into $3$?

::: widget numberline
range: 0, 3
step: 1/4
format: mixed
jumps: +3/4; +3/4; +3/4; +3/4
stepwise: true
caption: How many hops of three quarters fit into 3? Press Next hop until you reach 3, and count the hops. So 3 ÷ 3/4 = 4. Each whole is 4 quarters, so 3 wholes are 12 quarters, and 12 quarters make 4 groups of 3 quarters.
:::

::: example Halves in three {#ex-halves}
Work out $3 \div \frac{1}{2}$ and $2 \div \frac{1}{4}$.
::: solution
Each whole contains $2$ halves, so $3$ wholes contain $3 \times 2 = 6$ halves: $3 \div \frac{1}{2} = 6$.

Each whole contains $4$ quarters, so $2$ wholes contain $2 \times 4 = 8$ quarters: $2 \div \frac{1}{4} = 8$.

Dividing by $\frac{1}{2}$ is the same as multiplying by $2$; dividing by $\frac{1}{4}$ is the same as multiplying by $4$.
:::
:::

::: example Three quarters into three {#ex-three-quarters}
A gardener has $3$ litres of plant food. Each plant needs $\frac{3}{4}$ of a litre. How many plants can she feed?
::: solution
We need $3 \div \frac{3}{4}$: how many lots of $\frac{3}{4}$ fit into $3$?

$3$ litres is $3 \times 4 = 12$ quarter-litres. Each plant takes $3$ quarter-litres. So she can feed $12 \div 3 = 4$ plants.

Look at what we did: multiplied by $4$, then divided by $3$. That is the same as multiplying by $\frac{4}{3}$: $3 \times \frac{4}{3} = \frac{12}{3} = 4$.
:::
:::

## Flip and multiply {#sec-flip}

::: definition Reciprocal {#def-reciprocal}
The **reciprocal** of a fraction is the fraction turned upside down: the numerator and the denominator swap places. The reciprocal of $\frac{3}{4}$ is $\frac{4}{3}$; the reciprocal of $\frac{1}{2}$ is $\frac{2}{1} = 2$; the reciprocal of $5 = \frac{5}{1}$ is $\frac{1}{5}$. A number times its reciprocal is always $1$: $\frac{3}{4} \times \frac{4}{3} = \frac{12}{12} = 1$.
:::

::: theorem Dividing by a fraction {#thm-flip}
To divide by a fraction, multiply by its reciprocal:
$$
\frac{a}{b} \div \frac{c}{d} = \frac{a}{b} \times \frac{d}{c}.
$$ {#eq-flip}
For example $\frac{2}{3} \div \frac{4}{5} = \frac{2}{3} \times \frac{5}{4} = \frac{10}{12} = \frac{5}{6}$.
:::

::: proof
Think of how many lots of $\frac{c}{d}$ fit, as in [[#ex-three-quarters]]. Dividing by $\frac{1}{d}$ asks how many pieces of size $\frac{1}{d}$ fit, and every whole holds $d$ of them, so dividing by $\frac{1}{d}$ is multiplying by $d$. But $\frac{c}{d}$ is $c$ of those pieces, a group $c$ times as big, so only one $c$-th as many groups fit: we must also divide by $c$. Multiplying by $d$ and dividing by $c$ is multiplying by $\frac{d}{c}$.

A check that always works: a division can be checked by multiplying back. Here $\left(\frac{a}{b} \times \frac{d}{c}\right) \times \frac{c}{d} = \frac{a}{b} \times 1 = \frac{a}{b}$, because $\frac{d}{c} \times \frac{c}{d} = 1$. ✓
:::

::: example Fraction divided by fraction {#ex-frac-frac}
Work out $\frac{3}{4} \div \frac{1}{8}$.
::: solution
Flip the second fraction and multiply:
$$
\frac{3}{4} \div \frac{1}{8} = \frac{3}{4} \times \frac{8}{1} = \frac{24}{4} = 6.
$$

It makes sense: $\frac{3}{4} = \frac{6}{8}$, and $6$ eighths contain exactly $6$ pieces of one eighth.
:::
:::

::: example A mixed number {#ex-mixed}
How many half-litre bottles can be filled from $1\frac{3}{4}$ litres of juice?
::: solution
Change the mixed number to an improper fraction: $1\frac{3}{4} = \frac{7}{4}$.
$$
\frac{7}{4} \div \frac{1}{2} = \frac{7}{4} \times \frac{2}{1} = \frac{14}{4} = 3\frac{2}{4} = 3\frac{1}{2}.
$$

So $3$ bottles can be filled completely, and there is enough to fill a fourth bottle halfway. Check: $3\frac{1}{2} \times \frac{1}{2} = \frac{7}{2} \times \frac{1}{2} = \frac{7}{4} = 1\frac{3}{4}$. ✓
:::
:::

::: widget fractionbar
fractions: 3/4; 1/8
mode: compare
caption: Three quarters above, one eighth below. How many pieces the size of the bottom one fit under the top one? Six, so 3/4 ÷ 1/8 = 6. Change the bottom fraction to 1/4, then 3/8: how many fit now?
:::

::: warning Flip the second fraction, not the first
In $\frac{2}{3} \div \frac{4}{5}$, it is the fraction we divide **by** ($\frac{4}{5}$) that is turned upside down. Flipping the first one gives $\frac{3}{2} \times \frac{4}{5} = \frac{12}{10}$, which is wrong. A check: $\frac{2}{3}$ is a bit less than $\frac{4}{5}$, so $\frac{4}{5}$ fits into it a bit less than once. The right answer, $\frac{5}{6}$, is a bit less than $1$; $\frac{12}{10}$ is more than $1$.
:::

::: quiz
What is $\frac{1}{2} \div \frac{1}{6}$?
- [ ] $\frac{1}{12}$
- [ ] $\frac{1}{3}$
- [x] $3$
::: solution
$\frac{1}{2} \times \frac{6}{1} = \frac{6}{2} = 3$. Picture it: one half is $3$ sixths, so $3$ pieces of one sixth fit into it.
:::
:::

::: remark Another way: a common denominator
We can also divide by making the denominators the same: $\frac{3}{4} \div \frac{1}{8} = \frac{6}{8} \div \frac{1}{8}$. Now we are asking how many lots of $1$ eighth fit into $6$ eighths, and the answer is $6 \div 1 = 6$. When the denominators are the same, just divide the numerators.
:::

::: history Turning the divisor upside down
The Indian mathematician Mahāvīra, writing around the year $850$, gave the rule in his book on arithmetic: to divide by a fraction, swap the numerator and denominator of the divisor, and then multiply. The Chinese *Nine Chapters on the Mathematical Art*, many centuries older, divided fractions another way: by first giving them a common denominator, as in the remark above.
:::

::: note For parents and teachers
"Flip and multiply" is quick, but children who learn it as a trick often flip the wrong fraction or use it for multiplying too. Spend time on "how many fit?" questions with real things first: how many half-cups in $3$ cups, how many quarter-metre pieces in $2$ metres. In a well-known study, Liping Ma found that many teachers could work out $1\frac{3}{4} \div \frac{1}{2}$ but could not make up a story to go with it; a good story is "how many half-litre bottles can be filled from $1\frac{3}{4}$ litres?", as in the lesson. Encourage children to check by multiplying back.
:::

## Where this leads {#sec-leads}

Dividing by a fraction is used to find a whole from a part in [[fractions/fractions-of-quantities]]. Dividing decimals works in a similar way ([[decimals-and-percentages/calculating-with-decimals]]), and reciprocals return in algebra and in [[ratio-and-proportion]].

::: summary
- Dividing a fraction by a whole number $n$ shares it into $n$ parts: $\frac{a}{b} \div n = \frac{a}{b \times n}$.
- Dividing **by** a fraction asks "how many fit?": $3 \div \frac{1}{2} = 6$.
- Dividing by a fraction less than $1$ gives a bigger answer.
- The **reciprocal** of $\frac{c}{d}$ is $\frac{d}{c}$; a number times its reciprocal is $1$.
- **Flip and multiply:** $\frac{a}{b} \div \frac{c}{d} = \frac{a}{b} \times \frac{d}{c}$. Flip the second fraction only.
- Change mixed numbers to improper fractions first.
- Check a division by multiplying back.
:::

## Exercises {#sec-exercises}

::: exercise {#exr-third-by-two level=1 check="1/6"}
Work out $\frac{1}{3} \div 2$.
::: solution
$\frac{1}{3 \times 2} = \frac{1}{6}$. Half of a third is a sixth.
:::
:::

::: exercise {#exr-four-by-third level=1 check="12"}
How many thirds are there in $4$? Work out $4 \div \frac{1}{3}$.
::: solution
Each whole has $3$ thirds, so $4$ wholes have $4 \times 3 = 12$ thirds. $4 \div \frac{1}{3} = 12$.
:::
:::

::: exercise {#exr-eight-ninths level=1 check="2/9"}
Work out $\frac{8}{9} \div 4$.
::: solution
$8$ ninths shared into $4$ equal parts: $8 \div 4 = 2$ ninths each. $\frac{8}{9} \div 4 = \frac{2}{9}$.
:::
:::

::: exercise {#exr-sixths level=2 check="4"}
Work out $\frac{2}{3} \div \frac{1}{6}$.
::: solution
$\frac{2}{3} \times \frac{6}{1} = \frac{12}{3} = 4$. (Two thirds is $4$ sixths.)
:::
:::

::: exercise {#exr-three-fifths level=2 check="4/5"}
Work out $\frac{3}{5} \div \frac{3}{4}$.
::: solution
$\frac{3}{5} \times \frac{4}{3} = \frac{12}{15} = \frac{4}{5}$.
:::
:::

::: exercise {#exr-two-half level=2 check="10"}
Work out $2\frac{1}{2} \div \frac{1}{4}$.
::: solution
$2\frac{1}{2} = \frac{5}{2}$, and $\frac{5}{2} \times \frac{4}{1} = \frac{20}{2} = 10$. (There are $10$ quarters in $2\frac{1}{2}$.)
:::
:::

::: exercise {#exr-ribbon level=2 check="8"}
A ribbon $6$ m long is cut into pieces that are each $\frac{3}{4}$ m long. How many pieces are there?
::: solution
$6 \div \frac{3}{4} = 6 \times \frac{4}{3} = \frac{24}{3} = 8$ pieces. Check: $8 \times \frac{3}{4} = \frac{24}{4} = 6$. ✓
:::
:::

::: exercise {#exr-glasses level=3 check="6"}
A jug holds $2\frac{1}{4}$ litres of water. A glass holds $\frac{3}{8}$ of a litre. How many glasses can be filled from the full jug?
::: hint
Write $2\frac{1}{4}$ as an improper fraction, or as eighths.
:::
::: solution
$2\frac{1}{4} = \frac{9}{4}$. Then $\frac{9}{4} \div \frac{3}{8} = \frac{9}{4} \times \frac{8}{3} = \frac{72}{12} = 6$.

Another way: $2\frac{1}{4} = \frac{18}{8}$, and $18$ eighths make $18 \div 3 = 6$ groups of $3$ eighths. So $6$ glasses.
:::
:::

::: exercise {#exr-think level=3 check="8"}
I think of a number. I divide it by $\frac{2}{3}$ and get $12$. What was my number?
::: hint
Undo the division by multiplying.
:::
::: solution
Dividing by $\frac{2}{3}$ gave $12$, so the number is $12 \times \frac{2}{3} = \frac{24}{3} = 8$.

Check: $8 \div \frac{2}{3} = 8 \times \frac{3}{2} = \frac{24}{2} = 12$. ✓
:::
:::
