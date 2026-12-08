Mum is $36$ and Zoe is $8$. Right now Mum is more than $4$ times as old as Zoe. In how many years will Mum be exactly $3$ times as old as Zoe?

You could add one year at a time: $37$ and $9$, $38$ and $10$, … and stop when it works. But there is a much faster way, and it rests on one simple fact: **the difference between two people's ages never changes**. Once you hold on to that, every age problem turns into a problem you already know from [[olympiad-word-problems/sum-and-difference]] or [[olympiad-word-problems/sum-and-multiple]].

## The age difference stays the same {#sec-difference}

::: definition Age difference {#def-age-diff}
The **age difference** of two people is the older person's age take away the younger person's age.
:::

::: theorem The difference never changes {#thm-diff-constant}
The age difference of two people is the same every year: in the past, now and in the future.
:::

::: proof
Every year both people have one birthday, so both ages go up by $1$. Draw the ages as two bars: each year both bars grow by the same piece, so the part of the longer bar that sticks out stays exactly the same length. Going back in time, both bars shrink by the same piece, and again the difference is unchanged.
:::

::: example Mum and Zoe {#ex-mum}
Mum is $36$ and Zoe is $8$. In how many years will Mum be $3$ times as old as Zoe?
::: solution
**Idea:** the difference, $36 - 8 = 28$ years, is the one thing that never changes. Draw the bars at the time we want.

```
Zoe then:  [ unit ]
Mum then:  [ unit ][ unit ][ unit ]       Mum sticks out by 2 units = 28 years
```

At that time Zoe is $1$ unit and Mum is $3$ units, so Mum is $2$ units older. Two units are $28$ years, so one unit is $14$. Zoe will be $14$, and she is $8$ now: that is in $14 - 8 = 6$ years.

Check: in $6$ years Mum is $42$ and Zoe is $14$, and $42 = 3 \times 14$ ✓.
:::
:::

::: widget plot
f: 36 + x; 3*(8 + x)
x: 0, 12
y: 20, 70
labels: Mum's age; three times Zoe's age
points: 6, 42
vlines: 6
caption: Along the bottom is the number of years from now. The two lines cross when Mum's age equals three times Zoe's age, after $6$ years, at age $42$. Notice that three times Zoe's age grows three times as fast as Mum's age; that is why they meet.
:::

::: warning Both people get older
A common slip is to add the years to only one person, for example "in $6$ years Mum is $42$, and $42 = 3 \times 8$?". Every year that passes is added to **everybody's** age, and every year back is taken away from everybody's age.
:::

::: quiz
Ravi is $9$ and his brother is $14$. How much older than Ravi will his brother be when Ravi is $30$?
- [ ] $3$ years
- [x] $5$ years
- [ ] $16$ years
- [ ] $35$ years
::: solution
The difference never changes: it is $14 - 9 = 5$ years now, and it will still be $5$ years when Ravi is $30$ (his brother will be $35$).
:::
:::

## Sums of ages {#sec-sums}

The difference stays the same, but the **sum** of ages does not: it grows every year.

::: theorem How a total age grows {#thm-total}
If a group has $n$ people, the total of their ages goes up by $n$ every year. After $k$ years it has gone up by $n \times k$.
:::

::: proof
Each year each of the $n$ people adds $1$ to their age, so together they add $n$. Over $k$ years that happens $k$ times: $n \times k$ altogether.
:::

::: example A family's total {#ex-total}
The four people in a family have ages that add up to $100$ this year. What will the total of their ages be in $3$ years?
::: solution
**Idea:** each of the $4$ people adds $3$ years, so the total goes up by $4 \times 3 = 12$. In $3$ years the total will be $100 + 12 = 112$.
:::
:::

::: example Father and son {#ex-father-son}
This year a father and his son are $50$ years old altogether. The father is $26$ years older than his son. How old is each? In how many years will the father be $3$ times as old as his son?
::: solution
**Idea:** the first question is a sum and difference problem. Son: $(50 - 26) \div 2 = 12$; father: $12 + 26 = 38$.

For the second question, use the difference. When the father is $3$ times as old, he is $2$ units older than his son, and the difference is $26$. So one unit is $13$: the son will be $13$. He is $12$ now, so that happens in just $1$ year.

Check: next year they are $39$ and $13$, and $39 = 3 \times 13$ ✓.
:::
:::

## Before and after on a number line {#sec-line}

Some puzzles jump forwards and backwards in time: "when I was as old as you are now…". A number line of ages, with equal steps of the age difference, untangles them.

::: theorem Ages in equal steps {#thm-steps}
Suppose Ann is older than Ben, and their age difference is $d$. Then the four ages "Ben when Ann was Ben's age now", "Ben now", "Ann now" and "Ann when Ben reaches Ann's age now" are equally spaced on a number line, $d$ apart.
:::

::: proof
Ann now is $d$ more than Ben now. To get back to the time when Ann was Ben's present age, we go back $d$ years, so Ben was then $d$ less than he is now. To get forward to the time when Ben reaches Ann's present age, we go forward $d$ years, so Ann will then be $d$ more than she is now. Each step is $d$.
:::

::: example Ann and Ben {#ex-ann-ben}
When Ann was as old as Ben is now, Ben was $4$. When Ben is as old as Ann is now, Ann will be $19$. How old are Ann and Ben now?
::: solution
**Idea:** by [[#thm-steps]] the four ages $4$, Ben, Ann, $19$ are equally spaced. From $4$ to $19$ is $15$, and that is $3$ equal steps, so each step is $5$.

So Ben is $4 + 5 = 9$ and Ann is $9 + 5 = 14$.

Check: Ann was $9$ five years ago, and Ben was then $4$ ✓. Ben will be $14$ in five years, and Ann will then be $19$ ✓.
:::
:::

::: widget numberline
range: 0, 20
start: 4
jumps: +5; +5; +5
stepwise: true
points: 4; 9; 14; 19
caption: The four ages from the Ann and Ben puzzle. Each hop is the age difference, $5$ years. Press Next hop: Ben back then, Ben now, Ann now, Ann later.
:::

::: quiz
Ella is $10$ and her aunt is $34$. How old was Ella when her aunt was $4$ times as old as her?
- [ ] $6$
- [x] $8$
- [ ] $12$
::: solution
The difference is $24$ years. When the aunt was $4$ times as old she was $3$ units older, so one unit was $24 \div 3 = 8$: Ella was $8$ (and her aunt $32$), two years ago.
:::
:::

::: history A riddle about a life
The *Greek Anthology*, an old collection of short Greek poems, includes a riddle said to describe the life of the mathematician Diophantus: his boyhood lasted a sixth of his life; after a twelfth more his beard grew; after a seventh more he married; five years later his son was born; the son lived to half his father's final age; and Diophantus died four years after his son. The fractions $\tfrac16$, $\tfrac1{12}$, $\tfrac17$ and $\tfrac12$ suggest trying $84$, and it works: $14 + 7 + 12 + 5 + 42 + 4 = 84$.
:::

::: note For parents and teachers
Use the family: "Grandad is $60$ years older than you. How much older will he be when you are $10$?" Children often believe the gap grows. Line up two towers of cubes for two ages and add a cube to each for every birthday. Insist on writing down the age difference first in every problem, and on checking the answer at the right time (then, not now). Algebra will later write these problems as equations ([[expressions-and-equations/linear-equations]]).
:::

## Where this leads {#sec-leads}

Age problems are a favourite in algebra too: let the child's age be $x$, then the parent's is $x + 28$, and "$3$ times as old" gives $x + 28 = 3x$ ([[olympiad-algebra-1/algebra-word-problems]]). The idea of looking for something that **does not change** while everything else does is one of the most powerful ideas in competition maths, and it comes back as invariants in [[olympiad-combinatorics-1]].

::: summary
- The **age difference** of two people never changes.
- The total age of $n$ people grows by $n$ each year.
- "$n$ times as old" at some time: the difference is $n - 1$ units of the younger person's age **at that time**.
- Every year forwards or backwards changes **everybody's** age.
- In "when I was your age" puzzles, the ages are equally spaced on a number line, one age difference apart.
- Check the answer at the time the question is about.
:::

## Exercises {#sec-exercises}

::: exercise {#exr-ann-brother level=1 check="24"}
Ann is $7$ and her brother is $11$. How old will her brother be when Ann is $20$?
::: solution
**Idea:** the difference stays $11 - 7 = 4$ years. When Ann is $20$ her brother is $24$.
:::
:::

::: exercise {#exr-sisters level=1 check="26"}
The ages of two sisters add up to $20$ this year. What will their ages add up to in $3$ years?
::: solution
**Idea:** each sister adds $3$ years, so the total goes up by $2 \times 3 = 6$: $20 + 6 = 26$.
:::
:::

::: exercise {#exr-mum-40 level=2 check="5"}
Mum is $40$ and her son is $10$. In how many years will Mum be $3$ times as old as her son?
::: solution
**Idea:** the difference, $30$, never changes. Then Mum is $2$ units older than her son, so one unit is $15$: the son will be $15$, which is in $5$ years. Check: $45 = 3 \times 15$ ✓.
:::
:::

::: exercise {#exr-dad-twice level=2 check="40"}
Dad is $4$ times as old as Lily. In $20$ years he will be twice as old as she is then. How old is Dad now?
::: solution
**Idea:** compare the difference now and then. Now Lily is $1$ unit and Dad $4$ units, so the difference is $3$ units. In $20$ years Dad is twice Lily's age, so the difference equals Lily's age then: $1$ unit $+ 20$. The difference never changes, so $3$ units $= 1$ unit $+ 20$, which gives $2$ units $= 20$ and $1$ unit $= 10$. Lily is $10$ and Dad is $40$. Check: in $20$ years, $60 = 2 \times 30$ ✓.
:::
:::

::: exercise {#exr-grandma level=2 check="11"}
Grandma's age and her grandson's age add up to $78$. In $3$ years Grandma will be $5$ times as old as her grandson. How old is the grandson now?
::: solution
**Idea:** move to the future first. In $3$ years the total is $78 + 2 \times 3 = 84$. Then the grandson is $1$ unit and Grandma $5$ units: $6$ units $= 84$, one unit $= 14$. The grandson will be $14$, so he is $11$ now. Check: Grandma is $67$ now, and $70 = 5 \times 14$ ✓.
:::
:::

::: exercise {#exr-family-three level=3 check="4"}
Mum, Dad and their only child have ages that add up to $70$ this year. Five years ago their ages added up to $56$. How old is the child?
::: hint
If all three had been alive five years ago, what would the total have been then?
:::
::: solution
**Idea:** the total should have dropped by $3 \times 5 = 15$, to $55$, but it is $56$. The rule of [[#thm-total]] only works for people who were alive: the child was not born five years ago. Five years ago only the parents counted, and their total was then $56$, so their total now is $56 + 10 = 66$. The child is $70 - 66 = 4$.
:::
:::

::: exercise {#exr-as-old level=3 check="22"}
I say to you: "When I was as old as you are now, you were $6$. When you are as old as I am now, I will be $30$." How old am I now?
::: hint
Put the four ages on a number line. How many equal steps are there from $6$ to $30$?
:::
::: solution
**Idea:** the ages $6$, you now, me now, $30$ are equally spaced, one age difference apart ([[#thm-steps]]). From $6$ to $30$ is $24$, which is $3$ steps, so a step is $8$. You are $14$ and I am $22$. Check: $8$ years ago I was $14$ and you were $6$ ✓; in $8$ years you are $22$ and I am $30$ ✓.
:::
:::

::: exercise {#exr-seven-times level=3 check="60"}
Four years ago a father was $7$ times as old as his son. Now he is $5$ times as old. How old is the father now?
::: hint
Write the (unchanging) difference in two ways: in units of the son's age four years ago and in units of his age now.
:::
::: solution
**Idea:** the difference is the same at both times. Four years ago the father was $6$ of the son's "then" units older. Now he is $4$ of the son's "now" units older. So $6 \times (\text{son then}) = 4 \times (\text{son then} + 4)$, which gives $2 \times (\text{son then}) = 16$: the son was $8$. He is $12$ now, and the father is $5 \times 12 = 60$. Check: four years ago $56 = 7 \times 8$ ✓.
:::
:::
