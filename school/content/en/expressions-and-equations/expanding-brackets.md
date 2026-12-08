How would you work out $7 \times 23$ in your head? Most people split the $23$: seven twenties are $140$, seven threes are $21$, and $140 + 21 = 161$. Without noticing, they have used one of the most important rules in algebra:

$$
7 \times (20 + 3) = 7 \times 20 + 7 \times 3.
$$

With letters instead of numbers, the same idea turns $7(x + 3)$ into $7x + 21$. Rewriting a product of brackets as a sum of terms is called **expanding** (or multiplying out) the brackets. In this lesson you will expand a single bracket, then the product of two brackets, and meet two special products that are worth knowing by heart. Each rule is shown to be true with a picture of areas and with the distributive law.

You will need to collect like terms, from [[expressions-and-equations/simplifying]], and the rules for multiplying negative numbers from [[integers-and-powers/negative-number-arithmetic]].

## One bracket {#sec-single}

::: definition Expanding {#def-expand}
To **expand** an expression means to rewrite it without brackets, by multiplying each term inside a bracket by the factor outside. The result is an equivalent expression.
:::

The rule that allows this is the distributive law. It says that multiplication *distributes* over addition: a number multiplying a sum multiplies every part of the sum.

::: theorem Distributive law {#thm-distributive}
For all numbers $a$, $b$ and $c$,

$$
a(b + c) = ab + ac \qquad\text{and}\qquad a(b - c) = ab - ac.
$$ {#eq-distributive}
:::

::: proof
For positive numbers, think of a rectangle of height $a$ and width $b + c$. Its area is $a(b + c)$. A vertical line splits it into two rectangles, of width $b$ and width $c$, with areas $ab$ and $ac$. The pieces make up the whole, so $a(b + c) = ab + ac$.

When $a$ is a whole number there is a second reason: $a(b + c)$ is $a$ copies of $b + c$ added together, which is $a$ copies of $b$ plus $a$ copies of $c$. The distributive law is one of the basic rules of arithmetic, and it holds for all numbers, positive or negative. The form with subtraction follows by writing $b - c$ as $b + (-c)$: $a(b + (-c)) = ab + a(-c) = ab - ac$.
:::

::: widget array
rows: 7
cols: 6
split: 5
caption: The array shows $7 \times 6$ dots. The split line cuts it into $5 \times 6$ and $2 \times 6$, so $7 \times 6 = 5 \times 6 + 2 \times 6$, that is, $(5 + 2) \times 6 = 5 \times 6 + 2 \times 6$. Move the split line and change the rows and columns: the total never changes. This is the distributive law.
:::

::: example Expanding a single bracket {#ex-single}
Expand (a) $4(x + 5)$, (b) $3(2a - 7)$, (c) $x(x + 9)$, (d) $2p(3p - q + 4)$.
::: solution
Multiply every term inside the bracket by the term outside.

(a) $4 \times x + 4 \times 5 = 4x + 20$.

(b) $3 \times 2a - 3 \times 7 = 6a - 21$.

(c) $x \times x + x \times 9 = x^2 + 9x$.

(d) There are three terms inside: $2p \times 3p - 2p \times q + 2p \times 4 = 6p^2 - 2pq + 8p$.
:::
:::

A negative number in front of a bracket multiplies every term inside, and so changes every sign.

::: example A negative factor outside {#ex-negative}
Expand (a) $-3(x + 4)$, (b) $-2(5 - y)$, (c) $-(a - 6)$.
::: solution
(a) $(-3) \times x + (-3) \times 4 = -3x - 12$.

(b) $(-2) \times 5 + (-2) \times (-y) = -10 + 2y$, usually written $2y - 10$.

(c) $-(a - 6)$ means $-1 \times (a - 6) = -a + 6$, or $6 - a$.
:::
:::

::: warning Multiply every term
A common slip is to multiply only the first term: $3(x + 4) = 3x + 4$ is **wrong**. With $x = 1$, $3(1 + 4) = 15$ but $3 + 4 = 7$. Equally, a minus sign in front of a bracket applies to *every* term: $-(x - 5) = -x + 5$, not $-x - 5$.
:::

A very common task is to expand several brackets and then collect like terms.

::: example Expand and simplify {#ex-simplify}
Expand and simplify (a) $3(2x + 1) + 4(x - 2)$, (b) $5(a + 3) - 2(a - 4)$.
::: solution
(a) $6x + 3 + 4x - 8 = 10x - 5$.

(b) Take care with the second bracket: $-2 \times a = -2a$ and $-2 \times (-4) = +8$. So

$$
5a + 15 - 2a + 8 = 3a + 23.
$$

Check with $a = 1$: the original is $5 \times 4 - 2 \times (-3) = 20 + 6 = 26$, and $3 + 23 = 26$. ✓
:::
:::

::: quiz
Which is the expansion of $-4(2x - 3)$?
- [ ] $-8x - 12$
- [x] $-8x + 12$
- [ ] $-8x - 3$
- [ ] $8x - 12$
::: solution
$(-4) \times 2x = -8x$ and $(-4) \times (-3) = +12$. So $-4(2x - 3) = -8x + 12$.
:::
:::

## Two brackets {#sec-double}

To expand $(x + 3)(x + 5)$, use the distributive law twice. First treat $(x + 5)$ as a single number multiplied by the sum $x + 3$:

$$
(x + 3)(x + 5) = x(x + 5) + 3(x + 5).
$$

Then expand each single bracket:

$$
x^2 + 5x + 3x + 15 = x^2 + 8x + 15.
$$

::: theorem Product of two brackets {#thm-two-brackets}
For all numbers $a$, $b$, $c$ and $d$,

$$
(a + b)(c + d) = ac + ad + bc + bd.
$$ {#eq-two}

Every term in the first bracket multiplies every term in the second, giving $2 \times 2 = 4$ products.
:::

::: proof
By the distributive law, with $(c + d)$ playing the part of the factor outside,

$$
(a + b)(c + d) = a(c + d) + b(c + d).
$$

Applying the distributive law again to each part gives $ac + ad + bc + bd$.

For positive numbers there is also an area picture. A rectangle of width $a + b$ and height $c + d$ is cut into four smaller rectangles with areas $ac$, $ad$, $bc$ and $bd$. Together they make the whole rectangle, of area $(a + b)(c + d)$.
:::

::: intuition Why four products?
Each term of the first bracket has to meet each term of the second, like every player in one team shaking hands with every player in the other. With two players in each team there are four handshakes. In the area picture, the four handshakes are the four smaller rectangles; missing a product means missing a piece of the rectangle, and the area comes out too small.
:::

The four products can be organised in a **grid**, which keeps track of every one:

| $\times$ | $x$ | $+3$ |
|---|---|---|
| $x$ | $x^2$ | $3x$ |
| $+5$ | $5x$ | $15$ |

The entries add to $x^2 + 3x + 5x + 15 = x^2 + 8x + 15$. Some people remember the four products as **FOIL**: First, Outside, Inside, Last. Whatever method you use, the important thing is to get all four products, each with the correct sign.

::: example Expanding two brackets {#ex-double}
Expand and simplify (a) $(x + 2)(x + 7)$, (b) $(y - 4)(y + 3)$, (c) $(2a - 1)(3a - 5)$.
::: solution
(a) $x^2 + 7x + 2x + 14 = x^2 + 9x + 14$.

(b) $y \times y = y^2$, $y \times 3 = 3y$, $(-4) \times y = -4y$, $(-4) \times 3 = -12$. Total: $y^2 + 3y - 4y - 12 = y^2 - y - 12$.

(c) $2a \times 3a = 6a^2$, $2a \times (-5) = -10a$, $(-1) \times 3a = -3a$, $(-1) \times (-5) = +5$. Total: $6a^2 - 13a + 5$.

Check (c) with $a = 2$: the original is $(4 - 1)(6 - 5) = 3 \times 1 = 3$, and $6 \times 4 - 26 + 5 = 3$. ✓
:::
:::

When both brackets have the form $(x + p)$ and $(x + q)$, the result has a neat pattern: $(x + p)(x + q) = x^2 + (p + q)x + pq$. The coefficient of $x$ is the **sum** of the two numbers, and the constant is their **product**. This pattern is the key to factorising quadratics later on.

::: widget plot
f: (x + p)*(x + q); x^2 + (p + q)*x + p*q
sliders: p=3:-5:5:1; q=-2:-5:5:1
x: -8, 8
y: -15, 25
labels: $(x+p)(x+q)$; $x^2 + (p+q)x + pq$
caption: The two graphs are always the same curve, whatever $p$ and $q$ you choose, because the expressions are equivalent. Notice where the curve crosses the $x$-axis: at $x = -p$ and $x = -q$, where one of the brackets is zero.
:::

## Two special products {#sec-special}

Two products come up so often that they are worth knowing by heart. Both are special cases of [[#thm-two-brackets]], so you could always work them out from scratch; but recognising them saves time, and — more importantly — lets you spot them when they appear in disguise, for example inside a factorising problem or a mental calculation.

::: intuition The square of a sum as a picture
Draw a square of side $a + b$ and cut each side into a piece of length $a$ and a piece of length $b$. The square falls apart into four pieces: a square of side $a$, a square of side $b$, and two rectangles, each $a$ by $b$. So the area $(a + b)^2$ is made of $a^2$, $b^2$ and *two* copies of $ab$. The two rectangles are exactly the "middle term" $2ab$ that people forget when they write $(a + b)^2 = a^2 + b^2$ — in the picture you can see that without them, two whole corners of the square would be missing.
:::

::: theorem Perfect squares and the difference of two squares {#thm-special}
For all numbers $a$ and $b$,

$$
(a + b)^2 = a^2 + 2ab + b^2, \qquad (a - b)^2 = a^2 - 2ab + b^2,
$$ {#eq-squares}

$$
(a + b)(a - b) = a^2 - b^2.
$$ {#eq-dots}
:::

::: proof
Use [[#thm-two-brackets]] in each case.

$(a + b)^2 = (a + b)(a + b) = a^2 + ab + ba + b^2 = a^2 + 2ab + b^2$, since $ba = ab$.

$(a - b)^2 = (a - b)(a - b) = a^2 - ab - ba + b^2 = a^2 - 2ab + b^2$, since $(-b) \times (-b) = b^2$.

$(a + b)(a - b) = a^2 - ab + ba - b^2 = a^2 - b^2$: the two middle terms cancel.
:::

::: warning $(x + 3)^2$ is not $x^2 + 9$
Squaring a bracket does not square each term separately. $(x + 3)^2 = (x + 3)(x + 3) = x^2 + 6x + 9$; the middle term $6x$ is easy to forget. Test with $x = 1$: $(1 + 3)^2 = 16$, while $1 + 9 = 10$.
:::

::: example Using the special products {#ex-special}
Expand (a) $(x + 5)^2$, (b) $(3y - 2)^2$, (c) $(m + 6)(m - 6)$, (d) $(2a + 3b)(2a - 3b)$.
::: solution
(a) $x^2 + 2 \times x \times 5 + 25 = x^2 + 10x + 25$.

(b) With $a = 3y$ and $b = 2$: $(3y)^2 - 2 \times 3y \times 2 + 2^2 = 9y^2 - 12y + 4$.

(c) Difference of two squares: $m^2 - 36$.

(d) $(2a)^2 - (3b)^2 = 4a^2 - 9b^2$.
:::
:::

::: quiz
What is $(x - 7)^2$?
- [ ] $x^2 - 49$
- [ ] $x^2 + 49$
- [ ] $x^2 - 7x + 49$
- [x] $x^2 - 14x + 49$
::: solution
$(x - 7)(x - 7) = x^2 - 7x - 7x + 49 = x^2 - 14x + 49$. The middle term is $2 \times x \times (-7) = -14x$, and the last term is $(-7)^2 = +49$.
:::
:::

::: application Mental arithmetic with special products
The special products give quick ways to multiply in your head.

- $21 \times 19 = (20 + 1)(20 - 1) = 400 - 1 = 399$.
- $103^2 = (100 + 3)^2 = 10\,000 + 600 + 9 = 10\,609$.
- $49^2 = (50 - 1)^2 = 2500 - 100 + 1 = 2401$.

Each one turns a hard multiplication into easy ones with round numbers.
:::

## Expanding to solve problems and prove facts {#sec-prove}

Expanding is not only an exercise in tidiness. Very often a question is about a product — an area, a price times a quantity, the product of two numbers in a puzzle — and expanding turns it into a sum whose parts can be read separately. And because an expansion is true for **every** value of the letters, it can prove facts about all numbers at once, which no amount of testing with examples can do.

::: example How much bigger is the garden? {#ex-garden}
A square lawn has sides of $x$ metres. A path $1$ metre wide is laid all round it, so that the lawn and path together make a square of side $x + 2$ metres. Find a simplified expression for the area of the path.
::: solution
The area of the path is the area of the big square minus the area of the lawn:

$$
(x + 2)^2 - x^2 = x^2 + 4x + 4 - x^2 = 4x + 4.
$$

So the path covers $4x + 4$ square metres. This makes sense: the path is made of four strips $x$ metres long and $1$ metre wide along the sides (area $4x$), plus four $1 \times 1$ squares in the corners (area $4$). For a lawn of side $10$ m the path covers $44$ m²; check: $12^2 - 10^2 = 144 - 100 = 44$. ✓
:::
:::

::: example A fact about all numbers {#ex-prove}
Show that $(n + 1)^2 - (n - 1)^2 = 4n$ for every number $n$. Use it to work out $51^2 - 49^2$.
::: solution
Expand each square with [[#eq-squares]]:

$$
(n + 1)^2 - (n - 1)^2 = (n^2 + 2n + 1) - (n^2 - 2n + 1).
$$

The second bracket is subtracted, so every sign inside it changes: $n^2 + 2n + 1 - n^2 + 2n - 1 = 4n$. The $n^2$ terms and the constants cancel, leaving $4n$ for every $n$.

With $n = 50$: $51^2 - 49^2 = 4 \times 50 = 200$. (Check: $2601 - 2401 = 200$. ✓)
:::
:::

::: warning Subtracting a whole bracket
In [[#ex-prove]] the second bracket is *subtracted*, so the minus sign in front of it multiplies every term inside: $-(n^2 - 2n + 1) = -n^2 + 2n - 1$. Writing $-n^2 - 2n + 1$, changing only the first sign, is one of the most common errors in algebra. When you expand a product of two brackets that is being subtracted, keep it in a bracket until the very end: first expand to $(n^2 - 2n + 1)$, then remove the bracket, changing every sign.
:::

::: remark Longer brackets
The rule "every term multiplies every term" works for brackets of any length. For example, $(x + 2)(x^2 + 3x - 1)$ has $2 \times 3 = 6$ products: $x^3 + 3x^2 - x + 2x^2 + 6x - 2$, which simplifies to $x^3 + 5x^2 + 5x - 2$. Three brackets are expanded two at a time: first multiply out two of them, then multiply the result by the third. A grid with one row for each term of the first bracket and one column for each term of the second keeps track of all the products.
:::

::: history Euclid's geometric algebra
Around $300$ BC, Euclid's *Elements* stated results like $(a + b)^2 = a^2 + 2ab + b^2$ without any letters or symbols. Book II, Proposition 4 says, in words, that if a straight line is cut at any point, the square on the whole line equals the squares on the two pieces together with twice the rectangle made by the pieces — exactly the picture of a square of side $a + b$ cut into $a^2$, $b^2$ and two rectangles $ab$. Greek mathematicians thought of products as areas, which is why we still say "$x$ squared" and "$x$ cubed".
:::

## Where this leads {#sec-leads}

Expanding is half of a pair: the next chapter, [[expressions-and-equations/factorising]], runs it backwards, turning a sum back into a product. Brackets appear in equations in [[expressions-and-equations/linear-equations]], where they are usually expanded first. Products of two brackets lead to [[quadratics/factorising-quadratics]] and [[quadratics/solving-quadratics]], and expanding three or more brackets leads to [[sequences-and-proof/binomial-expansion]].

::: summary
- Expanding rewrites a product with brackets as an equivalent sum of terms.
- The distributive law $a(b + c) = ab + ac$ is the reason: multiply every term inside by the factor outside.
- A negative factor outside changes the sign of every term inside.
- For two brackets, every term of one multiplies every term of the other: $(a + b)(c + d) = ac + ad + bc + bd$; a grid keeps track.
- $(a + b)^2 = a^2 + 2ab + b^2$ and $(a - b)^2 = a^2 - 2ab + b^2$: do not forget the middle term.
- $(a + b)(a - b) = a^2 - b^2$, the difference of two squares.
- Check an expansion by substituting a number such as $x = 2$.
:::

## Exercises {#sec-exercises}

::: exercise {#exr-single level=1}
Expand (a) $5(x + 3)$, (b) $4(2y - 1)$, (c) $a(a + 6)$, (d) $-2(m - 7)$.
::: solution
(a) $5x + 15$. (b) $8y - 4$. (c) $a^2 + 6a$. (d) $-2m + 14$.
:::
:::

::: exercise {#exr-simplify level=1}
Expand and simplify $2(3x + 4) + 3(x - 1)$.
::: solution
$6x + 8 + 3x - 3 = 9x + 5$.
:::
:::

::: exercise {#exr-double level=1}
Expand and simplify (a) $(x + 4)(x + 6)$, (b) $(x - 3)(x + 8)$.
::: solution
(a) $x^2 + 6x + 4x + 24 = x^2 + 10x + 24$.

(b) $x^2 + 8x - 3x - 24 = x^2 + 5x - 24$.
:::
:::

::: exercise {#exr-subtract level=2}
Expand and simplify $4(2a - 3) - 3(a - 5)$.
::: solution
$8a - 12 - 3a + 15 = 5a + 3$. Note that $-3 \times (-5) = +15$.
:::
:::

::: exercise {#exr-coefficients level=2}
Expand and simplify (a) $(3x + 2)(2x - 5)$, (b) $(2y - 3)^2$.
::: solution
(a) $6x^2 - 15x + 4x - 10 = 6x^2 - 11x - 10$.

(b) $(2y)^2 - 2 \times 2y \times 3 + 9 = 4y^2 - 12y + 9$.
:::
:::

::: exercise {#exr-mental level=2 check="9991"}
Use the difference of two squares to work out $97 \times 103$ without a calculator.
::: solution
$97 \times 103 = (100 - 3)(100 + 3) = 100^2 - 3^2 = 10\,000 - 9 = 9991$.
:::
:::

::: exercise {#exr-coefficient level=2 check="-7"}
When $(x - 5)(x + 3) + (x - 1)(x - 4)$ is expanded and simplified, what is the coefficient of $x$?
::: solution
$(x - 5)(x + 3) = x^2 - 2x - 15$ and $(x - 1)(x - 4) = x^2 - 5x + 4$. The sum is $2x^2 - 7x - 11$, so the coefficient of $x$ is $-7$.
:::
:::

::: exercise {#exr-frame level=2 check="116"}
A photograph is $w$ cm wide and $w + 5$ cm tall. It is put in a frame with a border $2$ cm wide all the way round. Write a simplified expression for the area of the border, and find it when $w = 10$.
::: hint
The photograph and border together make a rectangle $w + 4$ cm wide and $w + 9$ cm tall.
:::
::: solution
Adding $2$ cm on each side makes the outer rectangle $w + 4$ cm wide and $w + 5 + 4 = w + 9$ cm tall. The border is the outer rectangle with the photograph taken away:

$$
(w + 4)(w + 9) - w(w + 5) = w^2 + 13w + 36 - w^2 - 5w = 8w + 36.
$$

When $w = 10$ the border has area $8 \times 10 + 36 = 116$ cm². Check directly: the outer rectangle is $14 \times 19 = 266$ cm² and the photograph is $10 \times 15 = 150$ cm², and $266 - 150 = 116$. ✓ Notice that the $w^2$ terms cancelled: the border's area grows steadily with $w$, by $8$ cm² for each extra centimetre of width, because the border is a long thin strip whose length grows with the photograph.
:::
:::

::: exercise {#exr-find-k level=3 check="6"}
Find the positive number $k$ such that $(x + k)^2 = x^2 + 12x + 36$ for every $x$.
::: hint
Expand $(x + k)^2$ and compare the coefficients.
:::
::: solution
$(x + k)^2 = x^2 + 2kx + k^2$. For this to equal $x^2 + 12x + 36$ for every $x$ we need $2k = 12$ and $k^2 = 36$. Both give $k = 6$ (the positive solution).
:::
:::

::: exercise {#exr-consecutive level=3}
Take any four consecutive whole numbers. Multiply the middle two, and multiply the outer two. Show that the difference between the two products is always $2$.
::: hint
Call the numbers $n$, $n + 1$, $n + 2$, $n + 3$.
:::
::: solution
The middle two give $(n + 1)(n + 2) = n^2 + 3n + 2$. The outer two give $n(n + 3) = n^2 + 3n$. The difference is $(n^2 + 3n + 2) - (n^2 + 3n) = 2$, whatever $n$ is. For example, with $5, 6, 7, 8$: $6 \times 7 = 42$ and $5 \times 8 = 40$, a difference of $2$.
:::
:::

::: exercise {#exr-odd-square level=3}
Prove that the square of any odd number is one more than a multiple of $8$.
::: hint
Write the odd number as $2n + 1$. Then use the fact that $n(n + 1)$ is always even.
:::
::: solution
An odd number can be written $2n + 1$ for a whole number $n$. Then

$$
(2n + 1)^2 = 4n^2 + 4n + 1 = 4n(n + 1) + 1.
$$

The product $n(n + 1)$ of two consecutive whole numbers is even, say $n(n + 1) = 2m$. So $4n(n + 1) = 8m$, and $(2n + 1)^2 = 8m + 1$, one more than a multiple of $8$. Examples: $3^2 = 9 = 8 + 1$, $5^2 = 25 = 24 + 1$, $7^2 = 49 = 48 + 1$.
:::
:::
