Real problems rarely come one step at a time. To paint a garden wall, you need its area, then the number of tins of paint, then the cost. To get to a party on time, you need the length of the journey, the time you leave and maybe a stop on the way. These problems mix lengths, areas, capacities, times and money, all in one question. In this lesson we learn a plan for problems with several steps, meet **rates** such as "$12$ litres every minute", and practise working backwards.

## A plan for problems {#sec-plan}

A problem with several steps is a chain of small problems. The trick is to find the links of the chain one at a time.

::: algorithm Four steps for a measurement problem {#alg-plan}
1. **Understand.** Read the problem twice. What do you know? What do you need to find? A quick sketch often helps.
2. **Plan.** Decide the steps, and change all the measurements to the **same unit** before you calculate ([[measurement/units-and-converting]]).
3. **Calculate.** Do one step at a time and write down each answer with its unit.
4. **Check.** Is the answer sensible? Estimate, or work backwards from your answer. Does the answer fit the question? (You cannot buy $2.5$ tins of paint.)
:::

::: example Painting a wall {#ex-paint}
A wall is $5$ m long and $3$ m high. One tin of paint covers $6\text{ m}^2$ and costs $£8.50$. How much will the paint for the wall cost?
::: solution
**Understand.** We need the cost. For that we need the number of tins, and for that the area of the wall.

**Step 1: area.** The wall is a rectangle: $5 \times 3 = 15\text{ m}^2$ ([[measurement/area]]).

**Step 2: tins.** $15 \div 6 = 2.5$. We cannot buy half a tin, so we must buy $3$ tins. (Two tins would only cover $12\text{ m}^2$.)

**Step 3: cost.** $3 \times £8.50 = £25.50$.

**Check.** $3$ tins at about $£9$ each is about $£27$, so $£25.50$ is sensible.
:::
:::

::: warning Rounding the right way
In [[#ex-paint]] the division gave $2.5$, and the answer was $3$ tins, not $2$: you must **round up**, or part of the wall is not painted. But if the question had been "How many full $6\text{ m}^2$ patches can one $15\text{ m}^2$ wall be split into?", the answer would round **down** to $2$. Always ask what the numbers mean before rounding a remainder.
:::

::: example Cutting a rope {#ex-rope}
A rope is $5$ m long. Ali cuts as many pieces of $35$ cm as he can. How many pieces does he get, and how much rope is left?
::: solution
Same units: $5\text{ m} = 500\text{ cm}$.

$500 \div 35$: since $14 \times 35 = 490$ and $15 \times 35 = 525$ is too much, he gets $14$ pieces.

Left over: $500 - 490 = 10$ cm.
:::
:::

## Rates {#sec-rates}

Many problems tell you how much of something there is **for each one** of something else: $12$ litres every minute, $£1.40$ for each kilogram, $6$ m² for each tin.

::: definition Rate {#def-rate}
A **rate** tells you how much of one quantity goes with **one** unit of another. We say "per" for "for each": $12$ litres per minute, $£1.40$ per kilogram, $50$ km per hour.
:::

::: theorem Using a rate {#thm-rate}
If a rate is $r$ for each unit, then
$$
\text{total} = r \times \text{number of units}, \qquad \text{number of units} = \text{total} \div r.
$$
:::

::: proof
Each unit adds the same amount $r$. With $5$ units the total is $r + r + r + r + r = 5 \times r$, and in the same way for any number of units: repeated adding is multiplying. Going back, the number of units is how many lots of $r$ fit into the total, which is a division.
:::

::: example Filling a bath {#ex-bath}
A tap fills a bath at $12$ litres per minute. The bath holds $150$ litres. How long does it take to fill?
::: solution
Number of minutes $=$ total $\div$ rate $= 150 \div 12 = 12.5$.

That is $12$ and a half minutes. Half a minute is $30$ seconds, so the bath takes $12$ minutes $30$ seconds to fill ([[measurement/time-and-timetables]]).
:::
:::

::: example Fruit by weight {#ex-fruit}
Apples cost $£1.40$ per kilogram and grapes cost $£3.00$ per kilogram. Mum buys $2$ kg of apples and $500$ g of grapes. How much does she pay?
::: solution
Apples: $2 \times £1.40 = £2.80$.

Grapes: $500$ g is half a kilogram, so they cost half of $£3.00$, which is $£1.50$.

Total: $£2.80 + £1.50 = £4.30$.
:::
:::

::: quiz
A printer prints $20$ pages per minute. How long does it take to print $90$ pages?
- [ ] $4$ minutes
- [x] $4$ minutes $30$ seconds
- [ ] $4$ minutes $50$ seconds
::: solution
$90 \div 20 = 4.5$ minutes. Half a minute is $30$ seconds, so it takes $4$ minutes $30$ seconds, not $4$ minutes $50$ seconds.
:::
:::

::: widget chart
data: Mon=4; Tue=6; Wed=3; Thu=5; Fri=7
type: bar
switch: false
xlabel: Day
ylabel: Kilometres cycled
caption: How far Leo cycled each day. How far did he cycle in the whole week, in metres? If he cycles at $12$ km per hour, how long did Friday's ride take? (The answers are $25\,000$ m and $35$ minutes.)
:::

## Journeys and time {#sec-journeys}

::: example A car journey {#ex-journey}
A family leaves home at $09:35$. They drive for $2$ hours $50$ minutes, but stop for lunch on the way for $25$ minutes. When do they arrive?
::: solution
Count on, one step at a time.

$09:35$ plus $2$ hours is $11:35$. Plus $50$ minutes: $11:35$ to $12:00$ is $25$ minutes, and $25$ more minutes gives $12:25$.

Add the lunch stop: $12:25$ plus $25$ minutes is $12:50$.

They arrive at $12:50$. (In total they are away $2$ hours $50$ minutes $+ 25$ minutes $= 3$ hours $15$ minutes, and $09:35$ plus $3$ hours $15$ minutes is $12:50$ too.)
:::
:::

::: widget clock
time: 9:35
snap: 5
caption: The family leaves at $09:35$. Drag the minute hand round to count on $2$ hours $50$ minutes and then the $25$-minute stop. Do you land on $12:50$?
:::

## Working backwards {#sec-backwards}

Sometimes we know the end of the story and want the start.

::: theorem Working backwards {#thm-backwards}
If you know the result of some steps, you can find the starting amount by **undoing** the steps in **reverse order**: undo the last step first. Adding is undone by subtracting, subtracting by adding, multiplying by dividing, and dividing (or halving) by multiplying (or doubling).
:::

::: proof
Think of getting dressed: socks on, then shoes on. To undo it, take the shoes off first, then the socks. Each undoing step gets back to the amount just before that step, so going back through every step in reverse order leads to the amount at the very start.
:::

::: example Money at the start {#ex-backwards}
Mia spent $£3.40$ on lunch. Then she spent half of the money she had left on a book. Now she has $£4.30$. How much did she have at the start?
::: solution
The steps were: take away $£3.40$, then halve. Undo them in reverse order.

**Undo the halving:** double $£4.30$ to get $£8.60$. That is what she had after lunch.

**Undo taking away $£3.40$:** add it back: $£8.60 + £3.40 = £12.00$.

She had $£12.00$ at the start. **Check forwards:** $£12.00 - £3.40 = £8.60$, half of $£8.60$ is $£4.30$.
:::
:::

::: quiz
Sam thinks of a number of centimetres, adds $15$ cm, then doubles it, and gets $50$ cm. What was his starting length?
- [ ] $65$ cm
- [x] $10$ cm
- [ ] $35$ cm
::: solution
Undo in reverse order: halve $50$ to get $25$, then take away $15$ to get $10$ cm. Check: $10 + 15 = 25$, and $2 \times 25 = 50$.
:::
:::

::: history Measuring the Earth
About $2200$ years ago, the Greek scholar Eratosthenes, who worked in Alexandria in Egypt, measured the size of the whole Earth with a multi-step problem. He knew that at noon on midsummer's day the Sun shone straight down a well in the town of Syene, to the south, while in Alexandria a stick made a short shadow. From the shadow he worked out that the two towns were about one fiftieth of the way around the Earth apart. So the distance around the Earth was about $50$ times the distance between the towns. We do not know exactly how long his unit of length was, but his answer was probably quite close to the true size.
:::

::: note For parents and teachers
Problems with several steps are where most marks are lost in tests, usually from a wrong unit or a missed step rather than a calculation error. Encourage a sketch and a short list: "I know… I need… First I will…". Insist on units at every step. Real tasks are ideal: plan a picnic budget, work out when to leave for the station, scale a recipe for more people. Ask "Does that answer make sense?" every time.
:::

## Where this leads {#sec-leads}

Rates such as kilometres per hour lead to speed, density and other compound measures ([[ratio-and-proportion/rates-and-compound-measures]]), and scaling recipes leads to ratio and proportion ([[decimals-and-percentages/first-ratios]], [[ratio-and-proportion/direct-proportion]]). Writing the steps of a problem with letters is the start of algebra ([[early-algebra/formulas-in-words]]).

::: summary
- Use the four steps: understand, plan, calculate, check.
- Change every measurement to the **same unit** before calculating.
- Write the unit with every answer, and check that the answer makes sense.
- Round remainders the way the problem needs: up for tins and buses, down for full pieces.
- A **rate** is an amount per unit: total $=$ rate $\times$ number of units.
- To work backwards, undo the steps in reverse order, then check forwards.
:::

## Exercises {#sec-exercises}

::: exercise {#exr-ribbon level=1 check="60"}
A ribbon is $2$ m long. Four pieces of $35$ cm are cut from it. How many centimetres are left?
::: solution
$2$ m $= 200$ cm. Four pieces use $4 \times 35 = 140$ cm. Left: $200 - 140 = 60$ cm.
:::
:::

::: exercise {#exr-tap level=1 check="12"}
A tap fills a tank at $8$ litres per minute. How many minutes does it take to put $96$ litres in the tank?
::: solution
$96 \div 8 = 12$ minutes.
:::
:::

::: exercise {#exr-recipe level=1 check="200"}
A pasta recipe for $6$ people uses $300$ g of pasta. How many grams are needed for $4$ people?
::: solution
For $1$ person: $300 \div 6 = 50$ g. For $4$ people: $4 \times 50 = 200$ g.
:::
:::

::: exercise {#exr-tins level=2 check="3"}
A wall is $4$ m long and $2.5$ m high. One tin of paint covers $4$ m². How many tins must be bought to paint the wall once?
::: solution
Area: $4 \times 2.5 = 10$ m². Tins: $10 \div 4 = 2.5$, so we must round up to $3$ tins.
:::
:::

::: exercise {#exr-glasses level=2 check="7"}
A jug holds $1.5$ litres of juice. How many glasses of $200$ ml can be filled right to the top from it?
::: solution
$1.5$ litres $= 1500$ ml. $7 \times 200 = 1400$ and $8 \times 200 = 1600$ is too much, so $7$ full glasses, with $100$ ml left over.
:::
:::

::: exercise {#exr-school-run level=2 check="97"}
Sara leaves home at $07:38$ and walks to the bus stop. The bus leaves at $07:50$ and arrives in town at $09:15$. How many minutes is it from leaving home to arriving in town?
::: solution
Count on from $07:38$: to $08:00$ is $22$ minutes, to $09:00$ is $60$ more, to $09:15$ is $15$ more. Total: $22 + 60 + 15 = 97$ minutes ($1$ hour $37$ minutes).
:::
:::

::: exercise {#exr-shop level=2 check="4.3"}
Pears cost $£2.20$ per kilogram. How much do $1.5$ kg of pears cost, together with a $£1.00$ loaf of bread? Give your answer in pounds.
::: solution
$1$ kg costs $£2.20$ and half a kilogram costs $£1.10$, so $1.5$ kg cost $£2.20 + £1.10 = £3.30$. With the bread: $£3.30 + £1.00 = £4.30$.
:::
:::

::: exercise {#exr-backwards level=3 check="12"}
Tom spent half of his money on a game. Then he spent $£2.50$ on a drink. He has $£3.50$ left. How many pounds did he have at the start?
::: hint
Undo the steps in reverse order: first undo the drink.
:::
::: solution
Undo the drink: $£3.50 + £2.50 = £6.00$. Undo the halving: $2 \times £6.00 = £12.00$. Check forwards: half of $£12$ is $£6$, and $£6 - £2.50 = £3.50$.
:::
:::

::: exercise {#exr-jugs level=3 check="36"}
A fish tank is $60$ cm long, $30$ cm wide and $40$ cm tall. It is filled with a $2$ litre jug. How many full jugs are needed to fill it?
::: hint
Find the volume in cm³, change it to litres, then divide by $2$.
:::
::: solution
Volume: $60 \times 30 \times 40 = 72\,000$ cm³ ([[measurement/volume]]). Since $1000$ cm³ $= 1$ litre, that is $72$ litres. Jugs: $72 \div 2 = 36$.
:::
:::

::: exercise {#exr-fuel level=3 check="22.5"}
A car uses $6$ litres of fuel for every $100$ km. Fuel costs $£1.50$ per litre. How much does the fuel cost for a journey of $250$ km, in pounds?
::: hint
How many lots of $100$ km are in $250$ km?
:::
::: solution
$250$ km is $2.5$ lots of $100$ km, so the car uses $2.5 \times 6 = 15$ litres. The cost is $15 \times £1.50 = £22.50$.
:::
:::
