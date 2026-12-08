Is $\sin(A + B)$ the same as $\sin A + \sin B$? Try $A = 30^\circ$ and $B = 60^\circ$: the left side is $\sin 90^\circ = 1$, while the right side is $\dfrac12 + \dfrac{\sqrt3}{2} \approx 1.37$. So the sine of a sum is not the sum of the sines. But there *is* a formula for $\sin(A + B)$ in terms of the sines and cosines of $A$ and $B$, and it is one of the most useful facts in mathematics.

Formulas like these were first needed to build tables: if you know the sines of $30^\circ$ and $45^\circ$ exactly, an addition formula gives the sine of $75^\circ$ and of $15^\circ$ with no measuring at all, and repeated use fills in a whole table from a few known values. Today their main uses are in algebra and calculus, but the idea is the same — building new values and new identities out of known ones.

This lesson proves the **addition formulae** for sine, cosine and tangent, and draws two families of results from them. The **double-angle formulae** express $\sin 2A$ and $\cos 2A$ through $\sin A$ and $\cos A$. And the expression $a\sin x + b\cos x$, the sum of a sine wave and a cosine wave, turns out to be a single sine wave $R\sin(x + \alpha)$, which makes its greatest value and its equations easy.

## The addition formulae

Everything rests on one formula, for the cosine of a difference. The others follow from it with a few substitutions. The proof below computes one distance in two different ways — once from the coordinates of two points on the unit circle, and once after rotating the picture so that one of the points sits on the $x$-axis — and sets the two answers equal. Comparing two calculations of the same quantity is one of the most common ideas in proofs, and it appeared already in the proof of the sine rule in [[trigonometry/sine-and-cosine-rules]], where the area of a triangle was computed three ways.

