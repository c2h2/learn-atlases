一群细菌每小时数量翻一番。当细菌数达到一百万的那一刻，它增长得有多快？摩天轮匀速转动；座椅经过轮轴高度时，上升得有多快？这两个问题都无法用$x$的幂来回答。增长和衰减由指数函数描述，而一切转动或振动的东西由正弦和余弦描述。要求它们的变化率，我们需要$e^x$、$\ln x$、$\sin x$和$\cos x$的导数。

本课按定义求出这四个导数。其中两个结果简单得惊人：$e^x$的导数就是它自己，$\sin x$的导数是$\cos x$——前提是$x$用弧度度量。结合[[differentiation/chain-product-quotient]]中的链式法则、积与商的求导法则，它们使我们能对一大类函数求导，求出它们的驻点，并解决有关增长和振动的问题。

## 指数函数

对指数函数$f(x) = a^x$（$a > 0$），由于$a^{x + h} = a^x a^h$，差商有一种特殊的形式：

$$
\frac{a^{x + h} - a^x}{h} = a^x \cdot \frac{a^h - 1}{h}.
$$

因式$a^x$不含$h$。所以$a^x$的导数等于$a^x$乘以常数$\displaystyle\lim_{h\to0}\frac{a^h - 1}{h}$，这个常数就是$y = a^x$的图像与$y$轴交点处的斜率。当$a = 2$时，这个常数约为$0.693$；当$a = 3$时，约为$1.099$。在$2$和$3$之间有某个底数，使这个常数恰好等于$1$。这个底数就是[[exponentials-and-logarithms/e-and-ln]]中的数$e$。

