短跑运动员并不是匀加速的：她起跑时蹬得最用力，接近最高速度时加速度逐渐减小。汽车的加速度取决于挡位和油门踩下的深浅。火箭燃烧燃料时变得越来越轻，所以同样的推力使它的加速度越来越大。在所有这些情形中，[[mechanics/suvat]]中的匀变速直线运动公式——它们要求加速度恒定——都会给出错误的答案。

处理变化的加速度（**变加速运动**）的工具是微积分，而微积分在一定程度上正是为此而发明的。在[[mechanics/kinematics]]中我们看到，速度是位移—时间图象的斜率，位移是速度—时间图象下方的面积。斜率就是导数，面积就是积分，所以当位移、速度或加速度以时间的函数给出时，我们可以通过求导和积分在它们之间转换。本课就来做这件事，先在直线上，再用矢量在二维中。

## 求导：从位移到加速度

::: definition 作为导数的速度和加速度 {#def-derivatives}
如果沿直线运动的质点的位移是时间的函数$s(t)$，那么它在时刻$t$的速度和加速度为

$$
v = \frac{ds}{dt}, \qquad a = \frac{dv}{dt} = \frac{d^2s}{dt^2}.
$$ {#eq-derivatives}
:::

这不过是用[[differentiation/first-principles]]的语言写出的[[mechanics/kinematics#def-velocity]]：一小段时间内的平均速度$\dfrac{\Delta s}{\Delta t}$是割线的斜率，时间间隔缩小时它的极限就是导数。物理学家常用一个点表示对时间的导数：$\dot s = v$，$\ddot s = a$。

::: remark 单位跟着微积分走
对时间的导数是比值$\dfrac{\Delta s}{\Delta t}$的极限，所以它的单位是$s$的单位除以秒：米变成$\text{m s}^{-1}$，$\text{m s}^{-1}$变成$\text{m s}^{-2}$。对时间的积分是乘积$v\,\Delta t$之和的极限，所以它把单位乘以秒。按照[[mechanics/units-and-modelling#thm-units]]的思路，这提供了一个快速检验：如果$v = 3t^2$是速度，那么“$3$”的单位必须是$\text{m s}^{-3}$，积分得到的$t^3$的单位是米，正如位移应有的那样。
:::

::: widget secant
f: x^3 - 6x^2 + 9x
x0: 2
h: 1
x: 0, 4.5
y: -1, 8
caption: [[#ex-cubic]]中质点的位移$s = t^3 - 6t^2 + 9t$米。从$t = 2$到$t = 2 + h$的割线斜率是平均速度；当$h \to 0$时，它趋近$\dfrac{ds}{dt} = 3(2)^2 - 12(2) + 9 = -3\ \text{m s}^{-1}$。在$t = 1$和$t = 3$处切线水平，所以质点瞬间静止。
:::

::: example 两次掉头的质点 {#ex-cubic}
一个质点沿直线运动，$t$秒后它相对于$O$的位移为$s = t^3 - 6t^2 + 9t$米，$t \ge 0$。(a) 求它的速度和加速度。(b) 它何时静止？(c) 求它在前$4$秒内经过的总路程。
::: solution
(a) $v = \dfrac{ds}{dt} = 3t^2 - 12t + 9$，$a = \dfrac{dv}{dt} = 6t - 12$。

(b) $v = 3(t^2 - 4t + 3) = 3(t - 1)(t - 3) = 0$，在$t = 1$和$t = 3$时。

(c) 质点在$t = 1$和$t = 3$时改变方向，所以求出它在这些时刻的位置：

| $t$ | $0$ | $1$ | $3$ | $4$ |
|---|---|---|---|---|
| $s$ | $0$ | $4$ | $0$ | $4$ |

它向外运动$4$ m，返回$4$ m 到$O$，再向外运动$4$ m：总路程为$12$ m，而它最后的位移只有$4$ m。

在$t = 2$时加速度为零，速度为$12 - 24 + 9 = -3\ \text{m s}^{-1}$：这是它向$O$返回时的最大速率。
:::
:::

::: widget plot
f: x^3 - 6x^2 + 9x; 3x^2 - 12x + 9; 6x - 12
x: 0, 4.5
y: -13, 15
labels: $s$; $v = \dot s$; $a = \ddot s$
hlines: 0
points: 1,4; 3,0
caption: [[#ex-cubic]]中质点的位移、速度和加速度。$s$有极值点的地方，$v$穿过零；$v$有极值点的地方，$a$穿过零。每个图象都是前一个图象的斜率图象。
:::

::: warning 求路程需要找掉头点
要求经过的**路程**，先求出这段时间内何时$v = 0$。如果质点掉头了，就分别求出每个阶段的位移，再把它们的大小相加。在[[#ex-cubic]]中简单地计算$s(4) - s(0)$得到$4$ m，这是位移，而不是$12$ m 的路程。
:::

## 积分：从加速度到位移

反过来，如果知道速度，就通过积分求出位移；如果知道加速度，就求出速度。

::: theorem 用积分研究运动 {#thm-integrate}
对于直线运动，

$$
v = \int a\,dt, \qquad s = \int v\,dt,
$$

每次积分都引入一个常数，由**初始条件**（例如$t = 0$时的速度和位置）确定。时刻$t_1$与$t_2$之间的位移为

$$
s(t_2) - s(t_1) = \int_{t_1}^{t_2} v\,dt,
$$ {#eq-displacement-integral}

经过的路程为$\displaystyle\int_{t_1}^{t_2} \lvert v\rvert\,dt$。
:::

::: proof
由[[#def-derivatives]]，$s$是导数为$v$的函数，所以$s$是$v$的一个原函数。如[[integration/antiderivatives]]中所证，同一函数的任意两个原函数相差一个常数，所以$s = \int v\,dt$（相差一个常数），这个常数由某一时刻的$s$确定。对$v$和$a$作同样的推理，得到$v = \int a\,dt$。

对于定积分，微积分基本定理（[[integration/definite-integrals]]）说：$v$从$t_1$到$t_2$的积分等于$F(t_2) - F(t_1)$，其中$F$是$v$的任一原函数；取$F = s$就得到[[#eq-displacement-integral]]。这也就是[[mechanics/kinematics#thm-vt-area]]中“速度—时间图象下方的面积 = 位移”的说法。改为对$\lvert v\rvert$积分，就把$v < 0$的部分算作正的，得到路程。
:::

::: example 从加速度到位置 {#ex-from-a}
一个质点沿直线运动，在时刻$t$秒的加速度为$a = (6t - 4)\ \text{m s}^{-2}$。$t = 0$时它在$O$点，速度为$2\ \text{m s}^{-1}$。求$t = 3$时它相对于$O$的位移。
::: solution
$v = \int (6t - 4)\,dt = 3t^2 - 4t + c$。$t = 0$时$v = 2$，所以$c = 2$：$v = 3t^2 - 4t + 2$。

$s = \int (3t^2 - 4t + 2)\,dt = t^3 - 2t^2 + 2t + k$。$t = 0$时$s = 0$，所以$k = 0$。

当$t = 3$时：$s = 27 - 18 + 6 = 15$ m。

（这里$v = 3t^2 - 4t + 2$的判别式为$16 - 24 < 0$，所以$v > 0$恒成立：质点从不掉头，$15$ m 也是经过的路程。）
:::
:::

::: example 最大速度与路程 {#ex-greatest}
一个骑车人由静止出发，$t$秒后的速度为$v = 8t - 2t^2\ \text{m s}^{-1}$，$0 \le t \le 4$。求她的最大速度以及她在这$4$秒内经过的路程。
::: solution
最大速度：$\dfrac{dv}{dt} = 8 - 4t = 0$，得$t = 2$，且$\dfrac{d^2v}{dt^2} = -4 < 0$，所以这是极大值：$v = 16 - 8 = 8\ \text{m s}^{-1}$。

路程：当$0 \le t \le 4$时$v = 2t(4 - t) \ge 0$，所以路程等于位移：

$$
\int_0^4 (8t - 2t^2)\,dt = \left[4t^2 - \tfrac23 t^3\right]_0^4 = 64 - \tfrac{128}{3} = \tfrac{64}{3} \approx 21.3 \text{ m}.
$$

最大速度用[[differentiation/stationary-points]]的方法求得：速度不过是时间的另一个函数。
:::
:::

::: example 用积分求位移和路程 {#ex-sign-change}
一个质点的速度为$v = 3t^2 - 12\ \text{m s}^{-1}$。求它在$t = 0$与$t = 3$之间的位移和经过的路程。
::: solution
$v = 3(t - 2)(t + 2)$，当$0 \le t < 2$时为负，当$t > 2$时为正。在$t = 2$处把积分拆开：

$$
\int_0^2 (3t^2 - 12)\,dt = \left[t^3 - 12t\right]_0^2 = 8 - 24 = -16, \qquad \int_2^3 (3t^2 - 12)\,dt = (27 - 36) - (8 - 24) = 7.
$$

位移：$-16 + 7 = -9$ m。路程：$16 + 7 = 23$ m。
:::
:::

::: quiz
一个质点的速度为$v = 4t^3\ \text{m s}^{-1}$，$t = 1$时它距$O$点$5$ m。$t = 2$时它相对于$O$的位移是多少？
- [ ] $16$ m
- [x] $20$ m
- [ ] $32$ m
- [ ] $15$ m
::: solution
$s = \int 4t^3\,dt = t^4 + c$，由$s(1) = 5$得$c = 4$。于是$s(2) = 16 + 4 = 20$ m。忘了常数就会得到$16$。
:::
:::

::: intuition 为什么这里匀变速公式失效
设一个质点由静止从$O$出发，加速度为$a = 6t$。积分两次得$v = 3t^2$，$s = t^3$，所以$2$ s 后它走了$8$ m。如果不顾警告，把$t = 2$时的加速度$12\ \text{m s}^{-2}$代入$s = \tfrac12 at^2$，得到$24$ m——大了两倍，因为质点只在最后那一刻才有这个加速度。用两秒内的平均加速度$6\ \text{m s}^{-2}$，得到$12$ m，仍然是错的。一般来说，没有哪一个“典型”的$a$值能解决这个问题；积分考虑了每一个瞬间。
:::

## 随时间变化的力

不论力是否恒定，牛顿第二定律$F = ma$在每一时刻都成立。如果合力依赖于时间，加速度$a = \dfrac{F}{m}$也依赖于时间，这时就由本课的方法接替匀变速直线运动的公式。

::: example 被推出的小船 {#ex-boat}
一条质量为$400$ kg 的小船由静止出发。在最初$4$秒内，它在运动方向上受到的合力为$F = (800 - 200t)$牛顿。求$4$ s 后它的速率以及它经过的路程。
::: solution
由牛顿第二定律，$a = \dfrac{F}{m} = \dfrac{800 - 200t}{400} = 2 - 0.5t$。

积分，利用$t = 0$时$v = 0$：$v = 2t - 0.25t^2$。当$t = 4$时，$v = 8 - 4 = 4\ \text{m s}^{-1}$。

再积分，利用$t = 0$时$s = 0$：$s = t^2 - \dfrac{t^3}{12}$。当$t = 4$时，$s = 16 - \dfrac{64}{12} = \dfrac{32}{3} \approx 10.7$ m。

因为当$0 < t \le 4$时$v = t\left(2 - 0.25t\right) > 0$，小船从不掉头，所以这也是路程。注意$t = 4$时力已减小到零，所以此后没有合力，小船将以$4\ \text{m s}^{-1}$继续运动（第一定律）。
:::
:::

::: example 分两个阶段的行程 {#ex-two-stage}
一辆汽车由静止出发。当$0 \le t \le 4$时，它的速度为$v = 0.75t^2\ \text{m s}^{-1}$。$t = 4$之后它匀减速，$6$秒后停下。求经过的总路程，以及$t = 4$前一瞬间和后一瞬间的加速度。
::: solution
**第一阶段。** 速度不是$t$的一次函数，所以要积分：

$$
\int_0^4 0.75t^2\,dt = \left[0.25t^3\right]_0^4 = 16 \text{ m}.
$$

$t = 4$时速度为$0.75 \times 16 = 12\ \text{m s}^{-1}$。

**第二阶段。** 在$6$ s 内从$12\ \text{m s}^{-1}$匀减速到静止：这里匀变速直线运动的公式适用，$s = \tfrac12(u + v)t = \tfrac12 \times 12 \times 6 = 36$ m。

总路程：$16 + 36 = 52$ m。

$t = 4$前一瞬间，$a = \dfrac{dv}{dt} = 1.5t = 6\ \text{m s}^{-2}$。后一瞬间，$a = \dfrac{0 - 12}{6} = -2\ \text{m s}^{-2}$。速度在$t = 4$处是连续的（汽车不能瞬间改变速度），但加速度发生了跳变——司机把脚从油门移到了刹车上。每个阶段需要各自的方法：加速度变化时用微积分，加速度恒定时用匀变速直线运动的公式。
:::
:::

### 再看匀变速运动

当$a$恒定时，积分可以一劳永逸地完成——它又给出了匀变速直线运动的公式。

::: theorem 由微积分得到匀变速直线运动的公式 {#thm-suvat-calculus}
如果质点的加速度恒为$a$，初速度为$u$，从$s = 0$出发，那么$v = u + at$，$s = ut + \tfrac12 at^2$。
:::

::: proof
$v = \int a\,dt = at + c$；$t = 0$时$v = u$，所以$c = u$，$v = u + at$。于是$s = \int (u + at)\,dt = ut + \tfrac12 at^2 + k$；$t = 0$时$s = 0$，所以$k = 0$。另外三个公式由这两个通过代数运算得到，如[[mechanics/suvat#thm-suvat]]中那样。
:::

## 二维运动

在平面内运动的质点相对于固定原点$O$有一个**位置矢量**$\mathbf{r} = x\mathbf{i} + y\mathbf{j}$，它运动时，$x$和$y$都是$t$的函数。它的轨迹是以时间为参数的参数曲线。

::: definition 速度矢量与加速度矢量 {#def-vector-motion}
如果$\mathbf{r} = x(t)\,\mathbf{i} + y(t)\,\mathbf{j}$，那么速度和加速度为

$$
\mathbf{v} = \frac{d\mathbf{r}}{dt} = \dot x\,\mathbf{i} + \dot y\,\mathbf{j}, \qquad \mathbf{a} = \frac{d\mathbf{v}}{dt} = \ddot x\,\mathbf{i} + \ddot y\,\mathbf{j}.
$$

**速率**为$\lvert\mathbf{v}\rvert = \sqrt{\dot x^2 + \dot y^2}$。积分也可以逐个分量进行：$\mathbf{v} = \int \mathbf{a}\,dt$，$\mathbf{r} = \int \mathbf{v}\,dt$，每次都带一个常**矢量**。
:::

之所以可以逐个分量求导，是因为$\mathbf{i}$和$\mathbf{j}$是固定的矢量：变化量$\Delta\mathbf{r} = \Delta x\,\mathbf{i} + \Delta y\,\mathbf{j}$除以$\Delta t$，分量为$\dfrac{\Delta x}{\Delta t}$和$\dfrac{\Delta y}{\Delta t}$，它们趋近$\dot x$和$\dot y$。速度矢量总是沿着轨迹的**切线**，指向运动方向。

::: widget parametric
fx: 3t^2 - 2
fy: t^3 - 3t
t: -2, 2.2
x: -3, 13
y: -4, 6
caption: [[#ex-vector-motion]]中质点的轨迹$\mathbf{r} = (3t^2 - 2)\mathbf{i} + (t^3 - 3t)\mathbf{j}$，这里画出的是$-2 \le t \le 2.2$的部分。拖动时间滑块，观察沿切线方向的速度箭头。在$t = \pm 1$时箭头水平（平行于$\mathbf{i}$运动）；在$t = 0$时它竖直向下，$\mathbf{v} = -3\mathbf{j}$。曲线在$(7, 0)$处自交：质点在$t = -\sqrt3$和$t = \sqrt3$时两次经过这一点。
:::

::: example 由位置矢量求速度和速率 {#ex-vector-motion}
质点$P$在时刻$t$秒的位置矢量为$\mathbf{r} = (3t^2 - 2)\mathbf{i} + (t^3 - 3t)\mathbf{j}$米，$t \ge 0$。求：(a) $t = 2$时的速度和速率；(b) $P$平行于$\mathbf{i}$运动的时刻；(c) $t = 2$时加速度的大小。
::: solution
(a) $\mathbf{v} = 6t\,\mathbf{i} + (3t^2 - 3)\mathbf{j}$。当$t = 2$时：$\mathbf{v} = (12\mathbf{i} + 9\mathbf{j})\ \text{m s}^{-1}$，速率为$\sqrt{144 + 81} = 15\ \text{m s}^{-1}$。

(b) 平行于$\mathbf{i}$运动意味着速度的$\mathbf{j}$分量为零（而$\mathbf{i}$分量不为零）：$3t^2 - 3 = 0$，所以$t = 1$（因为$t \ge 0$）。这时$\mathbf{v} = 6\mathbf{i} \ne \mathbf{0}$。✓

(c) $\mathbf{a} = 6\mathbf{i} + 6t\,\mathbf{j}$；当$t = 2$时，$\mathbf{a} = 6\mathbf{i} + 12\mathbf{j}$，$\lvert\mathbf{a}\rvert = \sqrt{36 + 144} = \sqrt{180} = 13.4\ \text{m s}^{-2}$（保留 3 位有效数字）。
:::
:::

::: example 对矢量积分 {#ex-vector-integrate}
一个质点从原点出发，初速度为$(3\mathbf{i} + 12\mathbf{j})\ \text{m s}^{-1}$，在时刻$t$的加速度为$(2\mathbf{i} - 6t\,\mathbf{j})\ \text{m s}^{-2}$。求它平行于$\mathbf{i}$运动时的位置矢量。
::: solution
$\mathbf{v} = \int (2\mathbf{i} - 6t\,\mathbf{j})\,dt = 2t\,\mathbf{i} - 3t^2\,\mathbf{j} + \mathbf{c}$，由$\mathbf{v}(0) = 3\mathbf{i} + 12\mathbf{j}$得$\mathbf{c} = 3\mathbf{i} + 12\mathbf{j}$：

$$
\mathbf{v} = (3 + 2t)\mathbf{i} + (12 - 3t^2)\mathbf{j}.
$$

$\mathbf{r} = \int \mathbf{v}\,dt = (3t + t^2)\mathbf{i} + (12t - t^3)\mathbf{j} + \mathbf{k}_0$，由$\mathbf{r}(0) = \mathbf{0}$得$\mathbf{k}_0 = \mathbf{0}$。

平行于$\mathbf{i}$：$12 - 3t^2 = 0$，所以$t = 2$（取$t \ge 0$）。这时$\mathbf{r} = (6 + 4)\mathbf{i} + (24 - 8)\mathbf{j} = (10\mathbf{i} + 16\mathbf{j})$ m，到$O$的距离为$\sqrt{356} = 18.9$ m。
:::
:::

::: example 沿给定方向运动 {#ex-direction}
一个质点在时刻$t \ge 0$的速度为$\mathbf{v} = (t^2 - 3)\mathbf{i} + 2t\,\mathbf{j}\ \text{m s}^{-1}$。求它沿矢量$\mathbf{i} + \mathbf{j}$的方向运动的时刻，以及那时的速率。
::: solution
沿$\mathbf{i} + \mathbf{j}$的方向运动，意味着$\mathbf{v}$是$\mathbf{i} + \mathbf{j}$的**正数**倍：两个分量相等且为正。所以

$$
t^2 - 3 = 2t \quad\Rightarrow\quad t^2 - 2t - 3 = 0 \quad\Rightarrow\quad (t - 3)(t + 1) = 0.
$$

因为$t \ge 0$，所以$t = 3$。这时$\mathbf{v} = 6\mathbf{i} + 6\mathbf{j}$：两个分量都为正，符合要求，速率为$\sqrt{72} = 6\sqrt2 \approx 8.49\ \text{m s}^{-1}$。

如果两个分量相等但为负，质点就是沿$-\mathbf{i} - \mathbf{j}$的方向运动——与$\mathbf{i} + \mathbf{j}$平行，但方向相反。一定要检查符号。
:::
:::

::: quiz
一个质点的位置矢量为$\mathbf{r} = (t^2\,\mathbf{i} + 4t\,\mathbf{j})$ m。它的加速度是多少？
- [ ] $(2t\,\mathbf{i} + 4\mathbf{j})\ \text{m s}^{-2}$
- [x] $2\mathbf{i}\ \text{m s}^{-2}$
- [ ] $(2\mathbf{i} + 4\mathbf{j})\ \text{m s}^{-2}$
- [ ] $\mathbf{0}$
::: solution
$\mathbf{v} = 2t\,\mathbf{i} + 4\mathbf{j}$，$\mathbf{a} = 2\mathbf{i}$：速度的$\mathbf{j}$分量不变，所以它对加速度没有贡献。第一个选项是速度。
:::
:::

::: application 抛体及其他
抛体是$\mathbf{a} = -g\mathbf{j}$的特殊情形。积分两次得到$\mathbf{v} = \mathbf{u} - gt\,\mathbf{j}$和$\mathbf{r} = \mathbf{u}t - \tfrac12 gt^2\,\mathbf{j}$，即[[mechanics/projectiles#thm-independence]]中的方程。不论加速度如何，同样的方法都适用，卫星轨道、火箭轨迹和行星运动就是这样计算的——不过对于大多数真实的力，积分必须由计算机一小步一小步地用数值方法完成。
:::

::: history
牛顿（Isaac Newton）在 1665—1666 年发展了他的微积分，称之为**流数**法。他把一个量看作随时间流动的，它的流数就是这种流动的速度——正是我们的$\dfrac{ds}{dt}$——他用一个点表示变化率的记号$\dot x$至今仍在力学中用于表示对时间的导数。然而在《自然哲学的数学原理》（*Principia*，1687）中，他的大部分论证是用读者熟悉的几何语言写的。莱布尼茨（Gottfried Wilhelm Leibniz）独立地发展了微积分，并于 1684 年率先发表；他的$\dfrac{dy}{dx}$和$\int$就是本课其他地方使用的记号。
:::

## 后续内容

这一章把 A-level 数学的两半连接了起来：[[differentiation]]和[[integration]]中的微积分，以及本课程的力学。当力依赖于速度或位置时，例如空气阻力或弹簧的弹力，牛顿第二定律就变成一个**微分方程**，在[[integration/differential-equations]]中求解。进一步的力学会研究圆周运动、功和能、动量以及振动，它们都建立在本课程的思想之上。

::: summary
- $v = \dfrac{ds}{dt}$，$a = \dfrac{dv}{dt} = \dfrac{d^2s}{dt^2}$：求导，从位移到速度再到加速度。
- $v = \int a\,dt$，$s = \int v\,dt$：积分，反向回去，用初始条件求常数。
- $\int_{t_1}^{t_2} v\,dt$是位移；求路程时，在$v = 0$处拆开时间区间，把各段的大小相加。
- 速度的最大值和最小值在$a = \dfrac{dv}{dt} = 0$处求得。
- 加速度恒定时，积分又得到$v = u + at$和$s = ut + \frac12 at^2$。
- 在二维中，分别对$\mathbf{i}$和$\mathbf{j}$分量求导和积分；速率是$\lvert\mathbf{v}\rvert$。
- 平行于$\mathbf{i}$运动意味着速度的$\mathbf{j}$分量为零。
:::

## 习题

::: exercise 由位移求速度 {level=1 check="19"}
一个质点的位移为$s = 2t^3 - 5t$米。求$t = 2$时它的速度（单位$\text{m s}^{-1}$）。
::: solution
$v = \dfrac{ds}{dt} = 6t^2 - 5$；当$t = 2$时，$v = 24 - 5 = 19\ \text{m s}^{-1}$。
:::
:::

::: exercise 由速度求加速度 {level=1 check="21"}
一个质点的速度为$v = 4t^2 - 3t\ \text{m s}^{-1}$。求$t = 3$时它的加速度（单位$\text{m s}^{-2}$）。
::: solution
$a = \dfrac{dv}{dt} = 8t - 3$；当$t = 3$时，$a = 21\ \text{m s}^{-2}$。
:::
:::

::: exercise 由速度求位移 {level=1 check="33"}
一个质点从$O$出发，速度为$v = 6t + 2\ \text{m s}^{-1}$。求$t = 3$时它相对于$O$的位移（单位：米）。
::: solution
$s = 3t^2 + 2t + c$，由$s(0) = 0$得$c = 0$。当$t = 3$时，$s = 27 + 6 = 33$ m。
:::
:::

::: exercise 用积分求路程 {level=2 check="32"}
一个质点以速度$v = 12t - 3t^2\ \text{m s}^{-1}$运动，$0 \le t \le 4$。求它经过的路程（单位：米）。
::: solution
在$[0, 4]$上$v = 3t(4 - t) \ge 0$，所以路程为$\displaystyle\int_0^4 (12t - 3t^2)\,dt = \left[6t^2 - t^3\right]_0^4 = 96 - 64 = 32$ m。
:::
:::

::: exercise 去了又回 {level=2 check="28"}
一个质点的位移为$s = t^3 - 9t^2 + 24t$米，$t \ge 0$。求它静止的时刻，以及它在前$5$秒内经过的总路程。
::: solution
$v = 3t^2 - 18t + 24 = 3(t - 2)(t - 4)$，在$t = 2$和$t = 4$时为零。位置：$s(0) = 0$，$s(2) = 8 - 36 + 48 = 20$，$s(4) = 64 - 144 + 96 = 16$，$s(5) = 125 - 225 + 120 = 20$。路程$= 20 + 4 + 4 = 28$ m。
:::
:::

::: exercise 运动点的速率 {level=2 check="sqrt(145)"}
一个质点的位置矢量为$\mathbf{r} = (t^3 - 3t)\mathbf{i} + 2t^2\,\mathbf{j}$米。求$t = 2$时它的速率（单位$\text{m s}^{-1}$）。
::: solution
$\mathbf{v} = (3t^2 - 3)\mathbf{i} + 4t\,\mathbf{j}$；当$t = 2$时，$\mathbf{v} = 9\mathbf{i} + 8\mathbf{j}$，速率为$\sqrt{81 + 64} = \sqrt{145} \approx 12.0\ \text{m s}^{-1}$。
:::
:::

::: exercise 最大速度 {level=2 check="9"}
一个质点由静止从$O$出发，加速度为$a = (6 - 2t)\ \text{m s}^{-2}$。求它的最大速度（单位$\text{m s}^{-1}$）。
::: solution
$v = 6t - t^2 + c$，由$v(0) = 0$得$v = 6t - t^2$。当$a = 0$即$t = 3$时速度最大（且$\frac{da}{dt} = -2 < 0$，所以是极大值）：$v = 18 - 9 = 9\ \text{m s}^{-1}$。
:::
:::

::: exercise 运动方向 {level=2}
一个质点在时刻$t$秒的速度为$\mathbf{v} = (2\mathbf{i} + 4t^3\,\mathbf{j})\ \text{m s}^{-1}$。求$t = 1.26$和$t = 0$时它的运动方向与矢量$\mathbf{i}$之间的夹角。描述随着时间推移方向怎样变化。
::: solution
运动方向就是$\mathbf{v}$的方向，与$\mathbf{i}$的夹角$\theta$满足$\tan\theta = \dfrac{4t^3}{2} = 2t^3$。

当$t = 0$时：$\tan\theta = 0$，所以质点平行于$\mathbf{i}$运动，夹角为$0^\circ$。

当$t = 1.26$时：$t^3 = 2.000$（保留 4 位有效数字），所以$\tan\theta = 4.00$，$\theta = 76.0^\circ$（保留 3 位有效数字）。

随着$t$增大，$2t^3$无限增大，所以方向转向$\mathbf{j}$，越来越接近它，但永远达不到：速度的$\mathbf{j}$分量不断增大，而$\mathbf{i}$分量保持为$2$。
:::
:::

::: exercise 它们会相撞吗？ {level=3}
两个质点在平面内运动。在时刻$t$秒，它们的位置矢量为$\mathbf{r}_P = 2t\,\mathbf{i} + (t^2 - 3)\mathbf{j}$和$\mathbf{r}_Q = (t + 2)\mathbf{i} + (3t - 5)\mathbf{j}$米。证明它们会相撞，并求出何时在何处相撞。那一刻它们的速率各是多少？
::: hint
如果存在某一时刻两个分量都相同，它们就会相撞。
:::
::: solution
当$2t = t + 2$即$t = 2$时，$\mathbf{i}$分量相同。在$t = 2$时，$\mathbf{j}$分量为$4 - 3 = 1$和$6 - 5 = 1$：也相同。所以它们在$t = 2$ s 时于位置矢量为$(4\mathbf{i} + \mathbf{j})$ m 的点相撞。

当$t = 2$时$\mathbf{v}_P = 2\mathbf{i} + 2t\,\mathbf{j} = 2\mathbf{i} + 4\mathbf{j}$，速率为$\sqrt{20} = 4.47\ \text{m s}^{-1}$。$\mathbf{v}_Q = \mathbf{i} + 3\mathbf{j}$，速率为$\sqrt{10} = 3.16\ \text{m s}^{-1}$。

（轨迹相交是不够的：两个质点必须**在同一时刻**位于交点。这里正是如此。）
:::
:::

::: exercise 用微积分推导第五个公式 {level=3}
用链式法则证明加速度可以写成$a = v\dfrac{dv}{ds}$。由此证明：对于恒定的加速度$a$，有$v^2 = u^2 + 2as$，其中$u$是$s = 0$处的速度。
::: hint
由[[differentiation/chain-product-quotient]]，$\dfrac{dv}{dt} = \dfrac{dv}{ds}\cdot\dfrac{ds}{dt}$。然后分离变量。
:::
::: solution
由链式法则，$a = \dfrac{dv}{dt} = \dfrac{dv}{ds}\cdot\dfrac{ds}{dt} = v\dfrac{dv}{ds}$。

如果$a$恒定，那么$v\dfrac{dv}{ds} = a$。而$\dfrac{d}{ds}\left(\tfrac12 v^2\right) = v\dfrac{dv}{ds}$（再用链式法则），所以$\dfrac{d}{ds}\left(\tfrac12 v^2\right) = a$。对$s$积分：$\tfrac12 v^2 = as + c$。在$s = 0$处$v = u$，所以$c = \tfrac12 u^2$。因此$\tfrac12 v^2 = \tfrac12 u^2 + as$，即$v^2 = u^2 + 2as$。

形式$a = v\dfrac{dv}{ds}$是进一步的力学中加速度依赖于位置而非时间的问题的出发点。
:::
:::
