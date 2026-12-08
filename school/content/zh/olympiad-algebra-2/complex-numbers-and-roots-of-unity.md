取二项式系数$\binom{10}{0}, \binom{10}{1}, \dots, \binom{10}{10}$，只把下标是$3$的倍数的那些加起来：$\binom{10}{0} + \binom{10}{3} + \binom{10}{6} + \binom{10}{9}$。这里把四个数加起来很容易：$1 + 120 + 210 + 10 = 341$。但对于$\binom{100}{0} + \binom{100}{3} + \dots + \binom{100}{99}$，直接相加是没有希望的，然而却有一个简短的精确公式。它来自一个意想不到的地方：满足$z^3 = 1$的数$z$，其中有两个不是实数。

复数起初是解三次方程的一个技巧，后来成为数学中最有用的工具之一。在竞赛代数中，它们做三件事：使每个多项式都能分解为一次因式，把旋转和三角变成乘法，而它们的单位根能从一个和式中每隔两项（或每隔$n - 1$项）挑出一项。本章从头讲起——不假定事先了解复数——最后讲到这些应用。

## 复数

::: definition 复数 {#def-complex}
**复数**是形如$z = a + bi$的式子，其中$a$和$b$是实数，$i$是满足$i^2 = -1$的新数。$a$称为$z$的**实部**，$b$称为$z$的**虚部**。复数的加法和乘法像关于$i$的多项式那样进行，并把$i^2$换成$-1$：

$$
(a + bi) + (c + di) = (a + c) + (b + d)i, \qquad (a + bi)(c + di) = (ac - bd) + (ad + bc)i.
$$

$z = a + bi$的**共轭复数**是$\bar z = a - bi$，它的**模**是$\lvert z\rvert = \sqrt{a^2 + b^2}$。复数集记作$\C$。
:::

我们把$a + bi$画成平面上的点$(a, b)$，这个平面称为**复平面**（阿尔冈图）。实数位于横轴上，$\lvert z\rvert$是$z$到原点的距离。取共轭就是关于实轴作轴对称，而$z\bar z = (a + bi)(a - bi) = a^2 + b^2 = \lvert z\rvert^2$是实数。除法就是这样做的：分子分母同乘分母的共轭复数。

$$
\frac{1}{3 + 4i} = \frac{3 - 4i}{(3 + 4i)(3 - 4i)} = \frac{3 - 4i}{25}, \qquad (2 + 3i)(1 - i) = 2 - 2i + 3i - 3i^2 = 5 + i.
$$

::: intuition 为什么允许$-1$有平方根？
几个世纪以来，$\sqrt{-1}$被视为无稽之谈——“不可能的”或“虚的”，“虚数”这个名称就是这么来的。它之所以被接受，是因为它**有用**而且**自洽**：经过复数的计算给出正确的实数答案，而算术法则（交换律、结合律、分配律）全都仍然成立。从实数扩充到复数，就像先前从整数扩充到分数、从正数扩充到负数一样：每一种新的数都使某个方程变得可解——这里是$x^2 + 1 = 0$——而且，正如高斯所证明的，这一步之后，**每个**多项式方程都可解。我们失去的是顺序：没有合理的方法说一个复数比另一个大，所以不等式只对实数和模才有意义。
:::

::: theorem 共轭与模 {#thm-conj}
对所有复数$z$和$w$：$\;\overline{z + w} = \bar z + \bar w$，$\;\overline{zw} = \bar z\,\bar w$，且$\lvert zw\rvert = \lvert z\rvert\,\lvert w\rvert$。
:::

::: proof
设$z = a + bi$，$w = c + di$。第一条法则是显然的。对于第二条，$zw = (ac - bd) + (ad + bc)i$，所以$\overline{zw} = (ac - bd) - (ad + bc)i$，而$\bar z\,\bar w = (a - bi)(c - di) = (ac - bd) - (ad + bc)i$：两者相同。于是

$$
\lvert zw\rvert^2 = zw\,\overline{zw} = z\bar z\, w\bar w = \lvert z\rvert^2 \lvert w\rvert^2,
$$

开平方即得第三条法则。
:::

::: theorem 共轭根 {#thm-conj-roots}
若多项式$P$的系数都是**实数**且$P(z) = 0$，则$P(\bar z) = 0$。所以实系数多项式的非实根成共轭对出现。
:::

::: proof
写$P(x) = \sum a_k x^k$，$a_k$是实数，所以$\bar a_k = a_k$。由[[#thm-conj]]，$\overline{z^k} = \bar z^k$，并且共轭可以穿过和与积，所以

$$
P(\bar z) = \sum a_k \bar z^k = \overline{\sum a_k z^k} = \overline{P(z)} = \bar 0 = 0.
$$
:::

::: example 补全所有的根 {#ex-conj-roots}
$x^3 - 6x^2 + 13x - 10 = 0$的一个根是$2 + i$。求其余的根。
::: solution
**思路：**共轭根立即给出第二个根；韦达定理给出第三个根。

系数都是实数，所以$2 - i$也是根（[[#thm-conj-roots]]）。由韦达定理，三个根之积是$10$，而$(2 + i)(2 - i) = 4 + 1 = 5$，所以第三个根是$2$。用和来检验：$(2 + i) + (2 - i) + 2 = 6$，与韦达定理的要求一致。所以$x^3 - 6x^2 + 13x - 10 = (x - 2)(x^2 - 4x + 5)$。
:::
:::

::: quiz
$\lvert(1 + 2i)(2 - i)\rvert$等于多少？
- [ ] $3$
- [x] $5$
- [ ] $\sqrt5$
- [ ] $25$
::: solution
由[[#thm-conj]]，$\lvert(1 + 2i)(2 - i)\rvert = \lvert 1 + 2i\rvert\,\lvert 2 - i\rvert = \sqrt5 \cdot \sqrt5 = 5$。直接算：$(1 + 2i)(2 - i) = 2 - i + 4i - 2i^2 = 4 + 3i$，模为$\sqrt{16 + 9} = 5$。
:::
:::

## 三角形式与棣莫弗定理

平面上的点也可以用它到原点的距离$r$，以及原点到它的连线与正实轴所成的角$\theta$来表示。所以每个非零复数都可以写成

$$
z = r(\cos\theta + i\sin\theta), \qquad r = \lvert z\rvert > 0,
$$

这称为**三角形式**（极坐标形式）；$\theta$是$z$的一个**辐角**（相差$2\pi$的整数倍的角表示同一个辐角）。例如，$1 + i = \sqrt2\left(\cos\frac\pi4 + i\sin\frac\pi4\right)$，$i = \cos\frac\pi2 + i\sin\frac\pi2$。

::: theorem 三角形式的乘法与棣莫弗定理 {#thm-demoivre}
若$z = r(\cos\alpha + i\sin\alpha)$，$w = s(\cos\beta + i\sin\beta)$，则

$$
zw = rs\left(\cos(\alpha + \beta) + i\sin(\alpha + \beta)\right).
$$

复数相乘，模相乘，辐角相加。特别地，对每个整数$n \ge 0$，

$$
\left(\cos\theta + i\sin\theta\right)^n = \cos n\theta + i\sin n\theta.
$$ {#eq-demoivre}
:::

::: proof
展开，并利用和角公式（[[trigonometry/addition-formulae]]）：

$$
\begin{aligned}
(\cos\alpha + i\sin\alpha)(\cos\beta + i\sin\beta) &= (\cos\alpha\cos\beta - \sin\alpha\sin\beta) + i(\sin\alpha\cos\beta + \cos\alpha\sin\beta) \\
&= \cos(\alpha + \beta) + i\sin(\alpha + \beta).
\end{aligned}
$$

乘以$rs$即得第一个结论。[[#eq-demoivre]]由对$n$的归纳法得到：$n = 0$时成立；若$(\cos\theta + i\sin\theta)^n = \cos n\theta + i\sin n\theta$，则乘以$\cos\theta + i\sin\theta$并利用第一个结论，得$\cos(n + 1)\theta + i\sin(n + 1)\theta$。
:::

所以乘以$\cos\theta + i\sin\theta$就是绕原点**旋转**角$\theta$，而乘以任意$z$就是旋转再加上按$\lvert z\rvert$伸缩。幂$z, z^2, z^3, \dots$每次转过相等的角，并按相等的倍数增大（或缩小）。这才是$i^2 = -1$的真正原因：乘以$i$把平面转过一个直角，做两次就转过半圈，把每个数$x$变为$-x$。这也从几何上解释了[[#thm-conj]]：积的模是伸缩倍数之积。三角形式最适合做乘法、除法和乘方；代数形式$a + bi$最适合做加法。好的解答会根据需要在两者之间切换。

::: widget parametric
fx: r^t*cos(a*t)
fy: r^t*sin(a*t)
t: 0, 10
sliders: r=1.1:0.8:1.25:0.01; a=0.6:0:3.14:0.01
x: -6, 6
y: -6, 6
caption: $z = r(\cos a + i\sin a)$的幂$z^n$位于这条螺线上$t = n = 0, 1, 2, \dots$的位置；沿曲线移动点，停在$t$为整数的地方。每一步转过角$a$，并把到原点的距离乘以$r$。当$r = 1$时，螺线变成单位圆：模为$1$的数的幂既不增大也不缩小。
:::

::: example 很高的幂 {#ex-power}
计算$(1 + i)^{10}$。
::: solution
**思路：**在三角形式中，乘方只是把角乘一下。

$1 + i = \sqrt2\left(\cos\frac\pi4 + i\sin\frac\pi4\right)$，所以由棣莫弗定理

$$
(1 + i)^{10} = (\sqrt2)^{10}\left(\cos\frac{10\pi}{4} + i\sin\frac{10\pi}{4}\right) = 32\left(\cos\frac{\pi}{2} + i\sin\frac{\pi}{2}\right) = 32i,
$$

因为$\frac{10\pi}{4} = 2\pi + \frac\pi2$。用另一种方法检验：$(1 + i)^2 = 2i$，所以$(1 + i)^{10} = (2i)^5 = 32i^5 = 32i$。
:::
:::

::: example 三倍角公式 {#ex-triple}
用棣莫弗定理把$\cos 3\theta$用$\cos\theta$表示。
::: solution
**思路：**用两种方法展开$(\cos\theta + i\sin\theta)^3$，比较实部。

记$c = \cos\theta$，$s = \sin\theta$。由二项式定理，

$$
(c + is)^3 = c^3 + 3c^2(is) + 3c(is)^2 + (is)^3 = (c^3 - 3cs^2) + i(3c^2 s - s^3).
$$

由[[#eq-demoivre]]，它等于$\cos 3\theta + i\sin 3\theta$。比较实部，并利用$s^2 = 1 - c^2$：

$$
\cos 3\theta = c^3 - 3c(1 - c^2) = 4\cos^3\theta - 3\cos\theta.
$$

同样，比较虚部得$\sin 3\theta = 3\sin\theta - 4\sin^3\theta$。
:::
:::

::: warning 辐角只确定到相差$2\pi$的整数倍
角$\frac{\pi}{2}$和$\frac{5\pi}{2}$表示同一个复数。这对乘法无害，但开方时就要紧了：$\cos\theta + i\sin\theta$的“那个”平方根，可以是$\cos\frac\theta2 + i\sin\frac\theta2$，也可以用角$\theta + 2\pi$得到它的相反数。棣莫弗定理对整数次幂是安全的；开方时，要像下一节那样列出所有可能的角。
:::

## 单位根

::: definition 单位根 {#def-roots-unity}
满足$z^n = 1$的复数$z$称为**$n$次单位根**。令

$$
\omega = \cos\frac{2\pi}{n} + i\sin\frac{2\pi}{n}.
$$
:::

::: theorem $n$次单位根 {#thm-roots-unity}
对每个$n \ge 1$：

1. $n$次单位根恰好是$n$个不同的数$1, \omega, \omega^2, \dots, \omega^{n-1}$，它们是单位圆内接正$n$边形的顶点。
2. $x^n - 1 = (x - 1)(x - \omega)(x - \omega^2)\cdots(x - \omega^{n-1})$。
3. 对每个整数$m$，若$n$整除$m$，则$\;1 + \omega^m + \omega^{2m} + \dots + \omega^{(n-1)m}$等于$n$，否则等于$0$。
:::

::: proof
1. 由棣莫弗定理，$(\omega^k)^n = \cos 2\pi k + i\sin 2\pi k = 1$，所以每个$\omega^k$都是$n$次单位根。它们位于单位圆上辐角为$0, \frac{2\pi}{n}, \dots, \frac{2\pi(n-1)}{n}$的位置，这些是沿圆周等距分布的不同的点：正$n$边形的顶点。$n$次多项式至多有$n$个根（[[olympiad-algebra-2/polynomials-and-roots#thm-at-most-n]]，用同样的证明对复数也成立），所以没有其他的单位根。
2. $n$个不同的数$\omega^k$是$n$次首一多项式$x^n - 1$的根；由因式定理，它是各$x - \omega^k$之积。
3. 令$u = \omega^m$。若$n \mid m$，则$u = 1$，和是$n$个$1$。否则$u \ne 1$（角$\frac{2\pi m}{n}$不是$2\pi$的倍数），由等比数列求和公式

$$
1 + u + \dots + u^{n-1} = \frac{u^n - 1}{u - 1} = 0,
$$

因为$u^n = (\omega^n)^m = 1$。
:::

::: remark 任意复数的方根
同样的想法可以解任意非零复数$a = R(\cos\varphi + i\sin\varphi)$的方程$z^n = a$：一个解是$z_0 = \sqrt[n]{R}\left(\cos\frac{\varphi}{n} + i\sin\frac{\varphi}{n}\right)$，其余的解是$z_0\omega, z_0\omega^2, \dots, z_0\omega^{n-1}$——半径为$\sqrt[n]{R}$的圆上的一个正$n$边形。例如，$8i = 8\left(\cos\frac\pi2 + i\sin\frac\pi2\right)$，所以$8i$的立方根的模为$2$，辐角为$\frac\pi6$、$\frac\pi6 + \frac{2\pi}{3} = \frac{5\pi}{6}$和$\frac\pi6 + \frac{4\pi}{3} = \frac{3\pi}{2}$：它们是$\sqrt3 + i$、$-\sqrt3 + i$和$-2i$。（检验最后一个：$(-2i)^3 = -8i^3 = 8i$。）
:::

特别地，$n$个单位根之和为$0$（$m = 1$，$n \ge 2$的情形）。几何上，以原点为中心的正多边形的顶点是平衡的：它们的重心就是中心。

::: widget parametric
fx: (1 - (n*t/(2*pi) - floor(n*t/(2*pi))))*cos(2*pi*floor(n*t/(2*pi))/n) + (n*t/(2*pi) - floor(n*t/(2*pi)))*cos(2*pi*(floor(n*t/(2*pi)) + 1)/n)
fy: (1 - (n*t/(2*pi) - floor(n*t/(2*pi))))*sin(2*pi*floor(n*t/(2*pi))/n) + (n*t/(2*pi) - floor(n*t/(2*pi)))*sin(2*pi*(floor(n*t/(2*pi)) + 1)/n)
t: 0, 2pi
sliders: n=6:3:12:1
x: -1.4, 1.4
y: -1.4, 1.4
equal: true
caption: 以$n$次单位根$1, \omega, \dots, \omega^{n-1}$为顶点的正$n$边形，从正实轴上的$1$开始。用滑块改变$n$。这个多边形在旋转$\frac{2\pi}{n}$——即乘以$\omega$——之下是对称的，正是这种对称性使顶点之和为$0$。
:::

$n = 3$的情形出现得比其他任何情形都多。令$\omega = \cos\frac{2\pi}{3} + i\sin\frac{2\pi}{3} = -\frac12 + \frac{\sqrt3}{2}i$，三次单位根是$1, \omega, \omega^2$，并且

$$
\omega^3 = 1, \qquad 1 + \omega + \omega^2 = 0, \qquad \omega^2 = \bar\omega = \frac1\omega.
$$ {#eq-omega}

关于$\omega$的每一个计算都要用到这些事实：把幂指数按模$3$约化，把$1 + \omega$换成$-\omega^2$，或把$\omega + \omega^2$换成$-1$。

::: widget plot
f: sqrt(1 - x^2); -sqrt(1 - x^2)
x: -1.6, 1.6
y: -1.2, 1.2
equal: true
points: 1,0; -0.5,sqrt(3)/2; -0.5,-sqrt(3)/2
labels: |z| = 1; |z| = 1
caption: 单位圆上的三次单位根$1$、$\omega = -\frac12 + \frac{\sqrt3}{2}i$和$\omega^2 = -\frac12 - \frac{\sqrt3}{2}i$：一个正三角形。两个非实根关于实轴互为镜像，所以$\omega^2 = \bar\omega$；它们的实部$-\frac12$与$1$抵消，所以$1 + \omega + \omega^2 = 0$。
:::

[[#eq-omega]]中的两个事实也可以从代数上读出：$\omega$是$x^3 - 1 = (x - 1)(x^2 + x + 1)$的根，但不是$x - 1$的根，所以它是$x^2 + x + 1$的根；由[[#thm-conj-roots]]，另一个根是$\bar\omega$，它也是$\omega^2$，因为$(\omega^2)^2 + \omega^2 + 1 = \omega + \omega^2 + 1 = 0$。

::: example 用$\omega$计算 {#ex-omega}
设$\omega$是一个非实的三次单位根。计算$(1 - \omega + \omega^2)(1 + \omega - \omega^2)$。
::: solution
**思路：**用$1 + \omega + \omega^2 = 0$把每个括号化成单独一个幂。

$1 + \omega^2 = -\omega$，所以$1 - \omega + \omega^2 = -2\omega$。同样$1 + \omega = -\omega^2$，所以$1 + \omega - \omega^2 = -2\omega^2$。积是$4\omega^3 = 4$。
:::
:::

::: example 求余式 {#ex-remainder}
求$x^{2026}$除以$x^2 + x + 1$所得的余式。
::: solution
**思路：**像[[olympiad-algebra-2/polynomials-and-roots#ex-huge-power]]那样，代入除式的根——现在它们是$\omega$和$\omega^2$。

写$x^{2026} = (x^2 + x + 1)Q(x) + ax + b$。由[[#eq-omega]]，$x^2 + x + 1$的根是$\omega$和$\omega^2$。由于$2026 = 3 \cdot 675 + 1$，$\omega^{2026} = \omega$，且$(\omega^2)^{2026} = \omega^{4052} = \omega^{2}$（因为$4052 = 3 \cdot 1350 + 2$）。所以

$$
a\omega + b = \omega, \qquad a\omega^2 + b = \omega^2.
$$

两式相减，$a(\omega - \omega^2) = \omega - \omega^2$，所以$a = 1$，于是$b = 0$。余式是$x$。（直接看：$x^{2026} - x = x(x^{2025} - 1)$，而$x^3 - 1 = (x - 1)(x^2 + x + 1)$整除$x^{2025} - 1 = (x^3)^{675} - 1$。）
:::
:::

::: quiz
设$\omega$是一个非实的三次单位根，$\omega^{100} + \omega^{200}$等于多少？
- [ ] $2$
- [ ] $0$
- [x] $-1$
- [ ] $\omega$
::: solution
$100 = 3 \cdot 33 + 1$，$200 = 3 \cdot 66 + 2$，所以和是$\omega + \omega^2 = -1$。
:::
:::

## 单位根在解题中的应用

[[#thm-roots-unity]]的第3部分说，对$k$求$\omega^{km}$的平均，当$n \mid m$时得$1$，否则得$0$：它是一个恰好对$n$的倍数“打开”的开关。凡是问及和式中每隔一项、两项或$n - 1$项，问及模$n$的余数，或问及正多边形顶点的问题，都是尝试单位根的自然场合，即使题目中根本没有出现复数。把它用于多项式，就能挑出下标为$n$的倍数的那些系数。

::: theorem 单位根滤波 {#thm-filter}
设$P(x) = c_0 + c_1 x + c_2 x^2 + \dots + c_N x^N$，$\omega$如[[#def-roots-unity]]所定义。则

$$
\sum_{n \,\mid\, j} c_j = \frac{P(1) + P(\omega) + P(\omega^2) + \dots + P(\omega^{n-1})}{n},
$$

左边的和取遍是$n$的倍数的下标$j$。
:::

::: proof
$\sum_{k=0}^{n-1} P(\omega^k) = \sum_{k=0}^{n-1} \sum_j c_j \omega^{kj} = \sum_j c_j \left(\sum_{k=0}^{n-1}\omega^{kj}\right)$。由[[#thm-roots-unity]]，当$n \mid j$时内层和为$n$，否则为$0$，所以总和是$n \sum_{n \mid j} c_j$。
:::

::: example 每隔两个取一个二项式系数 {#ex-filter}
用滤波求$\binom{10}{0} + \binom{10}{3} + \binom{10}{6} + \binom{10}{9}$，并给出把$10$换成任意$N$时的公式。
::: solution
**思路：**对系数为二项式系数的$P(x) = (1 + x)^N$，取$n = 3$应用[[#thm-filter]]。

$P(1) = 2^N$，$P(\omega) = (1 + \omega)^N = (-\omega^2)^N$，$P(\omega^2) = (1 + \omega^2)^N = (-\omega)^N$。当$N = 10$时：$(-\omega^2)^{10} = \omega^{20} = \omega^2$，$(-\omega)^{10} = \omega^{10} = \omega$。所以

$$
\binom{10}{0} + \binom{10}{3} + \binom{10}{6} + \binom{10}{9} = \frac{2^{10} + \omega^2 + \omega}{3} = \frac{1024 - 1}{3} = 341,
$$

与$1 + 120 + 210 + 10$一致。一般地，这个和是$\frac13\left(2^N + (-\omega^2)^N + (-\omega)^N\right)$，后两项之和为$(-1)^N\left(\omega^{2N} + \omega^N\right)$，当$3 \mid N$时它等于$2(-1)^N$，否则等于$(-1)^{N+1}$。当$N = 100$时它是$-1$，所以$\binom{100}{0} + \binom{100}{3} + \dots + \binom{100}{99} = \frac{2^{100} - 1}{3}$——这就是本章开头许诺的公式。
:::
:::

::: theorem 关于单位根的一个积 {#thm-product}
对$n \ge 2$，$\;(1 - \omega)(1 - \omega^2)\cdots(1 - \omega^{n-1}) = n$。
:::

::: proof
由[[#thm-roots-unity]]，$x^n - 1 = (x - 1)\prod_{k=1}^{n-1}(x - \omega^k)$。除以$x - 1$，得多项式恒等式

$$
\prod_{k=1}^{n-1}(x - \omega^k) = \frac{x^n - 1}{x - 1} = 1 + x + x^2 + \dots + x^{n-1}
$$

令$x = 1$，得$\prod (1 - \omega^k) = n$。
:::

::: example 正多边形中的距离 {#ex-distances}
一个正$n$边形内接于半径为$1$的圆。证明：从一个顶点到其余$n - 1$个顶点的距离之积等于$n$。
::: solution
**思路：**把多边形放在复平面上，使它的顶点是单位根；于是距离就是模。

把顶点放在$1, \omega, \dots, \omega^{n-1}$（旋转图形，使选定的顶点为$1$）。从$1$到$\omega^k$的距离是$\lvert 1 - \omega^k\rvert$，所以由[[#thm-conj]]和[[#thm-product]]，

$$
\prod_{k=1}^{n-1}\lvert 1 - \omega^k\rvert = \left\lvert\prod_{k=1}^{n-1}(1 - \omega^k)\right\rvert = \lvert n\rvert = n.
$$

对正方形：距离是$\sqrt2$、$2$、$\sqrt2$，积为$4$。对正六边形：$1$、$\sqrt3$、$2$、$\sqrt3$、$1$，积为$6$。
:::
:::

::: application 信号与快速傅里叶变换
单位根是信号处理的核心。在$n$个时刻采样的声音，通过离散傅里叶变换被转换成它的各个频率，而离散傅里叶变换就是在$n$次单位根处求一个多项式的值——恰好是[[#thm-filter]]中的那些和。快速傅里叶变换把单位根一次又一次地对半分开，只用大约$n\log n$步而不是$n^2$步就完成了这项工作，它在每部手机、每个音乐文件和每台医学扫描仪里运行着。
:::

::: history
卡尔达诺（Gerolamo Cardano）的三次方程求根公式（1545年）有时需要负数的平方根，而邦贝利（Rafael Bombelli）的《代数学》（*Algebra*，1572年）说明了怎样用它们进行计算。棣莫弗（Abraham de Moivre）在十八世纪初发现了以他命名的定理，欧拉（Leonhard Euler）的《无穷分析引论》（*Introductio in analysin infinitorum*，1748年）把指数函数与正弦、余弦联系了起来。韦塞尔（Caspar Wessel，1799年）和阿尔冈（Jean-Robert Argand，1806年）把复数描述为平面上的点。1796年，年轻的高斯（Carl Friedrich Gauss）利用17次单位根证明了正十七边形可以用直尺和圆规作出，这个问题自古希腊几何学家以来一直悬而未决。
:::

## 后续内容

复根使[[olympiad-algebra-2/polynomials-and-roots]]的理论变得完整：在$\C$上每个多项式都能分解为一次因式，所以韦达定理总是适用。复的特征根解释了[[olympiad-algebra-2/recurrences]]中周期数列和振荡数列的现象。单位根滤波是[[olympiad-combinatorics-2/generating-functions]]的基本工具，而复坐标本身就是解几何题的一种方法；三角形式背后的三角知识见[[trigonometry/addition-formulae]]。

::: summary
- 满足$i^2 = -1$的复数$a + bi$是平面上的点；$\bar z = a - bi$，$\lvert z\rvert = \sqrt{a^2 + b^2}$，$z\bar z = \lvert z\rvert^2$。共轭和模都与乘积相容（[[#thm-conj]]）。
- 实系数多项式的非实根成共轭对出现（[[#thm-conj-roots]]）。
- 在三角形式中，乘法使模相乘、辐角相加；$(\cos\theta + i\sin\theta)^n = \cos n\theta + i\sin n\theta$（[[#thm-demoivre]]）。展开并比较实部、虚部，就得到倍角公式。
- $n$次单位根$\omega^k$是正$n$边形的顶点；$x^n - 1 = \prod(x - \omega^k)$；$\sum_k \omega^{km}$等于$n$或$0$（[[#thm-roots-unity]]）。
- 对$n = 3$：$\omega^3 = 1$，$1 + \omega + \omega^2 = 0$。代入$\omega$、$\omega^2$，求除以$x^2 + x + 1$所得的余式。
- 滤波$\frac1n\sum_k P(\omega^k)$把$P$中下标能被$n$整除的系数加起来（[[#thm-filter]]）；并且$\prod_{k=1}^{n-1}(1 - \omega^k) = n$（[[#thm-product]]）。
:::

## 习题

::: exercise 求模 {level=1 check="5*sqrt(5)"}
求$\lvert(3 + 4i)(1 - 2i)\rvert$。
::: solution
由[[#thm-conj]]，$\lvert(3 + 4i)(1 - 2i)\rvert = \lvert 3 + 4i\rvert\,\lvert 1 - 2i\rvert = 5\sqrt5$。直接算：$(3 + 4i)(1 - 2i) = 3 - 6i + 4i + 8 = 11 - 2i$，$\sqrt{121 + 4} = \sqrt{125} = 5\sqrt5$。
:::
:::

::: exercise 六次幂 {level=1 check="64"}
计算$(1 + \sqrt3\,i)^6$。
::: solution
**思路：**三角形式。$\lvert 1 + \sqrt3\,i\rvert = \sqrt{1 + 3} = 2$，辐角为$\frac\pi3$，所以$1 + \sqrt3\,i = 2\left(\cos\frac\pi3 + i\sin\frac\pi3\right)$。由棣莫弗定理，$(1 + \sqrt3\,i)^6 = 64(\cos 2\pi + i\sin 2\pi) = 64$。
:::
:::

::: exercise 还原一个系数 {level=2 check="1"}
方程$x^3 + ax^2 + bx + 10 = 0$（$a$、$b$为实数）有根$1 + 2i$。求$b$。
::: solution
**思路：**共轭对加上韦达定理。由于系数都是实数，$1 - 2i$也是根；$(1 + 2i)(1 - 2i) = 5$。三个根之积是$-10$，所以第三个根是$r = -2$。于是$b$是两两之积的和：

$$
b = (1 + 2i)(1 - 2i) + r\left[(1 + 2i) + (1 - 2i)\right] = 5 + (-2)(2) = 1.
$$

检验：$(x^2 - 2x + 5)(x + 2) = x^3 + x + 10$，所以$a = 0$，$b = 1$。
:::
:::

::: exercise 含$\omega$的积 {level=2 check="3"}
设$\omega$是一个非实的三次单位根。计算$(2 + \omega)(2 + \omega^2)$。
::: solution
展开：$4 + 2\omega^2 + 2\omega + \omega^3 = 4 + 2(\omega + \omega^2) + 1 = 4 - 2 + 1 = 3$。（另一种看法：$(x - \omega)(x - \omega^2) = x^2 + x + 1$，在$x = -2$处它等于$4 - 2 + 1 = 3$。）
:::
:::

::: exercise 每隔两个取一个系数 {level=2 check="170"}
用单位根滤波求$\binom90 + \binom93 + \binom96 + \binom99$，并通过直接相加检验答案。
::: solution
**思路：**取$P(x) = (1 + x)^9$，$n = 3$，应用[[#thm-filter]]。$P(\omega) = (-\omega^2)^9 = -\omega^{18} = -1$，$P(\omega^2) = (-\omega)^9 = -\omega^9 = -1$。所以和为$\frac{512 - 1 - 1}{3} = 170$。检验：$1 + 84 + 84 + 1 = 170$。
:::
:::

::: exercise 72°的余弦 {level=3 check="(sqrt(5)-1)/4"}
用五次单位根求$\cos\frac{2\pi}{5}$的精确值。
::: hint
令$\omega = \cos\frac{2\pi}5 + i\sin\frac{2\pi}5$，$c_1 = \omega + \omega^4$，$c_2 = \omega^2 + \omega^3$。求$c_1 + c_2$和$c_1c_2$。
:::
::: solution
**思路：**把根按共轭对分组；每对之和是实数，并且是一个二次方程的根。

由于$\omega^4 = \bar\omega$，$c_1 = \omega + \bar\omega = 2\cos\frac{2\pi}{5}$；同样$c_2 = 2\cos\frac{4\pi}{5}$。由[[#thm-roots-unity]]，$1 + \omega + \omega^2 + \omega^3 + \omega^4 = 0$，所以$c_1 + c_2 = -1$。并且

$$
c_1c_2 = (\omega + \omega^4)(\omega^2 + \omega^3) = \omega^3 + \omega^4 + \omega^6 + \omega^7 = \omega^3 + \omega^4 + \omega + \omega^2 = -1.
$$

所以$c_1$和$c_2$是$t^2 + t - 1 = 0$的根，即$\frac{-1 \pm \sqrt5}{2}$。由于$\cos\frac{2\pi}{5} > 0$，$c_1 = \frac{-1 + \sqrt5}{2}$，于是

$$
\cos\frac{2\pi}{5} = \frac{\sqrt5 - 1}{4} \approx 0.309.
$$
:::
:::

::: exercise 正七边形 {level=3 check="448"}
一个正七边形内接于半径为$2$的圆。求从一个顶点到其余六个顶点的距离之积。
::: solution
**思路：**把[[#ex-distances]]放大。在半径为$1$的圆中，六个距离之积是$7$。放大到$2$倍，六个距离各乘以$2$，所以积为$2^6 \cdot 7 = 448$。
:::
:::

::: exercise 整除性判别 {level=3}
设$n$是正整数。证明：$x^2 + x + 1$整除$x^{2n} + x^n + 1$，当且仅当$n$不是$3$的倍数。
::: hint
$x^2 + x + 1 = (x - \omega)(x - \omega^2)$，且$\omega \ne \omega^2$。按$n$模$3$的余数计算$\omega^{2n} + \omega^n + 1$。
:::
::: solution
**思路：**一个多项式的根都是另一个多项式的根时，前者整除后者；这里的根是$\omega$和$\omega^2$。

令$Q(x) = x^{2n} + x^n + 1$。由于$x^2 + x + 1 = (x - \omega)(x - \omega^2)$有两个不同的根，它整除$Q$恰好当$Q(\omega) = Q(\omega^2) = 0$（两次运用因式定理）。由于$Q$的系数是实数且$\omega^2 = \bar\omega$，$Q(\omega^2) = \overline{Q(\omega)}$，所以只需检验$Q(\omega) = 0$。利用$\omega^3 = 1$：

- 若$n \equiv 0 \pmod 3$：$Q(\omega) = 1 + 1 + 1 = 3 \ne 0$；
- 若$n \equiv 1 \pmod 3$：$Q(\omega) = \omega^2 + \omega + 1 = 0$；
- 若$n \equiv 2 \pmod 3$：$Q(\omega) = \omega^4 + \omega^2 + 1 = \omega + \omega^2 + 1 = 0$。

所以$x^2 + x + 1$整除$Q$恰好当$3 \nmid n$。
:::
:::

::: exercise 倒数之和 {level=3 check="3"}
设$\omega = \cos\frac{2\pi}{7} + i\sin\frac{2\pi}{7}$。计算$\displaystyle\sum_{k=1}^{6}\frac{1}{1 - \omega^k}$。
::: hint
把$k$对应的项与$7 - k$对应的项配对；注意$\omega^{7-k} = \overline{\omega^k}$。
:::
::: solution
**思路：**把每个根与它的共轭配对；结果每对之和都是$1$。

对$z = \omega^k$（$1 \le k \le 6$），$\lvert z\rvert = 1$，$z \ne 1$，且$\omega^{7-k} = \bar z$。于是

$$
\frac{1}{1 - z} + \frac{1}{1 - \bar z} = \frac{(1 - \bar z) + (1 - z)}{(1 - z)(1 - \bar z)} = \frac{2 - z - \bar z}{1 - z - \bar z + z\bar z} = \frac{2 - z - \bar z}{2 - z - \bar z} = 1,
$$

这里用到了$z\bar z = 1$（且$2 - z - \bar z = 2 - 2\cos\frac{2\pi k}{7} > 0$）。六项组成三对（$k = 1, 6$；$2, 5$；$3, 4$），所以和为$3$。一般地，同样的论证对$n$次单位根给出$\frac{n - 1}{2}$。
:::
:::
