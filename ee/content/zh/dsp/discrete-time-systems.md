一台时钟频率为$200\,\mathrm{MHz}$、输入样本速率为$48\,\mathrm{kHz}$的数字音频处理器，在下一个样本到来之前，可以在每个样本上花费$200\times10^6/48\,000 \approx 4167$个时钟周期。无论它对样本做什么——均衡、压缩、回声消除、去除交流声——都必须按时完成，每一次都如此，连续几个小时不间断。在这个预算之内，处理器所做的不过是把最近的输入样本和输出样本乘以常数，再把结果加起来。数字信号处理就是选择这些常数以及算术运算的执行顺序的技艺，使得输出的数字序列正是我们想要的信号。

使这一切成为可能的理论已在[[signals-systems]]中建立：序列、线性时不变系统、卷积、[[signals-systems/discrete-time-fourier]]中的离散时间傅里叶变换（DTFT）以及[[signals-systems/z-transform]]中的$z$变换。本章不重新讲授这些内容，而是把结果改写成DSP工程师日常使用的形式，确定本课程其余部分的记号，并补充先前课程未涉及的思想：FIR滤波器与IIR滤波器作为计算的区别、滤波器每个样本的计算代价、**群延迟**、**全通**系统与**最小相位**系统，以及直接由零极点图设计滤波器。

## 序列与频率 {#sec-sequences}

DSP系统几乎总是位于两个转换器之间。模数转换器（ADC）每隔$T$秒对连续时间信号$x_c(t)$采样一次并对每个样本量化；处理器进行计算；数模转换器（DAC）和重建滤波器再把输出的数字变回电压。[[signals-systems/sampling]]中的采样定理告诉我们，样本$x[n] = x_c(nT)$何时能确定$x_c(t)$，而课程[[instrumentation]]讨论转换器本身。在两个转换器之间，只有序列。

