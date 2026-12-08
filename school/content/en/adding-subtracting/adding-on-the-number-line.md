A frog sits on stone number 8 in a row of stepping stones. It hops forward 5 stones. Which stone does it land on?

We could count every hop: 9, 10, 11, 12, 13. But there is a cleverer way, and in this lesson you will learn it. A **number line** is like a row of stepping stones: the numbers sit in order, and adding is hopping forward, subtracting is hopping back. (You met the number line in [[counting/number-line]].)

## Hops of one {#sec-ones}

To add a small number, hop forward one step at a time. To subtract, hop back.

::: widget numberline
range: 0, 20
start: 8
jumps: +1; +1; +1; +1; +1
stepwise: true
caption: The frog on 8 hops forward 5 times, one stone at a time. Press **Next hop** for each hop and count: 9, 10, 11, 12, 13.
:::

::: example Hopping back {#ex-back}
Use the number line to work out $15 - 4$.
::: solution
Start at 15. Hop back 4, one at a time: 14, 13, 12, 11.

So $15 - 4 = 11$.
:::
:::

## Hops of ten {#sec-tens}

Hopping in ones takes a long time for bigger numbers. When we add 10, we can make one big hop of ten.

::: theorem Adding and subtracting ten {#thm-ten}
Adding 10 makes the tens digit go up by 1; the ones digit stays the same. Taking away 10 makes the tens digit go down by 1. For example, $23 + 10 = 33$ and $47 - 10 = 37$.
:::

::: proof
23 is 2 tens and 3 ones. Adding 10 gives one more ten: 3 tens and 3 ones, which is 33. The ones are not touched. Taking away 10 takes away one ten in the same way.
:::

::: widget numberline
range: 0, 100
step: 10
start: 23
jumps: +10; +10; +10
stepwise: true
caption: Start at 23 and make three hops of ten: 33, 43, 53. The ones digit is always 3. Can you guess where a fourth hop would land?
:::

::: example Two hops of ten {#ex-twenty}
Work out $35 + 20$.
::: solution
20 is two tens, so make two hops of ten from 35: 45, 55.

So $35 + 20 = 55$.
:::
:::

::: quiz
What is $62 - 10$?
- [ ] 61
- [x] 52
- [ ] 72
::: solution
Taking away 10 makes the tens digit one less: 6 tens become 5 tens. The ones stay 2. So $62 - 10 = 52$.
:::
:::

::: warning Hop the right way
Adding means hopping **forward** (to bigger numbers). Subtracting means hopping **back** (to smaller numbers). A common slip is $47 - 10 = 57$: that is a hop forward, but we needed a hop back to 37.
:::

## Bridging through 10 {#sec-bridge}

Now back to the frog on 8, hopping 5. Here is the clever way. First hop to the next ten, 10: that is 2 hops, because 8 and 2 make 10. There are $5 - 2 = 3$ hops left. From 10, hop 3 more to 13.

::: definition Bridging through 10 {#def-bridge}
**Bridging through 10** means splitting a hop into two smaller hops, so that the first hop lands exactly on a ten (10, 20, 30 …).
:::

$$
8 + 5 = 8 + 2 + 3 = 10 + 3 = 13
$$ {#eq-bridge}

::: theorem Bridging works {#thm-bridge}
You can split a hop into two hops and get the same answer. So you can always stop at a ten on the way.
:::

::: proof
Hopping 2 and then 3 moves you 5 stones in all, the same as one hop of 5. The frog lands on the same stone either way. Splitting the hop just makes it easier to work out, because landing on a ten uses a number bond you know ([[adding-subtracting/number-bonds]]).
:::

::: widget numberline
range: 0, 20
start: 8
jumps: +2; +3
stepwise: true
caption: Bridging through 10: from 8, hop 2 to reach 10, then hop the 3 that is left. You land on 13.
:::

::: example Bridging when adding {#ex-bridge-add}
Work out $7 + 6$.
::: solution
From 7, the next ten is 10. 7 and 3 make 10, so hop 3 first.

6 split into 3 and 3: there are 3 hops left. From 10, hop 3 to 13.

So $7 + 6 = 13$.
:::
:::

::: example Bridging when subtracting {#ex-bridge-sub}
Work out $14 - 6$.
::: solution
From 14, hop back to 10 first: that is 4 hops.

6 is 4 and 2, so there are 2 hops left. From 10, hop back 2 to 8.

So $14 - 6 = 8$.
:::
:::

::: example Bridging with bigger numbers {#ex-bridge-big}
Work out $46 + 7$.
::: solution
The next ten after 46 is 50. 6 and 4 make 10, so hop 4 to reach 50.

7 is 4 and 3, so hop 3 more: 53.

So $46 + 7 = 53$.
:::
:::

::: quiz
To work out $9 + 4$ by bridging, what is the first hop?
- [x] 1, to reach 10
- [ ] 4, to reach 13
- [ ] 9, to reach 18
::: solution
9 and 1 make 10, so the first hop is 1. Then 3 more hops: $9 + 4 = 10 + 3 = 13$.
:::
:::

::: note For parents and teachers
Draw a blank line on paper (an "empty number line") and mark only the numbers you need: the start, the ten, and the answer. Bridging needs secure bonds to 10, so return to those if the child gets stuck. Expect mistakes in how many hops are left after the first one; ask "how much of the hop have we used?".
:::

::: history Rods and beads
For thousands of years people have added by moving things along a line. In ancient China, people calculated with small counting rods laid out in rows. Later, the abacus let people slide beads along wires, with one wire for the ones and another for the tens, rather like hops of one and hops of ten.
:::

## Where this leads {#sec-next}

Hops of ten and hops of one together let you add any two-digit numbers ([[adding-subtracting/two-digit-numbers]]).

::: summary
- On a number line, adding is hopping forward and subtracting is hopping back.
- Adding 10 makes the tens digit 1 bigger; the ones stay the same.
- Taking away 10 makes the tens digit 1 smaller.
- Bridging through 10: hop to the next ten first, then hop what is left.
- Bridging uses number bonds to 10.
:::

## Exercises {#sec-exercises}

::: exercise {#exr-n1 level=1 check="16"}
Hop forward 3 from 13. Where do you land?
::: solution
14, 15, 16. You land on 16: $13 + 3 = 16$.
:::
:::

::: exercise {#exr-n2 level=1 check="44"}
Work out $34 + 10$.
::: solution
One more ten: 3 tens become 4 tens. $34 + 10 = 44$.
:::
:::

::: exercise {#exr-n3 level=1 check="58"}
Work out $68 - 10$.
::: solution
One less ten: 6 tens become 5 tens. $68 - 10 = 58$.
:::
:::

::: exercise {#exr-n4 level=2 check="12"}
Bridge through 10 to work out $8 + 4$.
::: solution
From 8, hop 2 to reach 10. 4 is 2 and 2, so 2 hops are left: $10 + 2 = 12$.
:::
:::

::: exercise {#exr-n5 level=2 check="9"}
Bridge through 10 to work out $13 - 4$.
::: solution
From 13, hop back 3 to reach 10. 4 is 3 and 1, so 1 hop is left: $10 - 1 = 9$.
:::
:::

::: exercise {#exr-n6 level=2 check="81"}
Work out $51 + 30$.
::: solution
Three hops of ten from 51: 61, 71, 81. So $51 + 30 = 81$.
:::
:::

::: exercise {#exr-n7 level=3 check="32"}
Work out $27 + 5$.
::: hint
What is the next ten after 27? How far is it?
:::
::: solution
The next ten is 30, 3 hops away. 5 is 3 and 2, so 2 hops are left: $30 + 2 = 32$.
:::
:::

::: exercise {#exr-n8 level=3 check="17"}
A frog starts on 25. It hops back 10, then back 2 more, then forward 4. Where does it end?
::: hint
Do the hops one at a time.
:::
::: solution
Back 10: 15. Back 2: 13. Forward 4: 17. The frog ends on 17.
:::
:::
