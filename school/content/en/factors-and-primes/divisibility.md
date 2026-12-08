Three friends win £8541 in a competition. Can they share it equally in whole pounds? You could do a long division to find out. But there is a much faster way: add up the digits. $8 + 5 + 4 + 1 = 18$, and $18$ is in the 3 times table, so the answer is yes!

In this lesson you will learn quick tests for dividing by $2$, $3$, $4$, $5$, $6$, $9$ and $10$, and, just as important, **why** each test works.

## Divisible by {#sec-divisible}

::: definition Divisible {#def-divisible}
A whole number is **divisible by** another whole number if it divides by it exactly, with no remainder. "$24$ is divisible by $6$" means the same as "$6$ is a factor of $24$" and "$24$ is a multiple of $6$".
:::

A **divisibility test** is a quick way to decide whether a number is divisible by another number without doing the division. The tests all use one idea from [[factors-and-primes/multiples]]: if you add two multiples of a number, you get another multiple. So we split a number into a part that we *know* is a multiple, and a small part that we check.

## Tests for 2, 5 and 10: the last digit {#sec-last}

Every whole number is a number of tens plus its ones digit. For example $347 = 340 + 7$.

::: theorem The last-digit tests {#thm-last}
- A number is divisible by $10$ if its last digit is $0$.
- A number is divisible by $5$ if its last digit is $0$ or $5$.
- A number is divisible by $2$ (it is **even**) if its last digit is $0$, $2$, $4$, $6$ or $8$.
:::

::: proof
Split the number into tens and ones: $347 = 340 + 7$. The tens part, $340 = 34 \times 10$, is a multiple of $10$. Because $10 = 2 \times 5$, it is also a multiple of $2$ and of $5$. So whether the whole number is divisible by $2$, $5$ or $10$ depends only on the last digit. Here $7$ is not divisible by $2$, $5$ or $10$, so neither is $347$.
:::

::: example Using the last digit {#ex-last}
Which of the numbers $135$, $240$, $318$ and $7004$ are divisible by $2$? By $5$? By $10$?
::: solution
- $135$ ends in $5$: divisible by $5$, but not by $2$ or $10$.
- $240$ ends in $0$: divisible by $2$, $5$ and $10$.
- $318$ ends in $8$: divisible by $2$, but not by $5$ or $10$.
- $7004$ ends in $4$: divisible by $2$, but not by $5$ or $10$.
:::
:::

## The test for 4: the last two digits {#sec-four}

A $100$ is $4 \times 25$, so every whole number of hundreds is a multiple of $4$. That leaves only the last two digits to check.

::: theorem The test for 4 {#thm-four}
A number is divisible by $4$ if the number made by its **last two digits** is divisible by $4$.
:::

::: proof
Split the number into hundreds and the rest: $1316 = 1300 + 16$. The hundreds part, $1300 = 13 \times 100 = 13 \times 4 \times 25$, is a multiple of $4$. So $1316$ is divisible by $4$ exactly when $16$ is. And $16 = 4 \times 4$, so it is.
:::

::: example Divisible by 4? {#ex-four}
Are these numbers divisible by $4$? (a) $1316$; (b) $2538$; (c) $700$.
::: solution
(a) The last two digits make $16 = 4 \times 4$. Yes.

(b) The last two digits make $38$. $4 \times 9 = 36$ and $38 - 36 = 2$, so $38$ is not divisible by $4$. No.

(c) The last two digits are $00$, which is $0$, and $0$ is divisible by everything. Yes: $700 = 4 \times 175$.
:::
:::

::: warning Look at two digits, not one
$14$ ends in $4$, but it is not divisible by $4$ ($14 = 4 \times 3 + 2$). And $32$ ends in $2$, but it is divisible by $4$. For $4$ the last digit alone is not enough: you must look at the **last two** digits.
:::

## Tests for 3 and 9: the digit sum {#sec-digit-sum}

::: definition Digit sum {#def-digit-sum}
The **digit sum** of a number is what you get when you add up its digits. The digit sum of $4719$ is $4 + 7 + 1 + 9 = 21$.
:::

::: theorem The tests for 3 and 9 {#thm-three-nine}
- A number is divisible by $3$ if its digit sum is divisible by $3$.
- A number is divisible by $9$ if its digit sum is divisible by $9$.
:::

::: proof
Look at $372$. It is $3$ hundreds, $7$ tens and $2$ ones. Each hundred is $99 + 1$ and each ten is $9 + 1$. So

$$
372 = 3 \times 99 + 7 \times 9 + (3 + 7 + 2).
$$

The parts $3 \times 99$ and $7 \times 9$ are multiples of $9$, and so also of $3$. What is left over is $3 + 7 + 2$, the digit sum! So $372$ is divisible by $9$ (or by $3$) exactly when its digit sum is. The same works for any number, because $1000 = 999 + 1$, $10\,000 = 9999 + 1$, and so on. Here the digit sum is $12$: divisible by $3$ but not by $9$. Indeed $372 = 3 \times 124$.
:::

::: example Using the digit sum {#ex-digit-sum}
Are (a) $4719$ and (b) $8541$ divisible by $3$? By $9$?
::: solution
(a) The digit sum is $4 + 7 + 1 + 9 = 21$. $21 = 3 \times 7$ is divisible by $3$ but not by $9$. So $4719$ is divisible by $3$ but not by $9$. (Indeed $4719 = 3 \times 1573$.)

(b) The digit sum is $8 + 5 + 4 + 1 = 18$. $18 = 9 \times 2$ is divisible by $9$, and so also by $3$. So $8541$ is divisible by both. (Indeed $8541 = 9 \times 949$.) The three friends get $£8541 \div 3 = £2847$ each.
:::
:::

If the digit sum is still a large number, you can find *its* digit sum, and keep going.

::: widget numberline
range: 0, 99
step: 9
points: 9; 18; 27; 36; 45; 54; 63; 72; 81; 90; 99
caption: The ticks are the multiples of $9$. Add up the digits of each one: $1 + 8$, $2 + 7$, $3 + 6$, … What do you get each time? Drag the point to a number that is not marked and find its digit sum.
drag: 50
:::

::: quiz
Which of these numbers is divisible by $3$?
- [ ] $1001$
- [x] $2022$
- [ ] $4444$
- [ ] $5050$
::: solution
Digit sums: $1001 \to 2$, $2022 \to 6$, $4444 \to 16$, $5050 \to 10$. Only $6$ is divisible by $3$, so only $2022$ is. ($2022 = 3 \times 674$.)
:::
:::

::: example A missing digit {#ex-missing}
The number $52\square$ is divisible by $9$. What is the missing digit?
::: solution
The digit sum is $5 + 2 + \square = 7 + \square$. It must be a multiple of $9$. The digit is between $0$ and $9$, so $7 + \square$ is between $7$ and $16$. The only multiple of $9$ there is $9$, so $\square = 2$.

The number is $522 = 9 \times 58$.
:::
:::

## The test for 6: two tests at once {#sec-six}

::: theorem The test for 6 {#thm-six}
A number is divisible by $6$ if it is divisible by $2$ **and** by $3$: it is even, and its digit sum is divisible by $3$.
:::

::: proof
Count in $3$s: $3, 6, 9, 12, 15, 18, 21, 24, \dots$ Adding $3$ each time switches between odd and even, so every other multiple of $3$ is even. The even ones are $6, 12, 18, 24, \dots$, which are exactly the multiples of $6$. So a number divisible by $3$ that is also even is divisible by $6$, and every multiple of $6$ is even and divisible by $3$.
:::

::: example Divisible by 6? {#ex-six}
Are (a) $4728$, (b) $3415$ and (c) $2310$ divisible by $6$?
::: solution
(a) $4728$ is even, and its digit sum is $4 + 7 + 2 + 8 = 21$, divisible by $3$. Yes: $4728 = 6 \times 788$.

(b) $3415$ is odd, so it is not divisible by $2$. No. (We do not even need the digit sum.)

(c) $2310$ is even, and its digit sum is $2 + 3 + 1 + 0 = 6$, divisible by $3$. Yes: $2310 = 6 \times 385$.
:::
:::

::: warning Both tests are needed
$15$ has digit sum $6$, so it is divisible by $3$, but $15$ is odd, so it is not divisible by $6$. And $14$ is even but its digit sum $5$ is not divisible by $3$. For $6$, a number must pass **both** tests.
:::

| divisible by | test |
|---|---|
| $2$ | last digit $0, 2, 4, 6, 8$ |
| $3$ | digit sum divisible by $3$ |
| $4$ | last two digits divisible by $4$ |
| $5$ | last digit $0$ or $5$ |
| $6$ | even and digit sum divisible by $3$ |
| $9$ | digit sum divisible by $9$ |
| $10$ | last digit $0$ |

::: application Checking a calculation
Mia works out $7 \times 48$ and gets $326$. Without doing it again, can you tell she is wrong? $48$ is divisible by $3$ (digit sum $12$), so $7 \times 48$ must be divisible by $3$ too. But $326$ has digit sum $11$, which is not divisible by $3$. So $326$ cannot be right. The correct answer, $336$, has digit sum $12$.
:::

::: history Casting out nines
The digit-sum idea is very old. Mathematicians in India and in the Arab world in the Middle Ages used it to check long calculations, a method called **casting out nines**: replace each number by its digit sum, do the calculation with these small numbers, and see if the answer agrees. The method came to Europe together with the digits $0$ to $9$ we use today, and was taught in schools for hundreds of years.
:::

::: note For parents and teachers
Let children discover the tests before learning them: colour the multiples of 3 and of 9 on a 100 square and add up their digits. The reasons matter more than the rules; "a hundred is 99 + 1" is the key idea for 3 and 9. Expect children to apply the last-digit idea to 3 or 4 (it does not work), and to forget that 6 needs two tests. Use digit sums to check answers to multiplications in [[written-methods/short-multiplication]].
:::

## Where this leads {#sec-leads}

Divisibility tests make it quick to find factors, to spot whether a number is prime in [[factors-and-primes/prime-numbers]], and to break numbers into primes in [[factors-and-primes/prime-factors]]. They are also handy for simplifying fractions in [[fractions/equivalent-fractions]].

::: summary
- "Divisible by $a$" means $a$ divides it exactly, with no remainder.
- For $2$, $5$ and $10$, look at the last digit, because every ten is a multiple of $2$, $5$ and $10$.
- For $4$, look at the last two digits, because every hundred is a multiple of $4$.
- For $3$ and $9$, add up the digits, because $10 = 9 + 1$, $100 = 99 + 1$, …
- For $6$, the number must be even and pass the test for $3$.
- Divisibility tests are a quick way to check calculations.
:::

## Exercises {#sec-exercises}

::: exercise {#exr-count-5 level=1 check="2"}
How many of these numbers are divisible by $5$: $1235$, $2352$, $5320$, $3502$?
::: solution
Look at the last digit. $1235$ ends in $5$ and $5320$ ends in $0$: both divisible by $5$. $2352$ and $3502$ end in $2$: not divisible. So $2$ of them are.
:::
:::

::: exercise {#exr-digit-sum level=1 check="18"}
What is the digit sum of $3456$? Is $3456$ divisible by $9$?
::: solution
$3 + 4 + 5 + 6 = 18$. Since $18$ is divisible by $9$, so is $3456$ (it is $9 \times 384$).
:::
:::

::: exercise {#exr-which-4 level=1 check="216"}
Which of these numbers is divisible by $4$: $134$, $216$, $322$?
::: solution
Last two digits: $34$ ($4 \times 8 = 32$, remainder $2$), $16$ ($4 \times 4$), $22$ ($4 \times 5 = 20$, remainder $2$). Only $216$ is divisible by $4$.
:::
:::

::: exercise {#exr-120 level=2 check="120"}
What is the smallest number bigger than $100$ that is divisible by both $3$ and $10$?
::: solution
Numbers divisible by $10$ end in $0$: $110, 120, 130, \dots$ Check digit sums: $110 \to 2$ (no), $120 \to 3$ (yes). The answer is $120$.
:::
:::

::: exercise {#exr-3-6 level=2 check="4"}
The number $3\square6$ is divisible by $3$. How many different digits could go in the box?
::: solution
The digit sum is $3 + \square + 6 = 9 + \square$. This is a multiple of $3$ when $\square$ is a multiple of $3$: $\square = 0, 3, 6$ or $9$. That is $4$ digits ($306, 336, 366, 396$).
:::
:::

::: exercise {#exr-4-2 level=2 check="3"}
The number $4\square2$ is divisible by $9$. Find the missing digit.
::: solution
The digit sum is $4 + \square + 2 = 6 + \square$, which is between $6$ and $15$. The only multiple of $9$ in that range is $9$, so $\square = 3$. Check: $432 = 9 \times 48$.
:::
:::

::: exercise {#exr-4-and-6 level=2 check="8"}
How many numbers from $1$ to $100$ are divisible by both $4$ and $6$?
::: hint
Which numbers are multiples of both $4$ and $6$? Find the lowest one first.
:::
::: solution
The common multiples of $4$ and $6$ are the multiples of their LCM, $12$: $12, 24, 36, 48, 60, 72, 84, 96$. The next, $108$, is too big. So there are $8$.
:::
:::

::: exercise {#exr-984 level=3 check="984"}
What is the largest three-digit number that is divisible by $6$ and has three different digits?
::: hint
Start from $999$ and count down, using the test for $6$.
:::
::: solution
Count down from $999$, skipping odd numbers: $998$ (digit sum $26$, and digits not different), $996$ (digits not different), $994$ (digit sum $22$, no), $992$ (digits not different), $990$ (digits not different), $988$ (digits not different), $986$ (digit sum $23$, no), $984$ (digit sum $21$, divisible by $3$; digits $9, 8, 4$ all different). The answer is $984 = 6 \times 164$.
:::
:::

::: exercise {#exr-five-digits level=3 check="54312"}
Use each of the digits $1, 2, 3, 4, 5$ once to make a five-digit number. What is the largest such number that is divisible by $12$ (that is, by both $3$ and $4$)?
::: hint
What is the digit sum, whatever the order? Then think about the last two digits.
:::
::: solution
The digit sum is always $1 + 2 + 3 + 4 + 5 = 15$, which is divisible by $3$. So every such number is divisible by $3$, and we only need the test for $4$: the last two digits must make a multiple of $4$. From these digits the possible endings are $12$, $24$, $32$ and $52$.

For each ending, put the other three digits in order from largest to smallest: $54312$, $53124$, $54132$, $43152$. The largest is $54312$. Check: $54312 = 12 \times 4526$.
:::
:::
