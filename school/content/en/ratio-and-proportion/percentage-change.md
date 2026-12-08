A pair of trainers costs £$80$. The price goes up by $15\%$; later the shop has a sale with "$15\%$ off". Is the price back to £$80$? Most people guess yes. In fact the sale price is £$78.20$ — less than where it started. By the end of this lesson you will see exactly why, and you will be able to handle every kind of percentage change in one or two lines of working.

You already know how to find a percentage of an amount ([[decimals-and-percentages/percentages]]) and how to switch between percentages, fractions and decimals ([[decimals-and-percentages/fractions-decimals-percentages]]). The new idea in this lesson is the **multiplier**: a single number that does a whole percentage change in one multiplication. With multipliers you can increase and decrease, find the percentage by which something has changed, work backwards to the original amount, and combine several changes in a row.

## Increase and decrease with a multiplier {#sec-multiplier}

To increase £$80$ by $15\%$, you could find $15\%$ of £$80$ — that is £$12$ — and add it on: £$92$. But there is a shorter way. The new price is the old price **plus** $15\%$ of it, that is $100\% + 15\% = 115\%$ of the old price. And $115\%$ as a decimal is $1.15$. So the new price is $80 \times 1.15 = 92$.

::: definition Multiplier {#def-multiplier}
A **multiplier** is the number you multiply an amount by to change it. For a percentage change, the multiplier is the new amount as a decimal fraction of the original amount:

$$
\text{new amount} = \text{original amount} \times \text{multiplier}.
$$ {#eq-multiplier}
:::

::: theorem Multipliers for percentage change {#thm-multiplier}
Increasing an amount by $r\%$ is the same as multiplying it by $1 + \dfrac{r}{100}$. Decreasing an amount by $r\%$ is the same as multiplying it by $1 - \dfrac{r}{100}$.
:::

::: proof
Let the original amount be $A$. An increase of $r\%$ adds $\frac{r}{100} \times A$, so the new amount is

$$
A + \frac{r}{100} A = \left(1 + \frac{r}{100}\right) A,
$$

using the distributive law to take out the common factor $A$. A decrease of $r\%$ takes away $\frac{r}{100} \times A$, which in the same way leaves $\left(1 - \frac{r}{100}\right) A$.
:::

So a $15\%$ increase has multiplier $1.15$; a $3\%$ increase has multiplier $1.03$ (not $1.3$, which would be a $30\%$ increase); a $12\%$ decrease has multiplier $0.88$; a $100\%$ increase doubles, with multiplier $2$. A multiplier **bigger than $1$** means an increase, and one **smaller than $1$** means a decrease.

::: example Using multipliers {#ex-multiplier}
(a) Increase £$80$ by $15\%$.

(b) Decrease $250$ g by $12\%$.

(c) A town of $18\,400$ people grows by $2.5\%$. What is the new population?
::: solution
(a) Multiplier $1 + 0.15 = 1.15$: $80 \times 1.15 = 92$, so £$92$.

(b) Multiplier $1 - 0.12 = 0.88$: $250 \times 0.88 = 220$ g.

(c) Multiplier $1 + 0.025 = 1.025$: $18\,400 \times 1.025 = 18\,860$ people.
:::
:::

::: widget plot
f: (1 + r/100)*x; x
sliders: r=15:-50:100:5
x: 0, 100
y: 0, 200
labels: \text{new amount}; \text{no change}
points: 80,92
caption: The new amount (up) plotted against the original amount (across) for a change of $r\%$. Every percentage change is a direct proportion: a straight line through the origin whose gradient is the multiplier $1 + \frac{r}{100}$. With $r = 15$ the marked point shows £$80$ becoming £$92$. Make $r$ negative for a decrease: the line drops below the "no change" line $y = x$.
:::

::: quiz
What is the multiplier for a decrease of $4\%$?
- [ ] $0.4$
- [ ] $1.04$
- [x] $0.96$
- [ ] $0.6$
::: solution
A decrease of $4\%$ leaves $100\% - 4\% = 96\%$ of the amount, and $96\% = 0.96$. The multiplier $0.6$ would be a $40\%$ decrease, and $0.4$ a $60\%$ decrease.
:::
:::

## Finding a percentage change {#sec-finding}

Often you know the old and new amounts and want to describe the change as a percentage — "prices rose by $6\%$", "the tree grew by $12\%$".

::: definition Percentage change {#def-change}
The **percentage change** from an original amount to a new amount is

$$
\text{percentage change} = \frac{\text{new} - \text{original}}{\text{original}} \times 100\%.
$$ {#eq-change}

A positive answer is a percentage increase; a negative answer is a percentage decrease.
:::

The change is compared with the **original** amount, because a percentage change answers the question "by what percentage of what it was did it change?". Equivalently, divide new by original to get the multiplier, and read off the percentage: a multiplier of $1.15$ means $15\%$ up, $0.88$ means $12\%$ down.

::: example Percentage increase and decrease {#ex-find}
(a) A puppy's mass goes from $4.0$ kg to $4.6$ kg. Find the percentage increase.

(b) A plank is cut down from $1.25$ m to $1.10$ m. Find the percentage decrease.
::: solution
(a) Change $= 4.6 - 4.0 = 0.6$ kg. As a fraction of the original: $\frac{0.6}{4.0} = 0.15$. So the mass increased by $15\%$. (Or: multiplier $\frac{4.6}{4.0} = 1.15$, which means $15\%$ up.)

(b) Change $= 1.10 - 1.25 = -0.15$ m. As a fraction of the original: $\frac{-0.15}{1.25} = -0.12$. So the length decreased by $12\%$. (Or: multiplier $\frac{1.10}{1.25} = 0.88$, which means $12\%$ down.)
:::
:::

::: example Profit and loss {#ex-profit}
A market trader buys a bicycle for £$120$ and sells it for £$150$. A second bicycle, bought for £$150$, has to be sold for £$120$. Find the percentage profit on the first and the percentage loss on the second.
::: solution
First bicycle: the profit is £$30$, and the original amount (what the trader paid) is £$120$. Percentage profit $= \frac{30}{120} \times 100\% = 25\%$.

Second bicycle: the loss is also £$30$, but now the original amount is £$150$. Percentage loss $= \frac{30}{150} \times 100\% = 20\%$.

The same £$30$ is a different percentage, because it is compared with a different starting amount.
:::
:::

::: remark Percentages and percentage points
If an interest rate goes from $2\%$ to $3\%$, it has risen by **one percentage point** — but by $50\%$ of its old value, since $\frac{3 - 2}{2} = 0.5$. Both statements are true, and they describe the same change. When percentages themselves change, read carefully to see whether a report means percentage points (a difference) or a percentage change (a comparison with the original).
:::

::: warning Divide by the original, not the new amount
From £$40$ to £$50$ is an increase of £$10$, which is $\frac{10}{40} = 25\%$. Dividing by the new amount, $\frac{10}{50} = 20\%$, answers a different question. That is also why going **back** from £$50$ to £$40$ is a decrease of only $20\%$: the same £$10$ is now compared with a bigger starting amount.
:::

## Reverse percentages {#sec-reverse}

In a sale, a coat is labelled "£$36$ — now $20\%$ off". What was the price before the sale? The **original** amount is the unknown, and the new amount is known. The trap is that the $20\%$ was worked out from a number we have not been given. We know that £$36$ is what is left, $80\%$ of the original — so the question is really "$80\%$ of what is £$36$?". One way to answer it is the unitary method: if $80\%$ is £$36$, then $1\%$ is £$0.45$ and $100\%$ is £$45$. Multipliers do the same in one step.

::: theorem Reverse percentages {#thm-reverse}
If an amount has been changed by a multiplier $m$, the original amount is

$$
\text{original} = \frac{\text{new}}{m}.
$$ {#eq-reverse}
:::

::: proof
By [[#eq-multiplier]], $\text{new} = \text{original} \times m$. Dividing both sides by $m$ (which is not zero) gives $\text{original} = \frac{\text{new}}{m}$. In words: dividing undoes multiplying.
:::

::: example A sale price {#ex-sale}
After a reduction of $20\%$, a coat costs £$36$. What was the original price?
::: solution
A $20\%$ decrease has multiplier $0.8$, so original $\times 0.8 = 36$. The original price is $36 \div 0.8 =$ £$45$.

Check: $20\%$ of £$45$ is £$9$, and £$45 -$ £$9 =$ £$36$. ✓
:::
:::

::: example Removing VAT {#ex-vat}
A bill of £$84$ includes VAT (a tax) at $20\%$. What was the price before VAT was added?
::: solution
Adding $20\%$ VAT has multiplier $1.2$. So the price before VAT is $84 \div 1.2 =$ £$70$.

Check: $20\%$ of £$70$ is £$14$, and £$70 +$ £$14 =$ £$84$. ✓
:::
:::

::: warning Do not take the percentage of the new amount
A tempting but wrong method for [[#ex-vat]] is "take $20\%$ off £$84$": $84 \times 0.8 =$ £$67.20$. But the $20\%$ was $20\%$ of the price **before** VAT, not of £$84$. Check the wrong answer: £$67.20$ plus $20\%$ is £$80.64$, not £$84$. The safe method is always to divide by the multiplier.
:::

::: quiz
After a $25\%$ increase, a price is £$60$. What was it before the increase?
- [ ] £$45$
- [x] £$48$
- [ ] £$35$
- [ ] £$75$
::: solution
The multiplier is $1.25$, so the original is $60 \div 1.25 =$ £$48$. Check: $48 \times 1.25 = 60$. ✓ Taking $25\%$ off £$60$ gives £$45$, which is wrong: £$45$ increased by $25\%$ is £$56.25$.
:::
:::

## One change after another {#sec-successive}

::: theorem Successive percentage changes {#thm-successive}
If an amount is changed by a multiplier $m_1$ and then the result is changed by a multiplier $m_2$, the overall change has multiplier $m_1 \times m_2$.
:::

::: proof
Start with $A$. After the first change it is $A m_1$. The second change multiplies this new amount by $m_2$, giving $(A m_1) m_2 = A (m_1 m_2)$. So the overall effect is one multiplication by $m_1 m_2$.
:::

Now the trainers from the start of the lesson make sense. Going up $15\%$ and then down $15\%$ multiplies the price by $1.15 \times 0.85 = 0.9775$. That is less than $1$: overall a decrease of $2.25\%$, and £$80 \times 0.9775 =$ £$78.20$. The $15\%$ decrease was taken from a **larger** amount than the $15\%$ increase, so more came off than went on.

::: widget numberline
range: 80, 120
step: 5
start: 100
jumps: +10; -11
stepwise: true
caption: Start at £$100$. Press *Next hop*: a $10\%$ increase adds £$10$ and reaches £$110$. Press again: a $10\%$ decrease of £$110$ takes away £$11$, landing at £$99$ — not back at £$100$. The two changes combine to the multiplier $1.1 \times 0.9 = 0.99$, a $1\%$ decrease.
:::

::: example Two changes {#ex-two}
A jacket costs £$50$. Its price rises by $20\%$, and later falls by $15\%$. Find the final price and the overall percentage change.
::: solution
Overall multiplier: $1.2 \times 0.85 = 1.02$. Final price: $50 \times 1.02 =$ £$51$.

A multiplier of $1.02$ means an overall increase of $2\%$ — not $20\% - 15\% = 5\%$.

Step by step, as a check: $50 \times 1.2 = 60$, then $60 \times 0.85 = 51$. ✓
:::
:::

::: warning Percentages do not add
Successive percentage changes **multiply**; you cannot add or subtract the percentages. "Up $20\%$ then down $15\%$" is up $2\%$, not up $5\%$; "up $10\%$ then up $10\%$" is up $21\%$ (multiplier $1.1 \times 1.1 = 1.21$), not $20\%$. Each percentage is a percentage of a different amount.
:::

::: application Percentages in the news
Newspapers and adverts are full of percentage changes, and multipliers help you read them critically. If a share price falls by $50\%$ and then rises by $50\%$, its multiplier is $0.5 \times 1.5 = 0.75$: it has still lost a quarter of its value. "Prices up $3\%$ this year" (inflation) means a basket of shopping that cost £$100$ now costs about £$103$. And a "$100\%$ increase" in a very rare event may still leave it very rare — always ask "a percentage of what?".
:::

::: history Per centum
The words "per cent" come from the Latin *per centum*, "for each hundred". The Romans already worked with hundredths: the emperor Augustus introduced a tax of one hundredth on goods sold at auction. Merchants in medieval Italy calculated interest, profit and loss "per cento", and over the centuries the handwritten abbreviation of these words gradually became the sign $\%$ that we use today.
:::

## Where this leads {#sec-leads}

When the same percentage change happens again and again — interest every year, depreciation of a car — the multipliers multiply into a power. That is the subject of [[ratio-and-proportion/compound-interest]], and later of [[exponentials-and-logarithms/exponential-growth]]. Percentages of risks and of data appear throughout [[probability-and-statistics]].

::: summary
- An increase of $r\%$ has multiplier $1 + \frac{r}{100}$; a decrease of $r\%$ has multiplier $1 - \frac{r}{100}$.
- New amount $=$ original $\times$ multiplier; a multiplier above $1$ increases, below $1$ decreases.
- Percentage change $= \frac{\text{change}}{\text{original}} \times 100\%$ — always divide by the original.
- Reverse percentages: original $=$ new $\div$ multiplier. Never take the percentage of the new amount.
- Successive changes multiply their multipliers; percentages cannot be added.
- Up $r\%$ then down $r\%$ always ends below the start.
:::

## Exercises {#sec-exercises}

::: exercise {#exr-increase level=1 check="75"}
Increase £$60$ by $25\%$. Give the answer in pounds.
::: solution
Multiplier $1.25$: $60 \times 1.25 = 75$, so £$75$.
:::
:::

::: exercise {#exr-multiplier level=1 check="0.93"}
Write down the multiplier for a decrease of $7\%$.
::: solution
A $7\%$ decrease leaves $93\%$, so the multiplier is $0.93$.
:::
:::

::: exercise {#exr-find-change level=1 check="24"}
The number of birds visiting a garden rises from $50$ to $62$. Find the percentage increase.
::: solution
Change $= 62 - 50 = 12$. Percentage increase $= \frac{12}{50} \times 100\% = 24\%$.
:::
:::

::: exercise {#exr-tv level=2 check="350"}
In a sale, a television is reduced by $30\%$ to £$245$. What was the price before the sale, in pounds?
::: solution
Multiplier $0.7$, so the original price is $245 \div 0.7 =$ £$350$. Check: $30\%$ of £$350$ is £$105$, and £$350 -$ £$105 =$ £$245$. ✓
:::
:::

::: exercise {#exr-vat level=2 check="45"}
A price including VAT at $20\%$ is £$54$. What is the price before VAT, in pounds?
::: solution
Multiplier $1.2$, so the price before VAT is $54 \div 1.2 =$ £$45$. Check: $45 \times 1.2 = 54$. ✓
:::
:::

::: exercise {#exr-population level=2 check="11500"}
A village has $12\,500$ inhabitants. Over ten years the population falls by $8\%$. What is the new population?
::: solution
Multiplier $0.92$: $12\,500 \times 0.92 = 11\,500$.
:::
:::

::: exercise {#exr-up-down level=2 check="4"}
A price is increased by $20\%$ and the new price is then decreased by $20\%$. By what percentage has the price decreased overall?
::: solution
Overall multiplier $1.2 \times 0.8 = 0.96$, which leaves $96\%$ of the original price. The overall decrease is $4\%$.
:::
:::

::: exercise {#exr-back level=3 check="20"}
A shop raises all its prices by $25\%$. By what percentage must it reduce the new prices to bring them back to the original prices?
::: hint
Which multiplier $m$ satisfies $1.25 \times m = 1$?
:::
::: solution
We need $1.25 \times m = 1$, so $m = \frac{1}{1.25} = 0.8$. A multiplier of $0.8$ is a decrease of $20\%$. (For example, £$100$ becomes £$125$, and $20\%$ of £$125$ is £$25$, which brings it back to £$100$.) The answer is not $25\%$, because the reduction is a percentage of the larger price.
:::
:::

::: exercise {#exr-rectangle level=3 check="32"}
The length of a rectangle is increased by $10\%$ and its width by $20\%$. By what percentage does its area increase?
::: hint
Area $=$ length $\times$ width. What happens to each factor?
:::
::: solution
The new length is $1.1l$ and the new width is $1.2w$, so the new area is $1.1l \times 1.2w = 1.32\,lw$. The area is multiplied by $1.32$: an increase of $32\%$ — more than $10\% + 20\% = 30\%$.
:::
:::

::: exercise {#exr-half level=3}
Jo says: "If a price goes up by $50\%$ and then down by $50\%$, it ends where it started." Show that Jo is wrong, find the real overall change, and explain in words why the price does not return to the start.
::: solution
The overall multiplier is $1.5 \times 0.5 = 0.75$, so the price ends at $75\%$ of where it started: an overall decrease of $25\%$. For example, £$100$ rises to £$150$, then half of £$150$ (£$75$) is taken off, leaving £$75$.

In words: the $50\%$ increase is $50\%$ of the original price, but the $50\%$ decrease is $50\%$ of the **bigger**, increased price. So more is taken off than was added on.
:::
:::
