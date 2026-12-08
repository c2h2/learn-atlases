Look at a ruler, or at the numbers on the houses in a street. The numbers go in order, one after another, in a line. Maths has a picture just like that. It is called the **number line**, and it helps us see where every number lives.

## Numbers in a line {#sec-line}

::: definition Number line {#def-number-line}
A **number line** is a straight line with numbers marked on it in order, with the same space between each number and the next. The numbers get bigger as you go to the right.
:::

Here is a number line from $0$ to $20$. Drag the dot and read the number under it.

::: widget numberline
range: 0, 20
drag: 7
caption: Drag the dot to 12. Now to 3. Now to 20. Tap on the line to jump the dot. Which way do you move to get a bigger number?
:::

::: theorem Further right means bigger {#thm-right-bigger}
On a number line, a number to the right of another number is bigger. A number to the left is smaller.
:::

::: proof
We write the numbers on the line by counting: $0$, then $1$, then $2$, and so on, each one step to the right. Each step to the right is one more. So the further right a number is, the more steps it is from $0$, and the bigger it is.
:::

::: example Who is bigger? {#ex-bigger}
On the number line, $14$ is to the right of $9$. Which is bigger?
::: solution
The number further to the right is bigger. So $14$ is bigger: $14 > 9$.
:::
:::

## A number between {#sec-between}

Some numbers sit **between** two others on the line.

::: example Between 6 and 10 {#ex-between}
Which numbers are between $6$ and $10$?
::: solution
Start at 6 and step right: 7, 8, 9. The next step lands on 10, so we stop.

The numbers between $6$ and $10$ are **7, 8 and 9**.
:::
:::

::: example Halfway {#ex-halfway}
Which number is exactly halfway between $10$ and $20$?
::: solution
From 10 to 20 is 10 steps. Halfway is 5 steps. 5 steps right from 10 is 15. And 5 steps left from 20 is also 15.

So **15** is halfway between $10$ and $20$.
:::
:::

::: quiz
Which number is between $28$ and $30$?
- [ ] $27$
- [x] $29$
- [ ] $31$
::: solution
After 28 comes 29, then 30. So 29 is between them.
:::
:::

## One more and one less {#sec-one-more}

::: definition One more and one less {#def-one-more}
**One more** than a number is the next number on the right. **One less** is the number just before it, on the left.
:::

One more than $8$ is $9$. One less than $8$ is $7$. One more than $19$ is $20$, and one less than $40$ is $39$.

::: warning Crossing a ten
One more than $29$ is not "$210$" or "$20$". After 29 comes $30$: 9 ones and 1 more one make a new ten. In the same way, one less than $50$ is $49$, not $59$.
:::

## Ten more and ten less {#sec-ten-more}

Now take big hops of 10.

::: widget numberline
range: 0, 100
step: 10
start: 4
jumps: +10; +10; +10; +10; +10
stepwise: true
caption: Start at 4. Press **Next hop**: each hop is 10 more. You land on 14, 24, 34, 44, 54. Look at the ones digit. Does it change?
:::

::: theorem Ten more: the tens digit goes up by one {#thm-ten-more}
For a two-digit number, **ten more** has one more ten and the same ones. **Ten less** has one less ten and the same ones. For example, ten more than $34$ is $44$, and ten less than $34$ is $24$.
:::

::: proof
$34$ is 3 tens and 4 ones. Adding 10 adds one more ten, so we have 4 tens and still 4 ones: $44$. Taking 10 away takes one ten off: 2 tens and 4 ones, which is $24$. The ones are not touched at all.
:::

::: example Ten more, ten less {#ex-ten-more}
(a) What is ten more than $57$? (b) What is ten less than $81$?
::: solution
(a) $57$ is 5 tens and 7 ones. Ten more: 6 tens and 7 ones, so $67$.

(b) $81$ is 8 tens and 1 one. Ten less: 7 tens and 1 one, so $71$.
:::
:::

::: example A number line without all its numbers {#ex-missing}
A number line goes from $0$ to $50$, with a mark every 10. Only $0$ and $50$ are written. What numbers go on the other marks?
::: solution
The marks are 10 apart. Count in tens from 0: 10, 20, 30, 40. Then 50 at the end.

The marks are **10, 20, 30 and 40**.
:::
:::

::: quiz
What is ten less than $65$?
- [ ] $64$
- [ ] $75$
- [x] $55$
- [ ] $60$
::: solution
$65$ is 6 tens and 5 ones. Ten less has 5 tens and 5 ones: $55$.
:::
:::

::: history Numbers as points on a line
For a long time, numbers were written in lists and tables. In 1685 the English mathematician John Wallis wrote a book that showed numbers as points along a line, which helped people think about moving forwards and backwards along it. Today the number line is in classrooms all over the world.
:::

::: note For parents and teachers
Draw a long number line in chalk outside and hop along it together, saying the numbers. Ask for one more, one less, ten more and ten less of house numbers or page numbers. Children often get stuck at the change of ten (29 to 30, 50 to 49): practise those crossings. A hundred square is a number line cut into rows of ten, so ten more is the number just below.
:::

## Where this leads {#sec-leads}

Hopping along the number line is how we add and take away in [[adding-subtracting/adding-on-the-number-line]]. Next, in [[counting/counting-in-steps]], we hop in 2s, 5s and 10s. Later the line goes past zero to the left, in [[place-value/negative-numbers]].

::: summary
- A number line shows numbers in order, with equal spaces.
- Further right is bigger; further left is smaller.
- One more is one step right; one less is one step left.
- Ten more: the tens digit goes up by one and the ones stay the same ($34 \to 44$).
- Ten less: the tens digit goes down by one ($34 \to 24$).
- Watch out when crossing a ten: one more than 29 is 30.
:::

## Exercises {#sec-exercises}

::: exercise {#exr-one-more level=1 check="16"}
What is one more than $15$?
::: solution
The next number after 15 is $16$.
:::
:::

::: exercise {#exr-one-less level=1 check="39"}
What is one less than $40$?
::: solution
The number just before 40 is $39$.
:::
:::

::: exercise {#exr-ten-more-1 level=1 check="33"}
What is ten more than $23$?
::: solution
$23$ is 2 tens and 3 ones. Ten more is 3 tens and 3 ones: $33$.
:::
:::

::: exercise {#exr-between-2 level=2}
Write the numbers between $17$ and $22$.
::: solution
Step on from 17: 18, 19, 20, 21. Then comes 22, so we stop. The numbers are $18, 19, 20, 21$.
:::
:::

::: exercise {#exr-ten-less level=2 check="82"}
What is ten less than $92$?
::: solution
$92$ is 9 tens and 2 ones. Ten less: 8 tens and 2 ones, which is $82$.
:::
:::

::: exercise {#exr-halfway level=2 check="5"}
Which number is halfway between $0$ and $10$?
::: solution
From 0 to 10 is 10 steps. Half of that is 5 steps. 5 steps from 0 is $5$.
:::
:::

::: exercise {#exr-ten-more-99 level=3 check="100"}
What is ten more than $90$?
::: hint
Count on in tens: 70, 80, 90, …
:::
::: solution
Counting in tens: 80, 90, 100. Ten more than 90 is $100$. (9 tens and 1 more ten make 10 tens, which is one hundred.)
:::
:::

::: exercise {#exr-mystery-line level=3 check="47"}
I am ten more than $36$, and then one more. What number am I?
::: solution
Ten more than $36$ is $46$. One more than $46$ is $47$.
:::
:::

::: exercise {#exr-closer level=3 check="20"}
Is $18$ closer to $10$ or to $20$? Write the one it is closer to.
::: hint
Count the steps from 18 to each of them.
:::
::: solution
From 18 to 20 is 2 steps. From 18 down to 10 is 8 steps. 2 steps is fewer, so 18 is closer to $20$.
:::
:::
