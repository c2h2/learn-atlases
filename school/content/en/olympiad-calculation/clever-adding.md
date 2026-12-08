Here is a challenge. Can you work this out in your head in ten seconds?

$$
37 + 48 + 63 + 52
$$

If you add from left to right, you need $37 + 48 = 85$, then $85 + 63 = 148$, then $148 + 52 = 200$. That is three hard steps with carrying. But a puzzle solver looks first and adds second. $37$ and $63$ make $100$. $48$ and $52$ make $100$. So the answer is $200$, and it took two seconds. In this lesson we learn the tricks that make long sums short: making tens and hundreds, adding in a clever order, and nudging numbers to friendly ones.

## Partners that make tens and hundreds {#sec-partners}

::: definition Partners {#def-partners}
Two numbers are **partners to 10** if they add up to $10$, like $3$ and $7$. In the same way, $37$ and $63$ are **partners to 100**, and $250$ and $750$ are **partners to 1000**. Numbers like $10$, $100$ and $1000$ are **round numbers**: they are very easy to add.
:::

To find the partner of $37$ to $100$, look at the ones first: $7$ needs $3$ to make $10$. That makes $40$, and $40$ needs $60$ to make $100$. So the partner is $60 + 3 = 63$.

::: widget numberline
range: 30, 100
step: 10
points: 37; 100
start: 37
jumps: +3; +60
stepwise: true
caption: Start at 37. The first hop of 3 reaches the round number 40; the second hop of 60 reaches 100. Together the hops make 63, the partner of 37. Press Next hop and say each landing number out loud.
:::

::: theorem Add in any order {#thm-any-order}
When you add a list of numbers, you may change the order and choose which ones to add first. The total is always the same. So we can pick out partners and add them first:
$$
37 + 48 + 63 + 52 = (37 + 63) + (48 + 52).
$$
:::

::: proof
Think of the numbers as bags of marbles. The total is the number of marbles when all the bags are tipped into one big box. It does not matter which bag you tip first, or whether you first pour two bags together: no marble appears or disappears. So the total is the same in any order.
:::

::: example Two pairs of partners {#ex-two-pairs}
Work out $125 + 68 + 75 + 32$.
::: solution
Look for partners. The ones digits $5$ and $5$ make $10$, so try $125 + 75$: that is $200$.

The ones digits $8$ and $2$ make $10$, so try $68 + 32$: that is $100$.

Now add the round numbers: $200 + 100 = 300$.
:::
:::

::: example Three partners hiding {#ex-three-partners}
Work out $14 + 39 + 86 + 25 + 61 + 75$.
::: solution
Pair the ones digits that make $10$:

- $14 + 86 = 100$,
- $39 + 61 = 100$,
- $25 + 75 = 100$.

So the total is $100 + 100 + 100 = 300$.
:::
:::

::: quiz
What is the partner of $46$ to $100$?
- [ ] $64$
- [x] $54$
- [ ] $44$
::: solution
The ones: $6$ needs $4$ to make $10$, giving $50$. Then $50$ needs $50$. So the partner is $54$. Check: $46 + 54 = 100$. (A common slip is $64$: that just swaps the digits, and $46 + 64 = 110$.)
:::
:::

## Nudging numbers: compensating {#sec-compensate}

Some numbers are *nearly* round: $198$ is $2$ less than $200$, and $99$ is $1$ less than $100$. We can use the round number and then fix the answer.

::: theorem Compensating {#thm-compensate}
To add a number that is close to a round number, add the round number, then put right the difference:
$$
247 + 198 = 247 + 200 - 2 = 445.
$$
To take away a number close to a round number, take away the round number, then put right the difference the other way:
$$
503 - 198 = 503 - 200 + 2 = 305.
$$
:::

::: proof
Picture a number line. To add $198$, hop forwards $200$: that is $2$ too far, so step back $2$. To take away $198$, hop backwards $200$: we have taken away $2$ too many, so we give those $2$ back by stepping forwards $2$.
:::

::: widget numberline
range: 280, 520
step: 20
points: 503; 305
start: 503
jumps: -200; +2
stepwise: true
caption: Take away 198 from 503. Hop back 200 (2 too many), then step forwards 2. Where do you land? Count the ticks: each one is 20.
:::

::: example Adding nines {#ex-nines}
Work out $9 + 99 + 999$.
::: solution
Each number is $1$ less than a round number: $10$, $100$ and $1000$.

Add the round numbers: $10 + 100 + 1000 = 1110$.

We added $1$ too much three times, so take away $3$: $1110 - 3 = 1107$.
:::
:::

::: warning Which way to put it right?
In $503 - 198$ many people work out $503 - 200 = 303$ and then take away $2$ more, getting $301$. That is wrong. We took away $200$, which is $2$ **more** than $198$, so we must **add** $2$ back: $305$. Check by adding: $305 + 198 = 503$. Always ask, "Did I add or take away too much?"
:::

## Keeping the difference the same {#sec-same-difference}

There is a second trick for taking away. A **difference** is how far apart two numbers are.

::: theorem Same difference {#thm-same-difference}
If you add the same number to both numbers in a subtraction, or take the same number from both, the answer does not change:
$$
503 - 198 = 505 - 200 = 305.
$$
:::

::: proof
Two children stand side by side; one is $30$ cm taller. If both step onto the same $10$ cm box, both are $10$ cm higher, but one is still $30$ cm taller. On a number line, sliding both numbers the same way by the same amount keeps the gap between them the same.
:::

::: example Make the second number round {#ex-same-diff}
Work out $1000 - 367$ and $702 - 296$.
::: solution
For $1000 - 367$, take $1$ from both: $999 - 366$. Now no digit needs borrowing: $9 - 6 = 3$, $9 - 6 = 3$, $9 - 3 = 6$, so the answer is $633$.

For $702 - 296$, add $4$ to both: $706 - 300 = 406$.

Check: $633 + 367 = 1000$ and $406 + 296 = 702$.
:::
:::

When you take away several numbers, you can first add up what you take away:

$$
500 - 37 - 63 = 500 - (37 + 63) = 500 - 100 = 400.
$$

Taking away $37$ and then $63$ is the same as taking away $100$ in one go.

::: quiz
Which calculation gives the same answer as $824 - 397$?
- [x] $827 - 400$
- [ ] $821 - 400$
- [ ] $824 - 400 - 3$
::: solution
Add $3$ to both numbers: $824 + 3 = 827$ and $397 + 3 = 400$. So $824 - 397 = 827 - 400 = 427$. The last choice takes away too much: it should be $824 - 400 + 3$.
:::
:::

## Many numbers near one number {#sec-base}

What about $47 + 52 + 49 + 53 + 50 + 48$? No pairs make $100$. But every number is close to $50$.

::: example Using a base number {#ex-base}
Work out $47 + 52 + 49 + 53 + 50 + 48$.
::: solution
Call $50$ the **base number**. Six numbers of $50$ would make $6 \times 50 = 300$.

Now write how far each number is from $50$: $47$ is $3$ less, $52$ is $2$ more, and so on:
$$
-3,\ +2,\ -1,\ +3,\ 0,\ -2.
$$
The $-3$ and $+3$ cancel. The $+2$ and $-2$ cancel. Only $-1$ is left.

So the total is $300 - 1 = 299$.
:::
:::

::: example A puzzle with pairs {#ex-alternating}
Work out $100 - 99 + 98 - 97 + 96 - 95 + \dots + 4 - 3 + 2 - 1$.
::: solution
Adding from the left would take ages. Group the numbers in twos:
$$
(100 - 99) + (98 - 97) + \dots + (2 - 1).
$$
Each bracket is $1$. The numbers $100$ down to $1$ make $100$ numbers, so there are $50$ brackets.

The total is $50 \times 1 = 50$.
:::
:::

::: remark Look before you calculate
All these tricks start in the same way: **look at the numbers first**. Do some ones digits make $10$? Is a number close to a round number? Are all the numbers close to one number? Ten seconds of looking can save a minute of carrying.
:::

::: history Calculating with ten digits
Our way of writing numbers with the ten digits $0$ to $9$ and place value came from India and spread through the Arab world. In 1202 Leonardo of Pisa, later called Fibonacci, wrote *Liber Abaci*, a book that taught merchants in Europe to calculate with these digits instead of Roman numerals. Making tens works so well because our numbers are built from tens, hundreds and thousands.
:::

::: note For parents and teachers
Play "partners" in the car or at the table: you say a number, the child says its partner to $100$ (later to $1000$). Before any long sum, ask "What do you notice?" before "What is the answer?". The commonest mistake is putting right the wrong way when compensating ($503 - 198$ given as $301$); ask the child to check by adding. Written methods are in [[written-methods/column-addition]] and [[written-methods/column-subtraction]]; clever tricks are a partner to them, not a replacement.
:::

## Where this leads

The same ideas work for multiplying: $25 \times 4 = 100$ is a "partner" for multiplication, and $99 \times 37$ can be compensated just like $198$. That is the next chapter, [[olympiad-calculation/clever-multiplying]]. Pairing numbers from the two ends of a list is the secret of [[olympiad-calculation/gauss-sums]].

::: summary
- Look at the numbers before you calculate.
- **Partners** make round numbers: $37 + 63 = 100$. Find them by making $10$ with the ones first.
- You may add in any order, so add partners first.
- **Compensating**: $247 + 198 = 247 + 200 - 2$ and $503 - 198 = 503 - 200 + 2$. Decide which way to put it right.
- **Same difference**: adding the same to both numbers keeps the answer, $702 - 296 = 706 - 300$.
- If many numbers are close to one **base number**, multiply the base and add the small differences.
:::

## Exercises {#sec-exercises}

::: exercise {#exr-partners level=1 check="179"}
Work out $36 + 79 + 64$.
::: solution
$36$ and $64$ are partners: $36 + 64 = 100$. Then $100 + 79 = 179$.
:::
:::

::: exercise {#exr-299 level=1 check="455"}
Work out $299 + 156$.
::: solution
$299$ is $1$ less than $300$. So $299 + 156 = 300 + 156 - 1 = 456 - 1 = 455$.
:::
:::

::: exercise {#exr-take-two level=2 check="500"}
Work out $1000 - 367 - 133$.
::: solution
Taking away $367$ and then $133$ is the same as taking away their total. $367 + 133 = 500$ (the ones $7 + 3$ make $10$, then $60 + 30 + 10 = 100$, then $300 + 100 + 100 = 500$). So the answer is $1000 - 500 = 500$.
:::
:::

::: exercise {#exr-6003 level=2 check="5554"}
Work out $6003 - 449$.
::: solution
Use the same difference: add $1$ to both numbers. $6003 - 449 = 6004 - 450$. Add $50$ to both again: $6054 - 500 = 5554$.

Check: $5554 + 449 = 6003$.
:::
:::

::: exercise {#exr-four-nines level=2 check="11106"}
Work out $9 + 99 + 999 + 9999$.
::: solution
Each number is $1$ less than a round number. $10 + 100 + 1000 + 10000 = 11110$. We added $1$ too much four times, so the answer is $11110 - 4 = 11106$.
:::
:::

::: exercise {#exr-near-80 level=3 check="560"}
Work out $81 + 79 + 82 + 78 + 80 + 77 + 83$.
::: hint
All the numbers are close to $80$.
:::
::: solution
Use the base number $80$. There are $7$ numbers, so start from $7 \times 80 = 560$.

The differences from $80$ are $+1, -1, +2, -2, 0, -3, +3$. They cancel in pairs, so they add up to $0$.

The total is $560$. The idea: when the numbers balance around a base, the total is the base times how many numbers there are.
:::
:::

::: exercise {#exr-thousands level=3 check="14001"}
Work out $1999 + 2999 + 3999 + 4999 + 5$.
::: hint
How much does each of the first four numbers need to become round?
:::
::: solution
Each of the first four numbers is $1$ less than a round thousand. The round numbers make $2000 + 3000 + 4000 + 5000 = 14000$, and they used $4$ more than the real numbers.

The $5$ at the end pays back those $4$ and leaves $1$ over: $14000 - 4 + 5 = 14001$.
:::
:::

::: exercise {#exr-alternating level=3 check="50"}
Work out $2 + 4 + 6 + \dots + 100 - 1 - 3 - 5 - \dots - 99$. (All even numbers up to $100$ are added, all odd numbers up to $99$ are taken away.)
::: hint
Pair each even number with the odd number just below it.
:::
::: solution
Pair them up: $(2 - 1) + (4 - 3) + (6 - 5) + \dots + (100 - 99)$. Each pair gives $1$.

There are $50$ even numbers from $2$ to $100$, so there are $50$ pairs, and the answer is $50$. The idea is the same as in [[#ex-alternating]]: regroup so that every group is easy.
:::
:::