::: definition 序列、采样率与归一化频率 {#def-sequence}
**序列**（离散时间信号）是整数$n$的函数$x[n]$。当它来自以速率$f_s = 1/T$进行的采样时，以赫兹为单位的连续时间频率$f$在序列中表现为**归一化频率**

$$
\omega = 2\pi\frac{f}{f_s} = \Omega T\quad\text{弧度/样本},
$$ {#eq-normalised}

其中$\Omega = 2\pi f$以弧度/秒为单位。等价地，$\nu = f/f_s$是以周期/样本为单位的频率。DTFT关于$\omega$以$2\pi$为周期，范围$0 \le \omega \le \pi$对应于$0 \le f \le f_s/2$。
:::

上限$f_s/2$称为**奈奎斯特频率**，是实序列所能表示的最高频率：$\omega = \pi$对应交替序列$(-1)^n$。本课程中的每个频率都将以下列四种单位之一给出，而DSP计算中的大多数错误都来自把它们混用。

| 量 | 符号 | 单位 | 奈奎斯特频率 | 例：$f_s = 8\,\mathrm{kHz}$，$f = 1\,\mathrm{kHz}$ |
|---|---|---|---|---|
| 模拟频率 | $f$ | $\mathrm{Hz}$ | $f_s/2$ | $1000$ |
| 模拟角频率 | $\Omega$ | $\mathrm{rad/s}$ | $\pi f_s$ | $6283$ |
| 归一化频率 | $\omega$ | $\mathrm{rad/sample}$ | $\pi$ | $\pi/4 = 0.785$ |
| 归一化频率 | $\nu$ | $\mathrm{cycles/sample}$ | $0.5$ | $0.125$ |

::: warning 三种不同的“归一化频率”
教科书和软件对“归一化频率”的含义并不一致。在本课程中它指以弧度/样本为单位的$\omega$，奈奎斯特频率位于$\pi$。有些书使用$\nu = f/f_s$，奈奎斯特频率位于$0.5$。MATLAB和SciPy的滤波器设计函数默认使用$f/(f_s/2)$，奈奎斯特频率位于$1$。因此，“$0.25$”的截止频率按不同约定可以是$0.04f_s$、$f_s/4$或$f_s/8$：比较之前一定要先换算成赫兹。
:::

有几种序列反复出现：单位冲激$\delta[n]$、单位阶跃$u[n]$、指数序列$a^nu[n]$、正弦序列$\cos(\omega_0n + \phi)$和复指数序列$e^{j\omega_0n}$。回忆[[signals-systems/signals]]：$\cos(\omega_0n)$仅当$\omega_0/2\pi$为有理数时才是周期的，而$\omega_0$与$\omega_0 + 2\pi$给出同一个序列。在硬件中，每个样本还要被量化为有限位数；我们把这一点推迟到[[dsp/filter-structures]]讨论，目前把样本当作精确的实数。

## 作为计算的LTI系统 {#sec-lti}

离散时间系统把输入序列映射为输出序列。若它是线性时不变（LTI）的，则它完全由其**冲激响应**$h[n]$（即对输入$\delta[n]$的输出）所描述，而对任意输入的输出就是[[signals-systems/convolution]]中推导的**卷积和**：

$$
y[n] = (x * h)[n] = \sum_{k=-\infty}^{\infty}h[k]\,x[n-k].
$$ {#eq-convolution}

若$n < 0$时$h[n] = 0$，从而$y[n]$只依赖于当前和过去的输入，则系统是**因果的**；系统是**BIBO稳定的**当且仅当$\sum_n\lvert h[n]\rvert < \infty$。对实时工作的处理器而言，因果性不是可选项：当$y[n]$需要输出时，样本$x[n+1]$还没有被转换出来。非因果滤波器只有在延迟到成为因果之后才能使用，或者只能用于已录制的数据。

::: definition FIR系统与IIR系统 {#def-fir-iir}
若$h[n]$只有有限个非零样本，则称LTI系统为**有限冲激响应（FIR）**系统。**长度**为$M$（有$M$个**抽头**；其**阶数**为$M - 1$）的因果FIR滤波器计算

$$
y[n] = \sum_{k=0}^{M-1}h[k]\,x[n-k],
$$ {#eq-fir}

每个输出样本需要$M$次乘法和$M - 1$次加法。冲激响应有无穷多个非零样本的LTI系统称为**无限冲激响应（IIR）**系统。IIR系统不能由[[#eq-fir]]计算；它通过把过去的输出反馈回来的差分方程递归地计算。
:::

FIR和式[[#eq-fir]]本身就是程序。把最近的$M$个输入保存在一个缓冲区（**延迟线**）中，处理器把每个输入乘以其系数并累加：每个抽头一次**乘累加（MAC）**。DSP芯片是围绕每个时钟周期执行一次或多次MAC来设计的，所以FIR滤波器以周期计的代价接近其长度。在引言中$4167$个周期的预算内，单MAC处理器可以在一个通道上运行几千个抽头的FIR滤波器，或者在几个通道上各运行几百个抽头，并且还有时间处理其他一切。

::: example 对一个短序列做卷积 {#ex-convolve}
把三抽头平滑器$h = \{\underline{0.25}, 0.5, 0.25\}$（下划线标出$n = 0$）作用于$x = \{\underline{4}, 0, 8, 4\}$。求输出，并用样本之和加以验证。
::: solution
输出长度为$4 + 3 - 1 = 6$。由[[#eq-fir]]，$y[n] = 0.25x[n] + 0.5x[n-1] + 0.25x[n-2]$：

$$
\begin{aligned}
y[0] &= 0.25(4) = 1, & y[1] &= 0.25(0) + 0.5(4) = 2,\\
y[2] &= 0.25(8) + 0.5(0) + 0.25(4) = 3, & y[3] &= 0.25(4) + 0.5(8) + 0.25(0) = 5,\\
y[4] &= 0.5(4) + 0.25(8) = 4, & y[5] &= 0.25(4) = 1.
\end{aligned}
$$

所以$y = \{\underline{1}, 2, 3, 5, 4, 1\}$。验证：卷积输出的和等于两者之和的乘积，$\sum y = (\sum h)(\sum x) = 1\times16 = 16$，而确实$1 + 2 + 3 + 5 + 4 + 1 = 16$。平滑器填平了$n = 1$处的零，并使$n = 2$处的跳变变得模糊，正如低通滤波器应有的表现。
:::
:::

## 差分方程 {#sec-difference}

DSP实际构造的滤波器，是那些每个样本只需有限次算术运算就能计算的滤波器。这些恰好是由线性常系数差分方程描述的系统。

::: definition 差分方程与系统函数 {#def-difference}
$N$阶因果**线性常系数差分方程**为

$$
y[n] = \sum_{k=0}^{M}b_k\,x[n-k] - \sum_{k=1}^{N}a_k\,y[n-k],
$$ {#eq-difference}

其中$a_0 = 1$，并在**初始松弛**（输入开始之前所有输入和输出都为零）条件下计算。它定义了一个因果LTI系统，其**系统函数**为

$$
H(z) = \frac{B(z)}{A(z)} = \frac{b_0 + b_1z^{-1} + \cdots + b_Mz^{-M}}{1 + a_1z^{-1} + \cdots + a_Nz^{-N}}.
$$ {#eq-system-function}

若对$k \ge 1$所有$a_k = 0$，则系统是FIR的，且$h[n] = b_n$；否则（除非极点与零点恰好抵消）它是IIR的。
:::

符号约定很重要。在[[#eq-difference]]中，反馈系数带负号出现，使它们恰好是分母$A(z)$的系数；这是Oppenheim与Schafer的约定，也是MATLAB和SciPy中`lfilter(b, a, x)`的约定。有些书写成$y[n] = \sum b_kx[n-k] + \sum a_ky[n-k]$，这会使所有$a_k$的符号反过来。从表格中抄录系数之前，先弄清其约定。

[[#eq-difference]]的代价是每个输出样本$M + 1 + N$次乘法，与冲激响应有多长无关。这正是IIR滤波器的巨大吸引力：一个有五个系数的二阶节，其冲激响应可以振荡数千个样本，而FIR滤波器只有用数千个抽头才能与之相当。代价——我们将在[[dsp/iir-filter-design]]和[[dsp/filter-structures]]中研究——是非线性相位、可能不稳定以及对舍入更敏感。

下面是把[[#eq-difference]]写成程序的形式——与DSP芯片执行的计算相同，用标准库Python写成。我们将在整个课程中反复使用它。

```python
def lfilter(b, a, x):
    """Direct-form I: a[0]*y[n] = sum b[k] x[n-k] - sum_{k>=1} a[k] y[n-k]."""
    y = []
    for n in range(len(x)):
        acc = sum(b[k] * x[n - k] for k in range(len(b)) if n - k >= 0)
        acc -= sum(a[k] * y[n - k] for k in range(1, len(a)) if n - k >= 0)
        y.append(acc / a[0])
    return y

impulse = [1] + [0] * 7
h = lfilter([1], [1, -1.5, 0.56], impulse)
print([round(v, 4) for v in h])
print(lfilter([0.25, 0.5, 0.25], [1], [4, 0, 8, 4, 0, 0]))
```

```text
[1.0, 1.5, 1.69, 1.695, 1.5961, 1.4449, 1.2736, 1.1012]
[1.0, 2.0, 3.0, 5.0, 4.0, 1.0]
```

第二行重现了[[#ex-convolve]]；第一行是下一个例子的主题。

::: example 用递推和部分分式求冲激响应 {#ex-recursion}
求$y[n] = 1.5\,y[n-1] - 0.56\,y[n-2] + x[n]$的冲激响应的封闭形式，并与上面程序算出的前几个样本对照。
::: solution
写成[[#eq-difference]]的形式，$a_1 = -1.5$，$a_2 = 0.56$，所以

$$
H(z) = \frac{1}{1 - 1.5z^{-1} + 0.56z^{-2}}.
$$

极点是$z^2 - 1.5z + 0.56 = 0$的根：$z = \frac{1.5 \pm \sqrt{2.25 - 2.24}}{2} = \frac{1.5 \pm 0.1}{2}$，即$p_1 = 0.8$，$p_2 = 0.7$。两者都在单位圆内，所以这个因果系统是稳定的。按$z^{-1}$做部分分式（如[[signals-systems/z-transform]]中那样），用遮盖法：

$$
H(z) = \frac{A}{1 - 0.8z^{-1}} + \frac{B}{1 - 0.7z^{-1}},\qquad A = \frac{1}{1 - 0.7/0.8} = 8,\quad B = \frac{1}{1 - 0.8/0.7} = -7.
$$

因此$h[n] = \big(8(0.8)^n - 7(0.7)^n\big)u[n]$。验证：$h[0] = 8 - 7 = 1$，$h[1] = 6.4 - 4.9 = 1.5$，$h[2] = 5.12 - 3.43 = 1.69$，$h[3] = 4.096 - 2.401 = 1.695$，与递推结果一致。响应先上升后衰减，因为两个模态以相反的符号开始，而较快的那个（$0.7^n$）先消失。它永远不会精确地变为零：系统是IIR的，尽管每个输出只需两次乘法。
:::
:::

::: quiz
一个因果滤波器按$y[n] = x[n] - x[n-4] + y[n-1]$计算。哪个说法正确？
- [ ] 它是IIR的，因为它反馈了$y[n-1]$
- [x] 它是FIR的：其冲激响应在$0 \le n \le 3$时为$1$，之后为$0$
- [ ] 它不稳定，因为它在单位圆上有一个极点
- [ ] 它不是LTI系统
::: solution
$H(z) = \dfrac{1 - z^{-4}}{1 - z^{-1}} = 1 + z^{-1} + z^{-2} + z^{-3}$：$z = 1$处的极点被$1 - z^{-4}$的四个零点之一恰好抵消。冲激响应是一个四样本的矩形，所以尽管该滤波器是递归计算的，它仍是FIR的（四点滑动和）。这种**递归滑动和**无论长度多少，每个样本只需一次不含乘法的减法和一次加法；它是[[dsp/multirate-processing]]中CIC滤波器的核心。在精确（或整数、回绕）算术中它是稳定的；在浮点运算中抵消并不精确，误差会累积，这就是它用整数实现的原因。
:::
:::

## 幅度、相位与群延迟 {#sec-frequency}

稳定的LTI系统对$e^{j\omega n}$的响应为$H(e^{j\omega})e^{j\omega n}$，其中**频率响应**$H(e^{j\omega}) = \sum_nh[n]e^{-j\omega n}$是单位圆上的$z$变换。把它写成极坐标形式$H(e^{j\omega}) = \lvert H(e^{j\omega})\rvert e^{j\theta(\omega)}$，则实正弦序列$\cos(\omega_0n)$的输出为$\lvert H(e^{j\omega_0})\rvert\cos(\omega_0n + \theta(\omega_0))$。幅度通常以分贝$20\log_{10}\lvert H\rvert$画出，它是滤波器技术指标所约束的对象。相位不那么显眼，但当波形形状重要时——如数据传输、雷达脉冲和音频瞬态——它同样重要。

::: definition 相位延迟与群延迟 {#def-group-delay}
设$\theta(\omega)$是$H(e^{j\omega})$的**解卷绕**（连续）相位。**相位延迟**与**群延迟**为

$$
\tau_p(\omega) = -\frac{\theta(\omega)}{\omega},\qquad \tau_g(\omega) = -\frac{\dd\theta(\omega)}{\dd\omega},
$$ {#eq-group-delay}

两者都以样本为单位。相位延迟是频率为$\omega$的单个正弦信号的延迟；群延迟是以$\omega$为中心的窄带信号的包络的延迟。
:::

$\tau_g$的解释来自一阶展开。窄带输入$s[n]\cos(\omega_0n)$的包络$s[n]$变化缓慢，它占据$\pm\omega_0$附近的频率，在那里$\theta(\omega) \approx \theta(\omega_0) - \tau_g(\omega_0)(\omega - \omega_0)$。于是每个分量都被延迟一定的量，使包络输出为$s[n - \tau_g]$，载波输出为$\cos(\omega_0(n - \tau_p))$，两者都乘以$\lvert H(e^{j\omega_0})\rvert$。若群延迟在信号频带内变化，则其频谱的不同部分在不同时刻到达，波形就会发生**色散**。

::: theorem 线性相位与群延迟的可加性 {#thm-group-delay}
1. 若$H(e^{j\omega}) = A(\omega)e^{-j\alpha\omega}$，$A$为实函数，则在每个使$A \ne 0$的频率上，群延迟都是$\alpha$个样本；对称FIR滤波器$h[n] = h[M-1-n]$有$\alpha = (M-1)/2$。
2. 级联系统的群延迟是各群延迟之和：若$H = H_1H_2$，则$\tau_g = \tau_{g,1} + \tau_{g,2}$；$1/H_1$的群延迟为$-\tau_{g,1}$。
3. 对单个因子$1 - ce^{-j\omega}$，其中$c = re^{j\phi}$，

$$
\tau_g(\omega) = \frac{r^2 - r\cos(\omega - \phi)}{1 - 2r\cos(\omega - \phi) + r^2}.
$$ {#eq-gd-factor}
:::

::: proof
(1) 相位等于$-\alpha\omega$加上在$A$变号处的$\pi$跳变；在$A \ne 0$的地方，跳变的导数为零。对称FIR的情形已在[[signals-systems/discrete-time-fourier]]中证明。(2) 乘积的相位相加，其导数也相加；$1/H_1$的相位是$-\theta_1$。

(3) 写出$1 - ce^{-j\omega} = 1 - r\cos(\omega - \phi) + jr\sin(\omega - \phi)$，所以$\theta = \operatorname{atan2}\big(r\sin\psi, 1 - r\cos\psi\big)$，其中$\psi = \omega - \phi$。对$\arctan(v/u)$求导得$(uv' - vu')/(u^2 + v^2)$，其中$u = 1 - r\cos\psi$，$v = r\sin\psi$，$u' = r\sin\psi$，$v' = r\cos\psi$：

$$
\frac{\dd\theta}{\dd\omega} = \frac{(1 - r\cos\psi)r\cos\psi - r^2\sin^2\psi}{1 - 2r\cos\psi + r^2} = \frac{r\cos\psi - r^2}{1 - 2r\cos\psi + r^2},
$$

而$\tau_g = -\dd\theta/\dd\omega$就是[[#eq-gd-factor]]。
:::

(2)与(3)合在一起给出任何有理滤波器的群延迟：把$B(z)$和$A(z)$分解为一阶因子，对每个零点加上[[#eq-gd-factor]]，对每个极点减去它。靠近单位圆的极点在其角度附近贡献很大的正群延迟，这就是陡峭的IIR滤波器在其频带边缘出现群延迟尖峰的原因。

::: example 指数平滑器的群延迟 {#ex-smoother-delay}
用$a = 0.9$的平滑器$H(e^{j\omega}) = (1 - a)/(1 - ae^{-j\omega})$对传感器信号做平均。求它在$\omega = 0$、$\omega = 0.1$和$\omega = \pi$处的群延迟，并解释结果。
::: solution
平滑器在$z = a$处有一个极点（$r = a$，$\phi = 0$），除原点外没有零点，而原点处的零点没有贡献。由[[#thm-group-delay]]的(2)和(3)，群延迟等于因子$1 - ae^{-j\omega}$的群延迟的相反数：

$$
\tau_g(\omega) = \frac{a\cos\omega - a^2}{1 - 2a\cos\omega + a^2}.
$$

- $\omega = 0$：$\tau_g = \dfrac{a - a^2}{(1 - a)^2} = \dfrac{a}{1 - a} = \dfrac{0.9}{0.1} = 9$个样本。
- $\omega = 0.1$：$\cos0.1 = 0.995004$，所以$\tau_g = \dfrac{0.895504 - 0.81}{1 - 1.791008 + 0.81} = \dfrac{0.085504}{0.018992} = 4.50$个样本。
- $\omega = \pi$：$\tau_g = \dfrac{-a - a^2}{(1 + a)^2} = -\dfrac{a}{1 + a} = -0.474$个样本。

在直流处，缓慢变化信号的包络被延迟$9$个样本，与DTFT一课中求得的“平均延迟”$\sum nh[n]/\sum h[n]$相同。到$\omega = 0.1$时延迟减半，所以频谱跨越$0$到$0.1$的信号不仅会被延迟，还会失真。$\omega = \pi$处的负值并不违反因果性：群延迟描述的是窄带信号的包络，而在$\omega = \pi$处滤波器的增益只有$0.1/1.9 = 0.053$。
:::
:::

::: widget plot
f: (a*cos(x) - a^2)/(1 - 2*a*cos(x) + a^2); (1 - a)/sqrt(1 - 2*a*cos(x) + a^2)
x: 0, pi
y: -2, 20
sliders: a=0.9:0:0.95:0.01
piticks: true
labels: \tau_g(\omega)\ \text{（样本）}; \lvert H(e^{j\omega})\rvert
caption: 平滑器$(1-a)/(1-ae^{-j\omega})$的群延迟（蓝）与幅度（橙）。把$a$向$1$移动：低通频带变窄，低频延迟$a/(1-a)$急剧增大，这是强平滑的代价。在通带内延迟远非常数，所以平滑后的波形既被延迟又被扭曲——可与线性相位FIR平均器比较，后者在每个频率上的延迟都相同。
:::

::: warning 卷绕的相位
软件用$\operatorname{atan2}$计算相位，返回值在$(-\pi, \pi]$内。延迟为$50$个样本的滤波器的相位是$-50\omega$，它在$0$与$\pi$之间卷绕$16$次；画出来的相位是锯齿波。对卷绕的相位求导，会在每次卷绕处产生尖峰。计算群延迟之前先对相位解卷绕（加上$2\pi$的整数倍以去除大于$\pi$的跳变），或者直接由[[#eq-gd-factor]]或恒等式$\tau_g = \operatorname{Re}\{\sum_nn\,h[n]e^{-j\omega n}/H(e^{j\omega})\}$计算$\tau_g$。在$A(\omega)$的零点处恰好为$\pi$的跳变是真实的特征，而不是卷绕造成的假象。
:::

## 极点、零点、全通系统与最小相位系统 {#sec-poles-zeros}

把$H(z)$分解为$H(z) = b_0\prod_{k}(1 - c_kz^{-1})/\prod_k(1 - d_kz^{-1})$，零点$c_k$和极点$d_k$决定了除增益以外的一切。由[[signals-systems/z-transform]]：因果系统稳定当且仅当每个极点满足$\lvert d_k\rvert < 1$；$\omega$处的幅度响应等于$e^{j\omega}$到各零点距离之积除以到各极点距离之积；靠近单位圆的极点（零点）在其角度处造成峰（谷）。有两类零极点分布值得专门命名。

::: definition 全通系统与最小相位系统 {#def-allpass-minphase}
若稳定系统的$\lvert H(e^{j\omega})\rvert$对所有$\omega$都是常数，则称其为**全通**系统。若因果稳定系统的所有零点和极点都严格位于单位圆内（从而其逆系统$1/H(z)$也是因果稳定的），则称其为**最小相位**系统。
:::

::: theorem 一阶全通节 {#thm-allpass}
对任意满足$\lvert a\rvert < 1$的复数$a$，因果系统

$$
H_{ap}(z) = \frac{z^{-1} - a^*}{1 - az^{-1}}
$$ {#eq-allpass}

是稳定的全通系统，$\lvert H_{ap}(e^{j\omega})\rvert = 1$。它的极点在$a$，零点在**共轭倒数**位置$1/a^*$，位于单位圆外。其群延迟为$\tau_g(\omega) = (1 - \lvert a\rvert^2)/\lvert1 - ae^{-j\omega}\rvert^2 > 0$。
:::

::: proof
在单位圆上，$e^{-j\omega} - a^* = e^{-j\omega}(1 - a^*e^{j\omega}) = e^{-j\omega}\big(1 - ae^{-j\omega}\big)^*$。取模得$\lvert e^{-j\omega} - a^*\rvert = \lvert1 - ae^{-j\omega}\rvert$，所以[[#eq-allpass]]的分子与分母模相等，$\lvert H_{ap}\rvert = 1$。分子在$z^{-1} = a^*$即$z = 1/a^*$处为零。至于群延迟，上面的恒等式表明分子的相位等于$-\omega$减去$1 - ae^{-j\omega}$的相位，所以由[[#thm-group-delay]]，总群延迟为$1 - 2\tau_d$，其中$\tau_d$是由[[#eq-gd-factor]]给出的$1 - ae^{-j\omega}$的群延迟。令$r = \lvert a\rvert$，$\psi = \omega - \arg a$，则$1 - 2\dfrac{r^2 - r\cos\psi}{1 - 2r\cos\psi + r^2} = \dfrac{1 - r^2}{1 - 2r\cos\psi + r^2}$，这就是所述公式；由于$r < 1$，它是正的。
:::

全通节只改变相位。它们被用作**相位均衡器**（使IIR滤波器的群延迟变平坦）、分数延迟器，以及非常高效的IIR滤波器和滤波器组的构件。它们在理论上的重要性在于：任何位于单位圆外的零点都可以借助一个全通因子“反射”到圆内，这给出下面的分解。

::: theorem 最小相位与全通分解 {#thm-minphase-decomp}
每个在单位圆上没有零点的因果稳定有理$H(z)$都可以写成$H(z) = H_{\mathrm{min}}(z)\,H_{ap}(z)$，其中$H_{\mathrm{min}}$是最小相位的，$H_{ap}$是全通的，且$\lvert H_{\mathrm{min}}(e^{j\omega})\rvert = \lvert H(e^{j\omega})\rvert$。在具有这一幅度响应的所有因果稳定系统中，$H_{\mathrm{min}}$在每个频率上的群延迟都最小。
:::

::: proof
设$c$是$H$的一个零点，$\lvert c\rvert > 1$，写$H(z) = G(z)(1 - cz^{-1})$。令$a = 1/c^*$，于是$\lvert a\rvert < 1$。则

$$
1 - cz^{-1} = -c\,(z^{-1} - a^*) = -c\,(1 - az^{-1})\cdot\frac{z^{-1} - a^*}{1 - az^{-1}},
$$

即一个零点在圆内$a$处的因子乘以全通节[[#eq-allpass]]。（验证：$-c(z^{-1} - a^*) = -cz^{-1} + ca^* = 1 - cz^{-1}$，因为$ca^* = c/c = 1$。）对单位圆外的每个零点都这样做，就把每个零点移到圆内的共轭倒数位置，并把全通因子合并为$H_{ap}$；它的模为$1$，所以幅度不变。由[[#thm-allpass]]，每个全通因子都有正的群延迟，而由[[#thm-group-delay]]，$\tau_g = \tau_{g,\mathrm{min}} + \tau_{g,ap}$，所以在每个频率上$\tau_g \ge \tau_{g,\mathrm{min}}$。
:::

所以幅度响应并不能确定一个滤波器：零点可以关于单位圆反射而不改变$\lvert H\rvert$。这一族中的最小相位成员延迟最小，并且（这是一个经典结果，我们只加以说明）具有**最小能量延迟**：对每个$m$，它的部分能量$\sum_{n=0}^{m}\lvert h[n]\rvert^2$在这一族中都是最大的。

::: example 把滤波器分解为最小相位部分与全通部分 {#ex-minphase}
把$H(z) = \dfrac{1 - 2z^{-1}}{1 - 0.8z^{-1}}$分解为最小相位因子与全通因子，并比较$h$与$h_{\mathrm{min}}$前几个样本的能量。
::: solution
零点在$c = 2$，位于单位圆外；其共轭倒数为$a = 0.5$。按照证明，$1 - 2z^{-1} = -2(1 - 0.5z^{-1})\dfrac{z^{-1} - 0.5}{1 - 0.5z^{-1}}$，所以

$$
H_{\mathrm{min}}(z) = \frac{-2(1 - 0.5z^{-1})}{1 - 0.8z^{-1}},\qquad H_{ap}(z) = \frac{z^{-1} - 0.5}{1 - 0.5z^{-1}}.
$$

（符号可以移到任一个因子中；我们取符号相反的$h_{\mathrm{min}}$，即$2 - z^{-1}$除以$1 - 0.8z^{-1}$，它具有相同的幅度。）冲激响应由$\frac{b_0 + b_1z^{-1}}{1 - 0.8z^{-1}}$得到：$h[0] = b_0$，当$n \ge 1$时$h[n] = (0.8b_0 + b_1)(0.8)^{n-1}$。

- $h$：$b_0 = 1$，$b_1 = -2$：$h = \{1, -1.2, -0.96, -0.768, \dots\}$。
- $h_{\mathrm{min}}$：$b_0 = 2$，$b_1 = -1$：$h_{\mathrm{min}} = \{2, 0.6, 0.48, 0.384, \dots\}$。

总能量相等：$1 + 1.44/(1 - 0.64) = 5$与$4 + 0.36/0.36 = 5$，这是必然的，因为两者幅度响应相等（帕塞瓦尔定理）。但到$n = 0, 1, 2, 3$为止的部分能量，对$h$为$1, 2.44, 3.36, 3.95$，对$h_{\mathrm{min}}$为$4, 4.36, 4.59, 4.74$：最小相位响应更早地交付其能量。
:::
:::

## 由零极点图设计 {#sec-notch}

最简单的滤波器是靠手工放置几个极点和零点来设计的。单位圆上角度为$\theta_0$的零点完全去除频率$\theta_0$；在同一角度、恰在圆内的极点则恢复邻近频率上的响应，因为在$\theta_0$附近，$e^{j\omega}$到零点和到极点的距离几乎相等。这就是**陷波滤波器**。

::: example 设计工频干扰陷波器 {#ex-notch}
心电图以$f_s = 1\,\mathrm{kHz}$采样，并受到$50\,\mathrm{Hz}$干扰的污染。设计一个二阶IIR陷波器，零点在$e^{\pm j\theta_0}$，极点在$re^{\pm j\theta_0}$，其$3\,\mathrm{dB}$阻带宽度为$4\,\mathrm{Hz}$。给出差分方程，以及在直流、$45$和$48\,\mathrm{Hz}$处的增益。
::: solution
陷波角度为$\theta_0 = 2\pi\cdot50/1000 = 0.1\pi$（$18^\circ$）。对接近$1$的$r$，与[[signals-systems/z-transform]]中谐振器相同的几何论证表明，陷波的$3\,\mathrm{dB}$宽度约为$2(1 - r)$弧度/样本。指标为$2\pi\cdot4/1000 = 0.02513\,\mathrm{rad/sample}$，所以

$$
r = 1 - \frac{0.02513}{2} = 1 - \frac{\pi\cdot4}{1000} = 0.98743.
$$

把共轭对相乘展开，$(1 - e^{j\theta_0}z^{-1})(1 - e^{-j\theta_0}z^{-1}) = 1 - 2\cos\theta_0\,z^{-1} + z^{-2}$，极点同理：

$$
H(z) = \frac{1 - 1.902113\,z^{-1} + z^{-2}}{1 - 1.878210\,z^{-1} + 0.975025\,z^{-2}},
$$

其中$2\cos\theta_0 = 1.902113$，$2r\cos\theta_0 = 1.878210$，$r^2 = 0.975025$。差分方程为

$$
y[n] = x[n] - 1.902113\,x[n-1] + x[n-2] + 1.878210\,y[n-1] - 0.975025\,y[n-2].
$$

在直流处，$H(1) = (2 - 1.902113)/(1 - 1.878210 + 0.975025) = 0.097887/0.096815 = 1.011$，增益为$+0.10\,\mathrm{dB}$；在$\omega = \pi$处增益为$1.013$。数值上，响应在$45\,\mathrm{Hz}$处为$-0.54\,\mathrm{dB}$，在$48\,\mathrm{Hz}$处为$-2.93\,\mathrm{dB}$，在$49\,\mathrm{Hz}$处为$-6.9\,\mathrm{dB}$，而（相对于直流增益的）$3\,\mathrm{dB}$点位于$47.99$和$52.01\,\mathrm{Hz}$，带宽为$4.01\,\mathrm{Hz}$，证实了上述近似。若单位直流增益很重要，就把分子乘以$1/1.011$。

窄陷波的代价是很长的暂态：极点半径为$0.987$，所以滤波器的自然响应每$1/(1 - r) \approx 80$个样本（$80\,\mathrm{ms}$）衰减为原来的$1/e$。更窄的陷波会振荡得更久。
:::
:::

::: widget plot
f: 20*log10(abs(2*cos(x) - 2*cos(q))/sqrt((1 - 2*r*cos(q)*cos(x) + r^2*cos(2*x))^2 + (2*r*cos(q)*sin(x) - r^2*sin(2*x))^2))
x: 0, pi
y: -40, 5
sliders: r=0.987:0.8:0.999:0.001; q=0.314:0.05:3:0.001
piticks: true
labels: 20\log_{10}\lvert H(e^{j\omega})\rvert\ \text{（dB）}
caption: 零点在$e^{\pm jq}$、极点在$re^{\pm jq}$的陷波滤波器的幅度（分贝）；初始值是$f_s = 1\,\mathrm{kHz}$时的$50\,\mathrm{Hz}$设计（$q = 0.1\pi$）。把$r$向$1$移动，陷波变窄而深度保持无穷大；把它降到$0.8$，“陷波”就变成一个宽的带阻滤波器，衰减$q$附近的一切。（分子写作$\lvert2\cos\omega - 2\cos q\rvert$，即$e^{j\omega} + e^{-j\omega} - 2\cos q$的模。）
:::

::: quiz
设计者把陷波滤波器的极点半径从$0.99$移到$0.999$。会发生什么？
- [ ] 陷波变深
- [x] 陷波约变窄为原来的十分之一，滤波器的暂态持续时间约增加到十倍
- [ ] 滤波器变得不稳定
- [ ] 什么都不变，因为陷波由零点决定
::: solution
深度本来就是无穷大（零点在单位圆上）。宽度约为$2(1 - r)$，从$0.02$降到$0.002\,\mathrm{rad/sample}$，而自然响应的时间常数约为$1/(1 - r)$个样本，从$100$增至$1000$个样本。频率选择性与时域持续时间相互制约。滤波器仍然稳定（$r < 1$），不过在半径$0.999$时，系数舍入成为一个现实的问题（[[dsp/filter-structures]]）。
:::
:::

::: application 算术在哪里运行
同一个差分方程可能运行在截然不同的硬件上。助听器在定制的低功耗DSP上以几毫瓦的功耗运行定点滤波器；手机在应用处理器旁的DSP核上运行它们；无线基站中的FPGA并行构造数百个乘法器，每个样本只用一个时钟周期就算完一个长FIR滤波器；笔记本电脑则在带向量指令的通用CPU上以浮点运行它们。本课程的数学对它们都是一样的；改变的是乘法还是存储更昂贵、算术是定点还是浮点，以及应用能容忍多大的时延。这些权衡将在[[dsp/filter-structures]]中再次出现，在硬件方面则见[[embedded-systems/real-time-systems]]和[[computer-architecture]]。
:::

::: history
递归数字滤波器在20世纪50年代和60年代初首次被用于在计算机上模拟模拟系统，尤其是在贝尔电话实验室和麻省理工学院林肯实验室的语音研究中，在那里伯纳德·戈尔德（Bernard Gold）和查尔斯·雷德（Charles Rader）把声码器编写为差分方程。詹姆斯·凯泽（James Kaiser）在《用数字计算机进行系统分析》（*System Analysis by Digital Computer*，1966）中关于数字滤波器的一章，以及戈尔德与雷德的著作《信号的数字处理》（*Digital Processing of Signals*，1969），把这些技术变成了一门学科，而艾伦·奥本海姆（Alan Oppenheim）与罗纳德·谢弗（Ronald Schafer）的《数字信号处理》（*Digital Signal Processing*，1975）成为其标准教材。20世纪80年代初，随着单片信号处理器的出现，例如德州仪器的TMS32010（1983），实时处理变得廉价。
:::

## 后续内容

本课程的其余部分建立在这里定义的计算之上。[[dsp/discrete-fourier-transform]]在$N$个频率上对DTFT采样，并把卷积变为分块计算；[[dsp/fast-fourier-transform]]使它变得廉价。[[dsp/fir-filter-design]]和[[dsp/iir-filter-design]]用满足技术指标的系统方法取代手工放置零极点；[[dsp/filter-structures]]研究当系数和信号字长有限时，差分方程应如何安排。最小相位与全通的思想将在IIR设计、格型滤波器以及[[random-signals/optimal-filtering]]中维纳滤波器背后的谱分解中再次出现。

::: summary
- DSP处理的是序列；要把频率理清楚：$\omega = 2\pi f/f_s$弧度/样本，奈奎斯特频率$f_s/2$位于$\omega = \pi$。
- LTI系统就是它的冲激响应；FIR滤波器直接计算卷积和，每个样本需$M$次乘累加；IIR滤波器计算差分方程，其代价与$h$的长度无关。
- 差分方程$y[n] = \sum b_kx[n-k] - \sum a_ky[n-k]$的系统函数为$H(z) = B(z)/A(z)$；注意$a_k$的符号约定。
- 群延迟$\tau_g = -\dd\theta/\dd\omega$是窄带包络的延迟；对线性相位FIR滤波器它是常数，在级联中可相加。
- 全通节$(z^{-1} - a^*)/(1 - az^{-1})$的幅度为1，群延迟为正；把零点关于单位圆反射只改变相位。
- 每个因果稳定滤波器都是一个最小相位滤波器乘以一个全通滤波器；对给定的幅度响应，最小相位滤波器延迟最小。
- 陷波器是单位圆上的一对零点加上恰在圆内的一对极点；其宽度约为$2(1 - r)$，暂态持续约$1/(1 - r)$个样本。
:::

## 习题

::: exercise 频率的单位 {level=1 check="pi/8"}
以$f_s = 48\,\mathrm{kHz}$对$3\,\mathrm{kHz}$的单音采样。给出它以周期/样本和以弧度/样本为单位的频率（答案框填弧度/样本）。
::: solution
$\nu = 3/48 = 0.0625$周期/样本，$\omega = 2\pi\nu = \pi/8 = 0.393\,\mathrm{rad/sample}$。在滤波器设计软件的“奈奎斯特$= 1$”约定中，它是$3/24 = 0.125$。
:::
:::

::: exercise 一个卷积 {level=1}
对输入$x = \{\underline{1}, 2, 3\}$，计算FIR滤波器$h = \{\underline{1}, 1\}$的输出，并验证其和。
::: solution
$y[n] = x[n] + x[n-1]$：$y = \{\underline{1}, 3, 5, 3\}$。验证：$\sum y = 12 = (\sum h)(\sum x) = 2\times6$。
:::
:::

::: exercise FIR还是IIR？ {level=1}
对$y[n] = x[n] + 0.5\,x[n-1] - 0.2\,y[n-1]$，写出$H(z)$，求其极点和零点，并判断系统是FIR还是IIR，以及是否稳定。
::: solution
写成[[#eq-difference]]的形式，$a_1 = 0.2$，所以$H(z) = (1 + 0.5z^{-1})/(1 + 0.2z^{-1})$。零点在$z = -0.5$，极点在$z = -0.2$。极点没有被抵消，所以冲激响应$h[0] = 1$，当$n \ge 1$时$h[n] = 0.3(-0.2)^{n-1}$，是无限长的：IIR。极点在单位圆内：稳定。由于零点也在圆内，它还是最小相位的。
:::
:::

::: exercise 对称滤波器的群延迟 {level=1 check="2"}
FIR滤波器$h = \{\underline{1}, 2, 3, 2, 1\}$的群延迟是多少个样本？
::: solution
冲激响应对称，$M = 5$，所以由[[#thm-group-delay]]，在每个频率上群延迟都是$(M - 1)/2 = 2$个样本。（事实上$H(z) = (1 + z^{-1} + z^{-2})^2$。）
:::
:::

::: exercise 冲激响应的封闭形式 {level=2 check="0.369"}
对因果系统$H(z) = 1/(1 - 0.9z^{-1} + 0.2z^{-2})$求$h[n]$，并计算$h[3]$。
::: solution
极点：$z^2 - 0.9z + 0.2 = (z - 0.5)(z - 0.4)$。遮盖法：$A = 1/(1 - 0.4/0.5) = 5$，$B = 1/(1 - 0.5/0.4) = -4$，所以$h[n] = \big(5(0.5)^n - 4(0.4)^n\big)u[n]$。于是$h[3] = 5(0.125) - 4(0.064) = 0.625 - 0.256 = 0.369$。递推验证：$h[0] = 1$，$h[1] = 0.9$，$h[2] = 0.81 - 0.2 = 0.61$，$h[3] = 0.549 - 0.18 = 0.369$。
:::
:::

::: exercise 全通节的延迟 {level=2 check="3"}
对一阶全通$H(z) = (z^{-1} - 0.5)/(1 - 0.5z^{-1})$，求其在$\omega = 0$和$\omega = \pi$处以样本计的群延迟。（填写$\omega = 0$处的值。）
::: solution
由[[#thm-allpass]]，$a = 0.5$：$\tau_g(\omega) = (1 - 0.25)/(1 - \cos\omega + 0.25)$。在$\omega = 0$处：$0.75/0.25 = 3$个样本。在$\omega = \pi$处：$0.75/2.25 = 0.333$个样本。低频被延迟得最多；$a < 0$的全通则对高频延迟最多。一阶全通的群延迟在$\omega$上的平均值恰好是$1$个样本，因为当$\omega$绕圆一周时相位下降$2\pi$。
:::
:::

::: exercise 幅度相同，相位不同 {level=2}
证明$H_1(z) = 1 + 0.5z^{-1}$与$H_2(z) = 0.5 + z^{-1}$具有相同的幅度响应。哪一个是最小相位的？比较它们在$\omega = 0$处的群延迟。
::: solution
$\lvert H_2(e^{j\omega})\rvert = \lvert e^{-j\omega}(0.5e^{j\omega} + 1)\rvert = \lvert1 + 0.5e^{j\omega}\rvert = \lvert1 + 0.5e^{-j\omega}\rvert^* = \lvert H_1\rvert$。$H_1$的零点在$-0.5$（最小相位）；$H_2$的零点在$-2$。由[[#eq-gd-factor]]，取$c = -0.5$（$r = 0.5$，$\phi = \pi$，所以在$\omega = 0$处$\cos(\omega - \phi) = -1$），$H_1$在直流处的群延迟为$\tau_1(0) = (0.25 + 0.5)/(1 + 1 + 0.25) = 1/3$个样本，这与平均延迟$\sum nh_1[n]/\sum h_1[n] = 0.5/1.5$一致。对$H_2$，$\tau_2(0) = \sum nh_2[n]/\sum h_2[n] = 1/1.5 = 2/3$个样本（由[[#exr-gd-identity]]中的恒等式，对$H(1) \ne 0$的实滤波器，直流处的群延迟等于这个平均延迟）。最小相位版本的延迟较小；差值$1/3$是全通$(0.5 + z^{-1})/(1 + 0.5z^{-1})$在直流处的延迟，$(1 - 0.25)/(1.5)^2 = 1/3$。
:::
:::

::: exercise 推导极点的群延迟 {#exr-gd-identity level=3}
对实数$a$，不对反正切求导，而利用恒等式$\tau_g = \operatorname{Re}\big\{\sum_nn\,h[n]e^{-j\omega n}/H(e^{j\omega})\big\}$，推导$H(e^{j\omega}) = 1/(1 - ae^{-j\omega})$的群延迟。先证明这个恒等式。
::: hint
写$H = \lvert H\rvert e^{j\theta}$，并把$\ln H = \ln\lvert H\rvert + j\theta$对$\omega$求导；利用DTFT性质$nh[n] \leftrightarrow j\,\dd H/\dd\omega$。
:::
::: solution
由$\ln H = \ln\lvert H\rvert + j\theta$，$\frac{1}{H}\frac{\dd H}{\dd\omega} = \frac{\dd\ln\lvert H\rvert}{\dd\omega} + j\frac{\dd\theta}{\dd\omega}$。乘以$j$：$\frac{j\,\dd H/\dd\omega}{H} = j\frac{\dd\ln\lvert H\rvert}{\dd\omega} - \frac{\dd\theta}{\dd\omega}$，其实部为$-\dd\theta/\dd\omega = \tau_g$。由于$j\,\dd H/\dd\omega$是$nh[n]$的DTFT，恒等式得证。

对$h[n] = a^nu[n]$：$\sum na^ne^{-j\omega n} = \dfrac{ae^{-j\omega}}{(1 - ae^{-j\omega})^2}$，除以$H = 1/(1 - ae^{-j\omega})$得$\dfrac{ae^{-j\omega}}{1 - ae^{-j\omega}}$。分子分母同乘$1 - ae^{j\omega}$：$\dfrac{ae^{-j\omega} - a^2}{1 - 2a\cos\omega + a^2}$，其实部为$\dfrac{a\cos\omega - a^2}{1 - 2a\cos\omega + a^2}$，即[[#ex-smoother-delay]]中所用的结果。
:::
:::

::: exercise 设计隔直滤波器 {level=3 check="(1 - sin(2*pi*20/48000))/cos(2*pi*20/48000)"}
隔直滤波器$H(z) = \dfrac{1 + p}{2}\cdot\dfrac{1 - z^{-1}}{1 - pz^{-1}}$（$0 < p < 1$）用于去除音频ADC的直流偏移。证明它在$\omega = \pi$处增益为1，对$f_s = 48\,\mathrm{kHz}$下$20\,\mathrm{Hz}$的$3\,\mathrm{dB}$截止频率精确求出$p$，并与近似式$p \approx 1 - \omega_c$比较。
::: hint
令$\lvert H(e^{j\omega_c})\rvert^2 = \tfrac12$，并利用$\lvert1 - e^{-j\omega}\rvert^2 = 2(1 - \cos\omega)$；方程化为二次方程$cp^2 - 2p + c = 0$，其中$c = \cos\omega_c$。
:::
::: solution
在$\omega = \pi$处：$\frac{1 + p}{2}\cdot\frac{2}{1 + p} = 1$。令$c = \cos\omega_c$，条件为$\frac{(1 + p)^2}{4}\cdot\frac{2(1 - c)}{1 - 2pc + p^2} = \frac12$，即$(1 + p)^2(1 - c) = 1 - 2pc + p^2$。展开得$p^2 + 2p + 1 - c p^2 - 2cp - c = 1 - 2pc + p^2$，化简为$cp^2 - 2p + c = 0$，所以

$$
p = \frac{1 - \sqrt{1 - c^2}}{c} = \frac{1 - \sin\omega_c}{\cos\omega_c}
$$

（另一个根大于$1$）。取$\omega_c = 2\pi\cdot20/48000 = 0.0026180$：$p = 0.997385$，而近似式给出$1 - \omega_c = 0.997382$，二者基本相同（误差为$\omega_c^2/2$量级）。极点如此接近$z = 1$，以至于在定点实现中$p$至少要用$10$到$12$位小数位表示；一个方便的选择是$p = 1 - 2^{-8} = 0.99609$，它给出约$30\,\mathrm{Hz}$的截止频率。
:::
:::

::: exercise 全通群延迟为正 {level=3}
利用[[#thm-allpass]]和[[#thm-group-delay]]，证明任何$N$阶因果稳定全通滤波器（$N$个一阶节之积）的群延迟在每个频率上都为正，且其在$-\pi < \omega \le \pi$上的平均值恰好是$N$个样本。
::: hint
求平均值时对群延迟积分：$\frac{1}{2\pi}\int_{-\pi}^{\pi}\tau_g\,\dd\omega = -\frac{1}{2\pi}\big[\theta(\pi) - \theta(-\pi)\big]$。当$\omega$绕一周时，$(e^{-j\omega} - a^*)/(1 - ae^{-j\omega})$的相位改变多少？
:::
::: solution
由[[#thm-group-delay]]，乘积的群延迟是各因子群延迟之和，而由[[#thm-allpass]]，每个因子的$\tau_g = (1 - \lvert a\rvert^2)/\lvert1 - ae^{-j\omega}\rvert^2 > 0$。正项之和为正。

关于平均值：当$\omega$从$-\pi$增加到$\pi$时，$1 - ae^{-j\omega}$描出一个以$1$为圆心、半径为$\lvert a\rvert < 1$的圆，它不包围原点，所以其相位回到初始值。分子$e^{-j\omega} - a^*$描出一个以$-a^*$为圆心的单位圆，它沿顺时针方向包围原点，所以其相位减少$2\pi$。因此每一节的相位下降$2\pi$，其平均群延迟为$2\pi/2\pi = 1$个样本。$N$节相加，平均值为$N$个样本。全通滤波器不能在总体上减少延迟：它只能在各频率之间重新分配延迟。
:::
:::
