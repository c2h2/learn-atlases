摩天轮上的座舱向上升，越过最高点，向下降，经过最低点，又向上升，周而复始。如果画出它的高度随时间变化的图象，就得到一条每转一圈重复一次的光滑的波。潮汐、声音、交流电和一年中白昼的长短，都形成同一类波。它的数学名称是**正弦曲线**。

但到目前为止，$\sin\theta$只对直角三角形中$0^\circ$到$90^\circ$之间的角有定义。摩天轮会转过$200^\circ$、$360^\circ$、$1000^\circ$。这一课我们借助半径为$1$的圆，对**每个**角定义正弦、余弦和正切，并研究它们的图象：形状、对称性，以及如何伸缩和平移它们。

## 任意角

像[[angles-and-shapes/coordinates]]中那样，把角放在坐标系的原点。它的始边沿$x$轴正半轴，终边绕原点旋转。

::: definition 任意角 {#def-any-angle}
角$\theta$从$x$轴正半轴量起，**逆时针**旋转形成正角，**顺时针**旋转形成负角。旋转一周是$360^\circ$，像$400^\circ$这样的角表示旋转一周后再转$40^\circ$。四个**象限**按逆时针方向编号：第一象限内是$0^\circ$到$90^\circ$之间的角，第二象限是$90^\circ$到$180^\circ$之间，第三象限是$180^\circ$到$270^\circ$之间，第四象限是$270^\circ$到$360^\circ$之间。
:::

## 单位圆

圆心在原点、半径为$1$的圆叫做**单位圆**。终边旋转时，与单位圆交于一点$P$。

::: definition 任意角的正弦、余弦和正切 {#def-unit-circle}
对任意角$\theta$，设$P$是$\theta$的终边与单位圆的交点。那么

$$
\cos\theta = P \text{ 的横坐标}, \qquad \sin\theta = P \text{ 的纵坐标},
$$

所以$P = (\cos\theta, \sin\theta)$。正切是$\tan\theta = \dfrac{\sin\theta}{\cos\theta}$，它是直线$OP$的斜率；当$\cos\theta = 0$时，即$\theta = 90^\circ, 270^\circ$以及与它们相差$180^\circ$的整数倍的每个角，正切不存在。
:::

::: theorem 新定义与原定义一致 {#thm-agrees}
对锐角$\theta$，由[[#def-unit-circle]]给出的$\sin\theta$、$\cos\theta$、$\tan\theta$的值，与[[trigonometry/right-angled-triangles]]中由锐角三角函数（SOHCAHTOA）给出的值相同。
:::

::: proof
设$0^\circ < \theta < 90^\circ$，$P = (x, y)$在单位圆上，位于第一象限。从$P$向$x$轴作垂线，垂足为$N = (x, 0)$。三角形$ONP$在$N$处是直角，$O$处的角为$\theta$，斜边$OP = 1$，邻边$ON = x$，对边$NP = y$。由锐角三角函数的定义，$\sin\theta = \dfrac{y}{1} = y$，$\cos\theta = \dfrac{x}{1} = x$，$\tan\theta = \dfrac{y}{x}$——恰好是新定义给出的值。
:::

所以我们以前做的一切都没有丢失，只是被推广了。点$P$总在单位圆上，所以$x^2 + y^2 = 1$，这给出对每个角都成立的恒等式$\cos^2\theta + \sin^2\theta = 1$；它是[[trigonometry/trig-identities]]的主题。它还说明总有$-1 \le \sin\theta \le 1$和$-1 \le \cos\theta \le 1$。

::: widget unitcircle
angle: 5pi/6
show: all
caption: 拖动点绕圆转动。它的高度是$\sin\theta$，水平位置是$\cos\theta$；圆旁边的图象随着它的转动画出。注意每个值在哪里为正、在哪里为负，以及转一整圈后一切都重复。（图中的角用弧度度量：$\pi$表示$180^\circ$，所以起始角$\frac{5\pi}{6}$是$150^\circ$。）
:::

### 四个象限中的符号

各象限中$x$和$y$的符号给出余弦和正弦的符号；二者同号时正切为正。

| 象限 | 角 | $\sin$ | $\cos$ | $\tan$ |
|---|---|---|---|---|
| 第一象限 | $0^\circ$到$90^\circ$ | $+$ | $+$ | $+$ |
| 第二象限 | $90^\circ$到$180^\circ$ | $+$ | $-$ | $-$ |
| 第三象限 | $180^\circ$到$270^\circ$ | $-$ | $-$ | $+$ |
| 第四象限 | $270^\circ$到$360^\circ$ | $-$ | $+$ | $-$ |

中国学生常用口诀“一全正，二正弦，三正切，四余弦”来记：第一象限全为正，第二象限只有正弦为正，第三象限只有正切为正，第四象限只有余弦为正（英语国家的学生从第四象限开始逆时针读出**CAST**：**C**os, **A**ll, **S**in, **T**an）。很多学生在解题前先画一个小图，把四个象限中为正的函数写进去。这个图还说明如何求**参考角**，即终边与$x$轴所成的锐角：对$0^\circ$到$360^\circ$之间的角$\theta$，在第一象限它就是$\theta$本身，在第二象限是$180^\circ - \theta$，在第三象限是$\theta - 180^\circ$，在第四象限是$360^\circ - \theta$。参考角总是量到$x$轴，绝不量到$y$轴。$\theta$的正弦、余弦和正切与参考角的相应值相同，至多差一个符号。

## 单位圆的对称性

单位圆有多种对称性，每种对称性都给出一个公式。所有这些公式都可以在上面的图中验证。

::: theorem 诱导公式 {#thm-related}
对每个角$\theta$：

$$
\begin{aligned}
\sin(180^\circ - \theta) &= \sin\theta, & \cos(180^\circ - \theta) &= -\cos\theta, \\
\sin(180^\circ + \theta) &= -\sin\theta, & \cos(180^\circ + \theta) &= -\cos\theta, \\
\sin(-\theta) &= -\sin\theta, & \cos(-\theta) &= \cos\theta, \\
\sin(\theta + 360^\circ) &= \sin\theta, & \cos(\theta + 360^\circ) &= \cos\theta,
\end{aligned}
$$

并且在$\tan\theta$有定义的地方，$\tan(\theta + 180^\circ) = \tan\theta$，$\tan(-\theta) = -\tan\theta$。
:::

::: proof
设$P = (\cos\theta, \sin\theta)$是$\theta$对应的点。

- **关于$y$轴的轴对称**把$P$变为$(-\cos\theta, \sin\theta)$，并把$\theta$的终边变为$180^\circ - \theta$的终边（它与$x$轴负半轴所成的角仍是$\theta$）。所以$180^\circ - \theta$对应的点是$(-\cos\theta, \sin\theta)$，这给出第一行。
- **绕原点旋转半周**把$P$变为$(-\cos\theta, -\sin\theta)$，并使角增加$180^\circ$。这给出第二行。
- **关于$x$轴的轴对称**把$P$变为$(\cos\theta, -\sin\theta)$，并把$\theta$变为$-\theta$。这给出第三行。
- **旋转一周**使$P$回到自身，这给出第四行。

对于正切，相除即可：$\tan(\theta + 180^\circ) = \dfrac{-\sin\theta}{-\cos\theta} = \tan\theta$，$\tan(-\theta) = \dfrac{-\sin\theta}{\cos\theta} = -\tan\theta$。
:::

利用这些公式和[[trigonometry/exact-values]]中的特殊角的三角函数值，可以求出许多角的正弦、余弦和正切的准确值。方法是：求出**参考角**（终边与$x$轴所成的锐角），取这个锐角的值，再根据象限确定符号。

::: example 较大角的准确值 {#ex-exact}
求下列各值的准确值：(a) $\sin 150^\circ$；(b) $\cos 240^\circ$；(c) $\tan 315^\circ$；(d) $\sin(-60^\circ)$；(e) $\cos 495^\circ$。
::: solution
(a) $150^\circ$在第二象限，参考角是$30^\circ$；正弦在那里为正。$\sin 150^\circ = \sin 30^\circ = \dfrac12$。

(b) $240^\circ = 180^\circ + 60^\circ$，在第三象限，余弦在那里为负。$\cos 240^\circ = -\cos 60^\circ = -\dfrac12$。

(c) $315^\circ = 360^\circ - 45^\circ$，在第四象限，正切在那里为负。$\tan 315^\circ = -\tan 45^\circ = -1$。

(d) $\sin(-60^\circ) = -\sin 60^\circ = -\dfrac{\sqrt3}{2}$。

(e) $495^\circ = 360^\circ + 135^\circ$，所以$\cos 495^\circ = \cos 135^\circ$。它在第二象限，参考角$45^\circ$，余弦为负：$\cos 495^\circ = -\dfrac{\sqrt2}{2}$。
:::
:::

::: quiz
下面哪一个等于$\sin 200^\circ$？
- [ ] $\sin 20^\circ$
- [x] $-\sin 20^\circ$
- [ ] $\cos 20^\circ$
- [ ] $\sin 160^\circ$
::: solution
$200^\circ = 180^\circ + 20^\circ$在第三象限，参考角是$20^\circ$，正弦在那里为负。所以$\sin 200^\circ = -\sin 20^\circ \approx -0.342$。（$\sin 160^\circ = \sin 20^\circ$是正的，$\cos 20^\circ$则完全是另一个数。）
:::
:::

## 图象

以角为横坐标、$P$的高度为纵坐标作图，得到$y = \sin x$的图象；以$P$的水平位置为纵坐标作图，得到$y = \cos x$的图象。

::: definition 周期函数、周期和振幅 {#def-period}
如果对每个$x$都有$f(x + p) = f(x)$，并且$p$是具有这个性质的最小正数，那么函数$f$叫做**周期函数**，$p > 0$叫做它的**最小正周期**（简称**周期**）。对于在最大值$M$和最小值$m$之间振荡的波，**振幅**是二者距离的一半，即$\dfrac{M - m}{2}$。
:::

由[[#thm-related]]和单位圆：

- $y = \sin x$的周期是$360^\circ$，振幅是$1$，值域是$-1 \le y \le 1$。它在$0^\circ, 180^\circ, 360^\circ, \ldots$处为$0$，在$90^\circ + 360^\circ k$处取最大值$1$，在$270^\circ + 360^\circ k$处取最小值$-1$，其中$k$为整数。由于$\sin(-x) = -\sin x$，它的图象关于原点成中心对称。
- $y = \cos x$的形状、周期、振幅和值域都相同，但位置平移了：它的最大值点在$0^\circ, 360^\circ, \ldots$处，零点在$90^\circ, 270^\circ, \ldots$处。由于$\cos(-x) = \cos x$，它的图象关于$y$轴对称。事实上$\cos x = \sin(x + 90^\circ)$：余弦曲线就是把正弦曲线向左平移$90^\circ$。
- $y = \tan x$的周期是$180^\circ$，能取到每个实数值。它在$0^\circ, 180^\circ, \ldots$处为$0$，在$\cos x = 0$的$x = 90^\circ, 270^\circ, \ldots$处有竖直的**渐近线**：当$x$从左侧趋近$90^\circ$时，$\tan x$无限增大。

::: widget plot
f: sin(x*pi/180); cos(x*pi/180); tan(x*pi/180)
x: -360, 360
y: -3, 3
labels: y = \sin x; y = \cos x; y = \tan x
vlines: -270; -90; 90; 270
caption: $-360^\circ \le x \le 360^\circ$时$\sin x$、$\cos x$和$\tan x$的图象，$\tan x$的渐近线用虚线表示。找出正弦曲线和余弦曲线在$x = 45^\circ$处的交点：在那里$\tan x = 1$。
:::

::: intuition 正切就是斜率
由于$\tan\theta = \dfrac{\sin\theta}{\cos\theta} = \dfrac{y}{x}$，正切是终边$OP$的斜率。让终边从$0^\circ$向$90^\circ$转动：它越来越陡，竖直时斜率不存在——那就是渐近线。刚过$90^\circ$，终边向另一个方向陡峭地倾斜，所以$\tan\theta$是一个绝对值很大的负数。转过半周后，终边与原来在同一条直线上，只是方向相反，斜率相同：这就是正切每隔$180^\circ$而不是$360^\circ$重复一次的原因。“正切”这个名字也有几何来源：$\tan\theta$是在单位圆的切线$x = 1$上截得的长度。
:::

::: warning 图象是曲线，不是折线
画正弦曲线时，波峰和波谷要画成圆滑的，与轴相交处最陡。用线段连接点$(0, 0)$、$(90, 1)$、$(180, 0)$得到的折线，在标出的点之间是错的：例如$\sin 30^\circ = 0.5$，而折线会给出$\tfrac13$。在坐标轴上标出关键值（零点、最大值、最小值和渐近线），再过这些点画一条光滑的曲线。
:::

## 伸缩与平移

[[functions-and-graphs/transformations-of-graphs]]中的图象变换，能把基本曲线变成任意高度、宽度和位置的波。

::: theorem 振幅、周期和中心线 {#thm-transform}
对常数$a \ne 0$、$b > 0$和$c$，

$$
y = a\sin(bx) + c
$$

的图象是一个振幅为$\lvert a\rvert$、周期为$\dfrac{360^\circ}{b}$、**中心线**为$y = c$的波；它的值域是$c - \lvert a\rvert \le y \le c + \lvert a\rvert$。对$y = a\cos(bx) + c$也同样成立。
:::

::: proof
当$x$增加$\dfrac{360^\circ}{b}$时，$bx$增加$360^\circ$，所以$\sin(bx)$重复；而更小的正增量都不行，因为$\sin$的周期是$360^\circ$。所以周期是$\dfrac{360^\circ}{b}$。$\sin(bx)$的值取遍$-1$到$1$的区间；乘以$a$后，值从$-\lvert a\rvert$到$\lvert a\rvert$；加上$c$后，移到从$c - \lvert a\rvert$到$c + \lvert a\rvert$的区间。这个区间宽度的一半是$\lvert a\rvert$，中点是$c$。
:::

::: widget plot
f: a*sin(b*x*pi/180) + c; sin(x*pi/180)
x: 0, 360
y: -5, 5
sliders: a=2:-4:4:0.5; b=2:0.5:4:0.5; c=1:-2:2:0.5
labels: y = a\sin(bx) + c; y = \sin x
caption: 波$y = a\sin(bx) + c$与$y = \sin x$的对比，$x$以度为单位。改变$a$使它竖直方向伸缩（$a$为负时上下翻转），改变$b$使它水平方向压缩，改变$c$使它上下移动。检验周期总是$360^\circ \div b$。
:::

::: example 描述一个波 {#ex-describe}
对$y = 3\sin 2x + 1$，写出振幅、周期和值域，并求$x > 0$时第一个最大值点的坐标。
::: solution
由[[#thm-transform]]，$a = 3$，$b = 2$，$c = 1$：振幅$3$，周期$\dfrac{360^\circ}{2} = 180^\circ$，值域$-2 \le y \le 4$。

当$\sin 2x = 1$，即$2x = 90^\circ$时取最大值，所以$x = 45^\circ$。第一个最大值点是$(45^\circ, 4)$。
:::
:::

还有两种变换使图景完整。把$x$换成$x - d$，图象向**右**平移$d$个单位，所以$y = \sin(x - 30^\circ)$是正弦曲线向右平移$30^\circ$；在波的语言中，这种水平平移叫做**相位平移**（相移）。$a$为负时，波关于它的中心线翻折，所以$y = -\cos x$从最小值而不是最大值开始。

::: example 平移后的余弦曲线 {#ex-shift}
画出$0^\circ \le x \le 360^\circ$时$y = 2\cos(x + 60^\circ)$的草图，标出它与坐标轴交点的坐标以及最大值点和最小值点的坐标。
::: solution
这个图象是把$y = \cos x$向**左**平移$60^\circ$，再在竖直方向伸长为原来的$2$倍：振幅$2$，周期$360^\circ$，中心线$y = 0$。

- $y$轴：$x = 0$时，$y = 2\cos 60^\circ = 1$，所以曲线与$y$轴交于$(0, 1)$。
- $x$轴：当$x + 60^\circ = 90^\circ$或$270^\circ$时$\cos(x + 60^\circ) = 0$，所以交点是$(30^\circ, 0)$和$(210^\circ, 0)$。
- 最小值：当$x + 60^\circ = 180^\circ$时$\cos(x + 60^\circ) = -1$，最小值点是$(120^\circ, -2)$。
- 最大值：当$x + 60^\circ = 360^\circ$时$\cos(x + 60^\circ) = 1$，最大值点是$(300^\circ, 2)$。

曲线从$(0, 1)$出发，经过$(30^\circ, 0)$下降到最小值，再经过$(210^\circ, 0)$上升到最大值，最后在$(360^\circ, 1)$结束，高度与出发时相同，因为$360^\circ$恰好是一个周期。
:::
:::

::: example 摩天轮 {#ex-ferris}
摩天轮的一个座舱从最低点出发$t$分钟后的高度（单位：米）可以用$h = 11 - 10\cos(12t)^\circ$来建模。求：(a) 摩天轮的直径和轮轴的高度；(b) 转一圈需要多长时间；(c) $5$分钟后的高度；(d) 最大高度以及第一次达到它的时刻。
::: solution
(a) 振幅是$10$，所以半径是$10$ m，直径是$20$ m。中心线是$h = 11$，所以轮轴离地面$11$ m。

(b) 周期是$\dfrac{360^\circ}{12} = 30$分钟。

(c) $h = 11 - 10\cos 60^\circ = 11 - 10 \times \dfrac12 = 6$ m。

(d) 最大高度是$11 + 10 = 21$ m，此时$\cos(12t)^\circ = -1$，即$12t = 180$，所以$t = 15$分钟——从最低点出发后转了半圈，理应如此。
:::
:::

::: example 正弦相同的两个角 {#ex-two-solutions}
利用$y = \sin x$的图象，求满足$0^\circ \le x \le 360^\circ$且$\sin x = \dfrac12$的所有角$x$。
::: solution
由特殊角的三角函数值，一个解是$x = 30^\circ$。正弦曲线在$0^\circ$到$180^\circ$之间关于$x = 90^\circ$对称，所以第二个解是$180^\circ - 30^\circ = 150^\circ$。在$180^\circ$到$360^\circ$之间正弦为负，所以没有别的解了。解是$30^\circ$和$150^\circ$。一般地解这类方程，是[[trigonometry/trig-equations]]的主题。
:::
:::

::: application 自然界中的波
港口的潮高、市电的电压（在英国每秒完成$50$个周期，中国也是$50$赫兹）以及一年中日出的时刻，都可以用形如$a\sin(bx) + c$的曲线来建模。振幅度量振荡的大小，周期是完成一个循环所需的时间，中心线是平均水平。
:::

::: quiz
$x$以度为单位时，$y = 4\cos 3x$的周期是多少？
- [ ] $360^\circ$
- [x] $120^\circ$
- [ ] $1080^\circ$
- [ ] $90^\circ$
::: solution
周期是$\dfrac{360^\circ}{3} = 120^\circ$。$4$改变的是振幅，不是周期。
:::
:::

::: history
一千多年来，正弦和弦都是特定圆中的长度，天文学家的表格对某个很大的半径（例如$60$或$3438$个单位）给出它们的值，以避免分数。欧拉（Leonhard Euler）的《无穷分析引论》（*Introductio in analysin infinitorum*，1748年）把正弦和余弦看作一个数的函数，在半径为$1$的圆——也就是这一课的单位圆——上度量，正是这种观点使它们成为研究波动和振动的核心。
:::

## 后续内容

这一课的图象中，角以度为单位。在[[trigonometry/radians]]中，同样的曲线用弧度来度量角，这是微积分中使用的度量方式。[[#thm-related]]中的对称性，恰好是在[[trigonometry/trig-equations]]中求$\sin x = 0.3$这类方程所有解所需要的；[[trigonometry/addition-formulae]]则说明，把周期相同的正弦波和余弦波相加，得到的还是一个正弦波。

::: summary
- 角从$x$轴正半轴起按逆时针方向度量；负角按顺时针方向。
- 在单位圆上，$\theta$对应的点是$(\cos\theta, \sin\theta)$，$\tan\theta = \dfrac{\sin\theta}{\cos\theta}$；对锐角，这与锐角三角函数的定义一致。
- “一全正，二正弦，三正切，四余弦”（CAST）：四个象限中分别为正的函数。
- $\sin(180^\circ - \theta) = \sin\theta$，$\cos(-\theta) = \cos\theta$，$\sin(-\theta) = -\sin\theta$，等等：用参考角和象限的符号。
- $\sin x$和$\cos x$的周期是$360^\circ$，值域是$[-1, 1]$；$\tan x$的周期是$180^\circ$，渐近线在$90^\circ + 180^\circ k$处。
- $y = a\sin(bx) + c$的振幅是$\lvert a\rvert$，周期是$\dfrac{360^\circ}{b}$，中心线是$y = c$。
:::

## 习题

::: exercise 第二象限的余弦 {level=1 check="-1/2"}
求$\cos 120^\circ$的准确值。
::: solution
$120^\circ = 180^\circ - 60^\circ$，在第二象限，余弦在那里为负，所以$\cos 120^\circ = -\cos 60^\circ = -\dfrac12$。
:::
:::

::: exercise 第三象限的正弦 {level=1 check="-sqrt(2)/2"}
求$\sin 225^\circ$的准确值。
::: solution
$225^\circ = 180^\circ + 45^\circ$，在第三象限，正弦在那里为负，所以$\sin 225^\circ = -\sin 45^\circ = -\dfrac{\sqrt2}{2}$。
:::
:::

::: exercise 第四象限的正切 {level=1 check="-sqrt(3)"}
求$\tan 300^\circ$的准确值。
::: solution
$300^\circ = 360^\circ - 60^\circ$，在第四象限，正切在那里为负，所以$\tan 300^\circ = -\tan 60^\circ = -\sqrt3$。
:::
:::

::: exercise 求周期 {level=2 check="72"}
求$y = 2\sin 5x - 3$的周期（以度为单位）。
::: solution
由[[#thm-transform]]，周期是$\dfrac{360^\circ}{5} = 72^\circ$。
:::
:::

::: exercise 最大值 {level=2 check="7"}
求$y = 5 - 2\sin x$的最大值，以及在$0^\circ$到$360^\circ$之间取得最大值的角$x$。
::: solution
当$\sin x$最小，即$\sin x = -1$时，$y$最大，此时$x = 270^\circ$。最大值是$5 - 2 \times (-1) = 7$。
:::
:::

::: exercise 钝角 {level=2 check="-0.8"}
角$\theta$是钝角，$\sin\theta = 0.6$。求$\cos\theta$。
::: hint
点$(\cos\theta, \sin\theta)$在单位圆$x^2 + y^2 = 1$上。
:::
::: solution
$\cos^2\theta + \sin^2\theta = 1$，所以$\cos^2\theta = 1 - 0.36 = 0.64$，$\cos\theta = \pm 0.8$。钝角在第二象限，余弦在那里为负，所以$\cos\theta = -0.8$。
:::
:::

::: exercise 潮汐 {level=3 check="4"}
午夜后$t$小时港口的水深（单位：米）可以用$d = 5 + 3\sin(30t)^\circ$（$0 \le t \le 12$）来建模。在这段时间内，水深超过$6.5$ m的时间共有几小时？
::: hint
解$\sin(30t)^\circ = 0.5$，并利用正弦曲线的对称性。
:::
::: solution
$d > 6.5$即$3\sin(30t)^\circ > 1.5$，也就是$\sin(30t)^\circ > 0.5$。当$0 \le t \le 12$时，角$30t$从$0^\circ$变到$360^\circ$。由[[#ex-two-solutions]]和图象的形状，正弦大于$\dfrac12$当且仅当$30^\circ < 30t < 150^\circ$。所以$1 < t < 5$：从凌晨1点到5点，水深超过$6.5$ m，共$4$小时。
:::
:::

::: exercise 旋转四分之一周 {level=3}
利用单位圆证明：对每个角$\theta$，$\sin(\theta + 90^\circ) = \cos\theta$，$\cos(\theta + 90^\circ) = -\sin\theta$。
::: hint
绕原点逆时针旋转四分之一周，把点$(x, y)$变为$(-y, x)$。
:::
::: solution
绕原点逆时针旋转$90^\circ$把单位圆变为它自身，使每个角增加$90^\circ$，并把$(x, y)$变为$(-y, x)$（用$(1, 0) \mapsto (0, 1)$和$(0, 1) \mapsto (-1, 0)$检验）。所以它把$\theta$对应的点$(\cos\theta, \sin\theta)$变为$\theta + 90^\circ$对应的点，因此后者是$(-\sin\theta, \cos\theta)$。比较坐标，$\cos(\theta + 90^\circ) = -\sin\theta$，$\sin(\theta + 90^\circ) = \cos\theta$。第二个等式说明余弦曲线是正弦曲线向左平移$90^\circ$。
:::
:::

::: exercise 由图象定参数 {level=3 check="5"}
一个形如$y = a\cos(bx) + c$（$a > 0$，$b > 0$）的波在$x = 0^\circ$处取最大值$8$，下一个最小值$-2$在$x = 60^\circ$处。求$a$、$b$和$c$，并写出$a$的值。
::: solution
振幅是$a = \dfrac{8 - (-2)}{2} = 5$，中心线是$c = \dfrac{8 + (-2)}{2} = 3$。从最大值到下一个最小值是半个周期，所以周期是$120^\circ$，$b = \dfrac{360^\circ}{120^\circ} = 3$。这个波是$y = 5\cos 3x + 3$；检验：$x = 0^\circ$时，$y = 5 + 3 = 8$；$x = 60^\circ$时，$y = 5\cos 180^\circ + 3 = -2$。所求的值是$a = 5$。
:::
:::
