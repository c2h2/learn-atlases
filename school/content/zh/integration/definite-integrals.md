一辆汽车以$20$ m/s 的速度匀速行驶$30$秒。它走了多远？$20 \times 30 = 600$米——而在速度—时间图像上，$600$就是水平直线$v = 20$下方那个矩形的面积。如果速度在变化，图像就是一条曲线，但走过的路程仍然是曲线下方的面积。于是“走了多远？”变成了“曲线下方的面积是多少？”，这是数学中最古老的问题之一。

本课回答这个问题。我们用细窄的矩形来近似面积，把**定积分**定义为这些近似值的极限，然后证明整个课程中最重要的结果——**微积分基本定理**：面积可以由任意一个原函数求出，也就是[[integration/antiderivatives]]中的“逆向求导”。两个看起来毫不相干的想法——撤销求导和把细窄条加起来——原来是同一回事。

## 用矩形求面积

取$y = x^2$下方、$x = 0$与$x = 1$之间的区域。它的上边缘是弯曲的，所以几何中没有公式能给出它的面积。但我们可以把它夹在较简单的图形之间。把$[0, 1]$分成$4$个宽为$\tfrac14$的窄条，在每个窄条上画一个矩形，其高度为$x^2$在窄条右端点处的值。因为$x^2$是增函数，这些矩形会突出到曲线上方，所以它们的总面积偏大：

$$
R_4 = \frac14\left[\left(\frac14\right)^2 + \left(\frac24\right)^2 + \left(\frac34\right)^2 + \left(\frac44\right)^2\right] = \frac{1 + 4 + 9 + 16}{64} = \frac{30}{64} = 0.46875.
$$

改用左端点，得到的矩形位于曲线下方，总面积偏小：

$$
L_4 = \frac14\left[0^2 + \left(\frac14\right)^2 + \left(\frac24\right)^2 + \left(\frac34\right)^2\right] = \frac{0 + 1 + 4 + 9}{64} = \frac{14}{64} = 0.21875.
$$

所以面积介于$0.21875$和$0.46875$之间。这个范围很宽，但更细的窄条能把它缩小。

::: widget riemann
f: x^2
a: 0
b: 1
n: 4
method: right
caption: 用右端点作出的矩形高估了$y = x^2$下方的面积。增大$n$，观察总和逼近精确面积$\tfrac13$。切换到左端点或中点，比较各自逼近的快慢。
:::

