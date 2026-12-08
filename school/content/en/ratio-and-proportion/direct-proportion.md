Three notebooks cost £$4.20$. How much do seven cost? You probably already know what to do: find the cost of one notebook, £$1.40$, and multiply by seven to get £$9.80$. Behind this everyday calculation is an important idea. The cost **grows in step with** the number of notebooks: twice as many notebooks cost twice as much, ten times as many cost ten times as much, and no notebooks cost nothing. Quantities that behave like this are in **direct proportion**.

In this lesson you will define direct proportion exactly, use the unitary method and the formula $y = kx$ to solve problems, see why the graph is always a straight line through the origin, and use proportion to find the best buy in a shop.

## What direct proportion means {#sec-meaning}

::: definition Direct proportion {#def-direct}
Two quantities $x$ and $y$ are in **direct proportion** (or $y$ is **directly proportional** to $x$) if there is a fixed number $k$, the **constant of proportionality**, such that

$$
y = kx
$$ {#eq-direct}

for every pair of matching values. We write $y \propto x$. Equivalently, the ratio $y : x$ — the quotient $\frac{y}{x}$ — is the same for every pair, and equals $k$.
:::

For the notebooks, $x$ is the number of notebooks, $y$ is the cost in pounds, and $k = 1.40$: the cost of **one** notebook. In general $k$ is the amount of $y$ that goes with one unit of $x$.

::: theorem Scaling in direct proportion {#thm-scaling}
If $y \propto x$, then multiplying $x$ by any number $t$ multiplies $y$ by the same number $t$. In particular, when $x = 0$, $y = 0$.
:::

::: proof
Start with a matching pair, so that $y = kx$. If $x$ is replaced by $tx$, the new value of $y$ is

$$
k(tx) = t(kx) = ty,
$$

which is $t$ times the old value. Putting $x = 0$ into $y = kx$ gives $y = k \times 0 = 0$.
:::

This gives a quick test. If doubling one quantity does **not** double the other, they are not in direct proportion.

::: example Is it direct proportion? {#ex-test}
Decide whether $y$ is directly proportional to $x$ in each table.

(a)

| $x$ | $2$ | $5$ | $8$ |
|---|---|---|---|
| $y$ | $7$ | $17.5$ | $28$ |

(b) A taxi charges a fixed £$3$ plus £$2$ per kilometre. $x$ is the distance in km and $y$ the fare in pounds:

| $x$ | $1$ | $2$ | $4$ |
|---|---|---|---|
| $y$ | $5$ | $7$ | $11$ |
::: solution
(a) Work out $\frac{y}{x}$ for each pair: $\frac{7}{2} = 3.5$, $\frac{17.5}{5} = 3.5$, $\frac{28}{8} = 3.5$. The quotient is the same every time, so $y \propto x$ with $k = 3.5$, that is $y = 3.5x$.

(b) $\frac51 = 5$ but $\frac72 = 3.5$. The quotients differ, so the fare is **not** proportional to the distance. You can see the reason: doubling the distance from $1$ km to $2$ km does not double the fare, because the fixed £$3$ is paid only once. The fare is $y = 2x + 3$.
:::
:::

## The unitary method {#sec-unitary}

::: definition The unitary method {#def-unitary}
The **unitary method** solves a direct proportion problem in two steps: first find the value for **one** unit (divide), then multiply by the number of units you want.
:::

The unitary method is just a way of finding $k$ and using $y = kx$. Sometimes it is quicker to use the scaling rule [[#thm-scaling]] directly — for example, to go from $4$ people to $12$ people, multiply by $3$.

::: example A recipe {#ex-recipe}
A pancake recipe for $4$ people uses $300$ g of flour and $500$ ml of milk. How much of each is needed for $6$ people?
::: solution
For one person: $300 \div 4 = 75$ g of flour and $500 \div 4 = 125$ ml of milk.

For six people: $6 \times 75 = 450$ g of flour and $6 \times 125 = 750$ ml of milk.

Another way: $6$ people is $\frac64 = 1.5$ times $4$ people, so multiply every amount by $1.5$: $300 \times 1.5 = 450$ g and $500 \times 1.5 = 750$ ml.
:::
:::

::: example Converting units {#ex-miles}
$5$ miles is the same distance as $8$ km. (a) How many kilometres is $25$ miles? (b) How many miles is $100$ km?
::: solution
Kilometres are proportional to miles: doubling the distance doubles both measurements.

(a) $1$ mile $= 8 \div 5 = 1.6$ km, so $25$ miles $= 25 \times 1.6 = 40$ km.

(b) $1$ km $= 5 \div 8 = 0.625$ miles, so $100$ km $= 100 \times 0.625 = 62.5$ miles.
:::
:::

::: example Using y = kx {#ex-formula}
The extension $e$ cm of a spring is directly proportional to the force $F$ newtons that stretches it. A force of $4$ N stretches the spring by $6$ cm.

(a) Find a formula for $e$ in terms of $F$.

(b) Find the extension when $F = 10$.

(c) Find the force that gives an extension of $21$ cm.
::: solution
(a) $e = kF$. Substituting $e = 6$ and $F = 4$: $6 = 4k$, so $k = 1.5$. The formula is $e = 1.5F$.

(b) $e = 1.5 \times 10 = 15$ cm.

(c) $21 = 1.5F$, so $F = 21 \div 1.5 = 14$ N.
:::
:::

::: widget numberline
range: 0, 40
step: 8
start: 0
jumps: +8; +8; +8; +8; +8
stepwise: true
drag: 16
snap: 1.6
caption: Each hop is $8$ km, which is $5$ miles. Press *Next hop* five times: $5$ hops reach $40$ km, which is $25$ miles. Drag the point to $1.6$ km — that is $1$ mile, the "unit" of the unitary method; every whole number of miles is a whole number of these small steps.
:::

::: remark Proportional to something else
"Directly proportional" does not always mean proportional to $x$ itself. The area of a circle is proportional to the **square** of its radius, $A = \pi r^2$: doubling the radius multiplies the area by $4$, not by $2$. In such cases we write $A \propto r^2$, and the graph of $A$ against $r^2$ (not against $r$) is a straight line through the origin.
:::

::: quiz
$y$ is directly proportional to $x$, and $y = 20$ when $x = 4$. What is $y$ when $x = 7$?
- [ ] $23$
- [x] $35$
- [ ] $28$
- [ ] $140$
::: solution
$k = 20 \div 4 = 5$, so $y = 5x$, and $y = 5 \times 7 = 35$. The answer $23$ adds $3$ to both values; in direct proportion we multiply, never add.
:::
:::

## Graphs of direct proportion {#sec-graphs}

::: theorem The graph of direct proportion {#thm-graph}
$y$ is directly proportional to $x$ exactly when the graph of $y$ against $x$ is a straight line through the origin. The gradient of the line is the constant of proportionality $k$.
:::

::: proof
If $y = kx$, then this is the equation of a straight line $y = mx + c$ with gradient $m = k$ and $y$-intercept $c = 0$, so the line passes through $(0, 0)$ (see [[sequences-and-graphs/gradient-and-intercept]]).

Conversely, suppose the graph is a straight line through the origin, with gradient $k$. A point $(x, y)$ on the line with $x \neq 0$ is reached from the origin by going $x$ across and $y$ up, so the gradient is $\frac{y - 0}{x - 0} = \frac{y}{x}$. Since a straight line has the same gradient everywhere, $\frac{y}{x} = k$ for every point, that is $y = kx$.
:::

::: widget plot
f: k*x; 2*x + 3
sliders: k=1.5:0.5:4:0.5
x: 0, 8
y: 0, 20
labels: y = kx; y = 2x + 3
points: 2,3; 4,6; 6,9
caption: The first line is $y = kx$; drag the slider to change $k$. Every one of these lines goes through the origin, and $k$ is how steep it is. With $k = 1.5$ the marked points $(2, 3)$, $(4, 6)$ and $(6, 9)$ lie on it — equivalent ratios $2 : 3 = 4 : 6 = 6 : 9$. The second line, the taxi fare $y = 2x + 3$, is straight but starts at $3$, not at $0$: it is not direct proportion.
:::

::: warning Straight is not enough
A straight-line graph shows direct proportion **only if it passes through the origin**. The taxi fare $y = 2x + 3$ in [[#ex-test]] has a straight-line graph, but the fare for a $4$ km trip is not twice the fare for $2$ km (£$11$ against £$7$). Before using the unitary method, ask: "If one quantity were zero, would the other be zero too? If one doubled, would the other double?"
:::

The gradient has a meaning. On a graph of cost against mass, it is the price per kilogram; on a graph of distance against time for steady motion, it is the speed. You will meet these rates again in [[ratio-and-proportion/rates-and-compound-measures]].

## Best buys {#sec-best-buy}

Shops sell the same product in different sizes. The price of each size is (more or less) proportional to the amount, so the fair way to compare is the **unit price** — the cost of one unit, or of a fixed amount such as $100$ g.

::: example Comparing two sizes {#ex-best-buy}
Rice is sold in a $500$ g bag for £$1.80$ and in a $750$ g bag for £$2.55$. Which is the better value?
::: solution
Find the price of $100$ g in each bag.

Small bag: $500$ g is $5 \times 100$ g, so $100$ g costs £$1.80 \div 5 =$ £$0.36 = 36$p.

Large bag: $750$ g is $7.5 \times 100$ g, so $100$ g costs £$2.55 \div 7.5 =$ £$0.34 = 34$p.

The large bag is better value: $2$p less per $100$ g.
:::
:::

::: example Packs of drinks {#ex-packs}
A $6$-pack of juice cartons costs £$2.70$ and a $4$-pack costs £$1.90$. Which pack gives better value?
::: solution
Cost of one carton: $6$-pack £$2.70 \div 6 =$ £$0.45 = 45$p; $4$-pack £$1.90 \div 4 =$ £$0.475 = 47.5$p.

The $6$-pack is better value. Another way: compare how many cartons you get for £$1$: $\frac{6}{2.70} \approx 2.22$ against $\frac{4}{1.90} \approx 2.11$. More for your money again points to the $6$-pack.
:::
:::

::: remark Value is not the whole story
The cheapest price per gram is not always the best choice. A large bag is no bargain if half of it goes off before you use it, and a multipack is no saving if you only wanted one. Unit prices answer one precise question — which size costs least for each unit of the product? — and it is up to you whether that is the question that matters.
:::

::: quiz
Which is the best buy?
- [ ] $200$ ml for £$0.90$
- [ ] $500$ ml for £$2.10$
- [x] $1$ litre for £$4.00$
- [ ] They all cost the same per ml.
::: solution
Price per $100$ ml: £$0.90 \div 2 = 45$p; £$2.10 \div 5 = 42$p; £$4.00 \div 10 = 40$p. The $1$ litre bottle is cheapest per $100$ ml.
:::
:::

::: application Proportion in science
Many laws of science are direct proportions. Hooke's law says that the extension of a spring is proportional to the force on it (as long as it is not stretched too far) — this is how a spring balance works, and why its scale has equal steps. The mass of a piece of metal is proportional to its volume, and the distance travelled at a steady speed is proportional to the time. In each case an experiment that gives a straight line through the origin is the evidence for the law.
:::

::: history The rule of three
For most of history, direct proportion was taught as the **rule of three**: given three numbers — "if $3$ notebooks cost £$4.20$, what do $7$ cost?" — find the fourth. The Indian mathematician Aryabhata stated the rule in his *Aryabhatiya* in $499$ AD, and Fibonacci's *Liber Abaci* ($1202$) spread it among European merchants, who used it for prices, weights and exchanging currencies. In $1678$ Robert Hooke published the law of springs that now carries his name — one of the first laws of physics stated as a proportion.
:::

## Where this leads {#sec-leads}

When one quantity grows as another shrinks, the relationship may be [[ratio-and-proportion/inverse-proportion]]. A percentage of an amount is proportional to the amount, the idea behind [[ratio-and-proportion/percentage-change]]. Speed, density and pressure are constants of proportionality with names, studied in [[ratio-and-proportion/rates-and-compound-measures]]. Straight-line graphs in general are the subject of [[sequences-and-graphs/real-life-graphs]], and in [[similarity-circles-vectors/similarity]] the lengths of similar shapes are in direct proportion.

::: summary
- $y \propto x$ means $y = kx$ for a constant $k$: the ratio $y : x$ is always the same.
- If $x$ is multiplied by $t$, so is $y$; when $x = 0$, $y = 0$.
- The unitary method: find the value for one unit, then multiply.
- To find $k$, divide a known $y$ by its matching $x$.
- The graph of direct proportion is a straight line through the origin with gradient $k$; a line that misses the origin is not direct proportion.
- For best buys, compare the price of the same amount (or the amount for the same price).
:::

## Exercises {#sec-exercises}

::: exercise {#exr-pens level=1 check="5.6"}
$5$ pens cost £$3.50$. How much do $8$ pens cost, in pounds?
::: solution
One pen costs £$3.50 \div 5 =$ £$0.70$. Eight pens cost $8 \times$ £$0.70 =$ £$5.60$.
:::
:::

::: exercise {#exr-pasta level=1 check="500"}
A recipe for $4$ people uses $200$ g of pasta. How many grams are needed for $10$ people?
::: solution
For one person: $200 \div 4 = 50$ g. For ten people: $10 \times 50 = 500$ g.
:::
:::

::: exercise {#exr-find-k level=1 check="4"}
The table shows values of $x$ and $y$.

| $x$ | $1$ | $3$ | $5$ |
|---|---|---|---|
| $y$ | $4$ | $12$ | $20$ |

Show that $y \propto x$ and find the constant of proportionality $k$.
::: solution
$\frac41 = 4$, $\frac{12}{3} = 4$, $\frac{20}{5} = 4$. The quotient $\frac{y}{x}$ is always $4$, so $y \propto x$ with $k = 4$: $y = 4x$.
:::
:::

::: exercise {#exr-miles level=2 check="48"}
Using $5$ miles $= 8$ km, convert $30$ miles to kilometres.
::: solution
$30$ miles is $6 \times 5$ miles, so it is $6 \times 8 = 48$ km.
:::
:::

::: exercise {#exr-y-from-x level=2 check="21"}
$y$ is directly proportional to $x$, and $y = 12$ when $x = 8$. Find $y$ when $x = 14$.
::: solution
$k = \frac{12}{8} = 1.5$, so $y = 1.5x$. When $x = 14$, $y = 1.5 \times 14 = 21$.
:::
:::

::: exercise {#exr-cereal level=2}
Cereal is sold in a $400$ g box for £$1.60$ and in a $1$ kg box for £$3.80$. Which is the better value? Show your working.
::: solution
Price per $100$ g: small box £$1.60 \div 4 =$ £$0.40 = 40$p; large box £$3.80 \div 10 =$ £$0.38 = 38$p. The $1$ kg box is better value.
:::
:::

::: exercise {#exr-hire level=2}
A bike hire shop charges £$5$ to hire a bike plus £$2$ per hour. Is the total cost directly proportional to the number of hours? Explain using two values.
::: solution
No. For $1$ hour the cost is £$5 + $ £$2 =$ £$7$; for $2$ hours it is £$5 +$ £$4 =$ £$9$. Doubling the time does not double the cost ($9 \neq 14$), because the £$5$ is paid only once. On a graph, the line $y = 2x + 5$ does not pass through the origin.
:::
:::

::: exercise {#exr-tank level=3 check="16"}
A tank fills with water at a steady rate. After $6$ minutes it holds $45$ litres. How many minutes does it take to hold $120$ litres?
::: solution
The volume is proportional to the time. In one minute $45 \div 6 = 7.5$ litres flow in. To reach $120$ litres takes $120 \div 7.5 = 16$ minutes.
:::
:::

::: exercise {#exr-fuel level=3 check="24"}
A car uses $6.4$ litres of fuel for every $100$ km. Fuel costs £$1.50$ per litre. How much does the fuel for a $250$ km journey cost, in pounds?
::: hint
Two proportions are chained: fuel is proportional to distance, and cost is proportional to fuel.
:::
::: solution
Fuel used: $250$ km is $2.5 \times 100$ km, so the car uses $2.5 \times 6.4 = 16$ litres. Cost: $16 \times$ £$1.50 =$ £$24$.
:::
:::

::: exercise {#exr-add level=3}
Suppose $y \propto x$, and two pairs of matching values are $(x_1, y_1)$ and $(x_2, y_2)$. Prove that $(x_1 + x_2, \, y_1 + y_2)$ is also a matching pair. Use it to find the cost of $7$ notebooks from the costs of $3$ and $4$ notebooks, if $3$ notebooks cost £$4.20$.
::: solution
Since $y_1 = kx_1$ and $y_2 = kx_2$, adding gives $y_1 + y_2 = kx_1 + kx_2 = k(x_1 + x_2)$. So $y_1 + y_2$ is the value of $y$ that goes with $x_1 + x_2$.

$3$ notebooks cost £$4.20$, so $k = 1.40$ and $4$ notebooks cost £$5.60$. Then $7 = 3 + 4$ notebooks cost £$4.20 +$ £$5.60 =$ £$9.80$, agreeing with the unitary method. (This adding rule fails for the taxi in [[#ex-test]]: the fares for $1$ km and $2$ km add to £$12$, but $3$ km costs £$9$.)
:::
:::
