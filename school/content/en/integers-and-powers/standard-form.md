The mass of the Earth is about

$$
5\,970\,000\,000\,000\,000\,000\,000\,000 \text{ kg},
$$

and the width of a hydrogen atom is about $0.000\,000\,000\,1$ m. Numbers like these are hard to read, easy to copy wrongly, and almost impossible to compare at a glance: how many zeros were there? Scientists write them instead as

$$
5.97 \times 10^{24} \text{ kg} \qquad\text{and}\qquad 1 \times 10^{-10} \text{ m}.
$$

This is **standard form** (also called scientific notation). The power of ten says how big the number is; the number in front says what its digits are. In this lesson you will learn to write numbers in standard form, to read them back, and to calculate with them using the index laws of [[integers-and-powers/index-laws]].

## Large numbers {#sec-large}

Multiplying by $10$ moves every digit one place to the left (see [[place-value/multiplying-by-10-100-1000]]). So multiplying by $10^n$ moves every digit $n$ places to the left, and dividing by $10^n$ moves every digit $n$ places to the right. Standard form uses this to separate a number into its digits and its size.

::: definition Standard form {#def-standard-form}
A number is in **standard form** when it is written as

$$
A \times 10^n, \qquad\text{where } 1 \le A < 10 \text{ and } n \text{ is an integer}.
$$ {#eq-standard-form}

The number $A$ has exactly one non-zero digit before the decimal point.
:::

So $3.4 \times 10^5$ and $9.99 \times 10^{-2}$ are in standard form, but $34 \times 10^4$ (since $34 \ge 10$) and $0.34 \times 10^6$ (since $0.34 < 1$) are not, even though all three of $3.4 \times 10^5$, $34 \times 10^4$ and $0.34 \times 10^6$ equal $340\,000$.

To write a large number in standard form, place the decimal point after the first non-zero digit to get $A$, then count how many places the point has moved: that is $n$.

::: example Large numbers in standard form {#ex-large}
Write in standard form: (a) $340\,000$, (b) $6$ million, (c) $5\,970\,000\,000\,000\,000\,000\,000\,000$, (d) $72.5$.
::: solution
(a) $A = 3.4$. From $3.4$ to $340\,000$ the digits move $5$ places left, so $340\,000 = 3.4 \times 10^5$.

(b) $6$ million is $6\,000\,000 = 6 \times 10^6$. (A million is $10^6$.)

(c) The first digit is $5$ and there are $24$ digits after it, so $A = 5.97$ and $n = 24$: $5.97 \times 10^{24}$.

(d) $72.5 = 7.25 \times 10$, so $72.5 = 7.25 \times 10^1$.
:::
:::

::: theorem The index counts the digits {#thm-digits}
If a whole number has $d$ digits, then in standard form its index is $n = d - 1$. More generally, for any number $x \ge 1$ written as $A \times 10^n$, the number of digits before the decimal point is $n + 1$.
:::

::: proof
Since $1 \le A < 10$, multiplying by $10^n$ gives $10^n \le A \times 10^n < 10^{n+1}$. The smallest number with $n + 1$ digits before the point is $10^n$ (a $1$ followed by $n$ zeros), and $10^{n+1}$ is the smallest with $n + 2$ digits. So every number between them has exactly $n + 1$ digits before the decimal point.
:::

## Small numbers {#sec-small}

Numbers between $0$ and $1$ use negative powers of ten. Recall that $10^{-1} = 0.1$, $10^{-2} = 0.01$, $10^{-3} = 0.001$, and so on: multiplying by $10^{-n}$ is the same as dividing by $10^n$, which moves the digits $n$ places to the right.

To write a small number in standard form, again place the point after the first non-zero digit to get $A$; then $n$ is **minus** the number of places the point moved.

::: example Small numbers in standard form {#ex-small}
Write in standard form: (a) $0.000\,45$, (b) $0.07$, (c) $0.000\,000\,000\,1$. Write $3.06 \times 10^{-4}$ as an ordinary number.
::: solution
(a) $A = 4.5$. From $0.000\,45$ to $4.5$ the point moves $4$ places right, so $0.000\,45 = 4.5 \times 10^{-4}$. Check: $4.5 \div 10^4 = 0.000\,45$.

(b) $0.07 = 7 \times 10^{-2}$. (The $7$ is in the hundredths column, and a hundredth is $10^{-2}$.)

(c) The $1$ is in the tenth place after the point: $0.000\,000\,000\,1 = 1 \times 10^{-10}$.

Finally, $3.06 \times 10^{-4}$ means $3.06 \div 10\,000$: move the digits $4$ places right to get $0.000\,306$.
:::
:::

A quick check of the sign: numbers **bigger than $10$** have a **positive** index; numbers **between $1$ and $10$** have index $0$ (for example $7.2 = 7.2 \times 10^0$); numbers **between $0$ and $1$** have a **negative** index.

::: widget plot
f: x/10^floor(log10(x)); floor(log10(x))
x: 0.2, 120
y: -2, 11
labels: A; n
caption: For each number $x$ on the horizontal axis the figure shows its standard form $A \times 10^n$: the sawtooth is $A$ and the staircase is $n$. As $x$ grows, $A$ climbs from $1$ towards $10$ — and the moment it would reach $10$ it drops back to $1$ while $n$ steps up by one, at $x = 1$, $10$ and $100$. Hover to read off $A$ and $n$ for a number such as $x = 0.5$ or $x = 34$.
:::

::: quiz
Which of these is $0.0062$ written in standard form?
- [ ] $6.2 \times 10^{3}$
- [ ] $62 \times 10^{-4}$
- [x] $6.2 \times 10^{-3}$
- [ ] $6.2 \times 10^{-2}$
::: solution
Put the point after the first non-zero digit: $A = 6.2$. The point moves $3$ places right to get from $0.0062$ to $6.2$, so $n = -3$. The option $62 \times 10^{-4}$ has the right value but is not in standard form, because $62 \ge 10$.
:::
:::

::: example Putting numbers into standard form {#ex-fix}
These numbers are written with a power of ten but are not in standard form. Correct them: (a) $45 \times 10^3$, (b) $0.6 \times 10^{-2}$, (c) $360 \times 10^{-7}$.
::: solution
The idea is to fix $A$ and then move the change into the power of ten, using the index laws.

(a) $45 = 4.5 \times 10^1$, so $45 \times 10^3 = 4.5 \times 10^1 \times 10^3 = 4.5 \times 10^4$.

(b) $0.6 = 6 \times 10^{-1}$, so $0.6 \times 10^{-2} = 6 \times 10^{-1} \times 10^{-2} = 6 \times 10^{-3}$.

(c) $360 = 3.6 \times 10^2$, so $360 \times 10^{-7} = 3.6 \times 10^{2 + (-7)} = 3.6 \times 10^{-5}$.

A good check: making $A$ smaller must make the index larger, and making $A$ larger must make the index smaller, so that the value stays the same.
:::
:::

::: intuition Orders of magnitude
The index $n$ is called the **order of magnitude** of the number: it tells you roughly how big it is, in steps of "ten times". Two numbers with the same order of magnitude are within a factor of ten of each other. When scientists say that two quantities "differ by three orders of magnitude", they mean one is roughly $10^3 = 1000$ times the other. Getting the order of magnitude right is often more important than getting the digits right.
:::

## Comparing numbers in standard form {#sec-compare}

Standard form makes comparing easy. For positive numbers, the one with the larger power of ten is larger, whatever the values of $A$; only when the powers are equal do you compare the $A$s. For example $1.2 \times 10^{9} > 9.8 \times 10^{8}$, because $1.2 \times 10^9$ has ten digits before the point and $9.8 \times 10^8$ only nine.

::: example Ordering {#ex-order}
Put in order of size, smallest first: $4.1 \times 10^{-3}$, $3.9 \times 10^{-2}$, $0.000\,52$, $4.7 \times 10^{-3}$.
::: solution
Write them all in standard form: $0.000\,52 = 5.2 \times 10^{-4}$. Now compare the indices: $-4 < -3 < -2$. So $5.2 \times 10^{-4}$ is smallest and $3.9 \times 10^{-2}$ is largest. The two numbers with index $-3$ are ordered by $A$: $4.1 < 4.7$.

Order: $0.000\,52$, $\ 4.1 \times 10^{-3}$, $\ 4.7 \times 10^{-3}$, $\ 3.9 \times 10^{-2}$.
:::
:::

::: warning A negative index is not a negative number
$10^{-3}$ is a small positive number, $0.001$. A number such as $5 \times 10^{-3}$ is tiny but positive; it is greater than $0$ and greater than any negative number. When ordering, a more negative index means a smaller (positive) number: $2 \times 10^{-5} < 2 \times 10^{-4}$.
:::

## Multiplying and dividing {#sec-multiply}

::: theorem Multiplying and dividing in standard form {#thm-multiply}
For any numbers $A$ and $B$ and integers $m$ and $n$,

$$
(A \times 10^m) \times (B \times 10^n) = (A \times B) \times 10^{m+n},
\qquad
\frac{A \times 10^m}{B \times 10^n} = \frac{A}{B} \times 10^{m-n}.
$$ {#eq-multiply}

After multiplying or dividing, adjust the answer if $A \times B$ or $A \div B$ is not between $1$ and $10$.
:::

::: proof
Multiplication can be done in any order, so

$$
(A \times 10^m) \times (B \times 10^n) = (A \times B) \times (10^m \times 10^n) = (A \times B) \times 10^{m+n}
$$

by the multiplication law of indices. For division, write the quotient as $\dfrac{A}{B} \times \dfrac{10^m}{10^n}$ and use the division law: $\dfrac{10^m}{10^n} = 10^{m-n}$.
:::

::: example Multiplying {#ex-multiply}
Work out, giving the answer in standard form: (a) $(2 \times 10^3) \times (4 \times 10^5)$, (b) $(3 \times 10^4) \times (5 \times 10^7)$, (c) $(1.2 \times 10^{-3}) \times (4 \times 10^{-5})$.
::: solution
(a) $2 \times 4 = 8$ and $10^{3+5} = 10^8$, so the answer is $8 \times 10^8$.

(b) $3 \times 5 = 15$ and $10^{4+7} = 10^{11}$, giving $15 \times 10^{11}$. This is not in standard form, since $15 \ge 10$. Write $15 = 1.5 \times 10^1$:

$$
15 \times 10^{11} = 1.5 \times 10^1 \times 10^{11} = 1.5 \times 10^{12}.
$$

(c) $1.2 \times 4 = 4.8$ and $10^{-3 + (-5)} = 10^{-8}$, so the answer is $4.8 \times 10^{-8}$.
:::
:::

::: example Dividing {#ex-divide}
(a) Work out $\dfrac{8 \times 10^3}{2 \times 10^{-5}}$ and $\dfrac{2.4 \times 10^5}{6 \times 10^9}$ in standard form.

(b) The mass of the Earth is $5.97 \times 10^{24}$ kg and the mass of the Moon is $7.35 \times 10^{22}$ kg. How many times heavier is the Earth?
::: solution
(a) $8 \div 2 = 4$ and $10^{3 - (-5)} = 10^8$, so the first is $4 \times 10^8$.

For the second, $2.4 \div 6 = 0.4$ and $10^{5-9} = 10^{-4}$, giving $0.4 \times 10^{-4}$. Since $0.4 < 1$, write $0.4 = 4 \times 10^{-1}$: the answer is $4 \times 10^{-5}$.

(b) Divide: $\dfrac{5.97}{7.35} \times 10^{24-22} \approx 0.812 \times 10^2 = 81.2$. The Earth is about $81$ times as heavy as the Moon.
:::
:::

::: example How far does light travel in a year? {#ex-light-year}
Light travels at $3 \times 10^8$ metres per second. A year is $365$ days. How far does light travel in a year?
::: solution
Seconds in a year: $365 \times 24 \times 60 \times 60 = 31\,536\,000 = 3.1536 \times 10^7$.

Distance $=$ speed $\times$ time:

$$
(3 \times 10^8) \times (3.1536 \times 10^7) = 9.4608 \times 10^{15} \text{ m}.
$$

This distance, about $9.46 \times 10^{15}$ m, is called a **light year**.
:::
:::

::: quiz
What is $(5 \times 10^{-3}) \times (6 \times 10^{7})$ in standard form?
- [ ] $30 \times 10^{4}$
- [x] $3 \times 10^{5}$
- [ ] $3 \times 10^{4}$
- [ ] $3 \times 10^{-21}$
::: solution
$5 \times 6 = 30$ and $10^{-3 + 7} = 10^4$, giving $30 \times 10^4$. That has the right value but $30 \ge 10$, so adjust: $30 \times 10^4 = 3 \times 10^1 \times 10^4 = 3 \times 10^5$. Multiplying the indices instead of adding them gives the wrong answer $10^{-21}$.
:::
:::

## Adding and subtracting {#sec-add}

There is no shortcut law for adding powers of ten: $10^5 + 10^4$ is $110\,000$, not $10^9$ or $10^{20}$. To add or subtract numbers in standard form, either write them as ordinary numbers, or first rewrite them with the **same** power of ten and then add the front numbers.

::: example Adding and subtracting {#ex-add}
Work out (a) $3.2 \times 10^5 + 4.5 \times 10^4$, (b) $6.4 \times 10^7 - 8.5 \times 10^6$, giving answers in standard form.
::: solution
(a) Rewrite the first number with $10^4$: $3.2 \times 10^5 = 32 \times 10^4$. Then

$$
32 \times 10^4 + 4.5 \times 10^4 = 36.5 \times 10^4 = 3.65 \times 10^5.
$$

Check with ordinary numbers: $320\,000 + 45\,000 = 365\,000$. ✓

(b) $6.4 \times 10^7 = 64 \times 10^6$, so the difference is $(64 - 8.5) \times 10^6 = 55.5 \times 10^6 = 5.55 \times 10^7$.
:::
:::

::: warning Do not add the indices when adding
$2 \times 10^3 + 3 \times 10^4$ is not $5 \times 10^7$. Adding the indices is the rule for *multiplying* powers. Here $2000 + 30\,000 = 32\,000 = 3.2 \times 10^4$. When one number is much larger than the other, the sum is close to the larger one — a useful check.
:::

::: remark Standard form on a calculator
Scientific calculators have a key, often labelled $\times 10^x$ or EXP, for entering standard form: $3.2 \times 10^5$ is entered as $3.2$, the key, then $5$. Use it rather than typing "$\times 10$ ^ $5$", which can go wrong inside a division. Very large or small answers are shown in standard form, sometimes as "$3.2\text{E}5$", meaning $3.2 \times 10^5$ — never write that on paper.
:::

::: application From atoms to galaxies
Standard form lets one notation cover every scale in science. A red blood cell is about $7 \times 10^{-6}$ m across, the mass of an electron is $9.11 \times 10^{-31}$ kg, the world's population is about $8 \times 10^9$ people, and a gram of hydrogen contains about $6 \times 10^{23}$ atoms. Comparing two quantities is a matter of subtracting their indices: the Earth's mass, $5.97 \times 10^{24}$ kg, is more than $10^{54}$ times the electron's.
:::

::: history Counting the grains of sand
Around $250$ BC Archimedes wrote *The Sand Reckoner*, in which he set out to show that the number of grains of sand needed to fill the whole universe, as it was then imagined, was not infinite. The Greek number words of his time went only up to a myriad ($10\,000$), so he built a system of ever larger "orders" of numbers, based on a myriad myriads ($10^8$), and estimated the number of grains as less than about $10^{63}$ in our notation. In doing so he noticed the rule that multiplying numbers in his orders corresponded to adding their positions — the index law that makes standard form work.
:::

## Where this leads {#sec-leads}

Standard form is the natural way to give answers to [[integers-and-powers/rounding-and-estimation|significant figures]]: in $5.97 \times 10^{24}$ the three digits of $A$ are exactly the three significant figures. You will use it constantly in science, and in mathematics in [[ratio-and-proportion/rates-and-compound-measures]] (speeds and densities), in [[ratio-and-proportion/compound-interest]] (growth over many years) and in [[exponentials-and-logarithms/logarithms]], where $\log_{10}$ of a number is, roughly, its standard-form index.

::: summary
- Standard form is $A \times 10^n$ with $1 \le A < 10$ and $n$ an integer.
- Large numbers (from $10$ upwards) have a positive index; numbers between $0$ and $1$ have a negative index.
- For a number $\ge 1$, the index is one less than the number of digits before the decimal point.
- To compare positive numbers in standard form, compare the indices first, then $A$.
- Multiply: multiply the $A$s and add the indices. Divide: divide the $A$s and subtract the indices. Then adjust so that $1 \le A < 10$.
- Add or subtract: rewrite with the same power of ten first (or use ordinary numbers). Never add the indices.
:::

## Exercises {#sec-exercises}

::: exercise {#exr-write level=1}
Write in standard form: (a) $4\,300\,000$, (b) $0.000\,72$, (c) $52$, (d) $0.9$.
::: solution
(a) $4.3 \times 10^6$.

(b) $7.2 \times 10^{-4}$.

(c) $5.2 \times 10^1$.

(d) $9 \times 10^{-1}$.
:::
:::

::: exercise {#exr-ordinary level=1 check="306000"}
Write $3.06 \times 10^5$ as an ordinary number.
::: solution
Move the digits $5$ places to the left: $3.06 \times 100\,000 = 306\,000$.
:::
:::

::: exercise {#exr-small-ordinary level=1 check="0.0081"}
Write $8.1 \times 10^{-3}$ as an ordinary number.
::: solution
Move the digits $3$ places to the right: $8.1 \div 1000 = 0.0081$.
:::
:::

::: exercise {#exr-mult level=2 check="280000"}
Work out $(4 \times 10^6) \times (7 \times 10^{-2})$. Give your answer in standard form and as an ordinary number.
::: solution
$4 \times 7 = 28$ and $10^{6 + (-2)} = 10^4$, so the product is $28 \times 10^4 = 2.8 \times 10^5 = 280\,000$.
:::
:::

::: exercise {#exr-div level=2 check="3*10^7"}
Work out $\dfrac{9 \times 10^4}{3 \times 10^{-3}}$, giving your answer in standard form.
::: solution
$9 \div 3 = 3$ and $10^{4 - (-3)} = 10^7$. The answer is $3 \times 10^7$.
:::
:::

::: exercise {#exr-order level=2}
Write in order of size, smallest first: $3.2 \times 10^{-4}$, $\ 5 \times 10^{-5}$, $\ 0.0003$, $\ 2.9 \times 10^{-4}$.
::: solution
In standard form $0.0003 = 3 \times 10^{-4}$. The smallest index is $-5$, so $5 \times 10^{-5}$ is smallest. The others all have index $-4$; order them by $A$: $2.9 < 3 < 3.2$.

Order: $5 \times 10^{-5}$, $\ 2.9 \times 10^{-4}$, $\ 0.0003$, $\ 3.2 \times 10^{-4}$.
:::
:::

::: exercise {#exr-add level=2 check="2870000"}
Work out $2.5 \times 10^6 + 3.7 \times 10^5$. Give your answer in standard form.
::: solution
$2.5 \times 10^6 = 25 \times 10^5$, so the sum is $(25 + 3.7) \times 10^5 = 28.7 \times 10^5 = 2.87 \times 10^6$. (As an ordinary number: $2\,870\,000$.)
:::
:::

::: exercise {#exr-sunlight level=3 check="500"}
The Sun is about $1.5 \times 10^{11}$ m from the Earth, and light travels at $3 \times 10^8$ m per second. How many seconds does sunlight take to reach the Earth?
::: hint
Time $=$ distance $\div$ speed.
:::
::: solution
$$
\frac{1.5 \times 10^{11}}{3 \times 10^8} = 0.5 \times 10^{3} = 5 \times 10^2 = 500 \text{ seconds},
$$

that is $8$ minutes and $20$ seconds. The sunlight you see left the Sun about eight minutes ago.
:::
:::

::: exercise {#exr-digits level=3 check="13"}
How many digits does the number $2^{10} \times 5^{13}$ have?
::: hint
Pair each $2$ with a $5$ to make $10$s.
:::
::: solution
Pair up ten $2$s with ten $5$s: $2^{10} \times 5^{13} = (2 \times 5)^{10} \times 5^3 = 10^{10} \times 125 = 1.25 \times 10^{12}$. By [[#thm-digits]], a number with index $12$ has $12 + 1 = 13$ digits. (It is $1\,250\,000\,000\,000$.)
:::
:::

::: exercise {#exr-one-adjust level=3}
Explain why, when two numbers in standard form are multiplied, the answer needs **at most one** adjustment: either it is already in standard form, or the index must be increased by exactly $1$.
::: hint
If $1 \le A < 10$ and $1 \le B < 10$, between which numbers does $A \times B$ lie?
:::
::: solution
Since $1 \le A < 10$ and $1 \le B < 10$, the product satisfies $1 \times 1 \le A \times B < 10 \times 10$, that is $1 \le AB < 100$.

If $AB < 10$, then $AB \times 10^{m+n}$ is already in standard form. If $10 \le AB < 100$, write $AB = \frac{AB}{10} \times 10$ with $1 \le \frac{AB}{10} < 10$; then the product is $\frac{AB}{10} \times 10^{m+n+1}$, so the index goes up by exactly $1$. No other case is possible.

(For division, $\frac{A}{B}$ lies between $\frac{1}{10}$ and $10$, so the answer either is in standard form or needs the index to go *down* by $1$, as in [[#ex-divide]].)
:::
:::
