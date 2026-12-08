A baker has $96$ bread rolls and packs them in bags of $4$. How many bags does she fill? We need $96 \div 4$. That is not in the $4$ times table, which stops at $48$. In this lesson we learn **short division**, a written method that divides a big number by a one-digit number one digit at a time. We also find out what to do when the numbers do not divide exactly and something is left over.

## Words for dividing {#sec-words}

::: definition Dividend, divisor and quotient {#def-words}
In a division such as $96 \div 4 = 24$, the number being divided ($96$) is the **dividend**, the number we divide by ($4$) is the **divisor**, and the answer ($24$) is the **quotient**.
:::

Remember that $96 \div 4$ can mean "share $96$ between $4$" or "how many $4$s make $96$?" ([[groups-and-sharing/grouping]]). Both have the same answer.

## The bus stop method {#sec-bus-stop}

::: definition Short division {#def-short-division}
In **short division** we write the dividend under a bar, like people under a bus shelter, with the divisor outside on the left. We divide each digit of the dividend by the divisor, starting from the **left**, and write each answer above the bar. If a digit does not divide exactly, the amount left over is **exchanged** into the next column: it is written small in front of the next digit.
:::

Short division goes from left to right, unlike adding, subtracting and multiplying. That is because we share out the biggest pieces, the hundreds and tens, first.

::: example No exchanging {#ex-84}
Work out $84 \div 4$.
::: solution
$$
\begin{array}{r}
2\;\;1 \\
4\,\overline{\smash{)}\,8\;\;4}
\end{array}
$$

**Tens:** $8$ tens $\div 4 = 2$ tens. Write $2$ above the $8$.

**Ones:** $4$ ones $\div 4 = 1$. Write $1$ above the $4$.

So $84 \div 4 = 21$. Check: $21 \times 4 = 84$. ✓
:::
:::

::: example Exchanging a ten {#ex-96}
The baker packs $96$ rolls into bags of $4$. How many bags does she fill?
::: solution
$$
\begin{array}{r}
2\;\;\phantom{{}^{1}}4 \\
4\,\overline{\smash{)}\,9\;\;{}^{1}6}
\end{array}
$$

**Tens:** $9$ tens $\div 4$. Since $2 \times 4 = 8$, that is $2$ tens with $1$ ten left over. Write $2$ above the $9$.

**Exchange:** the $1$ ten left over is $10$ ones. Write a small $1$ in front of the $6$: now there are $16$ ones.

**Ones:** $16 \div 4 = 4$. Write $4$ above.

So $96 \div 4 = 24$. She fills $24$ bags. Check: $24 \times 4 = 96$. ✓
:::
:::

::: theorem Short division gives the right answer {#thm-short-division}
Exchanging in short division does not change the number we are dividing, so the answer is correct. For example $96 = 9$ tens $+ 6$ ones $= 8$ tens $+ 16$ ones, and $8$ tens $\div 4 = 2$ tens, $16$ ones $\div 4 = 4$ ones.
:::

::: proof
Imagine sharing $96$p in coins between $4$ people: $9$ ten-pence coins and $6$ one-penny coins. First share the ten-pence coins: each person gets $2$, and $1$ ten-pence coin is left. Swap it for ten pennies: now there are $16$ pennies, and each person gets $4$. Each person has $2$ tens and $4$ ones, $24$p. Swapping did not change the total money, so nothing was lost or added.
:::

::: warning Keep the zeros in the answer
Work out $618 \div 6$. The hundreds give $1$. In the tens, $1 \div 6$ does not go: write $0$ above the $1$, and exchange the $1$ ten for $10$ ones. Then $18 \div 6 = 3$.
$$
\begin{array}{r}
1\;\;0\;\;\phantom{{}^{1}}3 \\
6\,\overline{\smash{)}\,6\;\;1\;\;{}^{1}8}
\end{array}
$$
The answer is $103$. If you leave out the $0$ you get $13$, which is far too small: $13 \times 6$ is only $78$.
:::

::: quiz
In $75 \div 5$, the tens give $7 \div 5 = 1$ remainder $2$. What do the ones become?
- [ ] $7$
- [x] $25$
- [ ] $52$
::: solution
The $2$ tens left over are exchanged for $20$ ones, and $20 + 5 = 25$ ones. Then $25 \div 5 = 5$, so $75 \div 5 = 15$.
:::
:::

## Remainders {#sec-remainders}

Not every division comes out exactly. $47$ marbles in bags of $5$ fill $9$ bags, because $9 \times 5 = 45$, and there are $2$ marbles left over.

::: definition Remainder {#def-remainder}
The **remainder** is the amount left over after dividing, when there is not enough to make another whole group. We write $47 \div 5 = 9 \text{ r } 2$ ("$9$ remainder $2$"). The remainder is always smaller than the divisor.
:::

::: widget array
mode: divide
total: 47
group: 5
maxtotal: 60
caption: 47 dots in groups of 5 make 9 groups, with 2 left over. Change the number of objects from 45 up to 50. When is the remainder 0? What is the biggest remainder you can get with groups of 5?
:::

::: theorem The remainder rule {#thm-remainder}
If $a \div b = q \text{ r } r$, then
$$
a = b \times q + r, \quad \text{and } r \text{ is smaller than } b.
$$
So you can check a division with a remainder by multiplying and adding the remainder back on.
:::

::: proof
Dividing $a$ into groups of $b$ makes $q$ full groups, which hold $b \times q$ objects, and $r$ objects are left. Putting all of them together gives back the $a$ objects, so $a = b \times q + r$. If $r$ were $b$ or more, we could make one more full group, so the remainder must be smaller than $b$.
:::

::: example A remainder in short division {#ex-433}
Work out $433 \div 5$.
::: solution
$$
\begin{array}{r}
0\;\;\phantom{{}^{4}}8\;\;\phantom{{}^{3}}6\;\;\text{r}\,3 \\
5\,\overline{\smash{)}\,4\;\;{}^{4}3\;\;{}^{3}3}\phantom{\;\;\text{r}\,3}
\end{array}
$$

**Hundreds:** $4 \div 5$ does not go. Write $0$ and exchange the $4$ hundreds for $40$ tens: $43$ tens.

**Tens:** $43 \div 5 = 8$ remainder $3$, since $8 \times 5 = 40$. Write $8$ and exchange the $3$ tens for $30$ ones: $33$ ones.

**Ones:** $33 \div 5 = 6$ remainder $3$, since $6 \times 5 = 30$. Write $6$. The $3$ left over is the remainder.

So $433 \div 5 = 86 \text{ r } 3$. Check: $86 \times 5 + 3 = 430 + 3 = 433$. ✓
:::
:::

## What a remainder means {#sec-meaning}

In a story, the remainder tells us something, and we must think about what the answer should be.

::: example Round up or round down? {#ex-round}
(a) $50$ children go on a trip. Each minibus takes $8$ children. How many minibuses are needed?

(b) A ticket costs £8. How many tickets can you buy with £50?
::: solution
Both use $50 \div 8 = 6 \text{ r } 2$, because $6 \times 8 = 48$ and $50 - 48 = 2$.

(a) $6$ minibuses carry $48$ children, but $2$ children would be left behind. They need another minibus, so **$7$ minibuses** are needed. We round **up**.

(b) $6$ tickets cost £48, and the £2 left over is not enough for another ticket. So you can buy **$6$ tickets**. We round **down**.
:::
:::

::: quiz
$26$ eggs are packed in boxes of $6$. How many boxes can be filled completely?
- [x] $4$
- [ ] $5$
- [ ] $4 \text{ r } 2$
::: solution
$26 \div 6 = 4 \text{ r } 2$. Only $4$ boxes are full; the $2$ eggs left over do not fill a box. The question asks for full boxes, so the answer is $4$, not "$4$ r $2$".
:::
:::

::: remark Remainders as fractions
A remainder can also be shared out. If $3$ pizzas are shared between $2$ people, each gets $1$ pizza and the last pizza is cut in half: $1\tfrac{1}{2}$ pizzas each. Writing remainders as fractions and decimals is in [[written-methods/long-division]].
:::

::: history Dividing in ancient Egypt
Egyptian scribes divided by doubling. The Rhind papyrus, copied by a scribe called Ahmes about $3500$ years ago, shows how: to find $96 \div 4$, double $4$ again and again ($4, 8, 16, 32, 64$), then pick doubles that add up to $96$ ($64 + 32$). These are $16$ fours and $8$ fours, so the answer is $16 + 8 = 24$.
:::

::: note For parents and teachers
Short division depends on fast recall of the times tables and on understanding exchanging, which children have met in column subtraction. Act it out with coins (10p and 1p) to show why a left-over ten becomes ten ones. Common mistakes: dropping a zero in the middle of the answer, putting the exchanged digit in the wrong place, and giving a remainder bigger than the divisor. In story problems always ask "What does the remainder mean here?" — rounding up for buses and boxes, down for what you can afford.
:::

## Where this leads {#sec-leads}

Dividing by two-digit numbers, and turning remainders into fractions and decimals, is in [[written-methods/long-division]]. Remainders are the start of a whole branch of number puzzles in [[olympiad-calculation/remainders]], and dividing tests whether one number is a factor of another in [[factors-and-primes/divisibility]].

::: summary
- In $96 \div 4 = 24$: $96$ is the **dividend**, $4$ the **divisor**, $24$ the **quotient**.
- **Short division** works from the **left**, one digit at a time.
- What is left over in one column is **exchanged** into the next and written small in front of the next digit.
- Write a $0$ in the answer when a digit does not go.
- The **remainder** is what is left over; it is always smaller than the divisor.
- Check: divisor $\times$ quotient $+$ remainder $=$ dividend.
- In a story, decide whether to round the answer up or down.
:::

## Exercises {#sec-exercises}

::: exercise {#exr-69 level=1 check="23"}
Work out $69 \div 3$.
::: solution
Tens: $6 \div 3 = 2$. Ones: $9 \div 3 = 3$. So $69 \div 3 = 23$.
:::
:::

::: exercise {#exr-84-7 level=1 check="12"}
Work out $84 \div 7$.
::: solution
Tens: $8 \div 7 = 1$ remainder $1$. Exchange: $14$ ones. Ones: $14 \div 7 = 2$. So $84 \div 7 = 12$.
:::
:::

::: exercise {#exr-75 level=1 check="15"}
$75$p is shared equally between $5$ children. How much does each child get, in pence?
::: solution
Tens: $7 \div 5 = 1$ remainder $2$. Exchange: $25$ ones. Ones: $25 \div 5 = 5$. Each child gets $15$p.
:::
:::

::: exercise {#exr-456 level=2 check="76"}
Work out $456 \div 6$.
::: solution
Hundreds: $4 \div 6$ does not go; write $0$ and exchange: $45$ tens.

Tens: $45 \div 6 = 7$ remainder $3$. Exchange: $36$ ones.

Ones: $36 \div 6 = 6$.

So $456 \div 6 = 76$. Check: $76 \times 6 = 456$. ✓
:::
:::

::: exercise {#exr-1236 level=2 check="309"}
Work out $1236 \div 4$.
::: solution
Thousands: $1 \div 4$ does not go; exchange: $12$ hundreds.

Hundreds: $12 \div 4 = 3$.

Tens: $3 \div 4$ does not go; write $0$ and exchange: $36$ ones.

Ones: $36 \div 4 = 9$.

So $1236 \div 4 = 309$. Do not forget the $0$!
:::
:::

::: exercise {#exr-weeks level=2 check="2"}
$100$ days is how many whole weeks, and how many days left over? Give the number of days left over.
::: solution
$100 \div 7$: tens $10 \div 7 = 1$ remainder $3$; exchange: $30$ ones; $30 \div 7 = 4$ remainder $2$. So $100 \div 7 = 14 \text{ r } 2$: $14$ weeks and $2$ days left over.

Check: $14 \times 7 + 2 = 98 + 2 = 100$. ✓
:::
:::

::: exercise {#exr-egg-boxes level=3 check="34"}
A farmer has $200$ eggs. An egg box holds $6$ eggs. How many boxes does she need to pack **all** the eggs?
::: hint
Work out $200 \div 6$. Then think about the eggs left over.
:::
::: solution
$200 \div 6$: hundreds $2 \div 6$ does not go, exchange: $20$ tens; $20 \div 6 = 3$ remainder $2$; exchange: $20$ ones; $20 \div 6 = 3$ remainder $2$. So $200 \div 6 = 33 \text{ r } 2$.

$33$ boxes hold $198$ eggs, and $2$ eggs are left. They need one more box, so she needs $34$ boxes (one of them not full).
:::
:::

::: exercise {#exr-mystery level=3 check="49"}
I am a number between $40$ and $50$. When I am divided by $2$, by $3$, by $4$ or by $6$, the remainder is always $1$. What number am I?
::: hint
If the remainder is always $1$, then the number take away $1$ divides exactly by $2$, $3$, $4$ and $6$.
:::
::: solution
The number minus $1$ must be in the $2$, $3$, $4$ and $6$ times tables. The numbers in all four tables are the multiples of $12$: $12, 24, 36, 48, \dots$ Between $39$ and $49$ the only one is $48$. So the number is $48 + 1 = 49$.

Check: $49 \div 2 = 24 \text{ r } 1$, $49 \div 3 = 16 \text{ r } 1$, $49 \div 4 = 12 \text{ r } 1$, $49 \div 6 = 8 \text{ r } 1$. ✓
:::
:::
