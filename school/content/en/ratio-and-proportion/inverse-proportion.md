Four painters, all working at the same speed, take $6$ days to paint a school. How long would $8$ painters take? Not $12$ days — more painters finish **sooner**. With twice as many painters, each day twice as much is painted, so the job takes half as long: $3$ days. And $3$ painters would take $8$ days.

Here, as one quantity goes up, the other goes down in a very particular way: doubling one **halves** the other. Quantities like this are in **inverse proportion**. In this lesson you will see what makes inverse proportion work, solve problems with it, draw its curved graph $y = \frac{k}{x}$, and learn to tell it apart from direct proportion and from relationships that are neither.

## What inverse proportion means {#sec-meaning}

Look again at the painters. In each case, multiply the number of painters by the number of days:

| painters | $3$ | $4$ | $6$ | $8$ | $12$ |
|---|---|---|---|---|---|
| days | $8$ | $6$ | $4$ | $3$ | $2$ |
| painters $\times$ days | $24$ | $24$ | $24$ | $24$ | $24$ |

The product is always $24$: the job needs $24$ **painter-days** of work, however they are shared out. That constant product is the key.

::: definition Inverse proportion {#def-inverse}
Two positive quantities $x$ and $y$ are in **inverse proportion** (or $y$ is **inversely proportional** to $x$) if there is a fixed number $k$, the **constant of proportionality**, such that

$$
xy = k, \quad\text{that is}\quad y = \frac{k}{x},
$$ {#eq-inverse}

for every pair of matching values. We write $y \propto \frac{1}{x}$.
:::

The name comes from the second form: $y$ is directly proportional to $\frac1x$, the **reciprocal** (or "inverse") of $x$.

::: theorem Scaling in inverse proportion {#thm-scaling}
If $y \propto \frac1x$, then multiplying $x$ by any positive number $t$ **divides** $y$ by $t$.
:::

::: proof
Start with a matching pair, so that $y = \frac{k}{x}$. If $x$ is replaced by $tx$, the new value of $y$ is

$$
\frac{k}{tx} = \frac{1}{t} \times \frac{k}{x} = \frac{y}{t},
$$

which is the old value divided by $t$. So doubling $x$ halves $y$, multiplying $x$ by $3$ divides $y$ by $3$, and halving $x$ doubles $y$.
:::

::: quiz
$y$ is inversely proportional to $x$. When $x$ is multiplied by $5$, what happens to $y$?
- [ ] It is multiplied by $5$.
- [ ] It decreases by $5$.
- [x] It is divided by $5$.
- [ ] It does not change.
::: solution
By [[#thm-scaling]], multiplying $x$ by $5$ divides $y$ by $5$, so that the product $xy$ stays the same.
:::
:::

## Solving inverse proportion problems {#sec-solving}

There are two ways to work, and both rest on the constant product.

- **Find the total.** Work out $k = xy$ — the total amount of work, food, distance… — then divide by the new value.
- **Use a formula.** Write $y = \frac{k}{x}$, find $k$ from a known pair, then substitute.

::: example A journey at different speeds {#ex-journey}
A journey of $120$ km takes $2$ hours at an average speed of $60$ km/h. How long does it take at (a) $40$ km/h, (b) $80$ km/h?
::: solution
For a fixed journey, speed $\times$ time $=$ distance $= 120$, so the time is inversely proportional to the speed.

(a) Time $= 120 \div 40 = 3$ hours.

(b) Time $= 120 \div 80 = 1.5$ hours, that is $1$ hour $30$ minutes.

Check with [[#thm-scaling]]: going from $60$ to $40$ km/h multiplies the speed by $\frac23$, so the time is divided by $\frac23$: $2 \div \frac23 = 3$ hours. ✓
:::
:::

::: widget plot
f: d/x
sliders: d=120:30:300:30
x: 0, 130
y: 0, 10
points: 40,3; 60,2; 80,1.5; 120,1
caption: Time in hours (up) against average speed in km/h (across) for a journey of $d$ km, starting at $d = 120$. The marked points are the speeds and times from [[#ex-journey]]. Each step to the right — a faster speed — gives a shorter time, and going from $40$ to $80$ km/h cuts the time from $3$ hours to $1.5$. Make the journey longer with the slider: every time grows in the same ratio.
:::

::: example Food for a trip {#ex-food}
A camp has enough food to feed $20$ hikers for $12$ days. If $30$ hikers come, how long will the food last? Assume everyone eats the same amount each day.
::: solution
The food is $20 \times 12 = 240$ hiker-days. For $30$ hikers it lasts $240 \div 30 = 8$ days.

More people, fewer days — the food runs out sooner — and the product is still $30 \times 8 = 240$. ✓
:::
:::

::: example Using y = k/x {#ex-formula}
$y$ is inversely proportional to $x$, and $y = 6$ when $x = 4$.

(a) Find a formula for $y$ in terms of $x$.

(b) Find $y$ when $x = 3$ and when $x = 16$.

(c) Find $x$ when $y = 2$.
::: solution
(a) $k = xy = 4 \times 6 = 24$, so $y = \dfrac{24}{x}$.

(b) $x = 3$: $y = \frac{24}{3} = 8$. $\;x = 16$: $y = \frac{24}{16} = 1.5$.

(c) $2 = \frac{24}{x}$, so $2x = 24$ and $x = 12$.
:::
:::

::: example Testing a table {#ex-test}
Is $y$ inversely proportional to $x$ in each table?

(a)

| $x$ | $2$ | $3$ | $4$ | $6$ |
|---|---|---|---|---|
| $y$ | $12$ | $8$ | $6$ | $4$ |

(b)

| $x$ | $1$ | $2$ | $3$ | $4$ |
|---|---|---|---|---|
| $y$ | $9$ | $8$ | $7$ | $6$ |
::: solution
(a) The products are $2 \times 12 = 24$, $3 \times 8 = 24$, $4 \times 6 = 24$, $6 \times 4 = 24$. Always $24$, so $y = \frac{24}{x}$: inverse proportion.

(b) The products are $9, 16, 21, 24$ — not constant, so this is **not** inverse proportion, even though $y$ goes down as $x$ goes up. In fact $y = 10 - x$: each step in $x$ takes away $1$, rather than dividing.
:::
:::

::: example Gears on a bicycle {#ex-gears}
Two gear wheels mesh, so that their teeth pass each other one by one. A small wheel with $20$ teeth turns $60$ times a minute. How many times a minute does a large wheel with $48$ teeth turn?
::: solution
In one minute the small wheel moves $20 \times 60 = 1200$ teeth past the meeting point, and the large wheel must move exactly the same $1200$ teeth. So the number of teeth times the turns per minute is constant: turns are inversely proportional to teeth.

The large wheel turns $1200 \div 48 = 25$ times a minute. A bigger wheel turns more slowly — the reason cyclists change gear to climb hills.
:::
:::

::: remark Why the product is the thing to look for
In every inverse proportion problem there is some fixed total hidden in the story: the work in a job, the food in a store, the length of a journey, the number of teeth that pass in a minute, the area of a rectangle. The two quantities are the two ways of splitting that total — "how many" and "how much each". Finding that total, and naming it with its unit (painter-days, hiker-days, kilometres), is usually the whole solution.
:::

::: warning "One goes up, the other goes down" is not enough
Many relationships decrease without being inverse proportion. In table (b) of [[#ex-test]], $y = 10 - x$: when $x$ doubles from $2$ to $4$, $y$ goes from $8$ to $6$ — it does not halve. The test for inverse proportion is that the **product** $xy$ is constant, just as the test for direct proportion is that the **quotient** $\frac{y}{x}$ is constant.
:::

## The graph of y = k/x {#sec-graph}

Plotting the pairs from the painters' table gives points that lie on a smooth curve, not a straight line.

::: widget plot
f: k/x; 14 - x
sliders: k=24:4:48:4
x: 0, 14
y: 0, 14
labels: y = k/x; y = 14 - x
points: 2,12; 3,8; 4,6; 6,4; 8,3; 12,2
caption: The curve is $y = \frac{k}{x}$; with $k = 24$ it passes through all the marked points from the painters' table. Change $k$: the curve moves further from the axes but keeps its shape. Notice that it never touches either axis. The straight line $y = 14 - x$ also goes down, but it is not inverse proportion — it crosses the $x$-axis at $14$.
:::

::: theorem Shape of the graph {#thm-graph}
For $k > 0$ and $x > 0$, the graph of $y = \frac{k}{x}$ is a curve that always decreases, gets closer and closer to the $x$-axis as $x$ grows, and closer and closer to the $y$-axis as $x$ shrinks towards $0$, without ever meeting either axis. For every point $(x, y)$ on it, the rectangle with corners $(0,0)$ and $(x, y)$ has the same area $k$.
:::

::: proof
The rectangle with opposite corners $(0, 0)$ and $(x, y)$ has width $x$ and height $y$, so its area is $xy = k$, the same for every point.

If $x$ increases, $y = \frac{k}{x}$ decreases, because $k$ is divided by a bigger number. As $x$ becomes very large, $\frac{k}{x}$ becomes very small but stays positive, so the curve approaches the $x$-axis but never reaches it. As $x$ gets close to $0$, $\frac{k}{x}$ becomes very large, so the curve climbs alongside the $y$-axis. It never meets the $y$-axis because $\frac{k}{0}$ has no value — and it never meets the $x$-axis because $\frac{k}{x}$ is never $0$.
:::

::: intuition Rectangles of the same area
Think of all the rectangles you can make from $24$ unit squares: $1 \times 24$, $2 \times 12$, $3 \times 8$, $4 \times 6$, and also $5 \times 4.8$, $10 \times 2.4$ and so on. If one corner sits at the origin, the opposite corner always lies on the curve $y = \frac{24}{x}$. Making a rectangle wider forces it to be lower — that is inverse proportion in a picture.
:::

## Direct or inverse? {#sec-which}

Before solving a problem, decide which kind of proportion — if any — it is. Ask: "If I double one quantity, what happens to the other?"

| situation | doubling one… | type |
|---|---|---|
| cost of apples and number of apples | doubles the cost | direct |
| speed and time for a fixed journey | halves the time | inverse |
| number of workers and time for a job | halves the time | inverse |
| fare and distance, with a fixed charge | less than doubles | neither |
| width and length of rectangles with a fixed area | halves the length | inverse |

Real situations are only ever approximately proportional. Eight painters may get in each other's way, and a hundred certainly would, so "twice as many workers, half the time" is a **model** — a simplification that works well within sensible limits. When you answer a problem, it is good to state the assumption you have made, such as "all the painters work at the same rate".

::: quiz
Which of these quantities are inversely proportional? Choose all that apply.
- [x] The number of equal slices a cake is cut into, and the mass of each slice.
- [ ] The number of tickets bought, and the total cost.
- [x] The speed of a train on a $300$ km line, and the time the trip takes.
- [ ] A person's age, and their height.
::: solution
Doubling the number of slices halves the mass of each (the product is the mass of the cake), and doubling the speed halves the time (the product is $300$ km): both inverse. Tickets and cost are directly proportional. Age and height are neither: children grow, but not in a fixed pattern, and adults stop growing.
:::
:::

::: application Boyle's law
If you squeeze a sealed syringe full of air, it pushes back harder. For a fixed amount of gas kept at the same temperature, the pressure $p$ is inversely proportional to the volume $V$: $pV$ is constant. Halve the volume and the pressure doubles. Divers, engineers and doctors use this law, called Boyle's law, every day — for example, to work out how long a tank of compressed air will last.
:::

::: history Boyle and the spring of the air
In $1662$ the Irish-born scientist Robert Boyle published measurements of air trapped in a J-shaped glass tube by a column of mercury. As he poured in more mercury, the air was squeezed into a smaller space, and his tables showed that the pressure and the volume of the air changed in inverse proportion. It was one of the first laws of nature found by carefully measuring and tabulating numbers — the same "multiply them and see if the product is constant" test used in this lesson.
:::

## Where this leads {#sec-leads}

The curve $y = \frac{k}{x}$ is the **reciprocal graph** studied with other curves in [[functions-and-graphs/graph-shapes]], and its approach to the axes is the first example of an **asymptote**. Quantities can also be inversely proportional to a power: the brightness of a lamp falls in proportion to $\frac{1}{d^2}$, where $d$ is the distance from it. Speed and time for a fixed distance return in [[ratio-and-proportion/rates-and-compound-measures]].

::: summary
- $y \propto \frac1x$ means $y = \frac{k}{x}$, that is, the product $xy = k$ is constant.
- Multiplying $x$ by $t$ divides $y$ by $t$: doubling one halves the other.
- To solve a problem, find the constant product (the total work, food, distance…) and divide by the new value.
- The graph of $y = \frac{k}{x}$ for $x > 0$ is a decreasing curve that approaches both axes but never meets them.
- Test a table: constant $\frac{y}{x}$ means direct proportion; constant $xy$ means inverse proportion.
- A quantity that decreases as another increases is not necessarily in inverse proportion.
:::

## Exercises {#sec-exercises}

::: exercise {#exr-pickers level=1 check="4"}
$3$ people take $8$ hours to pick the apples in an orchard. How many hours would $6$ people take, working at the same rate?
::: solution
The job is $3 \times 8 = 24$ person-hours. Six people take $24 \div 6 = 4$ hours. (Twice as many people, half the time.)
:::
:::

::: exercise {#exr-substitute level=1 check="4"}
$y = \dfrac{36}{x}$. Find $y$ when $x = 9$.
::: solution
$y = \frac{36}{9} = 4$.
:::
:::

::: exercise {#exr-table level=1}
Is $y$ inversely proportional to $x$? Give a reason.

| $x$ | $2$ | $3$ | $5$ |
|---|---|---|---|
| $y$ | $30$ | $20$ | $12$ |
::: solution
The products are $2 \times 30 = 60$, $3 \times 20 = 60$ and $5 \times 12 = 60$. The product is constant, so yes: $y = \frac{60}{x}$.
:::
:::

::: exercise {#exr-find-y level=2 check="4"}
$y$ is inversely proportional to $x$, and $y = 5$ when $x = 8$. Find $y$ when $x = 10$.
::: solution
$k = xy = 8 \times 5 = 40$, so $y = \frac{40}{x}$. When $x = 10$, $y = \frac{40}{10} = 4$.
:::
:::

::: exercise {#exr-speed level=2 check="2"}
A journey takes $3$ hours at an average speed of $50$ km/h. How many hours does it take at $75$ km/h?
::: solution
The distance is $50 \times 3 = 150$ km. At $75$ km/h the journey takes $150 \div 75 = 2$ hours.
:::
:::

::: exercise {#exr-animals level=2 check="12"}
A farmer has enough hay to feed $15$ cows for $20$ days. How many days will it last for $25$ cows?
::: solution
The hay is $15 \times 20 = 300$ cow-days. For $25$ cows it lasts $300 \div 25 = 12$ days.
:::
:::

::: exercise {#exr-taps level=2 check="15"}
$6$ identical taps fill a pool in $10$ hours. How many such taps are needed to fill it in $4$ hours?
::: solution
The pool needs $6 \times 10 = 60$ tap-hours. In $4$ hours, $60 \div 4 = 15$ taps are needed.
:::
:::

::: exercise {#exr-wall level=3 check="8.8"}
$12$ builders would build a wall in $10$ days. After $4$ days, $3$ more builders join them. How many days does the whole job take? All builders work at the same rate.
::: hint
Count the work in builder-days. How much has been done after $4$ days, and how much is left?
:::
::: solution
The wall needs $12 \times 10 = 120$ builder-days. In the first $4$ days, $12 \times 4 = 48$ builder-days are done, leaving $120 - 48 = 72$. Now $15$ builders work, so the rest takes $72 \div 15 = 4.8$ days. The whole job takes $4 + 4.8 = 8.8$ days.
:::
:::

::: exercise {#exr-boyle level=3 check="120"}
A syringe holds $300$ cm³ of air at a pressure of $100$ kPa. The plunger is pushed in until the volume is $250$ cm³, at the same temperature. Using Boyle's law, $pV$ is constant, find the new pressure in kPa.
::: solution
$pV = 100 \times 300 = 30\,000$. With $V = 250$: $p = 30\,000 \div 250 = 120$ kPa. The volume went down, so the pressure went up, as expected.
:::
:::

::: exercise {#exr-percent level=3 check="20"}
$y$ is inversely proportional to $x$. If $x$ is increased by $25\%$, by what percentage does $y$ decrease?
::: hint
Increasing by $25\%$ multiplies $x$ by $1.25$. Use [[#thm-scaling]].
:::
::: solution
Increasing $x$ by $25\%$ multiplies it by $1.25 = \frac54$. By [[#thm-scaling]], $y$ is divided by $\frac54$, that is, multiplied by $\frac45 = 0.8$. So $y$ becomes $80\%$ of its old value: it decreases by $20\%$ (not $25\%$).

For example, with $y = \frac{100}{x}$: $x = 4$ gives $y = 25$, and $x = 5$ gives $y = 20$, a decrease of $5$, which is $20\%$ of $25$.
:::
:::
