圆$x^2 + y^2 = 25$是最简单的曲线之一，但它并不是某个函数$y = f(x)$的图像：在$x = 3$的上方和下方有两个点，$(3, 4)$和$(3, -4)$。滚动的自行车轮轮缘上的一点画出一串拱形曲线，叫做摆线，谁也不愿意把它的方程写成$y = f(x)$的形式。而在许多实际问题中，几个量同时变化——充气气球的半径和体积，沿墙下滑的梯子顶端的高度和梯脚到墙的距离——我们知道的是它们之间的联系，而不是用一个量表示另一个量的公式。

这些情形都可以用链式法则来处理。作为本课程的最后一课，本课介绍使用链式法则的三种方式：**参数方程求导**，用于$x$和$y$都用第三个变量表示的曲线；**隐函数求导**，用于由$x$和$y$共同的方程给出的曲线；以及**相关变化率**，用于随时间共同变化的量。

## 参数曲线

::: definition 参数方程 {#def-parametric}
如果曲线上点的两个坐标都表示为第三个变量（**参数**，常用$t$或$\theta$）的函数：

$$
x = f(t), \qquad y = g(t),
$$

就说曲线是用**参数方程**给出的。当$t$变化时，点$(f(t), g(t))$移动并画出曲线。消去$t$就得到**普通方程**（直角坐标方程），即只含$x$和$y$的方程。
:::

例如，$x = 3\cos t$，$y = 3\sin t$（$0 \le t < 2\pi$）画出以原点为圆心、半径为$3$的圆，因为$x^2 + y^2 = 9(\cos^2t + \sin^2t) = 9$。如果$t$是时间，参数方程不仅告诉我们路径的形状，还告诉我们运动的点在每一时刻的位置，这是普通方程做不到的。

::: theorem 参数方程求导 {#thm-parametric}
若$x = f(t)$和$y = g(t)$可导，且$\dfrac{dx}{dt} \ne 0$，则

$$
\frac{dy}{dx} = \frac{\;\dfrac{dy}{dt}\;}{\;\dfrac{dx}{dt}\;}.
$$ {#eq-parametric}
:::

::: proof
在$\dfrac{dx}{dt} \ne 0$的点附近，$x$关于$t$递增或递减，所以可以把$t$看作$x$的函数，而$y = g(t)$通过$t$成为$x$的函数。由链式法则和[[differentiation/chain-product-quotient#thm-inverse]]中反函数的求导法则，

$$
\frac{dy}{dx} = \frac{dy}{dt}\times\frac{dt}{dx} = \frac{dy}{dt}\times\frac{1}{\;dx/dt\;}.
$$
:::

结果是用$t$表示的。要求某一点处的斜率，就先求出该点对应的$t$值，再代入。在$\dfrac{dx}{dt} = 0$但$\dfrac{dy}{dt} \ne 0$的地方，点在一瞬间竖直向上或向下运动，切线是竖直的；在$\dfrac{dy}{dt} = 0$但$\dfrac{dx}{dt} \ne 0$的地方，切线是水平的。因此，求参数曲线的驻点只需解$\dfrac{dy}{dt} = 0$，根本用不着普通方程。

::: example 一条抛物线 {#ex-param-parabola}
一条曲线的参数方程为$x = t^2$，$y = 2t$。用$t$表示$\dfrac{dy}{dx}$，求$t = 2$的点处的切线方程，并求曲线的普通方程。
::: solution
$\dfrac{dx}{dt} = 2t$，$\dfrac{dy}{dt} = 2$，所以

$$
\frac{dy}{dx} = \frac{2}{2t} = \frac1t \qquad (t \ne 0).
$$

当$t = 2$时，点为$(4, 4)$，斜率为$\tfrac12$，所以切线为$y - 4 = \tfrac12(x - 4)$，即$y = \tfrac12x + 2$。

由$y = 2t$得$t = \tfrac12y$，于是$x = \tfrac14y^2$：普通方程为$y^2 = 4x$，是一条开口向右的抛物线。当$t = 0$（原点）时，$\dfrac{dx}{dt} = 0$，公式失效：那里的切线是竖直的，即$y$轴。
:::
:::

::: example 一个圆 {#ex-param-circle}
对圆$x = 3\cos t$，$y = 3\sin t$，求$\dfrac{dy}{dx}$，并证明每一点处的切线都垂直于半径。
::: solution
$\dfrac{dx}{dt} = -3\sin t$，$\dfrac{dy}{dt} = 3\cos t$，所以

$$
\frac{dy}{dx} = \frac{3\cos t}{-3\sin t} = -\frac{\cos t}{\sin t} \qquad (\sin t \ne 0).
$$

从原点到$(3\cos t, 3\sin t)$的半径的斜率为$\dfrac{3\sin t}{3\cos t} = \dfrac{\sin t}{\cos t}$（当$\cos t \ne 0$时）。两个斜率之积为$-\dfrac{\cos t}{\sin t}\cdot\dfrac{\sin t}{\cos t} = -1$，所以切线垂直于半径，正如[[similarity-circles-vectors/circle-theorems]]中的圆的定理所说。（在$\sin t$或$\cos t$为零的四个点处，两条直线中一条水平，另一条竖直。）
:::
:::

::: example 摆线 {#ex-cycloid}
一个半径为$1$的轮子沿$x$轴滚动。轮缘上的一点画出**摆线**$x = t - \sin t$，$y = 1 - \cos t$。求$\dfrac{dy}{dx}$，以及切线水平的点。
::: solution
$\dfrac{dx}{dt} = 1 - \cos t$，$\dfrac{dy}{dt} = \sin t$，所以

$$
\frac{dy}{dx} = \frac{\sin t}{1 - \cos t} \qquad (\cos t \ne 1).
$$

当$\sin t = 0$且$\cos t \ne 1$时，即$t = \pi, 3\pi, 5\pi, \dots$时，切线水平，此时$\cos t = -1$，$y = 2$：这是各拱的顶点，位于$(\pi, 2)$、$(3\pi, 2)$等处。

当$t = 0, 2\pi, 4\pi, \dots$时，$\dfrac{dx}{dt}$和$\dfrac{dy}{dt}$都为零。这些是该点接触路面的时刻：它停顿一瞬，然后笔直向上出发。曲线在那里有尖点，叫做**尖点**（歧点）。
:::
:::

::: widget parametric
fx: t - sin(t)
fy: 1 - cos(t)
t: 0, 4pi
x: -0.5, 13
y: -0.5, 3
caption: 滚动轮子上一点画出的摆线，以及运动点的速度向量$\left(\dfrac{dx}{dt}, \dfrac{dy}{dt}\right)$。它的方向就是切线的方向，斜率为$\dfrac{dy}{dx}$。把$t$移到$t = 2\pi$处的尖点：速度在那里缩小为零。
:::

::: warning 斜率不是dy/dt
对于参数曲线，$\dfrac{dy}{dt}$是高度随参数变化的速率，而不是曲线的斜率。在[[#ex-param-parabola]]中，处处有$\dfrac{dy}{dt} = 2$，而斜率$\dfrac1t$在每一点处都不同。一定要除以$\dfrac{dx}{dt}$。要求以坐标给出的某点处的斜率，先算出哪个$t$值对应该点：在[[#ex-param-parabola]]中，点$(4, 4)$需要$2t = 4$，所以$t = 2$，再由$x = t^2 = 4$加以验证。
:::

::: intuition 速度给出切线
如果$t$是时间，$\dfrac{dx}{dt}$和$\dfrac{dy}{dt}$就是运动点的水平速度和竖直速度。在很短的时间$\delta t$内，它大约横向移动$\dfrac{dx}{dt}\,\delta t$，向上移动$\dfrac{dy}{dt}\,\delta t$，所以它的路径的斜率就是两个速度之比——$\delta t$约掉了。这就是[[#eq-parametric]]的全部含义。
:::

## 隐函数求导

像$x^2 + y^2 = 25$或$x^3 + y^3 = 6xy$这样的方程**隐式地**确定了$y$：它没有说“$y = \dots$”，但在大多数点附近，它仍然把$y$确定为$x$的函数。我们不必解出$y$，只要把方程两边对$x$求导，就能求出$\dfrac{dy}{dx}$。

唯一的新步骤是把$y$的函数对$x$求导。由于$y$依赖于$x$，要用链式法则。

::: theorem 含y的项的求导 {#thm-implicit}
若$y$是$x$的可导函数，则对任意可导函数$f$，

$$
\frac{d}{dx}\bigl(f(y)\bigr) = f'(y)\,\frac{dy}{dx}.
$$ {#eq-implicit}

特别地，$\dfrac{d}{dx}(y^n) = ny^{n-1}\dfrac{dy}{dx}$，并且由积的求导法则，$\dfrac{d}{dx}(xy) = x\dfrac{dy}{dx} + y$。
:::

::: proof
$f(y)$是$x$的复合函数，内层函数为$y$，外层函数为$f$。由链式法则，它的导数是$f'(y)$乘以内层函数的导数$\dfrac{dy}{dx}$。对$xy$，取$u = x$，$v = y$，由积的求导法则得$x\dfrac{dy}{dx} + y\cdot 1$。
:::

为什么可以对方程两边求导？因为方程对曲线上的每个点$(x, y)$都成立，所以沿着曲线，两边作为$x$的函数是相等的，而处处相等的两个函数，导数也相等。这与$x^2 = 4$这样的方程完全不同，它只对$x$的两个值成立，不能对它求导。

所以：对两边的每一项求导，每当对含$y$的式子求导时就写上$\dfrac{dy}{dx}$，然后把含$\dfrac{dy}{dx}$的项移到一边，再提取公因式。

::: example 再看圆 {#ex-circle-implicit}
求圆$x^2 + y^2 = 25$在点$(3, 4)$处的切线方程。
::: solution
两边对$x$求导：

$$
2x + 2y\frac{dy}{dx} = 0 \quad\Longrightarrow\quad \frac{dy}{dx} = -\frac{x}{y}.
$$

在$(3, 4)$处斜率为$-\tfrac34$。切线为$y - 4 = -\tfrac34(x - 3)$；两边乘$4$，得$4y - 16 = -3x + 9$，所以$3x + 4y = 25$。

公式$-\dfrac{x}{y}$同时适用于圆的上半部分和下半部分；如果解出$y = \pm\sqrt{25 - x^2}$，就需要分两次计算。
:::
:::

::: widget plot
f: sqrt(25 - x^2); -sqrt(25 - x^2)
x: -6, 6
y: -6, 6
equal: true
tangent: 3
points: 3,4
caption: 圆$x^2 + y^2 = 25$画成上下两半。在$(3, 4)$处的切线斜率为$-\tfrac34$，在上半圆的任一点处，切线斜率为$-\dfrac{x}{y}$：拖动切线绕圆移动，观察它在$(\pm5, 0)$附近变得非常陡，那里$y$接近$0$。
:::

::: warning 不要忘记dy/dx
$y^2$对$x$的导数是$2y\dfrac{dy}{dx}$，而不是$2y$。写成$2y$就是把$y$当成了求导所针对的变量。同样，$xy$是两个都依赖于$x$的量的积，所以它的导数是$x\dfrac{dy}{dx} + y$，既不是$\dfrac{dy}{dx}$，也不是$1 \cdot \dfrac{dy}{dx}$。右边的常数，如$25$，求导得$0$。
:::

::: example 笛卡儿叶形线 {#ex-folium}
求曲线$x^3 + y^3 = 6xy$在点$(3, 3)$处的斜率。
::: solution
检验该点在曲线上：$27 + 27 = 54 = 6 \times 9$。✓ 两边求导，对$6xy$用积的求导法则：

$$
3x^2 + 3y^2\frac{dy}{dx} = 6y + 6x\frac{dy}{dx}.
$$

把含$\dfrac{dy}{dx}$的项合并：

$$
\bigl(3y^2 - 6x\bigr)\frac{dy}{dx} = 6y - 3x^2 \quad\Longrightarrow\quad \frac{dy}{dx} = \frac{6y - 3x^2}{3y^2 - 6x} = \frac{2y - x^2}{y^2 - 2x}.
$$

在$(3, 3)$处：$\dfrac{dy}{dx} = \dfrac{6 - 9}{9 - 6} = -1$。这条曲线有一个环，$(3, 3)$是环在直线$y = x$上的顶端；那里的切线垂直于这条对称轴。
:::
:::

::: example x与y的积 {#ex-product-implicit}
求曲线$xy^2 + x^2 = 12$在点$(2, 2)$处的法线方程。
::: solution
求导，对$xy^2$用积的求导法则（其中$\dfrac{d}{dx}y^2 = 2y\dfrac{dy}{dx}$）：

$$
y^2 + 2xy\frac{dy}{dx} + 2x = 0 \quad\Longrightarrow\quad \frac{dy}{dx} = -\frac{y^2 + 2x}{2xy}.
$$

在$(2, 2)$处：$\dfrac{dy}{dx} = -\dfrac{4 + 4}{8} = -1$。法线的斜率为$1$，所以它的方程为$y - 2 = x - 2$，即$y = x$。
:::
:::

::: quiz
$\dfrac{d}{dx}\bigl(x^2y\bigr)$等于什么？
- [ ] $2x\dfrac{dy}{dx}$
- [ ] $2xy$
- [x] $2xy + x^2\dfrac{dy}{dx}$
- [ ] $x^2\dfrac{dy}{dx}$
::: solution
$x^2y$是$x^2$与$y$的积，两者都依赖于$x$。由积的求导法则得$2x \cdot y + x^2 \cdot \dfrac{dy}{dx}$。
:::
:::

## 相关变化率

当几个量随时间变化，并由一个公式联系在一起时，它们的变化率由链式法则联系在一起。如果气球的体积$V$依赖于它的半径$r$，而$r$依赖于时间$t$，那么$V$就通过$r$依赖于$t$。

::: theorem 相关变化率 {#thm-rates}
若$A$是$r$的可导函数，$r$是$t$的可导函数，则

$$
\frac{dA}{dt} = \frac{dA}{dr}\times\frac{dr}{dt}.
$$
:::

::: proof
这就是链式法则[[differentiation/chain-product-quotient#thm-chain]]，其中$y = A$，$u = r$，$x = t$。
:::

解题时需要三样东西：已知的变化率，所求的变化率，以及联系两个量的公式。对公式求导就得到链条中的第三个变化率。

::: remark 某一时刻的变化率
在相关变化率问题中，特定的值（如$r = 5$）只能在求导**之后**代入。公式$V = \tfrac43\pi r^3$在每一时刻都成立，所以可以对时间求导；而$r = 5$只在某一时刻成立，对它求导会错误地得到$\dfrac{dr}{dt} = 0$。细致的解答先写明三个变化率——“已知$\dfrac{dV}{dt}$，求$\dfrac{dr}{dt}$，需要$\dfrac{dV}{dr}$”——并检查它们能像分数那样链接起来，不需要的变量约掉。单位也是很好的检验：立方厘米每秒除以立方厘米每厘米，得到厘米每秒。
:::

::: example 给气球充气 {#ex-balloon}
以恒定的每秒$50$ cm³向一个球形气球内充气。当半径为$5$ cm时，半径增大得有多快？
::: solution
已知$\dfrac{dV}{dt} = 50$，求$r = 5$时的$\dfrac{dr}{dt}$。联系二者的公式是$V = \tfrac43\pi r^3$，所以$\dfrac{dV}{dr} = 4\pi r^2$，当$r = 5$时它等于$100\pi$。由[[#thm-rates]]，

$$
\frac{dV}{dt} = \frac{dV}{dr}\times\frac{dr}{dt} \quad\Longrightarrow\quad 50 = 100\pi\frac{dr}{dt} \quad\Longrightarrow\quad \frac{dr}{dt} = \frac{1}{2\pi} \approx 0.159 \text{ cm/s}.
$$

随着气球变大，半径增大得越来越慢，因为同样体积的空气分布在更大的表面上。例如当半径为$10$ cm时，$\dfrac{dV}{dr} = 400\pi$，半径只以$\dfrac{1}{8\pi} \approx 0.040$ cm/s的速率增大，是先前速率的四分之一。吹过气球的人都有这种感觉：最初几口气效果很明显，后来的就差得多。
:::
:::

::: example 滑动的梯子 {#ex-ladder}
一架长$5$ m的梯子斜靠在竖直的墙上。梯脚以$0.5$ m/s的速度离开墙滑动。当梯脚离墙$3$ m时，梯子顶端沿墙下滑得有多快？
::: solution
设梯脚离墙$x$ m，顶端离地$y$ m。由勾股定理，每一时刻都有$x^2 + y^2 = 25$。两边对时间$t$隐式求导：

$$
2x\frac{dx}{dt} + 2y\frac{dy}{dt} = 0 \quad\Longrightarrow\quad \frac{dy}{dt} = -\frac{x}{y}\cdot\frac{dx}{dt}.
$$

当$x = 3$时，$y = 4$，且$\dfrac{dx}{dt} = 0.5$，所以$\dfrac{dy}{dt} = -\tfrac34 \times 0.5 = -0.375$。顶端以$0.375$ m/s的速度下滑。（随着梯脚越移越远、$y$变小，顶端下落得越来越快。）
:::
:::

::: quiz
一圈圆形水波的半径以$2$ cm/s的速度增大。当半径为$10$ cm时，圆的面积增大得有多快？
- [ ] $4\pi$ cm²/s
- [ ] $20\pi$ cm²/s
- [x] $40\pi$ cm²/s
- [ ] $200\pi$ cm²/s
::: solution
$A = \pi r^2$，所以在$r = 10$处$\dfrac{dA}{dr} = 2\pi r = 20\pi$，$\dfrac{dA}{dt} = \dfrac{dA}{dr}\times\dfrac{dr}{dt} = 20\pi \times 2 = 40\pi \approx 126$ cm²/s。
:::
:::

::: application 医学和工程中的变化率
凡是由几何或物理联系在一起的量，都会出现相关变化率。医生根据肿瘤直径的测量值估计其体积增长得多快，工程师计算河水流入时形状不规则的水库水位上升得多快，空中交通管制员判断两架飞机之间的距离缩小得多快，用的都正是这种形式的链式法则：测量一个变化率，用公式联系各个量，再算出需要的变化率。
:::

::: history
1638年，笛卡儿（René Descartes）提出曲线$x^3 + y^3 = 3axy$（今称笛卡儿叶形线），用来检验费马（Pierre de Fermat）的切线方法。摆线吸引了十七世纪许多最优秀的数学家。惠更斯（Christiaan Huygens）在《摆钟论》（*Horologium oscillatorium*，1673）中证明，沿倒置的摆线下滑的珠子，无论从哪里出发，到达底部所用的时间都相同，并利用这一点设计了更精确的摆钟。1696年，约翰·伯努利（Johann Bernoulli）向欧洲的数学家挑战，求两点之间下降最快的曲线；他本人、他的哥哥雅各布（Jakob）、莱布尼茨和牛顿都找到了答案，答案又是摆线。
:::

## 后续内容

本课结束了导数这门课程。参数方程在[[mechanics/variable-acceleration]]中再次出现，那里运动物体的位置是用时间表示的向量，对每个分量求导就得到速度。隐函数求导是走向大学里偏导数的第一步，而相关变化率引向[[integration/differential-equations]]中的微分方程，那里已知的是变化率，要求的是量本身。

::: summary
- 参数曲线$x = f(t)$，$y = g(t)$的斜率为$\dfrac{dy}{dx} = \dfrac{dy/dt}{dx/dt}$，它是$t$的函数；代入该点对应的$t$值。
- 在$\dfrac{dx}{dt} = 0$且$\dfrac{dy}{dt} \ne 0$的地方切线竖直；两者都为零的地方可能有尖点。
- 隐函数求导：对每一项关于$x$求导；$\dfrac{d}{dx}f(y) = f'(y)\dfrac{dy}{dx}$，对$xy$这样的项用积的求导法则。
- 把含$\dfrac{dy}{dx}$的项合并，提取公因式，再相除；结果可能同时含$x$和$y$。
- 相关变化率：$\dfrac{dA}{dt} = \dfrac{dA}{dr}\times\dfrac{dr}{dt}$。找出已知的变化率、所求的变化率以及联系各量的公式。
- 由方程（如勾股定理）联系的量，可以对时间隐式求导。
:::

## 习题

::: exercise 用参数方程表示的抛物线 {level=1 check="4"}
一条曲线由$x = 2t$，$y = t^2 - 3$给出。用$t$表示$\dfrac{dy}{dx}$，并求$t = 4$时它的值。
::: solution
$\dfrac{dx}{dt} = 2$，$\dfrac{dy}{dt} = 2t$，所以$\dfrac{dy}{dx} = \dfrac{2t}{2} = t$，当$t = 4$时等于$4$。
:::
:::

::: exercise 一个圆 {level=1 check="-2/3"}
用隐函数求导法求$x^2 + y^2 = 13$在点$(2, 3)$处的斜率。
::: solution
$2x + 2y\dfrac{dy}{dx} = 0$，所以在$(2, 3)$处$\dfrac{dy}{dx} = -\dfrac{x}{y} = -\dfrac23$。
:::
:::

::: exercise 变大的正方形 {level=1 check="2"}
一个正方形的边长以$0.2$ cm/s的速度增大。当边长为$5$ cm时，它的面积增大得有多快？答案以cm²/s为单位。
::: solution
$A = s^2$，所以在$s = 5$处$\dfrac{dA}{ds} = 2s = 10$，$\dfrac{dA}{dt} = 10 \times 0.2 = 2$ cm²/s。
:::
:::

::: exercise 一条三角函数曲线 {level=2 check="-2"}
一条曲线的参数方程为$x = \cos t$，$y = \sin 2t$。求$t = \dfrac{\pi}{6}$的点处的斜率。
::: solution
$\dfrac{dx}{dt} = -\sin t$，$\dfrac{dy}{dt} = 2\cos 2t$。在$t = \dfrac\pi6$处：$\dfrac{dx}{dt} = -\dfrac12$，$\dfrac{dy}{dt} = 2\cos\dfrac\pi3 = 1$。所以$\dfrac{dy}{dx} = \dfrac{1}{-1/2} = -2$。
:::
:::

::: exercise 含积的隐函数 {level=2 check="-1/2"}
求曲线$x^2y + y^3 = 10$在点$(3, 1)$处的斜率。
::: solution
求导，对$x^2y$用积的求导法则：$2xy + x^2\dfrac{dy}{dx} + 3y^2\dfrac{dy}{dx} = 0$，所以$\dfrac{dy}{dx} = -\dfrac{2xy}{x^2 + 3y^2}$。在$(3, 1)$处它等于$-\dfrac{6}{9 + 3} = -\dfrac12$。
:::
:::

::: exercise 向圆锥中注水 {level=2 check="5/(2*pi)"}
以$10$ cm³/s的速度向一个顶点朝下竖立的圆锥中注水。当水深为$h$ cm时，水面的半径为$\tfrac12h$ cm。求$h = 4$时水深增加的速率。
::: hint
把水的体积只用$h$表示。
:::
::: solution
$V = \tfrac13\pi r^2h = \tfrac13\pi\left(\tfrac12h\right)^2h = \dfrac{\pi h^3}{12}$，所以在$h = 4$处$\dfrac{dV}{dh} = \dfrac{\pi h^2}{4} = 4\pi$。于是$\dfrac{dh}{dt} = \dfrac{dV/dt}{dV/dh} = \dfrac{10}{4\pi} = \dfrac{5}{2\pi} \approx 0.796$ cm/s。
:::
:::

::: exercise 乔装的双曲线 {level=3 check="5/3"}
一条曲线由$x = t + \dfrac1t$，$y = t - \dfrac1t$（$t > 0$）给出。证明它的普通方程是$x^2 - y^2 = 4$，并用两种方法求$t = 2$的点处的斜率：用参数方程求导和用隐函数求导。
::: solution
$x^2 - y^2 = (x - y)(x + y) = \dfrac2t \cdot 2t = 4$。

用参数方程：在$t = 2$处，$\dfrac{dx}{dt} = 1 - \dfrac1{t^2} = \dfrac34$，$\dfrac{dy}{dt} = 1 + \dfrac1{t^2} = \dfrac54$，所以$\dfrac{dy}{dx} = \dfrac53$。

用隐函数：$2x - 2y\dfrac{dy}{dx} = 0$，所以$\dfrac{dy}{dx} = \dfrac{x}{y}$。当$t = 2$时，$x = \dfrac52$，$y = \dfrac32$，又得到$\dfrac{5/2}{3/2} = \dfrac53$。
:::
:::

::: exercise 用隐函数求导法求指数函数的导数 {level=3}
设$a > 0$，$y = a^x$。对两边取自然对数，再隐式求导，证明$\dfrac{dy}{dx} = a^x\ln a$。
::: hint
$\ln y = x\ln a$，而$\ln a$是常数。
:::
::: solution
取对数得$\ln y = x\ln a$。两边对$x$求导，左边用[[#eq-implicit]]（取$f = \ln$）：

$$
\frac1y\frac{dy}{dx} = \ln a \quad\Longrightarrow\quad \frac{dy}{dx} = y\ln a = a^x\ln a.
$$

这与[[differentiation/exponentials-and-trig#thm-ax]]一致。对于变量出现在指数上的任何函数，如$x^x$，先取对数是一种很有用的方法。
:::
:::

::: exercise 水平切线 {level=3 check="sqrt(21)/3"}
求曲线$x^2 + xy + y^2 = 7$上切线水平的点。答案给出其中为正的横坐标。
::: hint
水平切线要求$\dfrac{dy}{dx} = 0$，所以你求出的$\dfrac{dy}{dx}$表达式的分子必须为零。然后利用曲线的方程。
:::
::: solution
求导：$2x + x\dfrac{dy}{dx} + y + 2y\dfrac{dy}{dx} = 0$，所以$\dfrac{dy}{dx} = -\dfrac{2x + y}{x + 2y}$。当$y = -2x$时它为零（此时$x + 2y = -3x \ne 0$，除非$x = 0$，而$y = 0$时$x = 0$不在曲线上）。代入曲线方程：

$$
x^2 - 2x^2 + 4x^2 = 3x^2 = 7 \quad\Longrightarrow\quad x = \pm\sqrt{\tfrac73} = \pm\frac{\sqrt{21}}{3}.
$$

这两个点是$\left(\dfrac{\sqrt{21}}{3}, -\dfrac{2\sqrt{21}}{3}\right)$和$\left(-\dfrac{\sqrt{21}}{3}, \dfrac{2\sqrt{21}}{3}\right)$，即这个椭圆的最低点和最高点。为正的横坐标是$\dfrac{\sqrt{21}}{3} \approx 1.53$。
:::
:::
