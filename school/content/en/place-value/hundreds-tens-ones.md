A school orders new pencils. They come in big boxes of 100, small packs of 10, and single pencils. The delivery is 3 big boxes, 4 small packs and 5 single pencils. How many pencils is that?

You do not need to open the boxes and count every pencil. Each big box is a **hundred**, each pack is a **ten**, and each single pencil is a **one**. So the delivery is 3 hundreds, 4 tens and 5 ones, which we write as $345$. In this lesson you will learn how every number up to 1000 is built from hundreds, tens and ones, and why the place of a digit tells you what it is worth.

## Ten tens make a hundred {#sec-hundred}

You already know that 10 ones make 1 ten (see [[counting/tens-and-ones]]). The same thing happens one step higher.

::: definition A hundred {#def-hundred}
A **hundred** is a group of 10 tens. It is the same amount as 100 ones. With base-ten blocks, a hundred is a flat square made of 10 rods of ten.
:::

::: theorem Ten tens make one hundred {#thm-ten-tens}
$10$ tens are the same amount as $1$ hundred: $10 \times 10 = 100$. We can swap 10 tens for 1 hundred, or 1 hundred for 10 tens, and the number does not change.
:::

::: proof
Count the tens: 10, 20, 30, 40, 50, 60, 70, 80, 90, 100. Ten counts of ten land on 100. Putting the 10 rods side by side to make a flat square does not add or take away any cubes, so the amount stays the same.
:::

Here are the blocks for the pencil delivery. The big flat squares are hundreds, the long rods are tens and the small cubes are ones.

::: widget placevalue
number: 345
places: 3
caption: $345$ is 3 hundreds, 4 tens and 5 ones. Press **+** under the tens until you pass 9 tens. What happens to the hundreds? Then try to make $206$, $470$ and $999$.
:::

## The value of a digit {#sec-value}

A three-digit number has three places. From the right they are the **ones**, the **tens** and the **hundreds**.

::: definition Place value {#def-place-value}
In a number, each digit sits in a **place**. The **value** of a digit is the digit times what its place is worth. In $345$:

| hundreds | tens | ones |
|---|---|---|
| $3$ | $4$ | $5$ |
| worth $300$ | worth $40$ | worth $5$ |

This idea, that the same digit is worth more or less depending on where it stands, is called **place value**.
:::

Writing a number as the sum of the values of its digits is called **partitioning** it, or writing it in **expanded form**.

::: theorem A number is the sum of its parts {#thm-expanded}
A three-digit number is its hundreds plus its tens plus its ones. For example

$$
345 = 300 + 40 + 5.
$$ {#eq-expanded}
:::

::: proof
3 hundreds are 300 pencils. 4 more tens bring us to 310, 320, 330, 340. Then 5 more ones: 341, 342, 343, 344, 345. We counted every pencil once, so the total is 345.
:::

::: example The pencil delivery {#ex-pencils}
Another delivery is 6 boxes of 100, 2 packs of 10 and 9 single pencils. How many pencils is that?
::: solution
6 hundreds is $600$.

2 tens is $20$.

9 ones is $9$.

$600 + 20 + 9 = 629$. There are **629 pencils**.
:::
:::

::: example What is the 7 worth? {#ex-digit-value}
What is the value of the digit 7 in (a) $572$, (b) $735$, (c) $217$?
::: solution
(a) In $572$ the 7 is in the tens place, so it is worth 7 tens: $70$.

(b) In $735$ the 7 is in the hundreds place: $700$.

(c) In $217$ the 7 is in the ones place: $7$.

The same digit is worth $7$, $70$ or $700$ depending on its place.
:::
:::

::: quiz
What is the value of the digit 4 in $648$?
- [ ] $4$
- [x] $40$
- [ ] $400$
- [ ] $48$
::: solution
In $648$ the 4 is in the middle place, the tens. 4 tens are $40$.
:::
:::

## Zero holds a place {#sec-zero}

What about a number with no tens, such as 3 hundreds and 6 ones? We must still show that the tens place is empty. We write a $0$ there: $306$.

::: example Writing with zeros {#ex-zeros}
Write these numbers in digits: (a) 5 hundreds and 8 ones; (b) 4 hundreds and 7 tens; (c) 9 hundreds.
::: solution
(a) Hundreds 5, tens 0, ones 8: $508$.

(b) Hundreds 4, tens 7, ones 0: $470$.

(c) Hundreds 9, tens 0, ones 0: $900$.
:::
:::

::: warning Leaving out the zero
"Three hundred and six" is $306$, not $36$ and not $3006$. If you leave out the $0$, the 3 slides into the tens place and is worth only 30. If you write $300$ and then $6$ next to it, you get $3006$, which is more than three thousand. Write one digit for each place: hundreds, tens, ones.
:::

## Partitioning in different ways {#sec-partition}

Because 1 hundred is the same as 10 tens, and 1 ten is the same as 10 ones, a number can be split up in more than one way.

::: theorem Exchanging keeps the number the same {#thm-exchange}
If you swap 1 hundred for 10 tens, or 1 ten for 10 ones, the number does not change. So

$$
345 = 300 + 40 + 5 = 200 + 140 + 5 = 300 + 30 + 15.
$$
:::

::: proof
Swapping 1 hundred for 10 tens takes away $100$ and puts back $10 \times 10 = 100$. Swapping 1 ten for 10 ones takes away $10$ and puts back $10$. In both cases we take away and put back the same amount, so the total stays the same.
:::

Try it yourself. This time the blocks pile up when you add them, and you do the swapping.

::: widget placevalue
number: 345
places: 3
regroup: true
caption: Swap 1 hundred for 10 tens. The blocks change but the number stays $345$. Now swap 1 ten for 10 ones. Can you show $345$ as 2 hundreds, 14 tens and 5 ones?
:::

::: example Three ways to split 526 {#ex-split}
Write $526$ in three different ways as hundreds plus tens plus ones.
::: solution
The usual way: $526 = 500 + 20 + 6$.

Swap 1 hundred for 10 tens: $526 = 400 + 120 + 6$.

Swap 1 ten for 10 ones (starting from the usual way): $526 = 500 + 10 + 16$.

Check one: $400 + 120 = 520$, and $520 + 6 = 526$.
:::
:::

::: intuition Why split differently?
Splitting a number in an unusual way is very useful for subtracting. To work out $526 - 18$, it helps to think of $526$ as $500 + 10 + 16$: then $16 - 8 = 8$ and $10 - 10 = 0$, giving $500 + 0 + 8 = 508$. You will use this idea a lot in [[written-methods/column-subtraction]].
:::

## Reading and writing numbers in words {#sec-words}

To say a three-digit number, say the hundreds, then "and", then the tens and ones as you already know them.

::: example Words and digits {#ex-words}
(a) Write $472$ in words. (b) Write $809$ in words. (c) Write "six hundred and fifteen" in digits.
::: solution
(a) 4 hundreds, then 72: **four hundred and seventy-two**.

(b) 8 hundreds, no tens, 9 ones: **eight hundred and nine**.

(c) 6 hundreds, then fifteen is 1 ten and 5 ones: $615$.
:::
:::

## Counting on and back in ones, tens and hundreds {#sec-counting}

Adding 10 makes the tens digit go up by 1. Adding 100 makes the hundreds digit go up by 1. Sometimes a place fills up and spills over into the next one.

::: example Ten more, a hundred less {#ex-ten-more}
Find (a) 10 more than $395$; (b) 100 less than $812$; (c) 1 more than $999$.
::: solution
(a) $395$ has 9 tens. One more ten makes 10 tens, which is 1 hundred. So the hundreds go from 3 to 4 and the tens go back to 0: $405$.

(b) Take 1 from the hundreds digit: 8 becomes 7. The tens and ones stay the same: $712$.

(c) $999 + 1$: the ones fill up to 10, which makes a new ten; the tens fill up to 10, which makes a new hundred; the hundreds fill up to 10. Ten hundreds make one **thousand**: $1000$.
:::
:::

::: quiz
What is 10 more than $290$?
- [ ] $291$
- [x] $300$
- [ ] $390$
- [ ] $2100$
::: solution
$290$ has 9 tens. Adding one more ten gives 10 tens, which is a whole hundred. So we get 3 hundreds, 0 tens and 0 ones: $300$.
:::
:::

::: history Counting boards and empty columns
Long ago, people did sums on counting boards with lines or columns: one column for ones, one for tens, one for hundreds. Counters or small rods were put in the columns. In China, counting rods were laid out like this, and an empty column meant "none of these". Our digit $0$ does the same job on paper: it keeps a place empty so that the other digits stay in the right columns. The digits $0$ to $9$ came from India and travelled to Europe through Arabic books.
:::

::: note For parents and teachers
Bundles of straws (tens) and bundles of ten bundles (hundreds) are the best way in. Coins work too: £1 coins, 10p and 1p coins are hundreds, tens and ones of pence. Expect children to write "three hundred and six" as 3006 or 36; ask them to say what each digit is worth. The unusual partitions (345 = 200 + 140 + 5) prepare for column subtraction, so practise them. Larger numbers follow in [[place-value/thousands-and-beyond]].
:::

## Where this leads {#sec-leads}

The same pattern carries on: 10 hundreds make a thousand, and so on to millions, in [[place-value/thousands-and-beyond]]. Place value is what makes [[written-methods/column-addition]] work, and it explains why [[place-value/multiplying-by-10-100-1000]] just moves digits.

::: summary
- 10 ones make 1 ten, 10 tens make 1 hundred, and 10 hundreds make 1 thousand.
- In a three-digit number the digits are hundreds, tens and ones, from left to right.
- The value of a digit depends on its place: the 7 in $735$ is worth $700$.
- A number is the sum of its parts: $345 = 300 + 40 + 5$.
- A $0$ keeps a place empty: three hundred and six is $306$.
- Exchanging 1 hundred for 10 tens, or 1 ten for 10 ones, does not change the number.
:::

## Exercises {#sec-exercises}

::: exercise {#exr-build level=1 check="427"}
What number is 4 hundreds, 2 tens and 7 ones?
::: solution
4 hundreds is $400$, 2 tens is $20$, 7 ones is $7$. $400 + 20 + 7 = 427$.
:::
:::

::: exercise {#exr-value-six level=1 check="60"}
What is the value of the digit 6 in $563$?
::: solution
The 6 is in the tens place, so it is worth 6 tens: $60$.
:::
:::

::: exercise {#exr-words level=1 check="508"}
Write "five hundred and eight" in digits.
::: solution
5 hundreds, no tens, 8 ones. The tens place needs a $0$: $508$.
:::
:::

::: exercise {#exr-jumbled level=2 check="379"}
What number is $300 + 9 + 70$?
::: solution
The parts are in a jumbled order. Sort them by place: 3 hundreds, 7 tens and 9 ones. $300 + 70 + 9 = 379$.
:::
:::

::: exercise {#exr-ten-more level=2 check="505"}
What is 10 more than $495$?
::: solution
$495$ has 9 tens. One more ten makes 10 tens, which is 1 more hundred. The hundreds go from 4 to 5 and the tens become 0. The ones stay 5: $505$.
:::
:::

::: exercise {#exr-hundred-less level=2 check="107"}
What is 100 less than $207$?
::: solution
Take 1 from the hundreds digit: 2 becomes 1. The tens (0) and ones (7) stay the same: $107$.
:::
:::

::: exercise {#exr-many-tens level=3 check="336"}
Sam has 2 hundreds, 13 tens and 6 ones. What number is that?
::: hint
13 tens is more than 10 tens. Swap 10 of them for a hundred.
:::
::: solution
13 tens is 10 tens and 3 more tens. The 10 tens make 1 hundred, so Sam has $2 + 1 = 3$ hundreds, 3 tens and 6 ones: $336$.

Check: $200 + 130 + 6 = 336$.
:::
:::

::: exercise {#exr-cards level=3 check="740"}
You have three digit cards: $4$, $0$ and $7$. Use all three to make the largest three-digit number you can.
::: hint
Which card do you want in the hundreds place? And which one must never go there?
:::
::: solution
Put the largest digit, 7, in the hundreds place, then the next largest, 4, in the tens place, and 0 in the ones place: $740$.

(The smallest number you can make is $407$: a 0 in the hundreds place would make a two-digit number.)
:::
:::

::: exercise {#exr-missing level=3 check="150"}
Fill in the missing number: $652 = 500 + \square + 2$.
::: hint
$500$ is one hundred less than the usual $600$. Where did that hundred go?
:::
::: solution
$652 = 600 + 50 + 2$. Here only 5 hundreds are shown, so one hundred has been swapped for 10 tens. The tens are then $50 + 100 = 150$.

Check: $500 + 150 + 2 = 652$. The missing number is $150$.
:::
:::
