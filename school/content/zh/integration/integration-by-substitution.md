怎样求$\displaystyle\int 2x\bigl(x^2 + 1\bigr)^5\,dx$？展开$(x^2 + 1)^5$会得到六项，再把每一项乘以$2x$并积分——可行，但很慢。而对于$\displaystyle\int x\sqrt{x - 1}\,dx$或$\displaystyle\int x^2e^{x^3}\,dx$，根本没有东西可以展开。[[integration/antiderivatives]]中的幂函数积分法则帮不上忙，因为这些被积函数是一个复合函数与另一个东西的乘积。

不过再看看第一个积分：$2x$恰好是括号内部$x^2 + 1$的导数。这是链式法则留下的“指纹”。对$\bigl(x^2 + 1\bigr)^6$求导得$6\bigl(x^2 + 1\bigr)^5 \times 2x$，所以$\dfrac16\bigl(x^2 + 1\bigr)^6$就是我们要求的积分。本课把这个观察变成一种方法——**换元积分法**：把[[differentiation/chain-product-quotient]]中的链式法则倒过来用。它是应用最广泛的积分方法。

## 链式法则的逆用

链式法则说的是$\dfrac{d}{dx}F\bigl(g(x)\bigr) = F'\bigl(g(x)\bigr)\,g'(x)$。倒过来读，它给出一个积分。

