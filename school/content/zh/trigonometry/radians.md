为什么一周角是$360^\circ$？这个数可以追溯到古巴比伦的天文学家，他们用六十进制计数；它很方便，因为$360$的因数很多。但它与圆本身毫无关系。如果让圆自己选择角的单位，就得到**弧度**，许多公式会变得更简单：弧长就是半径乘以角，而对于很小的角，$\sin\theta$几乎恰好等于$\theta$。

弧度是高中数学、物理以及整个微积分中角的标准单位。这一课给出弧度的定义，在弧度和度之间换算，用弧度计算圆的弧和扇形，最后讲小角近似，这是走向正弦和余弦的微积分的第一步。

## 什么是弧度

::: definition 弧度 {#def-radian}
长度等于半径的弧所对的圆心角叫做**1弧度**的角（1 rad）。更一般地，在半径为$r$的圆中，如果一个圆心角所对的弧长为$r\theta$，那么这个角的大小是$\theta$弧度。用弧度作单位来度量角的制度叫做**弧度制**。
:::

由于所有的圆都相似（一个是另一个的放大，放大使弧长和半径乘以同一个倍数），所对弧长等于半径的圆心角在每个圆中都相同，所以这个定义与所画的圆无关。1弧度比$60^\circ$略小一点：弧比弦稍长一些，而弦等于半径时恰好组成一个等边三角形。

::: widget unitcircle
angle: 1
show: sin
caption: 角从$1$弧度开始：在半径为$1$的圆上，从$x$轴到这个点的弧长恰好是$1$，即半径的长。把点拖到半周：这时弧长是周长的一半$\pi$，所以半周是$\pi$弧度。
:::

::: theorem 弧度与度的换算 {#thm-convert}
$$
\pi \text{ rad} = 180^\circ.
$$

所以把度化为弧度要乘以$\dfrac{\pi}{180}$，把弧度化为度要乘以$\dfrac{180}{\pi}$。特别地，$1 \text{ rad} = \dfrac{180^\circ}{\pi} \approx 57.3^\circ$。
:::

::: proof
在半径为$r$的圆中，一周角所对的是整个圆周，长$2\pi r$。由[[#def-radian]]，它的弧度数$\theta$满足$r\theta = 2\pi r$，所以$\theta = 2\pi$。一周角也是$360^\circ$，所以$2\pi \text{ rad} = 360^\circ$，取一半，$\pi \text{ rad} = 180^\circ$。相除就得到换算系数。
:::

常用的角最好记成$\pi$的分数倍：

| 度 | $30^\circ$ | $45^\circ$ | $60^\circ$ | $90^\circ$ | $120^\circ$ | $135^\circ$ | $150^\circ$ | $180^\circ$ | $270^\circ$ | $360^\circ$ |
|---|---|---|---|---|---|---|---|---|---|---|
| 弧度 | $\dfrac{\pi}{6}$ | $\dfrac{\pi}{4}$ | $\dfrac{\pi}{3}$ | $\dfrac{\pi}{2}$ | $\dfrac{2\pi}{3}$ | $\dfrac{3\pi}{4}$ | $\dfrac{5\pi}{6}$ | $\pi$ | $\dfrac{3\pi}{2}$ | $2\pi$ |

角不带度的符号时，就是以弧度为单位：$\sin 2$表示$2$弧度的正弦，约为$0.909$，而$\sin 2^\circ \approx 0.0349$。[[trigonometry/trig-graphs]]中的所有结论，把$180^\circ$换成$\pi$后都仍然成立：例如$\sin(\pi - \theta) = \sin\theta$，$\sin\dfrac{\pi}{6} = \dfrac12$。

::: quiz
1弧度大约是多少度？
- [ ] $1^\circ$
- [ ] $3.14^\circ$
- [x] $57.3^\circ$
- [ ] $180^\circ$
::: solution
$1 \text{ rad} = \dfrac{180^\circ}{\pi} \approx 57.3^\circ$。1弧度是一个相当大的角：略小于$60^\circ$，一周角中有$6$个多一点（$2\pi \approx 6.28$）。
:::
:::

::: example 换算 {#ex-convert}
(a) 把$150^\circ$和$225^\circ$化为弧度，写成$\pi$的倍数。(b) 把$2.4$弧度化为度。(c) 求$\cos\dfrac{5\pi}{4}$的准确值。
::: solution
(a) $150 \times \dfrac{\pi}{180} = \dfrac{5\pi}{6}$，$225 \times \dfrac{\pi}{180} = \dfrac{5\pi}{4}$。

(b) $2.4 \times \dfrac{180}{\pi} = 137.5^\circ$（精确到$0.1^\circ$）。

(c) $\dfrac{5\pi}{4} = \pi + \dfrac{\pi}{4}$，即$225^\circ$，在第三象限，余弦在那里为负。所以$\cos\dfrac{5\pi}{4} = -\cos\dfrac{\pi}{4} = -\dfrac{\sqrt2}{2}$。
:::
:::

::: warning 计算器的模式
处于角度制模式的计算器会给出$\sin(\pi/6) = 0.00914\ldots$，因为它把$\pi/6 \approx 0.524$当作度数。如果题目用的是弧度，先切换到弧度制模式（屏幕上显示 R 或 RAD）。一个好习惯：计算$\sin 90$来检查模式；角度制下得$1$，弧度制下得$0.894\ldots$。
:::

## 弧与扇形

**扇形**是两条半径和连接它们的弧所围成的区域，就像一块比萨饼；在[[area-and-volume/circumference-and-area]]中，它的弧长和面积是按整个圆的几分之几求出的。用弧度表示角时，两个公式都变得很简短。

::: theorem 扇形的弧长与面积 {#thm-sector}
在半径为$r$的圆中，圆心角为$\theta$弧度的扇形，

$$
\text{弧长 } s = r\theta \qquad\text{，}\qquad \text{面积 } A = \frac12r^2\theta.
$$ {#eq-sector}
:::

::: proof
弧长公式就是弧度的定义。关于面积：整个圆是圆心角为$2\pi$、面积为$\pi r^2$的扇形。扇形的面积与它的圆心角成正比（角加倍，扇形也加倍），所以圆心角为$\theta$的扇形占整个圆的$\dfrac{\theta}{2\pi}$，

$$
A = \frac{\theta}{2\pi} \times \pi r^2 = \frac12r^2\theta.
$$
:::

与角度制的形式$s = \dfrac{\theta}{360} \times 2\pi r$和$A = \dfrac{\theta}{360} \times \pi r^2$比较：弧度制的形式没有多余的因子$\dfrac{\pi}{180}$。扇形面积公式看起来也像三角形面积$\tfrac12 \times \text{底} \times \text{高}$，以弧$r\theta$为底、半径$r$为高——一个很窄的扇形几乎就是这样的三角形。

::: example 一个扇形 {#ex-sector}
半径为$6$ cm的圆中，一个扇形的圆心角是$1.2$弧度。求它的弧长、周长和面积。
::: solution
由[[#thm-sector]]，$s = 6 \times 1.2 = 7.2$ cm。周长是弧长加上两条半径：$7.2 + 6 + 6 = 19.2$ cm。面积是$\dfrac12 \times 6^2 \times 1.2 = 21.6$ cm²。
:::
:::

::: example 求圆心角 {#ex-find-angle}
半径为$5$ cm的圆中，一个扇形的面积是$30$ cm²。求这个扇形的圆心角（以弧度为单位）和弧长。
::: solution
$\dfrac12 \times 5^2 \times \theta = 30$，所以$12.5\theta = 30$，$\theta = 2.4$弧度。弧长是$5 \times 2.4 = 12$ cm。（用度表示，这个角约为$137.5^\circ$，与[[#ex-convert]]中一样。）
:::
:::

**弓形**是弦和它所对的弧围成的区域。它的面积是扇形面积减去两条半径和弦组成的三角形的面积；这个三角形有两条边为$r$，夹角为$\theta$，所以由[[trigonometry/sine-and-cosine-rules#thm-area]]，它的面积是$\tfrac12r^2\sin\theta$。

::: theorem 弓形的面积 {#thm-segment}
在半径为$r$的圆中，所对圆心角为$\theta$弧度的弦截得的较小的弓形，面积为

$$
\frac12r^2(\theta - \sin\theta).
$$
:::

::: proof
弓形面积$=$扇形面积$-$三角形面积$= \tfrac12r^2\theta - \tfrac12r^2\sin\theta = \tfrac12r^2(\theta - \sin\theta)$。
:::

::: example 一个弓形 {#ex-segment}
半径为$10$ cm的圆中，一条弦所对的圆心角是$\dfrac{\pi}{3}$。求较小弓形面积的准确值，以及保留$3$位有效数字的近似值。
::: solution
由[[#thm-segment]]，

$$
\text{面积} = \frac12 \times 100 \times \left(\frac{\pi}{3} - \sin\frac{\pi}{3}\right) = 50\left(\frac{\pi}{3} - \frac{\sqrt3}{2}\right) = \frac{50\pi}{3} - 25\sqrt3 \approx 9.06 \text{ cm}^2.
$$
:::
:::

::: remark 较大与较小
一条弦把圆分成一个较小的弓形（对着**劣弧**）和一个较大的弓形（对着**优弧**），两条半径把圆分成一个较小的扇形和一个较大的扇形。如果较小扇形的圆心角是$\theta$，较大扇形的圆心角就是$2\pi - \theta$，[[#thm-sector]]的公式对它照样适用：弧长为$r(2\pi - \theta)$，面积为$\tfrac12r^2(2\pi - \theta)$。较大的弓形是整个圆减去较小的弓形，即$\pi r^2 - \tfrac12r^2(\theta - \sin\theta)$。考试的图中常常给其中一个区域涂上阴影，所以计算前要仔细看清指的是哪一个。
:::

::: example 扇形外的区域 {#ex-tangent}
圆的圆心为$O$，半径为$5$ cm。直线$PA$与圆相切于$A$，角$AOP$是$1.2$弧度。直线$OP$与圆交于$B$。求由$PA$、$PB$和弧$AB$围成的区域的周长和面积。
::: solution
切线垂直于过切点的半径，所以三角形$OAP$在$A$处是直角。斜边为$OP$，$O$处的角为$1.2$，

$$
PA = 5\tan 1.2 = 12.86\ldots \text{ cm}, \qquad OP = \frac{5}{\cos 1.2} = 13.79\ldots \text{ cm},
$$

所以$PB = OP - 5 = 8.79\ldots$ cm。弧$AB$长$5 \times 1.2 = 6$ cm。周长是$12.86 + 8.80 + 6 = 27.7$ cm（保留$3$位有效数字）。

这个区域是三角形$OAP$去掉扇形$OAB$：

$$
\text{面积} = \frac12 \times 5 \times 5\tan 1.2 - \frac12 \times 5^2 \times 1.2 = 12.5(\tan 1.2 - 1.2) = 17.2 \text{ cm}^2 \text{（保留3位有效数字）}.
$$

计算器要始终处于弧度制模式：$\tan 1.2$表示$1.2$弧度的正切。
:::
:::

::: quiz
一个扇形的半径是$4$ cm，弧长是$10$ cm。它的面积是多少？
- [ ] $40$ cm²
- [x] $20$ cm²
- [ ] $10$ cm²
- [ ] $80$ cm²
::: solution
圆心角是$\theta = \dfrac{s}{r} = \dfrac{10}{4} = 2.5$弧度，所以面积是$\dfrac12 \times 16 \times 2.5 = 20$ cm²。一般地，$A = \dfrac12r^2\theta = \dfrac12rs$，即半径与弧长之积的一半。
:::
:::

## 弧度制下的图象

$x$以弧度为单位时，$y = \sin x$的图象周期为$2\pi$，零点在$\pi$的整数倍处，最大值点在$\dfrac{\pi}{2} + 2k\pi$处，最小值点在$\dfrac{3\pi}{2} + 2k\pi$处。$y = \tan x$的图象周期为$\pi$，渐近线为$x = \dfrac{\pi}{2} + k\pi$。在[[trigonometry/trig-graphs#thm-transform]]中，$y = a\sin(bx) + c$的周期变为$\dfrac{2\pi}{b}$。

这里偏爱弧度有一个很好的理由。两条坐标轴用相同的单位时，$y = \sin x$的图象恰好以$45^\circ$的角离开原点：它在$0$处的斜率是$1$，在原点附近紧贴着直线$y = x$。如果用度，在同样的比例下，图象会平得像一条水平线。

::: example 弧度制下的波 {#ex-wave}
对$x$以弧度为单位的$y = 2\sin 3x + 1$，求周期、值域以及$x > 0$时的第一个最大值点。
::: solution
周期是$\dfrac{2\pi}{3}$，值域是$-1 \le y \le 3$。第一个最大值点在$3x = \dfrac{\pi}{2}$处，即$\left(\dfrac{\pi}{6}, 3\right)$。图象每隔$\dfrac{2\pi}{3}$重复一次，所以下一个最大值点在$x = \dfrac{\pi}{6} + \dfrac{2\pi}{3} = \dfrac{5\pi}{6}$处。
:::
:::

::: intuition 为什么弧度是自然的
用度表示时，半径为$r$的圆中角$\theta$所对的弧长是$\dfrac{\pi r\theta}{180}$；用弧度表示时是$r\theta$。弧度把角度量为两个长度之比——弧长比半径，所以弧度是一个不带任何单位的纯数——这就是我们可以写$\sin\theta \approx \theta$、把角与单位圆上的长度相比较的原因。以单位速度沿单位圆运动的点，经过时间$t$后恰好转过$t$弧度。凡是把角与距离、速度或面积联系起来的公式，用弧度表示都最简单。
:::

::: widget plot
f: sin(x); x; tan(x)
x: -1.5, 1.5
y: -1.5, 1.5
equal: true
labels: y = \sin x; y = x; y = \tan x
caption: 在$x = 0$（弧度）附近，$\sin x$和$\tan x$的图象都非常接近直线$y = x$。用眼睛放大看$-0.2 \le x \le 0.2$这一段：三者几乎无法区分。这就是小角近似。
:::

## 小角近似

::: theorem 小角近似 {#thm-small}
当$\theta$以弧度为单位且接近$0$时，

$$
\sin\theta \approx \theta, \qquad \tan\theta \approx \theta, \qquad \cos\theta \approx 1 - \frac{\theta^2}{2}.
$$

更确切地说，当$0 < \theta < \dfrac{\pi}{2}$时，$\sin\theta < \theta < \tan\theta$，并且当$\theta$趋近$0$时，这些近似的相对误差越来越小。
:::

::: proof
取$0 < \theta < \dfrac{\pi}{2}$和圆心为$O$的单位圆。设$A = (1, 0)$，$P = (\cos\theta, \sin\theta)$，过$A$的圆的切线与直线$OP$交于$T = (1, \tan\theta)$。三角形$OAP$在扇形$OAP$内，扇形$OAP$又在三角形$OAT$内，所以

$$
\frac12 \times 1 \times \sin\theta < \frac12 \times 1^2 \times \theta < \frac12 \times 1 \times \tan\theta,
$$

即$\sin\theta < \theta < \tan\theta$。把$\sin\theta < \theta$除以$\theta$，把$\theta < \tan\theta = \dfrac{\sin\theta}{\cos\theta}$除以$\theta$并变形，得

$$
\cos\theta < \frac{\sin\theta}{\theta} < 1.
$$

当$\theta \to 0$时，$\cos\theta \to 1$，所以$\dfrac{\sin\theta}{\theta}$被夹向$1$：$\sin\theta \approx \theta$，相对误差趋于$0$。于是$\dfrac{\tan\theta}{\theta} = \dfrac{\sin\theta}{\theta} \cdot \dfrac{1}{\cos\theta}$也趋于$1$。

对于余弦，利用$\sin^2\theta + \cos^2\theta = 1$，得$(1 - \cos\theta)(1 + \cos\theta) = \sin^2\theta$，所以

$$
1 - \cos\theta = \frac{\sin^2\theta}{1 + \cos\theta} \approx \frac{\theta^2}{1 + 1} = \frac{\theta^2}{2}.
$$

负角的情形由$\sin(-\theta) = -\sin\theta$、$\tan(-\theta) = -\tan\theta$和$\cos(-\theta) = \cos\theta$得出。
:::

这些近似有多好？当$\theta = 0.1$（约$5.7^\circ$）时，$\sin 0.1 = 0.09983\ldots$，$\tan 0.1 = 0.10033\ldots$，$\cos 0.1 = 0.995004\ldots$，而近似值是$0.1$、$0.1$和$0.995$。正弦和正切的误差小于$0.4\%$，余弦的误差约为$0.0004\%$。当$\theta = 0.5$（约$28.6^\circ$）时，近似$\sin\theta \approx \theta$的误差仍在$5\%$以内，但$\tan\theta \approx \theta$已经偏小$8\%$以上，因为$\tan 0.5 = 0.546\ldots$。所以“小”取决于你需要的精确度；实际上，这些近似用于几度的角，或者用作估计某个量在角缩小趋于零时如何变化的第一步。还要注意，$\cos\theta \approx 1$是一个粗糙得多的近似：正是$-\dfrac{\theta^2}{2}$这一项使它精确。

::: example 用小角近似化简 {#ex-small}
当$\theta$很小时，求$\dfrac{\sin 3\theta\tan\theta}{1 - \cos 2\theta}$的近似值。
::: solution
把每个函数换成它的近似式，用$3\theta$和$2\theta$代替$\theta$（它们也很小）：

$$
\frac{\sin 3\theta\tan\theta}{1 - \cos 2\theta} \approx \frac{3\theta \cdot \theta}{1 - \left(1 - \dfrac{(2\theta)^2}{2}\right)} = \frac{3\theta^2}{2\theta^2} = \frac32.
$$

用$\theta = 0.01$检验：计算器给出$1.49987\ldots$。
:::
:::

::: warning 弧度与平方
这些近似只在弧度制下成立：$\sin 5^\circ$约为$0.087$，不是$5$。先换算：$5^\circ = \dfrac{\pi}{36} \approx 0.0873$。在$\cos 2\theta \approx 1 - \dfrac{(2\theta)^2}{2} = 1 - 2\theta^2$中，要把整个角$2\theta$平方；写成$1 - \dfrac{2\theta^2}{2}$是常见的失误。
:::

::: application 转动的轮子
弧度把转动和移动联系起来。如果半径为$r$的轮子转过$\theta$弧度，轮缘上的一点移动$r\theta$，如果轮胎不打滑，自行车也移动同样的距离。因此，以每秒$\omega$弧度（它的**角速度**）转动的轮子，带动轮缘以$v = r\omega$的速度运动。半径为$0.35$ m、以每秒$10$弧度转动的自行车轮，使自行车以$3.5$ m/s，约$12.6$ km/h的速度前进。工程师对齿轮、传送带和滑轮使用同样的公式。
:::

::: application 单摆与视差
小角近似$\sin\theta \approx \theta$在物理中天天都在用。它把单摆摆动的方程变成一个可以精确求解的方程，这就是只要摆幅很小、摆钟就能准确计时的原因。天文学家用它测量恒星的距离：地球绕轨道运动时，邻近恒星看上去移动的微小角度（它的视差），以弧度计，几乎恰好等于地球轨道的宽度除以恒星的距离。
:::

::: history
用角在圆上所截的弧来度量角，这个想法由来已久：英国数学家罗杰·科茨（Roger Cotes）在18世纪初就使用了这种自然的角的单位，而欧拉（Euler）的工作使正弦和余弦成为单位圆上弧长的函数。*radian*（弧度）这个词本身则年轻得多。它在1873年首次见于印刷品，出现在詹姆斯·汤姆森（James Thomson）在贝尔法斯特女王学院出的考题中。
:::

## 后续内容

从现在起，微积分中的角都用弧度。这里证明的不等式$\sin\theta < \theta < \tan\theta$和极限$\dfrac{\sin\theta}{\theta} \to 1$，正是[[differentiation/exponentials-and-trig]]证明$\sin x$的导数是$\cos x$所需要的。在那之前，[[trigonometry/trig-identities]]和[[trigonometry/trig-equations]]会同时使用弧度和度。

::: summary
- 1弧度是长度等于半径的弧所对的圆心角。
- $\pi \text{ rad} = 180^\circ$；由度化为弧度乘以$\dfrac{\pi}{180}$，化回来乘以$\dfrac{180}{\pi}$。
- 弧长$s = r\theta$，扇形面积$A = \tfrac12r^2\theta$，弓形面积$\tfrac12r^2(\theta - \sin\theta)$，其中$\theta$以弧度为单位。
- 在弧度制下，$\sin x$和$\cos x$的周期是$2\pi$，$\tan x$的周期是$\pi$，$a\sin(bx) + c$的周期是$\dfrac{2\pi}{b}$。
- 对以弧度为单位的很小的$\theta$：$\sin\theta \approx \theta$，$\tan\theta \approx \theta$，$\cos\theta \approx 1 - \dfrac{\theta^2}{2}$。
- 角以弧度为单位时，把计算器设为弧度制模式。
:::

## 习题

::: exercise 度化为弧度 {level=1 check="5*pi/4"}
把$225^\circ$化为弧度，答案写成$\pi$的倍数。
::: solution
$225 \times \dfrac{\pi}{180} = \dfrac{225\pi}{180} = \dfrac{5\pi}{4}$。
:::
:::

::: exercise 弧长 {level=1 check="6"}
求半径为$8$ cm的圆中，$0.75$弧度的圆心角所对的弧长。
::: solution
$s = r\theta = 8 \times 0.75 = 6$ cm。
:::
:::

::: exercise 扇形 {level=1 check="2*pi"}
求半径为$4$ cm、圆心角为$\dfrac{\pi}{4}$的扇形面积的准确值。
::: solution
$A = \dfrac12 \times 16 \times \dfrac{\pi}{4} = 2\pi$ cm²。
:::
:::

::: exercise 由周长求角 {level=2 check="4/3"}
半径为$6$ cm的圆中，一个扇形的周长是$20$ cm。求它的圆心角（以弧度为单位）。
::: solution
周长是$2r + r\theta = 12 + 6\theta = 20$，所以$6\theta = 8$，$\theta = \dfrac43$。
:::
:::

::: exercise 弧度制下的准确值 {level=2 check="-sqrt(3)/2"}
求$\cos\dfrac{7\pi}{6}$的准确值。
::: solution
$\dfrac{7\pi}{6} = \pi + \dfrac{\pi}{6}$，即$210^\circ$，在第三象限，余弦在那里为负。所以$\cos\dfrac{7\pi}{6} = -\cos\dfrac{\pi}{6} = -\dfrac{\sqrt3}{2}$。
:::
:::

::: exercise 小角极限 {level=2 check="1/2"}
用小角近似求$x$趋于$0$时$\dfrac{1 - \cos x}{x\sin x}$趋近的值。
::: solution
$\dfrac{1 - \cos x}{x\sin x} \approx \dfrac{x^2/2}{x \cdot x} = \dfrac12$。
:::
:::

::: exercise 弓形 {level=3 check="6*pi - 9*sqrt(3)"}
在半径为$6$ cm的圆中画一条长$6$ cm的弦。求它截得的较小弓形面积的准确值。
::: hint
弦和两条半径组成什么样的三角形？
:::
::: solution
弦和两条半径组成三边都是$6$ cm的三角形：它是等边三角形，所以圆心角是$\dfrac{\pi}{3}$。由[[#thm-segment]]，

$$
\frac12 \times 36 \times \left(\frac{\pi}{3} - \frac{\sqrt3}{2}\right) = 6\pi - 9\sqrt3 \approx 3.26 \text{ cm}^2.
$$
:::
:::

::: exercise 面积最大的扇形 {level=3 check="25"}
要做一个周长为$20$ cm的扇形。证明它的面积是$A = 10r - r^2$，其中$r$是半径，并求面积的最大值。
::: hint
用周长把$r\theta$用$r$表示，再配方。
:::
::: solution
周长是$2r + r\theta = 20$，所以$r\theta = 20 - 2r$。于是

$$
A = \frac12r^2\theta = \frac12r(r\theta) = \frac12r(20 - 2r) = 10r - r^2.
$$

配方得$A = 25 - (r - 5)^2$，当$r = 5$时最大，$A = 25$ cm²。这时$\theta = \dfrac{20 - 10}{5} = 2$弧度，小于$2\pi$，所以这个扇形存在。
:::
:::

::: exercise 一个双边不等式 {level=3}
利用$0 < \theta < \dfrac{\pi}{2}$时的$\sin\theta < \theta < \tan\theta$，证明半径为$1$的圆的内接正六边形的周长小于$2\pi$，外切正六边形（每条边都与圆相切）的周长大于$2\pi$。
::: hint
对于内接正六边形，每条边是所对圆心角为$\dfrac{\pi}{3}$的弦；把它分成两半。
:::
::: solution
内接正六边形：每条边是所对圆心角为$\dfrac{\pi}{3}$的弦。从圆心所作的垂线平分这条弦，组成一个斜边为$1$、角为$\dfrac{\pi}{6}$的直角三角形，所以半条边是$\sin\dfrac{\pi}{6}$。周长是$12\sin\dfrac{\pi}{6}$，小于$12 \times \dfrac{\pi}{6} = 2\pi$。

外切正六边形：每条边在它的中点处与圆相切，到切点的半径垂直于这条边。半条边是圆心处$\dfrac{\pi}{6}$角的对边，邻边为$1$，所以半条边是$\tan\dfrac{\pi}{6}$，周长是$12\tan\dfrac{\pi}{6}$，大于$12 \times \dfrac{\pi}{6} = 2\pi$。

（这两个值是$6$和$4\sqrt3 \approx 6.93$，所以$3 < \pi < 2\sqrt3 \approx 3.46$。阿基米德（Archimedes）用$96$边形以同样的方法证明了$\pi$在$3\tfrac{10}{71}$与$3\tfrac17$之间。）
:::
:::
