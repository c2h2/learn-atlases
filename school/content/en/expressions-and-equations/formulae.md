A weather website shows temperatures in degrees Celsius, but a recipe from an old American cookbook gives oven temperatures in degrees Fahrenheit. The two scales are linked by a rule:

$$
F = \frac{9C}{5} + 32.
$$

Give it a temperature $C$ in Celsius and it returns the same temperature $F$ in Fahrenheit: $25$ °C is $\frac{9 \times 25}{5} + 32 = 77$ °F. A rule like this, written with letters, is a **formula**. Formulae are everywhere: in science (speed, force, energy), in geometry (area, volume), in money (interest, bills) and in computer programs. This lesson is about three skills: writing a formula from a description, using a formula by substituting into it, and **rearranging** a formula so that it answers a different question — for example, turning the rule above round so that it converts Fahrenheit into Celsius.

Substitution was introduced in [[expressions-and-equations/algebraic-notation]], and the balancing moves used for rearranging are those of [[expressions-and-equations/linear-equations]].

## What a formula is {#sec-formula}

::: definition Formula and subject {#def-formula}
A **formula** is a rule, written as an equation, that shows how one quantity is calculated from others. The quantity on its own on one side — usually the left — is the **subject** of the formula.
:::

In $F = \frac{9C}{5} + 32$ the subject is $F$. In the formula $A = lw$ for the area of a rectangle, the subject is $A$; in $P = 2l + 2w$ for its perimeter, the subject is $P$.

It helps to keep four words apart:

- an **expression**, such as $2l + 2w$, is a combination of letters and numbers with no equals sign;
- an **equation**, such as $2x + 3 = 11$, is true only for particular values of the unknown;
- an **identity**, such as $2(l + w) = 2l + 2w$, is true for every value of the letters;
- a **formula**, such as $P = 2l + 2w$, connects quantities that each have a meaning, and lets you calculate one from the others.

## Writing formulae {#sec-writing}

To write a formula, decide what each letter stands for (and in which units), then describe the rule step by step, as you did with expressions.

::: example Writing formulae from words {#ex-writing}
(a) A plumber charges a call-out fee of £$30$ plus £$45$ for each hour of work. Write a formula for the total charge $C$ pounds for a job lasting $h$ hours.

(b) Tickets for a concert cost £$a$ for adults and £$c$ for children. Write a formula for the total cost $T$ for $x$ adults and $y$ children.

(c) A square has side $s$ cm. Write formulae for its perimeter $P$ cm and its area $A$ cm².
::: solution
(a) $h$ hours at £$45$ cost $45h$ pounds; add the fee: $C = 30 + 45h$.

(b) $T = ax + cy$.

(c) Four equal sides: $P = 4s$. The area is side times side: $A = s^2$.
:::
:::

::: warning Units must match
If a formula mixes units, convert them first. A taxi that charges £$2.50$ plus $80$p per km does **not** have the formula $C = 2.5 + 80d$: the first term is in pounds and the second in pence. Either work in pence, $C = 250 + 80d$, or in pounds, $C = 2.5 + 0.8d$. Always say which units the letters are in.
:::

## Using formulae {#sec-using}

To use a formula, substitute the known values — in brackets, as in [[expressions-and-equations/algebraic-notation#thm-substitute]] — and calculate. Sometimes the unknown quantity is the subject and you only need to evaluate. Sometimes the unknown is one of the other letters; then substituting gives an **equation**, which you solve.

::: example Evaluating the subject {#ex-evaluate}
The formula $v = u + at$ gives the speed $v$ (in m/s) of an object that starts at speed $u$ and speeds up by $a$ m/s every second, after $t$ seconds. The formula $s = ut + \tfrac12 at^2$ gives the distance $s$ (in metres) it has travelled.

(a) Find $v$ when $u = 5$, $a = 3$ and $t = 4$.

(b) Find $s$ when $u = 2$, $a = 4$ and $t = 3$.
::: solution
(a) $v = 5 + 3 \times 4 = 5 + 12 = 17$ m/s.

(b) Powers first: $t^2 = 9$. Then $s = 2 \times 3 + \tfrac12 \times 4 \times 9 = 6 + 18 = 24$ m.
:::
:::

::: example Finding a letter that is not the subject {#ex-solve}
Using $v = u + at$, find $t$ when $v = 20$, $u = 5$ and $a = 3$.
::: solution
Substitute: $20 = 5 + 3t$. This is an equation in $t$. Subtract $5$: $15 = 3t$. Divide by $3$: $t = 5$. The object reaches $20$ m/s after $5$ seconds.
:::
:::

::: quiz
The formula $E = \tfrac12 mv^2$ gives the energy of motion. What is $E$ when $m = 4$ and $v = -3$?
- [ ] $-18$
- [x] $18$
- [ ] $36$
- [ ] $-6$
::: solution
$v^2 = (-3)^2 = 9$, so $E = \tfrac12 \times 4 \times 9 = 18$. Energy of motion is never negative, because the speed is squared.
:::
:::

## Changing the subject {#sec-rearranging}

If you have to find $t$ from $v = u + at$ many times, solving a new equation each time is tiring. It is better to rearrange the formula once, so that $t$ becomes the subject, and then substitute. This is called **changing the subject** (or **rearranging**) the formula.

::: theorem Rearranging with the balance {#thm-rearrange}
The subject of a formula can be changed using the balancing moves of [[expressions-and-equations/linear-equations#thm-balance]]: adding or subtracting the same expression on both sides, and multiplying or dividing both sides by the same non-zero expression. The rearranged formula is true for exactly the same values of the letters as the original.
:::

::: proof
The letters in a formula stand for numbers, so for any particular values the formula is an equation between two numbers. The balance principle says that each move keeps a true equation true and a false one false, as long as we never multiply or divide by zero. So the original and the rearranged formulae are true for exactly the same values. When we divide by an expression such as $a$, the rearranged formula only makes sense when that expression is not zero — this is a condition we must remember.
:::

The method is the same as solving an equation: undo the operations around the new subject, in reverse order, doing the same to both sides. Thinking about the order in which the formula is built helps. In $v = u + at$, start with $t$: multiply by $a$, then add $u$. To undo, subtract $u$, then divide by $a$.

::: example Rearranging in two steps {#ex-rearrange}
(a) Make $t$ the subject of $v = u + at$.

(b) Make $w$ the subject of $P = 2(l + w)$.

(c) Make $C$ the subject of $F = \dfrac{9C}{5} + 32$.
::: solution
(a) Subtract $u$ from both sides: $v - u = at$. Divide both sides by $a$ (with $a \neq 0$):

$$
t = \frac{v - u}{a}.
$$

Check with [[#ex-solve]]: $t = \frac{20 - 5}{3} = 5$. ✓

(b) Divide both sides by $2$: $\dfrac{P}{2} = l + w$. Subtract $l$: $w = \dfrac{P}{2} - l$.

(c) Subtract $32$: $F - 32 = \dfrac{9C}{5}$. Multiply by $5$: $5(F - 32) = 9C$. Divide by $9$:

$$
C = \frac{5(F - 32)}{9}.
$$

So $98.6$ °F is $\frac{5 \times 66.6}{9} = 37$ °C, normal body temperature.
:::
:::

::: warning Undo in reverse order
In $F = \frac{9C}{5} + 32$, the $32$ was added *last*, so it must be removed *first*. Dividing by $9$ first would give $\frac{F}{9} = \frac{C}{5} + \frac{32}{9}$ — correct, but messy. A frequent mistake is to write $C = \frac{5F}{9} - 32$, which undoes the steps in the wrong order: with $F = 212$ it gives about $85.8$ instead of the correct $100$. Check a rearranged formula with one pair of values you know, such as $0$ °C $= 32$ °F.
:::

The figure graphs the conversion formula. Each point on the line is a pair of matching temperatures, so the same line answers both questions: Celsius to Fahrenheit, and back.

::: widget plot
f: 9x/5 + 32; x
x: -50, 110
y: -60, 230
labels: $F = \frac{9C}{5} + 32$; $F = C$
points: 0,32; 100,212; -40,-40; 37,98.6
caption: The horizontal axis is $C$ and the vertical axis is $F$. The marked points are freezing water ($0$ °C, $32$ °F), boiling water ($100$ °C, $212$ °F) and body temperature ($37$ °C, $98.6$ °F). The fourth point is where the conversion line meets the line $F = C$: at $-40$ the two scales agree. Can you find that number with algebra?
:::

## Harder rearrangements {#sec-harder}

### Squares and square roots

If the new subject is squared, the last step is to take a square root. For a length, a time or another quantity that cannot be negative, we take the positive root.

::: theorem Undoing a square {#thm-square-root}
If $r \geq 0$ and $r^2 = k$, then $r = \sqrt{k}$. Without the condition $r \geq 0$, the equation $r^2 = k$ (with $k > 0$) has two solutions, $r = \sqrt{k}$ and $r = -\sqrt{k}$.
:::

::: proof
By definition, $\sqrt{k}$ is the number that is not negative and whose square is $k$. Suppose $r^2 = k$. Then $r^2 - (\sqrt{k})^2 = 0$, and by the difference of two squares from [[expressions-and-equations/expanding-brackets#thm-special]], $(r - \sqrt{k})(r + \sqrt{k}) = 0$. A product is zero only if one of its factors is zero, so $r = \sqrt{k}$ or $r = -\sqrt{k}$. If we also know that $r \geq 0$, only the first is possible (when $k > 0$, the second is negative). So for lengths, times and other quantities that cannot be negative, the square root gives the one and only answer.
:::

::: example Making r the subject {#ex-root}
The area of a circle is $A = \pi r^2$. Make $r$ the subject, and find the radius of a circle with area $50$ cm², to $1$ decimal place.
::: solution
Divide both sides by $\pi$: $\dfrac{A}{\pi} = r^2$. Take the positive square root (a radius is positive):

$$
r = \sqrt{\frac{A}{\pi}}.
$$

With $A = 50$: $r = \sqrt{50 \div \pi} = \sqrt{15.915\ldots} = 3.989\ldots \approx 4.0$ cm.
:::
:::

### The new subject in two places

If the new subject appears in two terms, collect those terms on one side and **factorise** to bring the subject out as a common factor, using [[expressions-and-equations/factorising]]. Then divide.

::: example Subject appearing twice {#ex-twice}
Make $x$ the subject of $ax + b = cx + d$, where $a \neq c$.
::: solution
Collect the $x$ terms on the left and the others on the right: subtract $cx$ and $b$ from both sides,

$$
ax - cx = d - b.
$$

Factorise the left side: $x(a - c) = d - b$. Divide by $a - c$, which is not zero:

$$
x = \frac{d - b}{a - c}.
$$

This single formula solves every equation with unknowns on both sides. For $5x - 4 = 2x + 11$ we have $a = 5$, $b = -4$, $c = 2$, $d = 11$, and $x = \frac{11 - (-4)}{5 - 2} = \frac{15}{3} = 5$, as in [[expressions-and-equations/linear-equations#ex-both]].
:::
:::

::: quiz
Which is the correct rearrangement of $y = \dfrac{x + 4}{3}$ to make $x$ the subject?
- [ ] $x = \dfrac{y - 4}{3}$
- [ ] $x = 3y + 4$
- [x] $x = 3y - 4$
- [ ] $x = \dfrac{y}{3} - 4$
::: solution
The formula was built by adding $4$ and then dividing by $3$. Undo in reverse order: multiply by $3$ to get $3y = x + 4$, then subtract $4$ to get $x = 3y - 4$. Check with $x = 2$: $y = \frac{6}{3} = 2$, and $3 \times 2 - 4 = 2$. ✓
:::
:::

::: application Formulae in science
Scientists rarely remember more than one form of each formula; they rearrange as needed. The formula $d = st$ (distance equals speed times time) gives $s = \frac{d}{t}$ for the speed and $t = \frac{d}{s}$ for the time. A runner who covers $10\,000$ m in $50$ minutes, that is, $3000$ seconds, runs at $s = \frac{10\,000}{3000} \approx 3.3$ m/s. Another example is density: mass $m$, volume $V$ and density $\rho$ (the Greek letter rho) are linked by $m = \rho V$, so $\rho = \frac{m}{V}$ and $V = \frac{m}{\rho}$. More of these rates appear in [[ratio-and-proportion/rates-and-compound-measures]].
:::

::: history Letters for known quantities
Before about $1600$, algebra used a letter or a word only for the unknown, and every problem was written with its own particular numbers. In $1591$ the French lawyer and mathematician François Viète proposed using letters for the *given* quantities too — vowels for unknowns, consonants for knowns. That made it possible to write one rule for a whole family of problems, which is exactly what a formula is. René Descartes' *La Géométrie* ($1637$) switched to the letters used today: $a$, $b$, $c$ for known quantities and $x$, $y$, $z$ for unknowns.
:::

## Where this leads {#sec-leads}

Formulae for areas and volumes are developed in [[area-and-volume/area-of-polygons]] and [[area-and-volume/circumference-and-area]], and formulae for speed, density and pressure in [[ratio-and-proportion/rates-and-compound-measures]]. The formula for the $n$th term of a sequence is in [[sequences-and-graphs/sequences]], and $y = mx + c$, the formula of a straight line, is in [[sequences-and-graphs/gradient-and-intercept]]. Rearranging becomes "finding the inverse function" in [[functions-and-graphs/functions]].

::: summary
- A formula is a rule that calculates one quantity, the subject, from others; say what each letter means and in which units.
- To use a formula, substitute values in brackets; if the unknown is not the subject, you get an equation to solve.
- To change the subject, use the balance moves; undo the operations around the new subject in reverse order.
- If the new subject is squared, take the square root at the end (positive for lengths and times).
- If the new subject appears twice, collect those terms on one side and factorise.
- Check a rearranged formula with one set of values you know.
:::

## Exercises {#sec-exercises}

::: exercise {#exr-write level=1}
A gym charges a joining fee of £$25$ and then £$18$ per month. Write a formula for the total cost $T$ pounds of $m$ months of membership, and find the cost of a year.
::: solution
$T = 25 + 18m$. For a year, $m = 12$: $T = 25 + 216 = 241$, so £$241$.
:::
:::

::: exercise {#exr-trapezium level=1 check="20"}
The area of a trapezium is $A = \tfrac12 (a + b)h$. Find $A$ when $a = 3$, $b = 7$ and $h = 4$.
::: solution
$A = \tfrac12 \times (3 + 7) \times 4 = \tfrac12 \times 10 \times 4 = 20$.
:::
:::

::: exercise {#exr-subject1 level=1}
Make $x$ the subject of (a) $y = x - 9$, (b) $y = 4x$, (c) $y = 2x + 5$.
::: solution
(a) $x = y + 9$. (b) $x = \dfrac{y}{4}$. (c) Subtract $5$, then divide by $2$: $x = \dfrac{y - 5}{2}$.
:::
:::

::: exercise {#exr-not-subject level=2 check="8"}
Using $s = ut + \tfrac12 at^2$, find $u$ when $s = 42$, $t = 3$ and $a = 4$.
::: solution
Substitute: $42 = 3u + \tfrac12 \times 4 \times 9 = 3u + 18$. Subtract $18$: $24 = 3u$. So $u = 8$.

Check: $8 \times 3 + 18 = 42$. ✓

So $u = 8$.
:::
:::

::: exercise {#exr-subject2 level=2}
Make the letter in brackets the subject: (a) $P = 2l + 2w$ $\;(l)$, (b) $V = \dfrac{Ah}{3}$ $\;(h)$, (c) $y = \dfrac{3x - 1}{4}$ $\;(x)$.
::: solution
(a) Subtract $2w$: $P - 2w = 2l$. Divide by $2$: $l = \dfrac{P - 2w}{2}$.

(b) Multiply by $3$: $3V = Ah$. Divide by $A$: $h = \dfrac{3V}{A}$.

(c) Multiply by $4$: $4y = 3x - 1$. Add $1$: $4y + 1 = 3x$. Divide by $3$: $x = \dfrac{4y + 1}{3}$.
:::
:::

::: exercise {#exr-celsius level=2 check="-40"}
Find the temperature at which the Celsius and Fahrenheit scales show the same number.
::: hint
Put $F = C$ into $F = \frac{9C}{5} + 32$.
:::
::: solution
If $F = C$, then $C = \dfrac{9C}{5} + 32$. Multiply by $5$: $5C = 9C + 160$. Subtract $9C$: $-4C = 160$. So $C = -40$. At $-40$ degrees the scales agree, as the figure shows.
:::
:::

::: exercise {#exr-cube level=2 check="5"}
The volume of a cube with edge $a$ cm is $V = a^3$ cm³, and its surface area is $S = 6a^2$ cm². Make $a$ the subject of the formula for $S$, and find the edge of a cube with surface area $150$ cm².
::: solution
Divide by $6$: $a^2 = \dfrac{S}{6}$. Take the positive square root: $a = \sqrt{\dfrac{S}{6}}$. With $S = 150$: $a = \sqrt{25} = 5$ cm.
:::
:::

::: exercise {#exr-twice level=3}
Make $x$ the subject of $y = \dfrac{x + 2}{x - 1}$.
::: hint
Multiply both sides by $x - 1$ first, then collect the $x$ terms on one side and factorise.
:::
::: solution
Multiply both sides by $x - 1$: $y(x - 1) = x + 2$, so $xy - y = x + 2$. Collect the $x$ terms on the left: $xy - x = y + 2$. Factorise: $x(y - 1) = y + 2$. Divide by $y - 1$ (for $y \neq 1$):

$$
x = \frac{y + 2}{y - 1}.
$$

Check with $x = 4$: $y = \frac{6}{3} = 2$, and $\frac{2 + 2}{2 - 1} = 4$. ✓ (The rearranged formula has the same shape as the original — a curiosity worth noticing.)
:::
:::

::: exercise {#exr-lenses level=3}
Make $v$ the subject of $\dfrac{1}{f} = \dfrac{1}{u} + \dfrac{1}{v}$, a formula used for lenses. Then find $v$ when $f = 10$ and $u = 15$.
::: hint
Subtract $\frac1u$ and write the left side as a single fraction.
:::
::: solution
Subtract $\frac{1}{u}$: $\dfrac{1}{v} = \dfrac{1}{f} - \dfrac{1}{u} = \dfrac{u - f}{fu}$. Turn both sides upside down (both are non-zero):

$$
v = \frac{fu}{u - f}.
$$

With $f = 10$ and $u = 15$: $v = \dfrac{150}{5} = 30$. Check: $\frac{1}{15} + \frac{1}{30} = \frac{2}{30} + \frac{1}{30} = \frac{3}{30} = \frac{1}{10}$. ✓
:::
:::