::: definition 数e {#def-e}
数$e \approx 2.71828$是这样一个底数：以它为底的指数函数图像与$y$轴相交时，斜率恰好为$1$：

$$
\lim_{h \to 0}\frac{e^h - 1}{h} = 1.
$$ {#eq-e-limit}

函数$e^x$叫做**指数函数**，也写作$\exp(x)$。
:::

::: theorem eˣ的导数 {#thm-exp}
$$
\frac{d}{dx}\bigl(e^x\bigr) = e^x, \qquad\text{更一般地}\qquad \frac{d}{dx}\bigl(e^{kx}\bigr) = ke^{kx}
$$

对每个常数$k$成立。
:::

::: proof
由上面的因式分解和[[#eq-e-limit]]，

$$
\frac{d}{dx}\bigl(e^x\bigr) = \lim_{h\to0} e^x\cdot\frac{e^h - 1}{h} = e^x \cdot 1 = e^x.
$$

对$e^{kx}$，令$u = kx$。由链式法则，$\dfrac{d}{dx}e^{u} = e^{u}\cdot\dfrac{du}{dx} = ke^{kx}$。
:::

所以$y = e^x$的图像有一个了不起的性质：在每一点处，它的斜率等于它的高度。在$y = 1$处斜率为$1$；在$y = 20$处斜率为$20$。这就是“越大，长得越快”的数学形式，也是$e^x$能描述人口、复利和链式反应的原因。

::: widget plot
f: a^x; ln(a)*a^x
sliders: a=2:1.5:4:0.01
x: -3, 2.5
y: -0.5, 8
labels: y = a^x; \dfrac{dy}{dx} = a^x \ln a
caption: $a^x$的图像及其导函数。当$a = 2$时，导函数的图像在曲线下方；当$a = 3$时，在曲线上方。移动滑块，直到两个图像重合：这发生在$a \approx 2.72$处，即数$e$。
:::

::: remark 为什么说e是“自然”的
每个指数函数$a^x$的导数都与它自身成正比；只有比例常数随底数而变。底数为$10$时约为$2.303$，底数为$2$时约为$0.693$。选择底数$e$使这个常数恰好为$1$，正如选择弧度使$\sin x$的导数恰好是$\cos x$，没有多余的因数$\dfrac{\pi}{180}$。这就是数学家称$e$和$\ln$为“自然”的原因：它们是使微积分简洁的选择。任何其他指数函数在需要求导时，都可以改写成以$e$为底。
:::

同样的因式分解给出任意底数的导数。由于$a = e^{\ln a}$，有$a^x = e^{x\ln a}$，这就是$k = \ln a$时的$e^{kx}$。

::: theorem aˣ的导数 {#thm-ax}
对任意常数$a > 0$，

$$
\frac{d}{dx}\bigl(a^x\bigr) = a^x\ln a.
$$
:::

::: proof
把$a^x$写成$e^{(\ln a)x}$，对$k = \ln a$使用[[#thm-exp]]：导数为$(\ln a)e^{(\ln a)x} = a^x\ln a$。
:::

::: example 指数项 {#ex-exp}
求$y = 3e^{2x} - 5e^{-x}$的导数，并求$x = 0$处的斜率。再求$y = 2^x$在$x = 3$处的斜率。
::: solution
由[[#thm-exp]]，$\dfrac{d}{dx}(3e^{2x}) = 6e^{2x}$，$\dfrac{d}{dx}(-5e^{-x}) = -5 \times (-1)e^{-x} = 5e^{-x}$。所以

$$
\frac{dy}{dx} = 6e^{2x} + 5e^{-x},
$$

在$x = 0$处斜率为$6 + 5 = 11$。

对$y = 2^x$，由[[#thm-ax]]得$\dfrac{dy}{dx} = 2^x\ln 2$，在$x = 3$处为$8\ln 2 \approx 5.55$。
:::
:::

::: example 一杯变凉的茶 {#ex-tea}
一杯茶倒出$t$分钟后的温度用$T = 20 + 70e^{-0.05t}$（摄氏度）来建模。求$10$分钟后茶变凉的速率，并解释为什么变凉的速率随时间推移而变小。
::: solution
常数$20$的导数为$0$，由[[#thm-exp]]（$k = -0.05$），

$$
\frac{dT}{dt} = 70 \times (-0.05)e^{-0.05t} = -3.5e^{-0.05t}.
$$

当$t = 10$时它等于$-3.5e^{-0.5} \approx -2.12$，所以茶以每分钟约$2.12$ °C的速率变凉。负号表示温度在下降。

注意$70e^{-0.05t} = T - 20$，所以$\dfrac{dT}{dt} = -0.05(T - 20)$：茶变凉的速率与它比$20$ °C的室温高出多少成正比。当茶接近室温时，温差变小，变凉的速率也随之变小。这就是牛顿冷却定律。
:::
:::

::: warning eˣ不是x的幂
幂的求导法则不适用于$e^x$：变量在指数上，而不在底数上。写成$\dfrac{d}{dx}e^{x} = xe^{x - 1}$或$\dfrac{d}{dx}e^{3x} = 3xe^{3x - 1}$，是非常常见的错误。比较$x^3$（底数是变量，指数固定：导数为$3x^2$）和$3^x$（底数固定，指数是变量：导数为$3^x\ln 3$）。
:::

## 自然对数

自然对数$\ln x$是$e^x$的反函数：$y = \ln x$表示$x = e^y$，其中$x > 0$。由[[differentiation/chain-product-quotient#thm-inverse]]中反函数的求导法则，立即得到它的导数。

::: theorem ln x的导数 {#thm-ln}
对$x > 0$，

$$
\frac{d}{dx}(\ln x) = \frac1x.
$$
:::

::: proof
令$y = \ln x$，则$x = e^y$。于是$\dfrac{dx}{dy} = e^y = x$，由反函数的求导法则，

$$
\frac{dy}{dx} = \frac{1}{\;dx/dy\;} = \frac{1}{x}.
$$
:::

这填补了一个空缺。幂的求导法则能把$x$的每个幂都作为某个函数的导数得到——$x^2$来自$\tfrac13x^3$，$x^{-2}$来自$-x^{-1}$——唯独$x^{-1}$除外，因为$nx^{n-1}$永远不可能得到$x^{-1}$（那需要$n = 0$）。导数为$\dfrac1x$的函数是对数函数，这一点在[[integration/standard-integrals]]中非常重要。

结合链式法则，$\dfrac{d}{dx}\ln\bigl(f(x)\bigr) = \dfrac{f'(x)}{f(x)}$：里面的导数除以里面。

$y = \ln x$的图像展示了导数的作用。当$x$很小时，斜率$\dfrac1x$很大，所以曲线从竖直渐近线$x = 0$处陡峭地爬升。随着$x$增大，斜率向零缩小，所以曲线一直上升，但越来越慢：要从$\ln x = 10$升到$\ln x = 11$，$x$必须从约$22\,000$增大到约$60\,000$。然而斜率永远不为零，所以对数函数没有最大值，并且无限增大。

::: example 对数 {#ex-ln}
求下列函数的导数：(a) $y = \ln(x^2 + 1)$；(b) $y = \ln(5x)$；(c) $y = \ln\left(\dfrac{x^3}{\sqrt{x + 1}}\right)$，$x > 0$。
::: solution
(a) 由链式法则，$\dfrac{dy}{dx} = \dfrac{2x}{x^2 + 1}$。

(b) 由链式法则，$\dfrac{dy}{dx} = \dfrac{5}{5x} = \dfrac1x$。另一种做法：$\ln(5x) = \ln 5 + \ln x$，而$\ln 5$是常数。$\ln(5x)$和$\ln x$的图像相差一个竖直平移，所以它们处处有相同的斜率。

(c) 求导**之前**先用[[exponentials-and-logarithms/laws-of-logarithms]]中的对数运算法则：$y = 3\ln x - \tfrac12\ln(x + 1)$。于是

$$
\frac{dy}{dx} = \frac3x - \frac{1}{2(x + 1)}.
$$

不用对数运算法则的话，这需要同时使用链式法则和商的求导法则。
:::
:::

::: quiz
$\dfrac{d}{dx}\ln(2x)$等于什么？
- [ ] $\dfrac{2}{x}$
- [x] $\dfrac{1}{x}$
- [ ] $\dfrac{1}{2x}$
- [ ] $2\ln x$
::: solution
$\ln(2x) = \ln 2 + \ln x$，常数$\ln 2$的导数为$0$，所以答案是$\dfrac1x$。用链式法则也一样：$\dfrac{2}{2x} = \dfrac1x$。
:::
:::

## 正弦和余弦

从现在起，角用**弧度**表示，如[[trigonometry/radians]]中所述。$\sin x$和$\cos x$的导数依赖于两个极限，它们说明对小角有$\sin h \approx h$和$\cos h \approx 1 - \tfrac12h^2$——即小角近似。

::: lemma 两个三角极限 {#lem-trig-limits}
当$h$用弧度表示时，

$$
\lim_{h\to0}\frac{\sin h}{h} = 1 \qquad\text{且}\qquad \lim_{h\to0}\frac{\cos h - 1}{h} = 0.
$$
:::

::: proof
取$0 < h < \tfrac{\pi}{2}$，以及圆心为$O$、半径为$1$的圆。设$A = (1, 0)$，$P = (\cos h, \sin h)$，使得$\angle AOP$等于$h$；设圆在$A$处的切线与直线$OP$相交于$T = (1, \tan h)$。三角形$OAP$在扇形$OAP$内，扇形$OAP$又在三角形$OAT$内，所以它们的面积满足

$$
\tfrac12\sin h < \tfrac12 h < \tfrac12\tan h.
$$

扇形的面积是$\tfrac12 r^2h = \tfrac12h$——这里需要用弧度。除以$\tfrac12\sin h > 0$再取倒数，得

$$
\cos h < \frac{\sin h}{h} < 1.
$$

当$h \to 0$时，$\cos h \to 1$，所以$\dfrac{\sin h}{h}$被夹在两个都趋近于$1$的量之间，它也趋近于$1$。对$h < 0$，$\dfrac{\sin h}{h} = \dfrac{\sin(-h)}{-h}$，所以结论同样成立。

对第二个极限，把分子和分母同乘$\cos h + 1$，并利用$\cos^2h - 1 = -\sin^2h$：

$$
\frac{\cos h - 1}{h} = \frac{-\sin^2 h}{h(\cos h + 1)} = -\frac{\sin h}{h}\cdot\frac{\sin h}{\cos h + 1} \to -1 \cdot \frac{0}{2} = 0.
$$
:::

::: theorem sin x和cos x的导数 {#thm-sin}
当$x$用弧度表示时，

$$
\frac{d}{dx}(\sin x) = \cos x, \qquad \frac{d}{dx}(\cos x) = -\sin x.
$$
:::

::: proof
由[[trigonometry/addition-formulae]]中的和角公式$\sin(x + h) = \sin x\cos h + \cos x\sin h$，

$$
\frac{\sin(x + h) - \sin x}{h} = \sin x\cdot\frac{\cos h - 1}{h} + \cos x\cdot\frac{\sin h}{h}.
$$

当$h \to 0$时，由[[#lem-trig-limits]]，它趋近于$\sin x \cdot 0 + \cos x \cdot 1 = \cos x$。

类似地，$\cos(x + h) = \cos x\cos h - \sin x\sin h$，所以

$$
\frac{\cos(x + h) - \cos x}{h} = \cos x\cdot\frac{\cos h - 1}{h} - \sin x\cdot\frac{\sin h}{h} \to -\sin x.
$$
:::

::: widget plot
f: sin(x); cos(x)
x: -2pi, 2pi
y: -1.5, 1.5
piticks: true
labels: y = \sin x; y = \cos x
tangent: 0
caption: 沿着$y = \sin x$拖动切线，把它的斜率与余弦图像的高度作比较：处处相等。正弦曲线在穿过坐标轴处最陡（斜率为$\pm1$），在峰顶处是平的，而这正是$\cos x$等于$\pm1$和$0$的地方。
:::

::: intuition 绕圆周运动
设想一个点沿单位圆按逆时针方向运动，每秒走过一个单位的弧长，于是$x$秒后它位于$(\cos x, \sin x)$——这正是用弧度度量角的含义。它的速度总是沿切线方向，垂直于半径，速率为$1$。半径指向$(\cos x, \sin x)$的方向，所以切线方向就是把这个向量旋转一个直角：$(-\sin x, \cos x)$。速度的水平分量$-\sin x$是$\cos x$的变化率；竖直分量$\cos x$是$\sin x$的变化率。[[#thm-sin]]中的两个导数就是这一幅图景。
:::

::: warning 只能用弧度
公式$\dfrac{d}{dx}\sin x = \cos x$只在$x$用弧度表示时成立。如果用角度，证明中扇形的面积是$\dfrac{\pi h}{360}$，而不是$\tfrac12h$，$\sin x^\circ$的导数是$\dfrac{\pi}{180}\cos x^\circ$。做微积分时一定要把计算器设成弧度制，并在求导之前把以角度给出的角换算成弧度。模式设错会得到看起来合理、实际上相差约$57$倍的答案，在考试中很容易忽视。
:::

由链式法则，$\dfrac{d}{dx}\sin(kx) = k\cos(kx)$，$\dfrac{d}{dx}\cos(kx) = -k\sin(kx)$。再用商的求导法则，就得到正切函数的导数。

::: theorem tan x的导数 {#thm-tan}
$$
\frac{d}{dx}(\tan x) = \sec^2 x = \frac{1}{\cos^2 x}, \qquad \cos x \ne 0.
$$
:::

::: proof
$\tan x = \dfrac{\sin x}{\cos x}$。由商的求导法则和[[#thm-sin]]，

$$
\frac{d}{dx}\left(\frac{\sin x}{\cos x}\right) = \frac{\cos x\cdot\cos x - \sin x\cdot(-\sin x)}{\cos^2 x} = \frac{\cos^2 x + \sin^2 x}{\cos^2 x} = \frac{1}{\cos^2 x},
$$

这里用到了[[trigonometry/trig-identities]]中的$\sin^2 x + \cos^2 x = 1$。
:::

::: example 摩天轮 {#ex-wheel}
摩天轮上的一个座椅在$t$分钟后的高度为$h = 20 - 18\cos\left(\dfrac{\pi t}{10}\right)$米。求$t = 5$时座椅上升的速率，以及上升的最大速率。
::: solution
由链式法则，

$$
\frac{dh}{dt} = -18 \times \left(-\sin\frac{\pi t}{10}\right) \times \frac{\pi}{10} = \frac{9\pi}{5}\sin\left(\frac{\pi t}{10}\right).
$$

当$t = 5$时，$\sin\dfrac{\pi}{2} = 1$，所以座椅以每分钟$\dfrac{9\pi}{5} \approx 5.65$米的速率上升。此时高度为$20 - 18\cos\dfrac{\pi}{2} = 20$ m，正是轮轴的高度；由于$\sin$永远不超过$1$，这就是上升的最大速率：座椅经过轮轴高度时上升得最快，在最高点和最低点处瞬间处于水平运动。
:::
:::

求两次导数，会发现正弦和余弦的一个特别之处。若$y = \sin x$，则$\dfrac{dy}{dx} = \cos x$，$\dfrac{d^2y}{dx^2} = -\sin x = -y$。$\cos x$也是如此；再用链式法则，$y = A\sin(\omega t)$满足$\dfrac{d^2y}{dt^2} = -\omega^2y$。二阶导数是函数本身的负倍数。

::: application 弹簧与单摆
弹簧上的物体受到一个把它拉回平衡位置的力，这个力与它偏离平衡位置的距离成正比。由牛顿第二定律，加速度（即位移的二阶导数）就是位移的负倍数：$\dfrac{d^2y}{dt^2} = -\omega^2 y$。正如刚才所见，$y = A\sin(\omega t)$恰好具有这个性质，所以物体像正弦波一样振动，这种运动叫做**简谐运动**。单摆的小幅摆动、吉他弦的振动和市电中的交流电都由同一个方程描述，这就是正弦和余弦在物理学中无处不在的原因。
:::

## 组合

有了链式法则、积与商的求导法则，这些导数可以自由组合。方法不变：找出最后一步运算，使用相应的法则，再用基本导数表——$x^n$、$e^{kx}$、$\ln x$、$\sin kx$、$\cos kx$和$\tan x$——对每一部分求导。然后化简，提取公因式，因为接下来的问题（斜率在哪里为零？在哪里为正？）需要因式分解后的答案。

::: example 一个三角函数的极大值 {#ex-sin-cos}
求$y = \sin x + \cos x$在$0 \le x \le 2\pi$内的驻点，并判断其类型。
::: solution
$\dfrac{dy}{dx} = \cos x - \sin x$，当$\sin x = \cos x$即$\tan x = 1$时它为零（这里除以$\cos x$是安全的，因为$\cos x = 0$会使$\sin x = \pm 1 \ne \cos x$）。在该区间内，$x = \dfrac{\pi}{4}$或$x = \dfrac{5\pi}{4}$。

$\dfrac{d^2y}{dx^2} = -\sin x - \cos x = -y$。在$x = \dfrac\pi4$处，$y = \dfrac{\sqrt2}{2} + \dfrac{\sqrt2}{2} = \sqrt2$，所以$\dfrac{d^2y}{dx^2} = -\sqrt2 < 0$：极大值点。在$x = \dfrac{5\pi}{4}$处，$y = -\sqrt2$，$\dfrac{d^2y}{dx^2} = \sqrt2 > 0$：极小值点。

这与[[trigonometry/addition-formulae]]中的恒等式$\sin x + \cos x = \sqrt2\sin\left(x + \dfrac\pi4\right)$一致，它是振幅为$\sqrt2$的正弦波。
:::
:::

::: example 与指数函数的积 {#ex-x2e}
求$y = x^2e^{-x}$的驻点，并判断其类型。
::: solution
由积的求导法则，

$$
\frac{dy}{dx} = 2xe^{-x} + x^2\cdot(-e^{-x}) = xe^{-x}(2 - x).
$$

由于对每个$x$都有$e^{-x} > 0$，斜率只在$x = 0$或$x = 2$时为零。驻点是$(0, 0)$和$(2, 4e^{-2})$。

$\dfrac{dy}{dx}$的符号就是$x(2 - x)$的符号：当$x < 0$时为负，当$0 < x < 2$时为正，当$x > 2$时为负。所以$(0, 0)$是极小值点，$\left(2, \dfrac{4}{e^2}\right) \approx (2, 0.541)$是极大值点。
:::
:::

::: remark 指数永远不为零
在[[#ex-x2e]]中，解$\dfrac{dy}{dx} = 0$时直接舍去了因式$e^{-x}$。这样做是安全的，因为对每个实数$u$都有$e^{u} > 0$，所以它永远不会使积为零。尽早提出指数因式：这会使剩下的方程简单得多。对于可能为零的因式，如$x$或$\cos x$，不要不经单独检验那种情形就直接除掉。
:::

::: example 对数除以x {#ex-lnx}
证明$y = \dfrac{\ln x}{x}$在$x > 0$时的最大值是$\dfrac1e$。
::: solution
由商的求导法则，

$$
\frac{dy}{dx} = \frac{x\cdot\dfrac1x - \ln x\cdot 1}{x^2} = \frac{1 - \ln x}{x^2}.
$$

当$\ln x = 1$即$x = e$时它为零，此时$y = \dfrac{\ln e}{e} = \dfrac1e$。当$x < e$时，$\ln x < 1$，所以$\dfrac{dy}{dx} > 0$；当$x > e$时，$\dfrac{dy}{dx} < 0$。所以函数在$x = e$之前递增，之后递减，最大值为$\dfrac1e \approx 0.368$。

一个出人意料的推论：由于$e < 3 < \pi$，且函数在$e$之后递减，有$\dfrac{\ln 3}{3} > \dfrac{\ln \pi}{\pi}$，所以$\pi\ln 3 > 3\ln\pi$，即$3^{\pi} > \pi^3$。
:::
:::

::: example 三角函数曲线的切线 {#ex-trig-tangent}
求曲线$y = e^{2x}\sin x$在原点处的切线方程。
::: solution
由积的求导法则，$\dfrac{dy}{dx} = 2e^{2x}\sin x + e^{2x}\cos x = e^{2x}(2\sin x + \cos x)$。在$x = 0$处它等于$1 \times (0 + 1) = 1$。曲线经过$(0, 0)$，所以切线为$y = x$。
:::
:::

::: quiz
$\dfrac{d}{dx}\cos(3x^2)$等于什么？
- [ ] $-\sin(6x)$
- [ ] $-3\sin(3x^2)$
- [x] $-6x\sin(3x^2)$
- [ ] $6x\sin(3x^2)$
::: solution
外层函数是$\cos$，导数为$-\sin$，在里面的$3x^2$处取值；内层导数是$6x$。所以导数为$-\sin(3x^2)\times 6x = -6x\sin(3x^2)$。
:::
:::

::: application 增长率
如果一个量满足$N = N_0e^{kt}$，那么$\dfrac{dN}{dt} = kN$：它的增长速率与它的大小成正比，$k$是单位时间的增长率。每小时翻一番的细菌培养物满足$e^{k} = 2$，所以$k = \ln 2 \approx 0.693$（每小时）；当细菌数为一百万时，它以每小时约$693\,000$个的速率增长。放射性衰变、冷却和电容器充电都遵循同样的规律，只是$k < 0$。这个方程$\dfrac{dN}{dt} = kN$是[[integration/differential-equations]]中的第一个微分方程。
:::

::: history
纳皮尔（John Napier）于1614年发表了第一张对数表，为天文学家和航海家把乘法变成加法。数$e$是在随后的一个世纪中，在复利问题和双曲线$y = \dfrac1x$下的面积问题中出现的。欧拉（Leonhard Euler）的《无穷分析引论》（*Introductio in analysin infinitorum*，1748）把指数函数和对数函数阐述为互为反函数，使用了字母$e$，并把正弦和余弦当作数的函数，而不是三角形中的长度——正是这种观点使$\dfrac{d}{dx}\sin x = \cos x$成为可能。
:::

## 后续内容

本课中的导数是中学求导所需的最后几块拼图。[[differentiation/implicit-and-parametric]]把它们用于由$x$和$y$共同的方程给出的曲线，以及圆和摆线这样的参数曲线。在[[integration/standard-integrals]]中，每个导数都被倒过来得到一个积分；在[[integration/differential-equations]]中，性质$\dfrac{d}{dx}e^{kx} = ke^{kx}$用来解增长和衰减的方程。

::: summary
- $\dfrac{d}{dx}e^{x} = e^{x}$，$\dfrac{d}{dx}e^{kx} = ke^{kx}$；$e$是使$\lim_{h\to0}\dfrac{e^h - 1}{h} = 1$的底数。
- $\dfrac{d}{dx}a^x = a^x\ln a$，因为$a^x = e^{x\ln a}$。
- 对$x > 0$，$\dfrac{d}{dx}\ln x = \dfrac1x$，且$\dfrac{d}{dx}\ln f(x) = \dfrac{f'(x)}{f(x)}$；先用对数运算法则化简。
- 当$x$用弧度表示时：$\dfrac{d}{dx}\sin x = \cos x$，$\dfrac{d}{dx}\cos x = -\sin x$，$\dfrac{d}{dx}\tan x = \sec^2 x$。
- 这些结果依赖于$\dfrac{\sin h}{h} \to 1$和$\dfrac{\cos h - 1}{h} \to 0$，它们通过比较面积来证明。
- 与链式法则、积与商的求导法则结合使用；因式$e^{u}$永远不为零。
:::

## 习题

::: exercise 指数与幂 {level=1 check="3"}
求$y = e^{3x} + 4x^2$的导数，并求$x = 0$处的斜率。
::: solution
$\dfrac{dy}{dx} = 3e^{3x} + 8x$，在$x = 0$处等于$3$。
:::
:::

::: exercise 一个对数 {level=1 check="5/2"}
求$y = 5\ln x$在$x = 2$处的斜率。
::: solution
$\dfrac{dy}{dx} = \dfrac5x$，在$x = 2$处等于$\dfrac52$。
:::
:::

::: exercise 正弦和余弦 {level=1 check="2"}
求$y = \sin 2x + \cos x$的导数，并求$x = 0$处的斜率。
::: solution
$\dfrac{dy}{dx} = 2\cos 2x - \sin x$，在$x = 0$处等于$2 - 0 = 2$。
:::
:::

::: exercise 一个积 {level=2 check="3*e^2"}
求$y = xe^{2x}$在$x = 1$处的斜率，给出精确值。
::: solution
$\dfrac{dy}{dx} = e^{2x} + 2xe^{2x} = e^{2x}(1 + 2x)$。在$x = 1$处它等于$3e^2 \approx 22.2$。
:::
:::

::: exercise 二次式的对数 {level=2 check="1/2"}
求$y = \ln(x^2 + 3)$在$x = 1$处的斜率。
::: solution
$\dfrac{dy}{dx} = \dfrac{2x}{x^2 + 3}$，在$x = 1$处等于$\dfrac{2}{4} = \dfrac12$。
:::
:::

::: exercise 一条切线 {level=2 check="-1"}
求曲线$y = e^x\cos x$在$x = 0$的点处的切线方程，以及这条切线与$x$轴交点的横坐标。
::: solution
当$x = 0$时，$y = 1$。$\dfrac{dy}{dx} = e^x\cos x - e^x\sin x = e^x(\cos x - \sin x)$，在$x = 0$处等于$1$。切线为$y = x + 1$，与$x$轴交于$x = -1$。
:::
:::

::: exercise x ln x的最小值 {level=2 check="-1/e"}
求$y = x\ln x$在$x > 0$时的最小值。
::: solution
$\dfrac{dy}{dx} = \ln x + x\cdot\dfrac1x = \ln x + 1$，当$\ln x = -1$即$x = e^{-1}$时为零。$\dfrac{d^2y}{dx^2} = \dfrac1x > 0$，所以这是极小值点，$y = e^{-1}\ln e^{-1} = -\dfrac1e \approx -0.368$。
:::
:::

::: exercise 余弦的导数的另一证法 {level=3}
换一种方法证明$\dfrac{d}{dx}(\cos x) = -\sin x$：把$\cos x$写成$\sin\left(\dfrac{\pi}{2} - x\right)$，并使用链式法则。
::: hint
你还需要$\cos\left(\dfrac{\pi}{2} - x\right) = \sin x$。
:::
::: solution
令$u = \dfrac{\pi}{2} - x$，则$\cos x = \sin u$，$\dfrac{du}{dx} = -1$。由链式法则和[[#thm-sin]]，

$$
\frac{d}{dx}(\cos x) = \cos u \cdot (-1) = -\cos\left(\frac{\pi}{2} - x\right) = -\sin x.
$$
:::
:::

::: exercise 阻尼振动 {level=3 check="exp(-pi/4)*sqrt(2)/2"}
求$y = e^{-x}\sin x$在$0 \le x \le \pi$上的最大值。
::: hint
把导数因式分解，并记住$e^{-x}$永远不为零。
:::
::: solution
$\dfrac{dy}{dx} = -e^{-x}\sin x + e^{-x}\cos x = e^{-x}(\cos x - \sin x)$，当$\tan x = 1$时为零，所以在该区间内$x = \dfrac{\pi}{4}$。在端点处$y = 0$；在$x = \dfrac\pi4$处，

$$
y = e^{-\pi/4}\sin\frac{\pi}{4} = \frac{\sqrt2}{2}e^{-\pi/4} \approx 0.322,
$$

它是正的，所以是最大值（与端点处的值比较，如[[differentiation/optimisation]]中所述）。
:::
:::

::: exercise 正切图像的陡度 {level=3 check="6"}
求$y = \tan 3x$在$x = \dfrac{\pi}{12}$处的斜率，并解释为什么$y = \tan 3x$的图像没有驻点。
::: solution
由链式法则和[[#thm-tan]]，$\dfrac{dy}{dx} = 3\sec^2 3x = \dfrac{3}{\cos^2 3x}$。在$x = \dfrac{\pi}{12}$处，$3x = \dfrac\pi4$，$\cos^2\dfrac\pi4 = \dfrac12$，所以斜率为$6$。由于在有定义的地方$\cos^2 3x \le 1$，有$\dfrac{dy}{dx} \ge 3 > 0$：斜率永远不为零，所以没有驻点，图像在每一支上都上升。
:::
:::
