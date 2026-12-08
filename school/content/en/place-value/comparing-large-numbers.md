Two towns want to know which of them is bigger. Elmford has $45\,812$ people and Ashby has $45\,281$ people. The numbers use the same digits and start the same way. Which town has more people? And how would you put five towns in order, from the smallest to the largest?

In this lesson you will learn a sure way to compare any two whole numbers, however big, and to show large numbers on a number line.

## Greater than and less than {#sec-signs}

You met the signs $<$ and $>$ in [[counting/comparing-numbers]]. They work for big numbers in exactly the same way.

::: definition The signs < and > {#def-signs}
$a > b$ means "$a$ is **greater than** $b$". $a < b$ means "$a$ is **less than** $b$". The open side of the sign always faces the bigger number, and the point faces the smaller number. If the two numbers are the same, we write $=$.
:::

For example $5000 > 4999$ and $12\,000 < 21\,000$.

## More digits means bigger {#sec-digits}

The first thing to look at is how many digits each number has.

::: theorem Count the digits first {#thm-digits}
If two whole numbers are written without zeros at the front, the one with **more digits** is the bigger number.
:::

::: proof
A number with 5 digits is at least $10\,000$, because its first digit is at least 1 and it sits in the ten thousands place. A number with 4 digits is at most $9999$. And $9999 + 1 = 10\,000$, so every 4-digit number is smaller than every 5-digit number. The same reasoning works for any number of digits.
:::

::: warning Do not look at the first digit first
$9999$ starts with 9 and $10\,000$ starts with 1, but $10\,000$ is bigger. Before you look at any digit, count the digits. Lining the numbers up on the right, one place under another, shows at once which number reaches further to the left.
:::

## Same number of digits: compare from the left {#sec-left}

When two numbers have the same number of digits, line them up in a place-value table and compare the digits one place at a time, starting from the left.

::: theorem The first different digit decides {#thm-left}
To compare two whole numbers with the same number of digits, start at the left. Move right past digits that are the same. At the **first place where the digits differ**, the number with the bigger digit is the bigger number.
:::

::: proof
The places to the left of the first difference are the same in both numbers, so they do not change which is bigger. At the first difference, say in the hundreds place, the bigger digit is worth at least 1 hundred more. Everything to the right of that place (tens and ones) can add at most $99$, which is less than a hundred. So the rest of the digits can never catch up.
:::

::: example The two towns {#ex-towns}
Which is bigger, $45\,812$ or $45\,281$?
::: solution
Both have 5 digits. Line them up:

| TTh | Th | H | T | O |
|---|---|---|---|---|
| $4$ | $5$ | $8$ | $1$ | $2$ |
| $4$ | $5$ | $2$ | $8$ | $1$ |

Ten thousands: 4 and 4, the same. Thousands: 5 and 5, the same. Hundreds: 8 and 2, different. $8 > 2$, so $45\,812 > 45\,281$.

Elmford has more people. It does not matter that Ashby has more tens: the hundreds already decided.
:::
:::

::: quiz
Which sign goes in the box? $\quad 307\,950 \;\square\; 370\,590$
- [x] $<$
- [ ] $>$
- [ ] $=$
::: solution
Both numbers have 6 digits. Hundred thousands: 3 and 3, the same. Ten thousands: 0 and 7, different. $0 < 7$, so $307\,950 < 370\,590$.
:::
:::

::: example A missing digit {#ex-missing-digit}
The box stands for one digit. Which digits make $6\square 45 > 6745$ true?
::: solution
Both numbers have 4 digits and the thousands are both 6. The next place, the hundreds, holds the box in the first number and 7 in the second.

If the box is 8 or 9, the first number is bigger. If the box is 7, the hundreds are equal and we look at the tens: 4 and 4, then the ones: 5 and 5. Then the numbers are equal, not greater. If the box is less than 7, the first number is smaller.

So the box can be **8 or 9**.
:::
:::

## Putting numbers in order {#sec-order}

To put a list of numbers in order, first sort them by how many digits they have, and then compare numbers with the same number of digits from the left.

::: example Five towns {#ex-order}
Put these populations in order, smallest first: $45\,812$, $9\,870$, $45\,281$, $102\,000$, $54\,128$.
::: solution
Count the digits. $9870$ has 4 digits, so it is the smallest. $102\,000$ has 6 digits, so it is the largest. The other three have 5 digits.

Compare the three 5-digit numbers by their ten thousands: 4, 4 and 5. So $54\,128$ is the largest of the three. For $45\,812$ and $45\,281$, the hundreds decide (see [[#ex-towns]]): $45\,281 < 45\,812$.

In order:

$$
9870 < 45\,281 < 45\,812 < 54\,128 < 102\,000.
$$
:::
:::

::: remark Smallest first or largest first?
"Ascending order" means smallest first, going up. "Descending order" means largest first, going down. Read the question carefully to see which one is wanted.
:::

## Number lines with large scales {#sec-number-lines}

A number line can show very big numbers if each tick stands for a big jump. Before you read a number line, work out what each step is worth.

::: theorem Finding the size of a step {#thm-step}
If a number line goes from $a$ to $b$ and the gap between them is cut into $n$ equal steps, each step is worth $(b - a) \div n$.
:::

::: proof
The $n$ equal steps together cover the whole distance from $a$ to $b$, which is $b - a$. Sharing that distance equally between $n$ steps gives $(b - a) \div n$ for each one.
:::

::: example Reading a scale {#ex-scale}
A number line goes from $0$ to $2000$ and is split into 10 equal steps. A point sits at the 7th tick after 0. What number is it?
::: solution
Each step is $2000 \div 10 = 200$.

7 steps are $7 \times 200 = 1400$. The point is at $1400$.
:::
:::

::: example Halfway between {#ex-halfway}
What number is halfway between $40\,000$ and $50\,000$?
::: solution
The gap is $50\,000 - 40\,000 = 10\,000$. Half of $10\,000$ is $5000$. So halfway is $40\,000 + 5000 = 45\,000$.
:::
:::

Use this number line to practise. Each tick is a thousand.

::: widget numberline
range: 0, 10000
step: 1000
points: 4500; 7250
drag: 2000
snap: 250
caption: Each tick is $1000$. The dots are at $4500$ and $7250$. Drag the point to $6750$, then to $9500$. Which of the dots is nearer to $5000$?
:::

::: intuition Further right means bigger
On a number line, numbers get bigger as you go to the right. So comparing two numbers is the same as asking which one is further right. This picture still works when we meet numbers below zero in [[place-value/negative-numbers]].
:::

::: history Comparing with Roman numerals
With Roman numerals (see [[place-value/roman-numerals]]) it is hard to compare: MCM (1900) has fewer letters than DCCCLXXXVIII (888) but is much bigger. With our digits, you only need to count the digits and then look along from the left. This is one reason why the Indian digits, which reached Europe through Arabic books, replaced Roman numerals for calculation.
:::

::: note For parents and teachers
The most common mistake is to compare the first digits of numbers with different lengths (thinking 9870 is bigger than 45 812 because 9 > 4). Insist that children line numbers up from the right first. Another is muddling < and >: "the open mouth eats the bigger number" helps some children. Practise with prices, distances and populations from an atlas. Rounding large numbers comes next in [[place-value/rounding]].
:::

## Where this leads {#sec-leads}

Comparing digit by digit from the left is the same idea you will use for decimals in [[decimals-and-percentages/comparing-and-rounding-decimals]]. Number lines with big steps turn up again in graphs and charts, for example in [[charts-and-averages/bar-charts-and-tables]].

::: summary
- $a > b$ means $a$ is greater than $b$; $a < b$ means $a$ is less than $b$.
- A whole number with more digits is bigger: count the digits first.
- With the same number of digits, compare from the left; the first different digit decides.
- To order numbers, group them by number of digits, then compare within each group.
- On a number line from $a$ to $b$ with $n$ equal steps, each step is worth $(b - a) \div n$.
- Halfway between two numbers: add half the gap to the smaller one.
:::

## Exercises {#sec-exercises}

::: exercise {#exr-bigger level=1 check="6098"}
Which is bigger, $6089$ or $6098$?
::: solution
Same number of digits. Thousands: 6 and 6. Hundreds: 0 and 0. Tens: 8 and 9. $9 > 8$, so $6098$ is bigger.
:::
:::

::: exercise {#exr-smallest-five level=1 check="10000"}
What is the smallest whole number with five digits?
::: solution
The first digit cannot be 0, so the smallest is 1 followed by four zeros: $10\,000$.
:::
:::

::: exercise {#exr-halfway level=1 check="35000"}
What number is halfway between $30\,000$ and $40\,000$?
::: solution
The gap is $10\,000$, and half of it is $5000$. $30\,000 + 5000 = 35\,000$.
:::
:::

::: exercise {#exr-scale level=2 check="1400"}
A number line goes from $0$ to $3500$ in 5 equal steps. What number is at the 2nd tick after 0?
::: solution
Each step is $3500 \div 5 = 700$. Two steps: $2 \times 700 = 1400$.
:::
:::

::: exercise {#exr-order level=2}
Put in order, largest first: $70\,312$, $7\,312$, $73\,012$, $70\,321$.
::: solution
$7312$ has only 4 digits, so it is the smallest. The other three have 5 digits.

Ten thousands are all 7. Thousands: 0, 3, 0. So $73\,012$ is the largest. For $70\,312$ and $70\,321$, the hundreds are both 3 and the tens are 1 and 2, so $70\,321$ is bigger.

Largest first: $73\,012$, $70\,321$, $70\,312$, $7312$.
:::
:::

::: exercise {#exr-between level=2 check="9"}
How many whole numbers are there between $2995$ and $3005$? (Do not count $2995$ or $3005$.)
::: solution
They are $2996, 2997, 2998, 2999, 3000, 3001, 3002, 3003, 3004$. That is $9$ numbers.

(A quick way: $3005 - 2995 = 10$, and the numbers strictly between them are one fewer: $9$.)
:::
:::

::: exercise {#exr-digit-box level=3 check="9"}
The box stands for one digit. Which digit makes $4\square\,312 > 48\,999$ true?
::: hint
Compare the thousands digits. What happens if the box is 8?
:::
::: solution
Both numbers have 5 digits and the ten thousands are both 4. In the thousands place we have the box and 8.

If the box is 9, the first number is bigger. If the box is 8, the next place decides: 3 hundreds against 9 hundreds, so the first number is smaller. Any digit below 8 makes it smaller too.

So only $9$ works: $49\,312 > 48\,999$.
:::
:::

::: exercise {#exr-largest-even level=3 check="97430"}
Use each of the digits $0$, $3$, $4$, $7$ and $9$ once to make the largest **even** five-digit number you can.
::: hint
An even number ends in 0, 2, 4, 6 or 8. Which of your digits can go at the end, and which choice leaves the biggest digits for the front?
:::
::: solution
The last digit must be even: 0 or 4.

If the last digit is 0, the other digits go from largest to smallest in front: $97\,430$.

If the last digit is 4, we get $97\,304$.

Compare: ten thousands 9 and 9, thousands 7 and 7, hundreds 4 and 3. So $97\,430$ is larger. The answer is $97\,430$.
:::
:::

::: exercise {#exr-nearest-dot level=3 check="7250"}
On a number line the dots are at $4500$ and $7250$. Which dot is nearer to $6000$?
::: solution
$6000 - 4500 = 1500$ and $7250 - 6000 = 1250$. The second distance is smaller, so $7250$ is nearer to $6000$.
:::
:::
