雷达发出一个仅持续一微秒的微波脉冲串，然后倾听回波。相机闪光灯闪一次。电缆上的一个数据比特持续几纳秒，并且从不以完全相同的方式重复。这些信号都不是周期的，所以[[signals-systems/fourier-series]]中的傅里叶级数不适用，然而工程师经常要问“这个脉冲占用多大带宽？”或“这根电缆能通过哪些频率？”。答案就是**傅里叶变换**，它把非周期信号描述为所有频率的复指数信号的连续叠加。周期信号具有线状频谱，而脉冲具有连续频谱，即单位频率上的振幅密度。

我们把变换作为周期增大时傅里叶级数的极限而得到，计算每个工程师都应熟记的变换，并推导使变换成为实用工具的性质。其中最重要的是**卷积定理**：时域中的卷积就是频域中的乘法，所以LTI系统对任何信号的作用，就是把信号的频谱乘以频率响应。这一个事实就解释了滤波、调制、脉冲的带宽以及通信与测量系统设计中的许多内容。数学理论——存在性与反演的条件——见数学图谱中的[傅里叶变换](/a/maths/lesson.php?c=pde&l=fourier-transform)一课；这里我们集中讨论变换对信号与系统说明了什么。

## 从傅里叶级数到傅里叶变换 {#sec-derivation}

取一个在某区间$\lvert t\rvert < T_1$之外为零的非周期信号$x(t)$，以周期$T_0 > 2T_1$重复它，构造周期信号$\tilde x(t)$。在一个周期上$\tilde x = x$，所以$\tilde x$的傅里叶系数为

$$
a_k = \frac{1}{T_0}\int_{-T_0/2}^{T_0/2}x(t)e^{-jk\omega_0t}\,\dd t = \frac{1}{T_0}\int_{-\infty}^{\infty}x(t)e^{-jk\omega_0t}\,\dd t = \frac{1}{T_0}X(jk\omega_0),
$$

