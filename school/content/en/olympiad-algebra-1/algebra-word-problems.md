Here is an old riddle, said to describe the life of the mathematician Diophantus. *His boyhood lasted one sixth of his life. After one twelfth more, his beard grew. After one seventh more, he married, and five years later his son was born. The son lived to half the age his father reached. Four years after the son died, Diophantus died too. How long did he live?*

You could guess and check: the age must be divisible by $6$, $12$, $7$ and $2$, so try $84$. But algebra goes straight to the answer. Call the age $x$. The pieces of his life add up to the whole:

$$
\frac{x}{6} + \frac{x}{12} + \frac{x}{7} + 5 + \frac{x}{2} + 4 = x.
$$

Multiply by $84$, the lowest common multiple of the denominators: $14x + 7x + 12x + 420 + 42x + 336 = 84x$, so $75x + 756 = 84x$, $9x = 756$, and $x = 84$.

Word problems in competitions are like this riddle, only harder: the difficulty is not in solving the equation but in **writing it down**. This chapter is about that step — choosing the unknowns well, translating each sentence into algebra, and using a few standard facts about rates and speeds that appear again and again.

## From words to equations

::: definition Setting up a model {#def-model}
To **model** a word problem, we (1) choose letters for unknown quantities, saying exactly what each letter means and in which units; (2) write one equation for each independent fact in the problem; (3) solve the equations; (4) answer the question that was asked, and check the answer against the original words.
:::

Step (1) is where most of the thinking happens. Some advice that works:

- **Name the thing you are asked for**, unless another choice makes the equations much simpler.
- **Prefer fewer letters**: if one quantity is "three times" another, write $x$ and $3x$, not $x$ and $y$.
- **Write units** next to each letter (km, hours, £) — units catch many errors.
- A table with one row per object (person, train, pipe) and columns for the quantities (speed, time, distance) often shows the equations at once.

::: example Digits reversed {#ex-digits}
The digits of a two-digit number add up to $11$. If the digits are reversed, the number increases by $45$. Find the number.
::: solution
**Idea:** a two-digit number with tens digit $a$ and units digit $b$ is $10a + b$, not $ab$. Reversing gives $10b + a$.

Let the tens digit be $a$ and the units digit $b$. The facts are

$$
a + b = 11, \qquad (10b + a) - (10a + b) = 45.
$$

The second simplifies to $9b - 9a = 45$, so $b - a = 5$. Adding to $a + b = 11$: $2b = 16$, $b = 8$, $a = 3$. The number is $38$. Check: $3 + 8 = 11$ and $83 - 38 = 45$.
:::
:::

::: warning A two-digit number is not "ab"
Writing the number with digits $a$ and $b$ as $ab$ means $a \times b$ in algebra — for digits $3$ and $8$ that is $24$, not $38$. Always write $10a + b$. In the same way, a three-digit number with digits $a, b, c$ is $100a + 10b + c$.
:::

::: example Prices {#ex-prices}
Three pens and two notebooks cost £4.60. Two pens and three notebooks cost £5.40. How much does one notebook cost?
::: solution
**Idea:** the system is symmetric in a useful way — add the equations and subtract them, as in [[olympiad-algebra-1/clever-equations]].

Work in pence. Let a pen cost $p$ and a notebook $n$:

$$
3p + 2n = 460, \qquad 2p + 3n = 540.
$$

Adding: $5p + 5n = 1000$, so $p + n = 200$. Subtracting the first from the second: $n - p = 80$. So $n = 140$ and $p = 60$. A notebook costs £1.40 (and a pen 60p). Check: $180 + 280 = 460$ and $120 + 420 = 540$.
:::
:::

::: quiz
A mother is three times as old as her son. In $12$ years she will be twice as old as him. How old is the son now?
- [ ] $6$
- [x] $12$
- [ ] $24$
- [ ] $36$
::: solution
Let the son be $x$; the mother is $3x$. In $12$ years: $3x + 12 = 2(x + 12)$, so $3x + 12 = 2x + 24$ and $x = 12$. (The mother is $36$; in $12$ years they are $24$ and $48$.) Remember that **both** ages increase by $12$.
:::
:::

## Speed, distance and time

The relation $\text{distance} = \text{speed} \times \text{time}$ is behind a large share of all word problems. Two consequences are worth knowing by heart.

::: theorem Relative speed {#thm-relative}
Two objects move along a line at constant speeds $u$ and $v$.

1. If they move **towards** each other, the distance between them shrinks at the rate $u + v$.
2. If they move in the **same** direction, with $u > v$, the distance between them changes at the rate $u - v$.
:::

::: proof
In a time $t$ the first object covers $ut$ and the second $vt$. Moving towards each other, both distances eat into the gap, which shrinks by $ut + vt = (u + v)t$. Moving the same way, the faster one gains $ut - vt = (u - v)t$ on the slower one. In both cases the change is proportional to $t$, with rate $u + v$ or $u - v$.
:::

::: example Two cyclists {#ex-cyclists}
Two towns are $60$ km apart. At noon one cyclist leaves the first town at $12$ km/h and another leaves the second at $18$ km/h, riding towards each other. When and where do they meet?
::: solution
**Idea:** by [[#thm-relative]] the gap of $60$ km closes at $12 + 18 = 30$ km/h.

They meet after $\frac{60}{30} = 2$ hours, at 2 pm. By then the first cyclist has ridden $12 \cdot 2 = 24$ km, so they meet $24$ km from the first town (and $36$ km from the second; check $24 + 36 = 60$).
:::
:::

::: widget plot
f: 12x; 60 - 18x
x: 0, 3.5
y: 0, 60
points: 2,24
labels: first cyclist; second cyclist
caption: Distance from the first town (km) against time after noon (hours). The two graphs are the cyclists' journeys; they cross where the cyclists meet, at $(2, 24)$. Every word problem about meeting is a pair of lines crossing.
:::

::: example A boat on a river {#ex-boat}
A boat travels $30$ km downstream in $2$ hours and returns upstream in $3$ hours. Find the speed of the boat in still water and the speed of the current.
::: solution
**Idea:** downstream the current helps, upstream it hinders. With boat speed $v$ and current $c$ (in km/h), the speeds are $v + c$ and $v - c$.

$v + c = \frac{30}{2} = 15$ and $v - c = \frac{30}{3} = 10$. Adding: $2v = 25$, so $v = 12.5$ km/h, and $c = 2.5$ km/h.
:::
:::

Average speed is a classic trap. If you drive somewhere at $60$ km/h and back at $40$ km/h, the average speed for the whole trip is **not** $50$ km/h.

::: theorem Average speed over equal distances {#thm-average-speed}
If a distance is covered at speed $u$ and the same distance is then covered at speed $v$, the average speed for the whole journey is

$$
\frac{2uv}{u + v},
$$ {#eq-harmonic}

which is less than $\frac{u + v}{2}$ unless $u = v$.
:::

::: proof
Let each half of the journey be $d$. The times are $\frac{d}{u}$ and $\frac{d}{v}$, so the average speed is

$$
\frac{\text{total distance}}{\text{total time}} = \frac{2d}{\frac du + \frac dv} = \frac{2}{\frac1u + \frac1v} = \frac{2uv}{u + v}.
$$

The distance $d$ cancels, so the answer does not depend on it. For the comparison: $\frac{u + v}{2} - \frac{2uv}{u + v} = \frac{(u + v)^2 - 4uv}{2(u + v)} = \frac{(u - v)^2}{2(u + v)} \ge 0$, with equality only when $u = v$.
:::

For $60$ and $40$ km/h the average is $\frac{2 \cdot 60 \cdot 40}{100} = 48$ km/h. The reason it is below $50$: the slow half takes longer, so more of the *time* is spent at the lower speed. The quantity [[#eq-harmonic]] is called the **harmonic mean** of $u$ and $v$.

::: widget plot
f: 2u x/(u + x); (u + x)/2
sliders: u=40:10:100:5
x: 0, 120
y: 0, 120
labels: average speed 2uv/(u+v); ordinary average (u+v)/2
caption: The outward speed is $u$ (slider) and the return speed is $v = x$. The true average speed (lower curve) is always below the ordinary average of the two speeds, and they agree only at $x = u$. However fast the return trip, the true average never reaches $2u$: if the outward half is slow, it uses up time that no speed on the way back can win back.
:::

## Work and rates

Problems about pipes filling tanks, people painting fences or printers printing pages all follow one rule: **add the rates, not the times**.

::: theorem Working together {#thm-work}
If one worker can finish a job alone in $a$ hours and another in $b$ hours, then working together at the same rates they finish it in

$$
\frac{ab}{a + b} \text{ hours}.
$$
:::

::: proof
The first worker does $\frac1a$ of the job per hour and the second $\frac1b$. Together they do $\frac1a + \frac1b = \frac{a + b}{ab}$ of the job per hour, so the whole job takes $1 \div \frac{a + b}{ab} = \frac{ab}{a + b}$ hours.
:::

For example, if one tap fills a bath in $3$ minutes and another in $6$ minutes, together they fill $\frac13 + \frac16 = \frac12$ of the bath per minute, so the bath is full in $2$ minutes — not $4.5$ minutes (the average) and not $9$ (the sum). A sensible check: together they must be faster than the faster one alone.

::: quiz
One printer prints a report in $4$ hours, another in $12$ hours. How long do they take together?
- [ ] $8$ hours
- [ ] $16$ hours
- [x] $3$ hours
- [ ] $6$ hours
::: solution
Together they print $\frac14 + \frac{1}{12} = \frac{4}{12} = \frac13$ of the report per hour, so they take $3$ hours. By [[#thm-work]]: $\frac{4 \cdot 12}{4 + 12} = \frac{48}{16} = 3$.
:::
:::

::: example Mixing juice {#ex-mixture}
A jug holds $10$ litres of a drink that is $20\%$ fruit juice. How many litres of a $50\%$ juice drink must be added to make a drink that is $30\%$ juice?
::: solution
**Idea:** the amount of pure juice is conserved: the juice in the mixture is the juice in the first drink plus the juice added.

Let $x$ be the number of litres added. Juice before: $0.2 \cdot 10 + 0.5x = 2 + 0.5x$ litres. After mixing there are $10 + x$ litres at $30\%$, so

$$
2 + 0.5x = 0.3(10 + x) = 3 + 0.3x.
$$

So $0.2x = 1$ and $x = 5$ litres. Check: $15$ litres containing $2 + 2.5 = 4.5$ litres of juice, and $\frac{4.5}{15} = 30\%$.
:::
:::

::: example When do the hands meet? {#ex-clock}
At 12 o'clock the hour and minute hands of a clock point the same way. When are they next together?
::: solution
**Idea:** this is a chase around a circle. Measure angles in degrees and time in minutes. The minute hand turns $360°$ in $60$ minutes, $6°$ per minute; the hour hand turns $30°$ in $60$ minutes, $\frac12°$ per minute. By [[#thm-relative]] the minute hand gains $6 - \frac12 = \frac{11}{2}$ degrees per minute.

They are together again when the minute hand has gained a full turn, $360°$:

$$
\frac{11}{2}t = 360, \qquad t = \frac{720}{11} = 65\tfrac{5}{11} \text{ minutes}.
$$

So the hands next meet at about $1{:}05$ and $27$ seconds ($\frac{5}{11}$ of a minute is about $27$ seconds). In $12$ hours they meet $\frac{720}{720/11} = 11$ times, not $12$.
:::
:::

::: remark Check your answer against the story
After solving, put the answer back into the *words*, not just the equation — the equation might have been set up wrongly. Is the number of people a whole number? Is the speed positive and realistic? Did you answer the question asked (the notebook's price, not the pen's)? A quick check in the story catches most modelling mistakes.
:::

::: application Rates everywhere
The same algebra plans real work. Combined rates decide how many machines a factory needs to meet an order; the harmonic mean gives the average fuel use of a car over equal distances driven at different consumptions; and mixture equations are used by pharmacists diluting medicines and by cooks scaling recipes. In each case the key is to find the quantity that is *conserved* or *added up* — distance, work done, amount of juice — and write the equation for it.
:::

::: history
Word problems are as old as written mathematics. Egyptian papyri and Babylonian tablets are full of problems about sharing bread, digging canals and paying workers. The Chinese classic *The Nine Chapters on the Mathematical Art*, compiled around the first century AD, has a whole chapter (*fangcheng*) on problems leading to systems of linear equations, solved by a method of elimination on a counting board. The riddle about Diophantus's age comes from the *Greek Anthology*, a collection of Greek poems that includes many arithmetic puzzles. Isaac Newton's algebra textbook *Arithmetica Universalis* (1707) contains a problem about oxen grazing in fields where the grass keeps growing — a type that is still popular today (see the last exercise).
:::

## Where this leads

Classic word problems solved without algebra — chickens and rabbits, the tree-planting problem, surplus and shortage — are in [[olympiad-word-problems]]. Speed, density and other rates are developed in [[ratio-and-proportion/rates-and-compound-measures]], and distance–time graphs like the one above in [[sequences-and-graphs/real-life-graphs]]. Problems leading to quadratic equations are in [[quadratics/solving-quadratics]].

::: summary
- Model a word problem in four steps: name the unknowns with units, write one equation per fact, solve, and check the answer in the original story ([[#def-model]]).
- A two-digit number with digits $a$, $b$ is $10a + b$.
- Towards each other, a gap closes at $u + v$; in the same direction, at $u - v$ ([[#thm-relative]]).
- Average speed over equal distances is $\frac{2uv}{u + v}$, less than the ordinary average ([[#thm-average-speed]]).
- Add rates, not times: together two workers take $\frac{ab}{a + b}$ hours ([[#thm-work]]).
- For mixtures, write an equation for the amount that is conserved.
:::

## Exercises

::: exercise Father and daughter {level=1 check="40"}
A father and his daughter have ages that add up to $50$. In $5$ years the father will be three times as old as his daughter. How old is the father now?
::: solution
Let the daughter be $d$; the father is $50 - d$. In $5$ years: $55 - d = 3(d + 5) = 3d + 15$, so $4d = 40$, $d = 10$. The father is $40$. Check: in $5$ years they are $45$ and $15$, and $45 = 3 \cdot 15$.
:::
:::

::: exercise Consecutive odd numbers {level=1 check="49"}
Three consecutive odd numbers add up to $141$. What is the largest of them?
::: solution
Call the middle one $m$; the others are $m - 2$ and $m + 2$. Their sum is $3m = 141$, so $m = 47$, and the numbers are $45, 47, 49$. The largest is $49$. (Choosing the middle number as the unknown made the equation shortest.)
:::
:::

::: exercise A leaking tank {level=2 check="12"}
Pipe A fills a tank in $4$ hours. Pipe B empties the full tank in $6$ hours. If both are opened when the tank is empty, how many hours does it take to fill?
::: solution
**Idea:** add the rates, with the emptying pipe counted as negative.

Each hour A fills $\frac14$ of the tank and B empties $\frac16$. Net: $\frac14 - \frac16 = \frac{1}{12}$ of the tank per hour, so it takes $12$ hours.
:::
:::

::: exercise The way back {level=2 check="60"}
A cyclist rides up a hill at $30$ km/h and back down the same road. What speed (in km/h) must she ride down so that her average speed for the round trip is $40$ km/h?
::: solution
**Idea:** use the harmonic mean formula [[#eq-harmonic]], not the ordinary average.

We need $\frac{2 \cdot 30 \cdot v}{30 + v} = 40$, so $60v = 1200 + 40v$, $20v = 1200$, $v = 60$ km/h. (Not $50$: the slow part takes more of the time, so the fast part must be much faster.)
:::
:::

::: exercise A digit puzzle {level=2 check="36"}
A two-digit number is four times the sum of its digits. If $27$ is added to it, the digits are reversed. Find the number.
::: solution
**Idea:** write the number as $10a + b$ and translate both facts.

$10a + b = 4(a + b)$ gives $6a = 3b$, so $b = 2a$. Adding $27$ reverses the digits: $10a + b + 27 = 10b + a$, so $9(b - a) = 27$ and $b - a = 3$. With $b = 2a$: $a = 3$, $b = 6$. The number is $36$. Check: $4 \cdot 9 = 36$ and $36 + 27 = 63$.
:::
:::

::: exercise After three o'clock {level=3 check="180/11"}
How many minutes after 3 o'clock are the hands of a clock first together?
::: hint
At 3 o'clock the hour hand is $90°$ ahead of the minute hand, and the minute hand gains $\frac{11}{2}°$ per minute.
:::
::: solution
**Idea:** a chase, as in [[#ex-clock]], with a head start of $90°$.

The minute hand must gain $90°$ at $\frac{11}{2}°$ per minute: $\frac{11}{2}t = 90$, so $t = \frac{180}{11} = 16\tfrac{4}{11}$ minutes. The hands meet at about $3{:}16$ and $22$ seconds.
:::
:::

::: exercise The escalator {level=3 check="80"}
Sam walks up a moving escalator (which also moves up). Walking at $1$ step per second, Sam takes $20$ steps to reach the top. Walking at $2$ steps per second, Sam takes $32$ steps. How many steps are visible on the escalator?
::: hint
Let the escalator move $e$ steps per second. How long does each trip take, and how many steps does the escalator carry Sam in that time?
:::
::: solution
**Idea:** in each trip, the steps Sam walks plus the steps the escalator carries Sam add up to the number of visible steps $N$.

First trip: $20$ steps at $1$ per second takes $20$ seconds, during which the escalator moves $20e$ steps: $N = 20 + 20e$. Second trip: $32$ steps at $2$ per second takes $16$ seconds: $N = 32 + 16e$. So $20 + 20e = 32 + 16e$, $e = 3$, and $N = 80$. Check: $32 + 16 \cdot 3 = 80$.
:::
:::

::: exercise Growing grass {level=3 check="5"}
On a field the grass grows at a steady rate. $10$ cows would eat all the grass in $20$ days; $15$ cows would eat it all in $10$ days. How many days would it take $25$ cows? (Every cow eats the same amount each day.)
::: hint
Measure grass in "cow-days". Let the field start with $G$ units and grow $r$ units a day.
:::
::: solution
**Idea:** the grass eaten equals the grass at the start plus the grass that grows meanwhile.

One cow eats $1$ unit per day. $10$ cows for $20$ days: $G + 20r = 200$. $15$ cows for $10$ days: $G + 10r = 150$. Subtracting: $10r = 50$, so $r = 5$ and $G = 100$.

With $25$ cows for $t$ days: $100 + 5t = 25t$, so $20t = 100$ and $t = 5$ days. (In effect, $5$ of the cows eat the new growth and the other $20$ eat the original $100$ units in $5$ days.)
:::
:::
