Maya thinks of a number, multiplies it by $3$ and adds $7$. Her answer is $22$. What was her number? You can probably find it by undoing the steps: take away the $7$ to get $15$, then divide by $3$ to get $5$. In algebra we write the puzzle as an **equation**,

$$
3x + 7 = 22,
$$

and the work of undoing as a sequence of steps that keep the equation true. For a puzzle this short, undoing in your head is enough. But what about "I think of a number, multiply it by $5$ and take away $4$; I get the same answer as when I double it and add $11$"? Now the unknown appears on both sides, and there are no steps to undo in order. This lesson gives one method that handles every equation of this kind: keep the two sides in **balance**.

You met missing numbers and one- and two-step equations in [[early-algebra/simple-equations]]. Here we add equations with the unknown on both sides, with brackets and with fractions, and learn to turn word problems into equations. You will need to expand brackets ([[expressions-and-equations/expanding-brackets]]) and collect like terms ([[expressions-and-equations/simplifying]]).

## Equations and solutions {#sec-equations}

::: definition Equation and solution {#def-equation}
An **equation** is a statement that two expressions are equal, written with the sign $=$. A **solution** (or root) of an equation is a value of the unknown that makes the statement true. To **solve** an equation is to find all its solutions.
:::

The equation $3x + 7 = 22$ is true when $x = 5$, because $3 \times 5 + 7 = 22$, and false for every other value of $x$. So its only solution is $x = 5$.

An equation is not the same as an expression. An expression, such as $3x + 7$, is a phrase with a value; an equation, such as $3x + 7 = 22$, is a sentence that can be true or false. And an equation is not the same as an **identity** such as $2(x + 1) = 2x + 2$, which is true for *every* value of $x$; some books write an identity with the sign $\equiv$ to make the difference clear.

::: definition Linear equation {#def-linear}
A **linear equation** in $x$ is an equation that can be rearranged into the form $ax + b = 0$, where $a$ and $b$ are numbers and $a \neq 0$. The unknown appears only to the first power: there is no $x^2$, no $\frac{1}{x}$ and no $\sqrt{x}$.
:::

They are called linear because the graph of $y = ax + b$ is a straight line, as you will see in [[sequences-and-graphs/coordinates-and-lines]]. A linear equation has exactly one solution, $x = -\frac{b}{a}$.

## The balance method {#sec-balance}

Picture an equation as a pair of scales in balance: the left-hand side in one pan, the right-hand side in the other. If you add the same weight to both pans, or take the same weight from both, they stay in balance. If you double what is in each pan, or halve it, they still balance. What you must never do is change one side only.

::: theorem The balance principle {#thm-balance}
The solutions of an equation do not change if you

1. add the same number (or expression) to both sides,
2. subtract the same number (or expression) from both sides,
3. multiply both sides by the same **non-zero** number,
4. divide both sides by the same **non-zero** number.
:::

::: proof
Suppose $x = s$ is a solution of the equation $L = R$, so that $L$ and $R$ have the same value, say $V$, when $x = s$. After adding a number $c$ to both sides, both sides have the value $V + c$ when $x = s$, so $s$ is still a solution. Conversely, any solution of the new equation $L + c = R + c$ is a solution of the old one, because subtracting $c$ from both sides takes us back. So the two equations have exactly the same solutions. The same argument works for subtracting.

For multiplying by $k$: if $L = R$ then $kL = kR$. Conversely, if $kL = kR$ and $k \neq 0$, we can divide both sides by $k$ to get $L = R$ again. The condition $k \neq 0$ is essential: multiplying both sides by $0$ gives $0 = 0$, which is true for every $x$, so it would throw away all the information in the equation. Dividing by $k \neq 0$ is multiplying by $\frac{1}{k}$, so it is covered too.
:::

The strategy for a linear equation is to use these moves to collect the unknown on one side and the numbers on the other, until you reach $x = \text{(a number)}$. At each step, choose the move that **undoes** the operation you want to get rid of.

::: example One unknown, two steps {#ex-two-step}
Solve (a) $3x + 7 = 22$, (b) $\dfrac{x}{4} - 3 = 2$, (c) $7 - 2x = 15$.
::: solution
(a) Subtract $7$ from both sides: $3x = 15$. Divide both sides by $3$: $x = 5$.

(b) Add $3$ to both sides: $\dfrac{x}{4} = 5$. Multiply both sides by $4$: $x = 20$.

(c) Subtract $7$ from both sides: $-2x = 8$. Divide both sides by $-2$: $x = -4$.

Check (c): $7 - 2 \times (-4) = 7 + 8 = 15$. ✓
:::
:::

It is good practice to write each step on a new line, with the equals signs lined up, and to note the move you made:

$$
\begin{aligned}
3x + 7 &= 22 && (-7)\\
3x &= 15 && (\div 3)\\
x &= 5
\end{aligned}
$$

::: warning Do the same to the whole of each side
When dividing, divide **every** term on both sides. From $3x + 6 = 21$, dividing by $3$ gives $x + 2 = 7$, not $x + 6 = 7$. It is usually safer to remove added or subtracted numbers first, and divide last. And never write a chain such as $3x + 7 = 22 - 7 = 15 \div 3 = 5$: each "$=$" in it claims that two things are equal, and $22 - 7$ is not equal to $3x + 7$ … the chain says false things even when the final answer is right.
:::

## Unknowns on both sides {#sec-both-sides}

When the unknown appears on both sides, first use the balance to bring all the unknown terms to one side. It is usually neatest to remove the **smaller** number of $x$s, so that the coefficient left over is positive.

::: example Unknowns on both sides {#ex-both}
Solve (a) $5x - 4 = 2x + 11$, (b) $3y + 10 = 25 - 2y$, (c) $4 - 3a = a + 20$.
::: solution
(a) Subtract $2x$ from both sides: $3x - 4 = 11$. Add $4$: $3x = 15$. Divide by $3$: $x = 5$. Check: $5 \times 5 - 4 = 21$ and $2 \times 5 + 11 = 21$. ✓

(b) Add $2y$ to both sides: $5y + 10 = 25$. Subtract $10$: $5y = 15$. Divide by $5$: $y = 3$. Check: $9 + 10 = 19$ and $25 - 6 = 19$. ✓

(c) Add $3a$ to both sides (this removes the smaller number of $a$s, $-3a$): $4 = 4a + 20$. Subtract $20$: $-16 = 4a$. Divide by $4$: $a = -4$. Check: $4 + 12 = 16$ and $-4 + 20 = 16$. ✓
:::
:::

The puzzle from the start of the lesson — "multiply by $5$ and take away $4$ gives the same as double and add $11$" — is exactly equation (a), so the number was $5$.

::: quiz
What is the solution of $6x + 1 = 2x + 13$?
- [ ] $x = \tfrac{7}{4}$
- [x] $x = 3$
- [ ] $x = \tfrac{3}{2}$
- [ ] $x = -3$
::: solution
Subtract $2x$: $4x + 1 = 13$. Subtract $1$: $4x = 12$. Divide by $4$: $x = 3$. Check: $19 = 19$. ✓
:::
:::

The figure shows each side of an equation as a straight-line graph. The solution is the $x$-value where the two lines meet, because that is where the two sides are equal.

::: widget plot
f: a*x + b; c*x + d
sliders: a=5:-5:5:1; b=-4:-12:12:1; c=2:-5:5:1; d=11:-12:12:1
x: -4, 8
y: -20, 40
labels: left side $ax + b$; right side $cx + d$
caption: At the start the lines are $y = 5x - 4$ and $y = 2x + 11$, the two sides of [[#ex-both]] (a). They cross where $x = 5$, the solution. Change the sliders to make other equations and read off the solution. What happens when $a = c$? Then the lines are parallel and never meet — or are the same line.
:::

## Equations with brackets {#sec-brackets}

When an equation contains brackets, expand them first and collect like terms. Then solve as before.

::: example Equations with brackets {#ex-brackets}
Solve (a) $4(x + 3) = 32$, (b) $3(2x - 1) = 4(x + 2)$, (c) $5 - 2(y - 3) = 3y + 1$.
::: solution
(a) Expand: $4x + 12 = 32$. Subtract $12$: $4x = 20$. So $x = 5$. (Here you could also divide both sides by $4$ first: $x + 3 = 8$, so $x = 5$.)

(b) Expand both sides: $6x - 3 = 4x + 8$. Subtract $4x$: $2x - 3 = 8$. Add $3$: $2x = 11$. Divide by $2$: $x = \tfrac{11}{2} = 5.5$. Solutions need not be whole numbers. Check: $3(11 - 1) = 30$ and $4(5.5 + 2) = 30$. ✓

(c) Expand, taking care with the sign: $-2(y - 3) = -2y + 6$. The left side is $5 - 2y + 6 = 11 - 2y$. So $11 - 2y = 3y + 1$. Add $2y$: $11 = 5y + 1$. Subtract $1$: $10 = 5y$, so $y = 2$. Check: $5 - 2(-1) = 7$ and $3 \times 2 + 1 = 7$. ✓
:::
:::

## Equations with fractions {#sec-fractions}

Fractions are easier to remove than to work with. Multiply **every term on both sides** by a number that all the denominators divide into — the lowest common multiple of the denominators is best. By [[#thm-balance]] this does not change the solution.

::: example Clearing fractions {#ex-fractions}
Solve (a) $\dfrac{x}{2} + \dfrac{x}{3} = 10$, (b) $\dfrac{x + 2}{3} = \dfrac{x - 1}{2}$, (c) $\dfrac{2y - 1}{5} = 3$.
::: solution
(a) The LCM of $2$ and $3$ is $6$. Multiply every term by $6$: $3x + 2x = 60$. So $5x = 60$ and $x = 12$. Check: $6 + 4 = 10$. ✓

(b) Multiply both sides by $6$: $\dfrac{6(x + 2)}{3} = \dfrac{6(x - 1)}{2}$, that is, $2(x + 2) = 3(x - 1)$. Expand: $2x + 4 = 3x - 3$. Subtract $2x$: $4 = x - 3$. So $x = 7$. Check: $\frac{9}{3} = 3$ and $\frac{6}{2} = 3$. ✓

(c) Multiply both sides by $5$: $2y - 1 = 15$. Add $1$: $2y = 16$. So $y = 8$.
:::
:::

::: warning Multiply every term, and keep the brackets
When clearing fractions, every term must be multiplied — including terms with no fraction. From $\frac{x}{2} + 3 = 7$, multiplying by $2$ gives $x + 6 = 14$, not $x + 3 = 14$. And a numerator with several terms behaves as if it were in brackets: multiplying $\frac{x - 1}{2}$ by $6$ gives $3(x - 1) = 3x - 3$, not $3x - 1$.
:::

::: remark No solution, or every number
Not every equation that looks linear has exactly one solution. Try $2(x + 3) = 2x + 5$: expanding gives $2x + 6 = 2x + 5$, and subtracting $2x$ leaves $6 = 5$, which is false whatever $x$ is. This equation has **no solution**; on the graph the two sides are parallel lines. On the other hand $2(x + 3) = 2x + 6$ leaves $6 = 6$, true for every $x$: it is an identity, and every number is a solution. These are exactly the cases where the $x$ terms cancel, so after simplifying they are not linear equations in the sense of [[#def-linear]].
:::

## Forming equations {#sec-forming}

Many problems are not given as equations; you have to write the equation yourself. The steps are:

1. Choose a letter for the unknown, and say what it stands for (with units).
2. Write the other quantities in the problem as expressions in that letter.
3. Use a fact from the problem to write an equation.
4. Solve, and answer the question asked — in words, with units — and check the answer against the original problem, not just the equation.

::: example Angles in a triangle {#ex-triangle}
The angles of a triangle are $x$, $2x$ and $x + 20$ degrees. Find the size of each angle.
::: solution
The angles of a triangle add up to $180°$, so

$$
x + 2x + (x + 20) = 180.
$$

Collect like terms: $4x + 20 = 180$. Subtract $20$: $4x = 160$. So $x = 40$. The angles are $40°$, $80°$ and $60°$. Check: $40 + 80 + 60 = 180$. ✓
:::
:::

::: example Two phone plans {#ex-plans}
Plan A costs £$12$ a month plus $5$p a minute for calls. Plan B costs £$7$ a month plus $15$p a minute. For how many minutes of calls in a month do the two plans cost the same?
::: solution
Let $m$ be the number of minutes. Work in pence so the units match: Plan A costs $1200 + 5m$ pence and Plan B costs $700 + 15m$ pence. They cost the same when

$$
1200 + 5m = 700 + 15m.
$$

Subtract $5m$: $1200 = 700 + 10m$. Subtract $700$: $500 = 10m$. So $m = 50$.

The plans cost the same for $50$ minutes of calls: both cost $1450$ pence, that is, £$14.50$. For more minutes Plan A is cheaper, for fewer minutes Plan B.
:::
:::

::: quiz
Ben is $3$ times as old as his sister. In $4$ years he will be twice as old as her. If his sister is $s$ years old now, which equation is correct?
- [ ] $3s + 4 = 2s$
- [x] $3s + 4 = 2(s + 4)$
- [ ] $3s = 2(s + 4)$
- [ ] $3(s + 4) = 2s + 4$
::: solution
Now Ben is $3s$. In four years Ben is $3s + 4$ and his sister is $s + 4$. "Twice as old" gives $3s + 4 = 2(s + 4)$. Solving: $3s + 4 = 2s + 8$, so $s = 4$. The sister is $4$ and Ben is $12$; in four years they are $8$ and $16$. ✓
:::
:::

::: history Restoring and balancing
Linear problems are among the oldest mathematics we have. The Rhind papyrus, copied by the Egyptian scribe Ahmes in about $1550$ BC, asks for a quantity which, together with its seventh, makes $19$. The method was to guess: try $7$, whose seventh is $1$, giving $8$; since $19$ is $\frac{19}{8}$ times $8$, the answer is $\frac{19}{8}$ times $7$, which is $16\tfrac58$. This method of **false position** works for any equation of the form $ax = b$. The balancing moves of this lesson are named in the title of al-Khwarizmi's book of about $820$: *al-jabr* (restoring) and *al-muqabala* (balancing). The equals sign itself was introduced much later, by Robert Recorde in $1557$, who chose two parallel lines because "no two things can be more equal".
:::

## Where this leads {#sec-leads}

Every later topic in algebra uses the balance method. In [[expressions-and-equations/formulae]] you will use it with letters instead of numbers to rearrange formulae, and in [[expressions-and-equations/inequalities]] you will see which balancing moves still work when the $=$ is replaced by $<$. Two linear equations with two unknowns are solved together in [[quadratics/simultaneous-equations]] and with graphs in [[sequences-and-graphs/solving-with-graphs]]. Harder problems to set up are in [[olympiad-algebra-1/algebra-word-problems]].

::: summary
- An equation says two expressions are equal; a solution is a value that makes it true.
- Balance: add, subtract, multiply or divide both sides by the same thing (never multiply or divide by $0$).
- Undo operations in reverse order; write each step on a new line.
- Unknowns on both sides: first move all the unknown terms to one side, usually the side with more of them.
- Brackets: expand first. Fractions: multiply every term by the LCM of the denominators.
- Solutions may be negative or fractions; always check by substituting into the original equation.
- Word problems: define the letter, write expressions, form the equation, solve, answer the question asked.
:::

## Exercises {#sec-exercises}

::: exercise {#exr-two-step level=1 check="6"}
Solve $4x - 9 = 15$.
::: solution
Add $9$: $4x = 24$. Divide by $4$: $x = 6$.
:::
:::

::: exercise {#exr-fraction-simple level=1 check="21"}
Solve $\dfrac{y}{3} + 5 = 12$.
::: solution
Subtract $5$: $\dfrac{y}{3} = 7$. Multiply by $3$: $y = 21$.
:::
:::

::: exercise {#exr-both level=1 check="4"}
Solve $7a - 5 = 3a + 11$.
::: solution
Subtract $3a$: $4a - 5 = 11$. Add $5$: $4a = 16$. So $a = 4$.
:::
:::

::: exercise {#exr-negative level=2 check="-3"}
Solve $2(3x + 5) = 4 - (x + 15)$.
::: solution
Expand the left side: $6x + 10$. The right side: $4 - x - 15 = -x - 11$. So $6x + 10 = -x - 11$. Add $x$: $7x + 10 = -11$. Subtract $10$: $7x = -21$. So $x = -3$.

Check: left $2(-9 + 5) = -8$, right $4 - 12 = -8$. ✓
:::
:::

::: exercise {#exr-fractions level=2 check="25"}
Solve $\dfrac{x + 1}{2} - \dfrac{x - 1}{3} = 5$.
::: solution
Multiply every term by $6$: $3(x + 1) - 2(x - 1) = 30$. Expand: $3x + 3 - 2x + 2 = 30$, so $x + 5 = 30$ and $x = 25$.

Check: $\frac{26}{2} - \frac{24}{3} = 13 - 8 = 5$. ✓

So $x = 25$.
:::
:::

::: exercise {#exr-rectangle level=2 check="70"}
A rectangle is $3$ cm longer than it is wide, and its perimeter is $34$ cm. Find its area in cm².
::: solution
Let the width be $w$ cm; the length is $w + 3$ cm. The perimeter gives $2w + 2(w + 3) = 34$, so $4w + 6 = 34$, $4w = 28$ and $w = 7$. The rectangle is $7$ cm by $10$ cm, and its area is $70$ cm².
:::
:::

::: exercise {#exr-consecutive level=2 check="29"}
Three consecutive whole numbers add up to $84$. What is the largest of them?
::: solution
Call them $n$, $n + 1$, $n + 2$. Then $3n + 3 = 84$, so $3n = 81$ and $n = 27$. The numbers are $27$, $28$, $29$; the largest is $29$.
:::
:::

::: exercise {#exr-ahmes level=3 check="133/8"}
Solve the problem from the Rhind papyrus: a quantity together with its seventh makes $19$. Give the answer as a fraction, and check it.
::: hint
The equation is $x + \dfrac{x}{7} = 19$.
:::
::: solution
Multiply every term by $7$: $7x + x = 133$, so $8x = 133$ and $x = \dfrac{133}{8} = 16\tfrac{5}{8}$.

Check: a seventh of $\frac{133}{8}$ is $\frac{19}{8}$, and $\frac{133}{8} + \frac{19}{8} = \frac{152}{8} = 19$. ✓ This agrees with Ahmes' answer by false position.
:::
:::

::: exercise {#exr-walk level=3 check="6"}
Tom walks from home to the station at $5$ km/h and takes a bus back at $25$ km/h. The round trip takes $1$ hour $26$ minutes and $24$ seconds of travelling in total. How far, in km, is it from his home to the station?
::: hint
$1$ hour $26$ minutes $24$ seconds is $1.44$ hours. Time $=$ distance $\div$ speed.
:::
::: solution
Let the distance be $d$ km. Walking takes $\frac{d}{5}$ hours and the bus takes $\frac{d}{25}$ hours. The total time is $1 + \frac{26}{60} + \frac{24}{3600} = 1.44$ hours. So

$$
\frac{d}{5} + \frac{d}{25} = 1.44.
$$

Multiply every term by $25$: $5d + d = 36$, so $6d = 36$ and $d = 6$. The station is $6$ km away. Check: walking takes $1.2$ h, the bus $0.24$ h, total $1.44$ h. ✓
:::
:::

::: exercise {#exr-no-solution level=3}
For which value of $k$ does the equation $3(x + 2) = kx + 5$ have no solution? Explain.
::: hint
Expand and collect the $x$ terms on one side. When can you not divide?
:::
::: solution
Expanding gives $3x + 6 = kx + 5$. Subtract $kx$ and $6$ from both sides: $(3 - k)x = -1$.

If $k \neq 3$, we can divide by $3 - k$ and get the single solution $x = \dfrac{-1}{3 - k}$. If $k = 3$, the equation becomes $0 \times x = -1$, that is, $0 = -1$, which is false for every $x$. So the equation has no solution exactly when $k = 3$. On a graph, the two sides $y = 3x + 6$ and $y = 3x + 5$ are then parallel lines that never meet.
:::
:::
