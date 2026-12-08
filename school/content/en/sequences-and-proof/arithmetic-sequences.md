A theatre has $20$ seats in the front row, and each row behind it has $2$ more seats than the row in front. How many seats are in row $25$? How many seats are there altogether in the first $25$ rows? You could write out all $25$ rows and add them up, but there is a much faster way. The numbers of seats, $20, 22, 24, 26, \ldots$, go up by the same amount each time, and lists like this have simple formulas both for any single term and for the total.

This lesson studies these **arithmetic sequences**. It finds the formula for the $n$th term, shows how to tell whether a number belongs to a sequence, and proves the formula for the sum of the first $n$ terms with a trick that is usually credited to the young Gauss. The answers to the theatre questions are in [[#ex-theatre]].

## Sequences and their terms

You met sequences and the $n$th term of linear sequences in [[sequences-and-graphs/sequences]]. At this level we need some precise language.

::: definition Sequence {#def-sequence}
A **sequence** is an ordered list of numbers $u_1, u_2, u_3, \ldots$, called its **terms**. The number $u_n$ is the **$n$th term**, and $n$ is its **position**. A sequence is **finite** if the list stops and **infinite** if it goes on for ever. A formula that gives $u_n$ directly in terms of $n$ is called a **formula for the $n$th term** (or a **position-to-term rule**).
:::

For example, $u_n = n^2 + 1$ gives the sequence $2, 5, 10, 17, \ldots$, and its tenth term is $u_{10} = 101$. A **series** is the sum of terms of a sequence: $2 + 5 + 10 + 17$ is a series with four terms.

::: definition Arithmetic sequence {#def-arithmetic}
A sequence is **arithmetic** (an **arithmetic progression**, or AP) if each term is the previous term plus a fixed number $d$, the **common difference**:

$$
u_{n+1} = u_n + d \quad\text{for every } n.
$$

The first term is usually called $a$, so the sequence is $a,\ a + d,\ a + 2d,\ a + 3d, \ldots$ The sum of terms of an arithmetic sequence is an **arithmetic series**.
:::

The common difference can be any real number: $7, 4, 1, -2, \ldots$ is arithmetic with $d = -3$, and $5, 5, 5, \ldots$ is arithmetic with $d = 0$. To test whether a list is arithmetic, subtract each term from the next: the sequence is arithmetic exactly when all these differences are equal. The sequence $2, 5, 10, 17$ is not arithmetic, because its differences are $3, 5, 7$.

::: quiz
Which of these sequences are arithmetic?
- [x] $3, 10, 17, 24, \ldots$
- [ ] $1, 2, 4, 8, \ldots$
- [x] $12, 9.5, 7, 4.5, \ldots$
- [ ] $1, 4, 9, 16, \ldots$
::: solution
The first has common difference $7$ and the third has common difference $-2.5$. The second doubles each time (differences $1, 2, 4$) and the fourth is the square numbers (differences $3, 5, 7$), so they are not arithmetic.
:::
:::

## The nth term

Look at how the terms are built: $u_1 = a$, $u_2 = a + d$, $u_3 = a + 2d$, $u_4 = a + 3d$. To reach the $n$th term from the first, we take $n - 1$ steps, each adding $d$.

::: theorem The nth term of an arithmetic sequence {#thm-nth}
The arithmetic sequence with first term $a$ and common difference $d$ has $n$th term

$$
u_n = a + (n-1)d.
$$ {#eq-nth}
:::

::: proof
For $n = 1$ the formula gives $u_1 = a + 0 \cdot d = a$, which is right. Each step from one term to the next adds $d$, so going from $u_1$ to $u_n$ adds $d$ exactly $n - 1$ times (once for each of the steps $u_1 \to u_2$, $u_2 \to u_3$, …, $u_{n-1} \to u_n$). Hence $u_n = a + (n-1)d$. (A fully formal version of "and so on" is a proof by induction, which you will meet in [[sequences-and-proof/proof-by-induction]].)
:::

Multiplying out, $u_n = dn + (a - d)$, which is a linear expression in $n$: the gradient is the common difference. Conversely, any formula $u_n = pn + q$ gives an arithmetic sequence, because $u_{n+1} - u_n = p(n+1) + q - pn - q = p$, the same for every $n$. So the arithmetic sequences are exactly the sequences whose $n$th term is linear in $n$, and if you plot the points $(n, u_n)$ they lie on a straight line.

::: widget sequence
a: A + (n - 1)*d
N: 20
mode: terms
sliders: A=3:-10:10:1; d=2:-3:3:0.5
caption: The terms of $u_n = A + (n-1)d$ plotted against $n$. Change the first term $A$ and the common difference $d$: the points always lie on a straight line with gradient $d$. What happens when $d = 0$, and when $d$ is negative?
:::

::: example Using the nth term {#ex-nth}
An arithmetic sequence begins $7, 11, 15, 19, \ldots$

(a) Find a formula for the $n$th term. (b) Find the $40$th term. (c) Is $403$ a term of the sequence? Is $500$?
::: solution
(a) The first term is $a = 7$ and the common difference is $d = 11 - 7 = 4$. By [[#thm-nth]],

$$
u_n = 7 + (n-1) \times 4 = 4n + 3.
$$

(b) $u_{40} = 4 \times 40 + 3 = 163$.

(c) Solve $4n + 3 = 403$: $4n = 400$, so $n = 100$. This is a whole number, so $403$ is the $100$th term. For $500$: $4n + 3 = 500$ gives $n = 124.25$, which is not a whole number, so $500$ is not a term. (Check: $u_{124} = 499$ and $u_{125} = 503$; $500$ falls between them.)
:::
:::

::: example Two terms given {#ex-two-terms}
The $5$th term of an arithmetic sequence is $17$ and the $12$th term is $45$. Find the first term, the common difference and the $30$th term.
::: solution
By [[#thm-nth]],

$$
\begin{aligned}
a + 4d &= 17, \\
a + 11d &= 45.
\end{aligned}
$$

Subtracting the first equation from the second, $7d = 28$, so $d = 4$. Then $a = 17 - 16 = 1$. The $30$th term is $u_{30} = 1 + 29 \times 4 = 117$.

A quicker way to see $d$: going from the $5$th term to the $12$th takes $7$ steps, and the value rises by $45 - 17 = 28$, so each step is $28 \div 7 = 4$.
:::
:::

::: warning n − 1 steps, not n
The most common slip is to write $u_n = a + nd$. Test any formula on $n = 1$: it must give the first term. With $a = 7$ and $d = 4$, the wrong formula gives $u_1 = 11$, which is the second term. The same counting error appears when you count terms: from $5$ to $95$ in steps of $3$ there are $\dfrac{95 - 5}{3} = 30$ *steps* but $31$ *terms*, just as a fence $30$ panels long needs $31$ posts.
:::

::: theorem Three terms in arithmetic progression {#thm-middle}
Three numbers $x$, $y$, $z$ are consecutive terms of an arithmetic sequence if and only if the middle one is the mean of the other two:

$$
y = \frac{x + z}{2}.
$$
:::

::: proof
The three numbers are consecutive terms of an arithmetic sequence exactly when the two differences agree, $y - x = z - y$. Adding $x + y$ to both sides, this is the same as $2y = x + z$, that is $y = \dfrac{x+z}{2}$. Each step can be reversed, so the two conditions are equivalent.
:::

For example, $x$, $2x + 3$ and $5x - 1$ are consecutive terms of an arithmetic sequence when $2(2x+3) = x + (5x - 1)$, that is $4x + 6 = 6x - 1$, so $x = 3.5$. The terms are then $3.5$, $10$ and $16.5$, with common difference $6.5$.

## Adding up: arithmetic series

A well-known story tells that when Carl Friedrich Gauss was a schoolboy, his teacher set the class the task of adding the whole numbers from $1$ to $100$, and Gauss wrote down the answer almost at once. Whether or not the story is true in its details, the trick is a good one. Write the sum forwards and backwards:

$$
\begin{aligned}
S &= 1 + 2 + 3 + \cdots + 99 + 100, \\
S &= 100 + 99 + 98 + \cdots + 2 + 1.
\end{aligned}
$$

Adding the two lines column by column, each column adds up to $101$, and there are $100$ columns, so $2S = 100 \times 101$ and $S = 5050$. The same idea works for every arithmetic series.

::: theorem Sum of an arithmetic series {#thm-sum}
The sum of the first $n$ terms of the arithmetic sequence with first term $a$ and common difference $d$ is

$$
S_n = \frac{n}{2}\bigl(2a + (n-1)d\bigr) = \frac{n}{2}(a + l),
$$ {#eq-sum}

where $l = a + (n-1)d$ is the last term.
:::

::: proof
Write the sum in order and in reverse order:

$$
\begin{aligned}
S_n &= a + (a + d) + (a + 2d) + \cdots + (l - d) + l, \\
S_n &= l + (l - d) + (l - 2d) + \cdots + (a + d) + a.
\end{aligned}
$$

In the first line the terms go up by $d$ and in the second they go down by $d$, so in each column the two terms add up to the same total, $a + l$. There are $n$ columns, so adding the two lines gives

$$
2S_n = n(a + l), \qquad\text{so}\qquad S_n = \frac{n}{2}(a + l).
$$

Substituting $l = a + (n-1)d$ from [[#thm-nth]] gives $S_n = \dfrac{n}{2}\bigl(2a + (n-1)d\bigr)$.
:::

The form $\dfrac{n}{2}(a + l)$ says: the sum is the number of terms times the *average* of the first and last terms. This makes sense, since the terms are spread evenly, so their mean is halfway between the smallest and the largest.

::: intuition A staircase cut in half
Draw the terms $1, 2, 3, \ldots, n$ as columns of squares, making a staircase. Two copies of the staircase, one turned upside down, fit together into a rectangle $n$ squares wide and $n + 1$ high. The rectangle holds $n(n+1)$ squares, so one staircase holds $\dfrac{n(n+1)}{2}$. This is the picture behind the forwards-and-backwards trick.
:::

::: theorem The sum of the first n whole numbers {#thm-triangular}
For every positive integer $n$,

$$
1 + 2 + 3 + \cdots + n = \frac{n(n+1)}{2}.
$$ {#eq-triangular}
:::

::: proof
This is the arithmetic series with $a = 1$, $d = 1$ and last term $l = n$. By [[#thm-sum]], $S_n = \dfrac{n}{2}(1 + n) = \dfrac{n(n+1)}{2}$.
:::

The numbers $1, 3, 6, 10, 15, \ldots$ given by [[#eq-triangular]] are the **triangular numbers**: they count the dots in triangles of dots. In the figure the terms $u_n = n$ are shown with their running totals.

::: widget sequence
a: n
N: 15
mode: both
caption: The terms $u_n = n$ (the straight line of points) and the partial sums $S_n = 1 + 2 + \cdots + n$. The sums grow like $\tfrac12 n^2$, so they curve upwards: a quadratic, not a straight line. Hover over a sum to check $S_n = \tfrac12 n(n+1)$.
:::

::: example Summing an arithmetic series {#ex-sum}
Find the sum of the first $30$ terms of the series $3 + 7 + 11 + 15 + \cdots$
::: solution
Here $a = 3$, $d = 4$ and $n = 30$. By [[#eq-sum]],

$$
S_{30} = \frac{30}{2}\bigl(2 \times 3 + 29 \times 4\bigr) = 15 \times (6 + 116) = 15 \times 122 = 1830.
$$

As a check, the last term is $l = 3 + 29 \times 4 = 119$, and $\dfrac{30}{2}(3 + 119) = 15 \times 122 = 1830$ again.
:::
:::

::: example The theatre {#ex-theatre}
A theatre has $20$ seats in row $1$, and each row has $2$ more seats than the row in front. Find the number of seats in row $25$ and the total number of seats in the first $25$ rows.
::: solution
The rows form an arithmetic sequence with $a = 20$ and $d = 2$. Row $25$ has

$$
u_{25} = 20 + 24 \times 2 = 68 \text{ seats}.
$$

The total is

$$
S_{25} = \frac{25}{2}(20 + 68) = \frac{25}{2} \times 88 = 25 \times 44 = 1100 \text{ seats}.
$$
:::
:::

::: example How many terms? {#ex-how-many}
How many terms of the series $5 + 9 + 13 + \cdots$ are needed for the sum to exceed $1000$?
::: solution
Here $a = 5$ and $d = 4$, so

$$
S_n = \frac{n}{2}\bigl(10 + 4(n-1)\bigr) = \frac{n}{2}(4n + 6) = n(2n + 3).
$$

We need $n(2n + 3) > 1000$, that is $2n^2 + 3n - 1000 > 0$. The equation $2n^2 + 3n - 1000 = 0$ has positive root

$$
n = \frac{-3 + \sqrt{9 + 8000}}{4} = \frac{-3 + \sqrt{8009}}{4} \approx 21.6.
$$

The quadratic is negative between its roots and positive beyond them, so the inequality holds for $n > 21.6$; since $n$ is a whole number, we need $n = 22$ terms. Check: $S_{21} = 21 \times 45 = 945$, which is less than $1000$, and $S_{22} = 22 \times 47 = 1034$, which is more.
:::
:::

::: warning The answer must be a whole number
When $n$ comes out of a quadratic, it is a number of terms, so it must be a positive whole number. Reject the negative root, round in the direction the question needs (here *up*, because $21$ terms are not enough), and check the two neighbouring values of $n$ in the original sum. Rounding $21.6$ to the nearest whole number happens to give the right answer here, but rounding $21.3$ to $21$ would not.
:::

::: example A savings plan {#ex-savings}
Priya saves £$20$ in the first month, and each month she saves £$5$ more than the month before. How much does she save in the $24$th month, and how much in total over the two years? In which month does her total first reach £$1000$?
::: solution
The monthly amounts form an arithmetic sequence with $a = 20$ and $d = 5$. In month $24$ she saves $20 + 23 \times 5 = 115$, that is £$115$. Over two years the total is

$$
S_{24} = \frac{24}{2}(20 + 115) = 12 \times 135 = 1620,
$$

that is £$1620$.

After $n$ months the total is $S_n = \dfrac{n}{2}\bigl(40 + 5(n-1)\bigr) = \dfrac{n(5n + 35)}{2}$. We need $\dfrac{n(5n+35)}{2} \ge 1000$, that is $5n^2 + 35n - 2000 \ge 0$, or $n^2 + 7n - 400 \ge 0$. The positive root of $n^2 + 7n - 400 = 0$ is $n = \dfrac{-7 + \sqrt{1649}}{2} \approx 16.8$, so the total first reaches £$1000$ in month $17$. Check: $S_{16} = \dfrac{16 \times 115}{2} = 920$ and $S_{17} = \dfrac{17 \times 120}{2} = 1020$.
:::
:::

::: quiz
What is the sum $2 + 4 + 6 + \cdots + 100$ of the even numbers from $2$ to $100$?
- [ ] $5050$
- [x] $2550$
- [ ] $2500$
- [ ] $5100$
::: solution
There are $50$ terms, from $2$ to $100$, so the sum is $\dfrac{50}{2}(2 + 100) = 25 \times 102 = 2550$. Another way: it is $2 \times (1 + 2 + \cdots + 50) = 2 \times \dfrac{50 \times 51}{2} = 2550$.
:::
:::

## The sum and the nth term together

Sometimes a question gives the sum and asks about the terms. Since $S_n$ is the sum of the first $n$ terms, the $n$th term is what is added when we go from $S_{n-1}$ to $S_n$:

$$
u_n = S_n - S_{n-1} \quad\text{for } n \ge 2, \qquad u_1 = S_1.
$$

::: example From the sum to the terms {#ex-sum-to-terms}
The sum of the first $n$ terms of a series is $S_n = 2n^2 + 3n$. Show that the series is arithmetic and find its first term and common difference.
::: solution
For $n \ge 2$,

$$
u_n = S_n - S_{n-1} = 2n^2 + 3n - \bigl(2(n-1)^2 + 3(n-1)\bigr) = 2n^2 + 3n - (2n^2 - 4n + 2 + 3n - 3) = 4n + 1.
$$

Also $u_1 = S_1 = 5$, which agrees with $4 \times 1 + 1$. So $u_n = 4n + 1$ for every $n$. This is linear in $n$, so the series is arithmetic, with first term $5$ and common difference $4$. (It is the series of [[#ex-how-many]].)
:::
:::

::: quiz
An arithmetic sequence starts at $50$ and goes down by $3$ each time: $50, 47, 44, \ldots$ What is the sum of its first $20$ terms?
- [x] $430$
- [ ] $1570$
- [ ] $1000$
- [ ] $-7$
::: solution
Here $a = 50$ and $d = -3$, so $S_{20} = \dfrac{20}{2}\bigl(100 + 19 \times (-3)\bigr) = 10 \times 43 = 430$. The answer $1570$ comes from using $d = +3$, $1000$ is $20 \times 50$ (as if the terms did not change), and $-7$ is the $20$th term, $50 - 57$, not the sum. A negative common difference is handled by the same formula: keep its sign.
:::
:::

::: remark Why the sum is quadratic
Expanding [[#eq-sum]], $S_n = \dfrac{d}{2}n^2 + \left(a - \dfrac{d}{2}\right)n$: a quadratic in $n$ with no constant term (or a linear one when $d = 0$). That is why the sums in the second figure curve, and why "how many terms" questions lead to quadratic inequalities.
:::

::: application Straight-line depreciation and simple interest
Many everyday quantities change by a fixed amount each year. Under **simple interest**, £$2000$ invested at $3\%$ a year earns £$60$ each year, so the value after $n$ years, $2000 + 60n$, is an arithmetic sequence. Accountants often value a machine by **straight-line depreciation**: a £$12\,000$ machine expected to last $8$ years loses £$1500$ of value each year. Repeated *percentage* changes, such as compound interest, behave quite differently; they give the geometric sequences of the next lesson.
:::

::: history
Rules for arithmetic series are very old. Babylonian and Egyptian scribes solved problems in which amounts of grain or bread were shared out in equal steps, and the Indian astronomer Āryabhaṭa gave rules for the sum of an arithmetic series in his *Āryabhaṭīya* of 499 CE. The story of the schoolboy Gauss adding $1$ to $100$ was told by his biographer Wolfgang Sartorius von Waltershausen after Gauss's death; the details (even the numbers) vary from one retelling to another, but the forwards-and-backwards idea is exactly the proof of [[#thm-sum]].
:::

## Where this leads

The next lesson, [[sequences-and-proof/geometric-sequences]], studies sequences where each term is *multiplied* by a fixed number. [[sequences-and-proof/sigma-notation]] gives a compact way to write series such as $\sum_{r=1}^{n}(4r + 1)$, and [[sequences-and-proof/proof-by-induction]] proves formulas like [[#eq-triangular]] in a second way. In calculus, the sum of an arithmetic series reappears when areas under straight lines are approximated by strips, in [[integration/definite-integrals]].

::: summary
- An arithmetic sequence has a common difference $d$: $u_{n+1} = u_n + d$.
- Its $n$th term is $u_n = a + (n-1)d$, a linear expression in $n$; test every formula on $n = 1$.
- To find unknowns from two terms, write two equations $a + (n-1)d = \ldots$ and solve them simultaneously.
- Three numbers $x, y, z$ are consecutive terms of an arithmetic sequence exactly when $2y = x + z$.
- The sum of the first $n$ terms is $S_n = \dfrac{n}{2}\bigl(2a + (n-1)d\bigr) = \dfrac{n}{2}(a + l)$; in particular $1 + 2 + \cdots + n = \dfrac{n(n+1)}{2}$.
- "How many terms" questions give a quadratic inequality in $n$; the answer must be a positive whole number.
- $u_n = S_n - S_{n-1}$ recovers the terms from the sums.
:::

## Exercises

::: exercise A fiftieth term {level=1 check="347"}
Find the $50$th term of the arithmetic sequence $4, 11, 18, 25, \ldots$
::: solution
Here $a = 4$ and $d = 7$, so $u_{50} = 4 + 49 \times 7 = 4 + 343 = 347$.
:::
:::

::: exercise Twenty terms {level=1 check="610"}
Find the sum of the first $20$ terms of the series $2 + 5 + 8 + 11 + \cdots$
::: solution
$a = 2$, $d = 3$, $n = 20$: $S_{20} = \dfrac{20}{2}(2 \times 2 + 19 \times 3) = 10 \times (4 + 57) = 610$.
:::
:::

::: exercise Odd numbers {level=1 check="2500"}
Find the sum of all the odd numbers from $1$ to $99$.
::: solution
The odd numbers $1, 3, 5, \ldots, 99$ form an arithmetic sequence with $a = 1$, $d = 2$. The number of terms is $\dfrac{99 - 1}{2} + 1 = 50$. So the sum is $\dfrac{50}{2}(1 + 99) = 25 \times 100 = 2500$.
:::
:::

::: exercise From two terms to a sum {level=2 check="880"}
The $3$rd term of an arithmetic sequence is $14$ and the $10$th term is $42$. Find the sum of the first $20$ terms.
::: solution
$a + 2d = 14$ and $a + 9d = 42$. Subtracting, $7d = 28$, so $d = 4$ and $a = 6$. Then

$$
S_{20} = \frac{20}{2}(2 \times 6 + 19 \times 4) = 10 \times (12 + 76) = 880.
$$
:::
:::

::: exercise Multiples of 7 {level=2 check="17157"}
Find the sum of all the multiples of $7$ between $100$ and $500$.
::: solution
The first multiple of $7$ above $100$ is $105 = 7 \times 15$ and the last below $500$ is $497 = 7 \times 71$. There are $71 - 15 + 1 = 57$ of them, and they form an arithmetic sequence with difference $7$. Their sum is

$$
\frac{57}{2}(105 + 497) = \frac{57}{2} \times 602 = 57 \times 301 = 17\,157.
$$
:::
:::

::: exercise Reaching 500 {level=2 check="16"}
What is the least number of terms of the series $3 + 7 + 11 + \cdots$ whose sum exceeds $500$?
::: solution
$a = 3$ and $d = 4$, so $S_n = \dfrac{n}{2}\bigl(6 + 4(n-1)\bigr) = n(2n + 1)$. We need $2n^2 + n - 500 > 0$. The positive root of $2n^2 + n - 500 = 0$ is $\dfrac{-1 + \sqrt{4001}}{4} \approx 15.6$, so $n = 16$. Check: $S_{15} = 15 \times 31 = 465 < 500$ and $S_{16} = 16 \times 33 = 528 > 500$.
:::
:::

::: exercise Angles of a pentagon {level=3 check="156"}
The interior angles of a pentagon, in increasing order, form an arithmetic sequence. The smallest angle is $60^\circ$. Find the largest angle.
::: hint
The interior angles of a pentagon add up to $540^\circ$.
:::
::: solution
The five angles are $60, 60 + d, 60 + 2d, 60 + 3d, 60 + 4d$ (in degrees), and they add up to $540$:

$$
\frac{5}{2}(2 \times 60 + 4d) = 540 \quad\Longrightarrow\quad 120 + 4d = 216 \quad\Longrightarrow\quad d = 24.
$$

The largest angle is $60 + 4 \times 24 = 156^\circ$. (The angles are $60^\circ, 84^\circ, 108^\circ, 132^\circ, 156^\circ$, each less than $180^\circ$, so such a pentagon can exist.)
:::
:::

::: exercise A sum that is a quadratic {level=3 check="6"}
For a certain series, the sum of the first $n$ terms is $S_n = 3n^2 + 5n$ for every $n$. Show that the series is arithmetic and find its common difference.
::: hint
Use $u_n = S_n - S_{n-1}$, and check $n = 1$ separately.
:::
::: solution
For $n \ge 2$,

$$
u_n = 3n^2 + 5n - 3(n-1)^2 - 5(n-1) = 3n^2 + 5n - 3n^2 + 6n - 3 - 5n + 5 = 6n + 2.
$$

Also $u_1 = S_1 = 8 = 6 \times 1 + 2$. So $u_n = 6n + 2$ for all $n$, which is linear in $n$: the series is arithmetic with first term $8$ and common difference $6$.
:::
:::

::: exercise The sum of odd numbers {level=3}
Prove that the sum of the first $n$ odd numbers is $n^2$, and explain the result with a picture of dots.
::: hint
The $n$th odd number is $2n - 1$. For the picture, think of a square of dots growing by an L-shape.
:::
::: solution
The odd numbers $1, 3, 5, \ldots$ form an arithmetic sequence with $a = 1$ and $d = 2$, so the $n$th odd number is $1 + 2(n-1) = 2n - 1$. By [[#thm-sum]],

$$
1 + 3 + 5 + \cdots + (2n - 1) = \frac{n}{2}\bigl(1 + (2n - 1)\bigr) = \frac{n}{2} \times 2n = n^2.
$$

Picture: a $1 \times 1$ square of dots is $1$ dot. To make it a $2 \times 2$ square, add an L-shape of $3$ dots; to make it $3 \times 3$, add an L of $5$ dots; in general, going from a $(k-1) \times (k-1)$ square to a $k \times k$ square adds an L of $k + (k-1) = 2k - 1$ dots. So the first $n$ odd numbers fill an $n \times n$ square.
:::
:::
