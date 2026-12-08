一座城市的气温在一天中大致像正弦曲线那样升降；放射性样品按$e^{-kt}$衰变；血液中药物的浓度可以用两个多项式之比来描述。为了求出其中任何一个的总量和平均值，我们需要对$\sin 3x$、$e^{-0.2t}$、$\tan x$、$\sin^2 x$和$\dfrac{5x + 1}{(x - 1)(x + 2)}$这样的函数积分。它们都不在[[integration/antiderivatives]]那张简短的表中。

本课把这张表补充完整。其中几乎没有原理上的新东西：每个结果都是倒过来读的导数，再结合[[integration/integration-by-substitution]]中的两条捷径——内层为一次函数，以及导数比函数。新的是准备工作。一个三角恒等式能把一个无法积分的平方变成一个可以积分的和；像[[functions-and-graphs/partial-fractions]]中那样把一个分式拆成**部分分式**，能把一个难的分式变成几个容易的对数。知道该尝试哪种改写，正是本课要培养的技能。

## 指数函数与一次函数的倒数

由[[integration/integration-by-substitution#thm-linear-inner]]，把函数中的$x$换成$ax + b$，它的积分要除以$a$。把这一点用于基本积分，就得到一族经常用到的结果。

::: theorem 内层为一次函数 {#thm-exp-linear}
对于常数$a \ne 0$、$b$和$k \ne 0$：

$$
\int e^{kx}\,dx = \frac1ke^{kx} + c, \qquad \int e^{ax + b}\,dx = \frac1ae^{ax + b} + c,
$$

$$
\int \frac{1}{ax + b}\,dx = \frac1a\ln\lvert ax + b\rvert + c, \qquad \int a^x\,dx = \frac{a^x}{\ln a} + c \quad (a > 0,\ a \ne 1).
$$
:::

::: proof
前三个由[[integration/integration-by-substitution#thm-linear-inner]]取$F(u) = e^u$和$F(u) = \ln\lvert u\rvert$得到。对于最后一个，写成$a^x = e^{x\ln a}$，这是$k = \ln a \ne 0$时的$e^{kx}$。所以$\displaystyle\int a^x\,dx = \frac{e^{x\ln a}}{\ln a} + c = \frac{a^x}{\ln a} + c$。每一个都可以用链式法则求导来检验。
:::

::: example 一个组合 {#ex-mixture}
求$\displaystyle\int \left(e^{2x} + \frac{3}{2x - 1} + 5^x\right)dx$，并计算$\displaystyle\int_0^{\ln 2} e^{3x}\,dx$。
::: solution
用[[#thm-exp-linear]]逐项积分：

$$
\int \left(e^{2x} + \frac{3}{2x - 1} + 5^x\right)dx = \frac12e^{2x} + \frac32\ln\lvert 2x - 1\rvert + \frac{5^x}{\ln 5} + c.
$$

对于定积分，$e^{3\ln 2} = \bigl(e^{\ln 2}\bigr)^3 = 2^3 = 8$，所以

$$
\int_0^{\ln 2} e^{3x}\,dx = \left[\frac13e^{3x}\right]_0^{\ln 2} = \frac13(8 - 1) = \frac73.
$$
:::
:::

::: warning 除以系数，并注意它的符号
最常见的失误是忘了因数$\dfrac1a$：$\displaystyle\int\frac{1}{2x - 1}\,dx$等于$\tfrac12\ln\lvert 2x - 1\rvert + c$，而不是$\ln\lvert 2x - 1\rvert + c$。当$x$的系数为负时，这个因数也是负的：$\displaystyle\int \frac{1}{3 - x}\,dx = -\ln\lvert 3 - x\rvert + c$，$\displaystyle\int e^{-x}\,dx = -e^{-x} + c$。还要记住，这条捷径只适用于内层为**一次**函数的情形：$\displaystyle\int e^{x^2}\,dx$不是$\dfrac{e^{x^2}}{2x}$。
:::

::: quiz
$\displaystyle\int_0^{2} e^{-x/2}\,dx$等于多少？
- [x] $2 - 2e^{-1}$
- [ ] $\tfrac12 - \tfrac12e^{-1}$
- [ ] $1 - e^{-1}$
- [ ] $2e^{-1} - 2$
::: solution
$x$的系数是$-\tfrac12$，所以$\displaystyle\int e^{-x/2}\,dx = -2e^{-x/2}$。于是$\bigl[-2e^{-x/2}\bigr]_0^2 = -2e^{-1} + 2 = 2 - 2e^{-1} \approx 1.26$。如果乘以$-\tfrac12$而不是除以它，就会得到第二个选项。
:::
:::

::: widget plot
f: e^(k*x); e^(k*x)/k
sliders: k=1:-2:2:0.1
x: -3, 3
y: -2, 8
labels: y = e^{kx}; y = \tfrac1ke^{kx}
tangent: 0.5
caption: 函数$e^{kx}$及其原函数$\tfrac1ke^{kx}$。移动滑块：当$k > 1$时，原函数位于函数下方；当$0 < k < 1$时，位于上方；当$k$为负时，它上下翻转，因为除以负的$k$改变了符号。当$k = 1$时两个图像重合。（避开$k = 0$，此时没有这种形式的原函数。）
:::

## 三角函数

把[[differentiation/exponentials-and-trig]]中的导数倒过来读，并允许内层为一次函数，就得到三角函数的积分。它们都假定$x$用弧度制。

::: theorem 三角函数的积分 {#thm-trig}
对于常数$k \ne 0$：

$$
\int \sin kx\,dx = -\frac1k\cos kx + c, \qquad \int \cos kx\,dx = \frac1k\sin kx + c, \qquad \int \sec^2 kx\,dx = \frac1k\tan kx + c,
$$

$$
\int \tan x\,dx = \ln\lvert\sec x\rvert + c.
$$
:::

::: proof
前三个是把导数$\dfrac{d}{dx}\cos x = -\sin x$、$\dfrac{d}{dx}\sin x = \cos x$和$\dfrac{d}{dx}\tan x = \sec^2 x$倒过来读，再用[[integration/integration-by-substitution#thm-linear-inner]]得到因数$\dfrac1k$。

对于$\tan x$，写成$\tan x = \dfrac{\sin x}{\cos x} = -\dfrac{-\sin x}{\cos x}$。分子$-\sin x$是分母$\cos x$的导数，所以由[[integration/integration-by-substitution#thm-log]]，

$$
\int \tan x\,dx = -\ln\lvert\cos x\rvert + c = \ln\left\lvert\frac{1}{\cos x}\right\rvert + c = \ln\lvert\sec x\rvert + c,
$$

这里用到了[[exponentials-and-logarithms/laws-of-logarithms]]中的运算法则$-\ln A = \ln\dfrac1A$。
:::

::: example 正弦、余弦和正切 {#ex-trig}
求 (a) $\displaystyle\int \bigl(\sec^2 2x + 6\sin 3x\bigr)\,dx$ 和 (b) $\displaystyle\int_0^{\pi/4} \tan x\,dx$。
::: solution
(a) 由[[#thm-trig]]，

$$
\int \bigl(\sec^2 2x + 6\sin 3x\bigr)\,dx = \frac12\tan 2x - 2\cos 3x + c.
$$

(b)

$$
\int_0^{\pi/4} \tan x\,dx = \Bigl[\ln\lvert\sec x\rvert\Bigr]_0^{\pi/4} = \ln\sqrt2 - \ln 1 = \frac12\ln 2 \approx 0.347,
$$

因为$\sec\dfrac\pi4 = \dfrac{1}{\cos(\pi/4)} = \sqrt2$，$\sec 0 = 1$。
:::
:::

### 函数的平均值

当我们想求某个忽高忽低的量的平均值时，常常会遇到正弦和余弦的积分。有限个数的平均数是它们的和除以个数；对于函数，和变成积分，个数变成区间的长度。

::: definition 函数的平均值 {#def-mean}
连续函数$f$在区间$[a, b]$上的**平均值**为

$$
\bar f = \frac{1}{b - a}\int_a^b f(x)\,dx.
$$

它是$[a, b]$上与曲线下方区域面积相等的那个矩形的高。
:::

::: example 白天的平均气温 {#ex-temperature}
春季某天午夜后$t$小时的气温用模型$T = 15 - 5\cos\left(\dfrac{\pi t}{12}\right)$ °C 表示。求 (a) 全天和 (b) 06:00 至 18:00 之间的平均气温。
::: solution
由[[#thm-trig]]，取$k = \dfrac{\pi}{12}$，$\displaystyle\int \cos\left(\frac{\pi t}{12}\right)dt = \frac{12}{\pi}\sin\left(\frac{\pi t}{12}\right) + c$。

(a) 在$0 \le t \le 24$上，正弦项为$\sin 2\pi - \sin 0 = 0$，所以

$$
\bar T = \frac{1}{24}\left[15t - \frac{60}{\pi}\sin\left(\frac{\pi t}{12}\right)\right]_0^{24} = \frac{1}{24}(360 - 0) = 15 \text{ °C}.
$$

在一个完整周期上，余弦的平均值为零，因为它的图像在横轴下方的部分和上方的部分一样多。

(b) 在$6 \le t \le 18$上，$\sin\left(\dfrac{18\pi}{12}\right) - \sin\left(\dfrac{6\pi}{12}\right) = \sin\dfrac{3\pi}{2} - \sin\dfrac\pi2 = -1 - 1 = -2$。所以

$$
\bar T = \frac{1}{12}\left[15 \times 12 - \frac{60}{\pi}\times(-2)\right] = 15 + \frac{10}{\pi} \approx 18.2 \text{ °C}.
$$

白天的平均气温较高，因为一天中最暖和的时候——$t = 12$时$T = 20$ °C——正好位于这个区间的中间。
:::
:::

## 先用恒等式

有些三角函数不能直接积分，但用了恒等式之后就变得容易。最重要的是平方$\sin^2 x$和$\cos^2 x$。它们都不是某个显而易见的函数的导数，也不能逆用链式法则，因为没有多出一个因式$\cos x$或$\sin x$。[[trigonometry/addition-formulae]]中的二倍角公式可以去掉平方。

::: theorem 正弦和余弦的平方 {#thm-squares}
$$
\int \sin^2 x\,dx = \frac x2 - \frac14\sin 2x + c, \qquad \int \cos^2 x\,dx = \frac x2 + \frac14\sin 2x + c.
$$
:::

::: proof
由$\cos 2x = 1 - 2\sin^2 x = 2\cos^2 x - 1$得

$$
\sin^2 x = \tfrac12(1 - \cos 2x), \qquad \cos^2 x = \tfrac12(1 + \cos 2x).
$$

用[[#thm-trig]]逐项积分，$\displaystyle\int \tfrac12(1 - \cos 2x)\,dx = \tfrac12x - \tfrac14\sin 2x + c$，$\cos^2 x$同理。
:::

::: widget plot
f: sin(x)^2; (1 - cos(2x))/2; 1/2
x: -0.5, 6.8
y: -0.3, 1.3
shade: 0, pi
piticks: true
labels: \sin^2 x; \tfrac12(1 - \cos 2x); y = \tfrac12
caption: $\sin^2 x$和$\tfrac12(1 - \cos 2x)$的图像完全重合：它们是同一个函数。曲线围绕直线$y = \tfrac12$均匀地振荡，所以在$[0, \pi]$上，阴影面积等于高为$\tfrac12$的矩形的面积，即$\tfrac\pi2$。
:::

::: intuition 为什么答案中有 x/2
由于对每个$x$都有$\sin^2 x + \cos^2 x = 1$，两个平方瓜分了值$1$。在很长的一段上，由对称性，平均而言谁也不能比谁多，所以各自的平均值都必定是$\tfrac12$。这就是两个积分中的$\dfrac x2$项：稳定的部分，以$\tfrac12$的速率增长。额外的项$\pm\tfrac14\sin 2x$是叠加在上面的波动，其大小从不超过$\tfrac14$，而且对两个平方符号相反，使两个积分之和等于$1$的积分$x$。
:::

::: quiz
$\displaystyle\int_0^{2\pi} \cos^2 3x\,dx$等于多少？
- [ ] $0$
- [x] $\pi$
- [ ] $2\pi$
- [ ] $\dfrac\pi3$
::: solution
$\cos^2 3x = \tfrac12(1 + \cos 6x)$，而$\cos 6x$在$[0, 2\pi]$上走过六个完整周期，所以它的积分为$0$。剩下的是$\displaystyle\int_0^{2\pi}\tfrac12\,dx = \pi$。在若干完整周期上，正弦或余弦的平方的平均值总是$\tfrac12$，无论频率是多少。
:::
:::

::: example 一个平均值 {#ex-average}
计算$\displaystyle\int_0^{\pi/2} \sin^2 x\,dx$。
::: solution
由[[#thm-squares]]，

$$
\int_0^{\pi/2} \sin^2 x\,dx = \left[\frac x2 - \frac14\sin 2x\right]_0^{\pi/2} = \left(\frac\pi4 - \frac14\sin\pi\right) - 0 = \frac\pi4.
$$

区间长为$\dfrac\pi2$，所以$\sin^2 x$在其上的平均值为$\dfrac{\pi/4}{\pi/2} = \dfrac12$，正如图中所示。
:::
:::

::: warning sin² x 不能像幂那样升次
人们很容易把$\sin^2 x$像幂一样积分，写成$\dfrac{\sin^3 x}{3}$。但那是$\sin^2 x\cos x$的积分，因为对$\dfrac{\sin^3 x}{3}$求导时，链式法则会产生额外的因式$\cos x$。没有这个因式时，要用二倍角公式。同样，$\displaystyle\int \tan^2 x\,dx$不是$\dfrac{\tan^3 x}{3}$；要用[[trigonometry/trig-identities]]中的$\tan^2 x = \sec^2 x - 1$，得到$\tan x - x + c$。
:::

::: application 市电
市电的电压按$V = V_0\sin(2\pi ft)$变化，其中$f$是频率（英国为每秒50周，我国也是如此）。它在一个周期上的平均值为零，但显然能输送功率。电热器的功率与$V^2$成正比，所以要紧的是$\sin^2$的平均值，由二倍角公式，它在每个周期上恰好是$\tfrac12$。**均方根**电压$\sqrt{\text{平均 }V^2} = \dfrac{V_0}{\sqrt2}$是能输送相同功率的恒定电压。英国常说的$230$伏就是这个均方根值（我国是220伏）；峰值电压约为$230\sqrt2 \approx 325$伏。
:::

其他恒等式也以同样的方式发挥作用：$\sin x\cos x = \tfrac12\sin 2x$；$\tan^2 x = \sec^2 x - 1$；积化和差公式把$\sin 3x\cos x$这样的乘积变成和。目标总是得到形如$\sin kx$、$\cos kx$、$\sec^2 kx$或常数的函数之和。

::: example 正弦与余弦之积 {#ex-product}
计算$\displaystyle\int_0^{\pi/4} 2\sin 3x\cos x\,dx$。
::: solution
由和角公式，$\sin(A + B) + \sin(A - B) = 2\sin A\cos B$。取$A = 3x$，$B = x$：

$$
2\sin 3x\cos x = \sin 4x + \sin 2x.
$$

所以

$$
\int_0^{\pi/4} \bigl(\sin 4x + \sin 2x\bigr)\,dx = \left[-\frac14\cos 4x - \frac12\cos 2x\right]_0^{\pi/4} = \left(\frac14 - 0\right) - \left(-\frac14 - \frac12\right) = 1,
$$

这里用到$\cos\pi = -1$，$\cos\dfrac\pi2 = 0$和$\cos 0 = 1$。
:::
:::

## 导数比函数

[[integration/integration-by-substitution#thm-log]]中的法则$\displaystyle\int \frac{f'(x)}{f(x)}\,dx = \ln\lvert f(x)\rvert + c$值得再看一遍，因为它隐藏在许多乍看不像对数的积分中。上面求$\tan x$的积分时我们就用了它。只要被积函数是分式，就检查一下分子是否是分母导数的常数倍。

::: example 识别对数 {#ex-log}
求 (a) $\displaystyle\int \frac{2x + 3}{x^2 + 3x + 1}\,dx$，(b) $\displaystyle\int \cot x\,dx$ 和 (c) $\displaystyle\int_0^{\ln 3} \frac{e^x}{e^x + 1}\,dx$。
::: solution
(a) $x^2 + 3x + 1$的导数是$2x + 3$，恰好是分子，所以积分为$\ln\bigl\lvert x^2 + 3x + 1\bigr\rvert + c$。

(b) $\cot x = \dfrac{\cos x}{\sin x}$，而$\cos x$是$\sin x$的导数，所以$\displaystyle\int\cot x\,dx = \ln\lvert\sin x\rvert + c$。

(c) $e^x + 1$的导数是$e^x$，所以

$$
\int_0^{\ln 3} \frac{e^x}{e^x + 1}\,dx = \Bigl[\ln\bigl(e^x + 1\bigr)\Bigr]_0^{\ln 3} = \ln 4 - \ln 2 = \ln 2.
$$
:::
:::

## 部分分式

像$\dfrac{5x + 1}{(x - 1)(x + 2)}$这样的分式不符合到目前为止的任何法则：分子不是分母导数的倍数。但在[[functions-and-graphs/partial-fractions]]中，我们学过把这样的分式拆成几个较简单的分式，它们的分母就是那些因式。每一个都积分为一个对数。

::: theorem 用部分分式积分 {#thm-pf}
如果$a \ne b$，那么

$$
\int \frac{1}{(x - a)(x - b)}\,dx = \frac{1}{a - b}\ln\left\lvert\frac{x - a}{x - b}\right\rvert + c.
$$

更一般地，分母是互不相同的一次因式之积的真分式，积分为若干对数之和，每个因式对应一个对数。
:::

::: proof
寻找常数使$\dfrac{1}{(x - a)(x - b)} = \dfrac{A}{x - a} + \dfrac{B}{x - b}$，即$1 = A(x - b) + B(x - a)$。令$x = a$得$A = \dfrac{1}{a - b}$；令$x = b$得$B = \dfrac{1}{b - a} = -\dfrac{1}{a - b}$。所以

$$
\int \frac{1}{(x - a)(x - b)}\,dx = \frac{1}{a - b}\bigl(\ln\lvert x - a\rvert - \ln\lvert x - b\rvert\bigr) + c = \frac{1}{a - b}\ln\left\lvert\frac{x - a}{x - b}\right\rvert + c.
$$

一般的结论同理可得：由[[#thm-exp-linear]]，每个部分分式$\dfrac{A}{px + q}$积分为$\dfrac Ap\ln\lvert px + q\rvert$。
:::

::: example 互不相同的一次因式 {#ex-pf}
计算$\displaystyle\int_2^4 \frac{5x + 1}{(x - 1)(x + 2)}\,dx$，把答案写成一个对数。
::: solution
**拆分。** $\dfrac{5x + 1}{(x - 1)(x + 2)} = \dfrac{A}{x - 1} + \dfrac{B}{x + 2}$意味着$5x + 1 = A(x + 2) + B(x - 1)$。令$x = 1$：$6 = 3A$，所以$A = 2$。令$x = -2$：$-9 = -3B$，所以$B = 3$。

**积分。** 在$[2, 4]$上，$x - 1$和$x + 2$都是正的，所以可以去掉绝对值符号：

$$
\int_2^4 \left(\frac{2}{x - 1} + \frac{3}{x + 2}\right)dx = \Bigl[2\ln(x - 1) + 3\ln(x + 2)\Bigr]_2^4 = (2\ln 3 + 3\ln 6) - (2\ln 1 + 3\ln 4).
$$

用对数的运算法则**化简**：$2\ln 3 + 3\ln 6 - 3\ln 4 = \ln 9 + \ln\dfrac{216}{64} = \ln\left(9 \times \dfrac{27}{8}\right) = \ln\dfrac{243}{8} \approx 3.41$。
:::
:::

当分母有重复因式时，部分分式中会有$\dfrac{C}{(x - 1)^2}$这样的项。它不给出对数：它是一个幂$C(x - 1)^{-2}$，积分为$-\dfrac{C}{x - 1}$。

::: example 重复因式 {#ex-repeated}
已知$\dfrac{3x + 1}{(x + 1)(x - 1)^2} = -\dfrac{1}{2(x + 1)} + \dfrac{1}{2(x - 1)} + \dfrac{2}{(x - 1)^2}$，计算$\displaystyle\int_2^3 \frac{3x + 1}{(x + 1)(x - 1)^2}\,dx$。
::: solution
对三项分别积分：

$$
\int_2^3 \ldots\,dx = \left[-\frac12\ln(x + 1) + \frac12\ln(x - 1) - \frac{2}{x - 1}\right]_2^3.
$$

当$x = 3$时：$-\tfrac12\ln 4 + \tfrac12\ln 2 - 1$。当$x = 2$时：$-\tfrac12\ln 3 + 0 - 2$。相减，

$$
\tfrac12\bigl(\ln 2 + \ln 3 - \ln 4\bigr) + 1 = \tfrac12\ln\tfrac32 + 1 \approx 1.20.
$$

（把三个分式通分为公分母$2(x + 1)(x - 1)^2$来检验给出的拆分：分子为$-(x - 1)^2 + (x + 1)(x - 1) + 4(x + 1) = 6x + 2$，即$2(3x + 1)$。）
:::
:::

::: remark 假分式：先做除法
部分分式要求**真**分式，即分子的次数低于分母的次数。否则要先做除法。例如$\dfrac{x^2 + 1}{x^2 - 1} = 1 + \dfrac{2}{x^2 - 1} = 1 + \dfrac{1}{x - 1} - \dfrac{1}{x + 1}$，所以$\displaystyle\int \frac{x^2 + 1}{x^2 - 1}\,dx = x + \ln\left\lvert\frac{x - 1}{x + 1}\right\rvert + c$。忘了做除法会得到一个没有$x$项的答案，这对很大的$x$是错的，因为那时被积函数接近于$1$。
:::

::: example 三个看起来相像的分式 {#ex-three}
求 (a) $\displaystyle\int \frac{2x}{x^2 - 1}\,dx$，(b) $\displaystyle\int \frac{2}{x^2 - 1}\,dx$ 和 (c) $\displaystyle\int \frac{2x^3}{x^2 - 1}\,dx$。
::: solution
三个分母相同，但每个分式需要不同的方法。

(a) 分子$2x$是分母的导数。所以积分为$\ln\bigl\lvert x^2 - 1\bigr\rvert + c$。

(b) 分子是常数，不是$2x$的倍数，所以对数法则不适用。用部分分式：$\dfrac{2}{(x - 1)(x + 1)} = \dfrac{1}{x - 1} - \dfrac{1}{x + 1}$，所以积分为$\ln\lvert x - 1\rvert - \ln\lvert x + 1\rvert + c = \ln\left\lvert\dfrac{x - 1}{x + 1}\right\rvert + c$。

(c) 这个分式是假分式（$3$次比$2$次），所以先做除法：$2x^3 = 2x(x^2 - 1) + 2x$，所以$\dfrac{2x^3}{x^2 - 1} = 2x + \dfrac{2x}{x^2 - 1}$。第二部分又是 (a)，所以积分为$x^2 + \ln\bigl\lvert x^2 - 1\bigr\rvert + c$。

启示：在动用部分分式之前，先检查分式是否是假分式，以及分子是否是分母的导数。两项检查只需几秒钟，却能省去大量工作。
:::
:::

::: quiz
当$x > 0$时，$\displaystyle\int \frac{1}{x(x + 1)}\,dx$等于哪一个？
- [ ] $\ln x \cdot \ln(x + 1) + c$
- [x] $\ln\dfrac{x}{x + 1} + c$
- [ ] $\ln\bigl(x^2 + x\bigr) + c$
- [ ] $\dfrac{1}{x^2 + x} + c$
::: solution
$\dfrac{1}{x(x + 1)} = \dfrac1x - \dfrac{1}{x + 1}$，所以积分为$\ln x - \ln(x + 1) + c = \ln\dfrac{x}{x + 1} + c$。只有当分子是$x^2 + x$的导数$2x + 1$时，第三个选项才正确。
:::
:::

::: application 趋于平稳的增长的积分
许多量起初增长很快，然后趋于平稳：受食物限制的种群、谣言的传播、新产品的销量。一个常用的模型——**逻辑斯谛**方程——导出积分$\displaystyle\int \frac{1}{P(M - P)}\,dP$，其中$M$是增长停止时的水平。部分分式把它拆成$\dfrac1M\left(\dfrac1P + \dfrac{1}{M - P}\right)$，即两个对数。这是部分分式与积分一起教授的主要原因，这个模型将在[[integration/differential-equations]]中求解。
:::

### 应对任何积分的策略

面对一个不熟悉的积分，按顺序问自己下面的问题。

1. 它是基本形式吗？也许内层是一次函数？用[[#thm-exp-linear]]或[[#thm-trig]]。
2. 能否先化简——展开、拆成单独的幂，或用恒等式改写？
3. 它是否形如$f'(x)\,g\bigl(f(x)\bigr)$或$\dfrac{f'(x)}{f(x)}$？逆用链式法则。
4. 它是有理函数吗？如果是假分式先做除法，再用部分分式。
5. 它是不相关的函数之积，或者是$\ln x$吗？用分部积分法。
6. 如果都不行，试试换元，或者用数值方法估计积分。

顺序很重要，因为前面的问题很快就能回答，并导向简短的解法，而分部积分和换元耗时较长。许多考题设计成只要看一眼被积函数，问一问这些问题，就知道该用什么方法。

::: example 选择方法 {#ex-choose}
为下列每个积分选定方法，并求出结果：(a) $\displaystyle\int x\cos\bigl(x^2\bigr)\,dx$，(b) $\displaystyle\int x\cos x\,dx$，(c) $\displaystyle\int \cos^2 x\sin x\,dx$，(d) $\displaystyle\int \frac{x + 1}{x^2 - x}\,dx$。
::: solution
(a) 因式$x$是内层函数$x^2$导数的一半：逆用链式法则。$\displaystyle\int x\cos\bigl(x^2\bigr)\,dx = \tfrac12\sin\bigl(x^2\bigr) + c$。

(b) 幂乘余弦，没有内层函数：分部积分，取$u = x$。和[[integration/integration-by-parts]]中一样，答案为$x\sin x + \cos x + c$。

(c) 因式$\sin x$是$\cos x$导数的相反数：逆用链式法则，取$u = \cos x$。$\displaystyle\int \cos^2 x\sin x\,dx = -\tfrac13\cos^3 x + c$。这里不需要恒等式，这与单独的$\displaystyle\int \cos^2 x\,dx$不同。

(d) 一个真有理函数，其分子不是分母导数（$2x - 1$）的倍数：部分分式。$\dfrac{x + 1}{x(x - 1)} = \dfrac{A}{x} + \dfrac{B}{x - 1}$，$x + 1 = A(x - 1) + Bx$；令$x = 0$得$A = -1$，令$x = 1$得$B = 2$。所以积分为$-\ln\lvert x\rvert + 2\ln\lvert x - 1\rvert + c = \ln\dfrac{(x - 1)^2}{\lvert x\rvert} + c$。

注意 (a) 和 (b)，以及 (c) 和$\displaystyle\int\cos^2 x\,dx$，看起来相像，却需要不同的方法：起决定作用的问题始终是，内层函数的导数是否作为因式出现。
:::
:::

::: remark 对数中的绝对值符号
$\ln\lvert ax + b\rvert$中的绝对值只有当里面的式子在积分区间上可能为负时才有影响。对于定积分，检查里面的式子在整个区间上的符号：如果处处为正，就去掉绝对值；如果处处为负，就写成$\ln(-(ax + b))$或保留绝对值。里面的式子经过零的区间是完全不允许的，因为那时被积函数$\dfrac{1}{ax + b}$在区间内变为无穷大，积分在通常意义下不存在。例如，$\displaystyle\int_{-1}^{1}\frac1x\,dx$**不是**$\ln 1 - \ln 1 = 0$：$x = 0$两侧的区域面积都是无穷大。
:::

::: history
面积与对数之间的联系在微积分诞生之前就被发现了。1647年，圣文森特（Grégoire de Saint-Vincent）证明了双曲线$y = \dfrac1x$下方的面积有一个奇妙的性质：当沿坐标轴的距离按等比数列增长时，曲线下方的面积按等差数列增长。例如，从$a$到$ab$的面积等于从$1$到$b$的面积，所以从$1$到$ab$的面积等于从$1$到$a$的面积加上从$1$到$b$的面积。1649年，他的学生萨拉萨（Alphonse Antonio de Sarasa）指出，这正是对数的性质$\log(ab) = \log a + \log b$。用现代语言说，他们发现了$\displaystyle\int_1^x \frac1t\,dt = \ln x$：自然对数就是双曲线下方的面积。
:::

## 后续内容

有了本课的积分表，再加上换元法和分部积分法，你几乎可以对中学数学中遇到的每个函数积分。下一章[[integration/differential-equations]]用这些积分来求解关于变化率的方程：指数函数的积分用于增长和衰减，对数用于冷却，部分分式用于逻辑斯谛增长。在力学中，三角函数的积分描述振动的物体；在大学里，这些方法被推广到反三角函数、双曲函数和多元函数的积分。如今计算机代数系统能瞬间求出其中的大多数积分，但它们依靠的是同样的思想——识别基本形式、化简、拆分分式——只不过组织成了系统的算法。自己掌握这些方法，能让你检验机器给出的结果，看出一个答案其实比看上去简单，并发现一个问题何时根本没有简洁的答案，这时应当求的是一个数值估计。

::: summary
- $\displaystyle\int e^{kx}\,dx = \tfrac1ke^{kx} + c$，$\displaystyle\int\frac{1}{ax + b}\,dx = \tfrac1a\ln\lvert ax + b\rvert + c$，$\displaystyle\int a^x\,dx = \frac{a^x}{\ln a} + c$：除以$x$的系数。
- $\displaystyle\int\sin kx\,dx = -\tfrac1k\cos kx$，$\displaystyle\int\cos kx\,dx = \tfrac1k\sin kx$，$\displaystyle\int\sec^2 kx\,dx = \tfrac1k\tan kx$，$\displaystyle\int\tan x\,dx = \ln\lvert\sec x\rvert$（都要加$c$，用弧度制）。
- 对$\sin^2 x$和$\cos^2 x$，用$\cos 2x = 1 - 2\sin^2 x = 2\cos^2 x - 1$；对$\tan^2 x$，用$\sec^2 x - 1$；把乘积化为和。
- 如果分式的分子是分母导数的倍数，积分就是一个对数。
- 对于有理函数：如果是假分式先做除法，再拆成部分分式，每一项积分为一个对数或一个幂。
- 用对数的运算法则化简答案。
:::

## 习题

::: exercise 指数函数与余弦 {level=1}
求$\displaystyle\int \bigl(e^{4x} - 6\cos 3x\bigr)\,dx$。
::: solution
$\displaystyle\int \bigl(e^{4x} - 6\cos 3x\bigr)\,dx = \frac14e^{4x} - 2\sin 3x + c$。
:::
:::

::: exercise 含特殊值的余弦 {level=1 check="sqrt(3)/4"}
求$\displaystyle\int_0^{\pi/6} \cos 2x\,dx$的精确值。
::: solution
$\left[\tfrac12\sin 2x\right]_0^{\pi/6} = \tfrac12\sin\dfrac\pi3 = \tfrac12\cdot\dfrac{\sqrt3}{2} = \dfrac{\sqrt3}{4}$。
:::
:::

::: exercise 一个倒数 {level=1 check="2*ln(3)"}
求$\displaystyle\int_0^1 \frac{4}{2x + 1}\,dx$的精确值。
::: solution
$\bigl[2\ln(2x + 1)\bigr]_0^1 = 2\ln 3 - 2\ln 1 = 2\ln 3$。
:::
:::

::: exercise 正切的平方 {level=2 check="1 - pi/4"}
计算$\displaystyle\int_0^{\pi/4} \tan^2 x\,dx$。
::: solution
$\tan^2 x = \sec^2 x - 1$，所以积分为$\bigl[\tan x - x\bigr]_0^{\pi/4} = 1 - \dfrac\pi4 \approx 0.215$。
:::
:::

::: exercise 余弦的平方 {level=2 check="pi/2"}
计算$\displaystyle\int_0^{\pi} \cos^2 x\,dx$。
::: solution
由[[#thm-squares]]，$\left[\dfrac x2 + \dfrac14\sin 2x\right]_0^\pi = \dfrac\pi2$。
:::
:::

::: exercise 两个一次因式 {level=2 check="ln(4/3)"}
计算$\displaystyle\int_3^4 \frac{1}{(x - 1)(x - 2)}\,dx$，写成一个对数。
::: solution
$\dfrac{1}{(x - 1)(x - 2)} = \dfrac{1}{x - 2} - \dfrac{1}{x - 1}$（由[[#thm-pf]]，取$a = 2$，$b = 1$）。所以积分为

$$
\left[\ln\frac{x - 2}{x - 1}\right]_3^4 = \ln\frac23 - \ln\frac12 = \ln\frac43.
$$
:::
:::

::: exercise 隐藏的对数 {level=2 check="ln(2)"}
求$\displaystyle\int_0^{\pi/3} \frac{\sin x}{\cos x}\,dx$的精确值。
::: solution
被积函数是$\tan x$，所以积分为$\Bigl[\ln\lvert\sec x\rvert\Bigr]_0^{\pi/3} = \ln 2 - \ln 1 = \ln 2$，因为$\sec\dfrac\pi3 = \dfrac{1}{1/2} = 2$。
:::
:::

::: exercise 重复因式 {level=3 check="1 + ln(2/3)/2"}
把$\dfrac{x + 5}{(x + 1)^2(x + 3)}$表示成部分分式，并由此计算$\displaystyle\int_0^1 \frac{x + 5}{(x + 1)^2(x + 3)}\,dx$。
::: hint
写成$\dfrac{A}{x + 1} + \dfrac{B}{(x + 1)^2} + \dfrac{C}{x + 3}$。令$x = -1$和$x = -3$，再比较$x^2$的系数。
:::
::: solution
$x + 5 = A(x + 1)(x + 3) + B(x + 3) + C(x + 1)^2$。令$x = -1$：$4 = 2B$，所以$B = 2$。令$x = -3$：$2 = 4C$，所以$C = \tfrac12$。比较$x^2$的系数：$0 = A + C$，所以$A = -\tfrac12$。于是积分为

$$
\int_0^1 \left(-\frac{1}{2(x + 1)} + \frac{2}{(x + 1)^2} + \frac{1}{2(x + 3)}\right)dx = \left[-\tfrac12\ln(x + 1) - \frac{2}{x + 1} + \tfrac12\ln(x + 3)\right]_0^1.
$$

当$x = 1$时：$-\tfrac12\ln 2 - 1 + \tfrac12\ln 4$。当$x = 0$时：$0 - 2 + \tfrac12\ln 3$。差为$1 + \tfrac12(\ln 4 - \ln 2 - \ln 3) = 1 + \tfrac12\ln\tfrac23 \approx 0.797$。
:::
:::

::: exercise 平方之积 {level=3 check="pi/16"}
计算$\displaystyle\int_0^{\pi/2} \sin^2 x\cos^2 x\,dx$。
::: hint
$\sin x\cos x = \tfrac12\sin 2x$，所以被积函数为$\tfrac14\sin^2 2x$。然后再用一次二倍角公式，以$2x$代替$x$。
:::
::: solution
$\sin^2 x\cos^2 x = \tfrac14\sin^2 2x = \tfrac14\cdot\tfrac12(1 - \cos 4x) = \tfrac18(1 - \cos 4x)$。所以

$$
\int_0^{\pi/2} \tfrac18(1 - \cos 4x)\,dx = \tfrac18\left[x - \tfrac14\sin 4x\right]_0^{\pi/2} = \tfrac18\cdot\frac\pi2 = \frac{\pi}{16},
$$

因为$\sin 2\pi = 0$。
:::
:::

::: exercise sec x 的积分 {level=3}
证明$\displaystyle\int \sec x\,dx = \ln\lvert\sec x + \tan x\rvert + c$。
::: hint
把$\sec x$的分子和分母同乘$\sec x + \tan x$，并回忆$\dfrac{d}{dx}\sec x = \sec x\tan x$。
:::
::: solution
$$
\sec x = \frac{\sec x(\sec x + \tan x)}{\sec x + \tan x} = \frac{\sec^2 x + \sec x\tan x}{\sec x + \tan x}.
$$

分母的导数是$\sec x\tan x + \sec^2 x$，恰好是分子。所以由“导数比函数”法则，$\displaystyle\int\sec x\,dx = \ln\lvert\sec x + \tan x\rvert + c$。（求导检验：$\dfrac{\sec x\tan x + \sec^2 x}{\sec x + \tan x} = \sec x$。）
:::
:::