这里我们**定义**了函数$X(j\omega) = \int x(t)e^{-j\omega t}\,\dd t$。系数是这一个包络的采样值，间隔为$\omega_0 = 2\pi/T_0$，正如[[signals-systems/fourier-series#ex-pulse-train]]中脉冲串的系数是sinc的采样值。综合式变为

$$
\tilde x(t) = \sum_k\frac{1}{T_0}X(jk\omega_0)e^{jk\omega_0t} = \frac{1}{2\pi}\sum_kX(jk\omega_0)e^{jk\omega_0t}\,\omega_0 .
$$

现在令$T_0 \to \infty$。各个周期副本移向无穷远，所以$\tilde x \to x$；间隔$\omega_0$变为无穷小量$\dd\omega$；而这个和——一个黎曼和——变为积分。

::: definition 连续时间傅里叶变换 {#def-ctft}
$x(t)$的**傅里叶变换**及其逆变换为

$$
X(j\omega) = \int_{-\infty}^{\infty}x(t)\,e^{-j\omega t}\,\dd t,\qquad x(t) = \frac{1}{2\pi}\int_{-\infty}^{\infty}X(j\omega)\,e^{j\omega t}\,\dd\omega .
$$ {#eq-ctft}

我们记作$x(t) \leftrightarrow X(j\omega)$或$X = \mathcal F\{x\}$。$X(j\omega)$是$x$的**频谱**：$\lvert X(j\omega)\rvert$是**幅度谱**，$\angle X(j\omega)$是**相位谱**。变量$\omega$的单位是$\mathrm{rad/s}$；记号$X(j\omega)$预示着在$s = j\omega$处取值的拉普拉斯变换$X(s)$。
:::

逆变换公式是说，$x(t)$是指数信号$e^{j\omega t}$的叠加，在每个频带$\dd\omega$中的“振幅”为$X(j\omega)\,\dd\omega/2\pi$。与傅里叶系数不同，$X(j\omega)$是一个密度：其单位是$x$的单位乘以秒（例如$\mathrm{V\,s}$，或$\mathrm{V/Hz}$）。

::: theorem 傅里叶变换的存在性 {#thm-existence}
若$x(t)$绝对可积，$\int\lvert x(t)\rvert\,\dd t < \infty$，则$X(j\omega)$存在、连续、以$\int\lvert x\rvert$为界，并且当$\lvert\omega\rvert \to \infty$时趋于零。若$x$还在每个有限区间上满足狄利克雷条件，则逆变换在连续点处还原$x(t)$，在跳变处给出中点值。若$x$能量有限，$\int\lvert x\rvert^2 < \infty$，则变换在均方意义下存在，逆变换在能量意义下收敛于$x$。
:::

界$\lvert X(j\omega)\rvert \le \int\lvert x(t)e^{-j\omega t}\rvert\,\dd t = \int\lvert x\rvert\,\dd t$是显然的；其余部分在数学图谱中证明。既不绝对可积也非能量有限的信号，例如常数、正弦信号和单位阶跃，没有通常意义下的变换，但它们有含冲激的变换，同样有用（见下文）。

## 必须掌握的变换 {#sec-pairs}

::: example 衰减指数信号 {#ex-exp}
求$x(t) = e^{-at}u(t)$（$a > 0$）的傅里叶变换及其幅度与相位。
::: solution
$$
X(j\omega) = \int_0^\infty e^{-at}e^{-j\omega t}\,\dd t = \left[\frac{-e^{-(a + j\omega)t}}{a + j\omega}\right]_0^\infty = \frac{1}{a + j\omega},
$$

因为当$a > 0$时$e^{-(a+j\omega)t} \to 0$。因此$\lvert X(j\omega)\rvert = 1/\sqrt{a^2 + \omega^2}$，$\angle X(j\omega) = -\arctan(\omega/a)$。幅度在$\omega = 0$处为$1/a$（即$x$下的面积），在$\omega = a$处下降到$1/(a\sqrt2)$，即下降$3\,\mathrm{dB}$。衰减越快（$a$越大），频谱越低越宽。相差因子$a$，这也是$a = 1/RC$的RC低通滤波器的频率响应：$H(j\omega) = a/(a + j\omega) = 1/(1 + j\omega RC)$。
:::
:::

::: example 矩形脉冲 {#ex-rect}
求脉冲$x(t)$（当$\lvert t\rvert < T_1$时为$1$，其余为$0$）的变换。对持续时间为$2T_1 = 1\,\mathrm{\mu s}$的脉冲，频谱的零点在哪里？
::: solution
$$
X(j\omega) = \int_{-T_1}^{T_1}e^{-j\omega t}\,\dd t = \frac{e^{j\omega T_1} - e^{-j\omega T_1}}{j\omega} = \frac{2\sin(\omega T_1)}{\omega} = 2T_1\,\frac{\sin(\omega T_1)}{\omega T_1}.
$$

频谱是实的（脉冲是偶信号），在$\omega = 0$处等于面积$2T_1$，在$\omega = k\pi/T_1$（$k = \pm1, \pm2, \dots$）处为零，即在$f = k/(2T_1)$处为零。对$2T_1 = 1\,\mathrm{\mu s}$，零点位于$f = 1, 2, 3, \dots\,\mathrm{MHz}$。主瓣$\lvert f\rvert < 1\,\mathrm{MHz}$约含脉冲能量的$90.3\%$（用下文的帕塞瓦尔关系做数值积分得到），这就是“零点到零点带宽”$2/(2T_1)$或单边的$1/(2T_1)$成为脉冲带宽常用经验法则的原因。
:::
:::

::: widget plot
f: 2*sin(x*T)/x; heaviside(T - abs(x))
x: -12, 12
y: -0.8, 4.2
sliders: T=1:0.2:2:0.05
labels: X(j\omega) = 2\sin(\omega T_1)/\omega; x(t)\ \text{（同一坐标轴，时间以 s 计）}
caption: 半宽为$T_1$的矩形脉冲（橙色，以时间为横轴）及其频谱（蓝色，以$\mathrm{rad/s}$计的$\omega$为横轴）。把脉冲变窄：其频谱变低变宽，第一个零点位于$\omega = \pi/T_1$。持续时间与带宽之积保持不变，这是时间–带宽权衡的第一个实例。
:::

有几个重要的变换对涉及冲激。由筛选性质立即得到$\delta(t) \leftrightarrow 1$：冲激同等地含有一切频率。反过来，冲激$2\pi\delta(\omega - \omega_0)$的逆变换为$\frac{1}{2\pi}\int2\pi\delta(\omega - \omega_0)e^{j\omega t}\,\dd\omega = e^{j\omega_0t}$，所以

$$
e^{j\omega_0t} \leftrightarrow 2\pi\,\delta(\omega - \omega_0),\qquad 1 \leftrightarrow 2\pi\,\delta(\omega),\qquad \cos\omega_0t \leftrightarrow \pi\big[\delta(\omega - \omega_0) + \delta(\omega + \omega_0)\big].
$$ {#eq-impulse-pairs}

因此，傅里叶系数为$a_k$的周期信号具有变换$X(j\omega) = 2\pi\sum_ka_k\,\delta(\omega - k\omega_0)$，即位于各谐波处的一串冲激：傅里叶级数是变换的特例。最后，对频域中的矩形求逆变换，便得到**理想低通冲激响应**：若当$\lvert\omega\rvert < W$时$H(j\omega) = 1$，其余为$0$，则

$$
h(t) = \frac{1}{2\pi}\int_{-W}^{W}e^{j\omega t}\,\dd\omega = \frac{\sin Wt}{\pi t}.
$$ {#eq-sinc}

| $x(t)$ | $X(j\omega)$ |
|---|---|
| $\delta(t)$ | $1$ |
| $1$ | $2\pi\delta(\omega)$ |
| $e^{j\omega_0t}$ | $2\pi\delta(\omega - \omega_0)$ |
| $\cos\omega_0t$ | $\pi[\delta(\omega - \omega_0) + \delta(\omega + \omega_0)]$ |
| $\sin\omega_0t$ | $\frac{\pi}{j}[\delta(\omega - \omega_0) - \delta(\omega + \omega_0)]$ |
| $e^{-at}u(t)$，$a > 0$ | $\dfrac{1}{a + j\omega}$ |
| $te^{-at}u(t)$，$a > 0$ | $\dfrac{1}{(a + j\omega)^2}$ |
| $e^{-a\lvert t\rvert}$，$a > 0$ | $\dfrac{2a}{a^2 + \omega^2}$ |
| $\lvert t\rvert < T_1$时为$1$ | $\dfrac{2\sin\omega T_1}{\omega}$ |
| $\dfrac{\sin Wt}{\pi t}$ | $\lvert\omega\rvert < W$时为$1$ |
| $u(t)$ | $\dfrac{1}{j\omega} + \pi\delta(\omega)$ |
| $e^{-t^2/(2\sigma^2)}$ | $\sigma\sqrt{2\pi}\,e^{-\sigma^2\omega^2/2}$ |
| $\sum_k\delta(t - kT)$ | $\dfrac{2\pi}{T}\sum_k\delta\!\left(\omega - \dfrac{2\pi k}{T}\right)$ |

最后一对——时域中的冲激串是频域中的冲激串——是[[signals-systems/sampling]]的关键。

::: warning 角频率还是赫兹？
本课程用以$\mathrm{rad/s}$计的$\omega$表示变换，逆变换中带有因子$1/2\pi$。许多通信教材使用以$\mathrm{Hz}$计的$f$，$X(f) = \int x(t)e^{-j2\pi ft}\,\dd t$，其逆变换中没有$2\pi$，并把$2\pi\delta(\omega)$变成$\delta(f)$（因为$\delta(\omega) = \delta(2\pi f) = \delta(f)/2\pi$）。两者都正确；混用则不正确。从表中取用变换对时，先核对其约定；给出带宽时，要说明是以$\mathrm{rad/s}$还是以$\mathrm{Hz}$计。
:::

## 傅里叶变换的性质 {#sec-properties}

::: theorem 连续时间傅里叶变换的性质 {#thm-ft-props}
设$x(t) \leftrightarrow X(j\omega)$，$y(t) \leftrightarrow Y(j\omega)$。

1. **线性：**$ax + by \leftrightarrow aX + bY$。
2. **时移：**$x(t - t_0) \leftrightarrow e^{-j\omega t_0}X(j\omega)$。
3. **频移：**$e^{j\omega_0t}x(t) \leftrightarrow X(j(\omega - \omega_0))$。
4. **共轭对称性：**若$x$是实的，则$X(-j\omega) = X^*(j\omega)$，所以$\lvert X\rvert$是偶函数，$\angle X$是奇函数。实偶的$x$给出实偶的$X$；实奇的$x$给出纯虚且奇的$X$。
5. **时间尺度变换：**对实数$a \ne 0$，$x(at) \leftrightarrow \dfrac{1}{\lvert a\rvert}X\!\left(\dfrac{j\omega}{a}\right)$。
6. **微分：**$\dfrac{\dd x}{\dd t} \leftrightarrow j\omega X(j\omega)$；**积分：**$\displaystyle\int_{-\infty}^{t}x(\tau)\,\dd\tau \leftrightarrow \frac{X(j\omega)}{j\omega} + \pi X(0)\delta(\omega)$。
7. **对偶性：**若$x(t) \leftrightarrow X(j\omega)$，则$X(jt) \leftrightarrow 2\pi\,x(-\omega)$。
8. **帕塞瓦尔关系：**$\displaystyle\int_{-\infty}^{\infty}\lvert x(t)\rvert^2\,\dd t = \frac{1}{2\pi}\int_{-\infty}^{\infty}\lvert X(j\omega)\rvert^2\,\dd\omega$。
:::

::: proof
(2) 在$\int x(t - t_0)e^{-j\omega t}\,\dd t$中代换$\tau = t - t_0$，得$e^{-j\omega t_0}\int x(\tau)e^{-j\omega\tau}\,\dd\tau$。(3) $\int x(t)e^{-j(\omega - \omega_0)t}\,\dd t = X(j(\omega - \omega_0))$。(4) 对定义式取共轭，利用$x^* = x$。(5) 对$a > 0$代换$\tau = at$：$\int x(at)e^{-j\omega t}\,\dd t = \frac1a\int x(\tau)e^{-j(\omega/a)\tau}\,\dd\tau$；对$a < 0$，积分上下限互换，给出$1/\lvert a\rvert$。(6) 在积分号下对逆变换求导：$x'(t) = \frac{1}{2\pi}\int j\omega X(j\omega)e^{j\omega t}\,\dd\omega$。积分法则由下面的卷积定理取$h = u$得到。(7) 在逆变换公式中交换$t$与$\omega$的名字：$2\pi x(-t) = \int X(j\omega)e^{-j\omega t}\,\dd\omega$，这说明$2\pi x(-\cdot)$是$X$的变换。(8) 写出$\int\lvert x\rvert^2 = \int x^*(t)\big[\frac{1}{2\pi}\int X(j\omega)e^{j\omega t}\,\dd\omega\big]\dd t$，交换积分次序，并认出$\int x^*(t)e^{j\omega t}\,\dd t = X^*(j\omega)$。
:::

时间尺度变换性质是最纯粹形式的**时间–带宽权衡**：把信号按$a$压缩，其频谱就按$a$展宽。以两倍速播放磁带使每个频率加倍；长度减半的脉冲需要两倍的带宽。下图对高斯脉冲展示这一点，高斯脉冲是唯一一个变换形状与自身相同的信号。

::: widget plot
f: exp(-x^2/(2*s^2)); exp(-s^2*x^2/2)
x: -6, 6
y: -0.1, 1.2
sliders: s=1:0.3:3:0.05
labels: x(t) = e^{-t^2/2\sigma^2}; X(j\omega)/X(0)
caption: 宽度为$\sigma$的高斯脉冲（蓝色，以$t$为横轴）及其归一化频谱（橙色，以$\omega$为横轴），后者是宽度为$1/\sigma$的高斯函数。拖动$\sigma$：一个变窄，另一个就变宽，二者均方根宽度之积保持为$\sigma\cdot(1/\sigma) = 1$。高斯函数达到可能的最小乘积，这一结果称为信号分析中的不确定性原理。
:::

帕塞瓦尔关系表明$\lvert X(j\omega)\rvert^2/2\pi$是**能量谱密度**：$x$在某个频带内的能量，是$\lvert X\rvert^2/2\pi$在该频带上的积分（正负频率都计入）。

::: example 指数脉冲需要多大带宽？ {#ex-energy-bandwidth}
对$x(t) = e^{-at}u(t)$，求频率$\lvert\omega\rvert < W$内的能量所占比例，并对$a = 1000\,\mathrm{s^{-1}}$求包含$90\%$能量的带宽。
::: solution
总能量为$\int_0^\infty e^{-2at}\,\dd t = 1/(2a)$。用帕塞瓦尔关系检验：$\frac{1}{2\pi}\int\frac{\dd\omega}{a^2 + \omega^2} = \frac{1}{2\pi}\cdot\frac{\pi}{a} = \frac{1}{2a}$。$\lvert\omega\rvert < W$内的能量为

$$
\frac{1}{2\pi}\int_{-W}^{W}\frac{\dd\omega}{a^2 + \omega^2} = \frac{1}{\pi a}\arctan\frac{W}{a},
$$

占总能量的比例为$\frac{2}{\pi}\arctan(W/a)$。令其等于$0.9$：$\arctan(W/a) = 0.45\pi$，$W = a\tan(0.45\pi) = 6.31a$。对$a = 1000\,\mathrm{s^{-1}}$，$W = 6310\,\mathrm{rad/s}$，即$1.00\,\mathrm{kHz}$。$3\,\mathrm{dB}$带宽$W = a$只包含一半能量；$99\%$则需要$W = a\tan(0.495\pi) = 63.7a$。由$t = 0$处的跳变引起的频谱按$1/\omega$缓慢衰减，使得这个脉冲的“那个”带宽在很大程度上取决于定义。
:::
:::

::: quiz
信号$x(t)$的带宽为$5\,\mathrm{kHz}$（其频谱在$\lvert f\rvert > 5\,\mathrm{kHz}$时为零）。$x(3t)$的带宽是多少？
- [ ] $5/3\,\mathrm{kHz}$
- [ ] $5\,\mathrm{kHz}$
- [x] $15\,\mathrm{kHz}$
- [ ] $45\,\mathrm{kHz}$
::: solution
由尺度变换性质，$x(3t) \leftrightarrow \frac13X(j\omega/3)$，它在$\lvert\omega/3\rvert < 2\pi\cdot5\,\mathrm{kHz}$即$\lvert f\rvert < 15\,\mathrm{kHz}$时非零。时间压缩$3$倍，频率展宽$3$倍。
:::
:::

## 卷积定理与乘积定理 {#sec-convolution}

::: theorem 卷积定理 {#thm-convolution}
若$y = x * h$，则

$$
Y(j\omega) = X(j\omega)\,H(j\omega).
$$ {#eq-conv-thm}

对偶地，时域中的乘法是频域中的卷积：

$$
x(t)\,p(t) \;\leftrightarrow\; \frac{1}{2\pi}\,X(j\omega) * P(j\omega) = \frac{1}{2\pi}\int_{-\infty}^{\infty}X(j\theta)\,P(j(\omega - \theta))\,\dd\theta .
$$ {#eq-mult-thm}
:::

::: proof
$Y(j\omega) = \int\Big[\int x(\tau)h(t - \tau)\,\dd\tau\Big]e^{-j\omega t}\,\dd t$。交换积分次序，并在内层积分中代换$\sigma = t - \tau$：$\int h(t - \tau)e^{-j\omega t}\,\dd t = e^{-j\omega\tau}\int h(\sigma)e^{-j\omega\sigma}\,\dd\sigma = e^{-j\omega\tau}H(j\omega)$。剩下的是$H(j\omega)\int x(\tau)e^{-j\omega\tau}\,\dd\tau = H(j\omega)X(j\omega)$。乘积定理可由逆变换以同样方式得到，或由卷积定理借助对偶性得到。
:::

正是这个定理使频域值得一去。LTI系统的频率响应$H(j\omega)$在[[signals-systems/convolution]]中被定义为$e^{j\omega t}$对应的特征值，它也是冲激响应的傅里叶变换，而输出频谱就是输入频谱逐频率地乘以它。级联系统的频率响应为$H_1H_2$，以分贝计就是$\lvert H_1\rvert_{\mathrm{dB}} + \lvert H_2\rvert_{\mathrm{dB}}$，这就是伯德图以分贝绘制的原因（[[circuits-2/frequency-response]]）。

::: example 用乘法求卷积 {#ex-conv-thm}
用卷积定理求$y(t) = e^{-t}u(t) * e^{-2t}u(t)$。
::: solution
$Y(j\omega) = \dfrac{1}{1 + j\omega}\cdot\dfrac{1}{2 + j\omega}$。以$j\omega$为变量做部分分式分解：

$$
\frac{1}{(1 + j\omega)(2 + j\omega)} = \frac{A}{1 + j\omega} + \frac{B}{2 + j\omega},\quad A = \frac{1}{2 - 1} = 1,\quad B = \frac{1}{1 - 2} = -1.
$$

每一项都是已知变换，所以$y(t) = (e^{-t} - e^{-2t})u(t)$，这与[[signals-systems/convolution]]的习题中直接卷积得到的结果相同，但省力得多。部分分式加查表是对有理变换求逆的标准方法，将在拉普拉斯变换中充分展开。
:::
:::

::: example 不用积分求三角脉冲 {#ex-triangle-ft}
求三角脉冲$x(t) = 1 - \lvert t\rvert/T$（$\lvert t\rvert < T$，其余为$0$）的傅里叶变换，并将其频谱的衰减与矩形脉冲的频谱作比较。
::: solution
在$\lvert t\rvert < T/2$上高度为$1$的矩形脉冲$p(t)$与自身卷积，得到底边为$[-T, T]$、峰值为$T$（$t = 0$处的重叠长度）的三角形，如[[signals-systems/convolution#ex-triangle]]。因此$x = \frac1T\,p * p$。由[[#ex-rect]]取$T_1 = T/2$，$P(j\omega) = 2\sin(\omega T/2)/\omega$，卷积定理给出

$$
X(j\omega) = \frac1T\left(\frac{2\sin(\omega T/2)}{\omega}\right)^2 = T\left(\frac{\sin(\omega T/2)}{\omega T/2}\right)^2 .
$$

在$\omega = 0$处它等于$T$，即三角形的面积。频谱非负，在$\omega = 2\pi k/T$处为零，并按$1/\omega^2$而不是$1/\omega$衰减：三角形是连续的，只在斜率上有跳变。它的旁瓣低得多：第一旁瓣约为峰值的$4.7\%$（$-26.5\,\mathrm{dB}$），而矩形为$21.7\%$（$-13.3\,\mathrm{dB}$）。这就是在必须节约频谱时采用平滑脉冲形状的原因，也是频谱分析中采用渐变窗的原因。
:::
:::

::: quiz
某滤波器在$\lvert\omega\rvert < 2\pi\times5000\,\mathrm{rad/s}$时$H(j\omega) = e^{-j\omega/1000}$。一个带限于$4\,\mathrm{kHz}$的信号通过它。输出是
- [ ] 失真的，因为相位随频率变化
- [x] 延迟$1\,\mathrm{ms}$的输入
- [ ] 超前$1\,\mathrm{ms}$的输入
- [ ] 延迟$1000\,\mathrm{s}$的输入
::: solution
在信号的频带内，增益为$1$，相位为$-\omega t_d$，其中$t_d = 10^{-3}\,\mathrm{s}$，是$\omega$的线性函数。由[[#eq-distortionless]]，输出为$x(t - 1\,\mathrm{ms})$。随频率变化的相位只有在不是线性时才引起失真。
:::
:::

### 调制

在乘积定理中取$p(t) = \cos\omega_ct$，其变换为$\pi[\delta(\omega - \omega_c) + \delta(\omega + \omega_c)]$，便得到**调制性质**：

$$
x(t)\cos\omega_ct \;\leftrightarrow\; \tfrac12\big[X(j(\omega - \omega_c)) + X(j(\omega + \omega_c))\big].
$$ {#eq-modulation}

乘以载波，就把频谱的一个半高副本搬移到$\pm\omega_c$处。无线电正是这样工作的：基带音频信号被向上搬移到天线易于实现、且不与其他电台重叠的频率上，接收机再乘以$\cos\omega_ct$把它搬回来（见[[communication-systems]]）。乘以载波是线性而时变的，这恰恰是它能做到任何LTI系统都做不到的事——把能量放到新的频率上——的原因。

::: example 调幅信号的频谱 {#ex-am}
带限于$4\,\mathrm{kHz}$的语音乘以$1\,\mathrm{MHz}$的载波。乘积占据哪个频带？发射机的输出滤波器必须通过多大带宽？若接收机把接收信号再乘以$\cos\omega_ct$，会得到什么？
::: solution
由[[#eq-modulation]]，原先位于$\lvert f\rvert < 4\,\mathrm{kHz}$的频谱出现在以$\pm1\,\mathrm{MHz}$为中心的位置，占据$996$–$1004\,\mathrm{kHz}$（以及负频率处的镜像频带）。滤波器必须在$1\,\mathrm{MHz}$附近通过$8\,\mathrm{kHz}$：双边带调制占用两倍于消息的带宽。再乘以$\cos\omega_ct$得到$x(t)\cos^2\omega_ct = \tfrac12x(t) + \tfrac12x(t)\cos2\omega_ct$：振幅减半的消息，加上$2\,\mathrm{MHz}$附近的一个副本，后者可由截止频率介于$4\,\mathrm{kHz}$与$1.996\,\mathrm{MHz}$之间的低通滤波器去除。
:::
:::

## 频率响应与滤波 {#sec-filtering}

写$H(j\omega) = \lvert H(j\omega)\rvert e^{j\angle H(j\omega)}$。由[[#eq-conv-thm]]，系统把每个频率分量按**增益**$\lvert H\rvert$缩放，并把其相位移动$\angle H$。**滤波器**是为通过某些频率而抑制其他频率而设计的系统。

::: definition 理想滤波器与无失真传输 {#def-ideal}
截止频率为$\omega_c$的**理想低通滤波器**在$\lvert\omega\rvert < \omega_c$时$H(j\omega) = 1$，其余为$0$；高通、带通和带阻滤波器类似地定义。若在某频带内

$$
H(j\omega) = K\,e^{-j\omega t_d},
$$ {#eq-distortionless}

即增益恒定且具有**线性相位**，从而其输出为$Kx(t - t_d)$，即输入经缩放、延迟的副本，则称系统在该频带内是**无失真的**。一般系统的**群时延**为$\tau_g(\omega) = -\dfrac{\dd\angle H(j\omega)}{\dd\omega}$；对线性相位系统，它在所有频率上都等于$t_d$。
:::

[[#eq-distortionless]]给出$Kx(t - t_d)$，这正是时移性质。若相位不是线性的，不同频率的分量就被延迟不同的量，即使增益完全平坦，波形也会改变形状：这就是**相位失真**。人耳对它相当不敏感，但数据接收机或视频系统则不然，因为脉冲形状很重要。

理想滤波器无法制造。由[[#eq-sinc]]，理想低通滤波器的冲激响应为$\sin(\omega_ct)/(\pi t)$，它延伸到所有负时间：该滤波器不是因果的。它甚至不是BIBO稳定的（见[[signals-systems/convolution]]）。实际的滤波器——巴特沃斯、切比雪夫、椭圆滤波器（[[circuits-2/filters]]）——以有限宽度的过渡带逼近理想滤波器，并且是因果的；代价是相位不完全线性，或者对数字FIR滤波器而言，是半个滤波器长度的延迟。

::: example 上升时间与带宽 {#ex-rise-time}
一阶低通系统$H(j\omega) = 1/(1 + j\omega\tau)$对阶跃的响应为$s(t) = 1 - e^{-t/\tau}$。用$3\,\mathrm{dB}$带宽$f_{3\mathrm{dB}}$表示$10$–$90\%$上升时间$t_r$。一台示波器要显示上升时间低至$5\,\mathrm{ns}$的边沿，而自身附加的上升时间不超过约$1\,\mathrm{ns}$；它应具有多大带宽？
::: solution
$s(t) = 0.1$在$t_{10} = \tau\ln(1/0.9)$处，$s(t) = 0.9$在$t_{90} = \tau\ln10$处，所以$t_r = \tau(\ln10 - \ln(10/9)) = \tau\ln9 = 2.197\tau$。由$f_{3\mathrm{dB}} = 1/(2\pi\tau)$，

$$
t_r\,f_{3\mathrm{dB}} = \frac{\ln9}{2\pi} = 0.350 .
$$

这条“$0.35$法则”被用于许多并非严格一阶的系统。级联各级的上升时间近似按平方和的平方根合成，所以仪器上升时间$t_s$使$5\,\mathrm{ns}$的边沿显示为$\sqrt{5^2 + t_s^2}\,\mathrm{ns}$。要使增量至多为$1\,\mathrm{ns}$，需$\sqrt{25 + t_s^2} \le 6$，所以$t_s \le \sqrt{11} = 3.3\,\mathrm{ns}$，带宽至少为$0.35/3.3\,\mathrm{ns} \approx 106\,\mathrm{MHz}$。$100\,\mathrm{MHz}$的示波器勉强够用；$200\,\mathrm{MHz}$的示波器（$t_s \approx 1.75\,\mathrm{ns}$，显示边沿为$5.3\,\mathrm{ns}$）则绰绰有余。
:::
:::

::: example 为传感器设计滤波器 {#ex-sensor}
某应变片的有用信号占据$0$–$20\,\mathrm{Hz}$，受到$50\,\mathrm{Hz}$干扰的污染。要求一阶RC低通滤波器把干扰至少衰减$20\,\mathrm{dB}$，同时对频带边缘$20\,\mathrm{Hz}$的衰减不超过$3\,\mathrm{dB}$。这可能吗？若不可能，取$f_c = 20\,\mathrm{Hz}$时需要几阶巴特沃斯滤波器$\lvert H\rvert^2 = 1/(1 + (\omega/\omega_c)^{2N})$？
::: solution
取$f_c = 20\,\mathrm{Hz}$（在频带边缘恰为$3\,\mathrm{dB}$），一阶滤波器在$50\,\mathrm{Hz}$处给出$\lvert H\rvert = 1/\sqrt{1 + 2.5^2} = 0.371$，衰减为$8.6\,\mathrm{dB}$。降低$f_c$能改善抑制，但会违反通带要求，所以一节RC做不到。

对$N$阶巴特沃斯滤波器，$50\,\mathrm{Hz}$处的衰减为$10\log_{10}(1 + 2.5^{2N})\,\mathrm{dB}$。我们需要$1 + 2.5^{2N} \ge 100$，即$2.5^{2N} \ge 99$，$N \ge \frac{\log_{10}99}{2\log_{10}2.5} = 2.51$。所以$N = 3$，它给出$10\log_{10}(1 + 2.5^6) = 23.9\,\mathrm{dB}$。（当干扰是单一已知频率时，$50\,\mathrm{Hz}$陷波滤波器是另一种选择。）
:::
:::

::: application 频谱分析仪
扫频式频谱分析仪测量$\lvert X\rvert$的方法是：把输入乘以本地振荡器信号（搬移频谱，[[#eq-modulation]]），让乘积通过一个窄带通“分辨率带宽”滤波器，并测量通过的功率，同时让振荡器扫频。FFT分析仪则对信号的一段采样并计算DFT（[[dsp]]）。在两种情形下，有限的观测时间$T$都把频率分辨率限制在大约$1/T$，这又是时间–带宽权衡：要分辨相距$1\,\mathrm{Hz}$的两个单音，你必须观测大约一秒钟。
:::

## 后续内容

傅里叶变换有一个离散时间的孪生兄弟，即[[signals-systems/discrete-time-fourier]]中的DTFT，二者由[[signals-systems/sampling]]联系起来，采样的核心定理由冲激串变换对和乘积定理推出。增长的信号如$e^{t}u(t)$以及不稳定的系统没有傅里叶变换；[[signals-systems/laplace-transform]]让指数中的$j\omega$变为一般的复数$s$，从而去掉了这一限制。卷积定理是滤波器设计（[[circuits-2/filters]]、[[dsp]]）、调制（[[communication-systems]]）以及随机信号的谱分析（[[random-signals]]）的基础。

::: history
傅里叶（Fourier）在他的《热的解析理论》（*Théorie analytique de la chaleur*，1822）中引入了非周期函数的积分表示，柯西（Cauchy）和泊松（Poisson）在同一时期把它用于波动与热的问题。能量恒等式由米歇尔·普朗歇尔（Michel Plancherel）于1910年对平方可积函数证明，诺伯特·维纳（Norbert Wiener）的《傅里叶积分及其某些应用》（*The Fourier Integral and Certain of Its Applications*，1933）使变换成为通信工程的工具。在贝尔电话实验室，乔治·坎贝尔（George Campbell）与罗纳德·福斯特（Ronald Foster）于1931年为电路问题编制了一份详尽的傅里叶积分变换对表。詹姆斯·库利（James Cooley）与约翰·图基（John Tukey）于1965年发表快速傅里叶变换算法之后，频谱的数字计算成为常规手段。
:::

::: summary
- $X(j\omega) = \int x(t)e^{-j\omega t}\,\dd t$，$x(t) = \frac{1}{2\pi}\int X(j\omega)e^{j\omega t}\,\dd\omega$；变换是周期增大时$T_0a_k$的极限。
- 关键变换对：$e^{-at}u(t) \leftrightarrow 1/(a + j\omega)$；矩形$\leftrightarrow$ sinc；$\delta \leftrightarrow 1$；$e^{j\omega_0t} \leftrightarrow 2\pi\delta(\omega - \omega_0)$；周期信号在各谐波处具有冲激谱。
- 时移附加线性相位；尺度变换以持续时间换带宽；微分即乘以$j\omega$；帕塞瓦尔关系使时域能量与频域能量相等。
- 时域中的卷积是频域中的乘法：$Y = HX$。时域中的乘法是频域中的卷积；乘以载波使频谱搬移（调制）。
- 无失真系统在频带内具有恒定增益与线性相位；群时延$-\dd\angle H/\dd\omega$度量每个频率的延迟。
- 理想滤波器是非因果的；实际滤波器在过渡带宽度与相位线性之间权衡。一阶系统满足$t_rf_{3\mathrm{dB}} = 0.35$。
- 注意约定：以$\mathrm{rad/s}$计的$\omega$（逆变换中有$1/2\pi$）或以$\mathrm{Hz}$计的$f$。
:::

## 习题

::: exercise 双边指数信号 {level=1}
求$x(t) = e^{-2\lvert t\rvert}$的变换及其在$\omega = 0$处的值。
::: solution
$X(j\omega) = \int_{-\infty}^0e^{2t}e^{-j\omega t}\,\dd t + \int_0^\infty e^{-2t}e^{-j\omega t}\,\dd t = \frac{1}{2 - j\omega} + \frac{1}{2 + j\omega} = \frac{4}{4 + \omega^2}$。在$\omega = 0$处它为$1$，即$x$下的面积。它是实偶的，因为$x$是实偶的。
:::
:::

::: exercise 平移后的脉冲 {level=1}
用时移性质求脉冲$x(t)$（当$0 < t < 2$时为$1$，其余为$0$）的变换，并给出其幅度。
::: solution
它是[[#ex-rect]]中$T_1 = 1$的脉冲延迟$1$的结果：$X(j\omega) = e^{-j\omega}\,\frac{2\sin\omega}{\omega}$，$\lvert X\rvert = \lvert2\sin\omega/\omega\rvert$。延迟只改变相位，改变量为$-\omega$（线性相位）。
:::
:::

::: exercise 由频谱求能量 {level=1 check="0.25"}
不做积分，用帕塞瓦尔关系求$\frac{1}{2\pi}\int_{-\infty}^{\infty}\frac{\dd\omega}{4 + \omega^2}$。
::: solution
$1/(2 + j\omega)$是$e^{-2t}u(t)$的变换，且$\lvert1/(2 + j\omega)\rvert^2 = 1/(4 + \omega^2)$。由帕塞瓦尔关系，该积分等于$\int_0^\infty e^{-4t}\,\dd t = 1/4 = 0.25$。
:::
:::

::: exercise 对偶性 {level=2}
用对偶性和$e^{-a\lvert t\rvert}$的变换对求$x(t) = \dfrac{1}{1 + t^2}$的变换。
::: hint
取$a = 1$：$e^{-\lvert t\rvert} \leftrightarrow 2/(1 + \omega^2)$。
:::
::: solution
对偶性：若$x(t) \leftrightarrow X(j\omega)$，则$X(jt) \leftrightarrow 2\pi x(-\omega)$。取$x(t) = e^{-\lvert t\rvert}$，$X = 2/(1 + \omega^2)$：$\frac{2}{1 + t^2} \leftrightarrow 2\pi e^{-\lvert\omega\rvert}$。除以$2$：$\frac{1}{1 + t^2} \leftrightarrow \pi e^{-\lvert\omega\rvert}$。在$\omega = 0$处检验：$\int\frac{\dd t}{1 + t^2} = \pi$。
:::
:::

::: exercise RC滤波器的输出 {level=2 check="1/(2*1000*(1 + 1000/1000))"}
脉冲$x(t) = e^{-at}u(t)$，$a = 1000\,\mathrm{s^{-1}}$，通过$H(j\omega) = b/(b + j\omega)$、$b = 1000\,\mathrm{s^{-1}}$的RC低通滤波器。求输出$y(t)$及其能量（若$x$以伏计，则能量以$\mathrm{V^2\,s}$计）。
::: hint
当$a = b$时，乘积$b/(a + j\omega)^2$在表中。
:::
::: solution
$Y = \frac{b}{(a + j\omega)^2}$，所以$y(t) = b\,te^{-at}u(t) = 1000\,te^{-1000t}u(t)$。其能量为$b^2\int_0^\infty t^2e^{-2at}\,\dd t = b^2\cdot\frac{2}{(2a)^3} = \frac{b^2}{4a^3} = \frac{10^6}{4\times10^9} = 2.5\times10^{-4}\,\mathrm{V^2\,s}$，是输入能量$1/(2a) = 5\times10^{-4}$的一半。（$a \ne b$时的一般公式为$E_y = b/(2a(a + b))$，在这里给出相同的结果。）
:::
:::

::: exercise RC滤波器的群时延 {level=2 check="1e-3"}
求$H(j\omega) = 1/(1 + j\omega\tau)$的群时延作为$\omega$的函数，以及$\tau = 1\,\mathrm{ms}$时它在$\omega = 0$处的值（以秒计）。
::: solution
$\angle H = -\arctan(\omega\tau)$，所以$\tau_g = \frac{\dd}{\dd\omega}\arctan(\omega\tau) = \frac{\tau}{1 + \omega^2\tau^2}$。在$\omega = 0$处$\tau_g = \tau = 1\,\mathrm{ms}$；在截止频率$\omega = 1/\tau$处它减半。相位不是线性的，所以频谱延伸到截止频率以外的脉冲不仅被平滑，还会失真。
:::
:::

::: exercise 调制一个脉冲 {level=2}
求出并画出$x(t) = p(t)\cos(\omega_ct)$的频谱，其中$p$是[[#ex-rect]]中$T_1 = 1\,\mathrm{\mu s}$的矩形脉冲，$\omega_c = 2\pi\times10\,\mathrm{MHz}$。这是一个雷达脉冲。
::: solution
由调制性质，$X(j\omega) = \frac{\sin((\omega - \omega_c)T_1)}{\omega - \omega_c} + \frac{\sin((\omega + \omega_c)T_1)}{\omega + \omega_c}$：两个高度为$T_1 = 10^{-6}$的sinc函数，中心位于$\pm10\,\mathrm{MHz}$，各自的第一个零点距中心$\pm1/(2T_1) = \pm0.5\,\mathrm{MHz}$。主瓣占据$9.5$–$10.5\,\mathrm{MHz}$。更短的脉冲会带来更好的距离分辨率，但需要更宽的频带。
:::
:::

::: exercise 理想滤波器为何振铃 {level=3}
单位阶跃通过截止频率为$W$的理想低通滤波器。证明输出为$s(t) = \tfrac12 + \tfrac1\pi\operatorname{Si}(Wt)$，其中$\operatorname{Si}(x) = \int_0^x\frac{\sin u}{u}\,\dd u$，并利用$\operatorname{Si}(\pi) \approx 1.852$求出过冲。用[[signals-systems/fourier-series]]的观点解释这一结果。
::: hint
$s(t) = \int_{-\infty}^th(\tau)\,\dd\tau$，其中$h(t) = \sin(Wt)/(\pi t)$，且$\int_{-\infty}^0h = \tfrac12$。
:::
::: solution
$h(t) = \sin(Wt)/(\pi t)$是偶函数，总面积为$H(0) = 1$，所以$\int_{-\infty}^0h = \frac12$。于是$s(t) = \frac12 + \int_0^t\frac{\sin W\tau}{\pi\tau}\,\dd\tau = \frac12 + \frac1\pi\operatorname{Si}(Wt)$（代换$u = W\tau$）。第一个极大值位于$0$之后$h(t)$第一次为零之处，即$Wt = \pi$：$s = \frac12 + \frac{1.852}{\pi} = 1.0895$，过冲为阶跃的$8.95\%$，与$W$无关。提高$W$使振铃更快，但不使它更小：这就是吉布斯现象，只是现在针对的是变换而不是级数。响应还在$t = 0$之前就开始了，再次表明该滤波器不是因果的。
:::
:::

::: exercise 推导积分性质 {level=3}
由卷积定理和$u(t)$的变换推导积分性质$\int_{-\infty}^tx(\tau)\,\dd\tau \leftrightarrow X(j\omega)/(j\omega) + \pi X(0)\delta(\omega)$，并解释冲激的作用。
::: solution
累积积分就是$x * u$。由卷积定理，其变换为$X(j\omega)\big[\frac{1}{j\omega} + \pi\delta(\omega)\big] = \frac{X(j\omega)}{j\omega} + \pi X(j\omega)\delta(\omega) = \frac{X(j\omega)}{j\omega} + \pi X(0)\delta(\omega)$，这里用到$f(\omega)\delta(\omega) = f(0)\delta(\omega)$。若$X(0) = \int x\,\dd t \ne 0$，则当$t \to \infty$时累积积分趋于常数$X(0)$（当$t \to -\infty$时趋于$0$）；冲激携带的是这个阶跃状信号的直流平均值$X(0)/2$，正如$u(t)$的变换中的$\pi\delta(\omega)$携带其平均值$\frac12$。
:::
:::
