A square vegetable patch has an area of $64$ square metres. How long is each side? That one is quick: $8 \times 8 = 64$, so each side is $8$ m. But what if the area is $50$ square metres? No whole number times itself makes $50$. The side is a number between $7$ and $8$ — and in this lesson you will learn to pin it down.

Squaring a number and finding a square root are opposite operations, just as multiplying and dividing are. The same goes for cubing and cube roots. We start with powers in general, then turn them round to get roots, and finish by estimating roots that are not whole numbers.

## Powers {#sec-powers}

Repeated addition is shortened to multiplication: $5 + 5 + 5 = 3 \times 5$. In the same way, repeated multiplication is shortened to a **power**.

::: definition Power, base and index {#def-power}
For a number $a$ and a positive whole number $n$,

$$
a^n = \underbrace{a \times a \times \dots \times a}_{n \text{ factors}}.
$$ {#eq-power}

The number $a$ is the **base** and $n$ is the **index** (or **exponent**, or power). We read $a^n$ as "$a$ to the power $n$". The power $a^2$ is called "$a$ **squared**" and $a^3$ is "$a$ **cubed**"; also $a^1 = a$.
:::

The names come from geometry: a square with side $a$ has area $a^2$, and a cube with edge $a$ has volume $a^3$. The **square numbers** are $1, 4, 9, 16, 25, \dots$ and the **cube numbers** are $1, 8, 27, 64, 125, \dots$ (see [[factors-and-primes/square-and-cube-numbers]]). Learn the squares up to $15^2 = 225$ and the cubes up to $5^3 = 125$, together with $10^3 = 1000$; they make the rest of this lesson much quicker.

::: example Working out powers {#ex-powers}
Work out (a) $2^5$, (b) $3^4$, (c) $(-5)^3$, (d) $(-2)^6$, (e) $0.3^2$, (f) $10^6$.
::: solution
(a) $2^5 = 2 \times 2 \times 2 \times 2 \times 2$. Doubling step by step: $2, 4, 8, 16, 32$. So $2^5 = 32$.

(b) $3^4 = 3 \times 3 \times 3 \times 3 = 9 \times 9 = 81$.

(c) $(-5)^3 = (-5)\times(-5)\times(-5) = 25 \times (-5) = -125$. Three negative factors give a negative answer.

(d) $(-2)^6 = 2^6 = 64$, because six negative factors pair up into three positive pairs.

(e) $0.3^2 = 0.3 \times 0.3 = 0.09$. (Three tenths of three tenths is nine hundredths.)

(f) $10^6 = 1\,000\,000$: a $1$ followed by six zeros.
:::
:::

Notice two things from this example. First, an even power of any number is never negative, while an odd power of a negative number is negative — the sign rules of [[integers-and-powers/negative-number-arithmetic]] at work. Second, squaring a number between $0$ and $1$ makes it *smaller*: $0.3^2 = 0.09 < 0.3$.

::: warning $2^5$ is not $2 \times 5$
The index counts how many times the base is *multiplied*, not what it is multiplied by. $2^5 = 32$, whereas $2 \times 5 = 10$. Likewise $3^2 = 9$, not $6$.
:::

## Square roots {#sec-square-roots}

::: definition Square root {#def-square-root}
A **square root** of a number $a$ is a number whose square is $a$. For $a \ge 0$, the symbol $\sqrt{a}$ means the **positive** square root (or $0$ when $a = 0$).
:::

Both $7$ and $-7$ are square roots of $49$, because $7^2 = 49$ and $(-7)^2 = 49$. The symbol $\sqrt{49}$ means only the positive one: $\sqrt{49} = 7$. When we want both we write $\pm\sqrt{49} = \pm 7$, read "plus or minus seven".

::: theorem Square roots of positive and negative numbers {#thm-square-roots}
Every positive number has exactly two square roots, $\sqrt{a}$ and $-\sqrt{a}$. Zero has one square root, $0$. A negative number has no square root among the numbers we use (the real numbers).
:::

::: proof
The square of any number is never negative: a positive number times a positive number is positive, a negative times a negative is positive, and $0^2 = 0$. So no number squares to a negative number.

If $b^2 = a$ then also $(-b)^2 = a$, so square roots of a positive number come in pairs $b$ and $-b$. There cannot be more than one positive square root: if $0 < b < c$ then $b^2 < c^2$ (multiply $b < c$ by $b$ and by $c$: $b^2 < bc < c^2$), so two different positive numbers have different squares. Hence there are exactly two.
:::

::: example Square roots {#ex-square-roots}
(a) Find $\sqrt{144}$ and $\sqrt{0.36}$. (b) Solve $x^2 = 81$. (c) Find the side of a square with area $2.25$ m².
::: solution
(a) $12^2 = 144$, so $\sqrt{144} = 12$. And $0.6^2 = 0.36$, so $\sqrt{0.36} = 0.6$.

(b) $x$ can be either square root of $81$: $x = 9$ or $x = -9$, written $x = \pm 9$.

(c) The side is the positive square root: $\sqrt{2.25} = 1.5$ m, since $1.5^2 = 2.25$. (A length cannot be negative, so the root $-1.5$ is rejected.)
:::
:::

::: quiz
Between which two consecutive whole numbers does $\sqrt{90}$ lie?
- [ ] $8$ and $9$
- [x] $9$ and $10$
- [ ] $44$ and $46$
- [ ] $80$ and $100$
::: solution
$9^2 = 81$ and $10^2 = 100$. Since $81 < 90 < 100$, the square root lies between $9$ and $10$ — closer to $9$, because $90$ is closer to $81$ than to $100$.
:::
:::

## Cube roots {#sec-cube-roots}

::: definition Cube root {#def-cube-root}
The **cube root** of a number $a$, written $\sqrt[3]{a}$, is the number whose cube is $a$.
:::

For example $\sqrt[3]{64} = 4$ because $4^3 = 64$, and $\sqrt[3]{-27} = -3$ because $(-3)^3 = -27$. Unlike square roots, cube roots of negative numbers exist, and every number has exactly one.

::: theorem Every number has exactly one cube root {#thm-cube-root}
For every number $a$ there is exactly one number $b$ with $b^3 = a$. The cube root has the same sign as $a$.
:::

::: proof
Cubing keeps the order of numbers: if $b < c$ then $b^3 < c^3$. (For positive numbers, multiply the inequality three times as in the proof of [[#thm-square-roots]]; a negative number cubes to a negative number, which is less than the cube of any positive number; and for two negative numbers, use $(-b)^3 = -b^3$.) So two different numbers always have different cubes, and there can be at most one cube root.

That there is one at all can be seen on the graph of $y = x^3$: it rises steadily without gaps, from very negative to very positive values, so it crosses every horizontal line $y = a$ exactly once. The cube root has the same sign as $a$ because positive numbers cube to positive numbers and negative numbers to negative ones.
:::

## Roots of products {#sec-products}

Roots can be found from a prime factorisation (see [[integers-and-powers/hcf-and-lcm]]). Since $(2^2 \times 3)^2 = 2^4 \times 3^2$, squaring doubles every index, and so taking a square root **halves** every index. In the same way, a cube root divides every index by $3$.

::: theorem Square root of a product {#thm-root-product}
For any numbers $a \ge 0$ and $b \ge 0$,

$$
\sqrt{a \times b} = \sqrt{a} \times \sqrt{b}.
$$ {#eq-root-product}

Likewise $\sqrt[3]{a \times b} = \sqrt[3]{a} \times \sqrt[3]{b}$ for any numbers $a$ and $b$.
:::

::: proof
The number $\sqrt{a}\times\sqrt{b}$ is not negative, and its square is

$$
\bigl(\sqrt{a}\times\sqrt{b}\bigr)^2 = \sqrt{a}\times\sqrt{b}\times\sqrt{a}\times\sqrt{b} = \bigl(\sqrt{a}\bigr)^2 \times \bigl(\sqrt{b}\bigr)^2 = a \times b.
$$

So it is the non-negative square root of $a \times b$, which is $\sqrt{a \times b}$. The proof for cube roots is the same with three factors, using that each number has only one cube root.
:::

::: example Roots from prime factors {#ex-prime-roots}
Find (a) $\sqrt{1764}$, (b) $\sqrt{3600}$, (c) $\sqrt[3]{2744}$, (d) $\sqrt[3]{-8000}$.
::: solution
(a) $1764 = 2^2 \times 3^2 \times 7^2$. Halve each index: $\sqrt{1764} = 2 \times 3 \times 7 = 42$.

(b) $3600 = 36 \times 100$, so by [[#eq-root-product]] $\sqrt{3600} = \sqrt{36}\times\sqrt{100} = 6 \times 10 = 60$.

(c) $2744 = 2^3 \times 7^3$. Divide each index by $3$: $\sqrt[3]{2744} = 2 \times 7 = 14$. Check: $14^3 = 196 \times 14 = 2744$.

(d) $\sqrt[3]{-8000} = \sqrt[3]{-8}\times\sqrt[3]{1000} = -2 \times 10 = -20$.
:::
:::

The prime factorisation also tells you at a glance whether a whole number is a perfect square: it is one exactly when every index in its factorisation is even. So $1764 = 2^2 \times 3^2 \times 7^2$ is a square, but $360 = 2^3 \times 3^2 \times 5$ is not.

::: warning Roots do not split over addition
$\sqrt{a \times b} = \sqrt{a}\times\sqrt{b}$, but $\sqrt{a + b}$ is **not** $\sqrt{a} + \sqrt{b}$. For example $\sqrt{9 + 16} = \sqrt{25} = 5$, while $\sqrt{9} + \sqrt{16} = 3 + 4 = 7$. Always add first, then take the root.
:::

## Estimating roots {#sec-estimating}

Most whole numbers are not perfect squares, and their square roots are not whole numbers — or even fractions; they are decimals that never end or repeat. To estimate one, first trap it between two consecutive whole numbers, then narrow the gap.

::: widget plot
f: x^2; k
sliders: k=50:1:100:1
x: 0, 10.5
y: 0, 110
labels: y = x^2; y = k
caption: The blue curve is $y = x^2$ and the flat line is $y = k$. They cross where $x^2 = k$, that is at $x = \sqrt{k}$. Start with $k = 50$: the crossing is just past $x = 7$. Move $k$ to $49$, $64$ and $81$ — the perfect squares — and watch the crossing land exactly on a whole number.
:::

::: example Estimating √50 {#ex-root-50}
Find $\sqrt{50}$ correct to two decimal places, without a square root key.
::: solution
**Trap it.** $7^2 = 49$ and $8^2 = 64$, so $7 < \sqrt{50} < 8$. Since $50$ is very close to $49$, the root is just above $7$.

**First decimal place.** $7.1^2 = 50.41$, which is too big. So $7 < \sqrt{50} < 7.1$.

**Second decimal place.** $7.07^2 = 49.9849$ (too small) and $7.08^2 = 50.1264$ (too big). So $7.07 < \sqrt{50} < 7.08$.

**Decide the rounding.** Test the halfway value: $7.075^2 = 50.055625$, too big. So $\sqrt{50}$ lies between $7.07$ and $7.075$ and rounds to $7.07$.

The side of the $50$ m² vegetable patch is about $7.07$ m.
:::
:::

This method of guessing, checking and improving is called **trial and improvement**. Each round gives one more correct decimal place.

::: example Estimating a cube root {#ex-cube-root}
A cube-shaped water tank holds $100$ litres, that is $100\,000$ cm³. Estimate the length of its edge.
::: solution
The edge in centimetres is $\sqrt[3]{100\,000} = \sqrt[3]{100} \times \sqrt[3]{1000} = 10 \times \sqrt[3]{100}$.

**Trap it.** $4^3 = 64$ and $5^3 = 125$, so $4 < \sqrt[3]{100} < 5$.

**Improve.** $4.6^3 = 97.336$ (too small) and $4.7^3 = 103.823$ (too big). Then $4.64^3 = 99.897\ldots$ (too small) and $4.65^3 = 100.544\ldots$ (too big). Halfway: $4.645^3 = 100.22\ldots$, too big. So $\sqrt[3]{100} \approx 4.64$.

The edge is about $46.4$ cm.
:::
:::

::: widget plot
f: x^3; k
sliders: k=100:-125:125:1
x: -5.5, 5.5
labels: y = x^3; y = k
caption: The curve $y = x^3$ meets the line $y = k$ at exactly one point, $x = \sqrt[3]{k}$, for every value of $k$ — including negative ones. Try $k = 100$ (crossing near $4.64$), then $k = -27$ and $k = -125$.
:::

::: quiz
Which of these is a perfect square?
- [ ] $2^3 \times 5^2$
- [x] $2^4 \times 3^2 \times 11^2$
- [ ] $3^2 \times 7$
- [ ] $2^2 \times 3^3$
::: solution
A whole number is a perfect square exactly when every index in its prime factorisation is even. Only $2^4 \times 3^2 \times 11^2$ has all even indices; its square root is $2^2 \times 3 \times 11 = 132$.
:::
:::

::: application Square roots in measurement
Square roots appear whenever you work backwards from an area: the side of a square room from its floor area, or the length of a diagonal with Pythagoras' theorem ([[geometric-reasoning/pythagoras]]), where the diagonal of a $1$ m square is $\sqrt{2} \approx 1.414$ m. Paper sizes such as A4 use this too: each sheet's long side is $\sqrt{2}$ times its short side, so halving a sheet gives the same shape.
:::

::: history Square roots in Babylon and China
A clay tablet from ancient Babylon, now kept at Yale University and known as YBC 7289, shows a square with its diagonals and an approximation of $\sqrt{2}$ written in base $60$ — correct to about six decimal places. It is roughly $3700$ years old. In China, *The Nine Chapters on the Mathematical Art* gives step-by-step methods for extracting square roots and cube roots with counting rods, much like a long division. The symbol $\sqrt{\ }$ was used in print by the German Christoph Rudolff in $1525$.
:::

## Where this leads {#sec-leads}

In [[integers-and-powers/index-laws]] you will learn rules for multiplying and dividing powers and discover what $2^0$ and $2^{-3}$ mean; later, in [[exponentials-and-logarithms/rational-indices]], square and cube roots turn out to be powers too: $\sqrt{a} = a^{1/2}$. Roots that are not whole numbers, such as $\sqrt{2}$, are called surds and have their own algebra in [[quadratics/surds]], and the proof that $\sqrt{2}$ is not a fraction is in [[sequences-and-proof/proof-by-contradiction]].

::: summary
- $a^n$ means $n$ factors of $a$ multiplied together; $a$ is the base and $n$ the index.
- Even powers are never negative; odd powers of negative numbers are negative.
- A positive number has two square roots, $\pm\sqrt{a}$; the symbol $\sqrt{a}$ means the positive one. Negative numbers have no square root.
- Every number has exactly one cube root, with the same sign: $\sqrt[3]{-27} = -3$.
- $\sqrt{ab} = \sqrt{a}\sqrt{b}$, but $\sqrt{a + b} \ne \sqrt{a} + \sqrt{b}$.
- From a prime factorisation, a square root halves every index and a cube root divides every index by $3$.
- Estimate a root by trapping it between perfect squares or cubes, then improving one decimal place at a time.
:::

## Exercises {#sec-exercises}

::: exercise {#exr-evaluate level=1}
Work out (a) $2^6$, (b) $(-3)^4$, (c) $(-4)^3$, (d) $0.2^2$, (e) $1.5^3$.
::: solution
(a) $2^6 = 64$.

(b) $(-3)^4 = 81$ (four negative factors, so positive).

(c) $(-4)^3 = -64$ (three negative factors, so negative).

(d) $0.2^2 = 0.04$.

(e) $1.5^3 = 1.5 \times 1.5 \times 1.5 = 2.25 \times 1.5 = 3.375$.
:::
:::

::: exercise {#exr-sqrt level=1 check="14"}
Find $\sqrt{196}$.
::: solution
$14^2 = 196$, so $\sqrt{196} = 14$.
:::
:::

::: exercise {#exr-cbrt level=1 check="-5"}
Find $\sqrt[3]{-125}$.
::: solution
$(-5)^3 = -125$, so $\sqrt[3]{-125} = -5$.
:::
:::

::: exercise {#exr-between level=2}
Between which two consecutive whole numbers does each lie? (a) $\sqrt{150}$, (b) $\sqrt[3]{200}$, (c) $\sqrt{8}$.
::: solution
(a) $12^2 = 144 < 150 < 169 = 13^2$, so between $12$ and $13$.

(b) $5^3 = 125 < 200 < 216 = 6^3$, so between $5$ and $6$.

(c) $2^2 = 4 < 8 < 9 = 3^2$, so between $2$ and $3$.
:::
:::

::: exercise {#exr-root-30 level=2 check="5.5"}
Use trial and improvement to find $\sqrt{30}$ correct to one decimal place. Show your trials.
::: solution
$5^2 = 25$ and $6^2 = 36$, so $\sqrt{30}$ is between $5$ and $6$. Then $5.4^2 = 29.16$ (too small) and $5.5^2 = 30.25$ (too big). Halfway: $5.45^2 = 29.7025$, too small. So $\sqrt{30}$ is between $5.45$ and $5.5$, and to one decimal place $\sqrt{30} \approx 5.5$.
:::
:::

::: exercise {#exr-fence level=2 check="34"}
A square garden has an area of $72.25$ m². How many metres of fencing are needed to go all the way round it?
::: solution
The side is $\sqrt{72.25}$. Since $8^2 = 64$ and $9^2 = 81$, try $8.5$: $8.5^2 = 72.25$. So the side is $8.5$ m and the perimeter is $4 \times 8.5 = 34$ m.
:::
:::

::: exercise {#exr-prime-root level=2 check="56"}
Write $3136$ as a product of primes and use it to find $\sqrt{3136}$.
::: solution
$3136 = 2 \times 1568 = 2^2 \times 784 = 2^3 \times 392 = 2^4 \times 196 = 2^6 \times 49 = 2^6 \times 7^2$.

Halving each index: $\sqrt{3136} = 2^3 \times 7 = 56$.
:::
:::

::: exercise {#exr-make-cube level=3 check="75"}
Find the smallest positive whole number $n$ such that $2^3 \times 3^5 \times 5 \times n$ is a cube number.
::: hint
In a cube number every index in the prime factorisation is a multiple of $3$.
:::
::: solution
A cube number has every index a multiple of $3$, because cubing multiplies every index by $3$. The index of $2$ is already $3$. The index of $3$ is $5$; the next multiple of $3$ is $6$, so we need one more $3$. The index of $5$ is $1$; we need two more $5$s. So $n = 3 \times 5^2 = 75$.

Check: $2^3 \times 3^6 \times 5^3 = (2 \times 3^2 \times 5)^3 = 90^3 = 729\,000$.
:::
:::

::: exercise {#exr-last-digit level=3}
Explain why no square number ends in the digit $2$, $3$, $7$ or $8$.
::: hint
The last digit of $n^2$ depends only on the last digit of $n$.
:::
::: solution
When you multiply two whole numbers, the last digit of the answer depends only on the last digits of the numbers (the other digits only affect the tens and beyond). So the last digit of $n^2$ is the last digit of $d^2$, where $d$ is the last digit of $n$. Squaring $d = 0, 1, \dots, 9$ gives

$$
0,\ 1,\ 4,\ 9,\ 16,\ 25,\ 36,\ 49,\ 64,\ 81,
$$

whose last digits are $0, 1, 4, 9, 6, 5, 6, 9, 4, 1$. The digits $2, 3, 7, 8$ never appear, so no square number ends in them. (So, for example, $5\,678$ cannot be a perfect square.)
:::
:::

::: exercise {#exr-root2 level=3}
Show that $1.41 < \sqrt{2} < 1.42$. Then explain why $\sqrt{2}$ is not exactly $1.414$.
::: hint
Square $1.41$, $1.42$ and $1.414$.
:::
::: solution
$1.41^2 = 1.9881 < 2$ and $1.42^2 = 2.0164 > 2$. Since squaring keeps the order of positive numbers (see the proof of [[#thm-square-roots]]), $1.41 < \sqrt{2} < 1.42$.

$1.414^2 = 1.999396$, which is not $2$, so $\sqrt{2} \neq 1.414$. In fact no decimal that stops can be $\sqrt{2}$: such a decimal ends in a non-zero last digit, and its square ends in the square of that digit (which is never $0$), so its square has *more* decimal places and cannot be the whole number $2$.
:::
:::
