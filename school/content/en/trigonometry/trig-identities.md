The equation $\sin\theta = \dfrac12$ is true for some angles and false for others; solving it means finding the angles that work. But $\sin^2\theta + \cos^2\theta = 1$ is true for **every** angle you try: $\theta = 30^\circ$ gives $\dfrac14 + \dfrac34 = 1$, $\theta = 200^\circ$ gives $0.117\ldots + 0.883\ldots = 1$. A statement like this is called an **identity**, and identities are the tools of trigonometric algebra. They let us replace one expression by another that is easier to work with, find one ratio from another without a calculator, and turn hard equations into ones we can solve.

Identities are to trigonometry what the rules of algebra, such as $a(b + c) = ab + ac$, are to ordinary expressions: they never change the value of anything, only its form, and choosing the right form is most of the skill. Almost all of them grow from two facts about the unit circle. This lesson proves those two fundamental identities, introduces three new functions — secant, cosecant and cotangent — with their own identities, and shows how to prove that a given identity is true.

## Identities

::: definition Identity {#def-identity}
An **identity** is an equation that is true for every value of the variable for which both sides are defined. To stress that an equation is an identity, we may write $\equiv$ ("is identically equal to") in place of $=$.
:::

For example, $(x + 1)^2 \equiv x^2 + 2x + 1$ is an identity, while $(x + 1)^2 = 4$ is an equation with just two solutions. A single counter-example is enough to show that something is *not* an identity; to show that it *is*, we need a proof that covers every value.

Trying a few values is still a good habit. It cannot prove an identity, but it quickly exposes a false one, and it is a cheap check on your algebra. Pick an angle that is not special, such as $\theta = 20^\circ$, so that accidental coincidences are unlikely: at $\theta = 0^\circ$ or $45^\circ$ many different expressions happen to take the same value.

::: example Identity or not? {#ex-test}
Decide whether each statement is an identity: (a) $\sin 2\theta \equiv 2\sin\theta$; (b) $\cos^2\theta - \sin^2\theta \equiv 1 - 2\sin^2\theta$.
::: solution
(a) Try $\theta = 90^\circ$: the left side is $\sin 180^\circ = 0$ and the right side is $2\sin 90^\circ = 2$. One counter-example is enough: this is **not** an identity. The sine function does not let you take a factor outside the bracket, just as $\sqrt{4x}$ is not $4\sqrt{x}$.

(b) Try $\theta = 20^\circ$: both sides come to $0.766\ldots$, which suggests an identity but proves nothing. A proof: replace $\cos^2\theta$ by $1 - \sin^2\theta$ on the left, which gives $1 - \sin^2\theta - \sin^2\theta = 1 - 2\sin^2\theta$, the right side. So (b) **is** an identity. (Both sides equal $\cos 2\theta$, as [[trigonometry/addition-formulae]] will show.)
:::
:::

## The two fundamental identities

::: theorem The tangent identity {#thm-tan}
For every angle $\theta$ with $\cos\theta \ne 0$,

$$
\tan\theta \equiv \frac{\sin\theta}{\cos\theta}.
$$ {#eq-tan}
:::

::: proof
For any angle this is the definition of $\tan\theta$ in [[trigonometry/trig-graphs#def-unit-circle]]. It also agrees with the right-angled triangle definition: for an acute angle,

$$
\frac{\sin\theta}{\cos\theta} = \frac{\text{opp}/\text{hyp}}{\text{adj}/\text{hyp}} = \frac{\text{opp}}{\text{adj}} = \tan\theta,
$$

since the hypotenuse cancels.
:::

::: theorem The Pythagorean identity {#thm-pythagorean}
For every angle $\theta$,

$$
\sin^2\theta + \cos^2\theta \equiv 1.
$$ {#eq-pythagorean}
:::

::: proof
The point $P = (\cos\theta, \sin\theta)$ lies on the unit circle, at distance $1$ from the origin. By Pythagoras' theorem (the distance formula), $\cos^2\theta + \sin^2\theta = OP^2 = 1$.
:::

For an acute angle there is an even more direct picture. In a right-angled triangle with hypotenuse $1$, the opposite side is $\sin\theta$ and the adjacent side is $\cos\theta$, so the identity is Pythagoras' theorem for that triangle, word for word. With a hypotenuse $h$, the sides are $h\sin\theta$ and $h\cos\theta$, and Pythagoras gives $h^2\sin^2\theta + h^2\cos^2\theta = h^2$; dividing by $h^2$ gives the identity again. That is why it is called the *Pythagorean* identity, and why it is the single most used fact in trigonometry.

::: widget plot
f: sin(x)^2; cos(x)^2; sin(x)^2 + cos(x)^2
x: -2pi, 2pi
y: -0.2, 1.4
piticks: true
labels: y = \sin^2 x; y = \cos^2 x; y = \sin^2 x + \cos^2 x
caption: The graphs of $\sin^2 x$ and $\cos^2 x$ (here $x$ in radians) are mirror images about the line $y = \tfrac12$. Where one goes up, the other comes down by exactly the same amount, so their sum is the constant line $y = 1$.
:::

::: remark Notation
$\sin^2\theta$ means $(\sin\theta)^2$, the square of the sine; it does *not* mean $\sin(\theta^2)$ or $\sin(\sin\theta)$. The same goes for any positive power: $\cos^3\theta = (\cos\theta)^3$. The power $-1$ is the exception: $\sin^{-1}x$ means the inverse sine, not $\dfrac{1}{\sin x}$.
:::

The Pythagorean identity has two useful rearrangements:

$$
\sin^2\theta \equiv 1 - \cos^2\theta, \qquad \cos^2\theta \equiv 1 - \sin^2\theta.
$$

::: warning The same angle in both terms
The identity needs the *same* angle in both terms: $\sin^2 3x + \cos^2 3x = 1$ is true, but $\sin^2 2x + \cos^2 x$ is not $1$ in general (at $x = 45^\circ$ it is $1 + \dfrac12$). Also, $\sin^2\theta + \cos^2\theta = 1$ does not mean $\sin\theta + \cos\theta = 1$: squaring does not split over a sum. At $\theta = 45^\circ$, $\sin\theta + \cos\theta = \sqrt2$.
:::

They let you find one ratio from another. The square root gives two signs, and the quadrant decides which is right.

::: example One ratio from another {#ex-ratio}
Given that $\sin\theta = \dfrac35$ and that $\theta$ is obtuse, find the exact values of $\cos\theta$ and $\tan\theta$.
::: solution
By [[#thm-pythagorean]], $\cos^2\theta = 1 - \dfrac{9}{25} = \dfrac{16}{25}$, so $\cos\theta = \pm\dfrac45$. An obtuse angle is in the second quadrant, where cosine is negative, so $\cos\theta = -\dfrac45$. Then by [[#thm-tan]],

$$
\tan\theta = \frac{3/5}{-4/5} = -\frac34.
$$

A sketch of a $3$-$4$-$5$ triangle gives the sizes; the quadrant gives the signs.
:::
:::

::: quiz
If $\cos\theta = \dfrac{5}{13}$ and $270^\circ < \theta < 360^\circ$, what is $\sin\theta$?
- [ ] $\dfrac{12}{13}$
- [x] $-\dfrac{12}{13}$
- [ ] $\dfrac{8}{13}$
- [ ] $-\dfrac{8}{13}$
::: solution
$\sin^2\theta = 1 - \dfrac{25}{169} = \dfrac{144}{169}$, so $\sin\theta = \pm\dfrac{12}{13}$. In the fourth quadrant sine is negative: $\sin\theta = -\dfrac{12}{13}$. ($\dfrac{8}{13}$ comes from the mistake $1 - \dfrac{5}{13}$, forgetting to square.)
:::
:::

## Proving identities

To prove an identity, start from one side and transform it, step by step, using algebra and known identities, until you reach the other side. Some guidelines help:

- Start with the more complicated side; it gives you more to work with.
- If you are stuck, write everything in terms of $\sin\theta$ and $\cos\theta$.
- Look for $\sin^2\theta + \cos^2\theta$, or for $1 - \sin^2\theta$ and $1 - \cos^2\theta$, which can be replaced.
- Use ordinary algebra: common denominators, factorising, the difference of two squares.

::: example Expanding a square {#ex-square}
Prove that $(\sin\theta + \cos\theta)^2 \equiv 1 + 2\sin\theta\cos\theta$.
::: solution
Start with the left-hand side and expand:

$$
\begin{aligned}
(\sin\theta + \cos\theta)^2 &\equiv \sin^2\theta + 2\sin\theta\cos\theta + \cos^2\theta \\
&\equiv (\sin^2\theta + \cos^2\theta) + 2\sin\theta\cos\theta \\
&\equiv 1 + 2\sin\theta\cos\theta,
\end{aligned}
$$

which is the right-hand side.
:::
:::

::: example A fraction {#ex-fraction}
Prove that $\dfrac{1 - \cos^2\theta}{\sin\theta\cos\theta} \equiv \tan\theta$, for $\sin\theta \ne 0$ and $\cos\theta \ne 0$.
::: solution
On the left, replace $1 - \cos^2\theta$ by $\sin^2\theta$ and cancel one factor of $\sin\theta$:

$$
\frac{1 - \cos^2\theta}{\sin\theta\cos\theta} \equiv \frac{\sin^2\theta}{\sin\theta\cos\theta} \equiv \frac{\sin\theta}{\cos\theta} \equiv \tan\theta.
$$
:::
:::

Identities are not only for proofs. Often they turn an expression with several different functions into one with a single function, whose behaviour is then easy to read off.

::: example Largest and smallest values {#ex-range}
Show that $3\sin^2\theta + 2\cos^2\theta$ can be written as $2 + \sin^2\theta$, and hence find its greatest and least values.
::: solution
Split $3\sin^2\theta$ as $2\sin^2\theta + \sin^2\theta$:

$$
3\sin^2\theta + 2\cos^2\theta \equiv 2(\sin^2\theta + \cos^2\theta) + \sin^2\theta \equiv 2 + \sin^2\theta.
$$

Since $\sin\theta$ takes every value from $-1$ to $1$, its square $\sin^2\theta$ takes every value from $0$ to $1$. So the expression takes every value from $2$ (when $\sin\theta = 0$, for example $\theta = 0^\circ$) to $3$ (when $\sin\theta = \pm1$, for example $\theta = 90^\circ$). The greatest value is $3$ and the least is $2$.
:::
:::

::: warning Do not assume what you are proving
A proof must not start by writing the identity down and "doing the same to both sides" until something true appears, such as $1 = 1$. Steps that are not reversible — squaring, multiplying by zero — can turn a false statement into a true one: from $1 = -1$, squaring gives $1 = 1$. Work on one side only, or transform each side separately into the same expression.
:::

::: remark Where an identity holds
Most trigonometric identities hold only where both sides make sense. For instance $\dfrac{\sin\theta}{\tan\theta} \equiv \cos\theta$ is true for every angle where $\tan\theta$ is defined and not zero, but at $\theta = 0^\circ$ the left side is $\dfrac00$, which has no value, while the right side is $1$. The graph of the left side is the cosine curve with a gap at every multiple of $90^\circ$. In proofs we usually state such restrictions once, at the start, and then not worry about them; but when an identity is used to *solve* an equation, any solutions at the excluded angles must be thrown away.
:::

## Secant, cosecant and cotangent

Three more functions are the reciprocals of the first three. They save writing and appear naturally in calculus.

::: definition Reciprocal functions {#def-reciprocal}
For angles where the denominators are not zero,

$$
\sec\theta = \frac{1}{\cos\theta}, \qquad \operatorname{cosec}\theta = \frac{1}{\sin\theta}, \qquad \cot\theta = \frac{1}{\tan\theta} = \frac{\cos\theta}{\sin\theta}.
$$

These are the **secant**, **cosecant** and **cotangent** of $\theta$. Cosecant is also written $\csc\theta$.
:::

Why bother with new names for things we could write as fractions? Partly to save writing — $\sec^2 x$ is quicker than $\dfrac{1}{\cos^2 x}$ — and partly because these functions turn up on their own in calculus and in geometry, as the picture of the unit circle and its tangent later in this section shows. A memory aid: the *third* letter of each name tells you which function is underneath — se**c** is $\dfrac{1}{\cos}$, co**s**ec is $\dfrac{1}{\sin}$, co**t** is $\dfrac{1}{\tan}$.

Since they are reciprocals, the new functions take their signs from the old ones: $\sec\theta$ is positive wherever $\cos\theta$ is, and so on, so the CAST diagram of [[trigonometry/trig-graphs]] still applies. And each new function is undefined exactly where its partner is zero: $\sec\theta$ where $\cos\theta = 0$, $\operatorname{cosec}\theta$ and $\cot\theta$ where $\sin\theta = 0$. (At $90^\circ$, where $\tan\theta$ is undefined, we take $\cot 90^\circ = \dfrac{\cos 90^\circ}{\sin 90^\circ} = 0$.)

::: example Exact values of the reciprocal functions {#ex-recip-values}
Find the exact values of (a) $\operatorname{cosec} 210^\circ$; (b) $\sec 135^\circ$; (c) $\cot 120^\circ$.
::: solution
(a) $\sin 210^\circ = -\sin 30^\circ = -\dfrac12$, so $\operatorname{cosec} 210^\circ = -2$.

(b) $\cos 135^\circ = -\cos 45^\circ = -\dfrac{1}{\sqrt2}$, so $\sec 135^\circ = -\sqrt2$.

(c) $\tan 120^\circ = -\tan 60^\circ = -\sqrt3$, so $\cot 120^\circ = -\dfrac{1}{\sqrt3} = -\dfrac{\sqrt3}{3}$.

In each case: find the value of the ordinary function with a reference angle and the right sign, then take the reciprocal. A calculator has no sec key, so this is also how to evaluate them numerically: $\sec 1.3 = 1 \div \cos 1.3 \approx 3.738$ in radian mode.
:::
:::

The graphs follow from the graphs of the original functions. Where $\cos x = \pm1$, $\sec x = \pm 1$; where $\cos x$ is small, $\sec x$ is large; and where $\cos x = 0$, $\sec x$ has a vertical asymptote. So $\sec x$ has period $360^\circ$, range $y \le -1$ or $y \ge 1$, and asymptotes at $x = 90^\circ + 180^\circ k$. The graph of $\operatorname{cosec} x$ is the graph of $\sec x$ moved $90^\circ$ to the right, with asymptotes at multiples of $180^\circ$. The graph of $\cot x$ has period $180^\circ$, asymptotes at multiples of $180^\circ$, and zeros where $\tan x$ has its asymptotes.

::: widget plot
f: cos(x*pi/180); 1/cos(x*pi/180); 1/sin(x*pi/180)
x: -360, 360
y: -4, 4
labels: y = \cos x; y = \sec x; y = \operatorname{cosec} x
vlines: -270; -90; 90; 270
caption: The graph of $\sec x$ (degrees) against $\cos x$: each branch of $\sec x$ touches the cosine curve at its peaks and troughs and shoots off to infinity where the cosine is zero (the dashed lines). The cosecant graph is the same shape shifted $90^\circ$ to the right.
:::

::: theorem Identities for sec and cosec {#thm-sec}
For every angle where both sides are defined,

$$
1 + \tan^2\theta \equiv \sec^2\theta \qquad\text{and}\qquad 1 + \cot^2\theta \equiv \operatorname{cosec}^2\theta.
$$ {#eq-sec}
:::

::: proof
Divide $\sin^2\theta + \cos^2\theta \equiv 1$ by $\cos^2\theta$ (allowed where $\cos\theta \ne 0$):

$$
\frac{\sin^2\theta}{\cos^2\theta} + \frac{\cos^2\theta}{\cos^2\theta} \equiv \frac{1}{\cos^2\theta}, \qquad\text{that is}\qquad \tan^2\theta + 1 \equiv \sec^2\theta.
$$

Dividing instead by $\sin^2\theta$ (where $\sin\theta \ne 0$) gives $1 + \cot^2\theta \equiv \operatorname{cosec}^2\theta$.
:::

::: example From tan to sec {#ex-tan-sec}
Given that $\tan\theta = 2$ and $180^\circ < \theta < 270^\circ$, find the exact values of $\sec\theta$ and $\sin\theta$.
::: solution
By [[#thm-sec]], $\sec^2\theta = 1 + 4 = 5$, so $\sec\theta = \pm\sqrt5$. In the third quadrant cosine is negative, so $\sec\theta$ is too: $\sec\theta = -\sqrt5$ and $\cos\theta = -\dfrac{1}{\sqrt5}$. Then

$$
\sin\theta = \tan\theta\cos\theta = 2 \times \left(-\frac{1}{\sqrt5}\right) = -\frac{2}{\sqrt5} = -\frac{2\sqrt5}{5}.
$$

Check: $\sin^2\theta + \cos^2\theta = \dfrac45 + \dfrac15 = 1$.
:::
:::

::: example Proving with reciprocals {#ex-sec-proof}
Prove that $\sec\theta - \cos\theta \equiv \sin\theta\tan\theta$.
::: solution
Write the left-hand side in terms of $\cos\theta$ and use a common denominator:

$$
\sec\theta - \cos\theta \equiv \frac{1}{\cos\theta} - \cos\theta \equiv \frac{1 - \cos^2\theta}{\cos\theta} \equiv \frac{\sin^2\theta}{\cos\theta} \equiv \sin\theta \cdot \frac{\sin\theta}{\cos\theta} \equiv \sin\theta\tan\theta.
$$
:::
:::

::: example Two fractions {#ex-two-fractions}
Prove that $\dfrac{\cos\theta}{1 - \sin\theta} - \dfrac{\cos\theta}{1 + \sin\theta} \equiv 2\tan\theta$.
::: solution
Use the common denominator $(1 - \sin\theta)(1 + \sin\theta) = 1 - \sin^2\theta = \cos^2\theta$:

$$
\begin{aligned}
\frac{\cos\theta}{1 - \sin\theta} - \frac{\cos\theta}{1 + \sin\theta} &\equiv \frac{\cos\theta(1 + \sin\theta) - \cos\theta(1 - \sin\theta)}{1 - \sin^2\theta} \\
&\equiv \frac{2\sin\theta\cos\theta}{\cos^2\theta} \equiv \frac{2\sin\theta}{\cos\theta} \equiv 2\tan\theta.
\end{aligned}
$$

The difference of two squares, $(1 - \sin\theta)(1 + \sin\theta) = 1 - \sin^2\theta$, followed by the Pythagorean identity, is a pattern that appears again and again.
:::
:::

::: example Tangent plus cotangent {#ex-tan-cot}
Prove that $\tan\theta + \cot\theta \equiv \sec\theta\operatorname{cosec}\theta$.
::: solution
Neither side is obviously simpler, so write both in terms of $\sin\theta$ and $\cos\theta$. The left-hand side becomes

$$
\frac{\sin\theta}{\cos\theta} + \frac{\cos\theta}{\sin\theta} \equiv \frac{\sin^2\theta + \cos^2\theta}{\sin\theta\cos\theta} \equiv \frac{1}{\sin\theta\cos\theta},
$$

and the right-hand side is $\dfrac{1}{\cos\theta} \cdot \dfrac{1}{\sin\theta} = \dfrac{1}{\sin\theta\cos\theta}$ as well. Both sides have been transformed into the same expression, so the identity holds wherever $\sin\theta$ and $\cos\theta$ are both non-zero. Writing everything in sines and cosines is rarely the shortest route, but it is a route that always works.
:::
:::

::: example Rewriting in one function {#ex-one-function}
Write $2\tan^2\theta - \sec\theta$ in terms of $\sec\theta$ only.
::: solution
Replace $\tan^2\theta$ by $\sec^2\theta - 1$, from [[#thm-sec]]:

$$
2\tan^2\theta - \sec\theta \equiv 2(\sec^2\theta - 1) - \sec\theta \equiv 2\sec^2\theta - \sec\theta - 2.
$$

This is a quadratic expression in $\sec\theta$. Rewriting in a single function like this is the first step in solving equations such as $2\tan^2\theta - \sec\theta = 1$: it becomes $2\sec^2\theta - \sec\theta - 3 = 0$, which factorises as $(2\sec\theta - 3)(\sec\theta + 1) = 0$. We finish equations like this in [[trigonometry/trig-equations]].
:::
:::

::: quiz
Which expression is identically equal to $\sec^2\theta - \tan^2\theta$?
- [x] $1$
- [ ] $0$
- [ ] $\cos^2\theta$
- [ ] $\sec^2\theta\,(1 - \sin\theta)$
::: solution
From $1 + \tan^2\theta \equiv \sec^2\theta$, subtracting $\tan^2\theta$ gives $\sec^2\theta - \tan^2\theta \equiv 1$.
:::
:::

::: quiz
For which angle between $0^\circ$ and $360^\circ$ is $\sec\theta$ undefined?
- [ ] $0^\circ$
- [x] $270^\circ$
- [ ] $180^\circ$
- [ ] $45^\circ$
::: solution
$\sec\theta = \dfrac{1}{\cos\theta}$ is undefined where $\cos\theta = 0$, that is at $90^\circ$ and $270^\circ$. At $0^\circ$ and $180^\circ$ it is $1$ and $-1$; it is $\operatorname{cosec}\theta$ and $\cot\theta$ that are undefined there.
:::
:::

::: intuition The identities in one picture
Draw the unit circle and the tangent line $x = 1$. For an acute angle $\theta$, the arm meets the circle at $P = (\cos\theta, \sin\theta)$ and the tangent line at $T = (1, \tan\theta)$, at distance $OT = \sec\theta$ from the origin. Triangle $OAT$, with $A = (1, 0)$, has a right angle at $A$, sides $1$ and $\tan\theta$ and hypotenuse $\sec\theta$: Pythagoras in it is exactly $1 + \tan^2\theta = \sec^2\theta$. This picture is where the names come from: $\tan\theta$ is a length along a *tangent* to the circle, and $\sec\theta$ along a line that cuts it (Latin *secare*, to cut).
:::

::: application Identities in calculus and physics
Identities are used constantly to change expressions into forms that can be differentiated or integrated: $\sin^2\theta$ is awkward to integrate, but the identities of [[trigonometry/addition-formulae]] turn it into something easy. In physics, the Pythagorean identity says that the energy of an object oscillating on a spring, split between kinetic and potential energy, keeps the same total: one share grows like $\cos^2$ while the other shrinks like $\sin^2$.
:::

::: remark Which identity to use?
When you are stuck on a proof, look at what the target side contains. If it has only $\sin\theta$, aim to remove $\cos\theta$ by $\cos^2\theta = 1 - \sin^2\theta$; if it has $\sec\theta$ and $\tan\theta$, the identity $1 + \tan^2\theta = \sec^2\theta$ is probably needed; if it has $\operatorname{cosec}\theta$ and $\cot\theta$, use $1 + \cot^2\theta = \operatorname{cosec}^2\theta$. A denominator such as $1 - \sin\theta$ or $1 + \cos\theta$ often wants to be multiplied by its partner, $1 + \sin\theta$ or $1 - \cos\theta$, to make a difference of two squares. And it is fine to work on both sides separately until they meet in the middle, as long as every step is an identity in its own right.
:::

::: history
The six functions came into use gradually. Sines, and tables of tangents and cotangents for shadow lengths, were used by astronomers in India and the medieval Islamic world. The Latin names *tangens* and *secans* were introduced by the Danish mathematician Thomas Fincke in his *Geometria rotundi* of 1583. Secants soon found a practical use: around 1599 Edward Wright computed tables of "meridional parts" for Mercator's map projection by adding up secants, so that sailors could draw straight compass courses on the map.
:::

## Where this leads

Identities turn hard equations into easy ones: in [[trigonometry/trig-equations]], an equation such as $2\cos^2 x + \sin x = 1$ becomes a quadratic in $\sin x$ once $\cos^2 x$ is replaced by $1 - \sin^2 x$. [[trigonometry/addition-formulae]] adds a new family of identities for $\sin(A + B)$, $\cos 2A$ and more, and in [[differentiation/exponentials-and-trig]] the identity $1 + \tan^2 x = \sec^2 x$ appears as the derivative of $\tan x$. Later still, in integration, identities are the main tool for rewriting an expression into a form that can be integrated, so the fluency you build here in choosing the right identity pays off for a long time.

::: summary
- An identity is true for every value of the variable where both sides are defined; write $\equiv$.
- $\tan\theta \equiv \dfrac{\sin\theta}{\cos\theta}$ and $\sin^2\theta + \cos^2\theta \equiv 1$ (from the unit circle).
- To find one ratio from another, use $\sin^2\theta + \cos^2\theta = 1$ for the size and the quadrant for the sign.
- $\sec\theta = \dfrac{1}{\cos\theta}$, $\operatorname{cosec}\theta = \dfrac{1}{\sin\theta}$, $\cot\theta = \dfrac{1}{\tan\theta}$.
- $1 + \tan^2\theta \equiv \sec^2\theta$ and $1 + \cot^2\theta \equiv \operatorname{cosec}^2\theta$.
- To prove an identity, work from one side to the other; write in sines and cosines, use common denominators and $1 - \sin^2\theta = \cos^2\theta$.
:::

## Exercises

::: exercise Cosine from sine {level=1 check="12/13"}
The angle $\theta$ is acute and $\sin\theta = \dfrac{5}{13}$. Find the exact value of $\cos\theta$.
::: solution
$\cos^2\theta = 1 - \dfrac{25}{169} = \dfrac{144}{169}$, and cosine is positive for an acute angle, so $\cos\theta = \dfrac{12}{13}$.
:::
:::

::: exercise A secant {level=1 check="2"}
Find the exact value of $\sec 60^\circ$.
::: solution
$\sec 60^\circ = \dfrac{1}{\cos 60^\circ} = \dfrac{1}{1/2} = 2$.
:::
:::

::: exercise Cot and cosec {level=1 check="3"}
Find the exact value of $\cot 45^\circ + \operatorname{cosec} 30^\circ$.
::: solution
$\cot 45^\circ = \dfrac{1}{\tan 45^\circ} = 1$ and $\operatorname{cosec} 30^\circ = \dfrac{1}{\sin 30^\circ} = 2$, so the sum is $3$.
:::
:::

::: exercise Cosine from tangent {level=2 check="-1/sqrt(5)"}
Given that $\tan\theta = -2$ and $90^\circ < \theta < 180^\circ$, find the exact value of $\cos\theta$.
::: solution
$\sec^2\theta = 1 + \tan^2\theta = 5$, so $\cos^2\theta = \dfrac15$ and $\cos\theta = \pm\dfrac{1}{\sqrt5}$. In the second quadrant cosine is negative: $\cos\theta = -\dfrac{1}{\sqrt5} = -\dfrac{\sqrt5}{5}$.
:::
:::

::: exercise Difference of two squares {level=2}
Prove that $(1 - \sin\theta)(1 + \sin\theta) \equiv \cos^2\theta$, and deduce that $\dfrac{\cos\theta}{1 - \sin\theta} \equiv \dfrac{1 + \sin\theta}{\cos\theta}$ wherever both sides are defined.
::: solution
$(1 - \sin\theta)(1 + \sin\theta) \equiv 1 - \sin^2\theta \equiv \cos^2\theta$. Where $\sin\theta \ne 1$ and $\cos\theta \ne 0$, divide both sides of $(1 - \sin\theta)(1 + \sin\theta) \equiv \cos\theta \cdot \cos\theta$ by $(1 - \sin\theta)\cos\theta$, which is not zero:

$$
\frac{1 + \sin\theta}{\cos\theta} \equiv \frac{\cos\theta}{1 - \sin\theta}.
$$
:::
:::

::: exercise A product {level=2 check="1"}
Simplify $\sin\theta\cot\theta\sec\theta$ as far as possible, for angles where it is defined.
::: solution
$\sin\theta \cdot \dfrac{\cos\theta}{\sin\theta} \cdot \dfrac{1}{\cos\theta} = 1$. The expression is identically equal to $1$.
:::
:::

::: exercise Cosecant from cotangent {level=2 check="-5/4"}
Given that $\cot\theta = \dfrac34$ and that $\theta$ is reflex (between $180^\circ$ and $360^\circ$), find the exact value of $\operatorname{cosec}\theta$.
::: hint
Use $1 + \cot^2\theta = \operatorname{cosec}^2\theta$, then decide the quadrant.
:::
::: solution
$\operatorname{cosec}^2\theta = 1 + \dfrac{9}{16} = \dfrac{25}{16}$, so $\operatorname{cosec}\theta = \pm\dfrac54$. The cotangent is positive, so $\theta$ is in the first or third quadrant; being reflex, it is in the third, where sine (and therefore cosecant) is negative. So $\operatorname{cosec}\theta = -\dfrac54$, and $\sin\theta = -\dfrac45$.
:::
:::

::: exercise Fourth powers {level=3}
Prove that $\sec^4\theta - \tan^4\theta \equiv 1 + 2\tan^2\theta$.
::: hint
The left-hand side is a difference of two squares.
:::
::: solution
Factorise and use $\sec^2\theta - \tan^2\theta \equiv 1$ from [[#thm-sec]]:

$$
\sec^4\theta - \tan^4\theta \equiv (\sec^2\theta - \tan^2\theta)(\sec^2\theta + \tan^2\theta) \equiv 1 \times (1 + \tan^2\theta + \tan^2\theta) \equiv 1 + 2\tan^2\theta.
$$

In the second bracket, $\sec^2\theta$ was replaced by $1 + \tan^2\theta$. Spotting a difference of two squares is often the key to identities with fourth powers.
:::
:::

::: exercise Adding reciprocals {level=3}
Prove that $\dfrac{1}{1 - \sin\theta} + \dfrac{1}{1 + \sin\theta} \equiv 2\sec^2\theta$.
::: hint
Use a common denominator and the difference of two squares.
:::
::: solution
$$
\frac{1}{1 - \sin\theta} + \frac{1}{1 + \sin\theta} \equiv \frac{(1 + \sin\theta) + (1 - \sin\theta)}{(1 - \sin\theta)(1 + \sin\theta)} \equiv \frac{2}{1 - \sin^2\theta} \equiv \frac{2}{\cos^2\theta} \equiv 2\sec^2\theta.
$$
:::
:::

::: exercise A product from a sum {level=3 check="0.22"}
Given that $\sin\theta + \cos\theta = 1.2$, find the value of $\sin\theta\cos\theta$.
::: hint
Square both sides and use [[#ex-square]].
:::
::: solution
Squaring, $(\sin\theta + \cos\theta)^2 = 1.44$. By [[#ex-square]], the left-hand side is $1 + 2\sin\theta\cos\theta$, so $2\sin\theta\cos\theta = 0.44$ and $\sin\theta\cos\theta = 0.22$.
:::
:::

::: exercise Eliminating the angle {level=3 check="1"}
A curve is given by $x = 3\sec\theta$ and $y = 2\tan\theta$. Find the value of $\dfrac{x^2}{9} - \dfrac{y^2}{4}$, and hence give an equation of the curve without $\theta$.
::: hint
Write $\sec\theta$ and $\tan\theta$ in terms of $x$ and $y$, then use [[#thm-sec]].
:::
::: solution
$\sec\theta = \dfrac{x}{3}$ and $\tan\theta = \dfrac{y}{2}$. By [[#thm-sec]], $\sec^2\theta - \tan^2\theta = 1$, so

$$
\frac{x^2}{9} - \frac{y^2}{4} = 1.
$$

The value is $1$ for every $\theta$, and this is the equation of the curve (a hyperbola).
:::
:::
