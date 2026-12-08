Ann can paint a fence on her own in $3$ hours. Ben, who is slower, needs $6$ hours to paint the same fence on his own. If they paint it together, how long will it take?

Some people add the times: $3 + 6 = 9$ hours. Others take the average: $4\tfrac12$ hours. Both must be wrong: with Ben helping, the job should be done **faster** than Ann alone, so in less than $3$ hours. To get it right we look at what each person does in **one hour**. These problems about jobs, taps and machines are called **work problems**, or working-together problems, and they are the journeys of the last chapter in disguise.

## How much in one hour? {#sec-rate}

::: definition Work rate {#def-rate}
Call the whole job $1$. A worker's **work rate** is the fraction of the job they do in one unit of time (one hour, one day, one minute).
:::

::: theorem Rate and time {#thm-rate}
If a worker does a whole job alone in $T$ hours, working steadily, their work rate is $\tfrac{1}{T}$ of the job per hour. And a job done at a rate of $r$ per hour takes $1 \div r$ hours.
:::

::: proof
The job is split equally over the $T$ hours, so each hour does $1$ of $T$ equal parts: $\tfrac1T$ of the job. The other way round, $1 \div r$ asks how many lots of $r$ make the whole job $1$.
:::

So Ann paints $\tfrac13$ of the fence each hour and Ben paints $\tfrac16$.

## Working together: add the rates {#sec-together}

::: theorem Working together {#thm-together}
When two (or more) workers work on the same job at the same time, their rates **add**. If their rates are $r$ and $s$, together they do $r + s$ of the job each hour, and the whole job takes $1 \div (r + s)$ hours.
:::

::: proof
In one hour the first worker does $r$ of the job and the second does $s$, and since they work on different parts, nothing is done twice. So together they do $r + s$ in one hour. This is the same as two cars closing a gap ([[olympiad-word-problems/journeys#thm-meet]]): the job is the gap, and the workers eat into it from both ends.
:::

For the fence: together Ann and Ben paint $\tfrac13 + \tfrac16 = \tfrac26 + \tfrac16 = \tfrac36 = \tfrac12$ of the fence each hour, so the whole fence takes $1 \div \tfrac12 = 2$ hours. That is less than $3$ hours, as it should be.

::: definition Choosing a size for the job {#def-units}
Fractions can be avoided by giving the job a convenient size: a number of **units** that each time divides exactly, usually the lowest common multiple of the times.
:::

For the fence, both $3$ and $6$ divide $6$, so pretend the fence has $6$ panels. Ann paints $6 \div 3 = 2$ panels an hour, Ben paints $6 \div 6 = 1$ panel an hour, and together they paint $3$ panels an hour: $6 \div 3 = 2$ hours. The same answer, with whole numbers.

::: widget numberline
range: 0, 6
start: 0
jumps: +2; +1; +2; +1
stepwise: true
points: 6
caption: The fence as $6$ panels. Press Next hop. In each hour Ann paints $2$ panels (the first hop) and Ben paints $1$ (the second hop). After two hours, four hops, the fence is finished at $6$.
:::

::: example Two taps {#ex-taps}
Tap A fills a bath in $10$ minutes, and tap B fills it in $15$ minutes. How long does it take with both taps on?
::: solution
**Idea:** give the bath a convenient size. Both $10$ and $15$ divide $30$, so imagine a $30$-litre bath.

- Tap A gives $30 \div 10 = 3$ litres a minute; tap B gives $30 \div 15 = 2$ litres a minute.
- Together: $5$ litres a minute, so the bath fills in $30 \div 5 = 6$ minutes.

With fractions: $\tfrac1{10} + \tfrac1{15} = \tfrac3{30} + \tfrac2{30} = \tfrac5{30} = \tfrac16$ of the bath per minute, so $6$ minutes.
:::
:::

::: widget plot
f: 3x; 2x; 5x
x: 0, 16
y: 0, 40
hlines: 30
labels: tap A alone; tap B alone; both taps
caption: Litres in the $30$-litre bath against minutes. The flat line at $30$ is a full bath. Tap A alone reaches it at $10$ minutes, tap B alone at $15$, both taps together at $6$. The "both" line is steeper than either one alone: rates add.
:::

::: warning Do not add the times
Adding the times ($10 + 15 = 25$ minutes) or averaging them ($12\tfrac12$ minutes) gives an answer **longer** than either tap alone, which cannot be right: two taps are faster than one. Add the **rates** (the work done in one minute), never the times. Check that your answer is shorter than the fastest worker's time.
:::

::: quiz
One machine makes a batch of bottles in $4$ hours, and another makes the same batch in $12$ hours. How long do they take working together?
- [ ] $8$ hours
- [ ] $16$ hours
- [x] $3$ hours
- [ ] $6$ hours
::: solution
Make the batch $12$ units: the machines make $3$ and $1$ units an hour, $4$ together, so $12 \div 4 = 3$ hours. Check: $3$ hours is less than $4$ hours, the faster machine alone ✓.
:::
:::

## Filling and emptying {#sec-emptying}

::: theorem Working against each other {#thm-against}
If one worker builds up a job at rate $r$ and another undoes it at rate $s$ (with $r$ bigger than $s$), the job grows at $r - s$ per hour and takes $1 \div (r - s)$ hours.
:::

::: proof
In one hour $r$ of the job is done and $s$ of it is undone, so the job moves on by $r - s$. This is like chasing in [[olympiad-word-problems/journeys]]: the gap closes at the difference of the speeds.
:::

::: example A leaky tank {#ex-leaky}
A tap fills a tank in $4$ hours. A drain at the bottom empties a full tank in $6$ hours. If the tank is empty and both the tap and the drain are open, how long does the tank take to fill?
::: solution
**Idea:** make the tank $12$ units, since $4$ and $6$ both divide $12$. The tap adds $3$ units an hour and the drain takes away $2$ units an hour, so the tank gains $3 - 2 = 1$ unit an hour. It fills in $12 \div 1 = 12$ hours.
:::
:::

## Jobs in stages {#sec-stages}

In harder problems the workers do not all work the whole time. Find how much of the job is done in each stage, and what is left.

::: example Finishing alone {#ex-finish}
Ali can build a wall alone in $12$ days and Bob in $18$ days. They work together for $4$ days, then Ali leaves and Bob finishes the wall alone. How many more days does Bob need?
::: solution
**Idea:** use units, then follow the stages. Both $12$ and $18$ divide $36$, so make the wall $36$ units. Ali builds $3$ units a day and Bob $2$.

- Together for $4$ days: $4 \times (3 + 2) = 20$ units.
- Left: $36 - 20 = 16$ units.
- Bob alone: $16 \div 2 = 8$ more days.
:::
:::

::: example One rate from another {#ex-find-rate}
Cleo and Dan paint a room together in $6$ hours. Cleo alone would take $10$ hours. How long would Dan take alone?
::: solution
**Idea:** the rates add, so Dan's rate is the together rate take away Cleo's. Make the room $30$ units ($6$ and $10$ divide $30$).

- Together: $30 \div 6 = 5$ units an hour. Cleo: $30 \div 10 = 3$ units an hour.
- Dan: $5 - 3 = 2$ units an hour, so alone he needs $30 \div 2 = 15$ hours.
:::
:::

::: quiz
A tap fills a pool in $3$ hours and a drain empties it in $5$ hours. With both open, the empty pool fills in how many hours?
- [ ] $2$
- [ ] $8$
- [x] $7\tfrac12$
::: solution
Make the pool $15$ units: the tap adds $5$ an hour, the drain removes $3$, so the pool gains $2$ an hour and fills in $15 \div 2 = 7\tfrac12$ hours.
:::
:::

::: history A duck and a goose
*The Nine Chapters on the Mathematical Art*, the great Chinese book of maths put together about $2{,}000$ years ago, already has problems of this kind. In one of them a wild duck flies from the southern sea to the northern sea in $7$ days, and a wild goose flies from the northern sea to the southern sea in $9$ days. They set off at the same time: when do they meet? Make the distance $63$ units: the duck flies $9$ units a day and the goose $7$, so together they close $16$ units a day and meet after $63 \div 16 = 3\tfrac{15}{16}$ days. The same idea solves meeting problems and working-together problems.
:::

::: note For parents and teachers
The "give the job a size" trick (the lowest common multiple of the times) lets children work with whole numbers; once it is secure, show the same calculation with fractions so that they see the two are the same. Always ask for a common-sense check: together must be faster than the fastest worker alone. Fractions of a job are practised further in [[fractions/adding-and-subtracting-fractions]], and rates in general in [[ratio-and-proportion/inverse-proportion]].
:::

## Where this leads {#sec-leads}

Rates that add appear everywhere: pumps and pipes, printers, electric circuits and the speeds of travellers. When more workers do the same job, the time falls: that is **inverse proportion** ([[ratio-and-proportion/inverse-proportion]]). In algebra, work problems become equations with fractions such as $\tfrac{t}{12} + \tfrac{t}{18} = 1$ ([[olympiad-algebra-1/algebra-word-problems]]).

::: summary
- Call the whole job $1$; a worker who takes $T$ hours does $\tfrac1T$ of it each hour.
- Working together, the **rates add**; time $= 1 \div$ (sum of rates).
- Filling and emptying at once, subtract the rates.
- Give the job a convenient size (a common multiple of the times) to avoid fractions.
- Never add or average the times; together is faster than the fastest worker.
- For jobs in stages, find how much each stage does and what is left.
:::

## Exercises {#sec-exercises}

::: exercise {#exr-quarter level=1 check="1/4"}
Ann paints a wall in $4$ hours. What fraction of the wall does she paint in one hour?
::: solution
**Idea:** the job is split equally over $4$ hours, so each hour she paints $\tfrac14$ of the wall.
:::
:::

::: exercise {#exr-pumps level=1 check="2"}
One pump empties a pond in $3$ hours and another pump empties it in $6$ hours. How many hours do they take working together?
::: solution
**Idea:** make the pond $6$ units. The pumps remove $2$ and $1$ units an hour, $3$ together, so they take $6 \div 3 = 2$ hours.
:::
:::

::: exercise {#exr-taps-12-4 level=2 check="3"}
Tap A fills a tank in $12$ minutes and tap B fills it in $4$ minutes. How many minutes does it take with both taps on?
::: solution
**Idea:** make the tank $12$ units. Tap A gives $1$ unit a minute, tap B $3$ units, together $4$. The tank fills in $12 \div 4 = 3$ minutes, less than tap B alone ✓.
:::
:::

::: exercise {#exr-fill-drain level=2 check="15/2"}
A tap fills a tank in $3$ hours and a drain empties the full tank in $5$ hours. Both are open and the tank starts empty. How many hours does it take to fill? (Give a fraction or a decimal.)
::: solution
**Idea:** subtract the rates. Make the tank $15$ units: the tap adds $5$ an hour and the drain removes $3$, so the tank gains $2$ units an hour. It fills in $15 \div 2 = 7\tfrac12$ hours.
:::
:::

::: exercise {#exr-b-alone level=2 check="24"}
Two workers finish a job together in $8$ days. The first worker alone would take $12$ days. How many days would the second worker take alone?
::: solution
**Idea:** the rates add, so subtract to find the missing one. Make the job $24$ units: together $3$ units a day, the first worker $2$, so the second does $1$ a day and needs $24$ days alone.
:::
:::

::: exercise {#exr-three-workers level=3 check="6"}
A and B together do a job in $6$ hours, B and C together in $10$ hours, and A and C together in $15$ hours. How many hours do A, B and C take working all together?
::: hint
Make the job $30$ units and use the idea of adding all three pair sums from [[olympiad-word-problems/sum-and-difference]].
:::
::: solution
**Idea:** this is the "three numbers in pairs" idea with rates. With a $30$-unit job, A and B do $5$ units an hour, B and C do $3$, A and C do $2$. Adding: $5 + 3 + 2 = 10$ is **twice** the rate of all three, so A, B and C together do $5$ units an hour and take $30 \div 5 = 6$ hours.
:::
:::

::: exercise {#exr-turns level=3 check="7"}
Mo can paint a fence in $6$ hours and Nia in $9$ hours. They take turns, one hour each, starting with Mo. After how many hours is the fence finished?
::: hint
Make the fence $18$ units. How much is done in each pair of hours?
:::
::: solution
**Idea:** follow the turns in blocks. Mo paints $3$ units an hour and Nia $2$, so every two hours (one turn each) $5$ units are done. After $6$ hours, $15$ units are done and $3$ are left. Hour $7$ is Mo's turn, and she paints exactly $3$ units. The fence is finished after $7$ hours.
:::
:::

::: exercise {#exr-days-off level=3 check="9"}
Pip can do a job alone in $10$ days and Quin in $15$ days. They start together, but Pip takes $5$ days off while Quin works every day. How many days does the whole job take?
::: hint
Make the job $30$ units. If the job takes $t$ days, how many days does Pip work?
:::
::: solution
**Idea:** pretend Pip worked every day too, as in the assumption method of [[olympiad-word-problems/chickens-and-rabbits]]. With a $30$-unit job, Pip does $3$ units a day and Quin $2$. Pip's $5$ missing days would have done $15$ units, so if Pip had worked every day they would have done $30 + 15 = 45$ units in the same time. At $5$ units a day that is $45 \div 5 = 9$ days. Check: Quin does $9 \times 2 = 18$, Pip works $4$ days and does $12$, and $18 + 12 = 30$ ✓.
:::
:::