::: example 矩形面积和的极限 {#ex-limit-sum}
利用公式$\displaystyle\sum_{k=1}^{n}k^2 = \frac{n(n+1)(2n+1)}{6}$，证明$y = x^2$在$[0, 1]$上的右端点矩形面积和$R_n$当$n \to \infty$时趋近于$\tfrac13$。
::: solution
分成$n$个窄条时，每个窄条宽为$\dfrac1n$，第$k$个窄条的右端点是$x = \dfrac kn$，那里的高度为$\dfrac{k^2}{n^2}$。所以

$$
R_n = \sum_{k=1}^{n}\frac1n\cdot\frac{k^2}{n^2} = \frac{1}{n^3}\sum_{k=1}^{n}k^2 = \frac{n(n+1)(2n+1)}{6n^3} = \frac{(n+1)(2n+1)}{6n^2}.
$$

分子分母同除以$n^2$：

$$
R_n = \frac{\left(1 + \frac1n\right)\left(2 + \frac1n\right)}{6} \to \frac{1 \times 2}{6} = \frac13 \quad\text{当 } n \to \infty.
$$

当$n = 4$时，这个公式给出$\dfrac{5 \times 9}{96} = \dfrac{45}{96} = 0.46875$，与上面的和一致。左端点的和也趋近于$\tfrac13$（见习题），所以被夹在它们之间的面积恰好是$\tfrac13$。
:::
:::

这个计算需要一个巧妙的$\sum k^2$公式，它来自[[sequences-and-proof/sigma-notation]]。对于$y = x^5$或$y = \sin x$，这样的和要难得多。微积分基本定理将使这类计算变得不再必要。

## 定积分

::: definition 定积分 {#def-definite}
设$f$在$[a, b]$上连续。把$[a, b]$分成$n$个宽为$\delta x = \dfrac{b - a}{n}$的窄条，在第$k$个窄条中取一点$x_k$。$f$从$a$到$b$的**定积分**是矩形面积$f(x_k)\,\delta x$之和的极限：

$$
\int_a^b f(x)\,dx = \lim_{n\to\infty}\sum_{k=1}^{n} f(x_k)\,\delta x.
$$ {#eq-definite}

数$a$和$b$分别叫作**积分下限**和**积分上限**。
:::

对于连续函数，这个极限存在，并且与每个窄条中取哪一点$x_k$无关；这一点在大学里证明。当$f(x) \ge 0$时，定积分就是曲线$y = f(x)$、$x$轴以及直线$x = a$和$x = b$所围成的面积，即曲边梯形的面积。

这个记号记录了定义本身。符号$\int$是表示“和”的拉长的 S，$f(x)\,dx$是高为$f(x)$、宽为$dx$的细矩形的面积，上下限说明求和从哪里开始、到哪里结束。定积分是一个**数**，而不是一族函数。

## 微积分基本定理

现在是关键的想法。我们不只考虑一个面积，而是考虑从$a$到一条**可变**的右边界$x$的面积：

$$
A(x) = \int_a^x f(t)\,dt.
$$

（里面的字母$t$是一个哑变量；$x$现在是移动的边界。）当边界向右移动时，$A(x)$增长得多快？

::: theorem 微积分基本定理 {#thm-ftc}
设$f$在$[a, b]$上连续。

1. 面积函数$A(x) = \displaystyle\int_a^x f(t)\,dt$是$f$的一个原函数：$A'(x) = f(x)$。
2. 如果$F$是$f$的任意一个原函数，那么

$$
\int_a^b f(x)\,dx = F(b) - F(a).
$$ {#eq-ftc}
:::

::: proof
**第一部分。** 把右边界从$x$移到$x + h$，$h > 0$很小。面积增加了$A(x + h) - A(x)$，即曲线下方一个宽为$h$的细窄条的面积。设$m_h$和$M_h$分别是$f$在$[x, x + h]$上的最小值和最大值。这个窄条包含一个宽为$h$、高为$m_h$的矩形，又能放进一个宽为$h$、高为$M_h$的矩形里，所以

$$
m_h\,h \le A(x + h) - A(x) \le M_h\,h, \qquad\text{所以}\qquad m_h \le \frac{A(x + h) - A(x)}{h} \le M_h.
$$

当$h \to 0$时，区间$[x, x + h]$收缩为一个点$x$；由于$f$连续，$m_h$和$M_h$都趋近于$f(x)$。中间的商被夹在它们之间，所以它也趋近于$f(x)$。（对$h < 0$，同样的论证也成立。）因此$A'(x) = f(x)$。

**第二部分。** 由第一部分，$A$是$f$的一个原函数。如果$F$是另一个原函数，那么由[[integration/antiderivatives#thm-constant]]，对某个常数$c$有$A(x) = F(x) + c$。在$x = a$处面积为零：$0 = A(a) = F(a) + c$，所以$c = -F(a)$。因此

$$
\int_a^b f(x)\,dx = A(b) = F(b) - F(a).
$$
:::

::: intuition 为什么面积以 f(x) 的速率增长
设想一个油漆滚筒沿$x$轴向右移动，把曲线下方的区域刷上漆。它在位置$x$处的高度是$f(x)$。当它移动一个极小的距离$dx$时，刷出的窄条面积约为$f(x)\,dx$。所以刷过的面积以每单位$x$增加$f(x)$的速率增长：高的滚筒刷得快，矮的刷得慢。第一部分说的就是这些。第二部分随之而来，因为刷过的面积和任何一个原函数以相同的速率增长，所以它们只相差一个常数，这个常数使刷漆从零开始。
:::

我们用方括号写$F(b) - F(a)$：$\bigl[F(x)\bigr]_a^b = F(b) - F(a)$。计算定积分时，先求一个原函数，把它连同上下限写在方括号里，代入上限，代入下限，再相减。不需要积分常数：任何$c$都会同时出现在$F(b)$和$F(a)$中并相互抵消。这个公式也叫**牛顿—莱布尼茨公式**。

::: example 检验 y = x² 下方的面积 {#ex-check}
用微积分基本定理求$\displaystyle\int_0^1 x^2\,dx$。
::: solution
$x^2$的一个原函数是$\dfrac{x^3}{3}$，所以

$$
\int_0^1 x^2\,dx = \left[\frac{x^3}{3}\right]_0^1 = \frac13 - 0 = \frac13.
$$

这与[[#ex-limit-sum]]中矩形面积和的极限一致，而且只用一行，而不是半页纸。
:::
:::

::: example 一个多项式和几个幂的组合 {#ex-evaluate}
计算 (a) $\displaystyle\int_1^3 \bigl(x^2 + 1\bigr)\,dx$ 和 (b) $\displaystyle\int_1^4 \left(3\sqrt x - \frac{2}{x^2}\right)dx$。
::: solution
(a)

$$
\int_1^3 \bigl(x^2 + 1\bigr)\,dx = \left[\frac{x^3}{3} + x\right]_1^3 = (9 + 3) - \left(\frac13 + 1\right) = 12 - \frac43 = \frac{32}{3}.
$$

(b) 把被积函数写成$3x^{1/2} - 2x^{-2}$；一个原函数是$3\cdot\tfrac23x^{3/2} - 2\cdot\dfrac{x^{-1}}{-1} = 2x^{3/2} + \dfrac2x$。所以

$$
\int_1^4 \left(3\sqrt x - \frac{2}{x^2}\right)dx = \left[2x^{3/2} + \frac2x\right]_1^4 = \left(16 + \frac12\right) - (2 + 2) = \frac{25}{2}.
$$

这里$4^{3/2} = \bigl(\sqrt4\bigr)^3 = 8$。相减之前，给每个代入后的值加上括号，使下限处的值的每一项都变号。
:::
:::

::: warning 减去下限处的整个值
在$\bigl[F(x)\bigr]_a^b$中，要减去的是整个值$F(a)$。常见的失误是只减去它的第一项：在上面的 (a) 中，把$12 - \left(\tfrac13 + 1\right)$写成$12 - \tfrac13 + 1$，会得到$\tfrac{38}{3}$而不是$\tfrac{32}{3}$。化简之前，一定要把两个代入值完整地写在括号里。另一个失误是以为下限处的值为零；只有当$F(a) = 0$时才是这样，例如$x$的幂在$a = 0$处。
:::

::: example 抛物线拱形的面积 {#ex-arch}
求曲线$y = 4x - x^2$与$x$轴所围区域的面积。
::: solution
先求曲线与$x$轴的交点：$4x - x^2 = x(4 - x) = 0$，得$x = 0$和$x = 4$。在它们之间，曲线位于$x$轴上方（例如$x = 2$时$y = 4$）。所以面积为

$$
\int_0^4 \bigl(4x - x^2\bigr)\,dx = \left[2x^2 - \frac{x^3}{3}\right]_0^4 = 32 - \frac{64}{3} = \frac{32}{3} \approx 10.7.
$$

与包住拱形的矩形作比较：宽$4$，高$4$（最大值），面积$16$。拱形恰好占它的$\tfrac23$，阿基米德（Archimedes）发现每个抛物线拱形都是如此。
:::
:::

::: quiz
$\displaystyle\int_0^{\pi} \sin x\,dx$等于多少？
- [ ] $0$
- [x] $2$
- [ ] $-2$
- [ ] $1$
::: solution
$\sin x$的一个原函数是$-\cos x$，所以积分为$\bigl[-\cos x\bigr]_0^\pi = (-\cos\pi) - (-\cos 0) = 1 - (-1) = 2$。正弦曲线的一个拱形的面积恰好是$2$。
:::
:::

## 定积分的性质

当$a < b$时定义是有意义的。下面两个约定把它推广，而且在每种情形下都与$F(b) - F(a)$一致。

::: theorem 定积分的运算法则 {#thm-props}
对于连续函数$f$和$g$、常数$k$以及任意的$a$、$b$、$c$：

1. $\displaystyle\int_a^a f(x)\,dx = 0$；
2. $\displaystyle\int_b^a f(x)\,dx = -\int_a^b f(x)\,dx$；
3. $\displaystyle\int_a^b f(x)\,dx + \int_b^c f(x)\,dx = \int_a^c f(x)\,dx$；
4. $\displaystyle\int_a^b \bigl(f(x) + g(x)\bigr)\,dx = \int_a^b f(x)\,dx + \int_a^b g(x)\,dx$，且$\displaystyle\int_a^b kf(x)\,dx = k\int_a^b f(x)\,dx$。
:::

::: proof
设$F$是$f$的一个原函数。那么 (1) $F(a) - F(a) = 0$；(2) $F(a) - F(b) = -\bigl(F(b) - F(a)\bigr)$；(3) $\bigl(F(b) - F(a)\bigr) + \bigl(F(c) - F(b)\bigr) = F(c) - F(a)$。对于 (4)，如果$G$是$g$的一个原函数，那么$F + G$和$kF$分别是$f + g$和$kf$的原函数，并且$\bigl(F(b) + G(b)\bigr) - \bigl(F(a) + G(a)\bigr) = \bigl(F(b) - F(a)\bigr) + \bigl(G(b) - G(a)\bigr)$，对$kF$同理。
:::

法则 3 是“从$a$到$c$的面积等于从$a$到$b$的面积加上从$b$到$c$的面积”的代数表达。正是它让我们能在曲线发生变化的点处把积分拆开，如下一节那样。

::: example 未知的积分限 {#ex-unknown}
已知$k > 1$，且$\displaystyle\int_1^k (2x + 1)\,dx = 10$，求$k$。
::: solution
$$
\int_1^k (2x + 1)\,dx = \bigl[x^2 + x\bigr]_1^k = \bigl(k^2 + k\bigr) - 2.
$$

令它等于$10$：$k^2 + k - 12 = 0$，所以$(k + 4)(k - 3) = 0$，$k = 3$或$k = -4$。由于$k > 1$，$k = 3$。检验：$[x^2 + x]_1^3 = 12 - 2 = 10$。
:::
:::

## 有向面积

当曲线位于$x$轴下方时，矩形面积和中的值$f(x_k)$是负的，所以每个矩形贡献一个负的量。积分仍然存在，但它把$x$轴下方的面积算作负值。

::: theorem x 轴下方的面积 {#thm-signed}
如果当$a \le x \le b$时$f(x) \le 0$，那么$\displaystyle\int_a^b f(x)\,dx \le 0$，且曲线与$x$轴之间从$a$到$b$的面积为$-\displaystyle\int_a^b f(x)\,dx$。一般地，定积分等于$x$轴上方的面积减去$x$轴下方的面积。
:::

::: proof
如果$f \le 0$，那么翻折后的曲线$y = -f(x)$位于$x$轴上方，所围区域的形状和面积与原来完全相同。由[[#thm-props]]的法则 4，这个面积为$\displaystyle\int_a^b \bigl(-f(x)\bigr)\,dx = -\int_a^b f(x)\,dx$。对于穿过$x$轴的曲线，用法则 3 在交点处把$[a, b]$拆开；每一段在$x$轴上方时其面积带正号，在下方时带负号。
:::

::: example 相互抵消的面积 {#ex-signed}
设$f(x) = x^2 - 4x + 3$。计算$\displaystyle\int_0^3 f(x)\,dx$，并求从$x = 0$到$x = 3$曲线与$x$轴之间的总面积。
::: solution
一个原函数是$F(x) = \dfrac{x^3}{3} - 2x^2 + 3x$。于是

$$
\int_0^3 f(x)\,dx = F(3) - F(0) = (9 - 18 + 9) - 0 = 0.
$$

积分为零，但显然是有面积的。曲线$f(x) = (x - 1)(x - 3)$在$x = 1$和$x = 3$处穿过$x$轴：在$[0, 1]$上位于$x$轴上方，在$[1, 3]$上位于$x$轴下方。在$x = 1$处拆开：

$$
\int_0^1 f(x)\,dx = F(1) - F(0) = \frac13 - 2 + 3 = \frac43, \qquad \int_1^3 f(x)\,dx = F(3) - F(1) = 0 - \frac43 = -\frac43.
$$

两部分在积分中相互抵消。总面积为$\dfrac43 + \dfrac43 = \dfrac83$。
:::
:::

::: widget plot
f: x^2 - 4x + 3
x: -0.5, 4
y: -1.5, 3.5
shade: 0, 3
points: 1,0; 3,0
caption: [[#ex-signed]]中的阴影区域。$[0, 1]$上位于$x$轴上方的部分和$[1, 3]$上位于$x$轴下方的部分面积都是$\tfrac43$，所以从$0$到$3$的积分为$0$，而总面积为$\tfrac83$。
:::

::: warning 求面积时，切勿直接跨过零点积分
求面积时，先画出曲线的草图，求出它与$x$轴的交点。在相邻交点之间的每个区间上分别积分，再把结果的大小（绝对值）相加。从一端一次积分到另一端，得到的是**有向**面积，它可能比真实面积小得多，甚至为零，如[[#ex-signed]]中那样。
:::

::: application 位移与路程
如果$v(t)$是直线上一个质点的速度，那么$\displaystyle\int_{t_1}^{t_2} v(t)\,dt$就是它的**位移**：由微积分基本定理，这是位置的改变量，因为位置是速度的一个原函数。向后运动（$v < 0$）的时间段算作负值。**经过的路程**是速度图像与时间轴之间的总面积$\displaystyle\int_{t_1}^{t_2} \lvert v(t)\rvert\,dt$，要在$v = 0$的时刻拆开来求。一个跑步者沿跑道跑了$400$ m 又回到起点，她的位移为$0$，路程却是$400$ m。
:::

::: example 位移与路程 {#ex-distance}
把一个球沿长斜坡向上滚。$t$秒后它沿斜坡向上的速度为$v = 6 - 2t$ m/s。求它$5$秒后的位移，以及在这段时间内经过的总路程。
::: solution
位移为

$$
\int_0^5 (6 - 2t)\,dt = \bigl[6t - t^2\bigr]_0^5 = 30 - 25 = 5 \text{ m}.
$$

但球并不是一直朝一个方向运动：在$t = 3$时$v = 0$，此后$v < 0$，球滚回下方。在$t = 3$处拆开：

$$
\int_0^3 (6 - 2t)\,dt = 18 - 9 = 9, \qquad \int_3^5 (6 - 2t)\,dt = (30 - 25) - (18 - 9) = -4.
$$

球沿斜坡向上走了$9$ m，又向下滚回$4$ m，所以经过的路程为$9 + 4 = 13$ m，而它最终离出发点$9 - 4 = 5$ m。在速度—时间图像上，它们分别是$t$轴上方的三角形和下方的三角形。
:::
:::

::: quiz
下列哪些函数满足$\displaystyle\int_{-1}^{1} f(x)\,dx = 0$？
- [x] $f(x) = x^3$
- [ ] $f(x) = x^2$
- [x] $f(x) = \sin x$
- [ ] $f(x) = \cos x$
::: solution
$x^3$和$\sin x$的图像关于原点成中心对称：$[-1, 0]$上$x$轴下方的面积恰好等于$[0, 1]$上$x$轴上方的面积，所以有向面积相互抵消。对$x^2$，积分为$\tfrac23$；对$\cos x$，积分为$2\sin 1 \approx 1.68$；这两条曲线都位于$x$轴上方。
:::
:::

::: remark 无穷区间上的积分
有时区域无限长，但它的面积是有限的。当$b > 1$时，

$$
\int_1^b \frac{1}{x^2}\,dx = \left[-\frac1x\right]_1^b = 1 - \frac1b,
$$

当$b \to \infty$时它趋近于$1$。所以我们写$\displaystyle\int_1^\infty \frac{1}{x^2}\,dx = 1$：一个无限延伸的区域，面积恰好为$1$。对$\dfrac1x$，同样的计算得$\ln b$，它无限增大，所以那个区域的面积是无穷大，尽管$\dfrac1x$也趋近于$0$。这类**反常积分**在大学里学习；正是它们解释了为什么级数$\sum\frac{1}{n^2}$的和是一个有限数，而$\sum\frac1n$不是。
:::

::: history
公元前三世纪，阿基米德（Archimedes）用越来越小的三角形填满抛物线弓形，再把它们的面积（一个等比数列）加起来，求出了抛物线弓形的面积。十七世纪的数学家，其中包括卡瓦列里（Bonaventura Cavalieri）和费马（Pierre de Fermat），通过把细窄条加起来求出了$y = x^n$下方的面积。把所有这些求和变成一次减法的基本定理，为巴罗（Isaac Barrow）、牛顿（Isaac Newton）和莱布尼茨（Gottfried Wilhelm Leibniz）所认识。把积分定义为和的极限则是后来的事：柯西（Augustin-Louis Cauchy）在1823年对连续函数给出了这一定义，黎曼（Bernhard Riemann）在1854年把它推广，所以矩形面积和现在叫作**黎曼和**。
:::

## 后续内容

有了微积分基本定理，求面积就成了常规运算。[[integration/area-between-curves]]求由两条曲线围成的区域的面积，并介绍用于没有简单原函数的积分的梯形法则。[[integration/integration-by-substitution]]和[[integration/integration-by-parts]]中的方法扩大了我们能求出原函数的函数范围，而每一种方法都能用来计算定积分。在力学中，速度—时间图像下方的面积给出位移，这是[[mechanics/variable-acceleration]]的基础。

::: summary
- 矩形面积和（黎曼和）$\sum f(x_k)\,\delta x$近似表示曲线下方的面积；窄条越来越细时它的极限就是定积分$\displaystyle\int_a^b f(x)\,dx$。
- 微积分基本定理：面积函数$\displaystyle\int_a^x f(t)\,dt$的导数是$f(x)$，所以对任意原函数$F$，$\displaystyle\int_a^b f(x)\,dx = F(b) - F(a)$。
- 写出$\bigl[F(x)\bigr]_a^b$，把上下限分别代入并加括号，再相减；不需要常数。
- $\displaystyle\int_a^a = 0$，交换上下限改变符号，相邻区间上的积分可以相加。
- $x$轴下方的面积算作负值；求总面积时，在零点处拆开，把各部分的大小相加。
:::

## 习题

::: exercise 第一个定积分 {level=1 check="4"}
计算$\displaystyle\int_1^2 \bigl(3x^2 - 2x\bigr)\,dx$。
::: solution
$\bigl[x^3 - x^2\bigr]_1^2 = (8 - 4) - (1 - 1) = 4$。
:::
:::

::: exercise 幂与根式 {level=1 check="19/2"}
计算$\displaystyle\int_1^4 \left(x + \frac{1}{\sqrt x}\right)dx$。
::: solution
$x + x^{-1/2}$的一个原函数是$\dfrac{x^2}{2} + 2x^{1/2}$。所以

$$
\left[\frac{x^2}{2} + 2\sqrt x\right]_1^4 = (8 + 4) - \left(\frac12 + 2\right) = 12 - \frac52 = \frac{19}{2}.
$$
:::
:::

::: exercise 一个三角函数的积分 {level=1 check="2 + pi"}
计算$\displaystyle\int_0^{\pi} (\sin x + 1)\,dx$，给出精确值。
::: solution
$\bigl[-\cos x + x\bigr]_0^\pi = (-\cos\pi + \pi) - (-\cos 0 + 0) = (1 + \pi) - (-1) = 2 + \pi$。
:::
:::

::: exercise 一个区域的面积 {level=2 check="125/6"}
求曲线$y = 6 + x - x^2$与$x$轴所围区域的面积。
::: solution
$6 + x - x^2 = -(x - 3)(x + 2) = 0$，得$x = -2$和$x = 3$，曲线在两者之间位于$x$轴上方。面积为

$$
\int_{-2}^{3} \bigl(6 + x - x^2\bigr)\,dx = \left[6x + \frac{x^2}{2} - \frac{x^3}{3}\right]_{-2}^{3} = \left(18 + \frac92 - 9\right) - \left(-12 + 2 + \frac83\right) = \frac{27}{2} + \frac{22}{3} = \frac{125}{6}.
$$
:::
:::

::: exercise 一部分在上，一部分在下 {level=2 check="8/3"}
求当$0 \le x \le 3$时曲线$y = x(x - 2)$与$x$轴之间的总面积。
::: solution
曲线在$x = 0$和$x = 2$处穿过$x$轴；在$(0, 2)$上位于$x$轴下方，在$(2, 3)$上位于上方。取$F(x) = \dfrac{x^3}{3} - x^2$：

$$
\int_0^2 x(x - 2)\,dx = \frac83 - 4 = -\frac43, \qquad \int_2^3 x(x - 2)\,dx = (9 - 9) - \left(-\frac43\right) = \frac43.
$$

总面积为$\dfrac43 + \dfrac43 = \dfrac83$（而$\displaystyle\int_0^3 x(x - 2)\,dx = 0$）。
:::
:::

::: exercise 求积分限 {level=2 check="2"}
已知$k > 0$，且$\displaystyle\int_0^k (2x + 3)\,dx = 10$，求$k$。
::: solution
$\bigl[x^2 + 3x\bigr]_0^k = k^2 + 3k = 10$，所以$k^2 + 3k - 10 = (k + 5)(k - 2) = 0$。由于$k > 0$，$k = 2$。
:::
:::

::: exercise 运用运算法则 {level=2 check="-10"}
已知$\displaystyle\int_1^4 f(x)\,dx = 7$，$\displaystyle\int_4^6 f(x)\,dx = 3$，$\displaystyle\int_1^4 g(x)\,dx = -2$，求$\displaystyle\int_1^6 f(x)\,dx + \int_4^1 \bigl(2f(x) - 3g(x)\bigr)\,dx$。
::: solution
由法则 3，$\displaystyle\int_1^6 f = 7 + 3 = 10$。由法则 2 和 4，$\displaystyle\int_4^1 (2f - 3g) = -\bigl(2 \times 7 - 3 \times (-2)\bigr) = -(14 + 6) = -20$。总和为$10 - 20 = -10$。
:::
:::

::: exercise 用矩形求 y = x³ 下方的面积 {level=3 check="1/4"}
利用$\displaystyle\sum_{k=1}^n k^3 = \frac{n^2(n+1)^2}{4}$，证明$y = x^3$在$[0, 1]$上的右端点矩形面积和趋近于一个极限，并求出这个极限。用微积分基本定理检验你的答案。
::: hint
第$k$个窄条宽为$\dfrac1n$，高为$\left(\dfrac kn\right)^3$。
:::
::: solution
$$
R_n = \sum_{k=1}^n \frac1n\cdot\frac{k^3}{n^3} = \frac{1}{n^4}\cdot\frac{n^2(n + 1)^2}{4} = \frac{(n + 1)^2}{4n^2} = \frac14\left(1 + \frac1n\right)^2 \to \frac14.
$$

微积分基本定理给出相同结果：$\displaystyle\int_0^1 x^3\,dx = \left[\frac{x^4}{4}\right]_0^1 = \frac14$。
:::
:::

::: exercise x² 的左端点面积和 {level=3}
证明：$y = x^2$在$[0, 1]$上分成$n$个窄条时的左端点矩形面积和为$L_n = \dfrac{(n - 1)(2n - 1)}{6n^2}$，$R_n - L_n = \dfrac1n$，并由此说明曲线下方的面积恰好是$\tfrac13$。
::: hint
左端点是$x = \dfrac{k}{n}$，$k = 0, 1, \ldots, n - 1$。在$\sum k^2$的公式中用$n - 1$代替$n$。
:::
::: solution
$$
L_n = \frac{1}{n^3}\sum_{k=0}^{n-1}k^2 = \frac{1}{n^3}\cdot\frac{(n - 1)n(2n - 1)}{6} = \frac{(n - 1)(2n - 1)}{6n^2}.
$$

由[[#ex-limit-sum]]，$R_n = \dfrac{(n + 1)(2n + 1)}{6n^2}$，所以

$$
R_n - L_n = \frac{(2n^2 + 3n + 1) - (2n^2 - 3n + 1)}{6n^2} = \frac{6n}{6n^2} = \frac1n.
$$

（这也可以直接看出：两个和除了$R_n$的最后一个矩形（面积为$\frac1n \cdot 1^2$）和$L_n$的第一个矩形（面积为$0$）以外，其余各项都相同。）对每个$n$，面积$A$都满足$L_n \le A \le R_n$。两个和都趋近于$\tfrac13$，差$\tfrac1n$趋近于$0$，所以$A = \tfrac13$恰好成立。
:::
:::

::: exercise 奇函数 {level=3}
如果对所有$x$都有$f(-x) = -f(x)$，函数$f$叫作**奇函数**。设$f$是连续的奇函数，$F$是它的一个原函数。证明$G(x) = F(-x)$也是$f$的一个原函数，并由此推出对每个$a$都有$\displaystyle\int_{-a}^{a} f(x)\,dx = 0$。
::: hint
用链式法则对$F(-x)$求导，再利用[[integration/antiderivatives#thm-constant]]。
:::
::: solution
由链式法则，$G'(x) = F'(-x) \times (-1) = -f(-x) = -\bigl(-f(x)\bigr) = f(x)$。所以$G$是$f$的一个原函数，对某个常数$c$和所有$x$有$F(-x) = F(x) + c$。令$x = 0$得$F(0) = F(0) + c$，所以$c = 0$，对每个$x$有$F(-x) = F(x)$。因此

$$
\int_{-a}^{a} f(x)\,dx = F(a) - F(-a) = F(a) - F(a) = 0.
$$

从几何上看，奇函数的图像关于原点成中心对称，所以它在一侧位于$x$轴下方的面积恰好抵消另一侧位于$x$轴上方的面积。
:::
:::
