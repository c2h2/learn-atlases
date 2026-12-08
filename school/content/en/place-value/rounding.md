The school hall has $387$ chairs. When the head teacher tells the parents, she says "about $400$ chairs". A news report says a football match had "about $41\,000$ fans" when the exact number was $41\,287$. Nobody is lying: they are **rounding**, keeping the important part of a number and leaving out the details.

In this lesson you will learn how to round to the nearest 10, 100, 1000 and beyond, and how rounding helps you estimate and check answers.

## Rounding to the nearest 10 {#sec-ten}

Where is $37$ on the number line? It is between $30$ and $40$, the two tens on either side of it. It is 7 steps from $30$ but only 3 steps from $40$. So $37$ is nearer to $40$.

::: definition Rounding {#def-round}
To **round** a number to the nearest 10 means to replace it with the multiple of 10 that it is closest to. We write $37 \approx 40$. The sign $\approx$ means "is approximately equal to".
:::

::: widget numberline
range: 30, 40
step: 1
drag: 37
caption: Drag the point between $30$ and $40$. For which numbers is it nearer to $30$, and for which is it nearer to $40$? What is special about $35$?
:::

$35$ is exactly halfway: 5 steps from each end. Mathematicians agree on a rule for this case: **halfway rounds up**. So $35 \approx 40$.

::: theorem The rounding rule for tens {#thm-round-ten}
To round a whole number to the nearest 10, look at the **ones digit**:

- if it is $0, 1, 2, 3$ or $4$, **round down**: keep the tens and make the ones $0$;
- if it is $5, 6, 7, 8$ or $9$, **round up**: add one more ten and make the ones $0$.
:::

::: proof
The ones digit says how far the number is past the ten below it. If it is 0 to 4, the number is less than halfway (5) to the next ten, so the ten below is closer. If it is 6 to 9, it is more than halfway, so the ten above is closer. If it is exactly 5, it is halfway and the agreed rule says round up.
:::

::: example Rounding to the nearest 10 {#ex-ten}
Round to the nearest 10: (a) $64$; (b) $285$; (c) $1098$.
::: solution
(a) The ones digit is 4: round down. $64 \approx 60$.

(b) The ones digit is 5: round up. $285 \approx 290$.

(c) The ones digit is 8: round up. $1098$ has 9 tens, and one more ten makes 10 tens, which is a hundred: $1098 \approx 1100$.
:::
:::

## Rounding to the nearest 100 or 1000 {#sec-bigger}

The same idea works for any place. Only the digit you look at changes.

::: theorem Look at the next digit {#thm-next-digit}
To round to a place (tens, hundreds, thousands, …), look at the digit **one place to the right** of it.

- If that digit is $0$ to $4$, keep the digit in the rounding place.
- If that digit is $5$ to $9$, add 1 to the digit in the rounding place.

Then turn every digit to the right of the rounding place into $0$.
:::

::: proof
To round $3456$ to the nearest 100, we choose between $3400$ and $3500$. Halfway between them is $3450$. The number is past $3400$ by $56$. The tens digit, 5, tells us this is at least 50, so we are at or beyond halfway: round up. In general the next digit tells us whether we have gone less than halfway (0 to 4) or at least halfway (5 to 9) from one rounded value to the next. The digits further right only matter when the next digit is exactly 5 and the rest are zeros, and then the agreed rule says round up anyway.
:::

::: example One number, three roundings {#ex-three}
Round $3456$ to the nearest 10, the nearest 100 and the nearest 1000.
::: solution
**Nearest 10.** The tens digit is 5; look at the ones digit: 6. Round up: $3460$.

**Nearest 100.** The hundreds digit is 4; look at the tens digit: 5. Round up: $3500$.

**Nearest 1000.** The thousands digit is 3; look at the hundreds digit: 4. Round down: $3000$.
:::
:::

::: quiz
What is $7349$ rounded to the nearest 100?
- [x] $7300$
- [ ] $7400$
- [ ] $7350$
- [ ] $7000$
::: solution
The hundreds digit is 3. The next digit to the right is the tens digit, 4. That is 0 to 4, so round down: $7300$. The ones digit 9 does not matter.
:::
:::

::: warning Do not round in steps
To round $3449$ to the nearest 100, look only at the tens digit: 4, so the answer is $3400$. Do **not** first round to $3450$ and then round that to $3500$. Rounding twice can push a number the wrong way: $3449$ is closer to $3400$ (49 away) than to $3500$ (51 away).
:::

::: example When a 9 rolls over {#ex-nine}
Round $3962$ to the nearest 100.
::: solution
The hundreds digit is 9. The tens digit is 6, so round up. Adding 1 to 9 hundreds gives 10 hundreds, which is one more thousand. The thousands go from 3 to 4: $3962 \approx 4000$.

Check on a number line: $3962$ lies between $3900$ and $4000$, and it is 38 away from $4000$ but 62 away from $3900$.
:::
:::

## Rounding very large numbers {#sec-large}

The rule works all the way up to millions.

::: example A city {#ex-city}
A city has $2\,748\,391$ people. Round this to the nearest $10\,000$, the nearest $100\,000$ and the nearest million.
::: solution
**Nearest $10\,000$.** The ten thousands digit is 4; the next digit (thousands) is 8: round up. $2\,750\,000$.

**Nearest $100\,000$.** The hundred thousands digit is 7; the next digit (ten thousands) is 4: round down. $2\,700\,000$.

**Nearest million.** The millions digit is 2; the next digit (hundred thousands) is 7: round up. $3\,000\,000$.
:::
:::

::: widget numberline
range: 2000000, 3000000
step: 100000
points: 2748391
drag: 2500000
snap: 10000
caption: The dot is the city, $2\,748\,391$. Which tick is it nearest to? Is it nearer to $2$ million or $3$ million? Drag the point to find the halfway mark.
:::

## Estimating {#sec-estimate}

Rounding is most useful for **estimating**: working out a rough answer quickly, in your head.

::: definition Estimate {#def-estimate}
An **estimate** is an answer that is close to the exact answer but quicker to find. To estimate a calculation, round each number to an easy value first, then calculate with the rounded numbers.
:::

::: example Checking a sum {#ex-check}
Tom works out $389 + 512$ and gets $801$. Use an estimate to check his answer.
::: solution
Round to the nearest 100: $389 \approx 400$ and $512 \approx 500$.

Estimate: $400 + 500 = 900$.

Tom's answer, $801$, is about 100 away from the estimate, so it is probably wrong. Working it out again: $389 + 512 = 901$. That is very close to $900$, so $901$ is believable.
:::
:::

::: application Shopping
At the shop you buy a book for £3.95, a pen for £2.10 and a game for £4.89. Have you got enough with a £10 note? Round each price to the nearest pound: $4 + 2 + 5 = 11$. The total is about £11, so £10 is probably not enough. (The exact total is £10.94.)
:::

::: history Archimedes and the grains of sand
More than 2200 years ago, the Greek mathematician Archimedes wrote a short book called *The Sand Reckoner*. In it he estimated how many grains of sand it would take to fill the whole universe, as people imagined it then. Of course nobody could count them. Instead he made rough estimates and always rounded **up**, so that he could be sure the true number was smaller than his answer. To do this he had to invent names for numbers far bigger than any the Greeks had used before.
:::

::: note For parents and teachers
Number lines are the key to rounding: ask "which two tens (or hundreds) is it between, and which is it nearer?" before teaching the digit rule. Watch for children who look at the wrong digit (the digit in the rounding place instead of the next one), who forget to fill the remaining places with zeros (3456 to the nearest 100 written as 35), and who round in two steps. Ask for an estimate before every written calculation in [[written-methods/column-addition]].
:::

## Where this leads {#sec-leads}

You will round decimals in [[decimals-and-percentages/comparing-and-rounding-decimals]], and round to decimal places and significant figures in [[integers-and-powers/rounding-and-estimation]]. Estimating before you calculate is a habit worth keeping for life.

::: summary
- Rounding replaces a number by a nearby "round" number: $387 \approx 400$.
- To round to a place, look at the next digit to the right.
- $0$ to $4$: round down. $5$ to $9$: round up. Halfway always rounds up.
- After rounding, all the places to the right become zeros.
- A 9 that rounds up rolls over into the next place: $3962 \approx 4000$.
- Round once, from the original number, never in steps.
- Estimate by rounding first; use estimates to check exact answers.
:::

## Exercises {#sec-exercises}

::: exercise {#exr-67 level=1 check="70"}
Round $67$ to the nearest 10.
::: solution
The ones digit is 7, so round up: $70$.
:::
:::

::: exercise {#exr-845 level=1 check="800"}
Round $845$ to the nearest 100.
::: solution
Look at the tens digit: 4. Round down: $800$.
:::
:::

::: exercise {#exr-45 level=1 check="50"}
Round $45$ to the nearest 10.
::: solution
The ones digit is 5. $45$ is exactly halfway between $40$ and $50$, and halfway rounds up: $50$.
:::
:::

::: exercise {#exr-6512 level=2 check="7000"}
Round $6512$ to the nearest 1000.
::: solution
The thousands digit is 6. Look at the hundreds digit: 5. Round up: $7000$.
:::
:::

::: exercise {#exr-2995 level=2 check="3000"}
Round $2995$ to the nearest 10.
::: solution
The ones digit is 5, so round up. $2995$ has 9 tens; one more ten makes 10 tens, which is a hundred. That makes 10 hundreds, which is a thousand. So $2995 \approx 3000$.
:::
:::

::: exercise {#exr-estimate level=2 check="900"}
Estimate $598 + 303$ by rounding each number to the nearest 100.
::: solution
$598 \approx 600$ and $303 \approx 300$. The estimate is $600 + 300 = 900$. (The exact answer is $901$.)
:::
:::

::: exercise {#exr-smallest-500 level=3 check="450"}
A whole number rounds to $500$ when rounded to the nearest 100. What is the smallest it could be?
::: hint
Which number is exactly halfway between $400$ and $500$? Which way does it round?
:::
::: solution
Numbers from $400$ to $449$ round down to $400$. The halfway number, $450$, rounds up to $500$. So the smallest whole number that rounds to $500$ is $450$.

(The largest is $549$, because $550$ rounds up to $600$.)
:::
:::

::: exercise {#exr-how-many level=3 check="10"}
How many whole numbers round to $70$ when rounded to the nearest 10?
::: hint
Find the smallest and the largest.
:::
::: solution
The smallest is $65$ (halfway between $60$ and $70$ rounds up). The largest is $74$ ($75$ rounds up to $80$). The numbers are $65, 66, 67, 68, 69, 70, 71, 72, 73, 74$: that is $10$ numbers.
:::
:::

::: exercise {#exr-city level=3 check="500000"}
A town's population is $463\,518$. Rounded to the nearest $100\,000$, what is it?
::: solution
The hundred thousands digit is 4. The next digit, the ten thousands, is 6: round up. The answer is $500\,000$.
:::
:::
