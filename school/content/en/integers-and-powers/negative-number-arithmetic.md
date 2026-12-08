At six in the morning the thermometer outside reads $-4\,^\circ\text{C}$. By lunchtime it is $7$ degrees warmer. What does it read now? A lift starts on floor $3$ and goes down $5$ floors: where is it? A bank account holds $-£20$ (an overdraft) and a bill of $£35$ is paid from it: what is the balance?

You already know how to read negative numbers on a thermometer or a number line. In this lesson we learn to **calculate** with them — to add, subtract, multiply and divide — and, just as importantly, to see *why* the rules are what they are. The famous rule "a negative times a negative is a positive" is not a convention someone made up; it is the only rule that keeps the ordinary laws of arithmetic working.

## Integers and the number line {#sec-integers}

::: definition Integers {#def-integer}
The **integers** are the whole numbers together with their negatives and zero:

$$
\dots,\ -3,\ -2,\ -1,\ 0,\ 1,\ 2,\ 3,\ \dots
$$

Numbers greater than $0$ are **positive**, numbers less than $0$ are **negative**, and $0$ itself is neither. The set of all integers is written $\Z$.
:::

On a horizontal number line the positive numbers lie to the right of $0$ and the negative numbers to the left. A number is **greater** than another if it lies further to the right. So $-2 > -5$, even though $5$ is bigger than $2$: being $2$ degrees below zero is warmer than being $5$ degrees below.

::: definition Opposite of a number {#def-opposite}
The **opposite** of a number $a$, written $-a$, is the number the same distance from $0$ on the other side. A number and its opposite add to zero:

$$
a + (-a) = 0.
$$ {#eq-opposite}

The distance of $a$ from $0$, ignoring the side, is its **absolute value** $\abs{a}$. For example $\abs{-6} = 6$ and $\abs{6} = 6$.
:::

The opposite of $5$ is $-5$, and the opposite of $-5$ is $5$, so $-(-5) = 5$. Taking the opposite twice brings you back where you started — a reflection in $0$ done twice.

::: quiz
Which list is in order from smallest to largest?
- [ ] $-1,\ -3,\ 0,\ 2,\ -7$
- [ ] $-1,\ -3,\ -7,\ 0,\ 2$
- [x] $-7,\ -3,\ -1,\ 0,\ 2$
- [ ] $0,\ -1,\ 2,\ -3,\ -7$
::: solution
On the number line $-7$ is furthest left, then $-3$, then $-1$, then $0$, then $2$. Among negative numbers, the one with the larger absolute value is the *smaller* number.
:::
:::

## Adding and subtracting {#sec-add-sub}

Think of adding as a move along the number line. Adding a positive number moves you to the right; adding a negative number moves you to the left. Subtracting is the reverse move.

Starting at $-4$ and moving $7$ to the right lands on $3$: so $-4 + 7 = 3$, and the thermometer at lunchtime reads $3\,^\circ\text{C}$. The lift starts at $3$ and moves $5$ down: $3 - 5 = -2$, two floors below ground.

The surprising cases are adding a negative number and subtracting a negative number. Look at the pattern in this list of subtractions:

$$
\begin{aligned}
5 - 3 &= 2\\
5 - 2 &= 3\\
5 - 1 &= 4\\
5 - 0 &= 5\\
5 - (-1) &= \ ?
\end{aligned}
$$

Each time the number being subtracted goes down by $1$, the answer goes up by $1$. To keep the pattern going, $5 - (-1)$ must be $6$, which is $5 + 1$. Taking away a negative number has the same effect as adding the positive one.

::: widget sequence
a: 5 - (4 - n)
N: 9
start: 1
caption: The terms are $5 - 3,\ 5 - 2,\ 5 - 1,\ 5 - 0,\ 5 - (-1),\ \dots$ — the number subtracted is $4 - n$. Each step subtracts one less, so the answer climbs by $1$. Hover over the terms from $n = 5$ onwards: subtracting $-1, -2, -3, \dots$ gives $6, 7, 8, \dots$
:::

::: theorem Adding and subtracting negative numbers {#thm-add-sub}
For any numbers $a$ and $b$:

$$
a + (-b) = a - b \qquad\text{and}\qquad a - (-b) = a + b.
$$ {#eq-add-sub}

In words: adding a negative is the same as subtracting its opposite, and subtracting a negative is the same as adding its opposite.
:::

::: proof
Subtraction is defined by: $a - c$ is the number you must add to $c$ to get $a$.

For the first rule, add $b$ to $a + (-b)$: we get $a + (-b) + b = a + 0 = a$, using [[#eq-opposite]]. So $a + (-b)$ is the number that gives $a$ when $b$ is added to it — which is exactly $a - b$.

For the second rule, we need the number that gives $a$ when $-b$ is added to it. Try $a + b$: $(a + b) + (-b) = a + 0 = a$. So $a - (-b) = a + b$.
:::

::: intuition Debts
Think of a negative number as a debt. Adding a debt of $£3$ to your money makes you $£3$ poorer, the same as spending $£3$: $a + (-3) = a - 3$. Taking away a debt of $£3$ — someone cancels what you owe — makes you $£3$ richer: $a - (-3) = a + 3$.
:::

::: example Temperatures {#ex-temperature}
(a) The temperature is $-9\,^\circ\text{C}$ and rises by $4$ degrees. What is the new temperature?

(b) What is the difference between $6\,^\circ\text{C}$ and $-11\,^\circ\text{C}$?
::: solution
(a) Rising by $4$ means adding $4$: $-9 + 4$. Start at $-9$ and move $4$ to the right: $-8, -7, -6, -5$. The new temperature is $-5\,^\circ\text{C}$.

(b) The difference is the larger value minus the smaller one:

$$
6 - (-11) = 6 + 11 = 17.
$$

On the number line, $-11$ to $0$ is $11$ steps and $0$ to $6$ is $6$ steps, $17$ in all. The difference is $17$ degrees.
:::
:::

::: example Mixed additions and subtractions {#ex-add-sub}
Work out (a) $-8 + (-5)$, (b) $-3 - 9$, (c) $-12 - (-15)$, (d) $4 + (-10) - (-2)$.
::: solution
Rewrite each "$+(-)$" as "$-$" and each "$-(-)$" as "$+$", then move along the number line.

(a) $-8 + (-5) = -8 - 5 = -13$ (start at $-8$, move $5$ left).

(b) $-3 - 9 = -12$ (start at $-3$, move $9$ left).

(c) $-12 - (-15) = -12 + 15 = 3$ (start at $-12$, move $15$ right, passing $0$ after $12$ steps).

(d) $4 + (-10) - (-2) = 4 - 10 + 2 = -6 + 2 = -4$.
:::
:::

::: warning Two different minus signs
The sign "$-$" does two jobs: in $7 - 3$ it means *subtract*, and in $-3$ it means *negative*. Writing brackets, as in $7 - (-3)$, keeps them apart. A common slip is to read $7 - (-3)$ as $7 - 3 = 4$, ignoring the second sign. The correct answer is $7 + 3 = 10$.
:::

## Multiplying {#sec-multiply}

Multiplying a negative number by a positive whole number is repeated addition:

$$
3 \times (-4) = (-4) + (-4) + (-4) = -12.
$$

Three debts of $£4$ are a debt of $£12$. Because multiplication can be done in either order, $(-4) \times 3 = -12$ as well.

What about $(-3) \times (-4)$? Repeated addition does not help — we cannot add something "minus three times". Look at another pattern instead:

$$
\begin{aligned}
(-3) \times 2 &= -6\\
(-3) \times 1 &= -3\\
(-3) \times 0 &= 0\\
(-3) \times (-1) &= \ ?\\
(-3) \times (-2) &= \ ?
\end{aligned}
$$

Each time the second number goes down by $1$, the answer goes *up* by $3$. Continuing the pattern, $(-3) \times (-1) = 3$ and $(-3) \times (-2) = 6$. A negative times a negative comes out positive.

::: theorem Signs in multiplication {#thm-multiply}
For any numbers $a$ and $b$:

$$
(-a) \times b = -(a \times b), \qquad a \times (-b) = -(a\times b), \qquad (-a) \times (-b) = a \times b.
$$ {#eq-signs}

So when two numbers are multiplied, the answer is positive if their signs are the same and negative if their signs are different.
:::

A pattern makes the rule believable; a proof shows it must be true. The proof uses only facts we already trust: anything times $0$ is $0$, a number plus its opposite is $0$, and the **distributive law** $x \times (y + z) = x \times y + x \times z$.

::: proof
*First rule.* By the distributive law and [[#eq-opposite]],

$$
a \times b + (-a)\times b = \bigl(a + (-a)\bigr) \times b = 0 \times b = 0.
$$

So $(-a) \times b$ is the number that adds to $a \times b$ to give $0$: it is the opposite of $a\times b$, that is $-(a \times b)$. The second rule follows in the same way (or by swapping the order of multiplication).

*Third rule.* Again by the distributive law,

$$
(-a)\times b + (-a)\times(-b) = (-a) \times \bigl(b + (-b)\bigr) = (-a) \times 0 = 0.
$$

So $(-a) \times (-b)$ is the opposite of $(-a)\times b$. By the first rule $(-a) \times b = -(a\times b)$, and the opposite of $-(a\times b)$ is $a \times b$. Hence $(-a) \times (-b) = a \times b$.
:::

If we decided that $(-3) \times (-4)$ should be $-12$, the distributive law would break: $(-3)\times\bigl(4 + (-4)\bigr)$ is $(-3) \times 0 = 0$, but it would also equal $(-12) + (-12) = -24$. Keeping arithmetic consistent forces the rule.

::: widget plot
f: a*x
sliders: a=2:-3:3:1
x: -5, 5
y: -12, 12
caption: The line shows $y = a \times x$. With $a = 2$, positive $x$ give positive $y$ and negative $x$ give negative $y$. Drag $a$ to a negative value such as $-2$: the line flips, so now *negative* $x$ give *positive* $y$ — multiplying by a negative number reflects the number line in $0$.
:::

::: example Products {#ex-multiply}
Work out (a) $-7 \times 6$, (b) $-8 \times (-5)$, (c) $(-2) \times (-3) \times (-5)$, (d) $(-1)^4$.
::: solution
(a) Different signs, so negative: $-7 \times 6 = -42$.

(b) Same signs, so positive: $-8 \times (-5) = 40$.

(c) Work from the left: $(-2) \times (-3) = 6$, then $6 \times (-5) = -30$.

(d) $(-1)^4 = (-1)\times(-1)\times(-1)\times(-1)$. Pair them up: $\bigl((-1)\times(-1)\bigr)\times\bigl((-1)\times(-1)\bigr) = 1 \times 1 = 1$.
:::
:::

Example (c) shows a useful counting rule: a product of several non-zero numbers is negative exactly when it has an **odd** number of negative factors, because the negatives cancel in pairs.

::: quiz
What is the sign of $(-4) \times 3 \times (-2) \times (-1) \times 5$?
- [ ] Positive
- [x] Negative
- [ ] It depends on the order of multiplication
::: solution
There are three negative factors: $-4$, $-2$ and $-1$. Two of them pair up to make a positive, and the third leaves the product negative. (The value is $-120$.) The order never matters in multiplication.
:::
:::

## Dividing {#sec-divide}

Division undoes multiplication: $a \div b$ is the number that, multiplied by $b$, gives $a$. So every division fact comes from a multiplication fact.

::: theorem Signs in division {#thm-divide}
For any numbers $a$ and $b$ with $b \neq 0$:

$$
(-a) \div b = -(a \div b), \qquad a \div (-b) = -(a\div b), \qquad (-a) \div (-b) = a \div b.
$$

As with multiplication: same signs give a positive answer, different signs a negative one.
:::

::: proof
Let $q = a \div b$, so that $q \times b = a$.

By [[#thm-multiply]], $(-q) \times b = -(q\times b) = -a$, so $(-a) \div b = -q$.

Also $(-q) \times (-b) = q \times b = a$, so $a \div (-b) = -q$.

Finally $q \times (-b) = -(q \times b) = -a$, so $(-a) \div (-b) = q$.
:::

::: example Quotients {#ex-divide}
Work out (a) $-36 \div 9$, (b) $45 \div (-5)$, (c) $-56 \div (-8)$, (d) $\dfrac{-3 \times 8}{-6}$.
::: solution
(a) Different signs: $-36 \div 9 = -4$. Check: $-4 \times 9 = -36$.

(b) Different signs: $45 \div (-5) = -9$. Check: $-9 \times (-5) = 45$.

(c) Same signs: $-56 \div (-8) = 7$. Check: $7 \times (-8) = -56$.

(d) The numerator is $-3 \times 8 = -24$, and $-24 \div (-6) = 4$.
:::
:::

## Order of operations and powers {#sec-order}

The order of operations is the same for negative numbers as for positive ones: brackets first, then powers, then multiplication and division from left to right, then addition and subtraction from left to right (see [[written-methods/order-of-operations]]).

Powers need special care. $(-3)^2$ means $(-3) \times (-3) = 9$. But $-3^2$ means "the opposite of $3^2$", because the power is done before the minus sign: $-3^2 = -9$.

::: warning $(-3)^2$ is not $-3^2$
Without brackets the power belongs only to the number next to it: $-3^2 = -(3^2) = -9$, while $(-3)^2 = 9$. Calculators follow this rule too: typing $-3$, then the square key, may give $-9$. If you mean "negative three, squared", use brackets.
:::

::: example Putting it together {#ex-mixed}
Work out (a) $-2 \times (5 - 9)$, (b) $(-4)^2 - 3 \times (-6)$, (c) $\dfrac{-20 + 2}{(-3)^2}$.
::: solution
(a) Brackets first: $5 - 9 = -4$. Then $-2 \times (-4) = 8$.

(b) Power first: $(-4)^2 = 16$. Then the multiplication: $3 \times (-6) = -18$. Finally $16 - (-18) = 16 + 18 = 34$.

(c) Numerator: $-20 + 2 = -18$. Denominator: $(-3)^2 = 9$. So the value is $-18 \div 9 = -2$.
:::
:::

::: quiz
What is $-2^4$?
- [ ] $16$
- [x] $-16$
- [ ] $-8$
- [ ] $8$
::: solution
The power comes before the minus sign: $2^4 = 16$, so $-2^4 = -16$. If the question had been $(-2)^4$, the answer would be $+16$, because there are four negative factors.
:::
:::

::: application Temperatures, money and heights
Negative numbers appear wherever a quantity is measured from a chosen zero: temperatures below freezing, bank balances in overdraft, heights below sea level (the shore of the Dead Sea is about $430$ metres below sea level), floors below ground, and times before an event in a countdown. The rules in this lesson let you calculate with all of these the same way.
:::

::: history Red rods and black rods
In ancient China, calculations were done with **counting rods** laid out on a board. *The Nine Chapters on the Mathematical Art* uses positive and negative numbers to solve systems of equations, and Liu Hui's commentary on it (written in $263$) explains that positive numbers were shown with red rods and negative numbers with black rods, with rules for adding and subtracting them. In India, Brahmagupta's *Brahmasphutasiddhanta* (628) stated rules for "fortunes" and "debts", including that the product of two debts is a fortune. In Europe, negative numbers were treated with suspicion for many centuries and were sometimes called "absurd" numbers; they were fully accepted only once the rules in this lesson were seen to be consistent.
:::

## Where this leads {#sec-leads}

The sign rules are used everywhere in algebra: when you expand $-2(x - 5) = -2x + 10$ in [[expressions-and-equations/expanding-brackets]], solve equations with negative solutions in [[expressions-and-equations/linear-equations]], or plot points with negative coordinates in [[sequences-and-graphs/coordinates-and-lines]]. Negative numbers also appear as indices: $10^{-3}$ in [[integers-and-powers/index-laws]] and [[integers-and-powers/standard-form]].

::: summary
- The integers are $\dots, -2, -1, 0, 1, 2, \dots$; on the number line, further right means greater.
- A number and its opposite add to zero: $a + (-a) = 0$.
- Adding a negative is subtracting: $a + (-b) = a - b$. Subtracting a negative is adding: $a - (-b) = a + b$.
- When multiplying or dividing two numbers, same signs give a positive answer and different signs a negative answer.
- A product of non-zero numbers is negative exactly when it has an odd number of negative factors.
- The sign rules are forced by the distributive law; they are not arbitrary.
- Powers come before the minus sign: $-3^2 = -9$ but $(-3)^2 = 9$.
:::

## Exercises {#sec-exercises}

::: exercise {#exr-temps level=1 check="-11"}
The temperature at midnight is $-3\,^\circ\text{C}$. By dawn it has fallen by $8$ degrees. What is the temperature at dawn, in $^\circ\text{C}$?
::: solution
Falling by $8$ means subtracting $8$: $-3 - 8 = -11$. The temperature at dawn is $-11\,^\circ\text{C}$.
:::
:::

::: exercise {#exr-add-sub level=1}
Work out (a) $-6 + 14$, (b) $-6 - 14$, (c) $6 - (-14)$, (d) $-6 - (-14)$.
::: solution
(a) $-6 + 14 = 8$.

(b) $-6 - 14 = -20$.

(c) $6 - (-14) = 6 + 14 = 20$.

(d) $-6 - (-14) = -6 + 14 = 8$.
:::
:::

::: exercise {#exr-mult-div level=1}
Work out (a) $-9 \times 4$, (b) $-7 \times (-7)$, (c) $-63 \div 9$, (d) $-48 \div (-12)$.
::: solution
(a) Different signs: $-36$.

(b) Same signs: $49$.

(c) Different signs: $-7$.

(d) Same signs: $4$.
:::
:::

::: exercise {#exr-mixed level=2 check="-23"}
Work out $5 \times (-3) - (-2)^3 - 16$.
::: solution
$(-2)^3 = (-2)\times(-2)\times(-2) = -8$ (three negative factors, so negative). Then

$$
5 \times (-3) - (-8) = -15 + 8 = -7.
$$

Finally $-7 - 16 = -23$.
:::
:::

::: exercise {#exr-fraction level=2 check="-5"}
Work out $\dfrac{(-4) \times (-6) - 4}{3 - 7}$.
::: solution
Numerator: $(-4)\times(-6) = 24$ and $24 - 4 = 20$. Denominator: $3 - 7 = -4$. So the value is $20 \div (-4) = -5$.
:::
:::

::: exercise {#exr-missing level=2}
Fill in the missing numbers: (a) $-8 + \square = -3$, (b) $\square - 7 = -10$, (c) $-6 \times \square = 42$, (d) $\square \div (-4) = 9$.
::: solution
(a) From $-8$ to $-3$ is $5$ to the right, so $\square = 5$.

(b) $\square = -10 + 7 = -3$. Check: $-3 - 7 = -10$.

(c) $42 \div (-6) = -7$, so $\square = -7$. Check: $-6 \times (-7) = 42$.

(d) $\square = 9 \times (-4) = -36$. Check: $-36 \div (-4) = 9$.
:::
:::

::: exercise {#exr-bank level=2 check="-55"}
A bank account has a balance of $-£20$. A bill of $£35$ is paid from it. What is the new balance, in pounds?
::: solution
Paying a bill subtracts: $-20 - 35 = -55$. The new balance is $-£55$, an overdraft of $£55$.
:::
:::

::: exercise {#exr-pairs level=3}
Two integers have a product of $-12$ and a sum of $1$. Find them. Then find two integers with product $-12$ and sum $-4$.
::: hint
The product is negative, so one number is positive and one is negative. List the factor pairs of $12$.
:::
::: solution
Since the product is negative, the signs are different. The factor pairs of $12$ are $1,12$; $2,6$; $3,4$. With one of each pair made negative, the possible sums are $\pm 11$, $\pm 4$, $\pm 1$.

Sum $1$: $4 + (-3) = 1$ and $4 \times (-3) = -12$. The numbers are $4$ and $-3$.

Sum $-4$: $2 + (-6) = -4$ and $2 \times (-6) = -12$. The numbers are $2$ and $-6$.

(Puzzles like this are exactly what you will do when you factorise quadratics such as $x^2 + x - 12 = (x + 4)(x - 3)$.)
:::
:::

::: exercise {#exr-signs level=3}
Without working out the value, decide whether $(-1) \times (-2) \times (-3) \times \dots \times (-10)$ is positive or negative. What about $(-1)^{2027}$? Explain.
::: hint
Count the negative factors.
:::
::: solution
The first product has ten negative factors. They pair up into five pairs, each pair giving a positive number, so the product is **positive**. (Its value is $1 \times 2 \times \dots \times 10 = 3\,628\,800$.)

$(-1)^{2027}$ has $2027$ factors of $-1$. Since $2027$ is odd, $2026$ of them pair up to make $1$ and one $-1$ is left over, so $(-1)^{2027} = -1$: **negative**.
:::
:::

::: exercise {#exr-proof level=3}
Use the distributive law to show that $(-1) \times a = -a$ for every number $a$. Then explain, using this fact, why $(-a)\times(-b) = a \times b$.
::: hint
Show that $a + (-1)\times a = 0$ by writing $a = 1 \times a$.
:::
::: solution
Write $a = 1 \times a$. By the distributive law

$$
a + (-1)\times a = 1 \times a + (-1) \times a = \bigl(1 + (-1)\bigr)\times a = 0 \times a = 0.
$$

So $(-1)\times a$ adds to $a$ to make $0$: it is the opposite of $a$, that is $-a$.

Now $(-a)\times(-b) = (-1)\times a \times (-1) \times b$. Multiplication can be done in any order, so this is $(-1)\times(-1) \times a \times b$. By the first part with $a = -1$, $(-1)\times(-1) = -(-1) = 1$. Hence $(-a)\times(-b) = a\times b$.
:::
:::
