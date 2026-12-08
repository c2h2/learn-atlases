Amy and Ben buy a raffle ticket together. Amy pays £$3$ and Ben pays £$5$. The ticket wins a prize of £$40$. How should they share it?

Splitting it in half, £$20$ each, does not seem fair: Ben paid more. A fair split gives each of them the same amount **for every pound they paid**. They paid in the ratio $3 : 5$, so they should share the prize in the ratio $3 : 5$. This lesson shows how to do that, and how to solve problems where you know only part of the story — one share, the difference between two shares, or what happens when the ratio changes.

You will need the meaning of a ratio and its link with fractions from [[ratio-and-proportion/ratio]].

## Sharing a total in a ratio {#sec-sharing}

To share in the ratio $3 : 5$, think of the money as cut into equal **parts**: Amy takes $3$ parts and Ben takes $5$. That makes $3 + 5 = 8$ parts altogether, so each part is £$40 \div 8 =$ £$5$.

::: definition One part {#def-part}
When a quantity $T$ is shared in the ratio $a : b$, the quantity is split into $a + b$ equal **parts**; the size of **one part** is $\dfrac{T}{a+b}$. The first share is $a$ parts and the second share is $b$ parts. The same holds for three or more shares, $a : b : c$, with $a + b + c$ parts.
:::

::: theorem Sharing in a ratio {#thm-share}
Sharing a quantity $T$ in the ratio $a : b$ gives the shares

$$
\frac{a}{a+b} \times T \quad\text{and}\quad \frac{b}{a+b} \times T.
$$ {#eq-share}

These shares add up to $T$, and they are in the ratio $a : b$.
:::

::: proof
One part is $p = \frac{T}{a+b}$, so the shares are $ap = \frac{a}{a+b} \times T$ and $bp = \frac{b}{a+b} \times T$.

They add up to $ap + bp = (a + b)p = (a + b) \times \frac{T}{a+b} = T$, so nothing is lost or left over. And $ap : bp = a : b$, because dividing both parts by $p$ gives an equivalent ratio ([[ratio-and-proportion/ratio#thm-equivalent]]). So the shares really are in the right ratio.
:::

The method in steps:

1. Add the parts of the ratio to find the number of parts.
2. Divide the total by the number of parts to find one part.
3. Multiply one part by each number in the ratio.
4. Check that the shares add up to the total.

::: example Sharing the prize {#ex-prize}
Share £$40$ between Amy and Ben in the ratio $3 : 5$.
::: solution
Number of parts: $3 + 5 = 8$. One part: £$40 \div 8 =$ £$5$.

Amy: $3 \times$ £$5 =$ £$15$. Ben: $5 \times$ £$5 =$ £$25$.

Check: £$15 +$ £$25 =$ £$40$. ✓

Using fractions instead: Amy gets $\frac38$ of £$40$, which is £$15$, and Ben gets $\frac58$ of £$40$, which is £$25$ — the same answer, because the two methods do the same calculations.
:::
:::

::: widget numberline
range: 0, 40
step: 5
start: 0
jumps: +15; +25
stepwise: true
caption: The £$40$ prize cut into $8$ equal parts of £$5$ (the ticks). Press *Next hop*: Amy's hop covers $3$ parts and takes her to £$15$; Ben's hop covers the remaining $5$ parts, which is £$25$. Together they cover the whole line, so nothing is left over.
:::

::: example Sharing in three parts {#ex-three}
A baker divides $360$ g of dried fruit between three cakes in the ratio $2 : 3 : 4$. How much fruit goes into each cake?
::: solution
Number of parts: $2 + 3 + 4 = 9$. One part: $360 \div 9 = 40$ g.

The shares are $2 \times 40 = 80$ g, $3 \times 40 = 120$ g and $4 \times 40 = 160$ g.

Check: $80 + 120 + 160 = 360$ g. ✓
:::
:::

::: warning Divide by the total number of parts
A common mistake is to divide the total by one of the numbers in the ratio: "£$40 \div 3$ for Amy and £$40 \div 5$ for Ben". That gives about £$13.33$ and £$8$ — Ben now gets less than Amy, and the two shares do not even add up to £$40$. The total is made of $a + b$ parts, so divide by $a + b$. The check "do the shares add up to the total?" catches this mistake every time.
:::

::: quiz
Share $56$ stickers in the ratio $5 : 2$. How many stickers are in the larger share?
- [ ] $28$
- [x] $40$
- [ ] $16$
- [ ] $11.2$
::: solution
There are $5 + 2 = 7$ parts, so one part is $56 \div 7 = 8$ stickers. The larger share is $5 \times 8 = 40$, and the smaller is $2 \times 8 = 16$; they add up to $56$. The answer $11.2$ comes from dividing by $5$ instead of by $7$.
:::
:::

## When you know one share {#sec-one-share}

Sometimes the total is not given, but one of the shares is. Then that share tells you how big one part is.

::: example Finding the total from one share {#ex-one-share}
Some money is shared between Cara and Dev in the ratio $3 : 5$. Cara gets £$21$. How much does Dev get, and how much money was shared?
::: solution
Cara's share is $3$ parts, so $3$ parts $=$ £$21$ and one part $=$ £$21 \div 3 =$ £$7$.

Dev's share is $5$ parts: $5 \times$ £$7 =$ £$35$.

The total is $8$ parts: $8 \times$ £$7 =$ £$56$. (Check: £$21 +$ £$35 =$ £$56$.)
:::
:::

::: example A recipe {#ex-recipe}
A pastry recipe uses flour, butter and water in the ratio $8 : 4 : 1$ by mass. Kai has $250$ g of butter and uses all of it. How much flour and water does he need, and what mass of pastry will he make?
::: solution
The butter is $4$ parts, so one part is $250 \div 4 = 62.5$ g.

Flour: $8 \times 62.5 = 500$ g. Water: $1 \times 62.5 = 62.5$ g.

Total: $13$ parts, $13 \times 62.5 = 812.5$ g. (Check: $500 + 250 + 62.5 = 812.5$ g.)
:::
:::

## When you know the difference {#sec-difference}

::: theorem The difference between two shares {#thm-difference}
If two quantities are in the ratio $a : b$ with $a > b$, and the first is larger than the second by $D$, then one part is

$$
\frac{D}{a - b}.
$$ {#eq-difference}
:::

::: proof
The first quantity is $a$ parts and the second is $b$ parts, so the first is larger by $a - b$ parts. We are told this difference is $D$, so $a - b$ parts $= D$, and one part is $\frac{D}{a-b}$.
:::

::: example Ages in a ratio {#ex-ages}
The ratio of Sam's age to Tia's age is $5 : 3$. Sam is $8$ years older than Tia. How old is each of them?
::: solution
The difference is $5 - 3 = 2$ parts, and it is $8$ years. So one part is $8 \div 2 = 4$ years.

Sam: $5 \times 4 = 20$ years. Tia: $3 \times 4 = 12$ years.

Check: $20 - 12 = 8$ ✓, and $20 : 12 = 5 : 3$ ✓.
:::
:::

::: intuition A bar model
Draw Sam's age as $5$ equal boxes and Tia's age as $3$ boxes of the same size, one bar above the other. The bars line up for $3$ boxes, and Sam's bar sticks out by $2$ boxes. Those $2$ boxes are the $8$ years, so each box is $4$ years. Bar models like this turn any ratio problem into "what is one box worth?".
:::

## Ratio problems with a change {#sec-change}

In harder problems, the ratio changes because something is added or taken away. The trick is to call one part $k$, write each quantity in terms of $k$, and turn the new ratio into an equation, as in [[expressions-and-equations/linear-equations]].

::: example Taking some away {#ex-change}
A box contains red and blue pens in the ratio $4 : 1$. When $12$ red pens are taken out, the ratio of red to blue becomes $2 : 1$. How many pens of each colour were in the box at first?
::: solution
Let one part be $k$: at first there are $4k$ red pens and $k$ blue pens.

After removing $12$ red pens, there are $4k - 12$ red and still $k$ blue. The new ratio $2 : 1$ means the red pens are twice the blue ones:

$$
4k - 12 = 2k.
$$

So $2k = 12$ and $k = 6$. At first there were $4 \times 6 = 24$ red pens and $6$ blue pens.

Check: after removing $12$ red there are $12$ red and $6$ blue, and $12 : 6 = 2 : 1$. ✓
:::
:::

::: warning The parts change size when the ratio changes
In [[#ex-change]] the blue pens were $1$ part before and $1$ part after, but these "parts" are different sizes: $6$ pens before and $6$ pens after only because the blue pens did not change. Never treat a part of the old ratio and a part of the new ratio as equal unless a quantity that stays fixed tells you so. Working with $k$ and an equation avoids this trap.
:::

::: quiz
Paint is mixed from blue and white in the ratio $2 : 3$. A painter needs $15$ litres of paint. How much blue paint is needed?
- [ ] $10$ litres
- [x] $6$ litres
- [ ] $7.5$ litres
- [ ] $9$ litres
::: solution
There are $5$ parts, so one part is $15 \div 5 = 3$ litres. Blue is $2$ parts: $6$ litres (and white is $9$ litres).
:::
:::

::: application Partnerships and mixtures
Sharing in a ratio is how partners divide the profit of a business: if three people invest £$2000$, £$3000$ and £$5000$, they share any profit in the ratio $2 : 3 : 5$. The same arithmetic mixes concrete (cement, sand and gravel in a ratio such as $1 : 2 : 4$), makes up medicines and fertilisers, and sets the amounts in a recipe.
:::

::: widget chart
data: Jo=2000; Raj=3000; Lin=5000
type: bar
switch: true
edit: true
xlabel: Partner
ylabel: Pounds invested
caption: Three partners invest £$2000$, £$3000$ and £$5000$, the ratio $2 : 3 : 5$. Switch to the pie chart: each slice shows the fraction of the profit that partner should receive — $\frac{2}{10}$, $\frac{3}{10}$ and $\frac{5}{10}$. Change the amounts with the steppers and watch the fair shares change.
:::

::: remark Which method to use?
Every problem in this lesson comes down to one question: **what is one part worth?** Look for the piece of information that lets you find it. If you know the total, divide by the sum of the parts; if you know one share, divide by its own number of parts; if you know a difference, divide by the difference of the parts. Once one part is known, everything else is multiplication.
:::

::: history Sharing in proportion in history
Problems about sharing fairly in a ratio are among the oldest written mathematics. *The Nine Chapters on the Mathematical Art*, the great Chinese collection of problems explained by Liu Hui in $263$ AD, has a whole chapter on distribution in proportion, with problems in which goods are shared among officials of different ranks in proportion to their rank. In Europe, Fibonacci's *Liber Abaci* ($1202$) taught merchants how to share the profit of a partnership in proportion to the money each partner had put in.
:::

## Where this leads {#sec-leads}

Sharing in a ratio is a special case of proportion: each share is proportional to its part of the ratio. In [[ratio-and-proportion/direct-proportion]] you will see the same "find one part, then multiply" idea as the **unitary method**. Writing ratio problems with an unknown $k$ is a step towards the algebra of [[expressions-and-equations/linear-equations]], and ratios of lengths, areas and volumes reappear in [[similarity-circles-vectors/similarity]].

::: summary
- To share $T$ in the ratio $a : b$, find one part $\frac{T}{a+b}$ and multiply it by $a$ and by $b$.
- Equivalently, the shares are $\frac{a}{a+b}$ and $\frac{b}{a+b}$ of the total.
- Always check that the shares add up to the total.
- If one share is known, divide it by its number of parts to find one part.
- If the difference $D$ between two shares is known, one part is $\frac{D}{a-b}$.
- When a ratio changes, call one part $k$, write each quantity in terms of $k$ and solve an equation.
:::

## Exercises {#sec-exercises}

::: exercise {#exr-share-60 level=1}
Share £$60$ in the ratio $1 : 2$.
::: solution
There are $3$ parts, so one part is £$60 \div 3 =$ £$20$. The shares are £$20$ and £$40$.
:::
:::

::: exercise {#exr-stickers level=1 check="45"}
$72$ stickers are shared between Ella and Finn in the ratio $5 : 3$. How many stickers does Ella get?
::: solution
There are $5 + 3 = 8$ parts, so one part is $72 \div 8 = 9$ stickers. Ella gets $5 \times 9 = 45$ stickers (and Finn gets $27$).
:::
:::

::: exercise {#exr-ribbon level=1}
A $90$ cm ribbon is cut into three pieces whose lengths are in the ratio $2 : 3 : 4$. How long is each piece?
::: solution
There are $2 + 3 + 4 = 9$ parts, so one part is $90 \div 9 = 10$ cm. The pieces are $20$ cm, $30$ cm and $40$ cm, which add up to $90$ cm.
:::
:::

::: exercise {#exr-class level=2 check="81"}
In a school year, the ratio of boys to girls is $4 : 5$. There are $45$ girls. How many pupils are there altogether?
::: solution
The girls are $5$ parts, so one part is $45 \div 5 = 9$ pupils. The boys are $4$ parts, $4 \times 9 = 36$ boys. Altogether there are $9$ parts: $36 + 45 = 81$ pupils.
:::
:::

::: exercise {#exr-difference level=2 check="49"}
Ali and Beth share some money in the ratio $7 : 2$. Ali gets £$35$ more than Beth. How much does Ali get?
::: solution
The difference is $7 - 2 = 5$ parts, and it is £$35$, so one part is £$7$. Ali gets $7 \times$ £$7 =$ £$49$ (and Beth gets £$14$; indeed £$49 -$ £$14 =$ £$35$).
:::
:::

::: exercise {#exr-triangle level=2 check="90"}
The angles of a triangle are in the ratio $2 : 3 : 5$. Find the largest angle, in degrees.
::: solution
The angles of a triangle add up to $180°$. There are $2 + 3 + 5 = 10$ parts, so one part is $18°$. The angles are $36°$, $54°$ and $90°$; the largest is $90°$ (so the triangle is right-angled).
:::
:::

::: exercise {#exr-paint level=2 check="2.4"}
Orange paint is made by mixing red and yellow paint in the ratio $3 : 2$. How many litres of red paint are needed to make $4$ litres of orange paint?
::: solution
There are $5$ parts, so one part is $4 \div 5 = 0.8$ litres. Red is $3$ parts: $3 \times 0.8 = 2.4$ litres.
:::
:::

::: exercise {#exr-give level=3 check="60"}
Ann and Bea have money in the ratio $3 : 2$. Ann gives Bea £$10$, and then they have the same amount. How much did Ann have at the start?
::: hint
Let Ann have $3k$ pounds and Bea $2k$ pounds at the start.
:::
::: solution
After the gift, Ann has $3k - 10$ and Bea has $2k + 10$. These are equal:

$$
3k - 10 = 2k + 10,
$$

so $k = 20$. Ann had $3 \times 20 =$ £$60$ and Bea had £$40$. Check: after the gift both have £$50$. ✓
:::
:::

::: exercise {#exr-beads level=3 check="24"}
A bag contains red and blue beads in the ratio $3 : 4$. After $14$ more red beads are added, the ratio of red to blue is $4 : 3$. How many blue beads are in the bag?
::: hint
The number of blue beads does not change. Write the new ratio as an equation in $k$.
:::
::: solution
At first there are $3k$ red and $4k$ blue beads. Afterwards there are $3k + 14$ red and $4k$ blue, and

$$
\frac{3k + 14}{4k} = \frac43.
$$

Multiplying both sides by $12k$: $3(3k + 14) = 16k$, so $9k + 42 = 16k$, $7k = 42$ and $k = 6$. There are $4 \times 6 = 24$ blue beads.

Check: red beads $18 + 14 = 32$, blue $24$, and $32 : 24 = 4 : 3$. ✓
:::
:::

::: exercise {#exr-why level=3}
Explain why sharing £$60$ in the ratio $2 : 3$ and in the ratio $4 : 6$ gives the same shares, using [[#thm-share]].
::: solution
By [[#thm-share]], in the ratio $2 : 3$ the first share is $\frac{2}{2+3} \times 60 = \frac25 \times 60 =$ £$24$. In the ratio $4 : 6$ it is $\frac{4}{4+6} \times 60 = \frac{4}{10} \times 60 =$ £$24$. In general, multiplying every part of the ratio by $k$ multiplies both the top and the bottom of $\frac{a}{a+b}$ by $k$:

$$
\frac{ka}{ka + kb} = \frac{ka}{k(a+b)} = \frac{a}{a+b},
$$

so the fraction — and therefore each share — is unchanged. Equivalent ratios always give the same shares. (Here the second share is £$36$ either way.)
:::
:::