::: theorem 逆用链式法则 {#thm-reverse-chain}
如果$F$是$f$的一个原函数，$g$可导，那么

$$
\int f\bigl(g(x)\bigr)\,g'(x)\,dx = F\bigl(g(x)\bigr) + c.
$$ {#eq-reverse-chain}
:::

::: proof
由链式法则，$\dfrac{d}{dx}F\bigl(g(x)\bigr) = F'\bigl(g(x)\bigr)\,g'(x) = f\bigl(g(x)\bigr)\,g'(x)$。所以$F\bigl(g(x)\bigr)$是被积函数的一个原函数，由[[integration/antiderivatives#thm-constant]]，每个原函数都是它加上一个常数。
:::

使用时，在被积函数中寻找一个函数$g(x)$，它的导数$g'(x)$也作为一个因式出现——或者只差一个常数倍，而常数倍是可以调整的。然后把$g(x)$当作一个字母来积分。

::: example 找出内层函数的导数 {#ex-spot}
求 (a) $\displaystyle\int 2x\bigl(x^2 + 1\bigr)^5\,dx$，(b) $\displaystyle\int x^2e^{x^3}\,dx$ 和 (c) $\displaystyle\int \cos x\sin^2 x\,dx$。
::: solution
(a) 内层函数是$g(x) = x^2 + 1$，它的导数$2x$就是另一个因式。外层函数是$u^5$，其原函数为$\dfrac{u^6}{6}$。所以

$$
\int 2x\bigl(x^2 + 1\bigr)^5\,dx = \frac{\bigl(x^2 + 1\bigr)^6}{6} + c.
$$

(b) 内层函数是$x^3$，导数为$3x^2$。我们有$x^2$，它是$3x^2$的$\tfrac13$，所以

$$
\int x^2e^{x^3}\,dx = \frac13\int 3x^2e^{x^3}\,dx = \frac13e^{x^3} + c.
$$

(c) 写成$\sin^2 x = (\sin x)^2$。内层函数是$\sin x$，它的导数$\cos x$就是另一个因式，而$u^2$的积分是$\dfrac{u^3}{3}$：

$$
\int \cos x\sin^2 x\,dx = \frac{\sin^3 x}{3} + c.
$$

用链式法则求导来检验每一个答案。在 (b) 中，$\dfrac{d}{dx}\left(\tfrac13e^{x^3}\right) = \tfrac13e^{x^3}\cdot 3x^2 = x^2e^{x^3}$。
:::
:::

::: warning 只有常数可以调整
在 (b) 中，我们在积分号内乘$3$、在外面乘$\tfrac13$，补上了缺少的因数$3$。这只对常数有效。缺少的因式$x$是补不上的：$\displaystyle\int e^{x^2}\,dx$**不是**$\dfrac{e^{x^2}}{2x} + c$，因为$\dfrac{1}{2x}$不是常数，不能移过积分号。（用商的求导法则对$\dfrac{e^{x^2}}{2x}$求导，就能看出它不对。）事实上，$e^{x^2}$没有能用基本函数写出的原函数。
:::

有两种特殊情形用得非常多，值得单独命名。在第一种情形中，内层函数是一次函数$g(x) = ax + b$，它的导数是常数$a$。

::: corollary 内层为一次函数 {#thm-linear-inner}
如果$F$是$f$的一个原函数，且$a \ne 0$，那么

$$
\int f(ax + b)\,dx = \frac1a F(ax + b) + c.
$$

例如，当$n \ne -1$时，$\displaystyle\int (ax + b)^n\,dx = \frac{(ax + b)^{n+1}}{a(n + 1)} + c$。
:::

::: proof
由[[#thm-reverse-chain]]，取$g(x) = ax + b$，$g'(x) = a$，得$\displaystyle\int f(ax + b)\,dx = \frac1a\int f(ax + b)\cdot a\,dx = \frac1a F(ax + b) + c$。
:::

所以$\displaystyle\int (3x + 2)^4\,dx = \dfrac{(3x + 2)^5}{3 \times 5} + c = \dfrac{(3x + 2)^5}{15} + c$：指数加一，除以新的指数，**并且**除以$x$的系数。

在第二种特殊情形中，外层函数是$\dfrac1u$，其原函数为$\ln\lvert u\rvert$。

::: corollary 导数比函数 {#thm-log}
如果$f$可导，且$f(x) \ne 0$，那么

$$
\int \frac{f'(x)}{f(x)}\,dx = \ln\bigl\lvert f(x)\bigr\rvert + c.
$$ {#eq-log}
:::

::: proof
这就是[[#thm-reverse-chain]]，其中外层函数为$\dfrac1u$，由[[integration/antiderivatives#thm-standard]]，它的原函数是$\ln\lvert u\rvert$；内层函数为$g = f$。
:::

只要分式的分子是分母的导数（或它的常数倍），积分就是一个对数。例如$\displaystyle\int \frac{x}{x^2 + 4}\,dx = \frac12\int \frac{2x}{x^2 + 4}\,dx = \frac12\ln\bigl(x^2 + 4\bigr) + c$；不需要绝对值符号，因为$x^2 + 4 > 0$。

::: quiz
当$x^3 + 5 > 0$时，$\displaystyle\int \frac{3x^2}{x^3 + 5}\,dx$等于哪一个？
- [ ] $\dfrac{x^3}{\frac14x^4 + 5x} + c$
- [x] $\ln\bigl(x^3 + 5\bigr) + c$
- [ ] $3x^2\ln\bigl(x^3 + 5\bigr) + c$
- [ ] $\dfrac{1}{x^3 + 5} + c$
::: solution
分子$3x^2$恰好是分母$x^3 + 5$的导数，所以由[[#thm-log]]，积分为$\ln\bigl(x^3 + 5\bigr) + c$。第一个选项把分子和分母分别积分，这是绝对不允许的。
:::
:::

## 换元法

当被积函数恰好具有$f\bigl(g(x)\bigr)g'(x)$的形式时，直接观察就行得通。但它常常只是接近而不完全是，例如$\displaystyle\int x\sqrt{x - 1}\,dx$，内层函数$x - 1$的导数是$1$，却多出一个因式$x$。系统的方法是换元：引入一个新字母$u$表示麻烦的部分，把整个积分改写成关于$u$的积分。

::: theorem 换元积分法 {#thm-subst}
设$u = g(x)$，其中$g$可导。那么

$$
\int f\bigl(g(x)\bigr)\,g'(x)\,dx = \int f(u)\,du,
$$ {#eq-subst}

对$u$积分后，再把$u = g(x)$代回。
:::

::: proof
如果$F$是$f$的一个原函数，右边等于$F(u) + c = F\bigl(g(x)\bigr) + c$，由[[#thm-reverse-chain]]，左边也等于它。
:::

实际使用时，这条法则通过简写$\dfrac{du}{dx} = g'(x)$，“所以”$du = g'(x)\,dx$来运用。莱布尼茨的记号让我们可以把$du$和$dx$当作可以交叉相乘的量来处理；[[#thm-subst]]保证了这样做总能得到正确的答案。步骤如下：

1. 选择$u$，通常是括号的内部、根号内或指数。
2. 求出$\dfrac{du}{dx}$，用它把$dx$换成含$du$的式子。
3. 把**所有东西**都改写成用$u$表示，包括剩下的$x$，方法是把$u = g(x)$变形。
4. 对$u$积分。
5. 回代，得到用$x$表示的答案。

::: example 剩下一个 x {#ex-leftover}
用代换$u = x - 1$求$\displaystyle\int x\sqrt{x - 1}\,dx$。
::: solution
设$u = x - 1$：$\dfrac{du}{dx} = 1$，所以$dx = du$。剩下的$x$等于$u + 1$。所以

$$
\int x\sqrt{x - 1}\,dx = \int (u + 1)u^{1/2}\,du = \int \bigl(u^{3/2} + u^{1/2}\bigr)\,du = \frac25u^{5/2} + \frac23u^{3/2} + c.
$$

回代得

$$
\int x\sqrt{x - 1}\,dx = \frac25(x - 1)^{5/2} + \frac23(x - 1)^{3/2} + c.
$$

换元的目的是把麻烦的根式移到一个字母上，使其余部分变成幂的和。
:::
:::

::: example 替换 dx {#ex-replace}
用代换$u = x^2 + 4$求$\displaystyle\int \frac{x}{\sqrt{x^2 + 4}}\,dx$。
::: solution
$\dfrac{du}{dx} = 2x$，所以$dx = \dfrac{du}{2x}$。于是

$$
\int \frac{x}{\sqrt{u}}\cdot\frac{du}{2x} = \frac12\int u^{-1/2}\,du = \frac12\cdot 2u^{1/2} + c = \sqrt{x^2 + 4} + c.
$$

分子中的$x$与$\dfrac{du}{2x}$中的$x$约掉了。如果替换$dx$后还剩下不能约掉的$x$，就像[[#ex-leftover]]那样把它用$u$表示；如果做不到，说明这个代换选得不好。
:::
:::

::: intuition 拉伸窄条
换元改变了横轴方向的尺度。在积分$\displaystyle\int f(u)\,du$中，每个细窄条的宽为$du$；回到$x$时，同一个窄条的宽为$dx$，两者由$du = g'(x)\,dx$联系起来——导数$g'(x)$就是局部的伸缩因子。被积函数中的因式$g'(x)$恰好补偿了这种伸缩，所以总面积不变。下一节的图形展示了两个形状不同但面积相同的区域。
:::

## 用换元法求定积分

对于定积分有一条捷径：不必在最后回代到$x$，而是在开始时就把积分限换成$u$的对应值。

::: theorem 换积分限 {#thm-subst-def}
如果$u = g(x)$，那么

$$
\int_a^b f\bigl(g(x)\bigr)\,g'(x)\,dx = \int_{g(a)}^{g(b)} f(u)\,du.
$$ {#eq-subst-def}
:::

::: proof
设$F$是$f$的一个原函数。由微积分基本定理和[[#thm-reverse-chain]]，左边等于$F\bigl(g(b)\bigr) - F\bigl(g(a)\bigr)$。由微积分基本定理，右边也等于$F\bigl(g(b)\bigr) - F\bigl(g(a)\bigr)$。
:::

::: example 新的积分限 {#ex-limits}
计算$\displaystyle\int_0^1 x\bigl(1 + x^2\bigr)^3\,dx$。
::: solution
设$u = 1 + x^2$，则$\dfrac{du}{dx} = 2x$，$x\,dx = \tfrac12\,du$。

**积分限：** 当$x = 0$时，$u = 1$；当$x = 1$时，$u = 2$。

$$
\int_0^1 x\bigl(1 + x^2\bigr)^3\,dx = \int_1^2 \frac12u^3\,du = \left[\frac{u^4}{8}\right]_1^2 = \frac{16}{8} - \frac18 = \frac{15}{8}.
$$

不必回到$x$：新的积分限属于新的变量。
:::
:::

::: widget plot
f: x(1 + x^2)^3
x: -0.3, 2.3
y: -0.5, 8.5
shade: 0, 1
caption: $y = x(1 + x^2)^3$下方从$x = 0$到$x = 1$的区域，即[[#ex-limits]]中的积分。把它与下一个图形作比较：形状不同，但面积同为$\tfrac{15}{8}$。
:::

::: widget plot
f: x^3/2
x: -0.3, 2.3
y: -0.5, 8.5
shade: 1, 2
caption: $y = \tfrac12u^3$下方从$u = 1$到$u = 2$的区域（图中横轴变量记作$x$）。代换$u = 1 + x^2$把上一个图形中的区域变成这一个，两者的面积都是$\tfrac{15}{8}$。
:::

::: warning 要么换积分限，要么回代，二者必居其一
在定积分中换元后，原来的积分限是$x$的值，而不是$u$的值。要么像[[#ex-limits]]那样把积分限换成$u$的值，要么在使用原积分限之前先回代到$x$。常见的错误是对$u$积分后，把$x$的积分限代入关于$u$的式子：在[[#ex-limits]]中，这样会得到$\left[\tfrac{u^4}{8}\right]_0^1 = \tfrac18$，而不是$\tfrac{15}{8}$。还要确保积分之前每个$x$——包括$dx$中的那个——都已被替换。
:::

::: example 剩下一个 x 的代换 {#ex-definite-leftover}
用代换$u = 2x - 1$计算$\displaystyle\int_1^5 \frac{x}{\sqrt{2x - 1}}\,dx$。
::: solution
$\dfrac{du}{dx} = 2$，所以$dx = \tfrac12\,du$，且$x = \dfrac{u + 1}{2}$。积分限：$x = 1$时$u = 1$，$x = 5$时$u = 9$。所以

$$
\int_1^5 \frac{x}{\sqrt{2x - 1}}\,dx = \int_1^9 \frac{(u + 1)/2}{u^{1/2}}\cdot\frac12\,du = \frac14\int_1^9 \bigl(u^{1/2} + u^{-1/2}\bigr)\,du.
$$

于是

$$
\frac14\left[\frac23u^{3/2} + 2u^{1/2}\right]_1^9 = \frac14\left[(18 + 6) - \left(\frac23 + 2\right)\right] = \frac14\left(24 - \frac83\right) = \frac14\cdot\frac{64}{3} = \frac{16}{3}.
$$
:::
:::

::: remark 不用求导来检验定积分
不定积分总可以用求导来检验，但在换了积分限的代换之后，就没有关于$x$的原函数可供检验了。有两个快速的检验能发现大多数错误。第一，**大小**：如果被积函数在长为$L$的区间上介于$m$和$M$之间，那么积分必定介于$mL$和$ML$之间。在[[#ex-definite-leftover]]中，被积函数$\dfrac{x}{\sqrt{2x - 1}}$在$x = 1$处为$1$，在$x = 5$处为$\tfrac53$，在这个区间上它从不超出$1$到$\tfrac53$的范围，所以答案必定介于$4$和$\tfrac{20}{3}$之间；值$\tfrac{16}{3} \approx 5.33$通过了检验。如果在某处漏掉了$dx$中的因数$\tfrac12$，得到的答案$\tfrac{16}{9}$会立刻不通过。第二，**数值**：像[[integration/area-between-curves]]中那样取几个窄条用梯形法则估计，结果应当接近精确答案。这两个检验都不能证明答案正确，但都很快，而且能发现最常见的失误——丢掉一个常数因数、没有换积分限，或者因积分限顺序颠倒而产生的符号错误。
:::

::: quiz
在$\displaystyle\int_1^3 x e^{x^2}\,dx$中使用代换$u = x^2$。积分变成什么？
- [ ] $\displaystyle\int_1^3 \tfrac12e^{u}\,du$
- [x] $\displaystyle\int_1^9 \tfrac12e^{u}\,du$
- [ ] $\displaystyle\int_1^9 2e^{u}\,du$
- [ ] $\displaystyle\int_1^9 xe^{u}\,du$
::: solution
$du = 2x\,dx$，所以$x\,dx = \tfrac12\,du$。积分限$x = 1$和$x = 3$变为$u = 1$和$u = 9$。积分等于$\tfrac12\bigl[e^u\bigr]_1^9 = \tfrac12\bigl(e^9 - e\bigr)$。第一个选项忘了换上限；最后一个仍然含有$x$。
:::
:::

## 形如 x = g(u) 的代换

有时反过来代换会有帮助，即把$x$写成一个新变量的函数。这在含$a^2 - x^2$的平方根时很常见，此时[[trigonometry/trig-identities]]中的恒等式$1 - \sin^2\theta = \cos^2\theta$可以去掉根号。法则是一样的——把$dx$换成$\dfrac{dx}{d\theta}\,d\theta$，并换积分限——其依据是把[[#thm-subst-def]]从右往左读。

::: example 四分之一圆的面积 {#ex-circle}
用代换$x = \sin\theta$证明$\displaystyle\int_0^1 \sqrt{1 - x^2}\,dx = \frac\pi4$。
::: solution
设$x = \sin\theta$，则$\dfrac{dx}{d\theta} = \cos\theta$，所以$dx = \cos\theta\,d\theta$。积分限：$x = 0$时$\theta = 0$，$x = 1$时$\theta = \dfrac\pi2$。当$0 \le \theta \le \dfrac\pi2$时$\cos\theta \ge 0$，所以$\sqrt{1 - \sin^2\theta} = \cos\theta$。于是

$$
\int_0^1 \sqrt{1 - x^2}\,dx = \int_0^{\pi/2} \cos\theta\cdot\cos\theta\,d\theta = \int_0^{\pi/2} \cos^2\theta\,d\theta.
$$

由[[trigonometry/addition-formulae]]中的二倍角公式$\cos 2\theta = 2\cos^2\theta - 1$，得$\cos^2\theta = \tfrac12(1 + \cos 2\theta)$，由[[#thm-linear-inner]]，$\displaystyle\int\cos 2\theta\,d\theta = \tfrac12\sin 2\theta$。所以

$$
\int_0^{\pi/2} \tfrac12(1 + \cos 2\theta)\,d\theta = \tfrac12\left[\theta + \tfrac12\sin 2\theta\right]_0^{\pi/2} = \tfrac12\left(\frac\pi2 + 0\right) - 0 = \frac\pi4.
$$

这是对的：$y = \sqrt{1 - x^2}$是单位圆的上半部分，从$x = 0$到$x = 1$的区域是半径为$1$的圆的四分之一，面积为$\tfrac14\pi \times 1^2$。积分证明了圆的面积公式。
:::
:::

换元也能去掉分母中的根式。做法是让新变量**就是**这个根式，使根号消失，只剩下幂和简单的分式。

::: example 去掉根式 {#ex-root-sub}
用代换$u = \sqrt x$计算$\displaystyle\int_0^4 \frac{1}{1 + \sqrt x}\,dx$。
::: solution
把代换写成$x = u^2$（$u \ge 0$）最方便。于是$\dfrac{dx}{du} = 2u$，所以$dx = 2u\,du$。积分限$x = 0$和$x = 4$变为$u = 0$和$u = 2$。所以

$$
\int_0^4 \frac{1}{1 + \sqrt x}\,dx = \int_0^2 \frac{2u}{1 + u}\,du.
$$

新的被积函数是一个分子与分母次数相同的分式。先做除法：$\dfrac{2u}{1 + u} = \dfrac{2(1 + u) - 2}{1 + u} = 2 - \dfrac{2}{1 + u}$。于是

$$
\int_0^2 \left(2 - \frac{2}{1 + u}\right)du = \Bigl[2u - 2\ln(1 + u)\Bigr]_0^2 = (4 - 2\ln 3) - (0 - 2\ln 1) = 4 - 2\ln 3 \approx 1.80.
$$

快速的合理性检验：在$[0, 4]$上被积函数从$1$降到$\tfrac13$，所以面积必定介于$4 \times \tfrac13 \approx 1.33$和$4 \times 1 = 4$之间。确实如此。
:::
:::

::: example 用换元法求面积 {#ex-area}
求曲线$y = 2xe^{-x^2}$、$x$轴和直线$x = 2$之间区域的面积，并说明当直线$x = 2$越来越向右移动时面积会怎样变化。
::: solution
当$x \ge 0$时，曲线在$x$轴上或其上方，所以面积为$\displaystyle\int_0^2 2xe^{-x^2}\,dx$。设$u = -x^2$；则$du = -2x\,dx$，所以$2x\,dx = -du$，积分限$x = 0, 2$变为$u = 0, -4$：

$$
\int_0^{-4} -e^{u}\,du = \int_{-4}^{0} e^{u}\,du = \bigl[e^u\bigr]_{-4}^{0} = 1 - e^{-4} \approx 0.982.
$$

如果把直线换成$x = b$，同样的计算给出面积$1 - e^{-b^2}$。当$b$增大时，$e^{-b^2}$迅速缩小到$0$，所以面积趋近于$1$，但从不超过$1$。曲线整个右半部分下方那个无限长的区域，面积恰好为$1$，这是[[integration/definite-integrals]]中遇到过的那类反常积分。
:::
:::

::: quiz
哪个代换能把$\displaystyle\int \frac{e^x}{\bigl(1 + e^x\bigr)^2}\,dx$变成一个单项幂的积分？
- [x] $u = 1 + e^x$
- [ ] $u = e^{2x}$
- [ ] $u = x^2$
- [ ] $u = \bigl(1 + e^x\bigr)^2$
::: solution
设$u = 1 + e^x$，则$du = e^x\,dx$，恰好是分子。积分变为$\displaystyle\int u^{-2}\,du = -u^{-1} + c = -\frac{1}{1 + e^x} + c$。括号内的函数是自然的选择，它的导数作为因式出现。
:::
:::

### 看起来不同的答案

两个人可以都正确地对同一个函数积分，却得到看起来不同的答案。由于任意两个原函数相差一个常数（[[integration/antiderivatives#thm-constant]]），两个答案必定相差一个常数——这是检验两个答案是否都正确的好方法。

::: example 两种代换，两个答案 {#ex-two-answers}
分别用 (a) $u = \sin x$ 和 (b) $u = \cos x$ 求$\displaystyle\int \sin x\cos x\,dx$，并说明为什么两个答案都正确。
::: solution
(a) $du = \cos x\,dx$，所以积分为$\displaystyle\int u\,du = \frac{u^2}{2} + c = \frac12\sin^2 x + c$。

(b) $du = -\sin x\,dx$，所以积分为$\displaystyle\int -u\,du = -\frac{u^2}{2} + c = -\frac12\cos^2 x + c$。

两个答案相差$\tfrac12\sin^2 x - \left(-\tfrac12\cos^2 x\right) = \tfrac12\bigl(\sin^2 x + \cos^2 x\bigr) = \tfrac12$，是一个常数。所以它们属于同一族原函数，只是$c$的值不同。第三种做法，写成$\sin x\cos x = \tfrac12\sin 2x$，得到$-\tfrac14\cos 2x + c$，它与 (a) 相差常数$-\tfrac14$，因为$\cos 2x = 1 - 2\sin^2 x$。在定积分中，三者给出同一个数，因为常数会相互抵消。
:::
:::

::: remark 如何选择代换
没有一条总是行得通的法则，但有一些模式可以帮忙。如果内层函数的导数作为因式出现，就令$u = $ 内层函数。如果有一次式的平方根$\sqrt{ax + b}$，试试$u = ax + b$（或$u = \sqrt{ax + b}$）。如果有$\sqrt{a^2 - x^2}$，试试$x = a\sin\theta$。考试中常常会给出代换；这时功夫在于仔细地把它做完。如果一个代换使积分变得更糟，就放弃它，换一个——在草稿纸上走错一步不会被扣分。
:::

::: application 概率与钟形曲线
在统计学中，连续型变量的概率是曲线下方的面积。从均值为$\mu$、标准差为$\sigma$的正态分布转到标准正态分布，就是代换$z = \dfrac{x - \mu}{\sigma}$：它对横轴作伸缩和平移，因数$\dfrac{dz}{dx} = \dfrac1\sigma$保持面积不变。这就是为什么一张表或计算器上的一个函数就能给出每个正态分布的概率，如[[statistical-inference/normal-distribution]]中那样。
:::

::: history
换元法正是莱布尼茨记号显示其威力的地方。把$du = g'(x)\,dx$写出来，仿佛$du$和$dx$是可以相乘相除的微小的量，这使换元几乎成了自动的操作；从17世纪80年代和90年代微积分诞生之初，这种方法就已在使用。莱布尼茨（Leibniz）非常用心地选择他的记号，正是为了让记号替使用者完成这样的工作。用极限给出的论证——它说明这种运算总是成立的——直到十九世纪才随着柯西（Cauchy）对积分的严格处理而出现。牛顿（Newton）用字母上方加点的方式表示变化率，没有这样方便的符号来表示换元；人们常说，整个十八世纪坚守他的记号的英国数学家，正因为这一点而落后于欧洲大陆的同行。正如本章所示，好的记号不只是一种书写方式：它能使困难的一步变得易记、易做。
:::

## 后续内容

换元积分法是链式法则的逆用；[[integration/integration-by-parts]]是乘积求导法则的逆用。它们与[[integration/standard-integrals]]中汇集的基本积分一起——在那里[[#thm-linear-inner]]和[[#thm-log]]承担了大部分工作——几乎覆盖了这一阶段的所有积分。换元法也出现在[[integration/differential-equations]]中，每当一个方程需要先变形才能积分的时候。

::: summary
- 逆用链式法则：$\displaystyle\int f\bigl(g(x)\bigr)g'(x)\,dx = F\bigl(g(x)\bigr) + c$；寻找一个内层函数，它的导数是一个因式。只有常数因数可以调整。
- $\displaystyle\int f(ax + b)\,dx = \tfrac1aF(ax + b) + c$，以及$\displaystyle\int\frac{f'(x)}{f(x)}\,dx = \ln\lvert f(x)\rvert + c$。
- 换元：令$u = g(x)$，用$\dfrac{du}{dx}$替换$dx$，把每个$x$都用$u$表示，积分，再回代。
- 对于定积分，把积分限换成$u$的值，不必回到$x$。
- 代换$x = g(\theta)$，例如对$\sqrt{1 - x^2}$用$x = \sin\theta$，做法相同。
- 用求导检验不定积分。
:::

## 习题

::: exercise 内层为一次函数 {level=1}
求$\displaystyle\int (4x - 3)^5\,dx$。
::: solution
由[[#thm-linear-inner]]，$\displaystyle\int (4x - 3)^5\,dx = \frac{(4x - 3)^6}{4 \times 6} + c = \frac{(4x - 3)^6}{24} + c$。
:::
:::

::: exercise 找出导数 {level=1}
求$\displaystyle\int 3x^2\bigl(x^3 + 2\bigr)^4\,dx$。
::: solution
因式$3x^2$是$x^3 + 2$的导数，所以积分为$\dfrac{\bigl(x^3 + 2\bigr)^5}{5} + c$。
:::
:::

::: exercise 一个对数 {level=1 check="ln(5)/2"}
计算$\displaystyle\int_0^2 \frac{x}{x^2 + 1}\,dx$，给出精确值。
::: solution
分子是分母导数的一半，所以

$$
\int_0^2 \frac{x}{x^2 + 1}\,dx = \frac12\Bigl[\ln\bigl(x^2 + 1\bigr)\Bigr]_0^2 = \frac12(\ln 5 - \ln 1) = \frac12\ln 5.
$$
:::
:::

::: exercise 剩下一个 x {level=2}
用代换$u = x + 2$求$\displaystyle\int x(x + 2)^5\,dx$。
::: solution
$dx = du$，$x = u - 2$，所以

$$
\int (u - 2)u^5\,du = \int \bigl(u^6 - 2u^5\bigr)\,du = \frac{u^7}{7} - \frac{u^6}{3} + c = \frac{(x + 2)^7}{7} - \frac{(x + 2)^6}{3} + c.
$$
:::
:::

::: exercise 含根式的定积分 {level=2 check="116/15"}
用代换$u = x + 1$计算$\displaystyle\int_0^3 x\sqrt{x + 1}\,dx$。
::: solution
$dx = du$，$x = u - 1$，积分限变为$u = 1$和$u = 4$：

$$
\int_1^4 (u - 1)u^{1/2}\,du = \left[\frac25u^{5/2} - \frac23u^{3/2}\right]_1^4 = \left(\frac{64}{5} - \frac{16}{3}\right) - \left(\frac25 - \frac23\right) = \frac{62}{5} - \frac{14}{3} = \frac{116}{15}.
$$
:::
:::

::: exercise 三角函数代换 {level=2 check="1/4"}
计算$\displaystyle\int_0^{\pi/2} \sin x\cos^3 x\,dx$。
::: solution
设$u = \cos x$，则$du = -\sin x\,dx$。积分限$x = 0$和$x = \tfrac\pi2$变为$u = 1$和$u = 0$：

$$
\int_1^0 -u^3\,du = \int_0^1 u^3\,du = \frac14,
$$

这里用[[integration/definite-integrals#thm-props]]的法则 2 交换积分限，去掉了负号。
:::
:::

::: exercise 内部含对数 {level=2 check="1/3"}
用代换$u = \ln x$计算$\displaystyle\int_1^e \frac{(\ln x)^2}{x}\,dx$。
::: solution
$\dfrac{du}{dx} = \dfrac1x$，所以$\dfrac{dx}{x} = du$。积分限$x = 1$和$x = e$变为$u = 0$和$u = 1$：

$$
\int_0^1 u^2\,du = \frac13.
$$
:::
:::

::: exercise 奇次幂与根式 {level=3 check="2/15"}
用代换$u = 1 - x^2$计算$\displaystyle\int_0^1 x^3\sqrt{1 - x^2}\,dx$。
::: hint
写成$x^3\,dx = x^2 \cdot x\,dx$。则$x\,dx = -\tfrac12\,du$，$x^2 = 1 - u$。
:::
::: solution
$du = -2x\,dx$，所以$x\,dx = -\tfrac12\,du$，且$x^2 = 1 - u$。积分限$x = 0$和$x = 1$变为$u = 1$和$u = 0$：

$$
\int_1^0 (1 - u)u^{1/2}\left(-\tfrac12\right)du = \frac12\int_0^1 \bigl(u^{1/2} - u^{3/2}\bigr)\,du = \frac12\left(\frac23 - \frac25\right) = \frac12\cdot\frac{4}{15} = \frac{2}{15}.
$$
:::
:::

::: exercise 把区间翻转 {level=3 check="1/110"}
用代换$u = 1 - x$证明$\displaystyle\int_0^1 x(1 - x)^9\,dx = \int_0^1 (1 - u)u^9\,du$，并由此求出它的值。
::: hint
展开$(1 - x)^9$要花很长时间。代换之后只剩下两项。
:::
::: solution
设$u = 1 - x$：$dx = -du$，$x = 1 - u$，积分限$x = 0, 1$变为$u = 1, 0$。所以

$$
\int_0^1 x(1 - x)^9\,dx = \int_1^0 (1 - u)u^9(-du) = \int_0^1 \bigl(u^9 - u^{10}\bigr)\,du = \frac{1}{10} - \frac{1}{11} = \frac{1}{110}.
$$
:::
:::

::: exercise 圆的面积 {level=3 check="pi"}
用代换$x = 2\sin\theta$计算$\displaystyle\int_0^2 \sqrt{4 - x^2}\,dx$，并从几何上解释答案。
::: hint
当$0 \le \theta \le \tfrac\pi2$时，$\sqrt{4 - 4\sin^2\theta} = 2\cos\theta$。然后像[[#ex-circle]]那样利用$\cos^2\theta = \tfrac12(1 + \cos 2\theta)$。
:::
::: solution
$dx = 2\cos\theta\,d\theta$；积分限$x = 0, 2$变为$\theta = 0, \tfrac\pi2$。所以

$$
\int_0^{\pi/2} 2\cos\theta\cdot 2\cos\theta\,d\theta = 4\int_0^{\pi/2}\cos^2\theta\,d\theta = 2\left[\theta + \tfrac12\sin 2\theta\right]_0^{\pi/2} = 2\cdot\frac\pi2 = \pi.
$$

曲线$y = \sqrt{4 - x^2}$是以原点为圆心、半径为$2$的圆的上半部分，这个区域是该圆的四分之一，面积为$\tfrac14\pi \cdot 2^2 = \pi$。
:::
:::
