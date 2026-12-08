汽车的速度表告诉你汽车在每一时刻跑得多快。仅凭速度表，你能算出汽车走了多远吗？求导把路程变成速度；这里我们想反过来走，从速度回到路程。同样，科学家可能知道种群增长得多快，工程师知道水流入水箱有多快，经济学家知道多生产一件产品时成本如何变化——而他们每个人想要的都是这个量本身，而不是它的变化率。

把求导“撤销”的运算叫作**积分**。本课从这个问题最简单的形式开始：给定一个导数，哪些函数以它为导数？答案从来不是一个函数，而是一整族函数；一个已知的函数值就能从这一族中挑出一个。在这个过程中，我们把[[differentiation/power-rule]]和[[differentiation/exponentials-and-trig]]中的法则倒过来读，求出$x$的幂、$e^x$、$\dfrac1x$、$\sin x$和$\cos x$的积分。

## 求导的逆运算

若$F(x) = x^3$，则$F'(x) = 3x^2$。倒过来说：导数为$3x^2$的一个函数是$x^3$。但它不是唯一的。函数$x^3 + 5$、$x^3 - 2$和$x^3 + \pi$的导数也都是$3x^2$，因为常数的导数是零。

::: definition 原函数 {#def-antiderivative}
如果在某个区间上，对区间内的每个$x$都有$F'(x) = f(x)$，那么函数$F$叫作$f$在这个区间上的一个**原函数**。
:::

所以$x^3$、$x^3 + 5$和$x^3 - 2$都是$3x^2$的原函数。加上一个常数永远不会改变导数；下面的定理说明，加上一个常数是**唯一**的自由。

::: theorem 原函数之间相差一个常数 {#thm-constant}
如果$F$和$G$都是$f$在某个区间上的原函数，那么存在常数$c$，使得对区间内的每个$x$都有$G(x) = F(x) + c$。
:::

::: proof
设$H(x) = G(x) - F(x)$。那么对区间内的每个$x$，$H'(x) = G'(x) - F'(x) = f(x) - f(x) = 0$。一个在区间每一点处斜率都为零的函数，其图像处处有水平切线：它既不能上升也不能下降，所以它是常数。（在大学里，这一步要由**中值定理**严格证明：如果$H(p) \ne H(q)$，图像的某条弦的斜率就不为零，而在$p$与$q$之间某处的切线会与这条弦平行，这与$H' = 0$矛盾。）所以对某个常数$c$有$H(x) = c$，即$G(x) = F(x) + c$。
:::

由于只要知道一个原函数，就知道了全部原函数，我们给这整个函数族起一个名字。

::: definition 不定积分 {#def-indefinite}
如果$F$是$f$的一个原函数，那么$f$的**不定积分**是它的全体原函数组成的函数族，记作

$$
\int f(x)\,dx = F(x) + c,
$$ {#eq-indefinite}

其中$c$是任意常数，叫作**积分常数**。函数$f(x)$叫作**被积函数**，$dx$表示$x$是积分变量。
:::

例如，$\displaystyle\int 3x^2\,dx = x^3 + c$。符号$\int$和$dx$像一对括号一样配合使用：夹在它们中间的东西就是被积的部分。这个奇特的记号是一个拉长的字母 S，其中的道理将在[[integration/definite-integrals]]中弄清楚：在那里积分原来是和。

::: intuition 一族平行的曲线
把$f(x)$看成一张“配方”，它规定了在每个$x$处的斜率。原函数就是遵循这张配方的一条曲线。如果一条曲线遵循它，那么把这条曲线竖直向上或向下平移得到的任何一条曲线也遵循它，因为竖直平移曲线不会改变它在任何地方的陡峭程度。不定积分就是这一整叠竖直平移得到的曲线，常数$c$说明你在哪一条曲线上。在下图中，每条曲线在同一个$x$处的斜率都相同。
:::

::: widget plot
f: x^3/3 - x + c; x^2 - 1
sliders: c=0:-3:3:0.1
x: -3, 3
y: -4, 5
labels: y = \tfrac13x^3 - x + c; \dfrac{dy}{dx} = x^2 - 1
tangent: 1.5
caption: 所有曲线$y = \tfrac13x^3 - x + c$都有相同的导数$x^2 - 1$。移动滑块$c$：曲线上下滑动，但在给定$x$处的切线斜率保持不变。沿曲线拖动切线，把它的斜率与第二个图像的高度作比较。
:::

## 幂函数的积分

对$x^{n+1}$求导得$(n + 1)x^n$：指数减一，原来的指数变成系数。要把这个过程倒过来，指数必须**加**一，并且要**除以**新的指数。

::: theorem 幂函数的积分 {#thm-power}
对每个实数$n \ne -1$，

$$
\int x^n\,dx = \frac{x^{n+1}}{n + 1} + c.
$$ {#eq-power}
:::

::: proof
当$n \ne -1$时，$n + 1$不为零，所以$\dfrac{x^{n+1}}{n+1}$有意义，由幂的求导法则，

$$
\frac{d}{dx}\left(\frac{x^{n+1}}{n + 1}\right) = \frac{(n + 1)x^{n}}{n + 1} = x^n.
$$

所以$\dfrac{x^{n+1}}{n+1}$是$x^n$的一个原函数，由[[#thm-constant]]，每个原函数都是它加上一个常数。
:::

$n = -1$的情形被排除，是因为公式会出现除以零。这并不是说$\dfrac1x$没有原函数；它有，但不是$x$的幂。我们在最后一节会遇到它。

由于求导运算对和与常数倍是“保持”的，积分也是如此。

::: theorem 和与常数倍 {#thm-linear}
如果$f$和$g$有原函数，$k$是常数，那么

$$
\int \bigl(f(x) + g(x)\bigr)\,dx = \int f(x)\,dx + \int g(x)\,dx, \qquad \int k f(x)\,dx = k\int f(x)\,dx.
$$
:::

::: proof
如果$F' = f$，$G' = g$，那么由和与常数倍的求导法则，$(F + G)' = F' + G' = f + g$，$(kF)' = kF' = kf$。所以$F + G$是$f + g$的一个原函数，$kF$是$kf$的一个原函数。各个积分常数可以合并为一个$c$。
:::

有了这两条，我们就可以对任何多项式逐项积分。

::: example 一个多项式 {#ex-poly}
求$\displaystyle\int \bigl(6x^2 - 4x + 5\bigr)\,dx$。
::: solution
用[[#eq-power]]对每一项积分。记住$5 = 5x^0$，它的积分是$5x$。

$$
\int \bigl(6x^2 - 4x + 5\bigr)\,dx = 6\cdot\frac{x^3}{3} - 4\cdot\frac{x^2}{2} + 5x + c = 2x^3 - 2x^2 + 5x + c.
$$

求导检验：$\dfrac{d}{dx}\bigl(2x^3 - 2x^2 + 5x + c\bigr) = 6x^2 - 4x + 5$。整个答案只需要一个常数$c$。
:::
:::

这条法则对除$-1$以外的每个指数都成立，包括负指数和分数指数。使用之前，每一项都必须写成$x$的单个幂：根式化为分数指数幂，倒数化为负指数幂，如[[exponentials-and-logarithms/rational-indices]]中那样。

::: example 先改写，再积分 {#ex-rewrite}
当$x > 0$时，求$\displaystyle\int \frac{x^2 + 3}{\sqrt x}\,dx$。
::: solution
拆开分式，把每一项写成幂：

$$
\frac{x^2 + 3}{\sqrt x} = \frac{x^2}{x^{1/2}} + \frac{3}{x^{1/2}} = x^{3/2} + 3x^{-1/2}.
$$

现在把每个指数加一，再除以新的指数：

$$
\int \bigl(x^{3/2} + 3x^{-1/2}\bigr)\,dx = \frac{x^{5/2}}{5/2} + 3\cdot\frac{x^{1/2}}{1/2} + c = \frac25x^{5/2} + 6\sqrt x + c.
$$

除以一个分数等于乘它的倒数：除以$\tfrac52$得到因数$\tfrac25$，除以$\tfrac12$得到因数$2$。
:::
:::

::: warning 积分没有乘积法则
乘积的积分不等于积分的乘积。例如，$\displaystyle\int (2x - 1)^2\,dx$**不是**先对括号内积分再平方所得的$(x^2 - x)^2$，也不是$\dfrac{(2x - 1)^3}{3}$：对后者求导得$(2x - 1)^2 \times 2$，多了一倍。积分之前要先把乘积展开，把商化简为单独的幂。对于无法展开的乘积，后面的章节会给出方法：[[integration/integration-by-substitution]]和[[integration/integration-by-parts]]。
:::

::: example 展开括号 {#ex-bracket}
求$\displaystyle\int (2x - 1)^2\,dx$。
::: solution
展开：$(2x - 1)^2 = 4x^2 - 4x + 1$。于是

$$
\int \bigl(4x^2 - 4x + 1\bigr)\,dx = \frac43x^3 - 2x^2 + x + c.
$$

检验：$\tfrac43x^3 - 2x^2 + x$的导数是$4x^2 - 4x + 1 = (2x - 1)^2$。（在[[integration/integration-by-substitution]]中你会看到$\tfrac16(2x - 1)^3$也是一个原函数。它等于$\tfrac43x^3 - 2x^2 + x - \tfrac16$，所以它与我们的答案只差一个常数，正如[[#thm-constant]]所预言的那样。）
:::
:::

::: quiz
下列哪一个是$\displaystyle\int \frac{4}{x^3}\,dx$？
- [ ] $\dfrac{4}{4x^4} + c$
- [ ] $-\dfrac{12}{x^4} + c$
- [x] $-\dfrac{2}{x^2} + c$
- [ ] $4\ln\lvert x^3\rvert + c$
::: solution
写成$\dfrac{4}{x^3} = 4x^{-3}$。指数加一得$x^{-2}$，再除以$-2$得$4 \cdot \dfrac{x^{-2}}{-2} = -2x^{-2} = -\dfrac{2}{x^2}$。检验：$\dfrac{d}{dx}\bigl(-2x^{-2}\bigr) = 4x^{-3}$。选项$-\dfrac{12}{x^4}$是$\dfrac{4}{x^3}$的**导数**，而不是它的积分。
:::
:::

## 求积分常数

不定积分是一族函数。如果我们还知道函数经过的一个点——一个**边界条件**或**初始条件**——就能求出$c$，挑出我们想要的那一个函数。

::: example 经过给定点的曲线 {#ex-curve}
一条曲线的斜率为$\dfrac{dy}{dx} = 3x^2 - 4x + 1$，且曲线经过点$(2, 5)$。求这条曲线的方程。
::: solution
积分：

$$
y = \int \bigl(3x^2 - 4x + 1\bigr)\,dx = x^3 - 2x^2 + x + c.
$$

点$(2, 5)$在曲线上，所以当$x = 2$时$y = 5$：

$$
5 = 8 - 8 + 2 + c, \qquad\text{所以}\qquad c = 3.
$$

曲线为$y = x^3 - 2x^2 + x + 3$。检验：当$x = 2$时，得$8 - 8 + 2 + 3 = 5$，符合要求。
:::
:::

::: application 从速度到位置
在力学中，速度是位移的变化率，$v = \dfrac{ds}{dt}$；加速度是速度的变化率，$a = \dfrac{dv}{dt}$。积分把这条链反过来走：对加速度积分得到速度，再对速度积分得到位移。每次积分都会带来一个常数，由初速度或初始位置确定。手机的运动传感器就是这样估计它移动了多远的，这也是[[mechanics/variable-acceleration]]的基础。
:::

::: example 直线上的质点 {#ex-velocity}
一个质点沿直线运动。它在$t$秒时的速度为$v = 3t^2 - 12t + 9$ m/s，在$t = 0$时它距定点$O$为$2$ m。用$t$表示它相对于$O$的位移$s$，并求它两次瞬时静止时的位移。
::: solution
由于$v = \dfrac{ds}{dt}$，

$$
s = \int \bigl(3t^2 - 12t + 9\bigr)\,dt = t^3 - 6t^2 + 9t + c.
$$

当$t = 0$时$s = 2$，所以$c = 2$，$s = t^3 - 6t^2 + 9t + 2$。

当$v = 0$时质点静止：$3t^2 - 12t + 9 = 3(t - 1)(t - 3) = 0$，所以$t = 1$或$t = 3$。于是

$$
s(1) = 1 - 6 + 9 + 2 = 6 \text{ m}, \qquad s(3) = 27 - 54 + 27 + 2 = 2 \text{ m}.
$$

质点从$2$ m处向外运动到$6$ m处，停下，又回到$2$ m处再次停下，然后离开。
:::
:::

当已知二阶导数时，同样的思路要用两次：先积分一次求出$f'$，用一个条件确定第一个常数；再积分一次，用第二个条件确定第二个常数。

::: example 两个常数 {#ex-second}
函数满足$f''(x) = 6x + 2$，且$f'(1) = 0$，$f(0) = 4$。求$f(x)$。
::: solution
积分一次：$f'(x) = 3x^2 + 2x + a$。由$f'(1) = 0$：$3 + 2 + a = 0$，所以$a = -5$，$f'(x) = 3x^2 + 2x - 5$。

再积分一次：$f(x) = x^3 + x^2 - 5x + b$。由$f(0) = 4$：$b = 4$。所以

$$
f(x) = x^3 + x^2 - 5x + 4.
$$

两个常数用两个不同的字母表示，因为它们是分别求出的，通常是不同的数。还有一个额外收获：条件$f'(1) = 0$说明图像在$x = 1$处有一个驻点；由于$f''(1) = 8 > 0$，它是极小值点，即$(1, 1)$。
:::
:::

变化率出现的范围远远超出几何和力学。只要问题告诉你一个量随另一个量变化得多快，积分就能还原出这个量本身，给定的初始值确定常数。

::: example 给水箱注水 {#ex-tank}
向一个空水箱注水。$t$分钟后，水箱中水的体积$V$升以$\dfrac{dV}{dt} = 12\sqrt t$升/分的速率增加。求$9$分钟后水的体积，以及水箱中有$500$升水的时刻。
::: solution
把变化率对$t$积分：

$$
V = \int 12t^{1/2}\,dt = 12\cdot\frac{t^{3/2}}{3/2} + c = 8t^{3/2} + c.
$$

水箱开始时是空的，所以当$t = 0$时$V = 0$，得$c = 0$，$V = 8t^{3/2}$。

$9$分钟后，$V = 8 \times 9^{3/2} = 8 \times 27 = 216$升。

对于$500$升：$8t^{3/2} = 500$，所以$t^{3/2} = 62.5$，$t = 62.5^{2/3} \approx 15.7$分钟。注意水流随时间越来越快：前$216$升用了$9$分钟，而接下来的$284$升用了不到$7$分钟。
:::
:::

::: remark d 后面的变量
积分末尾的$dx$或$dt$不是装饰：它指明了积分变量。$\displaystyle\int 12\sqrt t\,dt$把$t$看作变量，而$\displaystyle\int 12\sqrt t\,dx$会把$12\sqrt t$看作常数，得到$12\sqrt t\,x + c$。在含有多个字母的问题中，一定要问清楚哪一个在变化。表示固定数的字母，如$a$、$k$或$\pi$，像其他常数一样积分：$\displaystyle\int k x\,dx = \tfrac12kx^2 + c$。
:::

::: quiz
一条曲线满足$\dfrac{dy}{dx} = 2x$，且经过$(3, 4)$。当$x = 0$时$y$等于多少？
- [ ] $4$
- [ ] $9$
- [x] $-5$
- [ ] $0$
::: solution
$y = x^2 + c$。在$(3, 4)$处：$4 = 9 + c$，所以$c = -5$。当$x = 0$时$y = -5$。如果漏掉常数，你会答$0$，那是函数族中另一个（错误的）成员的值。
:::
:::

## 指数函数、倒数函数和三角函数

你知道的每一个导数，倒过来读都给出一个积分。由[[differentiation/exponentials-and-trig]]：$\dfrac{d}{dx}e^x = e^x$，$\dfrac{d}{dx}\sin x = \cos x$，$\dfrac{d}{dx}\cos x = -\sin x$，以及当$x > 0$时$\dfrac{d}{dx}\ln x = \dfrac1x$。

::: theorem 四个基本积分 {#thm-standard}
$x$取弧度制时，

$$
\int e^x\,dx = e^x + c, \qquad \int \frac1x\,dx = \ln\lvert x\rvert + c \ \ (x \ne 0),
$$

$$
\int \cos x\,dx = \sin x + c, \qquad \int \sin x\,dx = -\cos x + c.
$$
:::

::: proof
每个答案求导后都得到被积函数。对$e^x$、$\sin x$和$-\cos x$，这就是上面的列表：$\dfrac{d}{dx}(-\cos x) = -(-\sin x) = \sin x$。

对$\dfrac1x$要分两种情况。若$x > 0$，则$\lvert x\rvert = x$，$\dfrac{d}{dx}\ln x = \dfrac1x$。若$x < 0$，则$\lvert x\rvert = -x > 0$，由链式法则，

$$
\frac{d}{dx}\ln(-x) = \frac{1}{-x}\times(-1) = \frac1x.
$$

所以在$0$的每一侧，$\ln\lvert x\rvert$都是$\dfrac1x$的一个原函数。
:::

绝对值符号很重要：$\ln x$只在$x > 0$时有定义，但$\dfrac1x$在$x$为负时也有意义，在那里它的原函数是$\ln(-x)$。写成$\ln\lvert x\rvert$就同时包括了这两种情况。这正是[[#thm-power]]中缺少的$n = -1$的情形。

::: widget plot
f: 1/x; ln(abs(x))
x: -4, 4
y: -3, 3
labels: y = \dfrac1x; y = \ln\lvert x\rvert
tangent: -1
caption: $y = \ln\lvert x\rvert$的两支关于$y$轴互为镜像。沿曲线拖动切线：它的斜率总等于同一$x$处$y = \dfrac1x$的高度，左支为负，右支为正。（切线画在列出的第一个图像$\dfrac1x$上；把它的值与第二个图像的斜率作比较。）
:::

::: example 综合运用基本积分 {#ex-standard}
求$\displaystyle\int \left(4e^x - \frac3x + 2\cos x\right)dx$。
::: solution
利用[[#thm-standard]]和[[#thm-linear]]，

$$
\int \left(4e^x - \frac3x + 2\cos x\right)dx = 4e^x - 3\ln\lvert x\rvert + 2\sin x + c.
$$

检验：导数是$4e^x - \dfrac3x + 2\cos x$。
:::
:::

::: warning 正弦和余弦的符号
对$\cos x$求导得$-\sin x$，所以对$\sin x$积分得$-\cos x$。负号很容易放错位置。稳妥的习惯是对每个三角函数的积分都求导检验：$\dfrac{d}{dx}(-\cos x) = \sin x$证实了答案，而$\dfrac{d}{dx}(\cos x) = -\sin x$说明$\cos x$是错的。此外，这些法则要求$x$用**弧度**制；用角度制时会出现额外的因数$\dfrac{\pi}{180}$。
:::

::: example 一条三角函数曲线 {#ex-trig-curve}
一条曲线满足$\dfrac{dy}{dx} = \sin x + 2x$，且经过原点。求$x = \pi$时$y$的值。
::: solution
$y = -\cos x + x^2 + c$。在原点处：$0 = -\cos 0 + 0 + c = -1 + c$，所以$c = 1$，$y = x^2 - \cos x + 1$。

当$x = \pi$时：$y = \pi^2 - \cos\pi + 1 = \pi^2 + 1 + 1 = \pi^2 + 2 \approx 11.87$。
:::
:::

::: remark 检验总是可行的
求导是一个机械的过程：由基本函数构成的每个函数都能按法则求导。积分却不是：有些看起来很普通的函数，如$e^{-x^2}$和$\dfrac{\sin x}{x}$，其原函数根本无法用中学数学中的函数写出来。这就是为什么积分需要一整套方法，本课程的其余部分就来建立这套方法。但检验一个积分总是容易的：对你的答案求导，看是否得回被积函数。
:::

::: history
求面积与求切线是互逆过程，这一思想在十七世纪后半叶为巴罗（Isaac Barrow）、牛顿（Isaac Newton）和莱布尼茨（Gottfried Wilhelm Leibniz）所认识。莱布尼茨在1675年的一份手稿中第一次写下积分号$\int$：它是一个拉长的字母 S，取自拉丁文 *summa*（和），因为他把积分看成无穷多个细窄条的和。“积分”（*integral*）一词由雅各布·伯努利（Jacob Bernoulli）于1690年首次在出版物中使用，而莱布尼茨于1686年发表的$\int\ldots dx$记号，就是今天全世界通用的记号。
:::

## 后续内容

不定积分是函数族。在[[integration/definite-integrals]]中常数消失了：用原函数在两点处的值相减得到一个数，而这个数原来是一个面积。无法展开的乘积和复合函数需要[[integration/integration-by-substitution]]和[[integration/integration-by-parts]]，[[integration/standard-integrals]]把本课的积分表扩展到$e^{kx}$、$\tan x$和有理函数。由导数的表达式求函数，是最简单的一类微分方程，这是[[integration/differential-equations]]的主题。

::: summary
- $f$的原函数是满足$F' = f$的函数$F$；同一区间上的任意两个原函数相差一个常数。
- 不定积分$\displaystyle\int f(x)\,dx = F(x) + c$是整个函数族；$c$是积分常数。
- 当$n \ne -1$时，$\displaystyle\int x^n\,dx = \frac{x^{n+1}}{n+1} + c$：指数加一，再除以新的指数。
- 和逐项积分；常数提到前面。先展开乘积、拆开商。
- $\displaystyle\int e^x\,dx = e^x + c$，$\displaystyle\int\frac1x\,dx = \ln\lvert x\rvert + c$，$\displaystyle\int\cos x\,dx = \sin x + c$，$\displaystyle\int\sin x\,dx = -\cos x + c$。
- 一个已知点（边界条件）确定常数；每个答案都要求导检验。
:::

## 习题

::: exercise 一个多项式 {level=1}
求$\displaystyle\int \bigl(8x^3 - 6x^2 + 7\bigr)\,dx$。
::: solution
$\displaystyle\int \bigl(8x^3 - 6x^2 + 7\bigr)\,dx = 8\cdot\frac{x^4}{4} - 6\cdot\frac{x^3}{3} + 7x + c = 2x^4 - 2x^3 + 7x + c$。
:::
:::

::: exercise 负指数幂和分数指数幂 {level=1}
当$x > 0$时，求$\displaystyle\int \left(\frac{3}{x^2} + 4\sqrt x\right)dx$。
::: solution
把被积函数写成$3x^{-2} + 4x^{1/2}$。于是

$$
\int \bigl(3x^{-2} + 4x^{1/2}\bigr)\,dx = 3\cdot\frac{x^{-1}}{-1} + 4\cdot\frac{x^{3/2}}{3/2} + c = -\frac3x + \frac83x^{3/2} + c.
$$
:::
:::

::: exercise 经过一点 {level=1 check="16"}
一条曲线的斜率为$\dfrac{dy}{dx} = 4x - 3$，且经过$(1, 6)$。求$x = 3$时$y$的值。
::: solution
$y = 2x^2 - 3x + c$。在$(1, 6)$处：$6 = 2 - 3 + c$，所以$c = 7$，$y = 2x^2 - 3x + 7$。当$x = 3$时：$y = 18 - 9 + 7 = 16$。
:::
:::

::: exercise 先化简 {level=2}
当$x \ne 0$时，求$\displaystyle\int \frac{(x + 2)(x - 3)}{x^2}\,dx$。
::: hint
展开分子，然后用每一项除以$x^2$。其中一项将是$\dfrac1x$的倍数。
:::
::: solution
$\dfrac{(x + 2)(x - 3)}{x^2} = \dfrac{x^2 - x - 6}{x^2} = 1 - \dfrac1x - 6x^{-2}$。所以

$$
\int \left(1 - \frac1x - 6x^{-2}\right)dx = x - \ln\lvert x\rvert + \frac6x + c,
$$

因为$\displaystyle\int -6x^{-2}\,dx = -6\cdot\frac{x^{-1}}{-1} = 6x^{-1}$。
:::
:::

::: exercise 指数函数与三角函数 {level=2 check="2*e^pi + 1"}
函数满足$f'(x) = 2e^x - \sin x$，且$f(0) = 5$。求$f(\pi)$的精确值。
::: solution
$f(x) = 2e^x + \cos x + c$。由$f(0) = 5$：$2 + 1 + c = 5$，所以$c = 2$。于是

$$
f(\pi) = 2e^\pi + \cos\pi + 2 = 2e^\pi - 1 + 2 = 2e^\pi + 1 \approx 47.28.
$$
:::
:::

::: exercise 从加速度到位置 {level=2 check="6"}
一个沿直线运动的质点在$t$秒时的加速度为$a = 6t - 4$ m/s²。在$t = 0$时，它的速度为$3$ m/s，相对于$O$的位移为$0$。求它在$t = 2$时的位移（单位：米）。
::: solution
$v = \displaystyle\int (6t - 4)\,dt = 3t^2 - 4t + c_1$，由$v(0) = 3$得$c_1 = 3$。于是$s = \displaystyle\int \bigl(3t^2 - 4t + 3\bigr)\,dt = t^3 - 2t^2 + 3t + c_2$，由$s(0) = 0$得$c_2 = 0$。当$t = 2$时：$s = 8 - 8 + 6 = 6$ m。
:::
:::

::: exercise 找出错误 {level=2}
一个学生写出$\displaystyle\int x(x + 1)\,dx = \frac{x^2}{2}\left(\frac{x^2}{2} + x\right) + c$。用求导说明这是错的，并求出正确的积分。
::: solution
这个学生的答案是$\dfrac{x^4}{4} + \dfrac{x^3}{2} + c$，它的导数是$x^3 + \dfrac32x^2$，而不是$x(x + 1) = x^2 + x$。分别对每个因式积分再相乘是不允许的。先展开：$\displaystyle\int \bigl(x^2 + x\bigr)\,dx = \frac{x^3}{3} + \frac{x^2}{2} + c$，求导得$x^2 + x$。
:::
:::

::: exercise 一个驻点确定两个常数 {level=3 check="12"}
函数满足$f''(x) = 12x^2 - 2$，且它的图像在$(1, 2)$处有一个驻点。求$f(x)$，进而求$f(2)$。
::: hint
“在$(1, 2)$处有驻点”给出两个条件：$f'(1) = 0$和$f(1) = 2$。
:::
::: solution
$f'(x) = 4x^3 - 2x + a$。由于$f'(1) = 0$：$4 - 2 + a = 0$，所以$a = -2$。

$f(x) = x^4 - x^2 - 2x + b$。由于$f(1) = 2$：$1 - 1 - 2 + b = 2$，所以$b = 4$。

所以$f(x) = x^4 - x^2 - 2x + 4$，$f(2) = 16 - 4 - 4 + 4 = 12$。
:::
:::

::: exercise 两段，两个常数 {level=3 check="3"}
函数$f$对所有$x \ne 0$有定义，满足$f'(x) = \dfrac{1}{x^2}$，且$f(1) = 0$，$f(-1) = 3$。求$f(2) + f(-2)$。说明为什么这与[[#thm-constant]]并不矛盾。
::: hint
定义域不是一个区间，而是两个：$x < 0$和$x > 0$。在每个区间上常数可以不同。
:::
::: solution
在区间$x > 0$和$x < 0$中的每一个上，$x^{-2}$的原函数都是$-\dfrac1x$加上一个常数，但两个区间上的常数不必相同。所以当$x > 0$时$f(x) = -\dfrac1x + c_1$，当$x < 0$时$f(x) = -\dfrac1x + c_2$。

由$f(1) = 0$：$-1 + c_1 = 0$，所以$c_1 = 1$，$f(2) = -\tfrac12 + 1 = \tfrac12$。

由$f(-1) = 3$：$1 + c_2 = 3$，所以$c_2 = 2$，$f(-2) = \tfrac12 + 2 = \tfrac52$。

所以$f(2) + f(-2) = 3$。[[#thm-constant]]讨论的是**一个区间**上的原函数；它的证明用到了这样一个事实：斜率为零的函数在一个连续不断的区间上不能改变取值。越过$x = 0$处的间隙，没有任何东西把两段连在一起，所以它们可以各自独立地平移。
:::
:::