::: theorem Cosine of a difference {#thm-cos-diff}
For all angles $A$ and $B$,

$$
\cos(A - B) = \cos A\cos B + \sin A\sin B.
$$ {#eq-cos-diff}
:::

::: proof
Take the points $P = (\cos A, \sin A)$ and $Q = (\cos B, \sin B)$ on the unit circle. By the distance formula,

$$
\begin{aligned}
PQ^2 &= (\cos A - \cos B)^2 + (\sin A - \sin B)^2 \\
&= (\cos^2 A + \sin^2 A) + (\cos^2 B + \sin^2 B) - 2(\cos A\cos B + \sin A\sin B) \\
&= 2 - 2(\cos A\cos B + \sin A\sin B).
\end{aligned}
$$

Now rotate the whole picture about the origin through $-B$. Rotation does not change distances. It moves $Q$ to the point for angle $B - B = 0$, that is $(1, 0)$, and $P$ to the point for $A - B$, that is $\bigl(\cos(A - B), \sin(A - B)\bigr)$. So also

$$
PQ^2 = \bigl(\cos(A - B) - 1\bigr)^2 + \sin^2(A - B) = \cos^2(A - B) + \sin^2(A - B) - 2\cos(A - B) + 1 = 2 - 2\cos(A - B).
$$

The two calculations describe the same length, so they must agree. Comparing the two expressions for $PQ^2$ gives $\cos(A - B) = \cos A\cos B + \sin A\sin B$. Because the definitions of [[trigonometry/trig-graphs]] work for every angle, so does the proof.
:::

::: theorem The addition formulae {#thm-addition}
For all angles $A$ and $B$,

$$
\begin{aligned}
\sin(A \pm B) &= \sin A\cos B \pm \cos A\sin B, \\
\cos(A \pm B) &= \cos A\cos B \mp \sin A\sin B, \\
\tan(A \pm B) &= \frac{\tan A \pm \tan B}{1 \mp \tan A\tan B},
\end{aligned}
$$

where the upper signs go together and the lower signs go together, and the tangent formula holds wherever all the tangents are defined.
:::

::: proof
**Cosine of a sum.** Replace $B$ by $-B$ in [[#eq-cos-diff]] and use $\cos(-B) = \cos B$, $\sin(-B) = -\sin B$:

$$
\cos(A + B) = \cos A\cos B - \sin A\sin B.
$$

**Sine.** From [[#eq-cos-diff]] with $A = 90^\circ$: $\cos(90^\circ - B) = 0 \cdot \cos B + 1 \cdot \sin B = \sin B$ for every angle $B$, and similarly $\sin(90^\circ - B) = \cos B$ (apply the first fact to $90^\circ - B$). Then

$$
\sin(A + B) = \cos\bigl((90^\circ - A) - B\bigr) = \cos(90^\circ - A)\cos B + \sin(90^\circ - A)\sin B = \sin A\cos B + \cos A\sin B.
$$

Replacing $B$ by $-B$ gives $\sin(A - B) = \sin A\cos B - \cos A\sin B$.

**Tangent.** Divide the sine formula by the cosine formula, then divide the numerator and the denominator by $\cos A\cos B$:

$$
\tan(A + B) = \frac{\sin A\cos B + \cos A\sin B}{\cos A\cos B - \sin A\sin B} = \frac{\tan A + \tan B}{1 - \tan A\tan B},
$$

and replacing $B$ by $-B$ (with $\tan(-B) = -\tan B$) gives the difference formula.
:::

::: remark When the tangent formula fails
The formula for $\tan(A + B)$ has the denominator $1 - \tan A\tan B$, which is zero when $\tan A\tan B = 1$. That happens exactly when $A + B$ is an odd multiple of $90^\circ$ — for example $A = 30^\circ$ and $B = 60^\circ$, with $\tan 30^\circ\tan 60^\circ = 1$ — and then $\tan(A + B)$ itself is undefined, so the formula fails exactly where it should. In the same spirit, $\tan A\tan B = -1$ is the condition for two lines with gradients $\tan A$ and $\tan B$ to be perpendicular, as in [[sequences-and-graphs/parallel-and-perpendicular]]; there the formula for $\tan(A - B)$ has a zero denominator, because the angle between the lines is $90^\circ$.
:::

::: warning Watch the signs in the cosine formula
In $\cos(A + B) = \cos A\cos B - \sin A\sin B$, the sign in the middle is the **opposite** of the sign in the bracket; in the sine formula it is the same. A quick test: put $B = A$ in the cosine formulae. $\cos(A - A) = \cos^2 A + \sin^2 A = 1 = \cos 0$, which is right; if you had the sign wrong you would get $\cos^2 A - \sin^2 A$, which is not always $1$.
:::

::: example Exact values {#ex-exact}
Find the exact values of $\sin 75^\circ$ and $\tan 15^\circ$.
::: solution
Write $75^\circ = 45^\circ + 30^\circ$ and use the exact values of [[trigonometry/exact-values]]:

$$
\sin 75^\circ = \sin 45^\circ\cos 30^\circ + \cos 45^\circ\sin 30^\circ = \frac{\sqrt2}{2}\cdot\frac{\sqrt3}{2} + \frac{\sqrt2}{2}\cdot\frac12 = \frac{\sqrt6 + \sqrt2}{4}.
$$

For $\tan 15^\circ = \tan(45^\circ - 30^\circ)$:

$$
\tan 15^\circ = \frac{1 - \frac{1}{\sqrt3}}{1 + 1 \cdot \frac{1}{\sqrt3}} = \frac{\sqrt3 - 1}{\sqrt3 + 1} = \frac{(\sqrt3 - 1)^2}{(\sqrt3 + 1)(\sqrt3 - 1)} = \frac{4 - 2\sqrt3}{2} = 2 - \sqrt3,
$$

after multiplying top and bottom by $\sqrt3$ and then rationalising the denominator.
:::
:::

::: example Combining two angles {#ex-combine}
The angles $A$ and $B$ are acute, with $\sin A = \dfrac35$ and $\cos B = \dfrac{5}{13}$. Find the exact value of $\sin(A + B)$, and decide whether $A + B$ is acute or obtuse.
::: solution
From the Pythagorean identity, with positive values since the angles are acute: $\cos A = \dfrac45$ and $\sin B = \dfrac{12}{13}$. Then

$$
\sin(A + B) = \frac35\cdot\frac{5}{13} + \frac45\cdot\frac{12}{13} = \frac{15 + 48}{65} = \frac{63}{65}.
$$

The sine does not tell us whether $A + B$ is acute or obtuse, but the cosine does:

$$
\cos(A + B) = \frac45\cdot\frac{5}{13} - \frac35\cdot\frac{12}{13} = \frac{20 - 36}{65} = -\frac{16}{65} < 0,
$$

so $A + B$ is obtuse.
:::
:::

::: quiz
Which expression equals $\cos 50^\circ\cos 10^\circ - \sin 50^\circ\sin 10^\circ$?
- [ ] $\cos 40^\circ$
- [x] $\cos 60^\circ$
- [ ] $\sin 60^\circ$
- [ ] $\sin 40^\circ$
::: solution
This is the expansion of $\cos(A + B)$ with $A = 50^\circ$ and $B = 10^\circ$, so it equals $\cos 60^\circ = \dfrac12$.
:::
:::

::: example An equation with a compound angle {#ex-compound}
Solve $\sin(x + 30^\circ) = 2\cos x$ for $0^\circ \le x \le 360^\circ$.
::: solution
Expand the left-hand side with the exact values $\cos 30^\circ = \dfrac{\sqrt3}{2}$ and $\sin 30^\circ = \dfrac12$:

$$
\frac{\sqrt3}{2}\sin x + \frac12\cos x = 2\cos x \quad\Longrightarrow\quad \frac{\sqrt3}{2}\sin x = \frac32\cos x \quad\Longrightarrow\quad \sqrt3\sin x = 3\cos x.
$$

If $\cos x = 0$, this would force $\sin x = 0$ too, which is impossible; so we may divide by $\sqrt3\cos x$: $\tan x = \dfrac{3}{\sqrt3} = \sqrt3$. Hence $x = 60^\circ$ or $x = 240^\circ$. Check: $\sin 90^\circ = 1 = 2\cos 60^\circ$.
:::
:::

The addition formulae also prove identities and simplify expressions. Expanding both brackets and collecting terms is usually all that is needed; the skill is in noticing which terms cancel.

::: example Sums of sines and cosines {#ex-sums}
(a) Prove that $\sin(A + B) + \sin(A - B) \equiv 2\sin A\cos B$.

(b) Show that $\cos(x + 60^\circ) + \cos(x - 60^\circ) = \cos x$ for every $x$.
::: solution
(a) Expand both terms with [[#thm-addition]]:

$$
(\sin A\cos B + \cos A\sin B) + (\sin A\cos B - \cos A\sin B) \equiv 2\sin A\cos B,
$$

since the terms $\cos A\sin B$ cancel.

(b) In the same way the terms $\sin x\sin 60^\circ$ cancel, leaving $2\cos x\cos 60^\circ = 2 \cdot \dfrac12\cos x = \cos x$.

Read backwards, (a) turns a *product* of a sine and a cosine into a *sum* of two sines. That is useful in calculus, where sums are much easier to integrate than products, and in music and radio, where the product of two waves is heard as two separate tones.
:::
:::

::: intuition Rotation is behind it all
Turning a point about the origin through an angle $B$ sends the point for angle $A$ on the unit circle to the point for $A + B$. In coordinates, a rotation through $B$ sends $(x, y)$ to $(x\cos B - y\sin B,\ x\sin B + y\cos B)$. Apply this to $(\cos A, \sin A)$ and the new coordinates are exactly $\cos A\cos B - \sin A\sin B$ and $\sin A\cos B + \cos A\sin B$ — the right-hand sides of the addition formulae for $\cos(A + B)$ and $\sin(A + B)$. So the addition formulae are nothing more than the formula for a rotation, written out.
:::

::: remark What to learn by heart
Exam formula booklets usually list the addition formulae, but you should know them well enough to use them without looking, and to rebuild everything else from them: the double-angle formulae (put $B = A$), the forms of $\cos 2A$ (use $\sin^2 A + \cos^2 A = 1$), the squares formulae (rearrange $\cos 2A$) and the R-form (expand and compare). Knowing *how* each result is derived is worth more than a list of formulas, because it also tells you when a formula applies and what to do with a variation you have not seen before.
:::

## Double-angle formulae

Putting $B = A$ in the addition formulae gives formulae for twice an angle.

::: theorem Double-angle formulae {#thm-double}
For every angle $A$,

$$
\begin{aligned}
\sin 2A &= 2\sin A\cos A, \\
\cos 2A &= \cos^2 A - \sin^2 A = 2\cos^2 A - 1 = 1 - 2\sin^2 A, \\
\tan 2A &= \frac{2\tan A}{1 - \tan^2 A},
\end{aligned}
$$

the last wherever both sides are defined.
:::

::: proof
With $B = A$, [[#thm-addition]] gives $\sin 2A = \sin A\cos A + \cos A\sin A = 2\sin A\cos A$, $\cos 2A = \cos^2 A - \sin^2 A$ and $\tan 2A = \dfrac{2\tan A}{1 - \tan^2 A}$. The other two forms of $\cos 2A$ come from replacing $\sin^2 A$ by $1 - \cos^2 A$, or $\cos^2 A$ by $1 - \sin^2 A$.
:::

::: warning Doubling the angle does not double the sine
$\sin 2A$ is not $2\sin A$: at $A = 60^\circ$, $\sin 120^\circ = \dfrac{\sqrt3}{2}$ while $2\sin 60^\circ = \sqrt3$. The graph of $2\sin A$ is the sine wave stretched upwards to amplitude $2$; the graph of $\sin 2A$ keeps amplitude $1$ but squeezes the wave to half its period. The two are equal only where $\sin A = 0$, where both sides vanish.
:::

The three forms of $\cos 2A$ are all useful: choose the one that contains only the function you want. In an equation that also contains $\sin x$, use $1 - 2\sin^2 x$; in one that contains $\cos x$, use $2\cos^2 x - 1$; the result is then a quadratic in a single function, solved as in [[trigonometry/trig-equations]]. Rearranging the last two gives

$$
\cos^2 A = \frac{1 + \cos 2A}{2}, \qquad \sin^2 A = \frac{1 - \cos 2A}{2},
$$ {#eq-squares}

which turn a square into a first power of a cosine — the key to integrating $\sin^2 x$ and $\cos^2 x$ in calculus.

::: widget plot
f: cos(2x); 1 - 2sin(x)^2; 2sin(x)cos(x)
x: -2pi, 2pi
y: -1.5, 1.5
piticks: true
labels: y = \cos 2x; y = 1 - 2\sin^2 x; y = 2\sin x\cos x
caption: The graphs of $\cos 2x$ and $1 - 2\sin^2 x$ lie exactly on top of each other: they are the same function. The third curve, $2\sin x\cos x$, is the graph of $\sin 2x$, a sine wave with half the usual period.
:::

::: example Using the double-angle formulae {#ex-double}
Given that $\cos\theta = \dfrac13$ and $\theta$ is acute, find the exact values of $\cos 2\theta$ and $\sin 2\theta$.
::: solution
$\cos 2\theta = 2\cos^2\theta - 1 = \dfrac29 - 1 = -\dfrac79$. For $\sin 2\theta$ we need $\sin\theta = \sqrt{1 - \dfrac19} = \dfrac{2\sqrt2}{3}$ (positive, as $\theta$ is acute), so

$$
\sin 2\theta = 2 \cdot \frac{2\sqrt2}{3} \cdot \frac13 = \frac{4\sqrt2}{9}.
$$

Check: $\left(-\dfrac79\right)^2 + \left(\dfrac{4\sqrt2}{9}\right)^2 = \dfrac{49 + 32}{81} = 1$.
:::
:::

::: example An equation with a double angle {#ex-double-eq}
Solve $\sin 2x = \cos x$ for $0^\circ \le x \le 360^\circ$.
::: solution
Expand: $2\sin x\cos x = \cos x$. Do not divide by $\cos x$, as [[trigonometry/trig-equations]] warns; factorise instead:

$$
\cos x(2\sin x - 1) = 0.
$$

$\cos x = 0$ gives $x = 90^\circ, 270^\circ$. $\sin x = \dfrac12$ gives $x = 30^\circ, 150^\circ$. So $x = 30^\circ, 90^\circ, 150^\circ, 270^\circ$.
:::
:::

The double-angle formulae also work backwards, from an angle to half of it. Since $\cos 2A = 2\cos^2 A - 1$, knowing the cosine of an angle gives the cosine of half the angle, up to a sign.

::: example Half an angle {#ex-half}
Find the exact value of $\cos 22.5^\circ$.
::: solution
Put $A = 22.5^\circ$ in $\cos 2A = 2\cos^2 A - 1$:

$$
\cos 45^\circ = 2\cos^2 22.5^\circ - 1 \quad\Longrightarrow\quad \cos^2 22.5^\circ = \frac{1 + \frac{\sqrt2}{2}}{2} = \frac{2 + \sqrt2}{4}.
$$

The angle is acute, so its cosine is positive: $\cos 22.5^\circ = \dfrac{\sqrt{2 + \sqrt2}}{2} \approx 0.924$. Halving again would give $\cos 11.25^\circ$ with a root inside a root inside a root; Archimedes' and Ptolemy's calculations of $\pi$ and of chord tables used exactly this kind of repeated halving.
:::
:::

::: quiz
If $\tan A = \dfrac12$, what is $\tan 2A$?
- [ ] $1$
- [x] $\dfrac43$
- [ ] $\dfrac14$
- [ ] $\dfrac23$
::: solution
$\tan 2A = \dfrac{2 \cdot \frac12}{1 - \frac14} = \dfrac{1}{3/4} = \dfrac43$. Doubling the angle does not double the tangent: $2\tan A = 1$ is the common wrong answer.
:::
:::

## One wave from two

Add a sine wave and a cosine wave of the same period, for example $3\sin x + 4\cos x$. Plot it, and the result looks like another sine wave, with a bigger amplitude and shifted sideways. The addition formula shows that this is exactly true.

::: theorem The R-formula {#thm-r}
Let $a > 0$ and $b$ be constants, not both zero. Then for every $x$,

$$
a\sin x + b\cos x = R\sin(x + \alpha), \qquad\text{where } R = \sqrt{a^2 + b^2} \text{ and } \tan\alpha = \frac{b}{a},\ -90^\circ < \alpha < 90^\circ.
$$ {#eq-r}
:::

::: proof
Expanding the right-hand side, $R\sin(x + \alpha) = R\cos\alpha\sin x + R\sin\alpha\cos x$. This equals $a\sin x + b\cos x$ for every $x$ if

$$
R\cos\alpha = a \qquad\text{and}\qquad R\sin\alpha = b.
$$

Squaring and adding, $R^2(\cos^2\alpha + \sin^2\alpha) = a^2 + b^2$, so $R = \sqrt{a^2 + b^2}$ (taking $R > 0$). Dividing, $\tan\alpha = \dfrac{b}{a}$. Since $a > 0$, $\cos\alpha = \dfrac{a}{R} > 0$, so $\alpha$ is the angle between $-90^\circ$ and $90^\circ$ with this tangent, that is $\alpha = \tan^{-1}\dfrac{b}{a}$; with these values both equations hold.
:::

The R-form tells us everything about the combined wave at a glance: its amplitude is $R$, its period is the same as that of $\sin x$, and it is the graph of $R\sin x$ shifted by $\alpha$ to the left. In the language of waves, $\alpha$ is the **phase**. The least value of $R\sin(x + \alpha)$ is $-R$, when the bracket equals $270^\circ$ (or $-90^\circ$). The same idea gives the other forms $R\sin(x - \alpha)$, $R\cos(x + \alpha)$ and $R\cos(x - \alpha)$: expand the one asked for, compare the coefficients of $\sin x$ and $\cos x$, and find $R$ and $\alpha$ as in the proof. In every form, $R = \sqrt{a^2 + b^2}$.

::: widget plot
f: a*sin(x) + b*cos(x); sqrt(a^2 + b^2)*sin(x + atan2(b, a))
x: -2pi, 2pi
y: -6, 6
piticks: true
sliders: a=3:0.5:5:0.5; b=4:-5:5:0.5
labels: y = a\sin x + b\cos x; y = R\sin(x + \alpha)
caption: The two graphs coincide for every choice of $a$ and $b$: a sine wave plus a cosine wave is one wave, of amplitude $R = \sqrt{a^2 + b^2}$. With $a = 3$, $b = 4$ the amplitude is $5$.
:::

::: example Writing in R-form and finding the maximum {#ex-r-form}
Write $3\sin x + 4\cos x$ in the form $R\sin(x + \alpha)$, with $R > 0$ and $0^\circ < \alpha < 90^\circ$. Hence find its greatest value and the smallest positive $x$ at which it occurs.
::: solution
By [[#thm-r]], $R = \sqrt{9 + 16} = 5$ and $\tan\alpha = \dfrac43$, so $\alpha = 53.13^\circ$:

$$
3\sin x + 4\cos x = 5\sin(x + 53.13^\circ).
$$

The sine is at most $1$, so the greatest value is $5$, when $x + 53.13^\circ = 90^\circ$, that is $x = 36.87^\circ$ (to 2 d.p.). In the same way the least value is $-5$, when $x + 53.13^\circ = 270^\circ$, that is $x = 216.87^\circ$, exactly half a period later. Without the R-form, finding these values would need calculus; with it, they can be read off.
:::
:::

::: example Solving with the R-form {#ex-r-solve}
Solve $3\sin x + 4\cos x = 2$ for $0^\circ \le x \le 360^\circ$.
::: solution
By [[#ex-r-form]], the equation is $5\sin(x + 53.13^\circ) = 2$, so $\sin u = 0.4$ with $u = x + 53.13^\circ$ and $53.13^\circ \le u \le 413.13^\circ$. The principal value $\sin^{-1}(0.4) = 23.58^\circ$ is below the interval, but $23.58^\circ + 360^\circ = 383.58^\circ$ is in it; the partner $180^\circ - 23.58^\circ = 156.42^\circ$ is in it too. Subtracting $53.13^\circ$,

$$
x = 103.3^\circ \quad\text{or}\quad x = 330.4^\circ \quad\text{(to 1 d.p.)}.
$$

As always, a quick substitution confirms the answer. Substituting back: $3\sin 103.3^\circ + 4\cos 103.3^\circ \approx 2.92 - 0.92 = 2.00$.
:::
:::

::: example A cosine form in radians {#ex-r-cos}
Write $\sqrt3\cos x + \sin x$ in the form $R\cos(x - \alpha)$ with $R > 0$ and $0 < \alpha < \dfrac{\pi}{2}$. Hence solve $\sqrt3\cos x + \sin x = \sqrt2$ for $0 \le x \le 2\pi$.
::: solution
Expand: $R\cos(x - \alpha) = R\cos\alpha\cos x + R\sin\alpha\sin x$. Comparing coefficients, $R\cos\alpha = \sqrt3$ and $R\sin\alpha = 1$, so $R = \sqrt{3 + 1} = 2$ and $\tan\alpha = \dfrac{1}{\sqrt3}$, giving $\alpha = \dfrac{\pi}{6}$. Thus $\sqrt3\cos x + \sin x = 2\cos\left(x - \dfrac{\pi}{6}\right)$.

The equation becomes $\cos u = \dfrac{\sqrt2}{2}$ with $u = x - \dfrac{\pi}{6}$ and $-\dfrac{\pi}{6} \le u \le \dfrac{11\pi}{6}$. The principal value is $u = \dfrac{\pi}{4}$; its partner $-\dfrac{\pi}{4}$ is just below the interval, but $-\dfrac{\pi}{4} + 2\pi = \dfrac{7\pi}{4}$ is inside. Adding $\dfrac{\pi}{6}$:

$$
x = \frac{\pi}{4} + \frac{\pi}{6} = \frac{5\pi}{12} \qquad\text{or}\qquad x = \frac{7\pi}{4} + \frac{\pi}{6} = \frac{23\pi}{12}.
$$
:::
:::

::: warning Getting α right
The commonest error is to swap the two coefficients and write $\tan\alpha = \dfrac{a}{b}$ instead of $\dfrac{b}{a}$. Avoid it by never memorising the formula for $\alpha$: always expand the form you want, write the two equations $R\cos\alpha = \ldots$ and $R\sin\alpha = \ldots$, and divide the sine equation by the cosine equation. Also check the signs: if both $R\cos\alpha$ and $R\sin\alpha$ are positive, $\alpha$ is acute. A final check at $x = 0$ costs a few seconds: in [[#ex-r-cos]], $\sqrt3 \cdot 1 + 0 = \sqrt3$ and $2\cos\left(-\dfrac{\pi}{6}\right) = \sqrt3$.
:::

::: intuition Why the waves combine
Think of the point $(a, b)$ in the plane: its distance from the origin is $R = \sqrt{a^2 + b^2}$ and its direction makes the angle $\alpha$ with the $x$-axis. The expression $a\sin x + b\cos x$ is the dot product of $(a, b)$ with $(\sin x, \cos x)$, a unit vector that turns as $x$ changes. That product is largest, $R$, when the two vectors point the same way, and smallest, $-R$, when they point in opposite directions. So the sum oscillates between $-R$ and $R$, like a single sine wave of amplitude $R$.
:::

::: application The range of a projectile
A ball thrown from the ground at speed $v$ and angle $\theta$ above the horizontal (ignoring air resistance) lands a distance $\dfrac{2v^2\sin\theta\cos\theta}{g}$ away, where $g \approx 9.8$ m/s² — the horizontal speed $v\cos\theta$ times the time of flight $\dfrac{2v\sin\theta}{g}$. By the double-angle formula this is $\dfrac{v^2\sin 2\theta}{g}$, which is largest when $\sin 2\theta = 1$, that is $\theta = 45^\circ$. The formula also shows that angles of $30^\circ$ and $60^\circ$ give the same range, because $\sin 60^\circ = \sin 120^\circ$.
:::

::: application Adding signals
Two sound waves or alternating currents of the same frequency add up to a single wave of the same frequency; the R-formula gives its amplitude and its phase. This is why two loudspeakers playing the same note can reinforce each other in some places and cancel in others (where the two waves arrive half a period apart, their sum has amplitude close to zero), and why engineers describe alternating currents by an amplitude and a phase angle.
:::

::: history
The addition formulae are very old in disguise. Ptolemy's *Almagest*, written around AD 150, used a theorem about quadrilaterals drawn in a circle — now called Ptolemy's theorem — to find the chord of the sum and the difference of two arcs from their chords; translated into sines, these are exactly the addition formulae, and Ptolemy used them to build his table of chords. In 1748 Leonhard Euler's *Introductio in analysin infinitorum* gave the formula $e^{ix} = \cos x + i\sin x$, from which all the addition formulae follow by the rule $e^{i(A + B)} = e^{iA}e^{iB}$.
:::

## Where this leads

This lesson completes the trigonometry course, and its results are used far beyond it. The addition formulae are the last piece needed for the calculus of trigonometric functions: in [[differentiation/exponentials-and-trig]] the formula for $\sin(x + h)$ is the first step in showing that the derivative of $\sin x$ is $\cos x$. The identities [[#eq-squares]] let you integrate $\sin^2 x$ and $\cos^2 x$, and the R-form is used in mechanics and physics whenever two oscillations of the same frequency combine.

::: summary
- $\sin(A \pm B) = \sin A\cos B \pm \cos A\sin B$ and $\cos(A \pm B) = \cos A\cos B \mp \sin A\sin B$; note the sign change in the cosine formula.
- $\tan(A \pm B) = \dfrac{\tan A \pm \tan B}{1 \mp \tan A\tan B}$.
- $\sin 2A = 2\sin A\cos A$; $\cos 2A = \cos^2 A - \sin^2 A = 2\cos^2 A - 1 = 1 - 2\sin^2 A$; $\tan 2A = \dfrac{2\tan A}{1 - \tan^2 A}$.
- $\cos^2 A = \tfrac12(1 + \cos 2A)$ and $\sin^2 A = \tfrac12(1 - \cos 2A)$.
- $a\sin x + b\cos x = R\sin(x + \alpha)$ with $R = \sqrt{a^2 + b^2}$, $\tan\alpha = \dfrac{b}{a}$; its greatest value is $R$ and its least $-R$.
- To solve $a\sin x + b\cos x = c$, write it in R-form and solve for the bracket over the shifted interval.
:::

## Exercises

::: exercise An exact cosine {level=1 check="(sqrt(6) - sqrt(2))/4"}
Find the exact value of $\cos 75^\circ$.
::: solution
$\cos 75^\circ = \cos(45^\circ + 30^\circ) = \dfrac{\sqrt2}{2}\cdot\dfrac{\sqrt3}{2} - \dfrac{\sqrt2}{2}\cdot\dfrac12 = \dfrac{\sqrt6 - \sqrt2}{4}$.
:::
:::

::: exercise A double angle {level=1 check="24/25"}
The angle $A$ is acute and $\sin A = \dfrac35$. Find the exact value of $\sin 2A$.
::: solution
$\cos A = \dfrac45$, so $\sin 2A = 2 \cdot \dfrac35 \cdot \dfrac45 = \dfrac{24}{25}$.
:::
:::

::: exercise Recognising a formula {level=1 check="sqrt(3)/2"}
Find the exact value of $\sin 40^\circ\cos 20^\circ + \cos 40^\circ\sin 20^\circ$.
::: solution
This is $\sin(40^\circ + 20^\circ) = \sin 60^\circ = \dfrac{\sqrt3}{2}$.
:::
:::

::: exercise A tangent of a sum {level=2 check="-1"}
Given $\tan A = 2$ and $\tan B = 3$, find $\tan(A + B)$.
::: solution
$\tan(A + B) = \dfrac{2 + 3}{1 - 2 \times 3} = \dfrac{5}{-5} = -1$. (If $A$ and $B$ are acute, then $A + B = 135^\circ$.)
:::
:::

::: exercise A cosine of a double angle {level=2 check="-7/9"}
Given that $\cos\theta = -\dfrac13$, find the exact value of $\cos 2\theta$.
::: solution
$\cos 2\theta = 2\cos^2\theta - 1 = 2 \cdot \dfrac19 - 1 = -\dfrac79$. The sign of $\cos\theta$ does not matter, since it is squared.
:::
:::

::: exercise An R-form {level=2 check="13"}
Write $5\sin x - 12\cos x$ in the form $R\sin(x - \alpha)$ with $R > 0$ and $0^\circ < \alpha < 90^\circ$, and state its greatest value.
::: solution
$R\sin(x - \alpha) = R\cos\alpha\sin x - R\sin\alpha\cos x$, so $R\cos\alpha = 5$ and $R\sin\alpha = 12$. Then $R = \sqrt{25 + 144} = 13$ and $\tan\alpha = \dfrac{12}{5}$, $\alpha = 67.38^\circ$. So $5\sin x - 12\cos x = 13\sin(x - 67.38^\circ)$, with greatest value $13$.
:::
:::

::: exercise Fourth powers and a double angle {level=2}
Prove that $\cos^4 A - \sin^4 A \equiv \cos 2A$.
::: hint
Factorise the left-hand side as a difference of two squares.
:::
::: solution
$$
\cos^4 A - \sin^4 A \equiv (\cos^2 A - \sin^2 A)(\cos^2 A + \sin^2 A) \equiv \cos 2A \times 1 \equiv \cos 2A.
$$
:::
:::

::: exercise Tangent of a shifted angle {level=2}
Prove that $\tan(x + 45^\circ) \equiv \dfrac{1 + \tan x}{1 - \tan x}$, for angles where both sides are defined.
::: solution
By the addition formula for tangent with $\tan 45^\circ = 1$,

$$
\tan(x + 45^\circ) \equiv \frac{\tan x + 1}{1 - \tan x \cdot 1} \equiv \frac{1 + \tan x}{1 - \tan x}.
$$
:::
:::

::: exercise A double-angle equation {level=3}
Solve $\cos 2x = \sin x$ for $0^\circ \le x \le 360^\circ$.
::: hint
Choose the form of $\cos 2x$ that contains only $\sin x$.
:::
::: answer
$x = 30^\circ, 150^\circ, 270^\circ$.
:::
::: solution
Using $\cos 2x = 1 - 2\sin^2 x$: $1 - 2\sin^2 x = \sin x$, so $2\sin^2 x + \sin x - 1 = 0$, that is $(2\sin x - 1)(\sin x + 1) = 0$. From $\sin x = \dfrac12$: $x = 30^\circ, 150^\circ$. From $\sin x = -1$: $x = 270^\circ$.
:::
:::

::: exercise A triple angle {level=3}
Prove that $\sin 3A \equiv 3\sin A - 4\sin^3 A$.
::: hint
Write $3A = 2A + A$ and use the addition formula, then the double-angle formulae.
:::
::: solution
$$
\begin{aligned}
\sin 3A &= \sin(2A + A) = \sin 2A\cos A + \cos 2A\sin A \\
&= 2\sin A\cos^2 A + (1 - 2\sin^2 A)\sin A \\
&= 2\sin A(1 - \sin^2 A) + \sin A - 2\sin^3 A \\
&= 3\sin A - 4\sin^3 A.
\end{aligned}
$$
:::
:::

::: exercise A greatest value {level=3 check="5"}
Find the greatest value of $\dfrac{10}{7 - 3\sin x - 4\cos x}$.
::: hint
Write $3\sin x + 4\cos x$ in R-form. When is the denominator smallest?
:::
::: solution
By [[#ex-r-form]], $3\sin x + 4\cos x = 5\sin(x + 53.13^\circ)$, which takes every value from $-5$ to $5$. So the denominator $7 - 5\sin(x + 53.13^\circ)$ takes every value from $2$ to $12$; it is always positive. The fraction is greatest when the denominator is smallest, $2$, giving $\dfrac{10}{2} = 5$, at $x = 36.87^\circ$.
:::
:::
