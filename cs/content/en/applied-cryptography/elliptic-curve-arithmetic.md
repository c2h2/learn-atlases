A TLS handshake that uses elliptic-curve Diffie–Hellman asks a server to compute a few scalar multiples $kP$ on a 256-bit curve for every new connection, and a busy server does this many thousands of times a second. The definition of the group law in [[cryptography/public-key#def-ec]] is enough to compute $kP$ correctly, but an implementation that follows it literally is slow, because every addition needs a division modulo $p$, and unsafe, because it takes different branches for different inputs and so tells an observer with a stopwatch something about $k$.

This chapter is about how curve arithmetic is carried out. We derive the group law in short Weierstrass form and count its cost in field operations; remove the divisions with Jacobian coordinates; organise scalar multiplication with signed digits and windows; and meet two other shapes of curve, Montgomery and twisted Edwards, whose formulas are faster and, more importantly, have no special cases. We finish with the group's order, its cofactor, and how points are written as bytes. Every computation is done on toy curves over $\F_{103}$, the integers modulo $103$, small enough to check by hand; they illustrate the formulas and protect nothing. Real systems use a vetted library.

## The group law in short Weierstrass form

Throughout, $p > 3$ is a prime and $\F_p$ is the field $\Z_p$ of integers modulo $p$. A curve in **short Weierstrass form** is
$$
E\colon\; y^2 = x^3 + ax + b, \qquad a, b \in \F_p, \quad 4a^3 + 27b^2 \ne 0 ,
$$
and $E(\F_p)$ is its set of solutions together with the point at infinity $\mathcal O$. Here is where the addition formulas come from.

::: proposition Chord-and-tangent formulas {#prop-chord}
Let $P_1 = (x_1, y_1)$ and $P_2 = (x_2, y_2)$ be points of $E$ with $P_2 \ne -P_1$, and let $\lambda$ be the slope of the line through them (the tangent at $P_1$ if $P_1 = P_2$):
$$
\lambda = \frac{y_2 - y_1}{x_2 - x_1} \ \ (P_1 \ne P_2), \qquad \lambda = \frac{3x_1^2 + a}{2y_1} \ \ (P_1 = P_2).
$$
The line meets $E$ in exactly one further point (counted with multiplicity), and the reflection of that point in the $x$-axis is $P_3 = (x_3, y_3)$ with
$$
x_3 = \lambda^2 - x_1 - x_2, \qquad y_3 = \lambda(x_1 - x_3) - y_1 .
$$
:::

::: proof
Write the line as $y = \lambda x + \nu$ with $\nu = y_1 - \lambda x_1$. Substituting into the curve equation gives $(\lambda x + \nu)^2 = x^3 + ax + b$, that is,
$$
x^3 - \lambda^2 x^2 + (a - 2\lambda\nu)x + (b - \nu^2) = 0 .
$$
This cubic in $x$ has the roots $x_1$ and $x_2$ (a double root $x_1$ in the tangent case, where $\lambda$ comes from differentiating $y^2 = x^3 + ax + b$ implicitly). A monic cubic with two roots in $\F_p$ has its third root in $\F_p$ as well, and the three roots sum to minus the coefficient of $x^2$: $x_1 + x_2 + x_3 = \lambda^2$. That gives $x_3$. The third intersection point is $(x_3, \lambda x_3 + \nu) = (x_3, y_1 + \lambda(x_3 - x_1))$, and reflecting it changes the sign of the second coordinate.
:::

The group law is then: $\mathcal O$ is the identity, $-(x, y) = (x, -y)$, $P + (-P) = \mathcal O$, and otherwise $P_1 + P_2 = P_3$ as in [[#prop-chord]]. A program adding $P_1$ and $P_2$ must therefore ask whether either is $\mathcal O$, whether $x_1 = x_2$, and if so whether $y_1 = y_2$ or $y_1 = -y_2$. Each question is a branch, and an input that reaches an untested branch is a classic source of bugs.

### The toy curve

Our Weierstrass example for this chapter and the next two is
$$
W\colon\; y^2 = x^3 - 3x + 15 \quad \text{over } \F_{103}, \qquad G = (2, 29).
$$
It is non-singular ($4a^3 + 27b^2 = -108 + 6075 = 5967 \equiv 96 \not\equiv 0$), and counting solutions shows that it has $113$ points including $\mathcal O$. Since $113$ is prime, every point other than $\mathcal O$ generates the whole group. The NIST prime curves also have $a = -3$, which saves work in doubling.

::: example Adding and doubling by hand {#ex-affine}
On $W$, check that $G = (2, 29)$ is on the curve, and compute $2G$ and $3G$.
::: solution
*On the curve.* $29^2 = 841 = 8 \cdot 103 + 17$ and $2^3 - 3\cdot 2 + 15 = 17$. Both sides are $17$.

*Doubling.* $\lambda = (3 \cdot 2^2 - 3)/(2 \cdot 29) = 9/58$. The inverse of $58$ modulo $103$ is $16$ (since $58 \cdot 16 = 928 = 9 \cdot 103 + 1$), so $\lambda = 9 \cdot 16 = 144 \equiv 41$. Then
$$
x_3 = 41^2 - 2 - 2 = 1677 \equiv 29, \qquad y_3 = 41(2 - 29) - 29 = -1136 \equiv 100 ,
$$
so $2G = (29, 100)$.

*Adding.* For $3G = 2G + G$: $\lambda = (29 - 100)/(2 - 29) = (-71)/(-27) = 71/27$. The inverse of $27$ is $42$ ($27 \cdot 42 = 1134 = 11 \cdot 103 + 1$), so $\lambda = 71 \cdot 42 = 2982 \equiv 98$. Then $x_3 = 98^2 - 29 - 2 = 9573 \equiv 97$ and $y_3 = 98(29 - 97) - 100 = -6764 \equiv 34$. So $3G = (97, 34)$.

Continuing, $4G = (6, 25)$, …, $112G = (2, 74) = -G$ and $113G = \mathcal O$.
:::
:::

### What an addition costs

Costs are counted in operations of $\F_p$: **M** for a multiplication, **S** for a squaring, **I** for an inversion; additions and subtractions are much cheaper and are ignored. As rules of thumb for a 256-bit prime, a squaring costs about $0.8$ of a multiplication and an inversion as much as several tens to a hundred multiplications, depending on the prime and the method ($z^{p-2}$, or the extended Euclidean algorithm of [[cryptography/number-theory#alg-egcd]]).

In **affine** coordinates $(x, y)$, an addition computes one inversion and one multiplication for $\lambda$, a squaring for $\lambda^2$ and a multiplication for $y_3$: $1\mathrm I + 2\mathrm M + 1\mathrm S$. A doubling needs one more squaring for $x_1^2$: $1\mathrm I + 2\mathrm M + 2\mathrm S$. The inversion dominates completely.

## Projective and Jacobian coordinates

The cure is the one used for fractions in school: carry the denominator along and divide once, at the end.

::: definition Jacobian coordinates {#def-jacobian}
A triple $(X : Y : Z)$ with $Z \ne 0$ represents the affine point $(x, y) = (X/Z^2,\; Y/Z^3)$. Two triples represent the same point exactly when one is $(c^2X, c^3Y, cZ)$ for some $c \ne 0$. In these coordinates the curve is $Y^2 = X^3 + aXZ^4 + bZ^6$, and the point at infinity is $(1 : 1 : 0)$.
:::

(Homogeneous projective coordinates, $(x, y) = (X/Z, Y/Z)$, also work; Jacobian ones double more cheaply.) One point now has many representations, and $\mathcal O$ is an ordinary triple.

::: algorithm Jacobian doubling and mixed addition for $a = -3$ {#alg-jacobian}
*Doubling.* Given $(X_1 : Y_1 : Z_1)$, compute
$$
M = 3(X_1 - Z_1^2)(X_1 + Z_1^2), \qquad S = 4X_1Y_1^2,
$$
$$
X_3 = M^2 - 2S, \qquad Y_3 = M(S - X_3) - 8Y_1^4, \qquad Z_3 = 2Y_1Z_1 .
$$

*Mixed addition.* Given $(X_1 : Y_1 : Z_1)$ and an affine point $(x_2, y_2)$ (that is, $Z_2 = 1$), compute
$$
H = x_2Z_1^2 - X_1, \qquad R = y_2Z_1^3 - Y_1,
$$
$$
X_3 = R^2 - H^3 - 2X_1H^2, \qquad Y_3 = R(X_1H^2 - X_3) - Y_1H^3, \qquad Z_3 = Z_1H .
$$
The addition formulas are valid when the two points are different and not opposite ($H \ne 0$).
:::

These are the affine formulas with denominators cleared. For the doubling, substituting $x = X/Z^2$, $y = Y/Z^3$ into $\lambda = (3x^2 + a)/(2y)$ gives $\lambda = (3X^2 + aZ^4)/(2YZ)$. When $a = -3$ the numerator factorises as $3(X - Z^2)(X + Z^2)$, replacing two squarings by one multiplication: the reason for that choice ([[#ex-jac-derive]]). The doubling uses four squarings ($Z_1^2$, $Y_1^2$, $Y_1^4$, $M^2$) and four multiplications: $4\mathrm M + 4\mathrm S$ and no inversion. The mixed addition costs $8\mathrm M + 3\mathrm S$, and an addition of two general Jacobian points $12\mathrm M + 4\mathrm S$.

::: example The same doubling without a division {#ex-jacobian}
Compute $2G$ on $W$ in Jacobian coordinates from $G = (2 : 29 : 1)$, convert it to affine form, and outline $3G = 2G + G$.
::: solution
*Doubling.* $M = 3(2 - 1)(2 + 1) = 9$. $Y_1^2 = 841 \equiv 17$, so $S = 4 \cdot 2 \cdot 17 = 136 \equiv 33$. Then $X_3 = 81 - 66 = 15$; $Y_1^4 \equiv 17^2 = 289 \equiv 83$, so $Y_3 = 9(33 - 15) - 8 \cdot 83 = 162 - 664 = -502 \equiv 13$; and $Z_3 = 2 \cdot 29 \cdot 1 = 58$. So $2G = (15 : 13 : 58)$.

To compare with [[#ex-affine]] we need one inversion: $58^{-1} = 16$, $Z^{-2} = 256 \equiv 50$, $Z^{-3} = 50 \cdot 16 = 800 \equiv 79$. Then $x = 15 \cdot 50 = 750 \equiv 29$ and $y = 13 \cdot 79 = 1027 \equiv 100$: the point $(29, 100)$, as before.

Adding $G$ by the mixed formula ($H \equiv 18$, $R \equiv 33$) gives $3G = (60 : 81 : 14)$, which is $(97, 34)$. A whole scalar multiplication is done this way, with one inversion at the very end.
:::
:::

::: warning Projective coordinates must not leave the device
The representation $(X : Y : Z)$ of a result depends on the operations that produced it, and so on the secret scalar: Naccache, Smart and Stern showed in 2004 that an attacker who sees the projective form of $kP$ can learn bits of $k$. Always convert to affine form before output. (Starting instead from a *randomised* representation $(c^2x, c^3y, c)$ is a defence against power analysis; see [[applied-cryptography/side-channels]].)
:::

## Scalar multiplication

A protocol needs $kP$ for a secret integer $k$ of the size of the group order. The basic method is the additive version of square-and-multiply ([[cryptography/number-theory#alg-modexp]]): scan the bits of $k$ from the top, doubling at every bit and adding $P$ at every $1$ bit. For an $\ell$-bit scalar this is $\ell - 1$ doublings and, on average, $\ell/2$ additions.

We want fewer additions, hence fewer non-zero digits. On an elliptic curve, unlike in $\Z_p^*$, *subtraction is free*: $-P = (x, -y)$. That makes signed digits attractive.

::: definition Non-adjacent form {#def-naf}
A **non-adjacent form** (NAF) of a positive integer $k$ is an expression $k = \sum_{i=0}^{\ell} d_i 2^i$ with digits $d_i \in \{-1, 0, 1\}$ in which no two consecutive digits are non-zero.
:::

Every positive integer has exactly one NAF, at most one digit longer than its binary expansion. On average one third of the digits are non-zero, against one half for binary. It is computed from the low end:

::: algorithm NAF recoding and signed double-and-add {#alg-naf}
*Recoding.* While $k > 0$: if $k$ is odd, let $d = 2 - (k \bmod 4)$ (so $d = 1$ if $k \equiv 1$ and $d = -1$ if $k \equiv 3 \pmod 4$) and replace $k$ by $k - d$; otherwise let $d = 0$. Output $d$ as the next digit and replace $k$ by $k/2$.

*Scalar multiplication.* Set $R \gets \mathcal O$. For each digit $d$ from the most significant to the least: $R \gets 2R$; if $d = 1$, $R \gets R + P$; if $d = -1$, $R \gets R - P$. Return $R$.
:::

When $k$ is odd, $d$ is chosen so that $k - d$ is divisible by $4$; the next digit is therefore $0$, which is the non-adjacency property ([[#ex-naf-proof]]).

::: example Computing 87G with a NAF {#ex-naf}
Find the NAF of $87$ and use it to compute $87G$ on $W$. Compare the number of additions with binary double-and-add.
::: solution
*Recoding.* $87 \equiv 3 \pmod 4$: digit $-1$, $k = 88/2 = 44$. Even: digit $0$, $k = 22$. Even: $0$, $k = 11$. $11 \equiv 3$: digit $-1$, $k = 12/2 = 6$. Even: $0$, $k = 3$. $3 \equiv 3$: digit $-1$, $k = 4/2 = 2$. Even: $0$, $k = 1$. $1 \equiv 1$: digit $1$, $k = 0$. Reading from the last digit to the first, with $\bar 1 = -1$:
$$
87 = (1\,0\,\bar1\,0\,\bar1\,0\,0\,\bar1)_2 = 128 - 32 - 8 - 1 .
$$

*Scalar multiplication.* With $-G = (2, 74)$:

| digit | operation | multiple | point |
|---|---|---|---|
| $1$ | add | $1$ | $(2, 29)$ |
| $0$ | double | $2$ | $(29, 100)$ |
| $\bar 1$ | double, subtract | $3$ | $(97, 34)$ |
| $0$ | double | $6$ | $(21, 47)$ |
| $\bar 1$ | double, subtract | $11$ | $(50, 82)$ |
| $0$ | double | $22$ | $(64, 48)$ |
| $0$ | double | $44$ | $(94, 72)$ |
| $\bar 1$ | double, subtract | $87$ | $(12, 70)$ |

So $87G = (12, 70)$, using $7$ doublings and $3$ additions or subtractions after the first digit. In binary, $87 = 1010111_2$ has five $1$ bits: $6$ doublings and $4$ additions. The point $(12, 70)$ returns in [[applied-cryptography/generic-discrete-log]] as the target of discrete-logarithm computations.
:::
:::

### Windows

The same idea goes further. A **width-$w$ NAF** uses odd digits $d$ with $\lvert d\rvert < 2^{w-1}$ and guarantees that among any $w$ consecutive digits at most one is non-zero; the average density of non-zero digits is $1/(w + 1)$. The price is a table of the odd multiples $P, 3P, 5P, \dots, (2^{w-1} - 1)P$, which is $2^{w-2}$ points and costs about that many point operations to precompute. For a fixed point such as the base point $G$ the table can be large and computed once.

::: example Counting field multiplications for a 256-bit scalar {#ex-cost}
Estimate the cost of $kP$ for a 256-bit $k$ with Jacobian doublings ($4\mathrm M + 4\mathrm S$) and mixed additions ($8\mathrm M + 3\mathrm S$), taking $\mathrm S = 0.8\mathrm M$, for binary double-and-add, NAF and width-5 NAF. Compare with affine arithmetic at $\mathrm I = 80\mathrm M$.
::: solution
A doubling costs $7.2\mathrm M$ and a mixed addition $10.4\mathrm M$.

- *Binary:* $255$ doublings, about $128$ additions: $1836 + 1331 \approx 3170\mathrm M$.
- *NAF:* about $256$ doublings and $85$ additions: $1843 + 887 \approx 2730\mathrm M$.
- *Width-5 NAF:* $256$ doublings, about $43$ additions and $8$ operations for the table: $1843 + 444 + 83 \approx 2370\mathrm M$.
- *Affine binary:* $383$ operations at about $83\mathrm M$ each: roughly $32{,}000\mathrm M$.

Avoiding inversions is worth a factor of ten; recoding the scalar a further quarter.
:::
:::

::: widget plot
f: n*7.2 + (n/(x + 1) + 2^(x - 2))*10.4
x: 2, 8
y: 0, 6000
sliders: n=256:128:521:1
labels: \text{field multiplications for an } n\text{-bit scalar, width } w = x
caption: The estimate of [[#ex-cost]] against the window width $w$ (horizontal axis): $n$ doublings at $7.2\mathrm M$, and $n/(w+1)$ additions plus a table of $2^{w-2}$ points at $10.4\mathrm M$ each. For $n = 256$ the minimum is near $w = 5$. Move $n$ to $384$ and $521$: the best width grows slowly, and most of the cost is always the doublings.
:::

The pattern of additions is the pattern of non-zero digits of $k$, and the table entry read is the digit itself, so signed-digit and window methods leak through timing, power and the cache unless further precautions are taken: constant-time code uses fixed windows in which every window performs an addition, and reads the table by scanning all of it ([[applied-cryptography/side-channels]]).

## Montgomery curves and the x-only ladder

On curves of a particular shape one can compute with $x$-coordinates alone, as Peter Montgomery noticed in 1987.

::: definition Montgomery curve {#def-montgomery}
A **Montgomery curve** over $\F_p$ is $M_{A,B}\colon By^2 = x^3 + Ax^2 + x$ with $B \ne 0$ and $A^2 \ne 4$. For points with $x$-coordinates $x_P$, $x_Q$, writing $x_{P \pm Q}$ for those of the sum and the difference,
$$
x_{2P} = \frac{(x_P^2 - 1)^2}{4x_P(x_P^2 + Ax_P + 1)}, \qquad x_{P+Q}\, x_{P-Q} = \frac{(x_Px_Q - 1)^2}{(x_P - x_Q)^2} .
$$
:::

Neither formula involves $y$ or $B$. The second is a **differential addition**: $x_P$ and $x_Q$ alone do not distinguish $P + Q$ from $P - Q$, but they determine $x_{P+Q}$ once the $x$-coordinate of the difference is known. The $x$-coordinate of $kP$ depends only on $x_P$, and for Diffie–Hellman it is all that is needed. To avoid divisions, write $x = X/Z$; the point at infinity is $(1 : 0)$.

::: algorithm The Montgomery ladder {#alg-ladder}
Input: a scalar $k$ of $\ell$ bits $k_{\ell-1} \dots k_0$ and the $x$-coordinate $x_1$ of $P$. Let $a_{24} = (A + 2)/4$. Set $(X_2 : Z_2) \gets (1 : 0)$ and $(X_3 : Z_3) \gets (x_1 : 1)$. For $i = \ell - 1$ down to $0$:

1. if $k_i = 1$, swap $(X_2 : Z_2)$ and $(X_3 : Z_3)$;
2. compute $T = (X_2 + Z_2)^2$, $U = (X_2 - Z_2)^2$, $E = T - U$, $V = (X_3 - Z_3)(X_2 + Z_2)$, $W = (X_3 + Z_3)(X_2 - Z_2)$;
3. set $X_3 \gets (V + W)^2$, $Z_3 \gets x_1 (V - W)^2$ (differential addition), then $X_2 \gets T\,U$, $Z_2 \gets E\,(U + a_{24}E)$ (doubling);
4. if $k_i = 1$, swap again.

Output $x_{kP} = X_2/Z_2$.
:::

The loop invariant is that $(X_2 : Z_2)$ and $(X_3 : Z_3)$ are $x_{mP}$ and $x_{(m+1)P}$, where $m$ is the integer formed by the bits processed so far. Their difference is always $P$, so the differential addition applies and yields $x_{(2m+1)P}$; the doubling yields $x_{2mP}$ or $x_{(2m+2)P}$ according to the bit. The doubling formula is that of [[#def-montgomery]] in disguise: with $x = X/Z$ we have $E = 4XZ$, $T\,U = (X^2 - Z^2)^2$ and $U + a_{24}E = X^2 + AXZ + Z^2$.

Each step costs $5\mathrm M + 4\mathrm S$ and one multiplication by the constant $a_{24}$, cheap when $a_{24}$ is small: about $255 \cdot 8.2 \approx 2090\mathrm M$ for a 255-bit scalar, less than any method of [[#ex-cost]], with no table. More important is the *shape* of the computation: every bit of the scalar causes the same operations on the same variables, the swaps can be done without branching (by masking), and there are no special cases to detect. This regularity is why the ladder is the standard way to implement Diffie–Hellman on Curve25519 (the function **X25519** of RFC 7748, which writes the same doubling with the constant $(A - 2)/4 = 121665$).

::: example A ladder on a toy Montgomery curve {#ex-ladder}
The curve $M\colon y^2 = x^3 + 10x^2 + x$ over $\F_{103}$ has $116 = 4 \cdot 29$ points, and $a_{24} = 12/4 = 3$. The point $P = (14, 17)$ has order $29$. Compute $x_{11P}$ with the ladder.
::: solution
The scalar is $11 = 1011_2$. We show the state after each step, with the affine $x$-coordinates $X/Z$ for comparison.

| bit | $(X_2 : Z_2)$ | $(X_3 : Z_3)$ | $x$-coordinates | multiples |
|---|---|---|---|---|
| start | $(1 : 0)$ | $(14 : 1)$ | $\infty$, $14$ | $0P$, $1P$ |
| $1$ | $(63 : 56)$ | $(18 : 23)$ | $14$, $59$ | $1P$, $2P$ |
| $0$ | $(81 : 52)$ | $(1 : 25)$ | $59$, $33$ | $2P$, $3P$ |
| $1$ | $(23 : 19)$ | $(36 : 50)$ | $50$, $79$ | $5P$, $6P$ |
| $1$ | $(2 : 41)$ | $(97 : 91)$ | $93$, $52$ | $11P$, $12P$ |

In the first step the bit is $1$, so swap: $(X_2 : Z_2) = (14 : 1)$ and $(X_3 : Z_3) = (1 : 0)$. Then $T = 15^2 = 225 \equiv 19$, $U = 13^2 = 169 \equiv 66$, $E = 19 - 66 \equiv 56$, $V = (1 - 0)\cdot 15 = 15$, $W = (1 + 0)\cdot 13 = 13$. The addition gives $X_3 = 28^2 = 784 \equiv 63$ and $Z_3 = 14 \cdot 2^2 = 56$; the doubling gives $X_2 = 19 \cdot 66 = 1254 \equiv 18$ and $Z_2 = 56(66 + 3 \cdot 56) = 56 \cdot 234 \equiv 56 \cdot 28 = 1568 \equiv 23$. Swap back: $(63 : 56)$ and $(18 : 23)$, as in the table; $63/56 = 14$ and $18/23 = 59$ in $\F_{103}$.

The result is $x_{11P} = 2/41 = 2 \cdot 98 \equiv 93$, and indeed $11P = (93, 14)$. The ladder never computed a $y$-coordinate, and did the same work for the $0$ bit as for the $1$ bits.
:::
:::

A change of variable turns any Montgomery curve into a Weierstrass curve with the same group, but not conversely: a Montgomery curve has the point $(0, 0)$ of order $2$, and its number of points is always divisible by $4$, so a curve of prime order such as $W$ or NIST P-256 has no Montgomery form. (A ladder can be run on Weierstrass curves too, with more expensive formulas.)

## Twisted Edwards curves and complete addition

The ladder gives only $x$-coordinates: enough for Diffie–Hellman, awkward for signatures, where points must be added. The Edwards form has a symmetric addition law that is both fast and free of exceptions.

::: definition Twisted Edwards curve {#def-edwards}
A **twisted Edwards curve** over $\F_p$ is $E_{a,d}\colon ax^2 + y^2 = 1 + dx^2y^2$ with $a, d \ne 0$ and $a \ne d$; it is an **Edwards curve** when $a = 1$. The sum of $(x_1, y_1)$ and $(x_2, y_2)$ is
$$
(x_3, y_3) = \left( \frac{x_1y_2 + y_1x_2}{1 + d\,x_1x_2y_1y_2},\; \frac{y_1y_2 - a\,x_1x_2}{1 - d\,x_1x_2y_1y_2} \right).
$$
The identity is $(0, 1)$ and the negative of $(x, y)$ is $(-x, y)$.
:::

There is no point at infinity to treat separately, and the *same* formula doubles a point (put $x_2 = x_1$, $y_2 = y_1$). The only thing that could go wrong is a zero denominator.

::: theorem Completeness of the Edwards addition law {#thm-complete}
Let $a = 1$ and let $d$ be a non-square in $\F_p$ ($p$ odd). Then for all points $(x_1, y_1)$, $(x_2, y_2)$ of $E_{1,d}(\F_p)$ the denominators $1 \pm d\,x_1x_2y_1y_2$ are non-zero. More generally the addition law of $E_{a,d}$ is complete whenever $a$ is a square and $d$ is a non-square.
:::

::: proof
We prove the case $a = 1$. Let $\varepsilon = d\,x_1x_2y_1y_2$ and suppose $\varepsilon \in \{1, -1\}$. Then $x_1, y_1, x_2, y_2$ are all non-zero. Using the curve equation for the second point and then $\varepsilon^2 = 1$,
$$
d\,x_1^2y_1^2\,(x_2^2 + y_2^2) = d\,x_1^2y_1^2\,(1 + d\,x_2^2y_2^2) = d\,x_1^2y_1^2 + \varepsilon^2 = 1 + d\,x_1^2y_1^2 = x_1^2 + y_1^2 ,
$$
the last step being the curve equation for the first point. Also $\varepsilon\,x_1y_1 = d\,x_1^2y_1^2\,x_2y_2$. Hence, for either sign,
$$
(x_1 \pm \varepsilon y_1)^2 = x_1^2 + y_1^2 \pm 2\varepsilon x_1y_1 = d\,x_1^2y_1^2\,(x_2^2 + y_2^2 \pm 2x_2y_2) = d\,x_1^2y_1^2\,(x_2 \pm y_2)^2 .
$$
If $x_2 + y_2 \ne 0$, the equation with the plus sign exhibits $d$ as the square of $(x_1 + \varepsilon y_1)/(x_1y_1(x_2 + y_2))$; if $x_2 - y_2 \ne 0$, the equation with the minus sign does the same. Since $d$ is not a square, both $x_2 + y_2$ and $x_2 - y_2$ are zero, so $2x_2 = 0$ and $x_2 = 0$: a contradiction. For general $a = c^2$ the substitution $x \mapsto x/c$ carries $E_{a,d}$ and its addition law to $E_{1,d/a}$, and $d/a$ is a non-square.
:::

A **complete** addition law is one formula that is correct for every pair of inputs, so an implementation has nothing to branch on and a malicious input cannot steer it into an unhandled case. (Complete formulas for prime-order Weierstrass curves also exist — Renes, Costello and Batina gave practical ones in 2016 — at a higher cost in multiplications.)

::: example Addition on a toy Edwards curve {#ex-edwards}
Let $E\colon x^2 + y^2 = 1 + 53x^2y^2$ over $\F_{103}$; $d = 53$ is a non-square. Check that $P = (101, 17)$ is on $E$, compute $2P$ with the addition formula, and compute $P + T$ for $T = (1, 0)$.
::: solution
*On the curve.* $101^2 \equiv (-2)^2 = 4$ and $17^2 \equiv 83$, so the left side is $87$; the right side is $1 + 53 \cdot 4 \cdot 83 = 17597 \equiv 87$.

*Doubling.* $d\,x_1^2y_1^2 = 53 \cdot 4 \cdot 83 \equiv 86$. The numerators are $2x_1y_1 = 2 \cdot 101 \cdot 17 = 3434 \equiv 35$ and $y_1^2 - x_1^2 = 83 - 4 = 79$; the denominators are $1 + 86 = 87$ and $1 - 86 \equiv 18$, with inverses $45$ and $63$. So
$$
2P = (35 \cdot 45,\; 79 \cdot 63) = (1575, 4977) \equiv (30, 33).
$$

*Adding $T = (1, 0)$.* Here $x_1x_2y_1y_2 = 0$, so both denominators are $1$, and $P + T = (x_1 \cdot 0 + y_1 \cdot 1,\; y_1 \cdot 0 - x_1 \cdot 1) = (y_1, -x_1) = (17, 2)$. Adding $T$ is a quarter turn of the plane: applying it four times returns to $P$, so $T$ has order $4$, and $2T = (0, -1)$ has order $2$.

No case distinction was needed. This curve has $116$ points, all affine; it is $M$ of [[#ex-ladder]] in another form ([[#ex-birational]]).
:::
:::

::: widget plot
f: sqrt((1 - x^2)/(1 - d*x^2)); -sqrt((1 - x^2)/(1 - d*x^2))
x: -1.6, 1.6
y: -1.6, 1.6
sliders: d=-8:-30:0.9:0.1
equal: true
labels: y = \sqrt{(1 - x^2)/(1 - dx^2)}; y = -\sqrt{(1 - x^2)/(1 - dx^2)}
caption: The real Edwards curve $x^2 + y^2 = 1 + dx^2y^2$. At $d = 0$ it is the unit circle, and the addition law becomes the angle-addition formulas for $(\sin, \cos)$. For negative $d$ — the non-squares of $\mathbb R$ — it is a closed loop through $(\pm 1, 0)$ and $(0, \pm 1)$, the four points of order dividing $4$, with no points at infinity: the real picture of completeness. For $0 < d < 1$, a square, extra branches appear beyond $x = \pm 1/\sqrt d$.
:::

Every twisted Edwards curve is **birationally equivalent** to a Montgomery curve, and conversely: the two families describe the same groups. The standard pair is Curve25519 (Montgomery, used for X25519 key exchange) and Ed25519 (twisted Edwards with $a = -1$, used for EdDSA signatures) over $\F_p$ with $p = 2^{255} - 19$. With **extended coordinates** $(X : Y : Z : T)$, $x = X/Z$, $y = Y/Z$, $T = XY/Z$, introduced by Hisil, Wong, Carter and Dawson in 2008, an addition on a curve with $a = -1$ costs about $8\mathrm M$ and a doubling $4\mathrm M + 4\mathrm S$, among the fastest formulas known.

## Group order, cofactor and encoding

### How many points

::: theorem Hasse's bound {#thm-hasse}
For an elliptic curve $E$ over $\F_p$, the number of points satisfies $\lvert \#E(\F_p) - (p + 1)\rvert \le 2\sqrt p$.
:::

We do not prove it. Heuristically, $x^3 + ax + b$ is a square for about half of the $p$ values of $x$, each giving two points. The number $t = p + 1 - \#E(\F_p)$ is the **trace of Frobenius**. For $p = 103$ the bound allows orders from $84$ to $124$, and our examples sit inside it: $W$ has $113$ points ($t = -9$) and $M$ has $116$ ($t = -12$).

Counting points by trying every $x$ takes time proportional to $p$. Schoof's algorithm (1985) computes $t$ modulo many small primes and combines the results by the Chinese remainder theorem, in time polynomial in $\log p$; with the improvements of Elkies and Atkin, counting the points of a 256-bit curve takes seconds, which is what makes it possible to *search* for curves of prime order ([[applied-cryptography/curve-standards]]).

Every curve $E\colon y^2 = x^3 + ax + b$ has a companion, its **quadratic twist** $E'\colon y^2 = x^3 + ac^2x + bc^3$ for a non-square $c$. A value $x$ for which $x^3 + ax + b$ is a non-zero non-square gives no point on $E$ and two points on the twist, so
$$
\#E(\F_p) + \#E'(\F_p) = 2p + 2 .
$$
The twist of $W$ has $208 - 113 = 95$ points and the twist of $M$ has $208 - 116 = 92 = 4 \cdot 23$. Twists matter because the $x$-only ladder does not notice whether its input is the $x$-coordinate of a point of the curve or of the twist ([[applied-cryptography/special-curve-attacks]]).

### Cofactor

Cryptography uses a subgroup of large prime order $n$, generated by a base point $G$. The **cofactor** is $h = \#E(\F_p)/n$. For $W$, and for the NIST prime curves and secp256k1, $h = 1$: the whole group has prime order. Montgomery and Edwards curves cannot have $h = 1$, because their order is divisible by $4$: Curve25519 has $h = 8$ and Curve448 has $h = 4$. Our toy $M$ has $h = 4$ and $n = 29$.

A cofactor greater than $1$ means that the curve has points of small order — on $M$, the point $(0,0)$ of order $2$ and two points of order $4$ — and that a received point may have a component in the small subgroup. Protocols deal with this by multiplying by $h$, by using scalars that are multiples of $h$ (the "clamping" of X25519 clears the three low bits of the scalar for this reason), or by checking the order of received points; [[applied-cryptography/special-curve-attacks]] shows what happens otherwise.

### Encoding points as bytes

A point $(x, y)$ of a Weierstrass curve can be sent as both coordinates, or **compressed** to $x$ and a single bit: for a given $x$ there are at most two points, $(x, y)$ and $(x, -y)$, and since $p$ is odd exactly one of $y$ and $p - y$ is even. The receiver recomputes $y$ as a square root of $x^3 + ax + b$. When $p \equiv 3 \pmod 4$ a square root of a square $r$ is $r^{(p+1)/4}$, because $(r^{(p+1)/4})^2 = r \cdot r^{(p-1)/2} = r$ by Euler's criterion.

::: example Compressing and decompressing a point {#ex-compress}
On $W$ over $\F_{103}$ (note $103 \equiv 3 \pmod 4$), decompress the encodings "$x = 2$, $y$ odd" and "$x = 4$, $y$ even".
::: solution
*$x = 2$.* $r = 2^3 - 6 + 15 = 17$ and $(p + 1)/4 = 26$. By repeated squaring, $17^2 \equiv 83$, $17^8 \equiv 41$, $17^{16} \equiv 33$, so $17^{26} = 17^{16} \cdot 17^8 \cdot 17^2 \equiv 33 \cdot 41 \cdot 83 \equiv 29$. Check: $29^2 \equiv 17$. The two candidates are $29$ and $103 - 29 = 74$; the odd one is $29$, so the point is $(2, 29) = G$.

*$x = 4$.* $r = 64 - 12 + 15 = 67$, and $67^{26} \equiv 97$, but $97^2 \equiv 36 \ne 67$. So $67$ is not a square, there is no point with $x = 4$, and the decoder must **reject** the input. A decoder that skips the final check $y^2 = r$ returns a "point" that is not on the curve, the starting point of the invalid-curve attacks of [[applied-cryptography/special-curve-attacks]].
:::
:::

Three encodings cover most of what is deployed as of 2026. **SEC 1** (NIST curves, secp256k1) uses a prefix byte and big-endian coordinates: `0x04` $\|\, x \,\|\, y$ uncompressed (65 bytes for a 256-bit curve), or `0x02` / `0x03` $\|\, x$ compressed, for $y$ even or odd (33 bytes). **X25519** (RFC 7748) sends the $x$-coordinate alone, 32 bytes little-endian; the ladder never uses $y$. **Ed25519** (RFC 8032) sends $y$, with the spare top bit holding the low bit of $x$. Decoding is where untrusted bytes become group elements: a decoder should check that coordinates are reduced modulo $p$, that the point satisfies the curve equation, and, when the cofactor is not $1$ and the protocol requires it, that it lies in the prime-order subgroup.

::: quiz
A protocol over the toy Montgomery curve $M$ (order $116 = 4 \cdot 29$) receives the $x$-coordinate $102 \equiv -1$, which belongs to a point of order $4$, and computes the ladder with a secret scalar $k$ that is a multiple of $4$. What is the result?

- [ ] A point of order $29$ that depends on $k$.
- [x] The point at infinity, whatever $k$ is.
- [ ] The point of order $2$.
- [ ] The computation fails with a division by zero.
::: solution
If $T$ has order $4$ and $k = 4j$, then $kT = j(4T) = \mathcal O$. The ladder has no exceptional cases, so nothing fails; it ends with $Z_2 = 0$, which X25519 encodes as the output $0$. Nothing about $k$ leaked — the reason for scalars that are multiples of the cofactor — but the sender of $T$ knows the shared "secret", so some protocols must reject the all-zero output.
:::
:::

::: history
Hasse proved his bound in the 1930s. In 1985 René Schoof published the first polynomial-time point-counting algorithm, and Neal Koblitz and Victor Miller independently proposed elliptic-curve groups for cryptography. Peter Montgomery introduced his curves and the ladder in 1987, in a paper on speeding up the Pollard and elliptic-curve methods of factorisation; Daniel Bernstein's Curve25519 (2006) made the ladder the basis of a widely deployed Diffie–Hellman function. Harold Edwards published his normal form in 2007, and Bernstein and Tanja Lange proved its addition law complete the same year; twisted Edwards curves and extended coordinates followed in 2008, and Ed25519 in 2011.
:::

## Where this leads

[[applied-cryptography/curve-standards]] asks which curves are used in practice and how they were chosen. [[applied-cryptography/generic-discrete-log]] studies the algorithms that solve discrete logarithms in any group, which is why the prime $n$ must be large, and [[applied-cryptography/special-curve-attacks]] the attacks that exploit particular curves, cofactors, twists and unvalidated points. Regular scalar multiplication, table lookups and exceptional cases return in [[applied-cryptography/side-channels]], and scalar multiplication inside signatures in [[applied-cryptography/signature-failures]].

::: summary
- The **chord-and-tangent** formulas ([[#prop-chord]]) cost a field **inversion** per operation in affine coordinates and have several exceptional cases.
- **Jacobian coordinates** ([[#alg-jacobian]]) remove the inversions: $4\mathrm M + 4\mathrm S$ per doubling when $a = -3$, $8\mathrm M + 3\mathrm S$ per mixed addition. Never output projective coordinates.
- **NAF** and **windows** ([[#alg-naf]]) reduce the additions of a scalar multiplication from $\ell/2$ to $\ell/3$ or $\ell/(w+1)$, but their pattern depends on the secret.
- **Montgomery curves** allow $x$-only arithmetic; the **ladder** ([[#alg-ladder]]) does identical work for every bit, $5\mathrm M + 4\mathrm S$ per step.
- **Twisted Edwards curves** have a **complete** addition law when $a$ is a square and $d$ is not ([[#thm-complete]]).
- A curve over $\F_p$ has about $p$ points ([[#thm-hasse]]); curve and **twist** together have $2p + 2$. The **cofactor** is $1$ for prime-order Weierstrass curves and a multiple of $4$ for Montgomery and Edwards curves.
- Points are **compressed** to one coordinate and a sign bit; decoding must reject values that give no point of the curve.
:::

## Exercises

::: exercise An addition on the toy curve {level=1 check="96"}
On $W$, compute $5G = G + 4G$ from $G = (2, 29)$ and $4G = (6, 25)$. (Enter the $x$-coordinate.)
::: solution
$\lambda = (25 - 29)/(6 - 2) = -1$. Then $x_3 = 1 - 2 - 6 = -7 \equiv 96$ and $y_3 = -(2 - 96) - 29 = 65$: $5G = (96, 65)$. No inversion was needed only because the slope happened to be an integer.
:::
:::

::: exercise A non-adjacent form {level=1 check="3"}
Find the NAF of $55$. (Enter the number of non-zero digits.)
::: solution
$55 \equiv 3 \pmod 4$: digit $-1$, $k = 28$; two zeros, $k = 7$; $7 \equiv 3$: digit $-1$, $k = 4$; two zeros, $k = 1$; digit $1$. So $55 = (1\,0\,0\,\bar1\,0\,0\,\bar1)_2 = 64 - 8 - 1$, with $3$ non-zero digits against five $1$ bits in $110111_2$.
:::
:::

::: exercise Decompression {level=1 check="78"}
On $W$, decompress "$x = 6$, $y$ even", given that $7^{26} \equiv 25 \pmod{103}$. (Enter $y$.)
::: solution
$r = 216 - 18 + 15 = 213 \equiv 7$, and $r^{(p+1)/4} = 7^{26} \equiv 25$; check $25^2 = 625 \equiv 7$. The roots are $25$ and $103 - 25 = 78$; the even one is $78$. The point is $(6, 78) = -4G$.
:::
:::

::: exercise Doubling with x alone {level=2 check="59"}
On $M\colon y^2 = x^3 + 10x^2 + x$ over $\F_{103}$, use the formula of [[#def-montgomery]] to compute $x_{2P}$ from $x_P = 14$. (Enter it.)
::: solution
The numerator is $(14^2 - 1)^2 = 195^2 \equiv 92^2 = 8464 \equiv 18$. The denominator is $4 \cdot 14 \cdot (196 + 140 + 1) = 56 \cdot 337 \equiv 56 \cdot 28 = 1568 \equiv 23$. Since $23^{-1} = 9$ ($207 = 2 \cdot 103 + 1$), $x_{2P} = 18 \cdot 9 = 162 \equiv 59$, as in the table of [[#ex-ladder]].
:::
:::

::: exercise NAF digits are non-adjacent {#ex-naf-proof level=2}
Prove that the recoding of [[#alg-naf]] never outputs two consecutive non-zero digits, and that it terminates with $\sum d_i2^i = k$.
::: solution
If $k$ is odd, $d = 2 - (k \bmod 4) \in \{1, -1\}$ satisfies $d \equiv k \pmod 4$, so $k - d \equiv 0 \pmod 4$ and the new value $(k - d)/2$ is even: the next digit is $0$. For the sum, each step replaces $k$ by $k' = (k - d)/2$, so $k = d + 2k'$; unrolling gives $k = \sum d_i 2^i$ once $k'$ reaches $0$. It terminates because $k' \le (k + 1)/2 < k$ for $k \ge 2$, and $k = 1$ gives $d = 1$, $k' = 0$.
:::
:::

::: exercise From Montgomery to Edwards {#ex-birational level=2}
The map $(u, v) \mapsto (x, y) = (27u/v,\ (u + 1)/(u - 1))$ carries points of $M$ to points of the Edwards curve $E$ of [[#ex-edwards]] and respects addition (note $27^2 \equiv 8 = A - 2$ and $d = (A + 2)/(A - 2) = 12/8 \equiv 53$). Apply it to $P = (14, 17)$, and say for which points of $M$ it is undefined.
::: solution
$17^{-1} = 97$ and $13^{-1} = 8$ in $\F_{103}$. So $x = 27 \cdot 14 \cdot 97 = 36666 \equiv 101$ and $y = 15 \cdot 8 = 120 \equiv 17$: the point $(101, 17)$ of [[#ex-edwards]]. The formula divides by $v$ and by $u - 1$. On $M$, $v = 0$ only at $(0, 0)$, and $u = 1$ gives $v^2 = 12$, a non-square, so no such point exists. The two exceptions are $(0, 0)$, which corresponds to the Edwards point $(0, -1)$ of order $2$, and $\mathcal O$, which corresponds to the identity $(0, 1)$.
:::
:::

::: exercise Deriving Jacobian doubling {#ex-jac-derive level=3}
Derive the doubling formulas of [[#alg-jacobian]] from the affine formulas of [[#prop-chord]].
::: solution
With $x = X/Z^2$, $y = Y/Z^3$ and $a = -3$, $\lambda = (3X^2 - 3Z^4)/(2YZ) = M/Z_3$, where $M = 3(X - Z^2)(X + Z^2)$ and $Z_3 = 2YZ$. Then
$$
x_3 = \lambda^2 - 2x = \frac{M^2}{Z_3^2} - \frac{2X}{Z^2} = \frac{M^2 - 8XY^2}{Z_3^2} = \frac{M^2 - 2S}{Z_3^2}, \qquad S = 4XY^2 ,
$$
since $Z_3^2 = 4Y^2Z^2$. So $X_3 = M^2 - 2S$ represents $x_3$ with denominator $Z_3^2$. Next, $x - x_3 = (S - X_3)/Z_3^2$ (as $X/Z^2 = 4XY^2/Z_3^2$), and $y = Y/Z^3 = 8Y^4/Z_3^3$, so
$$
y_3 = \lambda(x - x_3) - y = \frac{M(S - X_3) - 8Y^4}{Z_3^3},
$$
which is $Y_3/Z_3^3$. The triple $(X_3 : Y_3 : Z_3)$ therefore represents $2P$.
:::
:::

::: exercise Implement the ladder {level=3}
Implement [[#alg-ladder]] for the toy curve $M$ in Python. Reproduce [[#ex-ladder]], check that $29P = \mathcal O$, and run an $x$-only Diffie–Hellman exchange with secrets $20$ and $12$ from the base $x$-coordinate $14$.
::: solution
```python
p, A = 103, 10                         # toy curve y^2 = x^3 + 10x^2 + x: insecure
a24 = (A + 2) * pow(4, -1, p) % p

def ladder(k, x1, bits=7):
    X2, Z2, X3, Z3 = 1, 0, x1, 1
    for i in reversed(range(bits)):    # always `bits` steps, whatever k is
        if (k >> i) & 1: X2, Z2, X3, Z3 = X3, Z3, X2, Z2
        T, U = (X2 + Z2)**2 % p, (X2 - Z2)**2 % p
        E, V, W = (T - U) % p, (X3 - Z3)*(X2 + Z2) % p, (X3 + Z3)*(X2 - Z2) % p
        X3, Z3 = (V + W)**2 % p, x1 * (V - W)**2 % p
        X2, Z2 = T * U % p, E * (U + a24*E) % p
        if (k >> i) & 1: X2, Z2, X3, Z3 = X3, Z3, X2, Z2
    return X2 * pow(Z2, p - 2, p) % p  # Z2 = 0 (infinity) is returned as 0

print([ladder(k, 14) for k in range(1, 12)], ladder(29, 14), ladder(87, 14) == ladder(87 % 29, 14))
alice, bob = 20, 12                    # multiples of the cofactor 4
print(ladder(alice, 14), ladder(bob, 14), ladder(alice, ladder(bob, 14)), ladder(bob, ladder(alice, 14)))
```

```console
$ python3 ladder.py
[14, 59, 33, 36, 50, 79, 82, 46, 63, 98, 93] 0 True
63 52 46 46
```

The first list ends with $x_{11P} = 93$; $29P$ is the point at infinity, returned as $0$; both parties obtain $46$. The `if` swaps make this toy *not* constant-time; real code uses a vetted library's X25519.
:::
:::
