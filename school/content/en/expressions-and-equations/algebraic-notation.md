A taxi company charges £3 to start a journey and £2 for every kilometre. A 5 km ride costs $3 + 2 \times 5 = 13$ pounds; a 12 km ride costs $3 + 2 \times 12 = 27$ pounds. Instead of doing one sum after another, we can describe every ride at once. If a ride is $d$ kilometres long, it costs

$$
3 + 2d \text{ pounds.}
$$

The letter $d$ is not a mystery number to be found. It is a place-holder: put in the length of any ride and out comes its price. Writing letters for numbers like this is the start of **algebra**. It lets us state rules that hold for every number, spot patterns, and — later in this course — find numbers we do not know yet.

You have already met letters and boxes for missing numbers in [[early-algebra/missing-numbers]] and rules written with letters in [[early-algebra/formulas-in-words]]. This lesson sets out the language properly: what an expression is, what its parts are called, how algebra is written, and how to put numbers into an expression.

## Variables and expressions {#sec-expressions}

::: definition Variable and expression {#def-expression}
A **variable** is a letter that stands for a number. An **algebraic expression** is a combination of numbers and variables joined by operations ($+$, $-$, $\times$, $\div$, powers and brackets). An expression does not contain an equals sign.
:::

So $3 + 2d$, $5x$, $a^2 - b$, $\frac{n+1}{2}$ and even $7$ on its own are expressions. They are like phrases in a sentence: "three more than twice $d$" has a value, but it does not *say* anything until we write it into a statement such as $3 + 2d = 13$.

Turning words into an expression is a matter of following the words carefully. If $n$ is a number, then

| in words | expression |
|---|---|
| five more than $n$ | $n + 5$ |
| five less than $n$ | $n - 5$ |
| $n$ less than five | $5 - n$ |
| three lots of $n$ | $3n$ |
| $n$ shared between four | $\dfrac{n}{4}$ |
| $n$ squared | $n^2$ |
| double $n$, then add one | $2n + 1$ |
| add one to $n$, then double | $2(n + 1)$ |

The last two rows show why the order of the words matters: $2n + 1$ and $2(n + 1)$ are different expressions. When $n = 4$ the first is $9$ and the second is $10$.

::: example Writing expressions from words {#ex-words}
Sam is $s$ years old. Write expressions for (a) Sam's age in $5$ years' time, (b) the age of Sam's mother, who is three times as old as Sam, (c) the age of Sam's sister, who is $4$ years younger than Sam, (d) the total age of all three.
::: solution
(a) In five years Sam will be $s + 5$.

(b) Three times as old: $3s$.

(c) Four years younger: $s - 4$.

(d) Add the three ages: $s + 3s + (s - 4)$. In [[expressions-and-equations/simplifying]] you will see that this can be written more neatly as $5s - 4$. Check with a number: if Sam is $10$, the ages are $10$, $30$ and $6$, a total of $46$, and $5 \times 10 - 4 = 46$. ✓
:::
:::

## Terms and coefficients {#sec-terms}

::: definition Term, coefficient and constant {#def-term}
The **terms** of an expression are the parts that are added or subtracted. Each term keeps the sign in front of it. A term that is a number times variables has a **coefficient**: the number in front. A term with no variable is called a **constant term**.
:::

Take the expression $4x^2 - 3x + 7$. Its terms are $4x^2$, $-3x$ and $+7$.

- In $4x^2$ the coefficient is $4$.
- In $-3x$ the coefficient is $-3$: the sign belongs to the term.
- $7$ is the constant term.

A term written without a number in front has coefficient $1$, because $x = 1x$. And $-y$ has coefficient $-1$.

::: quiz
What is the coefficient of $y$ in $8 - 5y + y^2$?
- [ ] $5$
- [x] $-5$
- [ ] $8$
- [ ] $1$
::: solution
The terms are $8$, $-5y$ and $+y^2$. The term containing $y$ (and not $y^2$) is $-5y$, so the coefficient is $-5$. The sign in front of a term belongs to it.
:::
:::

## How algebra is written {#sec-notation}

Algebra has a few writing habits that save space. They are conventions — agreements — not new mathematics, but everybody uses them, so you need to read and write them fluently.

::: definition Conventions of algebraic notation {#def-conventions}
1. The multiplication sign is left out: $3 \times a$ is written $3a$, and $a \times b$ is written $ab$.
2. The number is written first, then the letters, usually in alphabetical order: $b \times 4 \times a$ is $4ab$.
3. A coefficient of $1$ is not written: $1x$ is written $x$, and $-1x$ is written $-x$.
4. Repeated factors are written as powers: $a \times a$ is $a^2$ and $y \times y \times y$ is $y^3$.
5. Division is written as a fraction: $x \div 5$ is $\dfrac{x}{5}$.
:::

Convention 1 explains why we never write two numbers side by side to mean multiplication: $34$ means thirty-four, not $3 \times 4$. When two numbers are multiplied we still write the sign, or use brackets: $3 \times 4$ or $3(4)$.

::: warning $3a$ is not "thirty-something"
When $a = 5$, the term $3a$ means $3 \times 5 = 15$, not $35$. Likewise $2x^2$ means $2 \times x^2$: only the $x$ is squared. When $x = 3$, $2x^2 = 2 \times 9 = 18$, whereas $(2x)^2 = 6^2 = 36$. A power applies only to the thing directly in front of it, unless brackets say otherwise.
:::

The **order of operations** from [[written-methods/order-of-operations]] still holds: brackets first, then powers, then multiplication and division, then addition and subtraction. A fraction line acts like a bracket around its top and around its bottom: $\dfrac{a + b}{2}$ means $(a + b) \div 2$.

::: example Using the conventions {#ex-conventions}
Write each expression in the usual way: (a) $y \times 7$, (b) $m \times n \times 2$, (c) $p \times p \times 5$, (d) $(a + 3) \div 4$, (e) $1 \times x - 1 \times y$.
::: solution
(a) Number first: $7y$.

(b) $2mn$.

(c) $5 \times p \times p = 5p^2$.

(d) The whole of $a + 3$ is divided by $4$: $\dfrac{a + 3}{4}$.

(e) Coefficients of $1$ are left out: $x - y$.
:::
:::

## Substitution {#sec-substitution}

To find the value of an expression for particular numbers, we **substitute**: replace each letter by its number, and then calculate.

::: theorem Substituting safely {#thm-substitute}
To evaluate an expression, replace every copy of each variable by its value **in brackets**, then calculate using the order of operations. The value does not depend on how the expression is written, only on the numbers put in.
:::

::: proof
An algebraic expression is a short way of writing a calculation, and the conventions of [[#def-conventions]] only hide multiplication signs. Writing the value in brackets puts back exactly the calculation the expression stands for: $3a$ with $a = -2$ becomes $3 \times (-2)$, which is what $3a$ means. Brackets are needed because the value might be negative or a sum; without them, $a^2$ with $a = -2$ could be misread as $-2^2 = -4$, which squares only the $2$. With the bracket, $(-2)^2 = 4$, the true square of $-2$. Since the order of operations gives every calculation exactly one meaning, each expression has exactly one value for each choice of numbers.
:::

::: example Substituting positive numbers {#ex-substitute}
Find the value of each expression when $a = 4$, $b = 3$ and $c = 10$: (a) $5a - 2b$, (b) $a^2 + b^2$, (c) $\dfrac{c + a}{b + 4}$, (d) $2(c - a)^2$.
::: solution
(a) $5 \times 4 - 2 \times 3 = 20 - 6 = 14$.

(b) $4^2 + 3^2 = 16 + 9 = 25$.

(c) Top: $10 + 4 = 14$. Bottom: $3 + 4 = 7$. So the value is $\dfrac{14}{7} = 2$.

(d) Bracket first: $10 - 4 = 6$. Then the power: $6^2 = 36$. Then multiply: $2 \times 36 = 72$.
:::
:::

Negative numbers are where most substitution slips happen, so take care with signs and use the rules from [[integers-and-powers/negative-number-arithmetic]].

::: example Substituting negative numbers {#ex-negative}
Find the value of each expression when $x = -3$ and $y = 2$: (a) $4x + y$, (b) $x^2$, (c) $-x^2$, (d) $y - x$, (e) $3x^2 - 2xy$.
::: solution
(a) $4 \times (-3) + 2 = -12 + 2 = -10$.

(b) $(-3)^2 = (-3) \times (-3) = 9$.

(c) The power comes before the minus sign: $-x^2 = -(x^2) = -9$.

(d) $2 - (-3) = 2 + 3 = 5$.

(e) $3 \times (-3)^2 - 2 \times (-3) \times 2 = 3 \times 9 - (-12) = 27 + 12 = 39$.
:::
:::

::: warning Squaring a negative number
When $x = -3$, many people write $x^2 = -9$. But $x^2$ means $x \times x = (-3) \times (-3) = +9$. On a calculator, typing `-3²` gives $-9$ because the calculator squares the $3$ first; type `(-3)²` instead. Putting every substituted value in brackets avoids this mistake completely.
:::

::: quiz
What is the value of $2p^2 - p$ when $p = -1$?
- [ ] $-3$
- [ ] $-1$
- [ ] $1$
- [x] $3$
::: solution
$2 \times (-1)^2 - (-1) = 2 \times 1 + 1 = 3$.
:::
:::

The figure below graphs the expression $ax + b$. Each choice of $x$ is one substitution; the graph shows all of them at once.

::: widget plot
f: a*x + b
sliders: a=2:-3:3:1; b=3:-5:5:1
x: -5, 5
y: -12, 12
points: 0,3; 1,5; 2,7
caption: The line shows the value of $ax + b$ for every $x$. With $a = 2$ and $b = 3$ it is the taxi fare $2x + 3$: the dots show the values $3$, $5$, $7$ for $x = 0, 1, 2$. Change $a$ and $b$ and read off a few values; check them by substituting. What does $b$ tell you about the value when $x = 0$?
:::

## Expressions that are always equal {#sec-identities}

Two expressions are **equivalent** when they give the same value for every number substituted. For example $s + 3s + (s - 4)$ and $5s - 4$ from [[#ex-words]] are equivalent. Substitution is a quick way to test a claim: if two expressions disagree for even one number, they are not equivalent.

::: example Testing with numbers {#ex-test}
Is $(a + b)^2$ equivalent to $a^2 + b^2$?
::: solution
Try $a = 1$ and $b = 2$: $(1 + 2)^2 = 9$ but $1^2 + 2^2 = 5$. They disagree, so the expressions are **not** equivalent. One counter-example is enough. (You will see what $(a + b)^2$ really equals in [[expressions-and-equations/expanding-brackets]].)

Notice that agreeing for one number proves nothing: with $a = 0$, $b = 5$ both give $25$. To show that two expressions are equivalent we need a reason that works for every number, which is what the rules of the next chapters provide.
:::
:::

::: application Spreadsheets
A spreadsheet formula such as `=3+2*B2` is an algebraic expression in which the cell name `B2` plays the part of the variable. Copy the formula down a column and it is substituted with the value in each row — exactly the job of [[#thm-substitute]], done thousands of times a second. Spreadsheets also follow the order of operations, which is why `=3+2*B2` and `=(3+2)*B2` give different answers.
:::

::: history From words to symbols
For most of its history, algebra was written in words. Al-Khwarizmi's book on restoring and balancing, written in Baghdad in about $820$, states its problems and methods entirely in sentences, with no symbols even for numbers. In $1591$ François Viète had the idea of using letters for known as well as unknown quantities — vowels for unknowns, consonants for knowns — so that one calculation could solve a whole family of problems. René Descartes' *La Géométrie* of $1637$ settled the habit we still follow: $x$, $y$, $z$ for unknowns, $a$, $b$, $c$ for known numbers, and small raised numbers for powers.
:::

## Where this leads {#sec-leads}

The next chapter, [[expressions-and-equations/simplifying]], shows how to rewrite an expression in a shorter equivalent form; then [[expressions-and-equations/expanding-brackets]] and [[expressions-and-equations/factorising]] deal with brackets. Expressions become equations in [[expressions-and-equations/linear-equations]], and rules such as the taxi fare become formulae in [[expressions-and-equations/formulae]]. Expressions in $n$ that give the terms of a sequence appear in [[sequences-and-graphs/sequences]].

::: summary
- A variable is a letter standing for a number; an expression combines numbers and variables with operations, and has no equals sign.
- Terms are the parts added or subtracted, each with its sign; the coefficient is the number in front of the variables; a term with no variable is a constant.
- Conventions: leave out $\times$, number first, no coefficient $1$, powers for repeated factors, fractions for division.
- A power applies only to what is directly in front of it: $2x^2 = 2 \times x^2$, $-x^2 = -(x^2)$.
- To substitute, put each value in brackets and follow the order of operations.
- Two expressions are equivalent if they agree for every value; one disagreement proves they are not.
:::

## Exercises {#sec-exercises}

::: exercise {#exr-words level=1}
Let $n$ be a number. Write an expression for (a) $7$ more than $n$, (b) $n$ multiplied by $6$, (c) $n$ subtracted from $20$, (d) half of $n$, then add $3$.
::: solution
(a) $n + 7$. (b) $6n$. (c) $20 - n$. (d) $\dfrac{n}{2} + 3$.
:::
:::

::: exercise {#exr-terms level=1}
For the expression $6a^2 - a + 9 - 2b$, list the terms and give the coefficient of $a$, the coefficient of $b$ and the constant term.
::: solution
The terms are $6a^2$, $-a$, $+9$ and $-2b$. The coefficient of $a$ is $-1$ (because $-a = -1a$), the coefficient of $b$ is $-2$, and the constant term is $9$.
:::
:::

::: exercise {#exr-sub1 level=1 check="22"}
Find the value of $5m + 2n$ when $m = 4$ and $n = 1$.
::: solution
$5 \times 4 + 2 \times 1 = 20 + 2 = 22$.
:::
:::


::: exercise {#exr-sub2 level=2 check="21"}
Find the value of $x^2 - 4x$ when $x = -3$.
::: solution
Put $-3$ in brackets: $(-3)^2 - 4 \times (-3) = 9 - (-12) = 9 + 12 = 21$.
:::
:::

::: exercise {#exr-fraction level=2 check="-5/4"}
Find the value of $\dfrac{a^2 + b}{a - b}$ when $a = -2$ and $b = 6$. Give your answer as a fraction.
::: solution
Top: $(-2)^2 + 6 = 4 + 6 = 10$. Bottom: $-2 - 6 = -8$. So the value is $\dfrac{10}{-8} = -\dfrac{5}{4}$.
:::
:::

::: exercise {#exr-perimeter level=2 check="23"}
A rectangle is $l$ cm long and $w$ cm wide. Write an expression for its perimeter, and find the perimeter when $l = 7.5$ and $w = 4$.
::: solution
Going round the rectangle: $l + w + l + w = 2l + 2w$ cm. With $l = 7.5$ and $w = 4$: $2 \times 7.5 + 2 \times 4 = 15 + 8 = 23$ cm.
:::
:::

::: exercise {#exr-tickets level=2 check="19"}
At a zoo an adult ticket costs £$a$ and a child ticket costs £$c$. Write an expression for the change from £50 when two adults and three children buy tickets. Find the change when $a = 8$ and $c = 5$.
::: solution
The tickets cost $2a + 3c$ pounds, so the change is $50 - (2a + 3c) = 50 - 2a - 3c$ pounds. With $a = 8$ and $c = 5$: $50 - 16 - 15 = 19$, so the change is £19.
:::
:::

::: exercise {#exr-prime level=3 check="1681"}
Priya notices that $n^2 + n + 41$ is a prime number for $n = 0, 1, 2, 3, 4, 5$ and claims that it is prime for every whole number $n$. Show that she is wrong by substituting $n = 40$: what number do you get?
::: hint
Write $40^2 + 40$ as $40 \times 41$.
:::
::: solution
$40^2 + 40 + 41 = 1600 + 40 + 41 = 1681$. And $1681 = 41 \times 41 = 41^2$, which is not prime. (To see this without long multiplication: $40^2 + 40 = 40 \times 41$, so $40^2 + 40 + 41 = 40 \times 41 + 41 = 41 \times 41$.)

So one value of $n$ breaks the claim, even though it works for many small values — in fact the expression gives primes for every $n$ from $0$ to $39$. Checking examples can never prove a rule for all numbers; it can only disprove one.
:::
:::

::: exercise {#exr-even level=3}
(a) Explain why $3n + 3$ is a multiple of $3$ for every whole number $n$.
(b) Substitute $n = 1, 2, 3, 4, 5$ into $n^2 + n$. What do you notice? Explain why this always happens.
::: hint
For (b), write $n^2 + n$ as $n \times (n + 1)$.
:::
::: solution
(a) $3n + 3$ is three lots of $n$ plus three lots of $1$, which is three lots of $n + 1$: $3n + 3 = 3(n + 1)$. Since $n + 1$ is a whole number, $3n + 3$ is a multiple of $3$.

(b) The values are $2, 6, 12, 20, 30$: all even. The reason: $n^2 + n = n \times n + n \times 1 = n(n + 1)$, the product of two consecutive whole numbers. Of any two consecutive whole numbers, one is even, and an even number times any whole number is even. So $n^2 + n$ is always even.
:::
:::

::: exercise {#exr-order level=3}
Using $x$ once, the numbers $3$ and $2$ once each, and any of the operations $+$, $\times$ and brackets, how many expressions can you make that are not equivalent to each other? Find two of them that are equal when $x = 1$ but not equivalent.
::: hint
Try forms such as $3x + 2$, $3(x + 2)$, $2x + 3$, $2(x + 3)$, $x + 3 + 2$, $3 \times 2 \times x$, $(x + 2) \times 3$ … and substitute $x = 1$ into each.
:::
::: solution
Using each of $x$, $3$, $2$ once with $+$ and $\times$, the different (non-equivalent) expressions are
$x + 5$ (that is, $x + 3 + 2$), $6x$, $3x + 2$, $2x + 3$, $3(x + 2) = 3x + 6$, $2(x + 3) = 2x + 6$, $x + 6$ (that is, $x + 3 \times 2$) and $5x$ (that is, $(3 + 2)x$): eight in all.

At $x = 1$ their values are $6, 6, 5, 5, 9, 8, 7, 5$. So for example $x + 5$ and $6x$ are both $6$ when $x = 1$, but at $x = 2$ they give $7$ and $12$, so they are not equivalent. Likewise $3x + 2$, $2x + 3$ and $5x$ all give $5$ at $x = 1$ but differ at $x = 2$ ($8$, $7$, $10$).
:::
:::
