Mia puts £$1000$ into a savings account that pays $10\%$ interest a year. After one year she has £$1100$. After two years, does she have £$1200$? That depends on what the $10\%$ is $10\%$ **of**. If the bank pays $10\%$ of the original £$1000$ every year, she has £$1200$. But most savings accounts pay interest on everything in the account, including last year's interest — then the second year's interest is $10\%$ of £$1100$, which is £$110$, and she has £$1210$.

The difference of £$10$ looks small. But over many years it grows enormously, because interest is earned on interest, which is earned on interest… This lesson explains the two kinds of interest, simple and compound, and the formula that describes any repeated percentage change — growth of savings or populations, and decrease in value, called depreciation.

The key tool is the multiplier from [[ratio-and-proportion/percentage-change]]: a change of $r\%$ multiplies an amount by $1 \pm \frac{r}{100}$.

## Simple interest {#sec-simple}

When you save money, the bank pays you **interest** for the use of it; when you borrow, you pay interest. The amount saved or borrowed is called the **principal**, and the interest is a percentage of it per year, the **rate**.

::: definition Simple interest {#def-simple}
With **simple interest**, the interest each year is the same: $r\%$ of the original principal $P$. After $n$ years the total interest is

$$
I = \frac{P \times r \times n}{100},
$$ {#eq-simple}

and the account holds $P + I$.
:::

::: example Simple interest {#ex-simple}
£$2000$ is invested at $3\%$ simple interest per year. How much is in the account after $4$ years?
::: solution
Interest per year: $3\%$ of £$2000$ is £$60$. Over $4$ years: $4 \times$ £$60 =$ £$240$. Using the formula, $I = \frac{2000 \times 3 \times 4}{100} = 240$.

The account holds £$2000 +$ £$240 =$ £$2240$.
:::
:::

With simple interest the amount grows by the same number of pounds each year: it goes up in equal steps, like a linear sequence (see [[sequences-and-graphs/sequences]]).

## Compound interest {#sec-compound}

::: definition Compound interest {#def-compound}
With **compound interest**, the interest earned each year is added to the account, and the next year's interest is worked out on the new, larger amount. The interest is said to be **compounded** each year.
:::

Each year, the amount in the account increases by $r\%$, so it is multiplied by the same multiplier $1 + \frac{r}{100}$. For Mia's £$1000$ at $10\%$:

| years | $0$ | $1$ | $2$ | $3$ |
|---|---|---|---|---|
| simple interest | £$1000$ | £$1100$ | £$1200$ | £$1300$ |
| compound interest | £$1000$ | £$1100$ | £$1210$ | £$1331$ |

The compound amounts are $1000$, $1000 \times 1.1$, $1000 \times 1.1^2$, $1000 \times 1.1^3$: powers of the multiplier.

::: theorem The compound interest formula {#thm-compound}
If a principal $P$ earns compound interest at $r\%$ per year, the amount after $n$ years is

$$
A = P\left(1 + \frac{r}{100}\right)^n.
$$ {#eq-compound}
:::

::: proof
Write $m = 1 + \frac{r}{100}$ for the yearly multiplier. After $1$ year the amount is $Pm$. Each further year multiplies the amount by $m$ again ([[ratio-and-proportion/percentage-change#thm-successive]]), so after $2$ years it is $Pm \times m = Pm^2$, after $3$ years $Pm^3$, and so on: each year adds one more factor $m$. After $n$ years there are $n$ factors, so the amount is $Pm^n$.
:::

::: example Compound interest {#ex-compound}
£$2000$ is invested at $3\%$ compound interest per year. How much is in the account after $4$ years? Compare with [[#ex-simple]].
::: solution
Multiplier $1.03$, so $A = 2000 \times 1.03^4 = 2251.0176\ldots$. To the nearest penny, the account holds £$2251.02$.

With simple interest it held £$2240$. Compound interest gives £$11.02$ more, because from the second year onwards interest is also paid on earlier interest.
:::
:::

::: intuition Why compound growth speeds up
With simple interest, the money that earns interest is always the same £$1000$, so the yearly gain is always the same. With compound interest, the money that earns interest gets bigger every year, so the yearly gain gets bigger too: £$100$, then £$110$, then £$121$, then £$133.10$. The gains themselves grow by $10\%$ a year. A snowball rolling downhill is a good picture: the bigger it is, the more snow it picks up on each turn, and the faster it grows. This is why the compound curve bends upwards while the simple-interest line stays straight — and why, given enough time, compound interest always wins.
:::

::: widget plot
f: 1000*(1 + r/100)^x; 1000*(1 + r*x/100)
sliders: r=10:1:15:1
x: 0, 30
y: 0, 20000
labels: \text{compound}; \text{simple}
points: 3,1331; 3,1300
caption: £$1000$ invested at $r\%$ for $x$ years. Simple interest gives a straight line: the same number of pounds each year. Compound interest gives a curve that bends upwards, because each year's growth is bigger than the last. At $10\%$ the two are close for the first few years (the marked points at $3$ years: £$1331$ and £$1300$), but after $30$ years compound interest gives about £$17\,449$ and simple interest only £$4000$. Change $r$ and watch the gap.
:::

::: warning Compound interest is not n lots of r%
A common mistake is to work out $4 \times 3\% = 12\%$ and add $12\%$ to £$2000$. That is **simple** interest, £$2240$. For compound interest you must use the multiplier $n$ times, $1.03^4$, not $1 + 4 \times 0.03$. Since $1.03^4 = 1.1255\ldots$, four years at $3\%$ compound is an increase of about $12.55\%$, not $12\%$.
:::

::: quiz
£$500$ is invested at $4\%$ compound interest per year. Which calculation gives the amount after $6$ years?
- [ ] $500 \times 1.24$
- [ ] $500 \times 1.4^6$
- [x] $500 \times 1.04^6$
- [ ] $500 \times 0.04^6$
::: solution
The multiplier for a $4\%$ increase is $1.04$, used once for each of the $6$ years: $500 \times 1.04^6$. The first option is simple interest; $1.4$ would be a $40\%$ increase; and $0.04^6$ is a tiny number, because $0.04$ is the interest alone, not the new amount.
:::
:::

## Growth and depreciation {#sec-growth}

The same formula describes anything that changes by the same percentage every year (or every hour, or every generation): a growing population, a colony of bacteria, or a car that loses value as it gets older.

::: theorem Repeated percentage change {#thm-repeated}
If a quantity starts at $A_0$ and changes by the same multiplier $m$ in each time period, then after $n$ periods it is

$$
A_n = A_0 \times m^n.
$$ {#eq-repeated}

For an increase of $r\%$ per period, $m = 1 + \frac{r}{100}$; for a decrease of $r\%$ per period, called **depreciation** when it is a loss of value, $m = 1 - \frac{r}{100}$.
:::

::: proof
The proof is that of [[#thm-compound]] with any multiplier $m$ in place of $1 + \frac{r}{100}$: after each period one more factor $m$ appears, so after $n$ periods there are $n$ of them.
:::

::: example Depreciation of a car {#ex-car}
A new car costs £$18\,000$. Its value falls by $15\%$ each year. What is it worth after $3$ years?
::: solution
The multiplier is $1 - 0.15 = 0.85$. After $3$ years the value is

$$
18\,000 \times 0.85^3 = 18\,000 \times 0.614125 = 11\,054.25.
$$

The car is worth £$11\,054.25$.
:::
:::

::: warning Depreciation of 15% for 3 years is not 45%
Taking $3 \times 15\% = 45\%$ off would leave $55\%$, £$9900$. But each year's $15\%$ is taken from a smaller value than the year before, so less is lost: $0.85^3 = 0.614\ldots$, a loss of about $38.6\%$. And a car does not lose all its value after $\frac{100}{15} \approx 6.7$ years — repeated percentage decrease makes a value smaller and smaller but never zero.
:::

::: example Bacteria {#ex-bacteria}
A culture contains $500$ bacteria, and the number doubles every hour. How many are there after $6$ hours?
::: solution
Doubling is an increase of $100\%$, multiplier $2$. After $6$ hours: $500 \times 2^6 = 500 \times 64 = 32\,000$ bacteria.
:::
:::

## Working backwards and finding the time {#sec-backwards}

The formula $A = P m^n$ links four quantities: the starting amount, the multiplier, the number of periods and the final amount. If you know three of them, you can find the fourth. Finding the final amount is what we have done so far; the examples below find each of the other three in turn, and each needs a different idea.

::: example Finding the original amount {#ex-original}
Some money was invested at $4\%$ compound interest per year. After $3$ years the account holds £$5624.32$. How much was invested?
::: solution
$P \times 1.04^3 = 5624.32$, and $1.04^3 = 1.124864$. So

$$
P = \frac{5624.32}{1.124864} = 5000.
$$

£$5000$ was invested. (This is a reverse percentage problem, as in [[ratio-and-proportion/percentage-change#thm-reverse]], with the multiplier $1.04^3$.)
:::
:::

::: example How long to double? {#ex-double}
How many whole years does it take for an investment to double at $6\%$ compound interest per year?
::: solution
We need the smallest whole number $n$ with $1.06^n \ge 2$; the size of the investment does not matter. Try values, using the previous power each time:

$1.06^{10} = 1.790\ldots$, $1.06^{11} = 1.898\ldots$, $1.06^{12} = 2.012\ldots$

After $11$ years the money has not quite doubled, and after $12$ years it has. So it takes $12$ years.
:::
:::

::: example Finding the rate {#ex-rate}
An investment grows from £$4000$ to £$4840$ in $2$ years with compound interest. What is the yearly rate?
::: solution
The overall multiplier is $\frac{4840}{4000} = 1.21$. For two years at the same rate, $m^2 = 1.21$, so $m = \sqrt{1.21} = 1.1$. The rate is $10\%$ per year.
:::
:::

::: quiz
A computer loses $20\%$ of its value each year. After $2$ years, what percentage of its original value is it worth?
- [ ] $60\%$
- [x] $64\%$
- [ ] $80\%$
- [ ] $40\%$
::: solution
The multiplier is $0.8$ each year, so after $2$ years it is $0.8^2 = 0.64$ of the original value, that is $64\%$. The answer $60\%$ wrongly takes away $2 \times 20\% = 40\%$.
:::
:::

## Interest more than once a year {#sec-periods}

The "period" in [[#thm-repeated]] need not be a year. Some accounts add interest every month, and the rate is then quoted for the month — or a yearly rate is split into twelve monthly rates. The formula is the same; you just count months instead of years.

::: example Monthly interest {#ex-monthly}
A savings account pays $0.5\%$ interest per month, compounded monthly. £$1000$ is saved for one year. How much is in the account at the end, and what yearly percentage rate does this match?
::: solution
The monthly multiplier is $1.005$, applied $12$ times:

$$
1000 \times 1.005^{12} = 1000 \times 1.06167\ldots = 1061.68\ldots
$$

so the account holds £$1061.68$. Over the year the money has grown by $6.17\%$ (to $2$ decimal places), a little more than $12 \times 0.5\% = 6\%$, because each month's interest also earns interest in the months that follow.
:::
:::

This is why banks advertise an **annual equivalent rate**: the single yearly percentage that has the same effect as all the smaller, more frequent additions. To compare two accounts fairly, compare their yearly multipliers.

::: widget plot
f: 18000*(1 - r/100)^x
sliders: r=15:5:40:5
x: 0, 10
y: 0, 18000
points: 3,11054.25
caption: The value of an £$18\,000$ car that loses $r\%$ a year, after $x$ years. With $r = 15$ the marked point is [[#ex-car]]: about £$11\,054$ after $3$ years. The curve falls steeply at first and then more and more gently: each year's loss is $r\%$ of a smaller value. Increase $r$ — the car loses value faster, but the curve still never reaches zero.
:::

::: application Borrowing costs too
Compound interest works for lenders as well as savers. A debt on which no payments are made grows by the interest rate every period, and interest is charged on unpaid interest. At $20\%$ a year, a debt of £$1000$ becomes $1000 \times 1.2^5 \approx$ £$2488$ after five years. This is why it matters so much to compare interest rates before borrowing, and why paying off a debt early saves money.
:::

::: history Interest on interest
Charging interest is as old as written records: clay tablets from ancient Mesopotamia record loans of grain and silver with interest. In $1683$ the Swiss mathematician Jacob Bernoulli asked what happens if interest is added more often — every half-year, every month, every day. He found that the amount does not grow without limit; at $100\%$ a year, compounding more and more often brings £$1$ close to about £$2.718$ — the number now called $e$, one of the most important numbers in mathematics.
:::

## Where this leads {#sec-leads}

Repeated multiplication by the same number is **exponential growth** or **decay**, the subject of [[exponentials-and-logarithms/exponential-growth]]; there you will also see how to find $n$ in [[#ex-double]] exactly, using [[exponentials-and-logarithms/logarithms]]. The amounts $P, Pm, Pm^2, \dots$ form a geometric sequence, studied in [[sequences-and-proof/geometric-sequences]], and Bernoulli's question leads to [[exponentials-and-logarithms/e-and-ln]].

::: summary
- Simple interest pays $r\%$ of the original principal every year: $I = \frac{Prn}{100}$.
- Compound interest pays interest on the interest too: $A = P\left(1 + \frac{r}{100}\right)^n$.
- Any repeated change by $r\%$ per period multiplies by $m = 1 \pm \frac{r}{100}$ each period: $A_n = A_0 m^n$.
- Depreciation uses $m = 1 - \frac{r}{100}$; $n$ years at $r\%$ is not a change of $n \times r\%$.
- To find the original amount, divide by $m^n$; to find the time, try powers until the target is reached.
- Simple interest grows in equal steps (a straight line); compound interest grows faster and faster (a curve).
:::

## Exercises {#sec-exercises}

::: exercise {#exr-simple level=1 check="60"}
Find the simple interest, in pounds, on £$500$ invested at $4\%$ per year for $3$ years.
::: solution
$I = \frac{500 \times 4 \times 3}{100} = 60$, so £$60$.
:::
:::

::: exercise {#exr-multiplier level=1 check="1.025"}
Write down the yearly multiplier for growth of $2.5\%$ per year.
::: solution
$1 + \frac{2.5}{100} = 1.025$.
:::
:::

::: exercise {#exr-two-years level=1 check="1210"}
£$1000$ is invested at $10\%$ compound interest per year. How much is in the account after $2$ years, in pounds?
::: solution
$1000 \times 1.1^2 = 1000 \times 1.21 = 1210$, so £$1210$.
:::
:::

::: exercise {#exr-five-years level=2 check="3312.24"}
£$3000$ is invested at $2\%$ compound interest per year. How much is in the account after $5$ years? Give your answer to the nearest penny.
::: solution
$3000 \times 1.02^5 = 3000 \times 1.1040808\ldots = 3312.2424\ldots$, so £$3312.24$.
:::
:::

::: exercise {#exr-phone level=2 check="450"}
A phone bought for £$800$ loses $25\%$ of its value each year. What is it worth after $2$ years, in pounds?
::: solution
Multiplier $0.75$: $800 \times 0.75^2 = 800 \times 0.5625 = 450$, so £$450$.
:::
:::

::: exercise {#exr-years level=2 check="5"}
£$2000$ is invested at $5\%$ compound interest per year. After how many whole years will the account first hold more than £$2500$?
::: solution
We need $2000 \times 1.05^n > 2500$, that is $1.05^n > 1.25$. Trying values: $1.05^4 = 1.2155\ldots$ (£$2431.01$), $1.05^5 = 1.2762\ldots$ (£$2552.56$). So it first holds more than £$2500$ after $5$ years.
:::
:::

::: exercise {#exr-compare level=2}
Which is worth more after $3$ years: £$1000$ at $10\%$ simple interest, or £$1000$ at $9\%$ compound interest? Show your working.
::: solution
Simple: $1000 + 3 \times 100 =$ £$1300$. Compound: $1000 \times 1.09^3 = 1000 \times 1.295029 =$ £$1295.03$. After $3$ years the simple interest account is worth slightly more. (Over a longer time the compound account would overtake it.)
:::
:::

::: exercise {#exr-rate level=3 check="10"}
An investment grows from £$6400$ to £$7744$ in $2$ years with compound interest. Find the yearly interest rate, as a percentage.
::: hint
The overall multiplier is the square of the yearly multiplier.
:::
::: solution
Overall multiplier: $\frac{7744}{6400} = 1.21$. So $m^2 = 1.21$ and $m = 1.1$: the rate is $10\%$ per year.
:::
:::

::: exercise {#exr-original level=3 check="10000"}
A machine loses $10\%$ of its value each year. After $3$ years it is worth £$7290$. What was it worth when new, in pounds?
::: solution
$\text{original} \times 0.9^3 = 7290$, and $0.9^3 = 0.729$. So the original value was $7290 \div 0.729 =$ £$10\,000$.
:::
:::

::: exercise {#exr-overtake level=3 check="9"}
Account A pays $6\%$ simple interest per year; account B pays $5\%$ compound interest per year. £$1000$ is put into each. After how many whole years is account B first worth more than account A?
::: hint
Account A grows by £$60$ every year. Make a table of both accounts, year by year.
:::
::: solution
Account A holds $1000 + 60n$; account B holds $1000 \times 1.05^n$.

| years $n$ | $7$ | $8$ | $9$ |
|---|---|---|---|
| A | £$1420$ | £$1480$ | £$1540$ |
| B | £$1407.10$ | £$1477.46$ | £$1551.33$ |

After $8$ years A is still ahead, but after $9$ years B is worth more. Compound growth starts slower but eventually overtakes any simple interest, because its yearly increase keeps getting bigger while A's stays at £$60$.
:::
:::
